use super::*;
use crate::hive_poller::parse_opencode_quota_error_line;

#[test]
fn opencode_quota_log_parser_extracts_session_and_ignores_normal_logs() {
    let quota_line = r#"timestamp=2026-12-01T14:42:59.712Z level=ERROR run=53352009 message="stream error" providerID=opencode modelID=big-pickle session.id=ses_dcdf1737affe9dU1l1qtF88iaK small=false agent=build mode=primary error.error="AI_APICallError: Free usage limit reached. Free models work in OpenCode (https://opencode.ai); subscribe to OpenCode Go to keep going: https://opencode.ai/go""#;
    let parsed = parse_opencode_quota_error_line(quota_line);
    assert_eq!(
        parsed,
        Some(("ses_dcdf1737affe9dU1l1qtF88iaK".to_string(), String::new()))
    );

    let info_line = r#"timestamp=2026-12-01T14:42:58.844Z level=INFO run=53352009 message=stream providerID=opencode modelID=big-pickle session.id=ses_dcdf1737affe9dU1l1qtF88iaK"#;
    assert_eq!(parse_opencode_quota_error_line(info_line), None);

    let other_err = r#"timestamp=2026-12-01T14:42:59.712Z level=ERROR run=1 message="stream error" session.id=ses_123 error.error="network timeout""#;
    assert_eq!(parse_opencode_quota_error_line(other_err), None);

    let title_helper_err = r#"timestamp=2026-12-01T15:16:15.384Z level=ERROR run=f19882f4 message="stream error" providerID=opencode modelID=gpt-5.4-nano session.id=ses_dcdd276a8ffelZeI3XuFD3HroV small=true agent=title mode=primary error.error="AI_APICallError: Insufficient balance.""#;
    assert_eq!(parse_opencode_quota_error_line(title_helper_err), None);
}

pub(crate) fn hive_test_state(tag: &str) -> (std::path::PathBuf, std::path::PathBuf, AppState) {
    let tmp = std::env::temp_dir().join(format!(
        "md-hive-{tag}-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let data_dir = tmp.join("data");
    let home_dir = tmp.join("home");
    std::fs::create_dir_all(&data_dir).unwrap();
    std::fs::create_dir_all(&home_dir).unwrap();
    let mut config = md_core::config::ConfigStore::new(&data_dir);
    config
        .update(serde_json::json!({
            "harnessHome": home_dir.to_string_lossy(),
            "onboardingComplete": true,
        }))
        .unwrap();
    let db = md_db::PersistStore::open(data_dir.join("harness.db")).unwrap();
    let pty = md_pty::manager::PtyManager::new();
    let submitter = md_pty::submitter::PtySubmitter::new(pty.clone());
    let control = std::sync::Arc::new(parking_lot::Mutex::new(md_hive::control::ControlRegistry::new()));
    let breaker = std::sync::Arc::new(parking_lot::Mutex::new(md_hive::breaker::CircuitBreaker::new()));
    let hooks = md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
    let (events_tx, _) = tokio::sync::broadcast::channel(32);
    let state = AppState {
        opencode_ui_flag: None,
        provider_registry: std::sync::Arc::new(md_providers::ProviderRegistry::default()),
        mounted_home: None,
        port: 3110,
        data_dir: data_dir.clone(),
        config: std::sync::Arc::new(parking_lot::Mutex::new(config)),
        db: std::sync::Arc::new(parking_lot::Mutex::new(db)),
        roster: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::roster::RosterStore::new())),
        hive: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::manager::HiveManager::new(Some(home_dir.clone())))),
        control,
        breaker,
        wake_filing: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::wake_filing::WakeFiling::new())),
        switch_clear: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::SwitchClear::new())),
        codex_size: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::CodexSizeClear::new())),
        asked_compact: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::AskedCompact::new())),
        hooks,
        pty,
        submitter,
        probes: md_pty::submitter::TerminalProbes::new(),
        ide: std::sync::Arc::new(parking_lot::Mutex::new(crate::state::IdeState {
            unsaved_count: 0,
            open_files: Vec::new(),
        })),
        secrets: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::secrets::SecretStore::open(&data_dir).unwrap())),
        broker: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::secrets::IntegrationBroker::open(&data_dir))),
        webhooks: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir)))),
        file_share: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
        workers: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
        workers_history: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
        preserved_worktrees: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
        waiting_spawn_notices: std::sync::Arc::new(parking_lot::Mutex::new(std::collections::HashSet::new())),
        ended_agents: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
        integrations_activity: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
        hire_runner_ready: std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false)),
        hire_inflight: std::sync::Arc::new(parking_lot::Mutex::new(None)),
        reset_epoch: std::sync::Arc::new(std::sync::atomic::AtomicU64::new(0)),
        supervisor: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
        quota_paused_sessions: std::sync::Arc::new(parking_lot::Mutex::new(std::collections::HashSet::new())),
        wake_failures: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
        memory: crate::memory_automation::Automation::default(),
        delivery: crate::delivery_actor::DeliveryCoordinator::new(),
        launching_agents: Default::default(),
        temp_launch_commands: Vec::new(),
        fleet_sync: crate::fleet_sync::FleetSyncCoordinator::new(),
        maintenance: std::sync::Arc::new(tokio::sync::RwLock::new(())),
        events_tx,
    };
    (tmp, home_dir, state)
}

#[tokio::test]
async fn headless_hire_executes_without_browser_and_registers_agent() {
    let (tmp, home_dir, state) = hive_test_state("headless-hire");
    state.config.lock().update(serde_json::json!({
        "godProvider": "opencode",
        "godModel": "office-gateway/architect-model",
    })).unwrap();
    state.hive.lock().ensure_hive().unwrap();
    let hr_dir = home_dir.join("hive/hire-requests");
    std::fs::create_dir_all(&hr_dir).unwrap();
    std::fs::write(
        hr_dir.join("add-architect.json"),
        r#"{"spec":"munder-difflin/hire@1","name":"Architect","description":"System architect","provider":"opencode","agentFile":"brand-and-graphic-designer","isolate":false}"#,
    )
    .unwrap();

    process_hire_requests(&state);

    assert!(hr_dir.join(".done/add-architect.json").is_file());
    let snap = state.roster.lock().read(Some(&home_dir)).unwrap();
    assert!(snap.agents.iter().any(|a| a["id"] == "architect" && a["provider"] == "opencode"));
    let config = state.config.lock().read();
    assert_eq!(config.extra["agentMcp"]["architect"]["canva"], true);
    assert!(config.extra["agentSkills"]["architect"].as_array().unwrap().iter().any(|skill| skill == "hallmark"));
    let reg = state.hive.lock().registry();
    assert_eq!(reg["agents"]["architect"]["name"], "Architect");
    assert_eq!(reg["agents"]["architect"]["model"], "office-gateway/architect-model");
    assert!(md_git::is_repo_sync(&home_dir.join("hive/projects/agents/architect")));
    // P0.5: Main sidebar Projects hides agent private folders, while Settings → Project Management keeps them accessible.
    let sidebar = crate::routes_projects::build_projects_payload(&state);
    let sidebar_names: Vec<&str> = sidebar["projects"]
        .as_array()
        .unwrap()
        .iter()
        .filter_map(|p| p["name"].as_str())
        .collect();
    assert!(
        !sidebar_names.contains(&"architect") && !sidebar_names.contains(&"agents"),
        "main sidebar Projects must hide agent folders: {sidebar_names:?}"
    );
    assert!(state
        .hive
        .lock()
        .inbox("god")
        .iter()
        .any(|m| m["subject"].as_str().unwrap_or("").contains("Architect")));
    state.pty.kill_all();
    std::fs::remove_dir_all(&tmp).ok();
}

