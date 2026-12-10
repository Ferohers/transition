//! Private agent workspaces: automatic assignment, listing, and safe cleanup.
//!
//! Every agent gets its own folder under `<harness_home>/hive/projects` (the
//! directory Docker bind-mounts), so agents never share provider config or
//! per-folder transcripts. Cleanup only moves marked folders to
//! `<harness_home>/hive/.trash/projects`; purging that trash is a separate step.

use crate::{error::ApiError, routes_projects::build_projects_payload, state::AppState};
use axum::{Json, Router, extract::State, routing::{get, post}};
use md_core::{domain::{AgentFsmState, FlowHopStatus}, time::now_ms};
use md_hive::workspace;
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    collections::HashSet,
    path::{Path, PathBuf},
};

/// Records a workspace event in the Advance tab flow log.
pub(crate) fn log_workspace_event(state: &AppState, agent_id: &str, subject: &str, detail: String) {
    let ts = now_ms();
    let trace_id = format!("workspace-{agent_id}-{ts}");
    {
        let mut sup = state.supervisor.lock();
        sup.begin_trace(&trace_id, subject, Some(agent_id), None, "Workspace", Some(detail), ts);
        sup.advance_trace(&trace_id, "Ready", FlowHopStatus::Ok, None, ts);
    }
    crate::routes_diagnostics::emit_flow_health(state);
}

/// Resolves a spawn `cwd`. An empty or `@auto` value becomes the agent's private
/// folder; any other value is returned unchanged.
pub(crate) fn resolve_spawn_cwd(
    state: &AppState,
    agent_id: &str,
    requested: &str,
) -> Result<String, String> {
    if !workspace::is_auto_cwd(requested) {
        return Ok(requested.to_string());
    }
    let home = state
        .harness_home()
        .ok_or("Set up a workspace before adding an agent.")?;
    let hive_root = home.join("hive");
    let dir = workspace::ensure_agent_workspace(&hive_root, agent_id, now_ms())
        .map_err(|e| format!("Could not create a private folder for this agent: {e}"))?;
    if state.mounted_home.is_some() {
        state.mounted_project_path(&workspace::projects_dir(&hive_root), &dir)?;
    }
    let _ = md_git::init_repo_sync(&dir, Some("Project folder made by Munder Difflin"));
    log_workspace_event(
        state,
        agent_id,
        "Private folder assigned",
        format!("{agent_id} works in {}", dir.display()),
    );
    Ok(dir.to_string_lossy().into_owned())
}

/// Advance-tab warning when a manually chosen folder is already another agent's.
pub(crate) fn warn_if_shared(state: &AppState, agent_id: &str, cwd: &Path) {
    let registry = state.hive.lock().registry();
    if let Some(other) = workspace::other_agent_in(&registry, agent_id, cwd) {
        log_workspace_event(
            state,
            agent_id,
            "Shared folder",
            format!(
                "{agent_id} shares {} with {other}; they share provider settings there. Use an automatic folder to keep them apart.",
                cwd.display()
            ),
        );
    }
}

/// Moves an idle resident into an existing Office project and reattaches its terminal.
pub(crate) fn assign_idle_project(
    state: &AppState,
    agent_id: &str,
    cwd: &str,
    command_override: Option<(String, Vec<String>)>,
) -> Result<Value, ApiError> {
    assign_project(state, agent_id, cwd, command_override, None)
}

pub(crate) fn validate_reassignment_target(state: &AppState, cwd: &str) -> Result<(PathBuf, PathBuf), ApiError> {
    let home = state.harness_home().ok_or_else(|| {
        ApiError::conflict("no_workspace", "Set up an Office workspace first.")
    })?;
    let projects = workspace::projects_dir(&home.join("hive")).canonicalize().map_err(|_| {
        ApiError::conflict("no_projects", "Office could not open its projects directory.")
    })?;
    let requested = md_core::config::expand_tilde(cwd);
    let invalid_project = || ApiError::conflict("invalid_project", "Choose an existing shared project folder inside the Office projects directory.");
    let target = requested.canonicalize().map_err(|_| invalid_project())?;
    let top = target.strip_prefix(&projects).ok()
        .and_then(|relative| relative.components().next())
        .and_then(|part| part.as_os_str().to_str())
        .filter(|part| !part.starts_with('.') && !matches!(*part, "agents" | "brandkit"));
    if !target.is_dir() || top.is_none()
        || home.canonicalize().ok().is_none_or(|root| projects != root.join("hive/projects"))
        || (state.mounted_home.is_some() && state.mounted_project_path(&projects, &target).is_err())
    {
        return Err(invalid_project());
    }

    Ok((home, target))
}

