//! Backup and atomic replacement for OpenCode user settings.

use serde_json::{Map, Value, json};
use std::path::{Path as FsPath, PathBuf};
use std::{fs, io};

pub(super) const MAX_BACKUPS: usize = 5;

pub(super) fn config_file_path(dir: &FsPath) -> PathBuf {
    let json_path = dir.join("opencode.json");
    if json_path.exists() {
        return json_path;
    }
    let jsonc_path = dir.join("opencode.jsonc");
    if jsonc_path.exists() {
        return jsonc_path;
    }
    json_path
}

fn backups_dir(dir: &FsPath) -> PathBuf {
    dir.join("backups")
}

#[cfg(unix)]
fn set_unix_mode(path: &FsPath, mode: u32) {
    use std::os::unix::fs::PermissionsExt;
    let _ = fs::set_permissions(path, fs::Permissions::from_mode(mode));
}

#[cfg(not(unix))]
fn set_unix_mode(_path: &FsPath, _mode: u32) {}

fn is_valid_backup_filename(name: &str) -> bool {
    name.starts_with("opencode-")
        && (name.ends_with(".json") || name.ends_with(".jsonc"))
        && !name.contains('/')
        && !name.contains('\\')
        && !name.contains("..")
}

fn backup_timestamp(path: &FsPath) -> Option<u64> {
    let name = path.file_name()?.to_str()?;
    if !is_valid_backup_filename(name) {
        return None;
    }
    let timestamp = path.file_stem()?.to_str()?.strip_prefix("opencode-")?;
    if !timestamp.bytes().all(|byte| byte.is_ascii_digit()) {
        return None;
    }
    timestamp.parse().ok()
}

pub(super) fn create_backup_file(dir: &FsPath) -> Result<Option<String>, String> {
    let src = config_file_path(dir);
    if !src.exists() {
        return Ok(None);
    }
    let bdir = backups_dir(dir);
    fs::create_dir_all(&bdir).map_err(|e| format!("Could not create backup directory: {e}"))?;
    set_unix_mode(&bdir, 0o700);
    let mut timestamp = md_core::time::now_ms();
    let ext = src
        .extension()
        .and_then(|s| s.to_str())
        .filter(|e| matches!(*e, "json" | "jsonc"))
        .unwrap_or("json");
    let mut source =
        fs::File::open(&src).map_err(|e| format!("Could not read OpenCode config: {e}"))?;
    let mut options = fs::OpenOptions::new();
    options.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        options.mode(0o600);
    }
    let name = loop {
        let name = format!("opencode-{timestamp}.{ext}");
        let path = bdir.join(&name);
        match options.open(&path) {
            Ok(mut backup) => {
                if let Err(error) = io::copy(&mut source, &mut backup) {
                    drop(backup);
                    let _ = fs::remove_file(path);
                    return Err(format!("Could not write backup: {error}"));
                }
                break name;
            }
            Err(error) if error.kind() == io::ErrorKind::AlreadyExists => timestamp += 1,
            Err(error) => return Err(format!("Could not create backup: {error}")),
        }
    };

    // Keep only the 5 most recent backups to avoid unbounded growth.
    if let Ok(entries) = fs::read_dir(&bdir) {
        let mut files: Vec<(u64, PathBuf)> = entries
            .flatten()
            .filter(|entry| entry.file_type().is_ok_and(|kind| kind.is_file()))
            .map(|e| e.path())
            .filter(|path| path.file_name().and_then(|value| value.to_str()) != Some(name.as_str()))
            .filter_map(|path| backup_timestamp(&path).map(|timestamp| (timestamp, path)))
            .collect();
        files.sort();
        // Always keep the backup just returned to the caller, even if the
        // system clock has moved backwards since the prior write.
        for (_, old) in files
            .iter()
            .take((files.len() + 1).saturating_sub(MAX_BACKUPS))
        {
            let _ = fs::remove_file(old);
        }
    }
    Ok(Some(name))
}

pub(super) fn write_config_safely(
    dir: &FsPath,
    config: &Map<String, Value>,
) -> Result<Option<String>, String> {
    fs::create_dir_all(dir).map_err(|e| format!("Could not create OpenCode config dir: {e}"))?;
    set_unix_mode(dir, 0o700);
    let backup_name = create_backup_file(dir)?;
    let target = config_file_path(dir);
    let serialized = serde_json::to_string_pretty(config)
        .map_err(|e| format!("Could not serialize OpenCode config: {e}"))?;
    md_core::repo_fs::atomic_write_string(&target, &(serialized + "\n"))
        .map_err(|e| format!("Could not save {}: {e}", target.display()))?;
    set_unix_mode(&target, 0o600);
    Ok(backup_name)
}

pub(super) fn list_backups(dir: &FsPath) -> Vec<Value> {
    let bdir = backups_dir(dir);
    let Ok(entries) = fs::read_dir(&bdir) else {
        return Vec::new();
    };
    let mut rows: Vec<(u64, Value)> = Vec::new();
    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_file() {
            continue;
        }
        let Some(name) = path.file_name().and_then(|s| s.to_str()) else {
            continue;
        };
        if !is_valid_backup_filename(name) {
            continue;
        }
        let meta = entry.metadata().ok();
        let size = meta.as_ref().map(|m| m.len()).unwrap_or(0);
        let mtime = meta
            .and_then(|m| m.modified().ok())
            .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
            .map(|d| d.as_millis() as u64)
            .unwrap_or(0);
        rows.push((
            mtime,
            json!({
                "name": name,
                "size": size,
                "createdAtMs": mtime,
            }),
        ));
    }
    rows.sort_by_key(|a| std::cmp::Reverse(a.0));
    rows.into_iter().map(|(_, v)| v).collect()
}

pub(super) fn restore_backup_in_dir(dir: &FsPath, name: &str) -> Result<Value, String> {
    if !is_valid_backup_filename(name) {
        return Err("Invalid backup filename.".into());
    }
    let src = backups_dir(dir).join(name);
    if !src.is_file() {
        return Err("Backup file not found.".into());
    }
    let raw = fs::read_to_string(&src).map_err(|e| format!("Could not read backup: {e}"))?;
    let parsed: Map<String, Value> =
        json5::from_str(&raw).map_err(|e| format!("Backup is not valid JSON/JSONC: {e}"))?;
    let safety_backup = write_config_safely(dir, &parsed)?;
    Ok(json!({
        "ok": true,
        "restored": name,
        "safetyBackup": safety_backup,
    }))
}

pub(super) fn delete_backup_in_dir(dir: &FsPath, name: &str) -> Result<Value, String> {
    if !is_valid_backup_filename(name) {
        return Err("Invalid backup filename.".into());
    }
    let path = backups_dir(dir).join(name);
    if !path.is_file() {
        return Err("Backup file not found.".into());
    }
    fs::remove_file(&path).map_err(|e| format!("Could not remove backup: {e}"))?;
    Ok(json!({ "ok": true, "deleted": name }))
}
