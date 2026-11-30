//! Office memory housekeeping. MemPalace receives only staged memory documents.

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Query, State},
    routing::{get, post},
};
use md_core::{
    config::HarnessConfig,
    repo_fs::{is_safe_id, open_nofollow_read, safe_resolve},
};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};
use std::{
    collections::BTreeSet,
    fs,
    io::{Read, Write},
    path::{Path, PathBuf},
    process::Stdio,
    sync::{Arc, LazyLock, Mutex},
    time::{Duration, SystemTime},
};

const MEMORY_BUDGET: usize = 128 * 1024;
const READ_LIMIT: u64 = 2 * 1024 * 1024;
const STAGE_DIR: &str = ".md-office-memory";
const STAGED_FILE_TYPES: &[&str] = &["memory.md", "codex-memory.md"];

#[derive(Clone, Default)]
pub struct Automation {
    gate: Arc<tokio::sync::Mutex<()>>,
    pub(crate) documents: Arc<Mutex<()>>,
    last: Arc<Mutex<Option<(PathBuf, RunReport)>>>,
}

#[derive(Clone, Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct RunReport {
    archived: usize,
    codex_updated: usize,
    indexed: usize,
    errors: Vec<String>,
    completed_at: i64,
}

#[derive(Clone, Copy)]
enum Job {
    Scheduled,
    Reflect,
    Mine,
}

fn semantic_enabled(cfg: &HarnessConfig) -> bool {
    cfg.extra
        .get("semanticMemory")
        .or_else(|| cfg.extra.get("memoryEnabled"))
        .and_then(Value::as_bool)
        .unwrap_or(true)
}

fn codex_enabled(cfg: &HarnessConfig, id: &str) -> bool {
    cfg.extra
        .get("agentCodexMemoryOn")
        .and_then(Value::as_array)
        .is_some_and(|ids| ids.iter().any(|v| v.as_str() == Some(id)))
}

fn reflect_enabled(cfg: &HarnessConfig) -> bool {
    cfg.extra
        .get("reflectEnabled")
        .and_then(Value::as_bool)
        .unwrap_or(true)
}

fn model(cfg: &HarnessConfig) -> &str {
    match cfg.extra.get("embeddingModel").and_then(Value::as_str) {
        Some("embeddinggemma") => "embeddinggemma",
        _ => "minilm",
    }
}

fn read_text(path: &Path) -> std::io::Result<Option<String>> {
    match fs::symlink_metadata(path) {
        Ok(meta) if meta.is_file() && meta.len() <= READ_LIMIT => (),
        Ok(_) => return Err(std::io::Error::other("unsafe or oversized memory file")),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => return Ok(None),
        Err(e) => return Err(e),
    }
    let file = open_nofollow_read(path).map_err(std::io::Error::other)?;
    let mut text = String::new();
    file.take(READ_LIMIT + 1).read_to_string(&mut text)?;
    if text.len() as u64 > READ_LIMIT {
        return Err(std::io::Error::other("oversized memory file"));
    }
    Ok(Some(text))
}

fn write_private(path: &Path, text: &str) -> std::io::Result<()> {
    let tmp = path.with_extension(format!("{}.tmp", uuid::Uuid::new_v4()));
    let result = (|| {
        let mut opts = fs::OpenOptions::new();
        opts.write(true).create_new(true);
        #[cfg(unix)]
        {
            use std::os::unix::fs::OpenOptionsExt;
            opts.mode(0o600);
        }
        let mut file = opts.open(&tmp)?;
        file.write_all(text.as_bytes())?;
        file.sync_all()?;
        fs::rename(&tmp, path)
    })();
    if result.is_err() {
        let _ = fs::remove_file(tmp);
    }
    result
}

fn digest(text: &str) -> String {
    format!("{:x}", Sha256::digest(text.as_bytes()))
}

