//! Background hive pollers: spawn/hire request processors, wake tick,
//! circuit-breaker & stall watchdogs, quota detector, log hygiene, and compaction.

pub use crate::hive_poller_maintenance::run_compact_and_clear_requests;
pub use crate::hive_poller_maintenance::{
    PressureCompactRecord, run_context_trigger_tick,
};
pub use crate::hive_poller_wake::{
    handoff_path_for, inbox_wake_for, last_session_kept, process_outboxes_tick,
    run_worker_wake_tick_with,
};
pub(crate) use crate::hive_poller_wake::{escalate_human_ask_from_message, reconcile_human_qa_states};

use crate::hive_poller_maintenance::{evaluate_circuit_breaker_tick, run_scheduled_missions};
use crate::hive_poller_wake::{run_wake_filing_quiet_tick, run_worker_wake_tick};
use crate::hive_spawn_hire::{process_hire_requests, process_spawn_requests};
use crate::routes_hive::now_ms;
use crate::state::AppState;
use crate::worker_lifecycle::{gc_preserved_worktrees, prune_exited_workers};
use serde_json::Value;
use std::collections::HashMap;
use std::path::PathBuf;

pub(crate) struct AppSubmitHooks<'a>(pub &'a AppState);

impl md_pty::submitter::SubmitHooks for AppSubmitHooks<'_> {
    fn prompt_seen(&self, agent_id: &str, since_ms: u64, tail: &str) -> bool {
        self.0
            .hooks
            .proof
            .lock()
            .prompt_seen(agent_id, since_ms, tail)
    }

    fn activity_seen(&self, agent_id: &str, since_ms: u64) -> bool {
        self.0
            .hooks
            .proof
            .lock()
            .activity_seen(agent_id, since_ms)
    }

    fn event_seen(&self, agent_id: &str, since_ms: u64, events: &[&str]) -> bool {
        self.0
            .hooks
            .proof
            .lock()
            .event_seen(agent_id, since_ms, events)
    }

    fn ask_open(&self, agent_id: &str) -> bool {
        self.0.hooks.proof.lock().ask_open(agent_id)
    }

    fn compact_running_since(
        &self,
        agent_id: &str,
        since_ms: u64,
        max_ms: u64,
        now_ms: u64,
    ) -> u64 {
        self.0
            .hooks
            .proof
            .lock()
            .compact_running_since(agent_id, since_ms, max_ms, now_ms)
    }

    fn turn_open(&self, agent_id: &str, now_ms: u64) -> bool {
        self.0
            .hooks
            .proof
            .lock()
            .turn_open(agent_id, now_ms, 180_000)
    }
}

pub(crate) struct AppScreenProbe<'a> {
    pty: &'a md_pty::manager::PtyManager,
}

impl<'a> AppScreenProbe<'a> {
    pub(crate) fn new(state: &'a AppState) -> Self {
        Self::from_pty(&state.pty)
    }

    pub(crate) fn from_pty(pty: &'a md_pty::manager::PtyManager) -> Self {
        Self { pty }
    }
}

impl md_pty::submitter::ScreenProbe for AppScreenProbe<'_> {
    fn probe<'a>(
        &'a self,
        pty_id: &'a str,
    ) -> std::pin::Pin<
        Box<
            dyn std::future::Future<Output = Option<md_pty::submitter::TerminalProbeReply>>
                + Send
                + 'a,
        >,
    > {
        let reply = self.pty.screen_lines(pty_id).map(|lines| {
            let safe = !md_pty::screen::prompt_on_screen(&lines)
                && !md_pty::screen::box_has_unsent_draft(&lines);
            md_pty::submitter::TerminalProbeReply {
                id: "in-process".to_string(),
                lines: Some(lines),
                safe,
                pooled: false,
            }
        });
        Box::pin(async move { reply })
    }
}

pub(crate) async fn probe_terminal_safe(state: &AppState, pty_id: &str) -> bool {
    let Some(lines) = state.pty.screen_lines(pty_id) else {
        return true;
    };
    !md_pty::screen::prompt_on_screen(&lines) && !md_pty::screen::box_has_unsent_draft(&lines)
}

