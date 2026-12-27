use crate::state::AppState;
use crate::worker_lifecycle::{
    finish_worker_record, normalize_history_worktree, prune_exited_workers, worker_tokens_used,
};
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    routing::{get, patch, post},
};
use md_core::config::expand_tilde;
use md_hive::manager::{AnswerQaError, AnsweredQaOutcome, QaResolution, QaSelector};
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
    id: Option<String>,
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
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        Json(state.hive.lock().registry())
    })
    .await
}

async fn hive_patch_field(
    state: AppState,
    key: &'static str,
    req: PatchFieldReq,
) -> Result<Json<Value>, StatusCode> {
    tokio::task::spawn_blocking(move || {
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
        if ok {
            state.emit("hive:registryChanged", Value::Null);
        }
        Ok(Json(serde_json::json!({ "ok": ok })))
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
}

async fn hive_patch_role(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    hive_patch_field(s, "role", r).await
}

async fn hive_patch_goal(State(s): State<AppState>, Json(r): Json<PatchFieldReq>) -> Result<Json<Value>, StatusCode> {
    hive_patch_field(s, "goal", r).await
}

async fn hive_rename_agent(
    State(state): State<AppState>,
    Json(r): Json<PatchFieldReq>,
) -> Result<Json<Value>, StatusCode> {
    tokio::task::spawn_blocking(move || {
        let Some(new_name) = r
            .value
            .as_str()
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToString::to_string)
        else {
            return Ok(Json(serde_json::json!({
                "ok": false,
                "error": "Agent name cannot be empty"
            })));
        };

        state.sync_hive_home();
        let reg_ok = state
            .hive
            .lock()
            .patch_agent_field(&r.id, "name", Some(Value::String(new_name.clone())))
            .map_err(|_| StatusCode::CONFLICT)?;

        let mut roster_ok = false;
        if let Some(home) = state.harness_home() {
            let mut store = state.roster.lock();
            if let Some(mut snap) = store.read(Some(&home)) {
                for list in [&mut snap.agents, &mut snap.archived, &mut snap.restorable] {
                    for item in list.iter_mut() {
                        if item.get("id").and_then(Value::as_str) == Some(r.id.as_str())
                            && let Some(obj) = item.as_object_mut()
                        {
                            obj.insert("name".to_string(), Value::String(new_name.clone()));
                            roster_ok = true;
                        }
                    }
                }
                if roster_ok {
                    let _ = store.write(Some(&home), &snap);
                }
            }
        }

        let ok = reg_ok || roster_ok;
        if ok {
            state.emit("hive:registryChanged", Value::Null);
            crate::hive_bootstrap::sync_fleet_json(&state);
            Ok(Json(serde_json::json!({ "ok": true, "name": new_name })))
        } else {
            Ok(Json(serde_json::json!({
                "ok": false,
                "error": "Agent not found"
            })))
        }
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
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
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        Json(serde_json::json!({ "board": state.hive.lock().board() }))
    })
    .await
}

#[derive(Deserialize)]
struct TaskQuery {
    since: Option<String>,
}

async fn hive_tasks(
    State(state): State<AppState>,
    Query(q): Query<TaskQuery>,
) -> Result<Json<Value>, crate::error::ApiError> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        state.hive.lock().browser_tasks(q.since.as_deref()).map(Json)
    })
    .await
    .map_err(|e| crate::error::ApiError::internal("join_error", e.to_string()))?
    .ok_or_else(|| crate::error::ApiError::internal("task_read", "Task ledger unavailable"))
}

async fn hive_tasks_archive(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        Json(state.hive.lock().tasks_archive())
    })
    .await
}

/// Report the MCP servers the office will configure for this launch.
pub(crate) fn dispatch_mcp_ids(
    state: &AppState,
    agent_id: &str,
    accepted_template_parts: &[String],
) -> std::collections::HashSet<String> {
    dispatch_mcp_ids_with_clone(state, agent_id, None, accepted_template_parts)
}

