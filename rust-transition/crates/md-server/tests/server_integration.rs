use axum::{http::StatusCode, response::Response};
use md_core::config::ConfigStore;
use md_db::PersistStore;
use md_hive::{
    breaker::CircuitBreaker,
    control::ControlRegistry,
    hooks::HookEngine,
    manager::HiveManager,
    roster::{RosterSnapshot, RosterStore},
    switch_clear::{AskedCompact, SwitchClear},
    wake_filing::WakeFiling,
};
use md_pty::{
    manager::{PtyEvent, PtyManager, SpawnOptions},
    submitter::{PtySubmitter, TerminalProbes},
};
use md_server::{
    build_router, hive_bootstrap, memory_automation, pty_replay_offset,
    state::{AppState, IdeState, ServerEvent},
};
use parking_lot::Mutex;
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::broadcast;

use axum::body::Body;
use axum::http::Request;
use tower::ServiceExt;

#[path = "server_integration/backups.rs"]
mod backups;
#[path = "server_integration/catalog.rs"]
mod catalog;
#[path = "server_integration/frontend.rs"]
mod frontend;
#[path = "server_integration/hooks.rs"]
mod hooks;
#[path = "server_integration/integrations.rs"]
mod integrations;
#[path = "server_integration/live.rs"]
mod live;
#[path = "server_integration/memory.rs"]
mod memory;
#[path = "server_integration/orchestration.rs"]
mod orchestration;
#[path = "server_integration/projects.rs"]
mod projects;
#[path = "server_integration/questions.rs"]
mod questions;
#[path = "server_integration/recovery.rs"]
mod recovery;
#[path = "server_integration/workers.rs"]
mod workers;
#[path = "server_integration/workspaces.rs"]
mod workspaces;

#[tokio::test]
async fn preference_saves_keep_roster_available_but_respect_maintenance() {
    use serde_json::json;
    use std::task::{Context, Poll, Waker};

    let office = TestOffice::with_home();
    let mut events = office.state.events_tx.subscribe();
    let save = |patch: serde_json::Value| office.send("PATCH", "/api/v1/config", patch);
    let mut cx = Context::from_waker(Waker::noop());
    for (key, value) in [
        ("officeTheme", json!("starhike")),
        ("registeredRepos", json!(["/one"])),
    ] {
        let read = office.state.maintenance.read().await;
        let mut request = std::pin::pin!(save(json!({(key): value})));
        // A queued writer would make the next roster try_read fail immediately.
        let saved = request.as_mut().poll(&mut cx);
        office.get("/api/v1/roster").await;
        let Poll::Ready(cfg) = saved else {
            panic!("{key} waited for an unrelated reader");
        };
        assert_eq!(cfg[key], value);
        let event = events.try_recv().unwrap();
        assert_eq!(event.channel, "config:changed");
        assert_eq!(event.payload, cfg);

        // Adding any runtime setting still requires exclusive access.
        let mixed = save(json!({(key): null, "godName": "test"}));
        assert!(std::pin::pin!(mixed).poll(&mut cx).is_pending());
        drop(read);

        let write = office.state.maintenance.write().await;
        let reset = save(json!({(key): null}));
        assert!(std::pin::pin!(reset).poll(&mut cx).is_pending());
        drop(write);
        assert_eq!(office.get("/api/v1/startup").await["config"][key], value);
    }
}

#[tokio::test]
async fn recovery_lock_still_rejects_theme_saves() {
    let office = TestOffice::with_home();
    let guard = office.state.maintenance.clone().write_owned().await;
    *office.state.recovery_lock.lock() = Some(guard);
    let request = TestOffice::json_request(
        "PATCH",
        "/api/v1/config",
        serde_json::json!({"officeTheme": "starhike"}),
    );
    let result = tokio::time::timeout(
        std::time::Duration::from_secs(2),
        office.request(request, StatusCode::SERVICE_UNAVAILABLE),
    )
    .await
    .expect("recovery must reject a save immediately");
    let message = result["error"].as_str().unwrap();
    assert!(message.contains("recovery required"));
}