pub fn opencode_log_path(state: &AppState) -> PathBuf {
    md_providers::opencode_log_path_for(
        state.harness_home().as_deref(),
        dirs::home_dir().as_deref(),
    )
}

pub fn parse_opencode_quota_error_line(line: &str) -> Option<(String, String)> {
    md_providers::parse_opencode_quota_error_line(line).map(|a| (a.session_id, a.reset_at))
}

fn process_opencode_quota_chunk(
    state: &AppState,
    chunk: &str,
    notified: &std::sync::Arc<parking_lot::Mutex<std::collections::HashSet<(String, String)>>>,
) {
    let mut errors: Vec<(String, String)> = Vec::new();
    for line in chunk.lines() {
        if let Some(pair) = parse_opencode_quota_error_line(line) {
            errors.push(pair);
        }
    }
    if errors.is_empty() {
        return;
    }
    let sessions_snapshot: Vec<(String, String)> = {
        let map = state.hooks.session_by_id.lock();
        map.iter().map(|(aid, sid)| (aid.clone(), sid.clone())).collect()
    };
    let reg = state.hive.lock().registry();

    for (sid, reset_at) in errors {
        for (agent_id, active_sid) in &sessions_snapshot {
            if active_sid != &sid {
                continue;
            }
            let archived = reg
                .get("agents")
                .and_then(|a| a.get(agent_id))
                .and_then(|info| info.get("archived"))
                .and_then(|v| v.as_bool())
                .unwrap_or(false);
            if archived {
                continue;
            }
            let pty_id = format!("pty-{agent_id}");
            if state.pty.info(&pty_id).is_none() {
                continue;
            }
            if !notified
                .lock()
                .insert((agent_id.clone(), sid.clone()))
            {
                continue;
            }
            state.note_provider_quota_pause(
                agent_id,
                "Free usage limit reached",
                (!reset_at.is_empty()).then_some(reset_at.as_str()),
            );
            let mut task_changed = false;
            {
                let mut hive = state.hive.lock();
                let _ = hive.patch_agent_field(agent_id, "sleeping", Some(Value::Bool(false)));
                let _ = hive.patch_agent_field(agent_id, "status", Some(Value::String("idle".to_string())));
                let tasks_val = hive.tasks();
                let blocked_patch: serde_json::Map<String, Value> =
                    [("status".to_string(), Value::String("blocked".to_string()))]
                        .into_iter()
                        .collect();
                if let Some(arr) = tasks_val.get("tasks").and_then(Value::as_array) {
                    for t in arr {
                        let assigned =
                            t.get("assignee").and_then(Value::as_str) == Some(agent_id.as_str());
                        let doing = t.get("status").and_then(Value::as_str) == Some("doing");
                        let has_open_qa = md_hive::dag::open_human_qa_count(t) > 0;
                        if assigned
                            && doing
                            && !has_open_qa
                            && let Some(tid) = t.get("id").and_then(Value::as_str)
                            && hive.patch_task(tid, &blocked_patch).unwrap_or(false)
                        {
                            task_changed = true;
                            tracing::warn!(event = "task_blocked", task_id = tid, %agent_id, reason = "provider_quota", "Office task blocked");
                        }
                    }
                }
                let recipient = if agent_id == "god" { "human" } else { "god" };
                let _ = hive.send_message(
                    serde_json::json!({
                        "to": recipient,
                        "act": "inform",
                        "subject": format!("[quota exhausted] {agent_id}"),
                        "body": format!("Agent `{agent_id}` hit free usage limit (session `{sid}`{}). Active work marked blocked until recovered or model switched.", if reset_at.is_empty() { String::new() } else { format!(", resetAt={reset_at}") }),
                    }),
                    "temps",
                );
                hive.append_log(&serde_json::json!({
                    "kind": "credit-exhausted",
                    "agentId": agent_id,
                    "sessionId": sid,
                    "provider": "opencode",
                }));
            }
            if task_changed {
                crate::routes_hive::emit_tasks_changed(state);
            }
            state.emit("hive:registryChanged", Value::Null);
            {
                let home = state.harness_home();
                let mut store = state.roster.lock();
                if let Some(mut snap) = store.read(home.as_deref()) {
                    let mut updated = false;
                    for item in &mut snap.agents {
                        if item.get("id").and_then(|v| v.as_str()) == Some(agent_id.as_str())
                            && let Some(obj) = item.as_object_mut()
                        {
                            obj.insert("status".to_string(), Value::String("idle".to_string()));
                            obj.insert("action".to_string(), Value::String("quota reached".to_string()));
                            obj.remove("carrying");
                            updated = true;
                            break;
                        }
                    }
                    if updated {
                        let _ = store.write(home.as_deref(), &snap);
                    }
                }
            }
            state.emit(
                "provider:freeMessagesExhausted",
                serde_json::json!({
                    "agentId": agent_id,
                    "ptyId": pty_id,
                    "message": "Free usage limit reached",
                    "resetAt": reset_at,
                }),
            );
            state.emit(
                "hive:hookEvent",
                serde_json::json!({
                    "agentId": agent_id,
                    "event": "Stop",
                    "sessionId": sid,
                }),
            );
            crate::routes_diagnostics::emit_flow_health(state);
        }
    }
}

