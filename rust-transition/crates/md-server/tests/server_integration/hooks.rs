use super::{TestOffice, emitted};
use axum::{
    body::Body,
    http::{Request, StatusCode, header::AUTHORIZATION},
};
use serde_json::{Value, json};

fn authorized(mut request: Request<Body>) -> Request<Body> {
    request
        .headers_mut()
        .insert(AUTHORIZATION, "Bearer test-hook-token".parse().unwrap());
    request
}

#[tokio::test]
async fn skill_history_records_only_provider_reports_and_keeps_recent_calls() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let root = state.harness_home().unwrap();
    for agent in ["researcher", "designer"] {
        std::fs::create_dir_all(root.join("hive/agents").join(agent)).unwrap();
    }
    let report_skill = async |uri: &str, auth: &str, id: usize, expected: StatusCode| {
        let mut req = TestOffice::json_request(
            "POST",
            uri,
            json!({
                "hook_event_name":"SkillLoaded","agent_id":"designer",
                "skill_id": if id == 21 {"signup"} else {"customer-research"},
                "session_id":"ses_research","tool_use_id":format!("call_{id}")
            }),
        );
        req.headers_mut()
            .insert(AUTHORIZATION, auth.parse().unwrap());
        office.response(req, expected).await;
    };
    let read_history = async |id: &str| {
        office
            .get(&format!("/api/v1/agents/{id}/skill-history"))
            .await
            .as_array()
            .unwrap()
            .clone()
    };
    let hook = "/hook/researcher?format=opencode";
    let auth = "Bearer test-hook-token";
    report_skill(hook, "Bearer invalid", 0, StatusCode::UNAUTHORIZED).await;
    report_skill("/hook/researcher?format=agy", auth, 0, StatusCode::OK).await;
    assert!(read_history("researcher").await.is_empty());

    let mut events = state.events_tx.subscribe();
    for id in 0..22 {
        report_skill(hook, auth, id, StatusCode::OK).await;
        let recorded = emitted(&mut events, "agent:skillHistoryChanged");
        assert_eq!(recorded.len(), 1, "skill report {id}");
        assert_eq!(recorded[0]["agentId"], "researcher");
    }
    report_skill(hook, auth, 21, StatusCode::OK).await;
    assert!(emitted(&mut events, "agent:skillHistoryChanged").is_empty());
    let history = read_history("researcher").await;
    assert_eq!(history.len(), 20);
    assert_eq!(history[0]["skillId"], "signup");
    assert_eq!(history[0]["sessionId"], "ses_research");
    assert_eq!(history[0]["toolUseId"], "call_21");
    assert_eq!(history[19]["toolUseId"], "call_2");
    assert!(read_history("designer").await.is_empty());
    let office_skill =
        root.join("hive/agents/designer/agy-skill-workspace/.agents/skills/hallmark/SKILL.md");
    std::fs::create_dir_all(office_skill.parent().unwrap()).unwrap();
    std::fs::write(&office_skill, "fixture skill").unwrap();
    let agy_report = json!({
        "hookEventName": "PostToolUse", "conversationId": "agy-session",
        "error": "", "result": "fixture skill", "agent_id": "researcher",
        "toolCall": { "name": "read_file", "id": "call_agy", "args": { "Path": office_skill } },
    });
    for expected in [1, 0] {
        office
            .response(
                authorized(TestOffice::json_request(
                    "POST",
                    "/hook/designer?format=agy",
                    &agy_report,
                )),
                StatusCode::OK,
            )
            .await;
        let recorded = emitted(&mut events, "agent:skillHistoryChanged");
        assert_eq!(recorded.len(), expected, "repeated Antigravity tool call");
        if let Some(event) = recorded.first() {
            assert_eq!(event["agentId"], "designer");
        }
    }
    let agy_history = read_history("designer").await;
    assert_eq!(agy_history.len(), 1);
    assert_eq!(agy_history[0]["skillId"], "hallmark");
    assert_eq!(read_history("researcher").await[0]["skillId"], "signup");

    office
        .response(
            Request::get("/api/v1/agents/missing/skill-history")
                .body(Body::empty())
                .unwrap(),
            StatusCode::NOT_FOUND,
        )
        .await;
}