#[tokio::test]
async fn startup_waits_for_workspace_maintenance() {
    use std::task::{Context, Waker};

    let office = TestOffice::new();
    let guard = office.state.maintenance.write().await;
    let startup = office.get("/api/v1/startup");
    tokio::pin!(startup);
    // Drive the request to its first suspension with the maintenance lock held.
    assert!(
        startup
            .as_mut()
            .poll(&mut Context::from_waker(Waker::noop()))
            .is_pending()
    );
    let status = Request::get("/api/v1/backups/status")
        .body(Body::empty())
        .unwrap();
    let busy = tokio::time::timeout(
        std::time::Duration::from_secs(5),
        office.request(status, StatusCode::SERVICE_UNAVAILABLE),
    )
    .await
    .expect("backup status must not queue behind startup");
    assert_eq!(busy["ok"], false);

    office
        .state
        .config
        .lock()
        .update(serde_json::json!({"onboardingComplete": true}))
        .unwrap();
    drop(guard);
    assert!(
        office.state.maintenance.try_write().is_err(),
        "startup must already be waiting for a read"
    );
    let snapshot = startup.await;
    assert_eq!(snapshot["config"]["onboardingComplete"], true);
    assert!(snapshot["info"].is_object());
}

fn test_state(dir: &std::path::Path) -> AppState {
    let pty = PtyManager::new();
    let submitter = PtySubmitter::with_timings(
        pty.clone(),
        md_pty::submitter::SubmitTimings::fast_for_test(),
    );
    let control = Arc::new(Mutex::new(ControlRegistry::new()));
    let breaker = Arc::new(Mutex::new(CircuitBreaker::new()));
    let wake_filing = Arc::new(Mutex::new(WakeFiling::new()));
    let switch_clear = Arc::new(Mutex::new(SwitchClear::new()));
    let asked_compact = Arc::new(Mutex::new(AskedCompact::new()));
    let hooks = HookEngine::new(control.clone(), breaker.clone(), "test-hook-token".into());
    let (events_tx, _) = broadcast::channel(32);
    AppState {
        opencode_ui_flag: Some("--mini"),
        provider_registry: Arc::new(md_providers::ProviderRegistry::default()),
        mounted_home: None,
        port: 3110,
        data_dir: dir.to_path_buf(),
        config: Arc::new(Mutex::new(ConfigStore::new(dir))),
        db: Arc::new(Mutex::new(PersistStore::open_in_memory().unwrap())),
        roster: Arc::new(Mutex::new(RosterStore::new())),
        hive: Arc::new(Mutex::new(HiveManager::new(None))),
        control,
        breaker,
        wake_filing,
        switch_clear,
        asked_compact,
        hooks,
        pty,
        submitter,
        probes: TerminalProbes::new(),
        ide: Arc::new(Mutex::new(IdeState {
            unsaved_count: 0,
            open_files: Vec::new(),
        })),
        secrets: Arc::new(Mutex::new(
            md_integrations::secrets::SecretStore::open_in_memory(),
        )),
        broker: Arc::new(Mutex::new(
            md_integrations::secrets::IntegrationBroker::new(),
        )),
        webhooks: Arc::new(Mutex::new(
            md_integrations::webhooks::WebhookRegistry::open(None),
        )),
        file_share: Arc::new(Mutex::new(
            md_integrations::file_share::FileShareRegistry::new(),
        )),
        workers: Arc::new(Mutex::new(Vec::new())),
        workers_history: Arc::new(Mutex::new(Vec::new())),
        preserved_worktrees: Arc::new(Mutex::new(HashMap::new())),
        waiting_spawn_notices: Arc::new(Mutex::new(std::collections::HashSet::new())),
        ended_agents: Arc::new(Mutex::new(HashMap::new())),
        integrations_activity: Arc::new(Mutex::new(Vec::new())),
        hire_runner_ready: Arc::new(std::sync::atomic::AtomicBool::new(false)),
        hire_inflight: Arc::new(Mutex::new(None)),
        reset_epoch: Arc::new(std::sync::atomic::AtomicU64::new(0)),
        supervisor: Arc::new(Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
        quota_paused_sessions: Arc::new(Mutex::new(std::collections::HashSet::new())),
        wake_failures: Arc::new(Mutex::new(HashMap::new())),
        maintenance: Arc::new(tokio::sync::RwLock::new(())),
        recovery_lock: Default::default(),
        delivery: md_server::delivery_actor::DeliveryCoordinator::new(),
        launching_agents: Default::default(),
        resident_creation: Default::default(),
        temp_launch_commands: ["/bin/sh -c true", "/bin/sh -c 'sleep 30'", "/bin/sleep 30"]
            .map(String::from)
            .to_vec(),
        fleet_sync: md_server::fleet_sync::FleetSyncCoordinator::new(),
        memory: memory_automation::Automation::default(),
        events_tx,
    }
}

// For synchronous publications, drain the entire action before starting the
// next one. A lost event must never count as evidence that nothing happened.
#[track_caller]
fn emitted(events: &mut broadcast::Receiver<ServerEvent>, channel: &str) -> Vec<serde_json::Value> {
    let mut payloads = Vec::new();
    loop {
        match events.try_recv() {
            Ok(event) if event.channel == channel => payloads.push(event.payload),
            Ok(_) => {}
            Err(broadcast::error::TryRecvError::Empty) => return payloads,
            Err(error) => panic!("Cannot verify {channel} events: {error}"),
        }
    }
}

async fn eventually<T>(what: &str, mut observe: impl AsyncFnMut() -> Option<T>) -> T {
    use std::time::Duration;
    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            if let Some(value) = observe().await {
                return value;
            }
            tokio::time::sleep(Duration::from_millis(50)).await;
        }
    })
    .await
    .unwrap_or_else(|_| panic!("Timed out waiting for {what}"))
}

