use super::{TestOffice, eventually};
use axum::http::StatusCode;
use md_core::{domain::AgentFsmState, time::now_ms};
use md_db::{EnqueueRequest, PersistStore, QueueItemKind, QueueItemState};
use md_pty::manager::SpawnOptions;
use md_server::{hive_poller, routes_hive_delivery};
use serde_json::{Value, json};
use std::{collections::HashMap, fs, path::Path, time::Duration};

const FLOW: &str = "/api/v1/diagnostics/flow";
const TASKS: &str = "/api/v1/hive/tasks";

fn by_id<'a>(rows: &'a Value, id: &str) -> &'a Value {
    rows.as_array()
        .unwrap()
        .iter()
        .find(|row| row["id"] == id)
        .unwrap_or_else(|| panic!("Missing row {id}"))
}

async fn check_human_hold(office: &TestOffice) {
    let home = office.state.harness_home().unwrap();
    let outbox = home.join("hive/agents/god/outbox");
    fs::create_dir_all(&outbox).unwrap();
    fs::write(outbox.join("ask-theme.json"),
        r#"{"to":"human","act":"ask","subject":"Launch style","body":"Pick hero palette","options":["Cream","Dark"]}"#,
    ).unwrap();

    let supervisor_state = || {
        office
            .state
            .supervisor
            .lock()
            .agent_state("god")
            .map(|a| a.fsm)
    };
    eventually("God to wait for a human answer", async || {
        (supervisor_state() == Some(AgentFsmState::WaitingHuman)).then_some(())
    })
    .await;
    let flow = office.get(FLOW).await;
    assert_eq!(
        by_id(&flow["nodes"], "queue_dag")["metrics"]["openHumanQA"],
        1
    );
    let list = office.get(TASKS).await;
    let card = list["tasks"]
        .as_array()
        .unwrap()
        .iter()
        .find(|card| card["humanQA"][0]["q"] == "Launch style\nPick hero palette")
        .expect("the outbox question must reach the board");
    let id = card["id"].as_str().unwrap();
    let mut question = card["humanQA"][0].clone();
    question["a"] = json!("Cream");
    office
        .send(
            "PATCH",
            &format!("{TASKS}/{id}"),
            json!({
                "humanQA":[question],"status":"doing"
            }),
        )
        .await;
    eventually("God to resume after the answer", async || {
        (supervisor_state() == Some(AgentFsmState::Ready)).then_some(())
    })
    .await;
    let flow = office.get(FLOW).await;
    assert_eq!(
        by_id(&flow["nodes"], "queue_dag")["metrics"]["openHumanQA"],
        0
    );
}

async fn completed_ticks(office: &TestOffice) -> u64 {
    office.get("/api/v1/diagnostics/health-metrics").await["poller"]["totalTicks"]
        .as_u64()
        .unwrap()
}

