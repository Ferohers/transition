//! Single-writer per-agent delivery actor backed by SQLite `outbound_queue`.
//!
//! Replaces `events_tx.receiver_count() == 0` splits and browser `localStorage` queue loops
//! with one deterministic Rust dispatcher per `agent_id`.

use crate::hive_poller::{AppScreenProbe, AppSubmitHooks};
use crate::routes_hive::now_ms;
use crate::routes_hive_delivery::note_agent_prompt_submitted;
use crate::state::AppState;
use md_db::{EnqueueRequest, OutboundQueueItem, QueueItemKind};
use parking_lot::Mutex;
use std::collections::HashMap;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;
use tokio::sync::Notify;

pub(crate) const NATIVE_ADMISSION_PROOF: &str = "opencode-inbox-admission";

struct ActorWakeHandle {
    notify: Notify,
    woken: AtomicBool,
}

impl ActorWakeHandle {
    fn new() -> Self {
        Self {
            notify: Notify::new(),
            woken: AtomicBool::new(false),
        }
    }

    fn wake(&self) {
        self.woken.store(true, Ordering::Release);
        self.notify.notify_one();
    }
}

/// Manages per-agent single-writer delivery actor wakeups using coalescing `Notify` handles.
#[derive(Clone, Default)]
pub struct DeliveryCoordinator {
    actors: Arc<Mutex<HashMap<String, Arc<ActorWakeHandle>>>>,
    /// Short-lived atomic dispatch reservations (`agent_id -> (provider_key, expires_at_ms)`)
    /// that close the TOCTOU window between PTY submission and the async `UserPromptSubmit` hook.
    provider_leases: Arc<Mutex<HashMap<String, (String, u64)>>>,
    pub(crate) structured_stops: Arc<Mutex<HashMap<String, tokio::sync::oneshot::Sender<()>>>>,
    pub(crate) acp_turns: Arc<Mutex<HashMap<String, tokio::sync::watch::Sender<bool>>>>,
    pub(crate) native: crate::opencode_delivery::NativeDelivery,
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

    /// Wakes an agent's delivery actor (spawning it if absent or previously exited) and recovers transient holds.
    pub fn notify(&self, state: &AppState, agent_id: &str) {
        if agent_id.is_empty() {
            return;
        }
        let Ok(handle) = tokio::runtime::Handle::try_current() else {
            return;
        };
        let _ = state.db.lock().recover_stuck_for_agent(agent_id, now_ms() as i64);
        let mut guard = self.actors.lock();
        if let Some(wake) = guard.get(agent_id) {
            wake.wake();
            return;
        }
        let wake = Arc::new(ActorWakeHandle::new());
        guard.insert(agent_id.to_string(), wake.clone());
        drop(guard);

        let aid = agent_id.to_string();
        let st = state.clone();
        let actor_wake = wake.clone();
        handle.spawn(async move {
            run_agent_actor(aid, actor_wake, st).await;
        });
        wake.wake();
    }

    /// Marks interrupted `delivering` rows as `uncertain` (reconciling against OpenCode v2
    /// session history where possible so accepted prompts are never double-sent), restores
    /// transient `stuck` waits, and wakes all pending agents.
    pub fn recover_and_notify_all(&self, state: &AppState) {
        let now = now_ms() as i64;
        let (agents, uncertain_items) = {
            let db = state.db.lock();
            let _ = db.recover_inflight_outbound(now);
            let uncertain: Vec<OutboundQueueItem> = db
                .list_outbound(None, false)
                .unwrap_or_default()
                .into_iter()
                .filter(|item| item.state == md_db::QueueItemState::Uncertain)
                .collect();
            let agents = db.pending_outbound_agents().unwrap_or_default();
            (agents, uncertain)
        };
        if !uncertain_items.is_empty() {
            let home = state.harness_home();
            let oc_db = crate::routes_usage_memory_kg::resolve_office_opencode_db_path(home.as_deref());
            let reg = state.hive.lock().registry();
            for item in uncertain_items {
                let mut reconciled = false;
                if let Some(ref db_path) = oc_db
                    && let Some(cwd) = reg
                        .get("agents")
                        .and_then(|a| a.get(&item.agent_id))
                        .and_then(|a| a.get("cwd"))
                        .and_then(|v| v.as_str())
                {
                    let session = state.harness_home().and_then(|home|
                        crate::opencode_delivery::saved_session(&home, &item.agent_id, cwd));
                    let message = md_providers::opencode_session::queue_message_id(&item.id);
                    if session.as_deref().is_some_and(|sid| md_db::provider_dbs::has_opencode_queue_message(
                        db_path, sid.trim(), &message,
                    ))
                        && state
                            .db
                            .lock()
                            .mark_uncertain_delivered(&item.id, "reconciled-from-opencode-db", now)
                            .unwrap_or(false)
                    {
                        if let Some(sid) = session.as_deref() {
                            record_provider_consumption(state, &item.agent_id, &item.id, sid.trim());
                        }
                        reconciled = true;
                    }
                }
                state.emit(
                    "queue:changed",
                    serde_json::json!({
                        "agentId": item.agent_id,
                        "reconciled": reconciled,
                        "uncertainId": item.id,
                    }),
                );
            }
        }
        for aid in agents {
            self.notify(state, &aid);
        }
    }

    /// Wakes every currently active delivery actor (e.g. when a provider concurrency slot frees up).
    pub fn notify_all(&self) {
        let guard = self.actors.lock();
        for wake in guard.values() {
            wake.wake();
        }
    }

    /// Number of currently live per-agent delivery actors (for diagnostics).
    pub fn active_actor_count(&self) -> usize {
        self.actors.lock().len()
    }

