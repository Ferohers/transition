use super::*;

#[test]
fn only_open_questions_block_and_name_their_task() {
    let tasks = vec![json!({
        "id": "t1", "title": "Ship", "assignee": "dev",
        "humanQA": [ { "q": "Which logo?", "from": "pam" }, { "q": "old", "a": "done" } ]
    })];
    let b = from_questions(&tasks);
    assert_eq!(b.len(), 1);
    assert_eq!(b[0].id, "qa:t1:0");
    assert_eq!(b[0].agent_id.as_deref(), Some("pam"));
    assert_eq!(b[0].resolve["taskId"], "t1");
}

#[test]
fn provider_sign_in_blocker_surfaces_and_payload_is_minimal() {
    let st = md_hive::supervisor::AgentRuntimeState {
        agent_id: "pam".into(),
        fsm: AgentFsmState::WaitingHuman,
        provider: Some("antigravity".into()),
        last_hook_at_ms: 0,
        last_hook_event: None,
        active_tool: None,
        quota_reason: None,
        quota_reset_at: None,
        breaker_reason: None,
        crash_reason: None,
        sign_in_reason: Some("Antigravity session expired. Sign in to continue.".into()),
        updated_at_ms: 42,
    };
    let list = from_agents(&[st]);
    assert_eq!(list.len(), 1);
    assert_eq!(list[0].kind, "provider-sign-in");
    assert_eq!(list[0].resolve["type"], "sign-in");
    let payload = ask_me_payload(&list[0], Some("https://office.example.com"), 99);
    assert_eq!(payload["event"], "ask_me");
    assert_eq!(payload["kind"], "provider-sign-in");
    assert_eq!(payload["openUrl"], "https://office.example.com");
    assert!(payload.get("secret").is_none());
}

#[test]
fn webhook_url_rejects_non_http_schemes() {
    assert!(validate_webhook_url("https://muse.example/hook").is_ok());
    assert!(validate_webhook_url("http://127.0.0.1:9999/hook").is_ok());
    assert!(validate_webhook_url("http://169.254.169.254/latest/meta-data/").is_err());
    assert!(validate_webhook_url("http://metadata.google.internal/").is_err());
    assert!(validate_webhook_url("file:///etc/passwd").is_err());
    assert!(validate_webhook_url("javascript:alert(1)").is_err());
}

#[tokio::test]
async fn muse_ai_answer_endpoint_enforces_gates_and_wakes_blocked_task_once() {
    use axum::{body::Body, http::Request};
    use tower::ServiceExt;

    const FEED: &str = "/api/v1/ask-me/feed";
    const ANSWER: &str = "/api/v1/ask-me/feed/answer";
    const SETTINGS: &str = "/api/v1/diagnostics/ask-me-feed";
    let (root, _, state) = crate::routes_hive::tests::hive_test_state("muse-answer");
    state.sync_hive_home();
    state
        .hive
        .lock()
        .add_task(json!({
            "id": "MD-7", "status": "blocked", "assignee": "coder",
            "humanQA": [{ "q": "Ship dark mode?", "from": "coder" }]
        }))
        .unwrap();

    // Exercise the same middleware, token issuance and task mutation as the public feed.
    let app = crate::build_router(state.clone());
    let call =
        async |path: &str, token: Option<&str>, body: Option<Value>, expected: StatusCode| {
            let mut request = Request::builder().uri(path);
            if let Some(token) = token {
                request = request.header(header::AUTHORIZATION, format!("Bearer {token}"));
            }
            let request = match body {
                Some(body) => request
                    .method("POST")
                    .header(header::CONTENT_TYPE, "application/json")
                    .body(Body::from(body.to_string())),
                None => request.body(Body::empty()),
            }
            .unwrap();
            let response = app.clone().oneshot(request).await.unwrap();
            assert_eq!(response.status(), expected, "{path}");
            if !expected.is_success() {
                return Value::Null;
            }
            assert_eq!(response.headers()[header::CACHE_CONTROL], "no-store");
            let bytes = axum::body::to_bytes(response.into_body(), 1024 * 1024)
                .await
                .unwrap();
            serde_json::from_slice::<Value>(&bytes).unwrap()
        };
    let answer = async |token: &str, expected| {
        let body = json!({"taskId": "MD-7", "answer": "Yes, ship it"});
        call(ANSWER, Some(token), Some(body), expected).await
    };
    let configure = async |body| call(SETTINGS, None, Some(body), StatusCode::OK).await;
    call(FEED, None, None, StatusCode::NOT_FOUND).await;
    answer("wrong", StatusCode::NOT_FOUND).await;
    let settings = configure(json!({"enabled": true})).await;
    assert_eq!(settings["ok"], true);
    let token = settings["token"].as_str().unwrap();
    assert!(token.starts_with("md_askme_"));
    call(FEED, Some("wrong"), None, StatusCode::UNAUTHORIZED).await;
    call(
        FEED,
        Some(token),
        Some(json!({})),
        StatusCode::METHOD_NOT_ALLOWED,
    )
    .await;
    let feed = call(FEED, Some(token), None, StatusCode::OK).await;
    assert_eq!(feed["readOnly"], true);
    assert_eq!(feed["count"], 1);
    assert_eq!(feed["items"][0]["taskId"], "MD-7");
    answer(token, StatusCode::FORBIDDEN).await;

    let enabled = configure(json!({"enabled": true, "allowAnswers": true})).await;
    assert_eq!(enabled["allowAnswers"], true);
    assert!(enabled["token"].is_null());
    answer("wrong", StatusCode::UNAUTHORIZED).await;
    let queued = || {
        state
            .db
            .lock()
            .list_outbound(Some("coder"), false)
            .unwrap()
            .len()
    };
    assert_eq!(queued(), 0);
    let receipt = answer(token, StatusCode::OK).await;
    assert_eq!(receipt["ok"], true);
    assert_eq!(queued(), 1);
    answer(token, StatusCode::CONFLICT).await;
    assert_eq!(
        queued(),
        1,
        "replaying the answer must not queue another wake"
    );
    let task = &state.hive.lock().tasks()["tasks"][0];
    assert_eq!(task["status"], "todo");
    assert_eq!(task["humanQA"][0]["a"], "Yes, ship it");
    assert_eq!(task["humanQA"][0]["answeredBy"], "muse-ai");
    assert_eq!(
        call(FEED, Some(token), None, StatusCode::OK).await["count"],
        0
    );
    state.delivery.clear_all();
    std::fs::remove_dir_all(&root).unwrap();
}

