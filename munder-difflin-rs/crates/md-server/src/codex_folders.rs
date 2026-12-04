//! Historical Codex folder-trust compatibility (Codex is retired from active runtime).
#![allow(dead_code)]

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::State,
    http::StatusCode,
    routing::{get, post},
};
use md_core::config::{HarnessConfig, expand_tilde};
use md_pty::manager::SpawnOptions;
use serde::{Deserialize, Serialize};
use serde_json::json;
use std::{
    fs,
    io::ErrorKind,
    path::{Path, PathBuf},
};

const SETTINGS: [&str; 5] = ["config.toml", "hooks.json", "rules", "agents", "hooks"];

#[derive(Clone, Serialize)]
pub struct WaitingFolder {
    folder: String,
    loads: [FolderContents; 1],
}

#[derive(Clone, Serialize)]
struct FolderContents {
    folder: String,
    files: Vec<&'static str>,
    more: usize,
}

#[derive(Deserialize)]
struct FolderRequest {
    folder: String,
}

fn approved_folders(config: &HarnessConfig) -> Vec<String> {
    config
        .extra
        .get("codexLayerOptIns")
        .and_then(|value| value.as_array())
        .into_iter()
        .flatten()
        .filter_map(|value| value.as_str().map(str::to_owned))
        .collect()
}

fn present(path: &Path) -> bool {
    !matches!(fs::symlink_metadata(path), Err(error) if matches!(error.kind(), ErrorKind::NotFound | ErrorKind::NotADirectory))
}

fn project_folders(cwd: &Path) -> Result<Vec<WaitingFolder>, String> {
    let mut directories: Vec<_> = cwd.ancestors().map(Path::to_path_buf).collect();

    // In a linked worktree Codex can read hooks from the primary checkout.
    if let Some(checkout) = cwd.ancestors().find(|dir| present(&dir.join(".git")))
        && !checkout.join(".git").is_dir()
    {
        let primary = md_git::main_repo_sync(cwd)
            .and_then(|path| path.canonicalize().ok())
            .ok_or_else(|| {
                format!(
                    "Could not check Codex settings for the Git checkout at {}.",
                    checkout.display()
                )
            })?;
        if primary != checkout {
            directories.extend(cwd.ancestors().map_while(|dir| {
                let relative = dir.strip_prefix(checkout).ok()?;
                Some(primary.join(relative))
            }));
        }
    }

    let user_home = dirs::home_dir().and_then(|path| path.canonicalize().ok());
    let mut folders = Vec::<WaitingFolder>::new();
    for directory in directories {
        if user_home.as_deref() == Some(directory.as_path()) {
            continue;
        }
        let path = directory.join(".codex");
        let folder = path.to_string_lossy().into_owned();
        if folders.iter().any(|entry| entry.folder == folder) {
            continue;
        }
        let files = SETTINGS
            .into_iter()
            .filter(|name| present(&path.join(name)))
            .collect::<Vec<_>>();
        if !files.is_empty() {
            folders.push(WaitingFolder {
                folder: folder.clone(),
                loads: [FolderContents {
                    folder,
                    files,
                    more: 0,
                }],
            });
        }
    }
    Ok(folders)
}

pub(crate) fn trusted_directories(
    state: &AppState,
    opts: &SpawnOptions,
) -> Result<Vec<PathBuf>, String> {
    // A custom shell script or CLI cwd is controlled by the operator, so only
    // the usual PTY working directory participates in web-managed trust.
    if opts.shell_script.is_some()
        || opts
            .args
            .iter()
            .any(|arg| arg == "--cd" || arg.starts_with("--cd=") || arg.starts_with("-C"))
    {
        return Ok(Vec::new());
    }
    let cwd = expand_tilde(&opts.cwd)
        .canonicalize()
        .map_err(|error| format!("Could not open the Codex working directory: {error}"))?;
    let folders = project_folders(&cwd)?;
    let mut config = state.config.lock();
    let allowed = approved_folders(&config.read());
    let mut waiting = state.codex_waiting.lock();
    let mut needs_approval = false;
    for folder in &folders {
        if !allowed.contains(&folder.folder) {
            waiting.insert(folder.folder.clone(), folder.clone());
            needs_approval = true;
        }
    }
    if needs_approval {
        return Err("This project has its own Codex settings. Review them in Settings → Agents & Models → Codex folders, then try starting the agent again.".to_string());
    }
    Ok(folders
        .iter()
        .filter_map(|folder| Path::new(&folder.folder).parent().map(Path::to_path_buf))
        .collect())
}

async fn allowed(State(state): State<AppState>) -> Json<Vec<String>> {
    Json(approved_folders(&state.config.lock().read()))
}

async fn waiting(State(state): State<AppState>) -> Json<Vec<WaitingFolder>> {
    let allowed = approved_folders(&state.config.lock().read());
    let waiting = state.codex_waiting.lock();
    let mut folders: Vec<_> = waiting
        .values()
        .filter(|entry| !allowed.contains(&entry.folder))
        .cloned()
        .collect();
    folders.sort_by(|a, b| a.folder.cmp(&b.folder));
    Json(folders)
}

async fn allow(
    State(state): State<AppState>,
    Json(req): Json<FolderRequest>,
) -> Result<Json<Vec<String>>, StatusCode> {
    let mut config = state.config.lock();
    let mut allowed = approved_folders(&config.read());
    if allowed.contains(&req.folder) {
        return Ok(Json(allowed));
    }
    let mut waiting = state.codex_waiting.lock();
    if !waiting.contains_key(&req.folder) {
        return Err(StatusCode::NOT_FOUND);
    }
    allowed.push(req.folder.clone());
    config
        .update(json!({ "codexLayerOptIns": allowed }))
        .map_err(|_| StatusCode::CONFLICT)?;
    waiting.remove(&req.folder);
    Ok(Json(allowed))
}

async fn withdraw(
    State(state): State<AppState>,
    Json(req): Json<FolderRequest>,
) -> Result<Json<Vec<String>>, StatusCode> {
    let mut config = state.config.lock();
    let mut allowed = approved_folders(&config.read());
    allowed.retain(|folder| folder != &req.folder);
    config
        .update(json!({ "codexLayerOptIns": allowed }))
        .map_err(|_| StatusCode::CONFLICT)?;
    Ok(Json(allowed))
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/codex/allowed-folders", get(allowed))
        .route("/api/v1/codex/waiting-folders", get(waiting))
        .route("/api/v1/codex/allow-folder", post(allow))
        .route("/api/v1/codex/withdraw-folder", post(withdraw))
}
