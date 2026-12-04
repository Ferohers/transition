//! Idempotent mission scheduler.
//!
//! Every scheduled run is an *occurrence* with a stable ID derived only from persisted
//! state (`mission-<id>-<dueAt>`). The ID is the queue dedupe key and the primary key of
//! the `scheduled_occurrences` ledger, committed in the same SQLite transaction as the
//! queue row. `lastFiredAt` is bookkeeping applied afterwards, so:
//! - a crash or failed config write before it just re-presents the same occurrence,
//!   which the ledger recognises and never dispatches twice;
//! - a failed dispatch records nothing, so the run is retried instead of skipped;
//! - a slow or down agent is never flooded: while an earlier occurrence of the same
//!   mission is still queued, the new one is recorded as `coalesced` and not queued.

use crate::{
    hive_poller_maintenance::execute_context_trigger,
    routes_hive::now_ms,
    state::AppState,
};
use md_db::{EnqueueRequest, QueueItemKind};
use md_hive::manager::project_folder_name;
use serde_json::{Value, json};
use std::path::Path;

const LEDGER_RETENTION_MS: u64 = 30 * 24 * 3_600_000;

pub(crate) fn interval_ms(m: &Value) -> u64 {
    m.get("intervalMs")
        .and_then(Value::as_u64)
        .filter(|&n| n > 0)
        .or_else(|| {
            m.get("intervalMinutes")
                .and_then(Value::as_u64)
                .filter(|&n| n > 0)
                .map(|mins| mins * 60_000)
        })
        .unwrap_or(0)
}

/// The occurrence now due, as its `dueAt`, or `None` while the interval has not elapsed.
/// Derived purely from persisted `lastFiredAt`, so retries compute the same value.
pub(crate) fn due_at(last_fired: u64, interval: u64, now: u64) -> Option<u64> {
    if interval == 0 {
        return None;
    }
    if last_fired == 0 {
        return Some(now - now % interval);
    }
    let due = last_fired.saturating_add(interval);
    (due <= now).then_some(due)
}

pub(crate) fn occurrence_id(mission_id: &str, due_at: u64) -> String {
    format!("mission-{}-{due_at}", project_folder_name(mission_id))
}

enum Outcome {
    /// Accepted now (or already recorded earlier) at this time; advance `lastFiredAt`.
    Recorded(u64),
    /// Nothing to record yet; retry on the next tick.
    Retry,
}

fn target_unavailable(state: &AppState, target: &str) -> bool {
    target != "god"
        && (state.ended_agents.lock().contains_key(target)
            || state
                .hive
                .lock()
                .registry()
                .get("agents")
                .and_then(|a| a.get(target))
                .and_then(|a| a.get("archived"))
                .and_then(Value::as_bool)
                .unwrap_or(false))
}

fn is_temp(to: &str) -> bool {
    to == "temp" || to.starts_with("temp:")
}

