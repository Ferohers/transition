use crate::hive_poller::inbox_wake_for;
use crate::hive_spawn_hire::{file_hire_result, inform_god_hire};
use crate::state::AppState;
use crate::worker_lifecycle::provider_default_command;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
    routing::{get, patch, post},
};
use md_core::time::now_ms;
use md_db::{EnqueueRequest, QueueItemKind};
use md_hive::switch_clear::{
    ClearGate, is_compaction_command, oldest_waking_work, switch_clear_command, typed_kind,
};
use md_pty::manager::SpawnOptions;
use md_pty::submitter::strip_ansi;
use serde::Deserialize;
use serde_json::{Map, Value};
use std::collections::HashMap;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct WakeReq {
    agent_id: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ScreenLinesReq {
    pty_id: String,
    #[serde(default = "default_screen_lines")]
    lines: usize,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct HireDoneReq {
    req_id: String,
    answer: Option<Value>,
}

fn default_screen_lines() -> usize {
    40
}

pub(crate) fn deliver_or_enqueue(
    state: &AppState,
    target_id: &str,
    text: String,
    provider_hint: Option<&str>,
) {
    deliver_or_enqueue_inner(state, target_id, text, provider_hint, false);
}

pub(crate) fn deliver_or_enqueue_inner(
    state: &AppState,
    target_id: &str,
    text: String,
    provider_hint: Option<&str>,
    from_inbox: bool,
) {
    deliver_or_enqueue_opts(
        state,
        target_id,
        text,
        provider_hint,
        from_inbox,
        false,
        "server-enqueue",
        None,
    );
}

pub(crate) fn deliver_or_enqueue_message(
    state: &AppState,
    target_id: &str,
    text: String,
    provider_hint: Option<&str>,
    msg_id: Option<&str>,
) {
    deliver_or_enqueue_opts(
        state,
        target_id,
        text,
        provider_hint,
        true,
        false,
        "server-enqueue",
        msg_id,
    );
}

pub(crate) const TEMP_JOB_SOURCE: &str = "temp-job";

pub(crate) fn deliver_or_enqueue_temp_job(
    state: &AppState,
    target_id: &str,
    text: String,
    provider: &str,
    message_id: Option<&str>,
) {
    deliver_or_enqueue_opts(
        state, target_id, text, Some(provider), message_id.is_some(), false, TEMP_JOB_SOURCE, message_id,
    );
}

pub(crate) fn deliver_or_enqueue_human_message(
    state: &AppState,
    target_id: &str,
    text: String,
    provider_hint: Option<&str>,
    msg_id: Option<&str>,
) {
    deliver_or_enqueue_opts(
        state,
        target_id,
        text,
        provider_hint,
        true,
        true,
        "human-inbox",
        msg_id,
    );
}

#[allow(clippy::too_many_arguments)]
fn deliver_or_enqueue_opts(
    state: &AppState,
    target_id: &str,
    text: String,
    provider_hint: Option<&str>,
    from_inbox: bool,
    front: bool,
    source: &'static str,
    msg_id: Option<&str>,
) {
    let trimmed_target = target_id.trim();
    if trimmed_target.is_empty() || trimmed_target.eq_ignore_ascii_case("human") {
        return;
    }
    let is_archived = target_id != "god"
        && (state.ended_agents.lock().contains_key(target_id)
            || state
                .hive
                .lock()
                .registry()
                .get("agents")
                .and_then(|a| a.get(target_id))
                .and_then(|info| info.get("archived"))
                .and_then(|v| v.as_bool())
                .unwrap_or(false));
    if is_archived {
        state.sync_hive_home();
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "archived-recipient",
            "to": target_id,
            "fromInbox": from_inbox,
        }));
        return;
    }
    let from_human = source == "human-inbox";
    if state
        .supervisor
        .lock()
        .blocks_non_human_wake(target_id, from_human)
    {
        return;
    }
    let (kind, dedupe_key, precondition) = if source == "wake-seed" {
        (QueueItemKind::Seed, None, None)
    } else if source == TEMP_JOB_SOURCE && msg_id.is_none() {
        (QueueItemKind::InboxWake, None, None)
    } else if from_inbox {
        let key = msg_id
            .map(str::trim)
            .filter(|id| !id.is_empty())
            .map(|id| format!("inbox:{target_id}:{id}"))
            .unwrap_or_else(|| format!("inbox:{target_id}"));
        (
            if from_human {
                QueueItemKind::Human
            } else {
                QueueItemKind::InboxWake
            },
            Some(key),
            Some("inbox-nonempty".to_string()),
        )
    } else {
        (QueueItemKind::Control, None, None)
    };
    let priority = if front { Some(1) } else { None };
    let queued = state.delivery.enqueue_and_notify(
        state,
        EnqueueRequest {
            agent_id: target_id.to_string(),
            kind,
            priority,
            text: text.clone(),
            source: source.to_string(),
            provider_hint: provider_hint.map(ToString::to_string),
            precondition,
            dedupe_key,
            meta_json: None,
            now_ms: now_ms() as i64,
        },
    );
    let mut payload = serde_json::Map::new();
    payload.insert("targetId".to_string(), serde_json::json!(target_id));
    payload.insert("text".to_string(), serde_json::json!(text));
    payload.insert("serverHandled".to_string(), serde_json::json!(true));
    if let Ok(ref item) = queued {
        payload.insert("queueId".to_string(), serde_json::json!(item.id));
    }
    if from_inbox {
        payload.insert("fromInbox".to_string(), serde_json::json!(true));
    }
    if front {
        payload.insert("front".to_string(), serde_json::json!(true));
    }
    state.emit("hive:enqueue", Value::Object(payload));
}

