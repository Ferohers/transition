//! Workspace discovery, directory browsing, and project folder creation routes.

use crate::error::run_blocking_json;
use crate::routes_fs_git::PathReq;
use crate::routes_projects::build_projects_payload;
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Query, State},
    routing::{get, post},
};
use md_hive::workspace::brandkit_dir;
use serde::Deserialize;
use serde_json::{Value, json};
use std::path::{Path, PathBuf};

pub(crate) fn same_or_inside_path(candidate: &Path, root: &Path) -> bool {
    if candidate == root || candidate.starts_with(root) {
        return true;
    }
    if let (Ok(cc), Ok(cr)) = (std::fs::canonicalize(candidate), std::fs::canonicalize(root)) {
        return cc == cr || cc.starts_with(&cr);
    }
    false
}

/// Returns `true` when `path` is app-internal storage, a harness floor home
/// (e.g. `~/HarnessAgents2`), or a non-project internal directory inside one.
pub(crate) fn is_app_or_floor_dir(
    path: &Path,
    cfg: &md_core::config::HarnessConfig,
    data_dir: &Path,
) -> bool {
    let canon_p = std::fs::canonicalize(path).unwrap_or_else(|_| path.to_path_buf());
    let mut homes: Vec<PathBuf> = Vec::new();
    if let Some(ref raw) = cfg.harness_home {
        let p = md_core::config::expand_tilde(raw);
        if !p.as_os_str().is_empty() {
            homes.push(p);
        }
    }
    for raw in &cfg.recent_hives {
        let p = md_core::config::expand_tilde(raw);
        if !p.as_os_str().is_empty() && !homes.contains(&p) {
            homes.push(p);
        }
    }

    for h in homes {
        let canon_h = std::fs::canonicalize(&h).unwrap_or(h);
        if canon_p == canon_h {
            return true;
        }
        let hive_dir = canon_h.join("hive");
        let projects_dir = canon_h.join("projects");
        let hive_projects_dir = hive_dir.join("projects");
        if canon_p == hive_dir || canon_p == projects_dir || canon_p == hive_projects_dir {
            return true;
        }
        let brandkit = brandkit_dir(&hive_dir);
        if path.starts_with(&brandkit) || same_or_inside_path(&canon_p, &brandkit) {
            return true;
        }
        if same_or_inside_path(&canon_p, &canon_h.join("worktrees"))
            || same_or_inside_path(&canon_p, &canon_h.join("roster-backups"))
            || same_or_inside_path(&canon_p, &canon_h.join(".palace-stage"))
        {
            return true;
        }
        if md_hive::manager::in_hive_projects(&hive_dir, &canon_p)
            || same_or_inside_path(&canon_p, &projects_dir)
        {
            return false;
        }
        if same_or_inside_path(&canon_p, &hive_dir) {
            return true;
        }
    }

    if same_or_inside_path(path, data_dir) {
        return true;
    }

    // Heuristic catch for unlisted floor directories (e.g. other floors on disk) or agent dirs.
    let hive_sub = path.join("hive");
    if path.join("roster.json").is_file()
        && (hive_sub.join("registry.json").is_file() || hive_sub.join("PROTOCOL.md").is_file())
    {
        return true;
    }
    if path.join("identity.md").is_file()
        && path.join("inbox").is_dir()
        && path.join("outbox").is_dir()
    {
        return true;
    }
    false
}

fn suggested_project_root() -> Option<PathBuf> {
    let home = dirs::home_dir()?;
    for rel in [
        "Projects",
        "Developer",
        "Code",
        "Workspaces",
        "Documents",
        "Desktop",
    ] {
        let p = home.join(rel);
        if p.is_dir() {
            return Some(p);
        }
    }
    Some(home)
}

fn discover_machine_projects(
    cfg: &md_core::config::HarnessConfig,
    data_dir: &Path,
    push_unique: &mut impl FnMut(PathBuf),
) {
    let Some(user_home) = dirs::home_dir() else {
        return;
    };
    const CODE_ROOTS: &[&str] = &[
        "Projects",
        "Developer",
        "Code",
        "Workspaces",
        "Workspace",
        "Repos",
        "src",
        "GitHub",
        "Sites",
    ];
    let mut found = 0usize;
    let max_discovered = 50usize;

    for rel in CODE_ROOTS {
        if found >= max_discovered {
            break;
        }
        let root = user_home.join(rel);
        let Ok(rd) = std::fs::read_dir(&root) else {
            continue;
        };
        let mut children: Vec<PathBuf> = rd
            .flatten()
            .map(|e| e.path())
            .filter(|p| {
                p.is_dir()
                    && !p
                        .file_name()
                        .and_then(|n| n.to_str())
                        .is_some_and(|n| n.starts_with('.') || n == "node_modules")
                    && !is_app_or_floor_dir(p, cfg, data_dir)
            })
            .collect();
        children.sort();
        for c in children {
            if found >= max_discovered {
                break;
            }
            push_unique(c);
            found += 1;
        }
    }

    // In general user folders (Documents, Desktop, ~), only surface directories that are git repos.
    for root in [
        user_home.join("Documents"),
        user_home.join("Desktop"),
        user_home.clone(),
    ] {
        if found >= max_discovered {
            break;
        }
        let Ok(rd) = std::fs::read_dir(&root) else {
            continue;
        };
        let mut children: Vec<PathBuf> = rd
            .flatten()
            .map(|e| e.path())
            .filter(|p| {
                p.is_dir()
                    && p.join(".git").exists()
                    && !p
                        .file_name()
                        .and_then(|n| n.to_str())
                        .is_some_and(|n| n.starts_with('.') || n == "Library" || n == "Applications")
                    && !is_app_or_floor_dir(p, cfg, data_dir)
            })
            .collect();
        children.sort();
        for c in children {
            if found >= max_discovered {
                break;
            }
            push_unique(c);
            found += 1;
        }
    }
}