fn run_watchdog_tick(state: &AppState) {
    let alerts = state.supervisor.lock().evaluate_watchdog(
        now_ms(),
        md_hive::supervisor::DEFAULT_MCP_WARN_MS,
        md_hive::supervisor::DEFAULT_MCP_HANG_MS,
        md_hive::supervisor::DEFAULT_TOOL_WARN_MS,
    );
    if alerts.is_empty() {
        return;
    }
    state.sync_hive_home();
    for alert in alerts {
        let elapsed_s = alert.elapsed_ms / 1000;
        let kind_label = match alert.kind {
            md_hive::supervisor::WatchdogAlertKind::McpStalled => "MCP stall",
            md_hive::supervisor::WatchdogAlertKind::ToolStalled => "Tool stall",
        };
        let recipient = if alert.agent_id == "god" { "human" } else { "god" };
        let subj = format!(
            "[{kind_label}] {} stuck in `{}` ({elapsed_s}s)",
            alert.agent_id, alert.tool_name
        );
        let body = format!(
            "Watchdog detected `{}` (`{kind_label}`) open for {elapsed_s}s without completion hook.\nInspect `{}` or click Recover Agent in Advance.",
            alert.tool_name, alert.agent_id
        );
        let _ = crate::routes_hive::send_hive_message(state,
            serde_json::json!({
                "to": recipient,
                "act": "inform",
                "subject": subj,
                "body": body,
            }),
            "temps",
        );
    }
    crate::routes_diagnostics::emit_flow_health(state);
}

fn run_log_hygiene_tick(state: &AppState) {
    let oc_log = opencode_log_path(state);
    let _ = md_providers::rotate_log_if_needed(
        &oc_log,
        md_providers::DEFAULT_MAX_LOG_BYTES,
        md_providers::DEFAULT_KEEP_ROTATIONS,
    );
    if let Some(home) = state.harness_home() {
        let hive_log = home.join("hive/log.jsonl");
        let _ = md_providers::rotate_log_if_needed(
            &hive_log,
            md_providers::DEFAULT_MAX_LOG_BYTES,
            md_providers::DEFAULT_KEEP_ROTATIONS,
        );
        let _ = md_providers::prune_crashes_dir(
            &home.join("hive/crashes"),
            md_providers::DEFAULT_KEEP_CRASH_LOGS,
        );
    }
}

