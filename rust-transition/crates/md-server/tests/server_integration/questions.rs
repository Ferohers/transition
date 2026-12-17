use super::{TestOffice, emitted};
use axum::http::{StatusCode, header::AUTHORIZATION};
use serde_json::json;

#[tokio::test]
async fn browser_can_resolve_concurrent_questions_without_overwriting_the_card() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let same_time = "2026-12-07T15:00:00Z";
    state
        .hive
        .lock()
        .add_task(json!({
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
        .add_task(json!({
            "id": "cancelled-qa", "status": "cancelled", "humanQA": [{ "q": "Cancelled?" }]
        }))
        .unwrap();
    let mut events = state.events_tx.subscribe();
    let mut changes = || emitted(&mut events, "hive:tasksChanged").len();
    let badge = "/api/v1/diagnostics/blockers";
    let resolve = "/api/v1/hive/tasks/specs/resolve-question";
    let answer = json!({
        "question": "Confirm?", "askedAt": same_time, "nth": 0,
        "resolution": { "action": "answer", "text": "Confirmed", "chosen": [1] }
    });
    let dismiss = json!({
        "question": "Confirm?", "askedAt": same_time, "nth": 1,
        "resolution": { "action": "dismiss", "reason": "Duplicate" }
    });
    assert_eq!(office.get(badge).await["count"], 3);
    let (first, second) = tokio::join!(
        office.send("POST", resolve, &answer),
        office.send("POST", resolve, dismiss)
    );
    assert_eq!(first["ok"], true);
    assert_eq!(second["ok"], true);
    assert_eq!(changes(), 2, "one change per resolution");
    assert_eq!(office.get(badge).await["count"], 1);
    let load_card = async || {
        let ledger = office.get("/api/v1/hive/tasks").await;
        ledger["tasks"]
            .as_array()
            .unwrap()
            .iter()
            .find(|t| t["id"] == "browser-qa")
            .expect("browser-qa still exists")
            .clone()
    };
    let card = load_card().await;
    assert_eq!(card["status"], "blocked");
    assert_eq!(card["humanQA"][0]["a"], "Confirmed");
    assert_eq!(card["humanQA"][0]["chosen"], json!([1]));
    assert_eq!(card["humanQA"][0]["metadata"], "kept");
    assert_eq!(card["humanQA"][1]["dismissReason"], "Duplicate");
    assert_eq!(office.send("POST", resolve, answer).await["error"], "gone");
    let closed = office
        .send(
            "POST",
            "/api/v1/hive/tasks/cancelled-qa/resolve-question",
            json!({"question": "Cancelled?", "resolution": {"action": "dismiss"}}),
        )
        .await;
    assert_eq!(closed["error"], "gone");
    let blank = TestOffice::json_request(
        "POST",
        resolve,
        json!({
            "question": "Last question?", "resolution": {"action": "answer", "text": "   "}
        }),
    );
    office.request(blank, StatusCode::BAD_REQUEST).await;
    assert_eq!(changes(), 0, "rejected answers leave the ledger untouched");

    // The operator answers the visible question while an authenticated agent adds another.
    let token = state.broker.lock().grant_capability("god", vec![], false);
    let mut ask = TestOffice::json_request(
        "POST",
        "/api/v1/hive/ask",
        json!({"taskId": "browser-qa", "question": "New question?"}),
    );
    ask.headers_mut()
        .insert(AUTHORIZATION, format!("Bearer {token}").parse().unwrap());
    let (last_on_screen, added) = tokio::join!(
        office.send(
            "POST",
            resolve,
            json!({
                "question": "Last question?", "resolution": {"action": "answer", "text": "Done"}
            })
        ),
        office.request(ask, StatusCode::OK)
    );
    assert_eq!(last_on_screen["ok"], true);
    assert_eq!(added["ok"], true);
    assert_eq!(changes(), 2, "both the answer and the new question publish");
    assert_eq!(office.get(badge).await["count"], 1);
    let updated = load_card().await;
    let qa = &updated["humanQA"];
    assert_eq!(qa[2]["a"], "Done");
    assert_eq!(qa[3]["q"], "New question?");
    let final_question = office.send("POST", resolve, json!({
        "question": "New question?", "askedAt": qa[3]["askedAt"], "resolution": {"action": "dismiss"}
    })).await;
    assert_eq!(final_question["remaining"], 0);
    assert_eq!(changes(), 1, "final dismissal");
    assert_eq!(office.get(badge).await["count"], 0);
    assert_eq!(load_card().await["status"], "todo");
}

#[tokio::test]
async fn browser_answer_preserves_non_question_holds_and_other_open_questions() {
    use md_core::domain::AgentFsmState;

    let office = TestOffice::with_home();
    let state = &office.state;
    for (id, asker) in [
        ("quota-qa", "quota-agent"),
        ("sign-in-qa", "sign-in-agent"),
        ("waiting-a", "waiting-agent"),
        ("waiting-b", "waiting-agent"),
    ] {
        state
            .hive
            .lock()
            .add_task(json!({
                "id": id, "status": "blocked", "assignee": "human",
                "humanQA": [{ "q": "Continue?", "from": asker }]
            }))
            .unwrap();
    }
    {
        let mut sup = state.supervisor.lock();
        sup.note_quota_exhausted("quota-agent", "provider quota", None, 1000);
        sup.note_waiting_human("quota-agent", "Continue?", 1001);
        sup.note_sign_in_required("sign-in-agent", Some("opencode"), "provider sign-in", 1002);
        sup.note_waiting_human("waiting-agent", "Continue?", 1003);
    }
    let resolve = async |id: &str| {
        office
            .send(
                "POST",
                &format!("/api/v1/hive/tasks/{id}/resolve-question"),
                json!({"question":"Continue?", "resolution":{"action":"answer","text":"Yes"}}),
            )
            .await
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
            sup.agent_state("sign-in-agent")
                .unwrap()
                .sign_in_reason
                .as_deref(),
            Some("provider sign-in")
        );
        assert_eq!(
            sup.agent_state("waiting-agent").unwrap().fsm,
            AgentFsmState::WaitingHuman
        );
    }
    for agent in ["quota-agent", "sign-in-agent", "waiting-agent"] {
        assert_eq!(state.hive.lock().inbox(agent).len(), 1);
        assert!(
            state
                .db
                .lock()
                .list_outbound(Some(agent), false)
                .unwrap()
                .is_empty()
        );
    }
    assert_eq!(resolve("waiting-b").await["resumed"], true);
    assert_eq!(
        state
            .supervisor
            .lock()
            .agent_state("waiting-agent")
            .unwrap()
            .fsm,
        AgentFsmState::Ready
    );
}

#[tokio::test]
async fn human_blockers_are_listed_without_a_browser_and_clear_when_answered() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    state.hive.lock().ensure_hive().unwrap();
    let tasks = |qa_answer: Option<&str>| {
        let mut q = json!({ "q": "Which logo should we use?", "from": "pam" });
        if let Some(a) = qa_answer {
            q["a"] = a.into();
        }
        json!({ "tasks": [
            { "id": "t-blocked", "title": "Launch page", "assignee": "pam", "status": "doing", "humanQA": [q] },
            { "id": "t-free", "title": "Write docs", "assignee": "jim", "status": "doing" }
        ]})
    };
    let write = |v: serde_json::Value| {
        std::fs::write(home.join("hive/tasks.json"), v.to_string()).unwrap();
    };
    write(tasks(None));
    let first = office
        .get("/api/v1/diagnostics/blockers?markSeen=true")
        .await;
    assert_eq!(first["count"], 1);
    let b = &first["blockers"][0];
    assert_eq!(b["kind"], "human-question");
    assert_eq!(b["taskId"], "t-blocked");
    assert_eq!(b["agentId"], "pam");
    assert_eq!(b["isNew"], true);
    assert!(b["resumesWhen"].as_str().unwrap().contains("woken"));

    // Already notified: a later login does not announce it again, but it is still listed.
    let again = office.get("/api/v1/diagnostics/blockers").await;
    assert_eq!(again["count"], 1);
    assert_eq!(again["blockers"][0]["isNew"], false);

    // Resolving it removes the blocker; the unrelated task was never listed as blocked.
    write(tasks(Some("Use the blue one")));
    assert_eq!(office.get("/api/v1/diagnostics/blockers").await["count"], 0);
}

