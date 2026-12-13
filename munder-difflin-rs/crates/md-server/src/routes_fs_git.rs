pub(crate) use crate::routes_projects::{
    allowed_share_roots, build_projects_payload, create_safe_project_zip, find_managed_project,
};
use crate::state::{AppState, IdeState};
use axum::{
    Json, Router,
    body::Body,
    extract::{DefaultBodyLimit, Query, State},
    http::{HeaderValue, StatusCode, header},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use base64::Engine;
use md_core::repo_fs::{
    SearchOptions, create_file_in, list_dir, make_dir_in, read_file_binary, read_file_text,
    rename_in, safe_resolve, search_in_root_filtered, trash_in, write_file_text,
};
use serde::Deserialize;
use serde_json::{Value, json};
use std::path::{Path, PathBuf};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct RootRelReq {
    root: String,
    #[serde(default)]
    rel: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct WriteFileReq {
    root: String,
    rel: String,
    content: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SearchReq {
    root: String,
    query: String,
    #[serde(default)]
    opts: Option<SearchOptions>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct RenameReq {
    root: String,
    from: String,
    to: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CwdQuery {
    cwd: String,
    n: Option<usize>,
    skip: Option<usize>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GitCommitFilesQuery {
    cwd: String,
    sha: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GitShowFileQuery {
    cwd: String,
    rev: String,
    rel_path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GitCompareRefsQuery {
    cwd: String,
    base: String,
    head: String,
    mode: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GitDiffQuery {
    cwd: String,
    rel_path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GitCheckoutReq {
    cwd: String,
    #[serde(rename = "ref")]
    reference: String,
    #[serde(default)]
    detach: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct PathReq {
    pub(crate) path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IdeDirtyReq {
    unsaved: usize,
    #[serde(default)]
    open_files: Vec<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct IdeOpenReq {
    root: String,
    rel: String,
}

use crate::error::run_blocking_json;

const FS_FORBIDDEN: &str = "Path is outside the active Office workspace.";

async fn with_workspace_files(
    state: AppState,
    root: String,
    operation: impl FnOnce(WorkspaceFiles, String) -> Result<Json<Value>, StatusCode> + Send + 'static,
) -> Response {
    // Canonicalization and file operations stay off the async executor.
    tokio::task::spawn_blocking(move || {
        let scope = WorkspaceFiles::new(&state);
        let Some(root) = scope.existing_path(&root).filter(|path| path.is_dir()) else {
            return (
                StatusCode::FORBIDDEN,
                Json(json!({ "ok": false, "error": FS_FORBIDDEN })),
            )
                .into_response();
        };
        match operation(scope, root.to_string_lossy().into_owned()) {
            Ok(payload) => payload.into_response(),
            Err(status) => {
                (status, Json(json!({ "ok": false, "error": FS_FORBIDDEN }))).into_response()
            }
        }
    })
    .await
    .unwrap_or_else(|_| StatusCode::INTERNAL_SERVER_ERROR.into_response())
}

async fn fs_list(State(state): State<AppState>, Json(req): Json<RootRelReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.visible_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match list_dir(&root, &req.rel) {
            Ok((mut entries, path)) => {
                entries.retain(|entry| {
                    scope.visible_path(&root, &path.join(&entry.name).to_string_lossy())
                });
                Json(serde_json::json!({ "ok": true, "entries": entries, "path": path }))
            }
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_read(State(state): State<AppState>, Json(req): Json<RootRelReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.visible_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match read_file_text(&root, &req.rel) {
            Ok((content, path, size)) => Json(
                serde_json::json!({ "ok": true, "content": content, "path": path, "size": size }),
            ),
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_read_binary(State(state): State<AppState>, Json(req): Json<RootRelReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.visible_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match read_file_binary(&root, &req.rel) {
            Ok((bytes, mime, path)) => {
                let b64 = base64::engine::general_purpose::STANDARD.encode(&bytes);
                Json(serde_json::json!({
                    "ok": true,
                    "base64": b64,
                    "mime": mime,
                    "path": path,
                    "size": bytes.len()
                }))
            }
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_write(State(state): State<AppState>, Json(req): Json<WriteFileReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.mutable_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match write_file_text(&root, &req.rel, &req.content) {
            Ok(path) => Json(serde_json::json!({ "ok": true, "path": path })),
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_search(State(state): State<AppState>, Json(req): Json<SearchReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        let opts = req.opts.unwrap_or(SearchOptions {
            regex: false,
            case_sensitive: false,
            whole_word: false,
            max_hits: None,
            time_budget_ms: None,
        });
        let res = search_in_root_filtered(&root, &req.query, &opts, &|path| scope.visible(path));
        Ok(Json(serde_json::to_value(res).unwrap_or(Value::Null)))
    })
    .await
}

async fn fs_mkdir(State(state): State<AppState>, Json(req): Json<RootRelReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.mutable_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match make_dir_in(&root, &req.rel) {
            Ok(path) => Json(serde_json::json!({ "ok": true, "path": path, "rel": req.rel })),
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_create(State(state): State<AppState>, Json(req): Json<RootRelReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.mutable_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match create_file_in(&root, &req.rel) {
            Ok(path) => Json(serde_json::json!({ "ok": true, "path": path, "rel": req.rel })),
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_rename(State(state): State<AppState>, Json(req): Json<RenameReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if ![&req.from, &req.to]
            .into_iter()
            .all(|rel| scope.mutable_path(&root, rel))
        {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match rename_in(&root, &req.from, &req.to) {
            Ok(path) => Json(serde_json::json!({ "ok": true, "path": path, "rel": req.to })),
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn fs_trash(State(state): State<AppState>, Json(req): Json<RootRelReq>) -> Response {
    with_workspace_files(state, req.root, move |scope, root| {
        if !scope.mutable_path(&root, &req.rel) {
            return Err(StatusCode::FORBIDDEN);
        }
        Ok(match trash_in(&root, &req.rel) {
            Ok(path) => Json(serde_json::json!({ "ok": true, "path": path, "rel": req.rel })),
            Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
        })
    })
    .await
}

async fn git_is_repo(Query(q): Query<CwdQuery>) -> Json<bool> {
    Json(md_git::is_repo(&q.cwd).await)
}

async fn git_main_repo(Query(q): Query<CwdQuery>) -> Json<Option<String>> {
    Json(md_git::main_repo(&q.cwd).await)
}

async fn git_branch(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::get_branch(&q.cwd).await {
        Ok(info) => Json(serde_json::to_value(info).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_status(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::get_status(&q.cwd).await {
        Ok(st) => Json(serde_json::to_value(st).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_log(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::get_log(&q.cwd, q.n.unwrap_or(50)).await {
        Ok(commits) => Json(serde_json::to_value(commits).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_branches(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::get_branches(&q.cwd).await {
        Ok(b) => Json(serde_json::to_value(b).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_ahead_behind(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::get_ahead_behind(&q.cwd).await {
        Ok(ab) => Json(serde_json::to_value(ab).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_diff(Query(q): Query<GitDiffQuery>) -> Json<Value> {
    match md_git::get_diff(&q.cwd, &q.rel_path).await {
        Ok(diff) => Json(serde_json::to_value(diff).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
    }
}

async fn git_worktrees(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::list_worktrees(&q.cwd).await {
        Ok(list) => Json(serde_json::to_value(list).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_checkout(Json(req): Json<GitCheckoutReq>) -> Json<Value> {
    match md_git::checkout(&req.cwd, &req.reference, req.detach).await {
        Ok(()) => Json(serde_json::json!({ "ok": true })),
        Err(error) => Json(serde_json::json!({ "ok": false, "error": error })),
    }
}

async fn git_log_graph(Query(q): Query<CwdQuery>) -> Json<Value> {
    match md_git::get_log_graph(&q.cwd, q.n.unwrap_or(200), q.skip.unwrap_or(0)).await {
        Ok(commits) => Json(serde_json::to_value(commits).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_commit_files(Query(q): Query<GitCommitFilesQuery>) -> Json<Value> {
    match md_git::get_commit_files(&q.cwd, &q.sha).await {
        Ok(files) => Json(serde_json::to_value(files).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn git_show_file(Query(q): Query<GitShowFileQuery>) -> Json<Value> {
    let res = md_git::get_file_at_rev(&q.cwd, &q.rev, &q.rel_path).await;
    Json(serde_json::to_value(res).unwrap_or(Value::Null))
}

async fn git_compare_refs(Query(q): Query<GitCompareRefsQuery>) -> Json<Value> {
    let mode = q.mode.as_deref().unwrap_or("three");
    match md_git::compare_refs(&q.cwd, &q.base, &q.head, mode).await {
        Ok(cmp) => Json(serde_json::to_value(cmp).unwrap_or(Value::Null)),
        Err(error) => Json(serde_json::json!({ "error": error })),
    }
}

async fn fs_folder_state(State(state): State<AppState>, Json(req): Json<PathReq>) -> Json<Value> {
    run_blocking_json(move || {
        let original = md_core::config::expand_tilde(&req.path);
        let Some(p) = floor_metadata_path(&state, &original) else {
            return Json(json!({ "exists": false, "empty": true, "path": original }));
        };
        if !p.is_dir() {
            return Json(serde_json::json!({
                "exists": false,
                "empty": true,
                "path": p.to_string_lossy()
            }));
        }
        let empty = std::fs::read_dir(&p)
            .map(|mut rd| rd.next().is_none())
            .unwrap_or(true);
        Json(serde_json::json!({
            "exists": true,
            "empty": empty,
            "path": p.to_string_lossy()
        }))
    })
    .await
}

async fn worktrees_list(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let Some(home) = state.harness_home() else {
            return Json(serde_json::json!([]));
        };
        let wt_root = home.join("worktrees");
        let Ok(rd) = std::fs::read_dir(&wt_root) else {
            return Json(serde_json::json!([]));
        };
        let mut rows = Vec::new();
        for entry in rd.flatten() {
            let p = entry.path();
            if p.is_dir() {
                rows.push(serde_json::json!({
                    "name": entry.file_name().to_string_lossy(),
                    "path": p.to_string_lossy()
                }));
            }
        }
        Json(Value::Array(rows))
    })
    .await
}

async fn worktrees_size(
    State(state): State<AppState>,
    Json(req): Json<PathReq>,
) -> Json<Option<u64>> {
    let Some(home) = state.harness_home() else {
        return Json(None);
    };
    let bytes = tokio::task::spawn_blocking(move || {
        let root = home.canonicalize().ok()?.join("worktrees");
        let path = Path::new(&req.path).canonicalize().ok()?;
        if path.parent() != Some(root.as_path()) || !path.is_dir() {
            return None;
        }
        Some(md_git::directory_size_bytes(&path))
    })
    .await
    .ok()
    .flatten();
    Json(bytes)
}

// Files use the workspace scope. Directory metadata also serves the configured floor picker,
// which must identify a prospective floor before it becomes the active workspace.
fn floor_metadata_path(state: &AppState, path: &Path) -> Option<PathBuf> {
    let scope = WorkspaceFiles::new(state);
    if let Some(path) = scope.existing_path(path.to_str()?) {
        return Some(path);
    }
    let candidate = state.mounted_floor_path(path).ok()?.canonicalize().ok()?;
    (candidate.is_dir() && scope.visible(&candidate)).then_some(candidate)
}

async fn fs_stat_abs(State(state): State<AppState>, Json(req): Json<PathReq>) -> Json<Value> {
    run_blocking_json(move || {
        let original = md_core::config::expand_tilde(&req.path);
        let Some(p) = floor_metadata_path(&state, &original) else {
            return Json(
                json!({ "exists": false, "isFile": false, "isDir": false, "path": original }),
            );
        };
        match std::fs::metadata(&p) {
            Ok(m) => Json(serde_json::json!({
                "exists": true,
                "isFile": m.is_file(),
                "isDir": m.is_dir(),
                "path": p.to_string_lossy()
            })),
            Err(_) => Json(serde_json::json!({
                "exists": false,
                "isFile": false,
                "isDir": false,
                "path": p.to_string_lossy()
            })),
        }
    })
    .await
}

async fn tools_status(State(state): State<AppState>) -> Json<Value> {
    let platform = md_core::host_node_platform();
    let is_win = platform == "win32";
    let git_posix = if platform == "darwin" {
        "brew install git || xcode-select --install"
    } else {
        "sudo apt install git   # or: sudo dnf install git / pacman -S git"
    };

    let mut rows: Vec<Value> = Vec::new();
    let home = state.harness_home();

    // Base prerequisites (matching upstream `src/shared/toolCatalog.ts`)
    let uv_path = md_pty::manager::resolve_command("uv");
    rows.push(json!({
        "id": "uv",
        "bin": "uv",
        "label": "uv",
        "kind": "prerequisite",
        "why": "Installs and runs mempalace. A self-contained Python toolchain — it does not touch any Python you already have.",
        "essential": true,
        "found": uv_path.as_ref().is_some_and(|p| p.is_file()),
        "path": uv_path.map(|p| p.to_string_lossy().into_owned()),
        "installCommand": if is_win {
            "powershell -ExecutionPolicy ByPass -c \"irm https://astral.sh/uv/install.ps1 | iex\""
        } else {
            "curl -LsSf https://astral.sh/uv/install.sh | sh"
        },
        "docsUrl": "https://docs.astral.sh/uv/",
    }));

    let mem_bin = md_pty::manager::resolve_command("mempalace");
    let mem_stat = md_hive::memory::memory_status(home.as_deref(), true, None);
    let mem_found = mem_bin.as_ref().is_some_and(|p| p.is_file());
    let mem_detail = if mem_found {
        Some(if mem_stat.initialized {
            "palace initialised"
        } else {
            "installed — palace not built yet"
        })
    } else {
        None
    };
    rows.push(json!({
        "id": "mempalace",
        "bin": Value::Null,
        "label": "MemPalace — semantic memory",
        "kind": "memory",
        "why": "Meaning-based recall across everything your agents have learned. Without it they still keep plain markdown notes, but cannot search them by meaning.",
        "essential": true,
        "found": mem_found,
        "path": mem_bin.map(|p| p.to_string_lossy().into_owned()),
        "installCommand": "uv tool install mempalace==3.3.5 --python 3.10",
        "pinnedVersion": "3.3.5",
        "switchCommand": "uv tool install mempalace==3.3.5 --python 3.10 --force",
        "detail": mem_detail,
        "note": "Needs uv first.",
    }));

    let git_path = md_pty::manager::resolve_command("git");
    rows.push(json!({
        "id": "git",
        "bin": "git",
        "label": "git",
        "kind": "prerequisite",
        "why": "Worktrees let agents work in parallel without fighting over one checkout, and the hive keeps its own history in git.",
        "essential": true,
        "found": git_path.as_ref().is_some_and(|p| p.is_file()),
        "path": git_path.map(|p| p.to_string_lossy().into_owned()),
        "installCommand": if is_win { "winget install --id Git.Git -e" } else { git_posix },
        "docsUrl": "https://git-scm.com/downloads",
    }));

    let node_path = md_pty::manager::resolve_command("node");
    rows.push(json!({
        "id": "node",
        "bin": "node",
        "label": "Node.js",
        "kind": "prerequisite",
        "why": "Runs agent engines and integrations installed through npm.",
        "essential": false,
        "found": node_path.as_ref().is_some_and(|p| p.is_file()),
        "path": node_path.map(|p| p.to_string_lossy().into_owned()),
        "installCommand": "",
        "note": "Runs npm-installed agent CLIs. On Linux/macOS install Node.js 20+ via package manager or nvm if needed.",
        "docsUrl": "https://nodejs.org",
    }));

    // Supported office engines.
    let engines: &[(&str, &str, &str, bool, &str, &str, &str)] = &[
        (
            "antigravity",
            "agy",
            "Agy",
            true,
            "curl -fsSL https://antigravity.google/cli/install.sh | bash",
            "irm https://antigravity.google/cli/install.ps1 | iex",
            "https://antigravity.google/docs/cli",
        ),
        (
            "opencode",
            "opencode",
            "OpenCode",
            true,
            "curl -fsSL https://opencode.ai/install | bash",
            "npm install -g opencode-ai@latest",
            "https://opencode.ai/docs",
        ),
    ];

    for &(id, bin, label, essential, posix_cmd, win_cmd, docs) in engines {
        let resolved = if id == "cursor" {
            md_pty::manager::resolve_command("cursor-agent")
                .or_else(|| md_pty::manager::resolve_command("agent"))
        } else {
            md_pty::manager::resolve_command(bin)
        };
        let exists = resolved.as_ref().is_some_and(|p| p.is_file());
        rows.push(json!({
            "id": format!("engine:{id}"),
            "bin": bin,
            "label": label,
            "kind": "engine",
            "why": format!("Agent engine — {bin}."),
            "essential": essential,
            "found": exists,
            "path": resolved.map(|p| p.to_string_lossy().into_owned()),
            "installCommand": if is_win { win_cmd } else { posix_cmd },
            "docsUrl": docs,
        }));
    }

    Json(Value::Array(rows))
}

async fn ide_state(State(state): State<AppState>) -> Json<IdeState> {
    Json(state.ide.lock().clone())
}

async fn ide_dirty(State(state): State<AppState>, Json(req): Json<IdeDirtyReq>) -> Json<Value> {
    {
        let mut ide = state.ide.lock();
        ide.unsaved_count = req.unsaved;
        ide.open_files = req.open_files.clone();
    }
    state.emit(
        "ide:dirty",
        serde_json::json!({ "unsaved": req.unsaved, "openFiles": req.open_files }),
    );
    Json(serde_json::json!({ "ok": true }))
}

async fn ide_open(State(state): State<AppState>, Json(req): Json<IdeOpenReq>) -> Json<Value> {
    state.emit(
        "ide:open",
        serde_json::json!({ "root": req.root, "rel": req.rel }),
    );
    Json(serde_json::json!({ "ok": true }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct WorktreeWorkReq {
    path: String,
    base_branch: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct WorktreeRemoveReq {
    path: String,
    #[serde(default)]
    confirmed: bool,
    #[serde(default)]
    delete_branch: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct FsUploadReq {
    name: String,
    base64: String,
    #[serde(default)]
    scope: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct FsRawQuery {
    path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GithubIssuesQuery {
    repo: Option<String>,
    cwd: Option<String>,
}

struct WorkspaceFiles {
    roots: Vec<PathBuf>,
    private: Vec<PathBuf>,
}

impl WorkspaceFiles {
    fn new(state: &AppState) -> Self {
        let config = state.config.lock().read();
        let workspace_root = |path: &str| {
            let canonical = md_core::config::expand_tilde(path).canonicalize().ok()?;
            state.mounted_floor_path(&canonical).ok()
        };
        let mut private = vec![
            state
                .data_dir
                .canonicalize()
                .unwrap_or_else(|_| state.data_dir.clone()),
        ];
        let mut roots = Vec::new();
        if let Some(floor) = config.harness_home.as_deref().and_then(workspace_root) {
            private.push(floor.join(".runtime"));
            roots.push(floor);
        }
        roots.extend(config.registered_repos.iter().filter_map(|path| workspace_root(path)));
        if let Some(home) = dirs::home_dir() {
            for dir in md_providers::all_user_skill_dirs(&home) {
                if let Ok(canon) = dir.canonicalize() && canon.is_dir() && state.mounted_floor_path(&canon).is_ok() {
                    roots.push(canon);
                }
            }
        }
        if let Some(res) = crate::routes_catalog::resources_root() {
            for sub in ["skills", "role-skills"] {
                if let Ok(canon) = res.join(sub).canonicalize() && canon.is_dir() {
                    roots.push(canon);
                }
            }
        }
        Self { roots, private }
    }

    fn visible(&self, path: &Path) -> bool {
        !self.private.iter().any(|private| path.starts_with(private))
    }

    fn existing_path(&self, path: &str) -> Option<PathBuf> {
        let path = md_core::config::expand_tilde(path).canonicalize().ok()?;
        (self.visible(&path) && self.roots.iter().any(|root| path.starts_with(root)))
            .then_some(path)
    }

    fn visible_path(&self, root: &str, rel: &str) -> bool {
        safe_resolve(root, rel).is_some_and(|path| self.visible(&path))
    }

    fn mutable_path(&self, root: &str, rel: &str) -> bool {
        safe_resolve(root, rel).is_some_and(|path| {
            self.visible(&path)
                && !self
                    .private
                    .iter()
                    .any(|private| private.starts_with(&path))
                && !self.roots.iter().any(|root| root.starts_with(&path))
        })
    }

    fn missing_path_is_in_scope(&self, raw: &str) -> bool {
        let candidate = md_core::config::expand_tilde(raw);
        self.roots.iter().any(|root| {
            let Some(path) = safe_resolve(&root.to_string_lossy(), &candidate.to_string_lossy()) else {
                return false;
            };
            self.visible(&path)
                && matches!(std::fs::symlink_metadata(path), Err(error) if error.kind() == std::io::ErrorKind::NotFound)
        })
    }
}

// Before a floor is selected, the existing upload API stages attachments in data_dir.
// Only its dedicated upload folders are eligible for delivery through the raw-file route.
fn raw_file_path(state: &AppState, raw: &str) -> Option<PathBuf> {
    if let Some(path) = WorkspaceFiles::new(state).existing_path(raw) {
        return Some(path);
    }
    if state.harness_home().is_some() {
        return None;
    }
    let root = state.data_dir.canonicalize().ok()?;
    let absolute = md_core::config::expand_tilde(raw).canonicalize().ok()?;
    let rel = absolute.strip_prefix(&root).ok()?;
    let folder = rel.components().next()?.as_os_str().to_str()?;
    if !matches!(folder, "uploads" | "attachments" | "drops" | "clipboard") {
        return None;
    }
    safe_resolve(root.to_str()?, rel.to_str()?)
}

async fn worktrees_work(Json(req): Json<WorktreeWorkReq>) -> Json<Value> {
    let wt_path = md_core::config::expand_tilde(&req.path);
    let wt_str = wt_path.to_string_lossy().into_owned();
    if !wt_path.exists() {
        return Json(json!({
            "known": false,
            "uncommitted": 0,
            "unmerged": 0,
            "base": req.base_branch.unwrap_or_else(|| "main".to_string())
        }));
    }
    let st = md_git::get_status(&wt_str).await.ok();
    let uncommitted = st
        .as_ref()
        .map(|s| s.staged.len() + s.unstaged.len() + s.untracked.len())
        .unwrap_or(0);
    let ab = md_git::get_ahead_behind(&wt_str).await.ok();
    let unmerged = ab.as_ref().map(|x| x.ahead).unwrap_or(0);
    let base = req
        .base_branch
        .or_else(|| ab.and_then(|x| x.upstream))
        .unwrap_or_else(|| "main".to_string());
    Json(json!({
        "known": true,
        "uncommitted": uncommitted,
        "unmerged": unmerged,
        "base": base,
    }))
}

async fn worktrees_remove(
    State(state): State<AppState>,
    Json(req): Json<WorktreeRemoveReq>,
) -> Json<Value> {
    let workspace = WorkspaceFiles::new(&state);
    let Some(wt_path) = workspace.existing_path(&req.path).filter(|path| path.is_dir()) else {
        if workspace.missing_path_is_in_scope(&req.path) {
            return Json(json!({ "ok": true, "alreadyMissing": true }));
        }
        return Json(json!({ "ok": false, "error": "path is outside allowed workspace roots" }));
    };
    let wt_str = wt_path.to_string_lossy().into_owned();
    if !req.confirmed
        && let Ok(st) = md_git::get_status(&wt_str).await
    {
        let dirty = st.staged.len() + st.unstaged.len() + st.untracked.len();
        if dirty > 0 {
            return Json(json!({
                "ok": false,
                "dirty": true,
                "uncommitted": dirty,
                "error": "worktree has uncommitted changes"
            }));
        }
    }
    let branch = md_git::get_branch(&wt_str)
        .await
        .ok()
        .and_then(|b| b.current);
    let Some(main) = md_git::main_repo(&wt_str).await
        .and_then(|path| workspace.existing_path(&path))
        .filter(|main| *main != wt_path)
    else {
        return Json(json!({ "ok": false, "error": "worktree must belong to an allowed repository" }));
    };
    let mut cmd = tokio::process::Command::new("git");
    cmd.arg("-C").arg(&main).arg("worktree").arg("remove");
    if req.confirmed {
        cmd.arg("--force");
    }
    cmd.arg(&wt_str);
    match cmd.output().await {
        Ok(out) if out.status.success() => {
            if req.delete_branch
                && let Some(br) = branch
                && br != "main"
                && br != "master"
            {
                let _ = tokio::process::Command::new("git")
                    .arg("-C").arg(&main).args(["branch", "-D", &br])
                    .output()
                    .await;
            }
            Json(json!({ "ok": true }))
        }
        Ok(out) => {
            let err = String::from_utf8_lossy(&out.stderr).trim().to_string();
            Json(
                json!({ "ok": false, "error": if err.is_empty() { "git worktree remove failed".to_string() } else { err } }),
            )
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn fs_upload(State(state): State<AppState>, Json(req): Json<FsUploadReq>) -> Json<Value> {
    run_blocking_json(move || fs_upload_inner(&state, req)).await
}

fn fs_upload_inner(state: &AppState, req: FsUploadReq) -> Json<Value> {
    const MAX_UPLOAD_BYTES: usize = 25 * 1024 * 1024;
    let b64 = req
        .base64
        .split_once(";base64,")
        .map(|(_, rest)| rest)
        .unwrap_or(req.base64.as_str())
        .trim();
    let Ok(bytes) = base64::engine::general_purpose::STANDARD.decode(b64) else {
        return Json(json!({ "ok": false, "error": "invalid base64 payload" }));
    };
    if bytes.len() > MAX_UPLOAD_BYTES {
        return Json(json!({ "ok": false, "error": "file exceeds 25 MB limit" }));
    }
    let raw_name = Path::new(&req.name)
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("attachment.bin");
    let clean_name: String = raw_name
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || matches!(c, '.' | '-' | '_') {
                c
            } else {
                '_'
            }
        })
        .collect();
    let final_name = if clean_name.is_empty() {
        "attachment.bin".to_string()
    } else {
        clean_name
    };
    let sub = req
        .scope
        .as_deref()
        .filter(|s| matches!(*s, "uploads" | "attachments" | "drops" | "clipboard"))
        .unwrap_or("uploads");
    let dir = state
        .harness_home()
        .map(|h| h.join("hive").join(sub))
        .unwrap_or_else(|| state.data_dir.join(sub));
    if let Err(e) = std::fs::create_dir_all(&dir) {
        return Json(json!({ "ok": false, "error": e.to_string() }));
    }
    let unique = &uuid::Uuid::new_v4().simple().to_string()[..8];
    let dest = dir.join(format!("{unique}-{final_name}"));
    if let Err(e) = std::fs::write(&dest, &bytes) {
        return Json(json!({ "ok": false, "error": e.to_string() }));
    }
    let path_str = dest.to_string_lossy().into_owned();
    Json(json!({
        "ok": true,
        "file": path_str,
        "path": path_str,
        "name": final_name,
        "bytes": bytes.len(),
    }))
}

fn content_type_for_path(path: &Path) -> &'static str {
    match path
        .extension()
        .and_then(|e| e.to_str())
        .map(|s| s.to_ascii_lowercase())
        .as_deref()
    {
        Some("html" | "htm") => "text/html; charset=utf-8",
        Some("css") => "text/css; charset=utf-8",
        Some("js" | "mjs") => "application/javascript; charset=utf-8",
        Some("json") => "application/json; charset=utf-8",
        Some("svg") => "image/svg+xml",
        Some("png") => "image/png",
        Some("jpg" | "jpeg") => "image/jpeg",
        Some("webp") => "image/webp",
        Some("gif") => "image/gif",
        Some("pdf") => "application/pdf",
        Some("md" | "txt" | "log" | "csv") => "text/plain; charset=utf-8",
        _ => "application/octet-stream",
    }
}

async fn fs_raw(State(state): State<AppState>, Query(q): Query<FsRawQuery>) -> Response {
    let Some(canon) = raw_file_path(&state, &q.path) else {
        return StatusCode::FORBIDDEN.into_response();
    };
    let Ok(bytes) = tokio::fs::read(&canon).await else {
        return StatusCode::NOT_FOUND.into_response();
    };
    let mut resp = Response::new(Body::from(bytes));
    resp.headers_mut().insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    if let Ok(val) = HeaderValue::from_str(content_type_for_path(&canon)) {
        resp.headers_mut().insert(header::CONTENT_TYPE, val);
    }
    resp
}

async fn github_issues(
    State(state): State<AppState>,
    Query(q): Query<GithubIssuesQuery>,
) -> Json<Value> {
    let mut cmd = tokio::process::Command::new("gh");
    cmd.args([
        "issue",
        "list",
        "--json",
        "number,title,url,state,author,createdAt",
        "--limit",
        "15",
    ]);
    if let Some(repo) = q.repo.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        cmd.args(["--repo", repo]);
    } else if let Some(cwd) = q.cwd.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        let dir = md_core::config::expand_tilde(cwd);
        if dir.is_dir() {
            cmd.current_dir(dir);
        }
    } else if let Some(home) = state.harness_home() {
        cmd.current_dir(home);
    }
    match cmd.output().await {
        Ok(out) if out.status.success() => {
            let issues = serde_json::from_slice::<Value>(&out.stdout).unwrap_or_else(|_| json!([]));
            Json(json!({ "ok": true, "issues": issues }))
        }
        Ok(out) => {
            let err = String::from_utf8_lossy(&out.stderr).trim().to_string();
            Json(json!({
                "ok": false,
                "issues": [],
                "error": if err.is_empty() { "gh issue list failed".to_string() } else { err }
            }))
        }
        Err(e) => Json(json!({ "ok": false, "issues": [], "error": e.to_string() })),
    }
}

pub fn fs_git_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/ide/state", get(ide_state))
        .route("/api/v1/ide/dirty", post(ide_dirty))
        .route("/api/v1/ide/open", post(ide_open))
        .route("/api/v1/fs/list", post(fs_list))
        .route("/api/v1/fs/read", post(fs_read))
        .route("/api/v1/fs/read-binary", post(fs_read_binary))
        .route("/api/v1/fs/write", post(fs_write))
        .route("/api/v1/fs/search", post(fs_search))
        .route("/api/v1/fs/mkdir", post(fs_mkdir))
        .route("/api/v1/fs/create", post(fs_create))
        .route("/api/v1/fs/rename", post(fs_rename))
        .route("/api/v1/fs/trash", post(fs_trash))
        .route("/api/v1/fs/stat-abs", post(fs_stat_abs))
        .merge(crate::routes_projects::projects_router())
        .route("/api/v1/fs/folder-state", post(fs_folder_state))
        .route(
            "/api/v1/fs/upload",
            post(fs_upload).layer(DefaultBodyLimit::max(36 * 1024 * 1024)),
        )
        .route("/api/v1/fs/raw", get(fs_raw))
        .route("/api/v1/tools/status", get(tools_status))
        .route("/api/v1/github/issues", get(github_issues))
        .route("/api/v1/git/is-repo", get(git_is_repo))
        .route("/api/v1/git/main-repo", get(git_main_repo))
        .route("/api/v1/git/branch", get(git_branch))
        .route("/api/v1/git/status", get(git_status))
        .route("/api/v1/git/log", get(git_log))
        .route("/api/v1/git/log-graph", get(git_log_graph))
        .route("/api/v1/git/commit-files", get(git_commit_files))
        .route("/api/v1/git/show-file", get(git_show_file))
        .route("/api/v1/git/compare-refs", get(git_compare_refs))
        .route("/api/v1/git/branches", get(git_branches))
        .route("/api/v1/git/ahead-behind", get(git_ahead_behind))
        .route("/api/v1/git/diff", get(git_diff))
        .route("/api/v1/git/worktrees", get(git_worktrees))
        .route("/api/v1/git/checkout", post(git_checkout))
        .route("/api/v1/worktrees/list", get(worktrees_list))
        .route("/api/v1/worktrees/size", post(worktrees_size))
        .route("/api/v1/worktrees/work", post(worktrees_work))
        .route("/api/v1/worktrees/remove", post(worktrees_remove))
}
