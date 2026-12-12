//! Background hive wake, outbox delivery, codex size-clear, and humanQA escalation ticks.

use crate::hive_poller::{AppScreenProbe, AppSubmitHooks, probe_terminal_safe};
use crate::routes_hive::{deliver_or_enqueue_message, note_agent_prompt_submitted, now_ms};
use crate::state::AppState;
use crate::worker_lifecycle::{finish_temp_report, finish_worker_record};
use md_db::{QueueItemKind, QueueItemState};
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

pub(crate) fn pending_inbox_wake(state: &AppState, agent_id: &str, inbox: &[Value]) -> Vec<Value> {
    let pending = state.wake_filing.lock().pending(agent_id, inbox);
    let mut hive = state.hive.lock();
    let ledger = pending.iter().any(|message| md_hive::manager::instruction_task(message).is_some())
        .then(|| hive.tasks());
    let tasks = ledger.as_ref().and_then(|ledger| ledger["tasks"].as_array())
        .map(Vec::as_slice).unwrap_or_default();
    let db = state.db.lock();
    pending.into_iter().filter(|message| {
        if md_hive::manager::instruction_task(message).is_some()
            && crate::routes_hive_orchestration::instruction_state(&mut hive, message, tasks, agent_id)
                != crate::routes_hive_orchestration::InstructionState::Current
        {
            return false;
        }
        message["id"].as_str().is_none_or(|id| {
            matches!(db.inbox_has_delivery(agent_id, id, None), Ok(false))
                && matches!(db.can_claim_manual_inbox(agent_id, id), Ok(true))
        })
    }).collect()
}

pub fn inbox_wake_for(
    state: &AppState,
    agent_id: &str,
    provider: &str,
    inbox: &[Value],
) -> Option<String> {
    let pending = pending_inbox_wake(state, agent_id, inbox);
    if pending.is_empty() {
        return None;
    }
    let (one_line, _) = md_hive::wake_filing::wake_options_for_provider(provider);
    let wake_text = crate::delivery_actor::INBOX_NOTICE.to_owned();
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

pub(crate) fn enqueue_inbox_wake(state: &AppState, agent_id: &str, provider: String, text: String) {
    let _ = state.delivery.enqueue_and_notify(
        state,
        md_db::EnqueueRequest {
            agent_id: agent_id.to_owned(),
            kind: QueueItemKind::InboxWake,
            priority: None,
            text,
            source: "nudge".into(),
            provider_hint: Some(provider),
            precondition: Some("inbox-nonempty".into()),
            dedupe_key: Some(format!("inbox:{agent_id}")),
            meta_json: Some(serde_json::json!({"inboxNotice":true})),
            now_ms: now_ms() as i64,
        },
    );
}

#[cfg(test)]
pub(crate) fn run_codex_size_beat(state: &AppState) {
    use md_hive::switch_clear::size_handoff_request_text;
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
            let (phase, open_bg, on_work) = {
                let sc = state.switch_clear.lock();
                (
                    sc.phase(agent_id),
                    sc.background.open(agent_id, now),
                    sc.on_work(agent_id).map(ToString::to_string),
                )
            };
            if state.codex_size.lock().handoff_due(
                agent_id,
                phase,
                open_bg,
                md_hive::switch_clear::switch_clear_command("codex").is_some(),
            ) {
                let text = size_handoff_request_text(
                    on_work.as_deref(),
                    &crate::hive_poller::handoff_path_for(state, agent_id),
                );
                let _ = state.delivery.enqueue_and_notify(
                    state,
                    md_db::EnqueueRequest {
                        agent_id: agent_id.to_string(),
                        kind: md_db::QueueItemKind::SwitchClear,
                        priority: None,
                        text,
                        source: "codex-size-clear".to_string(),
                        provider_hint: Some("codex".to_string()),
                        precondition: None,
                        dedupe_key: Some(format!("codex-size-clear:{agent_id}")),
                        meta_json: None,
                        now_ms: now as i64,
                    },
                );
            }
        }
    }
}

