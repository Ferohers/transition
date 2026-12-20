//! Background hive maintenance ticks: circuit breaker evaluation, compact/clear
//! request queue processing, scheduled missions, and context-trigger ticks.

use crate::routes_hive::{deliver_or_enqueue, now_ms, wake_agent_pty};
use crate::state::AppState;
use md_db::{EnqueueRequest, QueueItemKind};
use md_hive::switch_clear::{clear_command_for_provider, compaction_command_for_provider};
use serde_json::Value;
use std::collections::HashMap;
use std::path::PathBuf;

pub(crate) fn evaluate_circuit_breaker_tick(state: &AppState) {
    let usage_rows = crate::routes_usage_memory_kg::collect_agent_usage_rows(state);
    if usage_rows.is_empty() {
        return;
    }
    let mut caps = HashMap::new();
    {
        let mut cfg_store = state.config.lock();
        let cfg = cfg_store.read();
        if let Some(limits) = cfg.extra.get("tokenLimits").and_then(|v| v.as_object()) {
            for (aid, entry) in limits {
                if aid == "office" {
                    continue;
                }
                let cap_opt = entry
                    .as_u64()
                    .or_else(|| entry.get("cap").and_then(|c| c.as_u64()));
                if let Some(c) = cap_opt.filter(|&c| c > 0) {
                    caps.insert(aid.clone(), c);
                }
            }
        }
    }
    for w in state.workers.lock().iter() {
        if let Some(tc) = w.token_cap.filter(|&c| c > 0) {
            caps.entry(w.worker_id.clone()).or_insert(tc);
        }
    }
    let inputs: Vec<md_hive::breaker::BreakerUsageInput> = usage_rows
        .into_iter()
        .map(|(agent_id, u)| md_hive::breaker::BreakerUsageInput {
            agent_id,
            work_tokens: u
                .input_tokens
                .saturating_add(u.output_tokens)
                .saturating_add(u.cache_write_tokens),
            output_tokens: u.output_tokens,
            usd: u.estimated_cost_usd,
        })
        .collect();

    let decisions = state
        .breaker
        .lock()
        .tick_spend_and_velocity(&inputs, &caps, now_ms());

    for dec in decisions {
        if (dec.changed || dec.action != md_hive::breaker::BreakerAction::None)
            && let Ok(val) = serde_json::to_value(&dec.state)
        {
            state.emit("control:breakerState", val);
        }
        let blocked_patch: serde_json::Map<String, Value> =
            [("status".to_string(), Value::String("blocked".to_string()))]
                .into_iter()
                .collect();
        match dec.action {
            md_hive::breaker::BreakerAction::Stop => {
                state.control.lock().halt(&dec.state.agent_id);
                let pty_id = format!("pty-{}", dec.state.agent_id);
                state.delivery.native.remove(&pty_id);
                let _ = state.pty.kill(&pty_id);
                state.supervisor.lock().note_breaker_stop(
                    &dec.state.agent_id,
                    &dec.state.reason,
                    now_ms(),
                );
                state.sync_hive_home();
                {
                    let mut hive = state.hive.lock();
                    let tasks_val = hive.tasks();
                    if let Some(arr) = tasks_val.get("tasks").and_then(Value::as_array) {
                        for t in arr {
                            let assigned = t.get("assignee").and_then(Value::as_str)
                                == Some(dec.state.agent_id.as_str());
                            let doing = t.get("status").and_then(Value::as_str) == Some("doing");
                            if assigned
                                && doing
                                && let Some(tid) = t.get("id").and_then(Value::as_str)
                            {
                                let _ = hive.patch_task(tid, &blocked_patch);
                            }
                        }
                    }
                    let recipient = if dec.state.agent_id == "god" { "human" } else { "god" };
                    let _ = hive.send_message(
                        serde_json::json!({
                            "to": recipient,
                            "act": "inform",
                            "subject": format!("[circuit breaker] halted {}", dec.state.agent_id),
                            "body": format!("Circuit breaker halted `{}`: {}", dec.state.agent_id, dec.state.reason),
                        }),
                        "temps",
                    );
                }
                crate::routes_diagnostics::emit_flow_health(state);
            }
            md_hive::breaker::BreakerAction::Steer | md_hive::breaker::BreakerAction::Constrain => {
                deliver_or_enqueue(
                    state,
                    &dec.state.agent_id,
                    format!("[CIRCUIT BREAKER {:?}] {}", dec.state.level, dec.state.reason),
                    None,
                );
            }
            md_hive::breaker::BreakerAction::None => {}
        }
    }
}