pub fn note_agent_prompt_submitted(
    state: &AppState,
    agent_id: &str,
    text: &str,
    outcome: &str,
    elapsed_ms: u64,
    press_only: bool,
    provider_hint: Option<&str>,
) {
    let now = now_ms();
    let to_file = state.wake_filing.lock().note_typed(
        agent_id,
        text,
        outcome,
        elapsed_ms,
        press_only,
        now,
    );
    if !to_file.is_empty() {
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
            .file_inbox_messages(agent_id, &to_file);
    }
    if state.asked_compact.lock().note_typed(
        Some(agent_id),
        is_compaction_command(text),
        outcome,
        press_only,
    ) {
        state.sync_hive_home();
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "compact-request-done",
            "agentId": agent_id,
        }));
    }
    let provider = state
        .resolve_agent_provider(provider_hint, agent_id)
        .unwrap_or_else(|| "unknown".to_string());
    if state.harness_home().is_some() {
        state.sync_hive_home();
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "pty-submit",
            "agentId": agent_id,
            "provider": provider,
            "chars": text.len(),
            "pressOnly": press_only,
            "outcome": outcome,
            "ms": elapsed_ms,
        }));
    }
    let kind = typed_kind(text, switch_clear_command(&provider));
    let wake_work = if kind == md_hive::switch_clear::TypedKind::Wake {
        state.sync_hive_home();
        let inbox = state.hive.lock().inbox(agent_id);
        oldest_waking_work(&inbox)
    } else {
        None
    };
    state.switch_clear.lock().note_typed(
        Some(agent_id),
        kind,
        outcome,
        press_only,
        wake_work,
        now,
    );
}

pub(crate) fn wake_agent_pty(state: &AppState, agent_id: &str, info: &Map<String, Value>) -> bool {
    wake_agent_pty_with(state, agent_id, info, None)
}

pub fn reconcile_floor_boot(state: &AppState) -> Vec<String> {
    reconcile_floor_boot_with(state, None)
}

pub fn reconcile_floor_boot_with(
    state: &AppState,
    cmd_override: Option<(String, Vec<String>)>,
) -> Vec<String> {
    let cfg = state.config.lock().read();
    let Some(home) = cfg
        .harness_home
        .as_deref()
        .map(md_core::config::expand_tilde)
        .filter(|p| !p.as_os_str().is_empty())
    else {
        return Vec::new();
    };
    state.sync_hive_home();
    crate::routes_core::reconcile_finished_temps(state);
    let roster_snap = state.roster.lock().read(Some(&home));
    if let Some(ref snap) = roster_snap {
        let _ = state.hive.lock().sync_roster(&snap.agents, &snap.archived);
    }
    let (reg, ledger) = {
        let mut hive = state.hive.lock();
        (hive.registry(), hive.tasks())
    };
    let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    let active_assignees: std::collections::HashSet<&str> = tasks.iter()
        .filter(|task| task["status"] == "doing")
        .filter_map(|task| task["assignee"].as_str())
        .collect();
    let stopped_assignees: std::collections::HashSet<&str> = tasks.iter()
        .filter_map(crate::task_stop::stopped_assignee)
        .filter(|agent| !active_assignees.contains(agent))
        .collect();
    let max_temps = cfg.extra.get("maxConcurrentWorkers").and_then(Value::as_u64).unwrap_or(4);

    let mut candidates: std::collections::BTreeMap<String, Map<String, Value>> =
        std::collections::BTreeMap::new();
    if let Some(ref snap) = roster_snap {
        for item in &snap.agents {
            if let Some(obj) = item.as_object()
                && let Some(id) = obj.get("id").and_then(Value::as_str).filter(|s| !s.is_empty())
            {
                candidates.insert(id.to_string(), obj.clone());
            }
        }
    }
    if let Some(reg_agents) = reg.get("agents").and_then(Value::as_object) {
        for (id, val) in reg_agents {
            if let Some(reg_obj) = val.as_object() {
                let entry = candidates.entry(id.clone()).or_default();
                for (k, v) in reg_obj {
                    entry.insert(k.clone(), v.clone());
                }
            }
        }
    }

    let has_god = candidates.iter().any(|(id, info)| {
        id == "god" || info.get("isGod").and_then(Value::as_bool).unwrap_or(false)
    });
    if !cfg.onboarding_complete && !has_god {
        return Vec::new();
    }

    let mut ordered_ids: Vec<String> = candidates.keys().cloned().collect();
    ordered_ids.sort_by_key(|id| {
        let is_god = id == "god"
            || candidates
                .get(id)
                .and_then(|m| m.get("isGod"))
                .and_then(Value::as_bool)
                .unwrap_or(false);
        (!is_god, id.clone())
    });

    let mut woken = Vec::new();
    for id in ordered_ids {
        let Some(info) = candidates.get(&id) else {
            continue;
        };
        let is_god = id == "god"
            || info.get("isGod").and_then(Value::as_bool).unwrap_or(false);
        let is_temp = info.get("isTemp").and_then(Value::as_bool).unwrap_or(false)
            || id.starts_with("temp-")
            || id.starts_with("worker-");
        let archived = info.get("archived").and_then(Value::as_bool).unwrap_or(false);
        let on_hold = info.get("onHold").and_then(Value::as_bool).unwrap_or(false);
        let sleeping = info.get("sleeping").and_then(Value::as_bool).unwrap_or(false);
        let manual_wake = info
            .get("manualWakeOnly")
            .and_then(Value::as_bool)
            .unwrap_or(false)
            || info
                .get("sleepLocked")
                .and_then(Value::as_bool)
                .unwrap_or(false);
        let auto_start = info
            .get("autoStart")
            .and_then(Value::as_bool)
            .unwrap_or(false);
        if archived || on_hold || manual_wake || stopped_assignees.contains(id.as_str()) {
            continue;
        }
        if is_temp {
            let has_saved_launch = info.get("tempLaunch").is_some_and(|launch| launch["structured"] == false);
            let stopped = info.get("stopped").and_then(Value::as_bool).unwrap_or(false);
            if !has_saved_launch || sleeping || stopped {
                continue;
            }
            if state.workers.lock().len() as u64 >= max_temps {
                continue;
            }
            let saved = info.get("cwd").and_then(Value::as_str).and_then(|cwd| {
                crate::opencode_delivery::saved_session(&home, &id, cwd)
            });
            if saved.is_none() {
                continue;
            }
            let queued = state.db.lock().list_outbound(Some(&id), false).is_ok_and(|items| {
                items.iter().any(|item| item.state == md_db::QueueItemState::Queued
                    && matches!(item.kind, QueueItemKind::Human | QueueItemKind::InboxWake))
            });
            if !queued {
                continue;
            }
            let ledger = state.hive.lock().tasks();
            if !ledger["tasks"].as_array().is_some_and(|tasks| {
                tasks.iter().any(|task| task["assignee"] == id && task["status"] == "doing"
                    && md_hive::dag::open_human_qa_count(task) == 0)
                    && md_hive::dag::agent_has_open_human_qa(&id, tasks).is_none()
            }) {
                continue;
            }
        } else if !is_god && (!auto_start || sleeping || md_hive::roster::is_stopped(info)) {
            continue;
        }
        if state.pty.info(&format!("pty-{id}")).is_some() {
            continue;
        }
        if wake_agent_pty_with(state, &id, info, cmd_override.clone()) {
            woken.push(id);
        }
    }
    if !woken.is_empty() {
        crate::hive_bootstrap::sync_fleet_json(state);
    }
    woken
}

