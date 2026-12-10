//! Operator access to the Office's shared Brand Kit.

use crate::{error::ApiError, state::AppState};
use axum::{
    Json, Router,
    body::Bytes,
    extract::{DefaultBodyLimit, Query, State},
    routing::{get, post},
};
use md_core::repo_fs::safe_resolve;
use md_hive::workspace::{BRANDKIT_SUBDIRS, brandkit_dir, ensure_brandkit};
use serde::{Deserialize, Serialize};
use std::{
    fs,
    io::{self, Write},
    path::{Path, PathBuf},
};

const MAX_FILE_BYTES: usize = 25 * 1024 * 1024;

#[derive(Serialize)]
struct Kit {
    ok: bool,
    root: PathBuf,
    folders: &'static [&'static str],
    files: Vec<String>,
    #[serde(rename = "maxFileBytes")]
    max_file_bytes: usize,
}

#[derive(Deserialize)]
struct KitFile {
    root: PathBuf,
    path: String,
}

#[derive(Serialize)]
struct Updated {
    ok: bool,
}

fn io_error(error: io::Error) -> ApiError {
    match error.kind() {
        io::ErrorKind::AlreadyExists => ApiError::conflict(
            "brand_kit_exists",
            "That name is already in use. Rename the file before adding it.",
        ),
        io::ErrorKind::NotFound => ApiError::conflict(
            "brand_kit_missing",
            "The file or folder is missing. Refresh the Brand Kit and try again.",
        ),
        _ => {
            tracing::warn!(%error, "Brand Kit file operation failed");
            ApiError::internal("brand_kit_io", "Could not access Brand Kit storage.")
        }
    }
}

async fn blocking<T: Send + 'static>(
    operation: impl FnOnce() -> Result<T, ApiError> + Send + 'static,
) -> Result<Json<T>, ApiError> {
    tokio::task::spawn_blocking(operation)
        .await
        .map_err(|_| ApiError::internal("brand_kit_io", "The Brand Kit operation failed."))?
        .map(Json)
}

fn hive_root(state: &AppState) -> Result<PathBuf, ApiError> {
    let home = state
        .harness_home()
        .ok_or_else(|| ApiError::conflict("no_workspace", "Set up an Office workspace first."))?;
    let home = home.canonicalize().map_err(io_error)?;
    let home = state
        .mounted_floor_path(&home)
        .map_err(|message| ApiError::conflict("invalid_workspace", message))?;
    let hive = home.join("hive");
    let root = brandkit_dir(&hive);
    if safe_resolve(&home.to_string_lossy(), &root.to_string_lossy()).as_ref() != Some(&root) {
        return Err(ApiError::conflict(
            "invalid_brand_kit",
            "The Brand Kit must be a folder inside the active Office.",
        ));
    }
    Ok(hive)
}

fn valid_name(name: &str) -> bool {
    !name.is_empty()
        && !name.starts_with('.')
        && !name.contains(['/', '\\'])
        && !name.chars().any(char::is_control)
}

fn kit_files(root: &Path) -> io::Result<Vec<String>> {
    let mut dirs = vec![(root.to_path_buf(), String::new())];
    let mut files = Vec::new();
    while let Some((dir, prefix)) = dirs.pop() {
        for entry in fs::read_dir(dir)? {
            let entry = entry?;
            let Ok(name) = entry.file_name().into_string() else {
                continue;
            };
            if !valid_name(&name) {
                continue;
            }
            let rel = format!("{prefix}{name}");
            let kind = entry.file_type()?;
            if kind.is_file() {
                files.push(rel);
            } else if kind.is_dir() {
                dirs.push((entry.path(), format!("{rel}/")));
            }
        }
    }
    files.sort_unstable();
    Ok(files)
}

async fn list(State(state): State<AppState>) -> Result<Json<Kit>, ApiError> {
    blocking(move || {
        let hive = hive_root(&state)?;
        let root = {
            // Share the initialization lock with normal Hive provisioning.
            let _hive_guard = state.hive.lock();
            fs::create_dir_all(&hive).map_err(io_error)?;
            ensure_brandkit(&hive).map_err(io_error)?
        };
        Ok(Kit {
            ok: true,
            files: kit_files(&root).map_err(io_error)?,
            root,
            folders: &BRANDKIT_SUBDIRS,
            max_file_bytes: MAX_FILE_BYTES,
        })
    })
    .await
}

fn file_path(state: &AppState, file: &KitFile) -> Result<PathBuf, ApiError> {
    let root = brandkit_dir(&hive_root(state)?);
    if root != file.root {
        return Err(ApiError::conflict(
            "brand_kit_changed",
            "The active Office changed. Refresh the Brand Kit and try again.",
        ));
    }
    let invalid =
        || ApiError::bad_request("invalid_brand_file", "Choose a file inside the Brand Kit.");
    if !file.path.split('/').all(valid_name) {
        return Err(invalid());
    }
    let target = root.join(&file.path);
    safe_resolve(&root.to_string_lossy(), &file.path)
        .filter(|path| path == &target)
        .ok_or_else(invalid)
}

fn add_file(target: &Path, body: &[u8]) -> io::Result<()> {
    let parent = target
        .parent()
        .ok_or_else(|| io::Error::other("missing parent"))?;
    let stage = parent.join(format!(".md-upload-{}", uuid::Uuid::new_v4()));
    let mut staged = fs::File::create_new(&stage)?;
    let written = staged.write_all(body);
    drop(staged);
    // Publish the complete file atomically and refuse collisions, including concurrent uploads.
    let result = written.and_then(|()| fs::hard_link(&stage, target));
    if let Err(error) = fs::remove_file(&stage) {
        tracing::warn!(%error, "Could not remove temporary Brand Kit upload");
    }
    result
}

async fn upload(
    State(state): State<AppState>,
    Query(file): Query<KitFile>,
    body: Bytes,
) -> Result<Json<Updated>, ApiError> {
    blocking(move || {
        let target = file_path(&state, &file)?;
        if !file
            .path
            .split_once('/')
            .is_some_and(|(folder, name)| BRANDKIT_SUBDIRS.contains(&folder) && valid_name(name))
        {
            return Err(ApiError::bad_request(
                "invalid_brand_folder",
                "Choose one of the Brand Kit folders before adding a file.",
            ));
        }
        add_file(&target, &body).map_err(io_error)?;
        Ok(Updated { ok: true })
    })
    .await
}

async fn delete(
    State(state): State<AppState>,
    Json(file): Json<KitFile>,
) -> Result<Json<Updated>, ApiError> {
    blocking(move || {
        let target = file_path(&state, &file)?;
        if !fs::symlink_metadata(&target).map_err(io_error)?.is_file() {
            return Err(ApiError::bad_request(
                "invalid_brand_file",
                "Choose a regular file to delete.",
            ));
        }
        let ide = state.ide.lock();
        // The web editor may report a dirty count without individual paths.
        if ide.unsaved_count > 0
            && (ide.open_files.is_empty()
                || ide.open_files.iter().any(|open| Path::new(open) == target))
        {
            return Err(ApiError::conflict(
                "brand_file_open",
                "Save your open editor changes before deleting this file.",
            ));
        }
        fs::remove_file(target).map_err(io_error)?;
        Ok(Updated { ok: true })
    })
    .await
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/brand-kit", get(list))
        .route(
            "/api/v1/brand-kit/upload",
            post(upload).layer(DefaultBodyLimit::max(MAX_FILE_BYTES)),
        )
        .route("/api/v1/brand-kit/delete", post(delete))
}