/// Returns true when `agent_id` can safely receive a background `/compact` command now:
/// live PTY, not sleeping or halted on human/quota/breaker/crash, no ask modal or compaction
/// already in flight, and at a turn boundary unless `force` is true.
pub(crate) fn can_background_compact_now(
    state: &AppState,
    agent_id: &str,
    agent_entry: Option<&Value>,
    force: bool,
    now: u64,
) -> bool {
    if agent_entry
        .and_then(|a| a.get("sleeping"))
        .and_then(Value::as_bool)
        .unwrap_or(false)
    {
        return false;
    }
    let supervisor_blocks = {
        let sup = state.supervisor.lock();
        sup.blocks_background_compact(agent_id, force)
            || (!force
                && sup.agent_state(agent_id).is_none()
                && agent_entry
                    .and_then(|a| a.get("status"))
                    .and_then(Value::as_str)
                    == Some("working"))
    };
    if supervisor_blocks || crate::resident_reassignment::holds_delivery(state, agent_id) {
        return false;
    }
    let pty_id = format!("pty-{agent_id}");
    let Some(pty_info) = state.pty.info(&pty_id) else {
        return false;
    };
    if !force && crate::opencode_delivery::native_turn_open(state, agent_id) {
        return false;
    }
    let proof = state.hooks.proof.lock();
    if proof.ask_open(agent_id) {
        return false;
    }
    proof.compact_running_since(
        agent_id,
        pty_info.started_at,
        md_pty::submitter::COMPACT_WAIT_MAX_MS,
        now,
    ) == 0
}

