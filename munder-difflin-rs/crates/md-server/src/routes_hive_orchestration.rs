//! Atomic server-validated multi-agent orchestration endpoints,
//! zero-token DAG auto-dispatch, deliverable verification gates, and the `md-hive` CLI.

use crate::error::ApiError;
use crate::routes_hive::{dispatch_mcp_ids, now_ms, preserved_unmerged_keys};
use crate::state::AppState;
use anyhow::Context;
use axum::{
    Json, Router,
    extract::{Path, State},
    http::{HeaderMap, StatusCode},
    routing::{get, post},
};
use md_core::repo_fs::is_safe_id;
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value, json};
use std::path::{Path as FsPath, PathBuf};

pub(crate) fn extract_bearer(headers: &HeaderMap) -> Option<&str> {
    let raw = headers.get("authorization")?.to_str().ok()?.trim();
    raw.strip_prefix("Bearer ")
        .or_else(|| raw.strip_prefix("bearer "))
        .map(str::trim)
        .filter(|t| !t.is_empty())
}

pub(crate) fn resolve_caller(state: &AppState, headers: &HeaderMap) -> Result<String, ApiError> {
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
    Err(ApiError { status: StatusCode::UNAUTHORIZED, code: "missing_token",
        message: "Use the office-issued broker token for this agent.".into(), detail: None })
}

fn is_routable_agent(id: &str) -> bool {
    let trimmed = id.trim();
    !trimmed.is_empty() && !trimmed.eq_ignore_ascii_case("human") && is_safe_id(trimmed)
}

pub(crate) fn resolve_artifact_path(base_home: Option<&FsPath>, task_cwd: Option<&str>, raw: &str) -> PathBuf {
    let trimmed = raw.trim();
    let p = PathBuf::from(trimmed);
    if p.is_absolute() {
        return p;
    }
    let cwd = task_cwd.map(str::trim).filter(|cwd| !cwd.is_empty())
        .map(md_core::config::expand_tilde);
    if let Some(cwd) = cwd.as_ref() {
        let candidate = cwd.join(&p);
        // Older cards can declare an explicit Office-relative path.
        if !p.starts_with("hive") || candidate.exists() {
            return candidate;
        }
    }
    base_home.or(cwd.as_deref()).map_or_else(|| p.clone(), |root| root.join(&p))
}

pub(crate) fn verify_artifacts(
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
            .map(|m| m.is_file() && m.len() > 0)
            .unwrap_or(false);
        if !ok {
            missing.push(trimmed.to_string());
        }
    }
    missing
}

pub(crate) fn validate_artifact_declarations(
    home: Option<&FsPath>, cwd: Option<&str>, artifacts: &[String],
) -> Result<(), ApiError> {
    if let Some(path) = artifacts.iter().find(|path| {
        path.trim_end().ends_with('/') || resolve_artifact_path(home, cwd, path).is_dir()
    }) {
        return Err(ApiError::unprocessable("artifact_directory",
            format!("Artifact {path:?} names a directory. List the exact output files inside it.")));
    }
    Ok(())
}

pub(crate) fn verify_worktree_artifacts(
    home: Option<&FsPath>,
    worktree: &FsPath,
    repo: &FsPath,
    artifacts: &[String],
) -> Vec<String> {
    let worktree_root = worktree.canonicalize().ok();
    artifacts.iter().filter(|raw| {
        let path = FsPath::new(raw);
        let project_path = if path.is_absolute() {
            path.to_path_buf()
        } else if path.starts_with("hive") {
            home.map_or_else(|| path.to_path_buf(), |root| root.join(path))
        } else {
            repo.join(path)
        };
        if let Ok(relative) = project_path.strip_prefix(repo) {
            return !worktree.join(relative).canonicalize().is_ok_and(|candidate| {
                worktree_root.as_ref().is_some_and(|root| candidate.starts_with(root))
                    && std::fs::metadata(candidate).is_ok_and(|metadata| metadata.is_file() && metadata.len() > 0)
            });
        }
        let cwd = worktree.to_string_lossy();
        !verify_artifacts(home, Some(cwd.as_ref()), std::slice::from_ref(*raw)).is_empty()
    }).cloned().collect()
}

fn task_artifact_paths(home: Option<&FsPath>, task: &Value) -> Vec<(String, PathBuf)> {
    let declared = md_hive::dag::extract_string_list(task, &["expectedArtifacts", "artifacts"]);
    let cwd = task["cwd"].as_str();
    let integrated_repo = task["integration"]["repo"].as_str().filter(|repo| {
        task["integrationPending"] != true && FsPath::new(repo).is_absolute()
    });
    let workspace = integrated_repo.map(|repo| {
        task["integration"]["workspace"].as_str()
            .filter(|path| FsPath::new(path).starts_with(repo))
            .unwrap_or(repo)
    });
    let mut seen = std::collections::HashSet::new();
    declared.into_iter().filter_map(|raw| {
        let resolved = match workspace {
            Some(workspace) => {
                let path = FsPath::new(&raw);
                if path.is_absolute() {
                    cwd.and_then(|temp| path.strip_prefix(temp).ok())
                        .map_or_else(|| path.to_path_buf(), |relative| FsPath::new(workspace).join(relative))
                } else {
                    resolve_artifact_path(home, Some(workspace), &raw)
                }
            }
            None => resolve_artifact_path(home, cwd, &raw),
        };
        seen.insert(resolved.clone()).then_some((raw, resolved))
    }).collect()
}

fn artifact_is_present(path: &FsPath) -> bool {
    std::fs::metadata(path).is_ok_and(|metadata| metadata.is_file() && metadata.len() > 0)
}

pub(crate) fn invalid_task_artifacts(home: Option<&FsPath>, task: &Value) -> Vec<String> {
    task_artifact_paths(home, task).into_iter()
        .filter_map(|(raw, path)| (!artifact_is_present(&path)).then_some(raw))
        .collect()
}

fn missing_dependency_artifact(
    home: Option<&FsPath>,
    dependencies: &[String],
    tasks: &[Value],
    follow_up_parent: Option<&str>,
) -> Option<String> {
    tasks.iter().filter_map(|task| {
        let id = task["id"].as_str()?;
        if Some(id) == follow_up_parent || !dependencies.iter().any(|dependency| dependency == id) {
            return None;
        }
        let missing = invalid_task_artifacts(home, task);
        (!missing.is_empty()).then(|| format!("Waiting for verified files from {id}: {}", missing.join(", ")))
    }).next()
}

#[derive(Clone, Debug, Default, Deserialize, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct DispatchReq {
    #[serde(default)]
    pub(crate) task_id: Option<String>,
    pub(crate) title: String,
    pub(crate) to: String,
    #[serde(default)]
    body: String,
    #[serde(default)]
    pub(crate) cwd: Option<String>,
    #[serde(default)]
    depends_on: Vec<String>,
    #[serde(default)]
    require_approved_dependencies: bool,
    #[serde(default)]
    requires_approved: Vec<String>,
    #[serde(default)]
    brand_kit_writes: Option<Vec<String>>,
    #[serde(default)]
    follows_up: Option<String>,
    #[serde(default)]
    requires_mcp: Vec<String>,
    #[serde(default)]
    requires_capabilities: Vec<String>,
    #[serde(default)]
    expected_artifacts: Vec<String>,
    #[serde(default)]
    pub(crate) force: bool,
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

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct DirectDispatchReq {
    task_id: String,
    title: String,
    to: String,
    #[serde(default)]
    body: String,
    #[serde(default)]
    expected_artifacts: Vec<String>,
    #[serde(default)]
    transport: Option<DirectTransport>,
    #[serde(default)]
    project_files: Vec<String>,
    #[serde(default)]
    project_file_access: crate::agy_acp_delivery::ProjectFileAccess,
}

#[derive(Clone, Copy, Deserialize)]
#[serde(rename_all = "kebab-case")]
enum DirectTransport {
    AgyAcp,
}

