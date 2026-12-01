//! Background hive pollers: spawn/hire request processors, wake tick,
//! circuit-breaker & stall watchdogs, quota detector, log hygiene, and compaction.

use crate::hive_spawn_hire::{process_hire_requests, process_spawn_requests};
use crate::routes_hive::{
    deliver_or_enqueue, deliver_or_enqueue_inner, note_agent_prompt_submitted, now_ms,
    submit_pty_in_background, wake_agent_pty,
};
use crate::state::AppState;
use crate::worker_lifecycle::{finish_worker_record, gc_preserved_worktrees, prune_exited_workers};
use md_hive::switch_clear::{
    SwitchClearRule, WakeFacts, WakeStep, clear_command_for_provider,
    compaction_command_for_provider, handoff_request_text, oldest_waking_work,
    switch_clear_command, with_cleared_lead,
};
use serde_json::{Map, Value};
use std::collections::HashMap;
use std::path::PathBuf;

fn evaluate_circuit_breaker_tick(state: &AppState) {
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
                let _ = state.pty.kill(&format!("pty-{}", dec.state.agent_id));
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
fn can_background_compact_now(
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
    if supervisor_blocks {
        return false;
    }
    let pty_id = format!("pty-{agent_id}");
    let Some(pty_info) = state.pty.info(&pty_id) else {
        return false;
    };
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
                if state.events_tx.receiver_count() == 0
                    && let Some(cmd) = clear_command_for_provider(provider)
                {
                    deliver_or_enqueue(state, agent_id, cmd.to_string(), Some(provider));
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
        state.emit(
            "hive:compactStatus",
            serde_json::json!({ "agentId": agent_id }),
        );
        let provider_str = state
            .resolve_agent_provider(None, &agent_id)
            .unwrap_or_else(|| "unknown".to_string());
        let provider = provider_str.as_str();
        if let Some(cmd) = compaction_command_for_provider(provider, &compact_focus) {
            submit_pty_in_background(state, &agent_id, cmd, Some(provider), "server-compact");
        }
    }
}

fn run_scheduled_missions(state: &AppState) {
    let now = now_ms();
    let (missions, ctx_trigger) = {
        let mut cfg_store = state.config.lock();
        let cfg = cfg_store.read();
        let list = cfg
            .extra
            .get("missions")
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        let ct = crate::routes_catalog::merged_context_trigger(cfg.extra.get("contextTrigger"));
        (list, ct)
    };
    if missions.is_empty() {
        return;
    }

    let mut updated_missions = missions.clone();
    let mut fired_any = false;

    for (idx, m) in missions.iter().enumerate() {
        if !m.get("enabled").and_then(|v| v.as_bool()).unwrap_or(false) {
            continue;
        }
        let interval_ms = m
            .get("intervalMs")
            .and_then(|v| v.as_u64())
            .filter(|&n| n > 0)
            .or_else(|| {
                m.get("intervalMinutes")
                    .and_then(|v| v.as_u64())
                    .filter(|&n| n > 0)
                    .map(|mins| mins * 60_000)
            })
            .unwrap_or(0);
        if interval_ms == 0 {
            continue;
        }
        let last_fired = m.get("lastFiredAt").and_then(|v| v.as_u64()).unwrap_or(0);
        if now.saturating_sub(last_fired) < interval_ms {
            continue;
        }

        fired_any = true;
        if let Some(obj) = updated_missions.get_mut(idx).and_then(|v| v.as_object_mut()) {
            obj.insert("lastFiredAt".to_string(), serde_json::json!(now));
        }

        let id = m.get("id").and_then(|v| v.as_str()).unwrap_or("mission");
        let kind = m.get("kind").and_then(|v| v.as_str()).unwrap_or("");
        let auto_compact = m.get("autoCompact").and_then(|v| v.as_bool()).unwrap_or(false);
        let label = m.get("label").and_then(|v| v.as_str()).unwrap_or(id);
        let body = m.get("body").and_then(|v| v.as_str()).unwrap_or("");
        let to = m
            .get("to")
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or("god");

        if kind != "compact" {
            state.sync_hive_home();
            if (to == "temp" || to.starts_with("temp:"))
                && let Some(home) = state.harness_home()
            {
                let sr_dir = home.join("hive").join("spawn-requests");
                let _ = std::fs::create_dir_all(&sr_dir);
                let slug = format!("mission-{id}-{now}");
                let cwd = home.join("hive").join("projects").join(&slug);
                let doc = serde_json::json!({
                    "name": label,
                    "objective": body,
                    "cwd": cwd.to_string_lossy().into_owned(),
                    "cloneOf": to.strip_prefix("temp:").filter(|s| !s.is_empty()),
                });
                let _ = std::fs::write(sr_dir.join(format!("{slug}.json")), doc.to_string());
            } else {
                let target = if to == "temp" || to.starts_with("temp:") { "god" } else { to };
                let msg = serde_json::json!({
                    "to": target,
                    "act": "request",
                    "subject": label,
                    "body": body,
                });
                if let Ok(saved) = state.hive.lock().send_message(msg, "scheduler") {
                    state.emit("hive:message", saved);
                    let text = format!("[SCHEDULED MISSION: {label}]\n{body}");
                    deliver_or_enqueue_inner(state, target, text, None, true);
                }
            }
        }

        if kind == "compact" || auto_compact {
            let rule = ctx_trigger
                .get("compact")
                .cloned()
                .unwrap_or_else(|| serde_json::json!({ "enabled": true }));
            state.emit(
                "context:trigger",
                serde_json::json!({ "action": "compact", "rule": rule }),
            );
        }
    }

    if fired_any
        && let Ok(next_cfg) = state
            .config
            .lock()
            .update(serde_json::json!({ "missions": updated_missions }))
    {
        state.emit("missions:updated", serde_json::json!({ "ok": true }));
        if let Ok(val) = serde_json::to_value(&next_cfg) {
            state.emit("config:changed", val);
        }
    }
}

pub(crate) fn run_context_trigger_tick(
    state: &AppState,
    last_cadence_run: &mut HashMap<&'static str, u64>,
    last_pressure_compact: &mut HashMap<String, u64>,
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
            if !can_background_compact_now(state, &aid, agent_entry, compact_force, now) {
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
            if bar_pct > 0 && snap.tokens.saturating_mul(100) >= snap.limit.saturating_mul(bar_pct) {
                let prev_a = last_pressure_compact.get(&aid).copied().unwrap_or(0);
                if now.saturating_sub(prev_a) >= 120_000 {
                    last_pressure_compact.insert(aid.clone(), now);
                    state.emit(
                        "hive:compactStatus",
                        serde_json::json!({ "agentId": aid }),
                    );
                    submit_pty_in_background(state, &aid, cmd, Some(provider), "server-compact");
                }
            }
        }
    }
}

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
    state: &'a AppState,
    timed_out: std::sync::atomic::AtomicBool,
}