/// Same as `dispatch_mcp_ids`, also inheriting configured MCP overrides from `clone_of` when set.
pub(crate) fn dispatch_mcp_ids_with_clone(
    state: &AppState,
    agent_id: &str,
    clone_of: Option<&str>,
    accepted_template_parts: &[String],
) -> std::collections::HashSet<String> {
    if agent_id == "god" {
        return Default::default();
    }
    let mut extra = state.config.lock().read().extra;
    if let Some(src_id) = clone_of.filter(|id| !id.is_empty() && *id != agent_id) {
        if let Some(src_mcp) = extra
            .get("agentMcp")
            .and_then(Value::as_object)
            .and_then(|m| m.get(src_id))
            .cloned()
        {
            let mut agents = extra
                .get("agentMcp")
                .and_then(Value::as_object)
                .cloned()
                .unwrap_or_default();
            agents.entry(agent_id.to_owned()).or_insert(src_mcp);
            extra.insert("agentMcp".into(), Value::Object(agents));
        }
        if let Some(src_custom) = extra
            .get("agentCustomMcp")
            .and_then(Value::as_object)
            .and_then(|m| m.get(src_id))
            .cloned()
        {
            let mut custom_agents = extra
                .get("agentCustomMcp")
                .and_then(Value::as_object)
                .cloned()
                .unwrap_or_default();
            custom_agents.entry(agent_id.to_owned()).or_insert(src_custom);
            extra.insert("agentCustomMcp".into(), Value::Object(custom_agents));
        }
    }
    // Preview the template's built-in MCP selections in memory. The resolver
    // discards unknown entries, just as the actual template application does.
    if !accepted_template_parts.is_empty() {
        let mut agents = extra.get("agentMcp").and_then(Value::as_object).cloned().unwrap_or_default();
        let mut agent = agents.get(agent_id).and_then(Value::as_object).cloned().unwrap_or_default();
        for part in accepted_template_parts {
            if let Some(name) = part.strip_prefix("mcp:catalog:") {
                agent.insert(name.to_owned(), Value::Bool(true));
            } else if let Some(name) = part.strip_prefix("mcp:off:") {
                agent.insert(name.to_owned(), Value::Bool(false));
            }
        }
        agents.insert(agent_id.to_owned(), Value::Object(agent));
        extra.insert("agentMcp".into(), Value::Object(agents));
    }
    crate::provider_bridges::resolve_agent_mcp_servers(&extra, agent_id, "", &Default::default())
        .into_iter()
        .map(|server| server.id)
        .collect()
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
    if let Some(fields) = task.as_object() { crate::routes_hive_orchestration::check_managed_fields(fields,None)?; }
    if ["projectFiles", "projectFileAccess"].iter().any(|field| task.get(*field).is_some()) {
        return Err(crate::error::ApiError::bad_request("acp_grant_required", "Approve project files through direct dispatch."));
    }
    if crate::task_stop::TASK_STOP_FIELDS.iter().any(|field| task.get(*field).is_some()) {
        return Err(crate::error::ApiError::bad_request("invalid_task_control", "Use task controls to stop or resume a task."));
    }
    let all_tasks = state.hive.lock().tasks()["tasks"].as_array().cloned().unwrap_or_default();

    let deps = md_hive::dag::dependency_ids(&task);
    if let Some(tid) = task.get("id").and_then(Value::as_str)
        && md_hive::dag::has_dependency_cycle(tid, &deps, &all_tasks)
    {
        return Err(crate::error::ApiError::unprocessable(
            "dag_cycle",
            format!("Circular dependency detected involving task `{tid}`."),
        ));
    }
    let force = task.get("force").and_then(Value::as_bool).unwrap_or(false);
    if task["status"] == "done" {
        ensure_task_artifacts(&state, &task)?;
    }
    if task["status"] == "doing" {
        let assignee = task["assignee"].as_str().unwrap_or("");
        crate::routes_hive_orchestration::check_dispatch_capabilities(&state, &task, assignee)?;
    }
    if (!force || md_hive::dag::has_approval_gate(&task)) && task["status"] == "doing" {
        let unmerged = preserved_unmerged_keys(&state);
        let assignee = task.get("assignee").and_then(Value::as_str).unwrap_or("");
        let avail_mcp = dispatch_mcp_ids(&state, assignee, &[]);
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
    if ok {
        emit_tasks_changed(&state);
    }
    Ok(Json(serde_json::json!({ "ok": ok })))
}

fn ensure_task_artifacts(state: &AppState, task: &Value) -> Result<(), crate::error::ApiError> {
    let home = state.harness_home();
    let invalid = crate::routes_hive_orchestration::invalid_task_artifacts(home.as_deref(), task);
    if invalid.is_empty() {
        return Ok(());
    }
    Err(crate::error::ApiError::unprocessable(
        "artifact_verification_failed",
        format!("Expected valid, nonempty deliverable files: {}", invalid.join(", ")),
    ))
}

pub(crate) fn emit_tasks_changed(state: &AppState) {
    state.emit("hive:tasksChanged", serde_json::Value::Null);
}

pub(crate) fn resolve_task_question(
    state: &AppState,
    id: &str,
    selector: QaSelector<'_>,
    resolution: QaResolution<'_>,
    resolved_by: &str,
) -> Result<(AnsweredQaOutcome, bool), AnswerQaError> {
    let action = match resolution {
        QaResolution::Answer { .. } => "answer",
        QaResolution::Dismiss { .. } => "dismiss",
    };
    state.sync_hive_home();
    let outcome =
        state
            .hive
            .lock()
            .resolve_human_qa(id, selector, resolution, resolved_by, now_ms())?;
    let agent_id = outcome.answered_entry.get("from").and_then(Value::as_str)
        .or(outcome.assignee.as_deref()).unwrap_or("");
    tracing::info!(
        event = "task_question_resolved",
        task_id = %outcome.task_id,
        %agent_id,
        action,
        remaining = outcome.now_open_qa,
        "Office question resolved",
    );
    let resumed = if outcome.now_open_qa == 0 {
        notify_human_qa_resolved(
            state,
            &outcome.task_id,
            Some(&outcome.answered_entry),
            outcome.assignee.as_deref(),
        )
    } else {
        state.fleet_sync.notify_dirty(state, true);
        false
    };
    emit_tasks_changed(state);
    Ok((outcome, resumed))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct ResolveQuestionReq {
    question: String,
    asked_at: Option<String>,
    #[serde(default)]
    nth: usize,
    resolution: QuestionAction,
}

#[derive(Deserialize)]
#[serde(tag = "action", rename_all = "camelCase")]
enum QuestionAction {
    Answer {
        text: String,
        #[serde(default)]
        chosen: Vec<usize>,
    },
    Dismiss {
        reason: Option<String>,
    },
}

async fn hive_resolve_question(
    Path(id): Path<String>,
    State(state): State<AppState>,
    Json(req): Json<ResolveQuestionReq>,
) -> Result<Json<Value>, crate::error::ApiError> {
    use crate::error::ApiError;
    tokio::task::spawn_blocking(move || {
        let resolution = match &req.resolution {
            QuestionAction::Answer { text, chosen }
                if !text.trim().is_empty() && chosen.len() <= 64 =>
            {
                QaResolution::Answer {
                    text: text.trim(),
                    chosen,
                }
            }
            QuestionAction::Dismiss { reason } => QaResolution::Dismiss {
                reason: reason
                    .as_deref()
                    .map(str::trim)
                    .filter(|value| !value.is_empty()),
            },
            QuestionAction::Answer { .. } => {
                return Err(ApiError::bad_request(
                    "invalid_answer",
                    "Provide an answer to the question.",
                ));
            }
        };
        let selector = QaSelector::Matching {
            question: &req.question,
            asked_at: req.asked_at.as_deref(),
            nth: req.nth,
        };
        match resolve_task_question(&state, &id, selector, resolution, "human") {
            Ok((outcome, resumed)) => Ok(Json(serde_json::json!({
                "ok": true,
                "remaining": outcome.now_open_qa,
                "resumed": resumed,
            }))),
            Err(AnswerQaError::TaskNotFound | AnswerQaError::NoMatchingOpenQuestion) => {
                Ok(Json(serde_json::json!({ "ok": false, "error": "gone" })))
            }
            Err(AnswerQaError::Storage(err)) => Err(ApiError::internal("task_storage_error", err)),
        }
    })
    .await
    .map_err(|err| ApiError::internal("resolve_question_failed", err.to_string()))?
}

fn format_answered_qa_summary(entry: &Value) -> Option<String> {
    let q = entry.get("q").and_then(Value::as_str).map(str::trim).filter(|s| !s.is_empty());
    let a = entry.get("a").and_then(Value::as_str).map(str::trim).filter(|s| !s.is_empty());
    let dismissed = entry.get("dismissedAt").and_then(Value::as_str).filter(|s| !s.trim().is_empty());
    if a.is_none() && dismissed.is_none() {
        return None;
    }
    let mut lines = Vec::new();
    if let Some(q_text) = q {
        lines.push(format!("Q: {q_text}"));
    }
    if let Some(chosen) = entry.get("chosen").and_then(Value::as_array) {
        let options = entry.get("options").and_then(Value::as_array);
        let picked: Vec<String> = chosen
            .iter()
            .filter_map(|idx| idx.as_u64())
            .map(|i| {
                let lbl = options
                    .and_then(|opts| opts.get(i as usize))
                    .and_then(|o| o.get("label"))
                    .and_then(Value::as_str)
                    .map(str::trim)
                    .unwrap_or("");
                if lbl.is_empty() {
                    format!("#{i}")
                } else {
                    format!("#{i} {lbl:?}")
                }
            })
            .collect();
        if !picked.is_empty() {
            lines.push(format!("CHOSE: {}", picked.join(", ")));
        }
    }
    if let Some(ans) = a {
        lines.push(format!("A: {ans}"));
    } else if let Some(ts) = dismissed {
        if let Some(reason) = entry
            .get("dismissReason")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
        {
            lines.push(format!("Declined: {reason} (dismissed at {ts})."));
        } else {
            lines.push(format!("Dismissed at {ts}."));
        }
    }
    lines.push("The answer is also recorded in the card's humanQA.".to_string());
    Some(lines.join("\n"))
}

pub(crate) fn notify_human_qa_resolved(
    state: &AppState,
    id: &str,
    answered_entry: Option<&Value>,
    raw_assignee: Option<&str>,
) -> bool {
    let is_routable = |who: &str| {
        let trimmed = who.trim();
        !trimmed.is_empty() && !trimmed.eq_ignore_ascii_case("human")
    };
    let registry = state.hive.lock().registry();
    let assignee = raw_assignee
        .map(str::trim)
        .filter(|s| is_routable(s))
        .map(|who| crate::resident_identity::question_recipient(&registry, who));
    let asker = answered_entry
        .and_then(|entry| entry.get("from"))
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| is_routable(s))
        .map(|who| crate::resident_identity::question_recipient(&registry, who));
    let mut recover_targets = Vec::new();
    if let Some(ref who) = asker {
        recover_targets.push(who.clone());
    }
    if let Some(ref who) = assignee
        && !recover_targets.contains(who)
    {
        recover_targets.push(who.clone());
    }
    let can_wake = {
        let ledger = state.hive.lock().tasks();
        let tasks = ledger.get("tasks").and_then(Value::as_array);
        if tasks.is_some_and(|tasks| tasks.iter().any(|task| task["id"] == id && md_hive::dag::task_is_stopped(task))) {
            return false;
        }
        let mut eligible = Vec::new();
        let mut sup = state.supervisor.lock();
        let ts = now_ms();
        for who in recover_targets {
            let still_waiting = tasks.is_some_and(|tasks| {
                tasks.iter().any(|task| md_hive::dag::has_pending_question(task, &who))
            });
            if !still_waiting && sup.task_question_may_wake(&who) {
                sup.clear_task_question_wait(&who, ts);
                eligible.push(who);
            }
        }
        eligible
    };
    // Prefer the agent who asked the question (fallback to assignee if routable).
    // Never wake "human" when a card is assigned to "human".
    let task_title = {
        let ledger = state.hive.lock().tasks();
        ledger
            .get("tasks")
            .and_then(Value::as_array)
            .and_then(|tasks| tasks.iter().find(|t| t["id"].as_str() == Some(id)))
            .and_then(|t| t["title"].as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToString::to_string)
    };
    let human_label = task_title
        .or_else(|| {
            answered_entry
                .and_then(|e| e.get("q"))
                .and_then(Value::as_str)
                .and_then(|q| q.lines().next())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
        })
        .unwrap_or_else(|| id.to_string());
    let mut resumed = false;
    if let Some(target) = asker.or(assignee) {
        let answer_detail = answered_entry
            .and_then(format_answered_qa_summary)
            .unwrap_or_else(|| format!("Your question \"{human_label}\" was answered."));
        let _ = state.hive.lock().send_message(
            serde_json::json!({
                "to": target,
                "act": "inform",
                "subject": format!("Answer: {human_label}"),
                "body": answer_detail,
            }),
            "human",
        );
        if can_wake.contains(&target) {
            deliver_or_enqueue_inner(
                state,
                &target,
                format!("Reply received on \"{human_label}\" ({id}). Check your inbox and continue."),
                None,
                true,
            );
            resumed = true;
        }
    }
    state.fleet_sync.notify_dirty(state, true);
    resumed
}

pub(crate) async fn hive_patch_task(
    Path(id): Path<String>,
    State(state): State<AppState>,
    Json(mut patch): Json<Map<String, Value>>,
) -> Result<Json<Value>, crate::error::ApiError> {
    tokio::task::spawn_blocking(move || hive_patch_task_sync(id, state, &mut patch))
        .await
        .map_err(|e| crate::error::ApiError::internal("join_error", e.to_string()))?
}

fn hive_patch_task_sync(
    id: String,
    state: AppState,
    patch: &mut Map<String, Value>,
) -> Result<Json<Value>, crate::error::ApiError> {
    state.sync_hive_home();
    if ["projectFiles", "projectFileAccess"].iter().any(|field| patch.contains_key(*field)) {
        return Err(crate::error::ApiError::bad_request("acp_grant_required", "Approve project files through direct dispatch."));
    }
    let force = patch
        .remove("force")
        .and_then(|v| v.as_bool())
        .unwrap_or(false);

    let all_tasks = state.hive.lock().tasks()["tasks"].as_array().cloned().unwrap_or_default();
    let existing = all_tasks
        .iter()
        .find(|t| t.get("id").and_then(Value::as_str) == Some(id.as_str()))
        .cloned();

    crate::routes_hive_orchestration::check_managed_fields(patch,existing.as_ref())?;
    if crate::task_stop::TASK_STOP_FIELDS.iter().any(|field| patch.contains_key(*field)) {
        return Err(crate::error::ApiError::bad_request("invalid_task_control", "Use task controls to stop or resume a task."));
    }
    let stopped = existing.as_ref().is_some_and(md_hive::dag::task_is_stopped);
    if stopped && ["status", "assignee", "pendingHandoff", "awaitingDependencies"].iter().any(|key| {
        patch.get(*key).is_some_and(|value| existing.as_ref().is_some_and(|task| &task[*key] != value))
    }) {
        return Err(crate::error::ApiError::conflict("task_stopped", "Resume the task before changing its status or assignment."));
    }
    let reopening = existing.as_ref().is_some_and(|task| task["status"] == "done")
        && patch.get("status").is_some_and(|status| status != "done");
    if reopening || ["expectedArtifacts","artifacts","cwd","requiresCapabilities","requiresMcp","assignee","completedBy","completedAt"].iter().any(|key|
        patch.get(*key).is_some_and(|v|existing.as_ref().is_some_and(|card| &card[*key]!=v))) {
        patch.insert("artifactVerification".into(), Value::Null);
        patch.insert("projectPreference".into(), Value::Null);
        patch.insert("approvedAt".into(), Value::Null);
        patch.insert("approvalAfter".into(), Value::Null);
    }
    if existing.as_ref().is_some_and(|task| task.get("brandKitWrites").is_some()
        && (reopening || patch.get("assignee").is_some_and(|assignee| *assignee != task["assignee"])))
    {
        patch.insert("brandKitWrites".into(), Value::Null);
    }
    let mut merged_candidate = existing.clone().unwrap_or_else(|| serde_json::json!({ "id": id }));
    if let Some(obj) = merged_candidate.as_object_mut() {
        for (k, v) in &*patch {
            if k != "id" {
                obj.insert(k.clone(), v.clone());
            }
        }
    }

    let deps = md_hive::dag::dependency_ids(&merged_candidate);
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

    if !stopped && had_open_qa && now_open_qa == 0 && !patch.contains_key("status")
        && existing.as_ref().is_some_and(|task| task["status"] == "blocked")
    {
        let status = if md_hive::dag::resolved_question_card(&merged_candidate) { "done" } else { "todo" };
        patch.insert("status".into(), serde_json::json!(status));
        merged_candidate["status"] = serde_json::json!(status);
    }

    if merged_candidate["status"] == "doing" {
        let assignee = merged_candidate["assignee"].as_str().unwrap_or("");
        crate::routes_hive_orchestration::check_dispatch_capabilities(&state, &merged_candidate, assignee)?;
    }
    if (!force || md_hive::dag::has_approval_gate(&merged_candidate))
        && merged_candidate.get("status").and_then(Value::as_str) == Some("doing")
    {
        let unmerged = preserved_unmerged_keys(&state);
        let assignee = merged_candidate.get("assignee").and_then(Value::as_str).unwrap_or("");
        let avail_mcp = dispatch_mcp_ids(&state, assignee, &[]);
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

    if merged_candidate["status"] == "done"
        && (existing.as_ref().is_none_or(|task| task["status"] != "done")
            || ["expectedArtifacts", "artifacts", "cwd"].iter().any(|key| patch.contains_key(*key)))
    {
        ensure_task_artifacts(&state, &merged_candidate)?;
    }

    let ok = state.hive.lock().patch_task_if_current(&id, existing.as_ref(), patch)?;
    if !ok && existing.is_some() {
        return Err(crate::error::ApiError::conflict("task_changed", "Task changed while editing. Refresh the card."));
    }

    if ok {
        emit_tasks_changed(&state);
        let qa_entries = merged_candidate
            .get("humanQA")
            .and_then(Value::as_array);
        let prev_qa_entries = existing
            .as_ref()
            .and_then(|t| t.get("humanQA"))
            .and_then(Value::as_array);
        let is_routable = |id: &str| {
            let trimmed = id.trim();
            !trimmed.is_empty() && !trimmed.eq_ignore_ascii_case("human")
        };
        let assignee = merged_candidate
            .get("assignee")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| is_routable(s))
            .map(ToString::to_string);
        let qa_from = |entry: &Value| {
            entry
                .get("from")
                .and_then(Value::as_str)
                .map(str::trim)
                .filter(|s| is_routable(s))
                .map(ToString::to_string)
        };
        let prev_open_qa = prev_qa_entries
            .map(|arr| {
                arr.iter()
                    .filter(|item| md_hive::dag::qa_entry_is_open(item))
                    .count()
            })
            .unwrap_or(0);
        if !had_open_qa && now_open_qa > 0 {
            let open_entry = qa_entries.and_then(|arr| {
                arr.iter()
                    .rev()
                    .find(|item| md_hive::dag::qa_entry_is_open(item))
            });
            if let Some(target) = open_entry.and_then(qa_from).or_else(|| assignee.clone()) {
                let q = open_entry
                    .and_then(|item| item.get("q"))
                    .and_then(Value::as_str)
                    .unwrap_or("Awaiting human answer");
                state
                    .supervisor
                    .lock()
                    .note_waiting_human(&target, q, now_ms());
                state.fleet_sync.notify_dirty(&state, true);
                crate::blockers::dispatch_ask_me_webhook(&state);
            }
        } else if patch.contains_key("humanQA")
            && md_hive::dag::task_accepts_human_qa(&merged_candidate)
            && now_open_qa < prev_open_qa
        {
            let answered_entry = qa_entries.and_then(|arr| {
                arr.iter()
                    .enumerate()
                    .rev()
                    .find(|(idx, item)| {
                        !md_hive::dag::qa_entry_is_open(item)
                            && prev_qa_entries
                                .and_then(|prev| prev.get(*idx))
                                .is_some_and(md_hive::dag::qa_entry_is_open)
                    })
                    .map(|(_, item)| item)
                    .or_else(|| arr.last())
            });
            notify_human_qa_resolved(
                &state,
                &id,
                answered_entry,
                merged_candidate.get("assignee").and_then(Value::as_str),
            );
        }
    }

    Ok(Json(serde_json::json!({ "ok": ok })))
}

async fn hive_delete_task(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> Result<Json<Value>, StatusCode> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let ok = {
            let mut hive = state.hive.lock();
            if hive.tasks()["tasks"].as_array().into_iter().flatten()
                .any(|task| task["id"] == id && task["stopPending"] == true)
            {
                return Err(StatusCode::CONFLICT);
            }
            hive.delete_task(&id).map_err(|_| StatusCode::CONFLICT)?
        };
        if ok {
            emit_tasks_changed(&state);
        }
        Ok(Json(serde_json::json!({ "ok": ok })))
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
}

async fn hive_log(State(state): State<AppState>, Query(q): Query<LogQuery>) -> Json<Vec<Value>> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        Json(state.hive.lock().log_tail(q.n.unwrap_or(200)))
    })
    .await
    .unwrap_or_else(|_| Json(Vec::new()))
}