/// Move old second-level sections and preserve the preamble, pinned notes, and
/// the three latest sections. Only trim at complete lines inside a newer section.
fn reflection_plan(text: &str) -> Option<(String, String)> {
    if text.len() <= MEMORY_BUDGET {
        return None;
    }
    let mut fence = None;
    let mut notes = Vec::new();
    for (offset, line) in text.split_inclusive('\n').scan(0, |offset, line| {
        let start = *offset;
        *offset += line.len();
        Some((start, line))
    }) {
        let trimmed = line.trim_start();
        let run = trimmed
            .chars()
            .take_while(|ch| matches!(ch, '`' | '~'))
            .count();
        if run >= 3 {
            let marker = trimmed.as_bytes()[0];
            match fence {
                None => fence = Some((marker, run)),
                Some((open, width))
                    if open == marker && run >= width && trimmed[run..].trim().is_empty() =>
                {
                    fence = None
                }
                _ => {}
            }
        }
        if fence.is_none()
            && let Some(heading) = line.strip_prefix("## ")
        {
            let heading = heading.trim().to_ascii_lowercase();
            let protected = heading == "rules"
                || heading == "pinned"
                || heading.starts_with("rules ")
                || heading.starts_with("pinned ");
            notes.push((offset, protected));
        }
    }
    let recent: Vec<_> = notes
        .iter()
        .enumerate()
        .filter(|(_, note)| !note.1)
        .map(|(i, _)| i)
        .collect();
    let mut cuts = Vec::new();
    let mut remaining = text.len();
    for (position, index) in recent.iter().enumerate() {
        if remaining <= MEMORY_BUDGET {
            break;
        }
        let start = notes[*index].0;
        let end = notes
            .get(index + 1)
            .map(|note| note.0)
            .unwrap_or(text.len());
        let section = &text[start..end];
        let cut = if recent.len() - position > 3 {
            Some((start, end))
        } else if section.len() > MEMORY_BUDGET / 2
            && !section.contains("```")
            && !section.contains("~~~")
        {
            let from = section.find('\n').map(|i| i + 1)?;
            let keep_at = section.len() - MEMORY_BUDGET / 2;
            section.as_bytes()[keep_at..]
                .iter()
                .position(|b| *b == b'\n')
                .map(|i| (start + from, start + keep_at + i + 1))
                .filter(|(a, b)| a < b && *b < end)
        } else {
            None
        };
        if let Some((from, to)) = cut {
            remaining -= to - from;
            cuts.push((from, to, start));
        }
    }
    if cuts.is_empty() {
        return None;
    }
    let mut current = String::new();
    let mut archived = String::new();
    let mut cursor = 0;
    for (from, to, heading_start) in cuts {
        current.push_str(&text[cursor..from]);
        if from > heading_start {
            archived.push_str(&text[heading_start..from]);
        }
        archived.push_str(&text[from..to]);
        archived.push('\n');
        cursor = to;
    }
    current.push_str(&text[cursor..]);
    Some((current, archived))
}

fn archive_index(dir: &Path) -> std::io::Result<()> {
    let mut names: Vec<_> = fs::read_dir(dir)?
        .flatten()
        .filter(|entry| entry.file_type().is_ok_and(|kind| kind.is_file()))
        .filter_map(|entry| entry.file_name().into_string().ok())
        .filter(|name| archive_name(name))
        .collect();
    names.sort();
    if names.is_empty() {
        return Ok(());
    }
    const BEGIN: &str = "<!-- md-office-archive:start -->";
    const END: &str = "<!-- md-office-archive:end -->";
    let path = dir.join("memory-archive.md");
    let previous = read_text(&path)?.unwrap_or_else(|| "# Memory archive\n".to_owned());
    let mut links = String::from(BEGIN);
    links.push_str(
        "\n
## Archived by the web office\n\n",
    );
    for name in names {
        links.push_str(&format!("- [{name}]({name})\n"));
    }
    links.push_str(END);
    let index = match previous
        .split_once(BEGIN)
        .and_then(|(head, tail)| tail.split_once(END).map(|(_, rest)| (head, rest)))
    {
        Some((head, rest)) => format!("{head}{links}{rest}"),
        None => format!("{}\n\n{links}\n", previous.trim_end()),
    };
    if index != previous {
        write_private(&path, &index)?;
    }
    Ok(())
}