#[tokio::test]
async fn assigned_task_needs_project_write_scope_for_both_hook_protocols() {
    for format in ["opencode", "agy"] {
        let office = TestOffice::with_home();
        let state = &office.state;
        let projects = state.harness_home().unwrap().join("hive/projects");
        for name in ["design", "other"] {
            std::fs::create_dir_all(projects.join(name)).unwrap();
        }
        let projects = projects.canonicalize().unwrap();
        let project = projects.join("design");
        let target = project.join("brief.md");
        state
            .hive
            .lock()
            .add_task(json!({
                "id":"brief", "status":"doing", "assignee":"designer",
                "cwd":project, "expectedArtifacts":["brief.md"]
            }))
            .unwrap();

        let check_write = async |token: &str, path: &std::path::Path, allowed: bool| {
            let payload = if format == "agy" {
                json!({"toolCall":{"name":"write_file","args":{"path":path,"content":"draft"}}})
            } else {
                json!({"hook_event_name":"PreToolUse","tool_name":"write",
                    "tool_input":{"filePath":path,"content":"draft"}})
            };
            let mut req = TestOffice::json_request(
                "POST",
                &format!("/hook/designer?event=PreToolUse&format={format}"),
                payload,
            );
            req.headers_mut()
                .insert(AUTHORIZATION, format!("Bearer {token}").parse().unwrap());
            let reply = office.request(req, StatusCode::OK).await;
            if allowed {
                if format == "agy" {
                    assert_eq!(reply["decision"], "allow");
                } else {
                    assert_eq!(reply, json!({}));
                }
                return;
            }
            let (decision, reason) = if format == "agy" {
                (&reply["decision"], &reply["reason"])
            } else {
                let output = &reply["hookSpecificOutput"];
                (
                    &output["permissionDecision"],
                    &output["permissionDecisionReason"],
                )
            };
            assert_eq!(decision, "deny", "{format} {path:?}");
            assert!(reason.as_str().unwrap().contains("assigned project"));
        };

        // The card describes the work. Only the worker's session grants write access.
        let unscoped = state.hooks.issue_agent_token("designer", None);
        check_write(&unscoped, &target, false).await;
        let scoped = state.hooks.issue_agent_token("designer", Some(project));
        check_write(&scoped, &target, true).await;
        check_write(&scoped, &projects.join("other/brief.md"), false).await;
    }
}

#[tokio::test]
async fn reported_write_failure_preserves_draft_and_alerts_orchestrator() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let project = state.harness_home().unwrap().join("hive/projects/design");
    std::fs::create_dir_all(&project).unwrap();
    let draft = project.join("brief.md");
    std::fs::write(&draft, "partial draft").unwrap();
    for (id, agent) in [("brief", "designer"), ("review", "editor")] {
        state
            .hive
            .lock()
            .add_task(json!({
                "id":id, "status":"doing", "assignee":agent, "cwd":project
            }))
            .unwrap();
    }
    let token = state
        .hooks
        .issue_agent_token("designer", Some(project.canonicalize().unwrap()));
    let error = "EACCES: permission denied, open 'brief.md'";
    let mut req = TestOffice::json_request(
        "POST",
        "/hook/designer?format=opencode",
        json!({"hook_event_name":"StopFailure", "error":error}),
    );
    req.headers_mut()
        .insert(AUTHORIZATION, format!("Bearer {token}").parse().unwrap());
    office.request(req, StatusCode::OK).await;

    let ledger = state.hive.lock().tasks();
    let tasks = ledger["tasks"].as_array().unwrap();
    let card = |id: &str| tasks.iter().find(|t| t["id"] == id).unwrap();
    assert_eq!(card("brief")["status"], "blocked");
    assert_eq!(card("brief")["lastProviderError"], error);
    assert_eq!(card("review")["status"], "doing");
    assert_eq!(std::fs::read_to_string(draft).unwrap(), "partial draft");
    assert!(state.hive.lock().inbox("god").iter().any(|message| {
        message["body"]
            .as_str()
            .is_some_and(|body| body.contains(error))
    }));
}