impl<'a> AppScreenProbe<'a> {
    pub(crate) fn new(state: &'a AppState) -> Self {
        Self {
            state,
            timed_out: std::sync::atomic::AtomicBool::new(false),
        }
    }
}

impl md_pty::submitter::ScreenProbe for AppScreenProbe<'_> {
    fn probe<'a>(
        &'a self,
        pty_id: &'a str,
    ) -> std::pin::Pin<
        Box<dyn std::future::Future<Output = Option<md_pty::submitter::TerminalProbeReply>> + Send + 'a>,
    > {
        Box::pin(async move {
            if self.state.events_tx.receiver_count() == 0
                || self.timed_out.load(std::sync::atomic::Ordering::Relaxed)
            {
                return None;
            }
            let info = self.state.pty.info(pty_id)?;
            let (probe_req, rx) = self.state.probes.register(pty_id, info.cols, info.rows);
            let probe_id = probe_req.id.clone();
            if let Ok(val) = serde_json::to_value(&probe_req) {
                self.state.emit("terminal:probe", val);
            }
            let reply = self.state.probes.wait_with_timeout(&probe_id, rx).await;
            if reply.is_none() {
                self.timed_out
                    .store(true, std::sync::atomic::Ordering::Relaxed);
            }
            reply
        })
    }
}