pub fn run_compact_and_clear_requests(state: &AppState) {
    let Some(home) = state.harness_home() else {
        return;
    };
    let hive_root = home.join("hive");
    let now = now_ms();
    let reg = state.hive.lock().registry();
    let agents_map = reg.get("agents").and_then(|v| v.as_object());
    let (compact_focus, compact_force, ct_clear_rule) = {
        let mut store = state.config.lock();
        let cfg = store.read();
        let ct = crate::routes_catalog::merged_context_trigger(cfg.extra.get("contextTrigger"));
        let compact_rule = ct.get("compact");
        let focus = compact_rule
            .and_then(|v| v.get("message"))
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .to_string();
        let force = compact_rule
            .and_then(|v| v.get("force"))
            .and_then(Value::as_bool)
            .unwrap_or(false);
        let clear_rule = ct
            .get("clear")
            .cloned()
            .unwrap_or_else(|| serde_json::json!({ "enabled": true }));
        (focus, force, clear_rule)
    };

    for (dir_name, is_clear) in [("compact-requests", false), ("clear-requests", true)] {
        let dir = hive_root.join(dir_name);
        let Ok(entries) = std::fs::read_dir(&dir) else {
            continue;
        };
        let mut files: Vec<PathBuf> = entries
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.is_file() && p.extension().and_then(|s| s.to_str()) == Some("json"))
            .collect();
        files.sort();
        for path in files {
            let fname = path
                .file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_else(|| "req.json".to_string());
            let Ok(raw) = std::fs::read_to_string(&path) else {
                continue;
            };
            let fail = |err: &str| {
                let failed = dir.join(".failed");
                let _ = std::fs::create_dir_all(&failed);
                let _ = std::fs::write(
                    failed.join(&fname),
                    serde_json::json!({ "error": err, "raw": raw }).to_string(),
                );
                let _ = std::fs::remove_file(&path);
            };
            let Ok(v) = serde_json::from_str::<Value>(&raw) else {
                fail("invalid JSON");
                continue;
            };
            let agent_id = v
                .get("agent")
                .or_else(|| v.get("agentId"))
                .and_then(|x| x.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .unwrap_or_else(|| fname.trim_end_matches(".json"));
            if crate::resident_reassignment::holds_delivery(state, agent_id) {
                continue;
            }
            let agent_info = agents_map.and_then(|m| m.get(agent_id));
            let known = agent_info.is_some_and(|a| {
                !a.get("archived").and_then(|x| x.as_bool()).unwrap_or(false)
            });
            let sleeping = agent_info
                .and_then(|a| a.get("sleeping"))
                .and_then(|x| x.as_bool())
                .unwrap_or(false);
            let provider_str = state
                .resolve_agent_provider(None, agent_id)
                .unwrap_or_else(|| "unknown".to_string());
            let provider = provider_str.as_str();
            let pty_id = format!("pty-{agent_id}");
            let live = state.pty.info(&pty_id).is_some();

            if !is_clear {
                if sleeping {
                    fail("agent is sleeping; nothing to compact");
                    continue;
                }
                if state
                    .supervisor
                    .lock()
                    .blocks_maintenance_or_wake(agent_id)
                {
                    fail("agent is paused, waiting on human, or degraded");
                    continue;
                }
                if !live
                    && known
                    && let Some(info) = agent_info.and_then(|v| v.as_object())
                    && !info.get("isTemp").and_then(|v| v.as_bool()).unwrap_or(false)
                    && wake_agent_pty(state, agent_id, info)
                {
                    continue;
                }
                let can_compact = compaction_command_for_provider(provider, &compact_focus).is_some();
                if let Some(reason) = state
                    .asked_compact
                    .lock()
                    .refusal(agent_id, known, live, can_compact, now)
                {
                    fail(reason);
                    continue;
                }
                state.asked_compact.lock().ask(agent_id, now);
            } else if !live {
                if known
                    && let Some(info) = agent_info.and_then(|v| v.as_object())
                    && !info.get("isTemp").and_then(|v| v.as_bool()).unwrap_or(false)
                    && wake_agent_pty(state, agent_id, info)
                {
                    continue;
                }
                fail("agent PTY is not live");
                continue;
            }

            let done = dir.join(".done");
            let _ = std::fs::create_dir_all(&done);
            let _ = std::fs::rename(&path, done.join(&fname));

            state.hive.lock().append_log(&serde_json::json!({
                "kind": if is_clear { "clear-requested" } else { "compact-requested" },
                "agentId": agent_id,
                "reason": v.get("reason").and_then(|r| r.as_str()).unwrap_or(""),
            }));
            if is_clear {
                state.emit(
                    "context:trigger",
                    serde_json::json!({ "action": "clear", "rule": ct_clear_rule }),
                );
                if let Some(cmd) = clear_command_for_provider(provider) {
                    let _ = enqueue_maintenance_command(
                        state,
                        agent_id,
                        provider,
                        cmd.to_string(),
                        Maintenance::Clear,
                        true,
                        now,
                    );
                }
            }
        }
    }

    let waiting = state.asked_compact.lock().waiting();
    for agent_id in waiting {
        let agent_entry = agents_map.and_then(|m| m.get(&agent_id));
        if !can_background_compact_now(state, &agent_id, agent_entry, compact_force, now) {
            continue;
        }
        let provider_str = state
            .resolve_agent_provider(None, &agent_id)
            .unwrap_or_else(|| "unknown".to_string());
        let provider = provider_str.as_str();
        if let Some(cmd) = compaction_command_for_provider(provider, &compact_focus) {
            let _ = enqueue_maintenance_command(
                state,
                &agent_id,
                provider,
                cmd,
                Maintenance::Compact,
                compact_force,
                now,
            );
        }
    }
}

pub(crate) fn run_scheduled_missions(state: &AppState) {
    crate::mission_schedule::run(state);
}

const PRESSURE_COMPACT_COOLDOWN_MS: u64 = 120_000;
const COMPACT_UNAVAILABLE_BACKOFF_MS: u64 = 15 * 60_000;

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct PressureCompactRecord {
    pub attempted_at: u64,
    pub snap_ts: u64,
    pub tokens: u64,
}