fn run_opencode_quota_tick(
    state: &AppState,
    offset: &mut Option<u64>,
    notified: &std::sync::Arc<parking_lot::Mutex<std::collections::HashSet<(String, String)>>>,
) {
    use std::io::{Read, Seek, SeekFrom};
    let path = opencode_log_path(state);
    let Ok(mut file) = std::fs::File::open(&path) else {
        return;
    };
    let Ok(meta) = file.metadata() else {
        return;
    };
    let len = meta.len();
    let Some(prev) = *offset else {
        *offset = Some(len);
        return;
    };
    let mut start = if len < prev { 0 } else { prev };
    if len.saturating_sub(start) > 256 * 1024 {
        start = len.saturating_sub(256 * 1024);
    }
    if start >= len {
        return;
    }
    if file.seek(SeekFrom::Start(start)).is_err() {
        return;
    }
    let mut buf = Vec::with_capacity((len - start) as usize);
    if file.read_to_end(&mut buf).is_err() {
        return;
    }
    *offset = Some(len);
    let chunk = String::from_utf8_lossy(&buf);
    process_opencode_quota_chunk(state, &chunk, notified);
}

struct PollerState {
    ticks: u64,
    last_cadence_run: HashMap<&'static str, u64>,
    last_pressure_compact: HashMap<String, PressureCompactRecord>,
    last_wake_by_agent: HashMap<String, u64>,
    opencode_log_offset: Option<u64>,
}

impl PollerState {
    fn new() -> Self {
        Self {
            ticks: 0,
            last_cadence_run: HashMap::new(),
            last_pressure_compact: HashMap::new(),
            last_wake_by_agent: HashMap::new(),
            opencode_log_offset: None,
        }
    }
}

fn run_hive_poller_tick(state: &AppState, ps: &mut PollerState) {
    let started = std::time::Instant::now();
    ps.ticks += 1;
    process_outboxes_tick(state);
    process_spawn_requests(state);
    process_hire_requests(state);
    prune_exited_workers(state);
    if ps.ticks.is_multiple_of(4) {
        crate::routes_integrations::retry_webhook_handoffs(state);
        reconcile_human_qa_states(state);
        if let Err(error) = crate::routes_hive_orchestration::reconcile_handoffs(state, None) {
            tracing::warn!(reason = %error.message, "Hive handoff will retry");
        }
        crate::delivery_actor::reconcile_provider_inbox(state);
        run_wake_filing_quiet_tick(state);
        run_compact_and_clear_requests(state);
        run_scheduled_missions(state);
        run_context_trigger_tick(
            state,
            &mut ps.last_cadence_run,
            &mut ps.last_pressure_compact,
        );
        run_opencode_quota_tick(
            state,
            &mut ps.opencode_log_offset,
            &state.quota_paused_sessions,
        );
        crate::blockers::dispatch_ask_me_webhook(state);
    }
    if ps.ticks == 1 || ps.ticks.is_multiple_of(8) {
        let quota_snapshot = state.quota_paused_sessions.lock().clone();
        run_worker_wake_tick(
            state,
            &mut ps.last_wake_by_agent,
            &state.wake_failures,
            &quota_snapshot,
        );
        evaluate_circuit_breaker_tick(state);
        run_sign_in_check_tick(state);
        run_watchdog_tick(state);
        crate::hive_bootstrap::sync_fleet_json(state);
    }
    let elapsed_ms = started.elapsed().as_millis() as u64;
    record_poller_tick_ms(elapsed_ms);
    if elapsed_ms > 250 {
        tracing::debug!(
            tick = ps.ticks,
            elapsed_ms,
            "hive_poller fast tick exceeded 250ms budget"
        );
    }
}

static LAST_SUCCESS: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);
static POLLER_FAILURES: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);

pub(crate) fn poller_ready() -> bool {
    poller_status() == "ready"
}

pub(crate) fn poller_status() -> &'static str {
    use std::sync::atomic::Ordering;
    let last = LAST_SUCCESS.load(Ordering::Acquire);
    if last == 0 && POLLER_FAILURES.load(Ordering::Relaxed) == 0 {
        "starting"
    } else if last != 0 && now_ms().saturating_sub(last) < 15_000 {
        "ready"
    } else {
        "stalled"
    }
}

static RECENT_TICKS: parking_lot::Mutex<std::collections::VecDeque<u64>> =
    parking_lot::Mutex::new(std::collections::VecDeque::new());

static POLLER_TOTAL_TICKS: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);
static POLLER_LAST_TICK_MS: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);
static POLLER_MAX_TICK_MS: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);
static POLLER_SLOW_TICKS: std::sync::atomic::AtomicU64 = std::sync::atomic::AtomicU64::new(0);