pub(crate) async fn probe_terminal_safe(state: &AppState, pty_id: &str) -> bool {
    if state.events_tx.receiver_count() == 0 {
        return true;
    }
    let Some(info) = state.pty.info(pty_id) else {
        return true;
    };
    let (probe_req, rx) = state.probes.register(pty_id, info.cols, info.rows);
    let probe_id = probe_req.id.clone();
    if let Ok(val) = serde_json::to_value(&probe_req) {
        state.emit("terminal:probe", val);
    }
    state
        .probes
        .wait_with_timeout(&probe_id, rx)
        .await
        .map(|reply| reply.safe)
        .unwrap_or(true)
}

fn run_wake_filing_quiet_tick(state: &AppState) {
    let waiting = state.wake_filing.lock().waiting();
    if waiting.is_empty() {
        return;
    }
    let ptys = state.pty.list();
    let now = now_ms();
    let mut to_file: Vec<(String, Vec<String>)> = Vec::new();
    {
        let mut wf = state.wake_filing.lock();
        for agent_id in waiting {
            let pty_id = format!("pty-{agent_id}");
            let last_out = ptys
                .iter()
                .find(|p| p.id == pty_id)
                .map(|p| p.last_output_at)
                .unwrap_or(0);
            let ids = wf.note_quiet(&agent_id, last_out, now);
            if !ids.is_empty() {
                to_file.push((agent_id, ids));
            }
        }
    }
    if !to_file.is_empty() {
        state.sync_hive_home();
        let hive = state.hive.lock();
        for (agent_id, ids) in to_file {
            let _ = hive.file_inbox_messages(&agent_id, &ids);
        }
    }
}

const WORKER_WAKE_STALL_MS: u64 = 180_000;

pub fn handoff_path_for(state: &AppState, agent_id: &str) -> String {
    state
        .harness_home()
        .map(|h| {
            h.join("hive")
                .join("agents")
                .join(agent_id)
                .join("handoff.md")
                .to_string_lossy()
                .into_owned()
        })
        .unwrap_or_else(|| format!("hive/agents/{agent_id}/handoff.md"))
}

pub fn last_session_kept(state: &AppState, agent_id: &str) -> bool {
    state.harness_home().is_some_and(|h| {
        h.join("hive")
            .join("agents")
            .join(agent_id)
            .join("last-session.md")
            .is_file()
    })
}

fn switch_facts_for(state: &AppState, provider: &str, mail: &[Value]) -> WakeFacts {
    let ct = {
        let cfg = state.config.lock().read();
        crate::routes_catalog::merged_context_trigger(cfg.extra.get("contextTrigger"))
    };
    WakeFacts {
        rule: SwitchClearRule::from_json(ct.get("switchClear")),
        wake_work: oldest_waking_work(mail),
        can_clear: switch_clear_command(provider).is_some(),
    }
}

