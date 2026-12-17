//! Curated Backup Management (create, list, download, import, delete, and dirty-folder checks).

pub(crate) use crate::routes_backup_restore::recover_pending_restore;
use crate::state::AppState;
use anyhow::Context;
use axum::{
    Json, Router,
    body::Body,
    extract::{DefaultBodyLimit, Path as AxumPath, State},
    http::{StatusCode, header},
    response::Response,
    routing::{get, post},
};
use base64::Engine as _;
use md_core::config::expand_tilde;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

pub(crate) const DATA_FILES_TO_COPY: &[&str] = &[
    "config.json",
    "harness.db",
    "integrations.json",
    "webhook-endpoints.json",
    "trigger-history.json",
    "workers-history.json",
];

pub(crate) const DATA_DIRS_TO_COPY: &[&str] = &[
    "knowledge",
    "agent-templates",
    "office-themes",
    "code-themes",
];

const HIVE_EXCLUDED_ROOT_ENTRIES: &[&str] = &[
    "worktrees",
    "roster-backups",
    "bin",
    "fleet.json",
    "log.jsonl",
    "log.jsonl.1",
];

pub(crate) const HOME_RESTORE_EXCLUDED: &[&str] =
    &["worktrees", "roster-backups", ".DS_Store", ".palace-stage"];

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BackupManifest {
    pub version: u32,
    pub app: String,
    pub created_at: String,
    pub created_at_ms: u64,
    pub harness_home: Option<String>,
    pub god_name: Option<String>,
    pub items: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub core_sha256: Option<std::collections::BTreeMap<String, String>>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct BackupSummary {
    pub name: String,
    pub size_bytes: u64,
    pub created_at_ms: u64,
    pub manifest: Option<BackupManifest>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DirtyReport {
    pub dirty: bool,
    pub entries: Vec<String>,
    pub total_count: usize,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateBackupReq {
    #[serde(default)]
    pub stop_first: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ImportBackupReq {
    pub name: Option<String>,
    pub data_base64: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct InspectBackupReq {
    pub name: String,
    pub target_home: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RestoreBackupReq {
    pub name: String,
    #[serde(default)]
    pub clean_dirty: bool,
    pub target_home: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SetBackupDirReq {
    pub path: Option<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DirWriteCheck {
    pub path: String,
    pub exists: bool,
    pub writable: bool,
    pub is_custom: bool,
    pub error: Option<String>,
}

use md_core::time::now_ms;

pub(crate) fn tar_bin() -> &'static str {
    if Path::new("/usr/bin/tar").is_file() {
        "/usr/bin/tar"
    } else if Path::new("/bin/tar").is_file() {
        "/bin/tar"
    } else {
        "tar"
    }
}

fn default_backups_dir(state: &AppState) -> PathBuf {
    state.data_dir.join("backups")
}

pub(crate) fn backups_dir_with_flag(state: &AppState) -> (PathBuf, bool) {
    let custom = {
        let mut store = state.config.lock();
        store
            .read()
            .extra
            .get("backupDir")
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(expand_tilde)
    };
    match custom {
        Some(p) => (p, true),
        None => (default_backups_dir(state), false),
    }
}

pub(crate) fn backups_dir(state: &AppState) -> PathBuf {
    backups_dir_with_flag(state).0
}

fn check_dir_writable(dir: &Path, is_custom: bool) -> DirWriteCheck {
    let path_str = dir.to_string_lossy().into_owned();
    if dir.as_os_str().is_empty() || dir == Path::new("/") {
        return DirWriteCheck {
            path: path_str,
            exists: dir.exists(),
            writable: false,
            is_custom,
            error: Some("Choose a dedicated backup directory, not filesystem root.".to_string()),
        };
    }
    if dir.exists() && !dir.is_dir() {
        return DirWriteCheck {
            path: path_str,
            exists: true,
            writable: false,
            is_custom,
            error: Some("Path exists and is a file, not a directory.".to_string()),
        };
    }
    if let Err(err) = fs::create_dir_all(dir) {
        return DirWriteCheck {
            path: path_str,
            exists: false,
            writable: false,
            is_custom,
            error: Some(format!("Cannot create folder: {err}")),
        };
    }
    let probe = dir.join(format!(".md-write-test-{}", uuid::Uuid::new_v4()));
    match fs::write(&probe, b"ok") {
        Ok(()) => {
            if let Err(err) = fs::remove_file(&probe) {
                return DirWriteCheck {
                    path: path_str,
                    exists: true,
                    writable: false,
                    is_custom,
                    error: Some(format!("Folder wrote test file but failed cleanup: {err}")),
                };
            }
            DirWriteCheck {
                path: path_str,
                exists: true,
                writable: true,
                is_custom,
                error: None,
            }
        }
        Err(err) => DirWriteCheck {
            path: path_str,
            exists: true,
            writable: false,
            is_custom,
            error: Some(format!("Folder is not writable: {err}")),
        },
    }
}

pub(crate) fn is_safe_backup_name(name: &str) -> bool {
    !name.is_empty()
        && name.len() <= 160
        && !name.contains('/')
        && !name.contains('\\')
        && !name.contains("..")
        && name.ends_with(".tar.gz")
        && name
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-'))
}

fn sanitize_backup_filename(raw: Option<&str>) -> String {
    let base = raw
        .and_then(|s| Path::new(s).file_name().and_then(|n| n.to_str()))
        .unwrap_or("")
        .trim();
    let cleaned: String = base
        .chars()
        .filter(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-'))
        .collect();
    if cleaned.ends_with(".tar.gz") && is_safe_backup_name(&cleaned) {
        cleaned
    } else {
        let stamp = chrono::Utc::now().format("%Y%m%d-%H%M%S");
        format!("duman-backup-imported-{stamp}.tar.gz")
    }
}

pub(crate) fn inspect_dir_dirty(dir: &Path) -> DirtyReport {
    if !dir.exists() {
        return DirtyReport {
            dirty: false,
            entries: Vec::new(),
            total_count: 0,
        };
    }
    let mut entries = Vec::new();
    if let Ok(rd) = fs::read_dir(dir) {
        for ent in rd.flatten() {
            let name = ent.file_name().to_string_lossy().into_owned();
            if name == ".DS_Store" {
                continue;
            }
            entries.push(name);
        }
    }
    entries.sort();
    let total_count = entries.len();
    entries.truncate(20);
    DirtyReport {
        dirty: total_count > 0,
        entries,
        total_count,
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
pub(crate) enum BackupTree {
    Other,
    Home,
    Hive,
    Agents,
    Agent,
    ProviderRuntime,
    CodexHome,
}

impl BackupTree {
    fn child(self, name: &str) -> Self {
        match (self, name) {
            (Self::Home, "hive") => Self::Hive,
            (Self::Hive, "agents") => Self::Agents,
            (Self::Agents, _) => Self::Agent,
            (Self::Agent, "codex-home") => Self::CodexHome,
            (Self::Agent, ".claude" | ".opencode" | ".gemini" | ".crush" | "hive-plugin") => {
                Self::ProviderRuntime
            }
            (Self::CodexHome | Self::ProviderRuntime, _) => self,
            _ => Self::Other,
        }
    }

    fn excludes(self, name: &str) -> bool {
        (matches!(self, Self::Agent | Self::ProviderRuntime | Self::CodexHome)
            && matches!(name, "node_modules" | ".cache" | ".npm" | "npm-cache"))
            || (self == Self::CodexHome
                && (matches!(
                    name,
                    "packages"
                        | "plugins"
                        | "cache"
                        | "tmp"
                        | "shell_snapshots"
                        | "app-server-control"
                        | "app-server-daemon"
                        | "thread-writer-locks"
                        | ".sqlite-maintenance.lock"
                        | "models_cache.json"
                        | "auth.json"
                ) || name.starts_with("logs_")))
    }
}

pub(crate) fn copy_dir_filtered(
    src: &Path,
    dst: &Path,
    skip_entry_names: &[&str],
    skip_broker_files: bool,
    tree: BackupTree,
) -> std::io::Result<()> {
    fs::create_dir_all(dst)?;
    for entry in fs::read_dir(src)? {
        let entry = entry?;
        let name = entry.file_name();
        let name_str = name.to_string_lossy();
        if matches!(name_str.as_ref(), ".DS_Store" | ".palace-stage" | ".md-office-memory")
            || skip_entry_names.contains(&name_str.as_ref())
            || (skip_broker_files && name_str == ".broker")
            || tree.excludes(&name_str)
        {
            continue;
        }
        let src_path = entry.path();
        let dst_path = dst.join(&name);
        let file_type = entry.file_type()?;
        if file_type.is_dir() {
            copy_dir_filtered(
                &src_path,
                &dst_path,
                &[],
                skip_broker_files,
                tree.child(&name_str),
            )?;
        } else if file_type.is_file() {
            fs::copy(&src_path, &dst_path)?;
        }
    }
    Ok(())
}

pub struct ScratchDir(pub PathBuf, pub(crate) bool);

impl ScratchDir {
    pub fn new(parent: &Path, purpose: &str) -> std::io::Result<Self> {
        fs::create_dir_all(parent)?;
        let path = parent.join(format!(".md-{purpose}-{}", uuid::Uuid::new_v4()));
        let mut builder = fs::DirBuilder::new();
        #[cfg(unix)]
        {
            use std::os::unix::fs::DirBuilderExt;
            builder.mode(0o700);
        }
        builder.create(&path)?;
        Ok(Self(path, false))
    }
}

impl Drop for ScratchDir {
    fn drop(&mut self) {
        if !self.1
            && let Err(err) = fs::remove_dir_all(&self.0)
        {
            tracing::warn!(path = %self.0.display(), %err, "could not clean backup staging");
        }
    }
}

pub(crate) fn backup_error(error: impl std::fmt::Display) -> Json<Value> {
    Json(serde_json::json!({ "ok": false, "error": format!("{error:#}") }))
}

pub(crate) fn verify_tar_safe(archive: &Path) -> Result<String, String> {
    let verbose = md_core::bounded_process::output(
        Command::new(tar_bin()).arg("-tvzf").arg(archive),
        std::time::Duration::from_secs(90), 64 * 1024 * 1024,
    )
        .map_err(|e| format!("tar inspect failed: {e}"))?;
    if !verbose.status.success() {
        let err = String::from_utf8_lossy(&verbose.stderr);
        return Err(format!("invalid tar.gz archive: {}", err.trim()));
    }
    for line in String::from_utf8_lossy(&verbose.stdout).lines() {
        let trimmed = line.trim();
        if trimmed.is_empty() {
            continue;
        }
        if !trimmed.starts_with(['-', 'd']) {
            return Err("archive contains disallowed links or special files".to_string());
        }
    }

    let list = md_core::bounded_process::output(
        Command::new(tar_bin()).arg("-tzf").arg(archive),
        std::time::Duration::from_secs(90), 64 * 1024 * 1024,
    )
        .map_err(|e| format!("tar list failed: {e}"))?;
    if !list.status.success() {
        let err = String::from_utf8_lossy(&list.stderr);
        return Err(format!("invalid tar.gz archive: {}", err.trim()));
    }
    let members = String::from_utf8_lossy(&list.stdout).into_owned();
    let mut saw_manifest = false;
    for line in members.lines() {
        let raw = line.trim_end_matches('\r');
        if raw.is_empty() {
            continue;
        }
        let norm = raw.strip_prefix("./").unwrap_or(raw);
        if norm.starts_with('/') || norm.split('/').any(|seg| seg == "..") {
            return Err(format!("archive contains unsafe path: {raw}"));
        }
        saw_manifest |= norm == "manifest.json";
    }
    if !saw_manifest {
        return Err("archive missing manifest.json".to_string());
    }
    Ok(members)
}

pub(crate) fn read_manifest_from_archive(archive: &Path) -> Option<BackupManifest> {
    for member in ["manifest.json", "./manifest.json"] {
        let out = md_core::bounded_process::output(
            Command::new(tar_bin()).arg("-xOzf").arg(archive).arg(member),
            std::time::Duration::from_secs(90), 4 * 1024 * 1024,
        )
            .ok()?;
        if out.status.success()
            && let Ok(m) = serde_json::from_slice::<BackupManifest>(&out.stdout)
        {
            return Some(m);
        }
    }
    None
}

fn list_backups_on_disk(dir: &Path) -> Vec<BackupSummary> {
    let mut out = Vec::new();
    let Ok(rd) = fs::read_dir(dir) else {
        return out;
    };
    for ent in rd.flatten() {
        let path = ent.path();
        let name = ent.file_name().to_string_lossy().into_owned();
        if !is_safe_backup_name(&name) || !path.is_file() {
            continue;
        }
        let meta = match fs::metadata(&path) {
            Ok(m) => m,
            Err(_) => continue,
        };
        let mtime_ms = meta
            .modified()
            .ok()
            .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
            .map(|d| d.as_millis() as u64)
            .unwrap_or(0);
        let manifest = read_manifest_from_archive(&path);
        let created_at_ms = manifest
            .as_ref()
            .map(|m| m.created_at_ms)
            .filter(|&v| v > 0)
            .unwrap_or(mtime_ms);
        out.push(BackupSummary {
            name,
            size_bytes: meta.len(),
            created_at_ms,
            manifest,
        });
    }
    out.sort_by(|a, b| b.created_at_ms.cmp(&a.created_at_ms).then_with(|| b.name.cmp(&a.name)));
    out
}

pub(crate) fn stop_all_runtime(state: &AppState) -> usize {
    let ptys = state.pty.list();
    let live_workers = {
        let mut workers = state.workers.lock();
        let count = workers.len();
        workers.clear();
        count
    };
    *state.hire_inflight.lock() = None;
    state.pty.kill_all();
    state.delivery.clear_all();
    for p in &ptys {
        let agent_id = p.id.strip_prefix("pty-").unwrap_or(&p.id);
        state.submitter.forget_pty(&p.id);
        state.emit(
            "hive:agentExited",
            serde_json::json!({
                "agentId": agent_id,
                "id": p.id,
                "exitCode": 0,
                "signal": Value::Null,
                "printMode": false,
            }),
        );
    }
    ptys.len().max(live_workers)
}

use crate::error::run_blocking_json;

async fn backup_status(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || backup_status_inner(&state)).await
}

fn backup_status_inner(state: &AppState) -> Json<Value> {
    let (bdir, is_custom) = backups_dir_with_flag(state);
    let default_dir = default_backups_dir(state);
    let dir_check = check_dir_writable(&bdir, is_custom);
    let ptys = state.pty.list();
    let workers = state.workers.lock().clone();
    let running_ptys: Vec<String> = ptys.iter().map(|p| p.id.clone()).collect();
    let running_count = running_ptys.len().max(workers.len());
    let home = state.harness_home();
    let target_dirty = home
        .as_deref()
        .map(inspect_dir_dirty)
        .unwrap_or(DirtyReport {
            dirty: false,
            entries: Vec::new(),
            total_count: 0,
        });
    let backups = list_backups_on_disk(&bdir);
    Json(serde_json::json!({
        "backupsDir": bdir.to_string_lossy(),
        "defaultBackupsDir": default_dir.to_string_lossy(),
        "dirCheck": dir_check,
        "harnessHome": home.map(|p| p.to_string_lossy().into_owned()),
        "runningCount": running_count,
        "runningPtys": running_ptys,
        "targetDirty": target_dirty,
        "includedSummary": "Settings (config.json), SQLite database (harness.db), knowledge base & agent templates/themes, workspace roster.json, hive agents, memories, board.md, tasks.json, registry.json, and projects/",
        "excludedSummary": "Secret keys (broker-master.key, integration-secrets.json), live PTY processes, git worktrees, runtime logs (log.jsonl*), hive/bin/, fleet.json, roster-backups/, .broker session files, and re-downloadable agent runtime caches (codex-home/packages, plugins, cache, node_modules)",
        "backups": backups,
    }))
}

async fn backup_set_dir(
    State(state): State<AppState>,
    Json(req): Json<SetBackupDirReq>,
) -> Json<Value> {
    run_blocking_json(move || backup_set_dir_inner(&state, req)).await
}

fn backup_set_dir_inner(state: &AppState, req: SetBackupDirReq) -> Json<Value> {
    let raw = req.path.as_deref().map(str::trim).unwrap_or("");
    let (candidate, is_custom, stored_val) = if raw.is_empty() {
        (default_backups_dir(state), false, Value::Null)
    } else {
        (expand_tilde(raw), true, Value::String(raw.to_string()))
    };
    let dir_check = check_dir_writable(&candidate, is_custom);
    if !dir_check.writable {
        return Json(serde_json::json!({
            "ok": false,
            "dirCheck": dir_check,
            "error": dir_check.error.clone().unwrap_or_else(|| "Folder is not writable".to_string()),
        }));
    }
    {
        let mut store = state.config.lock();
        if let Err(err) = store.update(serde_json::json!({ "backupDir": stored_val })) {
            return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
        }
    }
    let backups = list_backups_on_disk(&candidate);
    Json(serde_json::json!({
        "ok": true,
        "backupsDir": candidate.to_string_lossy(),
        "dirCheck": dir_check,
        "backups": backups,
    }))
}

async fn backup_create(
    State(state): State<AppState>,
    Json(req): Json<CreateBackupReq>,
) -> Json<Value> {
    let guard = state.maintenance.clone().write_owned().await;
    match tokio::task::spawn_blocking(move || {
        let mut resume_ptys = Vec::new();
        let result = backup_create_inner(&state, req, &mut resume_ptys);
        drop(guard);
        if !resume_ptys.is_empty() {
            state.emit("backup:resumed", serde_json::json!({ "ptys": resume_ptys }));
            state.emit("power:resume", serde_json::json!({ "dead": resume_ptys }));
        }
        result.unwrap_or_else(backup_error)
    })
    .await
    {
        Ok(reply) => reply,
        Err(err) => backup_error(err),
    }
}

fn backup_create_inner(
    state: &AppState,
    req: CreateBackupReq,
    resume_ptys: &mut Vec<String>,
) -> anyhow::Result<Json<Value>> {
    let (bdir, is_custom) = backups_dir_with_flag(state);
    let dir_check = check_dir_writable(&bdir, is_custom);
    if !dir_check.writable {
        return Ok(Json(serde_json::json!({
            "ok": false,
            "notWritable": true,
            "dirCheck": dir_check,
            "error": dir_check.error.clone().unwrap_or_else(|| "Backup folder is not writable".to_string()),
        })));
    }
    let ptys = state.pty.list();
    let running_count = ptys.len().max(state.workers.lock().len());
    if running_count > 0 && !req.stop_first {
        return Ok(Json(serde_json::json!({
            "ok": false,
            "needsStop": true,
            "runningCount": running_count,
            "runningPtys": ptys.iter().map(|pty| &pty.id).collect::<Vec<_>>(),
        })));
    }
    let stopped_count = if running_count > 0 {
        resume_ptys.extend(
            ptys.into_iter()
                .map(|pty| pty.id)
                .filter(|id| !id.starts_with("pty-worker-")),
        );
        if !resume_ptys.is_empty() {
            state.emit("backup:pausing", serde_json::json!({ "ptys": resume_ptys }));
        }
        stop_all_runtime(state)
    } else {
        0
    };

    let floor = crate::floor_store::directory(&state.data_dir, state.harness_home().as_deref())?;
    let stage = ScratchDir::new(&std::env::temp_dir(), "backup")?;
    let stage_data = stage.0.join("data");
    let stage_home = stage.0.join("home");
    fs::create_dir(&stage_data)?;
    let mut items = Vec::new();
    for f in DATA_FILES_TO_COPY {
        if *f == "harness.db" {
            state.db.lock().snapshot_to(&stage_data.join(f))?;
            items.push(format!("data/{f}"));
            continue;
        }
        let src = if *f == "workers-history.json" { floor.join(f) } else { state.data_dir.join(f) };
        if let Some(meta) = optional_metadata(&src)? {
            anyhow::ensure!(
                meta.is_file(),
                "Backup expected a file at {}",
                src.display()
            );
            fs::copy(&src, stage_data.join(f))
                .with_context(|| format!("Backing up {}", src.display()))?;
            items.push(format!("data/{f}"));
        }
    }
    for d in DATA_DIRS_TO_COPY {
        let src = state.data_dir.join(d);
        if let Some(meta) = optional_metadata(&src)? {
            anyhow::ensure!(
                meta.is_dir(),
                "Backup expected a directory at {}",
                src.display()
            );
            copy_dir_filtered(&src, &stage_data.join(d), &[], false, BackupTree::Other)
                .with_context(|| format!("Backing up {}", src.display()))?;
            items.push(format!("data/{d}/"));
        }
    }

    let cfg = state.config.lock().read();
    let harness_home_str = cfg.harness_home;
    let god_name = cfg
        .extra
        .get("godName")
        .and_then(Value::as_str)
        .map(str::to_string);
    if let Some(ref home_raw) = harness_home_str {
        let home = expand_tilde(home_raw);
        fs::create_dir(&stage_home)?;
        for entry in
            fs::read_dir(&home).with_context(|| format!("Backing up {}", home.display()))?
        {
            let entry = entry?;
            let name = entry.file_name();
            let name_str = name.to_string_lossy();
            if HOME_RESTORE_EXCLUDED.contains(&name_str.as_ref()) {
                continue;
            }
            let src = entry.path();
            // A custom backup directory can be inside the workspace.
            if let Some((src, backup)) = fs::canonicalize(&src)
                .ok()
                .zip(fs::canonicalize(&bdir).ok())
            {
                if src == backup {
                    continue;
                }
                anyhow::ensure!(
                    !backup.starts_with(&src),
                    "Choose a backup folder outside {}",
                    src.display()
                );
            }
            let dest = stage_home.join(&name);
            let file_type = entry.file_type()?;
            if file_type.is_dir() {
                let tree = BackupTree::Home.child(&name_str);
                let exclude = if tree == BackupTree::Hive {
                    HIVE_EXCLUDED_ROOT_ENTRIES
                } else {
                    &[]
                };
                copy_dir_filtered(&src, &dest, exclude, true, tree)
                    .with_context(|| format!("Backing up {}", src.display()))?;
                items.push(format!("home/{name_str}/"));
            } else if file_type.is_file() {
                fs::copy(&src, &dest).with_context(|| format!("Backing up {}", src.display()))?;
                items.push(format!("home/{name_str}"));
            }
        }
    }

    crate::routes_backup_restore::validation::validate_records(&stage.0)?;
    let manifest = BackupManifest {
        version: 1,
        app: "duman-office".to_string(),
        created_at: chrono::Utc::now().to_rfc3339(),
        created_at_ms: now_ms(),
        harness_home: harness_home_str,
        god_name,
        items,
        core_sha256: Some(crate::routes_backup_restore::validation::core_hashes(&stage.0)?),
    };
    fs::write(
        stage.0.join("manifest.json"),
        serde_json::to_vec_pretty(&manifest)?,
    )?;

    let stamp = chrono::Utc::now().format("%Y%m%d-%H%M%S");
    let mut file_name = format!("duman-backup-{stamp}.tar.gz");
    if bdir.join(&file_name).exists() {
        let short = &uuid::Uuid::new_v4().to_string()[..6];
        file_name = format!("duman-backup-{stamp}-{short}.tar.gz");
    }
    let archive_stage = ScratchDir::new(&bdir, "archive")?;
    let tmp_archive = archive_stage.0.join(&file_name);
    let final_archive = bdir.join(&file_name);
    let out = Command::new(tar_bin())
        .arg("-czf")
        .arg(&tmp_archive)
        .arg("-C")
        .arg(&stage.0)
        .arg(".")
        .output()?;
    anyhow::ensure!(
        out.status.success(),
        "tar failed: {}",
        String::from_utf8_lossy(&out.stderr).trim()
    );
    let size_bytes = fs::metadata(&tmp_archive)?.len();
    fs::rename(&tmp_archive, &final_archive)?;
    Ok(Json(serde_json::json!({
        "ok": true,
        "stoppedAgents": stopped_count,
        "backup": BackupSummary { name: file_name, size_bytes, created_at_ms: manifest.created_at_ms, manifest: Some(manifest) },
    })))
}

pub(crate) fn optional_metadata(path: &Path) -> std::io::Result<Option<fs::Metadata>> {
    match fs::symlink_metadata(path) {
        Ok(meta) => Ok(Some(meta)),
        Err(err) if err.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(err) => Err(err),
    }
}

async fn backup_download(
    State(state): State<AppState>,
    AxumPath(name): AxumPath<String>,
) -> Result<Response, StatusCode> {
    if !is_safe_backup_name(&name) {
        return Err(StatusCode::BAD_REQUEST);
    }
    let path = backups_dir(&state).join(&name);
    let file = tokio::fs::File::open(&path).await.map_err(|_| StatusCode::NOT_FOUND)?;
    let len = file.metadata().await.map_err(|_| StatusCode::NOT_FOUND)?.len();
    Response::builder()
        .status(StatusCode::OK)
        .header(header::CONTENT_TYPE, "application/gzip")
        .header(
            header::CONTENT_DISPOSITION,
            format!("attachment; filename=\"{name}\""),
        )
        .header(header::CONTENT_LENGTH, len)
        .body(Body::from_stream(tokio_util::io::ReaderStream::new(file)))
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}

async fn backup_delete(
    State(state): State<AppState>,
    AxumPath(name): AxumPath<String>,
) -> Json<Value> {
    if !is_safe_backup_name(&name) {
        return Json(serde_json::json!({ "ok": false, "error": "invalid backup name" }));
    }
    let path = backups_dir(&state).join(&name);
    if !path.is_file() {
        return Json(serde_json::json!({ "ok": false, "error": "backup not found" }));
    }
    match fs::remove_file(&path) {
        Ok(()) => Json(serde_json::json!({ "ok": true })),
        Err(err) => Json(serde_json::json!({ "ok": false, "error": err.to_string() })),
    }
}

const UPLOAD_LIMIT: u64 = 190 * 1024 * 1024;

async fn upload_archive(
    State(state): State<AppState>, AxumPath(name): AxumPath<String>, body: Body,
) -> Result<Json<Value>, StatusCode> {
    use futures_util::StreamExt;
    use tokio::io::AsyncWriteExt;
    let bdir = backups_dir(&state);
    let stage = ScratchDir::new(&bdir, "upload").map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let tmp = stage.0.join("incoming");
    let mut file = tokio::fs::File::create_new(&tmp).await.map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    let mut stream = body.into_data_stream();
    let mut len = 0;
    while let Some(chunk) = tokio::time::timeout(std::time::Duration::from_secs(30), stream.next())
        .await.map_err(|_| StatusCode::REQUEST_TIMEOUT)? {
        let chunk = chunk.map_err(|_| StatusCode::BAD_REQUEST)?;
        len += chunk.len() as u64;
        if len > UPLOAD_LIMIT { return Err(StatusCode::PAYLOAD_TOO_LARGE); }
        file.write_all(&chunk).await.map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    }
    file.flush().await.map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    drop(file);
    Ok(run_blocking_json(move || {
        let _stage = stage;
        publish_import(&bdir, &tmp, Some(&name), len)
    }).await)
}

async fn backup_import(
    State(state): State<AppState>,
    Json(req): Json<ImportBackupReq>,
) -> Json<Value> {
    run_blocking_json(move || backup_import_inner(&state, req)).await
}

pub(crate) fn backup_import_inner(state: &AppState, req: ImportBackupReq) -> Json<Value> {
    let raw_b64 = req.data_base64.trim();
    let b64_payload = raw_b64
        .split_once("base64,")
        .map(|(_, after)| after)
        .unwrap_or(raw_b64);
    let bytes = match base64::engine::general_purpose::STANDARD.decode(b64_payload) {
        Ok(b) => b,
        Err(err) => {
            return Json(serde_json::json!({ "ok": false, "error": format!("invalid base64: {err}") }));
        }
    };
    let bdir = backups_dir(state);
    if let Err(err) = fs::create_dir_all(&bdir) {
        return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
    }
    if bytes.len() as u64 > UPLOAD_LIMIT { return backup_error("archive exceeds upload limit"); }
    let stage = match ScratchDir::new(&bdir, "import") {
        Ok(stage) => stage,
        Err(err) => return backup_error(err),
    };
    let tmp = stage.0.join("incoming");
    if let Err(err) = fs::write(&tmp, &bytes) { return backup_error(err); }
    publish_import(&bdir, &tmp, req.name.as_deref(), bytes.len() as u64)
}

fn publish_import(bdir: &Path, tmp: &Path, original: Option<&str>, size_bytes: u64) -> Json<Value> {
    let manifest = match crate::routes_backup_restore::validation::inspect(tmp) {
        Ok(manifest) => manifest,
        Err(err) => return backup_error(err),
    };
    let mut name = sanitize_backup_filename(original);
    if bdir.join(&name).exists() {
        let stem = name.trim_end_matches(".tar.gz");
        let short = &uuid::Uuid::new_v4().to_string()[..6];
        name = format!("{stem}-{short}.tar.gz");
    }
    let dest = bdir.join(&name);
    if let Err(err) = fs::hard_link(tmp, &dest) {
        // Some removable backup volumes do not support hard links.
        if err.kind() != std::io::ErrorKind::Unsupported || dest.exists() {
            return backup_error(err);
        }
        if let Err(err) = fs::rename(tmp, &dest) { return backup_error(err); }
    }
    Json(serde_json::json!({
        "ok": true,
        "backup": BackupSummary {
            name,
            size_bytes,
            created_at_ms: manifest.created_at_ms,
            manifest: Some(manifest),
        }
    }))
}

pub fn backup_router() -> Router<AppState> {
    Router::new()
        .merge(crate::routes_backup_restore::backup_restore_router())
        .route("/api/v1/backups/status", get(backup_status))
        .route("/api/v1/backups/set-dir", post(backup_set_dir))
        .route("/api/v1/backups/create", post(backup_create))
        .route(
            "/api/v1/backups/import",
            post(backup_import).layer(DefaultBodyLimit::max(256 * 1024 * 1024)),
        )
        .route("/api/v1/backups/upload/{name}", post(upload_archive))
        .route(
            "/api/v1/backups/{name}",
            axum::routing::delete(backup_delete),
        )
        .route("/api/v1/backups/{name}/download", get(backup_download))
}

#[cfg(test)]
#[path = "routes_backup_tests.rs"]
mod tests;