#[tokio::test]
async fn orchestrator_mcp_is_blocked_for_both_hook_protocols() {
    let office = TestOffice::new();
    let state = &office.state;
    let call = async |path: &str, payload: Value| {
        office
            .request(
                authorized(TestOffice::json_request("POST", path, payload)),
                StatusCode::OK,
            )
            .await
    };
    let open_code = call(
        "/hook/god",
        json!({
            "hook_event_name": "PreToolUse",
            "tool_name": "mcp__canva__create",
        }),
    )
    .await;
    assert_eq!(
        open_code["hookSpecificOutput"]["permissionDecision"],
        "deny"
    );
    for (agent, tool, expected) in [
        ("god", "mcp__canva__create", "deny"),
        ("god", "read_mcp_resource", "deny"),
        ("god", "read_file", "allow"),
        ("designer", "mcp__canva__create", "allow"),
    ] {
        let reply = call(
            &format!("/hook/{agent}?event=PreToolUse&format=agy"),
            json!({ "toolCall": { "name": tool, "args": {} } }),
        )
        .await;
        assert_eq!(reply["decision"], expected);
    }
    assert!(state.supervisor.lock().agent_states().iter().all(|agent| {
        agent.agent_id != "god" || agent.active_tool.as_ref().is_none_or(|tool| !tool.is_mcp)
    }));
}

#[tokio::test]
async fn worker_tools_redirect_shared_browser_reads_to_managed_downloads() {
    let office = TestOffice::new();
    for (tool, input, expected) in [
        (
            "read_file",
            json!({"path":"/data/browser-runtime/operator/operator/downloads/a.jpg"}),
            "deny",
        ),
        (
            "run_command",
            json!({"command":"cp /data/browser-runtime/operator/operator/downloads/a.jpg ."}),
            "deny",
        ),
        (
            "run_command",
            json!({"command":"md-server browse click e96 && ls /data/browser-runtime/operator/operator/downloads/"}),
            "deny",
        ),
        (
            "run_command",
            json!({"command":"md-server browse download e96 cover.png"}),
            "allow",
        ),
        (
            "run_command",
            json!({"command":"$MD_BROWSER_CLI browse download @e3 a.jpg"}),
            "allow",
        ),
        ("read_file", json!({"path":"$AGENT_DIR/tmp/a.jpg"}), "allow"),
    ] {
        let reply = office
            .request(
                authorized(TestOffice::json_request(
                    "POST",
                    "/hook/designer?event=PreToolUse&format=agy",
                    json!({"toolCall":{"name":tool,"args":input}}),
                )),
                StatusCode::OK,
            )
            .await;
        assert_eq!(reply["decision"], expected, "{tool} {reply}");
        if expected == "deny" {
            let reason = reply["reason"].as_str().unwrap();
            assert!(reason.contains("private operator browser directory"));
            assert!(reason.contains("browse download"));
            assert!(reason.contains("Save") && reason.contains("$AGENT_DIR/tmp"));
        }
    }
}