pub fn inbox_wake_for(
    state: &AppState,
    agent_id: &str,
    provider: &str,
    inbox: &[Value],
) -> Option<String> {
    let pending = state.wake_filing.lock().pending(agent_id, inbox);
    if pending.is_empty() {
        return None;
    }
    let inbox_path = state.harness_home().map(|h| {
        h.join("hive")
            .join("agents")
            .join(agent_id)
            .join("inbox")
            .to_string_lossy()
            .into_owned()
    });
    let (one_line, self_file) = md_hive::wake_filing::wake_options_for_provider(provider);
    let (wake_text, _) = md_hive::wake_filing::build_inbox_wake(
        &pending,
        inbox_path.as_deref(),
        one_line,
        self_file,
    );
    let handoff_path = handoff_path_for(state, agent_id);
    let facts = switch_facts_for(state, provider, &pending);
    let step = state
        .switch_clear
        .lock()
        .wake_step(agent_id, &facts, now_ms());
    match step {
        WakeStep::Handoff { work } => Some(handoff_request_text(work.as_deref(), &handoff_path)),
        WakeStep::Send { cleared: true } => Some(with_cleared_lead(
            &wake_text,
            &handoff_path,
            one_line,
            last_session_kept(state, agent_id),
        )),
        WakeStep::Send { cleared: false } => Some(wake_text),
    }
}

fn run_codex_size_beat(state: &AppState) {
    if state.harness_home().is_none() {
        return;
    }
    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    let agents_map = reg.get("agents").and_then(|v| v.as_object());
    let ptys = state.pty.list();
    let now = now_ms();
    for pty in ptys {
        if !pty.id.starts_with("pty-") {
            continue;
        }
        let agent_id = pty.id.strip_prefix("pty-").unwrap_or(&pty.id);
        let provider = agents_map
            .and_then(|m| m.get(agent_id))
            .and_then(|a| a.get("provider"))
            .and_then(|v| v.as_str())
            .unwrap_or("");
        let is_codex = provider == "codex" || pty.command.to_lowercase().contains("codex");
        if !is_codex {
            continue;
        }
        let tp = state
            .hooks
            .transcript_paths
            .lock()
            .get(agent_id)
            .cloned();
        let due = state.codex_size.lock().check(
            agent_id,
            tp.as_deref(),
            true,
            |path| std::fs::metadata(path).ok().map(|m| m.len()),
            now,
        );
        if due {
            state.emit(
                "hive:codexSizeClear",
                serde_json::json!({ "agentId": agent_id }),
            );
        }
    }
}

