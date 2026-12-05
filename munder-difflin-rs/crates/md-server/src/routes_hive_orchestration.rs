//! Atomic server-validated multi-agent orchestration endpoints, durable Order Trace,
//! zero-token DAG auto-dispatch, deliverable verification gates, and the `md-hive` CLI.

use crate::error::ApiError;
use crate::routes_hive::{dispatch_mcp_ids, now_ms, preserved_unmerged_keys, send_hive_message};
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::{HeaderMap, StatusCode},
    routing::{get, post},
};
use md_core::repo_fs::is_safe_id;
use md_db::OrderRecord;
use serde::Deserialize;
use serde_json::{Map, Value, json};
use std::path::{Path as FsPath, PathBuf};

fn extract_bearer(headers: &HeaderMap) -> Option<&str> {
    let raw = headers.get("authorization")?.to_str().ok()?.trim();
    raw.strip_prefix("Bearer ")
        .or_else(|| raw.strip_prefix("bearer "))
        .map(str::trim)
        .filter(|t| !t.is_empty())
}

fn resolve_caller(state: &AppState, headers: &HeaderMap) -> Result<String, ApiError> {
    if let Some(tok) = extract_bearer(headers) {
        return state
            .broker
            .lock()
            .validate_token(tok)
            .map(|cap| cap.worker_id.clone())
            .ok_or_else(|| ApiError {
                status: StatusCode::UNAUTHORIZED,
                code: "invalid_token",
                message: "The agent broker token is invalid.".into(),
                detail: None,
            });
    }
    Ok("god".to_string())
}

fn is_routable_agent(id: &str) -> bool {
    let trimmed = id.trim();
    !trimmed.is_empty() && !trimmed.eq_ignore_ascii_case("human") && is_safe_id(trimmed)
}

fn resolve_artifact_path(base_home: Option<&FsPath>, task_cwd: Option<&str>, raw: &str) -> PathBuf {
    let trimmed = raw.trim();
    let p = PathBuf::from(trimmed);
    if p.is_absolute() {
        return p;
    }
    if let Some(cwd) = task_cwd.map(str::trim).filter(|s| !s.is_empty()) {
        let candidate = md_core::config::expand_tilde(cwd).join(trimmed);
        if candidate.exists() {
            return candidate;
        }
    }
    if let Some(home) = base_home {
        let candidate = home.join(trimmed);
        if candidate.exists() {
            return candidate;
        }
    }
    if let Some(cwd) = task_cwd.map(str::trim).filter(|s| !s.is_empty()) {
        return md_core::config::expand_tilde(cwd).join(trimmed);
    }
    base_home.map(|h| h.join(trimmed)).unwrap_or(p)
}