#[cfg(unix)]
#[tokio::test]
async fn isolated_radikal_brief_names_the_same_write_root_as_the_hook() {
    check_radikal_workspace(false).await;
}

#[cfg(unix)]
#[tokio::test]
async fn isolated_subfolder_uses_one_workspace_through_integration() {
    check_radikal_workspace(true).await;
}

#[cfg(unix)]
async fn check_radikal_workspace(nested: bool) {
    use axum::{body::{Body, to_bytes}, http::Request};
    use std::os::unix::fs::PermissionsExt;
    use tower::ServiceExt;

    let (tmp, home, mut state) = hive_test_state("radikal-write-root");
    state.config.lock().update(serde_json::json!({
        "godProvider": "opencode", "orchestratorMaySpawn": true,
    })).unwrap();
    let root = state.hive.lock().ensure_hive().unwrap();
    let project = home.join("hive/projects/radikal");
    std::fs::create_dir_all(&project).unwrap();
    let subfolder = "editions/print";
    let source = if nested { project.join(subfolder) } else { project.clone() };
    if nested {
        std::fs::create_dir_all(&source).unwrap();
        assert!(md_git::init_repo_sync(&project, Some("Initial project")));
    }
    let fixture = tmp.join("radikal-worker.sh");
    std::fs::write(&fixture, "#!/bin/sh\nexec sleep 30\n").unwrap();
    std::fs::set_permissions(&fixture, std::fs::Permissions::from_mode(0o700)).unwrap();
    state.temp_launch_commands.push(fixture.to_string_lossy().into_owned());
    let artifacts = ["research/brief.md", "research/famous-writers.md", "research/sources.md"];
    let mut declared = artifacts.map(str::to_owned);
    if nested {
        declared[0] = source.join(artifacts[0]).to_string_lossy().into_owned();
    }
    let mut request = serde_json::json!({
        "name": "Radikal researcher",
        "objective": format!(
            "Research the Turkish newspaper Radikal, keeping research small and focused. Working dir: {}. Deliver three files under research/: (1) research/brief.md - a compact sourced brief (max ~600 words + a table) covering: who owned Radikal (Dogan Holding / Aydin Dogan; any later ownership changes before closure), foundation and closure dates, its editorial identity; (2) research/famous-writers.md - its famous journalists/writers (e.g. Hrant Dink, Hasan Cemal, Ertugrul Mavioglu, and a few others) and where each is now, with clear status notes; (3) research/sources.md - dated citations with URLs. Use websearch/webfetch. Do NOT waste turns on image work - that is a separate design stage. When done, complete the task card with --artifact for each file and a Handoff Box of verified facts.",
            source.display(),
        ),
        "cwd": source,
        "command": fixture,
        "provider": "opencode",
        "isolate": true,
        "expectedArtifacts": declared,
    });
    if nested {
        let id = "HAR-1";
        request["taskId"] = serde_json::json!(id);
        state.hive.lock().add_task(serde_json::json!({
            "id": id, "title": "Radikal research", "status": "todo", "cwd": source,
        })).unwrap();
    }
    let requests = root.join("spawn-requests");
    std::fs::create_dir_all(&requests).unwrap();
    std::fs::write(requests.join("radikal-rsrch-1.json"), request.to_string()).unwrap();
    process_spawn_requests(&state);

    let worker = "worker-radikal-rsrch-1";
    let worktree = home.join("worktrees").join(worker).canonicalize().unwrap();
    let workspace = if nested { worktree.join(subfolder) } else { worktree.clone() };
    assert_eq!(state.hooks.agent_project(worker).as_deref(), Some(workspace.as_path()));
    let (inbox, cards) = {
        let mut hive = state.hive.lock();
        (hive.inbox(worker), hive.tasks())
    };
    let body = inbox.iter().find(|m| m["subject"] == "Temp objective").unwrap()["body"].as_str().unwrap();
    assert!(body.starts_with(&format!("[WRITE LOCATION] Write all project deliverables under `{}`", workspace.display())));
    assert!(body.contains(&format!("Working dir: {}.", workspace.display())));
    assert!(!body.contains(project.to_str().unwrap()));
    let card_cwd = std::path::Path::new(cards["tasks"][0]["cwd"].as_str().unwrap());
    assert_eq!(card_cwd.canonicalize().unwrap(), workspace);
    assert_eq!(cards["tasks"][0]["expectedArtifacts"], serde_json::json!(artifacts));

    let app = crate::routes_hive_hooks::hive_hook_control_router().with_state(state.clone());
    for (target, denied) in [(workspace.join(artifacts[0]), false), (source.join(artifacts[0]), true)] {
        let response = app.clone().oneshot(Request::post(format!("/hook/{worker}?format=opencode"))
            .header("authorization", "Bearer tok")
            .header("content-type", "application/json")
            .body(Body::from(serde_json::json!({
                "hook_event_name": "PreToolUse",
                "tool_name": "write",
                "tool_input": {"path": target},
            }).to_string())).unwrap()).await.unwrap();
        assert_eq!(response.status(), axum::http::StatusCode::OK);
        let body: Value = serde_json::from_slice(&to_bytes(response.into_body(), 8192).await.unwrap()).unwrap();
        assert_eq!(body["hookSpecificOutput"]["permissionDecision"] == "deny", denied, "{body}");
    }

    std::fs::create_dir(workspace.join("research")).unwrap();
    for artifact in artifacts {
        std::fs::write(workspace.join(artifact), "Radikal fixture").unwrap();
    }
    assert!(crate::routes_hive_orchestration::verify_worktree_artifacts(
        Some(&home), &workspace, &source, &artifacts.map(str::to_owned),
    ).is_empty());
    assert!(!source.join(artifacts[0]).exists());
    if nested {
        let worker = state.workers.lock().pop().unwrap();
        assert_eq!(worker.worktree.as_deref().map(std::path::Path::new).unwrap().canonicalize().unwrap(), worktree);
        crate::worker_lifecycle::finish_worker_record(&state, worker, "done", true, Some("Research complete"));
        let task = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(task["status"], "done", "{task}");
        assert_eq!(task["integrationPending"], true);
        assert_eq!(task["integration"]["workspace"], serde_json::json!(source.canonicalize().unwrap()));
        assert_eq!(
            crate::routes_hive_orchestration::invalid_task_artifacts(Some(&home), &task),
            Vec::<String>::new(),
        );
        let mut integrated = task;
        integrated["integrationPending"] = false.into();
        assert!(!crate::routes_hive_orchestration::invalid_task_artifacts(Some(&home), &integrated).is_empty());
        let output = std::process::Command::new("git")
            .current_dir(&project)
            .args(["merge", "--ff-only", "temp/worker-radikal-rsrch-1"])
            .output().unwrap();
        assert!(output.status.success(), "{}", String::from_utf8_lossy(&output.stderr));
        crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap();
        let task = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(task["integrationPending"], false, "{task}");
        assert!(crate::routes_hive_orchestration::invalid_task_artifacts(Some(&home), &task).is_empty());
        assert!(source.join(artifacts[0]).is_file());
        assert!(!project.join(artifacts[0]).exists());
        let memory = md_hive::memory::search_memory(&home, "HAR-1", 10);
        assert_eq!(memory.len(), 1);
        assert!(memory[0].completion.as_ref().unwrap().deliverables.contains(
            &std::path::Path::new("hive/projects/radikal").join(subfolder).join(artifacts[0]),
        ));
    }
    state.pty.kill_all();
    std::fs::remove_dir_all(tmp).ok();
}