pub(crate) fn wake_agent_pty_with(
    state: &AppState,
    agent_id: &str,
    info: &Map<String, Value>,
    cmd_override: Option<(String, Vec<String>)>,
) -> bool {
    let Some(launch) = state.reserve_launch(agent_id) else { return true; };
    wake_reserved_agent_pty(state, agent_id, info, cmd_override, &launch)
}

pub(crate) fn wake_reserved_agent_pty(
    state: &AppState,
    agent_id: &str,
    info: &Map<String, Value>,
    cmd_override: Option<(String, Vec<String>)>,
    _launch: &crate::state::LaunchReservation<'_>,
) -> bool {
    if crate::agy_acp_delivery::holds_terminal(state, agent_id) {
        state.delivery.notify(state, agent_id);
        return false;
    }
    let pty_id = format!("pty-{agent_id}");
    let cwd = info
        .get("cwd")
        .and_then(|v| v.as_str())
        .map(ToString::to_string)
        .or_else(|| state.harness_home().map(|h| h.to_string_lossy().into_owned()))
        .unwrap_or_default();
    let provider = info
        .get("provider")
        .and_then(|v| v.as_str())
        .unwrap_or("opencode")
        .to_string();
    let is_god = info
        .get("isGod")
        .and_then(|v| v.as_bool())
        .unwrap_or(false)
        || agent_id == "god";
    let is_temp = info
        .get("isTemp")
        .and_then(|v| v.as_bool())
        .unwrap_or(false)
        || agent_id.starts_with("worker-");
    let explicit_model = info
        .get("model")
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string);
    let effective_model = {
        let cfg = state.config.lock().read();
        let god_provider = cfg
            .extra
            .get("godProvider")
            .and_then(Value::as_str)
            .unwrap_or("opencode");
        if is_god && provider == god_provider {
            // A runtime hook may have recorded an older or unqualified model.
            // God wakes with the current Office selection.
            cfg.extra.get("godModel").and_then(Value::as_str)
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
                .or(explicit_model)
        } else if is_god {
            explicit_model
        } else {
            explicit_model.or_else(|| {
                crate::worker_lifecycle::default_worker_model(&cfg, provider == god_provider)
                    .map(ToString::to_string)
            })
        }
    };
    let model = effective_model.as_deref();
    let name = info
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or(agent_id)
        .to_string();
    let role = info.get("role").and_then(|v| v.as_str());
    let (cmd_bin, cmd_args) = cmd_override.unwrap_or_else(|| provider_default_command(&provider, model));
    let cmd_str = if cmd_args.is_empty() {
        cmd_bin.clone()
    } else {
        format!("{cmd_bin} {}", cmd_args.join(" "))
    };
    let mut spawn_opts = SpawnOptions {
        id: pty_id.clone(),
        cwd: cwd.clone(),
        command: cmd_bin,
        args: cmd_args,
        cols: Some(100),
        rows: Some(30),
        env: HashMap::new(),
        shell_script: None,
        provider: Some(provider.clone()),
        resume: None,
        hive: model.map(|model| serde_json::json!({ "model": model })),
    };
    let Ok(seed) = crate::hive_bootstrap::prepare_agent_spawn(
        state,
        &mut spawn_opts,
        agent_id,
        &name,
        &provider,
        is_god,
        role,
    ) else {
        tracing::warn!(event = "agent_wake", %agent_id, %provider, outcome = "failed", reason = "prepare_spawn", "Office agent wake failed");
        return false;
    };
    let res = crate::opencode_delivery::spawn_terminal(state, spawn_opts);
    if !res.ok {
        tracing::warn!(event = "agent_wake", %agent_id, %provider, outcome = "failed", detail = ?res.error, "Office agent wake failed");
        return false;
    }
    tracing::info!(event = "agent_wake", %agent_id, %pty_id, %provider, outcome = "started", "Office agent woke");
    let spawned_now = now_ms();
    state.clear_quota_pause_for(agent_id);
    state
        .supervisor
        .lock()
        .note_spawn(agent_id, Some(&provider), spawned_now);
    if is_temp {
        let preserved = {
            let mut trees = state.preserved_worktrees.lock();
            let path = info.get("tempLaunch").and_then(|v| v.get("worktree")).and_then(Value::as_str).unwrap_or(&cwd);
            if trees.get(path).is_some_and(|entry| entry.worker_id == agent_id) {
                trees.remove(path)
            } else {
                None
            }
        };
        let mut workers = state.workers.lock();
        if let Some(existing) = workers.iter_mut().find(|w| w.worker_id == agent_id) {
            existing.pty_id = pty_id.clone();
            existing.provider = provider.clone();
            existing.model = effective_model.clone();
            existing.command = cmd_str.clone();
            existing.releasing = false;
        } else {
            let launch = info.get("tempLaunch");
            let launch_string = |key| launch.and_then(|launch| launch[key].as_str()).map(str::to_owned);
            let base_branch = preserved
                .as_ref()
                .map(|p| p.base_branch.clone())
                .filter(|s| !s.trim().is_empty())
                .or_else(|| launch_string("baseBranch"))
                .or_else(|| {
                    info.get("baseBranch")
                        .and_then(|v| v.as_str())
                        .map(ToString::to_string)
                })
                .unwrap_or_else(|| "main".to_string());
            let worktree = preserved
                .as_ref()
                .map(|p| p.wt_path.clone())
                .or_else(|| launch_string("worktree"))
                .or_else(|| {
                    cwd.contains("/worktrees/").then(|| cwd.clone())
                });
            workers.push(crate::state::WorkerRecord {
                worker_id: agent_id.to_string(),
                req_id: launch_string("requestId").unwrap_or_else(|| format!("wake-{agent_id}")),
                pty_id: pty_id.clone(),
                name: name.clone(),
                job: launch_string("objective").unwrap_or_else(|| role.unwrap_or("temp").to_string()),
                cwd: cwd.clone(),
                base_branch,
                provider: provider.clone(),
                model: effective_model.clone(),
                command: cmd_str.clone(),
                started_at: spawned_now,
                token_cap: launch.and_then(|launch| launch["tokenCap"].as_u64()),
                has_slack: launch.is_some_and(|launch| launch["hasSlack"] == true),
                releasing: false,
                worktree,
                effort: launch_string("effort"),
                requested_by: launch_string("requestedBy").unwrap_or_else(|| "wake".into()),
                clone_of: preserved.and_then(|p| p.clone_of).or_else(|| launch_string("cloneOf")),
                template_applied: launch.is_some_and(|launch| launch["templateApplied"] == true),
                peak_tokens: 0,
                shortcut_id: launch_string("shortcut"),
                max_tool_calls: launch.and_then(|launch| launch["maxToolCalls"].as_u64()).map(|n| n as u32),
                tool_calls_used: 0,
            });
        }
    }
    crate::routes_diagnostics::emit_flow_health(state);
    {
        let mut hive = state.hive.lock();
        let _ = hive.patch_agent_field(agent_id, "sleeping", Some(Value::Bool(false)));
        let _ = hive.patch_agent_field(agent_id, "stopped", Some(Value::Bool(false)));
        if let Some(ref m) = effective_model {
            let _ = hive.patch_agent_field(agent_id, "model", Some(Value::String(m.clone())));
        }
    }
    state.ended_agents.lock().remove(agent_id);
    crate::hive_bootstrap::sync_fleet_json(state);
    state.fleet_sync.notify_dirty(state, true);
    state.emit(
        "hive:agentSpawned",
        serde_json::json!({
            "id": agent_id,
            "ptyId": pty_id,
            "name": name,
            "cwd": cwd,
            "command": cmd_str,
            "provider": provider,
            "role": role,
        }),
    );
    if let Some(mut s) = seed.filter(|_| res.resumed != Some(true)) {
        if res.resume_not_found == Some(true) {
            s.push_str("\nThe previous OpenCode conversation is missing. Read your handoff.md and the current task board, preserve verified work, and check pending mail before taking another action.");
            let mut hive = state.hive.lock();
            hive.append_log(&serde_json::json!({
                "kind": "session-restore-missing",
                "agentId": agent_id,
                "reason": "Saved OpenCode conversation was missing. Started fresh with recovery guidance."
            }));
            let _ = hive.send_message(serde_json::json!({
                "to": "human", "act": "inform",
                "subject": format!("{name} started a fresh conversation"),
                "body": "The saved OpenCode conversation was missing. The task and files are still available. The agent was asked to review its handoff before continuing."
            }), agent_id);
        }
        deliver_or_enqueue_opts(
            state,
            agent_id,
            s,
            Some(&provider),
            false,
            true,
            "wake-seed",
            None,
        );
    } else {
        state.delivery.notify(state, agent_id);
    }
    true
}

