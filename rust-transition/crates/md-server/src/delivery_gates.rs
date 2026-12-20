use super::*;

pub(super) fn blocks_item_delivery(state: &AppState, agent_id: &str, kind: QueueItemKind) -> bool {
    let ctl = state.control.lock().snapshot(agent_id);
    if ctl.halted {
        return true;
    }
    if matches!(kind, QueueItemKind::Seed) {
        return provider_concurrency_full(state, agent_id, kind);
    }
    if ctl.paused {
        return true;
    }
    if matches!(
        kind,
        QueueItemKind::InboxWake | QueueItemKind::Webhook | QueueItemKind::Slack
    ) && ctl.auto_delivery_paused
    {
        return true;
    }
    if !matches!(kind, QueueItemKind::Control | QueueItemKind::Human)
        && state.supervisor.lock().blocks_maintenance_or_wake(agent_id)
    {
        return true;
    }
    if provider_concurrency_full(state, agent_id, kind) {
        return true;
    }
    false
}

pub(super) fn backoff_ms_for(attempts: i64, reason: Option<&str>) -> i64 {
    if matches!(
        reason,
        Some("turn-open" | "compacting" | "ask-open" | "draft-in-box")
    ) {
        return 5_000;
    }
    let exp = (attempts.saturating_sub(1)).clamp(0, 4) as u32;
    (500_i64 * (1_i64 << exp)).min(15_000)
}

pub(super) fn is_transient_wait_hold(outcome: &str, reason: Option<&str>) -> bool {
    outcome == "held"
        && matches!(
            reason,
            Some(
                "turn-open"
                    | "compacting"
                    | "ask-open"
                    | "workspace-trust"
                    | "draft-in-box"
                    | "terminal-not-ready"
                    | "prompt-on-screen"
            )
        )
}

pub(super) fn delivery_is_stuck(attempts: i64, reason: Option<&str>) -> bool {
    attempts >= 8 && !is_transient_wait_hold("held", reason)
}
