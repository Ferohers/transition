use super::{TestOffice, eventually};
use axum::http::{StatusCode, header::AUTHORIZATION};
use md_server::state::EndedAgentRecord;
use serde_json::{Value, json};
use std::time::Duration;

async fn hook(office: &TestOffice, payload: Value) -> Value {
    let mut request = TestOffice::json_request("POST", "/hook/god", payload);
    request
        .headers_mut()
        .insert(AUTHORIZATION, "Bearer test-hook-token".parse().unwrap());
    office.request(request, StatusCode::OK).await
}

#[tokio::test]
async fn orchestrator_bootstrap_and_inbox_wake_require_separate_delivery_and_acknowledgement() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    state
        .config
        .lock()
        .update(json!({"onboardingComplete":true}))
        .unwrap();
    let launch = json!({
        "id": "pty-god", "cwd": home, "command": "/bin/sh",
        "args": ["-c", "echo ready; cat >/dev/null"],
        "provider": "opencode", "resume": true,
        "hive": {"id": "god", "name": "Michael", "provider": "opencode", "isGod": true}
    });
    let spawned = office.send("POST", "/api/v1/pty/spawn", launch).await;
    assert_eq!(spawned["ok"], true);
    assert_eq!(spawned["resumed"], false);
    let seed = spawned["seedPrompt"].as_str().unwrap();
    assert!(seed.contains("COMMANDS.md"));
    assert!(seed.contains("spawn-requests"));
    let hive = home.join("hive");
    for file in ["COMMANDS.md", "fleet.json", "agents/god/memory.md"] {
        assert!(hive.join(file).is_file(), "missing {file}");
    }
    for dir in ["agents/god/inbox", "agents/god/outbox"] {
        assert!(hive.join(dir).is_dir(), "missing {dir}");
    }

    let mut events = state.events_tx.subscribe();
    let message = json!({
        "from": "human",
        "msg": {"to": "god", "act": "propose", "subject": "Board update", "body": "Add Q4 plan"}
    });
    let sent = office.send("POST", "/api/v1/hive/send", message).await;
    assert_eq!(sent["ok"], true);
    let wake = std::iter::from_fn(|| events.try_recv().ok())
        .find(|e| e.channel == "hive:enqueue" && e.payload["targetId"] == "god")
        .expect("sending inbox mail must enqueue a wake");
    assert_eq!(wake.payload["fromInbox"], true);
    let stop = hook(&office, json!({"hook_event_name":"Stop"})).await;
    assert!(
        stop.get("decision").is_none(),
        "unread mail must not block OpenCode Stop"
    );

    // The following direct submissions need exclusive access to this PTY.
    // Wait out any active attempt and retire only this fixture's wake.
    let wake_id = wake.payload["queueId"]
        .as_str()
        .expect("missing wake receipt");
    eventually("background wake to settle", async || {
        let db = state.db.lock();
        let items = db.list_outbound(Some("god"), false).unwrap();
        match items.iter().find(|item| item.id == wake_id) {
            None => Some(()),
            Some(item) if item.state == md_db::QueueItemState::Delivering => None,
            Some(_) => db.cancel_outbound(wake_id).unwrap().then_some(()),
        }
    })
    .await;
    let text = office.get("/api/v1/hive/wake-text/god").await;
    let text = text.as_str().unwrap();
    assert!(text.contains("md-hive inbox --claim"));
    assert!(!text.contains("printed below"));
    assert!(!text.contains("Add Q4 plan"));
    let request = json!({
        "ptyId": "pty-god", "agentId": "god", "provider": "opencode",
        "text": text, "source": "queue"
    });
    let submit = || office.send("POST", "/api/v1/pty/submit", &request);
    let stuck = submit().await;
    assert_eq!(stuck["ok"], true);
    assert_eq!(stuck["sent"], false);
    assert_eq!(stuck["result"]["outcome"], "stuck");

    let mut began = state.events_tx.subscribe();
    let proof = async {
        loop {
            let event = began.recv().await.unwrap();
            if event.channel == "pty:began" && event.payload == "pty-god" {
                hook(
                    &office,
                    json!({"hook_event_name":"UserPromptSubmit","prompt":text}),
                )
                .await;
                return;
            }
        }
    };
    let (delivered, _) = tokio::time::timeout(Duration::from_secs(5), async {
        tokio::join!(submit(), proof)
    })
    .await
    .expect("missing prompt submission or hook");
    assert_eq!(delivered["ok"], true);
    assert_eq!(delivered["sent"], true);
    assert_eq!(delivered["result"]["outcome"], "submitted");
    assert_eq!(delivered["result"]["proof"], "hook");
    let stop = hook(&office, json!({"hook_event_name":"Stop"})).await;
    assert!(
        stop.get("decision").is_none(),
        "a notification must not block OpenCode Stop"
    );
    assert!(!state.hive.lock().inbox("god").is_empty());

    let token = state.broker.lock().grant_capability("god", vec![], false);
    let drain = |body: Value| {
        let mut request = TestOffice::json_request("POST", "/api/v1/hive/inbox/drain", body);
        request
            .headers_mut()
            .insert(AUTHORIZATION, format!("Bearer {token}").parse().unwrap());
        office.request(request, StatusCode::OK)
    };
    let claim = drain(json!({"claim":true})).await;
    assert_eq!(claim["messages"][0]["body"], "Add Q4 plan");
    let receipt = claim["messages"][0]["receipt"].as_str().unwrap();
    drain(json!({"receipts":[receipt]})).await;
    assert!(state.hive.lock().inbox("god").is_empty());
    assert!(hive.join("agents/god/inbox/.done").is_dir());
}