async fn post_direct_dispatch(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<DirectDispatchReq>,
) -> Result<Json<Value>, ApiError> {
    if extract_bearer(&headers).is_some() {
        return Err(ApiError::conflict("operator_required", "Only the operator can create a direct ticket."));
    }
    if !is_safe_id(&req.task_id) || req.task_id.len() > 128 {
        return Err(ApiError::bad_request("invalid_task_id", "Use a stable ticket ID made of letters, numbers, dashes, or underscores."));
    }
    let transport = req.transport;
    let project_files = req.project_files;
    let access = req.project_file_access;
    if transport.is_none() && (!project_files.is_empty() || access != Default::default()) {
        return Err(ApiError::bad_request("acp_transport_required", "Select the Agy ACP pilot to attach project files to a direct ticket."));
    }
    let req = DispatchReq {
        task_id: Some(req.task_id),
        title: req.title,
        to: req.to,
        body: req.body,
        expected_artifacts: req.expected_artifacts,
        ..Default::default()
    };
    tokio::task::spawn_blocking(move || dispatch_task(&state, req, DispatchMode::Direct(transport, &project_files, access)))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

async fn post_managed_temp(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<crate::hive_spawn_hire::ManagedTempRequest>,
) -> Result<(StatusCode, Json<Value>), ApiError> {
    if resolve_caller(&state, &headers)? != "god" {
        return Err(ApiError::conflict("temp_dispatch_denied", "Use the orchestrator to hire a managed temp."));
    }
    let (id, path) = tokio::task::spawn_blocking(move || crate::hive_spawn_hire::enqueue_managed_temp(&state, req))
        .await.map_err(|error| ApiError::internal("join_error", error.to_string()))??;
    let status = crate::hive_spawn_hire::wait_managed_temp(path, &id).await;
    Ok((match status["state"].as_str() {
        Some("started") => StatusCode::OK,
        Some("queued" | "accepted") => StatusCode::ACCEPTED,
        _ => StatusCode::UNPROCESSABLE_ENTITY,
    }, Json(status)))
}

async fn get_managed_temp(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> Result<Json<Value>, ApiError> {
    if resolve_caller(&state, &headers)? != "god" {
        return Err(ApiError::conflict("temp_dispatch_denied", "Use the orchestrator to read the temp request status."));
    }
    tokio::task::spawn_blocking(move || crate::hive_spawn_hire::lookup_managed_temp(&state, &id).map(Json))
        .await.map_err(|error| ApiError::internal("join_error", error.to_string()))?
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AssignProjectReq {
    agent_id: String,
    #[serde(default)]
    cwd: Option<String>,
    #[serde(default)]
    action: Option<crate::resident_reassignment::Action>,
    #[serde(default)]
    handoff: Option<DispatchReq>,
}

async fn post_assign_project(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<AssignProjectReq>,
) -> Result<Json<Value>, ApiError> {
    if (req.action.is_none() || extract_bearer(&headers).is_some())
        && resolve_caller(&state, &headers)? != "god"
    {
        return Err(ApiError::conflict("assignment_denied", "Ask God or an Office operator to assign the resident to the project."));
    }
    if !is_routable_agent(&req.agent_id) {
        return Err(ApiError::bad_request("invalid_assignee", "Choose a resident agent ID."));
    }
    let guard = if req.action.is_some() {
        Some(tokio::time::timeout(
            std::time::Duration::from_secs(3), state.maintenance.clone().write_owned(),
        ).await.map_err(|_| ApiError::conflict(
            "office_busy", "Office is applying another change. Retry the reassignment request.",
        ))?)
    } else {
        None
    };
    tokio::task::spawn_blocking(move || {
        let _guard = guard;
        if let Some(action) = req.action {
            crate::resident_reassignment::request(&state, &req.agent_id, action, req.cwd.as_deref(), req.handoff).map(Json)
        } else {
            let cwd = req.cwd.as_deref().ok_or_else(|| ApiError::bad_request("missing_workspace", "Choose a destination workspace."))?;
            crate::routes_agent_workspaces::assign_idle_project(&state, &req.agent_id, cwd, None).map(Json)
        }
    }).await.map_err(|error| ApiError::internal("join_error", error.to_string()))?
}

fn dispatch_sync(state: &AppState, caller: &str, req: DispatchReq) -> Result<Json<Value>, ApiError> {
    dispatch_task(state, req, DispatchMode::Agent(caller))
}

pub(crate) fn dispatch_reassignment(state: &AppState, req: DispatchReq, plan_id: &str) -> Result<Json<Value>, ApiError> {
    dispatch_task(state, req, DispatchMode::Reassignment(plan_id))
}

enum DispatchMode<'a> {
    Agent(&'a str),
    Reassignment(&'a str),
    Direct(Option<DirectTransport>, &'a [String], crate::agy_acp_delivery::ProjectFileAccess),
}

fn dispatch_task(state: &AppState, req: DispatchReq, mode: DispatchMode<'_>) -> Result<Json<Value>, ApiError> {
    let agy_acp = matches!(mode, DispatchMode::Direct(Some(DirectTransport::AgyAcp), _, _));
    let (caller, plan_id, direct, project_files, access) = match mode {
        DispatchMode::Agent(caller) => (caller, None, false, &[][..], Default::default()),
        DispatchMode::Reassignment(plan) => ("god", Some(plan), false, &[][..], Default::default()),
        DispatchMode::Direct(_, files, access) => ("human", None, true, files, access),
    };
    let _maintenance = state.maintenance.try_read().map_err(|_| {
        ApiError::conflict("office_busy", "Office is applying a workspace change. Retry the dispatch shortly.")
    })?;
    if req.force && caller != "god" {
        return Err(ApiError::conflict("override_denied", "Ask God to resolve the dispatch conflict."));
    }
    if req.brand_kit_writes.is_some() && caller != "god" {
        return Err(ApiError::conflict("brand_kit_grant_denied", "Only God can grant Brand Kit writes."));
    }
    let brand_kit_writes = req.brand_kit_writes.as_deref()
        .map(md_hive::workspace::validate_brand_kit_writes).transpose()
        .map_err(|reason| ApiError::bad_request("invalid_brand_kit_path", reason))?;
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

    if plan_id.is_none() && crate::resident_reassignment::holds_delivery(state, &to) {
        return Err(ApiError::conflict("reassignment_pending", "This resident has a workspace move pending. Wait for it or attach the task when scheduling the move."));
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

    if direct {
        if let Some(card) = &existing {
            let artifacts = card.get("expectedArtifacts").cloned().unwrap_or_else(|| json!([]));
            let approved_files = card.get("projectFiles").filter(|value| !value.is_null()).cloned().unwrap_or_else(|| json!([]));
            if card["directDispatch"] != true || card["assignee"] != to || card["title"] != title
                || card["description"].as_str().unwrap_or("") != req.body.trim()
                || artifacts != json!(req.expected_artifacts)
                || approved_files != json!(project_files)
                || crate::agy_acp_delivery::project_file_access(card) != access
                || crate::agy_acp_delivery::is_pilot_card(card) != agy_acp
            {
                return Err(ApiError::conflict("ticket_id_in_use", "This ticket ID already refers to different work."));
            }
            if card["pendingHandoff"].is_string() && !md_hive::dag::task_is_stopped(card) {
                deliver_handoff(state, card)?;
            }
            return Ok(Json(json!({ "ok": true, "taskId": task_id, "task": card })));
        }
        let registry = state.hive.lock().registry();
        let agent = &registry["agents"][&to];
        if !agent.is_object() || agent["archived"] == true || to.starts_with("worker-") {
            return Err(ApiError::bad_request("resident_required", "Choose an active resident agent for the ticket."));
        }
        if agy_acp {
            crate::agy_acp_delivery::check_eligibility(state, &to, agent, &req.expected_artifacts)?;
        }
    }

    if existing.as_ref().is_some_and(md_hive::dag::task_is_stopped) {
        return Err(ApiError::conflict("task_stopped", "Resume the task before dispatching it."));
    }
    if all_tasks.iter().any(|task| task["assignee"] == to && task["stopPending"] == true) {
        return Err(ApiError::conflict("stop_pending", "Wait for the assignee's previous task to stop."));
    }

    if let (Some(plan_id), Some(card)) = (plan_id, &existing) {
        if card["reassignmentId"] == plan_id {
            if card["pendingHandoff"].is_string() { deliver_handoff(state, card)?; }
            return Ok(Json(json!({ "ok": true, "taskId": task_id, "task": card })));
        }
        if card["status"] != "todo" || card["assignee"].as_str().is_some_and(|owner| !owner.is_empty() && owner != to) {
            return Err(ApiError::conflict("handoff_task_unavailable", "Choose an unassigned or matching to-do card for the reassignment."));
        }
    }
    if !direct && caller != "god" && (to != caller || existing.as_ref().is_some_and(|card|
        card["assignee"].as_str() != Some(caller))) {
        return Err(ApiError::conflict("dispatch_denied", "Ask God to hand off work to another agent."));
    }
    let follow_up = req.follows_up.as_deref().map(str::trim)
        .or_else(|| existing.as_ref().and_then(|card| card["followsUp"].as_str()));
    if let Some(parent) = follow_up {
        if parent == task_id || !all_tasks.iter().any(|card| card["id"] == parent && card["status"] == "done") {
            return Err(ApiError::conflict("invalid_follow_up", "Link the follow-up to a different, completed card."));
        }
        if existing.as_ref().is_some_and(|card| card["followsUp"].as_str() != Some(parent)) {
            return Err(ApiError::conflict("follow_up_link_changed", "Use a new task ID for the follow-up."));
        }
        if existing.is_none() && req.body.trim().is_empty() {
            return Err(ApiError::bad_request("follow_up_brief_required", "Describe the requested change and identify the exact files or commit it concerns."));
        }
    }
    let workspace = state.hooks.agent_project(&to).or_else(|| {
        state.hive.lock().registry()["agents"][&to]["cwd"].as_str()
            .and_then(|cwd| md_core::config::expand_tilde(cwd).canonicalize().ok())
    });
    let project_grant = crate::agy_acp_delivery::ProjectGrant::prepare(
        state, &task_id, &to, workspace.as_deref(), project_files, access,
    )?;
    if let Some(raw) = req.cwd.as_deref().map(str::trim).filter(|cwd| !cwd.is_empty()) {
        let requested = md_core::config::expand_tilde(raw).canonicalize().ok();
        if workspace.is_none() || workspace != requested {
            return Err(ApiError::conflict("workspace_mismatch",
                "Use the assignee's exact workspace as cwd and put subfolders in the artifact paths. To move an idle resident, run `md-hive assign-project --agent <id> --cwd <project-dir>` before dispatch."));
        }
    }

    let mut candidate = existing
        .clone()
        .unwrap_or_else(|| json!({ "id": task_id, "humanQA": [] }));
    if let Some(obj) = candidate.as_object_mut() {
        obj.insert("title".to_string(), Value::String(title.clone()));
        obj.insert("assignee".to_string(), Value::String(to.clone()));
        obj.insert("status".to_string(), Value::String("doing".to_string()));
        if direct {
            obj.insert("directDispatch".into(), json!(true));
            obj.insert("createdAt".into(), json!(now_ms()));
            if agy_acp {
                obj.insert("deliveryTransport".into(), json!(crate::agy_acp_delivery::TRANSPORT));
                if project_grant.is_some() {
                    obj.insert("projectFiles".into(), json!(project_files));
                    obj.insert("projectFileAccess".into(), json!(access));
                }
            }
        } else if existing.as_ref().is_some_and(|old| old["directDispatch"] == true) {
            obj.insert("directDispatch".into(), json!(false));
            obj.insert("deliveryTransport".into(), Value::Null);
            obj.insert("projectFiles".into(), Value::Null);
            obj.insert("projectFileAccess".into(), Value::Null);
        }
        if let Some(plan_id) = plan_id {
            obj.insert("reassignmentId".into(), json!(plan_id));
        }
        if let Some(cwd) = &workspace {
            if let Some(previous) = obj.get("cwd").and_then(Value::as_str).map(str::to_owned)
                && md_core::config::expand_tilde(&previous).canonicalize().ok().as_ref() != Some(cwd)
            {
                if let Some(description) = obj.get("description").and_then(Value::as_str) {
                    let description = brief_in_workspace(description, &previous, &cwd.to_string_lossy());
                    obj.insert("description".into(), json!(description));
                }
                let mut artifacts = md_hive::dag::extract_string_list(existing.as_ref().unwrap_or(&Value::Null), &["expectedArtifacts"]);
                for artifact in &mut artifacts {
                    if let Ok(relative) = FsPath::new(artifact).strip_prefix(&previous)
                        && !relative.as_os_str().is_empty()
                    {
                        *artifact = relative.to_string_lossy().into_owned();
                    }
                }
                if !artifacts.is_empty() {
                    obj.insert("expectedArtifacts".into(), json!(artifacts));
                }
            }
            obj.insert("cwd".into(), json!(cwd));
        } else if existing.as_ref().is_some_and(|old| old["assignee"] != to) {
            obj.insert("cwd".into(), Value::Null);
        }
        if !req.depends_on.is_empty() {
            obj.insert("dependsOn".to_string(), json!(req.depends_on));
        }
        if !req.requires_approved.is_empty() {
            obj.insert("requiresApproved".into(), json!(req.requires_approved));
        }
        if req.require_approved_dependencies {
            obj.insert("requireApprovedDependencies".into(), Value::Bool(true));
        }
        if let Some(paths) = brand_kit_writes {
            obj.insert("brandKitWrites".into(), json!(paths));
        } else if existing.as_ref().is_some_and(|old| old["assignee"] != to || old["status"] == "done") {
            obj.insert("brandKitWrites".into(), Value::Null);
        }
        if !req.requires_mcp.is_empty() {
            obj.insert("requiresMcp".to_string(), json!(req.requires_mcp));
        }
        if !req.requires_capabilities.is_empty() {
            let mut required = existing.as_ref().map(|card| {
                md_hive::dag::extract_string_list(card, &["requiresCapabilities"])
            }).unwrap_or_default();
            for name in &req.requires_capabilities {
                let name = name.trim();
                if !name.is_empty() && !required.iter().any(|value| value.eq_ignore_ascii_case(name)) {
                    required.push(name.to_owned());
                }
            }
            obj.insert("requiresCapabilities".into(), json!(required));
        }
        if !req.expected_artifacts.is_empty() {
            obj.insert("expectedArtifacts".to_string(), json!(req.expected_artifacts));
        }
        if !req.body.trim().is_empty() {
            obj.insert("description".to_string(), Value::String(req.body.trim().to_string()));
        }
    }

    if let Some(parent) = follow_up {
        let mut dependencies = md_hive::dag::extract_string_list(&candidate, &["dependsOn"]);
        if !dependencies.iter().any(|id| id == parent) {
            dependencies.push(parent.to_string());
        }
        candidate["dependsOn"] = json!(dependencies);
        candidate["followsUp"] = json!(parent);
    }
    let deps = md_hive::dag::dependency_ids(&candidate);
    if md_hive::dag::has_dependency_cycle(&task_id, &deps, &all_tasks) {
        tracing::warn!(event = "task_dispatch", %task_id, agent_id = %to, outcome = "blocked", reason = "dag_cycle", "Office task dispatch blocked");
        return Err(ApiError::unprocessable(
            "dag_cycle",
            format!("Circular dependency detected involving task `{task_id}`."),
        ));
    }

    if md_hive::dag::open_human_qa_count(&candidate) > 0 {
        return Err(ApiError::conflict("human_qa_pending", "Resolve the open question before dispatching this card."));
    }
    check_dispatch_capabilities(state, &candidate, &to)?;
    let mut deferred_reason: Option<String> = None;
    let home = state.harness_home();
    validate_artifact_declarations(home.as_deref(), candidate["cwd"].as_str(),
        &md_hive::dag::extract_string_list(&candidate, &["expectedArtifacts", "artifacts"]))?;
    let preflight = (!req.force || !deps.is_empty() || md_hive::dag::has_approval_gate(&candidate))
        .then(|| (preserved_unmerged_keys(state), dispatch_mcp_ids(state, &to, &[])));
    if let Some((unmerged, avail_mcp)) = &preflight {
        match md_hive::dag::evaluate_dispatch_preflight(
            &candidate,
            Some(&candidate),
            &all_tasks,
            unmerged,
            avail_mcp,
            None,
        ) {
            md_hive::dag::DispatchPreflight::Ready => {
                deferred_reason = missing_dependency_artifact(home.as_deref(), &deps, &all_tasks, follow_up);
                if deferred_reason.is_some() {
                    candidate["status"] = json!("todo");
                }
            }
            md_hive::dag::DispatchPreflight::Deferred { reason } => {
                if let Some(obj) = candidate.as_object_mut() {
                    obj.insert("status".to_string(), Value::String("todo".to_string()));
                }
                deferred_reason = Some(reason);
            }
            md_hive::dag::DispatchPreflight::Blocked { reason } => {
                tracing::warn!(event = "task_dispatch", %task_id, agent_id = %to, outcome = "blocked", %reason, "Office task dispatch blocked");
                return Err(ApiError::conflict("preflight_blocked", reason));
            }
        }
    }

    if let Some(old) = &existing {
        if old == &candidate {
            if old["pendingHandoff"].is_string() { deliver_handoff(state, old)?; }
            return Ok(Json(json!({"ok":true, "taskId":task_id, "task":old,
                "deferred":deferred_reason.is_some(), "deferredReason":deferred_reason})));
        }
        if !req.force && (old["status"] == "doing" || !md_hive::dag::task_accepts_human_qa(old)) {
            return Err(ApiError::conflict("task_already_assigned",
                format!("Read task `{task_id}` before changing its current assignment.")));
        }
    }
    if req.force && let Some(old) = &existing && old["status"] == "done" {
        if old["pendingReport"].is_string() {
            reconcile_handoffs(state, Some(&task_id))?;
            return Err(ApiError::conflict("report_delivered", "Read the completed report before reopening this card."));
        }
        if old["integrationPending"] == true {
            return Err(ApiError::conflict("integration_pending", "Integrate the previous assignee's work before reopening this card."));
        }
        for field in ["completedAt", "completedBy", "summary", "artifacts", "integration", "tempOwner", "approvedAt", "approvalAfter"] {
            if old.get(field).is_some() { candidate[field] = Value::Null; }
        }
    }
    candidate["awaitingDependencies"] = json!(deferred_reason.is_some());
    candidate["pendingHandoff"] = if deferred_reason.is_none() {
        new_handoff()
    } else {
        Value::Null
    };
    candidate["assignmentReceipt"] = candidate["pendingHandoff"].clone();
    candidate["instructionEpoch"] = new_handoff();
    let changed = {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
        if tasks.iter().any(|task| task["assignee"] == to && task["stopPending"] == true) {
            return Err(ApiError::conflict("stop_pending", "Wait for the assignee's previous task to stop."));
        }
        if agy_acp && tasks.iter().any(|task| task["assignee"] == to && task["status"] == "doing") {
            return Err(ApiError::conflict("acp_resident_busy", "Finish the resident's current ticket before starting an ACP pilot turn."));
        }
        if !deps.is_empty() && deferred_reason.is_none()
            && let Some((unmerged, avail_mcp)) = &preflight
        {
            let ready = md_hive::dag::evaluate_dispatch_preflight(
                &candidate, Some(&candidate), tasks, unmerged, avail_mcp, None,
            );
            if let md_hive::dag::DispatchPreflight::Deferred { reason }
                | md_hive::dag::DispatchPreflight::Blocked { reason } = ready
            {
                return Err(ApiError::conflict("prerequisites_changed", reason));
            }
            if let Some(reason) = missing_dependency_artifact(home.as_deref(), &deps, tasks, follow_up) {
                return Err(ApiError::conflict("prerequisites_changed", reason));
            }
        }
        if let Some(grant) = &project_grant {
            let receipt = candidate["assignmentReceipt"].as_str().ok_or_else(|| {
                ApiError::conflict("acp_assignment_unavailable", "The project files need a current assignment receipt.")
            })?;
            grant.record(state, receipt)?;
        }
        if existing.is_some() {
            let mut patch = candidate.as_object().cloned().unwrap_or_default();
            patch.remove("humanQA");
            hive.patch_task_if_current(&task_id, existing.as_ref(), &patch)?
        } else {
            hive.add_task(candidate.clone())?
        }
    };
    if !changed {
        return Err(ApiError::conflict("task_changed", "Task changed during dispatch. Read the current card."));
    }
    crate::routes_hive::emit_tasks_changed(state);

    if deferred_reason.is_none() {
        deliver_handoff(state, &candidate)?;
    }

    state.fleet_sync.notify_dirty(state, true);
    Ok(Json(json!({
        "ok": true,
        "taskId": task_id,
        "deferred": deferred_reason.is_some(),
        "deferredReason": deferred_reason,
        "task": candidate,
    })))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ApproveReq {
    task_id: String,
    #[serde(default)]
    after: Vec<String>,
}

async fn post_approve(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<ApproveReq>,
) -> Result<Json<Value>, ApiError> {
    if resolve_caller(&state, &headers)? != "god" {
        return Err(ApiError::conflict("approval_denied", "Only God can approve a review handoff."));
    }
    tokio::task::spawn_blocking(move || approve_sync(&state, req)).await
        .map_err(|error| ApiError::internal("join_error", error.to_string()))?
}

fn approve_sync(state: &AppState, req: ApproveReq) -> Result<Json<Value>, ApiError> {
    let task_id = req.task_id.trim();
    if !is_safe_id(task_id) || req.after.iter().any(|id| !is_safe_id(id)) {
        return Err(ApiError::bad_request("invalid_approval", "Name the completed task and any correction task IDs."));
    }
    state.sync_hive_home();
    let unmerged = preserved_unmerged_keys(state);
    let home = state.harness_home();
    {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
        let task = tasks.iter().find(|task| task["id"] == task_id)
            .ok_or_else(|| ApiError::bad_request("task_not_found", "The task is missing from the board."))?;
        let dependencies = std::iter::once(task_id).chain(req.after.iter().map(String::as_str)).collect::<Vec<_>>();
        let prerequisites = json!({"dependsOn": dependencies});
        match md_hive::dag::evaluate_dispatch_preflight(&prerequisites, None, tasks, &unmerged, &Default::default(), None) {
            md_hive::dag::DispatchPreflight::Ready => {}
            md_hive::dag::DispatchPreflight::Deferred { reason } | md_hive::dag::DispatchPreflight::Blocked { reason } => {
                return Err(ApiError::conflict("approval_not_ready", reason));
            }
        }
        for completed in tasks.iter().filter(|card| {
            card["id"].as_str().is_some_and(|id| dependencies.contains(&id))
        }) {
            let invalid = invalid_task_artifacts(home.as_deref(), completed);
            if !invalid.is_empty() {
                return Err(ApiError::conflict("approval_artifacts_invalid", format!(
                    "Cannot approve `{task_id}`: {} needs nonempty deliverable files: {}",
                    completed["id"].as_str().unwrap_or_default(), invalid.join(", "),
                )));
            }
        }
        let after = json!(req.after);
        if md_hive::dag::approval_is_current(task, tasks, &unmerged) {
            if task["approvalAfter"] != after {
                return Err(ApiError::conflict("already_approved", "The task was already approved with different correction cards."));
            }
        } else {
            let patch = Map::from_iter([("approvedAt".into(), json!(now_ms())), ("approvalAfter".into(), after)]);
            if !hive.patch_task_if_current(task_id, Some(task), &patch)? {
                return Err(ApiError::conflict("task_changed", "Task changed during approval. Read the current card."));
            }
        }
    }
    let auto_dispatched = reconcile_handoffs(state, Some(task_id))?;
    crate::routes_hive::emit_tasks_changed(state);
    Ok(Json(json!({"ok":true, "taskId":task_id, "autoDispatched":auto_dispatched})))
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
    {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let existing = ledger
            .get("tasks")
            .and_then(Value::as_array)
            .and_then(|tasks| {
                tasks
                    .iter()
                    .find(|task| task.get("id").and_then(Value::as_str) == Some(task_id.as_str()))
            })
            .ok_or_else(|| ApiError {
                status: StatusCode::NOT_FOUND,
                code: "task_not_found",
                message: format!("Task `{task_id}` not found."),
                detail: None,
            })?;
        if caller != "god" && existing["assignee"].as_str() != Some(caller) {
            return Err(ApiError::conflict("assignment_changed", "Only the current assignee or God can block this card."));
        }
        if !md_hive::dag::task_accepts_human_qa(existing) {
            return Err(ApiError::conflict(
                "task_closed",
                format!("Task `{task_id}` is closed."),
            ));
        }
        let mut qa = existing
            .get("humanQA")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        qa.push(Value::Object(entry));
        let patch = Map::from_iter([
            ("status".into(), Value::String("blocked".into())),
            ("humanQA".into(), Value::Array(qa)),
        ]);
        hive.patch_task(&task_id, &patch)?;
    }

    state
        .supervisor
        .lock()
        .note_waiting_human(caller, &question, now_ms());
    crate::routes_hive::emit_tasks_changed(state);
    tracing::info!(event = "task_waiting_human", %task_id, agent_id = caller, reason = "open_question", "Office task waiting for an answer");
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
    #[serde(default)]
    instruction_receipt: Option<String>,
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
    complete_with_receipt(state, caller, req, None)
}

pub(crate) fn complete_acp_ticket(
    state: &AppState, agent: &str, task: &str, receipt: &str, summary: String,
    instruction_receipt: Option<String>,
) -> Result<Json<Value>, ApiError> {
    complete_with_receipt(state, agent, CompleteReq {
        task_id: task.to_owned(), summary, artifacts: Vec::new(), skip_verify: false, instruction_receipt,
    }, Some(receipt))
}

fn complete_with_receipt(state: &AppState, caller: &str, req: CompleteReq, receipt: Option<&str>) -> Result<Json<Value>, ApiError> {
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

    if caller != "god" && existing["assignee"].as_str() != Some(caller) {
        return Err(ApiError::conflict("assignment_changed", "Only the current assignee or God can complete this card."));
    }
    let pilot = crate::agy_acp_delivery::is_pilot_card(&existing);
    let wrong_receipt = match receipt {
        Some(receipt) => !pilot || existing["assignmentReceipt"] != receipt || !crate::agy_acp_delivery::accepts_text_result(&existing),
        None => pilot,
    };
    if wrong_receipt {
        return Err(ApiError::conflict("provider_result_required", "Office is waiting for the Agy ACP result for this assignment."));
    }
    if existing["status"] == "done" {
        if existing["pendingReport"].is_string() { reconcile_handoffs(state, Some(&task_id))?; }
        return Ok(Json(json!({"ok":true, "taskId":task_id, "alreadyDone":true,
            "verifiedArtifacts":existing.get("artifacts").cloned().unwrap_or_else(|| json!([])), "autoDispatched":[]})));
    }
    if let Some(report) = existing["pendingTempReport"].as_str()
        && matches!(existing["status"].as_str(), Some("blocked" | "doing"))
        && !md_hive::dag::task_is_stopped(&existing)
    {
        let reason = if caller == "god" && !req.artifacts.is_empty() && !req.skip_verify {
            let home = state.harness_home();
            validate_artifact_declarations(home.as_deref(), existing["cwd"].as_str(), &req.artifacts)?;
            let changed = state.hive.lock().patch_task_if_current(&task_id, Some(&existing),
                &Map::from_iter([("expectedArtifacts".into(), json!(req.artifacts))]))?;
            if !changed {
                return Err(ApiError::conflict("task_changed", "Read the current card before correcting artifacts."));
            }
            crate::routes_hive::emit_tasks_changed(state);
            Some("Office will verify the corrected artifact list.")
        } else {
            existing["lastError"].as_str()
        };
        return Ok(Json(json!({"ok":true, "taskId":task_id, "reportReceipt":report,
            "completionPending":true, "reason":reason})));
    }
    if existing["status"] != "doing" || md_hive::dag::open_human_qa_count(&existing) > 0 {
        return Err(ApiError::conflict("task_inactive", "Resolve outstanding questions and dispatch the card before completing it."));
    }
    if let Some(temp) = existing["tempOwner"].as_str()
        && existing["assignee"].as_str() == Some(temp)
    {
        return Err(ApiError::conflict("temp_report_required", format!(
            "Temp {temp} must send its done report through its outbox so the server can settle the worktree before releasing dependent cards."
        )));
    }
    let mut all_artifacts = md_hive::dag::extract_string_list(&existing, &["expectedArtifacts"]);
    for art in &req.artifacts {
        let trimmed = art.trim();
        if !trimmed.is_empty() && !all_artifacts.iter().any(|x| x == trimmed) {
            all_artifacts.push(trimmed.to_string());
        }
    }

    if req.skip_verify && caller != "god" {
        return Err(ApiError::conflict("override_denied", "Only God may override artifact verification."));
    }
    if !req.skip_verify && !all_artifacts.is_empty() {
        let home = state.harness_home();
        let cwd = existing.get("cwd").and_then(Value::as_str);
        let missing = verify_artifacts(home.as_deref(), cwd, &all_artifacts);
        if !missing.is_empty() {
            return Err(ApiError::unprocessable(
                "artifact_verification_failed",
                format!(
                    "Cannot mark `{task_id}` done: expected nonempty file(s): {}",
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
    if caller != "god" && existing["directDispatch"] != true {
        patch.insert("pendingReport".into(), new_handoff());
    }
    let mut hive = state.hive.lock();
    if caller != "god" && let Some(directive) = hive.latest_task_directive(caller, &existing)
        && directive["id"].as_str() != req.instruction_receipt.as_deref()
    {
        return Err(ApiError::conflict("instruction_changed",
            "Resolve the current task instruction before completing it. Use its receipt with --instruction-receipt."));
    }
    if !hive.patch_task_if_current(&task_id, Some(&existing), &patch)? {
        return Err(ApiError::conflict("task_changed", "Task changed during completion. Read the current card."));
    }
    drop(hive);

    let auto_dispatched = reconcile_handoffs(state, Some(&task_id))?;

    crate::routes_hive::emit_tasks_changed(state);
    tracing::info!(event = "task_completed", %task_id, agent_id = caller, "Office task completed");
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
    #[serde(default)]
    claim: bool,
    #[serde(default)]
    receipts: Vec<String>,
    #[serde(default)]
    instruction: Option<String>,
}

async fn post_inbox_drain(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<DrainInboxReq>,
) -> Result<Json<Value>, ApiError> {
    let caller = resolve_caller(&state, &headers)?;
    let target = if caller == "god" {
        req.agent_id.filter(|id| is_safe_id(id)).unwrap_or(caller)
    } else {
        caller
    };
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let mut hive = state.hive.lock();
        if let Some(id) = req.instruction.as_deref() {
            let ledger = hive.tasks();
            let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
            let message = hive.inbox_message(&target, id);
            if let Some(message) = message
                && md_hive::manager::instruction_task(&message).is_some()
            {
                let freshness = instruction_state(&mut hive, &message, tasks, &target);
                if freshness != InstructionState::Held {
                    let db = state.db.lock();
                    if db.claim_manual_inbox(&target, id).map_err(|error| {
                        ApiError::internal("inbox_store", error.to_string())
                    })?.is_some() {
                        db.acknowledge_manual_inbox(&target, id).map_err(|error| {
                            ApiError::internal("inbox_store", error.to_string())
                        })?;
                        hive.file_inbox_messages(&target, &[id.to_owned()]);
                    }
                }
                return Ok(Json(match freshness {
                    InstructionState::Current => instruction_response(&hive, &message, tasks, &target),
                    InstructionState::Held => json!({"ok":true, "status":"held", "receipt":id}),
                    InstructionState::Obsolete => json!({"ok":true, "status":"superseded", "receipt":id}),
                }));
            }
            return Ok(Json(json!({"ok":true, "status":"superseded", "receipt":id})));
        }
        let db = state.db.lock();
        let db_error = |e: md_db::DbError| ApiError::internal("inbox_store", e.to_string());
        let mut acknowledged = Vec::new();
        for receipt in &req.receipts {
            if !db.acknowledge_manual_inbox(&target, receipt).map_err(db_error)? {
                return Err(ApiError::bad_request("invalid_inbox_receipt", format!(
                    "No manual claim exists for inbox receipt `{receipt}`."
                )));
            }
            hive.file_inbox_messages(&target, std::slice::from_ref(receipt));
            acknowledged.push(receipt);
        }
        let mut messages = Vec::new();
        let mut cancelled_wakes = Vec::new();
        if req.receipts.is_empty() {
            let ledger = hive.tasks();
            let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
            for mut message in hive.inbox(&target) {
                let Some(id) = message["id"].as_str().map(str::to_owned) else { continue; };
                if md_hive::manager::instruction_task(&message).is_some() {
                    let state = instruction_state(&mut hive, &message, tasks, &target);
                    if state == InstructionState::Obsolete && db.can_claim_manual_inbox(&target, &id).map_err(db_error)? {
                        hive.file_inbox_messages(&target, std::slice::from_ref(&id));
                    }
                    if state != InstructionState::Current { continue; }
                    let response = instruction_response(&hive, &message, tasks, &target);
                    if let Some(current) = response["currentReceipt"].as_str() {
                        // Keep a superseded assignment in the audit trail without its old instructions.
                        message["body"] = json!(format!("Read the current directive with md-hive inbox --instruction {current}."));
                    } else if let Some(current) = response.get("message") {
                        message = current.clone();
                    }
                }
                if req.claim || req.ack {
                    if let Some(cancelled) = db.claim_manual_inbox(&target, &id).map_err(db_error)? {
                        cancelled_wakes.extend(cancelled);
                        message["receipt"] = json!(id);
                        messages.push(message);
                    }
                } else if db.can_claim_manual_inbox(&target, &id).map_err(db_error)? {
                    messages.push(json!({
                        "id": id, "from": message["from"], "subject": message["subject"],
                        "work": message["work"]
                    }));
                }
            }
        }
        drop(db);
        drop(hive);
        for id in cancelled_wakes {
            state.emit("queue:changed", json!({"agentId": target, "cancelledId": id}));
        }
        Ok(Json(json!({
            "ok": true,
            "agentId": target,
            "acknowledged": acknowledged,
            "count": messages.len(),
            "messages": messages,
        })))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

fn new_handoff() -> Value {
    json!(format!("assignment-{}", uuid::Uuid::new_v4().simple()))
}

pub(crate) fn brand_kit_write_guidance(hive_root: &FsPath, files: &[String]) -> String {
    if files.is_empty() { return String::new(); }
    let kit = md_hive::workspace::brandkit_dir(hive_root);
    format!("\nUse your file-edit tools on the Brand Kit files authorized for this task: {}.",
        files.iter().map(|file| kit.join(file).display().to_string()).collect::<Vec<_>>().join(", "))
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum InstructionState { Current, Held, Obsolete }

pub(crate) fn instruction_state(
    hive: &mut md_hive::manager::HiveManager, message: &Value, tasks: &[Value], agent: &str,
) -> InstructionState {
    use InstructionState::{Current, Held, Obsolete};
    let Some(work) = md_hive::manager::instruction_task(message) else { return Current; };
    let Some(card) = tasks.iter().find(|task| task["id"] == work && task["assignee"] == agent) else {
        return Obsolete;
    };
    if card["status"] == "done" || md_hive::dag::task_is_stopped(card) {
        return Obsolete;
    }
    if message["from"] == "office" && card["assignmentReceipt"] != message["id"]
        && !(card["tempOwner"] == agent
            && hive.registry()["agents"][agent]["tempLaunch"]["objectiveMessageId"] == message["id"])
    {
        return Obsolete;
    }
    if card["status"] != "doing" || card["awaitingDependencies"] == true
        || md_hive::dag::open_human_qa_count(card) > 0
    {
        return Held;
    }
    if message["from"] == "god" && (message["instructionEpoch"] != card["instructionEpoch"]
        || hive.latest_task_directive(agent, card).is_none_or(|current| current["id"] != message["id"]))
    {
        return Obsolete;
    }
    Current
}

fn instruction_response(
    hive: &md_hive::manager::HiveManager, message: &Value, tasks: &[Value], agent: &str,
) -> Value {
    let task = tasks.iter().find(|task| task["id"] == message["work"]);
    if message["from"] == "office"
        && let Some(current) = task.and_then(|task| hive.latest_task_directive(agent, task))
    {
        return json!({"ok":true, "status":"superseded", "currentReceipt": current["id"]});
    }
    let mut message = message.clone();
    if message["from"] == "office" && message["id"].as_str().is_some_and(|id| id.starts_with("assignment-"))
        && let Some(task) = task
    {
        let root = hive.root();
        let home = root.as_deref().and_then(FsPath::parent);
        message["body"] = handoff_body(home, tasks, task).into();
    }
    json!({"ok":true, "status":"current", "message":message,
        "task":task.map(|task| json!({"id":task["id"], "description":task["description"],
            "cwd":task["cwd"], "expectedArtifacts":task["expectedArtifacts"]}))})
}

pub(crate) fn instruction_notice(message: &Value) -> Option<String> {
    let work = md_hive::manager::instruction_task(message)?;
    let id = message["id"].as_str().filter(|id| is_safe_id(id))?;
    Some(format!(
        "[Office task update: {work}] Run md-hive inbox --instruction {id} before doing any work. Act only on a current instruction. If Office supplies a currentReceipt, resolve that receipt. Otherwise yield on held or superseded."
    ))
}

pub(crate) fn check_dispatch_capabilities(state: &AppState, card: &Value, agent: &str) -> Result<(), ApiError> {
    if md_hive::dag::extract_string_list(card, &["requiresCapabilities"]).is_empty() {
        return Ok(());
    }
    let registry = state.hive.lock().registry();
    let missing = md_hive::dag::missing_dispatch_capabilities(
        card, None, &registry["agents"][agent]["capabilities"],
    );
    if missing.is_empty() {
        return Ok(());
    }
    Err(ApiError::conflict("capability_mismatch", format!(
        "{agent} lacks required capabilities: {}. Choose a matching resident or role template.",
        missing.join(", "),
    )))
}

// The card owns the delivery receipt. If the office stops between the ledger
// write and inbox delivery, the poller retries the same message ID.
pub(crate) fn workspace_write_guidance(cwd: &str) -> String {
    format!("[WRITE LOCATION] Write all project deliverables under `{cwd}`. Resolve project-relative paths against this directory. Use this location for project outputs even if the brief mentions another checkout.")
}

// Remap only a reference to this project's root or a file beneath it.
pub(crate) fn brief_in_workspace(brief: &str, project: &str, workspace: &str) -> String {
    let mut result = String::new();
    let mut copied = 0;
    for (start, path) in brief.match_indices(project) {
        let end = start + path.len();
        let before = brief[..start].chars().next_back();
        let after = &brief[end..];
        let starts_path = before.is_none_or(|c| c.is_whitespace() || "`'\"([<=:".contains(c));
        let ends_root = after.starts_with('/')
            || after.chars().next().is_none_or(|c| c.is_whitespace() || "`'\")]>,;:!?".contains(c))
            || after.strip_prefix('.').is_some_and(|rest| {
                rest.chars().next().is_none_or(|c| c.is_whitespace())
            });
        if starts_path && ends_root {
            result.push_str(&brief[copied..start]);
            result.push_str(workspace);
            copied = end;
        }
    }
    result.push_str(&brief[copied..]);
    result
}

fn handoff_body(home: Option<&FsPath>, tasks: &[Value], card: &Value) -> String {
    let id = card["id"].as_str().unwrap_or_default();
    let title = card["title"].as_str().unwrap_or(id);
    let deps = md_hive::dag::dependency_ids(card);
    let artifacts = md_hive::dag::extract_string_list(card, &["expectedArtifacts"]);
    let description = card["description"].as_str().unwrap_or(title);
    let mut body = card["cwd"].as_str().map_or_else(
        || description.to_owned(),
        |cwd| format!("{}\n{description}", workspace_write_guidance(cwd)),
    );
    if let Some(parent) = card["followsUp"].as_str() {
        body.push_str(&format!("\nThis follow-up has its own task ID. Keep the completion and QA record on {parent}. Report changes and verification on {id}."));
    }
    if !deps.is_empty() {
        body.push_str(&format!("\nRead completed reports on cards: {}", deps.join(", ")));
        for dependency in tasks.iter().filter(|dependency| {
            dependency["status"] == "done"
                && dependency["id"].as_str().is_some_and(|id| deps.iter().any(|dep| dep == id))
        }) {
            let paths = task_artifact_paths(home, dependency).into_iter()
                .filter_map(|(_, path)| artifact_is_present(&path).then_some(path))
                .take(8);
            for path in paths {
                body.push_str(&format!("\n- {} input: {}", dependency["id"].as_str().unwrap_or_default(), path.display()));
            }
            if let Some(summary) = dependency["summary"].as_str().filter(|text| !text.trim().is_empty()) {
                let note: String = summary.chars().take(350).collect();
                body.push_str(&format!("\n- {} report: {note}", dependency["id"].as_str().unwrap_or_default()));
            }
        }
    }
    if !artifacts.is_empty() { body.push_str(&format!("\nExpected artifacts: {}", artifacts.join(", "))); }
    if let Some(home) = home {
        let files = md_hive::dag::extract_string_list(card, &["brandKitWrites"]);
        body.push_str(&brand_kit_write_guidance(&home.join("hive"), &files));
    }
    body.push_str(&format!("\nWhen finished, run `md-hive complete --task {id} --summary \"...\"`."));
    body.push_str(" Include each deliverable file with a separate --artifact flag.");
    body
}

fn deliver_handoff(state: &AppState, card: &Value) -> Result<(), ApiError> {
    let (Some(id), Some(receipt), Some(to)) = (
        card["id"].as_str(), card["pendingHandoff"].as_str(), card["assignee"].as_str()
    ) else { return Ok(()); };
    let title = card["title"].as_str().unwrap_or(id);
    let ledger = state.hive.lock().tasks();
    let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    let body = handoff_body(state.harness_home().as_deref(), tasks, card);
    publish_card_receipt(state, card, "pendingHandoff", "office",
        json!({"id":receipt,"to":to,"act":"request","work":id,"subject":format!("[{id}] {title}"),"body":body}))
}

fn publish_card_receipt(state: &AppState, card: &Value, field: &str, from: &str, message: Value) -> Result<(), ApiError> {
    let Some(id) = card["id"].as_str() else { return Ok(()); };
    let (saved, delivered) = {
        let mut hive = state.hive.lock();
        if !hive.tasks()["tasks"].as_array().is_some_and(|tasks| tasks.contains(card)) {
            return Ok(());
        }
        let delivery = hive.save_message(message, from)?;
        hive.patch_task(id, &Map::from_iter([(field.into(), Value::Null)]))?;
        delivery
    };
    if delivered { crate::routes_hive::publish_saved_message(state, &saved, from); }
    Ok(())
}

pub(crate) fn reconcile_handoffs(state: &AppState, completed: Option<&str>) -> Result<Vec<String>, ApiError> {
    let ledger = state.hive.lock().tasks();
    let Some(tasks) = ledger["tasks"].as_array() else { return Ok(Vec::new()); };
    let mut dispatched = Vec::new();
    let mut integration_changed = false;
    let home = state.harness_home();
    for task in tasks {
        if task["status"] == "done" && let (Some(receipt), Some(id), Some(author)) =
            (task["pendingReport"].as_str(), task["id"].as_str(), task["completedBy"].as_str()) {
            let summary = task["summary"].as_str().unwrap_or("Task complete.");
            let artifacts = md_hive::dag::extract_string_list(task, &["artifacts"]);
            let mut body = summary.to_owned();
            if !artifacts.is_empty() { body.push_str(&format!("\nArtifacts: {}", artifacts.join(", "))); }
            publish_card_receipt(state, task, "pendingReport", author, json!({"id":receipt,
                "to":"god","act":"done","work":id,"subject":format!("[done] {id}"),"body":body}))?;
        }
        if task["integrationPending"] == true && completed.is_none() {
            let proof = &task["integration"];
            if let (Some(id), Some(repo), Some(base), Some(commit)) = (
                task["id"].as_str(), proof["repo"].as_str(), proof["base"].as_str(), proof["commit"].as_str()
            ) {
                let mut integrated = task.clone();
                integrated["integrationPending"] = false.into();
                if invalid_task_artifacts(home.as_deref(), &integrated).is_empty() {
                    let repo = FsPath::new(repo);
                    let mut patch = Map::from_iter([("integrationPending".into(), false.into())]);
                    if !md_git::contains_commit_sync(repo, base, commit) {
                        let paths = task_artifact_paths(home.as_deref(), &integrated);
                        let Some(relative) = paths.iter().map(|(_, path)| {
                            let relative = path.strip_prefix(repo).ok()?;
                            let canonical = path.canonicalize().ok()?;
                            (canonical == *path).then(|| relative.to_str()).flatten()
                        }).collect::<Option<Vec<_>>>() else { continue; };
                        let Some(verified) = md_git::equivalent_worker_delivery_sync(
                            repo, base, commit, &relative,
                        ) else { continue; };
                        integrated["integration"]["verifiedBaseCommit"] = verified.into();
                        patch.insert("integration".into(), integrated["integration"].clone());
                    }
                    integration_changed |= state.hive.lock().patch_task_if_current(id, Some(task), &patch)?;
                }
            }
        }
        if task["status"] == "doing" && task["pendingHandoff"].is_string() {
            deliver_handoff(state, task)?;
            continue;
        }
        let deps = md_hive::dag::dependency_ids(task);
        let needs_check = completed.map_or(task["awaitingDependencies"] == true, |id| deps.iter().any(|dep| dep == id));
        if task["status"] != "todo" || deps.is_empty() || !needs_check { continue; }
        let (Some(id), Some(to)) = (task["id"].as_str(), task["assignee"].as_str().filter(|a| is_routable_agent(a))) else { continue; };
        if crate::resident_reassignment::holds_delivery(state, to) {
            continue;
        }
        if tasks.iter().any(|card| card["assignee"] == to && card["stopPending"] == true) {
            continue;
        }
        if check_dispatch_capabilities(state, task, to).is_err() {
            continue;
        }
        let mcps = dispatch_mcp_ids(state, to, &[]);
        let unmerged = preserved_unmerged_keys(state);
        let mut claimed = task.clone();
        claimed["status"] = json!("doing");
        claimed["awaitingDependencies"] = json!(false);
        claimed["pendingHandoff"] = new_handoff();
        claimed["assignmentReceipt"] = claimed["pendingHandoff"].clone();
        {
            let mut hive = state.hive.lock();
            let current = hive.tasks();
            let Some(rows) = current["tasks"].as_array() else { continue; };
            if rows.iter().any(|card| card["assignee"] == to && card["stopPending"] == true) {
                continue;
            }
            if md_hive::dag::evaluate_dispatch_preflight(task, Some(task), rows, &unmerged, &mcps, None)
                != md_hive::dag::DispatchPreflight::Ready { continue; }
            if missing_dependency_artifact(home.as_deref(), &deps, rows, task["followsUp"].as_str()).is_some() { continue; }
            if !hive.patch_task_if_current(id, Some(task), claimed.as_object().ok_or_else(|| ApiError::bad_request("invalid_card", "Invalid task card"))?)? {
                continue;
            }
        }
        deliver_handoff(state, &claimed)?;
        dispatched.push(id.to_string());
    }
    if integration_changed || !dispatched.is_empty() { crate::routes_hive::emit_tasks_changed(state); }
    Ok(dispatched)
}

/// A compact observation for the operator and smaller models. Process state is
/// sampled for this request, independently of the debounced telemetry export.
async fn floor_status(State(state): State<AppState>) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || -> Result<_, ApiError> {
        state.sync_hive_home();
        let (registry, ledger) = {
            let mut hive = state.hive.lock();
            (hive.registry(), hive.tasks())
        };
        let starting = state.launching_agents.lock().clone();
        let workers = state.workers.lock().clone();
        let terminals = state.pty.list();
        let mut agents = Vec::new();
        for (id, row) in registry["agents"].as_object().into_iter().flatten() {
            if row["archived"] == true { continue; }
            let worker = workers.iter().find(|w| &w.worker_id == id);
            let running = worker.is_some() || terminals.iter().any(|p| p.id == format!("pty-{id}"));
            let status = if starting.contains(id) { "starting" } else if let Some(worker) = worker {
                crate::worker_lifecycle::worker_activity(
                    &state, worker, ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default(), md_core::time::now_ms(),
                ).0
            } else if running {
                row["status"].as_str().filter(|s| !matches!(*s, "stopped" | "sleeping")).unwrap_or("running")
            } else if row["sleeping"] == true { "sleeping" } else { "stopped" };
            agents.push(json!({"id":id, "status":status, "running":running,
                "provider":row["provider"], "model":row["model"], "capabilities":row["capabilities"]}));
        }
        let tasks: Vec<_> = ledger["tasks"].as_array().into_iter().flatten()
            .filter(|t| md_hive::dag::task_accepts_human_qa(t) || t["integrationPending"] == true)
            .map(|t| json!({"id":t["id"], "title":t["title"], "assignee":t["assignee"],
                "status":t["status"], "requiresCapabilities":t["requiresCapabilities"],
                "stoppedAt":t["stoppedAt"], "stopPending":t["stopPending"] == true,
                "stopDetail":md_hive::dag::task_is_stopped(t).then(|| t["lastError"].as_str()).flatten(),
                "openQuestions":md_hive::dag::open_human_qa_count(t),
                "integrationPending":t["integrationPending"] == true,
                "awaitingDependencies":t["awaitingDependencies"] == true,
                "assignmentReceipt":t["assignmentReceipt"], "lastError":t["lastError"],
                "dependsOn":md_hive::dag::dependency_ids(t)})).collect();
        let mut queued = Vec::new();
        if let Some(home) = state.harness_home() {
            let hive = home.join("hive");
            let mut sources = vec![(String::from("god"), hive.join("spawn-requests"))];
            for agent in std::fs::read_dir(hive.join("agents")).into_iter().flatten().flatten() {
                sources.push((agent.file_name().to_string_lossy().into_owned(), agent.path().join("spawn-requests")));
            }
            for (owner, dir) in sources {
                for entry in std::fs::read_dir(dir).into_iter().flatten().flatten() {
                    let path = entry.path();
                    if path.extension().is_some_and(|ext| ext == "json") && path.is_file() {
                        queued.push(json!({"requester":owner, "file":entry.file_name().to_string_lossy()}));
                    }
                }
            }
        }
        Ok(Json(json!({"observedAt":now_ms(), "agents":agents, "starting":starting, "tasks":tasks, "queuedSpawns":queued,
            "reassignments":crate::resident_reassignment::snapshot(&state)?})))
    }).await.map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/hive/status", axum::routing::get(floor_status))
        .route("/api/v1/hive/assign-project", post(post_assign_project))
        .route("/api/v1/hive/dispatch", post(post_dispatch))
        .route("/api/v1/hive/direct-dispatch", post(post_direct_dispatch))
        .route("/api/v1/hive/temp", post(post_managed_temp))
        .route("/api/v1/hive/temp/{id}", get(get_managed_temp))
        .route("/api/v1/hive/task-control", post(crate::task_stop::post_task_control))
        .route("/api/v1/hive/approve", post(post_approve))
        .route("/api/v1/hive/ask", post(post_ask))
        .route("/api/v1/hive/complete", post(post_complete))
        .route("/api/v1/hive/inbox/drain", post(post_inbox_drain))
}

fn dispatch_payload(rest: &[String]) -> Value {
    let brand_kit_writes = flag_values(rest, "--brand-kit-write");
    let mut payload = json!({
        "taskId": flag_one(rest, "--task"),
        "to": flag_one(rest, "--to").unwrap_or_default(),
        "title": flag_one(rest, "--title").unwrap_or_default(),
        "body": flag_one(rest, "--body").unwrap_or_default(),
        "orderId": flag_one(rest, "--order"),
        "cwd": flag_one(rest, "--cwd"),
        "dependsOn": flag_values(rest, "--depends-on"),
        "requiresApproved": flag_values(rest, "--requires-approved"),
        "requireApprovedDependencies": has_flag(rest, "--require-approved-dependencies"),
        "followsUp": flag_one(rest, "--follow-up"),
        "requiresMcp": flag_values(rest, "--requires-mcp"),
        "requiresCapabilities": flag_values(rest, "--requires-capability"),
        "expectedArtifacts": flag_values(rest, "--artifact"),
        "force": has_flag(rest, "--force"),
    });
    if !brand_kit_writes.is_empty() {
        payload["brandKitWrites"] = json!(brand_kit_writes);
        }
    payload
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
        "status" => send_json(reqwest::Method::GET, format!("{base}/api/v1/hive/status"), None).send().await?,
        "assign-project" => {
            let agent = flag_one(rest, "--agent").context("Use --agent <resident-id>.")?;
            let action = if has_flag(rest, "--interrupt") { Some("interrupt") }
                else if has_flag(rest, "--cancel") { Some("cancel") }
                else if has_flag(rest, "--retry") { Some("retry") }
                else if has_flag(rest, "--when-idle") { Some("schedule") }
                else { None };
            let cwd = flag_one(rest, "--cwd");
            if (action.is_none() || action == Some("schedule")) && cwd.is_none() {
                anyhow::bail!("Use --cwd <existing-office-project>.");
            }
            let handoff = if action == Some("schedule") && flag_one(rest, "--task").is_some() {
                Some(dispatch_payload(rest))
            } else {
                None
            };
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/assign-project"),
                Some(json!({"agentId":agent, "cwd":cwd, "action":action, "handoff":handoff}))).send().await?
        }
        "dispatch" => send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/dispatch"), Some(dispatch_payload(rest)))
                .send().await?,
        "temp" => {
            let id = flag_one(rest, "--request").context("Use --request <stable-request-id>.")?;
            if !is_safe_id(&id) {
                anyhow::bail!("Use letters, numbers, dashes, or underscores in the request ID.");
            }
            if has_flag(rest, "--status") {
                send_json(reqwest::Method::GET, format!("{base}/api/v1/hive/temp/{id}"), None).send().await?
            } else {
                let template = flag_one(rest, "--template").context("Use --template <role-template-id>.")?;
                let objective = flag_one(rest, "--objective").context("Use --objective <brief>.")?;
                let cwd = flag_one(rest, "--cwd").context("Use --cwd <shared-office-project>.")?;
                let mut payload = json!({
                    "requestId": id, "agentFile": template, "cwd": cwd, "objective": objective,
                    "dependsOn": flag_values(rest, "--depends-on"),
                    "requiresApproved": flag_values(rest, "--requires-approved"),
                    "requiresMcp": flag_values(rest, "--requires-mcp"),
                    "requiresCapabilities": flag_values(rest, "--requires-capability"),
                    "expectedArtifacts": flag_values(rest, "--artifact"),
                });
                if has_flag(rest, "--require-approved-dependencies") {
                    payload["requireApprovedDependencies"] = json!(true);
                }
                send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/temp"), Some(payload)).send().await?
            }
        }
        "stop" | "resume" => {
            let task = flag_one(rest, "--task").context("Use --task <id>.")?;
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/task-control"),
                Some(json!({"taskId": task, "action": sub}))).send().await?
        }
        "approve" => {
            let task = flag_one(rest, "--task").context("Use --task <completed-task-id>.")?;
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/approve"),
                Some(json!({"taskId":task, "after":flag_values(rest, "--after")}))).send().await?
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
                "instructionReceipt": flag_one(rest, "--instruction-receipt"),
            });
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/complete"), Some(payload))
                .send()
                .await?
        }
        "inbox" => {
            let payload = json!({
                "agentId": flag_one(rest, "--agent"),
                "claim": has_flag(rest, "--claim") || rest.last().is_some_and(|v| v == "--ack"),
                "receipts": flag_values(rest, "--ack"),
                "instruction": flag_one(rest, "--instruction"),
            });
            send_json(reqwest::Method::POST, format!("{base}/api/v1/hive/inbox/drain"), Some(payload))
                .send()
                .await?
        }
        _ => {
            println!(
                "Usage: md-hive <status|assign-project|dispatch|temp|stop|resume|approve|ask|complete|inbox> [options]\n\
                 - temp     --request <id> --template <role> --cwd <project> --objective <brief> [--artifact <path>] [--depends-on <id>] [--requires-approved <id>]\n\
                 - temp     --request <id> --status\n\
                 - assign-project --agent <resident-id> --cwd <existing-office-project> [--when-idle [--task <id> --title <text> --body <text>]]\n\
                 - dispatch --to <agent> --title <text> [--task <id>] [--cwd <dir>] [--depends-on <id>] [--requires-capability <name>] [--requires-mcp <id>] [--artifact <path>] [--body <text>]\n\
                 -          [--require-approved-dependencies] [--brand-kit-write <kit-relative-file>]\n\
                 - stop     --task <id>\n\
                 - resume   --task <id>\n\
                 - approve  --task <completed-task-id> [--after <correction-task-id>]\n\
                 - ask      --task <id> --question <text> [--option \"Label:detail\"]\n\
                 - complete --task <id> --summary <text> [--artifact <path>]\n\
                 - inbox    [--claim | --ack <receipt> | --instruction <receipt>]"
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
    async fn office_workflow_held_notes_stay_held_history_and_live_corrections_supersede_the_assignment() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("task-instruction-revision");
        {
            let mut hive = state.hive.lock();
            hive.register_worker("designer", Map::new()).unwrap();
            hive.add_task(json!({"id":"design", "status":"todo", "assignee":"designer",
                "description":"Use the verified artwork", "instructionEpoch":"delivery-cycle", "awaitingDependencies":true})).unwrap();
        }
        let god = state.broker.lock().grant_capability("god", vec![], false);
        let designer = state.broker.lock().grant_capability("designer", vec![], false);
        let app = crate::build_router(state.clone());
        let resolve = |id: &str| Request::post("/api/v1/hive/inbox/drain")
            .header("content-type", "application/json")
            .header("authorization", format!("Bearer {designer}"))
            .body(Body::from(json!({"instruction":id}).to_string())).unwrap();
        async fn body(response: axum::response::Response) -> Value {
            assert_eq!(response.status(), StatusCode::OK);
            serde_json::from_slice(&axum::body::to_bytes(response.into_body(), 64 * 1024).await.unwrap()).unwrap()
        }

        let obsolete = crate::routes_hive::send_hive_message(&state, json!({
            "id":"wrong-note", "to":"designer", "act":"request", "work":"design",
            "subject":"Wrong QA", "body":"Regenerate the original image",
        }), "god").unwrap();
        assert_eq!(body(app.clone().oneshot(resolve("wrong-note")).await.unwrap()).await["status"], "held");

        // Use the same filesystem outbox path as the native and shell send tools.
        let outbox = home.join("hive/agents/god/outbox");
        std::fs::create_dir_all(&outbox).unwrap();
        std::fs::write(outbox.join("correct.json"), r#"{
            "to":"designer","act":"inform","work":"design","subject":"QA corrected",
            "body":"Keep the current artwork"
        }"#).unwrap();
        crate::hive_poller_wake::process_outboxes_tick(&state);
        let held_note = state.hive.lock().inbox("designer").into_iter()
            .find(|message| message["subject"] == "QA corrected").unwrap();
        let held_id = held_note["id"].as_str().unwrap();
        assert!(held_note["instructionRevision"].as_u64().unwrap() > obsolete["instructionRevision"].as_u64().unwrap());

        let queued = state.db.lock().list_outbound(Some("designer"), true).unwrap();
        assert!(queued.iter().any(|item| item.text.contains("--instruction wrong-note")));
        assert!(queued.iter().any(|item| item.text.contains(held_id)));
        assert!(queued.iter().all(|item| !item.text.contains("Regenerate") && !item.text.contains("Keep the current artwork")));
        {
            let mut hive = state.hive.lock();
            hive.patch_task("design", &Map::from_iter([
                ("status".into(), json!("doing")), ("awaitingDependencies".into(), json!(false)),
                ("assignmentReceipt".into(), json!("assignment-verified")),
            ])).unwrap();
            hive.save_message(json!({"id":"assignment-verified", "to":"designer", "act":"request",
                "work":"design", "body":"Original brief"}), "office").unwrap();
            // Provider consumption can file the assignment before the model resolves it.
            hive.file_inbox_messages("designer", &["assignment-verified".to_owned()]);
        }
        let initial = body(app.clone().oneshot(resolve("assignment-verified")).await.unwrap()).await;
        assert_eq!(initial["status"], "current");
        assert!(initial["message"]["body"].as_str().unwrap().contains("Use the verified artwork"));
        for receipt in ["wrong-note", held_id] {
            let old = body(app.clone().oneshot(resolve(receipt)).await.unwrap()).await;
            assert_eq!(old["status"], "superseded");
            assert!(old["message"].is_null());
        }

        // Send the later correction through the filesystem bridge as well.
        std::fs::write(outbox.join("live.json"), r#"{
            "to":"designer","act":"request","work":"design",
            "subject":"Live revision","body":"Use the approved light artwork"
        }"#).unwrap();
        crate::hive_poller_wake::process_outboxes_tick(&state);
        let correction = state.hive.lock().inbox("designer").into_iter()
            .find(|message| message["subject"] == "Live revision").unwrap();
        let corrected_id = correction["id"].as_str().unwrap();
        {
            let mut hive = state.hive.lock();
            hive.file_inbox_messages("designer", &[corrected_id.to_owned()]);
            *hive = md_hive::manager::HiveManager::new(Some(home));
        }
        let superseded = body(app.clone().oneshot(resolve("assignment-verified")).await.unwrap()).await;
        assert_eq!(superseded["currentReceipt"], corrected_id);
        assert!(superseded["message"].is_null());
        let current = body(app.clone().oneshot(resolve(corrected_id)).await.unwrap()).await;
        assert_eq!(current["message"]["body"], "Use the approved light artwork");

        let complete = |token: &str, instruction: &str| Request::post("/api/v1/hive/complete")
            .header("content-type", "application/json").header("authorization", format!("Bearer {token}"))
            .body(Body::from(json!({"taskId":"design","instructionReceipt":instruction}).to_string())).unwrap();
        assert_eq!(app.clone().oneshot(complete(&designer, "wrong-note")).await.unwrap().status(),
            StatusCode::CONFLICT);
        assert_eq!(app.clone().oneshot(complete(&god, "")).await.unwrap().status(), StatusCode::OK);
        for receipt in ["wrong-note", held_id, corrected_id, "assignment-verified"] {
            let signed = body(app.clone().oneshot(resolve(receipt)).await.unwrap()).await;
            assert_eq!(signed["status"], "superseded");
            assert!(signed["message"].is_null());
        }
        state.delivery.clear_all();
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn office_workflow_existing_assignments_filter_legacy_notes_by_issue_time() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("legacy-instructions");
        let inbox = home.join("hive/agents/designer/inbox");
        let filed = inbox.join(".done");
        std::fs::create_dir_all(&filed).unwrap();
        let write_message = |path: &FsPath, message: Value| {
            std::fs::write(path, message.to_string()).unwrap();
        };
        let card = json!({
            "id":"design", "status":"doing", "assignee":"designer",
            "assignmentReceipt":"assignment-existing", "instructionEpoch":"existing-epoch"
        });
        write_message(&filed.join("assignment-existing.json"), json!({
            "id":"assignment-existing", "from":"office", "to":"designer",
            "act":"request", "work":"design", "ts":2000
        }));
        let note = |id: &str, revision: u64| json!({
            "id":id, "from":"god", "to":"designer", "act":"inform", "work":"design",
            "instructionEpoch":"existing-epoch", "instructionRevision":revision
        });
        let held = note("old-held", 1_999_000);
        write_message(&inbox.join("old-held.json"), held.clone());
        let mut hive = state.hive.lock();
        assert_eq!(instruction_state(&mut hive, &held, std::slice::from_ref(&card), "designer"),
            InstructionState::Obsolete);
        assert!(hive.latest_task_directive("designer", &card).is_none());

        let correction = note("old-active", 2_001_000);
        write_message(&filed.join("old-active.json"), correction.clone());
        assert_eq!(instruction_state(&mut hive, &correction, &[card], "designer"),
            InstructionState::Current);
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn live_status_observes_launch_reservations_queue_and_task_updates() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("floor-observation");
        state.hive.lock().add_task(json!({"id":"A", "status":"todo"})).unwrap();
        let queue = home.join("hive/spawn-requests");
        std::fs::create_dir_all(&queue).unwrap();
        std::fs::write(queue.join("review.json"), "{}").unwrap();
        let reservation = state.reserve_launch("qa").unwrap();
        assert!(state.reserve_launch("qa").is_none());
        let floor = floor_status(State(state.clone())).await.unwrap().0;
        assert_eq!(floor["starting"], json!(["qa"]));
        assert_eq!(floor["queuedSpawns"][0]["file"], "review.json");
        assert_eq!(floor["tasks"][0]["status"], "todo");
        drop(reservation);
        state.hive.lock().patch_task("A", &Map::from_iter([("status".into(), "done".into())])).unwrap();
        let next = floor_status(State(state)).await.unwrap().0;
        assert_eq!(next["starting"], json!([]));
        assert_eq!(next["tasks"], json!([]));
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn direct_ticket_retries_share_one_handoff_and_completes_without_waking_god() {
        use axum::{body::Body, http::Request};
        use tower::ServiceExt;
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("direct-ticket");
        state.hive.lock().sync_roster(&[json!({"id":"designer","name":"Designer","provider":"opencode"})], &[]).unwrap();
        let app = crate::build_router(state.clone());
        let worker = state.broker.lock().grant_capability("designer", vec![], false);
        let request = |body: &str, token: Option<&str>| {
            let request = Request::post("/api/v1/hive/direct-dispatch")
                .header("content-type", "application/json");
            let request = if let Some(token) = token {
                request.header("authorization", format!("Bearer {token}"))
            } else {
                request
            };
            request.body(Body::from(json!({"taskId":"card-small","title":"Short draft","to":"designer","body":body}).to_string())).unwrap()
        };
        assert_eq!(app.clone().oneshot(request("Draft a line", Some(&worker))).await.unwrap().status(), StatusCode::FORBIDDEN);
        for _ in 0..2 {
            assert_eq!(app.clone().oneshot(request("Draft a line", None)).await.unwrap().status(), StatusCode::OK);
        }
        assert_eq!(app.oneshot(request("Different work", None)).await.unwrap().status(), StatusCode::CONFLICT);
        assert_eq!(state.hive.lock().inbox("designer").len(), 1);
        let task = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(task["status"], "doing");
        assert_eq!(task["directDispatch"], true);
        let _ = complete_sync(&state, "designer", CompleteReq {
            task_id: "card-small".into(), summary: "Draft ready".into(), artifacts: vec![], skip_verify: false,
            instruction_receipt: None,
        }).unwrap();
        assert_eq!(state.hive.lock().tasks()["tasks"][0]["status"], "done");
        assert!(state.hive.lock().inbox("god").is_empty());
        state.delivery.clear_all();
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn typed_temp_uses_the_existing_poller_and_keeps_the_original_rejection() {
        use axum::{body::{Body, to_bytes}, http::Request};
        use tower::ServiceExt;
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("typed-temp");
        state.config.lock().update(json!({"orchestratorMaySpawn":true, "allowTemps":true})).unwrap();
        let god = state.broker.lock().grant_capability("god", vec![], false);
        let worker = state.broker.lock().grant_capability("researcher", vec![], false);
        let app = crate::build_router(state.clone());
        let payload = json!({
            "requestId":"small-research", "agentFile":"research-analyst",
            "cwd": home.join("absent-project"), "objective":"Verify one fact",
        });
        let request = |token: &str, payload: &Value| {
            Request::post("/api/v1/hive/temp")
                .header("content-type", "application/json")
                .header("authorization", format!("Bearer {token}"))
                .body(Body::from(payload.to_string())).unwrap()
        };
        assert_eq!(app.clone().oneshot(request(&worker, &payload)).await.unwrap().status(), StatusCode::FORBIDDEN);
        let queued = home.join("hive/spawn-requests/cli-small-research.json");
        let endpoint = app.clone();
        let launch = tokio::spawn(endpoint.oneshot(request(&god, &payload)));
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            while !queued.is_file() { tokio::task::yield_now().await; }
        }).await.unwrap();
        crate::hive_spawn_hire::process_spawn_requests(&state);
        let response = launch.await.unwrap().unwrap();
        assert_eq!(response.status(), StatusCode::UNPROCESSABLE_ENTITY);
        let result: Value = serde_json::from_slice(&to_bytes(response.into_body(), 4096).await.unwrap()).unwrap();
        assert_eq!(result["state"], "rejected");
        assert!(!queued.exists());
        let mut changed = payload.clone();
        changed["objective"] = json!("Different brief");
        assert_eq!(app.oneshot(request(&god, &changed)).await.unwrap().status(), StatusCode::CONFLICT);
        assert!(state.workers.lock().is_empty());
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn god_can_reassign_a_resident_and_dispatch_in_the_shared_project() {
        use axum::{body::{Body, to_bytes}, http::Request};
        use tower::ServiceExt;

        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("resident-assignment");
        let old = home.join("hive/projects/agents/designer");
        let new = home.join("hive/projects/Shared Campaign");
        let outsider = home.join("outside");
        for folder in [&old, &new, &outsider] {
            std::fs::create_dir_all(folder).unwrap();
        }
        let roster: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
            "agents":[{"id":"designer","name":"Designer","provider":"opencode","cwd":old}],
            "archived":[],"restorable":[],
        })).unwrap();
        assert!(state.roster.lock().write(Some(&home), &roster).ok);
        state.hive.lock().sync_roster(&roster.agents, &roster.archived).unwrap();
        let god = state.broker.lock().grant_capability("god", vec![], false);
        let designer = state.broker.lock().grant_capability("designer", vec![], false);
        let app = crate::build_router(state.clone());
        let request = |token: &str, path: &FsPath| {
            Request::builder().method("POST").uri("/api/v1/hive/assign-project")
                .header("authorization", format!("Bearer {token}"))
                .header("content-type", "application/json")
                .body(Body::from(json!({"agentId":"designer","cwd":path}).to_string())).unwrap()
        };
        let expect_error = |response: axum::response::Response, code: &'static str| async move {
            assert_eq!(response.status(), StatusCode::CONFLICT);
            let body: Value = serde_json::from_slice(&to_bytes(response.into_body(), 8192).await.unwrap()).unwrap();
            assert_eq!(body["code"], code);
        };
        assert_eq!(app.clone().oneshot(request(&designer, &new)).await.unwrap().status(), StatusCode::FORBIDDEN);
        expect_error(app.clone().oneshot(request(&god, &outsider)).await.unwrap(), "invalid_project").await;
        expect_error(app.clone().oneshot(request(&god, &old)).await.unwrap(), "invalid_project").await;

        let dispatch = || serde_json::from_value(json!({
            "taskId":"poster","to":"designer","title":"Lay out poster","cwd":new,
        })).unwrap();
        assert_eq!(dispatch_sync(&state, "god", dispatch()).unwrap_err().code, "workspace_mismatch");
        state.hive.lock().add_task(json!({"id":"current","assignee":"designer","status":"doing"})).unwrap();
        expect_error(app.clone().oneshot(request(&god, &new)).await.unwrap(), "agent_busy").await;
        state.hive.lock().patch_task("current", &Map::from_iter([("status".into(), json!("done"))])).unwrap();
        let response = app.oneshot(request(&god, &new)).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let canonical = new.canonicalize().unwrap();
        assert_eq!(state.hive.lock().registry()["agents"]["designer"]["cwd"], json!(canonical));
        assert!(old.is_dir());
        assert!(state.workers.lock().is_empty());
        state.hive.lock().add_task(json!({
            "id":"poster", "status":"todo", "cwd":old,
            "description":format!("Write `{}`", old.join("poster.md").display()),
            "expectedArtifacts":[old.join("poster.md")],
        })).unwrap();
        let dispatched = dispatch_sync(&state, "god", serde_json::from_value(json!({
            "taskId":"poster","to":"designer","title":"Lay out poster",
        })).unwrap()).unwrap();
        assert_eq!(dispatched.0["task"]["cwd"], json!(canonical));
        let inbox = state.hive.lock().inbox("designer");
        assert_eq!(inbox.len(), 1);
        let handoff = inbox[0]["body"].as_str().unwrap();
        assert!(handoff.contains(&format!("Write all project deliverables under `{}`", canonical.display())));
        assert!(handoff.contains(&format!("`{}`", canonical.join("poster.md").display())));
        assert!(!handoff.contains(old.to_str().unwrap()));
        assert_eq!(dispatched.0["task"]["expectedArtifacts"], json!(["poster.md"]));
        std::fs::write(old.join("poster.md"), "Previous poster").unwrap();
        std::fs::write(home.join("poster.md"), "Unrelated poster").unwrap();
        let complete = || serde_json::from_value(json!({
            "taskId":"poster","summary":"Poster delivered",
        })).unwrap();
        assert_eq!(complete_sync(&state, "designer", complete()).unwrap_err().code, "artifact_verification_failed");
        std::fs::write(new.join("poster.md"), "New poster").unwrap();
        assert!(complete_sync(&state, "designer", complete()).is_ok());
        std::fs::remove_dir_all(dir).ok();
    }

    #[cfg(unix)]
    #[tokio::test]
    async fn office_workflow_project_move_reopens_without_a_prompt_and_preserves_controls() {
        use crate::routes_agent_workspaces::assign_idle_project;
        use md_pty::manager::SpawnOptions;

        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("resident-terminal-assignment");
        let old = home.join("hive/projects/agents/editor");
        let new = home.join("hive/projects/campaign");
        for folder in [&old, &new] {
            std::fs::create_dir_all(folder).unwrap();
        }
        let roster: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
            "agents":[{"id":"editor","provider":"opencode","cwd":old,"role":"Editor"}],
            "archived":[],"restorable":[],
        })).unwrap();
        assert!(state.roster.lock().write(Some(&home), &roster).ok);
        state.hive.lock().sync_roster(&roster.agents, &roster.archived).unwrap();
        let original=state.pty.spawn(SpawnOptions {
            id:"pty-editor".into(), cwd:old.to_string_lossy().into_owned(), command:"/bin/cat".into(), args:vec![],
            cols:Some(80), rows:Some(24), env:Default::default(), shell_script:None, provider:Some("opencode".into()), resume:None, hive:None,
        });
        assert!(original.ok);
        let previous_generation = state.pty.active_generation("pty-editor").unwrap();
        state.control.lock().gate_tool("editor", "shell", true);
        state.supervisor.lock().note_hook("editor", "UserPromptSubmit", None, false, now_ms());
        let target = new.to_str().unwrap();
        assert_eq!(assign_idle_project(&state, "editor", target, None).unwrap_err().code, "agent_busy");
        assert_eq!(state.pty.active_generation("pty-editor"), Some(previous_generation));
        state.supervisor.lock().note_hook("editor", "Stop", None, false, now_ms());
        let cmd=Some(("/bin/sh".into(), vec!["-c".into(), "pwd; exec cat".into()]));
        let result=assign_idle_project(&state, "editor", target, cmd).unwrap();
        assert_eq!(result["changed"], true);
        assert!(state.pty.active_generation("pty-editor").unwrap() > previous_generation);
        assert!(state.control.lock().tool_decision("editor", "shell").deny);
        let cwd = new.canonicalize().unwrap();
        tokio::time::timeout(std::time::Duration::from_secs(3), async {
            while !state.pty.tail("pty-editor").contains(cwd.to_str().unwrap()) {
                tokio::time::sleep(std::time::Duration::from_millis(15)).await;
            }
        }).await.expect("the new terminal did not open in the assigned project");
        assert_eq!(state.hooks.agent_project("editor").as_deref(), Some(cwd.as_path()));
        let identity = std::fs::read_to_string(home.join("hive/agents/editor/identity.md")).unwrap();
        assert!(identity.contains(&format!("Write project deliverables under `{}`", cwd.display())));
        assert!(identity.contains("Read Office context under `$HIVE_ROOT`"));
        assert!(identity.contains("md-hive inbox --instruction <receipt>"));
        assert!(!identity.contains("inspect and work inside"));
        let queue = state.db.lock().list_outbound(Some("editor"), true).unwrap();
        assert!(queue.is_empty(), "Reassignment must leave the model idle: {queue:?}");
        state.pty.kill("pty-editor").unwrap();
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn research_dispatch_uses_a_matching_template_and_stop_holds_dependent_design() {
        use axum::{body::Body, http::Request};
        use tower::ServiceExt;

        let (dir, home, mut state) = crate::routes_hive::tests::hive_test_state("research-routing-stop");
        let project = home.join("hive/projects/newsroom");
        std::fs::create_dir_all(&project).unwrap();
        state.hive.lock().sync_roster(&[json!({
            "id": "designer", "provider": "opencode", "cwd": project,
            "capabilities": ["graphics", "social graphics"],
        })], &[]).unwrap();
        state.config.lock().update(json!({
            "godProvider": "opencode", "orchestratorMaySpawn": true,
        })).unwrap();
        state.temp_launch_commands.push("/bin/cat".into());

        let resident_req = serde_json::from_value(json!({
            "taskId": "research", "to": "designer", "title": "Research the newspaper",
            "requiresCapabilities": ["research"], "force": true,
        })).unwrap();
        assert_eq!(dispatch_sync(&state, "god", resident_req).unwrap_err().code, "capability_mismatch");
        assert!(state.hive.lock().inbox("designer").is_empty());

        let requests = home.join("hive/spawn-requests");
        std::fs::create_dir_all(&requests).unwrap();
        for (name, template) in [("wrong", "graphic-designer"), ("correct", "research-analyst")] {
            let request = json!({
                "provider": "opencode", "objective": "Gather evidence for the newspaper history",
                "agentFile": template, "cwd": project, "command": "/bin/cat",
                "isolate": false, "requiresCapabilities": ["research"],
            });
            std::fs::write(requests.join(format!("{name}.json")), request.to_string()).unwrap();
        }
        crate::hive_spawn_hire::process_spawn_requests(&state);
        let rejection = std::fs::read_to_string(requests.join(".failed/wrong.json")).unwrap();
        assert!(rejection.contains("lacks required capabilities: research"));
        let receipt: Value = serde_json::from_str(&std::fs::read_to_string(
            requests.join(".done/correct.json"),
        ).unwrap()).unwrap();
        let task_id = receipt["taskId"].as_str().unwrap();
        assert!(state.pty.info("pty-worker-correct").is_some());
        let design = dispatch_sync(&state, "god", serde_json::from_value(json!({
            "taskId": "design", "to": "designer", "title": "Design the post",
            "requiresCapabilities": ["Social Graphics"], "requiresApproved": [task_id],
        })).unwrap()).unwrap().0;
        assert_eq!(design["deferred"], true);

        let partial = project.join("partial.md");
        std::fs::write(&partial, "Keep these findings").unwrap();
        let app = router().with_state(state.clone());
        for _ in 0..2 {
            let response = app.clone().oneshot(Request::post("/api/v1/hive/task-control")
                .header("content-type", "application/json")
                .body(Body::from(json!({"taskId": task_id, "action": "stop"}).to_string()))
                .unwrap()).await.unwrap();
            assert_eq!(response.status(), StatusCode::OK);
        }
        assert!(state.pty.info("pty-worker-correct").is_none());
        assert_eq!(std::fs::read_to_string(&partial).unwrap(), "Keep these findings");

        *state.hive.lock() = md_hive::manager::HiveManager::new(Some(home.clone()));
        assert!(reconcile_handoffs(&state, None).unwrap().is_empty());
        let ledger = state.hive.lock().tasks();
        let held = ledger["tasks"].as_array().unwrap().iter().find(|task| task["id"] == task_id).unwrap();
        assert!(md_hive::dag::task_is_stopped(held));
        assert_eq!(held["stopPending"], false);
        assert_eq!(held["status"], "blocked");
        assert_eq!(held["requiresCapabilities"], json!(["research"]));
        assert!(state.hive.lock().inbox("designer").is_empty());
        let response = app.oneshot(Request::post("/api/v1/hive/task-control")
            .header("content-type", "application/json")
            .body(Body::from(json!({"taskId": task_id, "action": "resume"}).to_string()))
            .unwrap()).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let ledger = state.hive.lock().tasks();
        let resumed = ledger["tasks"].as_array().unwrap().iter().find(|task| task["id"] == task_id).unwrap();
        assert_eq!(resumed["status"], "todo");
        assert!(!md_hive::dag::task_is_stopped(resumed));
        assert!(state.hive.lock().inbox("designer").is_empty());
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn managed_temp_result_releases_dependent_work_from_its_receipt_task_id() {
        use axum::{body::{Body, to_bytes}, http::Request};
        use tower::ServiceExt;

        let (dir, home, mut state) = crate::routes_hive::tests::hive_test_state("managed-workflow");
        state.config.lock().update(json!({
            "godProvider":"opencode", "godModel":"office-gateway/fast", "orchestratorMaySpawn":true,
        })).unwrap();
        state.hive.lock().ensure_hive().unwrap();
        let project = home.join("hive/projects/workflow");
        std::fs::create_dir_all(&project).unwrap();
        state.temp_launch_commands.push("/bin/cat".into());
        let requests = home.join("hive/spawn-requests");
        std::fs::create_dir_all(&requests).unwrap();
        std::fs::write(requests.join("evidence.json"), json!({
            "provider":"opencode", "name":"Gather evidence", "objective":"Write an evidence brief",
            "agentFile":"research-analyst", "cwd":project, "command":"/bin/cat", "isolate":false,
            "expectedArtifacts":["evidence.md"],
        }).to_string()).unwrap();
        crate::hive_spawn_hire::process_spawn_requests(&state);
        let receipt: Value = serde_json::from_str(&std::fs::read_to_string(requests.join(".done/evidence.json")).unwrap()).unwrap();
        let task_id = receipt["taskId"].as_str().expect("managed spawn receipt must identify the task");
        assert_eq!(receipt["workerId"], "worker-evidence");
        assert_eq!(receipt["resolvedModel"], "office-gateway/fast");
        let registry = state.hive.lock().registry();
        let launch = &registry["agents"]["worker-evidence"]["tempLaunch"];
        let objective = state.hive.lock().inbox("worker-evidence").into_iter()
            .find(|message| message["subject"] == "Temp objective").unwrap();
        assert_eq!(launch["objectiveMessageId"], objective["id"]);
        let now = now_ms();
        for message_id in [objective["id"].as_str().unwrap(), "unrelated-message"] {
            let db = state.db.lock();
            let queued = db.enqueue_outbound(md_db::EnqueueRequest {
                agent_id: "worker-evidence".into(),
                kind: md_db::QueueItemKind::InboxWake,
                priority: None,
                text: "Fixture for delivery timing".into(),
                source: "temp-job".into(),
                provider_hint: None,
                precondition: None,
                dedupe_key: Some(format!("inbox:worker-evidence:{message_id}")),
                meta_json: None,
                now_ms: now as i64,
            }).unwrap();
            let claimed = db.claim_next_outbound("worker-evidence", now as i64).unwrap().unwrap();
            assert_eq!(claimed.id, queued.id);
            assert!(db.mark_outbound_delivered(&claimed.id, "submitted", "test", now as i64).unwrap());
        }

        let dependent = dispatch_sync(&state, "god", serde_json::from_value(json!({
            "taskId":"downstream", "to":"editor", "title":"Use the evidence brief",
            "dependsOn":[task_id],
        })).unwrap()).unwrap().0;
        assert_eq!(dependent["deferred"], true);
        assert!(state.hive.lock().inbox("editor").is_empty());

        let worker = state.workers.lock().pop().unwrap();
        std::fs::write(project.join("evidence.md"), "Verified evidence").unwrap();
        crate::worker_lifecycle::finish_worker_record(&state, worker, "done", true, Some("Evidence filed"));
        reconcile_handoffs(&state, Some(task_id)).unwrap();
        reconcile_handoffs(&state, Some(task_id)).unwrap();
        let tasks = state.hive.lock().tasks();
        let evidence = tasks["tasks"].as_array().unwrap().iter().find(|t| t["id"] == task_id).unwrap();
        assert_eq!(evidence["expectedArtifacts"], json!(["evidence.md"]));
        assert_eq!(evidence["status"], "done");
        assert_eq!(state.hive.lock().inbox("editor").len(), 1);

        *state.hive.lock() = md_hive::manager::HiveManager::new(Some(home.clone()));
        let app = crate::build_router(state.clone());
        let response = app.oneshot(Request::get("/api/v1/diagnostics/delivery-timings?agentId=worker-evidence")
            .body(Body::empty()).unwrap()).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let body: Value = serde_json::from_slice(&to_bytes(response.into_body(), 8192).await.unwrap()).unwrap();
        let rows = body.as_array().unwrap();
        assert_eq!(rows.len(), 2);
        let timing = rows.iter().find(|row| row["taskId"] == task_id).unwrap();
        assert_eq!(timing["taskCompletedAt"], evidence["completedAt"]);
        assert_eq!(timing["tempLaunch"], launch["timing"]);
        let stage = &timing["tempLaunch"];
        assert!(stage["requestFiledAt"].as_u64().unwrap() <= stage["spawnStartedAt"].as_u64().unwrap());
        assert!(stage["spawnStartedAt"].as_u64().unwrap() <= stage["registeredAt"].as_u64().unwrap());
        assert!(stage["registeredAt"].as_u64().unwrap() <= timing["createdAt"].as_u64().unwrap());
        assert_eq!(rows.iter().filter(|row| row["taskId"].is_null()).count(), 1);
        assert!(!rows.iter().any(|row| row.get("text").is_some() || row.get("dedupeKey").is_some()));
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn claims_review_waits_for_explicit_approval_after_corrections_integrate() {
        use axum::{body::Body, http::Request};
        use tower::ServiceExt;

        let (dir, home, mut state) = crate::routes_hive::tests::hive_test_state("claims-approval");
        state.config.lock().update(json!({"godProvider":"opencode", "orchestratorMaySpawn":true})).unwrap();
        state.temp_launch_commands.push("/bin/cat".into());
        let root = state.hive.lock().ensure_hive().unwrap();
        let project = home.join("hive/projects/release");
        std::fs::create_dir_all(&project).unwrap();
        {
            let mut hive = state.hive.lock();
            hive.add_task(json!({"id":"production", "status":"done", "cwd":project,
                "expectedArtifacts":["export.pdf"]})).unwrap();
            hive.add_task(json!({"id":"reference", "status":"done"})).unwrap();
            hive.add_task(json!({"id":"corrections", "status":"done", "integrationPending":true})).unwrap();
        }
        let claims_request = root.join("spawn-requests/claims.json");
        std::fs::create_dir_all(claims_request.parent().unwrap()).unwrap();
        std::fs::write(&claims_request, json!({
            "name":"Claims review", "objective":"Review the release", "agentFile":"legal-and-compliance",
            "command":"/bin/cat", "cwd":project, "isolate":false, "dependsOn":["production"],
        }).to_string()).unwrap();
        let resident_review: DispatchReq = serde_json::from_value(json!({
            "taskId":"resident-review", "to":"reviewer", "title":"Review release",
            "dependsOn":["reference"], "requiresApproved":["production"], "force":true,
        })).unwrap();
        assert_eq!(dispatch_sync(&state, "god", resident_review).unwrap().0["deferred"], true);
        crate::hive_spawn_hire::process_spawn_requests(&state);
        assert!(claims_request.is_file());
        assert!(state.workers.lock().is_empty());
        assert!(state.hive.lock().inbox("reviewer").is_empty());

        let god = state.broker.lock().grant_capability("god", vec![], false);
        let reviewer = state.broker.lock().grant_capability("reviewer", vec![], false);
        let app = crate::build_router(state.clone());
        let approve = |token: &str| Request::post("/api/v1/hive/approve")
            .header("content-type", "application/json")
            .header("authorization", format!("Bearer {token}"))
            .body(Body::from(r#"{"taskId":"production","after":["corrections"]}"#)).unwrap();
        assert_eq!(app.clone().oneshot(approve(&reviewer)).await.unwrap().status(), StatusCode::FORBIDDEN);
        assert_eq!(app.clone().oneshot(approve(&god)).await.unwrap().status(), StatusCode::CONFLICT);
        crate::hive_spawn_hire::process_spawn_requests(&state);
        assert!(claims_request.is_file());

        state.hive.lock().patch_task("corrections",
            &Map::from_iter([("integrationPending".into(), Value::Bool(false))])).unwrap();
        // Completion and the correction alone cannot sign off on a folder.
        let export = project.join("export.pdf");
        std::fs::create_dir(&export).unwrap();
        assert_eq!(app.clone().oneshot(approve(&god)).await.unwrap().status(), StatusCode::CONFLICT);
        std::fs::remove_dir(&export).unwrap();
        std::fs::write(&export, b"exported file").unwrap();
        assert_eq!(app.clone().oneshot(approve(&god)).await.unwrap().status(), StatusCode::OK);
        assert_eq!(app.oneshot(approve(&god)).await.unwrap().status(), StatusCode::OK);
        crate::hive_spawn_hire::process_spawn_requests(&state);
        crate::hive_spawn_hire::process_spawn_requests(&state);
        assert_eq!(state.workers.lock().len(), 1);
        assert_eq!(state.hive.lock().inbox("reviewer").len(), 1);
        assert!(root.join("spawn-requests/.done/claims.json").is_file());
        state.pty.kill_all();
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn office_workflow_waiting_handoff_includes_verified_dependency_files_and_correction_once() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("waiting-handoff-artifacts");
        let project = home.join("hive/projects/research");
        std::fs::create_dir_all(&project).unwrap();
        state.hive.lock().add_task(json!({
            "id": "research", "status": "done", "cwd": project, "expectedArtifacts": ["report.md"],
            "summary": "Correction: the source gives November 2026.",
        })).unwrap();
        let req: DispatchReq = serde_json::from_value(json!({
            "taskId":"design", "to":"designer", "title":"Use the verified research", "dependsOn":["research"],
        })).unwrap();
        assert_eq!(dispatch_sync(&state, "god", req).unwrap().0["deferred"], true);
        assert!(reconcile_handoffs(&state, None).unwrap().is_empty());
        assert!(state.hive.lock().inbox("designer").is_empty());
        let report = project.join("report.md");
        std::fs::write(&report, b"Verified input").unwrap();
        assert_eq!(reconcile_handoffs(&state, None).unwrap(), ["design"]);
        assert!(reconcile_handoffs(&state, None).unwrap().is_empty());
        let inbox = state.hive.lock().inbox("designer");
        assert_eq!(inbox.len(), 1);
        let body = inbox[0]["body"].as_str().unwrap();
        assert!(body.contains(report.to_str().unwrap()));
        assert!(body.contains("Correction: the source gives November 2026."));
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn worktree_completion_checks_local_outputs_and_waits_for_final_files() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("worktree-completion");
        let repo = home.join("hive/projects/research");
        let worktree = home.join("worktrees/research-worker");
        let output = "research/report.md";
        std::fs::create_dir_all(&repo).unwrap();
        std::fs::create_dir_all(worktree.join("research")).unwrap();
        assert!(md_git::init_repo_sync(&repo, Some("Initial project")));
        let commit = md_git::head_commit_sync(&repo).unwrap();
        std::fs::write(worktree.join(output), b"Verified research").unwrap();
        let declared = [
            repo.join(output).to_string_lossy().into_owned(),
            "hive/projects/research/research/report.md".to_owned(),
            output.to_owned(),
        ];
        assert!(verify_worktree_artifacts(Some(&home), &worktree, &repo, &declared).is_empty());
        std::fs::create_dir_all(repo.join("research")).unwrap();
        std::fs::write(repo.join("research/stale.md"), b"Only present in main").unwrap();
        let stale = [repo.join("research/stale.md").to_string_lossy().into_owned()];
        assert_eq!(verify_worktree_artifacts(Some(&home), &worktree, &repo, &stale), stale);

        let id = "HAR-12";
        state.hive.lock().add_task(json!({
            "id": id, "status": "done", "cwd": worktree,
            "summary": "Verified research", "integrationPending": true,
            "expectedArtifacts": declared,
            "integration": {"repo": repo, "base": "HEAD", "commit": commit},
        })).unwrap();
        reconcile_handoffs(&state, None).unwrap();
        assert_eq!(state.hive.lock().tasks()["tasks"][0]["integrationPending"], true);
        std::fs::write(repo.join(output), b"Verified research").unwrap();
        reconcile_handoffs(&state, None).unwrap();
        reconcile_handoffs(&state, None).unwrap();
        assert_eq!(state.hive.lock().tasks()["tasks"][0]["integrationPending"], false);
        let hits = md_hive::memory::search_memory(&home, id, 10);
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].completion.as_ref().unwrap().deliverables, [
            home.join("hive/projects/research/research/report.md").strip_prefix(&home).unwrap(),
        ]);
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn approval_resolves_relative_and_absolute_worktree_outputs_after_merge() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("post-merge-approval");
        let repo = home.join("hive/projects/project");
        let retired = home.join("worktrees/retired");
        std::fs::create_dir_all(repo.join("renders")).unwrap();
        std::fs::write(repo.join("renders/a.png"), b"poster").unwrap();
        let card = json!({
            "id": "export", "status": "done", "cwd": retired, "integrationPending":false,
            "integration":{"repo":repo,"commit":"integrated","base":"main"},
            "expectedArtifacts":["renders/a.png", retired.join("renders/b.png")],
        });
        state.hive.lock().add_task(card).unwrap();
        let approve = || ApproveReq { task_id: "export".into(), after: vec![] };
        assert_eq!(approve_sync(&state, approve()).unwrap_err().code, "approval_artifacts_invalid");
        std::fs::write(repo.join("renders/b.png"), b"second poster").unwrap();
        assert_eq!(approve_sync(&state, approve()).unwrap().0["ok"], true);
        assert!(!retired.exists());
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn follow_up_preserves_signoff_and_gates_its_own_qa() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("follow-up-qa");
        let signed_off = json!({"id":"old", "status":"done", "assignee":"editor",
            "summary":"Approved earlier delivery", "artifacts":["earlier.png"]});
        state.hive.lock().add_task(signed_off.clone()).unwrap();
        let request = |id: &str, parent: &str| serde_json::from_value(json!({
            "taskId": id, "to":"editor", "title":"Replace the current export",
            "body":"Update current.png using the verified tab geometry.", "followsUp":parent
        })).unwrap();
        assert_eq!(
            dispatch_sync(&state, "god", request("new", "missing")).unwrap_err().code,
            "invalid_follow_up"
        );
        assert_eq!(
            dispatch_sync(&state, "god", request("old", "old")).unwrap_err().code,
            "invalid_follow_up"
        );
        let follow_up = dispatch_sync(&state, "god", request("new", "old")).unwrap().0;
        assert_eq!(follow_up["task"]["followsUp"], "old");
        assert_eq!(follow_up["task"]["dependsOn"], json!(["old"]));
        assert_eq!(follow_up["task"]["status"], "doing");
        assert!(state.hive.lock().inbox("editor")[0]["body"].as_str().unwrap().contains("own task ID"));
        let review = dispatch_sync(&state, "god", serde_json::from_value(json!({
            "taskId":"new-qa", "to":"qa", "title":"Review current.png", "dependsOn":["new"]
        })).unwrap()).unwrap().0;
        assert_eq!(review["deferred"], true);
        assert!(state.hive.lock().inbox("qa").is_empty());
        let report = serde_json::from_value(json!({"taskId":"new","summary":"Updated current export"})).unwrap();
        assert_eq!(complete_sync(&state, "editor", report).unwrap().0["autoDispatched"], json!(["new-qa"]));
        assert_eq!(state.hive.lock().inbox("qa").len(), 1);
        let ledger = state.hive.lock().tasks();
        let parent = ledger["tasks"].as_array().unwrap().iter().find(|c| c["id"] == "old").unwrap();
        assert_eq!(parent["summary"], signed_off["summary"]);
        assert_eq!(parent["artifacts"], signed_off["artifacts"]);
        assert_eq!(parent["status"], "done");
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn retry_and_restart_keep_one_handoff_and_reject_late_reports() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("handoff-retry");
        let request = |to: &str| serde_json::from_value(json!({"taskId":"review","to":to,"title":"Review"})).unwrap();
        assert!(resolve_caller(&state, &HeaderMap::new()).is_err());
        assert_eq!(dispatch_sync(&state, "qa", request("editor")).unwrap_err().code, "dispatch_denied");
        let mut unassigned_path = request("qa");
        unassigned_path.cwd = Some(dir.to_string_lossy().into_owned());
        assert_eq!(dispatch_sync(&state, "god", unassigned_path).unwrap_err().code, "workspace_mismatch");
        assert!(dispatch_sync(&state, "god", request("qa")).is_ok());
        assert!(dispatch_sync(&state, "god", request("qa")).is_ok());
        assert!(dispatch_sync(&state, "god", request("editor")).is_err());
        let message = state.hive.lock().inbox("qa")[0].clone();
        assert_eq!(state.hive.lock().inbox("qa").len(), 1);
        // The on-disk receipt survived but the process stopped before clearing it.
        state.hive.lock().patch_task("review", &Map::from_iter([
            ("pendingHandoff".into(), message["id"].clone())
        ])).unwrap();
        reconcile_handoffs(&state, None).unwrap();
        assert_eq!(state.hive.lock().inbox("qa").len(), 1);
        let mut reassigned = request("editor");
        reassigned.force = true;
        assert!(dispatch_sync(&state, "god", reassigned).is_ok());
        let report = || serde_json::from_value(json!({"taskId":"review","summary":"Finished"})).unwrap();
        assert!(complete_sync(&state, "qa", report()).is_err());
        state.hive.lock().patch_task("review", &Map::from_iter([("tempOwner".into(), "editor".into())])).unwrap();
        assert_eq!(complete_sync(&state, "editor", report()).unwrap_err().code, "temp_report_required");
        state.hive.lock().patch_task("review", &Map::from_iter([("tempOwner".into(), Value::Null)])).unwrap();
        assert!(complete_sync(&state, "editor", report()).is_ok());
        assert_eq!(complete_sync(&state, "editor", report()).unwrap().0["alreadyDone"], true);
        assert_eq!(state.hive.lock().inbox("god").iter().filter(|m| m["act"] == "done").count(), 1);
        let mut reopened = request("qa");
        reopened.force = true;
        let reopened = dispatch_sync(&state, "god", reopened).unwrap().0;
        assert_eq!(reopened["task"]["status"], "doing");
        assert!(reopened["task"]["completedBy"].is_null());
        assert!(reopened["task"]["summary"].is_null());
        std::fs::remove_dir_all(dir).ok();
    }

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

        // 1. God dispatches T-1 to coder (with expectedArtifact) and T-2 to qa depending on T-1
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
        let receipt = drain_body["messages"][0]["receipt"].as_str().unwrap();
        let ack = app.clone().oneshot(
            Request::post("/api/v1/hive/inbox/drain")
                .header("content-type", "application/json")
                .header("authorization", format!("Bearer {coder_tok}"))
                .body(Body::from(json!({"receipts":[receipt]}).to_string())).unwrap()
        ).await.unwrap();
        assert_eq!(ack.status(), StatusCode::OK);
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

        let _ = std::fs::remove_dir_all(&root);
    }
}
