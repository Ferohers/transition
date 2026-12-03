//! Single-writer per-agent delivery actor backed by SQLite `outbound_queue`.
//!
//! Replaces `events_tx.receiver_count() == 0` splits and browser `localStorage` queue loops
//! with one deterministic Rust dispatcher per `agent_id`.

use crate::hive_poller::{AppScreenProbe, AppSubmitHooks};
use crate::routes_hive::now_ms;
use crate::routes_hive_delivery::note_agent_prompt_submitted;
use crate::state::AppState;
use md_db::{EnqueueRequest, OutboundQueueItem, QueueItemKind, QueueItemState};
use parking_lot::Mutex;
use std::collections::HashMap;
use std::sync::Arc;
use std::time::Duration;
use tokio::sync::mpsc;

/// Manages per-agent single-writer delivery actor channels.
#[derive(Clone, Default)]
pub struct DeliveryCoordinator {
    actors: Arc<Mutex<HashMap<String, mpsc::UnboundedSender<()>>>>,
}

impl DeliveryCoordinator {
    pub fn new() -> Self {
        Self::default()
    }

    /// Enqueues a durable item into SQLite `outbound_queue`, notifies the agent's actor,
    /// and emits a `queue:changed` read-only state delta over `/ws/events`.
    pub fn enqueue_and_notify(
        &self,
        state: &AppState,
        req: EnqueueRequest,
    ) -> Result<OutboundQueueItem, md_db::DbError> {
        let agent_id = req.agent_id.clone();
        let item = state.db.lock().enqueue_outbound(req)?;
        state.emit(
            "queue:changed",
            serde_json::json!({
                "agentId": agent_id,
                "item": item,
            }),
        );
        self.notify(state, &agent_id);
        Ok(item)
    }

    /// Wakes an agent's delivery actor (spawning it if absent or previously exited).
    pub fn notify(&self, state: &AppState, agent_id: &str) {
        if agent_id.is_empty() {
            return;
        }
        let Ok(handle) = tokio::runtime::Handle::try_current() else {
            return;
        };
        let mut guard = self.actors.lock();
        if let Some(tx) = guard.get(agent_id)
            && tx.send(()).is_ok()
        {
            return;
        }
        let (tx, rx) = mpsc::unbounded_channel();
        guard.insert(agent_id.to_string(), tx.clone());
        drop(guard);

        let aid = agent_id.to_string();
        let st = state.clone();
        handle.spawn(async move {
            run_agent_actor(aid, rx, st).await;
        });
        let _ = tx.send(());
    }

    /// Recovers in-flight `delivering` rows left by an unclean shutdown and wakes all pending agents.
    pub fn recover_and_notify_all(&self, state: &AppState) {
        let now = now_ms() as i64;
        let agents = {
            let db = state.db.lock();
            let _ = db.recover_inflight_outbound(now);
            db.pending_outbound_agents().unwrap_or_default()
        };
        for aid in agents {
            self.notify(state, &aid);
        }
    }

    /// Drops all actor channels so idle actors exit cleanly on reset or floor switch.
    pub fn clear_all(&self) {
        self.actors.lock().clear();
    }
}

fn agent_is_archived_or_ended(state: &AppState, agent_id: &str) -> bool {
    if agent_id == "god" {
        return false;
    }
    if state.ended_agents.lock().contains_key(agent_id) {
        return true;
    }
    state.sync_hive_home();
    state
        .hive
        .lock()
        .registry()
        .get("agents")
        .and_then(|a| a.get(agent_id))
        .and_then(|info| info.get("archived"))
        .and_then(|v| v.as_bool())
        .unwrap_or(false)
}

