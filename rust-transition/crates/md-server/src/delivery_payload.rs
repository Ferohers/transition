//! Final prompt formatting shared by terminal and native delivery.
use crate::{routes_hive::now_ms, state::AppState};
use md_db::OutboundQueueItem;

const LARGE_PROMPT_FILE_THRESHOLD_BYTES: usize = 65_536;

/// Offloads oversized (>64 KB) prompt payloads into `hive/temp-prompts/<id>.md`
/// and substitutes a short file-pointer instruction so multi-MB prompts never clog PTYs.
pub(super) fn prepare_submission_payload(state: &AppState, item: &OutboundQueueItem) -> String {
    if item.is_voice_request() && item.text.len() <= LARGE_PROMPT_FILE_THRESHOLD_BYTES {
        return crate::routes_hive_delivery::voice_delegation::prompt(item);
    }
    if item.text.len() <= LARGE_PROMPT_FILE_THRESHOLD_BYTES {
        return item.text.clone();
    }
    let Some(home) = state.harness_home() else {
        return item.text.clone();
    };
    let dir = home.join("hive").join("temp-prompts");
    if std::fs::create_dir_all(&dir).is_err() {
        return item.text.clone();
    }
    let safe_id: String = item
        .id
        .chars()
        .filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_')
        .collect();
    let filename = if safe_id.is_empty() {
        format!("prompt-{}.md", now_ms())
    } else {
        format!("{safe_id}.md")
    };
    let path = dir.join(filename);
    if md_core::repo_fs::atomic_write_string(&path, &item.text).is_err() {
        return item.text.clone();
    }
    format!(
        "[HIVE LARGE PROMPT] The full prompt ({} bytes) was saved to `{}`. Read that file completely and execute every instruction inside it.",
        item.text.len(),
        path.display()
    )
}

#[cfg(test)]
mod tests {
    use super::super::{NATIVE_ADMISSION_PROOF, claim_delivery, submit_native};
    use super::*;
    use axum::{Json, Router, routing::post};
    use md_db::{EnqueueRequest, QueueItemKind, QueueItemState};
    use serde_json::{Value, json};

    fn queue(state: &AppState, scope: Value) -> OutboundQueueItem {
        let id = uuid::Uuid::new_v4();
        state
            .db
            .lock()
            .enqueue_outbound(EnqueueRequest {
                agent_id: "god".into(),
                kind: QueueItemKind::Human,
                priority: None,
                text: "Add Internet Archive screenshots to this project.".into(),
                source: "human".into(),
                provider_hint: None,
                precondition: None,
                dedupe_key: Some(format!("voice:{id}")),
                meta_json: Some(json!({"voice":scope})),
                now_ms: 100,
            })
            .unwrap()
    }

    #[tokio::test]
    async fn voice_delegation_waits_for_rescheduled_parent_without_blocking_other_work() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("voice-wait");
        let first = queue(&state, json!({"root":"voice-original"}));
        assert!(claim_delivery(&state, "god", 101, &first.id).is_some());
        state
            .db
            .lock()
            .reschedule_outbound(&first.id, 300, Some("turn-open"), false, 102)
            .unwrap();
        let follow = queue(
            &state,
            json!({"root":"voice-original","previousId":first.id}),
        );
        assert!(
            state
                .db
                .lock()
                .peek_next_outbound("god", 103)
                .unwrap()
                .is_none()
        );
        let independent = queue(&state, json!({"root":"voice-other"}));
        assert!(claim_delivery(&state, "god", 104, &independent.id).is_some());
        state
            .db
            .lock()
            .mark_outbound_delivered(&independent.id, "submitted", "hook", 105)
            .unwrap();
        assert!(claim_delivery(&state, "god", 300, &first.id).is_some());
        state
            .db
            .lock()
            .mark_outbound_delivered(&first.id, "submitted", "hook", 301)
            .unwrap();
        assert!(claim_delivery(&state, "god", 302, &follow.id).is_some());
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn voice_delegation_rechecks_queued_targets_and_cancelled_parents() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("voice-stopped");
        state
            .hive
            .lock()
            .add_task(json!({"id":"HAR-10","title":"Aktüel","status":"doing"}))
            .unwrap();
        let stop = queue(&state, json!({"root":"voice-first","taskId":"HAR-10"}));
        state
            .hive
            .lock()
            .patch_task("HAR-10", json!({"stoppedAt":110}).as_object().unwrap())
            .unwrap();
        assert!(claim_delivery(&state, "god", 125, &stop.id).is_none());
        assert_eq!(
            state
                .db
                .lock()
                .voice_request(Some(&stop.id))
                .unwrap()
                .unwrap()
                .state,
            QueueItemState::Failed
        );

        let first = queue(&state, json!({"root":"voice-second"}));
        let follow = queue(&state, json!({"root":"voice-second","previousId":first.id}));
        assert!(state.db.lock().cancel_outbound(&first.id).unwrap());
        assert!(claim_delivery(&state, "god", 130, &follow.id).is_none());
        assert_eq!(
            state
                .db
                .lock()
                .voice_request(Some(&follow.id))
                .unwrap()
                .unwrap()
                .state,
            QueueItemState::Failed
        );
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn voice_delegation_preserves_the_native_follow_up_prompt() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("voice-native");
        let app =
            Router::new()
                .route(
                    "/api/session",
                    post(|| async { Json(json!({"data":{"id":"ses_voice"}})) }),
                )
                .route(
                    "/api/session/ses_voice/prompt",
                    post(|Json(body): Json<Value>| async move {
                        let text = body["text"].as_str().unwrap();
                        assert!(text.contains("--follow-up HAR-10"));
                        assert!(text.contains("voice-next"));
                        assert!(text.ends_with(
                            "Operator: Add Internet Archive screenshots to this project."
                        ));
                        assert_eq!(body["delivery"], "queue");
                        Json(json!({"data":{"id":body["id"],"sessionID":"ses_voice"}}))
                    }),
                );
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let endpoint = format!("http://{}/", listener.local_addr().unwrap());
        let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        let inbox = md_providers::opencode_session::SessionInbox::new(
            &endpoint,
            "fixture".into(),
            "ses_voice".into(),
            None,
        )
        .unwrap();
        let item = queue(&state, json!({"root":"voice-next","followsUp":"HAR-10"}));
        let payload = prepare_submission_payload(&state, &item);
        let result = submit_native(&state, inbox, &item, payload).await.unwrap();
        assert_eq!(result.proof, NATIVE_ADMISSION_PROOF);
        assert_eq!(
            state
                .db
                .lock()
                .voice_request(Some(&item.id))
                .unwrap()
                .unwrap()
                .text,
            item.text
        );
        server.abort();
        std::fs::remove_dir_all(dir).unwrap();
    }
}
