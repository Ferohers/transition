//! Route Office maintenance through the session that owns the conversation.
//! A compact receipt never authorizes a prompt or a second terminal submission.
use super::*;
use md_providers::opencode_session::{InboxError, SessionInbox};
use md_pty::submitter::SubmitResult;

pub(super) fn is_agy_request(item: &OutboundQueueItem) -> bool {
    item.kind == QueueItemKind::Compact
        && item.source == "server-compact"
        && matches!(item.provider_hint.as_deref(), Some("antigravity" | "agy"))
}

pub(super) fn superseded(state: &AppState, item: &OutboundQueueItem) -> bool {
    let id = &item.agent_id;
    let expected = item
        .meta_json
        .as_ref()
        .and_then(|m| m["agyConversation"].as_str());
    item.text.trim() != "/compact"
        || !item
            .precondition
            .as_deref()
            .is_some_and(|s| s.starts_with("pty-stream:"))
        || expected.is_some_and(|sid| {
            state
                .hooks
                .session_by_id
                .lock()
                .get(id)
                .is_none_or(|s| s != sid)
        })
        || state.hooks.proof.lock().last_compact_at(id) >= item.created_at as u64
}

pub(super) fn is_native_request(item: &OutboundQueueItem, provider: &str) -> bool {
    item.kind == QueueItemKind::Compact
        && item.source == "server-compact"
        && provider == "opencode"
        && item.text.trim() == "/compact"
}

pub(super) fn previous_session(item: &OutboundQueueItem) -> Option<&str> {
    if item.kind != QueueItemKind::Compact {
        return None;
    }
    item.meta_json.as_ref()?.get("submissionSession")?.as_str()
}

pub(super) fn changed_session() -> anyhow::Error {
    InboxError::AdmissionUncertain("compact session changed".into()).into()
}

pub(super) async fn submit(
    state: &AppState,
    item: &OutboundQueueItem,
    inbox: &SessionInbox,
    generation: u64,
) -> anyhow::Result<SubmitResult> {
    let agent = &item.agent_id;
    let pty = format!("pty-{agent}");
    if previous_session(item).is_some_and(|id| id != inbox.session_id())
        || state.pty.active_generation(&pty) != Some(generation)
    {
        return Err(changed_session());
    }
    let start = std::time::Instant::now();
    let held = |reason: &str| SubmitResult {
        ok: false,
        outcome: "held".into(),
        reason: Some(reason.into()),
        proof: "none".into(),
        presses: 0,
        ms: 0,
        chars: 0,
        behind: false,
        moved: false,
        left: false,
    };
    // Work or an approval may have started while this receipt was queued.
    if !crate::hive_poller_maintenance::can_background_compact_now(
        state,
        agent,
        None,
        item.priority == 1,
        now_ms(),
    ) {
        return Ok(held("turn-open"));
    }
    let Some(lines) = state.pty.screen_lines(&pty) else {
        return Ok(held("terminal-not-ready"));
    };
    if md_pty::screen::prompt_on_screen(&lines) {
        return Ok(held("ask-open"));
    }
    if md_pty::screen::box_has_unsent_draft(&lines) {
        return Ok(held("draft-in-box"));
    }
    state
        .db
        .lock()
        .record_submission_attempt(&item.id, inbox.session_id(), now_ms(), 0)?;
    inbox.compact(&item.id).await?;
    // After admission, missing timing data must never cause another submission.
    if let Err(error) = state
        .db
        .lock()
        .record_submission_admitted(&item.id, now_ms())
    {
        tracing::warn!(queue = %item.id, %error, "could not record compact admission time");
    }
    Ok(SubmitResult {
        ok: true,
        outcome: "submitted".into(),
        proof: NATIVE_ADMISSION_PROOF.into(),
        presses: 0,
        ms: start.elapsed().as_millis() as u64,
        reason: None,
        chars: 0,
        behind: false,
        moved: false,
        left: false,
    })
}
