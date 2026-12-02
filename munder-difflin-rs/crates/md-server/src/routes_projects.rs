//! Managed project discovery, workspace browsing, safe zip archiving, and removal.

use crate::error::run_blocking_json;
use crate::routes_fs_git::PathReq;
use crate::state::AppState;
use axum::{
    Json, Router,
    body::Body,
    extract::{Query, State},
    http::{StatusCode, header},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use md_core::repo_fs::trash_in;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::path::{Path, PathBuf};

fn same_or_inside_path(candidate: &Path, root: &Path) -> bool {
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
fn is_app_or_floor_dir(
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

fn collect_real_project_paths(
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

pub(crate) fn build_projects_payload(state: &AppState) -> Value {
    let (_home, paths) = collect_real_project_paths(state, false);

    let projects: Vec<Value> = paths
        .into_iter()
        .map(|p| {
            let p_str = p.to_string_lossy().into_owned();
            let name = p
                .file_name()
                .and_then(|n| n.to_str())
                .filter(|s| !s.is_empty())
                .unwrap_or(&p_str)
                .to_string();
            let is_git = md_git::is_repo_sync(&p);
            json!({
                "key": p_str,
                "name": name,
                "local": { "path": p_str, "git": is_git },
                "cloud": Value::Null,
            })
        })
        .collect();
    json!({ "projects": projects })
}

async fn projects_list(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || Json(build_projects_payload(&state))).await
}

#[derive(Clone, Copy, Deserialize, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub(crate) enum ProjectAction {
    Trash,
    Remove,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct ManagedProject {
    pub key: String,
    pub name: String,
    pub path: PathBuf,
    pub git: bool,
    pub action: Option<ProjectAction>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub blocked_reason: Option<&'static str>,
}

fn resolve_project_path(raw: &str) -> Option<PathBuf> {
    let folder = md_core::config::expand_tilde(raw);
    if !folder.is_dir() {
        return None;
    }
    std::fs::canonicalize(md_git::main_repo_sync(&folder).unwrap_or(folder)).ok()
}

fn managed_projects(state: &AppState) -> Vec<ManagedProject> {
    let (home, paths) = collect_real_project_paths(state, false);
    let cfg = state.config.lock().read();
    let registered: Vec<PathBuf> = cfg
        .registered_repos
        .iter()
        .filter_map(|path| resolve_project_path(path))
        .collect();

    let agents = state.roster.lock().read(home.as_deref());
    let mut used_by_agents = Vec::new();
    if let Some(agents) = agents {
        used_by_agents.extend(
            agents
                .agents
                .iter()
                .chain(&agents.restorable)
                .filter_map(|agent| agent["cwd"].as_str())
                .filter_map(resolve_project_path),
        );
    }
    used_by_agents.extend(
        state
            .pty
            .list()
            .iter()
            .filter_map(|pty| resolve_project_path(&pty.cwd)),
    );
    // Worker records can exist before or after their terminal is visible.
    let worker_cwds: Vec<String> = state
        .workers
        .lock()
        .iter()
        .map(|worker| worker.cwd.clone())
        .collect();
    used_by_agents.extend(
        worker_cwds
            .iter()
            .filter_map(|path| resolve_project_path(path)),
    );

    let canonical_home = home
        .as_deref()
        .and_then(|path| std::fs::canonicalize(path).ok());
    let mut protected: Vec<PathBuf> = cfg
        .recent_hives
        .iter()
        .map(|path| md_core::config::expand_tilde(path))
        .collect();
    protected.extend(dirs::home_dir());
    protected.extend(home);
    protected.push(state.data_dir.clone());
    let has_unsaved_edits = state.ide.lock().unsaved_count > 0;
    let mut seen = std::collections::HashSet::new();
    let mut projects = Vec::new();
    for candidate in paths {
        let Ok(path) = std::fs::canonicalize(candidate) else {
            continue;
        };
        // An enclosing folder could also contain app state or a different floor.
        if !seen.insert(path.clone())
            || protected
                .iter()
                .any(|root| same_or_inside_path(root, &path))
            || !path.is_dir()
        {
            continue;
        }
        let Some(name) = path.file_name().and_then(|name| name.to_str()) else {
            continue;
        };
        let Some(key) = path.to_str().map(str::to_owned) else {
            continue;
        };
        let managed = canonical_home.as_ref().is_some_and(|home| {
            path.parent().is_some_and(|parent| {
                parent == home.join("projects") || parent == home.join("hive/projects")
            })
        });
        let registered_here = registered.contains(&path);
        let conflicts = |other: &Path| other.starts_with(&path);
        let (action, blocked_reason) = if used_by_agents.iter().any(|other| conflicts(other)) {
            (
                None,
                Some("This project is assigned to an agent or has a running terminal."),
            )
        } else if managed
            && registered
                .iter()
                .any(|other| other != &path && other.starts_with(&path))
        {
            (
                None,
                Some("Remove the registered projects inside this folder first."),
            )
        } else if managed && has_unsaved_edits {
            (
                None,
                Some("Save your open editor changes before moving a project to Trash."),
            )
        } else if managed {
            (Some(ProjectAction::Trash), None)
        } else if registered_here {
            (Some(ProjectAction::Remove), None)
        } else {
            (
                None,
                Some("Only managed folders and registered projects can be removed here."),
            )
        };
        projects.push(ManagedProject {
            key,
            name: name.to_string(),
            git: md_git::is_repo_sync(&path),
            path,
            action,
            blocked_reason,
        });
    }
    projects.sort_by(|a, b| {
        a.name
            .to_lowercase()
            .cmp(&b.name.to_lowercase())
            .then(a.key.cmp(&b.key))
    });
    projects
}

pub(crate) fn find_managed_project(state: &AppState, key: &str) -> Option<ManagedProject> {
    managed_projects(state)
        .into_iter()
        .find(|project| project.key == key)
}

pub(crate) fn allowed_share_roots(state: &AppState) -> Vec<PathBuf> {
    let mut roots: Vec<PathBuf> = managed_projects(state)
        .into_iter()
        .map(|project| project.path)
        .collect();
    if let Some(home) = state.harness_home() {
        for rel in ["hive/projects", "projects"] {
            let p = home.join(rel);
            if p.is_dir() {
                let resolved = std::fs::canonicalize(&p).unwrap_or(p);
                if !roots.contains(&resolved) {
                    roots.push(resolved);
                }
            }
        }
    }
    roots
}

fn collect_safe_project_entries(
    base: &Path,
    rel_prefix: &str,
    out: &mut Vec<String>,
) -> std::io::Result<()> {
    let mut stack = vec![(base.to_path_buf(), rel_prefix.to_string())];
    while let Some((dir, prefix)) = stack.pop() {
        let mut entries: Vec<_> = std::fs::read_dir(&dir)?.flatten().collect();
        entries.sort_by_key(|entry| entry.file_name());
        for entry in entries {
            let Ok(ft) = entry.file_type() else {
                continue;
            };
            if ft.is_symlink() {
                continue;
            }
            let name = entry.file_name();
            let name_str = name.to_string_lossy();
            if name_str.is_empty() {
                continue;
            }
            let rel = format!("{prefix}/{name_str}");
            let path = entry.path();
            if ft.is_dir() {
                stack.push((path, rel));
            } else if ft.is_file() {
                out.push(rel);
            }
        }
    }
    out.sort();
    Ok(())
}

pub(crate) async fn create_safe_project_zip(
    project: &ManagedProject,
    output_zip: &Path,
) -> std::io::Result<u64> {
    use tokio::io::AsyncWriteExt;

    let parent = project
        .path
        .parent()
        .ok_or_else(|| std::io::Error::other("project has no parent folder"))?
        .to_path_buf();
    let project_path = project.path.clone();
    let project_name = project.name.clone();
    let files = tokio::task::spawn_blocking(move || {
        let mut entries = Vec::new();
        collect_safe_project_entries(&project_path, &project_name, &mut entries)?;
        Ok::<_, std::io::Error>(entries)
    })
    .await
    .map_err(std::io::Error::other)??;

    // Remove pre-created empty target file if caller allocated a placeholder path.
    let _ = tokio::fs::remove_file(output_zip).await;

    if files.is_empty() {
        let status = tokio::process::Command::new("zip")
            .arg("-q")
            .arg(output_zip)
            .arg(&project.name)
            .current_dir(&parent)
            .kill_on_drop(true)
            .stderr(std::process::Stdio::null())
            .status()
            .await?;
        if !status.success() {
            return Err(std::io::Error::other("could not archive the project"));
        }
    } else {
        let mut child = tokio::process::Command::new("zip")
            .arg("-q")
            .arg("-@")
            .arg(output_zip)
            .current_dir(&parent)
            .stdin(std::process::Stdio::piped())
            .stdout(std::process::Stdio::null())
            .stderr(std::process::Stdio::null())
            .kill_on_drop(true)
            .spawn()?;
        if let Some(mut stdin) = child.stdin.take() {
            let payload = files.join("\n") + "\n";
            stdin.write_all(payload.as_bytes()).await?;
            stdin.shutdown().await?;
        }
        let status = child.wait().await?;
        if !status.success() {
            return Err(std::io::Error::other("could not archive the project"));
        }
    }

    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        let _ = std::fs::set_permissions(output_zip, std::fs::Permissions::from_mode(0o600));
    }
    Ok(tokio::fs::metadata(output_zip).await?.len())
}

async fn project_management_list(State(state): State<AppState>) -> Json<Value> {
    match tokio::task::spawn_blocking(move || managed_projects(&state)).await {
        Ok(projects) => Json(json!({ "ok": true, "projects": projects })),
        Err(err) => {
            tracing::error!(%err, "could not list managed projects");
            Json(json!({ "ok": false, "error": "Could not load projects." }))
        }
    }
}

#[derive(Deserialize)]
struct ProjectKey {
    key: String,
    format: Option<String>,
}

#[derive(Deserialize)]
struct RemoveProjectReq {
    key: String,
    action: ProjectAction,
}

async fn project_management_remove(
    State(state): State<AppState>,
    Json(req): Json<RemoveProjectReq>,
) -> Json<Value> {
    let guard = state.maintenance.clone().write_owned().await;
    let result = tokio::task::spawn_blocking(move || -> Result<(), String> {
        let project =
            find_managed_project(&state, &req.key).ok_or("Project is no longer in the list.")?;
        if project.action != Some(req.action) {
            return Err(project
                .blocked_reason
                .unwrap_or("This action is unavailable for this project.")
                .into());
        }
        match req.action {
            ProjectAction::Trash => {
                let parent = project
                    .path
                    .parent()
                    .ok_or("Project has no parent folder.")?;
                let folder = project
                    .path
                    .file_name()
                    .and_then(|name| name.to_str())
                    .ok_or("Invalid project name.")?;
                trash_in(&parent.to_string_lossy(), folder)?;
            }
            ProjectAction::Remove => {
                let mut config = state.config.lock();
                let mut registered = config.read().registered_repos;
                registered
                    .retain(|path| resolve_project_path(path).as_ref() != Some(&project.path));
                config
                    .update(json!({ "registeredRepos": registered }))
                    .map_err(|err| err.to_string())?;
            }
        }
        let projects = build_projects_payload(&state);
        drop(guard);
        state.emit("projects:changed", projects);
        Ok(())
    })
    .await;
    match result {
        Ok(Ok(())) => Json(json!({ "ok": true })),
        Ok(Err(error)) => Json(json!({ "ok": false, "error": error })),
        Err(err) => {
            tracing::error!(%err, "could not remove project");
            Json(json!({ "ok": false, "error": "Could not remove the project." }))
        }
    }
}

struct ProjectArchive {
    reader: tokio::fs::File,
    _stage: crate::routes_backup::ScratchDir,
}

impl tokio::io::AsyncRead for ProjectArchive {
    fn poll_read(
        mut self: std::pin::Pin<&mut Self>,
        cx: &mut std::task::Context<'_>,
        buffer: &mut tokio::io::ReadBuf<'_>,
    ) -> std::task::Poll<std::io::Result<()>> {
        std::pin::Pin::new(&mut self.reader).poll_read(cx, buffer)
    }
}

async fn project_management_download(
    State(state): State<AppState>,
    Query(query): Query<ProjectKey>,
) -> Response {
    let lookup = state.clone();
    let key = query.key.clone();
    let project =
        match tokio::task::spawn_blocking(move || find_managed_project(&lookup, &key)).await {
            Ok(Some(project)) => project,
            _ => {
                let error = "Project is no longer in the list. Refresh and try again.";
                state.emit(
                    "projects:downloadError",
                    json!({ "key": query.key, "error": error }),
                );
                return (StatusCode::NOT_FOUND, error).into_response();
            }
        };
    let use_zip = query
        .format
        .as_deref()
        .is_some_and(|fmt| fmt.eq_ignore_ascii_case("zip"));
    let result = async {
        let stage =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "project-download")?;
        let output = stage.0.join(if use_zip {
            "project.zip"
        } else {
            "project.tar.gz"
        });
        let size = if use_zip {
            create_safe_project_zip(&project, &output).await?
        } else {
            let parent = project
                .path
                .parent()
                .ok_or_else(|| std::io::Error::other("project has no parent folder"))?;
            let status = tokio::process::Command::new(crate::routes_backup::tar_bin())
                .arg("-czf")
                .arg(&output)
                .arg("-C")
                .arg(parent)
                .arg("--")
                .arg(&project.name)
                .kill_on_drop(true)
                .stderr(std::process::Stdio::null())
                .status()
                .await?;
            if !status.success() {
                return Err(std::io::Error::other("could not archive the project"));
            }
            tokio::fs::metadata(&output).await?.len()
        };
        let reader = tokio::fs::File::open(output).await?;
        Ok::<_, std::io::Error>((reader, stage, size))
    }
    .await;
    let (reader, stage, size) = match result {
        Ok(result) => result,
        Err(err) => {
            tracing::warn!(%err, project = %project.key, "project download failed");
            let error = "Could not prepare the project download. Try again.";
            state.emit(
                "projects:downloadError",
                json!({ "key": project.key, "error": error }),
            );
            return (StatusCode::INTERNAL_SERVER_ERROR, error).into_response();
        }
    };
    let safe_name: String = project
        .name
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-') {
                c
            } else {
                '_'
            }
        })
        .collect();
    let encoded_name: String = project.name.bytes().map(|b| format!("%{b:02X}")).collect();
    let ext = if use_zip { "zip" } else { "tar.gz" };
    let content_type = if use_zip {
        "application/zip"
    } else {
        "application/gzip"
    };
    (
        [
            (header::CONTENT_TYPE, content_type.to_string()),
            (header::CONTENT_LENGTH, size.to_string()),
            (
                header::CONTENT_DISPOSITION,
                format!(
                    "attachment; filename=\"{safe_name}.{ext}\"; filename*=UTF-8''{encoded_name}.{ext}"
                ),
            ),
        ],
        Body::from_stream(tokio_util::io::ReaderStream::new(ProjectArchive {
            reader,
            _stage: stage,
        })),
    )
        .into_response()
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

pub(crate) fn projects_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/workspaces/list", get(workspaces_list))
        .route("/api/v1/workspaces/browse", get(workspaces_browse))
        .route("/api/v1/workspaces/ensure", post(workspaces_ensure))
        .route("/api/v1/projects/list", get(projects_list))
        .route("/api/v1/projects/manage", get(project_management_list))
        .route(
            "/api/v1/projects/manage/download",
            get(project_management_download),
        )
        .route(
            "/api/v1/projects/manage/remove",
            post(project_management_remove),
        )
}