fn archive_name(name: &str) -> bool {
    name.strip_prefix("memory-archive-raw-")
        .and_then(|s| s.strip_suffix(".md"))
        .is_some_and(|s| s.len() == 64 && s.bytes().all(|b| b.is_ascii_hexdigit()))
}

fn reflect(dir: &Path) -> std::io::Result<bool> {
    let path = dir.join("memory.md");
    let Some(old) = read_text(&path)? else {
        return Ok(false);
    };
    let Some((after, archive)) = reflection_plan(&old) else {
        return Ok(false);
    };
    let modified = fs::symlink_metadata(&path)?.modified()?;
    // Agents may also write this file directly. Leave actively edited notes alone.
    if SystemTime::now()
        .duration_since(modified)
        .unwrap_or_default()
        < Duration::from_secs(30)
    {
        return Ok(false);
    }
    let part = dir.join(format!("memory-archive-raw-{}.md", digest(&archive)));
    match read_text(&part)? {
        Some(existing) if existing != archive => {
            return Err(std::io::Error::other("archive mismatch"));
        }
        Some(_) => (),
        None => write_private(&part, &archive)?,
    }
    archive_index(dir)?;
    if read_text(&path)?.as_deref() != Some(&old) {
        return Ok(false);
    }
    write_private(&path, &after)?;
    Ok(true)
}

fn scrub(state: &AppState, text: &str) -> String {
    static TOKENS: LazyLock<regex::Regex> = LazyLock::new(|| {
        regex::Regex::new(
        r#"(?i)(?:sk-(?:proj-|ant-)?[a-z0-9_-]{16,}|gh[pousr]_[a-z0-9]{20,}|AIza[a-z0-9_-]{30,}|(?:access[_-]?token|api[_-]?key|password|client[_-]?secret)\s*[:=]\s*["']?[^\s"']{8,})"#
    ).unwrap()
    });
    let known = state.secrets.lock().unwrap().redact_text(text);
    TOKENS.replace_all(&known, "[REDACTED]").into_owned()
}