fn run_worker_wake_tick(
    state: &AppState,
    last_wake_by_agent: &mut HashMap<String, u64>,
    wake_failures: &std::sync::Arc<parking_lot::Mutex<HashMap<String, (u64, u32)>>>,
    quota_notified: &std::collections::HashSet<(String, String)>,
) {
    const BOOT_GRACE_MS: u64 = 35_000;
    const QUIESCE_IDLE_MS: u64 = 12_000;
    const WAKE_COOLDOWN_MS: u64 = 60_000;
    const MAX_WAKE_FAILURES: u32 = 2;

    state.sync_hive_home();
    let (reg, all_tasks) = {
        let mut hive = state.hive.lock();
        let reg = hive.registry();
        let tasks = hive
            .tasks()
            .get("tasks")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        (reg, tasks)
    };
    let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) else {
        return;
    };
    let ptys = state.pty.list();
    let now = now_ms();
    let waiting: std::collections::HashSet<String> =
        state.wake_filing.lock().waiting().into_iter().collect();

    for (agent_id, info) in agents {
        if info.get("archived").and_then(|v| v.as_bool()).unwrap_or(false)
            || info.get("onHold").and_then(|v| v.as_bool()).unwrap_or(false)
            || info.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false)
            || info.get("stopped").and_then(|v| v.as_bool()).unwrap_or(false)
            || info.get("status").and_then(|v| v.as_str()) == Some("stopped")
        {
            continue;
        }
        if waiting.contains(agent_id) {
            continue;
        }
        if md_hive::dag::agent_has_open_human_qa(agent_id, &all_tasks).is_some() {
            continue;
        }
        if state
            .supervisor
            .lock()
            .blocks_maintenance_or_wake(agent_id)
        {
            continue;
        }
        let prev_wake = last_wake_by_agent.get(agent_id).copied().unwrap_or(0);
        if now.saturating_sub(prev_wake) < WAKE_COOLDOWN_MS {
            continue;
        }
        let pty_id = format!("pty-{agent_id}");
        let Some(pty_info) = state.pty.info(&pty_id) else {
            continue;
        };
        if now.saturating_sub(pty_info.started_at) < BOOT_GRACE_MS {
            continue;
        }
        {
            let fails = wake_failures.lock();
            if let Some(&(started, count)) = fails.get(agent_id)
                && started == pty_info.started_at
                && count >= MAX_WAKE_FAILURES
            {
                continue;
            }
        }
        let active_sid = state
            .hooks
            .session_by_id
            .lock()
            .get(agent_id)
            .cloned();
        if active_sid
            .as_ref()
            .is_some_and(|sid| quota_notified.contains(&(agent_id.clone(), sid.clone())))
        {
            continue;
        }
        if md_pty::submitter::credit_exhausted_in_tail(&state.pty.tail(&pty_id)).is_some() {
            continue;
        }
        let last_output_at = ptys
            .iter()
            .find(|p| p.id == pty_id)
            .map(|p| p.last_output_at)
            .unwrap_or(0);
        if last_output_at == 0 || now.saturating_sub(last_output_at) < QUIESCE_IDLE_MS {
            continue;
        }
        {
            let ctl = state.control.lock();
            let snap = ctl.snapshot(agent_id);
            if snap.paused || snap.halted || snap.auto_delivery_paused {
                continue;
            }
        }
        if state.hooks.proof.lock().ask_open(agent_id) {
            continue;
        }

        let inbox = state.hive.lock().inbox(agent_id);
        let pending = state.wake_filing.lock().pending(agent_id, &inbox);
        if pending.is_empty() {
            continue;
        }
        let provider = state
            .resolve_agent_provider(info.get("provider").and_then(|v| v.as_str()), agent_id)
            .unwrap_or_else(|| "unknown".to_string());
        let facts = switch_facts_for(state, &provider, &pending);
        let oldest_ms = pending
            .iter()
            .filter_map(|m| {
                m.get("created_at")
                    .and_then(|v| v.as_str())
                    .and_then(md_hive::switch_clear::parse_iso_ms)
            })
            .min()
            .unwrap_or(0);
        if state.switch_clear.lock().left_to_window(
            agent_id,
            &facts,
            oldest_ms,
            WORKER_WAKE_STALL_MS,
            now,
        ) {
            continue;
        }
        let Some(wake_text) = inbox_wake_for(state, agent_id, &provider, &inbox) else {
            continue;
        };

        last_wake_by_agent.insert(agent_id.clone(), now);
        let st_clone = state.clone();
        let aid = agent_id.clone();
        let prov_done = provider.clone();
        let pty_started = pty_info.started_at;
        let fails_ref = wake_failures.clone();
        tokio::spawn(async move {
            let Ok(_maintenance) = st_clone.maintenance.try_read() else {
                return;
            };
            if !probe_terminal_safe(&st_clone, &pty_id).await {
                st_clone.switch_clear.lock().abandon(&aid);
                return;
            }
            let st_began = st_clone.clone();
            let probe = AppScreenProbe::new(&st_clone);
            let hooks = AppSubmitHooks(&st_clone);
            if let Ok(res) = st_clone
                .submitter
                .submit_with_context(
                    md_pty::submitter::PtySubmitRequest {
                        pty_id,
                        agent_id: Some(aid.clone()),
                        provider,
                        text: wake_text.clone(),
                        source: "nudge".to_string(),
                        settle_ms: Some(250),
                        press_only: false,
                        idle: Some(true),
                        ref_id: None,
                    },
                    Some(&probe),
                    &hooks,
                    move |r| {
                        st_began.emit("pty:began", serde_json::json!(r.pty_id));
                    },
                )
                .await
            {
                {
                    let mut fails = fails_ref.lock();
                    if res.outcome == "submitted" {
                        fails.remove(&aid);
                    } else if matches!(res.outcome.as_str(), "stuck" | "unconfirmed") {
                        let entry = fails.entry(aid.clone()).or_insert((pty_started, 0));
                        if entry.0 != pty_started {
                            *entry = (pty_started, 1);
                        } else {
                            entry.1 = entry.1.saturating_add(1);
                        }
                    }
                }
                note_agent_prompt_submitted(
                    &st_clone,
                    &aid,
                    &wake_text,
                    &res.outcome,
                    res.ms,
                    false,
                    Some(&prov_done),
                );
            }
        });
    }
}

