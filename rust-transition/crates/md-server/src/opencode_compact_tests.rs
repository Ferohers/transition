use super::*;
use axum::{Json, Router, routing::post};
use md_db::{EnqueueRequest, QueueItemKind};
use serde_json::{Value, json};

#[tokio::test]
async fn attached_compact_uses_one_session_receipt_and_never_types_into_the_pty() {
    check_compact("match", "delivered").await;
}

#[tokio::test]
async fn compact_never_switches_sessions_or_replays_unconfirmed_admissions() {
    for case in ["wrong-session", "wrong-id", "wrong-kind", "stale"] {
        check_compact(case, "uncertain").await;
    }
}

async fn check_compact(case: &'static str, expected: &str) {
    let (dir, home, state) = crate::routes_hive::tests::hive_test_state("native-compact");
    let pty = "pty-god";
    let (tx, mut rx) = tokio::sync::mpsc::unbounded_channel();
    let app = Router::new().route("/api/session/ses_test/compact", post(move |Json(body): Json<Value>| {
        tx.send(body.clone()).unwrap();
        async move {
            let mut receipt = json!({"sessionID":"ses_test","type":"compaction","delivery":"queue","id":body["id"]});
            match case {
                "wrong-session" => receipt["sessionID"] = json!("ses_other"),
                "wrong-id" => receipt["id"] = json!("msg_other"),
                "wrong-kind" => receipt["type"] = json!("user"),
                _ => {}
            }
            Json(json!({"data":receipt}))
        }
    }));
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let endpoint = format!("http://{}/", listener.local_addr().unwrap());
    let mock = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    assert!(state.pty.spawn(SpawnOptions {
        id: pty.into(), cwd: home.to_string_lossy().into_owned(), command: "/bin/sh".into(),
        args: vec!["-c".into(),"printf '├────┼────────────┤\n│ 9  │ result     │\n├────┼────────────┤\n┃\n┃\n┃\n┃ Build · model\n╹▀▀▀▀▀▀▀▀▀▀▀▀▀▀▀\n'; cat".into()],
        env: Default::default(), cols: Some(80), rows: Some(24), shell_script: None,
        provider: Some("opencode".into()), resume: None, hive: None,
    }).ok);
    tokio::time::timeout(Duration::from_secs(2), async {
        while !state.pty.tail(pty).contains("╹▀") {
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
    })
    .await
    .unwrap();
    let generation = state.pty.active_generation(pty).unwrap();
    state.delivery.native.services.lock().insert(
        pty.into(),
        Service {
            process: Command::new("/bin/sleep").arg("20").spawn().unwrap(),
            generation,
            inbox: SessionInbox::new(&endpoint, "fixture".into(), "ses_test".into(), None).unwrap(),
            db_path: None,
            attached_at: 0,
            context_limits: HashMap::new(),
            configured_model: None,
        },
    );
    let request = EnqueueRequest {
        agent_id: "god".into(),
        kind: QueueItemKind::Compact,
        priority: None,
        text: "/compact".into(),
        source: "server-compact".into(),
        provider_hint: Some("opencode".into()),
        precondition: None,
        dedupe_key: Some("compact:god".into()),
        meta_json: (case == "stale").then(|| json!({"submissionSession":"ses_previous"})),
        now_ms: md_core::time::now_ms() as i64,
    };
    let item = state.delivery.enqueue_and_notify(&state, request).unwrap();
    let result = tokio::time::timeout(Duration::from_secs(3), async {
        if case != "stale" {
            let body = rx.recv().await.unwrap();
            assert_eq!(body, json!({"delivery":"queue","id":md_providers::opencode_session::queue_message_id(&item.id)}));
        }
        loop {
            if let Some((status,proof,_)) = state.db.lock().outbound_delivery_status("god",&item.id).unwrap()
                && status == expected { break proof; }
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
    }).await;
    let tail = state.pty.tail(pty);
    let duplicate = rx.try_recv().is_ok();
    state.delivery.clear_all();
    state.delivery.native.remove(pty);
    state.pty.kill_all();
    mock.abort();
    std::fs::remove_dir_all(dir).ok();
    assert_eq!(
        result.unwrap().as_deref(),
        (expected == "delivered").then_some("opencode-inbox-admission"),
        "{case}"
    );
    assert!(!duplicate && !tail.contains("/compact"));
}