fn codex_memory(state: &AppState, dir: &Path, enabled: bool) -> anyhow::Result<bool> {
    let target = dir.join("codex-memory.md");
    let mut content = String::new();
    if enabled {
        let root = dir.join("codex-home");
        if let Ok(root_meta) = fs::symlink_metadata(&root)
            && root_meta.is_dir()
        {
            let db_name = "memories_1.sqlite";
            let source = root.join(db_name);
            if source.is_file() {
                let stage =
                    crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "codex-memory")?;
                #[cfg(unix)]
                {
                    use std::os::unix::fs::PermissionsExt;
                    fs::set_permissions(&stage.0, fs::Permissions::from_mode(0o700))?;
                }
                let wal = format!("{db_name}-wal");
                let stamp = || {
                    [&source, &root.join(&wal)].map(|path| {
                        fs::symlink_metadata(path)
                            .ok()
                            .and_then(|meta| Some((meta.len(), meta.modified().ok()?)))
                    })
                };
                let before = stamp();
                for (name, max) in [
                    (db_name.to_owned(), 128 * 1024 * 1024),
                    (wal.clone(), 64 * 1024 * 1024),
                ] {
                    let path = root.join(&name);
                    if !path.exists() && name != db_name {
                        continue;
                    }
                    let file = open_nofollow_read(&path).map_err(anyhow::Error::msg)?;
                    let copied = std::io::copy(
                        &mut file.take(max + 1),
                        &mut fs::File::create(stage.0.join(name))?,
                    )?;
                    if copied > max {
                        anyhow::bail!("Codex memory database exceeds snapshot size");
                    }
                }
                if stamp() != before {
                    anyhow::bail!("Codex memory changed during snapshot");
                }
                let conn = rusqlite::Connection::open(stage.0.join(db_name))?;
                conn.pragma_update(None, "query_only", true)?;
                let table = conn.query_row("SELECT EXISTS(SELECT 1 FROM sqlite_master WHERE type='table' AND name='stage1_outputs')", [], |row| row.get::<_, bool>(0))?;
                if table {
                    let mut stmt = conn.prepare("SELECT substr(raw_memory, 1, 8192) FROM stage1_outputs WHERE trim(raw_memory) <> '' ORDER BY source_updated_at DESC, thread_id DESC LIMIT 12")?;
                    for text in stmt.query_map([], |row| row.get::<_, String>(0))? {
                        content.push_str("\n\n---\n\n");
                        content.push_str(&scrub(state, &text?));
                    }
                }
            }
        }
    }
    if content.is_empty() {
        return match fs::remove_file(target) {
            Ok(()) => Ok(true),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(false),
            Err(e) => Err(e.into()),
        };
    }
    content.insert_str(0, "# Codex memory");
    if read_text(&target).ok().flatten().as_deref() == Some(&content) {
        return Ok(false);
    }
    write_private(&target, &content)?;
    Ok(true)
}

fn stage_sources(
    state: &AppState,
    dir: &Path,
    stage: &Path,
    codex_on: bool,
) -> anyhow::Result<(String, BTreeSet<String>, bool)> {
    fs::create_dir_all(stage)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        fs::set_permissions(stage, fs::Permissions::from_mode(0o700))?;
    }
    let mut names = BTreeSet::new();
    let mut changed = false;
    for entry in fs::read_dir(dir)?
        .flatten()
        .filter(|e| e.file_type().is_ok_and(|kind| kind.is_file()))
    {
        let Ok(name) = entry.file_name().into_string() else {
            continue;
        };
        if !STAGED_FILE_TYPES.contains(&name.as_str()) && !archive_name(&name) {
            continue;
        }
        if name == "codex-memory.md" && !codex_on {
            continue;
        }
        let Some(text) = read_text(&entry.path())? else {
            continue;
        };
        if text
            .lines()
            .all(|line| line.trim().is_empty() || line.starts_with("# "))
        {
            continue;
        }
        let text = scrub(state, &text);
        let stem = name.strip_suffix(".md").unwrap();
        let name = format!("{stem}-{}.md", digest(&text));
        let path = stage.join(&name);
        if read_text(&path)?.as_deref() != Some(&text) {
            write_private(&path, &text)?;
            changed = true;
        }
        names.insert(name);
    }
    Ok((
        digest(
            &names
                .iter()
                .map(String::as_str)
                .collect::<Vec<_>>()
                .join("\n"),
        ),
        names,
        changed,
    ))
}

fn remove_disabled_codex_sources(stage: &Path, pending: &Path) -> std::io::Result<()> {
    let mut retain = BTreeSet::new();
    for entry in fs::read_dir(stage)? {
        let Some(name) = entry?.file_name().into_string().ok() else {
            continue;
        };
        if !name.starts_with("codex-memory-") {
            retain.insert(name);
        }
    }
    remove_old_sources(stage, &retain, pending)
}

fn remove_old_sources(
    stage: &Path,
    retained: &BTreeSet<String>,
    pending: &Path,
) -> std::io::Result<()> {
    for entry in fs::read_dir(stage)?.flatten() {
        let Ok(name) = entry.file_name().into_string() else {
            continue;
        };
        if name.ends_with(".md") && !retained.contains(&name) && entry.file_type()?.is_file() {
            if !pending.is_file() {
                write_private(pending, "pending")?;
            }
            fs::remove_file(entry.path())?;
        }
    }
    Ok(())
}