async fn hive_wake(State(state): State<AppState>, Json(req): Json<WakeReq>) -> Json<Value> {
    state.sync_hive_home();
    let pty_id = format!("pty-{}", req.agent_id);
    let was_live = state.pty.info(&pty_id).is_some();

    let (is_archived_or_ended, agent_info) = {
        let home = state.harness_home();
        let archived_in_roster = state
            .roster
            .lock()
            .read(home.as_deref())
            .map(|snap| {
                snap.archived
                    .iter()
                    .any(|a| a.get("id").and_then(|v| v.as_str()) == Some(req.agent_id.as_str()))
                    || snap.agents.iter().any(|a| {
                        a.get("id").and_then(|v| v.as_str()) == Some(req.agent_id.as_str())
                            && a.get("archived").and_then(|v| v.as_bool()).unwrap_or(false)
                    })
            })
            .unwrap_or(false);
        let ended = state.ended_agents.lock().contains_key(&req.agent_id);

        let mut hive = state.hive.lock();
        let reg = hive.registry();
        let reg_entry = reg
            .get("agents")
            .and_then(|a| a.get(&req.agent_id))
            .and_then(|v| v.as_object())
            .cloned();
        let archived_in_reg = reg_entry
            .as_ref()
            .and_then(|o| o.get("archived"))
            .and_then(|v| v.as_bool())
            .unwrap_or(false);
        let is_god = req.agent_id == "god"
            || reg_entry
                .as_ref()
                .and_then(|o| o.get("isGod"))
                .and_then(|v| v.as_bool())
                .unwrap_or(false);
        let blocked = !is_god && (archived_in_roster || archived_in_reg || ended);
        if !blocked {
            let _ = hive.patch_agent_field(&req.agent_id, "sleeping", Some(Value::Bool(false)));
            let _ = hive.patch_agent_field(&req.agent_id, "stopped", Some(Value::Bool(false)));
            let _ = hive.patch_agent_field(
                &req.agent_id,
                "status",
                Some(Value::String("idle".to_string())),
            );
        }
        (blocked, reg_entry)
    };

    if is_archived_or_ended {
        return Json(serde_json::json!({ "ok": false, "skipped": "archived" }));
    }

    let _woke_pty = if !was_live
        && let Some(ref info) = agent_info
    {
        wake_agent_pty(&state, &req.agent_id, info)
    } else {
        false
    };

    let inbox = state.hive.lock().inbox(&req.agent_id);
    let provider = state.resolve_agent_provider(None, &req.agent_id)
        .unwrap_or_else(|| "unknown".into());
    if let Some(text) = inbox_wake_for(&state, &req.agent_id, &provider, &inbox) {
        crate::hive_poller_wake::enqueue_inbox_wake(&state, &req.agent_id, provider, text);
    }
    state.fleet_sync.notify_dirty(&state, false);
    Json(serde_json::json!({ "ok": true }))
}