async fn check_quota_recovery(office: &TestOffice, log: &Path) {
    use std::io::Write;
    let mut events = office.state.events_tx.subscribe();
    let mut file = fs::OpenOptions::new().append(true).open(log).unwrap();
    writeln!(file,r#"timestamp=2026-12-02T11:50:00.000Z level=ERROR run=tier3 message="stream error" providerID=opencode modelID=kimi-k2.5-free session.id=ses_tier3_god small=false agent=build mode=primary error.error="AI_APICallError: Free usage limit reached. Free models work in OpenCode (https://opencode.ai); subscribe to OpenCode Go""#).unwrap();

    tokio::time::timeout(Duration::from_secs(10), async {
        loop {
            let event = events.recv().await.unwrap();
            if event.channel == "provider:freeMessagesExhausted"
                && event.payload["agentId"] == "god"
            {
                break;
            }
        }
    })
    .await
    .expect("missing quota event for God");

    let flow = office.get(FLOW).await;
    let node = by_id(&flow["nodes"], "llm_quota");
    assert_eq!(node["level"], "red");
    assert_eq!(node["metrics"]["quotaPausedCount"], 1);
    let tasks = office.get(TASKS).await;
    assert_eq!(by_id(&tasks["tasks"], "up-task")["status"], "blocked");

    // Model switches restart a running provider. Retire our dummy PTY first
    // so the offline fixture cannot launch a locally installed provider.
    office.state.pty.kill("pty-god").unwrap();
    office.state.pty.forget_pty("pty-god");
    let model = "opencode/big-pickle";
    let recovered = office
        .send("POST", "/api/v1/agents/god/recover", json!({"model":model}))
        .await;
    assert_eq!(recovered["ok"], true);
    assert_eq!(office.get("/api/v1/config").await["godModel"], model);
    let flow = office.get(FLOW).await;
    assert_eq!(by_id(&flow["nodes"], "llm_quota")["level"], "green");
    let tasks = office.get(TASKS).await;
    assert_eq!(by_id(&tasks["tasks"], "up-task")["status"], "todo");
}

#[tokio::test]
async fn tier3_multi_step_dag_mcp_humanqa_quota_recovery_e2e() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    let project = office.root.join("project");
    fs::create_dir(&project).unwrap();
    office.send("PATCH","/api/v1/config",json!({
        "onboardingComplete":true, "godProvider":"opencode","godModel":"opencode/kimi-k2.5-free"
    })).await;
    assert!(
        office
            .put_roster(&json!({
                "version":1,"agents":[
                    {"id":"god","isGod":true,"name":"Altan","provider":"opencode","cwd":project},
                    {"id":"designer","name":"Pam","provider":"opencode","cwd":project}
                ],"archived":[],"restorable":[],"queues":{}
            }))
            .await
    );
    office.start_god_terminal();
    state
        .hooks
        .session_by_id
        .lock()
        .insert("god".into(), "ses_tier3_god".into());
    let log = hive_poller::opencode_log_path(state);
    assert!(log.starts_with(&home));
    fs::create_dir_all(log.parent().unwrap()).unwrap();
    fs::write(&log, "").unwrap();

    let requests = home.join("hive/spawn-requests");
    fs::create_dir_all(&requests).unwrap();
    fs::write(
        requests.join("req-need-canva.json"),
        r#"{"id":"need-canva","objective":"Design launch card","requiresMcp":["canva"]}"#,
    )
    .unwrap();
    let start = completed_ticks(&office).await;
    hive_poller::spawn_hive_poller(state.clone());
    eventually("failed MCP request to be filed", async || {
        requests
            .join(".failed/req-need-canva.json")
            .is_file()
            .then_some(())
    })
    .await;
    let flow = office.get(FLOW).await;
    assert!(
        flow["traces"]
            .as_array()
            .unwrap()
            .iter()
            .any(|trace| trace["agentId"] == "worker-need-canva"
                && trace["hops"]
                    .as_array()
                    .is_some_and(|hops| hops.last().is_some_and(|hop| hop["status"] == "failed"))),
        "missing failed MCP trace"
    );

    office
        .send(
            "POST",
            TASKS,
            json!({
                "id":"up-task","title":"Upstream build","status":"doing","assignee":"god"
            }),
        )
        .await;
    office
        .send(
            "POST",
            TASKS,
            json!({
                "id":"down-task","title":"Downstream verify","status":"todo",
                "assignee":"designer","dependsOn":["up-task"]
            }),
        )
        .await;
    let downstream = || {
        TestOffice::json_request(
            "PATCH",
            "/api/v1/hive/tasks/down-task",
            json!({"status":"doing"}),
        )
    };
    office.response(downstream(), StatusCode::CONFLICT).await;
    let deferred = requests.join("req-after-up.json");
    fs::write(
        &deferred,
        r#"{"id":"after-up","objective":"Continue once upstream ends","dependsOn":["up-task"]}"#,
    )
    .unwrap();
    check_human_hold(&office).await;
    assert!(deferred.is_file(), "waiting on the upstream task");

    // This is the only background poller in this integration binary. Its first
    // four-tick maintenance cycle sets the log cursor at EOF.
    eventually("the first quota log scan", async || {
        (completed_ticks(&office).await >= start + 4).then_some(())
    })
    .await;
    check_quota_recovery(&office, &log).await;
    office.response(downstream(), StatusCode::CONFLICT).await;
    assert!(
        deferred.is_file(),
        "quota recovery must not satisfy a dependency"
    );
    office
        .send(
            "PATCH",
            "/api/v1/hive/tasks/up-task",
            json!({"status":"done"}),
        )
        .await;
    office.response(downstream(), StatusCode::OK).await;
    let tasks = office.get(TASKS).await;
    assert_eq!(by_id(&tasks["tasks"], "down-task")["status"], "doing");
}

