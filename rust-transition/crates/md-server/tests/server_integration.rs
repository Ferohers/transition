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
    build_router, hive_bootstrap, memory_automation, pty_replay_offset, routes_agent_file,
    routes_backup, routes_hive, state::{self, AppState, IdeState},
};
use parking_lot::Mutex;
use std::collections::HashMap;
use std::sync::Arc;
use tokio::sync::broadcast;

use axum::body::Body;
use axum::http::Request;
use tower::ServiceExt;

#[tokio::test]
async fn startup_waits_for_workspace_maintenance() {
    let dir = std::env::temp_dir().join(format!("md-maintenance-startup-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let state = test_state(&dir);
    let app = md_server::build_router(state.clone());
    let guard = state.maintenance.write().await;
    let startup = app.clone().oneshot(
        Request::get("/api/v1/startup").body(Body::empty()).unwrap(),
    );
    tokio::pin!(startup);
    assert!(
        tokio::time::timeout(std::time::Duration::from_millis(50), startup.as_mut())
            .await
            .is_err(),
        "startup should wait while maintenance holds the workspace",
    );

    let status = app.oneshot(
        Request::get("/api/v1/backups/status").body(Body::empty()).unwrap(),
    ).await.unwrap();
    assert_eq!(status.status(), StatusCode::SERVICE_UNAVAILABLE);
    drop(guard);

    let response = startup.await.unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let body = axum::body::to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
    let snapshot: serde_json::Value = serde_json::from_slice(&body).unwrap();
    assert!(snapshot["config"].is_object() && snapshot["info"].is_object());
    let _ = std::fs::remove_dir_all(&dir);
}

#[tokio::test]
async fn github_save_keeps_rejected_tokens_out_of_the_broker() {
    let dir = std::env::temp_dir().join(format!("md-github-save-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let state = test_state(&dir);
    let app = md_server::build_router(state.clone());
    let record = serde_json::json!({
        "id": "github",
        "kind": "github",
        "baseUrl": "https://api.github.com",
        "authType": "github",
    });

    for existing in [false, true] {
        if existing {
            state
                .broker
                .lock()
                .upsert_record(serde_json::from_value(record.clone()).unwrap())
                .unwrap();
            state
                .secrets
                .lock()
                .set_secret("int:github", "integration", "previous-token")
                .unwrap();
        }
        // An invalid HTTP header value fails before the request can reach GitHub.
        let response = app
            .clone()
            .oneshot(
                Request::post("/api/v1/integrations/save")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "record": record,
                            "secret": "invalid\ntoken",
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let result: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(response.into_body(), 8192).await.unwrap(),
        )
        .unwrap();
        assert_eq!(result["ok"], false);
        assert_eq!(state.broker.lock().get_record("github").is_some(), existing);
        assert_eq!(
            state
                .secrets
                .lock()
                .reveal_for_broker("int:github")
                .as_deref(),
            existing.then_some("previous-token"),
        );
    }
    let _ = std::fs::remove_dir_all(&dir);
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
        secrets: Arc::new(Mutex::new(md_integrations::secrets::SecretStore::open_in_memory())),
        broker: Arc::new(Mutex::new(md_integrations::secrets::IntegrationBroker::new())),
        webhooks: Arc::new(Mutex::new(md_integrations::webhooks::WebhookRegistry::open(None))),
        file_share: Arc::new(Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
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
        temp_launch_commands: ["/bin/sh -c true", "/bin/sh -c 'sleep 30'", "/bin/sleep 30"].map(String::from).to_vec(),
        fleet_sync: md_server::fleet_sync::FleetSyncCoordinator::new(),
        memory: memory_automation::Automation::default(),
        events_tx,
    }
}

#[tokio::test]
async fn skill_history_records_only_provider_reports_and_keeps_recent_calls() {
    let root = std::env::temp_dir().join(format!("md-skill-history-{}", uuid::Uuid::new_v4()));
    let state = test_state(&root);
    state.config.lock().update(serde_json::json!({ "harnessHome": root })).unwrap();
    for agent in ["researcher", "designer"] {
        std::fs::create_dir_all(root.join("hive/agents").join(agent)).unwrap();
    }
    let app = build_router(state.clone());
    let report_skill = |uri: &'static str, auth: &'static str, id: usize| {
        let app = app.clone();
        async move {
            app.oneshot(
                Request::post(uri)
                    .header("content-type", "application/json")
                    .header("authorization", auth)
                    .body(Body::from(serde_json::json!({
                        "hook_event_name": "SkillLoaded",
                        "agent_id": "designer",
                        "skill_id": if id == 21 { "signup" } else { "customer-research" },
                        "session_id": "ses_research",
                        "tool_use_id": format!("call_{id}"),
                    }).to_string()))
                    .unwrap(),
            )
            .await
            .unwrap()
            .status()
        }
    };
    let read_history = |id: &'static str| {
        let app = app.clone();
        async move {
            let response = app.oneshot(
                Request::get(format!("/api/v1/agents/{id}/skill-history"))
                    .body(Body::empty())
                    .unwrap(),
            ).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            let body = axum::body::to_bytes(response.into_body(), 32_768).await.unwrap();
            serde_json::from_slice::<Vec<serde_json::Value>>(&body).unwrap()
        }
    };
    let hook = "/hook/researcher?format=opencode";
    let auth = "Bearer test-hook-token";
    assert_eq!(report_skill(hook, "Bearer invalid", 0).await, StatusCode::UNAUTHORIZED);
    assert_eq!(report_skill("/hook/researcher?format=agy", auth, 0).await, StatusCode::OK);
    assert!(read_history("researcher").await.is_empty());

    let mut events = state.events_tx.subscribe();
    for id in 0..22 {
        assert_eq!(report_skill(hook, auth, id).await, StatusCode::OK);
    }
    assert_eq!(report_skill(hook, auth, 21).await, StatusCode::OK);
    let recorded: Vec<_> = std::iter::from_fn(|| events.try_recv().ok())
        .filter(|event| event.channel == "agent:skillHistoryChanged")
        .collect();
    assert_eq!(recorded.len(), 22);
    assert!(recorded.iter().all(|event| event.payload["agentId"] == "researcher"));
    let history = read_history("researcher").await;
    assert_eq!(history.len(), 20);
    assert_eq!(history[0]["skillId"], "signup");
    assert_eq!(history[0]["sessionId"], "ses_research");
    assert_eq!(history[0]["toolUseId"], "call_21");
    assert_eq!(history[19]["toolUseId"], "call_2");
    assert!(read_history("designer").await.is_empty());
    let office_skill = root.join("hive/agents/designer/agy-skill-workspace/.agents/skills/hallmark/SKILL.md");
    std::fs::create_dir_all(office_skill.parent().unwrap()).unwrap();
    std::fs::write(&office_skill, "fixture skill").unwrap();
    let agy_report = serde_json::json!({
        "hookEventName": "PostToolUse", "conversationId": "agy-session",
        "error": "", "result": "fixture skill", "agent_id": "researcher",
        "toolCall": { "name": "read_file", "id": "call_agy", "args": { "Path": office_skill } },
    });
    for _ in 0..2 {
        let response = app.clone().oneshot(
            Request::post("/hook/designer?format=agy")
                .header("content-type", "application/json")
                .header("authorization", auth)
                .body(Body::from(agy_report.to_string())).unwrap(),
        ).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
    }
    let agy_history = read_history("designer").await;
    assert_eq!(agy_history.len(), 1);
    assert_eq!(agy_history[0]["skillId"], "hallmark");
    assert_eq!(read_history("researcher").await[0]["skillId"], "signup");
    assert_eq!(
        app.oneshot(
            Request::get("/api/v1/agents/missing/skill-history")
                .body(Body::empty())
                .unwrap(),
        ).await.unwrap().status(),
        StatusCode::NOT_FOUND,
    );
    std::fs::remove_dir_all(&root).unwrap();
}

#[tokio::test]
async fn stale_browser_roster_preserves_new_looks_but_accepts_a_deliberate_edit() {
    let dir = std::env::temp_dir().join(format!("md-roster-look-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    state.config.lock().update(serde_json::json!({ "harnessHome": dir.join("office") })).unwrap();
    let app = build_router(state.clone());
    let stale = serde_json::json!({
        "agents": [{ "id": "agent", "character": "jim", "accent": "mint" }],
        "archived": [], "restorable": [], "lookChanges": {}
    });
    for body in [stale.clone(), serde_json::json!({ "id": "agent", "look": {
        "character": "custom:abcd", "appearanceByTheme": { "classic": { "bodyId": "body" } }
    }}), stale.clone()] {
        let path = if body.get("look").is_some() { "/api/v1/hive/agent/look" } else { "/api/v1/roster" };
        let method = if path.ends_with("look") { "POST" } else { "PUT" };
        let response = app.clone().oneshot(Request::builder().method(method).uri(path)
            .header("content-type", "application/json").body(Body::from(body.to_string())).unwrap()).await.unwrap();
        let bytes = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
        assert_eq!(serde_json::from_slice::<serde_json::Value>(&bytes).unwrap()["ok"], true);
    }
    let mut edited = stale;
    edited["agents"][0]["accent"] = serde_json::json!("lilac");
    edited["lookChanges"]["agent"] = serde_json::json!(["accent"]);
    let response = app.oneshot(Request::builder().method("PUT").uri("/api/v1/roster")
        .header("content-type", "application/json").body(Body::from(edited.to_string())).unwrap()).await.unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let snapshot = state.roster.lock().read(state.harness_home().as_deref()).unwrap();
    assert_eq!(snapshot.agents[0]["character"], "custom:abcd");
    assert_eq!(snapshot.agents[0]["appearanceByTheme"]["classic"]["bodyId"], "body");
    assert_eq!(snapshot.agents[0]["accent"], "lilac");
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn mission_edits_keep_schedules_the_browser_has_not_loaded() {
    let dir = std::env::temp_dir().join(format!("md-mission-edits-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    state.config.lock().update(serde_json::json!({"missions":[{"id":"existing","enabled":false}]})).unwrap();
    let app = build_router(state);
    let edit = |payload: serde_json::Value| {
        let app = app.clone();
        async move {
            let request = Request::patch("/api/v1/missions").header("content-type", "application/json")
                .body(Body::from(payload.to_string())).unwrap();
            let response = app.oneshot(request).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            serde_json::from_slice::<serde_json::Value>(&axum::body::to_bytes(response.into_body(), 4096).await.unwrap()).unwrap()
        }
    };
    let added = edit(serde_json::json!({"weekly":{"id":"weekly","enabled":true,
        "weekly":{"days":[4],"minute":510,"zone":"America/Chicago"}}})).await;
    assert_eq!(added["ok"], true);
    assert_eq!(added["missions"][0]["id"], "existing");
    assert_eq!(added["missions"][1]["id"], "weekly");
    assert!(added["missions"][1]["weeklyNotBeforeMs"].is_u64());
    let removed = edit(serde_json::json!({"weekly":null})).await;
    assert_eq!(removed["missions"], serde_json::json!([{"id":"existing","enabled":false}]));
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn browser_roster_writes_only_remove_explicitly_named_agents() {
    let dir = std::env::temp_dir().join(format!("md-roster-unload-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    state.config.lock().update(serde_json::json!({ "harnessHome": dir.join("office") })).unwrap();
    let app = build_router(state.clone());
    let put = |payload: serde_json::Value| {
        let app = app.clone();
        async move {
            let response = app.oneshot(Request::put("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(payload.to_string())).unwrap()).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            serde_json::from_slice::<serde_json::Value>(&axum::body::to_bytes(response.into_body(), 4096).await.unwrap()).unwrap()
        }
    };
    let initial = serde_json::json!({ "agents": [{"id":"first"},{"id":"second"}],
        "archived": [{"id":"archived"}], "restorable": [{"id":"restorable"}], "selectedId":"second" });
    assert_eq!(put(initial).await["ok"], true);
    let read = || state.roster.lock().read(state.harness_home().as_deref()).unwrap();
    let empty = serde_json::json!({ "agents": [], "archived": [], "restorable": [], "agentChanges": {} });
    let before = read();
    assert_eq!(put(empty.clone()).await["ok"], false);
    assert_eq!(read(), before);

    let mut partial = serde_json::json!({ "agents":[{"id":"first"}], "archived":[], "restorable":[], "agentChanges":{} });
    assert_eq!(put(partial.clone()).await["ok"], true);
    assert_eq!(read().entry_count(), 4);
    partial["removedAgentIds"] = serde_json::json!(["second"]);
    assert_eq!(put(partial).await["ok"], true);
    let retained = read();
    assert_eq!(retained.agents.len(), 1);
    assert_eq!(retained.archived[0]["id"], "archived");
    assert_eq!(retained.restorable[0]["id"], "restorable");

    // Explicit removal of the last entries also works before the first write after restart.
    *state.roster.lock() = Default::default();
    let mut deliberate = empty;
    deliberate["removedAgentIds"] = serde_json::json!(["first", "archived", "restorable"]);
    assert_eq!(put(deliberate).await["ok"], true);
    assert_eq!(read().entry_count(), 0);
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn stale_browser_roster_cannot_revive_an_archived_temp() {
    let dir = std::env::temp_dir().join(format!("md-roster-temp-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    state.config.lock().update(serde_json::json!({ "harnessHome": dir.join("office") })).unwrap();
    state.sync_hive_home();
    let id = "worker-complete";
    state.hive.lock().register_worker(id, serde_json::json!({
        "id":id, "isTemp":true, "status":"done", "stopped":true, "archived":true,
    }).as_object().unwrap().clone()).unwrap();
    let app = build_router(state.clone());
    let stale = serde_json::json!({
        "agents":[{"id":"resident"}, {"id":id,"sleeping":true}],
        "archived":[], "restorable":[],
    });
    for _ in 0..2 {
        let request = Request::put("/api/v1/roster").header("content-type", "application/json")
            .body(Body::from(stale.to_string())).unwrap();
        let response = app.clone().oneshot(request).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
    }
    let snapshot = state.roster.lock().read(state.harness_home().as_deref()).unwrap();
    assert_eq!(snapshot.agents.len(), 1);
    assert_eq!(snapshot.agents[0]["id"], "resident");
    assert_eq!(snapshot.archived.len(), 1);
    assert_eq!(snapshot.archived[0]["id"], id);
    assert_eq!(state.hive.lock().registry()["agents"][id]["archived"], true);
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn unsupported_codex_engine_is_rejected_before_spawn() {
    let dir = std::env::temp_dir().join(format!("md-unsupported-engine-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": dir.join("workspace") }))
        .unwrap();
    let response = build_router(state.clone())
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/spawn")
                .header("content-type", "application/json")
                .body(Body::from(serde_json::json!({
                    "id": "pty-codex",
                    "cwd": dir.to_string_lossy(),
                    "provider": "codex",
                    "command": "codex",
                    "args": []
                }).to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    let body = axum::body::to_bytes(response.into_body(), usize::MAX)
        .await
        .unwrap();
    let body: serde_json::Value = serde_json::from_slice(&body).unwrap();
    assert_eq!(body["ok"], false);
    assert!(body["error"].as_str().unwrap().contains("Choose OpenCode or Agy"));
    assert!(state.pty.info("pty-codex").is_none());
    state.pty.kill_all();
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn orchestrator_mcp_is_blocked_for_both_hook_protocols() {
    let dir = std::env::temp_dir().join(format!("md-god-mcp-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    let app = build_router(state.clone());
    let call = |path: &str, payload: serde_json::Value| {
        let req = Request::builder().method("POST").uri(path)
            .header("Authorization", "Bearer test-hook-token")
            .header("content-type", "application/json")
            .body(Body::from(payload.to_string())).unwrap();
        let app = app.clone();
        async move {
            let res = app.oneshot(req).await.unwrap();
            assert_eq!(res.status(), StatusCode::OK);
            let bytes = axum::body::to_bytes(res.into_body(), 128 * 1024).await.unwrap();
            serde_json::from_slice::<serde_json::Value>(&bytes).unwrap()
        }
    };

    let open_code = call("/hook/god", serde_json::json!({
        "hook_event_name": "PreToolUse",
        "tool_name": "mcp__canva__create",
    })).await;
    assert_eq!(open_code["hookSpecificOutput"]["permissionDecision"], "deny");
    for (agent, tool, expected) in [
        ("god", "mcp__canva__create", "deny"),
        ("god", "read_mcp_resource", "deny"),
        ("god", "read_file", "allow"),
        ("designer", "mcp__canva__create", "allow"),
    ] {
        let reply = call(&format!("/hook/{agent}?event=PreToolUse&format=agy"),
            serde_json::json!({ "toolCall": { "name": tool, "args": {} } })).await;
        assert_eq!(reply["decision"], expected);
    }
    assert!(state.supervisor.lock().agent_states().iter().all(|agent| {
        agent.agent_id != "god" || agent.active_tool.as_ref().is_none_or(|tool| !tool.is_mcp)
    }));
    std::fs::remove_dir_all(dir).ok();
}

#[tokio::test]
async fn open_code_approval_releases_only_the_held_call() {
    let dir = std::env::temp_dir().join(format!("md-approval-test-{}", uuid::Uuid::new_v4()));
    let app = build_router(test_state(&dir));
    let call = |path: String, body: Option<serde_json::Value>, authenticated: bool| {
        let app = app.clone();
        async move {
            let mut req = Request::builder().uri(path);
            if authenticated {
                req = req.header("Authorization", "Bearer test-hook-token");
            }
            let body = match body {
                Some(body) => {
                    req = req
                        .method("POST")
                        .header("content-type", "application/json");
                    Body::from(body.to_string())
                }
                None => Body::empty(),
            };
            let response = app.oneshot(req.body(body).unwrap()).await.unwrap();
            let status = response.status();
            let bytes = axum::body::to_bytes(response.into_body(), 128 * 1024)
                .await
                .unwrap();
            let json = serde_json::from_slice::<serde_json::Value>(&bytes).unwrap_or_default();
            (status, json)
        }
    };
    let post =
        |path: &str, body, authenticated| call(path.to_owned(), Some(body), authenticated);
    let mode = |mode| serde_json::json!({"agentId":"god", "tool":"shell", "mode":mode});
    let tool = |command| {
        serde_json::json!({
            "hook_event_name": "PreToolUse", "tool_name":"bash",
            "tool_approval_version":1, "tool_input":{"command":command}
        })
    };
    let (_, old) = post("/api/v1/control/tool-mode", mode("ask"), false).await;
    assert_eq!(old["ok"], false);
    let (_, _) = post(
        "/hook/god",
        serde_json::json!({"hook_event_name":"ToolControlsReady","tool_approval_version":1}),
        true,
    )
    .await;
    let (_, chosen) = post("/api/v1/control/tool-mode", mode("ask"), false).await;
    assert_eq!(chosen["ok"], true);
    let (_, first) = post("/hook/god", tool("printf first"), true).await;
    let (_, second) = post("/hook/god", tool("printf second"), true).await;
    let first = first["officeToolApproval"]["id"].as_str().unwrap();
    let second = second["officeToolApproval"]["id"].as_str().unwrap();
    assert_ne!(first, second);
    let (_, delegated) = post("/hook/local-session", serde_json::json!({
        "agent_id":"god", "hook_event_name":"PreToolUse",
        "tool_approval_version":1, "tool_name":"bash", "tool_input":{"command":"printf delegated"},
    }), true).await;
    let delegated_path = delegated["officeToolApproval"]["path"].as_str().unwrap();
    assert!(delegated_path.starts_with("/hook/god/tool-approvals/"));
    let (_, delegated_pending) = call(delegated_path.to_owned(), None, true).await;
    assert_eq!(delegated_pending["state"], "pending");
    let hook = |agent: &str, id: &str| format!("/hook/{agent}/tool-approvals/{id}");
    let decide = |agent: &str, id: &str, decision| {
        call(
            format!("/api/v1/control/{agent}/approvals/{id}"),
            Some(serde_json::json!({"decision":decision})),
            false,
        )
    };
    let (unauthorized, _) = call(hook("god", first), None, false).await;
    assert_eq!(unauthorized, StatusCode::UNAUTHORIZED);
    let (_, pending) = call(hook("god", first), None, true).await;
    assert_eq!(pending["state"], "pending");
    let (_, wrong_agent) = decide("jim", first, "once").await;
    assert_eq!(wrong_agent["ok"], false);
    let (_, approved) = decide("god", first, "once").await;
    assert_eq!(approved["ok"], true);
    assert!(
        approved["snapshot"]["toolApprovals"][0]["detail"]
            .as_str()
            .unwrap()
            .contains("printf second")
    );
    let (_, duplicate) = decide("god", first, "once").await;
    assert_eq!(duplicate["ok"], false);
    let (_, granted) = call(hook("god", first), None, true).await;
    assert_eq!(granted["state"], "once");
    let (_, replay) = call(hook("god", first), None, true).await;
    assert_eq!(replay["state"], "closed");
    let (_, pending) = call(hook("god", second), None, true).await;
    assert_eq!(pending["state"], "pending");
    let (_, _) = decide("god", second, "reject").await;
    let (_, rejected) = call(hook("god", second), None, true).await;
    assert_eq!(rejected["state"], "reject");
    let (_, third) = post("/hook/god", tool("printf third"), true).await;
    let third = third["officeToolApproval"]["id"].as_str().unwrap();
    let (_, _) = decide("god", third, "once").await;
    let (_, blocked) = post("/api/v1/control/tool-mode", mode("block"), false).await;
    assert_eq!(blocked["ok"], true);
    let (_, blocked) = call(hook("god", third), None, true).await;
    assert_eq!(blocked["state"], "reject");

    let _ = std::fs::remove_dir_all(dir);
}

#[tokio::test]
async fn health_config_roster_history_pty_and_hooks_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home_dir = dir.join("hive-home");
    let app = build_router(test_state(&dir));

    let res = app
        .clone()
        .oneshot(Request::builder().uri("/health").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(res.status(), StatusCode::OK);

    let patch_body = serde_json::json!({
        "harnessHome": home_dir.to_string_lossy(),
        "onboardingComplete": true
    });
    let cfg_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(patch_body.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(cfg_res.status(), StatusCode::OK);

    // Unauthorized hook is rejected; authorized hook succeeds.
    let unauth_hook = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/michael")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"hook_event_name":"PreToolUse","tool_name":"Bash"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(unauth_hook.status(), StatusCode::UNAUTHORIZED);

    let auth_hook = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/michael")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"hook_event_name":"Status","context_window":{"total_input_tokens":1200,"context_window_size":200000}}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(auth_hook.status(), StatusCode::OK);

    // Task creation through hive endpoint
    let task_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/tasks")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"id":"MD-10","title":"Verify Phase 3"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(task_res.status(), StatusCode::OK);

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn broker_reuses_a_connection_without_reusing_credentials() {
    use axum::extract::ConnectInfo;
    use axum::http::{HeaderMap, header};
    use md_integrations::secrets::{BrokerForwardRequest, IntegrationBroker, IntegrationRecord};
    use std::net::SocketAddr;

    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    let upstream = axum::Router::new().route("/record", axum::routing::get(
        |ConnectInfo(remote): ConnectInfo<SocketAddr>, headers: HeaderMap| async move {
            format!("{} {}", remote.port(), headers[header::AUTHORIZATION].to_str().unwrap())
        },
    ));
    let server = tokio::spawn(async move {
        axum::serve(listener, upstream.into_make_service_with_connect_info::<SocketAddr>()).await.unwrap();
    });
    let record: IntegrationRecord = serde_json::from_value(serde_json::json!({
        "id": "pool-fixture", "baseUrl": format!("http://{address}"), "authType": "bearer",
    })).unwrap();
    let mut ports = Vec::new();
    for secret in ["test-token-one", "test-token-two"] {
        let response = IntegrationBroker::forward_call(&record, Some(secret), BrokerForwardRequest {
            method: "GET".into(), path: "record".into(), query: None,
            headers: vec![("authorization".into(), "untrusted request header".into())], body: Vec::new(),
        }).await.unwrap();
        assert_eq!(response.status, 200);
        let body = String::from_utf8(response.body).unwrap();
        let (port, value) = body.split_once(' ').unwrap();
        assert_eq!(value, format!("Bearer {secret}"));
        ports.push(port.to_owned());
    }
    assert_eq!(ports[0], ports[1]);
    server.abort();
}

#[tokio::test]
async fn share_form_and_raw_download_share_a_password_attempt_limit() {
    use axum::{extract::ConnectInfo, http::header};
    use md_integrations::file_share::SharedUpload;
    use std::net::SocketAddr;

    let dir = std::env::temp_dir().join(format!("md-share-retry-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let path = dir.join("fixture.txt");
    std::fs::write(&path, "fixture").unwrap();
    let state = test_state(&dir);
    let id = state.file_share.lock().create_upload(SharedUpload(path), "fixture.txt".into(), 7, "VALID").unwrap().id;
    let app = build_router(state);
    let request = |peer: &str| Request::builder().uri(format!("/share/{id}"))
        .header(header::HOST, "localhost:3110")
        .extension(ConnectInfo(peer.parse::<SocketAddr>().unwrap()));
    let source = "192.0.2.21:1234";

    for _ in 0..6 {
        let response = app.clone().oneshot(request(source).header(header::ACCEPT, "text/html")
            .body(Body::empty()).unwrap()).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
    }
    for _ in 0..5 {
        let response = app.clone().oneshot(request(source).header("x-md-share-password", "wrong")
            .body(Body::empty()).unwrap()).await.unwrap();
        assert_eq!(response.status(), StatusCode::UNAUTHORIZED);
    }
    let blocked = app.clone().oneshot(request(source).method("POST")
        .header(header::CONTENT_TYPE, "application/x-www-form-urlencoded")
        .body(Body::from("password=VALID")).unwrap()).await.unwrap();
    assert_eq!(blocked.status(), StatusCode::TOO_MANY_REQUESTS);
    assert_eq!(blocked.headers()[header::CACHE_CONTROL], "no-store");
    let wait = blocked.headers()[header::RETRY_AFTER].to_str().unwrap().parse::<u8>().unwrap();
    assert!((1..=30).contains(&wait));
    let body = axum::body::to_bytes(blocked.into_body(), 32 * 1024).await.unwrap();
    assert!(String::from_utf8_lossy(&body).contains("Too many password attempts"));
    let different_source = app.oneshot(request("192.0.2.22:1234").header("x-md-share-password", "VALID")
        .body(Body::empty()).unwrap()).await.unwrap();
    assert_eq!(different_source.status(), StatusCode::OK);
    let body = axum::body::to_bytes(different_source.into_body(), 1024).await.unwrap();
    assert_eq!(body.as_ref(), b"fixture");
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn workspace_file_policy_is_scoped_and_keeps_application_state_private() {
    let base = std::env::temp_dir().join(format!("md-fs-scope-{}", uuid::Uuid::new_v4()));
    let mount = base.join("mount");
    let floor = mount.join("floor");
    let sibling = mount.join("other-floor");
    let private = floor.join("state");
    let project = floor.join("hive/projects/design");
    let worktree = floor.join("worktrees/designer");
    let registered = mount.join("registered");
    let outside = base.join("worktrees/outside");
    for path in [&private, &project, &worktree, &registered, &sibling, &outside] {
        std::fs::create_dir_all(path).unwrap();
        std::fs::write(path.join("notes.txt"), "scope-fixture").unwrap();
    }
    #[cfg(unix)]
    std::os::unix::fs::symlink(&outside, floor.join("outside-link")).unwrap();

    let mut state = test_state(&private);
    state.mounted_home = Some(mount.canonicalize().unwrap());
    state.config.lock().update(serde_json::json!({
        "harnessHome": floor, "registeredRepos": [registered, outside],
    })).unwrap();
    let app = build_router(state);
    let post = |route: &str, input: serde_json::Value| {
        app.clone().oneshot(Request::post(format!("/api/v1/fs/{route}"))
            .header("content-type", "application/json")
            .body(Body::from(input.to_string())).unwrap())
    };
    let read = |root: &std::path::Path, rel: &str| post("read", serde_json::json!({ "root": root, "rel": rel }));
    for root in [&project, &worktree, &registered] {
        assert_eq!(read(root, "notes.txt").await.unwrap().status(), StatusCode::OK);
    }
    for root in [&private, &outside, &sibling] {
        assert_eq!(read(root, "notes.txt").await.unwrap().status(), StatusCode::FORBIDDEN);
    }
    assert_eq!(read(&floor, "state/notes.txt").await.unwrap().status(), StatusCode::FORBIDDEN);
    assert_eq!(read(&floor, "../other-floor/notes.txt").await.unwrap().status(), StatusCode::FORBIDDEN);
    #[cfg(unix)]
    assert_eq!(read(&floor, "outside-link/notes.txt").await.unwrap().status(), StatusCode::FORBIDDEN);
    assert_eq!(post("write", serde_json::json!({ "root": floor, "rel": "state/notes.txt", "content": "edited" })).await.unwrap().status(), StatusCode::FORBIDDEN);
    assert_eq!(post("rename", serde_json::json!({ "root": floor, "from": "state", "to": "moved" })).await.unwrap().status(), StatusCode::FORBIDDEN);
    assert_eq!(std::fs::read_to_string(private.join("notes.txt")).unwrap(), "scope-fixture");
    let result = post("search", serde_json::json!({ "root": floor, "query": "scope-fixture" })).await.unwrap();
    let result: serde_json::Value = serde_json::from_slice(&axum::body::to_bytes(result.into_body(), 32_768).await.unwrap()).unwrap();
    let hits = result["hits"].as_array().unwrap();
    assert!(hits.iter().any(|hit| hit["rel"] == "hive/projects/design/notes.txt"));
    assert!(hits.iter().all(|hit| !hit["rel"].as_str().unwrap().starts_with("state/")));
    std::fs::remove_dir_all(base).unwrap();
}

#[tokio::test]
async fn fs_git_and_ide_routes_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-fs-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    std::fs::create_dir_all(&dir).unwrap();
    let floor = dir.join("floor");
    std::fs::create_dir_all(&floor).unwrap();
    let state = test_state(&dir.join("state"));
    state.config.lock().update(serde_json::json!({ "harnessHome": floor })).unwrap();
    let app = build_router(state);

    let create_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/fs/create")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "root": floor.to_string_lossy(),
                        "rel": "hello.txt"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(create_res.status(), StatusCode::OK);

    let write_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/fs/write")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "root": floor.to_string_lossy(),
                        "rel": "hello.txt",
                        "content": "phase-4-ok"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(write_res.status(), StatusCode::OK);

    let read_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/fs/read")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "root": floor.to_string_lossy(),
                        "rel": "hello.txt"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(read_res.status(), StatusCode::OK);

    let git_uri = format!("/api/v1/git/is-repo?cwd={}", dir.to_string_lossy());
    let git_res = app
        .clone()
        .oneshot(Request::builder().uri(git_uri).body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(git_res.status(), StatusCode::OK);

    let ide_dirty_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/ide/dirty")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"unsaved":2,"openFiles":["hello.txt"]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(ide_dirty_res.status(), StatusCode::OK);

    let ide_page_res = app
        .clone()
        .oneshot(Request::builder().uri("/ide").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(ide_page_res.status(), StatusCode::OK);

    let ide_state_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/ide/state")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(ide_state_res.status(), StatusCode::OK);

    for uri in [
        "/api/v1/cloud/list",
        "/api/v1/connections/list",
        "/api/v1/update/status",
        "/api/v1/license/status",
    ] {
        let res = app
            .clone()
            .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK, "failed silenced GET {uri}");
    }

    let analytics_res = app
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/analytics/funnel")
                .header("content-type", "application/json")
                .body(Body::from("{}"))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(analytics_res.status(), StatusCode::OK);

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn usage_memory_and_kg_routes_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-phase5-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home = dir.join("hive-home");
    std::fs::create_dir_all(&home).unwrap();
    let app = build_router(test_state(&dir));

    let cfg_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "harnessHome": home.to_string_lossy() }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(cfg_res.status(), StatusCode::OK);

    let limit_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/config/token-limit")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentId":"michael","limit":500000}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(limit_res.status(), StatusCode::OK);

    let mem_put = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri("/api/v1/memory/michael")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"content":"Always verify with cargo test."}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(mem_put.status(), StatusCode::OK);

    let mem_batch = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/memory")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentIds":["michael","missing","michael"]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(mem_batch.status(), StatusCode::OK);
    let body = axum::body::to_bytes(mem_batch.into_body(), 4096).await.unwrap();
    let batch: serde_json::Value = serde_json::from_slice(&body).unwrap();
    assert_eq!(
        batch,
        serde_json::json!({
            "ok": true,
            "memories": { "michael": "Always verify with cargo test.", "missing": "" }
        })
    );

    for agent_ids in [vec!["../outside"], vec!["michael"; 129]] {
        let invalid = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/memory")
                    .header("content-type", "application/json")
                    .body(Body::from(serde_json::json!({ "agentIds": agent_ids }).to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(invalid.status(), StatusCode::BAD_REQUEST);
    }

    let mem_search = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/memory/search?q=cargo")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(mem_search.status(), StatusCode::OK);

    let kg_ingest = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/kg/ingest")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"title":"Guide","text":"Floor sizing preserves viewport aspect."}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(kg_ingest.status(), StatusCode::OK);

    let kg_search = app
        .oneshot(
            Request::builder()
                .uri("/api/v1/kg/search?q=viewport")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(kg_search.status(), StatusCode::OK);

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn integrations_webhooks_share_and_realtime_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-phase6-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    std::fs::create_dir_all(&dir).unwrap();
    std::fs::create_dir_all(dir.join("hive/projects")).unwrap();
    std::fs::write(dir.join("hive/projects/report.txt"), "hello-share").unwrap();
    let state = test_state(&dir);
    state.config.lock()
        .update(serde_json::json!({"harnessHome": dir}))
        .unwrap();
    *state.webhooks.lock() = md_integrations::webhooks::WebhookRegistry::open(Some(&dir));
    let app = build_router(state);

    let set_secret = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/secrets")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"keyRef":"apikey:openai","kind":"provider","value":"sk-secret-12345"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(set_secret.status(), StatusCode::OK);

    let rt_key = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/realtime/has-key")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(rt_key.status(), StatusCode::OK);

    let wh_upsert = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/webhooks/endpoints")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"id":"gh","name":"GitHub","secret":"wh-sec","mode":"awaiting-approval"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(wh_upsert.status(), StatusCode::OK);

    let wh_post = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/webhooks/gh")
                .header("content-type", "application/json")
                .header("x-md-webhook-secret", "wh-sec")
                .body(Body::from(r#"{"message":"build passed"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(wh_post.status(), StatusCode::ACCEPTED);
    let reopened = md_integrations::webhooks::WebhookRegistry::open(Some(&dir));
    assert_eq!(reopened.list_history().len(), 1);

    let clear = app
        .clone()
        .oneshot(
            Request::builder()
                .method("DELETE")
                .uri("/api/v1/triggers/history")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"source":"webhook"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(clear.status(), StatusCode::OK);
    let reopened = md_integrations::webhooks::WebhookRegistry::open(Some(&dir));
    assert!(reopened.list_history().is_empty());

    let share_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/share")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "root": dir.to_string_lossy(),
                        "rel": "hive/projects/report.txt"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(share_res.status(), StatusCode::OK);
    let share_bytes = axum::body::to_bytes(share_res.into_body(), 1024 * 64)
        .await
        .unwrap();
    let share_json: serde_json::Value = serde_json::from_slice(&share_bytes).unwrap();
    let share_id = share_json["share"]["id"].as_str().unwrap();
    for endpoint in ["/api/v1/share/for-path", "/api/v1/share"] {
        let response = app.clone().oneshot(
            Request::builder().method("POST").uri(endpoint)
                .header("content-type", "application/json")
                .body(Body::from(serde_json::json!({
                    "root": dir.to_string_lossy(),
                    "rel": "hive/projects/report.txt",
                }).to_string())).unwrap(),
        ).await.unwrap();
        let result: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(response.into_body(), 8192).await.unwrap()).unwrap();
        assert_eq!(result["share"]["id"], share_id);
        assert!(result.get("password").is_none());
    }
    let bad_pass = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri(format!("/share/{share_id}"))
                .header("content-type", "application/x-www-form-urlencoded")
                .body(Body::from("password=incorrect"))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(bad_pass.status(), StatusCode::UNAUTHORIZED);
    let bad_html = String::from_utf8(
        axum::body::to_bytes(bad_pass.into_body(), 1024 * 64)
            .await
            .unwrap()
            .to_vec(),
    )
    .unwrap();
    assert!(
        bad_html.contains("Incorrect share password"),
        "unexpected wrong-password body: {bad_html}"
    );

    let save_int = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/integrations/save")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "record": {
                            "id": "stripe",
                            "label": "Stripe",
                            "kind": "custom-rest",
                            "baseUrl": "https://api.stripe.com/v1",
                            "authType": "bearer",
                            "secretRef": "int:stripe",
                            "templateId": "stripe",
                            "enabled": true,
                            "createdAt": 1,
                            "updatedAt": 1
                        },
                        "secret": "sk_test_123456"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(save_int.status(), StatusCode::OK);

    let list_int = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/integrations")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(list_int.status(), StatusCode::OK);
    let list_bytes = axum::body::to_bytes(list_int.into_body(), usize::MAX).await.unwrap();
    let list_json: serde_json::Value = serde_json::from_slice(&list_bytes).unwrap();
    assert_eq!(list_json[0]["id"], "stripe");
    assert_eq!(list_json[0]["hasSecret"], true);

    let del_int = app
        .oneshot(
            Request::builder()
                .method("DELETE")
                .uri("/api/v1/integrations/stripe")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(del_int.status(), StatusCode::OK);

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn frontend_and_catalog_routes_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-phase7-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    std::fs::create_dir_all(&dir).unwrap();
    let app = build_router(test_state(&dir));

    for uri in [
        "/",
        "/cth-web.js",
        "/ide.html",
        "/static/styles.css",
        "/static/app.js",
        "/favicon.ico",
        "/favicon-16x16.png",
        "/favicon-32x32.png",
        "/apple-touch-icon.png",
        "/android-chrome-192x192.png",
        "/android-chrome-512x512.png",
        "/site.webmanifest",
        "/api/v1/templates",
        "/api/v1/presets",
        "/api/v1/skills",
        "/api/v1/themes/workbench",
    ] {
        let res = app
            .clone()
            .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK, "failed GET {uri}");
    }
    for uri in ["/src/app.js", "/src-20261202-1/app.js"] {
        let res = app
            .clone()
            .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK, "failed GET {uri}");
        assert_eq!(
            res.headers()
                .get(axum::http::header::CACHE_CONTROL)
                .and_then(|v| v.to_str().ok()),
            Some("no-store"),
            "missing no-store Cache-Control on {uri}"
        );
    }

    let export_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/agents/export")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"id":"michael","name":"Michael"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(export_res.status(), StatusCode::OK);

    // Cross-origin & DNS-rebinding requests are rejected with 403.
    let evil_origin = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/tasks")
                .header("origin", "https://evil.example")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"id":"MD-99","title":"Blocked"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(evil_origin.status(), StatusCode::FORBIDDEN);

    let evil_host = app
        .oneshot(
            Request::builder()
                .uri("/api/v1/config")
                .header("host", "evil.example:3110")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(evil_host.status(), StatusCode::FORBIDDEN);

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn fixes_regression_suite_works() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-fixes-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home = dir.join("hive-home");
    std::fs::create_dir_all(&home).unwrap();
    let state = test_state(&dir);
    let app = build_router(state.clone());

    // 1. PtyEvent::Exit serializes camelCase fields (exitCode, startedAt).
    let exit_json = serde_json::to_value(PtyEvent::Exit {
        id: "pty-god".to_string(),
        exit_code: 0,
        signal: None,
        tail: String::new(),
        started_at: 42,
        stream_id: "stream".into(),
        offset: 0,
        generation: 1,
    })
    .unwrap();
    assert_eq!(exit_json["exitCode"], 0);
    assert_eq!(exit_json["startedAt"], 42);
    assert!(exit_json.get("exit_code").is_none());

    // 2. memory_status honors semanticMemory & embeddingModel config keys.
    let cfg_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "harnessHome": home.to_string_lossy(),
                        "semanticMemory": false,
                        "embeddingModel": "embeddinggemma"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(cfg_res.status(), StatusCode::OK);
    let mem_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/memory/status").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let mem_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(mem_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(mem_json["enabled"], false);
    assert_eq!(mem_json["model"], "embeddinggemma");

    // 3. Token limit accepts { period, cap } objects and token-limits/view returns structured view.
    let lim_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/config/token-limit")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentId":"god","limit":{"period":"week","cap":250000}}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(lim_res.status(), StatusCode::OK);
    let view_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/token-limits/view")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentIds":["god"]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let view_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(view_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(view_json["agents"]["god"]["limit"]["cap"], 250000);
    assert_eq!(view_json["agents"]["god"]["period"], "week");

    // 4. Webhooks batch save & status work, and persist disabled flag.
    let wh_save = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/webhooks/save")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"[{"id":"wh-1","name":"CI","secret":"sec-1","mode":"auto-dispatch","enabled":true}]"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(wh_save.status(), StatusCode::OK);
    let wh_st = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/webhooks/status").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let wh_st_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(wh_st.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(wh_st_json["running"], true);
    assert_eq!(wh_st_json["endpoints"][0]["id"], "wh-1");

    // 5. Integration delete removes custom secretRef cleanly.
    let save_int = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/integrations/save")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"record":{"id":"gh","label":"GH","baseUrl":"https://api.github.com","authType":"bearer","secretRef":"custom:gh-ref"},"secret":"ghp_secret123"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(save_int.status(), StatusCode::OK);
    let del_int = app
        .clone()
        .oneshot(
            Request::builder()
                .method("DELETE")
                .uri("/api/v1/integrations/gh")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(del_int.status(), StatusCode::OK);
    assert!(!state.secrets.lock().has_secret("custom:gh-ref"));

    // 6. ide/dirty clears openFiles when empty array is sent.
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/ide/dirty")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"unsaved":1,"openFiles":["a.rs"]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/ide/dirty")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"unsaved":0,"openFiles":[]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert!(state.ide.lock().open_files.is_empty());

    // 7. hive/send includes targets array and hive/human-mail-since surfaces human mail.
    let send_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/send")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"from":"god","msg":{"to":"human","subject":"Check","body":"Ready for review"}}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let send_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(send_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(send_json["message"]["targets"][0], "human");

    let mail_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/human-mail-since")
                .header("content-type", "application/json")
                .body(Body::from(r#"{}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let mail_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(mail_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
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
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/human-mail-since")
                    .header("content-type", "application/json")
                    .body(Body::from(serde_json::json!({ "god": cursor }).to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let payload: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(payload["god"]["count"].as_u64().unwrap_or(0), u64::from(expect_unread));
    }

    // 8. tools/status includes opencode.
    let tools_res = app
        .oneshot(Request::builder().uri("/api/v1/tools/status").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let tools_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(tools_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert!(
        tools_json
            .as_array()
            .unwrap()
            .iter()
            .any(|t| t["id"] == "engine:opencode")
    );

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn agent_file_templates_and_extended_endpoints_work() {
    let dir = std::env::temp_dir().join(format!("md-server-ext-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let state = test_state(&dir.join(".office-state"));
    state.config.lock().update(serde_json::json!({
        "harnessHome": dir.to_string_lossy().into_owned(),
        "registeredRepos": [dir.to_string_lossy().into_owned()]
    })).unwrap();
    let app = build_router(state.clone());

    let sample_file = serde_json::json!({
        "spec": "munder-difflin/agent@2",
        "name": "Research Analyst",
        "description": "Public source analyst",
        "parts": ["configs", "mcpServers", "skills", "memories"],
        "configs": {
            "provider": "claude",
            "role": "Research markets",
            "goal": "Write grounded briefs"
        },
        "mcpServers": [
            { "id": "mcp-fetch", "command": "npx", "args": ["-y", "fetch-mcp"] }
        ],
        "skills": [
            { "name": "brief-writer", "description": "Brief skill", "files": { "SKILL.md": "# Brief Writer\n" } }
        ],
        "memories": [
            { "content": "Always cite primary sources." }
        ]
    });

    // 1. agentFilePlan
    let plan_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/agent-file/plan")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "agentId": null, "file": sample_file }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(plan_res.status(), StatusCode::OK);
    let plan_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(plan_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(plan_json["ok"], true);
    assert!(!plan_json["changes"].as_array().unwrap().is_empty());

    // Seed analyst-1 in roster first (as UI does before agentFileApply / agentFileExport)
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "agents": [{
                            "id": "analyst-1",
                            "name": "Research Analyst",
                            "provider": "claude",
                            "description": "Initial role"
                        }],
                        "archived": [],
                        "restorable": []
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();

    // 2. agentFileApply -> agentFileExport -> skill-choices
    let accept_ids: Vec<String> = plan_json["changes"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|c| c["id"].as_str().map(ToString::to_string))
        .collect();
    let apply_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/agent-file/apply")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "agentId": "analyst-1",
                        "file": sample_file,
                        "accept": accept_ids,
                        "fresh": true
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let apply_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(apply_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(apply_json["ok"], true);
    assert_eq!(apply_json["card"]["name"], "Research Analyst");

    let exp_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/agent-file/export")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "agentId": "analyst-1", "parts": ["configs", "memories", "skills"] }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let exp_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(exp_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(exp_json["ok"], true);
    assert!(exp_json["json"].as_str().unwrap().contains("Research Analyst"));

    // 3. template save + list + delete
    let save_tpl = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/templates/pro/save")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": "My Custom Template",
                        "description": "Saved from web",
                        "file": sample_file,
                        "accepted": ["configs"]
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let save_tpl_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(save_tpl.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(save_tpl_json["ok"], true);
    let tpl_id = save_tpl_json["id"].as_str().unwrap().to_string();

    let del_tpl = app
        .clone()
        .oneshot(
            Request::builder()
                .method("DELETE")
                .uri(format!("/api/v1/templates/pro/{tpl_id}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let del_tpl_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(del_tpl.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(del_tpl_json["ok"], true);

    // 4. capabilitiesInstalled includes tools; agents/settings updates config
    let cap_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/catalog/capabilities/installed")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"cwds":[],"agentIds":[]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let cap_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(cap_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert!(cap_json["tools"].is_array());

    let set_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/agents/settings")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentId":"analyst-1","kind":"codexMemory","value":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let set_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(set_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert!(set_json["agentCodexMemoryOn"].as_array().unwrap().iter().any(|x| x == "analyst-1"));

    // 5. fs/upload + fs/raw (and 403 outside allowed roots) + share/inspect
    let up_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/fs/upload")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"name":"note.txt","base64":"SGVsbG8gd29ybGQ="}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let up_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(up_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(up_json["ok"], true);
    let uploaded_path = up_json["path"].as_str().unwrap().to_string();

    // Large attachment (> 2 MB default Axum limit, e.g. photo upload) succeeds via /api/v1/fs/upload.
    let large_bytes = vec![0xABu8; 2_500_000];
    let large_b64 =
        base64::Engine::encode(&base64::engine::general_purpose::STANDARD, &large_bytes);
    let large_body = serde_json::json!({
        "name": "photo.jpg",
        "base64": large_b64,
        "scope": "attachments"
    })
    .to_string();
    let large_up_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/fs/upload")
                .header("content-type", "application/json")
                .body(Body::from(large_body))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(large_up_res.status(), StatusCode::OK);
    let large_up_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(large_up_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(large_up_json["ok"], true);
    assert_eq!(large_up_json["bytes"], 2_500_000);

    let raw_ok = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/api/v1/fs/raw?path={uploaded_path}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(raw_ok.status(), StatusCode::OK);
    let raw_bytes = axum::body::to_bytes(raw_ok.into_body(), usize::MAX).await.unwrap();
    assert_eq!(raw_bytes.as_ref(), b"Hello world");

    let raw_forbidden = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/fs/raw?path=/etc/hosts")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(raw_forbidden.status(), StatusCode::FORBIDDEN);

    let inspect_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/share/inspect")
                .header("content-type", "application/json")
                .body(Body::from(serde_json::json!({ "paths": [uploaded_path] }).to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    let inspect_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(inspect_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(inspect_json[0]["ok"], true);
    assert_eq!(inspect_json[0]["size"], 11);

    // 6. kg/upload + integrations/activity + wake + screen-lines + usage/limits
    let kg_up = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/kg/upload")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"fileName":"brief.md","text":"Quantum caching design notes."}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let kg_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(kg_up.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(kg_json["ok"], true);

    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/integrations/save")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"record":{"id":"crm","label":"CRM","baseUrl":"https://example.com","authType":"bearer"},"secret":"tok"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let act_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/integrations/activity").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let act_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(act_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert!(!act_json.as_array().unwrap().is_empty());

    let limits_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/usage/limits").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let limits_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(limits_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(limits_json["engines"].as_array().unwrap().len(), 5);
    assert!(limits_json["engines"][0]["windows"].is_array());
    assert_eq!(limits_json["engines"][0]["engine"], "claude");

    let lines_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/screen-lines")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"ptyId":"none","lines":10}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let lines_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(lines_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(lines_json["ok"], true);

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn hive_bootstrap_hooks_temp_comms_and_wake_work() {
    let dir = std::env::temp_dir().join(format!("md-hive-e2e-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let state = test_state(&dir);
    state
        .config
        .lock()
        .update(serde_json::json!({
            "harnessHome": dir.to_string_lossy().into_owned(),
            "onboardingComplete": true
        }))
        .unwrap();
    let app = build_router(state.clone());
    let mut rx = state.events_tx.subscribe();

    // 1. Spawning Michael bootstraps COMMANDS.md, fleet.json, agent dirs, memory.md, and returns seedPrompt
    let spawn_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/spawn")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "id": "pty-god",
                        "cwd": dir.to_string_lossy().into_owned(),
                        "command": "/bin/sh",
                        "args": ["-c", "echo ready; cat >/dev/null"],
                        "provider": "opencode",
                        "resume": true,
                        "hive": { "id": "god", "name": "Michael", "provider": "opencode", "isGod": true }
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let spawn_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(spawn_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(spawn_json["ok"], true);
    assert_eq!(spawn_json["resumed"], false);
    let seed = spawn_json["seedPrompt"].as_str().unwrap();
    assert!(seed.contains("COMMANDS.md"));
    assert!(seed.contains("spawn-requests"));

    let hive_root = dir.join("hive");
    assert!(hive_root.join("COMMANDS.md").is_file());
    assert!(hive_root.join("fleet.json").is_file());
    assert!(hive_root.join("agents/god/inbox").is_dir());
    assert!(hive_root.join("agents/god/outbox").is_dir());
    assert!(hive_root.join("agents/god/memory.md").is_file());

    // 2. hive/send emits hive:enqueue for non-human recipients & Stop hook blocks while inbox non-empty
    let send_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/send")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"from":"human","msg":{"to":"god","act":"propose","subject":"Board update","body":"Add Q4 plan"}}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let send_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(send_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(send_json["ok"], true);

    let mut saw_enqueue = false;
    let mut saw_from_inbox = false;
    while let Ok(ev) = rx.try_recv() {
        if ev.channel == "hive:enqueue" && ev.payload["targetId"] == "god" {
            saw_enqueue = true;
            saw_from_inbox = ev.payload["fromInbox"] == true;
        }
    }
    assert!(saw_enqueue, "hive_send should emit hive:enqueue to wake god");
    assert!(saw_from_inbox, "hive_send enqueue should carry fromInbox: true");

    let hook_stop = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"hook_event_name":"Stop"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let hook_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(hook_stop.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert!(
        hook_json.get("decision").is_none(),
        "opencode Stop hook should never return blocking decision (avoids UI idle deadlock): {hook_json}"
    );

    // Wait for any in-flight step-2 DeliveryActor submit to settle and clear queued background wake
    // before step 2b exercises `/api/v1/pty/submit` directly in isolation.
    for _ in 0..40 {
        let active = state.db.lock().list_outbound(Some("god"), false).unwrap();
        let delivering = active
            .iter()
            .any(|i| i.state == md_db::QueueItemState::Delivering);
        for item in &active {
            if item.state != md_db::QueueItemState::Delivering {
                let _ = state.db.lock().cancel_outbound(&item.id);
            }
        }
        if !delivering {
            break;
        }
        tokio::time::sleep(std::time::Duration::from_millis(25)).await;
    }

    // 2b. A wake is a notification. The inbox item remains until the agent acknowledges it.
    let wake_text_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/hive/wake-text/god")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let wake_text_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(wake_text_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    let wake_str = wake_text_json.as_str().expect("wake-text should return string");
    assert!(wake_str.contains("md-hive inbox --claim"));
    assert!(!wake_str.contains("printed below"));
    assert!(!wake_str.contains("Add Q4 plan"));

    let submit_stuck = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/submit")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "ptyId": "pty-god",
                        "agentId": "god",
                        "provider": "opencode",
                        "text": wake_str,
                        "source": "queue"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let stuck_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(submit_stuck.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(stuck_json["ok"], true);
    assert_eq!(stuck_json["sent"], false);
    assert_eq!(stuck_json["result"]["outcome"], "stuck");

    // Now deliver with a simulated UserPromptSubmit hook triggered on `pty:began`
    let app_hook = app.clone();
    let wake_for_hook = wake_str.to_string();
    let mut began_rx = state.events_tx.subscribe();
    tokio::spawn(async move {
        while let Ok(ev) = began_rx.recv().await {
            if ev.channel == "pty:began" {
                let _ = app_hook
                    .oneshot(
                        Request::builder()
                            .method("POST")
                            .uri("/hook/god")
                            .header("authorization", "Bearer test-hook-token")
                            .header("content-type", "application/json")
                            .body(Body::from(
                                serde_json::json!({
                                    "hook_event_name": "UserPromptSubmit",
                                    "prompt": wake_for_hook
                                })
                                .to_string(),
                            ))
                            .unwrap(),
                    )
                    .await;
                break;
            }
        }
    });

    let submit_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/submit")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "ptyId": "pty-god",
                        "agentId": "god",
                        "provider": "opencode",
                        "text": wake_str,
                        "source": "queue"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let submit_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(submit_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(submit_json["ok"], true);
    assert_eq!(submit_json["sent"], true);
    assert_eq!(submit_json["result"]["outcome"], "submitted");
    assert_eq!(submit_json["result"]["proof"], "hook");

    let hook_stop_after = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"hook_event_name":"Stop"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let hook_after_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(hook_stop_after.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(
        hook_after_json.get("decision").is_none(),
        "OpenCode can stop after a notification: {hook_after_json}"
    );
    assert!(!state.hive.lock().inbox("god").is_empty());
    let token = state.broker.lock().grant_capability("god", vec![], false);
    let drain = |body: serde_json::Value| app.clone().oneshot(
        Request::post("/api/v1/hive/inbox/drain")
            .header("content-type", "application/json")
            .header("authorization", format!("Bearer {token}"))
            .body(Body::from(body.to_string())).unwrap()
    );
    let claim = drain(serde_json::json!({"claim":true})).await.unwrap();
    let claim: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(claim.into_body(), usize::MAX).await.unwrap()
    ).unwrap();
    assert_eq!(claim["messages"][0]["body"], "Add Q4 plan");
    let ack = drain(serde_json::json!({"receipts":[claim["messages"][0]["receipt"]]})).await.unwrap();
    assert_eq!(ack.status(), StatusCode::OK);
    assert!(state.hive.lock().inbox("god").is_empty());
    assert!(hive_root.join("agents/god/inbox/.done").is_dir());

    // 3. Temp spawn request spawns worker, routes outbox back to boss inbox, and handles exit pruning
    let req_dir = hive_root.join("spawn-requests");
    std::fs::create_dir_all(&req_dir).unwrap();
    std::fs::write(
        req_dir.join("test-worker.json"),
        serde_json::json!({
            "name": "Temp Analyst",
            "objective": "Write report and reply",
            "cwd": hive_root.join("projects/temp-report"),
            "command": "/bin/sh -c true",
            "provider": "opencode"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(&state);
    assert!(hive_root.join("agents/worker-test-worker/outbox").is_dir());
    let worker_inbox = state.hive.lock().inbox("worker-test-worker");
    assert!(worker_inbox.iter().any(|message| {
        message["body"].as_str().is_some_and(|body| {
            body.contains("Write report and reply")
                && body.contains("`\"$MD_BROWSER_CLI\" browse help`")
        })
    }));

    // Write a message from temp's outbox -> drain_outboxes -> arrives in god's inbox
    let out_file = hive_root.join("agents/worker-test-worker/outbox/done-1.json");
    std::fs::write(
        &out_file,
        r#"{"to":"god","act":"done","subject":"Finished","body":"Report saved"}"#,
    )
    .unwrap();
    let routed = state.hive.lock().drain_outboxes();
    assert_eq!(routed.len(), 1);
    assert_eq!(routed[0]["from"], "worker-test-worker");
    assert!(state
        .hive
        .lock()
        .inbox("god")
        .iter()
        .any(|m| m["from"] == "worker-test-worker" && m["act"] == "done"));

    // Wait briefly for `/bin/sh -c exit 0` to exit then prune
    tokio::time::sleep(std::time::Duration::from_millis(200)).await;
    md_server::worker_lifecycle::prune_exited_workers(&state);
    let hist_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/workers/history").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let hist_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(hist_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert!(hist_json
        .as_array()
        .unwrap()
        .iter()
        .any(|r| r["workerId"] == "worker-test-worker"));

    // Archived/ended temp worker cannot be resurrected via hive_wake
    let wake_arch = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/wake")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentId":"worker-test-worker"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let wake_arch_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(wake_arch.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(wake_arch_json["ok"], false);
    assert_eq!(wake_arch_json["skipped"], "archived");

    // Projects list discovers hive/projects/* subfolders
    std::fs::create_dir_all(hive_root.join("projects/acme-demo")).unwrap();
    let proj_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/projects/list").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let proj_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(proj_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(proj_json["projects"]
        .as_array()
        .unwrap()
        .iter()
        .any(|p| p["name"] == "acme-demo" && p["local"]["path"].is_string()));

    // Hook updates registry status (`working` on PreToolUse -> `idle` on Stop)
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"hook_event_name":"PreToolUse","tool_name":"bash"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(state.hive.lock().registry()["agents"]["god"]["status"], "working");
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"hook_event_name":"Stop"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(state.hive.lock().registry()["agents"]["god"]["status"], "idle");

    // /api/v1/config always merges default contextTrigger rules so auto-compact fires without manual setup
    let cfg_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/config").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let cfg_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(cfg_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(cfg_json["contextTrigger"]["compact"]["enabled"], true);
    assert_eq!(cfg_json["contextTrigger"]["compact"]["minContextPct"], 50);

    let _ = state.pty.kill("pty-god");
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn autonomy_delivery_breaker_tools_and_info_work() {
    let dir = std::env::temp_dir().join(format!("md-autonomy-{}", uuid::Uuid::new_v4()));
    std::fs::create_dir_all(&dir).unwrap();
    let state = test_state(&dir);
    let app = build_router(state.clone());

    // 1. /api/v1/info exposes host platform and arch
    let info_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/info").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let info_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(info_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(info_json["platform"], md_core::host_node_platform());
    assert_eq!(info_json["arch"], md_core::host_node_arch());

    // 2. /api/v1/tools/status returns prerequisite, memory, and engine rows
    let tools_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/tools/status").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let tools_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(tools_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    let tools_arr = tools_json.as_array().unwrap();
    assert!(tools_arr.iter().any(|t| t["id"] == "uv" && t["kind"] == "prerequisite"));
    assert!(tools_arr.iter().any(|t| t["id"] == "mempalace" && t["kind"] == "memory"));
    assert!(tools_arr.iter().any(|t| t["id"] == "engine:opencode" && t["kind"] == "engine"));

    // 3. control/auto-delivery persists autoDeliveryPausedAgents and toggles delivery control
    let ad_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/control/auto-delivery")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentId":"god","on":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let ad_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(ad_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(ad_json["ok"], true);
    assert_eq!(ad_json["snapshot"]["autoDeliveryPaused"], true);
    assert_eq!(
        state.config.lock().read().extra["autoDeliveryPausedAgents"]["god"],
        true
    );

    // 4. orchestratorMaySpawn=false keeps spawn-requests paused, maxConcurrentWorkers=2 reflects on /api/v1/workers
    app.clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "harnessHome": dir.to_string_lossy().into_owned(),
                        "orchestratorMaySpawn": false,
                        "maxConcurrentWorkers": 2,
                        "circuitBreaker": { "enabled": true, "hardStop": true, "repeatedToolLimit": 4 }
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert!(state.breaker.lock().config().hard_stop);
    let workers_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/workers").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let workers_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(workers_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(workers_json["maxWorkers"], 2);

    let hive_root = dir.join("hive");
    std::fs::create_dir_all(hive_root.join("spawn-requests")).unwrap();
    std::fs::write(
        hive_root.join("spawn-requests/blocked-temp.json"),
        serde_json::json!({
            "objective": "Hold until enabled",
            "cwd": hive_root.join("projects/demo").to_string_lossy().into_owned(),
            "command": "/bin/sh -c true"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(&state);
    assert!(hive_root.join("spawn-requests/blocked-temp.json").is_file());

    // Turn orchestratorMaySpawn back on -> spawns & creates hive/projects/demo
    app.clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"orchestratorMaySpawn":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    routes_hive::process_spawn_requests(&state);
    assert!(hive_root.join("spawn-requests/.done/blocked-temp.json").is_file());
    assert!(hive_root.join("projects/demo").is_dir());
    assert!(hive_root.join("PROTOCOL.md").is_file());
    assert!(hive_root.join("memory-index.md").is_file());

    // 5. /api/v1/pty/{id}/sleep-screen returns "" for live PTY
    let _ = state.pty.spawn(md_pty::manager::SpawnOptions {
        id: "pty-live-test".to_string(),
        cwd: dir.to_string_lossy().into_owned(),
        command: "/bin/sh".to_string(),
        args: vec!["-c".to_string(), "sleep 1".to_string()],
        cols: None,
        rows: None,
        env: std::collections::HashMap::new(),
        shell_script: None,
        provider: None,
        resume: None,
        hive: None,
    });
    let ss_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/pty/pty-live-test/sleep-screen")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let ss_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(ss_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(ss_json["screen"], "");
    let _ = state.pty.kill("pty-live-test");

    // 6. workspaces/ensure creates dirs under harnessHome & opencode plugin/permissions get injected
    let ws_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/workspaces/ensure")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"path":"Projects"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let ws_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(ws_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(ws_json["ok"], true);
    assert!(dir.join("Projects").is_dir());

    let mut oc_opts = md_pty::manager::SpawnOptions {
        id: "pty-god".to_string(),
        cwd: dir.join("Projects").to_string_lossy().into_owned(),
        command: "opencode".to_string(),
        args: vec!["--auto".to_string(), "--standalone".to_string()],
        cols: None,
        rows: None,
        env: std::collections::HashMap::new(),
        shell_script: None,
        provider: Some("opencode".to_string()),
        resume: None,
        hive: None,
    };
    let _ = crate::hive_bootstrap::prepare_agent_spawn(
        &state,
        &mut oc_opts,
        "god",
        "Michael",
        "opencode",
        true,
        None,
    );
    let oc_cfg: serde_json::Value = serde_json::from_str(
        oc_opts
            .env
            .get("OPENCODE_CONFIG_CONTENT")
            .expect("OPENCODE_CONFIG_CONTENT should be set"),
    )
    .unwrap();
    assert!(oc_cfg["permissions"].as_array().is_some());
    assert!(oc_cfg.get("permission").is_none());
    let oc_cli_cfg: serde_json::Value = serde_json::from_str(
        oc_opts
            .env
            .get("OPENCODE_CLI_CONFIG_CONTENT")
            .expect("OPENCODE_CLI_CONFIG_CONTENT should be set"),
    )
    .unwrap();
    assert_eq!(oc_cli_cfg["tabs"]["mode"], "off");
    assert_eq!(oc_cli_cfg["tabs"]["enabled"], false);
    assert!(hive_root.join("agents/god/hive-plugin/package.json").is_file());
    assert!(hive_root.join("agents/god/hive-plugin/index.mjs").is_file());
    assert_eq!(oc_opts.args, ["--auto", "--mini"]);

    // 7. context-trigger defaults + webhook inbound auto-dispatch into god inbox
    let ct_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/context-trigger").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let ct_json: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(ct_res.into_body(), usize::MAX).await.unwrap())
            .unwrap();
    assert_eq!(ct_json["compact"]["enabled"], true);

    let _ = state
        .webhooks
        .lock()
        .upsert_endpoint(md_integrations::webhooks::WebhookEndpointInput {
            id: "ci-hook".to_string(),
            name: "CI".to_string(),
            secret: "topsecret".to_string(),
            mode: md_integrations::webhooks::TriggerMode::AutoDispatch,
            extra: Default::default(),
        });
    let wh_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/webhooks/ci-hook")
                .header("content-type", "application/json")
                .header("x-md-webhook-secret", "topsecret")
                .body(Body::from(r#"{"message":"Deploy completed","title":"Build #42","from":"CI"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(wh_res.status(), StatusCode::OK);
    assert!(state
        .hive
        .lock()
        .inbox("god")
        .iter()
        .any(|m| m["from"] == "webhook" && m["body"].as_str().unwrap_or("").contains("Deploy completed")));

    // 8. Calling /api/v1/hive/wake on a live PTY while WS listener is subscribed must NOT emit `hive:enqueue` loop
    let mut wake_rx = state.events_tx.subscribe();
    let _ = state.pty.spawn(md_pty::manager::SpawnOptions {
        id: "pty-god".to_string(),
        cwd: dir.to_string_lossy().into_owned(),
        command: "/bin/sh".to_string(),
        args: vec!["-c".to_string(), "sleep 1".to_string()],
        cols: None,
        rows: None,
        env: std::collections::HashMap::new(),
        shell_script: None,
        provider: None,
        resume: None,
        hive: None,
    });
    let wake_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/wake")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"agentId":"god"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(wake_res.status(), StatusCode::OK);
    while let Ok(ev) = wake_rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:enqueue",
            "hive_wake must never re-emit hive:enqueue back into the UI queue on live PTYs"
        );
    }
    let _ = state.pty.kill("pty-god");

    // 9. /api/v1/hive/ended-agents returns exited non-worker agents and omits live ones
    state.ended_agents.lock().insert(
        "analyst-1".to_string(),
        state::EndedAgentRecord {
            agent_id: "analyst-1".to_string(),
            exit_code: 0,
            signal: None,
            print_mode: false,
            at: 12345,
        },
    );
    let ended_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/hive/ended-agents")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let ended_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(ended_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(ended_json
        .as_array()
        .unwrap()
        .iter()
        .any(|e| e["agentId"] == "analyst-1"));

    // 10. switch-clear-gate holds when a subagent tool call is open and releases on PostToolUse
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"hook_event_name":"PreToolUse","tool_name":"Agent","tool_use_id":"sub-1"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let gate_hold = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/hive/switch-clear-gate/god")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let gate_hold_val: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(gate_hold.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(gate_hold_val, "hold");

    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"hook_event_name":"PostToolUse","tool_name":"Agent","tool_use_id":"sub-1"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let gate_go = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/hive/switch-clear-gate/god")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let gate_go_val: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(gate_go.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(gate_go_val, "go");

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn projects_worktrees_and_asked_compact_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-parity-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home_dir = dir.join("home");
    let state = test_state(&dir);
    let app = build_router(state.clone());

    let cfg_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "harnessHome": home_dir.to_string_lossy(),
                        "orchestratorMaySpawn": true
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(cfg_res.status(), StatusCode::OK);

    // Spawn request without `cwd` defaults to `<hive>/projects/<worker_id>`, initializes git repo + commit,
    // adds `/projects/` to `hive/.gitignore`, and creates an isolated git worktree under `<home>/worktrees/`.
    let sr_dir = home_dir.join("hive/spawn-requests");
    std::fs::create_dir_all(&sr_dir).unwrap();
    std::fs::write(
        sr_dir.join("anvil-research.json"),
        serde_json::json!({
            "name": "Anvil Research",
            "objective": "Verify isolated worktree spawn",
            "command": "/bin/sh -c true"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(&state);

    assert!(sr_dir.join(".done/anvil-research.json").is_file());
    let default_proj = home_dir.join("hive/projects/worker-anvil-research");
    assert!(default_proj.join(".git").exists());
    assert!(md_git::is_repo_sync(&default_proj));
    let expected_wt = home_dir.join("worktrees/worker-anvil-research");
    assert!(expected_wt.is_dir());
    assert!(md_git::is_repo_sync(&expected_wt));
    for (path, can_measure) in [(&expected_wt, true), (&default_proj, false)] {
        let response = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/worktrees/size")
                    .header("content-type", "application/json")
                    .body(Body::from(serde_json::json!({ "path": path }).to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        let body = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
        let bytes: Option<u64> = serde_json::from_slice(&body).unwrap();
        assert_eq!(bytes.is_some(), can_measure);
    }
    let hive_gi = std::fs::read_to_string(home_dir.join("hive/.gitignore")).unwrap();
    assert!(hive_gi.contains("/projects/"));

    // `/api/v1/projects/list` includes `local.git: true`
    let proj_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/projects/list").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let proj_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(proj_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(proj_json["projects"]
        .as_array()
        .unwrap()
        .iter()
        .any(|p| p["name"] == "worker-anvil-research" && p["local"]["git"] == true));

    // workspaces/ensure inside `<hive>/projects/<name>` also initializes its git repo
    let launcher_proj = home_dir.join("hive/projects/launcher-proj");
    let ens_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/workspaces/ensure")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "path": launcher_proj.to_string_lossy() }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(ens_res.status(), StatusCode::OK);
    assert!(md_git::is_repo_sync(&launcher_proj));

    // compact-requests enforces AskedCompact: accepts live registered agent, rejects second within cooldown,
    // and clears waiting list once `/compact` goes through `note_agent_prompt_submitted`.
    state.sync_hive_home();
    state
        .hive
        .lock()
        .register_worker(
            "god",
            serde_json::json!({
                "id": "god",
                "name": "Michael",
                "provider": "opencode",
                "isGod": true,
                "archived": false
            })
            .as_object()
            .unwrap()
            .clone(),
        )
        .unwrap();
    let _ = state.pty.spawn(md_pty::manager::SpawnOptions {
        id: "pty-god".into(),
        cwd: home_dir.to_string_lossy().into_owned(),
        command: "/bin/sh".into(),
        args: vec!["-c".into(), "sleep 2".into()],
        cols: Some(80),
        rows: Some(24),
        env: Default::default(),
        shell_script: None,
        provider: Some("opencode".into()),
        resume: None,
        hive: None,
    });

    let cr_dir = home_dir.join("hive/compact-requests");
    std::fs::create_dir_all(&cr_dir).unwrap();
    std::fs::write(
        cr_dir.join("ask1.json"),
        r#"{"agent":"god","reason":"high ctx"}"#,
    )
    .unwrap();
    routes_hive::run_compact_and_clear_requests(&state);
    assert!(cr_dir.join(".done/ask1.json").is_file());
    assert_eq!(state.asked_compact.lock().waiting(), vec!["god".to_string()]);

    // Duplicate while waiting -> moved to .failed
    std::fs::write(
        cr_dir.join("ask2.json"),
        r#"{"agent":"god","reason":"dup"}"#,
    )
    .unwrap();
    routes_hive::run_compact_and_clear_requests(&state);
    assert!(cr_dir.join(".failed/ask2.json").is_file());

    // Delivering `/compact` clears AskedCompact waiting state
    routes_hive::note_agent_prompt_submitted(
        &state,
        "god",
        "/compact",
        "submitted",
        10,
        false,
        Some("opencode"),
    );
    assert!(state.asked_compact.lock().waiting().is_empty());

    // Agy uses workspace-scoped MCP/hook configuration and a per-agent state folder.
    let mut agy_opts = md_pty::manager::SpawnOptions {
        id: "pty-agy-1".into(),
        cwd: home_dir.to_string_lossy().into_owned(),
        command: "agy".into(),
        args: vec![],
        cols: None,
        rows: None,
        env: Default::default(),
        shell_script: None,
        provider: Some("agy".into()),
        resume: None,
        hive: None,
    };
    crate::hive_bootstrap::prepare_agent_spawn(
        &state, &mut agy_opts, "agy1", "Agy Worker", "agy", false, None,
    )
    .unwrap();
    assert!(home_dir.join(".agents/hooks.json").is_file());
    assert!(home_dir.join("hive/agents/agy1").is_dir());

    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/hook/god")
                .header("authorization", "Bearer test-hook-token")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"hook_event_name":"BeforeAgent","prompt":"ship agy fix"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(
        state.hive.lock().registry()["agents"]["god"]["status"],
        "working"
    );
    assert!(state
        .hooks
        .proof
        .lock()
        .prompt_seen("god", 0, "shipagyfix"));

    // Durable hire-requests flow: respects orchestratorMayAddLasting + hireRunnerReady + creates project repo + files .done
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"orchestratorMayAddLasting":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/hire-runner-ready")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let mut hire_rx = state.events_tx.subscribe();
    let hr_dir = home_dir.join("hive/hire-requests");
    std::fs::create_dir_all(&hr_dir).unwrap();
    std::fs::write(
        hr_dir.join("add-designer.json"),
        r#"{"name":"Designer","configs":{"role":"Visual designer","provider":"opencode"}}"#,
    )
    .unwrap();
    routes_hive::process_hire_requests(&state);
    assert!(hr_dir.join(".inflight-add-designer.json").is_file());
    assert!(md_git::is_repo_sync(&home_dir.join("hive/projects/agents/designer")));
    let mut saw_hire_ev = false;
    while let Ok(ev) = hire_rx.try_recv() {
        if ev.channel == "hire:request" && ev.payload["agentId"] == "designer" {
            saw_hire_ev = true;
        }
    }
    assert!(saw_hire_ev);

    let hd_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/hire-done")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"reqId":"add-designer","answer":{"ok":true,"provider":"opencode"}}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(hd_res.status(), StatusCode::OK);
    assert!(hr_dir.join(".done/add-designer.json").is_file());
    assert!(state
        .hive
        .lock()
        .inbox("god")
        .iter()
        .any(|m| m["subject"].as_str().unwrap_or("").contains("Designer")));

    // Flat `munder-difflin/hire@1` hire request maps `description` -> `card.role` and top-level fields.
    let mut flat_rx = state.events_tx.subscribe();
    std::fs::write(
        hr_dir.join("add-researcher.json"),
        r#"{"spec":"munder-difflin/hire@1","name":"Researcher","description":"Market analyst","goal":"Cite every claim","provider":"opencode","character":"oscar","accent":"peach","isolate":false}"#,
    )
    .unwrap();
    routes_hive::process_hire_requests(&state);
    let mut flat_card: Option<serde_json::Value> = None;
    while let Ok(ev) = flat_rx.try_recv() {
        if ev.channel == "hire:request" && ev.payload["agentId"] == "researcher" {
            flat_card = Some(ev.payload["card"].clone());
        }
    }
    let flat_card = flat_card.expect("flat hire:request emitted");
    assert_eq!(flat_card["role"], "Market analyst");
    assert_eq!(flat_card["goal"], "Cite every claim");
    assert_eq!(flat_card["provider"], "opencode");
    assert_eq!(flat_card["character"], "oscar");
    assert_eq!(flat_card["accent"], "peach");
    assert_eq!(flat_card["isolate"], false);

    let _ = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/hire-done")
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"reqId":"add-researcher","answer":{"ok":true,"provider":"opencode"}}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert!(hr_dir.join(".done/add-researcher.json").is_file());

    let _ = state.pty.kill("pty-god");
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn reset_all_kills_ptys_and_clears_state() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-reset-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home_dir = dir.join("home");
    std::fs::create_dir_all(&home_dir).unwrap();
    let state = test_state(&dir);
    let app = build_router(state.clone());

    // 1. Configure harnessHome + save roster + record hook/compact state + spawn pty-god.
    let cfg_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "harnessHome": home_dir.to_string_lossy(),
                        "onboardingComplete": true
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(cfg_res.status(), StatusCode::OK);

    let roster_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "agents": [{ "id": "god", "name": "Michael", "ptyId": "pty-god", "status": "idle" }],
                        "archived": [],
                        "restorable": []
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(roster_res.status(), StatusCode::OK);

    state.hooks.handle_hook(
        "god",
        &serde_json::json!({ "hook_event_name": "SessionStart", "session_id": "sess-1", "model": "opus" }),
        None,
        None,
        None,
        None,
    );
    state.asked_compact.lock().ask("god", 100);
    state
        .hire_runner_ready
        .store(true, std::sync::atomic::Ordering::Relaxed);

    // Seed old tasks, orders, agent memory, palace, and preserved browser-runtime/model-catalog.
    let _ = state.db.lock().create_order("ord-stale", "Old prompt", "human", 0, 100);
    let _ = std::fs::create_dir_all(home_dir.join("hive/agents/god/inbox"));
    let _ = std::fs::write(home_dir.join("hive/agents/god/memory.md"), "stale memory");
    let _ = std::fs::write(home_dir.join("hive/tasks.json"), r#"{"tasks":[{"id":"OLD-1"}]}"#);
    let _ = std::fs::create_dir_all(home_dir.join("palace"));
    let _ = std::fs::write(home_dir.join("palace/chroma.sqlite3"), "stale palace");
    let _ = std::fs::create_dir_all(home_dir.join("hive/projects/brandkit"));
    let _ = std::fs::write(home_dir.join("hive/projects/brandkit/logo.svg"), "<svg/>");
    let _ = std::fs::create_dir_all(dir.join("browser-runtime"));
    let _ = std::fs::write(dir.join("browser-runtime/keep.txt"), "ok");
    let _ = std::fs::create_dir_all(dir.join("model-catalog"));
    let _ = std::fs::write(dir.join("model-catalog/keep.txt"), "ok");

    let spawn_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/spawn")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "id": "pty-god",
                        "cwd": home_dir.to_string_lossy(),
                        "command": "/bin/sh",
                        "args": ["-c", "sleep 30"],
                        "provider": "opencode"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(spawn_res.status(), StatusCode::OK);
    assert_eq!(state.pty.list().len(), 1);

    // 2. Call POST /api/v1/reset.
    let reset_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/reset")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(reset_res.status(), StatusCode::OK);

    // 3. Assert live PTYs are gone, config.json was wiped, and runtime state was cleared.
    let list_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/pty/list").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let list_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(list_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(list_json, serde_json::json!([]));

    let cfg_after_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/config").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let cfg_after: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(cfg_after_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(cfg_after["onboardingComplete"], false);
    assert!(cfg_after["harnessHome"].is_null());
    assert!(state.db.lock().list_orders(10).unwrap().is_empty(), "orders must be cleared on reset");
    assert!(!home_dir.join("roster.json").exists(), "old roster.json must be wiped on reset");
    assert!(!home_dir.join("hive/tasks.json").exists(), "old tasks.json must be wiped on reset");
    assert!(!home_dir.join("hive/agents/god/memory.md").exists(), "old agent memory must be wiped on reset");
    assert!(!home_dir.join("palace").exists(), "old palace must be wiped on reset");
    assert!(home_dir.join("hive/projects/brandkit/logo.svg").exists(), "user project files stay intact");
    assert!(dir.join("browser-runtime/keep.txt").exists(), "browser-runtime stays intact");
    assert!(dir.join("model-catalog/keep.txt").exists(), "model-catalog stays intact");

    let roster_after_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/roster").body(Body::empty()).unwrap())
        .await
        .unwrap();
    let roster_after: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(roster_after_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(roster_after.is_null());
    assert!(state.hooks.session_by_id.lock().is_empty());
    assert!(state.hooks.model_by_id.lock().is_empty());
    assert!(state.asked_compact.lock().waiting().is_empty());
    assert!(!state
        .hire_runner_ready
        .load(std::sync::atomic::Ordering::Relaxed));

    // 4. Re-spawning `pty-god` after reset succeeds immediately (not blocked by stale pty-god).
    let spawn2_res = app
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/pty/spawn")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "id": "pty-god",
                        "cwd": home_dir.to_string_lossy(),
                        "command": "/bin/sh",
                        "args": ["-c", "sleep 30"],
                        "provider": "opencode"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(spawn2_res.status(), StatusCode::OK);
    let spawn2_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(spawn2_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(spawn2_json["ok"], true);

    state.pty.kill_all();
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn worker_release_cleans_worktree_logs_unread_mail_and_seeds_artifacts() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-rel-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home_dir = dir.join("HarnessReleaseTest");
    std::fs::create_dir_all(&home_dir).unwrap();
    let state = test_state(&dir);
    let app = build_router(state.clone());

    let cfg_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "harnessHome": home_dir.to_string_lossy(),
                        "orchestratorMaySpawn": true
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(cfg_res.status(), StatusCode::OK);
    let cfg_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(cfg_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(cfg_json["orchestratorMayAddLasting"], true);
    assert_eq!(cfg_json["maxConcurrentWorkers"], 4);

    // Spawn temp into a project folder under hive/projects/acme
    let sr_dir = home_dir.join("hive/spawn-requests");
    std::fs::create_dir_all(&sr_dir).unwrap();
    std::fs::write(
        sr_dir.join("poster-task.json"),
        serde_json::json!({
            "name": "Poster Temp",
            "objective": "Very long objective text that should stay out of registry role",
            "provider": "opencode",
            "command": "/bin/sh -c 'sleep 30'"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(&state);

    // Verify role is "temp", startedAt is recorded, identity.md / handoff.md / tui.json / hive/bin exist.
    let reg = state.hive.lock().registry();
    assert_eq!(reg["agents"]["worker-poster-task"]["role"], "temp");
    assert!(reg["agents"]["worker-poster-task"]["startedAt"].is_u64());
    assert!(home_dir.join("hive/agents/worker-poster-task/identity.md").is_file());
    assert!(home_dir.join("hive/agents/worker-poster-task/handoff.md").is_file());
    assert!(home_dir.join("hive/agents/worker-poster-task/.opencode/tui.json").is_file());
    assert!(home_dir.join("hive/bin/md-models").is_file());
    assert!(home_dir.join("hive/bin/md-limits").is_file());
    let wt_dir = home_dir.join("worktrees/worker-poster-task");
    assert!(wt_dir.is_dir());

    // Add an extra unread message to worker's inbox so release triggers `[worker released — mail filed unread]`
    let _ = state.hive.lock().send_message(
        serde_json::json!({
            "to": "worker-poster-task",
            "act": "request",
            "subject": "QA defect",
            "body": "Fix glyph",
        }),
        "god",
    );

    // Worker writes a file in its worktree and signals done via outbox.
    std::fs::write(wt_dir.join("poster.txt"), "done").unwrap();
    let outbox = home_dir.join("hive/agents/worker-poster-task/outbox");
    std::fs::write(
        outbox.join("done.json"),
        r#"{"to":"god","act":"done","subject":"Poster complete","body":"All done"}"#,
    )
    .unwrap();
    routes_hive::process_outboxes_tick(&state);

    // Keep the unintegrated deliverable available for QA and integration.
    assert!(wt_dir.join("poster.txt").is_file());
    assert!(state.preserved_worktrees.lock().values().any(|w| w.worker_id == "worker-poster-task"));
    let proj_dir = home_dir.join("hive/projects/worker-poster-task");
    let log_raw = std::fs::read_to_string(home_dir.join("hive/log.jsonl")).unwrap();
    assert!(log_raw.contains("\"kind\":\"inbox-settled\""));
    assert!(log_raw.contains("\"kind\":\"archive\""));
    assert!(md_git::is_repo_sync(&proj_dir));
    let god_inbox = state.hive.lock().inbox("god");
    assert!(god_inbox.iter().any(|m| {
        m["from"] == "temps"
            && m["subject"]
                .as_str()
                .unwrap_or("")
                .contains("[worker released — mail filed unread] worker-poster-task")
    }));

    state.pty.kill_all();
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn damaged_backup_keeps_live_workspace_and_database() {
    use std::fs;

    let root = std::env::temp_dir().join(format!("md-damaged-backup-{}", uuid::Uuid::new_v4()));
    let data = root.join("data");
    let home = root.join("workspace");
    let stage = root.join("archive");
    fs::create_dir_all(data.join("backups")).unwrap();
    fs::create_dir_all(&home).unwrap();
    fs::create_dir_all(stage.join("data")).unwrap();
    fs::create_dir_all(stage.join("home")).unwrap();
    fs::write(home.join("project.txt"), "current project").unwrap();
    fs::write(stage.join("home/project.txt"), "old project").unwrap();
    fs::write(stage.join("data/harness.db"), b"damaged database").unwrap();
    fs::write(
        stage.join("manifest.json"),
        serde_json::json!({
            "version": 1, "app": "duman-office", "createdAt": "", "createdAtMs": 0,
            "items": ["home/project.txt", "data/harness.db"],
        })
        .to_string(),
    )
    .unwrap();

    let name = "damaged.tar.gz";
    let tar = std::process::Command::new("tar")
        .arg("-czf")
        .arg(data.join("backups").join(name))
        .arg("-C")
        .arg(&stage)
        .args(["manifest.json", "data", "home"])
        .status()
        .unwrap();
    assert!(tar.success());
    let state = test_state(&data);
    *state.db.lock() = PersistStore::open(data.join("harness.db")).unwrap();
    state
        .db
        .lock()
        .set_kv("keep", &serde_json::json!(true))
        .unwrap();

    let res = build_router(state.clone())
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/restore")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": name, "targetHome": home, "cleanDirty": true,
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let reply: serde_json::Value =
        serde_json::from_slice(&axum::body::to_bytes(res.into_body(), 8192).await.unwrap())
            .unwrap();
    assert_eq!(reply["ok"], false, "{reply}");
    assert!(
        reply["error"].as_str().unwrap().contains("SQLite"),
        "{reply}"
    );
    assert_eq!(
        state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst),
        0
    );
    assert_eq!(
        fs::read_to_string(home.join("project.txt")).unwrap(),
        "current project"
    );
    let saved = PersistStore::open(data.join("harness.db")).unwrap();
    assert_eq!(saved.get_kv("keep").unwrap(), Some(serde_json::json!(true)));
    drop(saved);
    drop(state);
    fs::remove_dir_all(root).unwrap();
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
async fn backup_create_inspect_dirty_restore_and_epoch_guard_work() {
    let dir = std::env::temp_dir().join(format!(
        "md-srv-backup-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let home_dir = dir.join("home");
    std::fs::create_dir_all(home_dir.join("hive/projects/demo")).unwrap();
    std::fs::create_dir_all(home_dir.join("worktrees/temp-wt")).unwrap();
    std::fs::write(home_dir.join("hive/projects/demo/note.txt"), "important project").unwrap();
    std::fs::write(home_dir.join("hive/board.md"), "# Board\nSaved plan\n").unwrap();
    std::fs::write(home_dir.join("hive/log.jsonl"), "{\"kind\":\"noise\"}\n").unwrap();

    let state = test_state(&dir);
    // Real file-backed DB in data_dir so backup/restore exercises SQLite swap.
    *state.db.lock() = PersistStore::open(dir.join("harness.db")).unwrap();
    state.db.lock().set_kv("k1", &serde_json::json!("v1")).unwrap();
    std::fs::write(dir.join("broker-master.key"), "secret-key").unwrap();
    std::fs::write(dir.join("integration-secrets.json"), "{\"openai\":\"sk-secret\"}").unwrap();
    state
        .config
        .lock()
        .update(serde_json::json!({
            "onboardingComplete": true,
            "harnessHome": home_dir.to_string_lossy(),
            "godName": "Altan"
        }))
        .unwrap();
    state.sync_hive_home();
    let app = build_router(state.clone());

    // Spawn a live PTY; create without stopFirst must refuse and request stop.
    let _ = state.pty.spawn(SpawnOptions {
        id: "pty-god".into(),
        command: "/bin/sh".into(),
        args: vec!["-c".into(), "sleep 30".into()],
        cwd: home_dir.to_string_lossy().into_owned(),
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        provider: Some("opencode".into()),
        resume: None,
        shell_script: None,
        hive: None,
    });

    let refuse_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/create")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"stopFirst":false}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let refuse_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(refuse_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(refuse_json["ok"], false);
    assert_eq!(refuse_json["needsStop"], true);

    // Create backup with stopFirst=true.
    let create_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/create")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"stopFirst":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let create_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(create_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(create_json["ok"], true, "backup create failed: {create_json}");
    let bname = create_json["backup"]["name"].as_str().unwrap().to_string();
    assert!(state.pty.list().is_empty());

    // Verify tar excludes secrets, worktrees, and log.jsonl.
    let archive_path = dir.join("backups").join(&bname);
    let tar_ls = std::process::Command::new("/usr/bin/tar")
        .arg("-tzf")
        .arg(&archive_path)
        .output()
        .unwrap();
    let listing = String::from_utf8_lossy(&tar_ls.stdout);
    assert!(!listing.contains("broker-master.key"));
    assert!(!listing.contains("integration-secrets.json"));
    assert!(!listing.contains("worktrees"));
    assert!(!listing.contains("log.jsonl"));
    assert!(listing.contains("home/hive/projects/demo/note.txt"));

    // Make target folder dirty with leftover file, modify board & DB, test restore guard.
    std::fs::write(home_dir.join("leftover-dirty.txt"), "stale").unwrap();
    std::fs::write(home_dir.join("hive/board.md"), "corrupted").unwrap();
    state.db.lock().clear_all().unwrap();

    let dirty_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/restore")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "name": bname, "cleanDirty": false }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let dirty_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(dirty_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(dirty_json["ok"], false);
    assert_eq!(dirty_json["needsClean"], true);

    // Clean restore wipes dirty file, restores board/project/db, preserves secrets, bumps epoch.
    let restore_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/restore")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "name": bname, "cleanDirty": true }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let restore_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(restore_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(restore_json["ok"], true, "restore failed: {restore_json}");
    assert!(!home_dir.join("leftover-dirty.txt").exists());
    assert_eq!(
        std::fs::read_to_string(home_dir.join("hive/board.md")).unwrap(),
        "# Board\nSaved plan\n"
    );
    assert_eq!(
        std::fs::read_to_string(dir.join("broker-master.key")).unwrap(),
        "secret-key"
    );
    assert_eq!(
        state.db.lock().get_kv("k1").unwrap(),
        Some(serde_json::json!("v1"))
    );

    // Stale x-md-epoch header on PUT /api/v1/roster is rejected with 409 Conflict.
    let stale_put = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri("/api/v1/roster")
                .header("content-type", "application/json")
                .header("x-md-epoch", "0")
                .body(Body::from(r#"{"agents":[],"archived":[],"restorable":[]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(stale_put.status(), StatusCode::CONFLICT);

    // Custom backup folder validation: reject file path, accept writable directory.
    let bad_file = dir.join("not-a-dir.txt");
    std::fs::write(&bad_file, "x").unwrap();
    let bad_dir_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/set-dir")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "path": bad_file.to_string_lossy() }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let bad_dir_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(bad_dir_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(bad_dir_json["ok"], false);
    assert_eq!(bad_dir_json["dirCheck"]["writable"], false);

    let custom_dir = dir.join("custom-backups");
    let good_dir_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/set-dir")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "path": custom_dir.to_string_lossy() }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let good_dir_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(good_dir_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(good_dir_json["ok"], true);
    assert_eq!(good_dir_json["dirCheck"]["writable"], true);
    assert!(custom_dir.is_dir());

    // Nested floor inside current harnessHome is refused without creating the directory.
    let nested_floor = home_dir.join("nested-floor");
    let nested_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/floor/switch")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "harnessHome": nested_floor.to_string_lossy() })
                        .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let nested_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(nested_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(nested_json["ok"], false);
    assert_eq!(nested_json["refusal"], "nested-floor");
    assert!(!nested_floor.exists());

    // Switching to a second sibling floor creates the folder, records recentHives, and bumps resetEpoch.
    state.db.lock().set_kv("floor-proof", &serde_json::json!("first")).unwrap();
    let floor2 = dir.join("floor-two");
    let switch_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/floor/switch")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "harnessHome": floor2.to_string_lossy() }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let switch_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(switch_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(switch_json["ok"], true);
    assert!(floor2.is_dir());
    assert_eq!(state.db.lock().get_kv("floor-proof").unwrap(), None);
    state.db.lock().set_kv("floor-proof", &serde_json::json!("second")).unwrap();
    let cfg_after_switch = state.config.lock().read();
    assert_eq!(
        cfg_after_switch.harness_home.as_deref(),
        Some(floor2.to_string_lossy().as_ref())
    );
    assert!(cfg_after_switch
        .recent_hives
        .contains(&home_dir.to_string_lossy().to_string()));

    // Deleting active floor2 on disk still allows switching cleanly back to home_dir.
    std::fs::remove_dir_all(&floor2).unwrap();
    let recover_res = app
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/floor/switch")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "harnessHome": home_dir.to_string_lossy() }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let recover_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(recover_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(recover_json["ok"], true);
    assert_eq!(state.db.lock().get_kv("floor-proof").unwrap().unwrap(), "first");
    assert_eq!(
        state.config.lock().read().harness_home.as_deref(),
        Some(home_dir.to_string_lossy().as_ref())
    );

    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn fresh_install_backup_import_inspect_and_restore_boots_cleanly() {
    use base64::Engine as _;

    let root = std::env::temp_dir().join(format!(
        "md-fresh-restore-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let src_data = root.join("src-data");
    let src_home = root.join("src-home");
    let src_backups = root.join("src-backups");
    let fresh_data = root.join("fresh-data");
    let fresh_target = root.join("fresh-target");
    std::fs::create_dir_all(src_home.join("hive/agents")).unwrap();
    std::fs::create_dir_all(src_home.join("agent1/.crush")).unwrap();
    std::fs::write(src_home.join("agent1/.crush/state.txt"), "kept").unwrap();
    std::fs::create_dir_all(&src_backups).unwrap();
    std::fs::create_dir_all(&fresh_data).unwrap();
    std::fs::create_dir_all(&fresh_target).unwrap();
    std::fs::write(
        src_home.join("roster.json"),
        serde_json::json!({
            "agents": [{
                "id": "god",
                "name": "Dwight",
                "provider": "claude",
                "cwd": src_home.to_string_lossy(),
                "isGod": true
            }, {
                "id": "account-exec",
                "name": "Account executive",
                "provider": "opencode",
                "cwd": src_home.join("agent1").to_string_lossy(),
                "isGod": false
            }, {
                "id": "worker-temp-1",
                "name": "Temp worker",
                "description": "temp",
                "provider": "opencode",
                "cwd": src_home.join("worktrees/worker-temp-1").to_string_lossy(),
                "isGod": false
            }],
            "archived": []
        })
        .to_string(),
    )
    .unwrap();
    std::fs::write(src_home.join("hive/agents/altan.md"), "# Altan\n").unwrap();
    let card = serde_json::json!({
        "id": "task-restore", "status": "blocked", "assignee": "agent1",
        "cwd": src_home.join("agent1"), "assignmentReceipt": "original-receipt",
        "humanQA": [{"q":"Review this?"}]
    });
    std::fs::write(
        src_home.join("hive/tasks.json"),
        serde_json::json!({"tasks": [card]}).to_string(),
    ).unwrap();

    let src_state = test_state(&src_data);
    src_state
        .config
        .lock()
        .update(serde_json::json!({
            "onboardingComplete": true,
            "harnessHome": src_home.to_string_lossy(),
            "backupDir": src_backups.to_string_lossy(),
            "godName": "Dwight",
        }))
        .unwrap();
    let src_app = build_router(src_state);

    let create_res = src_app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/create")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"stopFirst":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let create_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(create_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(create_json["ok"], true);
    let archive_name = create_json["backup"]["name"].as_str().unwrap().to_string();
    let archive_bytes = std::fs::read(src_backups.join(&archive_name)).unwrap();

    // Simulate fresh install (onboardingComplete=false, harnessHome=null) with a dirty target folder.
    std::fs::write(fresh_target.join("leftover.txt"), "stale").unwrap();
    let fresh_state = test_state(&fresh_data);
    let fresh_app = build_router(fresh_state.clone());

    let upload = fresh_app.clone().oneshot(Request::builder()
        .method("POST").uri("/api/v1/backups/upload/roundtrip.tar.gz")
        .header("content-type", "application/gzip")
        .body(Body::from(archive_bytes.clone())).unwrap()).await.unwrap();
    let uploaded: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(upload.into_body(), usize::MAX).await.unwrap()).unwrap();
    assert_eq!(uploaded["ok"], true, "{uploaded}");
    let download = fresh_app.clone().oneshot(Request::builder()
        .uri(format!("/api/v1/backups/{}/download", uploaded["backup"]["name"].as_str().unwrap()))
        .body(Body::empty()).unwrap()).await.unwrap();
    assert_eq!(download.headers()[axum::http::header::CACHE_CONTROL], "no-store");
    assert_eq!(axum::body::to_bytes(download.into_body(), usize::MAX).await.unwrap(), archive_bytes);

    let import_res = fresh_app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/import")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": archive_name,
                        "dataBase64": base64::engine::general_purpose::STANDARD.encode(&archive_bytes),
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let import_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(import_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(import_json["ok"], true);
    let imported_name = import_json["backup"]["name"].as_str().unwrap().to_string();

    let inspect_res = fresh_app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/inspect")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": imported_name,
                        "targetHome": fresh_target.to_string_lossy(),
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let inspect_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(inspect_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(inspect_json["ok"], true);
    assert_eq!(inspect_json["targetDirty"]["dirty"], true);
    assert_eq!(inspect_json["manifest"]["godName"], "Dwight");
    for name in ["data/harness.db", "home/hive/tasks.json"] {
        let digest = &inspect_json["manifest"]["coreSha256"][name];
        assert_eq!(digest.as_str().unwrap().len(), 64);
        assert_eq!(digest, &import_json["backup"]["manifest"]["coreSha256"][name]);
    }

    // Unsafe target paths (root, traversal, backups dir overlap) are rejected before restore.
    for bad_target in [
        "/",
        "/tmp/../escape",
        fresh_data.join("backups").to_string_lossy().as_ref(),
    ] {
        let bad_res = fresh_app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/inspect")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": imported_name,
                            "targetHome": bad_target,
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let bad_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(bad_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(bad_json["ok"], false, "expected unsafe rejection for {bad_target}");
    }

    // Guard rejects without cleanDirty, then succeeds cleanly when cleanDirty=true.
    let guard_res = fresh_app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/restore")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": imported_name,
                        "cleanDirty": false,
                        "targetHome": fresh_target.to_string_lossy(),
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let guard_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(guard_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(guard_json["ok"], false);
    assert_eq!(guard_json["needsClean"], true);

    let restore_res = fresh_app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/backups/restore")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": imported_name,
                        "cleanDirty": true,
                        "targetHome": fresh_target.to_string_lossy(),
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    let restore_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(restore_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(restore_json["ok"], true, "restore failed: {restore_json}");
    assert!(!fresh_target.join("leftover.txt").exists());
    assert!(fresh_target.join("roster.json").is_file());
    assert!(fresh_target.join("hive/agents/altan.md").is_file());
    assert!(fresh_target.join("agent1/.crush/state.txt").is_file());
    let ledger: serde_json::Value = serde_json::from_slice(
        &std::fs::read(fresh_target.join("hive/tasks.json")).unwrap(),
    ).unwrap();
    let mut expected = card;
    expected["cwd"] = serde_json::json!(fresh_target.join("agent1"));
    assert_eq!(ledger["tasks"][0], expected);
    let relocated_roster: serde_json::Value = serde_json::from_str(
        &std::fs::read_to_string(fresh_target.join("roster.json")).unwrap(),
    )
    .unwrap();
    assert_eq!(
        relocated_roster["agents"][0]["cwd"],
        fresh_target.to_string_lossy().as_ref()
    );
    assert_eq!(relocated_roster["agents"].as_array().unwrap().len(), 2);
    assert_eq!(
        relocated_roster["agents"][1]["cwd"],
        fresh_target.join("agent1").to_string_lossy().as_ref()
    );

    // Reloaded /api/v1/config boots straight past onboarding with restored state.
    let cfg_res = fresh_app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/config")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let cfg_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(cfg_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(cfg_json["onboardingComplete"], true);
    assert_eq!(cfg_json["godName"], "Dwight");
    assert_eq!(cfg_json["harnessHome"], fresh_target.to_string_lossy().as_ref());
    assert!(cfg_json["backupDir"].is_null());

    let hive_res = fresh_app
        .oneshot(
            Request::builder()
                .uri("/api/v1/hive/registry")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(hive_res.status(), 200);
    let hive_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(hive_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert!(hive_json.is_object());

    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn project_management_download_and_safe_removal() {
    use std::fs;

    let root = std::env::temp_dir().join(format!("md-project-management-{}", uuid::Uuid::new_v4()));
    let data = root.join("data");
    let home = root.join("workspace");
    let managed = home.join("hive/projects/example");
    let external = root.join("external");
    let protected = root.join("unknown");
    for folder in [&data, &managed, &external, &protected] {
        fs::create_dir_all(folder).unwrap();
    }
    fs::write(managed.join("source.txt"), "project source").unwrap();
    fs::write(external.join("README"), "keep").unwrap();

    let state = test_state(&data);
    state.config.lock().update(serde_json::json!({
        "harnessHome": home,
        "registeredRepos": [external, root],
    })).unwrap();
    let app = build_router(state.clone());
    let call = |method: &str, uri: &str, body: Option<serde_json::Value>| {
        let req = Request::builder().method(method).uri(uri);
        let req = match body {
            Some(body) => req.header("content-type", "application/json").body(Body::from(body.to_string())).unwrap(),
            None => req.body(Body::empty()).unwrap(),
        };
        app.clone().oneshot(req)
    };
    let names = async |response: Response| -> serde_json::Value {
        let bytes = axum::body::to_bytes(response.into_body(), 128 * 1024).await.unwrap();
        serde_json::from_slice(&bytes).unwrap()
    };

    let list = names(call("GET", "/api/v1/projects/manage", None).await.unwrap()).await;
    let rows = list["projects"].as_array().unwrap();
    assert_eq!(rows.len(), 2);
    let code = rows.iter().find(|p| p["name"] == "example").unwrap();
    let outside = rows.iter().find(|p| p["name"] == "external").unwrap();
    assert_eq!(code["action"], "trash");
    assert_eq!(outside["action"], "remove");
    let key = code["key"].as_str().unwrap();
    let encoded: String = key.bytes().map(|byte| format!("%{byte:02X}")).collect();
    let archive = call("GET", &format!("/api/v1/projects/manage/download?key={encoded}"), None).await.unwrap();
    assert_eq!(archive.status(), StatusCode::OK);
    assert!(archive.headers()["content-disposition"].to_str().unwrap().contains("example.tar.gz"));
    let bytes = axum::body::to_bytes(archive.into_body(), 128 * 1024).await.unwrap();
    let package = root.join("download.tar.gz");
    fs::write(&package, bytes).unwrap();
    let stored = std::process::Command::new("tar").arg("-xOzf").arg(&package)
        .arg("example/source.txt").output().unwrap();
    assert!(stored.status.success());
    assert_eq!(stored.stdout, b"project source");

    // An unlisted path cannot be downloaded, and external entries cannot be trashed.
    let denied: String = protected.to_string_lossy().bytes().map(|byte| format!("%{byte:02X}")).collect();
    assert_eq!(call("GET", &format!("/api/v1/projects/manage/download?key={denied}"), None)
        .await.unwrap().status(), StatusCode::NOT_FOUND);
    let trash = names(call("POST", "/api/v1/projects/manage/remove",
        Some(serde_json::json!({"key": outside["key"], "action": "trash"}))).await.unwrap()).await;
    assert_eq!(trash["ok"], false);

    let remove = names(call("POST", "/api/v1/projects/manage/remove",
        Some(serde_json::json!({"key": outside["key"], "action": "remove"}))).await.unwrap()).await;
    assert_eq!(remove["ok"], true, "{remove}");
    assert_eq!(fs::read_to_string(external.join("README")).unwrap(), "keep");
    let list = names(call("GET", "/api/v1/projects/manage", None).await.unwrap()).await;
    assert_eq!(list["projects"].as_array().unwrap().len(), 1);

    // The same removal request is refused after another UI assigns the project.
    let roster = RosterSnapshot {
        version: 1, saved_at: None, archived: vec![], restorable: vec![], queues: HashMap::new(), selected_id: None,
        agents: vec![serde_json::json!({"id": "agent-1", "cwd": managed})],
    };
    assert!(state.roster.lock().write(Some(&home), &roster).ok);
    let blocked = names(call("POST", "/api/v1/projects/manage/remove",
        Some(serde_json::json!({"key": key, "action": "trash"}))).await.unwrap()).await;
    assert_eq!(blocked["ok"], false);
    assert!(managed.is_dir());
    fs::remove_dir_all(root).unwrap();
}

#[tokio::test]
async fn project_zip_and_ide_file_sharing_with_styled_page() {
    use std::fs;

    let root = std::env::temp_dir().join(format!("md-share-zip-{}", uuid::Uuid::new_v4()));
    let data = root.join("data");
    let home = root.join("workspace");
    let managed = home.join("hive/projects/example");
    let external = root.join("external");
    let secret = root.join("secret.txt");
    for folder in [&data, &managed, &external] {
        fs::create_dir_all(folder).unwrap();
    }
    fs::write(managed.join("source.txt"), "project source").unwrap();
    fs::write(external.join("notes.md"), "# External Note").unwrap();
    fs::write(&secret, "top secret").unwrap();
    #[cfg(unix)]
    {
        std::os::unix::fs::symlink(&secret, managed.join("escape-link.txt")).unwrap();
        std::os::unix::fs::symlink(&secret, external.join("escape-file.txt")).unwrap();
    }

    let state = test_state(&data);
    state
        .config
        .lock()
        .update(serde_json::json!({
            "harnessHome": home,
            "registeredRepos": [external],
        }))
        .unwrap();
    let app = build_router(state);

    let list_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/projects/manage")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let list_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(list_res.into_body(), 128 * 1024)
            .await
            .unwrap(),
    )
    .unwrap();
    let key = list_json["projects"]
        .as_array()
        .unwrap()
        .iter()
        .find(|p| p["name"] == "example")
        .unwrap()["key"]
        .as_str()
        .unwrap()
        .to_string();
    let encoded: String = key.bytes().map(|b| format!("%{b:02X}")).collect();

    // 1. Download ?format=zip skips symlinks and returns a valid zip.
    let zip_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/api/v1/projects/manage/download?format=zip&key={encoded}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(zip_res.status(), StatusCode::OK);
    assert_eq!(zip_res.headers()["content-type"], "application/zip");
    assert!(
        zip_res.headers()["content-disposition"]
            .to_str()
            .unwrap()
            .contains("example.zip")
    );
    let zip_bytes = axum::body::to_bytes(zip_res.into_body(), 256 * 1024)
        .await
        .unwrap();
    let zip_file = root.join("dl.zip");
    fs::write(&zip_file, &zip_bytes).unwrap();
    let unzip_list = std::process::Command::new("unzip")
        .args(["-Z", "-1"])
        .arg(&zip_file)
        .output()
        .unwrap();
    assert!(unzip_list.status.success());
    let entries = String::from_utf8_lossy(&unzip_list.stdout);
    assert!(entries.contains("example/source.txt"), "{entries}");
    assert!(!entries.contains("escape-link.txt"), "{entries}");

    // 2. Share project zip -> creates password-protected share listed via /api/v1/share.
    let share_proj_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/share/project")
                .header("content-type", "application/json")
                .body(Body::from(serde_json::json!({ "key": key }).to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(share_proj_res.status(), StatusCode::OK);
    let share_proj_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(share_proj_res.into_body(), 128 * 1024)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(share_proj_json["ok"], true);
    let share_id = share_proj_json["share"]["id"].as_str().unwrap().to_string();
    let share_pw = share_proj_json["password"].as_str().unwrap().to_string();
    assert_eq!(share_proj_json["share"]["fileName"], "example.zip");

    // Styled HTML password prompt & wrong-password alert.
    let html_res = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/share/{share_id}"))
                .header("accept", "text/html")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(html_res.status(), StatusCode::OK);
    let html_body = String::from_utf8(
        axum::body::to_bytes(html_res.into_body(), 128 * 1024)
            .await
            .unwrap()
            .to_vec(),
    )
    .unwrap();
    assert!(html_body.contains("example.zip"));
    assert!(html_body.contains("Download shared file"));
    assert!(html_body.contains("--cth-cream-100"));
    assert!(html_body.contains(">AD<"), "share page must render AD monogram");
    assert!(!html_body.contains(">MD<"), "legacy MD monogram must not appear on share page");

    let bad_form = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri(format!("/share/{share_id}"))
                .header("content-type", "application/x-www-form-urlencoded")
                .body(Body::from("password=WRONG"))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(bad_form.status(), StatusCode::UNAUTHORIZED);

    // Correct password (with hyphens / lowercase) downloads zip bytes safely.
    let grouped_pw = format!("{}-{}-{}", &share_pw[0..4], &share_pw[4..8], &share_pw[8..12]).to_lowercase();
    let good_form = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri(format!("/share/{share_id}"))
                .header("content-type", "application/x-www-form-urlencoded")
                .body(Body::from(format!("password={grouped_pw}")))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(good_form.status(), StatusCode::OK);
    let shared_zip_bytes = axum::body::to_bytes(good_form.into_body(), 256 * 1024)
        .await
        .unwrap();
    assert_eq!(shared_zip_bytes.as_ref().get(0..2), Some(b"PK".as_slice()));

    // 3. IDE single file share inside a registered project works; symlink is refused.
    let ide_share_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/share")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "root": external.to_string_lossy(),
                        "rel": "notes.md",
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(ide_share_res.status(), StatusCode::OK);
    let ide_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(ide_share_res.into_body(), 128 * 1024)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(ide_json["ok"], true);
    let ide_id = ide_json["share"]["id"].as_str().unwrap();
    let ide_pw = ide_json["password"].as_str().unwrap();
    let dl_ide = app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!("/share/{ide_id}"))
                .header("x-md-share-password", ide_pw)
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(dl_ide.status(), StatusCode::OK);
    let dl_bytes = axum::body::to_bytes(dl_ide.into_body(), 128 * 1024)
        .await
        .unwrap();
    assert_eq!(dl_bytes.as_ref(), b"# External Note");

    #[cfg(unix)]
    {
        let sym_share = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/share")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "root": external.to_string_lossy(),
                            "rel": "escape-file.txt",
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let sym_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(sym_share.into_body(), 128 * 1024)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(sym_json["ok"], false);
    }

    fs::remove_dir_all(root).unwrap();
}

#[tokio::test]
async fn projects_and_workspaces_filter_harness_home_and_show_real_projects() {
    let root = std::env::temp_dir().join(format!("md-proj-filter-{}", uuid::Uuid::new_v4()));
    let data_dir = root.join("data");
    let home_dir = root.join("HarnessAgents2");
    let other_floor = root.join("HarnessAgents");
    let real_repo_reg = root.join("my-real-app");
    let real_repo_agent = root.join("agent-real-repo");
    let hive_proj = home_dir.join("hive/projects/temp-proj");

    std::fs::create_dir_all(&data_dir).unwrap();
    std::fs::create_dir_all(home_dir.join("hive/agents/god")).unwrap();
    std::fs::create_dir_all(home_dir.join("worktrees/wt-1")).unwrap();
    std::fs::create_dir_all(&hive_proj).unwrap();
    std::fs::create_dir_all(other_floor.join("hive")).unwrap();
    std::fs::write(other_floor.join("roster.json"), r#"{"agents":[]}"#).unwrap();
    std::fs::write(other_floor.join("hive/registry.json"), r#"{"agents":{}}"#).unwrap();
    std::fs::create_dir_all(&real_repo_reg).unwrap();
    std::fs::create_dir_all(&real_repo_agent).unwrap();
    let _ = md_git::init_repo_sync(&real_repo_reg, Some("init"));
    let _ = md_git::init_repo_sync(&real_repo_agent, Some("init"));

    let state = test_state(&data_dir);
    state
        .config
        .lock()
        .update(serde_json::json!({
            "harnessHome": home_dir.to_string_lossy().into_owned(),
            "registeredRepos": [
                home_dir.to_string_lossy().into_owned(),
                home_dir.join("hive").to_string_lossy().into_owned(),
                home_dir.join("worktrees/wt-1").to_string_lossy().into_owned(),
                other_floor.to_string_lossy().into_owned(),
                data_dir.to_string_lossy().into_owned(),
                real_repo_reg.to_string_lossy().into_owned(),
            ]
        }))
        .unwrap();

    // Also seed roster with god at harnessHome and an agent at real_repo_agent.
    std::fs::write(
        home_dir.join("roster.json"),
        serde_json::json!({
            "agents": [
                {
                    "id": "god",
                    "name": "Altan",
                    "cwd": home_dir.to_string_lossy().into_owned()
                },
                {
                    "id": "dev-1",
                    "name": "Ada",
                    "cwd": real_repo_agent.to_string_lossy().into_owned()
                }
            ],
            "archived": [],
            "restorable": []
        })
        .to_string(),
    )
    .unwrap();

    let app = build_router(state);

    // /api/v1/projects/list must exclude HarnessAgents2, HarnessAgents, hive, worktrees, data_dir,
    // and include real_repo_reg, real_repo_agent, and hive/projects/temp-proj.
    let proj_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/projects/list").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(proj_res.status(), StatusCode::OK);
    let proj_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(proj_res.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    let names: Vec<&str> = proj_json["projects"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|p| p["name"].as_str())
        .collect();
    assert!(!names.contains(&"HarnessAgents2"), "unexpected HarnessAgents2 in {names:?}");
    assert!(!names.contains(&"HarnessAgents"), "unexpected HarnessAgents in {names:?}");
    assert!(!names.contains(&"hive"), "unexpected hive in {names:?}");
    assert!(!names.contains(&"wt-1"), "unexpected wt-1 in {names:?}");
    assert!(!names.contains(&"data"), "unexpected data_dir in {names:?}");
    assert!(names.contains(&"my-real-app"), "missing my-real-app in {names:?}");
    assert!(names.contains(&"agent-real-repo"), "missing agent-real-repo in {names:?}");
    assert!(names.contains(&"temp-proj"), "missing temp-proj in {names:?}");

    // /api/v1/workspaces/list must not include harnessHome or its internal subdirectories.
    let ws_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/workspaces/list").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(ws_res.status(), StatusCode::OK);
    let ws_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(ws_res.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    let folders: Vec<&str> = ws_json["folders"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|v| v.as_str())
        .collect();
    let home_str = home_dir.to_string_lossy().into_owned();
    assert!(!folders.contains(&home_str.as_str()));
    assert!(folders.iter().any(|f| f.ends_with("my-real-app")));

    // /api/v1/workspaces/browse on `root` skips HarnessAgents2 & HarnessAgents, shows real repos.
    let browse_uri = format!(
        "/api/v1/workspaces/browse?path={}",
        root.to_string_lossy().replace(' ', "%20")
    );
    let br_res = app
        .oneshot(Request::builder().uri(&browse_uri).body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(br_res.status(), StatusCode::OK);
    let br_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(br_res.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    let dir_names: Vec<&str> = br_json["dirs"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|d| d["name"].as_str())
        .collect();
    assert!(!dir_names.contains(&"HarnessAgents2"));
    assert!(!dir_names.contains(&"HarnessAgents"));
    assert!(dir_names.contains(&"my-real-app"));
    assert!(dir_names.contains(&"agent-real-repo"));

    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn mounted_project_creation_stays_in_hive_projects() {
    use std::fs;

    let scratch =
        crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "mounted-projects")
            .unwrap();
    let root = scratch.0.canonicalize().unwrap();
    let mounted = root.join("office");
    let home = mounted.join("workspace");
    let projects = home.join("hive/projects");
    fs::create_dir_all(&projects).unwrap();
    let elsewhere = mounted.join("elsewhere");
    fs::create_dir(&elsewhere).unwrap();
    #[cfg(unix)]
    std::os::unix::fs::symlink(&elsewhere, projects.join("escape")).unwrap();

    let mut state = test_state(&root.join("state"));
    state.mounted_home = Some(mounted);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": home }))
        .unwrap();
    let app = build_router(state);
    let ensure = |path: &str| {
        Request::builder()
            .method("POST")
            .uri("/api/v1/workspaces/ensure")
            .header("content-type", "application/json")
            .body(Body::from(serde_json::json!({ "path": path }).to_string()))
            .unwrap()
    };
    let res = app.clone().oneshot(ensure("demo/nested")).await.unwrap();
    let created: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(res.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    assert_eq!(
        created["path"],
        serde_json::json!(projects.join("demo/nested"))
    );
    assert!(projects.join("demo/nested").is_dir());

    for path in ["../outside", elsewhere.to_str().unwrap(), "escape/child"] {
        // On Unix, "escape" links to an existing folder outside the projects root.
        if path == "escape/child" && cfg!(not(unix)) {
            continue;
        }
        let res = app.clone().oneshot(ensure(path)).await.unwrap();
        let rejected: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(res.into_body(), usize::MAX).await.unwrap(),
        )
        .unwrap();
        assert_eq!(rejected["ok"], false, "{path}: {rejected}");
    }
    assert!(!elsewhere.join("child").exists());
    assert!(!home.join("hive/outside").exists());
}

#[tokio::test]
async fn spawn_requests_agent_file_floor_full_preserved_wt_and_hire_guard_work() {
    let root = std::env::temp_dir().join(format!("md-parity-{}", uuid::Uuid::new_v4()));
    let home_dir = root.join("HarnessParity");
    let hive_root = home_dir.join("hive");
    std::fs::create_dir_all(hive_root.join("spawn-requests")).unwrap();
    std::fs::create_dir_all(hive_root.join("hire-requests/.done")).unwrap();
    let state = test_state(&root);
    let app = build_router(state.clone());

    // 1. Update harnessHome + maxConcurrentWorkers=1 + orchestratorMaySpawn=false
    app.clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "harnessHome": home_dir.to_string_lossy(),
                        "orchestratorMaySpawn": false,
                        "maxConcurrentWorkers": 1
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();

    // Write a custom user template for agentFile testing
    let tpl_dir = crate::routes_agent_file::user_templates_dir(&state);
    std::fs::create_dir_all(&tpl_dir).unwrap();
    std::fs::write(
        tpl_dir.join("brand-critic.agent.json"),
        serde_json::json!({
            "name": "Brand Critic",
            "configs": {
                "role": "Critiques brand assets",
                "goal": "Review typography and pixel art faithfulness",
                "provider": "opencode"
            },
            "skills": { "catalog": ["today"] },
            "memories": { "content": "Always verify brand contrast." }
        })
        .to_string(),
    )
    .unwrap();

    // Ensure god exists + fleet.json + hive/bin scripts
    let mut agents = vec![serde_json::json!({"id":"god","isGod":true,"name":"Altan","provider":"claude","status":"idle","action":"idle","cwd":home_dir})];
    state.hive.lock().sync_roster(&agents, &[]).unwrap();
    crate::hive_bootstrap::sync_fleet_json(&state);
    assert!(hive_root.join("bin/md-memory").is_file());
    assert!(hive_root.join("bin/md-memory-gate.py").is_file());
    assert!(hive_root.join("bin/md-limits").is_file());
    assert!(hive_root.join("bin/md-models").is_file());

    // Check /api/v1/usage/limits?format=text and /api/v1/models?format=text
    let lim_txt = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/usage/limits?format=text").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(lim_txt.status(), StatusCode::OK);
    let lim_body = String::from_utf8(axum::body::to_bytes(lim_txt.into_body(), usize::MAX).await.unwrap().to_vec()).unwrap();
    assert!(lim_body.contains("Usage limits on this computer"));

    let mod_txt = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/models?format=text").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(mod_txt.status(), StatusCode::OK);
    let mod_body = String::from_utf8(axum::body::to_bytes(mod_txt.into_body(), usize::MAX).await.unwrap().to_vec()).unwrap();
    assert!(mod_body.contains("Engines & models on this computer"));

    // 2. While orchestratorMaySpawn=false, regular request stays queued, inbound request spawns with agentFile!
    std::fs::write(
        hive_root.join("spawn-requests/regular.json"),
        serde_json::json!({ "objective": "Regular paused", "command": "/bin/sleep 30" }).to_string(),
    )
    .unwrap();
    std::fs::write(
        hive_root.join("spawn-requests/inbound-critic.json"),
        serde_json::json!({
            "origin": "inbound",
            "agentFile": "brand-critic",
            "objective": "Audit pixel logo",
            "command": "/bin/sleep 30"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(&state);
    assert!(hive_root.join("spawn-requests/regular.json").is_file());
    assert!(hive_root.join("spawn-requests/.done/inbound-critic.json").is_file());

    // Template applied name, goal, memory, and skills
    let reg = state.hive.lock().registry();
    assert_eq!(reg["agents"]["worker-inbound-critic"]["name"], "Brand Critic (temp)");
    assert_eq!(reg["agents"]["worker-inbound-critic"]["goal"], "Review typography and pixel art faithfulness");
    assert!(
        std::fs::read_to_string(hive_root.join("agents/worker-inbound-critic/memory.md"))
            .unwrap()
            .contains("Always verify brand contrast.")
    );

    // 3. Re-enable spawn while floor is full (maxConcurrentWorkers=1) -> regular stays queued and god gets floor-full notice
    app.clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/config")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"orchestratorMaySpawn":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    routes_hive::process_spawn_requests(&state);
    assert!(hive_root.join("spawn-requests/regular.json").is_file());
    let god_inbox = state.hive.lock().inbox("god");
    assert!(god_inbox.iter().any(|m| m["subject"].as_str().unwrap_or("").contains("floor full")));

    // 4. Reused spawn-request ID in .done rejects cleanly to .failed
    std::fs::write(
        hive_root.join("spawn-requests/dup-after-free.json"),
        serde_json::json!({ "id": "inbound-critic", "objective": "Duplicate id", "command": "/bin/sh -c true" }).to_string(),
    )
    .unwrap();
    // Release worker first so floor has a slot, then test detached worktree preservation!
    let wt_dir = home_dir.join("worktrees/worker-inbound-critic");
    assert!(wt_dir.is_dir());
    std::fs::write(wt_dir.join("untracked.txt"), "keep me").unwrap();
    let _ = std::process::Command::new("git")
        .args(["checkout", "--detach"])
        .current_dir(&wt_dir)
        .output()
        .unwrap();
    let stop_res = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/workers/worker-inbound-critic/stop")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(stop_res.status(), StatusCode::OK);
    assert!(wt_dir.is_dir(), "detached dirty worktree must be preserved");
    assert!(!state.preserved_worktrees.lock().is_empty());

    // Now slot is free; dup id rejects to .failed
    routes_hive::process_spawn_requests(&state);
    assert!(hive_root.join("spawn-requests/.failed/dup-after-free.json").is_file());

    // 5. Enriched LIVE ROSTER includes active telemetry & snapshot age for god
    let mut live_agents = agents.clone();
    live_agents[0]["sleeping"] = serde_json::json!(true);
    state.hive.lock().sync_roster(&live_agents, &[]).unwrap();
    let _ = state.hive.lock().send_message(
        serde_json::json!({"to":"god","act":"inform","subject":"hi","body":"ping"}),
        "copywriter-1",
    );
    state.hooks.last_active_ts_by_id.lock().insert("god".to_string(), 1);
    crate::hive_bootstrap::sync_fleet_json(&state);
    let (_, _, _, roster_ctx) = crate::hive_bootstrap::build_hook_context_for_agent(&state, "god");
    let rctx = roster_ctx.expect("god should receive LIVE ROSTER");
    assert!(
        rctx.contains("snapshot ") && rctx.contains("active ") && rctx.contains("inbox "),
        "got: {rctx}"
    );

    // 6. hire-requests addedBefore guard + default orchestratorMayAddLasting=true
    state.hire_runner_ready.store(true, std::sync::atomic::Ordering::Relaxed);
    let _rx = state.events_tx.subscribe();
    agents.push(serde_json::json!({"id":"copywriter-1","name":"Copywriter","role":"Writes copy","archived":false,"stopped":false}));
    state.hive.lock().sync_roster(&agents, &[]).unwrap();
    std::fs::write(
        hive_root.join("hire-requests/.done/first.json"),
        serde_json::json!({
            "agentId": "copywriter-1",
            "request": { "name": "Copywriter", "description": "Writes copy" }
        })
        .to_string(),
    )
    .unwrap();
    std::fs::write(
        hive_root.join("hire-requests/second.json"),
        serde_json::json!({ "spec": "munder-difflin/hire@1", "name": "Copywriter", "description": "Writes copy" }).to_string(),
    )
    .unwrap();
    routes_hive::process_hire_requests(&state);
    assert!(hive_root.join("hire-requests/.failed/second.json").is_file());

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn opencode_role_profile_skills_and_mcp_builtins_work_end_to_end() {
    let root = std::env::temp_dir().join(format!("md-codex-role-e2e-{}", uuid::Uuid::new_v4()));
    let home = root.join("harness-home");
    std::fs::create_dir_all(&home).unwrap();
    let state = test_state(&root);
    let app = build_router(state.clone());

    let get_json = |uri: &'static str| {
        let app = app.clone();
        async move {
            let res = app
                .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(res.status(), StatusCode::OK);
            let bytes = axum::body::to_bytes(res.into_body(), 2 * 1024 * 1024)
                .await
                .unwrap();
            serde_json::from_slice::<serde_json::Value>(&bytes).unwrap()
        }
    };
    let send_json = |method: &'static str, uri: &'static str, body: serde_json::Value| {
        let app = app.clone();
        async move {
            let res = app
                .oneshot(
                    Request::builder()
                        .method(method)
                        .uri(uri)
                        .header("content-type", "application/json")
                        .body(Body::from(body.to_string()))
                        .unwrap(),
                )
                .await
                .unwrap();
            assert_eq!(res.status(), StatusCode::OK);
            let bytes = axum::body::to_bytes(res.into_body(), 2 * 1024 * 1024)
                .await
                .unwrap();
            serde_json::from_slice::<serde_json::Value>(&bytes).unwrap()
        }
    };

    let _ = send_json("PATCH", "/api/v1/config", serde_json::json!({
        "harnessHome": home.to_string_lossy(),
        "onboardingComplete": true,
    }))
    .await;

    let _ = send_json("PUT", "/api/v1/roster", serde_json::json!({
        "version": 1,
        "agents": [
            { "id": "god", "isGod": true, "name": "Altan", "provider": "opencode", "cwd": home },
            { "id": "opencode-brand", "name": "Pam", "provider": "opencode", "cwd": home },
        ],
        "archived": [],
        "restorable": [],
        "queues": {}
    }))
    .await;

    // 1. Pro templates endpoint returns 37 roles with profileEngines.
    let list_json = get_json("/api/v1/templates/pro").await;
    assert_eq!(list_json.as_array().unwrap().len(), 37);
    for id in ["email-and-lifecycle-marketer", "account-executive"] {
        let role = list_json.as_array().unwrap().iter().find(|role| role["id"] == id).unwrap();
        assert!(role["skillIds"].as_array().unwrap().iter().any(|skill| skill == "cold-email"));
    }

    // 2. Reading template with ?provider=opencode selects OpenCode MCPs and skills.
    let read_json = get_json("/api/v1/templates/pro/brand-and-graphic-designer?provider=opencode").await;
    let opencode_mcps = read_json["file"]["mcpServers"]["catalog"].as_array().unwrap();
    assert!(opencode_mcps.iter().any(|v| v == "canva") && opencode_mcps.iter().any(|v| v == "figma"));
    assert!(!read_json["file"]["catalog"].as_array().unwrap().iter().any(|v| v["id"] == "kw-design"));
    let graphic = get_json("/api/v1/templates/pro/graphic-designer?provider=opencode").await;
    assert_eq!(
        graphic["file"]["mcpServers"]["catalog"],
        serde_json::json!(["canva", "fetch"])
    );
    assert!(graphic["file"]["skills"]["catalog"]
        .as_array()
        .unwrap()
        .iter()
        .any(|skill| skill == "graphic-design-production"));

    // 3. Built-in MCP catalog exposes hosted HTTP endpoints.
    let builtins_json = get_json("/api/v1/catalog/mcp-builtins").await;
    let entries = builtins_json["entries"].as_array().unwrap();
    assert!(entries.iter().any(|e| e["id"] == "figma" && e["transport"] == "http"));
    assert!(entries.iter().any(|e| e["id"] == "exa" && e["transport"] == "http"));

    // 4. Skills endpoint includes bundled Docker role-skills.
    let skills_json = get_json("/api/v1/skills").await;
    assert!(skills_json.as_array().unwrap().iter().any(|s| s == "hallmark"));

    // 5. Applying a role updates the existing agent's config, roster, and next wake.
    let apply_json = send_json("POST", "/api/v1/agents/apply-role", serde_json::json!({
        "agentId": "opencode-brand",
        "templateId": "graphic-designer"
    }))
    .await;
    assert_eq!(apply_json["ok"], true);
    assert_eq!(apply_json["provider"], "opencode");
    assert_eq!(apply_json["nextStart"], true);

    let cfg_after = state.config.lock().read();
    assert_eq!(cfg_after.extra["agentMcp"]["opencode-brand"]["canva"], true);
    assert_eq!(cfg_after.extra["agentMcp"]["opencode-brand"]["fetch"], true);
    assert_eq!(apply_json["card"]["capabilities"], serde_json::json!(["graphics", "layout", "social graphics", "print", "decks"]));
    let registry = state.hive.lock().registry();
    let role = registry["agents"]["opencode-brand"]["role"].as_str().unwrap();
    assert!(role.contains("Start with the bundled graphic-design-production skill"));

    // A browser holding the pre-apply roster must not undo the saved role.
    let mut stale = get_json("/api/v1/roster").await;
    let designer = stale["agents"].as_array_mut().unwrap().iter_mut()
        .find(|agent| agent["id"] == "opencode-brand").unwrap();
    designer["agentFile"] = serde_json::json!("previous-role");
    designer["description"] = serde_json::json!("previous description");
    stale["agentChanges"] = serde_json::json!({"opencode-brand": ["description", "agentFile"]});
    assert_eq!(send_json("PUT", "/api/v1/roster", stale).await["ok"], true);
    let after_save = get_json("/api/v1/roster").await;
    let saved = after_save["agents"].as_array().unwrap().iter()
        .find(|agent| agent["id"] == "opencode-brand").unwrap();
    assert_eq!(saved["agentFile"], "graphic-designer");
    assert_eq!(saved["description"], role);

    send_json("PATCH", "/api/v1/config", serde_json::json!({
        "agentCustomMcp": {
            "opencode-brand": [{"name": "design-library", "url": "https://example.invalid/mcp"}]
        }
    })).await;
    let evidence = get_json("/api/v1/diagnostics/mcp/opencode-brand").await;
    assert_eq!(evidence["reason"], "inactive");
    assert!(evidence["configured"].as_array().unwrap().contains(&serde_json::json!("design-library")));
    assert_eq!(evidence["observations"], serde_json::json!({}));

    // 6. Diagnostics flow endpoint returns 8 subsystem nodes cleanly.
    let flow_json = get_json("/api/v1/diagnostics/flow").await;
    assert_eq!(flow_json["nodes"].as_array().unwrap().len(), 8);

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
#[ignore = "Tier 2 live CLI smoke: requires OpenCode V2"]
async fn tier2_opencode_model_catalog_follows_active_workspace() {
    let root = std::env::temp_dir().join(format!("md-model-catalog-{}", uuid::Uuid::new_v4()));
    let configured = root.join("configured");
    let empty = root.join("empty");
    std::fs::create_dir_all(&configured).unwrap();
    std::fs::create_dir_all(&empty).unwrap();
    let state = test_state(&root);
    let app = build_router(state.clone());
    let read_catalog = |uri: &'static str| {
        let app = app.clone();
        async move {
            let response = app.oneshot(Request::get(uri).body(Body::empty()).unwrap()).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            let body = axum::body::to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
            serde_json::from_slice::<serde_json::Value>(&body).unwrap()
        }
    };
    let set_workspace = |path: &std::path::Path| {
        state.config.lock().update(serde_json::json!({ "harnessHome": path })).unwrap();
    };
    let model_id = "office-catalog-smoke/vendor/test-model";
    let has_custom = |models: &serde_json::Value| {
        models.as_array().unwrap().iter().any(|model| model["id"] == model_id)
    };

    set_workspace(&configured);
    assert!(!has_custom(&read_catalog("/api/v1/catalog/models").await["catalog"]["providers"]["opencode"]));
    std::fs::write(configured.join("opencode.jsonc"), r#"{
        // This gateway declares models without needing a listening inference service.
        "providers": {
            "office-catalog-smoke": {
                "package": "@opencode/ai/providers/openai-compatible",
                "settings": { "baseURL": "http://127.0.0.1:19199/v1" },
                "models": { "vendor/test-model": { "name": "Test Model" } },
            },
        },
    }"#).unwrap();
    let catalog = read_catalog("/api/v1/catalog/models").await;
    assert!(has_custom(&catalog["catalog"]["providers"]["opencode"]));
    let summary = read_catalog("/api/v1/models").await;
    let opencode = summary["engines"].as_array().unwrap().iter()
        .find(|engine| engine["id"] == "opencode").unwrap();
    assert!(has_custom(&opencode["models"]));

    std::fs::remove_file(configured.join("opencode.jsonc")).unwrap();
    assert!(!has_custom(&read_catalog("/api/v1/catalog/models").await["catalog"]["providers"]["opencode"]));

    set_workspace(&empty);
    assert!(!has_custom(&read_catalog("/api/v1/catalog/models").await["catalog"]["providers"]["opencode"]));
    std::fs::remove_dir_all(root).unwrap();
}

#[tokio::test]
#[ignore = "Tier 2 live CLI smoke: run with cargo test -p md-server --test server_integration tier2 -- --ignored"]
async fn tier2_live_provider_cli_isolation_and_mcp_smoke() {
    let reg = md_providers::ProviderRegistry::probe_installed(|b| {
        md_pty::manager::resolve_command(b).map(|p| p.to_string_lossy().into_owned())
    });
    for (prov, bin) in [
        ("opencode", "opencode"),
        ("antigravity", "agy"),
    ] {
        if md_pty::manager::resolve_command(bin).is_some() {
            assert!(
                reg.version(prov).is_some(),
                "installed CLI `{bin}` must report a parseable semantic version"
            );
            assert_eq!(reg.capabilities(prov).id, prov);
        }
    }

    let root = std::env::temp_dir().join(format!("md-tier2-cli-{}", uuid::Uuid::new_v4()));
    let home = root.join("harness-home");
    let proj = root.join("workspace");
    std::fs::create_dir_all(&home).unwrap();
    std::fs::create_dir_all(&proj).unwrap();

    // Keep the smoke independent of package downloads and account credentials.
    let fixture = root.join("office-smoke-mcp.py");
    std::fs::write(&fixture, r#"
import json
import sys

for line in sys.stdin:
    message = json.loads(line)
    if "id" not in message:
        continue
    method = message.get("method")
    if method == "initialize":
        result = {
            "protocolVersion": message["params"]["protocolVersion"],
            "capabilities": {"tools": {}},
            "serverInfo": {"name": "office-smoke", "version": "1.0.0"},
        }
    elif method == "tools/list":
        result = {"tools": [{"name": "hello", "description": "A smoke fixture",
                            "inputSchema": {"type": "object"}}]}
    elif method == "tools/call":
        result = {"content": [{"type": "text", "text": "office smoke"}]}
    else:
        result = {}
    print(json.dumps({"jsonrpc": "2.0", "id": message["id"], "result": result}), flush=True)
"#).unwrap();
    let server = serde_json::json!({
        "name": "office-smoke", "command": "python3", "args": [fixture]
    });
    let state = test_state(&root);
    state.config.lock().update(serde_json::json!({
        "harnessHome": home.to_string_lossy(),
        "onboardingComplete": true,
        "mcpDefaults": {
            "sequential-thinking": false, "time": false, "fetch": false, "context7": false
        },
        "agentSkills": {
            "tier2-oc": ["customer-research", "signup"],
            "tier2-agy": ["customer-research", "signup"]
        },
        "agentCustomMcp": {"tier2-oc": [server.clone()], "tier2-agy": [server]}
    })).unwrap();

    // 1. OpenCode live CLI check with isolated XDG_DATA_HOME / OPENCODE_CONFIG (zero global opencode.log growth).
    if let Some(oc_bin) = md_pty::manager::resolve_command("opencode") {
        let global_log = dirs::home_dir().map(|uh| uh.join(".local/share/opencode/log/opencode.log"));
        let before_size = global_log
            .as_ref()
            .and_then(|p| std::fs::metadata(p).ok())
            .map(|m| m.len());

        let mut oc_opts = md_pty::manager::SpawnOptions {
            id: "pty-tier2-oc".into(),
            cwd: proj.to_string_lossy().into_owned(),
            command: oc_bin.to_string_lossy().into_owned(),
            args: Vec::new(),
            cols: None,
            rows: None,
            env: HashMap::from([("OPENCODE_DB".into(), root.join("opencode.db").to_string_lossy().into_owned())]),
            shell_script: None,
            provider: Some("opencode".into()),
            resume: None,
            hive: None,
        };
        crate::hive_bootstrap::prepare_agent_spawn(
            &state,
            &mut oc_opts,
            "tier2-oc",
            "Tier2 OpenCode",
            "opencode",
            false,
            Some("worker"),
        )
        .unwrap();
        assert!(
            oc_opts
                .env
                .get("XDG_DATA_HOME")
                .is_some_and(|p| std::path::Path::new(p).starts_with(&home)),
            "XDG_DATA_HOME must stay inside harness home"
        );
        let private_skill = home.join("hive/agents/tier2-oc/.opencode/skills/copywriting");
        std::fs::create_dir_all(&private_skill).unwrap();
        std::fs::write(
            private_skill.join("SKILL.md"),
            "---\nname: copywriting\ndescription: Private copywriting test revision.\n---\n\nPrivate revision fixture.\n",
        )
        .unwrap();
        // Both roles request exactly the two shared skills. The private
        // revision must remain visible alongside them in this Office.

        // A cold OpenCode location can report an empty MCP registry before its
        // connections finish starting. Poll the same private service throughout.
        use std::process::Stdio;
        use tokio::io::{AsyncBufReadExt, BufReader};
        let mut service = tokio::process::Command::new(&oc_bin)
            .args(["serve", "--hostname", "127.0.0.1", "--port", "0"])
            .current_dir(&proj)
            .envs(&oc_opts.env)
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .kill_on_drop(true)
            .spawn().unwrap();
        let mut stdout = BufReader::new(service.stdout.take().unwrap()).lines();
        let (url, password) = tokio::time::timeout(std::time::Duration::from_secs(10), async {
            let mut url = None;
            let mut password = None;
            while let Some(line) = stdout.next_line().await.unwrap() {
                if let Some(value) = line.strip_prefix("server listening on ") {
                    url = Some(value.to_owned());
                } else if let Some(value) = line.strip_prefix("server password ") {
                    password = Some(value.to_owned());
                }
                if let (Some(url), Some(password)) = (&url, &password) {
                    return (url.clone(), password.clone());
                }
            }
            panic!("OpenCode closed before reporting a local listener");
        }).await.expect("waiting for the private OpenCode service");
        assert!(url.starts_with("http://127.0.0.1:"));
        let connected = tokio::time::timeout(std::time::Duration::from_secs(20), async {
            loop {
                let out = tokio::process::Command::new(&oc_bin)
                    .args(["mcp", "list", "--server", &url])
                    .current_dir(&proj)
                    .envs(&oc_opts.env)
                    .env("OPENCODE_PASSWORD", &password)
                    .kill_on_drop(true)
                    .output().await.unwrap();
                assert!(out.status.success(), "OpenCode MCP status command failed");
                let text = String::from_utf8_lossy(&out.stdout);
                if text.lines().any(|line| {
                    line.contains("office-smoke")
                        && line.split_whitespace().any(|word| word == "connected")
                }) {
                    break;
                }
                tokio::time::sleep(std::time::Duration::from_millis(250)).await;
            }
        }).await;
        connected.expect("OpenCode never reported the fixture MCP connected");

        for (skill, expected) in [
            ("customer-research", "Customer Research"),
            ("signup", "Signup"),
            ("copywriting", "Private revision fixture."),
        ] {
            let path = format!("/api/experimental/skill/{skill}/file/SKILL.md");
            let output = tokio::time::timeout(
                std::time::Duration::from_secs(8),
                tokio::process::Command::new(&oc_bin)
                    .args(["api", "--server", &url, "GET", &path])
                    .current_dir(&proj)
                    .envs(&oc_opts.env)
                    .env("OPENCODE_PASSWORD", &password)
                    .kill_on_drop(true)
                    .output(),
            )
            .await
            .expect("OpenCode skill request timed out")
            .expect("OpenCode skill request failed");
            assert!(output.status.success(), "OpenCode could not load {skill}");
            let body = String::from_utf8_lossy(&output.stdout);
            assert!(
                body.contains(expected),
                "OpenCode did not return the expected revision of {skill}: {}",
                body.lines().take(5).collect::<Vec<_>>().join("\n")
            );
        }
        service.kill().await.unwrap();

        let after_size = global_log
            .as_ref()
            .and_then(|p| std::fs::metadata(p).ok())
            .map(|m| m.len());
        if let (Some(b), Some(a)) = (before_size, after_size) {
            assert_eq!(a, b, "isolated opencode CLI invocation must not append to global opencode.log");
        }
    }

    // 2. Agy project hooks/MCP and private skill discovery wiring.
    let mut agy_opts = md_pty::manager::SpawnOptions {
        id: "pty-tier2-agy".into(),
        cwd: proj.to_string_lossy().into_owned(),
        command: "agy".into(),
        args: Vec::new(),
        cols: None,
        rows: None,
        env: Default::default(),
        shell_script: None,
        provider: Some("antigravity".into()),
        resume: None,
        hive: None,
    };
    crate::hive_bootstrap::prepare_agent_spawn(
        &state,
        &mut agy_opts,
        "tier2-agy",
        "Tier2 AGY",
        "antigravity",
        false,
        Some("worker"),
    )
    .unwrap();
    assert!(proj.join(".agents/mcp_config.json").is_file());
    assert!(proj.join(".agents/hooks.json").is_file());
    assert!(!proj.join(".agents/skills").exists());
    assert!(!proj.join(".agents/skills.json").exists());
    let skill_workspace = home.join("hive/agents/tier2-agy/agy-skill-workspace");
    let manifest: serde_json::Value = serde_json::from_slice(
        &std::fs::read(skill_workspace.join(".agents/skills.json")).unwrap(),
    )
    .unwrap();
    assert_eq!(manifest["exclude"], serde_json::json!([]));
    let shared_skills = skill_workspace.join(".agents/skills");
    assert!(shared_skills.join("customer-research/SKILL.md").is_file());
    assert!(shared_skills.join("signup/SKILL.md").is_file());
    assert!(agy_opts.args.contains(&format!(
        "--add-dir={}",
        skill_workspace.canonicalize().unwrap().display(),
    )));

    let workspace_mcp: serde_json::Value =
        serde_json::from_slice(&std::fs::read(proj.join(".agents/mcp_config.json")).unwrap()).unwrap();
    assert_eq!(workspace_mcp["mcpServers"]["office-smoke"]["command"], "python3");
    // Agy's management command lists account-wide servers. It doesn't verify
    // the workspace configuration used by an interactive agent session.

    // 3. Structured-runner CLI flag presence checks against installed binaries.
    for (bin, args, expected_flags) in [
        ("opencode", &["run", "--help"][..], &["--format", "--auto", "--standalone"][..]),
        ("agy", &["--help"][..], &["--output-format", "--mode", "--add-dir"][..]),
    ] {
        if let Some(exe) = md_pty::manager::resolve_command(bin) {
            let out = tokio::process::Command::new(&exe)
                .args(args)
                .output()
                .await
                .unwrap();
            assert!(out.status.success(), "{bin} {args:?} failed");
            let txt = format!(
                "{}\n{}",
                String::from_utf8_lossy(&out.stdout),
                String::from_utf8_lossy(&out.stderr)
            );
            for flag in expected_flags {
                assert!(txt.contains(flag), "{bin} {args:?} missing expected flag {flag}");
            }
        }
    }

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn tier3_multi_step_dag_mcp_humanqa_quota_recovery_e2e() {
    let root = std::env::temp_dir().join(format!("md-tier3-e2e-{}", uuid::Uuid::new_v4()));
    let home = root.join("harness-home");
    let proj = root.join("project");
    std::fs::create_dir_all(&home).unwrap();
    std::fs::create_dir_all(&proj).unwrap();

    let state = test_state(&root);
    let app = build_router(state.clone());

    let http_json = |method: &'static str, uri: String, body: Option<serde_json::Value>| {
        let app = app.clone();
        async move {
            let mut builder = Request::builder().method(method).uri(&uri);
            let req = match body {
                Some(b) => {
                    builder = builder.header("content-type", "application/json");
                    builder.body(Body::from(b.to_string())).unwrap()
                }
                None => builder.body(Body::empty()).unwrap(),
            };
            let res = app.oneshot(req).await.unwrap();
            let status = res.status();
            let bytes = axum::body::to_bytes(res.into_body(), 2 * 1024 * 1024)
                .await
                .unwrap();
            let json = serde_json::from_slice::<serde_json::Value>(&bytes)
                .unwrap_or_else(|_| serde_json::json!({ "raw": String::from_utf8_lossy(&bytes).to_string() }));
            (status, json)
        }
    };

    let (st, _) = http_json(
        "PATCH",
        "/api/v1/config".to_string(),
        Some(serde_json::json!({
            "harnessHome": home.to_string_lossy(),
            "onboardingComplete": true,
            "godProvider": "opencode",
            "godModel": "opencode/kimi-k2.5-free",
        })),
    )
    .await;
    assert_eq!(st, StatusCode::OK);

    let (st, _) = http_json(
        "PUT",
        "/api/v1/roster".to_string(),
        Some(serde_json::json!({
            "version": 1,
            "agents": [
                { "id": "god", "isGod": true, "name": "Altan", "provider": "opencode", "cwd": proj },
                { "id": "designer", "name": "Pam", "provider": "codex", "cwd": proj },
            ],
            "archived": [],
            "restorable": [],
            "queues": {}
        })),
    )
    .await;
    assert_eq!(st, StatusCode::OK);

    let spawn_god = state.pty.spawn(SpawnOptions {
        id: "pty-god".to_string(),
        cwd: proj.to_string_lossy().into_owned(),
        command: "/bin/sleep".to_string(),
        args: vec!["30".to_string()],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".to_string()),
        resume: None,
        hive: None,
    });
    assert!(spawn_god.ok, "pty-god spawn failed: {:?}", spawn_god.error);
    state
        .hooks
        .session_by_id
        .lock()
        .insert("god".to_string(), "ses_tier3_god".to_string());

    let oc_log = md_server::hive_poller::opencode_log_path(&state);
    if let Some(parent) = oc_log.parent() {
        std::fs::create_dir_all(parent).unwrap();
    }
    std::fs::write(&oc_log, "").unwrap();

    let poller_started = std::time::Instant::now();
    md_server::hive_poller::spawn_hive_poller(state.clone());

    // 1. Missing `requiresMcp` spawn request fails fast into `.failed/` and records flow trace.
    let sr_dir = home.join("hive/spawn-requests");
    std::fs::create_dir_all(&sr_dir).unwrap();
    std::fs::write(
        sr_dir.join("req-need-canva.json"),
        r#"{"id":"need-canva","objective":"Design launch card","requiresMcp":["canva"]}"#,
    )
    .unwrap();

    let mut failed_moved = false;
    for _ in 0..20 {
        tokio::time::sleep(std::time::Duration::from_millis(250)).await;
        if sr_dir.join(".failed/req-need-canva.json").is_file() {
            failed_moved = true;
            break;
        }
    }
    assert!(failed_moved, "requiresMcp spawn request must move to .failed/");
    let (_, flow1) = http_json("GET", "/api/v1/diagnostics/flow".to_string(), None).await;
    let has_failed_trace = flow1["traces"].as_array().unwrap().iter().any(|t| {
        t["agentId"] == "worker-need-canva"
            && t["hops"]
                .as_array()
                .is_some_and(|h| h.last().is_some_and(|x| x["status"] == "failed"))
    });
    assert!(has_failed_trace, "expected failed flow trace for worker-need-canva: {flow1}");

    // 2. `dependsOn` gate holds downstream board task & spawn request while upstream is `doing`.
    let (st, _) = http_json(
        "POST",
        "/api/v1/hive/tasks".to_string(),
        Some(serde_json::json!({
            "id": "up-task",
            "title": "Upstream build",
            "status": "doing",
            "assignee": "god"
        })),
    )
    .await;
    assert_eq!(st, StatusCode::OK);
    let (st, _) = http_json(
        "POST",
        "/api/v1/hive/tasks".to_string(),
        Some(serde_json::json!({
            "id": "down-task",
            "title": "Downstream verify",
            "status": "todo",
            "assignee": "designer",
            "dependsOn": ["up-task"]
        })),
    )
    .await;
    assert_eq!(st, StatusCode::OK);

    let (st_conflict, conflict_body) = http_json(
        "PATCH",
        "/api/v1/hive/tasks/down-task".to_string(),
        Some(serde_json::json!({ "status": "doing" })),
    )
    .await;
    assert_eq!(st_conflict, StatusCode::CONFLICT, "expected preflight block: {conflict_body}");

    std::fs::write(
        sr_dir.join("req-after-up.json"),
        r#"{"id":"after-up","objective":"Continue once upstream ends","dependsOn":["up-task"]}"#,
    )
    .unwrap();

    // 3. `humanQA` escalation via outbox -> WaitingHuman -> answer via PATCH -> Ready.
    let god_outbox = home.join("hive/agents/god/outbox");
    std::fs::create_dir_all(&god_outbox).unwrap();
    std::fs::write(
        god_outbox.join("ask-theme.json"),
        r#"{"to":"human","act":"ask","subject":"Launch style","body":"Pick hero palette","options":["Cream","Dark"]}"#,
    )
    .unwrap();

    let mut qa_task_id = None;
    let mut qa_question = None;
    for _ in 0..25 {
        tokio::time::sleep(std::time::Duration::from_millis(300)).await;
        let (_, flow_qa) = http_json("GET", "/api/v1/diagnostics/flow".to_string(), None).await;
        let queue_node = flow_qa["nodes"]
            .as_array()
            .unwrap()
            .iter()
            .find(|n| n["id"] == "queue_dag")
            .unwrap();
        if queue_node["metrics"]["openHumanQA"].as_u64().unwrap_or(0) >= 1
            && state
                .supervisor
                .lock()
                .agent_state("god")
                .is_some_and(|s| s.fsm == md_core::domain::AgentFsmState::WaitingHuman)
        {
            let (_, tasks_res) = http_json("GET", "/api/v1/hive/tasks".to_string(), None).await;
            if let Some(t) = tasks_res["tasks"].as_array().unwrap().iter().find(|t| {
                t["humanQA"].as_array().is_some_and(|arr| !arr.is_empty())
            }) {
                qa_task_id = t["id"].as_str().map(ToString::to_string);
                qa_question = Some(t["humanQA"][0].clone());
                break;
            }
        }
    }
    let qa_id = qa_task_id.expect("humanQA card should be created and god marked WaitingHuman");
    assert!(sr_dir.join("req-after-up.json").is_file(), "dependent spawn request must stay deferred while up-task is doing");

    let mut answered_item = qa_question.unwrap();
    answered_item["a"] = serde_json::json!("Cream");
    let (st_ans, _) = http_json(
        "PATCH",
        format!("/api/v1/hive/tasks/{qa_id}"),
        Some(serde_json::json!({
            "humanQA": [answered_item],
            "status": "doing"
        })),
    )
    .await;
    assert_eq!(st_ans, StatusCode::OK);

    let mut god_ready = false;
    for _ in 0..25 {
        tokio::time::sleep(std::time::Duration::from_millis(300)).await;
        if state
            .supervisor
            .lock()
            .agent_state("god")
            .is_some_and(|s| s.fsm == md_core::domain::AgentFsmState::Ready)
        {
            god_ready = true;
            break;
        }
    }
    assert!(god_ready, "answering humanQA must reconcile god back to Ready");
    // Ensure tick 4 (4 * 750ms = 3.0s) has completed and initialized `opencode_log_offset = Some(0)`.
    let min_elapsed = std::time::Duration::from_millis(3400);
    if let Some(remaining) = min_elapsed.checked_sub(poller_started.elapsed()) {
        tokio::time::sleep(remaining).await;
    }

    // 4. OpenCode quota exhaustion in isolated log blocks `up-task`, marks `llm_quota` red,
    //    and `POST /api/v1/agents/god/recover` restores green.
    use std::io::Write;
    {
        let mut f = std::fs::OpenOptions::new().append(true).open(&oc_log).unwrap();
        writeln!(
            f,
            r#"timestamp=2026-12-02T11:50:00.000Z level=ERROR run=tier3 message="stream error" providerID=opencode modelID=kimi-k2.5-free session.id=ses_tier3_god small=false agent=build mode=primary error.error="AI_APICallError: Free usage limit reached. Free models work in OpenCode (https://opencode.ai); subscribe to OpenCode Go""#
        )
        .unwrap();
    }

    let mut saw_quota_red = false;
    let mut last_flow = serde_json::Value::Null;
    for _ in 0..25 {
        tokio::time::sleep(std::time::Duration::from_millis(350)).await;
        let (_, flow_q) = http_json("GET", "/api/v1/diagnostics/flow".to_string(), None).await;
        let quota_node = flow_q["nodes"]
            .as_array()
            .unwrap()
            .iter()
            .find(|n| n["id"] == "llm_quota")
            .unwrap();
        if quota_node["level"] == "red"
            && quota_node["metrics"]["quotaPausedCount"] == 1
        {
            saw_quota_red = true;
            break;
        }
        last_flow = flow_q;
    }
    assert!(saw_quota_red, "OpenCode quota line must flip llm_quota red: {last_flow}");
    let (_, tasks_mid) = http_json("GET", "/api/v1/hive/tasks".to_string(), None).await;
    let up_status = tasks_mid["tasks"]
        .as_array()
        .unwrap()
        .iter()
        .find(|t| t["id"] == "up-task")
        .and_then(|t| t["status"].as_str());
    assert_eq!(up_status, Some("blocked"), "quota exhaustion must block active doing task");

    let (st_rec, _) = http_json(
        "POST",
        "/api/v1/agents/god/recover".to_string(),
        Some(serde_json::json!({ "model": "opencode/big-pickle" })),
    )
    .await;
    assert_eq!(st_rec, StatusCode::OK);
    let (_, flow_after) = http_json("GET", "/api/v1/diagnostics/flow".to_string(), None).await;
    let quota_after = flow_after["nodes"]
        .as_array()
        .unwrap()
        .iter()
        .find(|n| n["id"] == "llm_quota")
        .unwrap();
    assert_eq!(quota_after["level"], "green", "recover endpoint must clear quota pause");

    // 5. Completing `up-task` unblocks `down-task` (`PATCH -> doing` returns 200 OK).
    let (st_done, _) = http_json(
        "PATCH",
        "/api/v1/hive/tasks/up-task".to_string(),
        Some(serde_json::json!({ "status": "done" })),
    )
    .await;
    assert_eq!(st_done, StatusCode::OK);
    let (st_down_go, _) = http_json(
        "PATCH",
        "/api/v1/hive/tasks/down-task".to_string(),
        Some(serde_json::json!({ "status": "doing" })),
    )
    .await;
    assert_eq!(st_down_go, StatusCode::OK, "downstream task must unblock once up-task is done");

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn history_page_reports_live_false_without_active_pty() {
    let root = std::env::temp_dir().join(format!("md-hist-live-{}", uuid::Uuid::new_v4()));
    let agent_dir = root.join("hive/agents/designer");
    std::fs::create_dir_all(&agent_dir).unwrap();
    let state = test_state(&root);
    state.config.lock().update(serde_json::json!({ "harnessHome": root })).unwrap();

    // Sleeping / non-PTY agent must report live=false on /api/v1/history/page.
    let app = build_router(state.clone());
    let resp = app
        .oneshot(
            Request::get("/api/v1/history/page?agentId=designer")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(resp.status(), StatusCode::OK);
    let body_bytes = axum::body::to_bytes(resp.into_body(), usize::MAX).await.unwrap();
    let hist: serde_json::Value = serde_json::from_slice(&body_bytes).unwrap();
    assert_eq!(
        hist["live"], false,
        "history/page must report live=false when agent PTY is not running"
    );

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn roster_put_protects_live_runtime_fields_and_agent_patch_updates_metadata() {
    let root = std::env::temp_dir().join(format!("md-roster-guard-{}", uuid::Uuid::new_v4()));
    let ws = root.join("workspace");
    std::fs::create_dir_all(&ws).unwrap();
    let state = test_state(&root);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": root }))
        .unwrap();
    state.sync_hive_home();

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
    let app = build_router(state.clone());
    let put_init = app
        .clone()
        .oneshot(
            Request::put("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(init_snap.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(put_init.status(), StatusCode::OK);

    state.pty.spawn(SpawnOptions {
        id: "pty-designer".into(),
        cwd: ws.to_string_lossy().into_owned(),
        command: "/bin/sh".into(),
        args: vec!["-c".into(), "sleep 5".into()],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        provider: Some("opencode".into()),
        resume: None,
        shell_script: None,
        hive: None,
    });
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
    let put_stale = app
        .clone()
        .oneshot(
            Request::put("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(stale_snap.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(put_stale.status(), StatusCode::OK);

    let saved = state.roster.lock().read(Some(&root)).unwrap();
    let d = &saved.agents[0];
    assert_eq!(d["name"], "Brand Designer", "metadata edits still apply");
    assert_eq!(d["sleeping"], false, "stale browser PUT must not sleep a live PTY");
    assert_eq!(
        d["sessionId"], "ses-live-123",
        "stale browser PUT must preserve server-owned sessionId"
    );

    // Narrow PATCH /api/v1/roster/agents/{id} updates metadata cleanly.
    let patch_res = app
        .clone()
        .oneshot(
            Request::patch("/api/v1/roster/agents/designer")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "name": "Lead Designer",
                        "manualWakeOnly": true,
                        "role": "Brand"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(patch_res.status(), StatusCode::OK);
    let after_patch = state.roster.lock().read(Some(&root)).unwrap();
    assert_eq!(after_patch.agents[0]["name"], "Lead Designer");
    assert_eq!(after_patch.agents[0]["manualWakeOnly"], true);
    assert_eq!(after_patch.agents[0]["sessionId"], "ses-live-123");

    // Stale UI PUT with `agentChanges` omitting `cwd` must NOT overwrite PATCH-ed `cwd`.
    let patched_ws = root.join("projects/brand-kit");
    std::fs::create_dir_all(&patched_ws).unwrap();
    let patch_cwd = app
        .clone()
        .oneshot(
            Request::patch("/api/v1/roster/agents/designer")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "cwd": patched_ws.to_string_lossy(),
                        "model": "evren/deepseek-v4.1-flash"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(patch_cwd.status(), StatusCode::OK);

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
    let put_stale_ui = app
        .clone()
        .oneshot(
            Request::put("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(stale_ui_put.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(put_stale_ui.status(), StatusCode::OK);
    let preserved = state.roster.lock().read(Some(&root)).unwrap();
    assert_eq!(
        preserved.agents[0]["cwd"],
        patched_ws.to_string_lossy().as_ref(),
        "stale UI PUT without cwd in agentChanges must preserve PATCH-ed cwd"
    );
    assert_eq!(
        preserved.agents[0]["model"],
        "evren/deepseek-v4.1-flash",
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
    let put_explicit_ui = app
        .clone()
        .oneshot(
            Request::put("/api/v1/roster")
                .header("content-type", "application/json")
                .body(Body::from(explicit_ui_put.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(put_explicit_ui.status(), StatusCode::OK);
    let updated = state.roster.lock().read(Some(&root)).unwrap();
    assert_eq!(updated.agents[0]["cwd"], explicit_ws.to_string_lossy().as_ref());

    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn server_outbound_queue_http_crud_and_ws_parity_work() {
    let root = std::env::temp_dir().join(format!("md-srv-queue-{}", uuid::Uuid::new_v4()));
    let state = test_state(&root);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": root }))
        .unwrap();
    let app = build_router(state.clone());

    // Subscribe one WS client to verify 1-client and 0-client parity + `queue:changed` events.
    let mut rx = state.events_tx.subscribe();

    // POST /api/v1/agents/designer/messages persists to SQLite outbound_queue even without a PTY yet.
    let post_res = app
        .clone()
        .oneshot(
            Request::post("/api/v1/agents/designer/messages")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "text": "Design CRAZY 7 launch hero",
                        "kind": "human"
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(post_res.status(), StatusCode::ACCEPTED);
    let post_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(post_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    let qid = post_json["item"]["id"].as_str().unwrap().to_string();
    assert_eq!(post_json["item"]["agentId"], "designer");

    // Verify GET /api/v1/startup includes server `queues` and `flowHealth` alongside config & roster.
    let startup_res = app
        .clone()
        .oneshot(Request::get("/api/v1/startup").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(startup_res.status(), StatusCode::OK);
    let startup_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(startup_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(startup_json["queues"]["designer"][0]["id"], qid);
    assert!(startup_json["flowHealth"]["nodes"].is_array());

    // Verify GET /api/v1/queues and GET /api/v1/agents/designer/queue show the persisted item.
    let list_res = app
        .clone()
        .oneshot(Request::get("/api/v1/queues").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(list_res.status(), StatusCode::OK);
    let list_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(list_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(list_json["queues"]["designer"][0]["id"], qid);

    // Edit text via PATCH /api/v1/queues/{id}.
    let edit_res = app
        .clone()
        .oneshot(
            Request::patch(format!("/api/v1/queues/{qid}"))
                .header("content-type", "application/json")
                .body(Body::from(r#"{"text":"Updated hero prompt"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(edit_res.status(), StatusCode::OK);

    // Promote via POST /api/v1/queues/{id}/send-now.
    let promo_res = app
        .clone()
        .oneshot(
            Request::post(format!("/api/v1/queues/{qid}/send-now"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(promo_res.status(), StatusCode::OK);

    let agent_q_res = app
        .clone()
        .oneshot(
            Request::get("/api/v1/agents/designer/queue")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let agent_q_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(agent_q_res.into_body(), usize::MAX)
            .await
            .unwrap(),
    )
    .unwrap();
    assert_eq!(agent_q_json["items"][0]["text"], "Updated hero prompt");
    assert_eq!(agent_q_json["items"][0]["priority"], 0);

    // Cancel via DELETE /api/v1/queues/{id}.
    let del_res = app
        .clone()
        .oneshot(
            Request::delete(format!("/api/v1/queues/{qid}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(del_res.status(), StatusCode::OK);
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("designer"), false)
            .unwrap()
            .is_empty()
    );

    let mut saw_queue_changed = false;
    while let Ok(ev) = rx.try_recv() {
        if ev.channel == "queue:changed" && ev.payload["agentId"] == "designer" {
            saw_queue_changed = true;
            break;
        }
    }
    assert!(saw_queue_changed, "queue mutations must broadcast queue:changed events");

    state.delivery.clear_all();
    state.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}

#[tokio::test]
async fn headless_standalone_boot_outbox_wake_large_prompt_cadence_and_recovery_e2e() {
    let root = std::env::temp_dir().join(format!("md-headless-e2e-{}", uuid::Uuid::new_v4()));
    let ws_god = root.join("ws-god");
    let ws_designer = root.join("ws-designer");
    let ws_reviewer = root.join("ws-reviewer");
    std::fs::create_dir_all(&ws_god).unwrap();
    std::fs::create_dir_all(&ws_designer).unwrap();
    std::fs::create_dir_all(&ws_reviewer).unwrap();
    let db_path = root.join("harness.db");

    let mut state = test_state(&root);
    state.db = Arc::new(Mutex::new(PersistStore::open(&db_path).unwrap()));
    state
        .config
        .lock()
        .update(serde_json::json!({
            "harnessHome": root,
            "onboardingComplete": true,
            "contextTrigger": {
                "compact": { "enabled": true, "everyMs": 1_000, "thresholdPct": 85 },
                "clear": { "enabled": false }
            }
        }))
        .unwrap();
    state.sync_hive_home();

    let agents = vec![
        serde_json::json!({
            "id": "god",
            "isGod": true,
            "name": "Michael",
            "provider": "opencode",
            "cwd": ws_god.to_string_lossy().into_owned(),
            "status": "idle",
            "sleeping": false,
            "autoStart": true
        }),
        serde_json::json!({
            "id": "designer",
            "name": "Designer",
            "provider": "opencode",
            "cwd": ws_designer.to_string_lossy().into_owned(),
            "role": "Designer",
            "status": "sleeping",
            "sleeping": true
        }),
        serde_json::json!({
            "id": "reviewer",
            "name": "Reviewer",
            "provider": "opencode",
            "cwd": ws_reviewer,
            "status": "sleeping",
            "sleeping": true
        }),
    ];
    let snap = RosterSnapshot {
        version: 1,
        saved_at: None,
        agents: agents.clone(),
        archived: Vec::new(),
        restorable: Vec::new(),
        queues: HashMap::new(),
        selected_id: None,
    };
    assert!(state.roster.lock().write(Some(&root), &snap).ok);
    state.hive.lock().sync_roster(&agents, &[]).unwrap();
    state.hive.lock().ensure_hive().unwrap();

    // 0 browsers / WS clients connected throughout the entire flow.
    assert_eq!(state.events_tx.receiver_count(), 0);

    let fake_cli: (String, Vec<String>) = (
        "/bin/sh".to_string(),
        vec![
            "-c".to_string(),
            "stty raw -echo 2>/dev/null; printf '\\r\\n> \\r\\n'; exec cat >> ./pty-transcript.txt"
                .to_string(),
        ],
    );

    // 1. Headless boot spawns `god` and delivers [HIVE BOOTSTRAP] via DeliveryActor with 0 WS clients.
    let booted = md_server::routes_hive_delivery::reconcile_floor_boot_with(
        &state,
        Some(fake_cli.clone()),
    );
    assert!(booted.iter().any(|id| id == "god"), "expected god to boot headlessly: {booted:?}");
    assert!(state.pty.info("pty-god").is_some());

    let god_tx_path = ws_god.join("pty-transcript.txt");
    let deadline = tokio::time::Instant::now() + std::time::Duration::from_secs(6);
    loop {
        if let Ok(tx) = std::fs::read_to_string(&god_tx_path)
            && tx.contains("YOU ARE THE ORCHESTRATOR")
        {
            break;
        }
        assert!(
            tokio::time::Instant::now() < deadline,
            "god did not receive headless boot seed: {:?}",
            std::fs::read_to_string(&god_tx_path)
        );
        tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    }

    // 2. Outbox message (>12KB body) wakes sleeping `designer` headlessly and delivers
    // [HIVE BOOTSTRAP] (priority 0) BEFORE the inbox wake / >12KB task.
    let big_body = format!("DESIGN_SPEC_START {} DESIGN_SPEC_END", "A".repeat(12_500));
    let god_outbox = root.join("hive/agents/god/outbox/001-delegate.json");
    std::fs::create_dir_all(god_outbox.parent().unwrap()).unwrap();
    std::fs::write(
        &god_outbox,
        serde_json::json!({
            "to": "designer",
            "act": "delegate",
            "subject": "Brand audit",
            "body": big_body,
        })
        .to_string(),
    )
    .unwrap();
    md_server::hive_poller::process_outboxes_tick(&state);
    assert_eq!(state.hive.lock().inbox("designer").len(), 1);

    let queued = build_router(state.clone())
        .oneshot(
            Request::post("/api/v1/agents/reviewer/messages")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"text":"DIRECT_QUEUE_WAKE_MARKER"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(queued.status(), StatusCode::ACCEPTED);
    assert!(state.hive.lock().inbox("reviewer").is_empty());

    let mut last_wake = HashMap::new();
    let wake_failures = Arc::new(Mutex::new(HashMap::new()));
    let quota_notified = std::collections::HashSet::new();
    md_server::hive_poller::run_worker_wake_tick_with(
        &state,
        &mut last_wake,
        &wake_failures,
        &quota_notified,
        Some(fake_cli.clone()),
    );
    assert!(
        state.pty.info("pty-designer").is_some(),
        "sleeping opencode agent with inbox mail must wake headlessly"
    );
    assert!(
        state.pty.info("pty-reviewer").is_some(),
        "a persisted prompt must wake a sleeping agent with an empty inbox"
    );
    let reviewer_transcript = ws_reviewer.join("pty-transcript.txt");
    tokio::time::timeout(std::time::Duration::from_secs(8), async {
        loop {
            if std::fs::read_to_string(&reviewer_transcript)
                .is_ok_and(|text| text.contains("DIRECT_QUEUE_WAKE_MARKER"))
            {
                break;
            }
            tokio::time::sleep(std::time::Duration::from_millis(50)).await;
        }
    })
    .await
    .expect("reviewer must receive its queued prompt without a browser");

    // Enqueue a >12KB prompt right alongside the priority-0 boot seed; strict priority
    // ordering must deliver [HIVE BOOTSTRAP] first and the full 12KB+ payload intact second.
    let large_payload = format!("BIG_PROMPT_HEAD {} BIG_PROMPT_TAIL", "B".repeat(12_500));
    let _ = state.delivery.enqueue_and_notify(
        &state,
        md_db::EnqueueRequest {
            agent_id: "designer".to_string(),
            kind: md_db::QueueItemKind::Human,
            priority: Some(2),
            text: large_payload.clone(),
            source: "headless-large-prompt".to_string(),
            provider_hint: Some("opencode".to_string()),
            precondition: None,
            dedupe_key: None,
            meta_json: None,
            now_ms: md_core::time::now_ms() as i64,
        },
    );

    let des_tx_path = ws_designer.join("pty-transcript.txt");
    let deadline = tokio::time::Instant::now() + std::time::Duration::from_secs(8);
    let des_tx = loop {
        if let Ok(tx) = std::fs::read_to_string(&des_tx_path)
            && tx.contains("HIVE BOOTSTRAP")
            && tx.contains("BIG_PROMPT_TAIL")
        {
            break tx;
        }
        assert!(
            tokio::time::Instant::now() < deadline,
            "designer missing boot seed or full >12KB prompt (len={:?}): tail={:?}",
            std::fs::read_to_string(&des_tx_path).map(|s| s.len()),
            std::fs::read_to_string(&des_tx_path)
                .map(|s| s.chars().rev().take(120).collect::<String>())
        );
        tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    };
    let boot_idx = des_tx.find("HIVE BOOTSTRAP").unwrap();
    let big_head_idx = des_tx.find("BIG_PROMPT_HEAD").unwrap();
    let big_tail_idx = des_tx.find("BIG_PROMPT_TAIL").unwrap();
    assert!(boot_idx < big_head_idx, "[HIVE BOOTSTRAP] must arrive before queued work");
    assert!(big_head_idx < big_tail_idx);
    assert!(
        des_tx.contains(&"B".repeat(12_500)),
        "12KB+ prompt payload must be written in full without truncation"
    );

    // 3. Cadence compaction (`everyMs`) triggers directly via DeliveryActor with 0 WS clients.
    // Simulate a `Stop` hook completing the active turn so `AgentSupervisor` transitions `designer` to `Idle`.
    // The mock terminal has no provider bridge. Supply the actual turn and context evidence.
    for payload in [
        serde_json::json!({"hook_event_name":"UserPromptSubmit","prompt":"BIG_PROMPT_TAIL"}),
        serde_json::json!({"hook_event_name":"Status","context_window":{
            "total_input_tokens":120_000,"context_window_size":200_000
        }}),
    ] {
        state.hooks.handle_hook("designer", &payload, None, None, None, None);
    }
    let stop_ts = md_core::time::now_ms();
    state
        .hive
        .lock()
        .patch_agent_field("designer", "status", Some(serde_json::json!("idle")))
        .unwrap();
    state
        .supervisor
        .lock()
        .note_hook("designer", "Stop", None, false, stop_ts);
    state
        .hooks
        .proof
        .lock()
        .note(Some("designer"), "Stop", None, None, None, stop_ts);
    let mut last_cadence = HashMap::new();
    last_cadence.insert("compact", 1u64);
    let mut last_pressure = HashMap::new();
    md_server::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);

    let deadline = tokio::time::Instant::now() + std::time::Duration::from_secs(6);
    loop {
        if let Ok(tx) = std::fs::read_to_string(&des_tx_path)
            && tx.contains("/compact")
        {
            break;
        }
        assert!(
            tokio::time::Instant::now() < deadline,
            "cadence /compact was not delivered to designer PTY"
        );
        tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    }

    // 4. Simulated restart recovery: seed a `delivering` row in SQLite (as if the server
    // crashed mid-submit), spin up fresh AppState pointing at the same harness.db, and
    // assert recover_and_notify_all resets & completes delivery with a sent_receipt row.
    state.delivery.clear_all();
    state.pty.kill_all();
    let crashed_item = state
        .db
        .lock()
        .enqueue_outbound(md_db::EnqueueRequest {
            agent_id: "designer".to_string(),
            kind: md_db::QueueItemKind::Human,
            priority: Some(2),
            text: "POST_RESTART_RECOVERY_MARKER".to_string(),
            source: "recovery-test".to_string(),
            provider_hint: Some("opencode".to_string()),
            precondition: None,
            dedupe_key: Some("restart-recovery-key".to_string()),
            meta_json: None,
            now_ms: md_core::time::now_ms() as i64,
        })
        .unwrap();
    let claimed = state
        .db
        .lock()
        .claim_next_outbound("designer", md_core::time::now_ms() as i64)
        .unwrap()
        .unwrap();
    assert_eq!(claimed.id, crashed_item.id);
    assert_eq!(claimed.state, md_db::QueueItemState::Delivering);
    drop(state);

    let mut state2 = test_state(&root);
    state2.db = Arc::new(Mutex::new(PersistStore::open(&db_path).unwrap()));
    state2
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": root, "onboardingComplete": true }))
        .unwrap();
    state2.sync_hive_home();
    let respawn = state2.pty.spawn(SpawnOptions {
        id: "pty-designer".to_string(),
        cwd: ws_designer.to_string_lossy().into_owned(),
        command: fake_cli.0,
        args: fake_cli.1,
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".to_string()),
        resume: None,
        hive: None,
    });
    assert!(respawn.ok, "respawn failed: {:?}", respawn.error);
    state2.delivery.recover_and_notify_all(&state2);

    // Interrupted `delivering` row must enter explicit `uncertain` state instead of
    // silently double-sending after a crash between provider acceptance and receipt write.
    tokio::time::sleep(std::time::Duration::from_millis(250)).await;
    let recovered_items = state2.db.lock().list_outbound(Some("designer"), false).unwrap();
    let uncertain_item = recovered_items
        .iter()
        .find(|i| i.id == crashed_item.id)
        .expect("interrupted delivering item must remain visible as uncertain");
    assert_eq!(uncertain_item.state, md_db::QueueItemState::Uncertain);
    assert_eq!(
        uncertain_item.last_error.as_deref(),
        Some("delivery-uncertain")
    );
    assert!(
        !std::fs::read_to_string(&des_tx_path)
            .unwrap_or_default()
            .contains("POST_RESTART_RECOVERY_MARKER"),
        "recovery must not silently double-send an uncertain prompt"
    );

    // Explicit retry promotes the uncertain item back to `queued` and delivers it cleanly.
    assert!(
        state2
            .db
            .lock()
            .promote_outbound_now(&crashed_item.id, md_core::time::now_ms() as i64)
            .unwrap()
    );
    state2.delivery.notify(&state2, "designer");

    let deadline = tokio::time::Instant::now() + std::time::Duration::from_secs(6);
    loop {
        if let Ok(tx) = std::fs::read_to_string(&des_tx_path)
            && tx.contains("POST_RESTART_RECOVERY_MARKER")
        {
            let receipts = state2
                .db
                .lock()
                .list_sent_receipts("designer", 20)
                .unwrap();
            if receipts.iter().any(|r| {
                r.dedupe_key.as_deref() == Some("restart-recovery-key")
                    && r.chars == "POST_RESTART_RECOVERY_MARKER".len()
            }) {
                break;
            }
        }
        if tokio::time::Instant::now() >= deadline {
            let tx_has = std::fs::read_to_string(&des_tx_path)
                .map(|s| s.contains("POST_RESTART_RECOVERY_MARKER"));
            let out_dbg = state2.db.lock().list_outbound(Some("designer"), true);
            let rec_dbg = state2.db.lock().list_sent_receipts("designer", 10);
            panic!(
                "restart recovery did not deliver mid-flight item: tx_has_marker={tx_has:?} outbound={out_dbg:?} receipts={rec_dbg:?}"
            );
        }
        tokio::time::sleep(std::time::Duration::from_millis(50)).await;
    }

    state2.delivery.clear_all();
    state2.pty.kill_all();
    std::fs::remove_dir_all(&root).ok();
}


#[tokio::test]
async fn brand_kit_is_managed_separately_and_keeps_file_changes() {
    use serde_json::{Value, json};
    use std::fs;

    let dir = std::env::temp_dir().join(format!("md-brand-kit-{}", uuid::Uuid::new_v4()));
    let data = dir.join("data");
    let home = dir.join("workspace");
    let kit = home.join("hive/projects/brandkit");
    let project = home.join("hive/projects/website");
    fs::create_dir_all(kit.join("logo")).unwrap();
    fs::create_dir_all(&project).unwrap();
    fs::write(kit.join("logo.svg"), b"legacy logo").unwrap();
    fs::write(project.join("keep.txt"), b"project contents").unwrap();
    let state = test_state(&data);
    state.config.lock().update(json!({
        "harnessHome": home, "registeredRepos": [kit.join("logo")]
    })).unwrap();
    state.sync_hive_home();
    let app = build_router(state.clone());
    let call = async |method: &str, uri: &str, content_type: &str, body: Body| {
        let response = app.clone().oneshot(Request::builder()
            .method(method).uri(uri).header("content-type", content_type)
            .body(body).unwrap()).await.unwrap();
        let status = response.status().as_u16();
        let bytes = axum::body::to_bytes(response.into_body(), 128 * 1024).await.unwrap();
        let value: Value = serde_json::from_slice(&bytes).unwrap();
        (status, value)
    };
    let get = async |uri: &str| call("GET", uri, "application/json", Body::empty()).await.1;
    let post_json = async |uri: &str, value: Value| {
        call("POST", uri, "application/json", Body::from(value.to_string())).await
    };
    let listed = get("/api/v1/brand-kit").await;
    assert_eq!(listed["ok"], true, "{listed}");
    let root = listed["root"].as_str().unwrap();
    assert_eq!(std::path::Path::new(root), kit.canonicalize().unwrap());
    let files = listed["files"].as_array().unwrap();
    assert!(files.contains(&json!("logo.svg")));
    assert!(files.contains(&json!("guidelines/voice-and-tone.md")));
    assert!(!files.contains(&json!(".md-brandkit-initialized")));
    for endpoint in ["/api/v1/projects/list", "/api/v1/projects/manage", "/api/v1/workspaces/list"] {
        let projects = get(endpoint).await.to_string();
        assert!(projects.contains("website"), "{projects}");
        assert!(!projects.contains("brandkit"), "{projects}");
    }
    assert_eq!(post_json("/api/v1/workspaces/ensure", json!({
        "path": kit.join("another-folder")
    })).await.1["ok"], false);
    assert_eq!(post_json("/api/v1/projects/manage/remove", json!({
        "key": root, "action": "trash"
    })).await.1["ok"], false);

    let upload = async |root: &str, path: &str, content: &'static [u8]| {
        let query = url::form_urlencoded::Serializer::new(String::new())
            .append_pair("root", root).append_pair("path", path).finish();
        call("POST", &format!("/api/v1/brand-kit/upload?{query}"),
            "application/octet-stream", Body::from(content)).await
    };
    let delete = async |path: &str| {
        post_json("/api/v1/brand-kit/delete", json!({ "root": root, "path": path })).await
    };
    let font = "fonts/Display Regular.woff2";
    let (first, second) = tokio::join!(upload(root, font, b"font A"), upload(root, font, b"font B"));
    let mut codes = [first.0, second.0];
    codes.sort_unstable();
    assert_eq!(codes, [200, 409]);
    let expected: &[u8] = if first.0 == 200 { b"font A" } else { b"font B" };
    assert_eq!(fs::read(kit.join(font)).unwrap(), expected);

    assert_eq!(upload(root, "logo/../../website/keep.txt", b"outside").await.0, 400);
    assert_eq!(upload(root, "fonts/.hidden", b"hidden").await.0, 400);
    assert_eq!(upload(project.to_str().unwrap(), font, b"wrong Office").await.0, 409);
    assert_eq!(delete("logo").await.0, 400);
    #[cfg(unix)]
    {
        std::os::unix::fs::symlink(kit.join(font), kit.join("assets/alias.woff2")).unwrap();
        assert_eq!(delete("assets/alias.woff2").await.0, 400);
        assert_eq!(upload(root, "assets/alias.woff2", b"alias").await.0, 400);
        assert!(!get("/api/v1/brand-kit").await.to_string().contains("alias.woff2"));
    }
    assert_eq!(fs::read(project.join("keep.txt")).unwrap(), b"project contents");

    let palette = "colors/palette.md";
    assert_eq!(post_json("/api/v1/fs/write", json!({
        "root": root, "rel": palette, "content": "# Approved palette"
    })).await.1["ok"], true);
    assert_eq!(fs::read_to_string(kit.join(palette)).unwrap(), "# Approved palette");
    post_json("/api/v1/ide/dirty", json!({ "unsaved": 1 })).await;
    assert_eq!(delete(palette).await.0, 409);
    assert!(kit.join(palette).is_file());
    post_json("/api/v1/ide/dirty", json!({ "unsaved": 0 })).await;
    assert_eq!(delete(palette).await.0, 200);
    state.hive.lock().ensure_hive().unwrap();
    assert!(!get("/api/v1/brand-kit").await.to_string().contains(palette));
    assert!(!kit.join(palette).exists());
    fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn automatic_agent_folders_brandkit_and_safe_cleanup_work() {
    let dir = std::env::temp_dir().join(format!("md-auto-folders-{}", uuid::Uuid::new_v4()));
    let home = dir.join("workspace");
    let state = test_state(&dir);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": home }))
        .unwrap();
    state.sync_hive_home();
    state.hive.lock().ensure_hive().unwrap();
    let app = build_router(state.clone());
    let call = |method: &'static str, uri: &'static str, body: serde_json::Value| {
        let app = app.clone();
        async move {
            let res = app
                .oneshot(
                    Request::builder()
                        .method(method)
                        .uri(uri)
                        .header("content-type", "application/json")
                        .body(Body::from(body.to_string()))
                        .unwrap(),
                )
                .await
                .unwrap();
            serde_json::from_slice::<serde_json::Value>(
                &axum::body::to_bytes(res.into_body(), usize::MAX).await.unwrap(),
            )
            .unwrap()
        }
    };

    // The brand kit exists before any agent does, with its sub-folders.
    let kit = home.join("hive/projects/brandkit");
    assert!(kit.join("logo").is_dir() && kit.join("guidelines").is_dir());
    std::fs::write(kit.join("logo/mark.svg"), "<svg/>").unwrap();

    // Two manual agents with no folder each get a different private one
    // (spawn is refused afterwards because the engine is unsupported).
    for id in ["pty-auto-pam", "pty-auto-jim"] {
        let res = call("POST", "/api/v1/pty/spawn", serde_json::json!({
            "id": id, "cwd": "@auto", "provider": "codex", "command": "codex", "args": []
        }))
        .await;
        assert_eq!(res["ok"], false);
    }
    let listed = call("GET", "/api/v1/workspaces/managed", serde_json::json!({})).await;
    let mut names: Vec<&str> = listed["workspaces"]
        .as_array()
        .unwrap()
        .iter()
        .map(|w| w["name"].as_str().unwrap())
        .collect();
    names.sort();
    assert_eq!(names, ["auto-jim", "auto-pam"]);
    assert!(listed["workspaces"][0]["inUse"] == false);

    // Cleanup archives the unused folders, never the brand kit or user projects.
    std::fs::create_dir_all(home.join("hive/projects/my-repo")).unwrap();
    let cleaned = call("POST", "/api/v1/workspaces/managed/cleanup", serde_json::json!({})).await;
    assert_eq!(cleaned["archived"].as_array().unwrap().len(), 2);
    assert_eq!(cleaned["trashCount"], 2);
    assert!(kit.join("logo/mark.svg").is_file());
    assert!(home.join("hive/projects/my-repo").is_dir());
    assert!(!home.join("hive/projects/auto-pam").exists());

    let purged = call("POST", "/api/v1/workspaces/managed/purge-trash", serde_json::json!({})).await;
    assert_eq!(purged["purged"], 2);
    assert_eq!(std::fs::read_dir(home.join("hive/.trash/projects")).unwrap().count(), 0);

    state.pty.kill_all();
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn browser_can_resolve_concurrent_questions_without_overwriting_the_card() {
    let dir = std::env::temp_dir().join(format!("md-browser-qa-{}", uuid::Uuid::new_v4()));
    let home = dir.join("workspace");
    let state = test_state(&dir);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": home }))
        .unwrap();
    state.sync_hive_home();
    let same_time = "2026-12-07T15:00:00Z";
    state
        .hive
        .lock()
        .add_task(serde_json::json!({
            "id": "browser-qa", "alias": "specs", "status": "blocked",
            "humanQA": [
                { "q": "Confirm?", "askedAt": same_time, "a": null, "metadata": "kept" },
                { "q": "Confirm?", "askedAt": same_time, "dismissedAt": "" },
                { "q": "Last question?", "a": "" }
            ]
        }))
        .unwrap();
    state
        .hive
        .lock()
        .add_task(serde_json::json!({
            "id": "cancelled-qa", "status": "cancelled", "humanQA": [{ "q": "Cancelled?" }]
        }))
        .unwrap();
    let mut events = state.events_tx.subscribe();
    let app = build_router(state.clone());
    let god_token = state.broker.lock().grant_capability("god", vec![], false);
    let call = |path: &'static str, body: Option<serde_json::Value>| {
        let app = app.clone();
        let token = god_token.clone();
        async move {
            let mut request = Request::builder().uri(path);
            // Only the concurrent question comes from an agent. The browser
            // calls the operator endpoints without an agent credential.
            if path == "/api/v1/hive/ask" {
                request = request.header("authorization", format!("Bearer {token}"));
            }
            let req = request
                .header("content-type", "application/json")
                .method(if body.is_some() { "POST" } else { "GET" })
                .body(body.map_or_else(Body::empty, |body| Body::from(body.to_string())))
                .unwrap();
            let response = app.oneshot(req).await.unwrap();
            let status = response.status();
            let body = axum::body::to_bytes(response.into_body(), usize::MAX)
                .await
                .unwrap();
            (
                status,
                serde_json::from_slice::<serde_json::Value>(&body).unwrap(),
            )
        }
    };
    let badge = "/api/v1/diagnostics/blockers";
    let resolve = "/api/v1/hive/tasks/specs/resolve-question";
    let answer = serde_json::json!({
        "question": "Confirm?", "askedAt": same_time, "nth": 0,
        "resolution": { "action": "answer", "text": "Confirmed", "chosen": [1] }
    });
    let dismiss = serde_json::json!({
        "question": "Confirm?", "askedAt": same_time, "nth": 1,
        "resolution": { "action": "dismiss", "reason": "Duplicate" }
    });
    assert_eq!(call(badge, None).await.1["count"], 3);
    let (first, second) = tokio::join!(
        call(resolve, Some(answer.clone())),
        call(resolve, Some(dismiss))
    );
    assert_eq!(first.0, StatusCode::OK);
    assert_eq!(second.0, StatusCode::OK);
    assert_eq!(first.1["ok"], true);
    assert_eq!(second.1["ok"], true);
    assert_eq!(call(badge, None).await.1["count"], 1);
    let ledger = call("/api/v1/hive/tasks", None).await.1;
    let card = &ledger["tasks"][0];
    assert_eq!(card["status"], "blocked");
    assert_eq!(card["humanQA"][0]["a"], "Confirmed");
    assert_eq!(card["humanQA"][0]["chosen"], serde_json::json!([1]));
    assert_eq!(card["humanQA"][0]["metadata"], "kept");
    assert_eq!(card["humanQA"][1]["dismissReason"], "Duplicate");
    assert_eq!(call(resolve, Some(answer)).await.1["error"], "gone");
    let (_, closed) = call(
        "/api/v1/hive/tasks/cancelled-qa/resolve-question",
        Some(serde_json::json!({
            "question": "Cancelled?", "resolution": { "action": "dismiss" }
        })),
    )
    .await;
    assert_eq!(closed["error"], "gone");
    let (invalid, _) = call(
        resolve,
        Some(serde_json::json!({
            "question": "Last question?", "resolution": { "action": "answer", "text": "   " }
        })),
    )
    .await;
    assert_eq!(invalid, StatusCode::BAD_REQUEST);
    let (last_on_screen, added) = tokio::join!(
        call(
            resolve,
            Some(serde_json::json!({
                "question": "Last question?", "resolution": { "action": "answer", "text": "Done" }
            }))
        ),
        call(
            "/api/v1/hive/ask",
            Some(serde_json::json!({
                "taskId": "browser-qa", "question": "New question?"
            }))
        )
    );
    assert_eq!(last_on_screen.1["ok"], true);
    assert_eq!(added.1["ok"], true);
    assert_eq!(call(badge, None).await.1["count"], 1);
    let updated = call("/api/v1/hive/tasks", None).await.1;
    let qa = &updated["tasks"][0]["humanQA"];
    assert_eq!(qa[2]["a"], "Done");
    let (_, final_question) = call(
        resolve,
        Some(serde_json::json!({
            "question": "New question?", "askedAt": qa[3]["askedAt"],
            "resolution": { "action": "dismiss" }
        })),
    )
    .await;
    assert_eq!(final_question["remaining"], 0);
    assert_eq!(call(badge, None).await.1["count"], 0);
    assert_eq!(
        call("/api/v1/hive/tasks", None).await.1["tasks"][0]["status"],
        "todo"
    );
    let mut ledger_events = 0;
    while let Ok(event) = events.try_recv() {
        if event.channel == "hive:tasksChanged" {
            ledger_events += 1;
        }
    }
    assert_eq!(ledger_events, 5);
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn browser_answer_preserves_non_question_holds_and_other_open_questions() {
    use md_core::domain::AgentFsmState;

    let dir = std::env::temp_dir().join(format!("md-qa-hold-{}", uuid::Uuid::new_v4()));
    let state = test_state(&dir);
    state.config.lock().update(serde_json::json!({ "harnessHome": dir.join("workspace") })).unwrap();
    state.sync_hive_home();
    for (id, asker) in [
        ("quota-qa", "quota-agent"),
        ("sign-in-qa", "sign-in-agent"),
        ("waiting-a", "waiting-agent"),
        ("waiting-b", "waiting-agent"),
    ] {
        state.hive.lock().add_task(serde_json::json!({
            "id": id, "status": "blocked", "assignee": "human",
            "humanQA": [{ "q": "Continue?", "from": asker }]
        })).unwrap();
    }
    {
        let mut sup = state.supervisor.lock();
        sup.note_quota_exhausted("quota-agent", "provider quota", None, 1000);
        sup.note_waiting_human("quota-agent", "Continue?", 1001);
        sup.note_sign_in_required("sign-in-agent", Some("opencode"), "provider sign-in", 1002);
        sup.note_waiting_human("waiting-agent", "Continue?", 1003);
    }
    let app = build_router(state.clone());
    let resolve = |id: &'static str| {
        let app = app.clone();
        async move {
            let response = app.oneshot(Request::builder().method("POST")
                .uri(format!("/api/v1/hive/tasks/{id}/resolve-question"))
                .header("content-type", "application/json")
                .body(Body::from(r#"{"question":"Continue?","resolution":{"action":"answer","text":"Yes"}}"#))
                .unwrap()).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            serde_json::from_slice::<serde_json::Value>(
                &axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap()
            ).unwrap()
        }
    };
    assert_eq!(resolve("quota-qa").await["resumed"], false);
    assert_eq!(resolve("sign-in-qa").await["resumed"], false);
    assert_eq!(resolve("waiting-a").await["resumed"], false);
    {
        let sup = state.supervisor.lock();
        let quota = sup.agent_state("quota-agent").unwrap();
        assert_eq!(quota.fsm, AgentFsmState::QuotaPaused);
        assert_eq!(quota.quota_reason.as_deref(), Some("provider quota"));
        assert_eq!(
            sup.agent_state("sign-in-agent").unwrap().sign_in_reason.as_deref(),
            Some("provider sign-in")
        );
        assert_eq!(sup.agent_state("waiting-agent").unwrap().fsm, AgentFsmState::WaitingHuman);
    }
    for agent in ["quota-agent", "sign-in-agent", "waiting-agent"] {
        assert_eq!(state.hive.lock().inbox(agent).len(), 1);
        assert!(state.db.lock().list_outbound(Some(agent), false).unwrap().is_empty());
    }
    assert_eq!(resolve("waiting-b").await["resumed"], true);
    assert_eq!(
        state.supervisor.lock().agent_state("waiting-agent").unwrap().fsm,
        AgentFsmState::Ready
    );
    std::fs::remove_dir_all(&dir).ok();
}

#[tokio::test]
async fn human_blockers_are_listed_without_a_browser_and_clear_when_answered() {
    let dir = std::env::temp_dir().join(format!("md-blockers-{}", uuid::Uuid::new_v4()));
    let home = dir.join("workspace");
    let state = test_state(&dir);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": home }))
        .unwrap();
    state.sync_hive_home();
    state.hive.lock().ensure_hive().unwrap();
    let tasks = |qa_answer: Option<&str>| {
        let mut q = serde_json::json!({ "q": "Which logo should we use?", "from": "pam" });
        if let Some(a) = qa_answer {
            q["a"] = a.into();
        }
        serde_json::json!({ "tasks": [
            { "id": "t-blocked", "title": "Launch page", "assignee": "pam", "status": "doing", "humanQA": [q] },
            { "id": "t-free", "title": "Write docs", "assignee": "jim", "status": "doing" }
        ]})
    };
    let write = |v: serde_json::Value| {
        std::fs::write(home.join("hive/tasks.json"), v.to_string()).unwrap();
    };
    let app = build_router(state.clone());
    let get = |uri: &'static str| {
        let app = app.clone();
        async move {
            let res = app
                .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
                .await
                .unwrap();
            serde_json::from_slice::<serde_json::Value>(
                &axum::body::to_bytes(res.into_body(), usize::MAX).await.unwrap(),
            )
            .unwrap()
        }
    };

    write(tasks(None));
    let first = get("/api/v1/diagnostics/blockers?markSeen=true").await;
    assert_eq!(first["count"], 1);
    let b = &first["blockers"][0];
    assert_eq!(b["kind"], "human-question");
    assert_eq!(b["taskId"], "t-blocked");
    assert_eq!(b["agentId"], "pam");
    assert_eq!(b["isNew"], true);
    assert!(b["resumesWhen"].as_str().unwrap().contains("woken"));

    // Already notified: a later login does not announce it again, but it is still listed.
    let again = get("/api/v1/diagnostics/blockers").await;
    assert_eq!(again["count"], 1);
    assert_eq!(again["blockers"][0]["isNew"], false);

    // Resolving it removes the blocker; the unrelated task was never listed as blocked.
    write(tasks(Some("Use the blue one")));
    assert_eq!(get("/api/v1/diagnostics/blockers").await["count"], 0);

    // Provider sign-in blocker surfaces cleanly and clears once that provider signs in.
    state.supervisor.lock().note_sign_in_required(
        "pam",
        Some("antigravity"),
        "Antigravity requires sign-in before this agent can continue.",
        10_000,
    );
    let sign_in_block = get("/api/v1/diagnostics/blockers").await;
    assert_eq!(sign_in_block["count"], 1);
    assert_eq!(sign_in_block["blockers"][0]["kind"], "provider-sign-in");
    assert_eq!(sign_in_block["blockers"][0]["resolve"]["type"], "sign-in");
    let resumed = state
        .supervisor
        .lock()
        .clear_sign_in_for_provider("antigravity", 11_000);
    assert_eq!(resumed, vec!["pam".to_string()]);
    assert_eq!(get("/api/v1/diagnostics/blockers").await["count"], 0);

    // Outbound-only Ask-me webhook config validates URLs and never leaks the secret on GET.
    let save_bad = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/diagnostics/ask-me-webhook")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"enabled":true,"url":"file:///etc/passwd","secret":"s3cr3t"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let bad_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(save_bad.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    assert_eq!(bad_json["ok"], false);

    let save_ok = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/diagnostics/ask-me-webhook")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"enabled":true,"url":"https://muse.example/ask","secret":"s3cr3t"}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let ok_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(save_ok.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    assert_eq!(ok_json["ok"], true);
    assert_eq!(ok_json["hasSecret"], true);

    let read_cfg = get("/api/v1/diagnostics/ask-me-webhook").await;
    assert_eq!(read_cfg["enabled"], true);
    assert_eq!(read_cfg["url"], "https://muse.example/ask");
    assert_eq!(read_cfg["hasSecret"], true);
    assert!(read_cfg.get("secret").is_none());

    // Strictly read-only Muse AI pull feed: 404 when off, 401 on bad token, 200 on Bearer, 405 on POST.
    let off_res = app
        .clone()
        .oneshot(Request::builder().uri("/api/v1/ask-me/feed").body(Body::empty()).unwrap())
        .await
        .unwrap();
    assert_eq!(off_res.status(), StatusCode::NOT_FOUND);

    let enable_feed = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/diagnostics/ask-me-feed")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"enabled":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    let feed_cfg: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(enable_feed.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    assert_eq!(feed_cfg["ok"], true);
    let token = feed_cfg["token"].as_str().unwrap().to_string();
    assert!(token.starts_with("md_askme_"));

    let unauth = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/ask-me/feed")
                .header("Authorization", "Bearer wrong")
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(unauth.status(), StatusCode::UNAUTHORIZED);

    let post_denied = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/ask-me/feed")
                .header("Authorization", format!("Bearer {token}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(post_denied.status(), StatusCode::METHOD_NOT_ALLOWED);

    write(tasks(None));
    let feed_ok = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/ask-me/feed")
                .header("Authorization", format!("Bearer {token}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(feed_ok.status(), StatusCode::OK);
    let feed_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(feed_ok.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    assert_eq!(feed_json["readOnly"], true);
    assert_eq!(feed_json["count"], 1);
    assert_eq!(feed_json["items"][0]["taskId"], "t-blocked");

    // Answer-back is forbidden until explicitly opted in.
    let answer_forbidden = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/ask-me/feed/answer")
                .header("Authorization", format!("Bearer {token}"))
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"taskId":"t-blocked","answer":"Use the dark mark"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(answer_forbidden.status(), StatusCode::FORBIDDEN);

    // Enable allowAnswers and post the answer back via Muse AI.
    let enable_answers = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/diagnostics/ask-me-feed")
                .header("content-type", "application/json")
                .body(Body::from(r#"{"enabled":true,"allowAnswers":true}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(enable_answers.status(), StatusCode::OK);

    let answer_ok = app
        .clone()
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/ask-me/feed/answer")
                .header("Authorization", format!("Bearer {token}"))
                .header("content-type", "application/json")
                .body(Body::from(
                    r#"{"taskId":"t-blocked","answer":"Use the dark mark"}"#,
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(answer_ok.status(), StatusCode::OK);

    // Answering via Muse AI clears the blocker immediately.
    let feed_after = app
        .clone()
        .oneshot(
            Request::builder()
                .uri("/api/v1/ask-me/feed")
                .header("Authorization", format!("Bearer {token}"))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    let after_json: serde_json::Value = serde_json::from_slice(
        &axum::body::to_bytes(feed_after.into_body(), usize::MAX).await.unwrap(),
    )
    .unwrap();
    assert_eq!(after_json["count"], 0);

    state.pty.kill_all();
    std::fs::remove_dir_all(&dir).ok();
}