pub(crate) fn run_worker_wake_tick(
    state: &AppState,
    last_wake_by_agent: &mut HashMap<String, u64>,
    wake_failures: &std::sync::Arc<parking_lot::Mutex<HashMap<String, (u64, u32)>>>,
    quota_notified: &std::collections::HashSet<(String, String)>,
) {
    run_worker_wake_tick_with(
        state,
        last_wake_by_agent,
        wake_failures,
        quota_notified,
        None,
    );
}

pub fn run_worker_wake_tick_with(
    state: &AppState,
    last_wake_by_agent: &mut HashMap<String, u64>,
    wake_failures: &std::sync::Arc<parking_lot::Mutex<HashMap<String, (u64, u32)>>>,
    quota_notified: &std::collections::HashSet<(String, String)>,
    cmd_override: Option<(String, Vec<String>)>,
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
        if crate::resident_reassignment::holds_delivery(state, agent_id) {
            continue;
        }
        let is_temp = info.get("isTemp").and_then(Value::as_bool).unwrap_or(false)
            || agent_id.starts_with("temp-")
            || agent_id.starts_with("worker-");
        let is_sleeping = info.get("sleeping").and_then(Value::as_bool).unwrap_or(false);
        let is_stopped = info.get("stopped").and_then(Value::as_bool).unwrap_or(false)
            || info.get("status").and_then(Value::as_str) == Some("stopped");
        let manual_wake = info
            .get("manualWakeOnly")
            .and_then(Value::as_bool)
            .unwrap_or(false)
            || info
                .get("sleepLocked")
                .and_then(Value::as_bool)
                .unwrap_or(false);
        if info.get("archived").and_then(Value::as_bool).unwrap_or(false) {
            if !is_temp && agent_id != "god" {
                crate::worker_lifecycle::stop_archived_agent_terminal(state, agent_id);
            }
            continue;
        }
        if info.get("onHold").and_then(Value::as_bool).unwrap_or(false) || manual_wake {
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
        let prev_wake = last_wake_by_agent.get(agent_id).copied().unwrap_or(0);
        if now.saturating_sub(prev_wake) < WAKE_COOLDOWN_MS {
            continue;
        }
        let pty_id = format!("pty-{agent_id}");
        let active_sid = state
            .hooks
            .session_by_id
            .lock()
            .get(agent_id)
            .cloned()
            .or_else(|| {
                info.get("sessionId")
                    .and_then(Value::as_str)
                    .filter(|s| !s.is_empty())
                    .map(ToString::to_string)
            });
        if active_sid
            .as_ref()
            .is_some_and(|sid| quota_notified.contains(&(agent_id.clone(), sid.clone())))
        {
            continue;
        }

        let Some(pty_info) = state.pty.info(&pty_id) else {
            // Inbox mail and persisted human prompts can wake lasting agents.
            if !is_temp
                && !(is_stopped && !is_sleeping)
                && let Some(info_obj) = info.as_object()
            {
                let inbox = state.hive.lock().inbox(agent_id);
                let pending = pending_inbox_wake(state, agent_id, &inbox);
                let queued_prompt = state.db.lock().list_outbound(Some(agent_id), false)
                    .is_ok_and(|items| {
                        items.iter().any(|item| {
                            let inbox_mail = item.precondition.as_deref() == Some("inbox-nonempty");
                            let wakes_agent = inbox_mail || item.kind == QueueItemKind::InboxWake
                                || is_sleeping && matches!(
                                item.kind,
                                QueueItemKind::Human
                                    | QueueItemKind::Slack
                                    | QueueItemKind::Webhook
                                    | QueueItemKind::Control
                                );
                            wakes_agent && item.state == QueueItemState::Queued
                                && item.next_attempt_at <= now as i64
                        })
                    });
                if (!pending.is_empty() || queued_prompt)
                    && crate::routes_hive_delivery::wake_agent_pty_with(
                        state,
                        agent_id,
                        info_obj,
                        cmd_override.clone(),
                    )
                {
                    last_wake_by_agent.insert(agent_id.clone(), now);
                }
            }
            continue;
        };
        if is_sleeping || is_stopped {
            continue;
        }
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

        let inbox = state.hive.lock().inbox(agent_id);
        let pending = pending_inbox_wake(state, agent_id, &inbox);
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

        let has_native_inbox = state
            .pty
            .active_generation(&pty_id)
            .and_then(|generation| state.delivery.native.inbox(&pty_id, generation))
            .is_some();
        if has_native_inbox {
            last_wake_by_agent.insert(agent_id.clone(), now);
            enqueue_inbox_wake(state, agent_id, provider, wake_text);
            continue;
        }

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

fn open_qa_entries(card: &Value) -> Vec<&Value> {
    if !md_hive::dag::task_accepts_human_qa(card) {
        return Vec::new();
    }
    card.get("humanQA")
        .and_then(Value::as_array)
        .map(|arr| {
            arr.iter()
                .rev()
                .filter(|q| md_hive::dag::qa_entry_is_open(q))
                .collect()
        })
        .unwrap_or_default()
}

fn mentions_card_id(text: &str, card_id: &str) -> bool {
    if card_id.len() < 4 {
        return false;
    }
    let lower = text.to_ascii_lowercase();
    let needle = card_id.to_ascii_lowercase();
    lower.match_indices(&needle).any(|(idx, _)| {
        let before = lower[..idx].chars().next_back();
        let after = lower[idx + needle.len()..].chars().next();
        let boundary = |c: Option<char>| c.is_none_or(|ch| !ch.is_ascii_alphanumeric() && ch != '-' && ch != '_');
        boundary(before) && boundary(after)
    })
}

/// Ensures `"to": "human"` messages with `act: "ask" | "propose"` appear in the UI `Ask me`
/// queue (`tasks.json` `humanQA`) and transition the sender's supervisor FSM to `WaitingHuman`.
fn normalize_question_line(raw: &str) -> String {
    raw.chars()
        .map(|c| {
            if c.is_alphanumeric() {
                c.to_ascii_lowercase()
            } else {
                ' '
            }
        })
        .collect::<String>()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ")
}

fn same_open_question(existing_q: &str, new_q: &str) -> bool {
    let a = normalize_question_line(existing_q);
    let b = normalize_question_line(new_q);
    if a.is_empty() || b.is_empty() {
        return false;
    }
    if a == b {
        return true;
    }
    existing_q
        .lines()
        .map(normalize_question_line)
        .filter(|line| line.len() >= 8)
        .any(|line| b.contains(&line))
        || new_q
            .lines()
            .map(normalize_question_line)
            .filter(|line| line.len() >= 8)
            .any(|line| a.contains(&line))
}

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
    let has_options = !options.is_empty();
    let mut qa_entry = serde_json::json!({
        "q": q,
        "askedAt": chrono::Utc::now().to_rfc3339(),
        "from": from,
    });
    if has_options {
        qa_entry["options"] = Value::Array(options);
    }

    let req_task_id = msg.get("taskId").and_then(Value::as_str).map(str::trim).filter(|s| !s.is_empty());
    let mut changed_task = None;
    {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let list = ledger.get("tasks").and_then(Value::as_array).cloned().unwrap_or_default();

        let target_card_id = req_task_id
            .and_then(|tid| {
                list.iter().find(|t| {
                    t.get("id").and_then(Value::as_str) == Some(tid)
                        && md_hive::dag::task_accepts_human_qa(t)
                })
            })
            .or_else(|| {
                list.iter().find(|t| {
                    t.get("assignee").and_then(Value::as_str) == Some(from)
                        && matches!(t.get("status").and_then(Value::as_str), Some("doing" | "blocked"))
                })
            })
            .and_then(|card| card.get("id").and_then(Value::as_str))
            .map(ToString::to_string);

        let duplicate_open = list.iter().any(|t| {
            if t.get("status").and_then(Value::as_str) == Some("done") {
                return false;
            }
            let tid = t.get("id").and_then(Value::as_str).unwrap_or("");
            let open_from: Vec<&Value> = open_qa_entries(t)
                .into_iter()
                .filter(|e| e.get("from").and_then(Value::as_str) == Some(from))
                .collect();
            if open_from.is_empty() {
                return false;
            }
            if open_from.iter().any(|e| {
                e.get("q")
                    .and_then(Value::as_str)
                    .is_some_and(|existing| same_open_question(existing, &q))
            }) {
                return true;
            }
            !has_options
                && (mentions_card_id(&q, tid)
                    || (open_from.len() >= 2 && target_card_id.as_deref() == Some(tid)))
        });
        if !duplicate_open {
            let target_card = target_card_id
                .as_deref()
                .and_then(|tid| list.iter().find(|t| t.get("id").and_then(Value::as_str) == Some(tid)));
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
                if hive.patch_task(tid, &patch).unwrap_or(false) {
                    changed_task = Some(tid.to_owned());
                }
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
                    "questionOnly": true,
                    "humanQA": [qa_entry],
                });
                if hive.add_task(card).unwrap_or(false) {
                    changed_task = Some(card_id);
                }
            }
        }
    }

    if let Some(task_id) = changed_task {
        tracing::info!(event = "task_waiting_human", %task_id, agent_id = from, reason = "open_question", "Office task waiting for an answer");
        crate::routes_hive::emit_tasks_changed(state);
        state.supervisor.lock().note_waiting_human(from, &q, now_ms());
        crate::routes_diagnostics::emit_flow_health(state);
    }
}

