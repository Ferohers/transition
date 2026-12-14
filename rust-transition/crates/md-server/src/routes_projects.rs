//! Managed project listing, safe zip archiving, and removal.
//! Workspace discovery and browsing live in `routes_workspaces.rs`.

use crate::error::run_blocking_json;
use crate::routes_workspaces::{collect_real_project_paths, same_or_inside_path};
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

fn is_hidden_agent_project_folder(home: Option<&Path>, path: &Path) -> bool {
    if let Some(h) = home {
        let agents_root = h.join("hive/projects/agents");
        let canon_agents = std::fs::canonicalize(&agents_root).unwrap_or(agents_root);
        let canon_path = std::fs::canonicalize(path).unwrap_or_else(|_| path.to_path_buf());
        if canon_path == canon_agents || canon_path.starts_with(&canon_agents) {
            return true;
        }
    }
    path.join(".md-workspace.json").is_file()
}

pub(crate) fn build_projects_payload(state: &AppState) -> Value {
    let (home, paths) = collect_real_project_paths(state, false);

    let projects: Vec<Value> = paths
        .into_iter()
        .filter(|p| !is_hidden_agent_project_folder(home.as_deref(), p))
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
    let (home, mut paths) = collect_real_project_paths(state, false);
    // Settings → Project Management keeps `hive/projects/agents/*` accessible so users
    // can browse/open/clean per-agent folders without cluttering the main sidebar.
    if let Some(ref h) = home {
        let agents_dir = h.join("hive/projects/agents");
        if agents_dir.is_dir() {
            if !paths.contains(&agents_dir) {
                paths.push(agents_dir.clone());
            }
            if let Ok(rd) = std::fs::read_dir(&agents_dir) {
                for entry in rd.flatten() {
                    let p = entry.path();
                    if p.is_dir() && !paths.contains(&p) {
                        paths.push(p);
                    }
                }
            }
        }
    }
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
    let brandkit = canonical_home
        .as_ref()
        .map(|home| md_hive::workspace::brandkit_dir(&home.join("hive")));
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
            || brandkit.as_ref().is_some_and(|root| same_or_inside_path(&path, root))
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
                parent == home.join("projects")
                    || parent == home.join("hive/projects")
                    || parent == home.join("hive/projects/agents")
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

pub(crate) fn projects_router() -> Router<AppState> {
    Router::new()
        .merge(crate::routes_workspaces::workspaces_router())
        .merge(crate::routes_agent_workspaces::agent_workspaces_router())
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