fn palace_command(exe: &Path, home: &Path, model: &str) -> tokio::process::Command {
    let mut command = tokio::process::Command::new(exe);
    command
        .current_dir(home)
        .env("MEMPALACE_PALACE_PATH", home.join("palace"))
        .env("MEMPALACE_EMBEDDING_MODEL", model)
        .env("MEMPALACE_TELEMETRY", "0")
        .kill_on_drop(true)
        .stdin(Stdio::null())
        .stderr(Stdio::null());
    command
}

async fn run(job: Job, state: &AppState, home: &Path, cfg: HarnessConfig) -> RunReport {
    let mut report = RunReport::default();
    let agents = home.join("hive/agents");
    let Some(agents) = safe_resolve(&home.to_string_lossy(), &agents.to_string_lossy()) else {
        report
            .errors
            .push("The memory directory is outside this office.".into());
        return report;
    };
    let Some(palace) = safe_resolve(&home.to_string_lossy(), "palace") else {
        report
            .errors
            .push("The palace is outside this office.".into());
        return report;
    };
    let stage_root = palace.join(STAGE_DIR);
    let mine = !matches!(job, Job::Reflect) && semantic_enabled(&cfg);
    let reflect_enabled = !matches!(job, Job::Mine) && reflect_enabled(&cfg);
    let binary = (!matches!(job, Job::Reflect))
        .then(|| md_pty::manager::resolve_command("mempalace"))
        .flatten();
    if matches!(job, Job::Mine) && (!mine || binary.is_none()) {
        report.errors.push(
            if mine {
                "MemPalace is not installed."
            } else {
                "Semantic memory is off."
            }
            .into(),
        );
    }
    if matches!(job, Job::Reflect) && !reflect_enabled {
        report.errors.push("Memory reflection is off.".into());
    }
    let mut scoped_dirs = BTreeSet::new();
    let pending = stage_root.join(".prune-pending");
    let Ok(entries) = fs::read_dir(agents) else {
        return report;
    };
    for entry in entries.flatten() {
        if !entry.file_type().is_ok_and(|kind| kind.is_dir()) {
            continue;
        }
        let Ok(id) = entry.file_name().into_string() else {
            continue;
        };
        if !is_safe_id(&id) {
            continue;
        }
        let dir = entry.path();
        scoped_dirs.insert(id.clone());
        if reflect_enabled {
            let _documents = state.memory.documents.lock().unwrap();
            match reflect(&dir) {
                Ok(true) => report.archived += 1,
                Ok(false) => (),
                Err(_) => report
                    .errors
                    .push(format!("Could not archive memory for {id}.")),
            }
        }
        if matches!(job, Job::Reflect) {
            continue;
        }
        let codex_on = codex_enabled(&cfg, &id);
        let snapshot_state = state.clone();
        let snapshot_dir = dir.clone();
        match tokio::task::spawn_blocking(move || {
            codex_memory(&snapshot_state, &snapshot_dir, codex_on)
        })
        .await
        {
            Ok(Ok(true)) => report.codex_updated += 1,
            Ok(Ok(false)) => (),
            _ => report
                .errors
                .push(format!("Could not snapshot Codex memory for {id}.")),
        }
        let stage = stage_root.join(&id);
        if binary.is_none() {
            continue;
        }
        if !mine {
            if !codex_on
                && stage.is_dir()
                && safe_resolve(&palace.to_string_lossy(), &stage.to_string_lossy()).as_ref()
                    == Some(&stage)
                && let Err(_) = remove_disabled_codex_sources(&stage, &pending)
            {
                report
                    .errors
                    .push(format!("Could not remove Codex sources for {id}."));
            }
            continue;
        }
        let Some(stage) = safe_resolve(&palace.to_string_lossy(), &stage.to_string_lossy())
            .or_else(|| {
                if !palace.exists() && fs::create_dir(&palace).is_ok() {
                    safe_resolve(&palace.to_string_lossy(), &stage.to_string_lossy())
                } else {
                    None
                }
            })
        else {
            report
                .errors
                .push(format!("Memory staging is unavailable for {id}."));
            continue;
        };
        let (fingerprint, sources, changed) = match stage_sources(state, &dir, &stage, codex_on) {
            Ok(sources) => sources,
            Err(_) => {
                report
                    .errors
                    .push(format!("Could not stage memory for {id}."));
                continue;
            }
        };
        // Newly refreshed content gets a stable, content-addressed filename. Old
        // staged files must be removed before the miner walks this directory.
        match remove_old_sources(&stage, &sources, &pending) {
            Ok(()) => (),
            Err(_) => {
                report
                    .errors
                    .push(format!("Could not refresh memory sources for {id}."));
                continue;
            }
        }
        let exe = binary.as_deref().unwrap();
        let marker = stage.join(".indexed");
        let fingerprint = format!("{}:{fingerprint}", model(&cfg));
        if sources.is_empty()
            || !changed && read_text(&marker).ok().flatten().as_deref() == Some(&fingerprint)
        {
            continue;
        }
        let status = tokio::time::timeout(
            Duration::from_secs(180),
            palace_command(exe, home, model(&cfg))
                .arg("mine")
                .arg(&stage)
                .args(["--wing", &id, "--agent", &id])
                .stdout(Stdio::null())
                .status(),
        )
        .await;
        if matches!(status, Ok(Ok(status)) if status.success()) {
            let _ = write_private(&marker, &fingerprint);
            report.indexed += 1;
        } else {
            report
                .errors
                .push(format!("MemPalace could not index memory for {id}."));
        }
    }
    if let Some(exe) = binary.as_deref()
        && safe_resolve(&palace.to_string_lossy(), &stage_root.to_string_lossy()).as_ref()
            == Some(&stage_root)
        && let Ok(entries) = fs::read_dir(&stage_root)
    {
        for entry in entries
            .flatten()
            .filter(|e| e.file_type().is_ok_and(|kind| kind.is_dir()))
        {
            if let Ok(id) = entry.file_name().into_string()
                && is_safe_id(&id)
                && !scoped_dirs.contains(&id)
            {
                match remove_old_sources(&entry.path(), &BTreeSet::new(), &pending) {
                    Ok(()) => (),
                    Err(_) => report
                        .errors
                        .push(format!("Could not clean staging for {id}.")),
                }
            }
        }
        if pending.is_file() {
            let status = tokio::time::timeout(
                Duration::from_secs(60),
                palace_command(exe, home, model(&cfg))
                    .arg("sync")
                    .arg(&stage_root)
                    .arg("--apply")
                    .stdout(Stdio::null())
                    .status(),
            )
            .await;
            if matches!(status, Ok(Ok(status)) if status.success()) {
                let _ = fs::remove_file(pending);
            } else {
                report
                    .errors
                    .push("MemPalace could not prune stale staged sources.".into());
            }
        }
    }
    report
}