fn should_pressure_compact(
    snap: &md_hive::hooks::ContextSnapshot,
    bar_pct: u64,
    prev: Option<PressureCompactRecord>,
    last_compact_at: u64,
    unavailable_at: u64,
    now: u64,
) -> bool {
    if snap.limit == 0 || snap.tokens == 0 || bar_pct == 0 {
        return false;
    }
    if snap.tokens.saturating_mul(100) < snap.limit.saturating_mul(bar_pct) {
        return false;
    }
    if prev.is_some_and(|p| snap.ts <= p.snap_ts) {
        return false;
    }
    if last_compact_at >= snap.ts {
        return false;
    }
    if let Some(p) = prev
        && now.saturating_sub(p.attempted_at) < PRESSURE_COMPACT_COOLDOWN_MS
    {
        return false;
    }
    if unavailable_at > 0 && now.saturating_sub(unavailable_at) < COMPACT_UNAVAILABLE_BACKOFF_MS {
        let grew_enough = prev
            .is_some_and(|p| snap.tokens >= p.tokens.saturating_add(snap.limit / 10));
        if !grew_enough {
            return false;
        }
    }
    true
}

pub(crate) enum Maintenance<'a> {
    Compact,
    Clear,
    VoiceClear(&'a str),
}

pub(crate) fn enqueue_maintenance_command(
    state: &AppState,
    agent_id: &str,
    provider: &str,
    command: String,
    action: Maintenance<'_>,
    front: bool,
    now: u64,
) -> Result<md_db::OutboundQueueItem, md_db::DbError> {
    let (kind, tag, source, stream) = match action {
        Maintenance::Compact => (QueueItemKind::Compact, "compact", "server-compact", None),
        Maintenance::Clear => (QueueItemKind::SwitchClear, "clear", "server-clear", None),
        Maintenance::VoiceClear(stream) => (QueueItemKind::SwitchClear, "clear", "server-clear", Some(stream)),
    };
    state.delivery.enqueue_and_notify(
        state,
        EnqueueRequest {
            agent_id: agent_id.to_string(),
            kind,
            priority: if front { Some(1) } else { None },
            text: command,
            source: source.to_string(),
            provider_hint: Some(provider.to_string()),
            precondition: stream.map(|id| format!("pty-stream:{id}")),
            dedupe_key: Some(match stream {
                Some(id) => format!("{tag}:{agent_id}:{id}"),
                None => format!("{tag}:{agent_id}"),
            }),
            meta_json: None,
            now_ms: now as i64,
        },
    )
}

pub(crate) fn execute_context_trigger(
    state: &AppState,
    action: &str,
    rule: &Value,
    only_agent: Option<&str>,
    now: u64,
) {
    let pct_std = rule.get("minContextPct").and_then(Value::as_u64).unwrap_or(50);
    let pct_large = rule
        .get("minContextPctLargeWindow")
        .and_then(Value::as_u64)
        .unwrap_or(30);
    let focus_msg = rule.get("message").and_then(Value::as_str).unwrap_or("");
    let force = rule.get("force").and_then(Value::as_bool).unwrap_or(false);

    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    let agents_map = reg.get("agents").and_then(Value::as_object);
    let contexts = state.hooks.context_by_id.lock().clone();
    let ptys = state.pty.list();

    for pty in ptys {
        let Some(aid) = pty.id.strip_prefix("pty-") else {
            continue;
        };
        if let Some(only) = only_agent
            && aid != only
        {
            continue;
        }
        let agent_entry = agents_map.and_then(|m| m.get(aid));
        if agent_entry
            .and_then(|a| a.get("sleeping"))
            .and_then(Value::as_bool)
            .unwrap_or(false)
        {
            continue;
        }
        let provider_str = state
            .resolve_agent_provider(None, aid)
            .unwrap_or_else(|| "unknown".to_string());
        let provider = provider_str.as_str();

        let snap = contexts.get(aid);
        if let Some(snap) = snap
            && snap.limit > 0
        {
            let bar_pct = if snap.limit >= 600_000 { pct_large } else { pct_std };
            if snap.tokens == 0
                || (bar_pct > 0 && snap.tokens.saturating_mul(100) < snap.limit.saturating_mul(bar_pct))
            {
                continue;
            }
        }

        if action == "compact" {
            let Some(snap) = snap.filter(|s| s.limit > 0 && s.tokens > 0) else { continue };
            let unavailable_at = {
                let proof = state.hooks.proof.lock();
                if !proof.has_fresh_compact_work(aid, snap.ts) { continue; }
                proof.compact_unavailable_at(aid)
            };
            if !can_background_compact_now(state, aid, agent_entry, force, now)
                || (unavailable_at > 0 && now.saturating_sub(unavailable_at) < COMPACT_UNAVAILABLE_BACKOFF_MS)
            {
                continue;
            }
            let Some(cmd) = compaction_command_for_provider(provider, focus_msg) else {
                continue;
            };
            let _ = enqueue_maintenance_command(
                state,
                aid,
                provider,
                cmd,
                Maintenance::Compact,
                force,
                now,
            );
        } else if action == "clear" {
            if state.supervisor.lock().blocks_maintenance_or_wake(aid)
                || state.hooks.proof.lock().ask_open(aid)
            {
                continue;
            }
            let Some(cmd) = clear_command_for_provider(provider) else {
                continue;
            };
            let _ = enqueue_maintenance_command(
                state,
                aid,
                provider,
                cmd.to_string(),
                Maintenance::Clear,
                force,
                now,
            );
        }
    }
}

