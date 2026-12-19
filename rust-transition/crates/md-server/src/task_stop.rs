//! Durable task holds and interruption of the assignee's current turn.

use crate::{error::ApiError, state::AppState};
use axum::{
    Json,
    extract::State,
    http::{HeaderMap, StatusCode},
};
use md_core::{repo_fs::is_safe_id, time::now_ms};
use md_hive::dag::{open_human_qa_count, task_accepts_human_qa, task_is_stopped};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value, json};

const STOPPED_REASON: &str = "Stopped by request. Review any partial work before resuming.";
const RECOVERED_STOP_REASON: &str =
    "Office restarted before it confirmed the stop. Review any partial work before resuming.";
pub(crate) const TASK_STOP_FIELDS: [&str; 3] = ["stoppedAt", "stopAssignee", "stopPending"];

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct TaskControlRequest {
    task_id: String,
    action: TaskAction,
}

#[derive(Clone, Copy, Deserialize)]
#[serde(rename_all = "camelCase")]
enum TaskAction {
    Stop,
    Resume,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct TaskControlReply {
    ok: bool,
    task_id: String,
    stopped: bool,
    stop_pending: bool,
}

pub(crate) async fn post_task_control(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<TaskControlRequest>,
) -> Result<Json<TaskControlReply>, ApiError> {
    use crate::routes_hive_orchestration::{extract_bearer, resolve_caller};
    if extract_bearer(&headers).is_some() && resolve_caller(&state, &headers)? != "god" {
        return Err(ApiError::conflict(
            "task_control_denied",
            "Only the operator or orchestrator can stop or resume a task.",
        ));
    }
    tokio::task::spawn_blocking(move || control_task(&state, req))
        .await
        .map_err(|error| ApiError::internal("join_error", error.to_string()))?
        .map(Json)
}

fn control_task(state: &AppState, req: TaskControlRequest) -> Result<TaskControlReply, ApiError> {
    let id = req.task_id.trim();
    if !is_safe_id(id) {
        return Err(ApiError::bad_request(
            "invalid_task_id",
            "Supply a valid task ID.",
        ));
    }
    state.sync_hive_home();

    let pending_agent = {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let tasks = ledger["tasks"]
            .as_array()
            .map(Vec::as_slice)
            .unwrap_or_default();
        let task = tasks
            .iter()
            .find(|task| task["id"] == id)
            .ok_or_else(|| ApiError {
                status: StatusCode::NOT_FOUND,
                code: "task_not_found",
                message: format!("Task `{id}` was not found."),
                detail: None,
            })?;
        let owner = task["assignee"]
            .as_str()
            .filter(|name| *name != "human" && is_safe_id(name));
        match req.action {
            TaskAction::Stop if task_is_stopped(task) => owner
                .filter(|_| task["stopPending"] == true)
                .map(str::to_owned),
            TaskAction::Stop => {
                if !task_accepts_human_qa(task) {
                    return Err(ApiError::conflict(
                        "task_inactive",
                        "Only an unfinished task can be stopped.",
                    ));
                }
                let interrupt = owner.filter(|agent| {
                    task["status"] == "doing"
                        || task["status"] == "blocked" && was_assigned(task, agent)
                });
                if let Some(agent) = interrupt
                    && tasks.iter().any(|other| {
                        other["id"] != id
                            && other["assignee"] == agent
                            && (other["status"] == "doing" || other["stopPending"] == true)
                    })
                {
                    return Err(ApiError::conflict(
                        "assignee_has_other_work",
                        "The assignee has another active task. Use its terminal controls to stop the whole session.",
                    ));
                }
                hive.patch_task(
                    id,
                    &Map::from_iter([
                        ("status".into(), json!("blocked")),
                        ("stoppedAt".into(), json!(now_ms())),
                        ("stopAssignee".into(), json!(interrupt)),
                        ("stopPending".into(), json!(interrupt.is_some())),
                        ("awaitingDependencies".into(), json!(false)),
                        ("pendingHandoff".into(), Value::Null),
                        ("lastError".into(), json!(STOPPED_REASON)),
                    ]),
                )?;
                interrupt.map(str::to_owned)
            }
            TaskAction::Resume => {
                if task["stopPending"] == true
                    && owner.is_some_and(|agent| {
                        state.delivery.acp_turns.lock().contains_key(agent)
                            || state.pty.info(&format!("pty-{agent}")).is_some()
                            || state
                                .workers
                                .lock()
                                .iter()
                                .any(|worker| worker.worker_id == agent)
                            || state.launching_agents.lock().contains(agent)
                    })
                {
                    return Err(ApiError::conflict(
                        "stop_pending",
                        "Wait for the assignee's turn to stop before resuming.",
                    ));
                }
                if task_is_stopped(task) {
                    let status = if open_human_qa_count(task) > 0 {
                        "blocked"
                    } else {
                        "todo"
                    };
                    let mut patch = Map::from_iter([
                        ("status".into(), json!(status)),
                        ("stoppedAt".into(), Value::Null),
                        ("stopAssignee".into(), Value::Null),
                        ("stopPending".into(), json!(false)),
                    ]);
                    if task["lastError"] == STOPPED_REASON
                        || task["lastError"] == RECOVERED_STOP_REASON
                    {
                        patch.insert("lastError".into(), Value::Null);
                    }
                    hive.patch_task(id, &patch)?;
                }
                None
            }
        }
    };

    crate::routes_hive::emit_tasks_changed(state);
    let mut pending = false;
    if let Some(agent) = pending_agent {
        pending = !stop_assignee(state, id, &agent)?;
    }
    Ok(TaskControlReply {
        ok: true,
        task_id: id.to_owned(),
        stopped: matches!(req.action, TaskAction::Stop),
        stop_pending: pending,
    })
}

fn was_assigned(task: &Value, agent: &str) -> bool {
    task["assignmentReceipt"].is_string() || task["tempOwner"] == agent
}

/// An unstarted task can be held without stopping its assignee's session.
pub(crate) fn stopped_assignee(task: &Value) -> Option<&str> {
    if !task_is_stopped(task) {
        return None;
    }
    let agent = task["assignee"]
        .as_str()
        .filter(|agent| *agent != "human" && is_safe_id(agent))?;
    match task.get("stopAssignee") {
        Some(saved) => (saved == agent).then_some(agent),
        // Older cards retained the assignment receipt but did not record the stop target.
        None => (task["stopPending"] == true || was_assigned(task, agent)).then_some(agent),
    }
}

/// Runs before Office restores sessions or processes deliveries on the floor.
pub(crate) fn recover_pending_stops(state: &AppState) {
    state.sync_hive_home();
    let mut hive = state.hive.lock();
    let ledger = hive.tasks();
    let Some(tasks) = ledger["tasks"].as_array() else {
        return;
    };
    for task in tasks.iter().filter(|task| task["stopPending"] == true) {
        let (Some(id), Some(agent)) = (task["id"].as_str(), stopped_assignee(task)) else {
            continue;
        };
        if state.pty.info(&format!("pty-{agent}")).is_some()
            || state
                .workers
                .lock()
                .iter()
                .any(|worker| worker.worker_id == agent)
            || state.launching_agents.lock().contains(agent)
        {
            continue;
        }
        let other_work = tasks
            .iter()
            .any(|card| card["assignee"] == agent && card["status"] == "doing");
        let recovered = (|| {
            if !other_work {
                hive.patch_agent(agent, |row| {
                    row.remove("stoppedByRemoval");
                    row.insert("stopped".into(), json!(true));
                    row.insert("sleeping".into(), json!(false));
                    row.insert("status".into(), json!("idle"));
                })?;
            }
            // The former provider turn's outcome is unknown after a restart.
            hive.patch_task_if_current(
                id,
                Some(task),
                &Map::from_iter([
                    ("stopAssignee".into(), json!(agent)),
                    ("stopPending".into(), json!(false)),
                    ("lastError".into(), json!(RECOVERED_STOP_REASON)),
                ]),
            )
        })();
        if let Err(error) = recovered {
            tracing::warn!(task_id = id, %error, "Could not recover the pending task stop");
        }
    }
}

fn stop_assignee(state: &AppState, id: &str, agent: &str) -> Result<bool, ApiError> {
    if let Some(stop) = state.delivery.acp_turns.lock().get(agent) {
        stop.send_replace(true);
        return Ok(false);
    }
    let worker = state
        .workers
        .lock()
        .iter()
        .find(|worker| worker.worker_id == agent)
        .cloned();
    if worker
        .as_ref()
        .is_some_and(|worker| worker.command.starts_with("structured:"))
    {
        if let Some(stop) = state.delivery.structured_stops.lock().remove(agent) {
            let _ = stop.send(());
        }
        return Ok(false);
    }
    let Some(_reservation) = state.reserve_project_assignment(agent) else {
        return Err(ApiError::conflict(
            "stop_pending",
            "The task is held. Retry Stop after the session change finishes.",
        ));
    };

    let pty_id = format!("pty-{agent}");
    if let Err(error) = crate::routes_pty::close_terminal(state, &pty_id)
        && !matches!(error, md_pty::manager::PtyError::NotFound(_))
    {
        return Err(ApiError::internal(
            "stop_unconfirmed",
            format!("The task is held. Terminal closure could not be confirmed: {error}"),
        ));
    }
    if worker.is_some() {
        crate::worker_lifecycle::finish_stopped_worker(state, agent);
    } else {
        state
            .hive
            .lock()
            .patch_agent_field(agent, "stopped", Some(json!(true)))?;
    }
    confirm_task_stop(state, id, agent)?;
    Ok(true)
}

pub(crate) fn confirm_task_stop(state: &AppState, id: &str, agent: &str) -> Result<(), ApiError> {
    let changed = {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let card = ledger["tasks"]
            .as_array()
            .into_iter()
            .flatten()
            .find(|task| {
                task["id"] == id && task["assignee"] == agent && task["stopPending"] == true
            });
        if let Some(card) = card {
            hive.patch_task_if_current(
                id,
                Some(card),
                &Map::from_iter([("stopPending".into(), json!(false))]),
            )?
        } else {
            false
        }
    };
    if changed {
        crate::routes_hive::emit_tasks_changed(state);
        state.fleet_sync.notify_dirty(state, true);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn acp_stop_holds_resume_until_process_exit_without_releasing_the_card() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("acp-stop");
        let agent = "designer";
        let id = "design";
        state
            .hive
            .lock()
            .add_task(json!({
                "id":id,"status":"doing","assignee":agent,"deliveryTransport":"agy-acp",
                "assignmentReceipt":"assignment-held"
            }))
            .unwrap();
        let (stop, cancelled) = tokio::sync::watch::channel(false);
        state.delivery.acp_turns.lock().insert(agent.into(), stop);
        let control = |action| {
            control_task(
                &state,
                TaskControlRequest {
                    task_id: id.into(),
                    action,
                },
            )
        };
        assert!(control(TaskAction::Stop).unwrap().stop_pending);
        assert!(*cancelled.borrow());
        assert_eq!(
            control(TaskAction::Resume).err().unwrap().code,
            "stop_pending"
        );
        state.delivery.acp_turns.lock().remove(agent);
        confirm_task_stop(&state, id, agent).unwrap();
        let held = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(held["status"], "blocked");
        assert!(task_is_stopped(&held));
        assert_eq!(held["stopPending"], false);
        assert_eq!(held["assignmentReceipt"], "assignment-held");
        std::fs::remove_dir_all(dir).unwrap();
    }
}