/// Reconciles `humanQA` changes written directly to `tasks.json` on disk into `AgentSupervisor`.
pub(crate) fn reconcile_human_qa_states(state: &AppState) {
    let (tasks, closed_cards) = {
        let mut hive = state.hive.lock();
        let tasks = hive.tasks()["tasks"].as_array().cloned().unwrap_or_default();
        let mut closed_cards = false;
        for card in &tasks {
            if matches!(card["status"].as_str(), Some("todo" | "blocked"))
                && md_hive::dag::resolved_question_card(card)
                && let Some(id) = card["id"].as_str()
            {
                closed_cards |= hive.patch_task_if_current(id, Some(card),
                    &Map::from_iter([("status".into(), "done".into())])).unwrap_or(false);
            }
        }
        (tasks, closed_cards)
    };
    if closed_cards {
        crate::routes_hive::emit_tasks_changed(state);
    }
    let mut open_by_agent: HashMap<String, String> = HashMap::new();
    for card in &tasks {
        for question in open_qa_entries(card) {
            if let Some(asker) = md_hive::dag::qa_asker(card, question)
                && let Some(text) = question.get("q").and_then(Value::as_str)
            {
                open_by_agent.entry(asker.to_owned()).or_insert_with(|| text.to_owned());
            }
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
                    && !tasks.iter().any(|task| md_hive::dag::has_pending_question(task, &st.agent_id))
                    && !proof.ask_open(&st.agent_id)
            })
            .map(|st| st.agent_id)
            .collect();
        for aid in stale_waiting {
            changed |= sup.clear_task_question_wait(&aid, now);
        }
    }
    if changed {
        crate::routes_diagnostics::emit_flow_health(state);
    }
}

