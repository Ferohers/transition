//! Validate only staged files. Inspection extracts the core records without
//! unpacking projects. Restore repeats the checks against its own extraction.
use super::*;
use anyhow::ensure;
use md_core::damaged::{JsonShape, shape_problem};
use sha2::{Digest, Sha256};
use std::collections::{BTreeMap, HashSet};

const CORE: &[&str] = &[
    "data/harness.db",
    "data/config.json",
    "home/roster.json",
    "home/hive/registry.json",
    "home/hive/tasks.json",
    "home/hive/tasks-archive.json",
];

pub(crate) fn core_hashes(stage: &Path) -> anyhow::Result<BTreeMap<String, String>> {
    let mut hashes = BTreeMap::new();
    for &name in CORE {
        let path = stage.join(name);
        if let Some(meta) = optional_metadata(&path)? {
            ensure!(meta.is_file(), "Invalid backup file {name}");
            let mut hasher = Sha256::new();
            std::io::copy(&mut fs::File::open(path)?, &mut hasher)?;
            hashes.insert(name.to_owned(), format!("{:x}", hasher.finalize()));
        }
    }
    Ok(hashes)
}

pub(crate) fn inspect(archive: &Path) -> anyhow::Result<BackupManifest> {
    let stage = ScratchDir::new(&std::env::temp_dir(), "backup-inspect")?;
    extract(archive, &stage.0, true)
}

pub(super) fn extract(
    archive: &Path,
    stage: &Path,
    inspect: bool,
) -> anyhow::Result<BackupManifest> {
    let members = verify_tar_safe(archive).map_err(anyhow::Error::msg)?;
    let mut entries = HashSet::new();
    let mut tar = Command::new(tar_bin());
    tar.arg("-xzf").arg(archive).arg("-C").arg(stage);
    for raw in members.lines() {
        let name = raw.strip_prefix("./").unwrap_or(raw).trim_end_matches('/');
        ensure!(
            !matches!(
                name,
                "data/harness.db-wal" | "data/harness.db-shm" | "data/harness.db-journal"
            ),
            "Backup must contain a standalone SQLite snapshot"
        );
        let unique = entries.insert(name);
        if name == "manifest.json" || CORE.contains(&name) {
            ensure!(unique, "Duplicate backup file {name}");
            if inspect {
                tar.arg(raw);
            }
        }
    }
    let output = tar.output()?;
    ensure!(
        output.status.success(),
        "Could not extract backup: {}",
        String::from_utf8_lossy(&output.stderr).trim()
    );
    let path = stage.join("manifest.json");
    ensure!(
        fs::metadata(&path)?.len() <= 4 * 1024 * 1024,
        "Backup manifest too large"
    );
    let manifest: BackupManifest =
        serde_json::from_slice(&fs::read(path)?).context("invalid backup manifest")?;
    ensure!(
        manifest.version == 1,
        "unsupported backup version {}",
        manifest.version
    );
    ensure!(
        manifest.items.iter().any(|i| i == "data/harness.db"),
        "Backup manifest is missing the Office SQLite database"
    );
    for item in &manifest.items {
        let path = Path::new(item);
        ensure!(
            path.components()
                .all(|c| matches!(c, std::path::Component::Normal(_)))
                && (path.starts_with("home") || path.starts_with("data"))
                && entries.contains(item.trim_end_matches('/'))
                && (inspect || stage.join(item).exists()),
            "missing or invalid backup item {item}"
        );
    }
    ensure!(
        manifest.harness_home.is_none()
            || entries.contains("home")
            || entries.iter().any(|n| n.starts_with("home/")),
        "backup is missing workspace data"
    );
    if let Some(saved) = &manifest.core_sha256 {
        ensure!(
            *saved == core_hashes(stage)?,
            "Backup integrity check failed for Office records"
        );
    }
    validate_records(stage)?;
    Ok(manifest)
}

pub(crate) fn validate_records(stage: &Path) -> anyhow::Result<()> {
    let db = stage.join("data/harness.db");
    ensure!(db.is_file(), "Backup is missing the Office SQLite database");
    PersistStore::validate_snapshot(&db).map_err(anyhow::Error::msg)?;
    if let Some(raw) = optional_json(&stage.join("data/config.json"))? {
        serde_json::from_value::<md_core::config::HarnessConfig>(raw)
            .context("invalid backed-up config")?;
    }
    let home = stage.join("home");
    if let Some(mut roster) = optional_json(&home.join("roster.json"))? {
        normalize_roster(&mut roster)?;
    }
    if let Some(doc) = optional_json(&home.join("hive/registry.json"))?
        && let Some(problem) = shape_problem(&doc, JsonShape::Registry)
    {
        anyhow::bail!("invalid backed-up registry: {problem}");
    }
    for file in ["tasks.json", "tasks-archive.json"] {
        if let Some(doc) = optional_json(&home.join("hive").join(file))? {
            let tasks = doc["tasks"]
                .as_array()
                .with_context(|| format!("Invalid task list in {file}"))?;
            let mut ids = HashSet::new();
            for task in tasks {
                ensure!(task.is_object(), "Invalid task record in {file}");
                // Hive assigns keys to legacy cards without an ID.
                if let Some(id) = task["id"]
                    .as_str()
                    .map(str::trim)
                    .filter(|id| !id.is_empty())
                {
                    ensure!(ids.insert(id), "Duplicate task ID in {file}");
                }
            }
        }
    }
    Ok(())
}

pub(super) fn normalize_roster(doc: &mut Value) -> anyhow::Result<()> {
    let roster = doc
        .as_object_mut()
        .context("backed-up roster must be an object")?;
    for list in ["agents", "archived", "restorable"] {
        roster
            .entry(list)
            .or_insert_with(|| Value::Array(Vec::new()));
    }
    serde_json::from_value::<RosterSnapshot>(doc.clone()).context("invalid backed-up roster")?;
    Ok(())
}

// Never rewrite free text, questions, receipts or historical decisions.
pub(super) fn relocate_cards(
    staged: &Path,
    prefixes: &[String],
    target: &str,
) -> anyhow::Result<()> {
    if prefixes.is_empty() {
        return Ok(());
    }
    for file in ["tasks.json", "tasks-archive.json"] {
        let path = staged.join("hive").join(file);
        let Some(mut ledger) = optional_json(&path)? else {
            continue;
        };
        for task in ledger["tasks"]
            .as_array_mut()
            .context("invalid task list")?
        {
            for key in ["cwd", "expectedArtifacts", "artifacts"] {
                if let Some(field) = task.get_mut(key) {
                    rewrite_path_in_value(field, prefixes, target);
                }
            }
            for key in ["workspace", "repo"] {
                if let Some(field) = task.get_mut("integration").and_then(|v| v.get_mut(key)) {
                    rewrite_path_in_value(field, prefixes, target);
                }
            }
        }
        fs::write(path, serde_json::to_vec_pretty(&ledger)?)?;
    }
    Ok(())
}