fn normalize_human_qa_options(raw: Option<&Value>) -> Vec<Value> {
    let Some(arr) = raw.and_then(Value::as_array) else {
        return Vec::new();
    };
    arr.iter()
        .filter_map(|item| {
            if let Some(s) = item.as_str().map(str::trim).filter(|s| !s.is_empty()) {
                return Some(serde_json::json!({ "label": s }));
            }
            let obj = item.as_object()?;
            let label = obj.get("label").and_then(Value::as_str)?.trim();
            if label.is_empty() {
                return None;
            }
            let mut out = serde_json::json!({ "label": label });
            if let Some(detail) = obj.get("detail").and_then(Value::as_str).map(str::trim).filter(|s| !s.is_empty()) {
                out["detail"] = Value::String(detail.to_string());
            }
            Some(out)
        })
        .collect()
}

fn first_open_qa(card: &Value) -> Option<&Value> {
    card.get("humanQA")
        .and_then(Value::as_array)?
        .iter()
        .rev()
        .find(|q| {
            q.get("q").and_then(Value::as_str).is_some()
                && q.get("a").and_then(Value::as_str).is_none_or(str::is_empty)
                && q.get("dismissedAt").and_then(Value::as_str).is_none_or(str::is_empty)
        })
}

/// Ensures `"to": "human"` messages with `act: "ask" | "propose"` appear in the UI `Ask me`
/// queue (`tasks.json` `humanQA`) and transition the sender's supervisor FSM to `WaitingHuman`.
pub(crate) fn escalate_human_ask_from_message(state: &AppState, msg: &Value) {
    let to_human = msg.get("to").and_then(Value::as_str) == Some("human")
        || msg.get("needsHuman").and_then(Value::as_bool) == Some(true);
    let act = msg.get("act").and_then(Value::as_str).unwrap_or("inform");
    if !to_human || !matches!(act, "ask" | "propose") {
        return;
    }
    let from = msg.get("from").and_then(Value::as_str).unwrap_or("").trim();
    if from.is_empty() || from == "human" {
        return;
    }
    let subject = msg.get("subject").and_then(Value::as_str).unwrap_or("").trim();
    let body = msg.get("body").and_then(Value::as_str).unwrap_or("").trim();
    let q = if !subject.is_empty() && !body.is_empty() && body != subject {
        format!("{subject}\n{body}")
    } else if !body.is_empty() {
        body.to_string()
    } else {
        subject.to_string()
    };
    if q.is_empty() {
        return;
    }

    let options = normalize_human_qa_options(msg.get("options"));
    let mut qa_entry = serde_json::json!({
        "q": q,
        "askedAt": chrono::Utc::now().to_rfc3339(),
        "from": from,
    });
    if !options.is_empty() {
        qa_entry["options"] = Value::Array(options);
    }

    let req_task_id = msg.get("taskId").and_then(Value::as_str).map(str::trim).filter(|s| !s.is_empty());
    let mut changed = false;
    {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let list = ledger.get("tasks").and_then(Value::as_array).cloned().unwrap_or_default();

        let duplicate_open = list.iter().any(|t| {
            t.get("status").and_then(Value::as_str) != Some("done")
                && first_open_qa(t).is_some_and(|e| {
                    e.get("q").and_then(Value::as_str) == Some(q.as_str())
                        && e.get("from").and_then(Value::as_str) == Some(from)
                })
        });
        if !duplicate_open {
            let target_card = req_task_id
                .and_then(|tid| {
                    list.iter().find(|t| {
                        t.get("id").and_then(Value::as_str) == Some(tid)
                            && t.get("status").and_then(Value::as_str) != Some("done")
                    })
                })
                .or_else(|| {
                    list.iter().find(|t| {
                        t.get("assignee").and_then(Value::as_str) == Some(from)
                            && matches!(t.get("status").and_then(Value::as_str), Some("doing" | "blocked"))
                    })
                });
            if let Some(card) = target_card
                && let Some(tid) = card.get("id").and_then(Value::as_str)
            {
                let mut qa_list = card
                    .get("humanQA")
                    .and_then(Value::as_array)
                    .cloned()
                    .unwrap_or_default();
                qa_list.push(qa_entry);
                let mut patch = Map::new();
                patch.insert("status".to_string(), Value::String("blocked".to_string()));
                patch.insert("humanQA".to_string(), Value::Array(qa_list));
                changed = hive.patch_task(tid, &patch).unwrap_or(false);
            } else {
                let raw_id = msg.get("id").and_then(Value::as_str).unwrap_or("");
                let slug: String = raw_id
                    .chars()
                    .filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_')
                    .take(24)
                    .collect();
                let card_id = if slug.is_empty() {
                    format!("ask-{from}-{}", now_ms())
                } else {
                    format!("ask-{from}-{slug}")
                };
                let title = if subject.is_empty() { "Question from agent" } else { subject };
                let card = serde_json::json!({
                    "id": card_id,
                    "title": title,
                    "status": "blocked",
                    "assignee": from,
                    "humanQA": [qa_entry],
                });
                changed = hive.add_task(card).unwrap_or(false);
            }
        }
    }

    if changed {
        state.supervisor.lock().note_waiting_human(from, &q, now_ms());
        crate::routes_diagnostics::emit_flow_health(state);
    }
}

