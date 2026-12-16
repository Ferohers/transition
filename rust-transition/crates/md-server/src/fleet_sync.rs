//! Coalesced background synchronizer for `hive/fleet.json` and `system:flowHealth` snapshots.
//!
//! High-frequency hook and UI routes call [`FleetSyncCoordinator::notify_dirty`] rather than
//! scanning OpenCode SQLite and provider transcript directories inline on Tokio worker threads.

use crate::state::AppState;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use tokio::sync::Notify;

const DEFAULT_DEBOUNCE_MS: u64 = 250;

#[derive(Debug)]
struct Inner {
    notify: Notify,
    dirty: AtomicBool,
    flow_health: AtomicBool,
    started: AtomicBool,
    flush_count: AtomicU64,
    debounce_ms: u64,
}

/// The writer keeps only a timestamp. Every pass recomputes the whole
/// roster and compares the canonical bytes with the file on this floor.
#[derive(Debug, Default)]
pub(crate) struct FleetWriter {
    last_publish: Option<u64>,
}

impl FleetWriter {
    fn stamp(doc: &mut serde_json::Value, ts: u64) {
        doc["ts"] = ts.into();
        if let Some(rows) = doc["agents"].as_array_mut() {
            for row in rows {
                row["lastActiveSecAgo"] = row["lastActiveAt"]
                    .as_u64()
                    .map(|last| ts.saturating_sub(last) / 1000)
                    .into();
            }
        }
    }

    pub(crate) fn publish(&mut self, path: &std::path::Path, mut doc: serde_json::Value, now: u64) {
        const HEARTBEAT_MS: u64 = 30_000;
        if let Some(previous) = self.last_publish
            && now
                .checked_sub(previous)
                .is_some_and(|age| age < HEARTBEAT_MS)
        {
            Self::stamp(&mut doc, previous);
            if let Ok(expected) = serde_json::to_vec_pretty(&doc)
                && std::fs::metadata(path).is_ok_and(|m| m.len() == expected.len() as u64)
                && std::fs::read(path).is_ok_and(|stored| stored == expected)
            {
                return;
            }
        }
        Self::stamp(&mut doc, now);
        if md_core::repo_fs::atomic_write_json(path, &doc).is_ok() {
            self.last_publish = Some(now);
        }
    }
}

pub(crate) fn activity_age(row: &serde_json::Value, now: u64) -> Option<u64> {
    row["lastActiveAt"]
        .as_u64()
        .map(|t| now.saturating_sub(t) / 1000)
        .or_else(|| row["lastActiveSecAgo"].as_u64())
}

/// Debounces and serializes background `fleet.json` + `flowHealth` refreshes off the async runtime.
#[derive(Clone, Debug)]
pub struct FleetSyncCoordinator {
    inner: Arc<Inner>,
    pub(crate) writer: Arc<parking_lot::Mutex<FleetWriter>>,
}

impl Default for FleetSyncCoordinator {
    fn default() -> Self {
        Self::new()
    }
}

impl FleetSyncCoordinator {
    pub fn new() -> Self {
        Self::with_debounce_ms(DEFAULT_DEBOUNCE_MS)
    }

    pub fn with_debounce_ms(debounce_ms: u64) -> Self {
        Self {
            writer: Default::default(),
            inner: Arc::new(Inner {
                notify: Notify::new(),
                dirty: AtomicBool::new(false),
                flow_health: AtomicBool::new(false),
                started: AtomicBool::new(false),
                flush_count: AtomicU64::new(0),
                debounce_ms,
            }),
        }
    }

    /// Marks fleet state dirty and schedules a debounced `spawn_blocking` refresh.
    ///
    /// Safe to call from both async Tokio contexts and synchronous tests (`Handle::try_current`).
    pub fn notify_dirty(&self, state: &AppState, include_flow_health: bool) {
        if include_flow_health {
            self.inner.flow_health.store(true, Ordering::Release);
        }
        self.inner.dirty.store(true, Ordering::Release);
        self.ensure_worker_started(state);
        self.inner.notify.notify_one();
    }

    /// Starts the background coalescing worker once (if a Tokio runtime is active).
    pub fn ensure_worker_started(&self, state: &AppState) {
        if self.inner.started.load(Ordering::Acquire) {
            return;
        }
        let Ok(handle) = tokio::runtime::Handle::try_current() else {
            return;
        };
        if self
            .inner
            .started
            .compare_exchange(false, true, Ordering::AcqRel, Ordering::Acquire)
            .is_err()
        {
            return;
        }
        let coord = self.clone();
        let st = state.clone();
        handle.spawn(async move {
            coord.run_loop(st).await;
        });
    }

    #[cfg(test)]
    pub(crate) fn flush_count(&self) -> u64 {
        self.inner.flush_count.load(Ordering::Acquire)
    }

