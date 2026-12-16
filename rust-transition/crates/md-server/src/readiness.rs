//! Readiness probes yield briefly to other database readers.
use crate::state::AppState;
use axum::{Json, extract::State, http::StatusCode};

async fn storage_ready(state: &AppState) -> bool {
    // A concurrent diagnostics read can briefly own the DB. Yield without
    // holding either guard and recheck maintenance on every attempt.
    for attempt in 0..=4 {
        if attempt > 0 {
            tokio::time::sleep(std::time::Duration::from_millis(5)).await;
        }
        let Ok(_maintenance) = state.maintenance.try_read() else {
            return false;
        };
        if let Some(db) = state.db.try_lock() {
            return db.ready();
        }
    }
    false
}

pub(super) async fn ready(State(state): State<AppState>) -> (StatusCode, Json<serde_json::Value>) {
    let ok = crate::hive_poller::poller_ready() && storage_ready(&state).await;
    (
        if ok {
            StatusCode::OK
        } else {
            StatusCode::SERVICE_UNAVAILABLE
        },
        Json(serde_json::json!({"ok":ok})),
    )
}

#[cfg(test)]
mod readiness_tests {
    use super::*;
    use std::task::{Context, Waker};

    #[test]
    fn readiness_tolerates_a_brief_reader_but_rejects_maintenance_and_sustained_contention() {
        let runtime = tokio::runtime::Builder::new_current_thread()
            .enable_time()
            .build()
            .unwrap();
        let _entered = runtime.enter();
        let scratch =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "md-readiness").unwrap();
        let state = AppState::test_in(&scratch.0);
        let reader = state.db.lock();
        let mut probe = std::pin::pin!(storage_ready(&state));
        assert!(
            probe
                .as_mut()
                .poll(&mut Context::from_waker(Waker::noop()))
                .is_pending()
        );
        drop(reader);
        assert!(runtime.block_on(probe));

        let _reader = state.db.lock();
        assert!(!runtime.block_on(storage_ready(&state)));
        let _maintenance = state.maintenance.try_write().unwrap();
        let mut probe = std::pin::pin!(storage_ready(&state));
        assert_eq!(
            probe.as_mut().poll(&mut Context::from_waker(Waker::noop())),
            std::task::Poll::Ready(false)
        );
    }
}