pub fn run_context_trigger_tick(
    state: &AppState,
    last_cadence_run: &mut HashMap<&'static str, u64>,
    last_pressure_compact: &mut HashMap<String, PressureCompactRecord>,
) {
    let now = now_ms();
    let cfg = state.config.lock().read();
    let ct = crate::routes_catalog::merged_context_trigger(cfg.extra.get("contextTrigger"));

    for action in ["compact", "clear"] {
        let Some(rule) = ct.get(action) else {
            continue;
        };
        let enabled = rule.get("enabled").and_then(|v| v.as_bool()).unwrap_or(false);
        let every_ms = rule.get("everyMs").and_then(|v| v.as_u64()).unwrap_or(0);
        if !enabled || every_ms == 0 {
            continue;
        }
        let prev = *last_cadence_run.entry(action).or_insert(now);
        if now.saturating_sub(prev) >= every_ms {
            last_cadence_run.insert(action, now);
            state.emit(
                "context:trigger",
                serde_json::json!({ "action": action, "rule": rule }),
            );
            execute_context_trigger(state, action, rule, None, now);
        }
    }

    // Immediate token-pressure check when `compact.enabled` is true.
    if let Some(compact_rule) = ct.get("compact")
        && compact_rule
            .get("enabled")
            .and_then(|v| v.as_bool())
            .unwrap_or(false)
    {
        let pct_std = compact_rule
            .get("minContextPct")
            .and_then(|v| v.as_u64())
            .unwrap_or(50);
        let pct_large = compact_rule
            .get("minContextPctLargeWindow")
            .and_then(|v| v.as_u64())
            .unwrap_or(30);
        let focus_msg = compact_rule
            .get("message")
            .and_then(|v| v.as_str())
            .unwrap_or("");
        let compact_force = compact_rule
            .get("force")
            .and_then(Value::as_bool)
            .unwrap_or(false);
        let reg = state.hive.lock().registry();
        let agents_map = reg.get("agents").and_then(|v| v.as_object());
        let contexts = state.hooks.context_by_id.lock().clone();
        for (aid, snap) in contexts {
            if snap.limit == 0 || snap.tokens == 0 {
                continue;
            }
            let agent_entry = agents_map.and_then(|m| m.get(&aid));
            if !state.hooks.proof.lock().has_fresh_compact_work(&aid, snap.ts)
                || !can_background_compact_now(state, &aid, agent_entry, compact_force, now) {
                continue;
            }
            let provider_str = state
                .resolve_agent_provider(None, &aid)
                .unwrap_or_else(|| "unknown".to_string());
            let provider = provider_str.as_str();
            let Some(cmd) = compaction_command_for_provider(provider, focus_msg) else {
                continue;
            };
            let bar_pct = if snap.limit >= 600_000 { pct_large } else { pct_std };
            let prev_rec = last_pressure_compact.get(&aid).copied();
            let (last_compact_at, unavailable_at) = {
                let proof = state.hooks.proof.lock();
                (
                    proof.last_compact_at(&aid),
                    proof.compact_unavailable_at(&aid),
                )
            };
            if should_pressure_compact(
                &snap,
                bar_pct,
                prev_rec,
                last_compact_at,
                unavailable_at,
                now,
            ) {
                last_pressure_compact.insert(
                    aid.clone(),
                    PressureCompactRecord {
                        attempted_at: now,
                        snap_ts: snap.ts,
                        tokens: snap.tokens,
                    },
                );
                let _ = enqueue_maintenance_command(
                    state,
                    &aid,
                    provider,
                    cmd,
                    Maintenance::Compact,
                    compact_force,
                    now,
                );
            }
        }
    }
}