fn enqueue(state: AppState, job: Job) -> Result<(), &'static str> {
    let Ok(gate) = state.memory.gate.clone().try_lock_owned() else {
        return Err("A memory operation is already running.");
    };
    let Ok(maintenance) = state.maintenance.clone().try_read_owned() else {
        return Err("Workspace maintenance is in progress.");
    };
    let cfg = state.config.lock().unwrap().read();
    let Some(home) = cfg
        .harness_home
        .as_deref()
        .map(PathBuf::from)
        .filter(|p| p.is_dir())
    else {
        return Err("Set up the office workspace first.");
    };
    tokio::spawn(async move {
        let (_gate, _maintenance) = (gate, maintenance);
        let mut report = run(job, &state, &home, cfg).await;
        report.completed_at = chrono::Utc::now().timestamp_millis();
        *state.memory.last.lock().unwrap() = Some((home, report));
    });
    Ok(())
}

pub fn spawn_poller(state: AppState) {
    tokio::spawn(async move {
        let start = tokio::time::Instant::now() + Duration::from_secs(45);
        let mut interval = tokio::time::interval_at(start, Duration::from_secs(600));
        interval.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
        loop {
            interval.tick().await;
            let _ = enqueue(state.clone(), Job::Scheduled);
        }
    });
}