async fn hive_wake_retry(State(state): State<AppState>, Json(req): Json<WakeReq>) -> Json<Value> {
    let ids = state.wake_filing.lock().retry(&req.agent_id);
    if !ids.is_empty() {
        state.sync_hive_home();
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "wake-retry",
            "agentId": req.agent_id,
            "ids": ids,
        }));
    }
    let _ = hive_wake(State(state), Json(req)).await;
    Json(Value::Array(ids.into_iter().map(Value::String).collect()))
}

async fn hive_wake_text(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    let (inbox, provider) = {
        let provider = state
            .resolve_agent_provider(None, &id)
            .unwrap_or_else(|| "unknown".to_string());
        let inbox = state.hive.lock().inbox(&id);
        (inbox, provider)
    };
    match inbox_wake_for(&state, &id, &provider, &inbox) {
        Some(text) => Json(Value::String(text)),
        None => Json(Value::Null),
    }
}

async fn hive_switch_clear_gate(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> Json<Value> {
    let gate = state.switch_clear.lock().clear_gate(&id, now_ms());
    let s = match gate {
        ClearGate::Go => "go",
        ClearGate::Hold => "hold",
        ClearGate::Drop => "drop",
    };
    Json(Value::String(s.to_string()))
}

async fn hive_wake_unconfirmed(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    let inbox = state.hive.lock().inbox(&id);
    let ids = state.wake_filing.lock().unconfirmed(&id, &inbox);
    Json(Value::Array(ids.into_iter().map(Value::String).collect()))
}

async fn hive_ended_agents(State(state): State<AppState>) -> Json<Value> {
    let ptys = state.pty.list();
    let live_ptys: std::collections::HashSet<&str> =
        ptys.iter().map(|p| p.id.as_str()).collect();
    let ended = state.ended_agents.lock();
    let rows: Vec<Value> = ended
        .values()
        .filter(|e| !live_ptys.contains(format!("pty-{}", e.agent_id).as_str()))
        .filter_map(|e| serde_json::to_value(e).ok())
        .collect();
    Json(Value::Array(rows))
}

async fn pty_screen_lines(
    State(state): State<AppState>,
    Json(req): Json<ScreenLinesReq>,
) -> Json<Value> {
    let tail = state.pty.tail(&req.pty_id);
    let clean = strip_ansi(&tail);
    let mut lines: Vec<&str> = clean.lines().map(str::trim_end).collect();
    let max_n = req.lines.clamp(1, 500);
    if lines.len() > max_n {
        lines = lines[lines.len() - max_n..].to_vec();
    }
    Json(serde_json::json!({ "ok": true, "lines": lines }))
}

async fn hire_runner_ready(State(state): State<AppState>) -> Json<Value> {
    state
        .hire_runner_ready
        .store(true, std::sync::atomic::Ordering::Relaxed);
    Json(serde_json::json!({ "ok": true }))
}

async fn hire_request_done(
    State(state): State<AppState>,
    Json(req): Json<HireDoneReq>,
) -> Json<Value> {
    let inflight = {
        let mut guard = state.hire_inflight.lock();
        if guard.as_ref().is_some_and(|c| c.req_id == req.req_id) {
            guard.take()
        } else {
            None
        }
    };
    let Some(cur) = inflight else {
        return Json(serde_json::json!({ "ok": false, "error": "no matching inflight hire request" }));
    };
    let Some(home) = state.harness_home() else {
        return Json(serde_json::json!({ "ok": false, "error": "no harnessHome" }));
    };
    let dir = home.join("hive").join("hire-requests");
    let raw_val: Value = std::fs::read_to_string(&cur.file_path)
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or(Value::Null);
    let ok = req
        .answer
        .as_ref()
        .and_then(|a| a.get("ok"))
        .and_then(|v| v.as_bool())
        .unwrap_or(false);
    if ok {
        file_hire_result(
            &dir,
            &cur.file_path,
            ".done",
            &format!("{}.json", cur.req_id),
            &serde_json::json!({
                "agentId": cur.agent_id,
                "name": cur.name,
                "request": raw_val,
            }),
        );
        state.emit(
            "projects:changed",
            crate::routes_fs_git::build_projects_payload(&state),
        );
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "hire-request-done",
            "reqId": cur.req_id,
            "agentId": cur.agent_id,
            "name": cur.name,
        }));
        inform_god_hire(
            &state,
            &format!("Hired {} ({})", cur.name, cur.agent_id),
            &format!("Agent `{}` (`{}`) has been added to the floor.", cur.name, cur.agent_id),
        );
    } else {
        let err = req
            .answer
            .as_ref()
            .and_then(|a| a.get("error"))
            .and_then(|v| v.as_str())
            .unwrap_or("the start was refused");
        file_hire_result(
            &dir,
            &cur.file_path,
            ".failed",
            &format!("{}.json", cur.req_id),
            &serde_json::json!({
                "error": err,
                "request": raw_val,
            }),
        );
        inform_god_hire(&state, &format!("Hire request {} failed", cur.req_id), err);
    }
    Json(serde_json::json!({ "ok": true }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct QueuesQuery {
    grouped_only: Option<bool>,
    agent_id: Option<String>,
    include_terminal: Option<bool>,
}

#[path = "voice_delegation.rs"]
pub(crate) mod voice_delegation;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentMessageReq {
    voice: Option<voice_delegation::Request>,
    text: String,
    kind: Option<String>,
    front: Option<bool>,
    now: Option<bool>,
    dedupe_key: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct QueueEditReq {
    text: String,
}

async fn list_queues(
    State(state): State<AppState>,
    Query(q): Query<QueuesQuery>,
) -> Json<Value> {
    let items = match state.db.lock().list_outbound(q.agent_id.as_deref(), q.include_terminal.unwrap_or(false)) {
        Ok(items) => items,
        Err(error) => return Json(serde_json::json!({"ok":false, "error":error.to_string()})),
    };
    let mut by_agent: Map<String, Value> = Map::new();
    for item in &items {
        let entry = by_agent
            .entry(item.agent_id.clone())
            .or_insert_with(|| Value::Array(Vec::new()));
        if let Some(arr) = entry.as_array_mut()
            && let Ok(val) = serde_json::to_value(item)
        {
            arr.push(val);
        }
    }
    let mut result = serde_json::json!({"ok": true});
    result["queues"] = Value::Object(by_agent);
    if !q.grouped_only.unwrap_or(false) {
        result["items"] = serde_json::json!(items);
    }
    Json(result)
}

async fn agent_queue(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    let db = state.db.lock();
    let items = db.list_outbound(Some(&id), false).unwrap_or_default();
    let receipts = db.list_sent_receipts(&id, 50).unwrap_or_default();
    Json(serde_json::json!({
        "ok": true,
        "agentId": id,
        "items": items,
        "receipts": receipts,
    }))
}

/// A read-only fallback for browsers that missed the OpenCode delivery event.
async fn queue_receipt(
    Path((agent, id)): Path<(String, String)>,
    State(state): State<AppState>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let (record, receipt) = {
            let db = state.db.lock();
            (db.outbound_delivery_status(&agent, &id).ok().flatten(),
                db.provider_inbox_receipt(&agent, &id).ok().flatten())
        };
        if receipt.as_ref().is_some_and(|(consumed, _)| *consumed) {
            return Json(serde_json::json!({ "status": "delivered" }));
        }
        let status = record.and_then(|(status, proof, outcome)| match status.as_str() {
            "stuck" | "failed" | "uncertain" => Some("failed"),
            "delivered" if outcome.as_deref() == Some("unconfirmed") => Some("failed"),
            "delivered" if proof.as_deref().is_some_and(|proof|
                proof != crate::delivery_actor::NATIVE_ADMISSION_PROOF) => Some("delivered"),
            "delivered" => {
                let home = state.harness_home();
                let sid = receipt.and_then(|(_, sid)| sid)
                    .or_else(|| state.hooks.session_by_id.lock().get(&agent).cloned());
                let db = crate::routes_usage_memory_kg::resolve_office_opencode_db_path(home.as_deref());
                if let (Some(sid), Some(db)) = (sid, db)
                    && md_db::provider_dbs::has_opencode_queue_message(
                        &db, &sid, &md_providers::opencode_session::queue_message_id(&id),
                    )
                {
                    Some("delivered")
                } else {
                    Some("admitted")
                }
            }
            _ => None,
        });
        Json(serde_json::json!({ "status": status }))
    }).await
}

async fn enqueue_agent_message(
    Path(id): Path<String>,
    State(state): State<AppState>,
    Json(req): Json<AgentMessageReq>,
) -> axum::response::Response {
    let Ok(_maintenance) = state.maintenance.try_read() else {
        return (StatusCode::CONFLICT, Json(serde_json::json!({
            "ok": false, "error": "Office is applying a workspace change. Retry the message shortly."
        }))).into_response();
    };
    if req.text.trim().is_empty() {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "ok": false, "error": "empty message" })),
        )
            .into_response();
    }
    if let Err(reason) = voice_delegation::validate_envelope(&id, &req) {
        return voice_delegation::invalid(reason);
    }
    if let Some(voice) = req.voice {
        return voice_delegation::submit(state.clone(), req.text, voice).await;
    }
    if req.text.trim() == "/compact" {
        return match crate::hive_poller_maintenance::request_compact(&state, &id) {
            Ok(item) => (StatusCode::ACCEPTED, Json(serde_json::json!({"ok": true, "item": item}))).into_response(),
            Err(error) => (StatusCode::CONFLICT, Json(serde_json::json!({"ok": false, "error": error.to_string()}))).into_response(),
        };
    }
    let kind = req.kind.as_deref().map(QueueItemKind::parse).unwrap_or(QueueItemKind::Human);
    let urgent = req.now.unwrap_or(false) || req.front.unwrap_or(false);
    let source = if req.now.unwrap_or(false) {
        "human-now"
    } else {
        "human"
    };
    let priority = if urgent { Some(0) } else { None };
    let now = now_ms() as i64;
    match state.delivery.enqueue_and_notify(
        &state,
        EnqueueRequest {
            agent_id: id,
            kind,
            priority,
            text: req.text,
            source: source.to_string(),
            provider_hint: None,
            precondition: None,
            dedupe_key: req.dedupe_key,
            meta_json: None,
            now_ms: now,
        },
    ) {
        Ok(item) => (
            StatusCode::ACCEPTED,
            Json(serde_json::json!({ "ok": true, "item": item })),
        )
            .into_response(),
        Err(e) => (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
        )
            .into_response(),
    }
}