#[tokio::test]
async fn hooks_update_status_and_hold_switch_clear_only_while_subagent_is_active() {
    let office = TestOffice::with_home();
    let state = &office.state;
    state
        .hive
        .lock()
        .sync_roster(
            &[json!({"id":"god","isGod":true,"provider":"opencode","name":"Michael"})],
            &[],
        )
        .unwrap();
    let unauthorized = TestOffice::json_request(
        "POST",
        "/hook/god",
        json!({"hook_event_name":"PreToolUse","tool_name":"bash"}),
    );
    office
        .response(unauthorized, StatusCode::UNAUTHORIZED)
        .await;
    hook(&office, json!({"hook_event_name":"Status","context_window":{"total_input_tokens":1200,"context_window_size":200000}})).await;
    let status = || state.hive.lock().registry()["agents"]["god"]["status"].clone();
    hook(
        &office,
        json!({"hook_event_name":"PreToolUse","tool_name":"bash"}),
    )
    .await;
    assert_eq!(status(), "working");
    hook(&office, json!({"hook_event_name":"Stop"})).await;
    assert_eq!(status(), "idle");
    for (event, gate) in [("PreToolUse", "hold"), ("PostToolUse", "go")] {
        hook(
            &office,
            json!({"hook_event_name":event,"tool_name":"Agent","tool_use_id":"sub-1"}),
        )
        .await;
        assert_eq!(
            office.get("/api/v1/hive/switch-clear-gate/god").await,
            gate,
            "{event}"
        );
    }
}

#[tokio::test]
async fn live_terminal_omits_sleep_screen_and_suppresses_stale_exit() {
    let office = TestOffice::with_home();
    let empty = office
        .send(
            "POST",
            "/api/v1/pty/screen-lines",
            json!({"ptyId":"none","lines":10}),
        )
        .await;
    assert_eq!(empty["ok"], true);
    office.start_god_terminal();
    assert_eq!(
        office.get("/api/v1/pty/pty-god/sleep-screen").await["screen"],
        ""
    );
    for id in ["analyst-1", "god"] {
        office.state.ended_agents.lock().insert(
            id.into(),
            EndedAgentRecord {
                agent_id: id.into(),
                exit_code: 0,
                signal: None,
                print_mode: false,
                at: 12345,
            },
        );
    }
    let ended = office.get("/api/v1/hive/ended-agents").await;
    assert_eq!(ended.as_array().unwrap().len(), 1);
    assert_eq!(ended[0]["agentId"], "analyst-1");
}