#[tokio::test]
async fn provider_sign_in_blocker_clears_after_sign_in() {
    let office = TestOffice::with_home();
    let state = &office.state;
    state.supervisor.lock().note_sign_in_required(
        "pam",
        Some("antigravity"),
        "Antigravity requires sign-in before this agent can continue.",
        10_000,
    );
    let sign_in_block = office.get("/api/v1/diagnostics/blockers").await;
    assert_eq!(sign_in_block["count"], 1);
    assert_eq!(sign_in_block["blockers"][0]["kind"], "provider-sign-in");
    assert_eq!(sign_in_block["blockers"][0]["resolve"]["type"], "sign-in");
    let resumed = state
        .supervisor
        .lock()
        .clear_sign_in_for_provider("antigravity", 11_000);
    assert_eq!(resumed, vec!["pam".to_string()]);
    assert_eq!(office.get("/api/v1/diagnostics/blockers").await["count"], 0);
}

#[tokio::test]
async fn ask_me_webhook_rejects_invalid_urls_and_redacts_secrets() {
    let office = TestOffice::with_home();
    let path = "/api/v1/diagnostics/ask-me-webhook";
    let save = |url: &str| {
        office.send(
            "POST",
            path,
            json!({"enabled": true, "url": url, "secret": "fixture-secret"}),
        )
    };
    assert_eq!(save("file:///etc/passwd").await["ok"], false);
    let url = "https://muse.example/ask";
    let saved = save(url).await;
    assert_eq!(saved["ok"], true);
    assert_eq!(saved["hasSecret"], true);
    let public = office.get(path).await;
    assert_eq!(public["enabled"], true);
    assert_eq!(public["url"], url);
    assert_eq!(public["hasSecret"], true);
    assert!(public.get("secret").is_none());
    assert!(!public.to_string().contains("fixture-secret"));
}