#[cfg(unix)]
#[tokio::test]
async fn opencode_graphic_designer_temp_loads_its_template_and_inherited_model() {
    use std::os::unix::fs::PermissionsExt;

    let (tmp, home, mut state) = hive_test_state("headless-temp-model");
    let inherited = "office-gateway/ember";
    state.config.lock().update(serde_json::json!({
        "godProvider": "opencode",
        "godModel": inherited,
        "roleProfileOverrides": { "graphic-designer": { "opencode": { "skills": { "copywriting": false }, "mcpServers": { "time": false } } } },
        "orchestratorMaySpawn": true,
    })).unwrap();
    state.hive.lock().ensure_hive().unwrap();

    let fixture = tmp.join("capture-model.sh");
    state.temp_launch_commands.push(fixture.to_string_lossy().into_owned());
    let proof = tmp.join("opencode-config.json");
    std::fs::write(&fixture, format!(
        "#!/bin/sh\nprintf '%s' \"$OPENCODE_CONFIG_CONTENT\" > '{}'\nexec sleep 30\n",
        proof.display(),
    )).unwrap();
    std::fs::set_permissions(&fixture, std::fs::Permissions::from_mode(0o700)).unwrap();
    let requests = home.join("hive/spawn-requests");
    std::fs::create_dir_all(&requests).unwrap();
    std::fs::write(requests.join("model-proof.json"), serde_json::json!({
        "provider": "opencode", "objective": "Capture the interactive configuration",
        "agentFile": "graphic-designer",
        "model": "", "command": fixture, "cwd": home.join("hive/projects/model-proof"), "isolate": false,
    }).to_string()).unwrap();
    process_spawn_requests(&state);

    let actual: Value = tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            if let Ok(raw) = std::fs::read_to_string(&proof)
                && let Ok(config) = serde_json::from_str(&raw)
            {
                break config;
            }
            tokio::time::sleep(std::time::Duration::from_millis(25)).await;
        }
    }).await.expect("temp did not write its effective CLI configuration");
    assert_eq!(actual["model"], inherited);
    assert_eq!(actual["mcp"]["servers"]["fetch"]["type"], "local");
    let agent_id = "worker-model-proof";
    let skills_dir = home.join("hive/agents").join(agent_id).join(".opencode/skills");
    for skill in ["graphic-design-production", "image", "md-hive-sync"] {
        assert!(skills_dir.join(skill).join("SKILL.md").is_file(), "Missing {skill}");
    }
    assert_eq!(state.config.lock().read().extra["agentMcp"][agent_id]["canva"], true);
    assert_eq!(state.config.lock().read().extra["agentMcp"][agent_id]["time"], false);
    assert!(state.config.lock().read().extra["agentSkillsOff"][agent_id].as_array().unwrap().contains(&serde_json::json!("copywriting")));
    let inbox = {
        let mut hive = state.hive.lock();
        assert_eq!(hive.registry()["agents"][agent_id]["model"], inherited);
        hive.inbox(agent_id)
    };
    let objective = inbox.iter().find(|message| message["subject"] == "Temp objective").unwrap();
    let objective_id = objective["id"].as_str().unwrap();
    let body = objective["body"].as_str().unwrap();
    assert!(body.contains("Capture the interactive configuration"));
    assert!(body.contains("An empty brand kit does not block a draft"), "{body}");
    assert!(body.contains("Deliver a usable draft early"), "{body}");
    assert!(body.contains("graphic-design-production: Design and deliver"), "{body}");
    assert!(body.contains("If no installed skill fits"), "{body}");
    let job = tokio::time::timeout(std::time::Duration::from_secs(6), async {
        loop {
            let items = state.db.lock().list_outbound(Some(agent_id), true).unwrap();
            if let Some(item) = items.into_iter().find(|item| item.text.contains("[TEMP JOB")) {
                break item;
            }
            tokio::time::sleep(std::time::Duration::from_millis(25)).await;
        }
    }).await.expect("temp job did not reach the delivery queue");
    assert_eq!(job.kind, md_db::QueueItemKind::InboxWake);
    assert_eq!(job.precondition.as_deref(), Some("inbox-nonempty"));
    assert_eq!(job.dedupe_key, Some(format!("inbox:{agent_id}:{objective_id}")));
    state.pty.kill_all();
    std::fs::remove_dir_all(tmp).ok();
}

#[cfg(unix)]
#[tokio::test]
async fn god_opencode_spawn_inherits_god_model_when_hive_model_omitted() {
    use std::os::unix::fs::PermissionsExt;

    let (tmp, home, state) = hive_test_state("god-model-inherit");
    let expected = "free-mimo/mimo-v2.6-flash:free";
    state
        .config
        .lock()
        .update(serde_json::json!({
            "godProvider": "opencode",
            "godModel": expected,
        }))
        .unwrap();
    state.hive.lock().ensure_hive().unwrap();

    let fixture = tmp.join("capture-god-model.sh");
    let proof = tmp.join("god-opencode-config.json");
    std::fs::write(
        &fixture,
        format!(
            "#!/bin/sh\nprintf '%s' \"$OPENCODE_CONFIG_CONTENT\" > '{}'\nexec sleep 30\n",
            proof.display(),
        ),
    )
    .unwrap();
    std::fs::set_permissions(&fixture, std::fs::Permissions::from_mode(0o700)).unwrap();

    let opts = md_pty::manager::SpawnOptions {
        id: "pty-god".to_string(),
        command: fixture.to_string_lossy().into_owned(),
        args: vec!["--auto".to_string()],
        cwd: home.to_string_lossy().into_owned(),
        cols: Some(120),
        rows: Some(30),
        env: std::collections::HashMap::new(),
        provider: Some("opencode".to_string()),
        hive: Some(serde_json::json!({
            "agentId": "god",
            "name": "Altan",
            "isGod": true,
            "provider": "opencode",
        })),
        resume: None,
        shell_script: None,
    };
    let res = crate::routes_pty::pty_spawn_sync(&state, opts);
    assert!(res.ok, "pty_spawn_sync should succeed: {:?}", res.error);

    let actual: Value = tokio::time::timeout(std::time::Duration::from_secs(3), async {
        loop {
            if let Ok(raw) = std::fs::read_to_string(&proof)
                && let Ok(config) = serde_json::from_str(&raw)
            {
                break config;
            }
            tokio::time::sleep(std::time::Duration::from_millis(25)).await;
        }
    })
    .await
    .expect("god did not write its effective CLI configuration");
    assert_eq!(actual["model"], expected);
    assert_eq!(actual["small_model"], expected);
    assert_eq!(state.hive.lock().registry()["agents"]["god"]["model"], expected);
    state.pty.kill_all();
    std::fs::remove_dir_all(tmp).ok();
}