#[tokio::test]
async fn auto_delivery_pause_survives_reload_and_live_wake_does_not_loop() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let paused = office
        .send(
            "POST",
            "/api/v1/control/auto-delivery",
            json!({"agentId":"god","on":true}),
        )
        .await;
    assert_eq!(paused["ok"], true);
    assert_eq!(paused["snapshot"]["autoDeliveryPaused"], true);
    let config = md_core::config::ConfigStore::new(&state.data_dir).read();
    assert_eq!(config.extra["autoDeliveryPausedAgents"]["god"], true);

    let endpoint = office
        .send(
            "POST",
            "/api/v1/webhooks/endpoints",
            json!({
                "id":"ci-hook", "name":"CI","secret":"topsecret","mode":"auto-dispatch"
            }),
        )
        .await;
    assert_eq!(endpoint["ok"], true);
    let mut incoming = TestOffice::json_request(
        "POST",
        "/webhooks/ci-hook",
        json!({"message":"Deploy completed","title":"Build #42","from":"CI"}),
    );
    incoming
        .headers_mut()
        .insert("x-md-webhook-secret", "topsecret".parse().unwrap());
    office.response(incoming, StatusCode::OK).await;
    let inbox = state.hive.lock().inbox("god");
    assert!(inbox.iter().any(|m| {
        m["from"] == "webhook"
            && m["body"]
                .as_str()
                .unwrap_or("")
                .contains("Deploy completed")
    }));
    office.start_god_terminal();
    let mut events = state.events_tx.subscribe();
    let result = office
        .send("POST", "/api/v1/hive/wake", json!({"agentId":"god"}))
        .await;
    assert_eq!(result["ok"], true);
    while let Ok(event) = events.try_recv() {
        assert_ne!(
            event.channel, "hive:enqueue",
            "live wake must not loop back to the UI queue"
        );
    }
}

#[tokio::test]
async fn host_and_tool_status_expose_platform_and_required_tool_kinds() {
    let office = TestOffice::new();
    let info = office.get("/api/v1/info").await;
    assert_eq!(info["platform"], md_core::host_node_platform());
    assert_eq!(info["arch"], md_core::host_node_arch());
    let tools = office.get("/api/v1/tools/status").await;
    let rows = tools.as_array().unwrap();
    for (id, kind) in [
        ("uv", "prerequisite"),
        ("mempalace", "memory"),
        ("engine:opencode", "engine"),
    ] {
        assert!(
            rows.iter()
                .any(|row| row["id"] == id && row["kind"] == kind),
            "missing {kind} {id}"
        );
    }
}

#[tokio::test]
async fn compact_defaults_agree_across_config_and_context_trigger() {
    let office = TestOffice::with_home();
    let config = office.get("/api/v1/config").await;
    let trigger = office.get("/api/v1/context-trigger").await;
    assert_eq!(config["contextTrigger"]["compact"]["enabled"], true);
    assert_eq!(config["contextTrigger"]["compact"]["minContextPct"], 50);
    assert_eq!(config["contextTrigger"]["compact"], trigger["compact"]);
}

#[tokio::test]
async fn opencode_prepares_relative_workspace_with_plugin_and_permissions() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let dir = state.harness_home().unwrap();
    let hive_root = dir.join("hive");
    let ws = office
        .send(
            "POST",
            "/api/v1/workspaces/ensure",
            json!({"path":"Projects"}),
        )
        .await;
    assert_eq!(ws["ok"], true);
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
    md_server::hive_bootstrap::prepare_agent_spawn(
        state,
        &mut oc_opts,
        "god",
        "Michael",
        "opencode",
        true,
        None,
    )
    .unwrap();
    let oc_cfg: Value = serde_json::from_str(
        oc_opts
            .env
            .get("OPENCODE_CONFIG_CONTENT")
            .expect("OPENCODE_CONFIG_CONTENT should be set"),
    )
    .unwrap();
    assert!(oc_cfg["permissions"].as_array().is_some());
    assert!(oc_cfg.get("permission").is_none());
    let oc_cli_cfg: Value = serde_json::from_str(
        oc_opts
            .env
            .get("OPENCODE_CLI_CONFIG_CONTENT")
            .expect("OPENCODE_CLI_CONFIG_CONTENT should be set"),
    )
    .unwrap();
    assert_eq!(oc_cli_cfg["tabs"]["mode"], "off");
    assert_eq!(oc_cli_cfg["tabs"]["enabled"], false);
    assert!(
        hive_root
            .join("agents/god/hive-plugin/package.json")
            .is_file()
    );
    assert!(hive_root.join("agents/god/hive-plugin/index.mjs").is_file());
    assert_eq!(oc_opts.args, ["--auto", "--mini"]);
}