pub(crate) fn assign_project(
    state: &AppState,
    agent_id: &str,
    cwd: &str,
    command_override: Option<(String, Vec<String>)>,
    scheduled: Option<&str>,
) -> Result<Value, ApiError> {
    let maintenance = state.maintenance.try_write().map_err(|_| {
        ApiError::conflict("office_busy", "Office is processing another operation. Retry the project assignment shortly.")
    })?;
    if scheduled.is_none() && crate::resident_reassignment::holds_delivery(state, agent_id) {
        return Err(ApiError::conflict("reassignment_pending", "A scheduled reassignment already owns this resident."));
    }
    let (home, target) = validate_reassignment_target(state, cwd)?;
    state.sync_hive_home();
    let previous = state.roster.lock().read(Some(&home)).ok_or_else(|| {
        ApiError::conflict("no_roster", "Office has no active roster.")
    })?;
    let mut next = previous.clone();
    let row = next.agents.iter_mut().find(|entry| entry["id"] == agent_id)
        .and_then(Value::as_object_mut).ok_or_else(|| {
            ApiError::conflict("agent_not_found", "Choose an active resident agent from the roster.")
        })?;
    let (registry, ledger, inbox) = {
        let mut hive = state.hive.lock();
        (hive.registry(), hive.tasks(), hive.inbox(agent_id))
    };
    let resident = &registry["agents"][agent_id];
    if agent_id == "god" || agent_id.starts_with("worker-")
        || resident["isGod"] == true || resident["isTemp"] == true || resident["archived"] == true
        || ["isGod", "isTemp", "archived"].iter().any(|key| row.get(*key) == Some(&Value::Bool(true)))
    {
        return Err(ApiError::conflict("not_resident", "Only active resident specialists can change projects through this command."));
    }
    let old_cwd = row.get("cwd").and_then(Value::as_str).map(md_core::config::expand_tilde)
        .and_then(|path| path.canonicalize().ok());
    if scheduled.is_none() && old_cwd.as_ref() == Some(&target) {
        return Ok(json!({"ok":true, "agentId":agent_id, "cwd":target, "changed":false}));
    }
    let launch = state.reserve_project_assignment(agent_id).ok_or_else(|| {
        ApiError::conflict("agent_busy", "Another operation is starting this agent. Retry when its terminal is ready.")
    })?;

    let pty_id = format!("pty-{agent_id}");
    let was_live = state.pty.info(&pty_id).is_some();
    let ctl = state.control.lock().snapshot(agent_id);
    let has_open_task = ledger["tasks"].as_array().into_iter().flatten().any(|task| {
        task["assignee"] == agent_id && md_hive::dag::task_accepts_human_qa(task)
            && !(scheduled.is_some_and(|id| task["id"] == id) && task["status"] == "todo")
    });
    let has_active_queue = !state.db.lock().list_outbound(Some(agent_id), false)
        .map_err(|error| ApiError::internal("queue_read_failed", error.to_string()))?.is_empty();
    let terminal_ready = state.supervisor.lock().agent_state(agent_id)
        .is_some_and(|agent| agent.fsm == AgentFsmState::Ready);
    let turn_activity = crate::opencode_delivery::worker_turn_activity(state, agent_id);
    let turn_open = turn_activity.is_some_and(|(busy, idle, _)| busy > idle);
    let ready = if scheduled.is_some() {
        turn_activity.map_or(terminal_ready, |(busy, idle, _)| idle > 0 && idle >= busy)
    } else {
        terminal_ready && !turn_open
    };
    if has_open_task || (scheduled.is_none() && has_active_queue) || ctl.paused || ctl.halted || ctl.auto_delivery_paused
        || !ctl.tool_approvals.is_empty()
        || ["onHold", "manualWakeOnly", "sleepLocked"].iter().any(|flag| {
            resident[*flag] == true || row.get(*flag) == Some(&Value::Bool(true))
        })
        || (was_live && !ready)
        || (scheduled.is_none() && !crate::hive_poller_wake::pending_inbox_wake(state, agent_id, &inbox).is_empty())
    {
        let reason = if has_open_task {
            "The resident has an open task in its current workspace."
        } else if was_live && !ready {
            "Waiting for the provider to confirm the resident is idle."
        } else {
            "The resident has queued work, pending approvals or a manual hold."
        };
        return Err(ApiError::conflict("agent_busy", reason));
    }
    if old_cwd.as_ref() == Some(&target) {
        return Ok(json!({"ok":true, "agentId":agent_id, "cwd":target, "changed":false}));
    }
    row.insert("cwd".into(), json!(target));
    row.remove("sessionId");
    let target_info = row.clone();
    if let Err(error) = save_project_roster(state, &home, &next) {
        if let Err(restore) = save_project_roster(state, &home, &previous) {
            tracing::error!(%agent_id, error = %restore.message, "could not restore the resident's prior project assignment");
        }
        return Err(error);
    }

    if was_live {
        if let Err(error) = state.pty.kill(&pty_id) {
            save_project_roster(state, &home, &previous)?;
            return Err(ApiError::conflict("terminal_stop_failed", error.to_string()));
        }
        state.delivery.native.remove(&pty_id);
        state.submitter.forget_pty(&pty_id);
        state.hooks.reset_agent_session(agent_id);
    }
    // The old terminal is closed and the new scope is durable. Allow startup
    // hooks through while keeping reset and floor-switch operations excluded.
    let _maintenance = tokio::sync::RwLockWriteGuard::downgrade(maintenance);
    let restarted = (!was_live && scheduled.is_none())
        || crate::routes_hive_delivery::wake_reserved_agent_pty(state, agent_id, &target_info, command_override, &launch);

    log_workspace_event(state, agent_id, "Project reassigned", format!("{agent_id} works in {}", target.display()));
    crate::hive_bootstrap::sync_fleet_json(state);
    let roster = state.roster.lock().read(Some(&home)).unwrap_or(next);
    state.emit("roster:updated", serde_json::to_value(roster).unwrap_or_default());
    if !restarted {
        return Err(ApiError::conflict("project_start_failed", "The assignment was saved. The resident's terminal failed to reopen in the new project. Retry opening it there before dispatching work."));
    }
    Ok(json!({"ok":true, "agentId":agent_id, "cwd":target, "changed":true}))
}

