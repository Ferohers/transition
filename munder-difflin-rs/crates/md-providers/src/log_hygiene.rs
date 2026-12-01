//! Bounded log rotation, crash retention, and disk-health inspection
//! preventing 100k+ line OpenCode/Hive log bloat.

use serde::{Deserialize, Serialize};
use std::fs::{self, OpenOptions};
use std::io;
use std::path::{Path, PathBuf};

/// Default rotation cap: 5 MiB per active log file.
pub const DEFAULT_MAX_LOG_BYTES: u64 = 5 * 1024 * 1024;
/// Default number of rotated `.1`..`.N` archives kept beside an active log.
pub const DEFAULT_KEEP_ROTATIONS: usize = 3;
/// Default newest crash dump files retained in `hive/crashes/`.
pub const DEFAULT_KEEP_CRASH_LOGS: usize = 50;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LogRotationOutcome {
    pub rotated: bool,
    pub previous_bytes: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub archive_path: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LogFileReport {
    pub name: String,
    pub path: String,
    pub exists: bool,
    pub bytes: u64,
    pub isolated: bool,
    pub needs_rotation: bool,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct LogHygieneReport {
    pub files: Vec<LogFileReport>,
    pub crash_count: usize,
    pub total_bytes: u64,
}

/// Copies an oversized log to `.1` (shifting older archives up to `keep_rotations`) and truncates
/// the active file in place so existing open writers keep logging into the empty file rather than an unlinked inode.
pub fn rotate_log_if_needed(
    path: &Path,
    max_bytes: u64,
    keep_rotations: usize,
) -> io::Result<LogRotationOutcome> {
    let Ok(meta) = fs::metadata(path) else {
        return Ok(LogRotationOutcome {
            rotated: false,
            previous_bytes: 0,
            archive_path: None,
        });
    };
    let len = meta.len();
    if max_bytes == 0 || len < max_bytes {
        return Ok(LogRotationOutcome {
            rotated: false,
            previous_bytes: len,
            archive_path: None,
        });
    }

    let mut archive_written: Option<String> = None;
    if keep_rotations > 0 {
        for idx in (1..=keep_rotations).rev() {
            let src = PathBuf::from(format!("{}.{}", path.display(), idx));
            if idx == keep_rotations {
                let _ = fs::remove_file(&src);
            } else if src.exists() {
                let dst = PathBuf::from(format!("{}.{}", path.display(), idx + 1));
                let _ = fs::rename(&src, &dst);
            }
        }
        let first = PathBuf::from(format!("{}.1", path.display()));
        fs::copy(path, &first)?;
        archive_written = Some(first.to_string_lossy().into_owned());
    }

    let file = OpenOptions::new().write(true).open(path)?;
    file.set_len(0)?;
    Ok(LogRotationOutcome {
        rotated: true,
        previous_bytes: len,
        archive_path: archive_written,
    })
}

/// Deletes the oldest files in `crashes_dir` beyond `keep_newest`, returning deleted count.
pub fn prune_crashes_dir(crashes_dir: &Path, keep_newest: usize) -> usize {
    let Ok(entries) = fs::read_dir(crashes_dir) else {
        return 0;
    };
    let mut files: Vec<(std::time::SystemTime, PathBuf)> = entries
        .flatten()
        .filter_map(|e| {
            let p = e.path();
            if !p.is_file() {
                return None;
            }
            let modified = e
                .metadata()
                .and_then(|m| m.modified())
                .unwrap_or(std::time::SystemTime::UNIX_EPOCH);
            Some((modified, p))
        })
        .collect();
    if files.len() <= keep_newest {
        return 0;
    }
    files.sort_by_key(|a| std::cmp::Reverse(a.0));
    let mut removed = 0;
    for (_, old_path) in files.into_iter().skip(keep_newest) {
        if fs::remove_file(old_path).is_ok() {
            removed += 1;
        }
    }
    removed
}

fn stat_report(name: &str, path: &Path, isolated: bool, cap: u64) -> LogFileReport {
    let meta = fs::metadata(path).ok();
    let bytes = meta.as_ref().map_or(0, |m| m.len());
    LogFileReport {
        name: name.to_string(),
        path: path.to_string_lossy().into_owned(),
        exists: meta.is_some(),
        bytes,
        isolated,
        needs_rotation: cap > 0 && bytes >= cap,
    }
}

/// Inspects office logs plus shared host provider logs/DBs for diagnostics / Advance Tab visibility.
pub fn collect_log_health(
    harness_home: Option<&Path>,
    user_home: Option<&Path>,
    max_bytes: u64,
) -> LogHygieneReport {
    let mut files = Vec::new();
    let mut crash_count = 0usize;

    if let Some(home) = harness_home {
        files.push(stat_report(
            "hive.log.jsonl",
            &home.join("hive/log.jsonl"),
            true,
            max_bytes,
        ));
        files.push(stat_report(
            "office.opencode.log",
            &home.join(".runtime/opencode/data/opencode/log/opencode.log"),
            true,
            max_bytes,
        ));
        let crashes_dir = home.join("hive/crashes");
        if let Ok(rd) = fs::read_dir(&crashes_dir) {
            crash_count = rd.flatten().filter(|e| e.path().is_file()).count();
        }
    }

    if let Some(u) = user_home {
        files.push(stat_report(
            "global.opencode.log",
            &u.join(".local/share/opencode/log/opencode.log"),
            false,
            max_bytes,
        ));
        files.push(stat_report(
            "global.opencode.db",
            &u.join(".local/share/opencode/opencode.db"),
            false,
            0,
        ));
        files.push(stat_report(
            "global.codex.logs.sqlite",
            &u.join(".codex/logs_2.sqlite"),
            false,
            0,
        ));
        files.push(stat_report(
            "global.agy.summaries.db",
            &u.join(".gemini/antigravity-cli/conversation_summaries.db"),
            false,
            0,
        ));
    }

    let total_bytes = files.iter().map(|f| f.bytes).sum();
    LogHygieneReport {
        files,
        crash_count,
        total_bytes,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn rotate_log_copies_archive_and_truncates_in_place() {
        let dir = std::env::temp_dir().join(format!("md-log-rot-{}", md_core::time::now_ms()));
        fs::create_dir_all(&dir).unwrap();
        let log = dir.join("opencode.log");
        fs::write(&log, "x".repeat(256)).unwrap();

        let out = rotate_log_if_needed(&log, 100, 2).unwrap();
        assert!(out.rotated);
        assert_eq!(out.previous_bytes, 256);
        assert_eq!(fs::metadata(&log).unwrap().len(), 0);
        assert_eq!(fs::metadata(dir.join("opencode.log.1")).unwrap().len(), 256);

        fs::write(&log, "y".repeat(120)).unwrap();
        let out2 = rotate_log_if_needed(&log, 100, 2).unwrap();
        assert!(out2.rotated);
        assert_eq!(fs::metadata(dir.join("opencode.log.1")).unwrap().len(), 120);
        assert_eq!(fs::metadata(dir.join("opencode.log.2")).unwrap().len(), 256);

        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn prune_crashes_keeps_newest_only() {
        let dir = std::env::temp_dir().join(format!("md-crash-prune-{}", md_core::time::now_ms()));
        fs::create_dir_all(&dir).unwrap();
        for i in 0..5 {
            fs::write(dir.join(format!("agent-{i}.log")), "err").unwrap();
            std::thread::sleep(std::time::Duration::from_millis(5));
        }
        let removed = prune_crashes_dir(&dir, 2);
        assert_eq!(removed, 3);
        let remaining = fs::read_dir(&dir).unwrap().count();
        assert_eq!(remaining, 2);
        let _ = fs::remove_dir_all(&dir);
    }
}