/// Exercise the real router with an independent Office per scenario. Drop also
/// cleans up the process and the scratch directory when an assertion fails.
struct TestOffice {
    root: std::path::PathBuf,
    state: AppState,
    app: axum::Router,
}

impl TestOffice {
    fn new() -> Self {
        Self::configured(|_, _| {})
    }

    fn configured(configure: impl FnOnce(&mut AppState, &std::path::Path)) -> Self {
        Self::configured_in("state", configure)
    }

    fn configured_in(
        data_dir: &str,
        configure: impl FnOnce(&mut AppState, &std::path::Path),
    ) -> Self {
        let root = std::env::temp_dir().join(format!("md-office-{}", uuid::Uuid::new_v4()));
        // Workspace file routes must never write inside private application state.
        let data = root.join(data_dir);
        std::fs::create_dir_all(&data).unwrap();
        let mut state = test_state(&data);
        configure(&mut state, &root);
        let app = build_router(state.clone());
        Self { root, state, app }
    }

    fn with_home() -> Self {
        let office = Self::new();
        let home = office.root.join("office");
        std::fs::create_dir(&home).unwrap();
        office
            .state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": home }))
            .unwrap();
        office.state.sync_hive_home();
        office
    }

    async fn response(&self, request: Request<Body>, expected: StatusCode) -> Response {
        let route = format!("{} {}", request.method(), request.uri());
        let response = self.app.clone().oneshot(request).await.unwrap();
        assert_eq!(response.status(), expected, "{route}");
        response
    }

    async fn request(&self, request: Request<Body>, expected: StatusCode) -> serde_json::Value {
        let route = format!("{} {}", request.method(), request.uri());
        let response = self.response(request, expected).await;
        let bytes = axum::body::to_bytes(response.into_body(), 2 * 1024 * 1024)
            .await
            .unwrap();
        serde_json::from_slice(&bytes)
            .unwrap_or_else(|e| panic!("{route} returned invalid JSON: {e}"))
    }

    async fn get(&self, path: &str) -> serde_json::Value {
        self.request(
            Request::get(path).body(Body::empty()).unwrap(),
            StatusCode::OK,
        )
        .await
    }

    fn json_request(method: &str, path: &str, body: impl serde::Serialize) -> Request<Body> {
        Request::builder()
            .method(method)
            .uri(path)
            .header("content-type", "application/json")
            .body(Body::from(serde_json::to_vec(&body).unwrap()))
            .unwrap()
    }

    async fn send(
        &self,
        method: &str,
        path: &str,
        body: impl serde::Serialize,
    ) -> serde_json::Value {
        self.request(Self::json_request(method, path, body), StatusCode::OK)
            .await
    }

    fn start_god_terminal(&self) {
        self.start_terminal("pty-god", &self.state.harness_home().unwrap());
    }

