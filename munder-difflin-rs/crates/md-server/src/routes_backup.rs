//! Curated Backup Management (create, list, download, import, inspect, delete,
//! dirty-folder check & clean restore with safe agent/system shutdown).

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
use md_core::config::{ConfigStore, expand_tilde};
use md_db::PersistStore;
use md_hive::{
    manager::HiveManager,
    roster::{RosterSnapshot, RosterStore},
    switch_clear::{AskedCompact, CodexSizeClear, SwitchClear},
    wake_filing::WakeFiling,
};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;
use std::sync::atomic::Ordering;

const DATA_FILES_TO_COPY: &[&str] = &[
    "config.json",
    "harness.db",
    "integrations.json",
    "webhook-endpoints.json",
    "trigger-history.json",
    "workers-history.json",
];

const DATA_DIRS_TO_COPY: &[&str] = &[
    "knowledge",
    "agent-templates",
    "office-themes",
    "code-themes",
];

const DATA_CLEAN_PATHS: &[&str] = &[
    "config.json",
    "harness.db",
    "harness.db-wal",
    "harness.db-shm",
    "integrations.json",
    "webhook-endpoints.json",
    "trigger-history.json",
    "workers-history.json",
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

const HOME_RESTORE_EXCLUDED: &[&str] =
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

fn now_ms() -> u64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0)
}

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