fn record_poller_tick_ms(elapsed_ms: u64) {
    use std::sync::atomic::Ordering;
    {
        let mut window = RECENT_TICKS.lock();
        if window.len() == 128 { window.pop_front(); }
        window.push_back(elapsed_ms);
    }
    LAST_SUCCESS.store(now_ms(), Ordering::Release);
    POLLER_TOTAL_TICKS.fetch_add(1, Ordering::Relaxed);
    POLLER_LAST_TICK_MS.store(elapsed_ms, Ordering::Relaxed);
    POLLER_MAX_TICK_MS.fetch_max(elapsed_ms, Ordering::Relaxed);
    if elapsed_ms > 250 {
        POLLER_SLOW_TICKS.fetch_add(1, Ordering::Relaxed);
    }
}

pub(crate) fn poller_metrics_snapshot() -> Value {
    use std::sync::atomic::Ordering;
    let mut samples = RECENT_TICKS.lock().iter().copied().collect::<Vec<_>>();
    samples.sort_unstable();
    let percentile = |p: usize| samples.get((samples.len() * p).div_ceil(100).saturating_sub(1)).copied();
    serde_json::json!({
        "p50TickMs": percentile(50),
        "p95TickMs": percentile(95),
        "lastSuccessAt": LAST_SUCCESS.load(Ordering::Acquire),
        "failedTicks": POLLER_FAILURES.load(Ordering::Relaxed),
        "totalTicks": POLLER_TOTAL_TICKS.load(Ordering::Relaxed),
        "lastTickMs": POLLER_LAST_TICK_MS.load(Ordering::Relaxed),
        "maxTickMs": POLLER_MAX_TICK_MS.load(Ordering::Relaxed),
        "slowTicks": POLLER_SLOW_TICKS.load(Ordering::Relaxed),
    })
}

fn run_slow_housekeeping_tick(state: &AppState) {
    gc_preserved_worktrees(state);
    run_log_hygiene_tick(state);
    crate::hive_poller_maintenance::run_idle_sleep_tick(state);
    crate::hive_poller_maintenance::run_temp_wrapup_nudge_tick(state);
}

fn detect_sign_in_prompt(lines: &[String]) -> Option<&'static str> {
    let joined = lines.join("\n").to_ascii_lowercase();
    if joined.contains("accounts.google.com/o/oauth2")
        || joined.contains("agy login")
        || joined.contains("sign in to antigravity")
    {
        return Some("Antigravity requires sign-in before this agent can continue.");
    }
    if joined.contains("not logged in")
        || joined.contains("authentication required")
        || joined.contains("please sign in")
        || joined.contains("sign in required")
        || joined.contains("invalid api key")
    {
        return Some("Provider sign-in or authentication is required before this agent can continue.");
    }
    None
}

fn run_sign_in_check_tick(state: &AppState) {
    let now = now_ms();
    let mut changed = false;
    for entry in state.pty.list() {
        let agent_id = entry.id.strip_prefix("pty-").unwrap_or(&entry.id);
        let Some(lines) = state.pty.screen_lines(&entry.id) else {
            continue;
        };
        let Some(reason) = detect_sign_in_prompt(&lines) else {
            continue;
        };
        let already = state
            .supervisor
            .lock()
            .agent_state(agent_id)
            .is_some_and(|s| s.sign_in_reason.is_some());
        if already {
            continue;
        }
        let provider = state.resolve_agent_provider(None, agent_id);
        state
            .supervisor
            .lock()
            .note_sign_in_required(agent_id, provider.as_deref(), reason, now);
        changed = true;
    }
    if changed {
        crate::routes_diagnostics::emit_flow_health(state);
        crate::blockers::dispatch_ask_me_webhook(state);
    }
}

pub fn spawn_hive_poller(state: AppState) {
    let (_tx, rx) = tokio::sync::watch::channel(false);
    spawn_hive_poller_until(state, rx);
}