fn fake_cli() -> (String, Vec<String>) {
    (
        "/bin/sh".to_string(),
        vec![
            "-c".to_string(),
            "stty raw -echo 2>/dev/null; printf '\\r\\n> \\r\\n'; exec cat >> ./pty-transcript.txt"
                .to_string(),
        ],
    )
}

// The standalone compact path requires a visible, empty OpenCode composer.
// Keep table borders above it so headless delivery also exercises the ambiguous screen.
fn idle_opencode_cli() -> (String, Vec<String>) {
    let script = r#"stty raw -echo 2>/dev/null
printf '├─────┼─────────────────┤\r\n│  9  │ search result   │\r\n├─────┼─────────────────┤\r\n'
printf '┃\r\n┃\r\n┃\r\n┃  Build auto · model\r\n╹▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀\r\n~/project\r\n'
exec cat >> ./pty-transcript.txt"#;
    ("/bin/sh".into(), vec!["-c".into(), script.into()])
}

async fn transcript(workspace: &Path, marker: &str) -> String {
    let path = workspace.join("pty-transcript.txt");
    eventually(&format!("{marker} in {}", path.display()), async || {
        fs::read_to_string(&path)
            .ok()
            .filter(|tx| tx.contains(marker))
    })
    .await
}

fn prompt(text: &str, source: &str, key: Option<&str>) -> EnqueueRequest {
    EnqueueRequest {
        agent_id: "designer".into(),
        kind: QueueItemKind::Human,
        priority: Some(2),
        text: text.into(),
        source: source.into(),
        provider_hint: Some("opencode".into()),
        precondition: None,
        dedupe_key: key.map(str::to_owned),
        meta_json: None,
        now_ms: now_ms() as i64,
    }
}