async fn hive_inbox(Path(id): Path<String>, State(state): State<AppState>) -> Json<Vec<Value>> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        Json(messages_for_browser(state.hive.lock().inbox(&id)))
    })
    .await
    .unwrap_or_else(|_| Json(Vec::new()))
}

async fn hive_send(
    State(state): State<AppState>,
    Json(req): Json<HiveSendReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let from = req.from.as_deref().unwrap_or("human");
        match send_hive_message(&state, req.msg, from) {
            Ok(saved) => Json(serde_json::json!({ "ok": true, "message": saved })),
            Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
        }
    })
    .await
}

pub(crate) fn send_hive_message(
    state: &AppState, message: Value, from: &str,
) -> Result<Value, md_core::CoreError> {
    state.sync_hive_home();
    let (saved, delivered) = state.hive.lock().save_message(message, from)?;
    if delivered {
        publish_saved_message(state, &saved, from);
    }
    Ok(saved)
}

pub(crate) fn publish_saved_message(state: &AppState, saved: &Value, from: &str) {
    state.emit("hive:message", saved.clone());
    crate::hive_poller::escalate_human_ask_from_message(state, saved);
    let act = saved.get("act").and_then(|v| v.as_str()).unwrap_or("inform");
    let subject = saved.get("subject").and_then(|v| v.as_str()).unwrap_or("");
    let body = saved.get("body").and_then(|v| v.as_str()).unwrap_or("");
    let to_str = saved.get("to").and_then(|v| v.as_str()).unwrap_or("");
    let msg_id = saved.get("id").and_then(|v| v.as_str());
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
                if from == "human" {
                    crate::routes_hive_delivery::deliver_or_enqueue_human_message(
                        state,
                        tid,
                        text.clone(),
                        None,
                        msg_id,
                    );
                } else {
                    crate::routes_hive_delivery::deliver_or_enqueue_message(
                        state,
                        tid,
                        text.clone(),
                        None,
                        msg_id,
                    );
                }
            }
        }
    }
    state.fleet_sync.notify_dirty(state, false);
}