fn verify_artifacts(
    base_home: Option<&FsPath>,
    task_cwd: Option<&str>,
    artifacts: &[String],
) -> Vec<String> {
    let mut missing = Vec::new();
    for raw in artifacts {
        let trimmed = raw.trim();
        if trimmed.is_empty() {
            continue;
        }
        let resolved = resolve_artifact_path(base_home, task_cwd, trimmed);
        let ok = std::fs::metadata(&resolved)
            .map(|m| m.is_dir() || m.len() > 0)
            .unwrap_or(false);
        if !ok {
            missing.push(trimmed.to_string());
        }
    }
    missing
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct DispatchReq {
    #[serde(default)]
    task_id: Option<String>,
    title: String,
    to: String,
    #[serde(default)]
    body: String,
    #[serde(default)]
    order_id: Option<String>,
    #[serde(default)]
    cwd: Option<String>,
    #[serde(default)]
    depends_on: Vec<String>,
    #[serde(default)]
    requires_mcp: Vec<String>,
    #[serde(default)]
    expected_artifacts: Vec<String>,
    #[serde(default)]
    force: bool,
}

async fn post_dispatch(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<DispatchReq>,
) -> Result<Json<Value>, ApiError> {
    let caller = resolve_caller(&state, &headers)?;
    tokio::task::spawn_blocking(move || dispatch_sync(&state, &caller, req))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

fn dispatch_sync(state: &AppState, caller: &str, req: DispatchReq) -> Result<Json<Value>, ApiError> {
    let to = req.to.trim().to_string();
    let title = req.title.trim().to_string();
    if title.is_empty() {
        return Err(ApiError::bad_request("missing_title", "Task title is required."));
    }
    if !is_routable_agent(&to) {
        return Err(ApiError::bad_request(
            "invalid_assignee",
            format!("Invalid target agent id `{to}`."),
        ));
    }

    state.sync_hive_home();
    let task_id = match req.task_id.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        Some(id) => id.to_string(),
        None => state.hive.lock().next_task_id()?,
    };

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
        .find(|t| t.get("id").and_then(Value::as_str) == Some(task_id.as_str()))
        .cloned();

    let resolved_order_id = req
        .order_id
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string)
        .or_else(|| {
            state
                .db
                .lock()
                .list_orders(5)
                .ok()
                .and_then(|orders| {
                    orders
                        .into_iter()
                        .find(|o| matches!(o.status.as_str(), "open" | "in_progress" | "waiting_human"))
                        .map(|o| o.id)
                })
        });

    let mut candidate = existing
        .clone()
        .unwrap_or_else(|| json!({ "id": task_id, "humanQA": [] }));
    if let Some(obj) = candidate.as_object_mut() {
        obj.insert("title".to_string(), Value::String(title.clone()));
        obj.insert("assignee".to_string(), Value::String(to.clone()));
        obj.insert("status".to_string(), Value::String("doing".to_string()));
        if let Some(ref oid) = resolved_order_id {
            obj.insert("orderId".to_string(), Value::String(oid.clone()));
        }
        if let Some(cwd) = req.cwd.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
            obj.insert("cwd".to_string(), Value::String(cwd.to_string()));
        }
        if !req.depends_on.is_empty() {
            obj.insert("dependsOn".to_string(), json!(req.depends_on));
        }
        if !req.requires_mcp.is_empty() {
            obj.insert("requiresMcp".to_string(), json!(req.requires_mcp));
        }
        if !req.expected_artifacts.is_empty() {
            obj.insert("expectedArtifacts".to_string(), json!(req.expected_artifacts));
        }
        if !req.body.trim().is_empty() {
            obj.insert("description".to_string(), Value::String(req.body.trim().to_string()));
        }
    }

    let deps = md_hive::dag::extract_string_list(&candidate, &["dependsOn", "blockedBy"]);
    if md_hive::dag::has_dependency_cycle(&task_id, &deps, &all_tasks) {
        return Err(ApiError::unprocessable(
            "dag_cycle",
            format!("Circular dependency detected involving task `{task_id}`."),
        ));
    }

    if let Some(ref oid) = resolved_order_id
        && let Ok(Some(order)) = state.db.lock().get_order(oid)
    {
        if order.status == "budget_paused" {
            return Err(ApiError::conflict(
                "order_budget_exceeded",
                format!("Order `{oid}` is budget_paused."),
            ));
        }
        if order.token_cap > 0 {
            let mut order_agents: std::collections::HashSet<String> = all_tasks
                .iter()
                .filter(|t| t.get("orderId").and_then(Value::as_str) == Some(oid.as_str()))
                .filter_map(|t| t.get("assignee").and_then(Value::as_str).map(ToString::to_string))
                .collect();
            order_agents.insert(to.clone());
            let contexts = state.hooks.context_by_id.lock();
            let total_tokens: u64 = order_agents
                .iter()
                .filter_map(|aid| contexts.get(aid).map(|c| c.tokens))
                .sum();
            if total_tokens >= order.token_cap as u64 {
                let _ = state
                    .db
                    .lock()
                    .update_order_status(oid, "budget_paused", now_ms() as i64);
                return Err(ApiError::conflict(
                    "order_budget_exceeded",
                    format!(
                        "Order `{oid}` reached its token cap ({total_tokens} / {} tokens).",
                        order.token_cap
                    ),
                ));
            }
        }
    }

    let mut deferred_reason: Option<String> = None;
    if !req.force {
        let unmerged = preserved_unmerged_keys(state);
        let avail_mcp = dispatch_mcp_ids(state, &to, &[]);
        match md_hive::dag::evaluate_dispatch_preflight(
            &candidate,
            Some(&candidate),
            &all_tasks,
            &unmerged,
            &avail_mcp,
            None,
        ) {
            md_hive::dag::DispatchPreflight::Ready => {}
            md_hive::dag::DispatchPreflight::Deferred { reason } => {
                if let Some(obj) = candidate.as_object_mut() {
                    obj.insert("status".to_string(), Value::String("todo".to_string()));
                }
                deferred_reason = Some(reason);
            }
            md_hive::dag::DispatchPreflight::Blocked { reason } => {
                return Err(ApiError::conflict("preflight_blocked", reason));
            }
        }
    }

    if existing.is_some() {
        let patch = candidate.as_object().cloned().unwrap_or_default();
        state.hive.lock().patch_task(&task_id, &patch)?;
    } else {
        state.hive.lock().add_task(candidate.clone())?;
    }

    let order_id = candidate
        .get("orderId")
        .and_then(Value::as_str)
        .map(ToString::to_string);
    if let Some(ref oid) = order_id {
        let _ = state.db.lock().update_order_status(oid, "in_progress", now_ms() as i64);
    }

    if deferred_reason.is_none() {
        let mut msg_body = if req.body.trim().is_empty() {
            format!("Task `{task_id}` assigned to you: {title}")
        } else {
            req.body.trim().to_string()
        };
        if let Some(cwd) = candidate.get("cwd").and_then(Value::as_str) {
            msg_body.push_str(&format!("\nWorkspace: `{cwd}`"));
        }
        if !req.expected_artifacts.is_empty() {
            msg_body.push_str(&format!(
                "\nExpected artifacts: {}",
                req.expected_artifacts.join(", ")
            ));
        }
        msg_body.push_str(&format!(
            "\nWhen finished, run `md-hive complete --task {task_id} --summary \"...\"`."
        ));
        let _ = send_hive_message(
            state,
            json!({
                "to": to,
                "act": "request",
                "work": task_id,
                "subject": format!("[{task_id}] {title}"),
                "body": msg_body,
            }),
            caller,
        );
    }

    state.fleet_sync.notify_dirty(state, true);
    Ok(Json(json!({
        "ok": true,
        "taskId": task_id,
        "orderId": order_id,
        "deferred": deferred_reason.is_some(),
        "deferredReason": deferred_reason,
        "task": candidate,
    })))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AskOptionReq {
    label: String,
    #[serde(default)]
    detail: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AskReq {
    task_id: String,
    question: String,
    #[serde(default)]
    options: Vec<AskOptionReq>,
}

async fn post_ask(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<AskReq>,
) -> Result<Json<Value>, ApiError> {
    let caller = resolve_caller(&state, &headers)?;
    tokio::task::spawn_blocking(move || ask_sync(&state, &caller, req))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

fn ask_sync(state: &AppState, caller: &str, req: AskReq) -> Result<Json<Value>, ApiError> {
    let task_id = req.task_id.trim().to_string();
    let question = req.question.trim().to_string();
    if task_id.is_empty() || question.is_empty() {
        return Err(ApiError::bad_request(
            "invalid_ask",
            "Both `taskId` and `question` are required.",
        ));
    }
    state.sync_hive_home();
    let tasks = state
        .hive
        .lock()
        .tasks()
        .get("tasks")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let Some(existing) = tasks
        .iter()
        .find(|t| t.get("id").and_then(Value::as_str) == Some(task_id.as_str()))
    else {
        return Err(ApiError {
            status: StatusCode::NOT_FOUND,
            code: "task_not_found",
            message: format!("Task `{task_id}` not found."),
            detail: None,
        });
    };

    let mut qa = existing
        .get("humanQA")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let mut entry = Map::new();
    entry.insert("q".to_string(), Value::String(question.clone()));
    entry.insert(
        "askedAt".to_string(),
        Value::String(chrono::Utc::now().to_rfc3339()),
    );
    entry.insert("from".to_string(), Value::String(caller.to_string()));
    if !req.options.is_empty() {
        let opts: Vec<Value> = req
            .options
            .into_iter()
            .filter(|o| !o.label.trim().is_empty())
            .map(|o| {
                let mut m = Map::new();
                m.insert("label".to_string(), Value::String(o.label.trim().to_string()));
                if let Some(d) = o.detail.map(|s| s.trim().to_string()).filter(|s| !s.is_empty()) {
                    m.insert("detail".to_string(), Value::String(d));
                }
                Value::Object(m)
            })
            .collect();
        if !opts.is_empty() {
            entry.insert("options".to_string(), Value::Array(opts));
        }
    }
    qa.push(Value::Object(entry));

    let mut patch = Map::new();
    patch.insert("status".to_string(), Value::String("blocked".to_string()));
    patch.insert("humanQA".to_string(), Value::Array(qa));
    state.hive.lock().patch_task(&task_id, &patch)?;

    state
        .supervisor
        .lock()
        .note_waiting_human(caller, &question, now_ms());
    if let Some(oid) = existing.get("orderId").and_then(Value::as_str) {
        let _ = state
            .db
            .lock()
            .update_order_status(oid, "waiting_human", now_ms() as i64);
    }
    state.fleet_sync.notify_dirty(state, true);
    crate::blockers::dispatch_ask_me_webhook(state);

    Ok(Json(json!({
        "ok": true,
        "taskId": task_id,
        "status": "blocked",
    })))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CompleteReq {
    task_id: String,
    #[serde(default)]
    summary: String,
    #[serde(default)]
    artifacts: Vec<String>,
    #[serde(default)]
    skip_verify: bool,
}

async fn post_complete(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<CompleteReq>,
) -> Result<Json<Value>, ApiError> {
    let caller = resolve_caller(&state, &headers)?;
    tokio::task::spawn_blocking(move || complete_sync(&state, &caller, req))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

fn complete_sync(state: &AppState, caller: &str, req: CompleteReq) -> Result<Json<Value>, ApiError> {
    let task_id = req.task_id.trim().to_string();
    if task_id.is_empty() {
        return Err(ApiError::bad_request("missing_task_id", "`taskId` is required."));
    }
    state.sync_hive_home();
    let tasks = state
        .hive
        .lock()
        .tasks()
        .get("tasks")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let Some(existing) = tasks
        .iter()
        .find(|t| t.get("id").and_then(Value::as_str) == Some(task_id.as_str()))
        .cloned()
    else {
        return Err(ApiError {
            status: StatusCode::NOT_FOUND,
            code: "task_not_found",
            message: format!("Task `{task_id}` not found."),
            detail: None,
        });
    };

    let mut all_artifacts = md_hive::dag::extract_string_list(&existing, &["expectedArtifacts"]);
    for art in &req.artifacts {
        let trimmed = art.trim();
        if !trimmed.is_empty() && !all_artifacts.iter().any(|x| x == trimmed) {
            all_artifacts.push(trimmed.to_string());
        }
    }

    if !req.skip_verify && !all_artifacts.is_empty() {
        let home = state.harness_home();
        let cwd = existing.get("cwd").and_then(Value::as_str);
        let missing = verify_artifacts(home.as_deref(), cwd, &all_artifacts);
        if !missing.is_empty() {
            return Err(ApiError::unprocessable(
                "artifact_verification_failed",
                format!(
                    "Cannot mark `{task_id}` done: missing or empty artifact(s): {}",
                    missing.join(", ")
                ),
            ));
        }
    }

    let summary = req.summary.trim().to_string();
    let mut patch = Map::new();
    patch.insert("status".to_string(), Value::String("done".to_string()));
    patch.insert("completedAt".to_string(), Value::Number(now_ms().into()));
    patch.insert("completedBy".to_string(), Value::String(caller.to_string()));
    if !summary.is_empty() {
        patch.insert("summary".to_string(), Value::String(summary.clone()));
    }
    if !all_artifacts.is_empty() {
        patch.insert("artifacts".to_string(), json!(all_artifacts));
    }
    state.hive.lock().patch_task(&task_id, &patch)?;

    // Zero-token DAG auto-dispatch: wake any downstream `todo` tasks whose dependencies
    // are now satisfied and pass preflight.
    let updated_tasks = state
        .hive
        .lock()
        .tasks()
        .get("tasks")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let unmerged = preserved_unmerged_keys(state);
    let mut auto_dispatched = Vec::new();
    for downstream in &updated_tasks {
        if downstream.get("status").and_then(Value::as_str) != Some("todo") {
            continue;
        }
        let deps = md_hive::dag::extract_string_list(downstream, &["dependsOn", "blockedBy"]);
        if !deps.iter().any(|d| d == &task_id) {
            continue;
        }
        let Some(down_id) = downstream.get("id").and_then(Value::as_str) else {
            continue;
        };
        let Some(assignee) = downstream
            .get("assignee")
            .and_then(Value::as_str)
            .filter(|a| is_routable_agent(a))
        else {
            continue;
        };
        let avail_mcp = dispatch_mcp_ids(state, assignee, &[]);
        if md_hive::dag::evaluate_dispatch_preflight(
            downstream,
            Some(downstream),
            &updated_tasks,
            &unmerged,
            &avail_mcp,
            None,
        ) == md_hive::dag::DispatchPreflight::Ready
        {
            let mut down_patch = Map::new();
            down_patch.insert("status".to_string(), Value::String("doing".to_string()));
            if state.hive.lock().patch_task(down_id, &down_patch).unwrap_or(false) {
                let down_title = downstream
                    .get("title")
                    .and_then(Value::as_str)
                    .unwrap_or(down_id);
                let _ = send_hive_message(
                    state,
                    json!({
                        "to": assignee,
                        "act": "request",
                        "work": down_id,
                        "subject": format!("[auto-dispatched {down_id}] {down_title}"),
                        "body": format!(
                            "Upstream task `{task_id}` is now done. All dependencies for `{down_id}` ({down_title}) are satisfied — you can start immediately."
                        ),
                    }),
                    "office",
                );
                auto_dispatched.push(down_id.to_string());
            }
        }
    }

    // Update durable order status if all tasks for this order are done.
    if let Some(oid) = existing.get("orderId").and_then(Value::as_str) {
        let all_for_order_done = updated_tasks
            .iter()
            .filter(|t| t.get("orderId").and_then(Value::as_str) == Some(oid))
            .all(|t| t.get("status").and_then(Value::as_str) == Some("done"));
        if all_for_order_done {
            let _ = state.db.lock().update_order_status(oid, "done", now_ms() as i64);
        }
    }

    if caller != "god" {
        let mut body = if summary.is_empty() {
            format!("Task `{task_id}` completed.")
        } else {
            summary
        };
        if !all_artifacts.is_empty() {
            body.push_str(&format!("\nVerified artifacts: {}", all_artifacts.join(", ")));
        }
        if !auto_dispatched.is_empty() {
            body.push_str(&format!(
                "\nAuto-dispatched downstream tasks: {}",
                auto_dispatched.join(", ")
            ));
        }
        let _ = send_hive_message(
            state,
            json!({
                "to": "god",
                "act": "done",
                "work": task_id,
                "subject": format!("[done] {task_id}"),
                "body": body,
            }),
            caller,
        );
    }

    state.fleet_sync.notify_dirty(state, true);
    Ok(Json(json!({
        "ok": true,
        "taskId": task_id,
        "verifiedArtifacts": all_artifacts,
        "autoDispatched": auto_dispatched,
    })))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct DrainInboxReq {
    #[serde(default)]
    agent_id: Option<String>,
    #[serde(default)]
    ack: bool,
}

async fn post_inbox_drain(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<DrainInboxReq>,
) -> Result<Json<Value>, ApiError> {
    let caller = resolve_caller(&state, &headers)?;
    let target = if extract_bearer(&headers).is_some() {
        caller
    } else {
        req.agent_id
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or("god")
            .to_string()
    };
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let messages = state.hive.lock().drain_inbox(&target, req.ack)?;
        Ok(Json(json!({
            "ok": true,
            "agentId": target,
            "acked": req.ack,
            "count": messages.len(),
            "messages": messages,
        })))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CreateOrderReq {
    prompt: String,
    #[serde(default)]
    source: Option<String>,
    #[serde(default)]
    token_cap: Option<i64>,
    #[serde(default)]
    deliver_to_god: bool,
}

#[derive(Debug, Deserialize)]
struct ListOrdersQuery {
    limit: Option<usize>,
}

fn build_order_trace(order: &OrderRecord, all_tasks: &[Value]) -> Value {
    let tasks: Vec<&Value> = all_tasks
        .iter()
        .filter(|t| t.get("orderId").and_then(Value::as_str) == Some(order.id.as_str()))
        .collect();
    let done_count = tasks
        .iter()
        .filter(|t| t.get("status").and_then(Value::as_str) == Some("done"))
        .count();
    let blocked_count = tasks
        .iter()
        .filter(|t| t.get("status").and_then(Value::as_str) == Some("blocked"))
        .count();
    let open_qa_count: usize = tasks.iter().map(|t| md_hive::dag::open_human_qa_count(t)).sum();
    let mut artifacts = Vec::new();
    for t in &tasks {
        for art in md_hive::dag::extract_string_list(t, &["artifacts"]) {
            if !artifacts.contains(&art) {
                artifacts.push(art);
            }
        }
    }
    let derived_status = if !tasks.is_empty() && done_count == tasks.len() {
        "done"
    } else if open_qa_count > 0 || blocked_count > 0 {
        "waiting_human"
    } else if !tasks.is_empty() {
        "in_progress"
    } else {
        order.status.as_str()
    };
    json!({
        "id": order.id,
        "prompt": order.prompt,
        "source": order.source,
        "status": derived_status,
        "tokenCap": order.token_cap,
        "createdAt": order.created_at,
        "updatedAt": order.updated_at,
        "taskCount": tasks.len(),
        "doneCount": done_count,
        "openHumanQa": open_qa_count,
        "artifacts": artifacts,
        "tasks": tasks,
    })
}

async fn list_orders(
    State(state): State<AppState>,
    Query(q): Query<ListOrdersQuery>,
) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let orders = state
            .db
            .lock()
            .list_orders(q.limit.unwrap_or(25))
            .map_err(|e| ApiError::internal("db_error", e.to_string()))?;
        let tasks = state
            .hive
            .lock()
            .tasks()
            .get("tasks")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        let traces: Vec<Value> = orders.iter().map(|o| build_order_trace(o, &tasks)).collect();
        Ok(Json(json!({ "ok": true, "orders": traces })))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

async fn get_order(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let Some(order) = state
            .db
            .lock()
            .get_order(&id)
            .map_err(|e| ApiError::internal("db_error", e.to_string()))?
        else {
            return Err(ApiError {
                status: StatusCode::NOT_FOUND,
                code: "order_not_found",
                message: format!("Order `{id}` not found."),
                detail: None,
            });
        };
        let tasks = state
            .hive
            .lock()
            .tasks()
            .get("tasks")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        Ok(Json(json!({
            "ok": true,
            "order": build_order_trace(&order, &tasks),
        })))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

async fn create_order(
    State(state): State<AppState>,
    Json(req): Json<CreateOrderReq>,
) -> Result<Json<Value>, ApiError> {
    let prompt = req.prompt.trim().to_string();
    if prompt.is_empty() {
        return Err(ApiError::bad_request("empty_prompt", "Order prompt is required."));
    }
    tokio::task::spawn_blocking(move || {
        let id = format!("ord-{}", &uuid::Uuid::new_v4().simple().to_string()[..8]);
        let source = req.source.unwrap_or_else(|| "human".to_string());
        let cap = req.token_cap.unwrap_or(0).max(0);
        let order = state
            .db
            .lock()
            .create_order(&id, &prompt, &source, cap, now_ms() as i64)
            .map_err(|e| ApiError::internal("db_error", e.to_string()))?;
        if req.deliver_to_god {
            let _ = send_hive_message(
                &state,
                json!({
                    "to": "god",
                    "act": "request",
                    "work": id,
                    "subject": format!("[Order {id}]"),
                    "body": format!("{prompt}\n\n(Track all tasks under `--order {id}` using `md-hive dispatch`.)"),
                }),
                &source,
            );
        }
        Ok(Json(json!({ "ok": true, "order": order })))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/hive/dispatch", post(post_dispatch))
        .route("/api/v1/hive/ask", post(post_ask))
        .route("/api/v1/hive/complete", post(post_complete))
        .route("/api/v1/hive/inbox/drain", post(post_inbox_drain))
        .route("/api/v1/hive/orders", get(list_orders).post(create_order))
        .route("/api/v1/hive/orders/{id}", get(get_order))
}

fn cli_broker_token() -> Option<String> {
    if let Ok(tok) = std::env::var("MD_BROKER_TOKEN")
        && !tok.trim().is_empty()
    {
        return Some(tok.trim().to_string());
    }
    let agent_dir = std::env::var("AGENT_DIR").ok()?;
    let raw = std::fs::read_to_string(PathBuf::from(agent_dir).join(".broker")).ok()?;
    let val: Value = serde_json::from_str(&raw).ok()?;
    val.get("token").and_then(Value::as_str).map(ToString::to_string)
}

fn flag_values(args: &[String], flag: &str) -> Vec<String> {
    let mut out = Vec::new();
    let mut i = 0;
    while i < args.len() {
        if args[i] == flag
            && let Some(val) = args.get(i + 1)
        {
            out.push(val.clone());
            i += 2;
            continue;
        }
        if let Some(rest) = args[i].strip_prefix(&format!("{flag}=")) {
            out.push(rest.to_string());
        }
        i += 1;
    }
    out
}

fn flag_one(args: &[String], flag: &str) -> Option<String> {
    flag_values(args, flag).into_iter().next()
}

fn has_flag(args: &[String], flag: &str) -> bool {
    args.iter().any(|a| a == flag)
}

/// CLI entrypoint for `md-server hive <dispatch|ask|complete|inbox|orders>`.
pub async fn cli_command(args: Vec<String>) -> anyhow::Result<()> {
    let sub = args.first().map(String::as_str).unwrap_or("help");
    let rest = if args.len() > 1 { &args[1..] } else { &[] };
    let base = std::env::var("MD_SERVER_URL")
        .ok()
        .filter(|s| !s.trim().is_empty())
        .unwrap_or_else(|| "http://127.0.0.1:3110".to_string());
    let base = base.trim_end_matches('/');
    let token = cli_broker_token();
    let client = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(15))
        .build()?;

    let send_json = |method: reqwest::Method, url: String, body: Option<Value>| {
        let mut req = client.request(method, url);
        if let Some(ref tok) = token {
            req = req.header("Authorization", format!("Bearer {tok}"));
        }
        if let Some(b) = body {
            req = req.json(&b);
        }
        req
    };

    let response = match sub {
        "dispatch" => {
            let payload = json!({
                "taskId": flag_one(rest, "--task"),
                "to": flag_one(rest, "--to").unwrap_or_default(),
                "title": flag_one(rest, "--title").unwrap_or_default(),
                "body": flag_one(rest, "--body").unwrap_or_default(),
                "orderId": flag_one(rest, "--order"),
                "cwd": flag_one(rest, "--cwd"),
                "dependsOn": flag_values(rest, "--depends-on"),
                "requiresMcp": flag_values(rest, "--requires-mcp"),
                "expectedArtifacts": flag_values(rest, "--artifact"),
                "force": has_flag(rest, "--force"),
            });
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/dispatch"), Some(payload))
                .send()
                .await?
        }
        "ask" => {
            let options: Vec<Value> = flag_values(rest, "--option")
                .into_iter()
                .map(|raw| {
                    if let Some((lbl, det)) = raw.split_once(':') {
                        json!({ "label": lbl.trim(), "detail": det.trim() })
                    } else {
                        json!({ "label": raw.trim() })
                    }
                })
                .collect();
            let payload = json!({
                "taskId": flag_one(rest, "--task").unwrap_or_default(),
                "question": flag_one(rest, "--question").unwrap_or_default(),
                "options": options,
            });
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/ask"), Some(payload))
                .send()
                .await?
        }
        "complete" => {
            let payload = json!({
                "taskId": flag_one(rest, "--task").unwrap_or_default(),
                "summary": flag_one(rest, "--summary").unwrap_or_default(),
                "artifacts": flag_values(rest, "--artifact"),
                "skipVerify": has_flag(rest, "--skip-verify"),
            });
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/complete"), Some(payload))
                .send()
                .await?
        }
        "inbox" => {
            let payload = json!({
                "agentId": flag_one(rest, "--agent"),
                "ack": has_flag(rest, "--ack"),
            });
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/inbox/drain"), Some(payload))
                .send()
                .await?
        }
        "orders" => {
            let url = if let Some(id) = rest.first().filter(|s| !s.starts_with('-')) {
                format!("{base}/api/v1/hive/orders/{id}")
            } else {
                format!("{base}/api/v1/hive/orders")
            };
            send_json(reqwest::Method::GET, url, None).send().await?
        }
        _ => {
            println!(
                "Usage: md-hive <dispatch|ask|complete|inbox|orders> [options]\n\
                 - dispatch --to <agent> --title <text> [--task <id>] [--order <ord>] [--cwd <dir>] [--depends-on <id>] [--requires-mcp <id>] [--artifact <path>] [--body <text>]\n\
                 - ask      --task <id> --question <text> [--option \"Label:detail\"]\n\
                 - complete --task <id> --summary <text> [--artifact <path>]\n\
                 - inbox    [--ack]\n\
                 - orders   [order-id]"
            );
            return Ok(());
        }
    };

    let status = response.status();
    let text = response.text().await?;
    println!("{text}");
    if !status.is_success() {
        anyhow::bail!("md-hive {sub} failed with HTTP {}", status.as_u16());
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::Request;
    use tower::ServiceExt;

    #[tokio::test]
    async fn atomic_dispatch_verify_complete_and_zero_token_dag_auto_dispatch_work() {
        let root = std::env::temp_dir().join(format!("md-orch-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(root.join("hive/projects/demo")).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();
        state
            .hive
            .lock()
            .sync_roster(
                &[
                    json!({ "id": "god", "isGod": true, "name": "Altan" }),
                    json!({ "id": "coder", "name": "Coder" }),
                    json!({ "id": "qa", "name": "QA" }),
                ],
                &[],
            )
            .unwrap();

        let god_tok = state.broker.lock().grant_capability("god", vec![], true);
        let coder_tok = state.broker.lock().grant_capability("coder", vec![], true);
        let app = router().with_state(state.clone());

        // 1. Create durable order
        let ord_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/orders")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"prompt":"Build demo report"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(ord_res.status(), StatusCode::OK);
        let ord_body: Value = serde_json::from_slice(
            &axum::body::to_bytes(ord_res.into_body(), 16384).await.unwrap(),
        )
        .unwrap();
        let order_id = ord_body["order"]["id"].as_str().unwrap().to_string();

        // 2. God dispatches T-1 to coder (with expectedArtifact) and T-2 to qa depending on T-1
        let d1 = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/dispatch")
                    .header("content-type", "application/json")
                    .header("authorization", format!("Bearer {god_tok}"))
                    .body(Body::from(
                        json!({
                            "taskId": "T-1",
                            "to": "coder",
                            "title": "Write report",
                            "orderId": order_id,
                            "expectedArtifacts": ["hive/projects/demo/report.md"]
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(d1.status(), StatusCode::OK);

        let d2 = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/dispatch")
                    .header("content-type", "application/json")
                    .header("authorization", format!("Bearer {god_tok}"))
                    .body(Body::from(
                        json!({
                            "taskId": "T-2",
                            "to": "qa",
                            "title": "Review report",
                            "orderId": order_id,
                            "dependsOn": ["T-1"]
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(d2.status(), StatusCode::OK);
        let d2_body: Value = serde_json::from_slice(
            &axum::body::to_bytes(d2.into_body(), 16384).await.unwrap(),
        )
        .unwrap();
        assert_eq!(d2_body["deferred"], true, "T-2 must defer while T-1 is not done");

        // board.md was auto-generated with both tasks
        let board = state.hive.lock().board();
        assert!(board.contains("T-1") && board.contains("T-2"));

        // 3. Coder drains inbox atomically with ack=true
        let drain = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/inbox/drain")
                    .header("content-type", "application/json")
                    .header("authorization", format!("Bearer {coder_tok}"))
                    .body(Body::from(r#"{"ack":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(drain.status(), StatusCode::OK);
        let drain_body: Value = serde_json::from_slice(
            &axum::body::to_bytes(drain.into_body(), 16384).await.unwrap(),
        )
        .unwrap();
        assert_eq!(drain_body["count"], 1);
        assert!(state.hive.lock().inbox("coder").is_empty());

        // 4. Coder tries to complete T-1 BEFORE creating artifact -> 422 rejected!
        let fail_complete = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/complete")
                    .header("content-type", "application/json")
                    .header("authorization", format!("Bearer {coder_tok}"))
                    .body(Body::from(r#"{"taskId":"T-1","summary":"Done"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(fail_complete.status(), StatusCode::UNPROCESSABLE_ENTITY);

        // 5. Coder writes artifact and completes T-1 -> 200 OK AND T-2 auto-dispatches to qa!
        std::fs::write(root.join("hive/projects/demo/report.md"), "# Report\nVerified.\n").unwrap();
        let ok_complete = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/complete")
                    .header("content-type", "application/json")
                    .header("authorization", format!("Bearer {coder_tok}"))
                    .body(Body::from(r#"{"taskId":"T-1","summary":"Report written"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(ok_complete.status(), StatusCode::OK);
        let ok_body: Value = serde_json::from_slice(
            &axum::body::to_bytes(ok_complete.into_body(), 16384).await.unwrap(),
        )
        .unwrap();
        assert_eq!(ok_body["autoDispatched"], json!(["T-2"]));
        assert!(
            !state.hive.lock().inbox("qa").is_empty(),
            "zero-token DAG auto-dispatch must deliver handoff mail to qa"
        );

        // 6. Order Trace reports 1/2 done + verified artifact
        let trace_res = app
            .oneshot(
                Request::builder()
                    .method("GET")
                    .uri(format!("/api/v1/hive/orders/{order_id}"))
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(trace_res.status(), StatusCode::OK);
        let trace_body: Value = serde_json::from_slice(
            &axum::body::to_bytes(trace_res.into_body(), 16384).await.unwrap(),
        )
        .unwrap();
        assert_eq!(trace_body["order"]["doneCount"], 1);
        assert_eq!(trace_body["order"]["taskCount"], 2);
        assert_eq!(trace_body["order"]["status"], "in_progress");
        assert_eq!(
            trace_body["order"]["artifacts"][0],
            "hive/projects/demo/report.md"
        );

        let _ = std::fs::remove_dir_all(&root);
    }
}