#[tokio::test]
async fn headless_standalone_boot_outbox_wake_large_prompt_cadence() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let root = state.harness_home().unwrap();
    let ws_god = root.join("ws-god");
    let ws_designer = root.join("ws-designer");
    let ws_reviewer = root.join("ws-reviewer");
    for ws in [&ws_god, &ws_designer, &ws_reviewer] {
        fs::create_dir(ws).unwrap();
    }
    *state.db.lock() = PersistStore::open(state.data_dir.join("harness.db")).unwrap();
    state.config.lock().update(json!({
        "onboardingComplete":true,
        "contextTrigger":{"compact":{"enabled":true,"everyMs":1_000,"thresholdPct":85},"clear":{"enabled":false}}
    })).unwrap();
    let agents = json!([
        {"id":"god","isGod":true,"name":"Michael","provider":"opencode","cwd":ws_god,
         "status":"idle","sleeping":false,"autoStart":true},
        {"id":"designer","name":"Designer","provider":"opencode","cwd":ws_designer,
         "role":"Designer","status":"sleeping","sleeping":true},
        {"id":"reviewer","name":"Reviewer","provider":"opencode","cwd":ws_reviewer,
         "status":"sleeping","sleeping":true}
    ]);
    assert!(
        office
            .put_roster(&json!({"agents":agents,"archived":[],"restorable":[]}))
            .await
    );
    state.hive.lock().ensure_hive().unwrap();
    assert_eq!(state.events_tx.receiver_count(), 0);

    let booted = routes_hive_delivery::reconcile_floor_boot_with(state, Some(idle_opencode_cli()));
    assert!(
        booted.iter().any(|id| id == "god"),
        "expected headless boot: {booted:?}"
    );
    assert!(state.pty.info("pty-god").is_some());
    transcript(&ws_god, "YOU ARE THE ORCHESTRATOR").await;

    // Inbox mail and direct queued prompts independently wake sleeping residents.
    let big_body = format!("DESIGN_SPEC_START {} DESIGN_SPEC_END", "A".repeat(12_500));
    let god_outbox = root.join("hive/agents/god/outbox/001-delegate.json");
    fs::create_dir_all(god_outbox.parent().unwrap()).unwrap();
    fs::write(
        &god_outbox,
        json!({
            "to": "designer",
            "act": "delegate",
            "subject": "Brand audit",
            "body": big_body,
        })
        .to_string(),
    )
    .unwrap();
    hive_poller::process_outboxes_tick(state);
    assert_eq!(state.hive.lock().inbox("designer").len(), 1);

    let queued = TestOffice::json_request(
        "POST",
        "/api/v1/agents/reviewer/messages",
        json!({"text":"DIRECT_QUEUE_WAKE_MARKER"}),
    );
    office.response(queued, StatusCode::ACCEPTED).await;
    assert!(state.hive.lock().inbox("reviewer").is_empty());
    hive_poller::run_worker_wake_tick_with(
        state,
        &mut HashMap::new(),
        &state.wake_failures,
        &Default::default(),
        Some(idle_opencode_cli()),
    );
    for id in ["pty-designer", "pty-reviewer"] {
        assert!(
            state.pty.info(id).is_some(),
            "headless wake failed for {id}"
        );
    }
    // Queue work before waiting on either recipient, while their bootstrap
    // prompts are still pending on the current-thread runtime.
    let payload = format!("BIG_PROMPT_HEAD {} BIG_PROMPT_TAIL", "B".repeat(12_500));
    state
        .delivery
        .enqueue_and_notify(state, prompt(&payload, "headless-large-prompt", None))
        .unwrap();
    transcript(&ws_reviewer, "DIRECT_QUEUE_WAKE_MARKER").await;
    let tx = transcript(&ws_designer, "BIG_PROMPT_TAIL").await;
    let boot = tx
        .find("HIVE BOOTSTRAP")
        .expect("missing designer bootstrap");
    let work = tx
        .find(&payload)
        .expect("missing or truncated large prompt");
    assert!(boot < work, "bootstrap must precede queued work");

    // The mock terminal has no provider bridge. Supply the actual turn and context evidence.
    for payload in [
        json!({"hook_event_name":"UserPromptSubmit","prompt":"BIG_PROMPT_TAIL"}),
        json!({"hook_event_name":"Status","context_window":{
            "total_input_tokens":120_000,"context_window_size":200_000
        }}),
    ] {
        state
            .hooks
            .handle_hook("designer", &payload, None, None, None, None);
    }
    let stop_ts = md_core::time::now_ms();
    state
        .hive
        .lock()
        .patch_agent_field("designer", "status", Some(json!("idle")))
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
    hive_poller::run_context_trigger_tick(state, &mut last_cadence, &mut last_pressure);

    let compacted = transcript(&ws_designer, "/compact").await;
    assert_eq!(compacted.matches(&payload).count(), 1);
    assert_eq!(compacted.matches("/compact").count(), 1);
    assert_eq!(state.events_tx.receiver_count(), 0);
}

