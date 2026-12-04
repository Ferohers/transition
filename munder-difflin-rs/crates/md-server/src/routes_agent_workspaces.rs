//! Private agent workspaces: automatic assignment, listing, and safe cleanup.
//!
//! Every agent gets its own folder under `<harness_home>/hive/projects` (the
//! directory Docker bind-mounts), so agents never share provider config or
//! per-folder transcripts. Cleanup only moves marked folders to
//! `<harness_home>/hive/.trash/projects`; purging that trash is a separate step.

use crate::{routes_projects::build_projects_payload, state::AppState};
use axum::{Json, Router, extract::State, routing::{get, post}};
use md_core::{domain::FlowHopStatus, time::now_ms};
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