fn dispatch(state: &AppState, m: &Value, mission_id: &str, due: u64, now: u64) -> Outcome {
    let occ = occurrence_id(mission_id, due);
    if let Ok(Some((_, accepted_at))) = state.db.lock().scheduled_occurrence(&occ) {
        return Outcome::Recorded(accepted_at as u64);
    }
    let kind = m.get("kind").and_then(Value::as_str).unwrap_or("");
    let auto_compact = m.get("autoCompact").and_then(Value::as_bool).unwrap_or(false);
    let label = m.get("label").and_then(Value::as_str).unwrap_or(mission_id);
    let body = m.get("body").and_then(Value::as_str).unwrap_or("");
    let to = m
        .get("to")
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("god");
    let target = if is_temp(to) { "god" } else { to };
    let accept = |outcome: &str, enqueue: Option<EnqueueRequest>| {
        state
            .db
            .lock()
            .accept_scheduled_occurrence(&occ, mission_id, due as i64, target, outcome, enqueue, now as i64)
    };

    if kind != "compact" {
        state.sync_hive_home();
        if is_temp(to) {
            let Some(home) = state.harness_home() else {
                return Outcome::Retry;
            };
            if !spawn_request(&home, &occ, label, body, to) {
                return Outcome::Retry;
            }
            if accept("spawn-request", None).is_err() {
                return Outcome::Retry;
            }
        } else {
            if target_unavailable(state, target) {
                return Outcome::Retry;
            }
            let busy = state.db.lock().mission_has_active_item(target, &project_folder_name(mission_id));
            if busy.unwrap_or(false) {
                // The agent is still working through an earlier run: do not pile up.
                return match accept("coalesced", None) {
                    Ok(_) => Outcome::Recorded(now),
                    Err(_) => Outcome::Retry,
                };
            }
            let msg = json!({ "id": occ, "to": target, "act": "request", "subject": label, "body": body });
            let saved = state.hive.lock().send_message(msg, "scheduler");
            let Ok(saved) = saved else {
                return Outcome::Retry;
            };
            let req = EnqueueRequest {
                agent_id: target.to_string(),
                kind: QueueItemKind::InboxWake,
                priority: Some(1),
                text: format!("[SCHEDULED MISSION: {label}]\n{body}"),
                source: "scheduler".to_string(),
                provider_hint: None,
                precondition: Some("inbox-nonempty".to_string()),
                dedupe_key: Some(occ.clone()),
                meta_json: Some(json!({ "occurrenceId": occ, "missionId": mission_id, "dueAt": due })),
                now_ms: now as i64,
            };
            match accept("queued", Some(req)) {
                Ok(Some(item)) => {
                    state.emit("hive:message", saved);
                    if let Some(item) = item {
                        state.emit(
                            "queue:changed",
                            json!({ "agentId": target, "item": item }),
                        );
                    }
                    state.delivery.notify(state, target);
                }
                Ok(None) => {}
                Err(_) => return Outcome::Retry,
            }
        }
    } else if accept("compact", None).is_err() {
        return Outcome::Retry;
    }

    if kind == "compact" || auto_compact {
        let ctx = {
            let mut cfg = state.config.lock();
            crate::routes_catalog::merged_context_trigger(cfg.read().extra.get("contextTrigger"))
        };
        let rule = ctx.get("compact").cloned().unwrap_or_else(|| json!({ "enabled": true }));
        state.emit("context:trigger", json!({ "action": "compact", "rule": rule }));
        let only = (kind == "compact" && !is_temp(to)).then_some(to);
        execute_context_trigger(state, "compact", &rule, only, now);
    }
    Outcome::Recorded(now)
}

/// Writes the spawn request once. An existing request, or one already processed
/// (`.done` / `.failed`), counts as accepted, so a retry never launches a second worker.
fn spawn_request(home: &Path, occ: &str, label: &str, body: &str, to: &str) -> bool {
    let dir = home.join("hive").join("spawn-requests");
    let fname = format!("{occ}.json");
    if dir.join(&fname).exists()
        || dir.join(".done").join(&fname).exists()
        || dir.join(".failed").join(&fname).exists()
    {
        return true;
    }
    let cwd = home.join("hive").join("projects").join(occ);
    let doc = json!({
        "name": label,
        "objective": body,
        "cwd": cwd.to_string_lossy(),
        "cloneOf": to.strip_prefix("temp:").filter(|s| !s.is_empty()),
        "occurrenceId": occ,
    });
    md_core::repo_fs::atomic_write_string(&dir.join(&fname), &doc.to_string()).is_ok()
}

/// Sets `lastFiredAt` for just the named missions against the *current* config.
fn record_fired(state: &AppState, fired: &[(String, u64)]) {
    let mut store = state.config.lock();
    let cfg = store.read();
    let mut missions = cfg
        .extra
        .get("missions")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    for (id, at) in fired {
        for m in missions.iter_mut() {
            if m.get("id").and_then(Value::as_str).unwrap_or("mission") == id
                && let Some(o) = m.as_object_mut()
            {
                o.insert("lastFiredAt".to_string(), json!(at));
            }
        }
    }
    if let Ok(next) = store.update(json!({ "missions": missions })) {
        drop(store);
        state.emit("missions:updated", json!({ "ok": true }));
        if let Ok(v) = serde_json::to_value(&next) {
            state.emit("config:changed", v);
        }
    }
}