#[tokio::test]
async fn restart_recovery_requires_explicit_retry_and_delivers_once() {
    const MARKER: &str = "POST_RESTART_RECOVERY_MARKER";
    const KEY: &str = "restart-recovery-key";
    let office = TestOffice::with_home();
    let state = &office.state;
    let workspace = state.harness_home().unwrap().join("designer");
    fs::create_dir(&workspace).unwrap();
    let path = state.data_dir.join("harness.db");
    // Close SQLite between claim and acknowledgement. No previous delivery
    // actors can race the restarted Office for this row.
    let id = {
        let db = PersistStore::open(&path).unwrap();
        let item = db
            .enqueue_outbound(prompt(MARKER, "recovery-test", Some(KEY)))
            .unwrap();
        let claimed = db
            .claim_next_outbound("designer", now_ms() as i64)
            .unwrap()
            .unwrap();
        assert_eq!(claimed.id, item.id);
        assert_eq!(claimed.state, QueueItemState::Delivering);
        item.id
    };
    *state.db.lock() = PersistStore::open(&path).unwrap();
    state
        .config
        .lock()
        .update(json!({"onboardingComplete":true}))
        .unwrap();
    assert!(office.put_roster(&json!({
        "agents":[{"id":"designer","name":"Designer","provider":"opencode","cwd":workspace}],
        "archived":[],"restorable":[]
    })).await);
    let (command, args) = fake_cli();
    let spawned = state.pty.spawn(SpawnOptions {
        id: "pty-designer".into(),
        cwd: workspace.to_string_lossy().into_owned(),
        command,
        args,
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".into()),
        resume: None,
        hive: None,
    });
    assert!(spawned.ok, "restart PTY: {:?}", spawned.error);
    state.delivery.recover_and_notify_all(state);
    let pending = || {
        state
            .db
            .lock()
            .list_outbound(Some("designer"), false)
            .unwrap()
    };
    let receipts = || {
        state
            .db
            .lock()
            .list_sent_receipts("designer", 20)
            .unwrap()
            .into_iter()
            .filter(|r| r.dedupe_key.as_deref() == Some(KEY))
            .collect::<Vec<_>>()
    };
    let items = pending();
    assert_eq!(items.len(), 1);
    assert_eq!(items[0].id, id);
    assert_eq!(items[0].state, QueueItemState::Uncertain);
    assert_eq!(items[0].last_error.as_deref(), Some("delivery-uncertain"));
    assert!(receipts().is_empty());
    assert_eq!(
        state.delivery.active_actor_count(),
        0,
        "uncertain work must not schedule delivery"
    );
    let path = workspace.join("pty-transcript.txt");
    eventually("restart PTY to accept input", async || {
        path.is_file().then_some(())
    })
    .await;
    assert!(!fs::read_to_string(&path).unwrap().contains(MARKER));

    assert!(
        state
            .db
            .lock()
            .promote_outbound_now(&id, now_ms() as i64)
            .unwrap()
    );
    state.delivery.notify(state, "designer");
    transcript(&workspace, MARKER).await;
    eventually("retry receipt", async || {
        (!receipts().is_empty()).then_some(())
    })
    .await;

    state.delivery.recover_and_notify_all(state);
    assert!(pending().is_empty());
    let sent = receipts();
    assert_eq!(sent.len(), 1);
    assert_eq!(sent[0].chars, MARKER.len());
    assert_eq!(
        fs::read_to_string(&path).unwrap().matches(MARKER).count(),
        1
    );
}

