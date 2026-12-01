use crate::state::{AppState, WorkerRecord};
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::{HeaderMap, StatusCode},
    routing::{get, patch, post},
};
use md_core::config::expand_tilde;
use md_hive::{
    breaker::BreakerState,
    switch_clear::{
        ClearGate, HookFacts, is_compaction_command, oldest_waking_work,
        size_handoff_request_text, switch_clear_command, typed_kind,
    },
};
use md_pty::manager::SpawnOptions;
use md_pty::submitter::strip_ansi;
use serde::Deserialize;
use serde_json::{Map, Value};
use std::collections::HashMap;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentToggleReq {
    agent_id: String,
    on: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GateToolReq {
    agent_id: String,
    tool: String,
    on: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SteerReq {
    agent_id: String,
    text: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentIdReq {
    agent_id: String,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PatchFieldReq {
    id: String,
    value: Value,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct LogQuery {
    #[serde(alias = "limit")]
    n: Option<usize>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct MessagesQuery {
    agent_id: Option<String>,
    limit: Option<usize>,
}

#[derive(Debug, Deserialize)]
struct SearchQuery {
    q: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct HiveSendReq {
    msg: Value,
    from: Option<String>,
}

#[derive(Debug, Deserialize, Default)]
struct HookQuery {
    event: Option<String>,
}

fn normalize_hook_payload(payload: &mut Value, event_override: Option<&str>) {
    let Some(obj) = payload.as_object_mut() else {
        return;
    };
    if let Some(ev) = event_override.map(str::trim).filter(|s| !s.is_empty())
        && !obj.contains_key("hook_event_name")
    {
        obj.insert("hook_event_name".to_string(), Value::String(ev.to_string()));
    }
    let key_aliases = [
        ("hookEventName", "hook_event_name"),
        ("toolName", "tool_name"),
        ("toolInput", "tool_input"),
        ("toolUseId", "tool_use_id"),
        ("sessionId", "session_id"),
        ("conversationId", "session_id"),
        ("transcriptPath", "transcript_path"),
        ("notificationType", "notification_type"),
        ("stopHookActive", "stop_hook_active"),
        ("modelName", "model"),
    ];
    for (camel, snake) in key_aliases {
        if !obj.contains_key(snake)
            && let Some(val) = obj.get(camel).cloned()
        {
            obj.insert(snake.to_string(), val);
        }
    }
    if !obj.contains_key("tool_name")
        && let Some(name) = obj
            .get("toolCall")
            .and_then(|tc| tc.get("name"))
            .and_then(|v| v.as_str())
    {
        obj.insert("tool_name".to_string(), Value::String(name.to_string()));
    }
    if !obj.contains_key("tool_input")
        && let Some(args) = obj.get("toolCall").and_then(|tc| tc.get("args")).cloned()
    {
        obj.insert("tool_input".to_string(), args);
    }
    if let Some(raw_ev) = obj.get("hook_event_name").and_then(|v| v.as_str()) {
        let norm = md_hive::hooks::normalize_hook_event(raw_ev).to_string();
        obj.insert("hook_event_name".to_string(), Value::String(norm));
    }
}

async fn handle_hook(
    Path(agent_id): Path<String>,
    Query(query): Query<HookQuery>,
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(mut payload): Json<Value>,
) -> Result<Json<Value>, StatusCode> {
    let auth = headers
        .get(axum::http::header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok());
    if !state.hooks.token_valid(auth) {
        return Err(StatusCode::UNAUTHORIZED);
    }

    normalize_hook_payload(&mut payload, query.event.as_deref());
    let eff_agent_id = payload
        .get("agent_id")
        .and_then(|v| v.as_str())
        .filter(|s| !s.is_empty())
        .unwrap_or(&agent_id)
        .to_string();
    let event_name = md_hive::hooks::normalize_hook_event(
        payload
            .get("hook_event_name")
            .and_then(|v| v.as_str())
            .unwrap_or("Unknown"),
    );
    let (goal, style, identity, roster_ctx) =
        crate::hive_bootstrap::build_hook_context_for_agent(&state, &eff_agent_id);

    let (mut reply, mut side) = state.hooks.handle_hook(
        &agent_id,
        &payload,
        goal.as_deref(),
        style.as_deref(),
        identity.as_deref(),
        roster_ctx.as_deref(),
    );

    if event_name == "PreToolUse" {
        crate::routes_tool_approvals::hold_if_asked(&state, &eff_agent_id, &payload, &mut reply);
    }

    let now = now_ms();
    state.switch_clear.lock().note_hook(&HookFacts {
        agent_id: eff_agent_id.clone(),
        event: event_name.to_string(),
        session_id: payload
            .get("session_id")
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        tool: payload
            .get("tool_name")
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        tool_use_id: payload
            .get("tool_use_id")
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        subagent_id: payload
            .get("subagent_id")
            .or_else(|| payload.get("agent_id"))
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        at_ms: now,
    });

    let source = payload.get("source").and_then(|v| v.as_str());
    let seen_prompts = state
        .hooks
        .proof
        .lock()
        .recent_prompts(&eff_agent_id);
    let to_file = state.wake_filing.lock().note_hook(
        &eff_agent_id,
        event_name,
        source,
        &seen_prompts,
        now,
    );
    if !to_file.is_empty() {
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
            .file_inbox_messages(&eff_agent_id, &to_file);
    }

    let mut stop_blocked = false;
    if matches!(event_name, "Stop" | "SubagentStop") && reply.get("continue").is_none() {
        state.sync_hive_home();
        let provider = state
            .resolve_agent_provider(None, &eff_agent_id)
            .unwrap_or_default();
        let (unread, supports_blocking_stop) = {
            let hive = state.hive.lock();
            (
                hive.inbox(&eff_agent_id),
                md_providers::blocking_stop_supported(&provider),
            )
        };
        if supports_blocking_stop && !unread.is_empty() {
            stop_blocked = true;
            let inbox_dir = state
                .harness_home()
                .map(|h| {
                    h.join("hive")
                        .join("agents")
                        .join(&eff_agent_id)
                        .join("inbox")
                        .to_string_lossy()
                        .into_owned()
                })
                .unwrap_or_else(|| format!("agents/{eff_agent_id}/inbox"));
            reply = serde_json::json!({
                "decision": "block",
                "reason": format!(
                    "You have {} unread hive inbox message(s) in {}. Read and act on them, then move processed files to inbox/.done before stopping.",
                    unread.len(),
                    inbox_dir
                )
            });
            for (ch, ev) in &mut side.events {
                if ch == "hive:hookEvent"
                    && let Some(obj) = ev.as_object_mut()
                {
                    obj.insert("blocked".to_string(), Value::Bool(true));
                }
            }
        }
    }

    let tool_opt = payload.get("tool_name").and_then(|v| v.as_str());
    state.supervisor.lock().note_hook(
        &eff_agent_id,
        event_name,
        tool_opt,
        stop_blocked,
        now,
    );

    let live_hook_clears_sleep = matches!(
        event_name,
        "SessionStart"
            | "PreToolUse"
            | "PostToolUse"
            | "UserPromptSubmit"
            | "PreCompact"
            | "PostCompact"
            | "Stop"
            | "PostInvocation"
    );
    let next_reg_status = match event_name {
        "PreToolUse" | "PostToolUse" | "UserPromptSubmit" | "PreCompact" | "PostCompact" => {
            Some("working")
        }
        "Stop" | "PostInvocation" if !stop_blocked => Some("idle"),
        _ => None,
    };
    if live_hook_clears_sleep || next_reg_status.is_some() {
        {
            let mut hive = state.hive.lock();
            if live_hook_clears_sleep {
                let _ = hive.patch_agent_field(&eff_agent_id, "sleeping", Some(Value::Bool(false)));
                let _ = hive.patch_agent_field(&eff_agent_id, "stopped", Some(Value::Bool(false)));
            }
            if let Some(st) = next_reg_status {
                let _ = hive.patch_agent_field(&eff_agent_id, "status", Some(Value::String(st.to_string())));
            }
        }
        if let Some(st) = next_reg_status {
            let home = state.harness_home();
            let mut store = state.roster.lock();
            if let Some(mut snap) = store.read(home.as_deref()) {
                let mut updated = false;
                for item in &mut snap.agents {
                    if item.get("id").and_then(|v| v.as_str()) == Some(eff_agent_id.as_str())
                        && let Some(obj) = item.as_object_mut()
                    {
                        if obj.get("status").and_then(|v| v.as_str()) != Some(st) {
                            obj.insert("status".to_string(), Value::String(st.to_string()));
                            updated = true;
                        }
                        if st == "idle" {
                            if obj.get("action").and_then(|v| v.as_str()) != Some("idle") {
                                obj.insert("action".to_string(), Value::String("idle".to_string()));
                                updated = true;
                            }
                            if obj.remove("carrying").is_some() {
                                updated = true;
                            }
                        }
                        break;
                    }
                }
                if updated {
                    let _ = store.write(home.as_deref(), &snap);
                }
            }
        }
    }

    for (ch, ev) in side.events {
        state.emit(&ch, ev);
    }
    if matches!(
        event_name,
        "SessionStart" | "Stop" | "PreCompact" | "PostCompact" | "UserPromptSubmit"
    ) {
        state.sync_hive_home();
        state.hive.lock().append_log(&serde_json::json!({
            "kind": "hook-seen",
            "event": event_name,
            "agentId": eff_agent_id,
        }));
    }
    if matches!(
        event_name,
        "SessionStart" | "Stop" | "Status" | "PostToolUse" | "PreToolUse" | "UserPromptSubmit"
    ) {
        crate::hive_bootstrap::sync_fleet_json(&state);
        crate::routes_diagnostics::emit_flow_health(&state);
    }
    Ok(Json(reply))
}

async fn control_pause(State(state): State<AppState>, Json(req): Json<AgentToggleReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.pause(&req.agent_id, req.on);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_auto_delivery(
    State(state): State<AppState>,
    Json(req): Json<AgentToggleReq>,
) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.pause_auto_delivery(&req.agent_id, req.on);
        ctl.snapshot(&req.agent_id)
    };
    let next_cfg = {
        let mut store = state.config.lock();
        let mut map = store
            .read()
            .extra
            .get("autoDeliveryPausedAgents")
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        if req.on {
            map.insert(req.agent_id.clone(), Value::Bool(true));
        } else {
            map.remove(&req.agent_id);
        }
        store
            .update(serde_json::json!({ "autoDeliveryPausedAgents": map }))
            .ok()
    };
    if let Some(cfg) = next_cfg
        && let Ok(val) = serde_json::to_value(&cfg)
    {
        state.emit("config:changed", val);
    }
    crate::hive_bootstrap::sync_fleet_json(&state);
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_resume(State(state): State<AppState>, Json(req): Json<AgentIdReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.resume(&req.agent_id);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_gate_tool(State(state): State<AppState>, Json(req): Json<GateToolReq>) -> Json<Value> {
    let tool = req.tool.trim().to_ascii_lowercase();
    if !md_core::repo_fs::is_safe_id(&req.agent_id) || !md_core::repo_fs::is_safe_id(&tool) {
        return Json(serde_json::json!({ "ok": false, "error": "Invalid agent or tool." }));
    }
    let snap = {
        let mut ctl = state.control.lock();
        if matches!(tool.as_str(), "shell" | "file-edits") && !ctl.snapshot(&req.agent_id).tool_controls_ready {
            return Json(serde_json::json!({
                "ok": false, "error": "Start this agent with the office tool-control hook first."
            }));
        }
        ctl.gate_tool(&req.agent_id, &tool, req.on);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_steer(State(state): State<AppState>, Json(req): Json<SteerReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.steer(&req.agent_id, &req.text);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_halt(State(state): State<AppState>, Json(req): Json<AgentIdReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.halt(&req.agent_id);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_unhalt(State(state): State<AppState>, Json(req): Json<AgentIdReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.unhalt(&req.agent_id);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_snapshot(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> impl axum::response::IntoResponse {
    let snap = state.control.lock().snapshot(&id);
    ([(axum::http::header::CACHE_CONTROL, "no-store")], Json(snap))
}

async fn breaker_snapshot(State(state): State<AppState>) -> Json<Vec<BreakerState>> {
    Json(state.breaker.lock().snapshot())
}

async fn breaker_set_state(
    State(state): State<AppState>,
    Json(bs): Json<BreakerState>,
) -> Json<Value> {
    state.breaker.lock().set_state(bs.clone());
    if let Ok(val) = serde_json::to_value(&bs) {
        state.emit("control:breakerState", val);
    }
    Json(serde_json::json!({ "ok": true }))
}

async fn hive_registry(State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    Json(reg)
}

async fn hive_patch_field(
    state: AppState,
    key: &str,
    req: PatchFieldReq,
) -> Result<Json<Value>, StatusCode> {
    state.sync_hive_home();
    let val = if req.value.is_null() {
        None
    } else {
        Some(req.value)
    };
    let ok = state
        .hive
        .lock()
        .patch_agent_field(&req.id, key, val)
        .map_err(|_| StatusCode::CONFLICT)?;
    Ok(Json(serde_json::json!({ "ok": ok })))
}

async fn hive_patch_role(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    hive_patch_field(s, "role", r).await
}

async fn hive_patch_goal(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    hive_patch_field(s, "goal", r).await
}

async fn hive_rename_agent(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    hive_patch_field(s, "name", r).await
}

async fn hive_set_hold(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    let res = hive_patch_field(s.clone(), "onHold", r.clone()).await?;
    s.emit("hive:agentHold", serde_json::json!({ "id": r.id, "onHold": r.value }));
    Ok(res)
}

async fn hive_set_archived(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    let res = hive_patch_field(s.clone(), "archived", r.clone()).await?;
    if r.value.as_bool() == Some(true) {
        s.emit("hive:agentArchived", serde_json::json!({ "id": r.id }));
    }
    Ok(res)
}

async fn hive_board(State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    Json(serde_json::json!({ "board": state.hive.lock().board() }))
}

async fn hive_tasks(State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    Json(state.hive.lock().tasks())
}

async fn hive_tasks_archive(State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    Json(state.hive.lock().tasks_archive())
}

pub(crate) fn available_mcp_ids(state: &AppState) -> std::collections::HashSet<String> {
    let mut ids: std::collections::HashSet<String> = {
        let broker = state.broker.lock();
        broker
            .list_records()
            .into_iter()
            .filter(|r| r.enabled)
            .map(|r| r.id.clone())
            .collect()
    };
    let mut cfg_store = state.config.lock();
    let cfg = cfg_store.read();
    for id in crate::routes_diagnostics::collect_configured_mcp_ids(&cfg.extra) {
        ids.insert(id);
    }
    ids
}

pub(crate) fn preserved_unmerged_keys(state: &AppState) -> std::collections::HashSet<String> {
    state
        .preserved_worktrees
        .lock()
        .iter()
        .flat_map(|(k, meta)| [k.clone(), meta.worker_id.clone()])
        .collect()
}

async fn hive_add_task(
    State(state): State<AppState>,
    Json(task): Json<Value>,
) -> Result<Json<Value>, crate::error::ApiError> {
    state.sync_hive_home();
    let all_tasks = state
        .hive
        .lock()
        .tasks()
        .get("tasks")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();

    let deps = md_hive::dag::extract_string_list(&task, &["dependsOn", "blockedBy"]);
    if let Some(tid) = task.get("id").and_then(Value::as_str)
        && md_hive::dag::has_dependency_cycle(tid, &deps, &all_tasks)
    {
        return Err(crate::error::ApiError::unprocessable(
            "dag_cycle",
            format!("Circular dependency detected involving task `{tid}`."),
        ));
    }
    let force = task.get("force").and_then(Value::as_bool).unwrap_or(false);
    if !force && task.get("status").and_then(Value::as_str) == Some("doing") {
        let unmerged = preserved_unmerged_keys(&state);
        let avail_mcp = available_mcp_ids(&state);
        match md_hive::dag::evaluate_dispatch_preflight(
            &task,
            Some(&task),
            &all_tasks,
            &unmerged,
            &avail_mcp,
            None,
        ) {
            md_hive::dag::DispatchPreflight::Ready => {}
            md_hive::dag::DispatchPreflight::Deferred { reason }
            | md_hive::dag::DispatchPreflight::Blocked { reason } => {
                return Err(crate::error::ApiError::conflict("preflight_blocked", reason));
            }
        }
    }

    let ok = state.hive.lock().add_task(task)?;
    Ok(Json(serde_json::json!({ "ok": ok })))
}

async fn hive_patch_task(
    Path(id): Path<String>,
    State(state): State<AppState>,
    Json(mut patch): Json<Map<String, Value>>,
) -> Result<Json<Value>, crate::error::ApiError> {
    state.sync_hive_home();
    let force = patch
        .remove("force")
        .and_then(|v| v.as_bool())
        .unwrap_or(false);

    let all_tasks = state
        .hive
        .lock()
        .tasks()
        .get("tasks")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let existing = all_tasks
        .iter()
        .find(|t| t.get("id").and_then(Value::as_str) == Some(id.as_str()))
        .cloned();

    let mut merged_candidate = existing.clone().unwrap_or_else(|| serde_json::json!({ "id": id }));
    if let Some(obj) = merged_candidate.as_object_mut() {
        for (k, v) in &patch {
            if k != "id" {
                obj.insert(k.clone(), v.clone());
            }
        }
    }

    let deps = md_hive::dag::extract_string_list(&merged_candidate, &["dependsOn", "blockedBy"]);
    if md_hive::dag::has_dependency_cycle(&id, &deps, &all_tasks) {
        return Err(crate::error::ApiError::unprocessable(
            "dag_cycle",
            format!("Circular dependency detected involving task `{id}`."),
        ));
    }

    let had_open_qa = existing
        .as_ref()
        .is_some_and(|t| md_hive::dag::open_human_qa_count(t) > 0);
    let now_open_qa = md_hive::dag::open_human_qa_count(&merged_candidate);

    if had_open_qa
        && now_open_qa == 0
        && !patch.contains_key("status")
        && existing.as_ref().and_then(|t| t.get("status")).and_then(Value::as_str) == Some("blocked")
    {
        patch.insert("status".to_string(), Value::String("todo".to_string()));
        if let Some(obj) = merged_candidate.as_object_mut() {
            obj.insert("status".to_string(), Value::String("todo".to_string()));
        }
    }

    if !force && merged_candidate.get("status").and_then(Value::as_str) == Some("doing") {
        let unmerged = preserved_unmerged_keys(&state);
        let avail_mcp = available_mcp_ids(&state);
        match md_hive::dag::evaluate_dispatch_preflight(
            &merged_candidate,
            Some(&merged_candidate),
            &all_tasks,
            &unmerged,
            &avail_mcp,
            None,
        ) {
            md_hive::dag::DispatchPreflight::Ready => {}
            md_hive::dag::DispatchPreflight::Deferred { reason }
            | md_hive::dag::DispatchPreflight::Blocked { reason } => {
                return Err(crate::error::ApiError::conflict("preflight_blocked", reason));
            }
        }
    }

    let ok = state.hive.lock().patch_task(&id, &patch)?;

    if ok {
        let assignee = merged_candidate
            .get("assignee")
            .and_then(Value::as_str)
            .map(ToString::to_string);
        if !had_open_qa && now_open_qa > 0
            && let Some(ref a) = assignee
        {
            let q = merged_candidate
                .get("humanQA")
                .and_then(Value::as_array)
                .and_then(|arr| arr.last())
                .and_then(|item| item.get("q"))
                .and_then(Value::as_str)
                .unwrap_or("Awaiting human answer");
            state
                .supervisor
                .lock()
                .note_waiting_human(a, q, now_ms());
            crate::routes_diagnostics::emit_flow_health(&state);
        } else if had_open_qa && now_open_qa == 0 {
            if let Some(ref a) = assignee {
                state.supervisor.lock().recover_agent(
                    a,
                    &format!("humanQA resolved on `{id}`"),
                    now_ms(),
                );
                let _ = state.hive.lock().send_message(
                    serde_json::json!({
                        "to": a,
                        "act": "inform",
                        "subject": format!("[humanQA answered] {id}"),
                        "body": format!("Your humanQA question on task `{id}` was answered/resolved. You can continue work."),
                    }),
                    "human",
                );
                deliver_or_enqueue_inner(
                    &state,
                    a,
                    format!("[HIVE humanQA answered on {id}] Read tasks.json and resume work."),
                    None,
                    true,
                );
            }
            crate::routes_diagnostics::emit_flow_health(&state);
        }
    }

    Ok(Json(serde_json::json!({ "ok": ok })))
}

async fn hive_delete_task(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> Result<Json<Value>, StatusCode> {
    state.sync_hive_home();
    let ok = state
        .hive
        .lock()
        .delete_task(&id)
        .map_err(|_| StatusCode::CONFLICT)?;
    Ok(Json(serde_json::json!({ "ok": ok })))
}

async fn hive_log(State(state): State<AppState>, Query(q): Query<LogQuery>) -> Json<Vec<Value>> {
    state.sync_hive_home();
    Json(state.hive.lock().log_tail(q.n.unwrap_or(200)))
}

async fn hive_inbox(Path(id): Path<String>, State(state): State<AppState>) -> Json<Vec<Value>> {
    state.sync_hive_home();
    Json(state.hive.lock().inbox(&id))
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

async fn hive_send(
    State(state): State<AppState>,
    Json(req): Json<HiveSendReq>,
) -> Json<Value> {
    state.sync_hive_home();
    let from = req.from.as_deref().unwrap_or("human");
    let send_res = state.hive.lock().save_message(req.msg, from);
    match send_res {
        Ok((saved, false)) => Json(serde_json::json!({ "ok": true, "message": saved })),
        Ok((saved, true)) => {
            state.emit("hive:message", saved.clone());
            let act = saved.get("act").and_then(|v| v.as_str()).unwrap_or("inform");
            let subject = saved.get("subject").and_then(|v| v.as_str()).unwrap_or("");
            let body = saved.get("body").and_then(|v| v.as_str()).unwrap_or("");
            let to_str = saved.get("to").and_then(|v| v.as_str()).unwrap_or("");
            if to_str != "human"
                && let Some(targets) = saved.get("targets").and_then(|v| v.as_array())
            {
                let text = format!("[HIVE {act} from {from}] {subject}\n{body}")
                    .trim()
                    .to_string();
                for t in targets {
                    if let Some(tid) = t.as_str()
                        && tid != "human"
                    {
                        deliver_or_enqueue_inner(&state, tid, text.clone(), None, true);
                    }
                }
            }
            crate::hive_bootstrap::sync_fleet_json(&state);
            Json(serde_json::json!({ "ok": true, "message": saved }))
        }
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn hive_messages(
    State(state): State<AppState>,
    Query(q): Query<MessagesQuery>,
) -> Json<Vec<Value>> {
    state.sync_hive_home();
    Json(
        state
            .hive
            .lock()
            .messages(q.agent_id.as_deref(), q.limit.unwrap_or(100)),
    )
}

async fn hive_search(State(state): State<AppState>, Query(q): Query<SearchQuery>) -> Json<Value> {
    state.sync_hive_home();
    let hits = state
        .hive
        .lock()
        .text_search(q.q.as_deref().unwrap_or(""));
    Json(serde_json::to_value(hits).unwrap_or(Value::Array(Vec::new())))
}

async fn hive_context(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    let mut ctx = state.hooks.context_by_id.lock().get(&id).cloned();
    let mut model = state.hooks.model_by_id.lock().get(&id).cloned();
    if ctx.is_none() {
        state.sync_hive_home();
        let reg = state.hive.lock().registry();
        if let Some(info) = reg.get("agents").and_then(|v| v.get(&id))
            && info.get("provider").and_then(|v| v.as_str()) == Some("opencode")
        {
            let cwd_str = info.get("cwd").and_then(|v| v.as_str()).unwrap_or("");
            let expanded = if cwd_str.is_empty() {
                String::new()
            } else {
                expand_tilde(cwd_str).to_string_lossy().into_owned()
            };
            let hook_sid = state.hooks.session_by_id.lock().get(&id).cloned();
            let started_at = info.get("startedAt").and_then(|v| v.as_u64());
            let sleeping = info.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false);
            if (!expanded.is_empty() || hook_sid.is_some())
                && let Some((oc_u, Some(tok))) = crate::routes_usage_memory_kg::read_opencode_usage_for_since(
                    &expanded,
                    hook_sid.as_deref(),
                    !sleeping,
                    started_at,
                )
            {
                let m = model
                    .clone()
                    .or(oc_u.model)
                    .or_else(|| info.get("model").and_then(|v| v.as_str()).map(ToString::to_string));
                let limit = crate::routes_usage_memory_kg::opencode_model_context_limit(
                    None,
                    m.as_deref().unwrap_or(""),
                );
                model = m;
                ctx = Some(md_hive::hooks::ContextSnapshot {
                    agent_id: id,
                    tokens: tok,
                    limit,
                    ts: now_ms(),
                });
            }
        }
    }
    Json(serde_json::json!({ "context": ctx, "model": model }))
}

async fn hive_directory(State(state): State<AppState>) -> Json<Value> {
    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    let mut god_id: Option<String> = None;
    let mut rows = Vec::new();
    let contexts = state.hooks.context_by_id.lock().clone();
    let models = state.hooks.model_by_id.lock().clone();
    let breakers = state.breaker.lock();
    let ptys = state.pty.list();

    if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
        for (id, info) in agents {
            let is_god = info.get("isGod").and_then(|v| v.as_bool()).unwrap_or(false) || id == "god";
            if is_god && god_id.is_none() {
                god_id = Some(id.clone());
            }
            let cwd = info.get("cwd").and_then(|v| v.as_str()).map(ToString::to_string);
            let cwd_valid = cwd.as_deref().map(|c| expand_tilde(c).is_dir());
            let ctx = contexts.get(id);
            let ctx_pct = ctx.and_then(|c| {
                if c.limit > 0 {
                    Some(((c.tokens as f64 / c.limit as f64) * 100.0).round() as u64)
                } else {
                    None
                }
            });
            let sleeping = info.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false);
            let pty_running = ptys.iter().any(|p| p.id == format!("pty-{id}"));
            let stopped = !pty_running && !sleeping;
            let inbox_backlog = state.hive.lock().inbox(id).len();
            let eff_prov = state
                .resolve_agent_provider(info.get("provider").and_then(|v| v.as_str()), id)
                .unwrap_or_else(|| "unknown".to_string());
            rows.push(serde_json::json!({
                "id": id,
                "name": info.get("name").and_then(|v| v.as_str()).unwrap_or(id),
                "role": info.get("role").and_then(|v| v.as_str()).unwrap_or(if is_god { "orchestrator" } else { "agent" }),
                "provider": eff_prov,
                "model": models.get(id).cloned().or_else(|| info.get("model").and_then(|v| v.as_str()).map(ToString::to_string)),
                "status": info.get("status").and_then(|v| v.as_str()).unwrap_or("idle"),
                "cwd": cwd,
                "cwdValid": cwd_valid,
                "archived": info.get("archived").and_then(|v| v.as_bool()).unwrap_or(false),
                "stopped": stopped,
                "isGod": is_god,
                "inboxBacklog": inbox_backlog,
                "breaker": breakers.state_for(id).level,
                "contextTokens": ctx.map(|c| c.tokens),
                "contextLimit": ctx.map(|c| c.limit),
                "contextPct": ctx_pct,
            }));
        }
    }
    Json(serde_json::json!({ "godId": god_id, "agents": rows }))
}

#[derive(Deserialize)]
#[serde(untagged)]
enum HumanMailCursor {
    Milliseconds(i64),
    Rfc3339(String),
}

async fn hive_human_mail_since(
    State(state): State<AppState>,
    Json(since): Json<HashMap<String, HumanMailCursor>>,
) -> Result<Json<Value>, (StatusCode, String)> {
    let since = since
        .into_iter()
        .map(|(agent, cursor)| {
            let timestamp = match cursor {
                HumanMailCursor::Milliseconds(ms) => ms,
                HumanMailCursor::Rfc3339(value) => chrono::DateTime::parse_from_rfc3339(&value)
                    .map_err(|_| (StatusCode::UNPROCESSABLE_ENTITY, "Invalid mail timestamp".to_owned()))?
                    .timestamp_millis(),
            };
            Ok((agent, timestamp))
        })
        .collect::<Result<HashMap<_, _>, _>>()?;
    state.sync_hive_home();
    let res = state.hive.lock().human_mail_since(&since);
    Ok(Json(res))
}

pub(crate) use md_core::time::now_ms;

pub(crate) fn provider_default_command(provider: &str, model: Option<&str>) -> (String, Vec<String>) {
    let spec = md_providers::default_cli_command(provider, model);
    (spec.binary, spec.args)
}

fn worker_tokens_used(state: &AppState, worker_id: &str, cwd: &str) -> u64 {
    if let Some(ctx) = state.hooks.context_by_id.lock().get(worker_id) {
        return ctx.tokens;
    }
    let u = md_hive::usage::read_agent_usage_in(&md_hive::usage::default_projects_root(), cwd, None);
    u.input_tokens + u.output_tokens + u.cache_write_tokens + u.cache_read_tokens
}

fn is_tui_spinner_noise(line: &str) -> bool {
    line.chars().any(|c| {
        matches!(c, '⬝' | '■' | '⠋' | '⠙' | '⠹' | '⠸' | '⠼' | '⠴' | '⠦' | '⠧' | '⠇' | '⠏')
    })
}

fn clean_pty_tail_response(tail: &str) -> Value {
    if tail.trim().is_empty() {
        return Value::Null;
    }
    let clean = strip_ansi(tail);
    let lines: Vec<&str> = clean
        .lines()
        .map(str::trim)
        .filter(|l| !l.is_empty() && !is_tui_spinner_noise(l))
        .collect();
    if lines.is_empty() {
        return Value::Null;
    }
    let start = lines.len().saturating_sub(12);
    let joined = lines[start..].join("\n");
    let capped: String = joined.chars().take(1200).collect();
    Value::String(capped)
}

fn extract_final_response(state: &AppState, pty_id: &str) -> Value {
    clean_pty_tail_response(&state.pty.tail(pty_id))
}

fn persist_workers_history(state: &AppState, history: &[Value]) {
    let path = state.data_dir.join("workers-history.json");
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    if let Ok(text) = serde_json::to_string_pretty(history) {
        let _ = std::fs::write(path, text);
    }
}

fn worker_history_row(
    w: &WorkerRecord,
    result: &str,
    ended_at: u64,
    tokens_used: u64,
    final_response: Value,
) -> Value {
    serde_json::json!({
        "id": format!("{}-{}", w.worker_id, ended_at),
        "workerId": w.worker_id,
        "reqId": w.req_id,
        "name": w.name,
        "job": w.job,
        "firstPrompt": w.job,
        "finalResponse": final_response,
        "cwd": w.cwd,
        "baseBranch": w.base_branch,
        "spawnedAt": w.started_at,
        "endedAt": ended_at,
        "tokensUsed": tokens_used,
        "tokenCap": w.token_cap,
        "result": result,
        "worktree": w.worktree,
        "hasSlack": w.has_slack,
        "model": w.model,
        "effort": w.effort,
    })
}

enum WorktreeFinalizeOutcome {
    NotGit,
    Removed {
        branch: Option<String>,
        ahead: Option<usize>,
        branch_deleted: bool,
    },
    Preserved {
        branch: String,
        detail: String,
        reason: String,
        refused: bool,
    },
}

fn finalize_worker_worktree(
    wt_path: &std::path::Path,
    base_branch: &str,
    worker_id: &str,
    result: &str,
) -> WorktreeFinalizeOutcome {
    if !md_git::is_repo_sync(wt_path) {
        return WorktreeFinalizeOutcome::NotGit;
    }
    let branch = md_git::branch_sync(wt_path).unwrap_or_else(|| "(detached)".to_string());
    let detached = branch == "(detached)";
    let own_branch = !detached && branch != base_branch;
    let expected_branch = format!("temp/{worker_id}");
    let dirty_res = md_git::status_dirty_sync(wt_path);
    let dirty = dirty_res.as_ref().copied().unwrap_or(true);
    let ahead = md_git::commits_ahead_sync(wt_path, base_branch);
    let ahead_str = ahead
        .map(|n| n.to_string())
        .unwrap_or_else(|| "unknown".to_string());
    let detail = format!("dirty={dirty}, commitsAheadOf({base_branch})={ahead_str}");

    if dirty {
        if dirty_res.is_err() || !own_branch || branch != expected_branch {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: "it holds uncommitted files and is on no branch of its own to commit them to"
                    .to_string(),
                refused: false,
            };
        }
        if let Err(err) =
            md_git::commit_all_sync(wt_path, &format!("Temp {worker_id} ({result})"))
        {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: format!("the commit of what it left failed: {err}"),
                refused: false,
            };
        }
    } else if detached && ahead != Some(0) {
        return WorktreeFinalizeOutcome::Preserved {
            branch,
            detail,
            reason: "its commits are on no branch".to_string(),
            refused: false,
        };
    }

    match md_git::nested_repos_sync(wt_path) {
        Err(err) => {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: format!("its tree could not be read for a nested repository: {err}"),
                refused: false,
            };
        }
        Ok(paths) if !paths.is_empty() => {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: format!(
                    "a nested repository is in its tree at {}; its files are in the folder alone",
                    paths[0]
                ),
                refused: false,
            };
        }
        Ok(_) => {}
    }

    let Some(main_repo) = md_git::main_repo_sync(wt_path).filter(|r| r != wt_path) else {
        return WorktreeFinalizeOutcome::NotGit;
    };
    if let Err((err, refused)) = md_git::try_remove_worktree_strict_sync(&main_repo, wt_path) {
        return WorktreeFinalizeOutcome::Preserved {
            branch,
            detail,
            reason: format!("the folder could not be removed: {err}"),
            refused,
        };
    }
    let post_ahead = md_git::commits_ahead_sync(&main_repo, base_branch).or(ahead);
    let branch_deleted = if own_branch {
        md_git::delete_branch_if_merged_sync(&main_repo, &branch, base_branch).unwrap_or(false)
    } else {
        false
    };
    WorktreeFinalizeOutcome::Removed {
        branch: own_branch.then_some(branch),
        ahead: post_ahead,
        branch_deleted,
    }
}

pub(crate) fn send_worker_inform(state: &AppState, to: &str, subject: &str, body: &str) {
    let sent_ok = state
        .hive
        .lock()
        .send_message(
            serde_json::json!({
                "to": to,
                "act": "inform",
                "subject": subject,
                "body": body,
            }),
            "temps",
        )
        .is_ok();
    if sent_ok {
        deliver_or_enqueue_inner(
            state,
            to,
            format!("[HIVE inform from temps] {subject}\n{body}"),
            None,
            true,
        );
    }
}

pub(crate) fn gc_preserved_worktrees(state: &AppState) {
    let entries: Vec<(String, crate::state::PreservedWorktree)> = state
        .preserved_worktrees
        .lock()
        .iter()
        .map(|(k, v)| (k.clone(), v.clone()))
        .collect();
    if entries.is_empty() {
        return;
    }
    let live_ids: std::collections::HashSet<String> = state
        .workers
        .lock()
        .iter()
        .map(|w| w.worker_id.clone())
        .collect();

    for (key, entry) in entries {
        if live_ids.contains(&entry.worker_id) {
            continue;
        }
        let wt = std::path::Path::new(&entry.wt_path);
        if !wt.exists() {
            state.preserved_worktrees.lock().remove(&key);
            continue;
        }
        if entry.refused {
            continue;
        }
        let dirty = md_git::status_dirty_sync(wt).unwrap_or(true);
        if dirty {
            continue;
        }
        let ahead_zero = md_git::commits_ahead_sync(wt, &entry.base_branch) == Some(0);
        let identical = md_git::diff_quiet_sync(wt, &entry.base_branch) == Some(true);
        if !ahead_zero && !identical {
            continue;
        }
        let Some(main_repo) = md_git::main_repo_sync(wt).filter(|r| r != wt) else {
            continue;
        };
        if let Err((err, refused)) = md_git::try_remove_worktree_strict_sync(&main_repo, wt) {
            if refused && let Some(rec) = state.preserved_worktrees.lock().get_mut(&key) {
                rec.refused = true;
                rec.reason = err;
            }
            continue;
        }
        let _ = md_git::delete_branch_if_merged_sync(&main_repo, &entry.branch, &entry.base_branch);
        state.preserved_worktrees.lock().remove(&key);
        let recip = if entry.requested_by.is_empty() {
            "god"
        } else {
            entry.requested_by.as_str()
        };
        send_worker_inform(
            state,
            recip,
            &format!("[worker worktree reclaimed] {}", entry.worker_id),
            &format!(
                "Preserved worktree {} for {} had no unintegrated changes left relative to {} and was cleaned up.",
                entry.wt_path, entry.worker_id, entry.base_branch
            ),
        );
    }
}

pub(crate) fn finish_worker_record(
    state: &AppState,
    mut w: WorkerRecord,
    result: &str,
    kill_pty: bool,
    done_body: Option<&str>,
) {
    let tokens = worker_tokens_used(state, &w.worker_id, &w.cwd);
    let final_resp = done_body
        .map(str::trim)
        .filter(|b| !b.is_empty())
        .map(|b| Value::String(b.chars().take(1200).collect()))
        .unwrap_or_else(|| extract_final_response(state, &w.pty_id));
    if kill_pty {
        let _ = state.pty.kill(&w.pty_id);
    }
    state.asked_compact.lock().forget(&w.worker_id);
    if w.template_applied {
        crate::routes_agent_file::forget_template_temp_rows(state, &w.worker_id);
    }
    let recipient = if w.requested_by.is_empty() {
        "god".to_string()
    } else {
        w.requested_by.clone()
    };
    let mut clone_where: Option<String> = None;
    if let Some(ref wt_path) = w.worktree.clone() {
        let p = std::path::Path::new(wt_path);
        if p.is_dir() {
            match finalize_worker_worktree(p, &w.base_branch, &w.worker_id, result) {
                WorktreeFinalizeOutcome::NotGit => {
                    if p.exists()
                        && state
                            .harness_home()
                            .is_some_and(|h| p.starts_with(h.join("worktrees")))
                    {
                        let _ = std::fs::remove_dir_all(p);
                    }
                }
                WorktreeFinalizeOutcome::Removed {
                    branch,
                    ahead,
                    branch_deleted,
                } => {
                    if let Some(br) = branch
                        && !branch_deleted
                        && ahead != Some(0)
                    {
                        clone_where = Some(format!(
                            "Its worktree was removed and commits remain on branch `{br}` in `{}`.",
                            w.cwd
                        ));
                    }
                }
                WorktreeFinalizeOutcome::Preserved {
                    branch,
                    detail,
                    reason,
                    refused,
                } => {
                    let preserved_at = now_ms();
                    state.preserved_worktrees.lock().insert(
                        wt_path.clone(),
                        crate::state::PreservedWorktree {
                            worker_id: w.worker_id.clone(),
                            wt_path: wt_path.clone(),
                            orig_cwd: w.cwd.clone(),
                            base_branch: w.base_branch.clone(),
                            branch: branch.clone(),
                            detail: detail.clone(),
                            reason: reason.clone(),
                            refused,
                            requested_by: recipient.clone(),
                            clone_of: w.clone_of.clone(),
                            preserved_at,
                        },
                    );
                    w.worktree = Some("preserved".to_string());
                    let body = if refused {
                        format!(
                            "Ephemeral worker {} ended and its worktree was kept because removal was refused: {reason}\nWorktree: {wt_path}\nBranch: {branch}\nState: {detail}\nNo file or folder in it was deleted.",
                            w.worker_id
                        )
                    } else {
                        format!(
                            "Ephemeral worker {} ended with unintegrated work, so its worktree was preserved (you are the sole integrator).\nWorktree: {wt_path}\nBranch: {branch}\nState: {detail}\nReason: {reason}\nIt will be auto-reclaimed once its work lands in {}.",
                            w.worker_id, w.base_branch
                        )
                    };
                    send_worker_inform(
                        state,
                        &recipient,
                        &format!("[worker worktree preserved] {}", w.worker_id),
                        &body,
                    );
                    clone_where = Some(format!(
                        "Its folder was kept, on branch `{branch}`: {wt_path}"
                    ));
                }
            }
        }
    }
    if result == "done"
        && let Some(ref clone_src) = w.clone_of
        && clone_src != &recipient
    {
        let summary = done_body.map(str::trim).filter(|b| !b.is_empty()).unwrap_or("(none given)");
        let where_line = clone_where.as_deref().unwrap_or("Its worktree was removed.");
        send_worker_inform(
            state,
            clone_src,
            &format!("A temp cloned from you is done: {}", w.worker_id),
            &format!(
                "The temp {} was cloned from you for a job {recipient} gave it, and it reported done.\n\nIts summary: {summary}\n\n{where_line}",
                w.worker_id
            ),
        );
    }
    let now = now_ms();
    {
        let mut history = state.workers_history.lock();
        history.push(worker_history_row(&w, result, now, tokens, final_resp));
        if history.len() > 200 {
            let drain_n = history.len() - 200;
            history.drain(..drain_n);
        }
        persist_workers_history(state, &history);
    }
    state.sync_hive_home();
    let unread_notice_lines: Vec<String> = {
        let mut hive = state.hive.lock();
        let mut extra_unread = Vec::new();
        if result == "done" {
            let inbox_items = hive.inbox(&w.worker_id);
            let ids: Vec<String> = inbox_items
                .iter()
                .filter_map(|m| m.get("id").and_then(|v| v.as_str()).map(ToString::to_string))
                .collect();
            if !ids.is_empty() {
                for m in &inbox_items {
                    let subj = m.get("subject").and_then(|v| v.as_str()).unwrap_or("");
                    let act = m.get("act").and_then(|v| v.as_str()).unwrap_or("message");
                    let from = m.get("from").and_then(|v| v.as_str()).unwrap_or("unknown");
                    let mid = m.get("id").and_then(|v| v.as_str()).unwrap_or("");
                    if subj != "Temp objective" && from != "temps" {
                        extra_unread.push(format!("- {act} {mid} from {from}: \"{subj}\""));
                    }
                }
                let count = ids.len();
                let _ = hive.file_inbox_messages(&w.worker_id, &ids);
                hive.append_log(&serde_json::json!({
                    "kind": "inbox-settled",
                    "agentId": w.worker_id,
                    "count": count,
                }));
            }
        }
        let _ = hive.patch_agent_field(&w.worker_id, "sleeping", Some(Value::Bool(false)));
        let _ = hive.patch_agent_field(&w.worker_id, "stopped", Some(Value::Bool(true)));
        let _ = hive.patch_agent_field(&w.worker_id, "archived", Some(Value::Bool(true)));
        let _ = hive.patch_agent_field(
            &w.worker_id,
            "status",
            Some(Value::String(result.to_string())),
        );
        hive.append_log(&serde_json::json!({
            "kind": "archive",
            "agentId": w.worker_id,
            "archived": true,
        }));
        extra_unread
    };
    if !unread_notice_lines.is_empty() {
        let recipient = if w.requested_by.is_empty() {
            "god"
        } else {
            w.requested_by.as_str()
        };
        let body = format!(
            "Worker {} signaled done and was released. These messages were still unread in its inbox and were filed under inbox/.done without an answer:\n{}\nIf one of them is not the order it just completed, nobody is working on it: resend it to another agent or re-hire the worker.",
            w.worker_id,
            unread_notice_lines.join("\n")
        );
        let subj = format!("[worker released — mail filed unread] {}", w.worker_id);
        let sent_ok = state
            .hive
            .lock()
            .send_message(
                serde_json::json!({
                    "to": recipient,
                    "act": "inform",
                    "subject": subj,
                    "body": body,
                }),
                "temps",
            )
            .is_ok();
        if sent_ok {
            deliver_or_enqueue_inner(
                state,
                recipient,
                format!("[HIVE inform from temps] {subj}\n{body}"),
                None,
                true,
            );
        }
    }
    state.hooks.forget_agent(&w.worker_id);
    state.wake_filing.lock().forget(&w.worker_id);
    state.switch_clear.lock().forget(&w.worker_id);
    state.codex_size.lock().forget(&w.worker_id);
    state.asked_compact.lock().forget(&w.worker_id);
    state.ended_agents.lock().remove(&w.worker_id);
    state.pty.forget_pty(&w.pty_id);
    state.submitter.forget_pty(&w.pty_id);
    if !w.command.starts_with("structured:") {
        state.supervisor.lock().note_exit(
            &w.worker_id,
            result == "exited" || result == "crashed",
            result,
            now_ms(),
        );
        crate::routes_diagnostics::emit_flow_health(state);
    }
    state.emit("hive:agentArchived", serde_json::json!({ "id": w.worker_id }));
    state.emit(
        "projects:changed",
        crate::routes_fs_git::build_projects_payload(state),
    );
}

pub fn prune_exited_workers(state: &AppState) {
    let ptys = state.pty.list();
    let exited_records = {
        let sup = state.supervisor.lock();
        let mut workers = state.workers.lock();
        let mut exited = Vec::new();
        let mut i = 0;
        while i < workers.len() {
            let pty_alive = ptys.iter().any(|p| p.id == workers[i].pty_id);
            let structured_alive = workers[i].command.starts_with("structured:")
                && sup.agent_state(&workers[i].worker_id).is_some_and(|st| {
                    matches!(
                        st.fsm,
                        md_core::domain::AgentFsmState::Booting
                            | md_core::domain::AgentFsmState::Working
                            | md_core::domain::AgentFsmState::WaitingMcp
                            | md_core::domain::AgentFsmState::Compacting
                    )
                });
            if pty_alive || structured_alive {
                i += 1;
            } else {
                exited.push(workers.remove(i));
            }
        }
        exited
    };
    if !exited_records.is_empty() {
        for w in exited_records {
            finish_worker_record(state, w, "exited", false, None);
        }
        crate::hive_bootstrap::sync_fleet_json(state);
    }
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn finish_structured_turn(
    state: &AppState,
    worker_id: &str,
    trace_id: &str,
    provider: &str,
    code: i32,
    quota_hit: Option<&str>,
    final_text: &str,
    total_tokens: Option<u64>,
    total_cost: Option<f64>,
    last_session_id: Option<&str>,
) {
    let ts = now_ms();
    let crashed = code != 0 && quota_hit.is_none();
    state.sync_hive_home();
    {
        let hive = state.hive.lock();
        hive.append_log(&serde_json::json!({
            "kind": "structured-turn-finished",
            "agentId": worker_id,
            "provider": provider,
            "sessionId": last_session_id,
            "exitCode": code,
            "tokens": total_tokens,
            "costUsd": total_cost,
            "outputChars": final_text.len(),
        }));
    }

    {
        let mut sup = state.supervisor.lock();
        if quota_hit.is_none() {
            sup.note_exit(
                worker_id,
                crashed,
                &format!("structured runner exited with code {code}"),
                ts,
            );
        }
        if crashed {
            sup.advance_trace(
                trace_id,
                "Structured Exit",
                md_core::domain::FlowHopStatus::Failed,
                Some(format!("structured runner exited with code {code}")),
                ts,
            );
        } else if let Some(q) = quota_hit {
            sup.advance_trace(
                trace_id,
                "Quota Exhausted",
                md_core::domain::FlowHopStatus::Blocked,
                Some(q.to_string()),
                ts,
            );
        } else {
            sup.advance_trace(
                trace_id,
                "Structured Exit",
                md_core::domain::FlowHopStatus::Ok,
                Some(format!("completed ({} chars output)", final_text.len())),
                ts,
            );
        }
    }

    let worker_rec = {
        let mut workers = state.workers.lock();
        workers
            .iter()
            .position(|w| w.worker_id == worker_id)
            .map(|idx| workers.remove(idx))
    };
    if let Some(w) = worker_rec {
        let result = if crashed || quota_hit.is_some() { "exited" } else { "done" };
        let body = (!final_text.trim().is_empty()).then_some(final_text.trim());
        let recipient = if w.requested_by.is_empty() {
            "god".to_string()
        } else {
            w.requested_by.clone()
        };
        if crashed {
            send_worker_inform(
                state,
                &recipient,
                &format!("[agent crashed] {worker_id} exited (code {code})"),
                &format!(
                    "Structured worker `{worker_id}` exited unexpectedly (code {code}).\nOutput tail:\n{}",
                    final_text.chars().take(1200).collect::<String>()
                ),
            );
        }
        finish_worker_record(state, w, result, false, body);
        crate::hive_bootstrap::sync_fleet_json(state);
    } else if quota_hit.is_none() {
        handle_agent_pty_exit(
            state,
            worker_id,
            u32::try_from(code).unwrap_or(1),
            None,
            final_text,
        );
    }
    crate::routes_diagnostics::emit_flow_health(state);
}

/// Handle unexpected/natural exit of a lasting (non-worker) agent PTY: clean up orphan
/// Codex daemons, write a crash log on abnormal exit, sync `registry.json`/`roster.json`,
/// and alert `god` if the agent exited non-zero or left unread inbox / `doing` tasks behind.
pub(crate) fn handle_agent_pty_exit(
    state: &AppState,
    agent_id: &str,
    exit_code: u32,
    signal: Option<&str>,
    tail: &str,
) {
    let Some(home) = state.harness_home() else {
        return;
    };
    let hive_root = home.join("hive");
    if md_core::repo_fs::is_safe_id(agent_id) {
        crate::hive_bootstrap::kill_orphan_codex_daemons_under(
            &hive_root.join("agents").join(agent_id).join("codex-home"),
        );
    }
    let crashed = exit_code != 0 || signal.is_some();
    let ts = now_ms();
    let mut crash_log_path: Option<String> = None;
    if crashed && md_core::repo_fs::is_safe_id(agent_id) {
        let crashes_dir = hive_root.join("crashes");
        if std::fs::create_dir_all(&crashes_dir).is_ok() {
            let log_path = crashes_dir.join(format!("{agent_id}-{ts}.log"));
            let clean_tail = strip_ansi(tail);
            let snippet: String = clean_tail.chars().rev().take(4000).collect::<String>().chars().rev().collect();
            let content = format!(
                "agentId: {agent_id}\nexitCode: {exit_code}\nsignal: {}\natMs: {ts}\n\n--- PTY TAIL ---\n{snippet}\n",
                signal.unwrap_or("none")
            );
            if std::fs::write(&log_path, content).is_ok() {
                crash_log_path = Some(log_path.to_string_lossy().into_owned());
            }
        }
    }

    state.sync_hive_home();
    let reg_status = if crashed { "crashed" } else { "idle" };
    let (unread_count, doing_tasks) = {
        let mut hive = state.hive.lock();
        let _ = hive.patch_agent_field(agent_id, "stopped", Some(Value::Bool(true)));
        let _ = hive.patch_agent_field(agent_id, "sleeping", Some(Value::Bool(false)));
        let _ = hive.patch_agent_field(
            agent_id,
            "status",
            Some(Value::String(reg_status.to_string())),
        );
        let unread = hive.inbox(agent_id).len();
        let tasks_val = hive.tasks();
        let doing: Vec<String> = tasks_val
            .get("tasks")
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter(|t| {
                        t.get("assignee").and_then(|v| v.as_str()) == Some(agent_id)
                            && t.get("status").and_then(|v| v.as_str()) == Some("doing")
                    })
                    .filter_map(|t| t.get("id").and_then(|v| v.as_str()).map(ToString::to_string))
                    .collect()
            })
            .unwrap_or_default();
        (unread, doing)
    };

    {
        let mut store = state.roster.lock();
        if let Some(mut snap) = store.read(Some(&home)) {
            let mut changed = false;
            let action_label = if crashed { "crashed" } else { "stopped" };
            for item in &mut snap.agents {
                if item.get("id").and_then(|v| v.as_str()) == Some(agent_id)
                    && let Some(obj) = item.as_object_mut()
                {
                    obj.insert("status".to_string(), Value::String("idle".to_string()));
                    obj.insert("action".to_string(), Value::String(action_label.to_string()));
                    obj.remove("carrying");
                    changed = true;
                    break;
                }
            }
            if changed {
                let _ = store.write(Some(&home), &snap);
            }
        }
    }

    crate::hive_bootstrap::sync_fleet_json(state);

    let exit_detail = if let Some(ref lp) = crash_log_path {
        format!(
            "exitCode={exit_code}, signal={} (crash log: {lp})",
            signal.unwrap_or("none")
        )
    } else {
        format!("exitCode={exit_code}, signal={}", signal.unwrap_or("none"))
    };
    state
        .supervisor
        .lock()
        .note_exit(agent_id, crashed, &exit_detail, ts);

    if agent_id == "god" && crashed {
        let subj = format!("[orchestrator crashed] god exited (code {exit_code})");
        let mut details = vec![format!(
            "Primary orchestrator `god` exited unexpectedly ({exit_detail}). Automatic temp dispatches are paused until recovered."
        )];
        if !doing_tasks.is_empty() {
            details.push(format!("In-progress tasks: {}", doing_tasks.join(", ")));
        }
        let body = details.join("\n");
        let _ = state.hive.lock().send_message(
            serde_json::json!({
                "to": "human",
                "act": "inform",
                "subject": subj,
                "body": body,
            }),
            "temps",
        );
    }

    crate::routes_diagnostics::emit_flow_health(state);

    if agent_id != "god" && (crashed || unread_count > 0 || !doing_tasks.is_empty()) {
        let subj = format!("[agent {reg_status}] {agent_id} exited (code {exit_code})");
        let mut details = vec![format!(
            "Agent `{agent_id}` exited unexpectedly (exitCode={exit_code}, signal={}).",
            signal.unwrap_or("none")
        )];
        if !doing_tasks.is_empty() {
            details.push(format!("In-progress tasks still assigned: {}", doing_tasks.join(", ")));
        }
        if unread_count > 0 {
            details.push(format!("Unread inbox messages left behind: {unread_count}"));
        }
        if let Some(ref lp) = crash_log_path {
            details.push(format!("Crash log: {lp}"));
        }
        details.push(
            "Reassign affected work or spawn a temp worker (`spawn-requests/<slug>.json`) to avoid stalling."
                .to_string(),
        );
        let body = details.join("\n");
        let sent_ok = state
            .hive
            .lock()
            .send_message(
                serde_json::json!({
                    "to": "god",
                    "act": "inform",
                    "subject": subj,
                    "body": body,
                }),
                "temps",
            )
            .is_ok();
        if sent_ok {
            deliver_or_enqueue_inner(
                state,
                "god",
                format!("[HIVE inform from temps] {subj}\n{body}"),
                None,
                true,
            );
        }
    }
}

async fn workers_list(State(state): State<AppState>) -> Json<Value> {
    prune_exited_workers(&state);
    let ptys = state.pty.list();
    let now = now_ms();
    let max_workers = {
        let mut cfg = state.config.lock();
        let c = cfg.read();
        c.extra
            .get("maxConcurrentWorkers")
            .or_else(|| c.extra.get("maxWorkers"))
            .and_then(|v| v.as_u64())
            .unwrap_or(4)
    };
    let live_records = state.workers.lock().clone();
    let live_ids: std::collections::HashSet<String> =
        live_records.iter().map(|w| w.worker_id.clone()).collect();
    let live: Vec<Value> = live_records
        .iter()
        .map(|w| {
            let pty_entry = ptys.iter().find(|p| p.id == w.pty_id);
            let idle_ms = pty_entry.map(|p| now.saturating_sub(p.last_output_at));
            let tokens_used = worker_tokens_used(&state, &w.worker_id, &w.cwd);
            let eff_model = w
                .model
                .as_deref()
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
                .or_else(|| {
                    state
                        .hooks
                        .model_by_id
                        .lock()
                        .get(&w.worker_id)
                        .cloned()
                })
                .unwrap_or_default();
            serde_json::json!({
                "workerId": w.worker_id,
                "ptyId": w.pty_id,
                "name": w.name,
                "job": w.job,
                "model": eff_model,
                "cwd": w.cwd,
                "baseBranch": w.base_branch,
                "ageMs": now.saturating_sub(w.started_at),
                "idleMs": idle_ms,
                "tokensUsed": tokens_used,
                "tokenCap": w.token_cap,
                "hasSlack": w.has_slack,
                "releasing": w.releasing,
                "worktree": w.worktree,
                "effort": w.effort,
            })
        })
        .collect();

    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    let mut preserved: Vec<Value> = state
        .preserved_worktrees
        .lock()
        .values()
        .filter_map(|p| serde_json::to_value(p).ok())
        .collect();
    if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
        for (aid, info) in agents {
            let is_temp = info.get("isTemp").and_then(|v| v.as_bool()).unwrap_or(false)
                || aid.starts_with("worker-");
            let archived = info.get("archived").and_then(|v| v.as_bool()).unwrap_or(false);
            if is_temp
                && !archived
                && !live_ids.contains(aid)
                && !preserved
                    .iter()
                    .any(|p| p.get("workerId").and_then(|v| v.as_str()) == Some(aid.as_str()))
            {
                preserved.push(serde_json::json!({
                    "workerId": aid,
                    "name": info.get("name").and_then(|v| v.as_str()).unwrap_or(aid),
                    "job": info.get("role").and_then(|v| v.as_str()).unwrap_or(""),
                    "cwd": info.get("cwd").and_then(|v| v.as_str()).unwrap_or(""),
                    "provider": info.get("provider").and_then(|v| v.as_str()).unwrap_or("unknown"),
                    "status": info.get("status").and_then(|v| v.as_str()).unwrap_or("sleeping"),
                }));
            }
        }
    }

    Json(serde_json::json!({
        "live": live,
        "preserved": preserved,
        "maxWorkers": max_workers,
    }))
}

async fn workers_history(State(state): State<AppState>) -> Json<Vec<Value>> {
    prune_exited_workers(&state);
    Json(state.workers_history.lock().clone())
}

async fn worker_stop(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> Json<Value> {
    let worker = {
        let mut workers = state.workers.lock();
        let pos = workers.iter().position(|w| w.worker_id == id);
        pos.map(|idx| workers.remove(idx))
    };
    let Some(w) = worker else {
        return Json(serde_json::json!({ "ok": false, "error": "not found" }));
    };
    finish_worker_record(&state, w, "stopped", true, None);
    crate::hive_bootstrap::sync_fleet_json(&state);
    Json(serde_json::json!({ "ok": true }))
}

pub use crate::hive_poller::{
    process_hire_requests, process_outboxes_tick, process_spawn_requests,
    run_compact_and_clear_requests, spawn_hive_poller,
};
pub(crate) use crate::hive_poller::{
    AppScreenProbe, AppSubmitHooks, file_hire_result, handoff_path_for, inbox_wake_for,
    inform_god_hire, probe_terminal_safe,
};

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

fn default_screen_lines() -> usize {
    40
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

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct HireDoneReq {
    req_id: String,
    answer: Option<Value>,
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

pub fn hive_router() -> Router<AppState> {
    Router::new()
        .route("/hook/{agent_id}", post(handle_hook))
        .route("/api/v1/control/pause", post(control_pause))
        .route("/api/v1/control/auto-delivery", post(control_auto_delivery))
        .route("/api/v1/control/resume", post(control_resume))
        .route("/api/v1/control/gate-tool", post(control_gate_tool))
        .route("/api/v1/control/steer", post(control_steer))
        .route("/api/v1/control/halt", post(control_halt))
        .route("/api/v1/control/unhalt", post(control_unhalt))
        .route("/api/v1/control/{id}/snapshot", get(control_snapshot))
        .route("/api/v1/breaker/snapshot", get(breaker_snapshot))
        .route("/api/v1/breaker/state", post(breaker_set_state))
        .route("/api/v1/hive/registry", get(hive_registry))
        .route("/api/v1/hive/agent/role", post(hive_patch_role))
        .route("/api/v1/hive/agent/goal", post(hive_patch_goal))
        .route("/api/v1/hive/agent/rename", post(hive_rename_agent))
        .route("/api/v1/hive/agent/hold", post(hive_set_hold))
        .route("/api/v1/hive/agent/archived", post(hive_set_archived))
        .route("/api/v1/hive/board", get(hive_board))
        .route("/api/v1/hive/tasks", get(hive_tasks).post(hive_add_task))
        .route("/api/v1/hive/tasks/archive", get(hive_tasks_archive))
        .route(
            "/api/v1/hive/tasks/{id}",
            patch(hive_patch_task).delete(hive_delete_task),
        )
        .route("/api/v1/hive/log", get(hive_log))
        .route("/api/v1/hive/send", post(hive_send))
        .route("/api/v1/hive/inbox/{id}", get(hive_inbox))
        .route("/api/v1/hive/messages", get(hive_messages))
        .route("/api/v1/hive/search", get(hive_search))
        .route("/api/v1/hive/context/{id}", get(hive_context))
        .route("/api/v1/hive/directory", get(hive_directory))
        .route("/api/v1/hive/human-mail-since", post(hive_human_mail_since))
        .route("/api/v1/hive/wake", post(hive_wake))
        .route("/api/v1/hive/wake-retry", post(hive_wake_retry))
        .route("/api/v1/hive/wake-text/{id}", get(hive_wake_text))
        .route("/api/v1/hive/wake-unconfirmed/{id}", get(hive_wake_unconfirmed))
        .route("/api/v1/hive/switch-clear-gate/{id}", get(hive_switch_clear_gate))
        .route("/api/v1/hive/codex-size-clear-text/{id}", get(hive_codex_size_clear_text))
        .route("/api/v1/hive/ended-agents", get(hive_ended_agents))
        .route("/api/v1/pty/screen-lines", post(pty_screen_lines))
        .route("/api/v1/workers", get(workers_list))
        .route("/api/v1/workers/history", get(workers_history))
        .route("/api/v1/workers/{id}/stop", post(worker_stop))
        .route("/api/v1/hive/hire-runner-ready", post(hire_runner_ready))
        .route("/api/v1/hive/hire-done", post(hire_request_done))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::hive_poller::parse_opencode_quota_error_line;

    #[test]
    fn clean_pty_tail_response_drops_tui_spinner_noise() {
        let noisy = "\x1b[32m⬝⬝⬝⬝⬝■■■EINC. platfoslog\n⠋ Working...\nDeliverable written to strategy/platform-and-slogan.md\n";
        assert_eq!(
            clean_pty_tail_response(noisy),
            Value::String("Deliverable written to strategy/platform-and-slogan.md".to_string())
        );
        assert_eq!(clean_pty_tail_response("⬝⬝⬝■■■ ⠏ spinner only"), Value::Null);
    }

    #[test]
    fn provider_default_command_uses_short_model_flag_for_opencode() {
        let (bin, args) = provider_default_command("opencode", Some("opencode/deepseek-v4.1-flash-free"));
        assert_eq!(bin, "opencode");
        assert!(!args.iter().any(|a| a == "--model" || a.starts_with("--model=")));
        assert_eq!(args, ["--auto", "-m", "opencode/deepseek-v4.1-flash-free"]);
    }

    #[test]
    fn normalize_hook_payload_handles_grok_and_query_override() {
        let mut grok_payload = serde_json::json!({
            "hookEventName": "pre_tool_use",
            "toolName": "read_file",
            "toolInput": { "path": "a.rs" },
            "sessionId": "grok-sess-1"
        });
        normalize_hook_payload(&mut grok_payload, None);
        assert_eq!(grok_payload["hook_event_name"], "PreToolUse");
        assert_eq!(grok_payload["tool_name"], "read_file");
        assert_eq!(grok_payload["session_id"], "grok-sess-1");

        let mut agy_payload = serde_json::json!({
            "conversationId": "conv-9",
            "toolCall": { "name": "bash", "args": { "cmd": "ls" } }
        });
        normalize_hook_payload(&mut agy_payload, Some("PreToolUse"));
        assert_eq!(agy_payload["hook_event_name"], "PreToolUse");
        assert_eq!(agy_payload["tool_name"], "bash");
        assert_eq!(agy_payload["session_id"], "conv-9");
    }

    #[test]
    fn handle_agent_pty_exit_writes_crash_log_syncs_state_and_alerts_god() {
        let tmp = std::env::temp_dir().join(format!(
            "md-crash-alert-test-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let data_dir = tmp.join("data");
        let home_dir = tmp.join("home");
        std::fs::create_dir_all(&data_dir).unwrap();
        std::fs::create_dir_all(&home_dir).unwrap();

        let mut config = md_core::config::ConfigStore::new(&data_dir);
        config
            .update(serde_json::json!({
                "harnessHome": home_dir.to_string_lossy(),
                "onboardingComplete": true,
            }))
            .unwrap();
        let db = md_db::PersistStore::open(data_dir.join("harness.db")).unwrap();
        let pty = md_pty::manager::PtyManager::new();
        let submitter = md_pty::submitter::PtySubmitter::new(pty.clone());
        let control = std::sync::Arc::new(parking_lot::Mutex::new(md_hive::control::ControlRegistry::new()));
        let breaker = std::sync::Arc::new(parking_lot::Mutex::new(md_hive::breaker::CircuitBreaker::new()));
        let hooks = md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
        let (events_tx, _) = tokio::sync::broadcast::channel(32);
        let state = AppState {
            opencode_ui_flag: None,
            provider_registry: std::sync::Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: None,
            port: 3110,
            data_dir: data_dir.clone(),
            config: std::sync::Arc::new(parking_lot::Mutex::new(config)),
            db: std::sync::Arc::new(parking_lot::Mutex::new(db)),
            roster: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::roster::RosterStore::new())),
            hive: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::manager::HiveManager::new(Some(home_dir.clone())))),
            control,
            breaker,
            wake_filing: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::wake_filing::WakeFiling::new())),
            switch_clear: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::SwitchClear::new())),
            codex_size: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::CodexSizeClear::new())),
            codex_waiting: Default::default(),
            asked_compact: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::AskedCompact::new())),
            hooks,
            pty,
            submitter,
            probes: md_pty::submitter::TerminalProbes::new(),
            ide: std::sync::Arc::new(parking_lot::Mutex::new(crate::state::IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::secrets::SecretStore::open(&data_dir).unwrap())),
            broker: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::secrets::IntegrationBroker::open(&data_dir))),
            webhooks: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir)))),
            file_share: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
            workers: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            workers_history: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            preserved_worktrees: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            waiting_spawn_notices: std::sync::Arc::new(parking_lot::Mutex::new(std::collections::HashSet::new())),
            ended_agents: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            integrations_activity: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            hire_runner_ready: std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: std::sync::Arc::new(parking_lot::Mutex::new(None)),
            reset_epoch: std::sync::Arc::new(std::sync::atomic::AtomicU64::new(0)),
            supervisor: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
            quota_paused_sessions: std::sync::Arc::new(parking_lot::Mutex::new(std::collections::HashSet::new())),
            wake_failures: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            memory: crate::memory_automation::Automation::default(),
            maintenance: std::sync::Arc::new(tokio::sync::RwLock::new(())),
            events_tx,
        };

        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: vec![
                serde_json::json!({"id":"god","isGod":true,"name":"Altan","provider":"opencode","status":"idle","action":"idle","cwd":home_dir}),
                serde_json::json!({"id":"designer-1","name":"Designer","provider":"codex","status":"working","action":"starting up","cwd":home_dir}),
            ],
            archived: vec![],
            restorable: vec![],
            queues: HashMap::new(),
            selected_id: None,
        };
        assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);
        state.hive.lock().ensure_hive().unwrap();
        state.hive.lock().sync_roster(&snap.agents, &snap.archived).unwrap();
        state.hive.lock().add_task(serde_json::json!({
            "id": "kuku-03",
            "title": "Build poster",
            "status": "doing",
            "assignee": "designer-1"
        })).unwrap();

        handle_agent_pty_exit(&state, "designer-1", 1, None, "fatal codex error");

        let crashes_dir = home_dir.join("hive/crashes");
        let crash_files: Vec<_> = std::fs::read_dir(&crashes_dir).unwrap().flatten().collect();
        assert_eq!(crash_files.len(), 1);

        let reg = state.hive.lock().registry();
        assert_eq!(reg["agents"]["designer-1"]["status"], "crashed");
        assert_eq!(reg["agents"]["designer-1"]["stopped"], true);

        let r2 = state.roster.lock().read(Some(&home_dir)).unwrap();
        let d_row = r2.agents.iter().find(|a| a["id"] == "designer-1").unwrap();
        assert_eq!(d_row["action"], "crashed");
        assert_eq!(d_row["status"], "idle");

        let god_inbox = state.hive.lock().inbox("god");
        assert_eq!(god_inbox.len(), 1);
        let body = god_inbox[0]["body"].as_str().unwrap();
        assert!(body.contains("designer-1"));
        assert!(body.contains("kuku-03"));

        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn opencode_quota_log_parser_extracts_session_and_ignores_normal_logs() {
        let quota_line = r#"timestamp=2026-12-01T14:42:59.712Z level=ERROR run=53352009 message="stream error" providerID=opencode modelID=big-pickle session.id=ses_dcdf1737affe9dU1l1qtF88iaK small=false agent=build mode=primary error.error="AI_APICallError: Free usage limit reached. Free models work in OpenCode (https://opencode.ai); subscribe to OpenCode Go to keep going: https://opencode.ai/go""#;
        let parsed = parse_opencode_quota_error_line(quota_line);
        assert_eq!(
            parsed,
            Some(("ses_dcdf1737affe9dU1l1qtF88iaK".to_string(), String::new()))
        );

        let info_line = r#"timestamp=2026-12-01T14:42:58.844Z level=INFO run=53352009 message=stream providerID=opencode modelID=big-pickle session.id=ses_dcdf1737affe9dU1l1qtF88iaK"#;
        assert_eq!(parse_opencode_quota_error_line(info_line), None);

        let other_err = r#"timestamp=2026-12-01T14:42:59.712Z level=ERROR run=1 message="stream error" session.id=ses_123 error.error="network timeout""#;
        assert_eq!(parse_opencode_quota_error_line(other_err), None);

        let title_helper_err = r#"timestamp=2026-12-01T15:16:15.384Z level=ERROR run=f19882f4 message="stream error" providerID=opencode modelID=gpt-5.4-nano session.id=ses_dcdd276a8ffelZeI3XuFD3HroV small=true agent=title mode=primary error.error="AI_APICallError: Insufficient balance.""#;
        assert_eq!(parse_opencode_quota_error_line(title_helper_err), None);
    }

    fn hive_test_state(tag: &str) -> (std::path::PathBuf, std::path::PathBuf, AppState) {
        let tmp = std::env::temp_dir().join(format!(
            "md-hive-{tag}-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let data_dir = tmp.join("data");
        let home_dir = tmp.join("home");
        std::fs::create_dir_all(&data_dir).unwrap();
        std::fs::create_dir_all(&home_dir).unwrap();
        let mut config = md_core::config::ConfigStore::new(&data_dir);
        config
            .update(serde_json::json!({
                "harnessHome": home_dir.to_string_lossy(),
                "onboardingComplete": true,
            }))
            .unwrap();
        let db = md_db::PersistStore::open(data_dir.join("harness.db")).unwrap();
        let pty = md_pty::manager::PtyManager::new();
        let submitter = md_pty::submitter::PtySubmitter::new(pty.clone());
        let control = std::sync::Arc::new(parking_lot::Mutex::new(md_hive::control::ControlRegistry::new()));
        let breaker = std::sync::Arc::new(parking_lot::Mutex::new(md_hive::breaker::CircuitBreaker::new()));
        let hooks = md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
        let (events_tx, _) = tokio::sync::broadcast::channel(32);
        let state = AppState {
            opencode_ui_flag: None,
            provider_registry: std::sync::Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: None,
            port: 3110,
            data_dir: data_dir.clone(),
            config: std::sync::Arc::new(parking_lot::Mutex::new(config)),
            db: std::sync::Arc::new(parking_lot::Mutex::new(db)),
            roster: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::roster::RosterStore::new())),
            hive: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::manager::HiveManager::new(Some(home_dir.clone())))),
            control,
            breaker,
            wake_filing: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::wake_filing::WakeFiling::new())),
            switch_clear: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::SwitchClear::new())),
            codex_size: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::CodexSizeClear::new())),
            codex_waiting: Default::default(),
            asked_compact: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::switch_clear::AskedCompact::new())),
            hooks,
            pty,
            submitter,
            probes: md_pty::submitter::TerminalProbes::new(),
            ide: std::sync::Arc::new(parking_lot::Mutex::new(crate::state::IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::secrets::SecretStore::open(&data_dir).unwrap())),
            broker: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::secrets::IntegrationBroker::open(&data_dir))),
            webhooks: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir)))),
            file_share: std::sync::Arc::new(parking_lot::Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
            workers: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            workers_history: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            preserved_worktrees: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            waiting_spawn_notices: std::sync::Arc::new(parking_lot::Mutex::new(std::collections::HashSet::new())),
            ended_agents: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            integrations_activity: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            hire_runner_ready: std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: std::sync::Arc::new(parking_lot::Mutex::new(None)),
            reset_epoch: std::sync::Arc::new(std::sync::atomic::AtomicU64::new(0)),
            supervisor: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
            quota_paused_sessions: std::sync::Arc::new(parking_lot::Mutex::new(std::collections::HashSet::new())),
            wake_failures: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            memory: crate::memory_automation::Automation::default(),
            maintenance: std::sync::Arc::new(tokio::sync::RwLock::new(())),
            events_tx,
        };
        (tmp, home_dir, state)
    }

    #[tokio::test]
    async fn headless_hire_executes_without_browser_and_registers_agent() {
        let (tmp, home_dir, state) = hive_test_state("headless-hire");
        state.hive.lock().ensure_hive().unwrap();
        let hr_dir = home_dir.join("hive/hire-requests");
        std::fs::create_dir_all(&hr_dir).unwrap();
        std::fs::write(
            hr_dir.join("add-architect.json"),
            r#"{"spec":"munder-difflin/hire@1","name":"Architect","description":"System architect","provider":"codex","isolate":false}"#,
        )
        .unwrap();

        process_hire_requests(&state);

        assert!(hr_dir.join(".done/add-architect.json").is_file());
        let snap = state.roster.lock().read(Some(&home_dir)).unwrap();
        assert!(snap.agents.iter().any(|a| a["id"] == "architect" && a["provider"] == "codex"));
        let reg = state.hive.lock().registry();
        assert_eq!(reg["agents"]["architect"]["name"], "Architect");
        assert!(md_git::is_repo_sync(&home_dir.join("hive/projects/architect")));
        assert!(state
            .hive
            .lock()
            .inbox("god")
            .iter()
            .any(|m| m["subject"].as_str().unwrap_or("").contains("Architect")));
        state.pty.kill_all();
        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn dag_preflight_blocks_missing_mcp_and_defers_unfinished_deps() {
        let (tmp, home_dir, state) = hive_test_state("dag-preflight");
        {
            let mut hive = state.hive.lock();
            hive.ensure_hive().unwrap();
            hive.add_task(serde_json::json!({
                "id": "up-1",
                "title": "Upstream work",
                "status": "doing",
                "assignee": "god"
            }))
            .unwrap();
        }
        let sr_dir = home_dir.join("hive/spawn-requests");
        std::fs::create_dir_all(&sr_dir).unwrap();

        // 1. Missing requiresMcp fails fast into .failed/ and records a trace.
        std::fs::write(
            sr_dir.join("req-mcp.json"),
            r#"{"id":"need-canva","objective":"Design banner","requiresMcp":["canva"]}"#,
        )
        .unwrap();
        // 2. Unfinished dependsOn stays queued in spawn-requests/ (not spawned, not failed).
        std::fs::write(
            sr_dir.join("req-dep.json"),
            r#"{"id":"after-up","objective":"Continue downstream","dependsOn":["up-1"]}"#,
        )
        .unwrap();

        process_spawn_requests(&state);

        assert!(sr_dir.join(".failed/req-mcp.json").is_file());
        assert!(sr_dir.join("req-dep.json").is_file());
        let traces = state.supervisor.lock().traces();
        assert!(traces.iter().any(|t| t.agent_id.as_deref() == Some("worker-need-canva")
            && t.hops.last().is_some_and(|h| h.status == md_core::domain::FlowHopStatus::Failed)));
        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn finish_structured_turn_completes_trace_and_releases_worker() {
        let (tmp, home_dir, state) = hive_test_state("structured-finish");
        let now = now_ms();
        {
            let mut hive = state.hive.lock();
            hive.ensure_hive().unwrap();
            let _ = hive.register_worker(
                "worker-s1",
                serde_json::json!({
                    "id": "worker-s1",
                    "name": "Structured One",
                    "role": "temp",
                    "provider": "opencode",
                    "status": "working"
                })
                .as_object()
                .cloned()
                .unwrap(),
            );
        }
        state.workers.lock().push(crate::state::WorkerRecord {
            worker_id: "worker-s1".to_string(),
            req_id: "s1".to_string(),
            pty_id: "pty-worker-s1".to_string(),
            name: "Structured One".to_string(),
            job: "Summarize files".to_string(),
            cwd: home_dir.to_string_lossy().into_owned(),
            base_branch: "main".to_string(),
            provider: "opencode".to_string(),
            model: None,
            command: "structured:opencode".to_string(),
            started_at: now,
            token_cap: None,
            has_slack: false,
            releasing: false,
            worktree: None,
            effort: None,
            requested_by: "god".to_string(),
            clone_of: None,
            template_applied: false,
        });
        {
            let mut sup = state.supervisor.lock();
            sup.note_spawn("worker-s1", Some("opencode"), now);
            sup.begin_trace(
                "tr-s1",
                "Summarize files",
                Some("worker-s1"),
                None,
                "Structured Runner",
                None,
                now,
            );
        }

        finish_structured_turn(
            &state,
            "worker-s1",
            "tr-s1",
            "opencode",
            0,
            None,
            "Structured summary done.",
            Some(420),
            Some(0.01),
            Some("sess-s1"),
        );

        assert!(state.workers.lock().is_empty());
        let sup_traces = state.supervisor.lock().traces();
        let tr = sup_traces.iter().find(|t| t.trace_id == "tr-s1").unwrap();
        assert_eq!(tr.hops.last().unwrap().stage, "Structured Exit");
        assert_eq!(tr.hops.last().unwrap().status, md_core::domain::FlowHopStatus::Ok);
        let hist = state.workers_history.lock();
        assert_eq!(hist.last().and_then(|v| v["result"].as_str()), Some("done"));
        std::fs::remove_dir_all(&tmp).ok();
    }
}