pub fn process_outboxes_tick(state: &AppState) {
    state.sync_hive_home();
    let drained = state.hive.lock().drain_outboxes_with_temp_reports();
    for msg in drained.messages {
        state.emit("hive:message", msg.clone());
        escalate_human_ask_from_message(state, &msg);
        let from = msg.get("from").and_then(|v| v.as_str()).unwrap_or("agent");
        let act = msg.get("act").and_then(|v| v.as_str()).unwrap_or("inform");
        let subject = msg.get("subject").and_then(|v| v.as_str()).unwrap_or("");
        let body = msg.get("body").and_then(|v| v.as_str()).unwrap_or("");
        let msg_id = msg.get("id").and_then(|v| v.as_str());
        let managed_report = drained.temp_reports.iter().any(|report| Some(report.message_id.as_str()) == msg_id);
        if let Some(targets) = msg.get("targets").and_then(|v| v.as_array()) {
            for t in targets {
                if let Some(tid) = t.as_str() {
                    let header = if managed_report {
                        "completion report received; check task status before handoff"
                    } else {
                        act
                    };
                    let text = crate::routes_hive_orchestration::instruction_notice(&msg)
                        .unwrap_or_else(|| format!("[HIVE {header} from {from}] {subject}\n{body}").trim().to_owned());
                    deliver_or_enqueue_message(state, tid, text, None, msg_id);
                }
            }
        }
        if from.starts_with("worker-") && act == "done" && !managed_report {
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
    for mut report in drained.temp_reports {
        let settled = finish_temp_report(state, &mut report).and_then(|settled| {
            if settled {
                state.hive.lock().acknowledge_temp_report(&report)?;
            }
            Ok(settled)
        });
        match settled {
            Ok(true) => crate::hive_bootstrap::sync_fleet_json(state),
            Ok(false) => {}
            Err(error) => tracing::warn!(task_id = %report.task_id, %error, "Temp report settlement will retry"),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn delivered_mail_stays_in_inbox_without_waking_again_after_restart() {
        let scratch = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "md-wake-replay").unwrap();
        let root = &scratch.0;
        let database = root.join("harness.db");
        let agent = "designer";
        let mail = |id: &str| serde_json::json!({"id":id, "from":"god", "act":"request", "body":"Review this"});
        let inbox = (1..=7).map(|n| mail(&format!("old-{n}"))).collect::<Vec<_>>();
        let request = |key: String| md_db::EnqueueRequest {
            agent_id: agent.into(),
            kind: QueueItemKind::InboxWake,
            priority: None,
            text: "test mail".into(),
            source: "server-enqueue".into(),
            provider_hint: None,
            precondition: Some("inbox-nonempty".into()),
            dedupe_key: Some(key),
            meta_json: None,
            now_ms: 1000,
        };
        let db = md_db::PersistStore::open(&database).unwrap();
        for n in 1..=7 {
            let key = format!("inbox:{agent}:old-{n}");
            let row = db.enqueue_outbound(request(key.clone())).unwrap();
            assert!(db.claim_next_outbound(agent, 1000).unwrap().is_some());
            assert!(db.mark_outbound_delivered(&row.id, "submitted", "opencode-inbox-admission", 1100).unwrap());
            assert_eq!(db.enqueue_outbound(request(key)).unwrap().id, row.id);
        }
        let interrupted = db.enqueue_outbound(request(format!("inbox:{agent}:interrupted"))).unwrap();
        db.claim_next_outbound(agent, 1150).unwrap().unwrap();
        assert_eq!(db.claim_provider_inbox(agent, "interrupted", &interrupted.id, "ses-original").unwrap(),
            md_db::ProviderClaim::Send);
        drop(db);

        let mut state = AppState::test_in(root);
        state.db = std::sync::Arc::new(parking_lot::Mutex::new(md_db::PersistStore::open(&database).unwrap()));
        let db = state.db.lock();
        assert_eq!(db.recover_inflight_outbound(1200).unwrap(), 1);
        assert_eq!(db.enqueue_outbound(request(format!("inbox:{agent}:interrupted"))).unwrap().id, interrupted.id);
        drop(db);
        assert!(inbox_wake_for(&state, agent, "opencode", &inbox).is_none());
        let mut mixed = inbox;
        mixed.push(mail("interrupted"));
        mixed.push(mail("new"));
        assert_eq!(pending_inbox_wake(&state, agent, &mixed), [mail("new")]);
        crate::delivery_actor::record_provider_consumption(&state, agent, &interrupted.id, "ses-original");
        let wake = inbox_wake_for(&state, agent, "opencode", &mixed).unwrap();
        assert_eq!(wake, crate::delivery_actor::INBOX_NOTICE);
        assert!(!wake.contains("Review this"));
    }

    #[tokio::test]
    async fn worker_wake_tick_auto_wakes_sleeping_agent_on_pending_inbox_and_respects_guards() {
        let root = std::env::temp_dir().join(format!("md-autowake-{}", uuid::Uuid::new_v4()));
        let ws = root.join("workspace");
        std::fs::create_dir_all(&ws).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();

        let agents = vec![
            serde_json::json!({
                "id": "designer",
                "name": "Designer",
                "provider": "opencode",
                "cwd": ws.to_string_lossy().into_owned(),
                "role": "Designer",
                "sleeping": true
            }),
            serde_json::json!({
                "id": "held-agent",
                "name": "Held",
                "provider": "opencode",
                "cwd": ws.to_string_lossy().into_owned(),
                "sleeping": true,
                "onHold": true
            }),
            serde_json::json!({
                "id": "manual-agent",
                "name": "Manual",
                "provider": "opencode",
                "cwd": ws.to_string_lossy().into_owned(),
                "sleeping": true,
                "manualWakeOnly": true
            }),
            serde_json::json!({
                "id": "sleep-idle",
                "name": "SleepIdle",
                "provider": "opencode",
                "cwd": ws.to_string_lossy().into_owned(),
                "sleeping": true
            }),
        ];
        state.hive.lock().sync_roster(&agents, &[]).unwrap();
        for target in ["designer", "held-agent", "manual-agent"] {
            state
                .hive
                .lock()
                .send_message(
                    serde_json::json!({
                        "to": target,
                        "act": "delegate",
                        "subject": "Create launch poster",
                        "body": "Prepare assets."
                    }),
                    "god",
                )
                .unwrap();
        }

        let mut last_wake = HashMap::new();
        let wake_failures = std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new()));
        let quota_notified = std::collections::HashSet::new();

        run_worker_wake_tick_with(
            &state,
            &mut last_wake,
            &wake_failures,
            &quota_notified,
            Some(("/bin/sh".into(), vec!["-c".into(), "sleep 2".into()])),
        );

        assert!(
            state.pty.info("pty-designer").is_some(),
            "sleeping lasting agent with pending inbox mail must auto-wake headlessly"
        );
        assert!(state.pty.info("pty-held-agent").is_none(), "onHold agent must stay asleep");
        assert!(
            state.pty.info("pty-manual-agent").is_none(),
            "manualWakeOnly agent must stay asleep"
        );
        assert!(
            state.pty.info("pty-sleep-idle").is_none(),
            "sleeping agent with empty inbox must stay asleep"
        );

        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }

    #[tokio::test]
    async fn archived_roster_agent_loses_its_live_terminal_without_a_browser() {
        let root = std::env::temp_dir().join(format!("md-archive-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let state = AppState::test_in(&root);
        state.config.lock().update(serde_json::json!({ "harnessHome": root })).unwrap();
        state.sync_hive_home();
        let agent = serde_json::json!({ "id": "designer", "provider": "opencode", "cwd": root });
        state.hive.lock().sync_roster(std::slice::from_ref(&agent), &[]).unwrap();
        let info = state.hive.lock().registry()["agents"]["designer"].as_object().unwrap().clone();
        assert!(crate::routes_hive_delivery::wake_agent_pty_with(
            &state, "designer", &info,
            Some(("/bin/sh".into(), vec!["-c".into(), "exec sleep 30".into()])),
        ));

        // A roster save removes the card while the browser still lacks its PTY ID.
        state.hive.lock().sync_roster(&[], &[]).unwrap();
        assert!(state.pty.info("pty-designer").is_some());
        run_worker_wake_tick(&state, &mut HashMap::new(), &state.wake_failures, &Default::default());
        assert!(state.pty.info("pty-designer").is_none());
        assert_eq!(state.hive.lock().registry()["agents"]["designer"]["archived"], true);
        std::fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn codex_size_beat_enqueues_switch_clear_handoff_via_delivery_actor() {
        let root = std::env::temp_dir().join(format!(
            "md-codex-size-beat-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let ws = root.join("ws");
        std::fs::create_dir_all(&ws).unwrap();
        let rollout = root.join("codex-rollout.jsonl");
        let f = std::fs::File::create(&rollout).unwrap();
        f.set_len(md_hive::switch_clear::CODEX_ROLLOUT_CLEAR_BYTES + 1024)
            .unwrap();
        drop(f);

        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();

        let agents = vec![serde_json::json!({
            "id": "codex1",
            "name": "CodexWorker",
            "provider": "codex",
            "cwd": ws.to_string_lossy().into_owned(),
            "sleeping": false
        })];
        state.hive.lock().sync_roster(&agents, &[]).unwrap();

        let spawn_res = state.pty.spawn(md_pty::manager::SpawnOptions {
            id: "pty-codex1".to_string(),
            cwd: ws.to_string_lossy().into_owned(),
            command: "/bin/sh".to_string(),
            args: vec!["-c".into(), "sleep 2".into()],
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            shell_script: None,
            provider: Some("codex".to_string()),
            resume: None,
            hive: None,
        });
        assert!(spawn_res.ok, "pty spawn should succeed: {:?}", spawn_res.error);
        state
            .hooks
            .transcript_paths
            .lock()
            .insert("codex1".to_string(), rollout.to_string_lossy().into_owned());

        run_codex_size_beat(&state);

        let queued = state.db.lock().list_outbound(Some("codex1"), false).unwrap();
        assert_eq!(queued.len(), 1);
        assert_eq!(queued[0].kind, md_db::QueueItemKind::SwitchClear);
        assert_eq!(queued[0].source, "codex-size-clear");
        assert_eq!(
            queued[0].dedupe_key.as_deref(),
            Some("codex-size-clear:codex1")
        );

        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }

    #[test]
    fn answered_standalone_questions_close_without_completing_work_cards() {
        use md_hive::manager::{QaResolution, QaSelector};
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("standalone-question");
        let question = serde_json::json!({"q":"Confirm dimensions", "from":"god"});
        {
            let mut hive = state.hive.lock();
            hive.add_task(serde_json::json!({
                "id":"ask-god-current","title":"Confirm dimensions","assignee":"god",
                "status":"blocked","questionOnly":true,"humanQA":[question],
            })).unwrap();
            hive.add_task(serde_json::json!({
                "id":"production","title":"Make the export","assignee":"god",
                "status":"blocked","humanQA":[question],
            })).unwrap();
            hive.add_task(serde_json::json!({
                "id":"ask-god-out-legacy","title":"Previously answered","assignee":"god",
                "status":"todo","humanQA":[{"q":"Ready?","from":"god","a":"yes","answeredAt":"2026-12-09T17:00:00Z"}],
            })).unwrap();
            for id in ["ask-god-current", "production"] {
                hive.resolve_human_qa(id, QaSelector::Index(None),
                    QaResolution::Answer { text: "1080 px", chosen: &[] }, "human", now_ms()).unwrap();
            }
        }
        reconcile_human_qa_states(&state);
        let cards = state.hive.lock().tasks()["tasks"].as_array().unwrap().clone();
        let card = |id: &str| cards.iter().find(|card| card["id"] == id).unwrap();
        assert_eq!(card("ask-god-current")["status"], "done");
        assert_eq!(card("ask-god-out-legacy")["status"], "done");
        assert_eq!(card("production")["status"], "todo");
        assert_eq!(card("ask-god-current")["humanQA"][0]["a"], "1080 px");
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn escalate_human_ask_deduplicates_reworded_card_question_and_human_answer_wakes_waiting_agent() {
        let dir = std::env::temp_dir().join(format!(
            "md-humanqa-dedup-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        let state = AppState::test_in(&dir);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": dir }))
            .unwrap();
        state.sync_hive_home();
        state.hive.lock().ensure_hive().unwrap();
        state
            .hive
            .lock()
            .add_task(serde_json::json!({
                "id": "t1-color",
                "title": "Ask human: Red or Blue?",
                "status": "blocked",
                "assignee": "god",
                "humanQA": [{
                    "q": "Do you like Red or Blue?",
                    "askedAt": "2026-12-04T10:20:00Z",
                    "from": "god"
                }]
            }))
            .unwrap();

        // Agent echoes the same question via `act: "ask"` mail -> must not duplicate humanQA.
        escalate_human_ask_from_message(
            &state,
            &serde_json::json!({
                "id": "out-dup",
                "from": "god",
                "to": "human",
                "act": "ask",
                "subject": "Quick question: Red or Blue?",
                "body": "Do you like Red or Blue? Pick one and I'll take it from there."
            }),
        );
        let tasks = state.hive.lock().tasks();
        assert_eq!(
            tasks["tasks"][0]["humanQA"].as_array().unwrap().len(),
            1,
            "duplicate ask mail must not append second open humanQA"
        );

        // Even while agent is in WaitingHuman, a human reply must enqueue as QueueItemKind::Human.
        state
            .supervisor
            .lock()
            .note_waiting_human("god", "Do you like Red or Blue?", now_ms());
        let saved = crate::routes_hive::send_hive_message(
            &state,
            serde_json::json!({
                "to": "god",
                "act": "inform",
                "subject": "HUMAN ANSWER",
                "body": "Red"
            }),
            "human",
        )
        .unwrap();
        let msg_id = saved["id"].as_str().unwrap();
        let queued = state.db.lock().list_outbound(Some("god"), false).unwrap();
        assert_eq!(queued.len(), 1);
        assert_eq!(queued[0].kind, md_db::QueueItemKind::Human);
        assert_eq!(
            queued[0].dedupe_key.as_deref(),
            Some(format!("inbox:god:{msg_id}").as_str())
        );

        // Multi-question card (`kuku-00-clarify`) + batched summary `ask` mail must NOT add a 4th item.
        state
            .hive
            .lock()
            .add_task(serde_json::json!({
                "id": "kuku-00-clarify",
                "title": "Client clarifications",
                "status": "blocked",
                "assignee": "god",
                "humanQA": [
                    { "q": "Clock: 6 GHz or 6800 MHz?", "askedAt": "2026-12-04T11:05:00Z", "from": "god", "options": [{"label": "6 GHz"}] },
                    { "q": "Thermals: 35 C full load or idle?", "askedAt": "2026-12-04T11:05:00Z", "from": "god", "options": [{"label": "Load"}] },
                    { "q": "Product naming: Kuku or Crazy 6?", "askedAt": "2026-12-04T11:05:00Z", "from": "god", "options": [{"label": "Kuku Crazy 6"}] }
                ]
            }))
            .unwrap();
        escalate_human_ask_from_message(
            &state,
            &serde_json::json!({
                "id": "out-batch-summary",
                "from": "god",
                "to": "human",
                "act": "ask",
                "subject": "Kuku Crazy 6 — 3 blocking questions before we write a word",
                "body": "1. Clock\n2. Thermals\n3. Naming\nAll three questions are on the card `kuku-00-clarify` with buttons."
            }),
        );
        let tasks_after = state.hive.lock().tasks();
        let clarify = tasks_after["tasks"]
            .as_array()
            .unwrap()
            .iter()
            .find(|t| t["id"] == "kuku-00-clarify")
            .unwrap();
        assert_eq!(
            clarify["humanQA"].as_array().unwrap().len(),
            3,
            "batched summary ask citing multi-question blocked card must not append a duplicate 4th item"
        );

        std::fs::remove_dir_all(&dir).ok();
    }
}
