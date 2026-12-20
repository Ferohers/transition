use super::{TestOffice, emitted};
use axum::{
    body::{Body, to_bytes},
    http::{Request, StatusCode},
};
use md_server::{hive_bootstrap, routes_agent_file, routes_hive};
use serde_json::{Value, json};
use std::fs;

fn office_with_god() -> TestOffice {
    let office = TestOffice::with_home();
    let state = &office.state;
    state
        .hive
        .lock()
        .register_worker(
            "god",
            json!({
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

    office
}

#[tokio::test]
async fn compact_blocks_duplicates_until_the_prompt_is_submitted() {
    let office = office_with_god();
    office.start_god_terminal();
    let state = &office.state;
    let home_dir = state.harness_home().unwrap();
    let cr_dir = home_dir.join("hive/compact-requests");
    fs::create_dir_all(&cr_dir).unwrap();
    fs::write(
        cr_dir.join("ask1.json"),
        r#"{"agent":"god","reason":"high ctx"}"#,
    )
    .unwrap();
    routes_hive::run_compact_and_clear_requests(state);
    assert!(cr_dir.join(".done/ask1.json").is_file());
    assert_eq!(
        state.asked_compact.lock().waiting(),
        vec!["god".to_string()]
    );

    // Duplicate while waiting -> moved to .failed
    fs::write(
        cr_dir.join("ask2.json"),
        r#"{"agent":"god","reason":"dup"}"#,
    )
    .unwrap();
    routes_hive::run_compact_and_clear_requests(state);
    assert!(cr_dir.join(".failed/ask2.json").is_file());

    // Delivering `/compact` clears AskedCompact waiting state
    routes_hive::note_agent_prompt_submitted(
        state,
        "god",
        "/compact",
        "submitted",
        10,
        false,
        Some("opencode"),
    );
    assert!(state.asked_compact.lock().waiting().is_empty());
}

#[tokio::test]
async fn agy_bootstrap_installs_workspace_hooks_and_records_prompt_evidence() {
    let office = office_with_god();
    let state = &office.state;
    let home_dir = state.harness_home().unwrap();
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
    hive_bootstrap::prepare_agent_spawn(
        state,
        &mut agy_opts,
        "agy1",
        "Agy Worker",
        "agy",
        false,
        None,
    )
    .unwrap();
    assert!(home_dir.join(".agents/hooks.json").is_file());
    assert!(home_dir.join("hive/agents/agy1").is_dir());

    let mut request = TestOffice::json_request(
        "POST",
        "/hook/god",
        json!({
            "hook_event_name":"BeforeAgent","prompt":"ship agy fix"
        }),
    );
    request
        .headers_mut()
        .insert("authorization", "Bearer test-hook-token".parse().unwrap());
    office.response(request, StatusCode::OK).await;
    assert_eq!(
        state.hive.lock().registry()["agents"]["god"]["status"],
        "working"
    );
    assert!(state.hooks.proof.lock().prompt_seen("god", 0, "shipagyfix"));
}

#[tokio::test]
async fn durable_hires_accept_both_formats_and_reject_replays_and_duplicate_residents() {
    let office = office_with_god();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    let requests = home.join("hive/hire-requests");
    fs::create_dir_all(&requests).unwrap();
    office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({"orchestratorMayAddLasting":true}),
        )
        .await;
    let ready = office
        .send("POST", "/api/v1/hive/hire-runner-ready", json!({}))
        .await;
    assert_eq!(ready["ok"], true);
    let process = |req_id: &str, request: &Value| {
        let mut events = state.events_tx.subscribe();
        fs::write(requests.join(format!("{req_id}.json")), request.to_string()).unwrap();
        routes_hive::process_hire_requests(state);
        emitted(&mut events, "hire:request")
    };
    let receipt = |dir: &str, req_id: &str| {
        let path = requests.join(dir).join(format!("{req_id}.json"));
        serde_json::from_slice::<Value>(&fs::read(path).unwrap()).unwrap()
    };
    for (id, request) in [
        (
            "designer",
            json!({"name":"Designer","configs":{"role":"Visual designer","provider":"opencode"}}),
        ),
        (
            "market-researcher",
            json!({"spec":"munder-difflin/hire@1","name":"Market Researcher","description":"Market analyst",
            "goal":"Cite every claim","provider":"opencode","character":"oscar","accent":"peach","isolate":false}),
        ),
    ] {
        let req_id = format!("add-{id}");
        let jobs = process(&req_id, &request);
        assert_eq!(jobs.len(), 1, "one hire job for {req_id}");
        assert_eq!(jobs[0]["reqId"], req_id);
        assert_eq!(jobs[0]["agentId"], id);
        assert!(requests.join(format!(".inflight-{req_id}.json")).is_file());
        assert!(md_git::is_repo_sync(
            &home.join(format!("hive/projects/agents/{id}"))
        ));
        let card = &jobs[0]["card"];
        assert_eq!(card["name"], request["name"]);
        if let Some(config) = request.get("configs") {
            assert_eq!(card["role"], config["role"]);
            assert_eq!(card["provider"], config["provider"]);
        } else {
            assert_eq!(card["role"], request["description"]);
            for key in ["goal", "provider", "character", "accent", "isolate"] {
                assert_eq!(card[key], request[key], "{key}");
            }
        }
        // Stand in for the UI runner registering the resident before completion.
        state
            .hive
            .lock()
            .register_worker(id, card.as_object().unwrap().clone())
            .unwrap();
        let done = office
            .send(
                "POST",
                "/api/v1/hive/hire-done",
                json!({
                    "reqId":req_id,"answer":{"ok":true,"provider":"opencode"}
                }),
            )
            .await;
        assert_eq!(done["ok"], true, "{done}");
        let saved = receipt(".done", &req_id);
        assert_eq!(saved["agentId"], id);
        assert_eq!(saved["request"], request);
        assert!(state.hive.lock().inbox("god").iter().any(|m| {
            m["subject"]
                .as_str()
                .unwrap_or("")
                .contains(request["name"].as_str().unwrap())
        }));
    }
    // Change the name on replay, then change the request ID for an existing
    // resident. Neither rejection can be explained by the other safeguard.
    let original = receipt(".done", "add-market-researcher");
    let changed = json!({"name":"Copywriter","provider":"opencode"});
    assert!(process("add-market-researcher", &changed).is_empty());
    assert_eq!(
        receipt(".failed", "add-market-researcher")["request"],
        changed
    );
    assert_eq!(receipt(".done", "add-market-researcher"), original);
    assert!(!home.join("hive/projects/agents/copywriter").exists());

    assert!(process("another", &original["request"]).is_empty());
    let refused = receipt(".failed", "another");
    assert!(
        refused["error"]
            .as_str()
            .unwrap()
            .contains("market-researcher")
    );
    assert!(
        !home
            .join("hive/projects/agents/market-researcher-2")
            .exists()
    );
}

#[tokio::test]
async fn dispatch_help_never_submits_a_request() {
    for command in ["dispatch", "assign-project", "complete", "temp"] {
        let output = tokio::process::Command::new(env!("CARGO_BIN_EXE_md-server"))
            .env_clear()
            .env("MD_SERVER_URL", "http://127.0.0.1:1")
            .args(["hive", command, "--help"])
            .output()
            .await
            .unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        assert!(String::from_utf8_lossy(&output.stdout).contains(command));
    }
}

#[tokio::test]
async fn temp_cli_recovers_from_a_resident_brief_and_reports_once_to_the_orchestrator() {
    let office = office_with_god();
    let state = &office.state;
    state
        .config
        .lock()
        .update(json!({"orchestratorMaySpawn":true}))
        .unwrap();
    let home = state.harness_home().unwrap();
    let root = home.join("hive");
    let project = root.join("projects/brief");
    let requests = root.join("spawn-requests");
    fs::create_dir_all(&project).unwrap();
    fs::create_dir_all(&requests).unwrap();
    let worker = "worker-report";
    let objective =
        "Write brief.md and verify it. Complete via md-hive complete with the task receipt.";
    fs::write(
        requests.join("report.json"),
        json!({
            "name":"Research", "provider":"opencode", "command":"/bin/sleep 30",
            "objective":objective, "cwd":project, "isolate":false, "expectedArtifacts":["brief.md"]
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(state);
    let launch = state.hive.lock().registry()["agents"][worker]["tempLaunch"].clone();
    assert_eq!(launch["objective"], objective);
    let task = launch["taskId"].as_str().unwrap();
    let job = state
        .hive
        .lock()
        .inbox(worker)
        .into_iter()
        .find(|m| m["subject"] == "Temp objective")
        .unwrap();
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let url = format!("http://{}", listener.local_addr().unwrap());
    let app = office.app.clone();
    let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    let agent_dir = root.join("agents").join(worker);
    let run = async |args: &[&str]| {
        tokio::process::Command::new(root.join("bin/md-hive"))
            .env_clear()
            .env("PATH", "/usr/bin:/bin")
            .env("HOME", &home)
            .env("AGENT_DIR", &agent_dir)
            .env("MD_SERVER_URL", &url)
            .env("MD_BROWSER_CLI", env!("CARGO_BIN_EXE_md-server"))
            .args(args)
            .output()
            .await
            .unwrap()
    };
    let history = run(&["history", "--task", task]).await;
    assert!(!history.status.success());
    assert!(String::from_utf8_lossy(&history.stderr).contains("tempCompletion"));
    let attempt = run(&[
        "complete",
        "--task",
        task,
        "--receipt",
        job["id"].as_str().unwrap(),
        "--summary",
        "premature",
    ])
    .await;
    assert!(!attempt.status.success());
    let error: Value = serde_json::from_slice(&attempt.stdout).unwrap();
    assert_eq!(error["code"], "temp_report_required");
    let status = run(&["status"]).await;
    assert!(status.status.success());
    let snapshot: Value = serde_json::from_slice(&status.stdout).unwrap();
    let instructions = snapshot["tempCompletion"].as_str().unwrap();
    assert_eq!(error["error"], instructions);
    let prompt = job["body"].as_str().unwrap();
    assert!(prompt.contains("Write brief.md and verify it") && prompt.ends_with(instructions));
    assert!(instructions.contains("Ignore any other reporting directions"));
    assert!(
        office
            .get("/api/v1/hive/status")
            .await
            .get("tempCompletion")
            .is_none()
    );
    assert_eq!(state.hive.lock().tasks()["tasks"][0]["status"], "doing");
    let outbox = agent_dir.join("outbox/done-worker-report.json");
    assert!(instructions.contains(outbox.to_str().unwrap()));
    let mut report: Value = serde_json::from_str(instructions.lines().last().unwrap()).unwrap();
    report["body"] = json!("Verified brief.md");
    fs::write(project.join("brief.md"), "Evidence").unwrap();
    fs::write(&outbox, report.to_string()).unwrap();
    routes_hive::process_outboxes_tick(state);
    routes_hive::process_outboxes_tick(state);
    let card = state.hive.lock().tasks()["tasks"][0].clone();
    assert_eq!(card["status"], "done");
    assert_eq!(card["artifactVerification"]["result"], "verified");
    assert_eq!(card["summary"], report["body"]);
    let mail = state.hive.lock().inbox("god");
    assert_eq!(
        mail.iter()
            .filter(|m| m["from"] == worker && m["act"] == "done" && m["body"] == report["body"])
            .count(),
        1
    );
    assert!(state.workers.lock().is_empty());
    server.abort();
}

#[tokio::test]
async fn worker_release_preserves_unintegrated_work_and_reports_unread_mail() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home_dir = state.harness_home().unwrap();
    let cfg_json = office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({"orchestratorMaySpawn":true}),
        )
        .await;
    assert_eq!(cfg_json["orchestratorMayAddLasting"], true);
    assert_eq!(cfg_json["maxConcurrentWorkers"], 4);

    let sr_dir = home_dir.join("hive/spawn-requests");
    fs::create_dir_all(&sr_dir).unwrap();
    fs::write(
        sr_dir.join("poster-task.json"),
        json!({
            "name": "Poster Temp",
            "objective": "Very long objective text that should stay out of registry role",
            "provider": "opencode",
            "command": "/bin/sh -c 'sleep 30'"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(state);

    assert!(sr_dir.join(".done/poster-task.json").is_file());
    // A request without cwd gets its own project and isolated Git worktree.
    let default_proj = home_dir.join("hive/projects/worker-poster-task");
    let wt_dir = home_dir.join("worktrees/worker-poster-task");
    assert!(default_proj.join(".git").exists());
    assert!(md_git::is_repo_sync(&default_proj));
    assert!(md_git::is_repo_sync(&wt_dir));
    for (path, can_measure) in [(&wt_dir, true), (&default_proj, false)] {
        let bytes = office
            .send("POST", "/api/v1/worktrees/size", json!({"path":path}))
            .await;
        if can_measure {
            assert!(bytes.is_u64());
        } else {
            assert!(bytes.is_null());
        }
    }
    let hive_gi = fs::read_to_string(home_dir.join("hive/.gitignore")).unwrap();
    assert!(hive_gi.lines().any(|line| line == "/projects/"));
    let proj_json = office.get("/api/v1/projects/list").await;
    assert!(
        proj_json["projects"]
            .as_array()
            .unwrap()
            .iter()
            .any(|p| p["name"] == "worker-poster-task" && p["local"]["git"] == true)
    );

    let reg = state.hive.lock().registry();
    assert_eq!(reg["agents"]["worker-poster-task"]["role"], "temp");
    assert!(reg["agents"]["worker-poster-task"]["startedAt"].is_u64());
    assert!(
        home_dir
            .join("hive/agents/worker-poster-task/identity.md")
            .is_file()
    );
    assert!(
        home_dir
            .join("hive/agents/worker-poster-task/handoff.md")
            .is_file()
    );
    assert!(
        home_dir
            .join("hive/agents/worker-poster-task/.opencode/tui.json")
            .is_file()
    );
    assert!(home_dir.join("hive/bin/md-models").is_file());
    assert!(home_dir.join("hive/bin/md-limits").is_file());
    // Add an extra unread message to worker's inbox so release triggers `[worker released — mail filed unread]`
    let _ = state.hive.lock().send_message(
        json!({
            "to": "worker-poster-task",
            "act": "request",
            "subject": "QA defect",
            "body": "Fix glyph",
        }),
        "god",
    );

    // Worker writes a file in its worktree and signals done via outbox.
    fs::write(wt_dir.join("poster.txt"), "done").unwrap();
    let outbox = home_dir.join("hive/agents/worker-poster-task/outbox");
    fs::write(
        outbox.join("done.json"),
        r#"{"to":"god","act":"done","subject":"Poster complete","body":"All done"}"#,
    )
    .unwrap();
    routes_hive::process_outboxes_tick(state);

    // Keep the unintegrated deliverable available for QA and integration.
    assert!(wt_dir.join("poster.txt").is_file());
    assert!(
        state
            .preserved_worktrees
            .lock()
            .values()
            .any(|w| w.worker_id == "worker-poster-task")
    );

    let log = fs::read_to_string(home_dir.join("hive/log.jsonl")).unwrap();
    let entries: Vec<Value> = log
        .lines()
        .map(|line| serde_json::from_str(line).unwrap())
        .collect();
    for kind in ["inbox-settled", "archive"] {
        assert!(
            entries.iter().any(|entry| entry["kind"] == kind),
            "missing {kind}"
        );
    }
    assert!(md_git::is_repo_sync(&default_proj));
    let god_inbox = state.hive.lock().inbox("god");
    assert!(god_inbox.iter().any(|m| {
        m["from"] == "temps"
            && m["subject"]
                .as_str()
                .unwrap_or("")
                .contains("[worker released — mail filed unread] worker-poster-task")
    }));
}

fn god(home: &std::path::Path) -> Value {
    json!({"id":"god","isGod":true,"name":"Altan","provider":"claude","status":"idle","action":"idle","cwd":home})
}

#[tokio::test]
async fn inbound_template_respects_capacity_and_preserves_a_dirty_detached_worktree() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home_dir = state.harness_home().unwrap();
    let hive_root = home_dir.join("hive");
    fs::create_dir_all(hive_root.join("spawn-requests")).unwrap();
    office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({"orchestratorMaySpawn":false,"maxConcurrentWorkers":1}),
        )
        .await;
    // Write a custom user template for agentFile testing
    let tpl_dir = routes_agent_file::user_templates_dir(state);
    fs::create_dir_all(&tpl_dir).unwrap();
    fs::write(
        tpl_dir.join("brand-critic.agent.json"),
        json!({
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

    state
        .hive
        .lock()
        .sync_roster(&[god(&home_dir)], &[])
        .unwrap();
    hive_bootstrap::sync_fleet_json(state);
    // Pausing normal requests still admits inbound work.
    fs::write(
        hive_root.join("spawn-requests/regular.json"),
        json!({ "objective": "Regular paused", "command": "/bin/sleep 30" }).to_string(),
    )
    .unwrap();
    fs::write(
        hive_root.join("spawn-requests/inbound-critic.json"),
        json!({
            "origin": "inbound",
            "agentFile": "brand-critic",
            "objective": "Audit pixel logo",
            "command": "/bin/sleep 30"
        })
        .to_string(),
    )
    .unwrap();
    routes_hive::process_spawn_requests(state);
    assert!(hive_root.join("spawn-requests/regular.json").is_file());
    assert!(
        hive_root
            .join("spawn-requests/.done/inbound-critic.json")
            .is_file()
    );

    // Check that the inbound request used the template.
    let reg = state.hive.lock().registry();
    assert_eq!(
        reg["agents"]["worker-inbound-critic"]["name"],
        "Brand Critic (temp)"
    );
    assert_eq!(
        reg["agents"]["worker-inbound-critic"]["goal"],
        "Review typography and pixel art faithfulness"
    );
    assert!(
        fs::read_to_string(hive_root.join("agents/worker-inbound-critic/memory.md"))
            .unwrap()
            .contains("Always verify brand contrast.")
    );

    office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({"orchestratorMaySpawn":true}),
        )
        .await;
    routes_hive::process_spawn_requests(state);
    assert!(hive_root.join("spawn-requests/regular.json").is_file());
    let god_inbox = state.hive.lock().inbox("god");
    assert!(
        god_inbox
            .iter()
            .any(|m| m["subject"].as_str().unwrap_or("").contains("floor full"))
    );

    // Reused spawn-request ID in .done rejects cleanly to .failed
    fs::write(
        hive_root.join("spawn-requests/dup-after-free.json"),
        json!({ "id": "inbound-critic", "objective": "Duplicate id", "command": "/bin/sh -c true" }).to_string(),
    )
    .unwrap();
    // Release worker first so floor has a slot, then test detached worktree preservation!
    let wt_dir = home_dir.join("worktrees/worker-inbound-critic");
    assert!(wt_dir.is_dir());
    fs::write(wt_dir.join("untracked.txt"), "keep me").unwrap();
    let detached = std::process::Command::new("git")
        .args(["checkout", "--detach"])
        .current_dir(&wt_dir)
        .output()
        .unwrap();

    assert!(detached.status.success());
    office
        .response(
            Request::post("/api/v1/workers/worker-inbound-critic/stop")
                .body(Body::empty())
                .unwrap(),
            StatusCode::OK,
        )
        .await;
    assert_eq!(
        fs::read_to_string(wt_dir.join("untracked.txt")).unwrap(),
        "keep me"
    );
    assert!(wt_dir.is_dir(), "detached dirty worktree must be preserved");
    assert!(!state.preserved_worktrees.lock().is_empty());

    // Now slot is free; dup id rejects to .failed
    routes_hive::process_spawn_requests(state);
    assert!(
        hive_root
            .join("spawn-requests/.failed/dup-after-free.json")
            .is_file()
    );
}

#[tokio::test]
async fn fleet_tools_report_models_limits_and_live_roster_telemetry() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home_dir = state.harness_home().unwrap();
    let hive_root = home_dir.join("hive");
    let mut live_agents = [god(&home_dir)];
    state.hive.lock().sync_roster(&live_agents, &[]).unwrap();
    hive_bootstrap::sync_fleet_json(state);
    assert!(hive_root.join("bin/md-memory").is_file());
    assert!(hive_root.join("bin/md-memory-gate.py").is_file());
    assert!(hive_root.join("bin/md-limits").is_file());
    assert!(hive_root.join("bin/md-models").is_file());

    for (path, heading) in [
        ("usage/limits", "Usage limits on this computer"),
        ("models", "Engines & models on this computer"),
    ] {
        let request = Request::get(format!("/api/v1/{path}?format=text"))
            .body(Body::empty())
            .unwrap();
        let response = office.response(request, StatusCode::OK).await;
        let bytes = to_bytes(response.into_body(), 1024 * 1024).await.unwrap();
        assert!(
            std::str::from_utf8(&bytes).unwrap().contains(heading),
            "{path}"
        );
    }
    live_agents[0]["sleeping"] = json!(true);
    state.hive.lock().sync_roster(&live_agents, &[]).unwrap();
    let _ = state.hive.lock().send_message(
        json!({"to":"god","act":"inform","subject":"hi","body":"ping"}),
        "copywriter-1",
    );
    state
        .hooks
        .last_active_ts_by_id
        .lock()
        .insert("god".to_string(), 1);
    hive_bootstrap::sync_fleet_json(state);
    let (_, _, _, roster_ctx) = hive_bootstrap::build_hook_context_for_agent(state, "god");
    let rctx = roster_ctx.expect("god should receive LIVE ROSTER");
    assert!(
        rctx.contains("snapshot ") && rctx.contains("active ") && rctx.contains("inbox "),
        "got: {rctx}"
    );
}

#[tokio::test]
async fn paused_worker_request_runs_after_enablement_and_cannot_wake_after_exit() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let hive_root = state.harness_home().unwrap().join("hive");
    office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({
                "orchestratorMaySpawn":false,"maxConcurrentWorkers":2,
                "circuitBreaker":{"enabled":true,"hardStop":true,"repeatedToolLimit":4}
            }),
        )
        .await;
    assert!(state.breaker.lock().config().hard_stop);
    assert_eq!(office.get("/api/v1/workers").await["maxWorkers"], 2);
    let req_dir = hive_root.join("spawn-requests");
    fs::create_dir_all(&req_dir).unwrap();
    fs::write(
        req_dir.join("test-worker.json"),
        json!({
            "name": "Temp Analyst",
            "objective": "Write report and reply",
            "cwd": hive_root.join("projects/temp-report"),
            "command": "/bin/sh -c true",
            "provider": "opencode"
        })
        .to_string(),
    )
    .unwrap();

    routes_hive::process_spawn_requests(state);
    assert!(req_dir.join("test-worker.json").is_file());
    assert!(!hive_root.join("projects/temp-report").exists());
    office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({"orchestratorMaySpawn":true}),
        )
        .await;
    routes_hive::process_spawn_requests(state);
    assert!(req_dir.join(".done/test-worker.json").is_file());
    assert!(hive_root.join("projects/temp-report").is_dir());
    assert!(hive_root.join("PROTOCOL.md").is_file());
    assert!(hive_root.join("memory-index.md").is_file());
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
    fs::write(
        &out_file,
        r#"{"to":"god","act":"done","subject":"Finished","body":"Report saved"}"#,
    )
    .unwrap();
    let routed = state.hive.lock().drain_outboxes();
    assert_eq!(routed.len(), 1);
    assert_eq!(routed[0]["from"], "worker-test-worker");
    assert!(
        state
            .hive
            .lock()
            .inbox("god")
            .iter()
            .any(|m| m["from"] == "worker-test-worker" && m["act"] == "done")
    );

    super::eventually("exited worker to enter history", async || {
        md_server::worker_lifecycle::prune_exited_workers(state);
        let history = office.get("/api/v1/workers/history").await;
        history
            .as_array()
            .unwrap()
            .iter()
            .any(|row| row["workerId"] == "worker-test-worker")
            .then_some(())
    })
    .await;
    let wake = office
        .send(
            "POST",
            "/api/v1/hive/wake",
            json!({"agentId":"worker-test-worker"}),
        )
        .await;
    assert_eq!(wake["ok"], false);
    assert_eq!(wake["skipped"], "archived");
}