fn save_project_roster(state: &AppState, home: &Path, roster: &md_hive::roster::RosterSnapshot) -> Result<(), ApiError> {
    let write = state.roster.lock().write(Some(home), roster);
    if !write.ok {
        return Err(ApiError::internal("roster_write_failed", write.error.unwrap_or_else(|| "Office could not save the project assignment.".into())));
    }
    state.hive.lock().sync_roster(&roster.agents, &roster.archived)
        .map_err(|error| ApiError::internal("registry_write_failed", error.to_string()))
}

fn live_agents(state: &AppState) -> (HashSet<String>, Vec<PathBuf>) {
    let registry = state.hive.lock().registry();
    let mut owners = HashSet::new();
    let mut cwds = Vec::new();
    if let Some(agents) = registry.get("agents").and_then(Value::as_object) {
        for (id, a) in agents {
            owners.insert(id.clone());
            if let Some(c) = a.get("cwd").and_then(Value::as_str).filter(|c| !c.is_empty()) {
                cwds.push(PathBuf::from(c));
            }
        }
    }
    (owners, cwds)
}

fn trash_count(hive_root: &Path) -> usize {
    std::fs::read_dir(hive_root.join(".trash/projects")).map_or(0, |d| d.flatten().count())
}

fn listing(state: &AppState) -> Value {
    let Some(home) = state.harness_home() else {
        return json!({ "ok": false, "error": "Set up a workspace first." });
    };
    let hive_root = home.join("hive");
    let (owners, cwds) = live_agents(state);
    let items: Vec<Value> = workspace::list_managed(&hive_root, &owners, &cwds)
        .into_iter()
        .map(|w| json!({ "name": w.name, "path": w.path, "owner": w.owner, "inUse": w.in_use }))
        .collect();
    json!({
        "ok": true,
        "root": workspace::projects_dir(&hive_root),
        "brandkit": workspace::brandkit_dir(&hive_root),
        "workspaces": items,
        "trashCount": trash_count(&hive_root),
    })
}

