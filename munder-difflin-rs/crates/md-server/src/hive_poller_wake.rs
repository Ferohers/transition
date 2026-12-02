//! Background hive wake, outbox delivery, codex size-clear, and humanQA escalation ticks.

use crate::hive_poller::{AppScreenProbe, AppSubmitHooks, probe_terminal_safe};
use crate::routes_hive::{
    deliver_or_enqueue_inner, note_agent_prompt_submitted, now_ms,
};
use crate::state::AppState;
use crate::worker_lifecycle::finish_worker_record;
use md_hive::switch_clear::{
    SwitchClearRule, WakeFacts, WakeStep, handoff_request_text, oldest_waking_work,
    switch_clear_command, with_cleared_lead,
};
use serde_json::{Map, Value};
use std::collections::HashMap;

pub(crate) fn run_wake_filing_quiet_tick(state: &AppState) {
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

pub(crate) fn run_codex_size_beat(state: &AppState) {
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

pub(crate) fn run_worker_wake_tick(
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