/// Automatically puts idle non-God, non-temp floor agents to sleep when `idleSleepMinutes > 0`
/// in config and the agent has no active `doing` task, no open turn, and no unread inbox mail.
/// Sleep + wake performs a clean restart on next demand, freeing RAM and reloading skills/config.
pub(crate) fn run_idle_sleep_tick(state: &AppState) {
    let idle_minutes = state
        .config
        .lock()
        .read()
        .extra
        .get("idleSleepMinutes")
        .and_then(Value::as_u64)
        .unwrap_or(0);
    if idle_minutes == 0 {
        return;
    }
    let threshold_ms = idle_minutes.saturating_mul(60_000);
    let now = now_ms();
    state.sync_hive_home();
    let Some(home) = state.harness_home() else {
        return;
    };
    let (reg, tasks_val) = {
        let mut hive = state.hive.lock();
        (hive.registry(), hive.tasks())
    };
    let Some(agents) = reg.get("agents").and_then(Value::as_object) else {
        return;
    };
    let busy_assignees: std::collections::HashSet<&str> = tasks_val
        .get("tasks")
        .and_then(Value::as_array)
        .into_iter()
        .flatten()
        .filter(|t| t.get("status").and_then(Value::as_str) == Some("doing"))
        .filter_map(|t| t.get("assignee").and_then(Value::as_str))
        .collect();

    let mut slept_any = false;
    for entry in state.pty.list() {
        let Some(aid) = entry.id.strip_prefix("pty-") else {
            continue;
        };
        if aid == "god" || aid.starts_with("worker-") || busy_assignees.contains(aid)
            || crate::resident_reassignment::holds_delivery(state, aid)
        {
            continue;
        }
        let Some(info) = agents.get(aid) else {
            continue;
        };
        let is_god = info.get("isGod").and_then(Value::as_bool).unwrap_or(false);
        let sleeping = info.get("sleeping").and_then(Value::as_bool).unwrap_or(false);
        if is_god || sleeping || info["stopped"] == true || info["status"] == "stopped" {
            continue;
        }
        let last_active = state
            .hooks
            .last_active_ts_by_id
            .lock()
            .get(aid)
            .copied()
            .unwrap_or(entry.last_output_at);
        if now.saturating_sub(last_active) < threshold_ms {
            continue;
        }
        if state.hooks.proof.lock().turn_open(aid, now, 180_000) {
            continue;
        }
        if !state.hive.lock().inbox(aid).is_empty() {
            continue;
        }
        if !state
            .db
            .lock()
            .list_outbound(Some(aid), false)
            .unwrap_or_default()
            .is_empty()
        {
            continue;
        }
        let tail = state.pty.tail(&entry.id);
        let screen_path = home.join("hive/agents").join(aid).join("sleep-screen.ansi");
        if let Some(parent) = screen_path.parent() {
            let _ = std::fs::create_dir_all(parent);
        }
        let _ = md_core::repo_fs::atomic_write_string(&screen_path, &tail);
        state.delivery.native.remove(&entry.id);
        if state.pty.kill(&entry.id).is_err() {
            continue;
        }
        state.pty.forget_pty(&entry.id);
        state.submitter.forget_pty(&entry.id);
        let _ = state
            .hive
            .lock()
            .patch_agent_field(aid, "sleeping", Some(Value::Bool(true)));
        state.emit(
            "hive:agentSlept",
            serde_json::json!({ "agentId": aid, "reason": "idle-timeout" }),
        );
        slept_any = true;
    }
    if slept_any {
        state.fleet_sync.notify_dirty(state, true);
    }
}