fn fail_all_active_items(state: &AppState, agent_id: &str, reason: &str) {
    let now = now_ms() as i64;
    let items = state
        .db
        .lock()
        .list_outbound(Some(agent_id), false)
        .unwrap_or_default();
    if items.is_empty() {
        return;
    }
    {
        let db = state.db.lock();
        for item in &items {
            let _ = db.fail_outbound(&item.id, Some(reason), now);
        }
    }
    state.emit(
        "queue:changed",
        serde_json::json!({ "agentId": agent_id, "reason": reason }),
    );
}

fn peek_first_ready(
    state: &AppState,
    agent_id: &str,
    now: i64,
) -> Option<OutboundQueueItem> {
    let items = state
        .db
        .lock()
        .list_outbound(Some(agent_id), false)
        .unwrap_or_default();
    items
        .into_iter()
        .find(|it| it.state == QueueItemState::Queued && it.next_attempt_at <= now)
}

fn backoff_ms_for(attempts: i64, reason: Option<&str>) -> i64 {
    if matches!(reason, Some("turn-open" | "compacting" | "ask-open")) {
        return 1_000;
    }
    let exp = (attempts.saturating_sub(1)).clamp(0, 4) as u32;
    (500_i64 * (1_i64 << exp)).min(15_000)
}