    fn start_terminal(&self, id: &str, home_dir: &std::path::Path) {
        let spawned = self.state.pty.spawn(SpawnOptions {
            id: id.into(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "exec sleep 30".into()],
            cwd: home_dir.to_string_lossy().into_owned(),
            cols: Some(80),
            rows: Some(24),
            env: Default::default(),
            provider: Some("opencode".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        assert!(spawned.ok, "{:?}", spawned.error);
    }

    async fn put_roster(&self, body: &serde_json::Value) -> bool {
        self.send("PUT", "/api/v1/roster", body).await["ok"]
            .as_bool()
            .unwrap()
    }

    fn roster(&self) -> RosterSnapshot {
        self.state
            .roster
            .lock()
            .read(self.state.harness_home().as_deref())
            .unwrap()
    }
}

impl Drop for TestOffice {
    fn drop(&mut self) {
        self.state.delivery.clear_all();
        self.state.pty.kill_all();
        std::fs::remove_dir_all(&self.root).ok();
    }
}

#[tokio::test]
async fn stale_browser_roster_preserves_new_looks_but_accepts_a_deliberate_edit() {
    let office = TestOffice::with_home();
    let stale = serde_json::json!({
        "agents": [{ "id": "agent", "character": "jim", "accent": "mint" }],
        "archived": [], "restorable": [], "lookChanges": {}
    });
    assert!(office.put_roster(&stale).await);
    let changed = office.send("POST", "/api/v1/hive/agent/look", serde_json::json!({
        "id": "agent", "look": {
            "character": "custom:abcd", "appearanceByTheme": { "classic": { "bodyId": "body" } }
        }
    })).await;
    assert_eq!(changed["ok"], true);
    assert!(office.put_roster(&stale).await);
    assert_eq!(office.roster().agents[0]["character"], "custom:abcd");

    let mut edited = stale;
    edited["agents"][0]["accent"] = serde_json::json!("lilac");
    edited["lookChanges"]["agent"] = serde_json::json!(["accent"]);
    assert!(office.put_roster(&edited).await);
    let snapshot = office.roster();
    assert_eq!(snapshot.agents[0]["character"], "custom:abcd");
    assert_eq!(
        snapshot.agents[0]["appearanceByTheme"]["classic"]["bodyId"],
        "body"
    );
    assert_eq!(snapshot.agents[0]["accent"], "lilac");
}

#[tokio::test]
async fn mission_edits_keep_schedules_the_browser_has_not_loaded() {
    let office = TestOffice::new();
    office
        .state
        .config
        .lock()
        .update(serde_json::json!({"missions":[{"id":"existing","enabled":false}]}))
        .unwrap();
    let edit = |body| office.send("PATCH", "/api/v1/missions", body);
    let added = edit(serde_json::json!({"weekly":{"id":"weekly","enabled":true,
        "weekly":{"days":[4],"minute":510,"zone":"America/Chicago"}}}))
    .await;
    assert_eq!(added["ok"], true);
    assert_eq!(added["missions"][0]["id"], "existing");
    assert_eq!(added["missions"][1]["id"], "weekly");
    assert!(added["missions"][1]["weeklyNotBeforeMs"].is_u64());
    let removed = edit(serde_json::json!({"weekly":null})).await;
    assert_eq!(
        removed["missions"],
        serde_json::json!([{"id":"existing","enabled":false}])
    );
}

#[tokio::test]
async fn restoring_a_sleeper_preserves_only_real_stops() {
    let office = TestOffice::with_home();
    let agents = serde_json::json!([
        {"id":"designer","sleeping":true}, {"id":"editor","sleeping":true}
    ]);
    let active = serde_json::json!({"agents":agents, "archived":[], "restorable":[]});
    assert!(office.put_roster(&active).await);
    office.state.hive.lock().patch_agent_field("editor", "stopped", Some(true.into())).unwrap();
    let restoring = serde_json::json!({"agents":[], "archived":[], "restorable":agents});
    assert!(office.put_roster(&restoring).await);
    assert!(office.put_roster(&active).await);
    let roster = office.get("/api/v1/roster").await;
    let startup = office.get("/api/v1/startup").await;
    assert_eq!(startup["roster"]["agents"], roster["agents"]);
    assert_eq!(roster["agents"][0]["sleeping"], true);
    assert_eq!(roster["agents"][1]["sleeping"], false);
    assert_eq!(roster["agents"][1]["stopped"], true);
    assert_eq!(roster["agents"][1]["status"], "stopped");
    let live = office.get("/api/v1/hive/status").await;
    for (id, status) in [("designer","sleeping"), ("editor","stopped")] {
        let row = live["agents"].as_array().unwrap().iter().find(|r| r["id"] == id).unwrap();
        assert_eq!(row["status"], status);
    }
}

#[tokio::test]
async fn browser_roster_writes_only_remove_explicitly_named_agents() {
    let office = TestOffice::with_home();
    let initial = serde_json::json!({ "agents": [{"id":"first"},{"id":"second"}],
        "archived": [{"id":"archived"}], "restorable": [{"id":"restorable"}], "selectedId":"second" });
    assert!(office.put_roster(&initial).await);
    let empty =
        serde_json::json!({ "agents": [], "archived": [], "restorable": [], "agentChanges": {} });
    let before = office.roster();
    assert!(!office.put_roster(&empty).await);
    assert_eq!(office.roster(), before);

    let mut partial = serde_json::json!({ "agents":[{"id":"first"}], "archived":[], "restorable":[], "agentChanges":{} });
    assert!(office.put_roster(&partial).await);
    assert_eq!(office.roster().entry_count(), 4);
    partial["removedAgentIds"] = serde_json::json!(["second"]);
    assert!(office.put_roster(&partial).await);
    let retained = office.roster();
    assert_eq!(retained.agents.len(), 1);
    assert_eq!(retained.archived[0]["id"], "archived");
    assert_eq!(retained.restorable[0]["id"], "restorable");

    // Explicit removal of the last entries also works before the first write after restart.
    *office.state.roster.lock() = Default::default();
    let mut deliberate = empty;
    deliberate["removedAgentIds"] = serde_json::json!(["first", "archived", "restorable"]);
    assert!(office.put_roster(&deliberate).await);
    assert_eq!(office.roster().entry_count(), 0);
}

#[tokio::test]
async fn office_registry_trims_only_archived_rows_without_changing_history() {
    let office = TestOffice::with_home();
    let path = office.root.join("office/hive/registry.json");
    std::fs::create_dir_all(path.parent().unwrap()).unwrap();
    let archived = serde_json::json!({
        "id":"old", "archived":true, "name":"Editor", "role":"Review", "sessionId":"resume",
        "status":"stopped", "stopped":true, "sleeping":false, "waking":false, "onHold":true
    });
    let mut full = serde_json::json!({
        "godId":"god", "agents":{
            "old":archived, "god":{"name":"Lead","cwd":"home"},
            "sleeping":{"sleeping":true,"archived":false,"residentCreation":{"template":"editor"}},
            "stopped":{"stopped":true,"capabilities":["review"]}
        }
    });
    full["agents"]["old"]["residentCreation"] = serde_json::json!({"template":"writer"});
    full["agents"]["old"]["cwd"] = serde_json::json!("work");
    std::fs::write(&path, full.to_string()).unwrap();
    let mut expected = full.clone();
    expected["agents"]["old"] = archived;
    assert_eq!(
        office.get("/api/v1/hive/registry?view=office").await,
        expected
    );
    assert_eq!(office.get("/api/v1/hive/registry").await, full);
    assert_eq!(std::fs::read_to_string(path).unwrap(), full.to_string());
}

#[tokio::test]
async fn late_browser_save_cannot_restore_a_forgotten_archive() {
    let office = TestOffice::with_home();
    let mut stale = serde_json::json!({
        "agents": [{"id":"first"}], "archived": [{"id":"old"}], "restorable": [],
        "agentChanges": {}, "removedAgentIds": []
    });
    assert!(office.put_roster(&stale).await);
    let mut forget = stale.clone();
    forget["archived"] = serde_json::json!([]);
    forget["removedAgentIds"] = serde_json::json!(["old"]);
    assert!(office.put_roster(&forget).await);
    assert!(office.roster().archived.is_empty());

    // An older tab archives a different resident after the first tab used Forget.
    stale["agents"] = serde_json::json!([{"id":"new"}]);
    stale["archived"] = serde_json::json!([{"id":"old"},{"id":"first"}]);
    assert!(office.put_roster(&stale).await);
    let saved = office.roster();
    assert_eq!(saved.archived.len(), 1);
    assert_eq!(saved.archived[0]["id"], "first");
    assert_eq!(saved.agents[0]["id"], "new");
    assert_eq!(office.state.hive.lock().registry()["agents"]["old"]["archived"], true);

    stale.as_object_mut().unwrap().remove("removedAgentIds");
    assert!(office.put_roster(&stale).await);
    assert_eq!(office.roster().archived.len(), 1);

    let reopen = serde_json::json!({
        "agents": [{"id":"first"},{"id":"new"}], "archived": [], "restorable": [], "agentChanges": {}
    });
    assert!(office.put_roster(&reopen).await);
    assert!(office.roster().archived.is_empty());
    assert_eq!(office.roster().agents.len(), 2);
}

#[tokio::test]
async fn stale_browser_roster_cannot_revive_an_archived_temp() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let id = "worker-complete";
    state
        .hive
        .lock()
        .register_worker(
            id,
            serde_json::json!({
                "id":id, "isTemp":true, "status":"done", "stopped":true, "archived":true,
            })
            .as_object()
            .unwrap()
            .clone(),
        )
        .unwrap();
    let stale = serde_json::json!({
        "agents":[{"id":"resident"}, {"id":id,"sleeping":true}],
        "archived":[], "restorable":[],
    });
    for _ in 0..2 {
        assert!(office.put_roster(&stale).await);
    }
    let snapshot = office.roster();
    assert_eq!(snapshot.agents.len(), 1);
    assert_eq!(snapshot.agents[0]["id"], "resident");
    assert_eq!(snapshot.archived.len(), 1);
    assert_eq!(snapshot.archived[0]["id"], id);
    assert_eq!(state.hive.lock().registry()["agents"][id]["archived"], true);
}

#[test]
fn pty_exit_serializes_camel_case_fields() {
    let exit_json = serde_json::to_value(PtyEvent::Exit {
        id: "pty-god".to_string(),
        exit_code: 0,
        signal: None,
        tail: Arc::new("last output".into()),
        started_at: 42,
        stream_id: "stream".into(),
        offset: 0,
        generation: 1,
    })
    .unwrap();
    assert_eq!(exit_json["exitCode"], 0);
    assert_eq!(exit_json["tail"], "last output");
    assert_eq!(exit_json["startedAt"], 42);
    assert!(exit_json.get("exit_code").is_none());
}

#[tokio::test]
async fn human_mail_preview_honors_numeric_and_timestamp_cursors() {
    let office = TestOffice::with_home();
    let send_json = office.send("POST", "/api/v1/hive/send", serde_json::json!({
        "from": "god", "msg": {"to": "human", "subject": "Check", "body": "Ready for review"}
    })).await;
    assert_eq!(send_json["message"]["targets"][0], "human");
    let mail = |body| office.send("POST", "/api/v1/hive/human-mail-since", body);
    let mail_json = mail(serde_json::json!({})).await;
    assert_eq!(mail_json["god"]["count"], 1);
    let preview = &mail_json["god"]["texts"][0];
    assert_eq!(preview["id"], send_json["message"]["id"]);
    assert_eq!(preview["subject"], "Check");
    assert_eq!(preview["body"], "Ready for review");
    assert!(chrono::DateTime::parse_from_rfc3339(preview["at"].as_str().unwrap()).is_ok());
    for (cursor, expect_unread) in [
        (serde_json::json!(0), true),
        (serde_json::json!("1970-01-01T00:00:00Z"), true),
        (serde_json::json!("9999-01-01T00:00:00Z"), false),
    ] {
        let payload = mail(serde_json::json!({ "god": cursor })).await;
        assert_eq!(
            payload["god"]["count"].as_u64().unwrap_or(0),
            u64::from(expect_unread)
        );
    }
}

#[test]
fn terminal_replay_seeks_by_utf8_bytes_and_rejects_truncated_cursors() {
    let text = "a界b";
    assert_eq!(pty_replay_offset(text, 5, 1), Some(1));
    assert_eq!(pty_replay_offset(text, 5, 2), None);
    assert_eq!(pty_replay_offset(text, 5, 6), None);
    let trimmed = "\x1b[?1049hterminal";
    assert_eq!(pty_replay_offset(trimmed, 50, 41), None);
    assert_eq!(pty_replay_offset(trimmed, 50, 47), Some(trimmed.len() - 3));
}

#[tokio::test]
async fn roster_put_protects_live_runtime_fields_and_history_tracks_the_pty() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let root = state.harness_home().unwrap();
    let ws = root.join("workspace");
    std::fs::create_dir_all(&ws).unwrap();
    std::fs::create_dir_all(root.join("hive/agents/designer")).unwrap();
    let history = || office.get("/api/v1/history/page?agentId=designer");
    assert_eq!(history().await["live"], false, "no terminal at startup");

    // Seed initial roster and spawn a live PTY + active sessionId for designer.
    let init_snap = serde_json::json!({
        "version": 1,
        "agents": [{
            "id": "designer",
            "name": "Designer",
            "provider": "opencode",
            "cwd": ws.to_string_lossy().into_owned(),
            "sleeping": false,
            "status": "working",
            "sessionId": "ses-live-123"
        }],
        "archived": [],
        "restorable": []
    });
    assert!(office.put_roster(&init_snap).await);
    office.start_terminal("pty-designer", &ws);
    assert_eq!(
        history().await["live"],
        true,
        "the terminal is live before the first hook"
    );
    state.hooks.handle_hook(
        "designer",
        &serde_json::json!({ "hook_event_name": "SessionStart", "session_id": "ses-live-123" }),
        None,
        None,
        None,
        None,
    );

    // A stale browser tab pushes PUT /api/v1/roster trying to mark live designer as sleeping and wiping sessionId.
    let stale_snap = serde_json::json!({
        "version": 1,
        "agents": [{
            "id": "designer",
            "name": "Brand Designer",
            "provider": "opencode",
            "cwd": ws.to_string_lossy().into_owned(),
            "sleeping": true,
            "status": "sleeping",
            "sessionId": null
        }],
        "archived": [],
        "restorable": []
    });
    assert!(office.put_roster(&stale_snap).await);
    let saved = office.roster();
    let d = &saved.agents[0];
    assert_eq!(d["name"], "Brand Designer", "metadata edits still apply");
    assert_eq!(
        d["sleeping"], false,
        "stale browser PUT must not sleep a live PTY"
    );
    assert_eq!(
        d["sessionId"], "ses-live-123",
        "stale browser PUT must preserve server-owned sessionId"
    );

    // Narrow PATCH /api/v1/roster/agents/{id} updates metadata cleanly.
    let patch = office
        .send(
            "PATCH",
            "/api/v1/roster/agents/designer",
            serde_json::json!({
                "name": "Lead Designer",
                "manualWakeOnly": true,
                "role": "Brand"
            }),
        )
        .await;
    assert_eq!(patch["ok"], true);
    let after_patch = office.roster();
    assert_eq!(after_patch.agents[0]["name"], "Lead Designer");
    assert_eq!(after_patch.agents[0]["manualWakeOnly"], true);
    assert_eq!(after_patch.agents[0]["sessionId"], "ses-live-123");

    // Stale UI PUT with `agentChanges` omitting `cwd` must NOT overwrite PATCH-ed `cwd`.
    let patched_ws = root.join("projects/brand-kit");
    std::fs::create_dir_all(&patched_ws).unwrap();
    let patch = office
        .send(
            "PATCH",
            "/api/v1/roster/agents/designer",
            serde_json::json!({
                "cwd": patched_ws.to_string_lossy(),
                "model": "evren/deepseek-v4.1-flash"
            }),
        )
        .await;
    assert_eq!(patch["ok"], true);

    let stale_ui_put = serde_json::json!({
        "version": 1,
        "agents": [{
            "id": "designer",
            "name": "Lead Designer",
            "provider": "opencode",
            "cwd": "/stale/ui/brace/{",
            "model": "stale-free-model",
            "sleeping": false
        }],
        "archived": [],
        "restorable": [],
        "lookChanges": {},
        "agentChanges": {}
    });
    assert!(office.put_roster(&stale_ui_put).await);
    let preserved = office.roster();
    assert_eq!(
        preserved.agents[0]["cwd"],
        patched_ws.to_string_lossy().as_ref(),
        "stale UI PUT without cwd in agentChanges must preserve PATCH-ed cwd"
    );
    assert_eq!(
        preserved.agents[0]["model"], "evren/deepseek-v4.1-flash",
        "stale UI PUT without model in agentChanges must preserve PATCH-ed model"
    );

    // Explicit UI edit (cwd listed in agentChanges) still updates cwd cleanly.
    let explicit_ws = root.join("projects/brand-kit-v2");
    std::fs::create_dir_all(&explicit_ws).unwrap();
    let explicit_ui_put = serde_json::json!({
        "version": 1,
        "agents": [{
            "id": "designer",
            "name": "Lead Designer",
            "provider": "opencode",
            "cwd": explicit_ws.to_string_lossy(),
            "model": "evren/deepseek-v4.1-flash",
            "sleeping": false
        }],
        "archived": [],
        "restorable": [],
        "lookChanges": {},
        "agentChanges": { "designer": ["cwd"] }
    });
    assert!(office.put_roster(&explicit_ui_put).await);
    let updated = office.roster();
    assert_eq!(
        updated.agents[0]["cwd"],
        explicit_ws.to_string_lossy().as_ref()
    );

    assert_eq!(
        history().await["live"],
        true,
        "stale edits cannot retire a terminal"
    );
    state.pty.kill("pty-designer").unwrap();
    assert_eq!(
        history().await["live"],
        false,
        "a saved session alone is not live"
    );
}

#[tokio::test]
async fn server_outbound_queue_http_crud_and_ws_parity_work() {
    let office = TestOffice::with_home();
    // Enqueue without an event subscriber. Both startup and a later read must
    // recover the same receipt even when the browser missed the first event.
    let request = Request::post("/api/v1/agents/designer/messages")
        .header("content-type", "application/json")
        .body(Body::from(
            r#"{"text":"Design launch hero","kind":"human"}"#,
        ))
        .unwrap();
    let created = office.request(request, StatusCode::ACCEPTED).await;
    assert_eq!(created["item"]["agentId"], "designer");
    let id = created["item"]["id"].as_str().unwrap();
    let path = format!("/api/v1/queues/{id}");
    let startup = office.get("/api/v1/startup").await;
    let flow = office.get("/api/v1/diagnostics/flow").await;
    for snapshot in [&startup["flowHealth"], &flow] {
        let nodes: Vec<md_core::domain::FlowNodeHealth> =
            serde_json::from_value(snapshot["nodes"].clone()).unwrap();
        for id in [
            "server_storage",
            "provider_cli",
            "queue_dag",
            "runner_pty",
            "hook_bridge",
            "mcp_broker",
            "llm_quota",
            "log_hygiene",
        ] {
            assert_eq!(
                nodes.iter().filter(|n| n.id == id).count(),
                1,
                "flow node {id}"
            );
        }
    }
    for snapshot in [
        startup,
        office.get("/api/v1/queues").await,
        office.get("/api/v1/queues?groupedOnly=true").await,
    ] {
        assert_eq!(snapshot["queues"]["designer"][0]["id"], id);
    }

    let mut events = office.state.events_tx.subscribe();
    let mut expect_change = |action: &str, field: &str| {
        let changes = emitted(&mut events, "queue:changed");
        assert_eq!(changes.len(), 1, "{action} must publish one queue change");
        assert_eq!(changes[0]["agentId"], "designer", "{action}");
        assert_eq!(changes[0][field], id, "{action} must identify the receipt");
    };
    let edit = office
        .send(
            "PATCH",
            &path,
            serde_json::json!({"text": "Updated hero prompt"}),
        )
        .await;
    assert_eq!(edit["ok"], true);
    expect_change("edit", "itemId");

    let promote = Request::post(format!("{path}/send-now"))
        .body(Body::empty())
        .unwrap();
    assert_eq!(office.request(promote, StatusCode::OK).await["ok"], true);
    expect_change("promotion", "itemId");
    let agent = office.get("/api/v1/agents/designer/queue").await;
    assert_eq!(agent["items"][0]["id"], id);
    assert_eq!(agent["items"][0]["text"], "Updated hero prompt");
    assert_eq!(agent["items"][0]["priority"], 0);

    let cancel = Request::delete(path).body(Body::empty()).unwrap();
    assert_eq!(office.request(cancel, StatusCode::OK).await["ok"], true);
    expect_change("cancellation", "cancelledId");
    assert_eq!(
        office.get("/api/v1/agents/designer/queue").await["items"],
        serde_json::json!([])
    );
    assert!(
        office
            .state
            .db
            .lock()
            .list_outbound(Some("designer"), false)
            .unwrap()
            .is_empty()
    );
}