#[test]
fn dispatch_mcp_inventory_respects_agent_overrides_and_template_scope() {
    let (tmp, _, state) = hive_test_state("dispatch-mcp-scope");
    state.config.lock().update(serde_json::json!({
        "mcpDefaults": {"fetch": true},
        "agentMcp": {"designer": {"canva": true, "fetch": false}},
        "agentCustomMcp": {"designer": [{"name": "design-proof", "command": "echo"}]},
    })).unwrap();

    let own = super::dispatch_mcp_ids(&state, "designer", &[]);
    assert!(own.contains("canva"));
    assert!(own.contains("design-proof"));
    assert!(!own.contains("fetch"));
    let other = super::dispatch_mcp_ids(&state, "other", &[]);
    assert!(other.contains("fetch"));
    assert!(!other.contains("canva"));
    assert!(!other.contains("design-proof"));
    assert!(super::dispatch_mcp_ids(&state, "god", &[]).is_empty());
    let template = ["mcp:catalog:canva".to_owned(), "mcp:catalog:unknown".to_owned()];
    let preview = super::dispatch_mcp_ids(&state, "new-designer", &template);
    assert!(preview.contains("canva"));
    let off = vec!["mcp:off:canva".to_owned()];
    assert!(!super::dispatch_mcp_ids(&state, "designer", &off).contains("canva"));
    assert!(!preview.contains("unknown"));
    assert!(!super::dispatch_mcp_ids(&state, "new-designer", &[]).contains("canva"));
    std::fs::remove_dir_all(&tmp).ok();
}

#[test]
fn dag_preflight_blocks_missing_mcp_and_defers_unfinished_deps() {
    let (tmp, home_dir, state) = hive_test_state("dag-preflight");
    {
        let mut hive = state.hive.lock();
        hive.ensure_hive().unwrap();
        hive.sync_roster(
            &[serde_json::json!({"id": "other-designer", "name": "Other Designer", "provider": "opencode"})],
            &[],
        )
        .unwrap();
        hive.add_task(serde_json::json!({
            "id": "up-1",
            "title": "Upstream work",
            "status": "doing",
            "assignee": "god"
        }))
        .unwrap();
    }
    state.config.lock().update(serde_json::json!({
        "agentMcp": {"other-designer": {"canva": true}},
    })).unwrap();
    let sr_dir = home_dir.join("hive/spawn-requests");
    std::fs::create_dir_all(&sr_dir).unwrap();

    // 1. Missing requiresMcp fails fast into .failed/ and records a trace.
    std::fs::write(
        sr_dir.join("req-mcp.json"),
        r#"{"id":"need-canva","objective":"Design banner","requiresMcp":["canva"]}"#,
    )
    .unwrap();
    // 2. Unfinished dependsOn stays queued in spawn-requests/ (not spawned, not failed).
    std::fs::write(
        sr_dir.join("req-dep.json"),
        r#"{"id":"after-up","objective":"Continue downstream","dependsOn":["up-1"]}"#,
    )
    .unwrap();

    // Template capability is visible to its own preflight before anything is
    // persisted or started. The unfinished dependency still keeps it queued.
    std::fs::write(
        sr_dir.join("req-template.json"),
        r#"{"id":"designer","objective":"Design when ready","provider":"opencode","agentFile":"brand-and-graphic-designer","requiresMcp":["canva"],"dependsOn":["up-1"]}"#,
    )
    .unwrap();

    // Clone of a specialist with `canva` inherits that MCP capability for preflight too.
    std::fs::write(
        sr_dir.join("req-clone.json"),
        r#"{"id":"canva-clone","objective":"Design clone","cloneOf":"other-designer","requiresMcp":["canva"],"dependsOn":["up-1"]}"#,
    )
    .unwrap();

    for (file, payload) in [
        ("custom-command", serde_json::json!({"command":"unapproved-executable"})),
        ("external-dir", serde_json::json!({"cwd":tmp})),
        ("custom-worktree", serde_json::json!({"worktree":tmp})),
        ("artifact-directory", serde_json::json!({"expectedArtifacts":["assets/archive/"]})),
    ] {
        let mut request = payload;
        request["objective"] = Value::String("Check launch policy".into());
        std::fs::write(sr_dir.join(format!("{file}.json")), request.to_string()).unwrap();
    }
    process_spawn_requests(&state);

    for id in ["custom-command", "external-dir", "custom-worktree"] {
        assert!(sr_dir.join(".failed").join(format!("{id}.json")).is_file());
    }
    assert!(sr_dir.join(".failed/req-mcp.json").is_file());
    let rejection = std::fs::read_to_string(sr_dir.join(".failed/artifact-directory.json")).unwrap();
    assert!(rejection.contains("List the exact output files inside it."));
    assert!(sr_dir.join("req-dep.json").is_file());
    assert!(sr_dir.join("req-template.json").is_file());
    assert!(sr_dir.join("req-clone.json").is_file());
    assert!(!sr_dir.join(".failed/req-clone.json").is_file());
    assert!(state.config.lock().read().extra["agentMcp"]["worker-designer"].is_null());
    let traces = state.supervisor.lock().traces();
    assert!(traces.iter().any(|t| t.agent_id.as_deref() == Some("worker-need-canva")
        && t.hops.last().is_some_and(|h| h.status == md_core::domain::FlowHopStatus::Failed)));
    std::fs::remove_dir_all(&tmp).ok();
}