pub(crate) fn collect_real_project_paths(
    state: &AppState,
    include_machine_discovery: bool,
) -> (Option<PathBuf>, Vec<PathBuf>) {
    let cfg = state.config.lock().read();
    let home = cfg
        .harness_home
        .as_deref()
        .map(md_core::config::expand_tilde)
        .filter(|p| !p.as_os_str().is_empty());

    let projects_root = if include_machine_discovery {
        home.as_ref()
            .filter(|_| state.mounted_home.is_some())
            .map(|h| h.join("hive/projects"))
    } else {
        None
    };
    let mut paths: Vec<PathBuf> = Vec::new();
    let mut push_unique = |p: PathBuf| {
        if p.is_dir()
            && !is_app_or_floor_dir(&p, &cfg, &state.data_dir)
            && projects_root
                .as_ref()
                .is_none_or(|root| state.mounted_project_path(root, &p).is_ok())
            && !paths.contains(&p)
        {
            paths.push(p);
        }
    };

    for r in &cfg.registered_repos {
        let exp = md_core::config::expand_tilde(r);
        let resolved = md_git::main_repo_sync(&exp).unwrap_or(exp);
        push_unique(resolved);
    }

    if let Some(snap) = state.roster.lock().read(home.as_deref()) {
        for agent in snap.agents {
            let raw = agent
                .get("cwd")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .unwrap_or("");
            if raw.is_empty() {
                continue;
            }
            let exp = md_core::config::expand_tilde(raw);
            let resolved = md_git::main_repo_sync(&exp).unwrap_or(exp);
            push_unique(resolved);
        }
    }

    if let Some(ref h) = home {
        for base in [h.join("projects"), h.join("hive").join("projects")] {
            if let Ok(rd) = std::fs::read_dir(&base) {
                let mut children: Vec<PathBuf> = rd
                    .flatten()
                    .map(|e| e.path())
                    .filter(|p| {
                        p.is_dir()
                            && !p
                                .file_name()
                                .and_then(|n| n.to_str())
                                .is_some_and(|n| n.starts_with('.'))
                    })
                    .collect();
                children.sort();
                for c in children {
                    push_unique(c);
                }
            }
        }
    }

    if include_machine_discovery && state.mounted_home.is_none() {
        discover_machine_projects(&cfg, &state.data_dir, &mut push_unique);
    }

    (home, paths)
}

async fn workspaces_list(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let (home, paths) = collect_real_project_paths(&state, true);
        let project_root = state.mounted_projects_root();
        let folders: Vec<String> = paths
            .into_iter()
            .map(|p| p.to_string_lossy().into_owned())
            .collect();

        Json(json!({
            "ok": true,
            "harnessHome": home.map(|p| p.to_string_lossy().into_owned()),
            "suggestedRoot": suggested_project_root(),
            "projectRoot": project_root,
            "mountedHome": state.mounted_home,
            "folders": folders,
        }))
    })
    .await
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct BrowseQuery {
    path: Option<String>,
    project: Option<bool>,
}

async fn workspaces_browse(
    State(state): State<AppState>,
    Query(q): Query<BrowseQuery>,
) -> Json<Value> {
    run_blocking_json(move || workspaces_browse_inner(&state, &q)).await
}