pub(crate) fn run(state: &AppState) {
    let now = now_ms();
    let missions: Vec<Value> = {
        let mut store = state.config.lock();
        store
            .read()
            .extra
            .get("missions")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default()
    };
    let mut fired = Vec::new();
    for m in &missions {
        if !m.get("enabled").and_then(Value::as_bool).unwrap_or(false) {
            continue;
        }
        let id = m.get("id").and_then(Value::as_str).unwrap_or("mission");
        let last = m.get("lastFiredAt").and_then(Value::as_u64).unwrap_or(0);
        let Some(due) = due_at(last, interval_ms(m), now) else {
            continue;
        };
        // One broken mission or agent never blocks the others.
        if let Outcome::Recorded(at) = dispatch(state, m, id, due, now) {
            fired.push((id.to_string(), at));
        }
    }
    if !fired.is_empty() {
        record_fired(state, &fired);
    }
    let _ = state
        .db
        .lock()
        .prune_scheduled_occurrences(now.saturating_sub(LEDGER_RETENTION_MS) as i64);
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn due_time_comes_only_from_persisted_state() {
        assert_eq!(due_at(1_000, 500, 1_499), None);
        assert_eq!(due_at(1_000, 500, 1_500), Some(1_500));
        // Same persisted lastFiredAt at any later retry gives the same occurrence.
        assert_eq!(due_at(1_000, 500, 9_999), Some(1_500));
        assert_eq!(due_at(0, 500, 1_234), Some(1_000));
        assert_eq!(due_at(0, 500, 1_499), Some(1_000));
        assert_eq!(due_at(5, 0, 99), None);
    }

    #[test]
    fn occurrence_ids_are_stable_and_safe() {
        assert_eq!(occurrence_id("Daily Report", 42), "mission-daily-report-42");
        assert!(md_core::repo_fs::is_safe_id(&occurrence_id("a/b c", 7)));
    }

    fn set_missions(state: &AppState, missions: Value) {
        state.config.lock().update(json!({ "missions": missions })).unwrap();
    }

    fn last_fired(state: &AppState) -> u64 {
        let mut c = state.config.lock();
        c.read().extra["missions"][0]["lastFiredAt"].as_u64().unwrap()
    }

    fn mission(to: &str, last: u64) -> Value {
        json!([{ "id": "daily", "enabled": true, "intervalMinutes": 1, "to": to,
                 "label": "Daily", "body": "go", "lastFiredAt": last }])
    }

    #[tokio::test]
    async fn a_lost_last_fired_write_never_repeats_or_skips_a_run() {
        let (tmp, _home, state) = crate::routes_hive::tests::hive_test_state("sched-retry");
        state.hive.lock().ensure_hive().unwrap();
        set_missions(&state, mission("god", 1));
        run(&state);
        let items = state.db.lock().list_outbound(Some("god"), true).unwrap();
        assert_eq!(items.len(), 1);
        assert_eq!(items[0].dedupe_key.as_deref(), Some("mission-daily-60001"));
        let fired = last_fired(&state);
        assert!(fired > 1);

        // Simulate the follow-up write being lost, then a restart: same occurrence returns.
        set_missions(&state, mission("god", 1));
        run(&state);
        assert_eq!(state.db.lock().list_outbound(Some("god"), true).unwrap().len(), 1);
        let msgs = state.hive.lock().inbox("god").iter().filter(|m| m["subject"] == "Daily").count();
        assert_eq!(msgs, 1);
        assert_eq!(last_fired(&state), fired, "the ledger restores the recorded time");
        state.pty.kill_all();
        std::fs::remove_dir_all(&tmp).ok();
    }

    #[tokio::test]
    async fn a_slow_agent_is_not_flooded_by_later_occurrences() {
        let (tmp, _home, state) = crate::routes_hive::tests::hive_test_state("sched-busy");
        state.hive.lock().ensure_hive().unwrap();
        set_missions(&state, mission("god", 1));
        run(&state);
        // Next interval arrives while the first run is still queued.
        set_missions(&state, mission("god", now_ms() - 120_000));
        run(&state);
        assert_eq!(state.db.lock().list_outbound(Some("god"), true).unwrap().len(), 1);
        state.pty.kill_all();
        std::fs::remove_dir_all(&tmp).ok();
    }

    #[tokio::test]
    async fn a_temp_mission_launches_one_worker_even_if_retried_after_it_ran() {
        let (tmp, home, state) = crate::routes_hive::tests::hive_test_state("sched-temp");
        state.hive.lock().ensure_hive().unwrap();
        set_missions(&state, mission("temp", 1));
        run(&state);
        let dir = home.join("hive/spawn-requests");
        let file = dir.join("mission-daily-60001.json");
        assert!(file.is_file());
        // The worker finished and its request was archived; a retry must not recreate it.
        std::fs::create_dir_all(dir.join(".done")).unwrap();
        std::fs::rename(&file, dir.join(".done/mission-daily-60001.json")).unwrap();
        set_missions(&state, mission("temp", 1));
        run(&state);
        assert!(!file.exists());
        state.pty.kill_all();
        std::fs::remove_dir_all(&tmp).ok();
    }
}