    async fn run_loop(self, state: AppState) {
        loop {
            while !self.inner.dirty.load(Ordering::Acquire) {
                self.inner.notify.notified().await;
            }
            if self.inner.debounce_ms > 0 {
                tokio::time::sleep(std::time::Duration::from_millis(self.inner.debounce_ms)).await;
            }
            let _maintenance = state.maintenance.read().await;
            if !self.inner.dirty.swap(false, Ordering::AcqRel) {
                continue;
            }
            let want_flow = self.inner.flow_health.swap(false, Ordering::AcqRel);
            let st = state.clone();
            let _ = tokio::task::spawn_blocking(move || {
                crate::hive_bootstrap::sync_fleet_json(&st);
                if want_flow {
                    crate::routes_diagnostics::emit_flow_health(&st);
                }
            })
            .await;
            self.inner.flush_count.fetch_add(1, Ordering::AcqRel);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn quiet_fleet_does_not_replace_a_current_snapshot() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("quiet-fleet");
        let file = home.join("hive/fleet.json");
        crate::hive_bootstrap::sync_fleet_json(&state);
        let initial = std::fs::read(&file).unwrap();
        std::thread::sleep(std::time::Duration::from_millis(10));
        crate::hive_bootstrap::sync_fleet_json(&state);
        assert!(std::fs::read(&file).unwrap() == initial, "idle rewrite");
        std::fs::write(&file, "{").unwrap();
        crate::hive_bootstrap::sync_fleet_json(&state);
        assert!(
            serde_json::from_slice::<serde_json::Value>(&std::fs::read(&file).unwrap()).is_ok()
        );
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn heartbeat_preserves_activity_age_and_never_masks_real_changes() {
        let scratch =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "fleet-age").unwrap();
        let file = scratch.0.join("fleet.json");
        let read =
            || serde_json::from_slice::<serde_json::Value>(&std::fs::read(&file).unwrap()).unwrap();
        let mut writer = FleetWriter::default();
        let mut doc =
            serde_json::json!({"agents":[{"id":"designer","lastActiveAt":1000,"onHold":false}]});
        writer.publish(&file, doc.clone(), 10_000);
        writer.publish(&file, doc.clone(), 39_999);
        let snap = read();
        assert_eq!(snap["ts"], 10_000);
        assert_eq!(snap["agents"][0]["lastActiveSecAgo"], 9);
        assert_eq!(activity_age(&snap["agents"][0], 39_999), Some(38));
        writer.publish(&file, doc.clone(), 40_000);
        assert_eq!(read()["ts"], 40_000);
        doc["agents"][0]["onHold"] = true.into();
        writer.publish(&file, doc.clone(), 40_001);
        assert_eq!(read()["agents"][0]["onHold"], true);
        doc["agents"][0]["lastActiveAt"] = 1001.into();
        writer.publish(&file, doc.clone(), 40_002);
        assert_eq!(read()["agents"][0]["lastActiveAt"], 1001);
        writer.publish(&file, doc, 20_000);
        assert_eq!(read()["ts"], 20_000);
    }

    #[tokio::test]
    async fn coalesces_burst_of_dirty_notifications_into_single_background_flush() {
        let root = std::env::temp_dir().join(format!(
            "md-fleet-sync-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let ws = root.join("ws");
        std::fs::create_dir_all(&ws).unwrap();

        let mut state = AppState::test_in(&root);
        state.fleet_sync = FleetSyncCoordinator::with_debounce_ms(30);
        state
            .config
            .lock()
            .update(serde_json::json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();
        state
            .hive
            .lock()
            .sync_roster(
                &[serde_json::json!({
                    "id": "god",
                    "isGod": true,
                    "name": "Altan",
                    "provider": "claude",
                    "cwd": ws.to_string_lossy().into_owned(),
                })],
                &[],
            )
            .unwrap();

        let mut rx = state.events_tx.subscribe();
        // Fire 20 dirty notifications inside a single burst; only the first requests flowHealth,
        // yet the coalesced flush must still emit system:flowHealth and write fleet.json once.
        state.fleet_sync.notify_dirty(&state, true);
        for _ in 0..19 {
            state.fleet_sync.notify_dirty(&state, false);
        }

        let saw_flow = tokio::time::timeout(std::time::Duration::from_secs(3), async {
            while let Ok(ev) = rx.recv().await {
                if ev.channel == "system:flowHealth" {
                    return true;
                }
            }
            false
        })
        .await
        .expect("coalesced flush should emit system:flowHealth promptly");
        // Wait for flush_count increment directly after emit_flow_health returns.
        while state.fleet_sync.flush_count() < 1 {
            tokio::task::yield_now().await;
        }

        assert_eq!(state.fleet_sync.flush_count(), 1);
        assert!(root.join("hive/fleet.json").is_file());
        assert!(
            saw_flow,
            "coalesced flush should retain flowHealth flag across notifications"
        );

        std::fs::remove_dir_all(&root).ok();
    }
}