#[tokio::test]
async fn voice_delegation_survives_restart_and_reuses_a_real_card() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let db_path = state.data_dir.join("voice-queue.db");
    *state.db.lock() = PersistStore::open(&db_path).unwrap();
    assert!(
        office
            .put_roster(&json!({"agents":[{"id":"god","name":"Altan","isGod":true,
        "provider":"opencode","manualWakeOnly":true}],"archived":[],"restorable":[]}))
            .await
    );
    state.control.lock().pause("god", true);
    for id in ["HAR-9", "HAR-10"] {
        state
            .hive
            .lock()
            .add_task(json!({"id":id,"title":"Aktüel","status":"todo"}))
            .unwrap();
    }
    let message = json!({"text":"Aktüel dergisini araştır.","kind":"human",
        "voice":{"requestId":uuid::Uuid::new_v4().to_string(),"taskId":"HAR-10"}});
    let send = || {
        office.request(
            TestOffice::json_request("POST", "/api/v1/agents/god/messages", &message),
            StatusCode::ACCEPTED,
        )
    };
    let (a, b) = tokio::join!(send(), send());
    let id = a["item"]["id"].as_str().unwrap();
    assert_eq!(a["hold"], "paused");
    assert_eq!(a["item"]["kind"], "human");
    assert_eq!(b["item"]["id"], id);
    assert_eq!(a["item"]["metaJson"]["voice"]["taskId"], "HAR-10");
    assert!(
        a["item"]["text"]
            .as_str()
            .unwrap()
            .contains("Aktüel dergisini araştır.")
    );
    assert!(state.pty.info("pty-god").is_none());
    assert_eq!(
        state.hive.lock().tasks()["tasks"].as_array().unwrap().len(),
        2
    );
    let status = "/api/v1/voice/delegation";
    assert_eq!(office.get(status).await["delivery"], "queued");
    state.delivery.clear_all();
    *state.db.lock() = PersistStore::open(&db_path).unwrap();
    assert_eq!(office.get(status).await["queueId"], id);
    {
        let db = state.db.lock();
        let now = now_ms() as i64;
        assert_eq!(db.claim_next_outbound("god", now).unwrap().unwrap().id, id);
        assert!(
            db.mark_outbound_delivered(id, "submitted", "hook", now)
                .unwrap()
        );
    }
    assert_eq!(send().await["item"]["id"], id);
    let mut conflict = message.clone();
    conflict["voice"]["taskId"] = json!("HAR-9");
    office
        .response(
            TestOffice::json_request("POST", "/api/v1/agents/god/messages", conflict),
            StatusCode::BAD_REQUEST,
        )
        .await;
    let latest = office.get(status).await;
    assert_eq!(latest["delivery"], "delivered");
    assert_eq!(latest["task"]["id"], "HAR-10");
    assert_eq!(latest["task"]["status"], "todo");
    let follow = json!({"text":"İnternet Arşivi'nden ekran görüntüleri de ekle.",
        "voice":{"requestId":uuid::Uuid::new_v4().to_string(),"previousId":id}});
    let next = office
        .request(
            TestOffice::json_request("POST", "/api/v1/agents/god/messages", follow),
            StatusCode::ACCEPTED,
        )
        .await;
    assert_ne!(next["item"]["id"], id);
    assert_eq!(next["item"]["metaJson"]["voice"]["taskId"], "HAR-10");
    assert_eq!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), true)
            .unwrap()
            .len(),
        2
    );
}

#[tokio::test]
async fn voice_delegation_rejects_unsafe_or_stale_targets() {
    let office = TestOffice::with_home();
    let state = &office.state;
    assert!(
        office
            .put_roster(&json!({"agents":[{"id":"god","name":"Altan","isGod":true,
        "manualWakeOnly":true}],"archived":[],"restorable":[]}))
            .await
    );
    state.control.lock().pause("god", true);
    for (who, text, mut voice) in [
        ("designer", "Do research", json!({})),
        ("god", "Find a picture", json!({"taskId":"HAR-missing"})),
        ("god", "Continue", json!({"previousId":"unknown"})),
        ("god", "Edit it", json!({"project":"missing"})),
        ("god", "Publish the report", json!({})),
        ("god", "My password is example", json!({"confirmed":true})),
        ("god", "Tüm dosyaları sil", json!({})),
    ] {
        voice["requestId"] = json!(uuid::Uuid::new_v4().to_string());
        let request = TestOffice::json_request(
            "POST",
            &format!("/api/v1/agents/{who}/messages"),
            json!({"text":text,"voice":voice}),
        );
        office.response(request, StatusCode::BAD_REQUEST).await;
    }
    assert!(
        state
            .db
            .lock()
            .list_outbound(None, true)
            .unwrap()
            .is_empty()
    );
}