fn blocks_item_delivery(state: &AppState, agent_id: &str, kind: QueueItemKind) -> bool {
    let ctl = state.control.lock().snapshot(agent_id);
    if ctl.halted {
        return true;
    }
    if matches!(kind, QueueItemKind::Seed) {
        return false;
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
        && state
            .supervisor
            .lock()
            .blocks_maintenance_or_wake(agent_id)
    {
        return true;
    }
    false
}

async fn sleep_or_wake(rx: &mut mpsc::UnboundedReceiver<()>, wait: Duration) -> bool {
    tokio::select! {
        msg = rx.recv() => msg.is_some(),
        _ = tokio::time::sleep(wait) => true,
    }
}

async fn run_agent_actor(
    agent_id: String,
    mut rx: mpsc::UnboundedReceiver<()>,
    state: AppState,
) {
    loop {
        while rx.try_recv().is_ok() {}

        let now = now_ms() as i64;
        let next_ready = state
            .db
            .lock()
            .next_ready_at(&agent_id)
            .ok()
            .flatten();

        let Some(next_at) = next_ready else {
            let idle = tokio::time::timeout(Duration::from_secs(30), rx.recv()).await;
            match idle {
                Ok(Some(())) => continue,
                Ok(None) => return,
                Err(_) => {
                    let still_empty = state
                        .db
                        .lock()
                        .next_ready_at(&agent_id)
                        .ok()
                        .flatten()
                        .is_none();
                    if still_empty {
                        let mut actors = state.delivery.actors.lock();
                        if rx.try_recv().is_err() {
                            actors.remove(&agent_id);
                            return;
                        }
                    }
                    continue;
                }
            }
        };

        if next_at > now {
            let wait_ms = (next_at - now).clamp(10, 30_000) as u64;
            if !sleep_or_wake(&mut rx, Duration::from_millis(wait_ms)).await {
                return;
            }
            continue;
        }

        let Ok(_maintenance) = state.maintenance.clone().try_read_owned() else {
            if !sleep_or_wake(&mut rx, Duration::from_millis(250)).await {
                return;
            }
            continue;
        };

        if agent_is_archived_or_ended(&state, &agent_id) {
            fail_all_active_items(&state, &agent_id, "archived-recipient");
            continue;
        }

        let Some(candidate) = peek_first_ready(&state, &agent_id, now) else {
            continue;
        };

        if candidate.precondition.as_deref() == Some("inbox-nonempty") {
            state.sync_hive_home();
            let empty = state.hive.lock().inbox(&agent_id).is_empty();
            if empty {
                let _ = state.db.lock().cancel_outbound(&candidate.id);
                state.emit(
                    "queue:changed",
                    serde_json::json!({ "agentId": agent_id, "cancelledId": candidate.id }),
                );
                continue;
            }
        }

        if blocks_item_delivery(&state, &agent_id, candidate.kind) {
            if !sleep_or_wake(&mut rx, Duration::from_millis(1_500)).await {
                return;
            }
            continue;
        }

        let pty_id = format!("pty-{agent_id}");
        if state.pty.info(&pty_id).is_none() {
            if !sleep_or_wake(&mut rx, Duration::from_millis(300)).await {
                return;
            }
            continue;
        }

        let Some(claimed) = state
            .db
            .lock()
            .claim_next_outbound(&agent_id, now)
            .ok()
            .flatten()
        else {
            continue;
        };
        state.emit(
            "queue:changed",
            serde_json::json!({ "agentId": agent_id, "item": claimed }),
        );

        let prov = claimed
            .provider_hint
            .clone()
            .or_else(|| state.resolve_agent_provider(None, &agent_id))
            .unwrap_or_default();
        let st_clone = state.clone();
        let probe = AppScreenProbe::new(&state);
        let hooks = AppSubmitHooks(&state);
        let req_idle = if claimed.priority == 0 && claimed.kind == QueueItemKind::Human {
            None
        } else {
            Some(true)
        };

        let submit_res = state
            .submitter
            .submit_with_context(
                md_pty::submitter::PtySubmitRequest {
                    pty_id,
                    agent_id: Some(agent_id.clone()),
                    provider: prov,
                    text: claimed.text.clone(),
                    source: claimed.source.clone(),
                    settle_ms: Some(250),
                    press_only: false,
                    idle: req_idle,
                    ref_id: None,
                },
                Some(&probe),
                &hooks,
                move |r| {
                    st_clone.emit("pty:began", serde_json::json!(r.pty_id));
                },
            )
            .await;

        let done_now = now_ms() as i64;
        match submit_res {
            Ok(res) => {
                note_agent_prompt_submitted(
                    &state,
                    &agent_id,
                    &claimed.text,
                    &res.outcome,
                    res.ms,
                    false,
                    claimed.provider_hint.as_deref(),
                );
                if res.outcome == "submitted" || res.outcome == "unconfirmed" {
                    let _ = state.db.lock().mark_outbound_delivered(
                        &claimed.id,
                        &res.outcome,
                        &res.proof,
                        done_now,
                    );
                    state.emit(
                        "delivery:updated",
                        serde_json::json!({
                            "agentId": agent_id,
                            "itemId": claimed.id,
                            "state": "delivered",
                            "outcome": res.outcome,
                            "proof": res.proof,
                        }),
                    );
                } else {
                    let reason = res.reason.as_deref();
                    let stuck_threshold = if matches!(reason, Some("turn-open" | "compacting")) {
                        20
                    } else {
                        8
                    };
                    let stuck = claimed.attempts >= stuck_threshold;
                    let delay = backoff_ms_for(claimed.attempts, reason);
                    let _ = state.db.lock().reschedule_outbound(
                        &claimed.id,
                        done_now + delay,
                        reason,
                        stuck,
                        done_now,
                    );
                    state.emit(
                        "delivery:updated",
                        serde_json::json!({
                            "agentId": agent_id,
                            "itemId": claimed.id,
                            "state": if stuck { "stuck" } else { "queued" },
                            "reason": reason,
                        }),
                    );
                }
                state.emit(
                    "queue:changed",
                    serde_json::json!({ "agentId": agent_id, "itemId": claimed.id }),
                );
            }
            Err(err) => {
                let err_str = err.to_string();
                let stuck = claimed.attempts >= 8;
                let delay = backoff_ms_for(claimed.attempts, None);
                let _ = state.db.lock().reschedule_outbound(
                    &claimed.id,
                    done_now + delay,
                    Some(&err_str),
                    stuck,
                    done_now,
                );
                state.emit(
                    "queue:changed",
                    serde_json::json!({ "agentId": agent_id, "itemId": claimed.id }),
                );
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use md_pty::manager::SpawnOptions;

    #[tokio::test]
    async fn actor_delivers_seed_before_inbox_and_cancels_stale_inbox_wake() {
        let root = std::env::temp_dir().join(format!("md-actor-{}", uuid::Uuid::new_v4()));
        let ws = root.join("workspace");
        std::fs::create_dir_all(&ws).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();
        state.hive.lock().ensure_hive().unwrap();

        // Enqueue a stale inbox-nonempty wake with empty inbox -> actor must auto-cancel without writing.
        state
            .delivery
            .enqueue_and_notify(
                &state,
                EnqueueRequest {
                    agent_id: "designer".into(),
                    kind: QueueItemKind::InboxWake,
                    priority: None,
                    text: "stale wake".into(),
                    source: "nudge".into(),
                    provider_hint: Some("claude".into()),
                    precondition: Some("inbox-nonempty".into()),
                    dedupe_key: Some("inbox:designer".into()),
                    meta_json: None,
                    now_ms: now_ms() as i64,
                },
            )
            .unwrap();

        state.pty.spawn(SpawnOptions {
            id: "pty-designer".into(),
            cwd: ws.to_string_lossy().into_owned(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "echo ready; sleep 5".into()],
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            provider: Some("claude".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        state.delivery.notify(&state, "designer");

        tokio::time::timeout(Duration::from_secs(2), async {
            loop {
                if state
                    .db
                    .lock()
                    .list_outbound(Some("designer"), false)
                    .unwrap()
                    .is_empty()
                {
                    break;
                }
                tokio::time::sleep(Duration::from_millis(25)).await;
            }
        })
        .await
        .expect("stale inbox-nonempty item should be cancelled automatically");
        assert!(
            state
                .db
                .lock()
                .list_sent_receipts("designer", 10)
                .unwrap()
                .is_empty(),
            "stale cancelled wake must not record a delivery receipt"
        );

        // Now enqueue Seed directly -> actor delivers to PTY and records receipt.
        let mut rx = state.events_tx.subscribe();
        let st_hook = state.clone();
        let hook_task = tokio::spawn(async move {
            while let Ok(ev) = rx.recv().await {
                if ev.channel == "pty:began" && ev.payload == "pty-designer" {
                    st_hook.hooks.handle_hook(
                        "designer",
                        &serde_json::json!({
                            "hook_event_name": "UserPromptSubmit",
                            "prompt": "[HIVE BOOTSTRAP] hello"
                        }),
                        None,
                        None,
                        None,
                        None,
                    );
                    break;
                }
            }
        });
        let seed_item = state
            .delivery
            .enqueue_and_notify(
                &state,
                EnqueueRequest {
                    agent_id: "designer".into(),
                    kind: QueueItemKind::Seed,
                    priority: Some(1),
                    text: "[HIVE BOOTSTRAP] hello".into(),
                    source: "wake-seed".into(),
                    provider_hint: Some("claude".into()),
                    precondition: None,
                    dedupe_key: None,
                    meta_json: None,
                    now_ms: now_ms() as i64,
                },
            )
            .unwrap();

        tokio::time::timeout(Duration::from_secs(3), async {
            loop {
                let receipts = state.db.lock().list_sent_receipts("designer", 10).unwrap();
                if !receipts.is_empty() {
                    assert_eq!(receipts[0].kind, QueueItemKind::Seed);
                    assert_eq!(receipts[0].outcome, "submitted");
                    break;
                }
                tokio::time::sleep(Duration::from_millis(25)).await;
            }
        })
        .await
        .expect("DeliveryActor should deliver Seed item and write sent_receipt");
        hook_task.abort();
        let _ = hook_task.await;
        let active = state.db.lock().list_outbound(Some("designer"), false).unwrap();
        assert!(!active.iter().any(|i| i.id == seed_item.id));

        state.delivery.clear_all();
        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }
}
