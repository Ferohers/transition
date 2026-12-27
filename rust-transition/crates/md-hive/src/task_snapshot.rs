//! One immutable, validated ledger for background scans of a quiet floor.
//! Mutations, dispatch admission and final receipt checks still read the file.
use super::HiveManager;
use md_core::damaged::FileIdentity;
use serde_json::Value;
use std::sync::Arc;

pub(super) struct Snapshot {
    id: FileIdentity,
    ledger: Arc<Value>,
    stamp: Option<String>,
}

impl std::fmt::Debug for Snapshot {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        f.debug_struct("Snapshot")
            .field("id", &self.id)
            .finish_non_exhaustive()
    }
}

impl HiveManager {
    pub fn task_snapshot(&mut self) -> Arc<Value> {
        self.snapshot_at(md_core::time::now_ms())
    }

    /// A new floor may have no ledger yet. Diagnostics must distinguish that
    /// from an unreadable file instead of announcing an empty, healthy floor.
    pub fn monitored_tasks(&mut self) -> (Arc<Value>, bool) {
        self.checked_snapshot_at(md_core::time::now_ms())
    }

    /// A comparison key for the browser only. Reuse it under exactly the same
    /// validation rules as the immutable ledger. Never stamp a failed read.
    pub fn browser_tasks(&mut self, since: Option<&str>) -> Option<Value> {
        use std::hash::{DefaultHasher, Hash, Hasher};
        let (ledger, valid) = self.monitored_tasks();
        if !valid || !ledger["tasks"].is_array() {
            return None;
        }
        let Some(since) = since else {
            return Some(Arc::unwrap_or_clone(ledger));
        };
        let revision = || {
            let mut hash = DefaultHasher::new();
            self.home.hash(&mut hash);
            let scope = hash.finish();
            ledger.hash(&mut hash);
            format!("{scope:016x}.{:016x}", hash.finish())
        };
        let stamp = match &mut self.snapshot {
            Some(saved) => saved.stamp.get_or_insert_with(revision).clone(),
            None => revision(),
        };
        if stamp == since {
            return Some(serde_json::json!({"stamp": stamp}));
        }
        // A fresh floor can start without a file. Losing one on the same
        // floor must not erase a board already displayed in the browser.
        if ledger["tasks"].as_array()?.is_empty()
            && since.split('.').next() == stamp.split('.').next()
            && !matches!(self.root()?.join("tasks.json").try_exists(), Ok(true))
        {
            return None;
        }
        let mut result = Arc::unwrap_or_clone(ledger);
        result["stamp"] = Value::String(stamp);
        Some(result)
    }

    fn snapshot_at(&mut self, now: u64) -> Arc<Value> {
        self.checked_snapshot_at(now).0
    }

    fn checked_snapshot_at(&mut self, now: u64) -> (Arc<Value>, bool) {
        let Some(root) = self.root() else {
            return (Arc::new(self.tasks()), true);
        };
        let path = root.join("tasks.json");
        let before = FileIdentity::of(&path);
        if let Some(saved) = &self.snapshot
            && Some(&saved.id) == before.as_ref()
        {
            return (Arc::clone(&saved.ledger), true);
        }
        self.snapshot = None;
        let Some((value, migrated)) = self.validated_tasks(&root) else {
            let missing = before.is_none() && matches!(path.try_exists(), Ok(false));
            return (Arc::new(serde_json::json!({"tasks":[]})), missing);
        };
        let ledger = Arc::new(value);
        // Avoid caching rapid same-clock writes on coarse filesystems. A
        // migration can also return in-memory IDs after a failed write.
        if let Some(id) = before
            && !migrated
            && id.size <= 2 * 1024 * 1024
            && id.ctime_ns > 0
            && now.saturating_sub(id.ctime_ns as u64 / 1_000_000) >= 2_000
            && FileIdentity::of(&path).as_ref() == Some(&id)
        {
            self.snapshot = Some(Snapshot {
                id,
                ledger: Arc::clone(&ledger),
                stamp: None,
            });
        }
        (ledger, true)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;
    use std::fs;

    #[test]
    fn scans_refresh_on_edits_damage_repair_and_floor_switches() {
        let dir = std::env::temp_dir().join(format!("md-snapshot-{}", uuid::Uuid::new_v4()));
        let mut hive = HiveManager::new(Some(dir.clone()));
        let path = hive.ensure_hive().unwrap().join("tasks.json");
        let first = json!({"tasks":[{"id":"a","status":"todo"}],"_history":{"next":1}});
        fs::write(&path, first.to_string()).unwrap();
        fs::File::open(&path)
            .unwrap()
            .set_modified(std::time::UNIX_EPOCH)
            .unwrap();
        hive.snapshot_at(0);
        assert!(hive.snapshot.is_none());
        let old = hive.snapshot_at(u64::MAX);
        let initial = hive.browser_tasks(Some("")).unwrap();
        let stamp = initial["stamp"].as_str();
        assert!(hive.snapshot.as_ref().unwrap().stamp.is_some());
        let mut restarted = HiveManager::new(Some(dir.clone()));
        assert_eq!(restarted.browser_tasks(stamp), Some(json!({"stamp":stamp})));
        assert!(old.get("_history").is_none());
        hive.set_home(Some(dir.clone()));
        assert!(Arc::ptr_eq(&old, &hive.task_snapshot()));
        fs::write(&path, first.to_string().replace("todo", "done")).unwrap();
        let next = hive.snapshot_at(u64::MAX);
        assert_eq!(next["tasks"][0]["status"], "done");
        assert_eq!(old["tasks"][0]["status"], "todo");
        md_core::repo_fs::atomic_write_json(&path, &first).unwrap();
        assert_eq!(hive.snapshot_at(u64::MAX)["tasks"][0]["status"], "todo");
        fs::write(&path, "{").unwrap();
        assert_eq!(hive.snapshot_at(u64::MAX)["tasks"], json!([]));
        assert!(hive.snapshot.is_none());
        assert!(!hive.integrity_issues().is_empty());
        fs::write(&path, r#"{"tasks":[{"title":"needs id"}]}"#).unwrap();
        assert!(hive.snapshot_at(u64::MAX)["tasks"][0]["id"].is_string());
        assert!(hive.snapshot.is_none());
        hive.snapshot_at(u64::MAX);
        assert!(hive.snapshot.is_some());
        fs::remove_file(&path).unwrap();
        assert!(hive.browser_tasks(stamp).is_none(), "a missing ledger must not clear an existing board");
        assert_eq!(hive.task_snapshot()["tasks"], json!([]));
        fs::write(&path, first.to_string()).unwrap();
        hive.snapshot_at(u64::MAX);
        hive.set_home(Some(dir.join("second")));
        assert!(hive.snapshot.is_none());
        assert_eq!(hive.browser_tasks(stamp).unwrap()["tasks"], json!([]));
        assert_eq!(hive.task_snapshot()["tasks"], json!([]));
        let large = hive.ensure_hive().unwrap().join("tasks.json");
        fs::write(
            large,
            json!({"tasks":[{"id":"b","body":"x".repeat(2 * 1024 * 1024)}]}).to_string(),
        )
        .unwrap();
        assert_eq!(hive.snapshot_at(u64::MAX)["tasks"][0]["id"], "b");
        assert!(hive.snapshot.is_none());
        fs::remove_dir_all(dir).unwrap();
    }
}
