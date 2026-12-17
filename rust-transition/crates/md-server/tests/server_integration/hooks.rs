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