    /// Atomically checks and reserves a provider concurrency slot for `agent_id`
    /// (preventing thundering-herd races before `UserPromptSubmit` arrives).
    pub(crate) fn try_acquire_provider_slot(
        &self,
        state: &AppState,
        agent_id: &str,
        kind: QueueItemKind,
    ) -> bool {
        if kind == QueueItemKind::Control {
            return true;
        }
        let limit = provider_concurrency_limit(state);
        if limit == 0 {
            return true;
        }
        let my_key = effective_provider_key(state, agent_id);
        if my_key.is_empty() {
            return true;
        }
        let now = now_ms();
        let open = active_model_turns(state, now);
        let mut leases = self.provider_leases.lock();
        leases.retain(|_, (_, exp)| *exp > now);
        let mut active_others: std::collections::HashSet<String> = open
            .into_iter()
            .filter(|other| other.as_str() != agent_id)
            .filter(|other| effective_provider_key(state, other) == my_key)
            .collect();
        for (other, (prov, _)) in leases.iter() {
            if other.as_str() != agent_id && prov == &my_key {
                active_others.insert(other.clone());
            }
        }
        if active_others.len() >= limit {
            return false;
        }
        leases.insert(agent_id.to_string(), (my_key, now + 15_000));
        true
    }

    pub(crate) fn release_provider_slot(&self, agent_id: &str) {
        self.provider_leases.lock().remove(agent_id);
    }