fn workspaces_browse_inner(state: &AppState, q: &BrowseQuery) -> Json<Value> {
    let cfg = state.config.lock().read();
    let projects_root = if q.project == Some(true) {
        state.mounted_projects_root()
    } else {
        None
    };
    let target = q
        .path
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(md_core::config::expand_tilde)
        .or_else(|| projects_root.clone())
        .or_else(suggested_project_root)
        .unwrap_or_else(|| PathBuf::from("/"));

    let target = if let Some(root) = &projects_root {
        if target == *root && state.mounted_floor_path(root).ok().as_ref() == Some(root) {
            if !root.exists() {
                return Json(json!({ "ok": true, "path": root, "parent": null, "dirs": [] }));
            }
            target
        } else {
            match state.mounted_project_path(root, &target) {
                Ok(path) => path,
                Err(error) => return Json(json!({ "ok": false, "error": error })),
            }
        }
    } else {
        target
    };

    if !target.is_dir() {
        return Json(json!({
            "ok": false,
            "error": format!("folder does not exist: {}", target.display()),
            "path": target.to_string_lossy(),
            "dirs": []
        }));
    }

    let user_home = dirs::home_dir();
    let at_user_home = user_home
        .as_ref()
        .is_some_and(|uh| same_or_inside_path(&target, uh) && target == *uh);
    let Ok(rd) = std::fs::read_dir(&target) else {
        return Json(json!({
            "ok": false,
            "error": format!("cannot read folder: {}", target.display()),
            "path": target.to_string_lossy(),
            "dirs": []
        }));
    };

    let mut entries: Vec<PathBuf> = rd
        .flatten()
        .map(|e| e.path())
        .filter(|p| {
            let name = p.file_name().and_then(|n| n.to_str()).unwrap_or("");
            p.is_dir()
                && !name.starts_with('.')
                && !(at_user_home && matches!(name, "Library" | "Applications"))
                && !is_app_or_floor_dir(p, &cfg, &state.data_dir)
                && projects_root
                    .as_ref()
                    .is_none_or(|root| state.mounted_project_path(root, p).is_ok())
        })
        .collect();
    entries.sort();

    let dirs: Vec<Value> = entries
        .into_iter()
        .take(200)
        .map(|p| {
            let name = p
                .file_name()
                .and_then(|n| n.to_str())
                .unwrap_or("")
                .to_string();
            let is_git = p.join(".git").exists();
            json!({
                "name": name,
                "path": p.to_string_lossy(),
                "isGit": is_git,
            })
        })
        .collect();

    let parent = target
        .parent()
        .filter(|p| projects_root.as_ref().is_none_or(|root| p.starts_with(root)))
        .map(|p| p.to_string_lossy().into_owned());
    Json(json!({
        "ok": true,
        "path": target.to_string_lossy(),
        "parent": parent,
        "dirs": dirs,
    }))
}

async fn workspaces_ensure(
    State(state): State<AppState>,
    Json(req): Json<PathReq>,
) -> Json<Value> {
    run_blocking_json(move || workspaces_ensure_inner(&state, &req)).await
}

fn workspaces_ensure_inner(state: &AppState, req: &PathReq) -> Json<Value> {
    let raw = req.path.trim();
    if raw.is_empty() {
        return Json(json!({ "ok": false, "error": "folder path cannot be empty" }));
    }
    let home = state.harness_home();
    let is_relative = !raw.starts_with('/')
        && !raw.starts_with('~')
        && !(raw.len() >= 2 && raw.as_bytes()[1] == b':');
    let projects_root = state.mounted_projects_root();
    let resolved = if let Some(root) = &projects_root {
        let path = if is_relative {
            root.join(raw)
        } else {
            md_core::config::expand_tilde(raw)
        };
        match state.mounted_project_path(root, &path) {
            Ok(path) => path,
            Err(error) => return Json(json!({ "ok": false, "error": error })),
        }
    } else if state.mounted_home.is_some() {
        return Json(json!({ "ok": false, "error": "Set up a workspace before creating a project." }));
    } else if is_relative {
        let Some(ref h) = home else {
            return Json(json!({ "ok": false, "error": "no harnessHome configured for relative path" }));
        };
        if let Some(joined) = md_core::repo_fs::safe_resolve(&h.to_string_lossy(), raw) {
            joined
        } else {
            return Json(json!({ "ok": false, "error": "invalid subfolder path" }));
        }
    } else {
        md_core::config::expand_tilde(raw)
    };

    if home.as_ref().is_some_and(|home| {
        same_or_inside_path(&resolved, &brandkit_dir(&home.join("hive")))
    }) {
        return Json(json!({ "ok": false, "error": "Manage this folder in Settings → Brand Kit." }));
    }

    if resolved.is_dir() {
        return Json(json!({
            "ok": true,
            "path": resolved.to_string_lossy(),
            "created": false,
        }));
    }

    let allowed_to_create = projects_root.is_some()
        || home.as_ref().is_some_and(|h| {
            let canon_h = std::fs::canonicalize(h).unwrap_or_else(|_| h.clone());
            resolved.starts_with(h) || resolved.starts_with(&canon_h)
        });
    if !allowed_to_create {
        return Json(json!({
            "ok": false,
            "error": format!("folder does not exist: {} (pick or name a folder inside harnessHome to create it)", resolved.display()),
        }));
    }
    match std::fs::create_dir_all(&resolved) {
        Ok(()) => {
            if let Some(ref h) = home {
                let hive_root = h.join("hive");
                if md_hive::manager::in_hive_projects(&hive_root, &resolved)
                    && let Some(top) = md_hive::manager::hive_project_top_of(&hive_root, &resolved)
                {
                    let _ = md_git::init_repo_sync(&top, Some("Project folder made by Munder Difflin"));
                }
            }
            state.emit("projects:changed", build_projects_payload(state));
            Json(json!({
                "ok": true,
                "path": resolved.to_string_lossy(),
                "created": true,
            }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

pub(crate) fn workspaces_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/workspaces/list", get(workspaces_list))
        .route("/api/v1/workspaces/browse", get(workspaces_browse))
        .route("/api/v1/workspaces/ensure", post(workspaces_ensure))
}