pub(crate) fn spawn_hive_poller_until(
    state: AppState,
    mut shutdown: tokio::sync::watch::Receiver<bool>,
) {
    // Dedicated slow-housekeeping loop (worktree GC, log hygiene, idle sleep, wrap-up nudges)
    // so slow git/filesystem maintenance never delays 750ms outbox/spawn dispatch.
    let hk_state = state.clone();
    let mut hk_shutdown = shutdown.clone();
    tokio::spawn(async move {
        let period = std::time::Duration::from_secs(60);
        let mut interval = tokio::time::interval_at(tokio::time::Instant::now() + period, period);
        interval.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
        loop {
            tokio::select! {
                _ = interval.tick() => {}
                Ok(()) = hk_shutdown.changed() => {
                    if *hk_shutdown.borrow() {
                        break;
                    }
                }
            }
            if *hk_shutdown.borrow() {
                break;
            }
            let Ok(maintenance_guard) = hk_state.maintenance.clone().try_read_owned() else {
                continue;
            };
            let st = hk_state.clone();
            let _ = tokio::task::spawn_blocking(move || {
                let _guard = maintenance_guard;
                run_slow_housekeeping_tick(&st);
            })
            .await;
        }
    });

    tokio::spawn(async move {
        let mut interval = tokio::time::interval(std::time::Duration::from_millis(750));
        interval.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
        let mut ps = PollerState::new();
        let mut epoch = state.reset_epoch.load(std::sync::atomic::Ordering::Acquire);
        loop {
            tokio::select! {
                _ = interval.tick() => {}
                Ok(()) = shutdown.changed() => {
                    if *shutdown.borrow() {
                        break;
                    }
                }
            }
            if *shutdown.borrow() {
                break;
            }
            let Ok(maintenance_guard) = state.maintenance.clone().try_read_owned() else {
                continue;
            };
            let st = state.clone();
            let current = state.reset_epoch.load(std::sync::atomic::Ordering::Acquire);
            if current != epoch {
                ps = PollerState::new();
                epoch = current;
            }
            ps = tokio::task::spawn_blocking(move || {
                let _guard = maintenance_guard;
                run_hive_poller_tick(&st, &mut ps);
                ps
            })
            .await
            .unwrap_or_else(|error| {
                POLLER_FAILURES.fetch_add(1, std::sync::atomic::Ordering::Relaxed);
                LAST_SUCCESS.store(0, std::sync::atomic::Ordering::Release);
                tracing::error!(%error, "Hive poller failed, restarting tick state");
                PollerState::new()
            });
            if ps.ticks.is_multiple_of(4) {
                crate::resident_reassignment::tick(&state).await;
            }
        }
    });
}

#[cfg(test)]
mod tests {
    use super::AppScreenProbe;
    use md_pty::manager::{PtyManager, SpawnOptions};
    use md_pty::submitter::ScreenProbe;

    #[tokio::test]
    async fn screen_probe_reads_in_process_vt_grid_headlessly() {
        let pty = PtyManager::new();
        pty.spawn(SpawnOptions {
            id: "pty-probe".into(),
            cwd: "/tmp".into(),
            command: "/bin/sh".into(),
            args: vec![
                "-c".into(),
                "printf '\\033[?1049h\\033[2;1HWould you like to run rm -rf?\\033[3;1HPress enter to confirm or esc to cancel'; sleep 5".into(),
            ],
            cols: Some(80),
            rows: Some(24),
            env: std::collections::HashMap::new(),
            provider: None,
            resume: None,
            shell_script: None,
            hive: None,
        });
        let probe = AppScreenProbe::from_pty(&pty);

        let reply = tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if let Some(r) = probe.probe("pty-probe").await
                    && !r.safe
                {
                    return r;
                }
                tokio::time::sleep(std::time::Duration::from_millis(20)).await;
            }
        })
        .await
        .expect("in-process AppScreenProbe should detect rendered approval dialog without WS client");
        assert!(!reply.safe);
        assert!(reply
            .lines
            .as_ref()
            .is_some_and(|ls| md_pty::screen::prompt_on_screen(ls)));
        let _ = pty.kill("pty-probe");
    }
}