#[tokio::test]
async fn voice_delegation_wakes_sleeping_altan_after_hold_without_a_browser() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let ws = state.harness_home().unwrap().join("hive/projects/aktuel");
    fs::create_dir_all(&ws).unwrap();
    assert!(office.put_roster(&json!({"agents":[{"id":"god","name":"Altan","isGod":true,"provider":"opencode","cwd":ws,
        "sleeping":true,"status":"sleeping"}],"archived":[],"restorable":[]})).await);
    state.control.lock().pause_auto_delivery("god", true);
    let request = json!({"text":"RESEARCH_MARKER Aktüel", "voice":{"requestId":uuid::Uuid::new_v4().to_string(),"project":"aktuel"}});
    let send = || {
        office.request(
            TestOffice::json_request("POST", "/api/v1/agents/god/messages", &request),
            StatusCode::ACCEPTED,
        )
    };
    let queued = send().await;
    assert_eq!(queued["hold"], "automatic delivery paused");
    let tick = || {
        hive_poller::run_worker_wake_tick_with(
            state,
            &mut HashMap::new(),
            &state.wake_failures,
            &Default::default(),
            Some(fake_cli()),
        )
    };
    tick();
    assert!(state.pty.info("pty-god").is_none());
    state.control.lock().pause_auto_delivery("god", false);
    tick();
    let tx = transcript(&ws, "RESEARCH_MARKER").await;
    assert!(tx.contains("YOU ARE THE ORCHESTRATOR"));
    assert!(tx.contains("aktuel"));
    assert_eq!(send().await["item"]["id"], queued["item"]["id"]);
    assert_eq!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), true)
            .unwrap()
            .iter()
            .filter(|r| r.kind == QueueItemKind::Human)
            .count(),
        1
    );
    let skills = office.get("/api/v1/voice/capabilities").await;
    assert!(skills["browser"]["allowed"].is_boolean());
    assert!(skills["roles"].is_array());
    assert!(!skills.to_string().contains("firefoxPath"));
}

#[tokio::test]
async fn voice_delegation_tracks_dispatch_completion_and_fresh_follow_up() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let project = state.harness_home().unwrap().join("hive/projects/aktuel");
    fs::create_dir_all(&project).unwrap();
    assert!(
        office
            .put_roster(&json!({"agents":[
        {"id":"god","name":"Altan","isGod":true,"provider":"opencode","cwd":project},
        {"id":"editor","name":"Editor","provider":"opencode","cwd":project}
    ],"archived":[],"restorable":[]}))
            .await
    );
    state.control.lock().pause("god", true);
    office.start_terminal("pty-editor", &project);
    let send = |text: &str, previous: &Value| {
        TestOffice::json_request(
            "POST",
            "/api/v1/agents/god/messages",
            json!({"text":text, "voice":{"requestId":uuid::Uuid::new_v4().to_string(),
            "previousId": previous}}),
        )
    };
    let agent = |who: &str, path: &str, body: Value| {
        let token = state.broker.lock().grant_capability(who, vec![], true);
        let mut req = TestOffice::json_request("POST", path, body);
        req.headers_mut()
            .insert("authorization", format!("Bearer {token}").parse().unwrap());
        req
    };
    let first = office
        .request(
            send("Aktüel dergisini araştır.", &Value::Null),
            StatusCode::ACCEPTED,
        )
        .await;
    let queue_id = &first["item"]["id"];
    let parent = &first["item"]["metaJson"]["voice"]["root"];
    let status = "/api/v1/voice/delegation";
    {
        let db = state.db.lock();
        let now = now_ms() as i64;
        assert_eq!(
            db.claim_next_outbound("god", now).unwrap().unwrap().id,
            queue_id.as_str().unwrap()
        );
        assert!(
            db.mark_outbound_delivered(queue_id.as_str().unwrap(), "submitted", "hook", now)
                .unwrap()
        );
    }
    let dispatch = "/api/v1/hive/dispatch";
    let assigned = office.request(agent("god",dispatch,json!({
        "taskId":parent, "title":"Aktüel research", "to":"editor",
        "expectedArtifacts":["research.md"], "body":"Research Aktüel and prepare research.md."
    })),StatusCode::OK).await;
    let doing = office.get(status).await;
    assert_eq!(doing["task"]["assigned"], true);
    assert_eq!(doing["task"]["status"], "doing");
    assert_eq!(doing["task"]["assignee"], "editor");
    fs::write(project.join("research.md"), "Synthetic research fixture.").unwrap();
    let completion = office
        .request(
            agent(
                "editor",
                "/api/v1/hive/complete",
                json!({
                    "taskId":parent, "assignmentReceipt":assigned["task"]["assignmentReceipt"],
                    "summary":"Research finished", "artifacts":["research.md"]
                }),
            ),
            StatusCode::OK,
        )
        .await;
    assert_eq!(completion["ok"], true);
    assert_eq!(office.get(status).await["task"]["status"], "done");

    let second = office
        .request(
            send(
                "Add Internet Archive screenshots to this project.",
                queue_id,
            ),
            StatusCode::ACCEPTED,
        )
        .await;
    let context = &second["item"]["metaJson"]["voice"];
    let child = &context["root"];
    assert_ne!(
        child, parent,
        "new work must not inherit the completed card's status"
    );
    assert_eq!(context["followsUp"], *parent);
    assert!(office.get(status).await["task"].is_null());
    let next = office.request(agent("god",dispatch,json!({
        "taskId":child, "title":"Archive screenshots", "to":"editor", "followsUp":parent,
        "body":"Add the requested archive screenshots to research.md."
    })),StatusCode::OK).await;
    assert_eq!(next["task"]["dependsOn"], json!([parent]));
    assert_eq!(office.get(status).await["task"]["id"], *child);
    assert_eq!(office.get(status).await["task"]["status"], "doing");
    let old_status = office
        .get(&format!("{status}?queueId={}", queue_id.as_str().unwrap()))
        .await;
    assert_eq!(old_status["task"]["status"], "done");
    assert_eq!(old_status["task"]["id"], *parent);
}