#[tokio::test]
async fn open_code_approval_releases_only_the_held_call() {
    let office = TestOffice::new();
    let post_hook = async |path: &str, payload: Value| {
        office
            .request(
                authorized(TestOffice::json_request("POST", path, payload)),
                StatusCode::OK,
            )
            .await
    };
    let status = async |path: &str| {
        office
            .request(
                authorized(Request::get(path).body(Body::empty()).unwrap()),
                StatusCode::OK,
            )
            .await
    };
    let mode = async |mode: &str| {
        office
            .send(
                "POST",
                "/api/v1/control/tool-mode",
                json!({"agentId":"god","tool":"shell","mode":mode}),
            )
            .await
    };
    let tool = |command| {
        json!({
            "hook_event_name": "PreToolUse", "tool_name":"bash",
            "tool_approval_version":1, "tool_input":{"command":command}
        })
    };

    assert_eq!(mode("ask").await["ok"], false);
    post_hook(
        "/hook/god",
        json!({"hook_event_name":"ToolControlsReady","tool_approval_version":1}),
    )
    .await;
    assert_eq!(mode("ask").await["ok"], true);
    let first = post_hook("/hook/god", tool("printf first")).await;
    let second = post_hook("/hook/god", tool("printf second")).await;
    let first = first["officeToolApproval"]["id"].as_str().unwrap();
    let second = second["officeToolApproval"]["id"].as_str().unwrap();
    assert_ne!(first, second);
    let delegated = post_hook("/hook/local-session", json!({
        "agent_id":"god", "hook_event_name":"PreToolUse",
        "tool_approval_version":1, "tool_name":"bash", "tool_input":{"command":"printf delegated"},
    })).await;
    let delegated_path = delegated["officeToolApproval"]["path"].as_str().unwrap();
    assert!(delegated_path.starts_with("/hook/god/tool-approvals/"));

    assert_eq!(status(delegated_path).await["state"], "pending");
    let poll = async |id: &str| status(&format!("/hook/god/tool-approvals/{id}")).await;
    let decide = async |agent: &str, id: &str, decision: &str| {
        office
            .send(
                "POST",
                &format!("/api/v1/control/{agent}/approvals/{id}"),
                json!({"decision":decision}),
            )
            .await
    };
    let unauthorized = Request::get(format!("/hook/god/tool-approvals/{first}"))
        .body(Body::empty())
        .unwrap();
    office
        .response(unauthorized, StatusCode::UNAUTHORIZED)
        .await;
    assert_eq!(poll(first).await["state"], "pending");
    assert_eq!(decide("jim", first, "once").await["ok"], false);
    let approved = decide("god", first, "once").await;
    assert_eq!(approved["ok"], true);
    assert!(
        approved["snapshot"]["toolApprovals"][0]["detail"]
            .as_str()
            .unwrap()
            .contains("printf second")
    );

    assert_eq!(decide("god", first, "once").await["ok"], false);
    assert_eq!(poll(first).await["state"], "once");
    assert_eq!(poll(first).await["state"], "closed");
    assert_eq!(poll(second).await["state"], "pending");
    assert_eq!(decide("god", second, "reject").await["ok"], true);
    assert_eq!(poll(second).await["state"], "reject");
    let third = post_hook("/hook/god", tool("printf third")).await;
    let third = third["officeToolApproval"]["id"].as_str().unwrap();
    assert_eq!(decide("god", third, "once").await["ok"], true);
    assert_eq!(mode("block").await["ok"], true);
    assert_eq!(poll(third).await["state"], "reject");
}