fn find_queue_agent_id(state: &AppState, queue_id: &str) -> Option<String> {
    state.db.lock().outbound_agent(queue_id).ok().flatten()
}

async fn queue_send_now(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    let agent_id = find_queue_agent_id(&state, &id);
    let ok = state
        .db
        .lock()
        .promote_outbound_now(&id, now_ms() as i64)
        .unwrap_or(false);
    if ok && let Some(ref aid) = agent_id {
        state.emit(
            "queue:changed",
            serde_json::json!({ "agentId": aid, "itemId": id }),
        );
        state.delivery.notify(&state, aid);
    }
    Json(serde_json::json!({ "ok": ok }))
}

async fn queue_edit(
    Path(id): Path<String>,
    State(state): State<AppState>,
    Json(req): Json<QueueEditReq>,
) -> Json<Value> {
    let agent_id = find_queue_agent_id(&state, &id);
    let ok = state
        .db
        .lock()
        .update_outbound_text(&id, &req.text, now_ms() as i64)
        .unwrap_or(false);
    if ok && let Some(ref aid) = agent_id {
        state.emit(
            "queue:changed",
            serde_json::json!({ "agentId": aid, "itemId": id }),
        );
        state.delivery.notify(&state, aid);
    }
    Json(serde_json::json!({ "ok": ok }))
}