    /// Drops all actor channels so idle actors exit cleanly on reset or floor switch.
    pub fn clear_all(&self) {
        for (_, actor) in self.actors.lock().drain() {
            actor.wake();
        }
        self.provider_leases.lock().clear();
        self.structured_stops.lock().clear();
        self.acp_turns.lock().clear();
        self.native.clear();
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

fn backoff_ms_for(attempts: i64, reason: Option<&str>) -> i64 {
    if matches!(reason, Some("turn-open" | "compacting" | "ask-open")) {
        return 5_000;
    }
    let exp = (attempts.saturating_sub(1)).clamp(0, 4) as u32;
    (500_i64 * (1_i64 << exp)).min(15_000)
}

fn is_transient_wait_hold(outcome: &str, reason: Option<&str>) -> bool {
    outcome == "held"
        && matches!(
            reason,
            Some("turn-open" | "compacting" | "ask-open" | "workspace-trust")
        )
}

fn delivery_is_stuck(attempts: i64, reason: Option<&str>) -> bool {
    attempts >= 8
        && !matches!(
            reason,
            Some("turn-open" | "compacting" | "ask-open" | "workspace-trust" | "terminal-not-ready")
        )
}

fn effective_provider_key(state: &AppState, agent_id: &str) -> String {
    let model = state
        .hooks
        .model_by_id
        .lock()
        .get(agent_id)
        .cloned()
        .or_else(|| {
            state
                .workers
                .lock()
                .iter()
                .find(|w| w.worker_id == agent_id)
                .and_then(|w| w.model.clone())
        })
        .or_else(|| {
            state
                .hive
                .lock()
                .registry()
                .get("agents")
                .and_then(|a| a.get(agent_id))
                .and_then(|e| e.get("model"))
                .and_then(|v| v.as_str())
                .map(ToString::to_string)
        })
        .unwrap_or_default();
    if let Some((prefix, _)) = model.trim().split_once('/') {
        let p = prefix.trim().to_ascii_lowercase();
        if !p.is_empty() {
            return p;
        }
    }
    state
        .resolve_agent_provider(None, agent_id)
        .unwrap_or_default()
        .trim()
        .to_ascii_lowercase()
}

fn provider_concurrency_limit(state: &AppState) -> usize {
    state
        .config
        .lock()
        .read()
        .extra
        .get("maxConcurrentPerProvider")
        .and_then(|v| v.as_u64())
        .unwrap_or(0) as usize
}

fn active_model_turns(state: &AppState, now: u64) -> std::collections::HashSet<String> {
    let mut active: std::collections::HashSet<_> =
        state.hooks.proof.lock().open_turn_agents(now, 180_000).into_iter().collect();
    // A native turn from this attachment owns capacity until the provider closes it.
    // A busy marker from a previous attachment is an interrupted turn, not a lease.
    active.extend(state.delivery.native.open_turn_agents());
    active.extend(state.delivery.acp_turns.lock().keys().cloned());
    active
}

fn provider_concurrency_full(state: &AppState, agent_id: &str, kind: QueueItemKind) -> bool {
    if kind == QueueItemKind::Control {
        return false;
    }
    let limit = provider_concurrency_limit(state);
    if limit == 0 {
        return false;
    }
    let my_key = effective_provider_key(state, agent_id);
    if my_key.is_empty() {
        return false;
    }
    let now = now_ms();
    let open = active_model_turns(state, now);
    let mut active_others: std::collections::HashSet<String> = open
        .into_iter()
        .filter(|other| other.as_str() != agent_id)
        .filter(|other| effective_provider_key(state, other) == my_key)
        .collect();
    let leases = state.delivery.provider_leases.lock();
    for (other, (prov, exp)) in leases.iter() {
        if *exp > now && other.as_str() != agent_id && prov == &my_key {
            active_others.insert(other.clone());
        }
    }
    active_others.len() >= limit
}

fn blocks_item_delivery(state: &AppState, agent_id: &str, kind: QueueItemKind) -> bool {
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
        && state
            .supervisor
            .lock()
            .blocks_maintenance_or_wake(agent_id)
    {
        return true;
    }
    if provider_concurrency_full(state, agent_id, kind) {
        return true;
    }
    false
}

async fn sleep_or_wake(wake: &ActorWakeHandle, wait: Duration) {
    tokio::select! {
        _ = wake.notify.notified() => {}
        _ = tokio::time::sleep(wait) => {}
    }
}

pub(crate) const INBOX_NOTICE: &str =
    "Office has inbox mail. Run `md-hive inbox --claim`, then acknowledge each handled item with `md-hive inbox --ack <receipt>`.";

fn inline_message_id(item: &OutboundQueueItem) -> Option<&str> {
    if item.precondition.as_deref() != Some("inbox-nonempty") {
        return None;
    }
    item.dedupe_key.as_deref()?.strip_prefix(&format!("inbox:{}:", item.agent_id))
}

// Claim exactly the row whose delivery gates were checked.
fn claim_delivery(state: &AppState, agent_id: &str, now: i64, expected: &str) -> Option<OutboundQueueItem> {
    use crate::routes_hive_orchestration::{InstructionState, instruction_state};
    let mut hive = state.hive.lock();
    let db = state.db.lock();
    if db.peek_next_outbound(agent_id, now).ok().flatten()?.id != expected {
        return None;
    }
    let item = db.claim_next_outbound(agent_id, now).ok().flatten()?;
    if item.kind == QueueItemKind::Seed
        && matches!(item.source.as_str(), "wake-seed" | "pty-spawn-seed")
        && agent_id != "god"
        && !agent_id.starts_with("worker-")
    {
        let registry = hive.registry();
        let agent = &registry["agents"][agent_id];
        if agent["isGod"] != true && agent["isTemp"] != true && agent["role"] != "temp" {
            // A queued seed from an older build must not wake a resident after upgrade.
            let _ = db.fail_outbound(&item.id, Some("resident-startup-is-passive"), now);
            drop(db);
            drop(hive);
            state.emit("queue:changed", serde_json::json!({"agentId":agent_id,"cancelledId":item.id}));
            return None;
        }
    }
    if let Some(id) = inline_message_id(&item) {
        let message = hive.inbox(agent_id).into_iter().find(|message| message["id"] == id);
        if let Some(message) = &message
            && md_hive::manager::instruction_task(message).is_some()
        {
            let ledger = hive.tasks();
            let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
            let gate = instruction_state(&mut hive, message, tasks, agent_id);
            if gate != InstructionState::Current {
                if gate == InstructionState::Obsolete && !db.provider_owns_outbound(&item.id).unwrap_or(true) {
                    hive.file_inbox_messages(agent_id, &[id.to_owned()]);
                }
                let reason = if gate == InstructionState::Held { "instruction-held" } else { "assignment-no-longer-current" };
                let _ = db.fail_outbound(&item.id, Some(reason), now);
                drop(db);
                drop(hive);
                state.emit("queue:changed", serde_json::json!({"agentId":agent_id,"cancelledId":item.id}));
                return None;
            }
        }
        if message.is_none() || db.inbox_claimed_manually(agent_id, id).unwrap_or(false) {
            let _ = db.fail_outbound(&item.id, Some("inbox-already-filed"), now);
            drop(db);
            drop(hive);
            state.emit("queue:changed", serde_json::json!({"agentId":agent_id,"cancelledId":item.id}));
            return None;
        }
    }
    Some(item)
}

async fn run_agent_actor(
    agent_id: String,
    wake: Arc<ActorWakeHandle>,
    state: AppState,
) {
    let mut warm_acp: Option<crate::agy_acp_delivery::WarmProcess> = None;
    loop {
        if !state.delivery.actors.lock().get(&agent_id).is_some_and(|actor| Arc::ptr_eq(actor, &wake)) {
            return;
        }
        if warm_acp.as_ref().is_some_and(|process| process.expired()) {
            warm_acp = None;
        }
        wake.woken.store(false, Ordering::Release);
        let now = now_ms() as i64;
        let next_ready = state
            .db
            .lock()
            .next_ready_at(&agent_id)
            .ok()
            .flatten();

        let Some(next_at) = next_ready else {
            let idle = tokio::time::timeout(Duration::from_secs(30), wake.notify.notified()).await;
            if idle.is_err() {
                let still_empty = state
                    .db
                    .lock()
                    .next_ready_at(&agent_id)
                    .ok()
                    .flatten()
                    .is_none();
                if still_empty {
                    let mut actors = state.delivery.actors.lock();
                    if !actors.get(&agent_id).is_some_and(|actor| Arc::ptr_eq(actor, &wake)) {
                        return;
                    }
                    if !wake.woken.load(Ordering::Acquire) {
                        actors.remove(&agent_id);
                        return;
                    }
                }
            }
            continue;
        };

        if next_at > now {
            let wait_ms = (next_at - now).clamp(10, 30_000) as u64;
            sleep_or_wake(&wake, Duration::from_millis(wait_ms)).await;
            continue;
        }

        let Ok(_maintenance) = state.maintenance.clone().try_read_owned() else {
            sleep_or_wake(&wake, Duration::from_millis(250)).await;
            continue;
        };

        if crate::resident_reassignment::holds_delivery(&state, &agent_id) {
            drop(_maintenance);
            sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
            continue;
        }

        if agent_is_archived_or_ended(&state, &agent_id) {
            fail_all_active_items(&state, &agent_id, "archived-recipient");
            continue;
        }

        let candidate = state.db.lock().peek_next_outbound(&agent_id, now).ok().flatten();
        let Some(candidate) = candidate else {
            continue;
        };

        if candidate.source == crate::hive_poller_maintenance::TEMP_WRAPUP_SOURCE
            && crate::opencode_delivery::idle_after_interrupt(&state, &agent_id)
        {
            let cancelled = state.db.lock().cancel_outbound(&candidate.id).unwrap_or(false);
            if cancelled {
                state.emit(
                    "queue:changed",
                    serde_json::json!({ "agentId": agent_id, "cancelledId": candidate.id }),
                );
            } else {
                sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
            }
            continue;
        }

        if candidate.precondition.as_deref() == Some("inbox-nonempty") {
            state.sync_hive_home();
            let inbox = state.hive.lock().inbox(&agent_id);
            let prefix = format!("inbox:{agent_id}:");
            let stale = if candidate.source == "nudge" {
                crate::hive_poller_wake::pending_inbox_wake(&state, &agent_id, &inbox).is_empty()
            } else if candidate.source == "hive-wake" {
                // Older manual wake rows send the agent to the entire inbox.
                let pending = crate::hive_poller_wake::pending_inbox_wake(&state, &agent_id, &inbox);
                pending.is_empty() || pending.len() != inbox.len()
            } else if let Some(id) = candidate.dedupe_key.as_deref().and_then(|key| key.strip_prefix(&prefix)) {
                let db = state.db.lock();
                !inbox.iter().any(|msg| msg["id"].as_str() == Some(id))
                    || db.inbox_claimed_manually(&agent_id, id).unwrap_or(false)
                    || db.inbox_has_delivery(&agent_id, id, Some(&candidate.id)).unwrap_or(false)
            } else {
                inbox.is_empty()
            };
            if stale {
                let db = state.db.lock();
                if matches!(db.cancel_outbound(&candidate.id), Ok(false))
                    && db.provider_owns_outbound(&candidate.id).unwrap_or(false)
                {
                    let _ = db.fail_outbound(&candidate.id, Some("inbox-already-filed"), now);
                }
                drop(db);
                state.emit(
                    "queue:changed",
                    serde_json::json!({ "agentId": agent_id, "cancelledId": candidate.id }),
                );
                continue;
            }
        }

        if blocks_item_delivery(&state, &agent_id, candidate.kind) {
            sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
            continue;
        }

        if let Some(job) = crate::agy_acp_delivery::assignment(&state, &candidate) {
            let Some(reservation) = state.reserve_launch(&agent_id) else {
                drop(_maintenance);
                sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
                continue;
            };
            if state.delivery.try_acquire_provider_slot(&state, &agent_id, candidate.kind) {
                if let Some(item) = claim_delivery(&state, &agent_id, now, &candidate.id) {
                    state.emit("queue:changed", serde_json::json!({"agentId":agent_id,"item":item}));
                    drop(_maintenance);
                    crate::agy_acp_delivery::deliver(&state, &item, job, &mut warm_acp).await;
                }
                state.delivery.release_provider_slot(&agent_id);
                continue;
            }
            drop(reservation);
            drop(_maintenance);
            sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
            continue;
        }

        warm_acp = None;
        let pty_id = format!("pty-{agent_id}");
        let Some(generation) = state.pty.active_generation(&pty_id) else {
            sleep_or_wake(&wake, Duration::from_millis(2_500)).await;
            continue;
        };

        let task_reference = inline_message_id(&candidate).and_then(|id| {
            let hive = state.hive.lock();
            crate::routes_hive_orchestration::instruction_notice(&hive.inbox_message(&agent_id, id)?)
        });
        if task_reference.is_some()
            && crate::opencode_delivery::assignment_turn_pending(&state, &agent_id, generation)
        {
            sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
            continue;
        }

        if !state
            .delivery
            .try_acquire_provider_slot(&state, &agent_id, candidate.kind)
        {
            sleep_or_wake(&wake, Duration::from_millis(1_500)).await;
            continue;
        }

        let Some(claimed) = claim_delivery(&state, &agent_id, now, &candidate.id)
        else {
            state.delivery.release_provider_slot(&agent_id);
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
        let inline = inline_message_id(&claimed);
        let notice = matches!(claimed.source.as_str(), "nudge" | "hive-wake")
            && claimed.precondition.as_deref() == Some("inbox-nonempty");
        let current_notice = claimed.meta_json.as_ref().is_some_and(|meta| meta["inboxNotice"] == true);
        let inbox = match claimed.kind {
            QueueItemKind::Seed
            | QueueItemKind::Control
            | QueueItemKind::InboxWake
            | QueueItemKind::Human
            | QueueItemKind::Slack
            | QueueItemKind::Webhook
                if !claimed.text.trim_start().starts_with('/') =>
            {
                state.delivery.native.inbox(&pty_id, generation)
            }
            _ => None,
        };
        let fallback_notice = inline.is_some() && inbox.is_none();
        let submit_text = if let Some(reference) = task_reference {
            reference
        } else if fallback_notice || notice && !current_notice {
            INBOX_NOTICE.to_owned()
        } else {
            prepare_submission_payload(&state, &claimed)
        };
        if inline.is_some() && inbox.is_none()
            && state.db.lock().provider_owns_outbound(&claimed.id).unwrap_or(true)
        {
            state.delivery.release_provider_slot(&agent_id);
            let _ = state.db.lock().reschedule_outbound(
                &claimed.id, now + 5000, Some("inbox-provider-unavailable"), false, now,
            );
            state.emit("queue:changed", serde_json::json!({ "agentId": agent_id, "itemId": claimed.id }));
            continue;
        }
        let submit_res: anyhow::Result<md_pty::submitter::SubmitResult> = if let Some(inbox) = inbox {
            submit_native(&state, inbox, &claimed, submit_text).await
        } else {
            let st_clone = state.clone();
            let probe = AppScreenProbe::new(&state);
            let hooks = AppSubmitHooks(&state);
            let req_idle = if claimed.priority == 0 && claimed.kind == QueueItemKind::Human {
                None
            } else {
                Some(true)
            };
            state.submitter
                .submit_with_context(
                    md_pty::submitter::PtySubmitRequest {
                        pty_id,
                        agent_id: Some(agent_id.clone()),
                        provider: prov,
                        text: submit_text,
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
                .await
                .map_err(Into::into)
        };

        let done_now = now_ms() as i64;
        let submit_res = submit_res.and_then(|mut res| {
            if fallback_notice && res.outcome == "submitted" {
                res.proof = "inbox-notification".into();
            }
            if matches!(res.outcome.as_str(), "submitted" | "unconfirmed") {
                let db = state.db.lock();
                if !db.mark_outbound_delivered(&claimed.id, &res.outcome, &res.proof, done_now)? {
                    match db.outbound_delivery_status(&agent_id, &claimed.id)? {
                        Some((status, Some(proof), _)) if status == "delivered" => res.proof = proof,
                        _ => anyhow::bail!("Delivery claim ended before the receipt could be saved"),
                    }
                }
            }
            Ok(res)
        });
        match submit_res {
            Ok(res) => {
                let reason = res.reason.as_deref();
                let transient_hold = is_transient_wait_hold(&res.outcome, reason);
                if !transient_hold {
                    let active_provider = state
                        .resolve_agent_provider(None, &agent_id)
                        .or_else(|| claimed.provider_hint.clone());
                    note_agent_prompt_submitted(
                        &state,
                        &agent_id,
                        &claimed.text,
                        &res.outcome,
                        res.ms,
                        false,
                        active_provider.as_deref(),
                    );
                }
                let accepted = res.outcome == "submitted" || res.outcome == "unconfirmed";
                if accepted {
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
                    state.emit(
                        "queue:changed",
                        serde_json::json!({
                            "agentId": agent_id,
                            "itemId": claimed.id,
                            (if res.proof == NATIVE_ADMISSION_PROOF { "admittedId" }
                                else if res.outcome == "unconfirmed" { "unconfirmedId" }
                                else { "deliveredId" }): claimed.id,
                            "outcome": res.outcome,
                        }),
                    );
                } else {
                    let stuck = delivery_is_stuck(claimed.attempts, reason);
                    let delay = backoff_ms_for(claimed.attempts, reason);
                    let _ = state.db.lock().reschedule_outbound(
                        &claimed.id,
                        done_now + delay,
                        reason,
                        stuck,
                        done_now,
                    );
                    let same_transient_hold =
                        transient_hold && !stuck && claimed.last_error.as_deref() == reason;
                    if !same_transient_hold {
                        state.emit(
                            "delivery:updated",
                            serde_json::json!({
                                "agentId": agent_id,
                                "itemId": claimed.id,
                                "state": if stuck { "stuck" } else { "queued" },
                                "reason": reason,
                            }),
                        );
                        state.emit(
                            "queue:changed",
                            serde_json::json!({ "agentId": agent_id, "itemId": claimed.id }),
                        );
                    }
                }
            }
            Err(err) => {
                let err_str = err.to_string();
                let stuck = delivery_is_stuck(claimed.attempts, None);
                let delay = backoff_ms_for(claimed.attempts, None);
                {
                    let db = state.db.lock();
                    let admission_uncertain = matches!(
                        err.downcast_ref::<md_providers::opencode_session::InboxError>(),
                        Some(md_providers::opencode_session::InboxError::AdmissionUncertain(_))
                    );
                    if !admission_uncertain || db.note_uncertain_admission(&claimed.id).is_ok_and(|saved| saved) {
                        let _ = db.reschedule_outbound(
                            &claimed.id, done_now + delay, Some(&err_str), stuck, done_now,
                        );
                    }
                }
                state.emit(
                    "queue:changed",
                    serde_json::json!({ "agentId": agent_id, "itemId": claimed.id }),
                );
            }
        }
    }
}

async fn submit_native(
    state: &AppState,
    inbox: md_providers::opencode_session::SessionInbox,
    item: &OutboundQueueItem,
    mut text: String,
) -> anyhow::Result<md_pty::submitter::SubmitResult> {
    let started = std::time::Instant::now();
    inbox.ensure_session().await?;
    if item.kind == QueueItemKind::Seed {
        text.push_str("\n\nUse the hive_send tool to send an office request or report a result. Include the task ID in work when there is one.");
    }
    let synthetic = item.kind == QueueItemKind::InboxWake
        && item.source != crate::routes_hive_delivery::TEMP_JOB_SOURCE;
    let send = if let Some(message) = inline_message_id(item) {
        match state.db.lock().claim_provider_inbox(&item.agent_id, message, &item.id, inbox.session_id())? {
            md_db::ProviderClaim::Send => true,
            md_db::ProviderClaim::AlreadyAccepted => false,
            md_db::ProviderClaim::Unavailable => {
                anyhow::bail!("Inbox message is claimed manually or bound to an earlier provider session");
            }
        }
    } else {
        true
    };
    if send {
        if let Err(error) = state.db.lock().record_submission_attempt(
            &item.id, inbox.session_id(), now_ms(), text.len(),
        ) {
            tracing::warn!(queue = %item.id, %error, "could not record provider submission timing");
        }
        let inbox_created_at = inbox.submit(&item.id, &item.source, &text, synthetic).await?;
        if let Err(error) = state.db.lock().record_submission_admitted(&item.id, now_ms(), inbox_created_at) {
            tracing::warn!(queue = %item.id, %error, "could not record provider admission time");
        }
        if inline_message_id(item).is_some() {
            state.db.lock().admit_provider_inbox(&item.id)?;
        }
    }
    Ok(md_pty::submitter::SubmitResult {
        ok: true,
        outcome: "submitted".into(),
        proof: NATIVE_ADMISSION_PROOF.into(),
        presses: 0,
        ms: started.elapsed().as_millis() as u64,
        reason: None,
        chars: text.len(),
        behind: false,
        moved: false,
        left: false,
    })
}

pub(crate) fn record_provider_consumption(state: &AppState, agent: &str, queue: &str, session: &str) {
    let message = {
        let db = state.db.lock();
        let message = db.consume_provider_inbox(agent, queue, session).ok().flatten();
        if message.is_some() {
            let _ = db.settle_consumed_queue(agent, queue, now_ms() as i64);
        } else if db.provider_owns_outbound(queue).unwrap_or(true) {
            return;
        }
        message
    };
    if let Some(id) = message {
        state.sync_hive_home();
        state.hive.lock().file_inbox_messages(agent, &[id]);
    }
    state.emit("queue:changed", serde_json::json!({ "agentId": agent, "deliveredId": queue }));
}

pub(crate) fn reconcile_provider_inbox(state: &AppState) {
    let attempts = state.db.lock().pending_provider_inbox().unwrap_or_default();
    for (agent, queue, session) in attempts {
        let Some(db) = crate::opencode_delivery::inbox_db(state, &agent, &session) else { continue; };
        let id = md_providers::opencode_session::queue_message_id(&queue);
        if md_db::provider_dbs::has_opencode_queue_message(&db, &session, &id) {
            record_provider_consumption(state, &agent, &queue, &session);
        }
    }
}

const LARGE_PROMPT_FILE_THRESHOLD_BYTES: usize = 65_536;

/// Offloads oversized (>64 KB) prompt payloads into `hive/temp-prompts/<id>.md`
/// and substitutes a short file-pointer instruction so multi-MB prompts never clog PTYs.
fn prepare_submission_payload(state: &AppState, item: &OutboundQueueItem) -> String {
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
    use super::*;
    use md_pty::manager::SpawnOptions;

    #[test]
    fn normal_provider_waits_do_not_exhaust_delivery_retries() {
        for reason in ["turn-open", "compacting", "ask-open", "workspace-trust"] {
            assert!(!delivery_is_stuck(100, Some(reason)), "{reason}");
        }
        assert!(delivery_is_stuck(8, Some("still-in-box")));
        assert!(!delivery_is_stuck(7, Some("still-in-box")));
    }

    #[tokio::test]
    async fn office_workflow_god_startup_still_delivers_and_ignores_stale_inbox_wake() {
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
                    agent_id: "god".into(),
                    kind: QueueItemKind::InboxWake,
                    priority: None,
                    text: "stale wake".into(),
                    source: "nudge".into(),
                    provider_hint: Some("claude".into()),
                    precondition: Some("inbox-nonempty".into()),
                    dedupe_key: Some("inbox:god".into()),
                    meta_json: None,
                    now_ms: now_ms() as i64,
                },
            )
            .unwrap();

        state.pty.spawn(SpawnOptions {
            id: "pty-god".into(),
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
        let mut cancel_rx = state.events_tx.subscribe();
        state.delivery.notify(&state, "god");

        tokio::time::timeout(Duration::from_secs(2), async {
            loop {
                if state
                    .db
                    .lock()
                    .list_outbound(Some("god"), false)
                    .unwrap()
                    .is_empty()
                {
                    break;
                }
                let _ = cancel_rx.recv().await;
            }
        })
        .await
        .expect("stale inbox-nonempty item should be cancelled automatically");
        assert!(
            state
                .db
                .lock()
                .list_sent_receipts("god", 10)
                .unwrap()
                .is_empty(),
            "stale cancelled wake must not record a delivery receipt"
        );

        // Now enqueue Seed directly -> actor delivers to PTY and records receipt.
        let mut rx = state.events_tx.subscribe();
        let st_hook = state.clone();
        let hook_task = tokio::spawn(async move {
            while let Ok(ev) = rx.recv().await {
                if ev.channel == "pty:began" && ev.payload == "pty-god" {
                    st_hook.hooks.handle_hook(
                        "god",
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
        let mut done_rx = state.events_tx.subscribe();
        let seed_item = state
            .delivery
            .enqueue_and_notify(
                &state,
                EnqueueRequest {
                    agent_id: "god".into(),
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
                let receipts = state.db.lock().list_sent_receipts("god", 10).unwrap();
                if !receipts.is_empty() {
                    assert_eq!(receipts[0].kind, QueueItemKind::Seed);
                    assert_eq!(receipts[0].outcome, "submitted");
                    break;
                }
                let _ = done_rx.recv().await;
            }
        })
        .await
        .expect("DeliveryActor should deliver Seed item and write sent_receipt");
        hook_task.abort();
        let _ = hook_task.await;
        let active = state.db.lock().list_outbound(Some("god"), false).unwrap();
        assert!(!active.iter().any(|i| i.id == seed_item.id));

        state.delivery.clear_all();
        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }

    #[tokio::test]
    async fn native_god_turn_keeps_the_payload_and_records_transport_timing() {
        use axum::{Json, Router, routing::post};
        use serde_json::{Value, json};

        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("native-prompt-timing");
        let app = Router::new()
            .route("/api/session", post(|| async { Json(json!({"data":{"id":"ses_timing"}})) }))
            .route("/api/session/ses_timing/prompt", post(|Json(body): Json<Value>| async move {
                assert_eq!(body["text"], "quick check");
                assert_eq!(body["delivery"], "queue");
                Json(json!({"data":{"id":body["id"],"sessionID":"ses_timing","time":{"created":now_ms()}}}))
            }));
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let endpoint = format!("http://{}/", listener.local_addr().unwrap());
        let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        let inbox = md_providers::opencode_session::SessionInbox::new(
            &endpoint, "test-password".into(), "ses_timing".into(), None,
        ).unwrap();
        let item = state.db.lock().enqueue_outbound(EnqueueRequest {
            agent_id: "god".into(),
            kind: QueueItemKind::Human,
            priority: None,
            text: "quick check".into(),
            source: "human".into(),
            provider_hint: Some("opencode".into()),
            precondition: None,
            dedupe_key: None,
            meta_json: None,
            now_ms: now_ms() as i64,
        }).unwrap();
        let result = submit_native(&state, inbox, &item, item.text.clone()).await.unwrap();
        assert_eq!(result.proof, NATIVE_ADMISSION_PROOF);
        let timing = state.db.lock().recent_outbound_timings(Some("god"), 1).unwrap().pop().unwrap();
        assert_eq!(timing.queue_id, item.id);
        assert_eq!(timing.input_bytes, "quick check".len() as u64);
        assert_eq!(timing.submitted_bytes, Some(timing.input_bytes));
        assert_eq!(timing.session_id.as_deref(), Some("ses_timing"));
        assert!(timing.provider_inbox_created_at.unwrap() >= timing.submitted_at.unwrap());
        assert!(timing.admitted_at.unwrap() >= timing.provider_inbox_created_at.unwrap());
        server.abort();
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn manual_inbox_and_inline_delivery_have_one_owner() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("inbox-ownership");
        let enqueue = |id: &str| {
            let message = serde_json::json!({
                "id": id, "to": "designer", "act": "request", "body": "Make the export"
            });
            assert!(state.hive.lock().save_message(message, "god").unwrap().1);
            state.db.lock().enqueue_outbound(EnqueueRequest {
                agent_id: "designer".into(),
                kind: QueueItemKind::InboxWake,
                priority: None,
                text: "Make the export".into(),
                source: "server-enqueue".into(),
                provider_hint: Some("opencode".into()),
                precondition: Some("inbox-nonempty".into()),
                dedupe_key: Some(format!("inbox:designer:{id}")),
                meta_json: None,
                now_ms: 1000,
            }).unwrap()
        };
        let token = state.broker.lock().grant_capability("designer", vec![], false);
        let app = crate::build_router(state.clone());
        let drain = |body: &'static str| {
            use tower::ServiceExt;
            let request = axum::http::Request::post("/api/v1/hive/inbox/drain")
                .header("content-type", "application/json")
                .header("authorization", format!("Bearer {token}"))
                .body(axum::body::Body::from(body)).unwrap();
            let response = app.clone().oneshot(request);
            async move {
                let response = response.await.unwrap();
                serde_json::from_slice::<serde_json::Value>(
                    &axum::body::to_bytes(response.into_body(), 4096).await.unwrap(),
                ).unwrap()
            }
        };

        let manual = enqueue("manual-first");
        assert!(drain("{}").await["messages"][0].get("body").is_none());
        let mut events = state.events_tx.subscribe();
        let claim = drain(r#"{"claim":true}"#).await;
        assert_eq!(claim["messages"][0]["body"], "Make the export");
        assert!(state.db.lock().list_outbound(Some("designer"), false).unwrap().is_empty(),
            "the manual claim must clear the redundant wake immediately");
        let event = events.try_recv().unwrap();
        assert_eq!(event.channel, "queue:changed");
        assert_eq!(event.payload["cancelledId"], manual.id);
        assert_eq!(drain(r#"{"claim":true}"#).await, claim);
        assert!(claim_delivery(&state, "designer", 1000, &manual.id).is_none());
        let ack = r#"{"receipts":["manual-first"]}"#;
        assert_eq!(drain(ack).await["acknowledged"], serde_json::json!(["manual-first"]));
        assert_eq!(drain(ack).await["acknowledged"], serde_json::json!(["manual-first"]));

        let crash = enqueue("before-send");
        assert!(claim_delivery(&state, "designer", 1000, &crash.id).is_some());
        state.db.lock().recover_inflight_outbound(1100).unwrap();
        assert!(claim_delivery(&state, "designer", 1100, &crash.id).is_some());
        assert_eq!(drain(r#"{"claim":true}"#).await["messages"][0]["id"], "before-send");
        assert_eq!(state.db.lock().claim_provider_inbox("designer", "before-send", &crash.id, "ses_original").unwrap(),
            md_db::ProviderClaim::Unavailable);
        drain(r#"{"receipts":["before-send"]}"#).await;

        let inline = enqueue("inline");
        assert!(claim_delivery(&state, "designer", 1100, &inline.id).is_some());
        let db = &state.db;
        assert_eq!(db.lock().claim_provider_inbox("designer", "inline", &inline.id, "ses_original").unwrap(),
            md_db::ProviderClaim::Send);
        db.lock().recover_inflight_outbound(1200).unwrap();
        assert_eq!(drain(r#"{"claim":true}"#).await["count"], 0);
        assert!(!db.lock().cancel_outbound(&inline.id).unwrap());
        assert!(db.lock().promote_outbound_now(&inline.id, 1200).unwrap());
        assert_eq!(db.lock().claim_provider_inbox("designer", "inline", &inline.id, "ses_new").unwrap(),
            md_db::ProviderClaim::Unavailable);
        assert_eq!(db.lock().claim_provider_inbox("designer", "inline", &inline.id, "ses_original").unwrap(),
            md_db::ProviderClaim::Send);
        record_provider_consumption(&state, "designer", &inline.id, "ses_new");
        assert!(!state.hive.lock().inbox("designer").is_empty());
        record_provider_consumption(&state, "designer", &inline.id, "ses_original");
        assert_eq!(db.lock().outbound_delivery_status("designer", &inline.id).unwrap().unwrap().0, "delivered");
        assert!(state.hive.lock().inbox("designer").is_empty());
        assert_eq!(drain(r#"{"claim":true}"#).await["count"], 0);

        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn board_completion_retires_an_unadmitted_assignment_without_sending_it() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("board-first");
        {
            let mut hive = state.hive.lock();
            hive.add_task(serde_json::json!({
                "id":"ART", "status":"done", "assignee":"designer",
                "assignmentReceipt":"assignment-ready",
            })).unwrap();
            hive.save_message(serde_json::json!({
                "id":"assignment-ready", "to":"designer", "act":"request",
                "work":"ART", "body":"Make the export",
            }), "office").unwrap();
        }
        let item = state.db.lock().enqueue_outbound(EnqueueRequest {
            agent_id: "designer".into(),
            kind: QueueItemKind::InboxWake,
            priority: None,
            text: "Make the export".into(),
            source: "server-enqueue".into(),
            provider_hint: Some("opencode".into()),
            precondition: Some("inbox-nonempty".into()),
            dedupe_key: Some("inbox:designer:assignment-ready".into()),
            meta_json: None,
            now_ms: 10,
        }).unwrap();
        assert!(claim_delivery(&state, "designer", 10, &item.id).is_none());
        assert!(!state.db.lock().provider_owns_outbound(&item.id).unwrap());
        assert!(state.hive.lock().inbox("designer").is_empty());
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn oversized_prompts_offload_to_hive_temp_prompts_file() {
        let root = std::env::temp_dir().join(format!("md-temp-prompt-{}", now_ms()));
        std::fs::create_dir_all(&root).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();

        let small = OutboundQueueItem {
            id: "oq-small".into(),
            agent_id: "designer".into(),
            kind: QueueItemKind::Human,
            priority: 50,
            text: "short prompt".into(),
            source: "human".into(),
            provider_hint: None,
            precondition: None,
            dedupe_key: None,
            state: md_db::QueueItemState::Queued,
            attempts: 0,
            next_attempt_at: 0,
            last_error: None,
            meta_json: None,
            created_at: 0,
            updated_at: 0,
        };
        assert_eq!(prepare_submission_payload(&state, &small), "short prompt");

        let huge_body = "Z".repeat(70_000);
        let huge = OutboundQueueItem {
            id: "oq-huge-1".into(),
            text: huge_body.clone(),
            ..small
        };
        let pointed = prepare_submission_payload(&state, &huge);
        let expected_file = root.join("hive/temp-prompts/oq-huge-1.md");
        assert!(expected_file.is_file());
        assert_eq!(std::fs::read_to_string(&expected_file).unwrap(), huge_body);
        assert!(pointed.contains("oq-huge-1.md"));
        assert!(pointed.len() < 512);

        std::fs::remove_dir_all(&root).ok();
    }

    #[test]
    fn concurrent_hive_messages_with_distinct_ids_do_not_drop_payloads() {
        let root = std::env::temp_dir().join(format!("md-msg-dedupe-{}", now_ms()));
        std::fs::create_dir_all(&root).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();
        state.hive.lock().ensure_hive().unwrap();

        crate::routes_hive::deliver_or_enqueue_message(
            &state,
            "god",
            "First message".into(),
            None,
            Some("msg-1"),
        );
        crate::routes_hive::deliver_or_enqueue_message(
            &state,
            "god",
            "Second message".into(),
            None,
            Some("msg-2"),
        );
        // Duplicate msg-2 must still coalesce cleanly.
        crate::routes_hive::deliver_or_enqueue_message(
            &state,
            "god",
            "Second message".into(),
            None,
            Some("msg-2"),
        );

        let items = state.db.lock().list_outbound(Some("god"), false).unwrap();
        assert_eq!(items.len(), 2);
        assert!(items.iter().any(|i| i.text == "First message"));
        assert!(items.iter().any(|i| i.text == "Second message"));

        std::fs::remove_dir_all(&root).ok();
    }

    #[test]
    fn provider_concurrency_limit_holds_same_provider_turns_only() {
        let root = std::env::temp_dir().join(format!("md-conc-limit-{}", now_ms()));
        std::fs::create_dir_all(&root).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({
                "harnessHome": root,
                "maxConcurrentPerProvider": 2
            }))
            .unwrap();

        {
            let mut models = state.hooks.model_by_id.lock();
            models.insert("a1".into(), "evren/glm-5.3".into());
            models.insert("a2".into(), "evren/deepseek-v4.1".into());
            models.insert("a3".into(), "evren/glm-5.3".into());
            models.insert("other".into(), "anthropic/claude-sonnet-4".into());
        }
        let now = now_ms();
        {
            let mut proof = state.hooks.proof.lock();
            proof.note(Some("a1"), "UserPromptSubmit", None, None, None, now);
            proof.note(Some("a2"), "UserPromptSubmit", None, None, None, now);
        }

        // Two evren agents are already active -> a3 is held for InboxWake/Human,
        // Seeds also generate model turns. Only Control and other providers pass.
        assert!(blocks_item_delivery(&state, "a3", QueueItemKind::InboxWake));
        assert!(blocks_item_delivery(&state, "a3", QueueItemKind::Human));
        assert!(!blocks_item_delivery(&state, "a3", QueueItemKind::Control));
        assert!(blocks_item_delivery(&state, "a3", QueueItemKind::Seed));
        assert!(!blocks_item_delivery(&state, "other", QueueItemKind::InboxWake));

        // Once a2 finishes its turn, a3 is unblocked.
        state
            .hooks
            .proof
            .lock()
            .note(Some("a2"), "Stop", None, None, None, now + 1);
        assert!(!blocks_item_delivery(&state, "a3", QueueItemKind::InboxWake));

        // Atomic lease reservation prevents thundering-herd races before UserPromptSubmit fires:
        // a1 already has an open turn (1/2); a3 acquires the 2nd slot -> a4 is blocked until a3 releases.
        state
            .hooks
            .model_by_id
            .lock()
            .insert("a4".into(), "evren/glm-5.3".into());
        assert!(state
            .delivery
            .try_acquire_provider_slot(&state, "a3", QueueItemKind::InboxWake));
        assert!(!state
            .delivery
            .try_acquire_provider_slot(&state, "a4", QueueItemKind::InboxWake));
        state.delivery.release_provider_slot("a3");
        assert!(state
            .delivery
            .try_acquire_provider_slot(&state, "a4", QueueItemKind::InboxWake));

        std::fs::remove_dir_all(&root).ok();
    }

    #[test]
    fn office_workflow_recovery_discards_a_queued_legacy_resident_seed() {
        let (dir, _home, state) = crate::routes_hive::tests::hive_test_state("resident-old-seed");
        let now = now_ms() as i64;
        let item = state.db.lock().enqueue_outbound(EnqueueRequest {
            agent_id: "designer".into(),
            kind: QueueItemKind::Seed,
            priority: Some(1),
            text: "Start from the assignment".into(),
            source: "wake-seed".into(),
            provider_hint: Some("opencode".into()),
            precondition: None,
            dedupe_key: None,
            meta_json: None,
            now_ms: now,
        }).unwrap();
        assert!(claim_delivery(&state, "designer", now, &item.id).is_none());
        let rows = state.db.lock().list_outbound(Some("designer"), true).unwrap();
        assert_eq!(rows[0].last_error.as_deref(), Some("resident-startup-is-passive"));
        std::fs::remove_dir_all(dir).ok();
    }
}