async fn hive_messages(
    State(state): State<AppState>,
    Query(q): Query<MessagesQuery>,
) -> Json<Vec<Value>> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let reader = state.hive.lock().mail_reader();
        let messages = reader.messages_matching(q.agent_id.as_deref(), q.id.as_deref(), q.limit.unwrap_or(100));
        Json(messages_for_browser(messages))
    })
    .await
    .unwrap_or_else(|_| Json(Vec::new()))
}

fn messages_for_browser(mut messages: Vec<Value>) -> Vec<Value> {
    for message in &mut messages {
        if let Some(ts) = message["ts"].as_i64()
            && let Some(time) = chrono::DateTime::from_timestamp_millis(ts)
            && let Some(fields) = message.as_object_mut()
        {
            fields.entry("created_at").or_insert_with(|| Value::String(time.to_rfc3339()));
        }
    }
    messages
}

async fn hive_search(State(state): State<AppState>, Query(q): Query<SearchQuery>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        let hits = state
            .hive
            .lock()
            .text_search(q.q.as_deref().unwrap_or(""));
        Json(serde_json::to_value(hits).unwrap_or(Value::Array(Vec::new())))
    })
    .await
}

async fn hive_context(Path(id): Path<String>, State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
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
                        None, m.as_deref().unwrap_or(""),
                    );
                    model = m;
                    ctx = Some(md_hive::hooks::ContextSnapshot {
                        agent_id: id.clone(),
                        tokens: tok,
                        limit,
                        ts: now_ms(),
                    });
                }
            }
        }
        if let Some(context) = &mut ctx
            && let Some(limit) = state.delivery.native.context_limit(&id, model.as_deref())
        {
            context.limit = limit;
        }
        Json(serde_json::json!({ "context": ctx, "model": model }))
    })
    .await
}