#[tokio::test]
async fn context_pressure_and_asked_compact_defer_mid_turn_until_stop() {
    let (tmp, home_dir, state) = hive_test_state("compact-defer");
    let now = now_ms();
    let mut rx = state.events_tx.subscribe();

    let snap = md_hive::roster::RosterSnapshot {
        version: 1,
        saved_at: None,
        agents: vec![serde_json::json!({
            "id": "god",
            "isGod": true,
            "name": "Altan",
            "provider": "opencode",
            "status": "working",
            "cwd": home_dir
        })],
        archived: vec![],
        restorable: vec![],
        queues: HashMap::new(),
        selected_id: None,
    };
    assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);
    state.hive.lock().ensure_hive().unwrap();
    state.hive.lock().sync_roster(&snap.agents, &snap.archived).unwrap();

    let spawn_res = state.pty.spawn(md_pty::manager::SpawnOptions {
        id: "pty-god".to_string(),
        cwd: home_dir.to_string_lossy().into_owned(),
        command: "/bin/sleep".to_string(),
        args: vec!["5".to_string()],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".to_string()),
        resume: None,
        hive: None,
    });
    assert!(spawn_res.ok, "spawn failed: {:?}", spawn_res.error);

    state.hooks.context_by_id.lock().insert(
        "god".to_string(),
        md_hive::hooks::ContextSnapshot {
            agent_id: "god".to_string(),
            tokens: 148_300,
            limit: 200_000,
            ts: now,
        },
    );
    state.asked_compact.lock().ask("god", now);

    {
        let mut sup = state.supervisor.lock();
        sup.note_spawn("god", Some("opencode"), now);
        sup.note_hook("god", "UserPromptSubmit", None, false, now + 10);
    }

    let mut last_cadence: HashMap<&'static str, u64> = HashMap::new();
    let mut last_pressure: HashMap<String, crate::hive_poller::PressureCompactRecord> =
        HashMap::new();

    crate::hive_poller::run_compact_and_clear_requests(&state);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(
        last_pressure.is_empty(),
        "pressure compact must not record cooldown while mid-turn"
    );
    assert_eq!(state.asked_compact.lock().waiting(), vec!["god".to_string()]);

    // Still deferred while waiting on an MCP tool call.
    state
        .supervisor
        .lock()
        .note_hook("god", "PreToolUse", Some("mcp__canva_create"), false, now + 20);
    crate::hive_poller::run_compact_and_clear_requests(&state);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(last_pressure.is_empty());
    while let Ok(ev) = rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:compactStatus",
            "must not emit compactStatus while mid-turn"
        );
    }

    // Reaching Stop -> Ready allows both queued ask-compact and pressure compact to fire.
    state
        .supervisor
        .lock()
        .note_hook("god", "Stop", None, false, now + 30);
    crate::hive_poller::run_compact_and_clear_requests(&state);
    let mut saw_asked_status = false;
    while let Ok(ev) = rx.try_recv() {
        if ev.channel == "hive:compactStatus" && ev.payload["agentId"] == "god" {
            saw_asked_status = true;
        }
    }
    assert!(saw_asked_status, "expected asked_compact compactStatus after Ready");

    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(
        last_pressure.contains_key("god"),
        "pressure compact should fire immediately after Stop transitions god to Ready"
    );
    let mut saw_compact_status = false;
    while let Ok(ev) = rx.try_recv() {
        if ev.channel == "hive:compactStatus" && ev.payload["agentId"] == "god" {
            saw_compact_status = true;
        }
    }
    assert!(saw_compact_status, "expected hive:compactStatus after Ready");

    // Re-running on the exact same ContextSnapshot (even after cooldown / PostCompact) must not
    // re-submit `/compact` and cause "Nothing to compact yet" loops.
    last_pressure.get_mut("god").unwrap().attempted_at = 0;
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    while let Ok(ev) = rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:compactStatus",
            "must not re-trigger pressure compact for the same unchanged context snapshot"
        );
    }

    // Even if a tiny turn updates snap.ts, a recent compaction.unavailable backs off unless tokens grow >= 10%.
    let avail_now = crate::routes_hive::now_ms();
    state.hooks.proof.lock().note_compact_unavailable("god", avail_now);
    state.hooks.context_by_id.lock().insert(
        "god".to_string(),
        md_hive::hooks::ContextSnapshot {
            agent_id: "god".to_string(),
            tokens: 150_000,
            limit: 200_000,
            ts: avail_now + 10,
        },
    );
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    while let Ok(ev) = rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:compactStatus",
            "must back off after compaction.unavailable when tokens have not grown meaningfully"
        );
    }

    state.pty.kill_all();
    std::fs::remove_dir_all(&tmp).ok();
}