async fn status(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().unwrap().read();
    let last = state.memory.last.lock().unwrap();
    let last = last
        .as_ref()
        .filter(|(home, _)| {
            cfg.harness_home
                .as_deref()
                .is_some_and(|cfg_home| home == Path::new(cfg_home))
        })
        .map(|(_, report)| report);
    Json(json!({
        "busy": state.memory.gate.try_lock().is_err(),
        "reflectEnabled": reflect_enabled(&cfg),
        "semanticEnabled": semantic_enabled(&cfg),
        "mempalaceInstalled": md_pty::manager::resolve_command("mempalace").is_some(),
        "last": last
    }))
}

async fn reflect_now(State(state): State<AppState>) -> Json<Value> {
    Json(job_result(enqueue(state, Job::Reflect)))
}

async fn mine_now(State(state): State<AppState>) -> Json<Value> {
    Json(job_result(enqueue(state, Job::Mine)))
}

fn job_result(result: Result<(), &'static str>) -> Value {
    match result {
        Ok(()) => json!({"ok": true}),
        Err(error) => json!({"ok": false, "error": error}),
    }
}

#[derive(Deserialize)]
struct Recall {
    q: Option<String>,
    wing: Option<String>,
    limit: Option<u16>,
}

// Keep literal matches from live notes visible even when long archives fill
// MemPalace's vector candidate pool.
fn exact_live_notes(
    state: &AppState,
    home: &Path,
    cfg: &HarnessConfig,
    query: &str,
    wing: Option<&str>,
    limit: usize,
) -> Vec<String> {
    let Some(agents) = safe_resolve(&home.to_string_lossy(), "hive/agents") else {
        return Vec::new();
    };
    let Ok(entries) = fs::read_dir(agents) else {
        return Vec::new();
    };
    let term = query.to_lowercase();
    let mut matches = Vec::new();
    for entry in entries
        .flatten()
        .filter(|entry| entry.file_type().is_ok_and(|kind| kind.is_dir()))
    {
        let Ok(id) = entry.file_name().into_string() else {
            continue;
        };
        if !is_safe_id(&id) || wing.is_some_and(|wing| wing != id) {
            continue;
        }
        for &name in STAGED_FILE_TYPES {
            if name == "codex-memory.md" && !codex_enabled(cfg, &id) {
                continue;
            }
            let Ok(Some(notes)) = read_text(&entry.path().join(name)) else {
                continue;
            };
            for line in notes
                .lines()
                .filter(|line| line.to_lowercase().contains(&term))
            {
                matches.push(format!(
                    "[{id} · {name}] {}",
                    scrub(state, line.trim())
                        .chars()
                        .take(280)
                        .collect::<String>()
                ));
                if matches.len() >= limit {
                    return matches;
                }
            }
        }
    }
    matches
}