async fn queue_cancel(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    let agent_id = find_queue_agent_id(&state, &id);
    let (ok, owned) = {
        let db = state.db.lock();
        (db.cancel_outbound(&id).unwrap_or(false), db.provider_owns_outbound(&id).unwrap_or(false))
    };
    if owned {
        return Json(serde_json::json!({
            "ok": false, "reason": "OpenCode may already have accepted this handoff."
        }));
    }
    if ok && let Some(ref aid) = agent_id {
        state.emit(
            "queue:changed",
            serde_json::json!({ "agentId": aid, "cancelledId": id }),
        );
    }
    Json(serde_json::json!({ "ok": ok }))
}

/// Routes handling PTY wake delivery, switch-clear gates, screen tail reading, and hire runner callbacks.
pub(crate) fn hive_delivery_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/hive/wake", post(hive_wake))
        .route("/api/v1/hive/wake-retry", post(hive_wake_retry))
        .route("/api/v1/hive/wake-text/{id}", get(hive_wake_text))
        .route("/api/v1/hive/wake-unconfirmed/{id}", get(hive_wake_unconfirmed))
        .route("/api/v1/hive/switch-clear-gate/{id}", get(hive_switch_clear_gate))
        .route("/api/v1/hive/ended-agents", get(hive_ended_agents))
        .route("/api/v1/pty/screen-lines", post(pty_screen_lines))
        .route("/api/v1/hive/hire-runner-ready", post(hire_runner_ready))
        .route("/api/v1/hive/hire-done", post(hire_request_done))
        .route("/api/v1/voice/capabilities", get(voice_delegation::capabilities))
        .route("/api/v1/voice/delegation", get(voice_delegation::status))
        .route("/api/v1/queues", get(list_queues))
        .route("/api/v1/agents/{id}/queue", get(agent_queue))
        .route("/api/v1/agents/{id}/queue/{item}", get(queue_receipt))
        .route(
            "/api/v1/agents/{id}/messages",
            post(enqueue_agent_message)
                .layer(axum::extract::DefaultBodyLimit::max(8 * 1024 * 1024)),
        )
        .route("/api/v1/queues/{id}/send-now", post(queue_send_now))
        .route("/api/v1/queues/{id}", patch(queue_edit).delete(queue_cancel))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn wake_agent_pty_with_emits_front_seed_synchronously_and_spawns_pty() {
        let root = std::env::temp_dir().join(format!("md-wake-unit-{}", uuid::Uuid::new_v4()));
        let ws = root.join("workspace");
        std::fs::create_dir_all(&ws).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();
        let mut rx = state.events_tx.subscribe();

        let mut info = Map::new();
        info.insert("name".into(), serde_json::json!("Designer"));
        info.insert("cwd".into(), serde_json::json!(ws.to_string_lossy().into_owned()));
        info.insert("provider".into(), serde_json::json!("opencode"));
        info.insert("role".into(), serde_json::json!("Designer"));

        let woke = wake_agent_pty_with(
            &state,
            "designer",
            &info,
            Some(("/bin/sh".into(), vec!["-c".into(), "sleep 2".into()])),
        );
        assert!(woke, "wake_agent_pty_with should succeed for opencode");
        assert!(state.pty.info("pty-designer").is_some());

        let mut found_front_seed = false;
        while let Ok(ev) = rx.try_recv() {
            if ev.channel == "hive:enqueue"
                && ev.payload["targetId"] == "designer"
                && ev.payload["front"] == true
                && ev.payload["text"]
                    .as_str()
                    .is_some_and(|t| t.contains("[HIVE BOOTSTRAP]"))
            {
                found_front_seed = true;
                break;
            }
        }
        assert!(
            found_front_seed,
            "wake_agent_pty must synchronously emit front-prioritized [HIVE BOOTSTRAP] enqueue"
        );

        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }

    #[tokio::test]
    async fn reconcile_floor_boot_honors_onboarding_for_a_roster_without_god() {
        let scratch = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "md-boot-agent").unwrap();
        let root = &scratch.0;
        let state = AppState::test_in(root);
        state.config.lock().update(serde_json::json!({ "harnessHome": root })).unwrap();
        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: vec![serde_json::json!({
                "id": "designer",
                "provider": "opencode",
                "cwd": root,
                "autoStart": true
            })],
            archived: vec![],
            restorable: vec![],
            queues: std::collections::HashMap::new(),
            selected_id: None,
        };
        assert!(state.roster.lock().write(Some(root), &snap).ok);
        let command = || Some(("/bin/sleep".into(), vec!["5".into()]));
        assert!(reconcile_floor_boot_with(&state, command()).is_empty());

        state.config.lock().update(serde_json::json!({ "onboardingComplete": true })).unwrap();
        assert_eq!(reconcile_floor_boot_with(&state, command()), ["designer"]);
        assert!(state.pty.info("pty-designer").is_some());
        state.pty.kill_all();
    }

    #[tokio::test]
    async fn floor_boot_recovers_pending_stops_without_waking_the_stopped_session() {
        let scratch = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "md-boot-task-stop").unwrap();
        let root = &scratch.0;
        let state = AppState::test_in(root);
        state.config.lock().update(serde_json::json!({
            "harnessHome": root, "onboardingComplete": true,
        })).unwrap();
        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: ["researcher", "designer", "editor", "legacy"].into_iter().map(|id| {
                serde_json::json!({"id": id, "provider": "opencode", "cwd": root, "autoStart": true})
            }).collect(),
            archived: vec![],
            restorable: vec![],
            queues: Default::default(),
            selected_id: None,
        };
        assert!(state.roster.lock().write(Some(root), &snap).ok);
        state.sync_hive_home();
        {
            let mut hive = state.hive.lock();
            hive.sync_roster(&snap.agents, &snap.archived).unwrap();
            for card in [
                serde_json::json!({"id":"research","status":"blocked","assignee":"researcher",
                    "assignmentReceipt":"assignment-research","stoppedAt":1,"stopPending":true}),
                serde_json::json!({"id":"design","status":"blocked","assignee":"designer",
                    "assignmentReceipt":"assignment-old","stoppedAt":2,"stopAssignee":null}),
                serde_json::json!({"id":"old-edit","status":"blocked","assignee":"editor",
                    "stoppedAt":3,"stopAssignee":"editor"}),
                serde_json::json!({"id":"new-edit","status":"doing","assignee":"editor"}),
                serde_json::json!({"id":"legacy-stop","status":"blocked","assignee":"legacy",
                    "assignmentReceipt":"assignment-legacy","stoppedAt":4,"stopPending":false}),
            ] {
                assert!(hive.add_task(card).unwrap());
            }
        }

        let restarted = AppState::test_in(root);
        crate::task_stop::recover_pending_stops(&restarted);
        crate::task_stop::recover_pending_stops(&restarted);
        let command = Some(("/bin/sleep".into(), vec!["5".into()]));
        assert_eq!(reconcile_floor_boot_with(&restarted, command.clone()), ["designer", "editor"]);
        assert!(restarted.pty.info("pty-researcher").is_none());
        assert!(restarted.pty.info("pty-legacy").is_none());
        let ledger = restarted.hive.lock().tasks();
        let task = &ledger["tasks"][0];
        assert_eq!(task["status"], "blocked");
        assert_eq!(task["stopPending"], false);
        assert_eq!(task["stopAssignee"], "researcher");
        assert_eq!(task["stoppedAt"], 1);
        assert!(task["lastError"].as_str().unwrap().contains("restarted before it confirmed"));
        restarted.pty.kill_all();
        assert_eq!(reconcile_floor_boot_with(&restarted, command), ["designer", "editor"]);
        restarted.pty.kill_all();
    }

    #[tokio::test]
    async fn reconcile_floor_boot_boots_god_headlessly_and_skips_manual_or_held() {
        let root = std::env::temp_dir().join(format!("md-boot-god-{}", uuid::Uuid::new_v4()));
        let ws = root.join("workspace");
        std::fs::create_dir_all(&ws).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(serde_json::json!({
                "harnessHome": root,
                "onboardingComplete": true
            }))
            .unwrap();

        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: vec![serde_json::json!({
                "id": "god",
                "name": "Michael",
                "isGod": true,
                "provider": "opencode",
                "cwd": ws.to_string_lossy().into_owned(),
                "sleeping": true,
                "stopped": true
            })],
            archived: vec![],
            restorable: vec![],
            queues: std::collections::HashMap::new(),
            selected_id: None,
        };
        assert!(state.roster.lock().write(Some(&root), &snap).ok);

        let woken = reconcile_floor_boot_with(
            &state,
            Some(("/bin/sh".into(), vec!["-c".into(), "sleep 2".into()])),
        );
        assert_eq!(woken, vec!["god".to_string()]);
        assert!(state.pty.info("pty-god").is_some(), "god PTY must boot headlessly on startup");

        // Second reconcile while god is already live is idempotent.
        let woken_again = reconcile_floor_boot_with(
            &state,
            Some(("/bin/sh".into(), vec!["-c".into(), "sleep 2".into()])),
        );
        assert!(woken_again.is_empty());

        // When god has manualWakeOnly=true and is stopped, reconcile does not force-wake.
        state.pty.kill_all();
        let snap_manual = md_hive::roster::RosterSnapshot {
            agents: vec![serde_json::json!({
                "id": "god",
                "name": "Michael",
                "isGod": true,
                "provider": "opencode",
                "cwd": ws.to_string_lossy().into_owned(),
                "manualWakeOnly": true
            })],
            ..snap
        };
        assert!(state.roster.lock().write(Some(&root), &snap_manual).ok);
        {
            let mut hive = state.hive.lock();
            hive.set_home(Some(root.clone()));
            let _ = hive.sync_roster(&snap_manual.agents, &snap_manual.archived);
        }
        let woken_manual = reconcile_floor_boot_with(
            &state,
            Some(("/bin/sh".into(), vec!["-c".into(), "sleep 2".into()])),
        );
        assert!(woken_manual.is_empty());

        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }
}
