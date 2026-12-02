use crate::state::AppState;
use crate::worker_lifecycle::{finish_worker_record, prune_exited_workers, worker_tokens_used};
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    routing::{get, patch, post},
};
use md_core::config::expand_tilde;
use serde::Deserialize;
use serde_json::{Map, Value};
use std::collections::HashMap;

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
            crate::hive_poller::escalate_human_ask_from_message(&state, &saved);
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
    process_outboxes_tick, run_compact_and_clear_requests, spawn_hive_poller,
};
pub(crate) use crate::hive_poller::{AppScreenProbe, AppSubmitHooks, probe_terminal_safe};
pub use crate::hive_spawn_hire::{process_hire_requests, process_spawn_requests};
pub use crate::routes_hive_delivery::note_agent_prompt_submitted;
pub(crate) use crate::routes_hive_delivery::{
    deliver_or_enqueue, deliver_or_enqueue_inner, submit_pty_in_background, wake_agent_pty,
};

pub fn hive_router() -> Router<AppState> {
    Router::new()
        .merge(crate::routes_hive_hooks::hive_hook_control_router())
        .merge(crate::routes_hive_delivery::hive_delivery_router())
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
        .route("/api/v1/workers", get(workers_list))
        .route("/api/v1/workers/history", get(workers_history))
        .route("/api/v1/workers/{id}/stop", post(worker_stop))
}

#[cfg(test)]
pub(crate) mod tests {
    use super::*;
    use crate::hive_poller::parse_opencode_quota_error_line;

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

    pub(crate) fn hive_test_state(tag: &str) -> (std::path::PathBuf, std::path::PathBuf, AppState) {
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

    #[tokio::test]
    async fn context_pressure_and_asked_compact_defer_mid_turn_until_stop() {
        let (tmp, home_dir, state) = hive_test_state("compact-defer");
        let now = now_ms();
        let mut rx = state.events_tx.subscribe();

        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: vec![serde_json::json!({
                "id": "god",
                "isGod": true,
                "name": "Altan",
                "provider": "opencode",
                "status": "working",
                "cwd": home_dir
            })],
            archived: vec![],
            restorable: vec![],
            queues: HashMap::new(),
            selected_id: None,
        };
        assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);
        state.hive.lock().ensure_hive().unwrap();
        state.hive.lock().sync_roster(&snap.agents, &snap.archived).unwrap();

        let spawn_res = state.pty.spawn(md_pty::manager::SpawnOptions {
            id: "pty-god".to_string(),
            cwd: home_dir.to_string_lossy().into_owned(),
            command: "/bin/sleep".to_string(),
            args: vec!["5".to_string()],
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            shell_script: None,
            provider: Some("opencode".to_string()),
            resume: None,
            hive: None,
        });
        assert!(spawn_res.ok, "spawn failed: {:?}", spawn_res.error);

        state.hooks.context_by_id.lock().insert(
            "god".to_string(),
            md_hive::hooks::ContextSnapshot {
                agent_id: "god".to_string(),
                tokens: 148_300,
                limit: 200_000,
                ts: now,
            },
        );
        state.asked_compact.lock().ask("god", now);

        {
            let mut sup = state.supervisor.lock();
            sup.note_spawn("god", Some("opencode"), now);
            sup.note_hook("god", "UserPromptSubmit", None, false, now + 10);
        }

        let mut last_cadence: HashMap<&'static str, u64> = HashMap::new();
        let mut last_pressure: HashMap<String, u64> = HashMap::new();

        crate::hive_poller::run_compact_and_clear_requests(&state);
        crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
        assert!(
            last_pressure.is_empty(),
            "pressure compact must not record cooldown while mid-turn"
        );
        assert_eq!(state.asked_compact.lock().waiting(), vec!["god".to_string()]);