async fn recall(state: AppState, query: Recall) -> Json<Value> {
    let cfg = state.config.lock().unwrap().read();
    let home = cfg
        .harness_home
        .as_deref()
        .map(Path::new)
        .filter(|home| home.join("palace").is_dir());
    let binary = md_pty::manager::resolve_command("mempalace");
    let (Some(home), Some(binary)) = (home, binary) else {
        return Json(json!({"ok":false, "error":"The semantic memory index is not ready."}));
    };
    if !semantic_enabled(&cfg) {
        return Json(json!({"ok":false, "error":"Semantic memory is off."}));
    }
    let Ok(_gate) = state.memory.gate.try_lock() else {
        return Json(json!({"ok":false, "error":"The memory index is busy."}));
    };
    if query.wing.as_deref().is_some_and(|wing| !is_safe_id(wing)) {
        return Json(json!({"ok":false, "error":"Choose a valid agent."}));
    }
    let mut command = palace_command(&binary, home, model(&cfg));
    let mut exact = Vec::new();
    if let Some(q) = query.q {
        let q = q.trim();
        if q.is_empty() || q.len() > 1000 {
            return Json(json!({"ok":false, "error":"Enter a search query up to 1000 bytes."}));
        }
        let limit = query.limit.unwrap_or(8).clamp(1, 20);
        command
            .arg("search")
            .arg("--results")
            .arg(limit.to_string());
        if let Some(wing) = query.wing.as_deref() {
            command.args(["--wing", wing]);
        }
        command.arg("--").arg(q);
        let (notes_state, notes_home, notes_cfg, notes_query, wing) = (
            state.clone(),
            home.to_path_buf(),
            cfg.clone(),
            q.to_owned(),
            query.wing,
        );
        exact = tokio::task::spawn_blocking(move || {
            exact_live_notes(
                &notes_state,
                &notes_home,
                &notes_cfg,
                &notes_query,
                wing.as_deref(),
                limit.into(),
            )
        })
        .await
        .unwrap_or_default();
    } else {
        command.arg("wake-up");
        if let Some(wing) = query.wing.as_deref() {
            command.args(["--wing", wing]);
        }
    }
    let res = tokio::time::timeout(Duration::from_secs(20), command.output()).await;
    if let Ok(Ok(out)) = res
        && out.status.success()
    {
        let output = String::from_utf8_lossy(&out.stdout[..out.stdout.len().min(24 * 1024)]);
        let output = if exact.is_empty() {
            output.into_owned()
        } else {
            format!(
                "Exact matches in current notes:\n{}\n{output}",
                exact.join("\n")
            )
        };
        return Json(json!({"ok":true, "output":output}));
    }
    if !exact.is_empty() {
        return Json(json!({"ok":true, "output":exact.join("\n")}));
    }
    Json(json!({"ok":false, "error":"MemPalace could not read the memory index."}))
}

async fn search(State(state): State<AppState>, Query(query): Query<Recall>) -> Json<Value> {
    if query.q.is_none() {
        return Json(json!({"ok":false, "error":"Enter a search query."}));
    }
    recall(state, query).await
}

async fn wake_up(State(state): State<AppState>, Query(mut query): Query<Recall>) -> Json<Value> {
    query.q = None;
    recall(state, query).await
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/memory/automation", get(status))
        .route("/api/v1/memory/reflect", post(reflect_now))
        .route("/api/v1/memory/mine", post(mine_now))
        .route("/api/v1/memory/meaning", get(search))
        .route("/api/v1/memory/wake-up", get(wake_up))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn reflection_preserves_rules_pinned_new_sections_and_fenced_headings() {
        let old = "older decision ".repeat(MEMORY_BUDGET / 10);
        let notes = format!(
            "# Memory\n\n## Rules\nKeep this.\n## Pinned\nImportant.\n## Old\n{old}\n```md\n## Not a heading\n```\n## New one\na\n## New two\nb\n## New three\nc\n"
        );
        let (after, archive) = reflection_plan(&notes).unwrap();
        assert_eq!(
            after,
            "# Memory\n\n## Rules\nKeep this.\n## Pinned\nImportant.\n## New one\na\n## New two\nb\n## New three\nc\n"
        );
        assert_eq!(
            archive.trim_end(),
            notes[notes.find("## Old").unwrap()..notes.find("## New one").unwrap()].trim_end()
        );
    }
}