/// Reconciles `humanQA` changes written directly to `tasks.json` on disk into `AgentSupervisor`.
pub(crate) fn reconcile_human_qa_states(state: &AppState) {
    let tasks = {
        let mut hive = state.hive.lock();
        hive.tasks()
            .get("tasks")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default()
    };
    let mut open_by_agent: HashMap<String, String> = HashMap::new();
    for card in &tasks {
        if card.get("status").and_then(Value::as_str) == Some("done") {
            continue;
        }
        let Some(open) = first_open_qa(card) else {
            continue;
        };
        let asker = open
            .get("from")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .or_else(|| card.get("assignee").and_then(Value::as_str).map(str::trim))
            .unwrap_or("");
        let q = open.get("q").and_then(Value::as_str).unwrap_or("");
        if !asker.is_empty() && !q.is_empty() {
            open_by_agent.insert(asker.to_string(), q.to_string());
        }
    }

    let now = now_ms();
    let mut changed = false;
    {
        let proof = state.hooks.proof.lock();
        let mut sup = state.supervisor.lock();
        for (aid, q) in &open_by_agent {
            let needs_mark = match sup.agent_state(aid) {
                Some(st) => matches!(
                    st.fsm,
                    md_core::domain::AgentFsmState::Booting
                        | md_core::domain::AgentFsmState::Ready
                        | md_core::domain::AgentFsmState::Working
                        | md_core::domain::AgentFsmState::WaitingMcp
                        | md_core::domain::AgentFsmState::Compacting
                        | md_core::domain::AgentFsmState::Sleeping
                ),
                None => true,
            };
            if needs_mark {
                sup.note_waiting_human(aid, q, now);
                changed = true;
            }
        }
        let stale_waiting: Vec<String> = sup
            .agent_states()
            .into_iter()
            .filter(|st| {
                st.fsm == md_core::domain::AgentFsmState::WaitingHuman
                    && !open_by_agent.contains_key(&st.agent_id)
                    && !proof.ask_open(&st.agent_id)
            })
            .map(|st| st.agent_id)
            .collect();
        for aid in stale_waiting {
            sup.recover_agent(&aid, "humanQA cleared", now);
            changed = true;
        }
    }
    if changed {
        crate::routes_diagnostics::emit_flow_health(state);
    }
}

