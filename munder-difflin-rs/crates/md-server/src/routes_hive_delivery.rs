use crate::hive_poller::{AppScreenProbe, AppSubmitHooks, handoff_path_for, inbox_wake_for};
use crate::hive_spawn_hire::{file_hire_result, inform_god_hire};
use crate::state::AppState;
use crate::worker_lifecycle::provider_default_command;
use axum::{
    Json, Router,
    extract::{Path, State},
    routing::{get, post},
};
use md_core::time::now_ms;
use md_hive::switch_clear::{
    ClearGate, is_compaction_command, oldest_waking_work, size_handoff_request_text,
    switch_clear_command, typed_kind,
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
    if state.supervisor.lock().blocks_maintenance_or_wake(target_id) {
        return;
    }
    let payload = if from_inbox {
        serde_json::json!({ "targetId": target_id, "text": text, "fromInbox": true })
    } else {
        serde_json::json!({ "targetId": target_id, "text": text })
    };
    state.emit("hive:enqueue", payload);
    if state.events_tx.receiver_count() == 0 {
        submit_pty_in_background(state, target_id, text, provider_hint, "server-enqueue");
    }
}

pub(crate) fn submit_pty_in_background(
    state: &AppState,
    target_id: &str,
    text: String,
    provider_hint: Option<&str>,
    source: &'static str,
) {
    let pty_id = format!("pty-{target_id}");
    if state.pty.info(&pty_id).is_none() {
        return;
    }
    let sub = state.submitter.clone();
    let st_clone = state.clone();
    let st_done = state.clone();
    let tid = target_id.to_string();
    let tid_done = target_id.to_string();
    let text_done = text.clone();
    let prov = provider_hint
        .map(ToString::to_string)
        .or_else(|| state.resolve_agent_provider(None, target_id))
        .unwrap_or_default();
    let st_hooks = st_done.clone();
    let st_probe = st_done.clone();
    tokio::spawn(async move {
        let Ok(_maintenance) = st_done.maintenance.try_read() else {
            return;
        };
        let probe = AppScreenProbe::new(&st_probe);
        let hooks = AppSubmitHooks(&st_hooks);
        if let Ok(res) = sub
            .submit_with_context(
                md_pty::submitter::PtySubmitRequest {
                    pty_id,
                    agent_id: Some(tid),
                    provider: prov,
                    text,
                    source: source.to_string(),
                    settle_ms: Some(250),
                    press_only: false,
                    idle: Some(true),
                    ref_id: None,
                },
                Some(&probe),
                &hooks,
                move |r| {
                    st_clone.emit("pty:began", serde_json::json!(r.pty_id));
                },
            )
            .await
        {
            note_agent_prompt_submitted(
                &st_done,
                &tid_done,
                &text_done,
                &res.outcome,
                res.ms,
                false,
                None,
            );
        }
    });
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
    if let Some(rotated_bytes) =
        state
            .codex_size
            .lock()
            .note_typed(Some(agent_id), kind, outcome, press_only)
    {
        state.sync_hive_home();
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "codex-session-rotated",
            "agentId": agent_id,
            "bytes": rotated_bytes,
        }));
    }
}

