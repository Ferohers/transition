//! Called only inside the existing poller's pause, capability and quota guards.
//! No new queue entries or PTY submissions. The delivery actor owns admission.
use super::*;
use serde_json::json;

fn alert(state: &AppState, agent: &str, kind: &str, detail: &str) -> bool {
    let to = if agent == "god" { "human" } else { "god" };
    let message = json!({"id":format!("watch-{kind}"),"to":to,"act":"inform",
        "subject":format!("Office needs help with {agent}"),"body":detail});
    if crate::routes_hive::send_hive_message(state, message.clone(), "office").is_ok() {
        return true;
    }
    if to == "human" {
        return false;
    }
    let mut fallback = message;
    fallback["to"] = json!("human");
    crate::routes_hive::send_hive_message(state, fallback, "office").is_ok()
}

pub(super) fn try_launch(state: &AppState, agent: &str, now: u64, launch: impl FnOnce() -> bool) {
    let key = format!("office.launch.{agent}");
    let Ok(record) = state.db.lock().get_kv(&key) else {
        return;
    };
    let record = record.unwrap_or(Value::Null);
    let count = record["failures"].as_u64().unwrap_or(0);
    if count >= 3 || record["next"].as_u64().unwrap_or(0) > now {
        return;
    }
    if launch() {
        if count > 0 {
            let _ = state.db.lock().set_kv(&key, &Value::Null);
        }
        return;
    }
    let incident = record["incident"].as_u64().unwrap_or(now);
    let wait = if count == 0 { 60_000 } else { 180_000 };
    let _ = state.db.lock().set_kv(
        &key,
        &json!({"incident":incident,"failures":count+1,"next":now+wait}),
    );
    if count == 2 {
        alert(
            state,
            agent,
            &format!("launch-{agent}-{incident}"),
            "Three automatic starts failed. Check the provider and workspace, then start the agent manually. Its inbox is preserved.",
        );
    }
}

pub(super) fn clear_launch_failure(state: &AppState, agent: &str) {
    let key = format!("office.launch.{agent}");
    let db = state.db.lock();
    if matches!(db.get_kv(&key),Ok(Some(v)) if v.is_object()) {
        let _ = db.set_kv(&key, &Value::Null);
    }
}

#[derive(Debug, PartialEq)]
enum Action {
    Wake,
    Review,
    Wait,
}

fn decide(row: &md_db::ReceiptStatus, now: i64, nudged: bool) -> Action {
    let age = now.saturating_sub(row.updated_at);
    if row.state == "uncertain" || row.state == "stuck" {
        return Action::Review;
    }
    if row.state == "queued"
        && row.due <= now
        && !row.submitted
        && row.ownership.is_none()
        && !nudged
        && age >= 180_000
    {
        return Action::Wake;
    }
    if age >= 1_200_000 && row.updated_at > 0 && row.due <= now && row.state != "cancelled" {
        return Action::Review;
    }
    Action::Wait
}

pub(super) fn check_assignments(state: &AppState, agent: &str, cards: &[Value], now: u64) {
    for card in cards.iter().filter(|c| {
        c["assignee"] == agent
            && c["status"] == "doing"
            && !c["pendingHandoff"].is_string()
            && !md_hive::dag::task_is_stopped(c)
            && c["stopPending"] != true
    }) {
        let (Some(receipt), Some(id)) = (card["assignmentReceipt"].as_str(), card["id"].as_str())
        else {
            continue;
        };
        let Ok(Some(row)) = state.db.lock().receipt_status(agent, receipt) else {
            continue;
        };
        if decide(&row, now as i64, false) == Action::Wait {
            continue;
        }
        let key = format!("office.watch.{receipt}");
        let Ok(previous) = state.db.lock().get_kv(&key) else {
            continue;
        };
        if previous.as_ref().is_some_and(|v| v == "review") {
            continue;
        }
        match decide(&row, now as i64, previous.is_some()) {
            Action::Wake => {
                if let Ok(handle) = tokio::runtime::Handle::try_current() {
                    state.delivery.wake_queue(handle, state, agent);
                    let _ = state.db.lock().set_kv(&key, &json!("nudged"));
                }
            }
            Action::Review => {
                if !matches!(row.state.as_str(), "uncertain" | "stuck")
                    && state
                        .hooks
                        .proof
                        .lock()
                        .activity_seen(agent, now.saturating_sub(1_200_000))
                {
                    continue;
                }
                if alert(
                    state,
                    agent,
                    receipt,
                    &format!(
                        "Review task {id}. Delivery state is {}. Check the current worker and receipt before reassigning. Office has not replayed the prompt.",
                        row.state
                    ),
                ) {
                    let _ = state.db.lock().set_kv(&key, &json!("review"));
                }
            }
            Action::Wait => (),
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn never_replay_ambiguous_or_owned_work() {
        let mut row = md_db::ReceiptStatus {
            state: "queued".into(),
            attempts: 1,
            updated_at: 1,
            due: 1,
            submitted: false,
            ownership: None,
        };
        assert_eq!(decide(&row, 180_001, false), Action::Wake);
        assert_eq!(decide(&row, 180_001, true), Action::Wait);
        row.submitted = true;
        assert_eq!(decide(&row, 180_001, false), Action::Wait);
        row.submitted = false;
        row.ownership = Some("manual".into());
        assert_eq!(decide(&row, 180_001, false), Action::Wait);
        row.state = "uncertain".into();
        assert_eq!(decide(&row, 180_001, false), Action::Review);
    }

    #[tokio::test]
    async fn launch_retry_budget_resets_only_after_recovery() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("launch-limit");
        let mut calls = 0;
        for t in [1, 2, 60_001, 61_000, 240_001, 500_000] {
            try_launch(&state, "editor", t, || {
                calls += 1;
                false
            });
        }
        assert_eq!(calls, 3);
        assert_eq!(state.hive.lock().inbox("god").len(), 1);
        clear_launch_failure(&state, "editor");
        try_launch(&state, "editor", 500_001, || {
            calls += 1;
            true
        });
        assert_eq!(calls, 4);
        state.delivery.clear_all();
        std::fs::remove_dir_all(dir).unwrap();
    }
}
