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

/// Debounces and serializes background `fleet.json` + `flowHealth` refreshes off the async runtime.
#[derive(Clone, Debug)]
pub struct FleetSyncCoordinator {
    inner: Arc<Inner>,
    pub(crate) writer: Arc<parking_lot::Mutex<()>>,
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
        assert!(saw_flow, "coalesced flush should retain flowHealth flag across notifications");

        std::fs::remove_dir_all(&root).ok();
    }
}