#[tokio::test]
async fn voice_delegation_cancel_survives_restart_and_rejects_late_replay() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let path = state.data_dir.join("voice-cancel.db");
    *state.db.lock() = PersistStore::open(&path).unwrap();
    assert!(
        office
            .put_roster(&json!({
                "agents":[{"id":"god","isGod":true,"name":"Altan","manualWakeOnly":true}],
                "archived":[],"restorable":[]
            }))
            .await
    );
    state.control.lock().pause("god", true);
    let key = uuid::Uuid::new_v4();
    let send = |id: uuid::Uuid| {
        TestOffice::json_request(
            "POST",
            "/api/v1/agents/god/messages",
            json!({"text":"Research Aktüel","voice":{"requestId":id.to_string()}}),
        )
    };
    let original = office.request(send(key), StatusCode::ACCEPTED).await;
    let id = original["item"]["id"].as_str().unwrap();
    let cancelled = office
        .send("DELETE", &format!("/api/v1/queues/{id}"), json!({}))
        .await;
    assert_eq!(cancelled["ok"], true);
    state.delivery.clear_all();
    *state.db.lock() = PersistStore::open(&path).unwrap();
    let replay = office.request(send(key), StatusCode::BAD_REQUEST).await;
    assert!(replay["error"].as_str().unwrap().contains("cancelled"));
    let status = office
        .get(&format!("/api/v1/voice/delegation?queueId={id}"))
        .await;
    assert_eq!(status["delivery"], "cancelled");
    assert!(!status.to_string().contains("Aktüel"));
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .is_empty()
    );
    let saved = state.db.lock().voice_request(Some(id)).unwrap().unwrap();
    assert!(saved.text.is_empty() && saved.meta_json.is_none());
    let fresh_key = uuid::Uuid::new_v4();
    let fresh = office.request(send(fresh_key), StatusCode::ACCEPTED).await;
    assert_ne!(fresh["item"]["id"], id);
    assert_eq!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .len(),
        1
    );

    // Withdrawing a possibly accepted turn must not claim it never ran.
    let fresh_id = fresh["item"]["id"].as_str().unwrap();
    {
        let db = state.db.lock();
        let now = now_ms() as i64;
        assert_eq!(
            db.claim_next_outbound("god", now).unwrap().unwrap().id,
            fresh_id
        );
        assert!(
            db.hold_outbound_uncertain(fresh_id, "unconfirmed", now)
                .unwrap()
        );
    }
    let withdrawn = office
        .send("DELETE", &format!("/api/v1/queues/{fresh_id}"), json!({}))
        .await;
    assert_eq!(withdrawn["ok"], true);
    assert_eq!(
        office.get("/api/v1/voice/delegation").await["delivery"],
        "uncertain"
    );
    let retry = office
        .request(send(fresh_key), StatusCode::BAD_REQUEST)
        .await;
    assert!(retry["error"].as_str().unwrap().contains("uncertain"));
    assert!(
        state
            .db
            .lock()
            .peek_next_outbound("god", now_ms() as i64)
            .unwrap()
            .is_none()
    );
}