pub(crate) const TEMP_WRAPUP_SOURCE: &str = "temp-wrapup-nudge";

/// Soft wrap-up nudge for long-running temps (default 15 min, configurable via
/// `config.tempWrapupMinutes`, `0` disables). Fires at most once per `(worker_id, started_at)`.
pub(crate) fn run_temp_wrapup_nudge_tick(state: &AppState) {
    static NUDGED: std::sync::OnceLock<parking_lot::Mutex<std::collections::HashSet<(String, u64)>>> =
        std::sync::OnceLock::new();
    let wrapup_minutes = state
        .config
        .lock()
        .read()
        .extra
        .get("tempWrapupMinutes")
        .and_then(Value::as_u64)
        .unwrap_or(15);
    if wrapup_minutes == 0 {
        return;
    }
    let threshold_ms = wrapup_minutes.saturating_mul(60_000);
    let now = now_ms();
    let candidates: Vec<_> = state.workers.lock().iter()
        .filter(|w| !w.releasing && now.saturating_sub(w.started_at) >= threshold_ms)
        .cloned().collect();
    if candidates.is_empty() {
        return;
    }
    let ledger = state.hive.lock().tasks();
    let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    let nudged = NUDGED.get_or_init(|| parking_lot::Mutex::new(std::collections::HashSet::new()));
    for worker in candidates {
        if state.pty.info(&worker.pty_id).is_none()
            || crate::worker_lifecycle::worker_activity(state, &worker, tasks, now).0 != "idle"
            || crate::opencode_delivery::idle_after_interrupt(state, &worker.worker_id)
        {
            continue;
        }
        let worker_id = worker.worker_id;
        let started_at = worker.started_at;
        let provider = worker.provider;
        if nudged.lock().contains(&(worker_id.clone(), started_at)) {
            continue;
        }
        let Some(report) = ({
            let mut hive = state.hive.lock();
            hive.root().and_then(|root| crate::temp_completion::recover(&root, &hive.registry(), tasks, &worker_id))
        }) else { continue };
        {
            let mut set = nudged.lock();
            if !set.insert((worker_id.clone(), started_at)) {
                continue;
            }
        }
        let text = format!(
            "[WRAP-UP NUDGE] This task has been open for over {wrapup_minutes} minutes. Stop exploring and verify your deliverables. If already reported, do not report again.\n{report}"
        );
        let _ = state.delivery.enqueue_and_notify(
            state,
            md_db::EnqueueRequest {
                agent_id: worker_id.clone(),
                kind: md_db::QueueItemKind::InboxWake,
                priority: Some(2),
                text,
                source: TEMP_WRAPUP_SOURCE.to_string(),
                provider_hint: Some(provider),
                precondition: None,
                dedupe_key: Some(format!("wrapup:{worker_id}:{started_at}")),
                meta_json: None,
                now_ms: now as i64,
            },
        );
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "temp-wrapup-nudge",
            "agentId": worker_id,
            "elapsedMinutes": now.saturating_sub(started_at) / 60_000,
        }));
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use md_pty::manager::SpawnOptions;

    #[tokio::test]
    async fn cadence_context_trigger_and_clear_requests_enqueue_via_delivery_actor() {
        let root = std::env::temp_dir().join(format!("md-phase4-maint-{}", uuid::Uuid::new_v4()));
        let ws = root.join("workspace");
        std::fs::create_dir_all(&ws).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({
                "harnessHome": root,
                "contextTrigger": {
                    "compact": {
                        "enabled": true,
                        "everyMs": 1_000,
                        "minContextPct": 40,
                        "force": true
                    },
                    "clear": {
                        "enabled": true,
                        "everyMs": 0
                    }
                }
            }))
            .unwrap();
        state.sync_hive_home();
        state
            .hive
            .lock()
            .sync_roster(
                &[serde_json::json!({
                    "id": "god",
                    "name": "Michael",
                    "isGod": true,
                    "provider": "opencode",
                    "cwd": ws.to_string_lossy().into_owned(),
                    "sleeping": false
                })],
                &[],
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
            provider: Some("opencode".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        for payload in [
            serde_json::json!({"hook_event_name":"UserPromptSubmit","prompt":"work"}),
            serde_json::json!({"hook_event_name":"Status","context_window":{
                "total_input_tokens":120_000,"context_window_size":200_000
            }}),
            serde_json::json!({"hook_event_name":"Stop"}),
        ] {
            state.hooks.handle_hook("god", &payload, None, None, None, None);
        }

        let mut last_cadence = HashMap::new();
        let now = now_ms();
        last_cadence.insert("compact", now.saturating_sub(5_000));
        let mut last_pressure = HashMap::new();
        // Prevent pressure branch from masking the cadence branch by setting last attempted_at.
        last_pressure.insert(
            "god".to_string(),
            PressureCompactRecord {
                attempted_at: now,
                snap_ts: u64::MAX,
                tokens: 120_000,
            },
        );

        run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
        let active = state.db.lock().list_outbound(Some("god"), false).unwrap();
        assert!(
            active
                .iter()
                .any(|it| it.kind == md_db::QueueItemKind::Compact && it.text.starts_with("/compact")),
            "cadence contextTrigger must enqueue /compact directly in SQLite outbound_queue"
        );

        // Subscribe a WS client: clear-requests/ must still enqueue via DeliveryActor regardless of UI listeners.
        let _rx = state.events_tx.subscribe();
        let _ = state.db.lock().clear_all();
        let cr_dir = root.join("hive/clear-requests");
        std::fs::create_dir_all(&cr_dir).unwrap();
        std::fs::write(
            cr_dir.join("c1.json"),
            serde_json::json!({ "agentId": "god", "action": "clear", "reason": "rotate" }).to_string(),
        )
        .unwrap();
        run_compact_and_clear_requests(&state);

        let after_clear = state.db.lock().list_outbound(Some("god"), false).unwrap();
        assert!(
            after_clear
                .iter()
                .any(|it| it.kind == md_db::QueueItemKind::SwitchClear && it.text == "/new"),
            "clear-requests must enqueue /new via DeliveryActor regardless of WS listeners"
        );

        state.delivery.clear_all();
        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }

    #[test]
    fn idle_sleep_tick_skips_busy_agents_and_sleeps_idle_floor_agents() {
        let root = std::env::temp_dir().join(format!("md-idle-sleep-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({
                "harnessHome": root,
                "idleSleepMinutes": 1
            }))
            .unwrap();
        state.sync_hive_home();
        state
            .hive
            .lock()
            .sync_roster(
                &[
                    serde_json::json!({ "id": "god", "isGod": true, "name": "Altan" }),
                    serde_json::json!({ "id": "idle-dev", "name": "Idle Dev" }),
                    serde_json::json!({ "id": "busy-dev", "name": "Busy Dev" }),
                ],
                &[],
            )
            .unwrap();
        state
            .hive
            .lock()
            .add_task(serde_json::json!({
                "id": "T-BUSY",
                "title": "Active work",
                "status": "doing",
                "assignee": "busy-dev"
            }))
            .unwrap();
        for aid in ["idle-dev", "busy-dev"] {
            assert!(
                state
                    .pty
                    .spawn(SpawnOptions {
                        id: format!("pty-{aid}"),
                        cwd: root.to_string_lossy().into_owned(),
                        command: "/bin/sh".into(),
                        args: vec!["-c".into(), "exec sleep 15".into()],
                        cols: Some(80),
                        rows: Some(24),
                        env: HashMap::new(),
                        provider: Some("opencode".into()),
                        resume: None,
                        shell_script: None,
                        hive: None,
                    })
                    .ok
            );
            state
                .hooks
                .last_active_ts_by_id
                .lock()
                .insert(aid.to_string(), now_ms().saturating_sub(120_000));
        }

        run_idle_sleep_tick(&state);

        assert!(
            state.pty.info("pty-idle-dev").is_none(),
            "idle floor agent with no doing task should be put to sleep"
        );
        assert!(
            state.pty.info("pty-busy-dev").is_some(),
            "agent with an active doing task must not be put to sleep"
        );
        assert_eq!(
            state.hive.lock().registry()["agents"]["idle-dev"]["sleeping"],
            true
        );

        state.pty.kill_all();
        let _ = std::fs::remove_dir_all(&root);
    }
}