#[test]
fn done_or_cancelled_tasks_do_not_surface_open_human_qa_blockers() {
    let tasks = vec![
        json!({
            "id": "HAR-1",
            "title": "Brand kit",
            "status": "done",
            "assignee": "god",
            "humanQA": [{ "from": "god", "q": "Drop brand kit?" }]
        }),
        json!({
            "id": "HAR-2",
            "title": "Cancelled item",
            "status": "cancelled",
            "assignee": "god",
            "humanQA": [{ "from": "god", "q": "Still needed?" }]
        }),
        json!({
            "id": "HAR-3",
            "title": "Active question",
            "status": "blocked",
            "assignee": "phyllis",
            "humanQA": [{ "from": "phyllis", "q": "Which colour?" }]
        }),
    ];
    let blockers = from_questions(&tasks);
    assert_eq!(blockers.len(), 1);
    assert_eq!(blockers[0].id, "qa:HAR-3:0");
    assert_eq!(blockers[0].task_id.as_deref(), Some("HAR-3"));
}

#[test]
fn inactive_preserved_temp_does_not_emit_ghost_quota_blocker() {
    let (tmp, _home, state) =
        crate::routes_hive::tests::hive_test_state("inactive-temp-quota-blocker");
    state.hive.lock().ensure_hive().unwrap();
    let mut entry = serde_json::Map::new();
    entry.insert("id".into(), json!("worker-stale-research"));
    entry.insert("name".into(), json!("Stale research temp"));
    entry.insert("isTemp".into(), json!(true));
    entry.insert("status".into(), json!("idle"));
    state
        .hive
        .lock()
        .register_worker("worker-stale-research", entry)
        .unwrap();
    // Mark worker-stale-research as QuotaPaused in supervisor, with NO live PTY and NO state.workers entry.
    state.supervisor.lock().note_quota_exhausted(
        "worker-stale-research",
        "Free usage limit reached",
        None,
        now_ms(),
    );
    let (blockers, _) = collect(&state);
    assert!(
        !blockers
            .iter()
            .any(|b| b.id == "quota:worker-stale-research"),
        "inactive/preserved temp without a live PTY or worker record must not emit a ghost quota blocker"
    );
    // Once registered as a live worker, the quota blocker SHOULD surface.
    state.workers.lock().push(crate::state::WorkerRecord {
        worker_id: "worker-stale-research".into(),
        req_id: "req-1".into(),
        pty_id: "pty-worker-stale-research".into(),
        name: "Stale research temp".into(),
        job: "temp".into(),
        cwd: tmp.to_string_lossy().into_owned(),
        base_branch: "main".into(),
        provider: "opencode".into(),
        model: None,
        command: "opencode --auto".into(),
        started_at: now_ms(),
        token_cap: None,
        has_slack: false,
        releasing: false,
        worktree: None,
        effort: None,
        requested_by: "god".into(),
        clone_of: None,
        template_applied: false,
        peak_tokens: 0,
        shortcut_id: None,
        max_tool_calls: None,
        tool_calls_used: 0,
    });
    let (blockers_live, _) = collect(&state);
    assert!(
        blockers_live
            .iter()
            .any(|b| b.id == "quota:worker-stale-research"),
        "active temp with QuotaPaused must surface its quota blocker"
    );
    let _ = std::fs::remove_dir_all(&tmp);
}