pub(crate) fn wake_agent_pty(state: &AppState, agent_id: &str, info: &Map<String, Value>) -> bool {
    let pty_id = format!("pty-{agent_id}");
    if state.pty.info(&pty_id).is_some() {
        return true;
    }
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
    let model = info.get("model").and_then(|v| v.as_str());
    let name = info
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or(agent_id)
        .to_string();
    let role = info.get("role").and_then(|v| v.as_str());
    let (cmd_bin, cmd_args) = provider_default_command(&provider, model);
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
        resume: Some(false),
        hive: None,
    };
    let is_god = info
        .get("isGod")
        .and_then(|v| v.as_bool())
        .unwrap_or(false)
        || agent_id == "god";
    let Ok(seed) = crate::hive_bootstrap::prepare_agent_spawn(
        state,
        &mut spawn_opts,
        agent_id,
        &name,
        &provider,
        is_god,
        role,
    ) else {
        return false;
    };
    let res = state.pty.spawn(spawn_opts);
    if !res.ok {
        return false;
    }
    state
        .supervisor
        .lock()
        .note_spawn(agent_id, Some(&provider), now_ms());
    crate::routes_diagnostics::emit_flow_health(state);
    {
        let mut hive = state.hive.lock();
        let _ = hive.patch_agent_field(agent_id, "sleeping", Some(Value::Bool(false)));
        let _ = hive.patch_agent_field(agent_id, "stopped", Some(Value::Bool(false)));
    }
    state.ended_agents.lock().remove(agent_id);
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
    if let Some(s) = seed {
        let st_clone = state.clone();
        let aid = agent_id.to_string();
        let prov = provider;
        let epoch = state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst);
        tokio::spawn(async move {
            tokio::time::sleep(std::time::Duration::from_millis(2000)).await;
            let Ok(_maintenance) = st_clone.maintenance.try_read() else {
                return;
            };
            if st_clone
                .reset_epoch
                .load(std::sync::atomic::Ordering::SeqCst)
                != epoch
            {
                return;
            }
            deliver_or_enqueue(&st_clone, &aid, s, Some(&prov));
        });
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

    if !was_live
        && let Some(ref info) = agent_info
    {
        wake_agent_pty(&state, &req.agent_id, info);
    }

    // When called by a connected UI (`enqueueMessage` calls `wakeAgent` unconditionally),
    // do NOT echo `hive:enqueue` back over WebSocket or it triggers an enqueue<->wake loop.
    // Headless mode (no WS listeners) still wakes unread inbox directly via submitter.
    if state.events_tx.receiver_count() == 0 {
        let inbox = state.hive.lock().inbox(&req.agent_id);
        if !inbox.is_empty() {
            let p = state
                .harness_home()
                .map(|h| h.join("hive/agents").join(&req.agent_id).join("inbox"))
                .map(|d| d.to_string_lossy().into_owned())
                .unwrap_or_default();
            let text = format!(
                "You have {} unread hive message(s) in {}. Please read, act on them, and move processed files to inbox/.done.",
                inbox.len(),
                p
            );
            deliver_or_enqueue(&state, &req.agent_id, text, None);
        }
    }
    crate::hive_bootstrap::sync_fleet_json(&state);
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

async fn hive_codex_size_clear_text(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> Json<Value> {
    state.sync_hive_home();
    let provider = state
        .resolve_agent_provider(None, &id)
        .unwrap_or_else(|| "unknown".to_string());
    if provider != "codex" {
        return Json(Value::Null);
    }
    let now = now_ms();
    let sc = state.switch_clear.lock();
    let phase = sc.phase(&id);
    let open_bg = sc.background.open(&id, now);
    let on_work = sc.on_work(&id).map(ToString::to_string);
    drop(sc);
    let due = state.codex_size.lock().handoff_due(
        &id,
        phase,
        open_bg,
        switch_clear_command(&provider).is_some(),
    );
    if !due {
        return Json(Value::Null);
    }
    let text = size_handoff_request_text(on_work.as_deref(), &handoff_path_for(&state, &id));
    Json(Value::String(text))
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

/// Routes handling PTY wake delivery, switch-clear gates, screen tail reading, and hire runner callbacks.
pub(crate) fn hive_delivery_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/hive/wake", post(hive_wake))
        .route("/api/v1/hive/wake-retry", post(hive_wake_retry))
        .route("/api/v1/hive/wake-text/{id}", get(hive_wake_text))
        .route("/api/v1/hive/wake-unconfirmed/{id}", get(hive_wake_unconfirmed))
        .route("/api/v1/hive/switch-clear-gate/{id}", get(hive_switch_clear_gate))
        .route("/api/v1/hive/codex-size-clear-text/{id}", get(hive_codex_size_clear_text))
        .route("/api/v1/hive/ended-agents", get(hive_ended_agents))
        .route("/api/v1/pty/screen-lines", post(pty_screen_lines))
        .route("/api/v1/hive/hire-runner-ready", post(hire_runner_ready))
        .route("/api/v1/hive/hire-done", post(hire_request_done))
}