#[tokio::test]
async fn image_attempt_is_scoped_to_assignment_and_output() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let project = state.harness_home().unwrap().join("hive/projects/art");
    std::fs::create_dir_all(&project).unwrap();
    let project = project.canonicalize().unwrap();
    let token = state
        .hooks
        .issue_agent_token("artist", Some(project.clone()));
    let post = async |file: &str, action: &str, attempt: &str| {
        let mut req = TestOffice::json_request(
            "POST",
            "/hook/artist",
            json!({
                "hook_event_name":"OfficeImage","agent_id":"artist","output":project.join(file),
                "action":action,"attempt":attempt
            }),
        );
        req.headers_mut()
            .insert(AUTHORIZATION, format!("Bearer {token}").parse().unwrap());
        office.request(req, StatusCode::OK).await
    };
    state
        .hive
        .lock()
        .add_task(
            json!({"id":"design","status":"doing","assignee":"artist","cwd":project,
        "assignmentReceipt":"assignment-1","expectedArtifacts":["cover.png","second.png"]}),
        )
        .unwrap();
    let (first, other) = tokio::join!(
        post("cover.png", "start", ""),
        post("cover.png", "start", "")
    );
    assert_ne!(first["ok"], other["ok"]);
    let winner = if first["ok"] == true { first } else { other };
    let id = winner["attempt"].as_str().unwrap();
    // Reopen the ledger without the previous manager's in-memory state.
    let reopened = md_hive::manager::HiveManager::new(state.harness_home());
    *state.hive.lock() = reopened;
    assert_eq!(post("cover.png", "start", "").await["ok"], false);
    assert_eq!(post("cover.png", "retryable", "wrong").await["ok"], false);
    assert_eq!(post("cover.png", "retryable", id).await["ok"], true);
    let retry = post("cover.png", "start", "").await;
    let retry_id = retry["attempt"].as_str().unwrap();
    assert_ne!(retry_id, id);
    assert_eq!(post("cover.png", "publish", id).await["ok"], false);
    assert_eq!(post("cover.png", "publish", retry_id).await["ok"], true);
    assert_eq!(post("cover.png", "retryable", retry_id).await["ok"], false);
    assert_eq!(post("cover.png", "start", "").await["ok"], false);
    assert_eq!(post("undeclared.png", "start", "").await["ok"], false);
    assert_eq!(post("../other/cover.png", "start", "").await["ok"], false);
    state.control.lock().pause("artist", true);
    assert_eq!(post("second.png", "start", "").await["ok"], false);
    state.control.lock().pause("artist", false);
    let second = post("second.png", "start", "").await;
    assert_eq!(second["ok"], true);
    state
        .hive
        .lock()
        .patch_task("design", json!({"assignee":"editor"}).as_object().unwrap())
        .unwrap();
    assert_eq!(
        post("second.png", "publish", second["attempt"].as_str().unwrap()).await["ok"],
        false
    );
    state
        .hive
        .lock()
        .add_task(json!({"id":"unrelated","assignee":"artist","status":"doing","cwd":project}))
        .unwrap();
    assert_eq!(post("second.png", "start", "").await["ok"], false);
    state
        .hive
        .lock()
        .patch_task(
            "design",
            json!({"assignee":"artist","status":"done"})
                .as_object()
                .unwrap(),
        )
        .unwrap();
    assert_eq!(
        post("second.png", "publish", second["attempt"].as_str().unwrap()).await["ok"],
        false
    );
    assert_eq!(post("second.png", "start", "").await["ok"], false);
}

#[tokio::test]
async fn god_cannot_queue_a_second_brief_by_tool() {
    let office = TestOffice::with_home();
    office.state.hive.lock().add_task(json!({"id":"design","assignee":"artist","status":"doing","assignmentReceipt":"assignment-first"})).unwrap();
    let send = async |to: &str, act: &str| {
        let req = TestOffice::json_request(
            "POST",
            "/hook/god",
            json!({
                "hook_event_name":"PreToolUse","agent_id":"god","tool_name":"hive_send",
                "tool_input":{"to":to,"act":act,"work":"design","subject":"Full brief","body":"Draw again"}
            }),
        );
        office.request(authorized(req), StatusCode::OK).await
    };
    for status in ["doing", "done"] {
        office
            .state
            .hive
            .lock()
            .patch_task("design", json!({"status":status}).as_object().unwrap())
            .unwrap();
        let result = send("artist", "request").await;
        assert_eq!(
            result["hookSpecificOutput"]["permissionDecision"], "deny",
            "{result}"
        );
        assert_ne!(
            send("artist", "inform").await["hookSpecificOutput"]["permissionDecision"],
            "deny"
        );
        assert_ne!(
            send("other", "request").await["hookSpecificOutput"]["permissionDecision"],
            "deny"
        );
    }
}

