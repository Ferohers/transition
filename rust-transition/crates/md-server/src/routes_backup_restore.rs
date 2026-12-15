//! Curated backup inspection, path relocation, atomic restore staging, and crash recovery.

use crate::error::run_blocking_json;
use crate::routes_backup::{
    BackupManifest, BackupTree, DATA_DIRS_TO_COPY, DATA_FILES_TO_COPY, DirtyReport,
    HOME_RESTORE_EXCLUDED, InspectBackupReq, RestoreBackupReq, ScratchDir, backup_error,
    backups_dir, backups_dir_with_flag, copy_dir_filtered, inspect_dir_dirty, is_safe_backup_name,
    optional_metadata, read_manifest_from_archive, stop_all_runtime, tar_bin, verify_tar_safe,
};
use crate::state::AppState;
use anyhow::Context;
use axum::{Json, Router, extract::State, routing::post};
use md_core::config::{ConfigStore, expand_tilde};
use md_db::PersistStore;
use md_hive::{
    manager::HiveManager,
    roster::{RosterSnapshot, RosterStore},
};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};
use std::process::Command;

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
    #[serde(default)]
    reset: Option<(PathBuf, String)>,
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

/// Reset only owned paths. Stage removals beside their originals so a failed
/// database transaction can put settings, roster and inboxes back together.
pub(crate) fn reset_storage(state: &AppState) -> anyhow::Result<()> {
    anyhow::ensure!(state.launching_agents.lock().is_empty(), "agent launch in progress");
    let home = state.harness_home();
    let floor = crate::floor_store::directory(&state.data_dir, home.as_deref())?;
    let mut data_stage = ScratchDir::new(&state.data_dir, "reset")?;
    let mut home_stage = home.as_ref().filter(|p| p.is_dir())
        .map(|p| ScratchDir::new(p, "reset")).transpose()?;
    let mut swaps = Vec::new();
    let mut stage = |live: PathBuf, dir: &Path| -> anyhow::Result<()> {
        if optional_metadata(&live)?.is_some() {
            swaps.push(RestoreSwap {
                live, saved: dir.join(swaps.len().to_string()), incoming: None, had_previous: true,
            });
        }
        Ok(())
    };
    for name in DATA_CLEAN_PATHS.iter().copied().chain(["integration-secrets.json"]) {
        if !name.starts_with("harness.db") {
            let dir = if name == "workers-history.json" { &floor } else { &state.data_dir };
            stage(dir.join(name), &data_stage.0)?;
        }
    }
    if let (Some(home), Some(tmp)) = (&home, &home_stage) {
        for name in ["roster.json", "palace.lock", "roster-backups", "palace", "worktrees"] {
            stage(home.join(name), &tmp.0)?;
        }
        let hive = home.join("hive");
        if let Some(meta) = optional_metadata(&hive)? {
            anyhow::ensure!(meta.is_dir() && !hive.is_symlink(), "invalid hive directory");
            for entry in fs::read_dir(hive)? {
                let entry = entry?;
                if entry.file_name() != "projects" {
                    stage(entry.path(), &tmp.0)?;
                }
            }
        }
    }
    let marker = uuid::Uuid::new_v4().to_string();
    let db = state.db.lock();
    // Take SQLite write ownership before moving a single live file.
    let tx = db.stage_reset(Some(&marker))?;
    let journal = RestoreJournal {
        reset: Some((floor.join("harness.db"), marker)),
        data_stage: data_stage.0.clone(),
        home_stage: home_stage.as_ref().map(|tmp| tmp.0.clone()),
        swaps,
    };
    journal.write(&state.data_dir)?;
    state.pty.kill_all();
    data_stage.1 = true;
    if let Some(tmp) = &mut home_stage { tmp.1 = true; }
    let result = (|| -> anyhow::Result<()> {
        for swap in &journal.swaps { swap.install()?; }
        tx.commit()?;
        Ok(())
    })();
    if result.is_err() { journal.rollback()?; }
    fs::remove_file(RestoreJournal::path(&state.data_dir))?;
    data_stage.1 = false;
    if let Some(tmp) = &mut home_stage { tmp.1 = false; }
    result
}

pub(crate) fn recovery_pending(data: &Path) -> bool {
    RestoreJournal::path(data).try_exists().unwrap_or(true)
}

pub(crate) fn recover_pending_restore(data_dir: &Path) -> anyhow::Result<()> {
    let path = RestoreJournal::path(data_dir);
    let Some(raw) = optional_json(&path)? else {
        return Ok(());
    };
    let journal: RestoreJournal = serde_json::from_value(raw)?;
    let reset_committed = match &journal.reset {
        Some((db, marker)) => PersistStore::reset_committed(db, marker)?,
        None => false,
    };
    if !reset_committed {
        journal.rollback().with_context(|| format!("restore recovery journal kept at {}", path.display()))?;
    }
    fs::remove_file(path)?;
    for stage in std::iter::once(&journal.data_stage).chain(journal.home_stage.as_ref()) {
        if let Err(err) = fs::remove_dir_all(stage) {
            tracing::warn!(path = %stage.display(), %err, "could not clean recovered restore staging");
        }
    }
    tracing::info!(reset_committed, "recovered interrupted workspace maintenance");
    Ok(())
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
        || canonical.starts_with(data_dir.join("floor-state"))
        || DATA_CLEAN_PATHS
            .iter()
            .any(|name| canonical.starts_with(data_dir.join(name)))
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
        Ok(raw) => Ok(Some(serde_json::from_slice(&raw).with_context(|| {
            format!("invalid JSON in {}", path.display())
        })?)),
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
    run_blocking_json(move || backup_inspect_inner(&state, req)).await
}