fn backups_dir_with_flag(state: &AppState) -> (PathBuf, bool) {
    let custom = {
        let mut store = state.config.lock().unwrap();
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

fn backups_dir(state: &AppState) -> PathBuf {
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

fn is_safe_backup_name(name: &str) -> bool {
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

fn inspect_dir_dirty(dir: &Path) -> DirtyReport {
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
enum BackupTree {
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

fn copy_dir_filtered(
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

pub(crate) struct ScratchDir(pub(crate) PathBuf, bool);

impl ScratchDir {
    pub(crate) fn new(parent: &Path, purpose: &str) -> std::io::Result<Self> {
        fs::create_dir_all(parent)?;
        let path = parent.join(format!(".md-{purpose}-{}", uuid::Uuid::new_v4()));
        fs::create_dir(&path)?;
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

fn backup_error(error: impl std::fmt::Display) -> Json<Value> {
    Json(serde_json::json!({ "ok": false, "error": format!("{error:#}") }))
}

#[derive(Deserialize, Serialize)]
struct RestoreSwap {
    live: PathBuf,
    saved: PathBuf,
    incoming: Option<PathBuf>,
    had_previous: bool,
}

impl RestoreSwap {
    fn new(live: PathBuf, saved: PathBuf, candidate: PathBuf) -> std::io::Result<Self> {
        let had_previous = optional_metadata(&live)?.is_some();
        let incoming = optional_metadata(&candidate)?.map(|_| candidate);
        Ok(Self {
            live,
            saved,
            incoming,
            had_previous,
        })
    }

    fn install(&self) -> std::io::Result<()> {
        if self.had_previous {
            fs::rename(&self.live, &self.saved)?;
        }
        if let Some(ref incoming) = self.incoming {
            fs::rename(incoming, &self.live)?;
        }
        Ok(())
    }

    fn rollback(&self) -> std::io::Result<()> {
        let has_saved = optional_metadata(&self.saved)?.is_some();
        if self.had_previous && !has_saved {
            return Ok(());
        }
        if let Some(meta) = optional_metadata(&self.live)? {
            if let Some(incoming) = self.incoming.as_ref().filter(|path| !path.exists()) {
                fs::rename(&self.live, incoming)?;
            } else if has_saved
                || self
                    .live
                    .file_name()
                    .is_some_and(|name| name == "harness.db-wal" || name == "harness.db-shm")
            {
                if meta.is_dir() {
                    fs::remove_dir_all(&self.live)?;
                } else {
                    fs::remove_file(&self.live)?;
                }
            }
        }
        if has_saved {
            fs::rename(&self.saved, &self.live)?;
        }
        Ok(())
    }
}

#[derive(Deserialize, Serialize)]
struct RestoreJournal {
    data_stage: PathBuf,
    home_stage: Option<PathBuf>,
    swaps: Vec<RestoreSwap>,
}

impl RestoreJournal {
    fn path(data_dir: &Path) -> PathBuf {
        data_dir.join(".md-restore-journal.json")
    }

    fn write(&self, data_dir: &Path) -> anyhow::Result<()> {
        use std::io::Write;
        let path = Self::path(data_dir);
        let candidate = self.data_stage.join("journal.json");
        let mut file = fs::File::create(&candidate)?;
        file.write_all(&serde_json::to_vec(self)?)?;
        file.sync_all()?;
        anyhow::ensure!(!path.exists(), "an earlier restore needs recovery");
        fs::rename(candidate, path)?;
        Ok(())
    }

    fn rollback(&self) -> anyhow::Result<()> {
        let mut failures = Vec::new();
        for swap in self.swaps.iter().rev() {
            if let Err(err) = swap.rollback() {
                failures.push(format!("{}: {err}", swap.live.display()));
            }
        }
        anyhow::ensure!(
            failures.is_empty(),
            "could not roll back {}",
            failures.join(", ")
        );
        Ok(())
    }
}

pub(crate) fn recover_pending_restore(data_dir: &Path) -> anyhow::Result<()> {
    let path = RestoreJournal::path(data_dir);
    let Some(raw) = optional_json(&path)? else {
        return Ok(());
    };
    let journal: RestoreJournal = serde_json::from_value(raw)?;
    journal
        .rollback()
        .with_context(|| format!("restore recovery journal kept at {}", path.display()))?;
    fs::remove_file(path)?;
    for stage in std::iter::once(&journal.data_stage).chain(journal.home_stage.as_ref()) {
        if let Err(err) = fs::remove_dir_all(stage) {
            tracing::warn!(path = %stage.display(), %err, "could not clean recovered restore staging");
        }
    }
    tracing::info!("rolled back an interrupted restore");
    Ok(())
}

fn verify_tar_safe(archive: &Path) -> Result<(), String> {
    let verbose = Command::new(tar_bin())
        .arg("-tvzf")
        .arg(archive)
        .output()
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
        if trimmed.starts_with('l') || trimmed.starts_with('h') {
            return Err("archive contains disallowed symlinks or hardlinks".to_string());
        }
    }

    let list = Command::new(tar_bin())
        .arg("-tzf")
        .arg(archive)
        .output()
        .map_err(|e| format!("tar list failed: {e}"))?;
    if !list.status.success() {
        let err = String::from_utf8_lossy(&list.stderr);
        return Err(format!("invalid tar.gz archive: {}", err.trim()));
    }
    let mut saw_manifest = false;
    for line in String::from_utf8_lossy(&list.stdout).lines() {
        let raw = line.trim_end_matches('\r');
        if raw.is_empty() {
            continue;
        }
        let norm = raw.strip_prefix("./").unwrap_or(raw);
        if norm.starts_with('/') || norm.split('/').any(|seg| seg == "..") {
            return Err(format!("archive contains unsafe path: {raw}"));
        }
        if norm == "manifest.json" {
            saw_manifest = true;
        }
    }
    if !saw_manifest {
        return Err("archive missing manifest.json".to_string());
    }
    Ok(())
}

fn read_manifest_from_archive(archive: &Path) -> Option<BackupManifest> {
    for member in ["manifest.json", "./manifest.json"] {
        let out = Command::new(tar_bin())
            .arg("-xOzf")
            .arg(archive)
            .arg(member)
            .output()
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

fn stop_all_runtime(state: &AppState) -> usize {
    let ptys = state.pty.list();
    let live_workers = {
        let mut workers = state.workers.lock().unwrap();
        let count = workers.len();
        workers.clear();
        count
    };
    *state.hire_inflight.lock().unwrap() = None;
    state.codex_waiting.lock().unwrap().clear();
    state.pty.kill_all();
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

async fn backup_status(State(state): State<AppState>) -> Json<Value> {
    let (bdir, is_custom) = backups_dir_with_flag(&state);
    let default_dir = default_backups_dir(&state);
    let dir_check = check_dir_writable(&bdir, is_custom);
    let ptys = state.pty.list();
    let workers = state.workers.lock().unwrap().clone();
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
    let raw = req.path.as_deref().map(str::trim).unwrap_or("");
    let (candidate, is_custom, stored_val) = if raw.is_empty() {
        (default_backups_dir(&state), false, Value::Null)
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
        let mut store = state.config.lock().unwrap();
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
    let running_count = ptys.len().max(state.workers.lock().unwrap().len());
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

    state.db.lock().unwrap().checkpoint_truncate()?;
    let stage = ScratchDir::new(&std::env::temp_dir(), "backup")?;
    let stage_data = stage.0.join("data");
    let stage_home = stage.0.join("home");
    fs::create_dir(&stage_data)?;
    let mut items = Vec::new();
    for f in DATA_FILES_TO_COPY {
        let src = state.data_dir.join(f);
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

    let cfg = state.config.lock().unwrap().read();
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

    let manifest = BackupManifest {
        version: 1,
        app: "duman-office".to_string(),
        created_at: chrono::Utc::now().to_rfc3339(),
        created_at_ms: now_ms(),
        harness_home: harness_home_str,
        god_name,
        items,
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

fn optional_metadata(path: &Path) -> std::io::Result<Option<fs::Metadata>> {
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
    let bytes = fs::read(&path).map_err(|_| StatusCode::NOT_FOUND)?;
    Response::builder()
        .status(StatusCode::OK)
        .header(header::CONTENT_TYPE, "application/gzip")
        .header(
            header::CONTENT_DISPOSITION,
            format!("attachment; filename=\"{name}\""),
        )
        .body(Body::from(bytes))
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

async fn backup_import(
    State(state): State<AppState>,
    Json(req): Json<ImportBackupReq>,
) -> Json<Value> {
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
    let bdir = backups_dir(&state);
    if let Err(err) = fs::create_dir_all(&bdir) {
        return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
    }
    let mut name = sanitize_backup_filename(req.name.as_deref());
    if bdir.join(&name).exists() {
        let stem = name.trim_end_matches(".tar.gz");
        let short = &uuid::Uuid::new_v4().to_string()[..6];
        name = format!("{stem}-{short}.tar.gz");
    }
    let tmp = bdir.join(format!(".tmp-import-{}", uuid::Uuid::new_v4()));
    if let Err(err) = fs::write(&tmp, &bytes) {
        return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
    }
    if let Err(err) = verify_tar_safe(&tmp) {
        let _ = fs::remove_file(&tmp);
        return Json(serde_json::json!({ "ok": false, "error": err }));
    }
    let dest = bdir.join(&name);
    if let Err(err) = fs::rename(&tmp, &dest) {
        let _ = fs::remove_file(&tmp);
        return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
    }
    let manifest = read_manifest_from_archive(&dest);
    let created_at_ms = manifest
        .as_ref()
        .map(|m| m.created_at_ms)
        .unwrap_or_else(now_ms);
    Json(serde_json::json!({
        "ok": true,
        "backup": BackupSummary {
            name,
            size_bytes: bytes.len() as u64,
            created_at_ms,
            manifest,
        }
    }))
}

fn resolve_restore_target(
    state: &AppState,
    req_target: Option<&str>,
    manifest: Option<&BackupManifest>,
) -> Option<PathBuf> {
    if let Some(raw) = req_target.map(str::trim).filter(|s| !s.is_empty()) {
        return Some(expand_tilde(raw));
    }
    if let Some(h) = state.harness_home() {
        return Some(h);
    }
    manifest
        .and_then(|m| m.harness_home.as_deref())
        .map(|home| {
            let path = expand_tilde(home);
            if state.mounted_floor_path(&path).is_ok() {
                path
            } else {
                state
                    .mounted_home
                    .as_ref()
                    .map_or(path, |root| root.join("workspace"))
            }
        })
}

fn validate_restore_target(state: &AppState, target: &Path) -> Result<(), String> {
    state.mounted_floor_path(target)?;
    if !target.is_absolute() || target.parent().is_none() {
        return Err("Choose a dedicated workspace folder, not filesystem root.".to_string());
    }
    if target
        .components()
        .any(|c| matches!(c, std::path::Component::ParentDir))
    {
        return Err("Workspace path cannot contain '..' segments.".to_string());
    }
    fn real_path(path: &Path) -> PathBuf {
        path.ancestors()
            .find_map(|ancestor| {
                let canonical = fs::canonicalize(ancestor).ok()?;
                Some(canonical.join(path.strip_prefix(ancestor).ok()?))
            })
            .unwrap_or_else(|| path.to_path_buf())
    }
    let canonical = real_path(target);
    if canonical.parent().is_none() {
        return Err("Choose a dedicated workspace folder, not filesystem root.".to_string());
    }
    let blocked_roots = [
        "/Users",
        "/home",
        "/Applications",
        "/System",
        "/Library",
        "/etc",
        "/usr",
        "/bin",
        "/sbin",
        "/var",
        "/tmp",
        "/private",
        "/opt",
    ];
    if blocked_roots.iter().any(|r| canonical == Path::new(r)) {
        return Err("Choose a dedicated workspace folder, not a system directory.".to_string());
    }
    if let Some(home) = dirs::home_dir()
        && real_path(&home).starts_with(&canonical)
    {
        return Err(
            "Choose a workspace folder inside your home directory, not the home directory itself."
                .to_string(),
        );
    }
    let data_dir = real_path(&state.data_dir);
    if data_dir.starts_with(&canonical)
        || DATA_CLEAN_PATHS.iter().any(|name| canonical.starts_with(data_dir.join(name)))
    {
        return Err("Destination folder cannot overlap with app data.".to_string());
    }
    let bdir = real_path(&backups_dir(state));
    if bdir.starts_with(&canonical) || canonical.starts_with(&bdir) {
        return Err(
            "Destination folder cannot overlap with the active backups directory.".to_string(),
        );
    }
    if let Ok(meta) = fs::symlink_metadata(target)
        && !meta.is_dir()
    {
        return Err("Destination path exists and is not a directory.".to_string());
    }
    Ok(())
}

fn rewrite_path_in_value(val: &mut Value, old_prefixes: &[String], new_prefix: &str) {
    match val {
        Value::String(s) => {
            for old in old_prefixes {
                if old.is_empty() || old == new_prefix {
                    continue;
                }
                if s == old {
                    *s = new_prefix.to_string();
                    break;
                }
                if let Some(rest) = s
                    .strip_prefix(old)
                    .filter(|r| r.starts_with('/') || r.starts_with('\\'))
                {
                    *s = format!("{new_prefix}{rest}");
                    break;
                }
            }
        }
        Value::Array(arr) => {
            for item in arr {
                rewrite_path_in_value(item, old_prefixes, new_prefix);
            }
        }
        Value::Object(map) => {
            for (_, v) in map.iter_mut() {
                rewrite_path_in_value(v, old_prefixes, new_prefix);
            }
        }
        _ => {}
    }
}

fn is_ephemeral_temp_entry(val: &Value, home_dir: &Path) -> bool {
    let Some(obj) = val.as_object() else {
        return false;
    };
    let id = obj.get("id").and_then(|v| v.as_str()).unwrap_or("");
    let desc = obj.get("description").and_then(|v| v.as_str()).unwrap_or("");
    let is_temp = obj.get("isTemp").and_then(|v| v.as_bool()) == Some(true);
    let in_worktrees = obj
        .get("cwd")
        .and_then(|v| v.as_str())
        .map(|s| expand_tilde(s).starts_with(home_dir.join("worktrees")))
        .unwrap_or(false);
    id.starts_with("worker-") || is_temp || desc == "temp" || in_worktrees
}

fn restore_old_prefixes(old: Option<&str>, new_home: &Path) -> Vec<String> {
    let new = new_home.to_string_lossy();
    let Some(old) = old
        .map(|raw| raw.trim().trim_end_matches(&['/', '\\'][..]))
        .filter(|s| !s.is_empty())
    else {
        return Vec::new();
    };
    let expanded = expand_tilde(old).to_string_lossy().into_owned();
    let mut prefixes = Vec::new();
    for candidate in [old.to_string(), expanded] {
        if candidate != new && !prefixes.contains(&candidate) {
            prefixes.push(candidate);
        }
    }
    prefixes
}

fn optional_json(path: &Path) -> anyhow::Result<Option<Value>> {
    match fs::read(path) {
        Ok(raw) => {
            Ok(Some(serde_json::from_slice(&raw).with_context(|| {
                format!("invalid JSON in {}", path.display())
            })?))
        }
        Err(err) if err.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(err) => Err(err).with_context(|| format!("could not read {}", path.display())),
    }
}

fn prepare_restored_workspace(
    staged: &Path,
    home: &Path,
    old_home: Option<&str>,
) -> anyhow::Result<()> {
    let prefixes = restore_old_prefixes(old_home, home);
    let new_prefix = home.to_string_lossy();
    let roster_path = staged.join("roster.json");
    if let Some(mut doc) = optional_json(&roster_path)? {
        let roster = doc
            .as_object_mut()
            .context("backed-up roster must be an object")?;
        // Older releases omitted empty roster lists.
        for list in ["agents", "archived", "restorable"] {
            roster
                .entry(list)
                .or_insert_with(|| Value::Array(Vec::new()));
        }
        serde_json::from_value::<RosterSnapshot>(doc.clone())
            .context("invalid backed-up roster")?;
        rewrite_path_in_value(&mut doc, &prefixes, &new_prefix);
        let mut removed_ids = Vec::new();
        for key in ["agents", "restorable"] {
            if let Some(arr) = doc.get_mut(key).and_then(Value::as_array_mut) {
                arr.retain(|item| {
                    let remove = is_ephemeral_temp_entry(item, home);
                    if remove && let Some(id) = item["id"].as_str() {
                        removed_ids.push(id.to_string());
                    }
                    !remove
                });
            }
        }
        if let Some(queues) = doc.get_mut("queues").and_then(Value::as_object_mut) {
            for id in &removed_ids {
                queues.remove(id);
            }
        }
        if let Some(agents) = doc["agents"].as_array() {
            for item in agents {
                if item["archived"].as_bool() == Some(true) {
                    continue;
                }
                if let Some(cwd) = item["cwd"].as_str() {
                    let cwd = expand_tilde(cwd);
                    if let Ok(rel) = cwd.strip_prefix(home)
                        && rel
                            .components()
                            .all(|part| matches!(part, std::path::Component::Normal(_)))
                        && !rel.starts_with("worktrees")
                    {
                        fs::create_dir_all(staged.join(rel))?;
                    }
                }
            }
        }
        fs::write(&roster_path, serde_json::to_vec_pretty(&doc)?)?;
    }

    let registry = staged.join("hive/registry.json");
    if let Some(mut doc) = optional_json(&registry)? {
        use md_core::damaged::{JsonShape, shape_problem};
        if let Some(problem) = shape_problem(&doc, JsonShape::Registry) {
            anyhow::bail!("invalid backed-up registry: {problem}");
        }
        rewrite_path_in_value(&mut doc, &prefixes, &new_prefix);
        if let Some(agents) = doc.get_mut("agents").and_then(Value::as_object_mut) {
            for info in agents.values_mut() {
                if is_ephemeral_temp_entry(info, home) {
                    info["archived"] = Value::Bool(true);
                    info["stopped"] = Value::Bool(true);
                }
            }
        }
        fs::write(&registry, serde_json::to_vec_pretty(&doc)?)?;
    }
    let agents = staged.join("hive/agents");
    if !prefixes.is_empty() && agents.is_dir() {
        for entry in fs::read_dir(agents)? {
            let identity = entry?.path().join("identity.md");
            if !identity.is_file() {
                continue;
            }
            let mut text = fs::read_to_string(&identity)?;
            for old in &prefixes {
                text = text.replace(old, &new_prefix);
            }
            fs::write(identity, text)?;
        }
    }
    let projects = staged.join("hive/projects");
    if projects.is_dir() {
        for entry in fs::read_dir(projects)? {
            let path = entry?.path();
            if path.join(".git/worktrees").is_dir() {
                let _ = Command::new("git")
                    .arg("-C")
                    .arg(path)
                    .args(["worktree", "prune"])
                    .output();
            }
        }
    }
    Ok(())
}

fn relocate_json_paths(
    path: &Path,
    old_prefixes: &[String],
    new_prefix: &str,
) -> anyhow::Result<()> {
    if !old_prefixes.is_empty()
        && let Some(mut doc) = optional_json(path)?
    {
        rewrite_path_in_value(&mut doc, old_prefixes, new_prefix);
        fs::write(path, serde_json::to_vec_pretty(&doc)?)?;
    }
    Ok(())
}

async fn backup_inspect(
    State(state): State<AppState>,
    Json(req): Json<InspectBackupReq>,
) -> Json<Value> {
    if !is_safe_backup_name(&req.name) {
        return Json(serde_json::json!({ "ok": false, "error": "invalid backup name" }));
    }
    let archive = backups_dir(&state).join(&req.name);
    if !archive.is_file() {
        return Json(serde_json::json!({ "ok": false, "error": "backup not found" }));
    }
    if let Err(err) = verify_tar_safe(&archive) {
        return Json(serde_json::json!({ "ok": false, "error": err }));
    }
    let manifest = read_manifest_from_archive(&archive);
    let target = resolve_restore_target(&state, req.target_home.as_deref(), manifest.as_ref());
    if let Some(ref p) = target
        && let Err(err) = validate_restore_target(&state, p)
    {
        return Json(serde_json::json!({ "ok": false, "error": err }));
    }
    let target_dirty = target
        .as_deref()
        .map(inspect_dir_dirty)
        .unwrap_or(DirtyReport {
            dirty: false,
            entries: Vec::new(),
            total_count: 0,
        });
    let running_count = state
        .pty
        .list()
        .len()
        .max(state.workers.lock().unwrap().len());
    Json(serde_json::json!({
        "ok": true,
        "manifest": manifest,
        "targetHome": target.map(|p| p.to_string_lossy().into_owned()),
        "targetDirty": target_dirty,
        "runningCount": running_count,
    }))
}

async fn backup_restore(
    State(state): State<AppState>,
    Json(req): Json<RestoreBackupReq>,
) -> Json<Value> {
    let guard = state.maintenance.clone().write_owned().await;
    match tokio::task::spawn_blocking(move || backup_restore_inner(&state, req, guard)).await {
        Ok(reply) => reply.unwrap_or_else(backup_error),
        Err(err) => backup_error(err),
    }
}

fn backup_restore_inner(
    state: &AppState,
    req: RestoreBackupReq,
    guard: tokio::sync::OwnedRwLockWriteGuard<()>,
) -> anyhow::Result<Json<Value>> {
    anyhow::ensure!(is_safe_backup_name(&req.name), "invalid backup name");
    let archive = backups_dir(state).join(&req.name);
    anyhow::ensure!(archive.is_file(), "backup not found");
    verify_tar_safe(&archive).map_err(anyhow::Error::msg)?;
    let manifest = read_manifest_from_archive(&archive).context("invalid backup manifest")?;
    anyhow::ensure!(
        manifest.version == 1,
        "unsupported backup version {}",
        manifest.version
    );
    let target = resolve_restore_target(state, req.target_home.as_deref(), Some(&manifest));
    if let Some(ref path) = target {
        validate_restore_target(state, path).map_err(anyhow::Error::msg)?;
    }
    let running_count = state
        .pty
        .list()
        .len()
        .max(state.workers.lock().unwrap().len());
    let target_dirty = target
        .as_deref()
        .map(inspect_dir_dirty)
        .unwrap_or(DirtyReport {
            dirty: false,
            entries: Vec::new(),
            total_count: 0,
        });
    if (running_count > 0 || target_dirty.dirty) && !req.clean_dirty {
        return Ok(Json(serde_json::json!({
            "ok": false,
            "needsClean": true,
            "runningCount": running_count,
            "targetHome": target.map(|p| p.to_string_lossy().into_owned()),
            "targetDirty": target_dirty,
        })));
    }

    let stage = ScratchDir::new(&std::env::temp_dir(), "restore-extract")?;
    let out = Command::new(tar_bin())
        .arg("-xzf")
        .arg(&archive)
        .arg("-C")
        .arg(&stage.0)
        .output()?;
    anyhow::ensure!(
        out.status.success(),
        "tar extract failed: {}",
        String::from_utf8_lossy(&out.stderr).trim()
    );
    for item in &manifest.items {
        let entry = Path::new(item);
        anyhow::ensure!(
            entry
                .components()
                .all(|part| matches!(part, std::path::Component::Normal(_)))
                && (entry.starts_with("home") || entry.starts_with("data"))
                && stage.0.join(entry).exists(),
            "missing or invalid backup item {item}",
        );
    }

    // Prepare candidates beside their live locations, so installing them uses
    // same-volume renames even when the archive is on an external drive.
    let mut data_swap = ScratchDir::new(&state.data_dir, "restore-data")?;
    let next_data = data_swap.0.join("next");
    let old_data = data_swap.0.join("previous");
    fs::create_dir(&next_data)?;
    fs::create_dir(&old_data)?;
    for file in DATA_FILES_TO_COPY {
        let src = stage.0.join("data").join(file);
        if let Some(meta) = optional_metadata(&src)? {
            anyhow::ensure!(meta.is_file(), "invalid backup data file {file}");
            fs::copy(src, next_data.join(file))?;
        }
    }
    for dir in DATA_DIRS_TO_COPY {
        let src = stage.0.join("data").join(dir);
        if let Some(meta) = optional_metadata(&src)? {
            anyhow::ensure!(meta.is_dir(), "invalid backup data directory {dir}");
            copy_dir_filtered(&src, &next_data.join(dir), &[], false, BackupTree::Other)?;
        }
    }

    let archived_home = stage.0.join("home");
    let mut home_swap = if let Some(ref home) = target {
        if archived_home.is_dir() {
            let scratch = ScratchDir::new(
                home.parent().context("workspace has no parent")?,
                "restore-home",
            )?;
            let next_home = scratch.0.join("next");
            copy_dir_filtered(
                &archived_home,
                &next_home,
                HOME_RESTORE_EXCLUDED,
                true,
                BackupTree::Home,
            )?;
            prepare_restored_workspace(&next_home, home, manifest.harness_home.as_deref())?;
            Some(scratch)
        } else {
            anyhow::ensure!(
                manifest.harness_home.is_none(),
                "backup is missing workspace data"
            );
            None
        }
    } else {
        anyhow::ensure!(
            !archived_home.is_dir(),
            "choose a destination for the backed-up workspace"
        );
        None
    };

    let preserved_backup_dir = backups_dir_with_flag(state);
    let config_path = next_data.join("config.json");
    if let Some(raw) = optional_json(&config_path)? {
        serde_json::from_value::<md_core::config::HarnessConfig>(raw)
            .context("invalid backed-up config")?;
    }
    if let Some(ref home) = target {
        let prefixes = restore_old_prefixes(manifest.harness_home.as_deref(), home);
        relocate_json_paths(&config_path, &prefixes, &home.to_string_lossy())?;
    }
    let mut config_patch = serde_json::json!({
        "backupDir": preserved_backup_dir.1.then(|| preserved_backup_dir.0.to_string_lossy().into_owned()),
    });
    if let Some(ref home) = target {
        config_patch["harnessHome"] = serde_json::json!(home);
        config_patch["onboardingComplete"] = Value::Bool(true);
    }
    let restored_cfg = ConfigStore::new(&next_data).update(config_patch)?;

    anyhow::ensure!(
        !manifest.items.is_empty(),
        "backup manifest contains no files to restore",
    );
    let staged_db = next_data.join("harness.db");
    if staged_db.is_file() {
        let db = rusqlite::Connection::open_with_flags(
            &staged_db,
            rusqlite::OpenFlags::SQLITE_OPEN_READ_ONLY,
        )
        .context("could not open backed-up SQLite database")?;
        let check: String = db
            .query_row("PRAGMA quick_check", [], |row| row.get(0))
            .context("could not validate backed-up SQLite database")?;
        anyhow::ensure!(
            check == "ok",
            "backed-up SQLite database failed validation: {check}"
        );
    }
    // Also validate the schema and migrations used by the running app.
    drop(PersistStore::open(&staged_db).context("could not load backed-up SQLite database")?);

    let temporary_db = PersistStore::open_in_memory()?;
    stop_all_runtime(state);
    let mut live_db = state.db.lock().unwrap();
    *live_db = temporary_db;
    let install = (|| -> anyhow::Result<PersistStore> {
        let mut swaps = Vec::new();
        for name in DATA_CLEAN_PATHS {
            swaps.push(RestoreSwap::new(
                state.data_dir.join(name),
                old_data.join(name),
                next_data.join(name),
            )?);
        }
        if let (Some(home), Some(scratch)) = (&target, &home_swap) {
            swaps.push(RestoreSwap::new(
                home.clone(),
                scratch.0.join("previous"),
                scratch.0.join("next"),
            )?);
        }
        let journal = RestoreJournal {
            data_stage: data_swap.0.clone(),
            home_stage: home_swap.as_ref().map(|scratch| scratch.0.clone()),
            swaps,
        };
        journal.write(&state.data_dir)?;
        data_swap.1 = true;
        if let Some(scratch) = home_swap.as_mut() {
            scratch.1 = true;
        }
        let result = (|| -> anyhow::Result<PersistStore> {
            for swap in &journal.swaps {
                swap.install()
                    .with_context(|| format!("could not install {}", swap.live.display()))?;
            }
            let restored = PersistStore::open(state.data_dir.join("harness.db"))
                .context("could not reopen restored SQLite database")?;
            fs::remove_file(RestoreJournal::path(&state.data_dir))?;
            Ok(restored)
        })();
        if let Err(ref err) = result {
            journal.rollback().with_context(|| {
                format!(
                    "restore failed: {err:#}. Recovery journal kept at {}",
                    RestoreJournal::path(&state.data_dir).display()
                )
            })?;
            fs::remove_file(RestoreJournal::path(&state.data_dir))?;
        }
        data_swap.1 = false;
        if let Some(scratch) = home_swap.as_mut() {
            scratch.1 = false;
        }
        result
    })();
    match install {
        Ok(reopened) => *live_db = reopened,
        Err(err) => {
            if !RestoreJournal::path(&state.data_dir).exists() {
                *live_db =
                    PersistStore::open(state.data_dir.join("harness.db")).with_context(|| {
                        format!("restore failed: {err:#}. Could not reopen previous database")
                    })?;
            }
            return Err(err);
        }
    }
    drop(live_db);

    state.workers_history.lock().unwrap().clear();
    state.ended_agents.lock().unwrap().clear();
    state.integrations_activity.lock().unwrap().clear();
    state.control.lock().unwrap().clear_all();
    state.breaker.lock().unwrap().clear_all();
    state.hooks.clear_all();
    *state.wake_filing.lock().unwrap() = WakeFiling::new();
    *state.switch_clear.lock().unwrap() = SwitchClear::new();
    *state.codex_size.lock().unwrap() = CodexSizeClear::new();
    *state.asked_compact.lock().unwrap() = AskedCompact::new();
    state.hire_runner_ready.store(false, Ordering::Relaxed);
    {
        let mut ide = state.ide.lock().unwrap();
        ide.unsaved_count = 0;
        ide.open_files.clear();
    }
    *state.config.lock().unwrap() = ConfigStore::new(&state.data_dir);
    *state.webhooks.lock().unwrap() =
        md_integrations::webhooks::WebhookRegistry::open(Some(&state.data_dir));
    *state.broker.lock().unwrap() =
        md_integrations::secrets::IntegrationBroker::open(&state.data_dir);
    let workers_hist: Vec<Value> = fs::read_to_string(state.data_dir.join("workers-history.json"))
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default();
    *state.workers_history.lock().unwrap() = workers_hist;

    state.sync_config_runtime(&restored_cfg);
    *state.roster.lock().unwrap() = RosterStore::new();
    *state.hive.lock().unwrap() = HiveManager::new(None);
    state.sync_hive_home();
    if let Some(snap) = state
        .harness_home()
        .and_then(|h| state.roster.lock().unwrap().read(Some(&h)))
    {
        let _ = state
            .hive
            .lock()
            .unwrap()
            .sync_roster(&snap.agents, &snap.archived);
        crate::hive_bootstrap::sync_fleet_json(state);
    }

    let epoch = state.reset_epoch.fetch_add(1, Ordering::SeqCst) + 1;
    if let Ok(val) = serde_json::to_value(&restored_cfg) {
        state.emit("config:changed", val);
    }
    drop(guard);
    state.emit(
        "app:reset",
        serde_json::json!({ "epoch": epoch, "restored": true }),
    );

    Ok(Json(serde_json::json!({
        "ok": true,
        "epoch": epoch,
        "targetHome": target.map(|p| p.to_string_lossy().into_owned()),
    })))
}

pub fn backup_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/backups/status", get(backup_status))
        .route("/api/v1/backups/set-dir", post(backup_set_dir))
        .route("/api/v1/backups/create", post(backup_create))
        .route(
            "/api/v1/backups/import",
            post(backup_import).layer(DefaultBodyLimit::max(1024 * 1024 * 1024)),
        )
        .route("/api/v1/backups/inspect", post(backup_inspect))
        .route("/api/v1/backups/restore", post(backup_restore))
        .route(
            "/api/v1/backups/{name}",
            axum::routing::delete(backup_delete),
        )
        .route("/api/v1/backups/{name}/download", get(backup_download))
}

#[cfg(test)]
mod tests {
    use super::{
        BackupTree, RestoreJournal, RestoreSwap, copy_dir_filtered, recover_pending_restore,
    };
    use std::fs;

    #[test]
    fn recovers_an_interrupted_restore_on_startup() {
        let root =
            std::env::temp_dir().join(format!("md-restore-recovery-{}", uuid::Uuid::new_v4()));
        let data = root.join("data");
        let stage = data.join(".md-restore-data-test");
        let workspace = root.join("workspace");
        let home_stage = root.join(".md-restore-home-test");
        fs::create_dir_all(stage.join("previous")).unwrap();
        fs::create_dir_all(stage.join("next")).unwrap();
        fs::create_dir_all(&workspace).unwrap();
        fs::create_dir_all(home_stage.join("next")).unwrap();
        fs::write(data.join("config.json"), "old config").unwrap();
        fs::write(stage.join("next/config.json"), "new config").unwrap();
        fs::write(workspace.join("item.txt"), "old workspace").unwrap();
        fs::write(home_stage.join("next/item.txt"), "new workspace").unwrap();

        let journal = RestoreJournal {
            data_stage: stage.clone(),
            home_stage: Some(home_stage.clone()),
            swaps: vec![
                RestoreSwap::new(
                    data.join("config.json"),
                    stage.join("previous/config.json"),
                    stage.join("next/config.json"),
                )
                .unwrap(),
                RestoreSwap::new(
                    workspace.clone(),
                    home_stage.join("previous"),
                    home_stage.join("next"),
                )
                .unwrap(),
            ],
        };
        journal.write(&data).unwrap();
        journal.swaps[0].install().unwrap();
        // Simulate a process exit after stashing the workspace, before installing it.
        fs::rename(&workspace, home_stage.join("previous")).unwrap();
        recover_pending_restore(&data).unwrap();

        assert_eq!(
            fs::read_to_string(data.join("config.json")).unwrap(),
            "old config"
        );
        assert_eq!(
            fs::read_to_string(workspace.join("item.txt")).unwrap(),
            "old workspace"
        );
        assert!(!RestoreJournal::path(&data).exists());
        assert!(!stage.exists());
        assert!(!home_stage.exists());
        fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn copy_dir_filtered_skips_codex_runtime_bloat_but_keeps_project_files() {
        let root = std::env::temp_dir().join(format!("md-backup-filter-{}", uuid::Uuid::new_v4()));
        let hive = root.join("hive");
        let codex_home = hive.join("agents/designer-1/codex-home");
        fs::create_dir_all(codex_home.join("packages/app-server-daemon")).unwrap();
        fs::create_dir_all(codex_home.join("plugins/cache")).unwrap();
        fs::create_dir_all(codex_home.join("cache")).unwrap();
        fs::create_dir_all(codex_home.join("skills/s1")).unwrap();
        fs::create_dir_all(hive.join("projects/site/packages")).unwrap();
        fs::create_dir_all(hive.join("projects/site/agents/node_modules")).unwrap();
        fs::create_dir_all(hive.join("agents/designer-1/.opencode/npm-cache")).unwrap();

        fs::write(codex_home.join("packages/app-server-daemon/bin"), b"big").unwrap();
        fs::write(codex_home.join("plugins/cache/item"), b"big").unwrap();
        fs::write(codex_home.join("cache/tmp"), b"big").unwrap();
        fs::write(codex_home.join("logs_2.sqlite-wal"), b"log").unwrap();
        fs::write(codex_home.join("auth.json"), b"test credential").unwrap();
        fs::write(
            hive.join("projects/site/agents/node_modules/fixture"),
            b"project data",
        )
        .unwrap();
        fs::write(codex_home.join("config.toml"), b"model = \"gpt\"").unwrap();
        fs::write(codex_home.join("skills/s1/SKILL.md"), b"skill").unwrap();
        fs::write(hive.join("projects/site/packages/kept.txt"), b"ok").unwrap();

        let dst = root.join("dst");
        copy_dir_filtered(&hive, &dst, &[], true, BackupTree::Hive).unwrap();

        assert!(!dst.join("agents/designer-1/codex-home/packages").exists());
        assert!(!dst.join("agents/designer-1/codex-home/plugins").exists());
        assert!(!dst.join("agents/designer-1/codex-home/cache").exists());
        assert!(
            !dst.join("agents/designer-1/codex-home/logs_2.sqlite-wal")
                .exists()
        );
        assert!(!dst.join("agents/designer-1/codex-home/auth.json").exists());
        assert!(!dst.join("agents/designer-1/.opencode/npm-cache").exists());
        assert!(
            dst.join("projects/site/agents/node_modules/fixture")
                .is_file()
        );
        assert!(
            dst.join("agents/designer-1/codex-home/config.toml")
                .is_file()
        );
        assert!(
            dst.join("agents/designer-1/codex-home/skills/s1/SKILL.md")
                .is_file()
        );
        assert!(dst.join("projects/site/packages/kept.txt").is_file());

        let _ = fs::remove_dir_all(&root);
    }
}