pub fn process_outboxes_tick(state: &AppState) {
    state.sync_hive_home();
    let routed = state.hive.lock().drain_outboxes();
    for msg in routed {
        state.emit("hive:message", msg.clone());
        escalate_human_ask_from_message(state, &msg);
        let from = msg.get("from").and_then(|v| v.as_str()).unwrap_or("agent");
        let act = msg.get("act").and_then(|v| v.as_str()).unwrap_or("inform");
        let subject = msg.get("subject").and_then(|v| v.as_str()).unwrap_or("");
        let body = msg.get("body").and_then(|v| v.as_str()).unwrap_or("");
        if let Some(targets) = msg.get("targets").and_then(|v| v.as_array()) {
            for t in targets {
                if let Some(tid) = t.as_str() {
                    let text = format!("[HIVE {act} from {from}] {subject}\n{body}")
                        .trim()
                        .to_string();
                    deliver_or_enqueue_inner(state, tid, text, None, true);
                }
            }
        }
        if from.starts_with("worker-") && act == "done" {
            let done_worker = {
                let mut workers = state.workers.lock();
                workers
                    .iter()
                    .position(|w| w.worker_id == from)
                    .map(|idx| workers.remove(idx))
            };
            if let Some(w) = done_worker {
                finish_worker_record(state, w, "done", true, Some(body));
                crate::hive_bootstrap::sync_fleet_json(state);
            }
        }
    }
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
            state.supervisor.lock().note_quota_exhausted(
                agent_id,
                "Free usage limit reached",
                (!reset_at.is_empty()).then_some(reset_at.as_str()),
                now_ms(),
            );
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
                        let has_open_qa = t
                            .get("humanQA")
                            .and_then(Value::as_array)
                            .is_some_and(|qa| {
                                qa.iter()
                                    .any(|q| q.get("a").is_none() && q.get("dismissedAt").is_none())
                            });
                        if assigned
                            && doing
                            && !has_open_qa
                            && let Some(tid) = t.get("id").and_then(Value::as_str)
                        {
                            let _ = hive.patch_task(tid, &blocked_patch);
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
        let _ = state.hive.lock().send_message(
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
    last_pressure_compact: HashMap<String, u64>,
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
    ps.ticks += 1;
    process_outboxes_tick(state);
    process_spawn_requests(state);
    process_hire_requests(state);
    prune_exited_workers(state);
    if ps.ticks.is_multiple_of(4) {
        reconcile_human_qa_states(state);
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
        run_watchdog_tick(state);
        crate::hive_bootstrap::sync_fleet_json(state);
    }
    if ps.ticks.is_multiple_of(20) {
        run_codex_size_beat(state);
    }
    if ps.ticks.is_multiple_of(80) {
        gc_preserved_worktrees(state);
        run_log_hygiene_tick(state);
    }
}

pub fn spawn_hive_poller(state: AppState) {
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(std::time::Duration::from_millis(750));
        let mut ps = PollerState::new();
        loop {
            interval.tick().await;
            let Ok(maintenance_guard) = state.maintenance.clone().try_read_owned() else {
                continue;
            };
            let st = state.clone();
            ps = tokio::task::spawn_blocking(move || {
                let _guard = maintenance_guard;
                run_hive_poller_tick(&st, &mut ps);
                ps
            })
            .await
            .unwrap_or_else(|_| PollerState::new());
        }
    });
}