fn backup_inspect_inner(state: &AppState, req: InspectBackupReq) -> Json<Value> {
    if !is_safe_backup_name(&req.name) {
        return Json(serde_json::json!({ "ok": false, "error": "invalid backup name" }));
    }
    let archive = backups_dir(state).join(&req.name);
    if !archive.is_file() {
        return Json(serde_json::json!({ "ok": false, "error": "backup not found" }));
    }
    if let Err(err) = verify_tar_safe(&archive) {
        return Json(serde_json::json!({ "ok": false, "error": err }));
    }
    let manifest = read_manifest_from_archive(&archive);
    let target = resolve_restore_target(state, req.target_home.as_deref(), manifest.as_ref());
    if let Some(ref p) = target
        && let Err(err) = validate_restore_target(state, p)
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
    let running_count = state.pty.list().len().max(state.workers.lock().len());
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
    let running_count = state.pty.list().len().max(state.workers.lock().len());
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
        md_db::provider_dbs::validate_sqlite_readonly(&staged_db)
            .map_err(anyhow::Error::msg)?;
    }
    // Also validate the schema and migrations used by the running app.
    drop(PersistStore::open(&staged_db).context("could not load backed-up SQLite database")?);

    let previous = crate::floor_store::directory(&state.data_dir, state.harness_home().as_deref())?;
    let destination = crate::floor_store::directory(&state.data_dir, restored_cfg.harness_home.as_deref().map(Path::new))?;
    anyhow::ensure!(state.launching_agents.lock().is_empty(), "agent launch in progress");
    let temporary_db = PersistStore::offline()?;
    stop_all_runtime(state);
    let mut live_db = state.db.lock();
    *live_db = temporary_db;
    let install = (|| -> anyhow::Result<PersistStore> {
        let mut swaps = Vec::new();
        for name in DATA_CLEAN_PATHS {
            swaps.push(RestoreSwap::new(
                if name.starts_with("harness.db") || *name == "workers-history.json" {
                    destination.join(name)
                } else {
                    state.data_dir.join(name)
                },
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
            reset: None,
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
            let restored = PersistStore::open(destination.join("harness.db"))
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
            if recovery_pending(&state.data_dir) {
                *state.recovery_lock.lock() = Some(guard);
            } else {
                match PersistStore::open(previous.join("harness.db")) {
                    Ok(db) => {
                        *live_db = db;
                        drop(live_db);
                        state.delivery.recover_and_notify_all(state);
                    }
                    Err(reopen) => {
                        *state.recovery_lock.lock() = Some(guard);
                        return Err(reopen).context(format!("restore failed: {err:#}. Could not reopen previous database"));
                    }
                }
            }
            return Err(err);
        }
    }
    drop(live_db);

    crate::routes_core::clear_floor_runtime(state);
    *state.config.lock() = ConfigStore::new(&state.data_dir);
    *state.webhooks.lock() =
        md_integrations::webhooks::WebhookRegistry::open(Some(&state.data_dir));
    *state.broker.lock() = md_integrations::secrets::IntegrationBroker::open(&state.data_dir);
    *state.workers_history.lock() = crate::floor_store::history(&destination);

    state.sync_config_runtime(&restored_cfg);
    *state.roster.lock() = RosterStore::new();
    *state.hive.lock() = HiveManager::new(None);
    state.sync_hive_home();
    if let Some(snap) = state
        .harness_home()
        .and_then(|h| state.roster.lock().read(Some(&h)))
    {
        let _ = state
            .hive
            .lock()
            .sync_roster(&snap.agents, &snap.archived);
        crate::hive_bootstrap::sync_fleet_json(state);
    }

    crate::task_stop::recover_pending_stops(state);
    state.delivery.recover_and_notify_all(state);
    let epoch = state.advance_reset_epoch();
    drop(guard);
    crate::routes_core::schedule_floor_boot(state, epoch);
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

pub(crate) fn backup_restore_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/backups/inspect", post(backup_inspect))
        .route("/api/v1/backups/restore", post(backup_restore))
}

#[cfg(test)]
mod tests {
    use super::{RestoreJournal, RestoreSwap, recover_pending_restore};
    use std::fs;

    #[test]
    fn reset_journal_agrees_with_sqlite_after_interruption() {
        for commit in [false, true] {
            let temp = super::ScratchDir::new(&std::env::temp_dir(), "reset-interrupted").unwrap();
            let data = &temp.0;
            let stage = data.join("stage");
            fs::create_dir(&stage).unwrap();
            let live = data.join("config.json");
            fs::write(&live, "before").unwrap();
            let path = data.join("harness.db");
            let db = md_db::PersistStore::open(&path).unwrap();
            db.set_kv("proof", &serde_json::json!("before")).unwrap();
            let tx = db.stage_reset(Some("attempt")).unwrap();
            let journal = RestoreJournal {
                reset: Some((path, "attempt".into())),
                data_stage: stage.clone(),
                home_stage: None,
                swaps: vec![RestoreSwap::new(live.clone(), stage.join("previous"), stage.join("none")).unwrap()],
            };
            journal.write(data).unwrap();
            journal.swaps[0].install().unwrap();
            if commit { tx.commit().unwrap(); } else { drop(tx); }
            recover_pending_restore(data).unwrap();
            assert_eq!(live.exists(), !commit);
            assert_eq!(db.get_kv("proof").unwrap().is_some(), !commit);
            assert!(!stage.exists());
        }
    }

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
            reset: None,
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
}