async fn hive_directory(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        let (reg, inbox_backlogs) = {
            let mut hive = state.hive.lock();
            let reg = hive.registry();
            let mut backlogs = std::collections::HashMap::new();
            if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
                for id in agents.keys() {
                    backlogs.insert(id.clone(), hive.inbox(id).len());
                }
            }
            (reg, backlogs)
        };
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
                let sleeping = md_hive::roster::is_sleeping(info);
                let pty_running = ptys.iter().any(|p| p.id == format!("pty-{id}"));
                let stopped = !pty_running && !sleeping;
                let inbox_backlog = inbox_backlogs.get(id).copied().unwrap_or(0);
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
    })
    .await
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
    let reader = state.hive.lock().mail_reader();
    tokio::task::spawn_blocking(move || Json(reader.human_mail_since(&since))).await
        .map_err(|e| (StatusCode::INTERNAL_SERVER_ERROR, e.to_string()))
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
    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    let ledger = state.hive.lock().tasks();
    let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    let live_records = state.workers.lock().clone();
    let live_ids: std::collections::HashSet<String> =
        live_records.iter().map(|w| w.worker_id.clone()).collect();
    let live: Vec<Value> = live_records
        .iter()
        .map(|w| {
            let pty_entry = ptys.iter().find(|p| p.id == w.pty_id);
            let idle_ms = pty_entry.map(|p| now.saturating_sub(p.last_output_at));
            let current_tokens = worker_tokens_used(&state, &w.worker_id, &w.cwd);
            let tokens_used = w.peak_tokens.max(current_tokens);
            if tokens_used > w.peak_tokens
                && let Some(rec) = state
                    .workers
                    .lock()
                    .iter_mut()
                    .find(|rec| rec.worker_id == w.worker_id)
            {
                rec.peak_tokens = rec.peak_tokens.max(tokens_used);
            }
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
            let (live_status, last_progress) = crate::worker_lifecycle::worker_activity(&state, w, tasks, now);
            serde_json::json!({
                "workerId": w.worker_id,
                "ptyId": w.pty_id,
                "name": w.name,
                "job": w.job,
                "provider": w.provider,
                "model": eff_model,
                "status": live_status,
                "cwd": w.cwd,
                "baseBranch": w.base_branch,
                "ageMs": now.saturating_sub(w.started_at),
                "idleMs": idle_ms,
                "lastProgressAt": last_progress,
                "tokensUsed": tokens_used,
                "tokenCap": w.token_cap,
                "hasSlack": w.has_slack,
                "releasing": w.releasing,
                "worktree": w.worktree, "effort": w.effort, "shortcut": w.shortcut_id, "maxToolCalls": w.max_tool_calls, "toolCallsUsed": w.tool_calls_used,
            })
        })
        .collect();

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
                let cwd = info.get("cwd").and_then(|v| v.as_str()).unwrap_or("");
                let base_branch = info
                    .get("baseBranch")
                    .and_then(|v| v.as_str())
                    .filter(|s| !s.trim().is_empty())
                    .unwrap_or("main");
                let preserved_at = info
                    .get("preservedAt")
                    .and_then(|v| v.as_u64())
                    .or_else(|| info.get("startedAt").and_then(|v| v.as_u64()))
                    .or_else(|| {
                        std::fs::metadata(cwd)
                            .ok()
                            .and_then(|m| m.modified().ok())
                            .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
                            .map(|d| d.as_millis() as u64)
                    })
                    .unwrap_or(now);
                preserved.push(serde_json::json!({
                    "workerId": aid,
                    "name": info.get("name").and_then(|v| v.as_str()).unwrap_or(aid),
                    "job": info.get("role").and_then(|v| v.as_str()).unwrap_or(""),
                    "cwd": cwd,
                    "wtPath": cwd,
                    "origCwd": cwd,
                    "baseBranch": base_branch,
                    "branch": info.get("branch").and_then(|v| v.as_str()).unwrap_or(aid),
                    "preservedAt": preserved_at,
                    "provider": info.get("provider").and_then(|v| v.as_str()).unwrap_or("unknown"),
                    "model": info.get("model").and_then(|v| v.as_str()).unwrap_or(""),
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
    let mut rows = state.workers_history.lock().clone();
    for row in &mut rows {
        if let Some(obj) = row.as_object_mut() {
            let normalized =
                normalize_history_worktree(obj.get("worktree").and_then(Value::as_str));
            obj.insert(
                "worktree".to_string(),
                normalized.map_or(Value::Null, |s| Value::String(s.to_string())),
            );
        }
    }
    Json(rows)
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
    state.fleet_sync.notify_dirty(&state, false);
    Json(serde_json::json!({ "ok": true }))
}

pub use crate::hive_poller::{
    process_outboxes_tick, run_compact_and_clear_requests, spawn_hive_poller,
};
pub(crate) use crate::hive_poller::{AppScreenProbe, AppSubmitHooks, probe_terminal_safe};
pub use crate::hive_spawn_hire::{process_hire_requests, process_spawn_requests};
pub use crate::routes_hive_delivery::note_agent_prompt_submitted;
pub(crate) use crate::routes_hive_delivery::{
    deliver_or_enqueue, deliver_or_enqueue_inner, deliver_or_enqueue_message, wake_agent_pty,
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
        .route("/api/v1/hive/tasks/{id}/resolve-question", post(hive_resolve_question))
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
#[path = "routes_hive_tests.rs"]
pub(crate) mod tests;