#[cfg(unix)]
#[tokio::test]
async fn image_exporter_retries_only_a_confirmed_refusal_once() {
    use std::os::unix::fs::PermissionsExt;
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap().canonicalize().unwrap();
    let project = home.join("hive/projects/art");
    std::fs::create_dir_all(&project).unwrap();
    let token = state
        .hooks
        .issue_agent_token("artist", Some(project.clone()));
    state.hive.lock().add_task(json!({"id":"design","status":"doing","assignee":"artist","cwd":project,
        "assignmentReceipt":"assignment-1","expectedArtifacts":["cover.png","second.png","third.png"]})).unwrap();
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let url = format!("http://{}/hook/artist", listener.local_addr().unwrap());
    let app = office.app.clone();
    let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });

    // No real provider or image library is needed to exercise failure handling.
    std::fs::write(home.join("PIL.py"), "Image = ImageOps = None\n").unwrap();
    let fake = home.join("agy");
    std::fs::write(
        &fake,
        r#"#!/bin/sh
echo call >> "$HOME/calls"
printf '{"event":"result","result":{"status":"ERROR","error":"%s"}}\n' "$REFUSAL"
exit 1
"#,
    )
    .unwrap();
    std::fs::set_permissions(fake, std::fs::Permissions::from_mode(0o700)).unwrap();
    let run = async |file: &str, reason: &str| {
        let result = tokio::process::Command::new("python3")
            .env_clear()
            .env(
                "PATH",
                format!("{}:{}", home.display(), std::env::var("PATH").unwrap()),
            )
            .env("HOME", &home)
            .env("HIVE_ROOT", home.join("hive"))
            .env("AGENT_ID", "artist")
            .env("MD_HOOK_URL", &url)
            .env("MD_HOOK_TOKEN", &token)
            .env("MD_AGY_EFFORT", "cli-default")
            .env("PYTHONPATH", &home)
            .env("REFUSAL", reason)
            .args([
                "-B",
                concat!(
                    env!("CARGO_MANIFEST_DIR"),
                    "/../../resources/skills/agy-image-production/scripts/generate-image.py"
                ),
                "--prompt",
                "synthetic",
                "--aspect-ratio",
                "3:4",
                "--output",
            ])
            .arg(project.join(file))
            .output()
            .await
            .unwrap();
        assert!(!result.status.success());
        String::from_utf8(result.stderr).unwrap()
    };
    let calls = || {
        std::fs::read_to_string(home.join("calls"))
            .unwrap()
            .lines()
            .count()
    };
    let refusal = "503 service unavailable";
    let first = run("cover.png", refusal).await;
    assert!(first.contains("permits one retry"), "{first}");
    assert!(
        run("cover.png", refusal)
            .await
            .contains("already requested")
    );
    assert!(
        run("cover.png", refusal)
            .await
            .contains("already requested")
    );
    assert_eq!(calls(), 2);
    assert!(run("second.png", "429 quota").await.contains("429 quota"));
    assert!(
        run("second.png", refusal)
            .await
            .contains("already requested")
    );
    assert_eq!(calls(), 3);
    let (a, b) = tokio::join!(run("third.png", "unknown"), run("third.png", "unknown"));
    assert_ne!(
        a.contains("already requested"),
        b.contains("already requested")
    );
    assert_eq!(calls(), 4);
    std::fs::write(project.join("cover.png"), b"original").unwrap();
    assert!(run("cover.png", refusal).await.contains("already exists"));
    assert_eq!(
        std::fs::read(project.join("cover.png")).unwrap(),
        b"original"
    );
    assert_eq!(calls(), 4);
    server.abort();
}