#[tokio::test]
async fn office_workflow_temp_report_requires_current_instruction_after_restart() {
    use md_hive::manager::HiveManager;
    use serde_json::json;

    let (tmp, home, state) = hive_test_state("temp-report-revision");
    let worker = "worker-revision";
    let workspace = home.join("hive/projects/revision");
    let outbox = home.join("hive/agents").join(worker).join("outbox");
    std::fs::create_dir_all(&workspace).unwrap();
    {
        let mut hive = state.hive.lock();
        hive.register_worker(worker, json!({"isTemp":true, "provider":"opencode", "cwd":workspace,
            "tempLaunch":{"requestId":"revision", "baseBranch":"main", "taskId":"producer",
                "completionMode":"outbox"}}).as_object().unwrap().clone()).unwrap();
        hive.register_worker("reviewer", json!({"cwd":workspace}).as_object().unwrap().clone()).unwrap();
        hive.add_task(json!({"id":"producer", "status":"doing", "assignee":worker,
            "tempOwner":worker, "instructionEpoch":worker, "cwd":workspace,
            "expectedArtifacts":["report.md"]})).unwrap();
        hive.add_task(json!({"id":"review", "status":"todo", "assignee":"reviewer",
            "cwd":workspace, "dependsOn":["producer"], "awaitingDependencies":true})).unwrap();
    }
    std::fs::write(outbox.join("old.json"), r#"{"to":"god","act":"done","body":"Old report"}"#).unwrap();
    crate::hive_poller::process_outboxes_tick(&state);
    let card = |index: usize| state.hive.lock().tasks()["tasks"][index].clone();
    assert!(card(0)["pendingTempReport"].is_string());
    assert_eq!(card(0)["status"], "blocked");

    let correction = state.hive.lock().send_message(json!({
        "to":worker, "act":"request", "work":"producer", "body":"Use the revised evidence.",
    }), "god").unwrap();
    *state.hive.lock() = HiveManager::new(Some(home));
    std::fs::write(workspace.join("report.md"), "Old evidence").unwrap();
    crate::hive_poller::process_outboxes_tick(&state);
    assert_eq!(card(0)["status"], "doing");
    assert!(card(0)["pendingTempReport"].is_null());
    assert!(card(0)["tempReportReceipt"].is_null());
    assert!(state.workers_history.lock().is_empty());
    assert!(crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap().is_empty());
    assert!(card(1)["assignmentReceipt"].is_null());

    std::fs::write(workspace.join("report.md"), "Revised evidence").unwrap();
    std::fs::write(outbox.join("revised.json"), json!({
        "to":"god", "act":"done", "body":"Revised report", "instructionReceipt":correction["id"],
    }).to_string()).unwrap();
    crate::hive_poller::process_outboxes_tick(&state);
    assert_eq!(card(0)["status"], "done");
    assert_eq!(card(0)["summary"], "Revised report");
    let report: Value = serde_json::from_slice(&std::fs::read(outbox.join(".sent/revised.json")).unwrap()).unwrap();
    assert_eq!(card(0)["tempReportReceipt"], report["id"]);
    crate::hive_poller::process_outboxes_tick(&state);
    assert_eq!(crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap(), ["review"]);
    assert!(crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap().is_empty());
    assert_eq!(state.workers_history.lock().len(), 1);
    state.delivery.clear_all();
    std::fs::remove_dir_all(tmp).ok();
}

#[tokio::test]
async fn temp_report_survives_archive_before_card_settlement() {
    use axum::{body::Body, http::Request};
    use md_hive::manager::HiveManager;
    use serde_json::json;
    use tower::ServiceExt;

    let (tmp, home, state) = hive_test_state("temp-report-restart");
    let project = home.join("hive/projects/delivery");
    let worker = "worker-recovery";
    let checkout = home.join("worktrees").join(worker);
    std::fs::create_dir_all(&project).unwrap();
    assert!(md_git::init_repo_sync(&project, Some("Fixture baseline")));
    let base = md_git::branch_sync(&project).unwrap();
    md_git::add_worktree_sync(&project, &checkout, "temp/worker-recovery", Some(&base)).unwrap();
    std::fs::write(checkout.join("report.md"), b"Verified deliverable").unwrap();
    std::fs::create_dir_all(checkout.join("scratch")).unwrap();
    std::fs::write(checkout.join("scratch/intermediate"), b"Private working file").unwrap();
    let outbox = home.join("hive/agents").join(worker).join("outbox");
    {
        let mut hive = state.hive.lock();
        hive.register_worker(worker, json!({"isTemp":true, "provider":"opencode", "cwd":checkout,
            "tempLaunch":{"requestId":"recovery", "baseBranch":base, "worktree":checkout,
                "taskId":"delivery", "requestedBy":"god", "completionMode":"outbox"}})
            .as_object().unwrap().clone()).unwrap();
        hive.register_worker("reviewer", json!({"cwd":project}).as_object().unwrap().clone()).unwrap();
        hive.add_task(json!({"id":"delivery", "status":"doing", "assignee":worker, "tempOwner":worker,
            "cwd":checkout, "expectedArtifacts":["report.md", "scratch"]})).unwrap();
    }
    let token = state.broker.lock().grant_capability("god", vec![], false);
    let app = crate::build_router(state.clone());
    let dispatch = Request::post("/api/v1/hive/dispatch")
        .header("content-type", "application/json").header("authorization", format!("Bearer {token}"))
        .body(Body::from(json!({"taskId":"qa", "to":"reviewer", "title":"Review delivery",
            "cwd":project, "dependsOn":["delivery"], "requiresApproved":["delivery"]}).to_string())).unwrap();
    assert_eq!(app.clone().oneshot(dispatch).await.unwrap().status(), StatusCode::OK);
    let approve = || Request::post("/api/v1/hive/approve")
        .header("content-type", "application/json").header("authorization", format!("Bearer {token}"))
        .body(Body::from(r#"{"taskId":"delivery"}"#)).unwrap();
    std::fs::write(outbox.join("done.json"), r#"{"to":"god","act":"done","body":"Verified deliverable"}"#).unwrap();

    // End the first runtime after mail has reached both durable mailboxes.
    let first = state.hive.lock().drain_outboxes_with_temp_reports();
    assert_eq!(first.messages.len(), 1);
    assert!(outbox.join(".sent/done.json").exists());
    *state.hive.lock() = HiveManager::new(Some(home));
    let mut recovered = state.hive.lock().drain_outboxes_with_temp_reports();
    assert!(recovered.messages.is_empty());
    let receipt = recovered.temp_reports.pop().unwrap();
    assert_eq!(receipt.message_id, first.messages[0]["id"]);
    assert_eq!(receipt.task_id, "delivery");
    assert!(state.workers.lock().is_empty());

    crate::hive_poller::process_outboxes_tick(&state);
    let blocked = state.hive.lock().tasks()["tasks"][0].clone();
    assert_eq!(blocked["status"], "blocked");
    assert_eq!(blocked["pendingTempReport"], receipt.message_id);
    assert!(checkout.exists());
    assert!(state.workers_history.lock().is_empty());
    let repair = Request::post("/api/v1/hive/complete")
        .header("content-type", "application/json").header("authorization", format!("Bearer {token}"))
        .body(Body::from(r#"{"taskId":"delivery","artifacts":["report.md"]}"#)).unwrap();
    let response = app.clone().oneshot(repair).await.unwrap();
    assert_eq!(response.status(), StatusCode::OK);
    let body = axum::body::to_bytes(response.into_body(), 4096).await.unwrap();
    let repaired: serde_json::Value = serde_json::from_slice(&body).unwrap();
    assert_eq!(repaired["reportReceipt"], receipt.message_id);
    assert_eq!(repaired["completionPending"], true);
    crate::hive_poller::process_outboxes_tick(&state);
    let settled = state.hive.lock().tasks()["tasks"][0].clone();
    assert_eq!(settled["status"], "done", "{settled}");
    assert_eq!(settled["tempReportReceipt"], receipt.message_id);
    assert_eq!(settled["completedBy"], worker);
    assert_eq!(settled["summary"], "Verified deliverable");
    assert_eq!(settled["integrationPending"], true);
    assert!(state.hive.lock().inbox("reviewer").is_empty());
    assert_eq!(app.clone().oneshot(approve()).await.unwrap().status(), StatusCode::CONFLICT);

    // Replay a journal that survived the card write. It must only be acknowledged.
    let job = outbox.join(".pending").join(&receipt.message_id);
    std::fs::create_dir_all(&job).unwrap();
    state.hive.lock().save_temp_report(&receipt).unwrap();
    crate::hive_poller::process_outboxes_tick(&state);
    assert!(!job.exists());
    assert_eq!(state.hive.lock().tasks()["tasks"][0], settled);
    assert_eq!(state.workers_history.lock().len(), 1);
    assert_eq!(state.hive.lock().inbox("god").iter().filter(|msg| msg["id"] == receipt.message_id).count(), 1);

    std::fs::write(project.join("report.md"), b"Different version").unwrap();
    std::fs::write(project.join("additional.svg"), b"New work on main").unwrap();
    md_git::commit_all_sync(&project, "Independent project commit").unwrap();
    crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap();
    assert_eq!(state.hive.lock().tasks()["tasks"][0]["integrationPending"], true);
    std::fs::write(project.join("report.md"), b"Verified deliverable").unwrap();
    crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap();
    assert_eq!(state.hive.lock().tasks()["tasks"][0]["integrationPending"], true);
    md_git::commit_all_sync(&project, "Integrate the report by content").unwrap();
    crate::worker_lifecycle::gc_preserved_worktrees(&state);
    crate::routes_hive_orchestration::reconcile_handoffs(&state, None).unwrap();
    let integrated = state.hive.lock().tasks()["tasks"][0].clone();
    assert_eq!(integrated["integrationPending"], false);
    assert_eq!(integrated["integration"]["verifiedBaseCommit"], md_git::head_commit_sync(&project).unwrap());
    assert!(checkout.join("scratch/intermediate").is_file());
    assert!(project.join("additional.svg").is_file());
    assert!(state.hive.lock().inbox("reviewer").is_empty());
    for _ in 0..2 {
        assert_eq!(app.clone().oneshot(approve()).await.unwrap().status(), StatusCode::OK);
    }
    assert_eq!(state.hive.lock().inbox("reviewer").len(), 1);
    std::fs::remove_dir_all(tmp).ok();
}

#[tokio::test]
async fn temp_report_recovery_uses_integrated_workspace_after_worktree_removal() {
    use serde_json::json;

    let (tmp, home, state) = hive_test_state("temp-report-removed-worktree");
    let project = home.join("hive/projects/merged");
    let worker = "worker-merged";
    let checkout = home.join("worktrees").join(worker);
    std::fs::create_dir_all(&project).unwrap();
    assert!(md_git::init_repo_sync(&project, Some("Fixture baseline")));
    std::fs::write(project.join("report.md"), b"Already integrated").unwrap();
    md_git::commit_all_sync(&project, "Integrated deliverable").unwrap();
    let base = md_git::branch_sync(&project).unwrap();
    md_git::add_worktree_sync(&project, &checkout, "temp/worker-merged", Some(&base)).unwrap();
    {
        let mut hive = state.hive.lock();
        hive.register_worker(worker, json!({"isTemp":true, "provider":"opencode", "cwd":checkout,
            "tempLaunch":{"requestId":"merged", "baseBranch":base, "worktree":checkout,
                "taskId":"merged", "completionMode":"outbox"}}).as_object().unwrap().clone()).unwrap();
        hive.add_task(json!({"id":"merged", "status":"doing", "assignee":worker, "tempOwner":worker,
            "cwd":checkout, "expectedArtifacts":["report.md"]})).unwrap();
    }
    let outbox = home.join("hive/agents").join(worker).join("outbox");
    std::fs::write(outbox.join("done.json"), r#"{"to":"god","act":"done","body":"Already integrated"}"#).unwrap();
    let mut drain = state.hive.lock().drain_outboxes_with_temp_reports();
    let mut receipt = drain.temp_reports.pop().unwrap();
    let project = project.canonicalize().unwrap();
    receipt.project = Some(md_hive::manager::TempReportProject { repo: project.clone(), workspace: project.clone() });
    state.hive.lock().save_temp_report(&receipt).unwrap();
    md_git::try_remove_worktree_strict_sync(&project, &checkout).unwrap();

    crate::hive_poller::process_outboxes_tick(&state);
    let task = state.hive.lock().tasks()["tasks"][0].clone();
    assert_eq!(task["status"], "done");
    assert_ne!(task["integrationPending"], true);
    assert_eq!(task["integration"]["workspace"], json!(project));
    std::fs::remove_dir_all(tmp).ok();
}

#[test]
fn outbox_ask_human_populates_human_qa_and_marks_waiting_human() {
    let (tmp, home_dir, state) = hive_test_state("ask-human");
    state.hive.lock().ensure_hive().unwrap();
    let god_outbox = home_dir.join("hive/agents/god/outbox");
    std::fs::create_dir_all(&god_outbox).unwrap();
    std::fs::write(
        god_outbox.join("ask-1.json"),
        r#"{"to":"human","act":"ask","subject":"Brand palette","body":"Dark silicon or crisp white?","options":[{"label":"Dark silicon"},"Crisp white"]}"#,
    )
    .unwrap();
    std::fs::write(
        god_outbox.join("inform-1.json"),
        r#"{"to":"human","act":"inform","subject":"FYI","body":"Progress note only"}"#,
    )
    .unwrap();

    crate::hive_poller::process_outboxes_tick(&state);

    let tasks = state.hive.lock().tasks();
    let list = tasks["tasks"].as_array().unwrap();
    assert_eq!(list.len(), 1, "only ask/propose should create Ask me cards, not inform");
    let card = &list[0];
    let card_id = card["id"].as_str().unwrap().to_string();
    assert_eq!(card["status"], "blocked");
    assert_eq!(card["assignee"], "god");
    let qa = card["humanQA"].as_array().unwrap();
    assert_eq!(qa.len(), 1);
    assert_eq!(qa[0]["from"], "god");
    assert_eq!(qa[0]["q"], "Brand palette\nDark silicon or crisp white?");
    assert_eq!(qa[0]["options"][0]["label"], "Dark silicon");
    assert_eq!(qa[0]["options"][1]["label"], "Crisp white");
    assert_eq!(
        state.supervisor.lock().agent_state("god").unwrap().fsm,
        md_core::domain::AgentFsmState::WaitingHuman
    );

    // Answering directly on disk reconciles WaitingHuman back to Ready on next poll tick.
    let mut updated_qa = qa.clone();
    updated_qa[0]["a"] = serde_json::json!("Dark silicon");
    let mut patch = serde_json::Map::new();
    patch.insert("humanQA".to_string(), Value::Array(updated_qa));
    patch.insert("status".to_string(), Value::String("doing".to_string()));
    assert!(state.hive.lock().patch_task(&card_id, &patch).unwrap());
    crate::hive_poller::reconcile_human_qa_states(&state);
    assert_eq!(
        state.supervisor.lock().agent_state("god").unwrap().fsm,
        md_core::domain::AgentFsmState::Ready
    );

    std::fs::remove_dir_all(&tmp).ok();
}

#[tokio::test]
async fn hive_patch_task_routes_human_qa_to_asker_and_never_enqueues_human() {
    use axum::{body::Body, http::Request};
    use tower::ServiceExt;

    let (tmp, _home, state) = hive_test_state("qa-routing");
    let app = hive_router().with_state(state.clone());

    // Case 1: assignee is "human", question asked by "god".
    state
        .hive
        .lock()
        .add_task(serde_json::json!({
            "id": "t-human-assignee",
            "title": "Persist designer cwd",
            "status": "blocked",
            "assignee": "human",
            "humanQA": [{
                "q": "Should I set folder in app UI?",
                "askedAt": "2026-12-04T11:38:00Z",
                "from": "god",
                "options": [{ "label": "Yes" }]
            }]
        }))
        .unwrap();
    state
        .supervisor
        .lock()
        .note_waiting_human("god", "Should I set folder in app UI?", md_core::time::now_ms());

    let res1 = app
        .clone()
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/hive/tasks/t-human-assignee")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "status": "todo",
                        "humanQA": [{
                            "q": "Should I set folder in app UI?",
                            "askedAt": "2026-12-04T11:38:00Z",
                            "from": "god",
                            "options": [{ "label": "Yes" }],
                            "chosen": [0],
                            "a": "sure do it",
                            "answeredAt": "2026-12-04T11:40:00Z"
                        }]
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(res1.status(), axum::http::StatusCode::OK);

    assert!(
        state.hive.lock().inbox("human").is_empty(),
        "must never deliver [humanQA answered] mail to human inbox"
    );
    assert!(
        state.db.lock().list_outbound(Some("human"), false).unwrap().is_empty(),
        "must never enqueue inbox_wake for human"
    );
    let god_mail = state.hive.lock().inbox("god");
    assert_eq!(god_mail.len(), 1);
    let body = god_mail[0]["body"].as_str().unwrap();
    assert!(body.contains("A: sure do it"), "woken asker mail must include answer text: {body}");
    assert!(body.contains("CHOSE: #0 \"Yes\""), "woken asker mail must include chosen label: {body}");
    assert_eq!(
        state.supervisor.lock().agent_state("god").unwrap().fsm,
        md_core::domain::AgentFsmState::Ready
    );

    // Case 2: card assigned to "designer", but question asked by "god".
    state
        .hive
        .lock()
        .add_task(serde_json::json!({
            "id": "t-delegated-qa",
            "title": "Brand kit question",
            "status": "blocked",
            "assignee": "designer",
            "humanQA": [{
                "q": "Use wordmark only?",
                "askedAt": "2026-12-04T11:32:00Z",
                "from": "god"
            }]
        }))
        .unwrap();
    let res2 = app
        .oneshot(
            Request::builder()
                .method("PATCH")
                .uri("/api/v1/hive/tasks/t-delegated-qa")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({
                        "status": "todo",
                        "humanQA": [{
                            "q": "Use wordmark only?",
                            "askedAt": "2026-12-04T11:32:00Z",
                            "from": "god",
                            "a": "Use Kuku Inc. as text",
                            "answeredAt": "2026-12-04T11:33:00Z"
                        }]
                    })
                    .to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(res2.status(), axum::http::StatusCode::OK);
    assert!(
        state.hive.lock().inbox("designer").is_empty(),
        "must not wake assignee with empty stub when asker (god) owns the question"
    );
    assert_eq!(state.hive.lock().inbox("god").len(), 2);

    std::fs::remove_dir_all(&tmp).ok();
}

#[tokio::test]
async fn rename_agent_returns_new_name_and_updates_registry_and_roster() {
    use axum::{body::Body, http::Request};
    use tower::ServiceExt;

    let (tmp, home_dir, state) = hive_test_state("rename-agent");
    let agent = serde_json::json!({
        "id": "designer-1",
        "name": "Brand Designer",
        "provider": "opencode",
        "cwd": home_dir.join("hive/projects/agents/designer-1")
    });
    state
        .hive
        .lock()
        .sync_roster(std::slice::from_ref(&agent), &[])
        .unwrap();
    let snap = md_hive::roster::RosterSnapshot {
        version: 1,
        saved_at: None,
        selected_id: None,
        agents: vec![agent],
        archived: Vec::new(),
        restorable: Vec::new(),
        queues: Default::default(),
    };
    assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);

    let app = hive_router().with_state(state.clone());
    let res = app
        .oneshot(
            Request::builder()
                .method("POST")
                .uri("/api/v1/hive/agent/rename")
                .header("content-type", "application/json")
                .body(Body::from(
                    serde_json::json!({ "id": "designer-1", "value": "  Kelly  " }).to_string(),
                ))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(res.status(), axum::http::StatusCode::OK);
    let bytes = axum::body::to_bytes(res.into_body(), 1024 * 64)
        .await
        .unwrap();
    let body: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
    assert_eq!(body["ok"], serde_json::json!(true));
    assert_eq!(body["name"], serde_json::json!("Kelly"));

    let reg = state.hive.lock().registry();
    assert_eq!(reg["agents"]["designer-1"]["name"], serde_json::json!("Kelly"));
    let updated_roster = state.roster.lock().read(Some(&home_dir)).unwrap();
    assert_eq!(updated_roster.agents[0]["name"], serde_json::json!("Kelly"));

    std::fs::remove_dir_all(&tmp).ok();
}

#[cfg(unix)]
#[tokio::test]
async fn interrupted_temp_handoff_keeps_the_task_and_quiet_turns_keep_their_owner() {
    use std::os::unix::fs::PermissionsExt;

    let (tmp, home, mut state) = hive_test_state("temp-handoff");
    state.config.lock().update(serde_json::json!({
        "godProvider": "opencode", "orchestratorMaySpawn": true, "maxConcurrentWorkers": 1,
    })).unwrap();
    let fixture = tmp.join("qa-fixture.sh");
    std::fs::write(&fixture, "#!/bin/sh\nexec sleep 60\n").unwrap();
    std::fs::set_permissions(&fixture, std::fs::Permissions::from_mode(0o700)).unwrap();
    state.temp_launch_commands.push(fixture.to_string_lossy().into_owned());
    let root = state.hive.lock().ensure_hive().unwrap();
    let requests = root.join("spawn-requests");
    std::fs::create_dir_all(&requests).unwrap();
    let cwd = home.join("hive/projects/handoff");
    std::fs::create_dir_all(&cwd).unwrap();
    state.hive.lock().add_task(serde_json::json!({"id":"QA","title":"Check the logos","status":"todo"})).unwrap();
    let file = |name: &str, owner: Option<&str>, model: &str| {
        let mut req = serde_json::json!({
            "name": name, "objective": "Verify the measurements", "provider": "opencode",
            "command": fixture, "cwd": cwd, "isolate": false, "taskId": "QA", "model": model,
        });
        if let Some(owner) = owner {
            req["replaceWorkerId"] = serde_json::json!(owner);
        }
        std::fs::write(requests.join(format!("{name}.json")), req.to_string()).unwrap();
    };
    file("first", None, "local/small");
    process_spawn_requests(&state);
    let original = state.workers.lock().first().unwrap().clone();
    let now = now_ms();
    let at = now.saturating_sub(600_000);
    state.hooks.proof.lock().note(Some("worker-first"), "UserPromptSubmit", None, None, None, at);
    let ledger = state.hive.lock().tasks();
    let cards = ledger["tasks"].as_array().unwrap();
    assert_eq!(crate::worker_lifecycle::worker_activity(&state, &original, cards, now), ("working", Some(at)));

    file("early", Some("worker-first"), "evren/strong");
    process_spawn_requests(&state);
    assert!(requests.join(".failed/early.json").is_file());
    assert_eq!(state.workers.lock()[0].worker_id, "worker-first");

    state.db.lock().set_kv("opencode.interrupted:QA:worker-first", &serde_json::json!({
        "restoredAtMs": now, "session": "ses-old",
    })).unwrap();
    assert_eq!(crate::worker_lifecycle::worker_activity(&state, &original, cards, now).0, "needs_recovery");
    state.config.lock().update(serde_json::json!({"maxConcurrentWorkers": 2})).unwrap();
    file("unlinked", None, "evren/strong");
    let path = requests.join("unlinked.json");
    let mut unlinked: Value = serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
    unlinked.as_object_mut().unwrap().remove("taskId");
    std::fs::write(&path, unlinked.to_string()).unwrap();
    process_spawn_requests(&state);
    let rejection = std::fs::read_to_string(requests.join(".failed/unlinked.json")).unwrap();
    assert!(rejection.contains("Link the existing task"));
    state.config.lock().update(serde_json::json!({"maxConcurrentWorkers": 1})).unwrap();

    file("second", Some("worker-first"), "evren/strong");
    process_spawn_requests(&state);

    let workers = state.workers.lock().clone();
    assert_eq!(workers.len(), 1);
    assert_eq!(workers[0].worker_id, "worker-second");
    assert_eq!(workers[0].model.as_deref(), Some("evren/strong"));
    assert!(state.pty.info("pty-worker-first").is_none());
    let ledger = state.hive.lock().tasks();
    let cards = ledger["tasks"].as_array().unwrap();
    assert_eq!(cards.len(), 1);
    assert_eq!(cards[0]["id"], "QA");
    assert_eq!(cards[0]["assignee"], "worker-second");
    assert_eq!(cards[0]["status"], "doing");
    state.pty.kill_all();
    let _ = std::fs::remove_dir_all(tmp);
}