        // Still deferred while waiting on an MCP tool call.
        state
            .supervisor
            .lock()
            .note_hook("god", "PreToolUse", Some("mcp__canva_create"), false, now + 20);
        crate::hive_poller::run_compact_and_clear_requests(&state);
        crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
        assert!(last_pressure.is_empty());
        while let Ok(ev) = rx.try_recv() {
            assert_ne!(
                ev.channel, "hive:compactStatus",
                "must not emit compactStatus while mid-turn"
            );
        }

        // Reaching Stop -> Ready allows both queued ask-compact and pressure compact to fire.
        state
            .supervisor
            .lock()
            .note_hook("god", "Stop", None, false, now + 30);
        crate::hive_poller::run_compact_and_clear_requests(&state);
        let mut saw_asked_status = false;
        while let Ok(ev) = rx.try_recv() {
            if ev.channel == "hive:compactStatus" && ev.payload["agentId"] == "god" {
                saw_asked_status = true;
            }
        }
        assert!(saw_asked_status, "expected asked_compact compactStatus after Ready");

        crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
        assert!(
            last_pressure.contains_key("god"),
            "pressure compact should fire immediately after Stop transitions god to Ready"
        );
        let mut saw_compact_status = false;
        while let Ok(ev) = rx.try_recv() {
            if ev.channel == "hive:compactStatus" && ev.payload["agentId"] == "god" {
                saw_compact_status = true;
            }
        }
        assert!(saw_compact_status, "expected hive:compactStatus after Ready");

        state.pty.kill_all();
        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn outbox_ask_human_populates_human_qa_and_marks_waiting_human() {
        let (tmp, home_dir, state) = hive_test_state("ask-human");
        state.hive.lock().ensure_hive().unwrap();
        let god_outbox = home_dir.join("hive/agents/god/outbox");
        std::fs::create_dir_all(&god_outbox).unwrap();
        std::fs::write(
            god_outbox.join("ask-1.json"),
            r#"{"to":"human","act":"ask","subject":"Brand palette","body":"Dark silicon or crisp white?","options":[{"label":"Dark silicon"},"Crisp white"]}"#,
        )
        .unwrap();
        std::fs::write(
            god_outbox.join("inform-1.json"),
            r#"{"to":"human","act":"inform","subject":"FYI","body":"Progress note only"}"#,
        )
        .unwrap();

        crate::hive_poller::process_outboxes_tick(&state);

        let tasks = state.hive.lock().tasks();
        let list = tasks["tasks"].as_array().unwrap();
        assert_eq!(list.len(), 1, "only ask/propose should create Ask me cards, not inform");
        let card = &list[0];
        let card_id = card["id"].as_str().unwrap().to_string();
        assert_eq!(card["status"], "blocked");
        assert_eq!(card["assignee"], "god");
        let qa = card["humanQA"].as_array().unwrap();
        assert_eq!(qa.len(), 1);
        assert_eq!(qa[0]["from"], "god");
        assert_eq!(qa[0]["q"], "Brand palette\nDark silicon or crisp white?");
        assert_eq!(qa[0]["options"][0]["label"], "Dark silicon");
        assert_eq!(qa[0]["options"][1]["label"], "Crisp white");
        assert_eq!(
            state.supervisor.lock().agent_state("god").unwrap().fsm,
            md_core::domain::AgentFsmState::WaitingHuman
        );

        // Answering directly on disk reconciles WaitingHuman back to Ready on next poll tick.
        let mut updated_qa = qa.clone();
        updated_qa[0]["a"] = serde_json::json!("Dark silicon");
        let mut patch = serde_json::Map::new();
        patch.insert("humanQA".to_string(), Value::Array(updated_qa));
        patch.insert("status".to_string(), Value::String("doing".to_string()));
        assert!(state.hive.lock().patch_task(&card_id, &patch).unwrap());
        crate::hive_poller::reconcile_human_qa_states(&state);
        assert_eq!(
            state.supervisor.lock().agent_state("god").unwrap().fsm,
            md_core::domain::AgentFsmState::Ready
        );

        std::fs::remove_dir_all(&tmp).ok();
    }
}