async fn managed_list(State(state): State<AppState>) -> Json<Value> {
    Json(tokio::task::spawn_blocking(move || listing(&state)).await.unwrap_or_else(
        |_| json!({ "ok": false, "error": "Could not read workspaces." }),
    ))
}

#[derive(Deserialize, Default)]
struct CleanupReq {
    /// Restrict cleanup to these folder names; omitted means every unused one.
    names: Option<Vec<String>>,
}

fn cleanup(state: &AppState, req: &CleanupReq) -> Value {
    let Some(home) = state.harness_home() else {
        return json!({ "ok": false, "error": "Set up a workspace first." });
    };
    let hive_root = home.join("hive");
    let (owners, cwds) = live_agents(state);
    let mut archived = Vec::new();
    let mut skipped = Vec::new();
    for w in workspace::list_managed(&hive_root, &owners, &cwds) {
        if req.names.as_ref().is_some_and(|n| !n.contains(&w.name)) {
            continue;
        }
        if w.in_use {
            skipped.push(w.name);
            continue;
        }
        match workspace::archive_workspace(&hive_root, &w.name, now_ms()) {
            Ok(_) => archived.push(w.name),
            Err(_) => skipped.push(w.name),
        }
    }
    if !archived.is_empty() {
        log_workspace_event(
            state,
            "god",
            "Workspace cleanup",
            format!("Moved {} unused folder(s) to the workspace trash: {}", archived.len(), archived.join(", ")),
        );
        state.emit("projects:changed", build_projects_payload(state));
    }
    json!({ "ok": true, "archived": archived, "skipped": skipped, "trashCount": trash_count(&hive_root) })
}

async fn managed_cleanup(
    State(state): State<AppState>,
    body: Option<Json<CleanupReq>>,
) -> Json<Value> {
    let req = body.map(|Json(r)| r).unwrap_or_default();
    let out = tokio::task::spawn_blocking(move || {
        cleanup(&state, &req)
    })
    .await;
    Json(out.unwrap_or_else(|_| json!({ "ok": false, "error": "Cleanup failed." })))
}

async fn managed_purge_trash(State(state): State<AppState>) -> Json<Value> {
    let out = tokio::task::spawn_blocking(move || {
        let Some(home) = state.harness_home() else {
            return json!({ "ok": false, "error": "Set up a workspace first." });
        };
        let res = workspace::purge_trash(&home.join("hive"));
        match res {
            Ok(n) => {
                if n > 0 {
                    log_workspace_event(&state, "god", "Workspace trash emptied", format!("Deleted {n} archived folder(s) for good."));
                }
                json!({ "ok": true, "purged": n })
            }
            Err(e) => json!({ "ok": false, "error": e.to_string() }),
        }
    })
    .await;
    Json(out.unwrap_or_else(|_| json!({ "ok": false, "error": "Purge failed." })))
}

pub(crate) fn agent_workspaces_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/workspaces/managed", get(managed_list))
        .route("/api/v1/workspaces/managed/cleanup", post(managed_cleanup))
        .route("/api/v1/workspaces/managed/purge-trash", post(managed_purge_trash))
}
