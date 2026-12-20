//! Durable project moves for resident agents. The Hive poller advances them at turn boundaries.

use crate::{
    error::ApiError,
    routes_hive_orchestration::{DispatchReq, dispatch_reassignment},
    state::AppState,
};
use md_core::{repo_fs::is_safe_id, time::now_ms};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::{collections::BTreeMap, path::PathBuf};

const INTERRUPT_TIMEOUT_MS: u64 = 15_000;

#[derive(Clone, Copy, Deserialize, Eq, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
enum Phase {
    Waiting,
    RequestInterrupt,
    InterruptRequested,
    Moving,
    Blocked,
    Complete,
    Cancelled,
}

impl Phase {
    fn holds_delivery(self) -> bool {
        !matches!(self, Self::Complete | Self::Cancelled)
    }
}

#[derive(Clone, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct Reassignment {
    id: String,
    agent_id: String,
    cwd: PathBuf,
    phase: Phase,
    detail: String,
    handoff: Option<DispatchReq>,
    interrupted_generation: Option<u64>,
    interrupt_deadline: Option<u64>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) enum Action {
    Schedule,
    Interrupt,
    Retry,
    Cancel,
}

type Plans = BTreeMap<String, Reassignment>;

fn key(state: &AppState) -> Option<String> {
    state
        .harness_home()
        .map(|home| format!("resident-reassignments:{}", home.display()))
}

fn storage_error(error: impl std::fmt::Display) -> ApiError {
    ApiError::internal("reassignment_store_failed", error.to_string())
}

fn read(db: &md_db::PersistStore, key: &str) -> Result<Plans, ApiError> {
    db.get_kv(key)
        .map_err(storage_error)?
        .map(|value| serde_json::from_value(value).map_err(storage_error))
        .transpose()
        .map(Option::unwrap_or_default)
}

fn write(db: &md_db::PersistStore, key: &str, plans: &Plans) -> Result<(), ApiError> {
    let value = serde_json::to_value(plans).map_err(storage_error)?;
    db.set_kv(key, &value).map_err(storage_error)
}

pub(crate) fn holds_delivery(state: &AppState, agent_id: &str) -> bool {
    key(state).is_some_and(|key| {
        read(&state.db.lock(), &key).map_or(true, |plans| {
            plans
                .get(agent_id)
                .is_some_and(|plan| plan.phase.holds_delivery())
        })
    })
}

pub(crate) fn snapshot(state: &AppState) -> Result<Value, ApiError> {
    let plans = key(state)
        .map(|key| read(&state.db.lock(), &key))
        .transpose()?
        .unwrap_or_default();
    // Briefs are kept for recovery. Status only needs the task identity.
    Ok(Value::Array(plans.values().map(summary).collect()))
}

fn summary(plan: &Reassignment) -> Value {
    serde_json::json!({
        "id": plan.id, "agentId": plan.agent_id, "cwd": plan.cwd,
        "phase": plan.phase, "detail": plan.detail,
        "taskId": plan.handoff.as_ref().and_then(|task| task.task_id.as_deref()),
    })
}

/// The caller holds the maintenance write lock while admitting a request.
pub(crate) fn request(
    state: &AppState,
    agent_id: &str,
    action: Action,
    cwd: Option<&str>,
    mut handoff: Option<DispatchReq>,
) -> Result<Value, ApiError> {
    let key = key(state)
        .ok_or_else(|| ApiError::conflict("no_workspace", "Set up an Office workspace first."))?;
    let target = if matches!(action, Action::Schedule) {
        let cwd = cwd.ok_or_else(|| {
            ApiError::bad_request("missing_workspace", "Choose a destination workspace.")
        })?;
        let (home, target) =
            crate::routes_agent_workspaces::validate_reassignment_target(state, cwd)?;
        let resident = state
            .roster
            .lock()
            .read(Some(&home))
            .and_then(|roster| {
                roster
                    .agents
                    .into_iter()
                    .find(|agent| agent["id"] == agent_id)
            })
            .filter(|row| {
                is_safe_id(agent_id)
                    && agent_id != "god"
                    && !agent_id.starts_with("worker-")
                    && row["isGod"] != true
                    && row["isTemp"] != true
                    && row["archived"] != true
            });
        if resident.is_none() {
            return Err(ApiError::conflict(
                "not_resident",
                "Choose an active resident specialist.",
            ));
        }
        if let Some(task) = &mut handoff {
            if task
                .task_id
                .as_deref()
                .is_none_or(|id| id.trim().is_empty())
                || task.title.trim().is_empty()
                || task.force
            {
                return Err(ApiError::bad_request(
                    "invalid_handoff",
                    "Supply a stable task ID and a title for the handoff.",
                ));
            }
            task.to = agent_id.to_owned();
            task.cwd = Some(target.to_string_lossy().into_owned());
        }
        Some(target)
    } else {
        None
    };
    // Take the Hive snapshot before the database lock. Exact retries still
    // return their original plan, even if its task has since completed.
    let preflight = handoff.as_ref().map(|task|
        crate::routes_hive_orchestration::deliverables::check_scheduled_handoff(state, task));
    let db = state.db.lock();
    let mut plans = read(&db, &key)?;
    if let Some(target) = target {
        if let Some(existing) = plans.get(agent_id) {
            let repeat = existing.cwd == target && existing.handoff == handoff;
            if repeat
                && (existing.phase.holds_delivery()
                    || existing.phase == Phase::Complete && handoff.is_some())
            {
                return Ok(summary(existing));
            }
            if existing.phase.holds_delivery() {
                return Err(ApiError::conflict(
                    "reassignment_pending",
                    "This resident already has a scheduled move. Cancel it before changing the destination or handoff.",
                ));
            }
        }
        if let Some(check) = preflight {
            check?;
        }
        plans.insert(
            agent_id.to_owned(),
            Reassignment {
                id: uuid::Uuid::new_v4().to_string(),
                agent_id: agent_id.to_owned(),
                cwd: target,
                phase: Phase::Waiting,
                detail: if handoff.is_some() {
                    "Move and task queued. Office will dispatch the full brief once after the move. Wait for verification in md-hive status. Do not cancel, redispatch or resend by mail."
                } else {
                    "Waiting for the current turn to finish."
                }.into(),
                handoff,
                interrupted_generation: None,
                interrupt_deadline: None,
            },
        );
    } else {
        let plan = plans.get_mut(agent_id).ok_or_else(|| {
            ApiError::conflict("no_reassignment", "Schedule a reassignment first.")
        })?;
        match action {
            Action::Interrupt if matches!(plan.phase, Phase::Waiting | Phase::Blocked) => {
                plan.phase = Phase::RequestInterrupt;
                plan.detail = "Interrupt requested.".into();
                plan.interrupted_generation =
                    state.pty.active_generation(&format!("pty-{agent_id}"));
                plan.interrupt_deadline = None;
            }
            Action::Retry if plan.phase == Phase::Blocked => {
                plan.phase = Phase::Waiting;
                plan.detail = "Waiting for the current turn to finish.".into();
                plan.interrupted_generation = None;
                plan.interrupt_deadline = None;
            }
            Action::Cancel if plan.phase == Phase::Complete => {
                let mut result = summary(plan);
                result["cancelled"] = serde_json::json!(false);
                result["detail"] = serde_json::json!("Move already complete. Check the current task before taking any further action.");
                return Ok(result);
            }
            Action::Cancel
                if matches!(
                    plan.phase,
                    Phase::Waiting | Phase::Blocked | Phase::RequestInterrupt
                ) =>
            {
                plan.phase = Phase::Cancelled;
                plan.detail = "Reassignment cancelled. Office delivery resumed.".into();
            }
            Action::Interrupt
                if matches!(
                    plan.phase,
                    Phase::RequestInterrupt | Phase::InterruptRequested
                ) => {}
            _ => {
                return Err(ApiError::conflict(
                    "reassignment_busy",
                    "This action is unavailable in the current reassignment state.",
                ));
            }
        }
    }
    write(&db, &key, &plans)?;
    Ok(summary(&plans[agent_id]))
}

fn update(
    state: &AppState,
    key: &str,
    plan: &Reassignment,
    next: Reassignment,
) -> Result<bool, ApiError> {
    let db = state.db.lock();
    let mut plans = read(&db, key)?;
    if !plans
        .get(&plan.agent_id)
        .is_some_and(|current| current.id == plan.id && current.phase == plan.phase)
    {
        return Ok(false);
    }
    plans.insert(plan.agent_id.clone(), next);
    write(&db, key, &plans)?;
    Ok(true)
}

fn set_phase(plan: &mut Reassignment, phase: Phase, detail: impl Into<String>) {
    plan.phase = phase;
    plan.detail = detail.into();
}

fn apply_move(
    state: &AppState,
    plan: &Reassignment,
    command_override: Option<(String, Vec<String>)>,
) -> Result<(), ApiError> {
    let task = plan
        .handoff
        .as_ref()
        .and_then(|handoff| handoff.task_id.as_deref());
    let dispatched = task.is_some_and(|id| {
        state.hive.lock().tasks()["tasks"]
            .as_array()
            .into_iter()
            .flatten()
            .any(|card| card["id"] == id && card["reassignmentId"] == plan.id)
    });
    if !dispatched {
        if let Some(handoff) = &plan.handoff {
            crate::routes_hive_orchestration::delegation::verify_move(state, handoff)?;
        }
        crate::routes_agent_workspaces::assign_project(
            state,
            &plan.agent_id,
            &plan.cwd.to_string_lossy(),
            command_override,
            Some(task.unwrap_or("")),
        )?;
    }
    let pty_id = format!("pty-{}", plan.agent_id);
    if state.pty.info(&pty_id).is_none() {
        let info = state.hive.lock().registry()["agents"][&plan.agent_id]
            .as_object()
            .cloned();
        if let Some(info) = info {
            crate::routes_hive_delivery::wake_agent_pty(state, &plan.agent_id, &info);
        }
    }
    let session_at_target = state.pty.list().iter().any(|terminal| {
        terminal.id == pty_id
            && md_core::config::expand_tilde(&terminal.cwd)
                .canonicalize()
                .ok()
                .as_deref()
                == Some(plan.cwd.as_path())
    });
    if !session_at_target
        || state.hooks.agent_project(&plan.agent_id).as_deref() != Some(plan.cwd.as_path())
    {
        return Err(ApiError::conflict(
            "workspace_unverified",
            "Open the resident in its new workspace and retry. The new write scope could not be verified.",
        ));
    }
    if let Some(handoff) = plan.handoff.clone() {
        let _ = dispatch_reassignment(state, handoff, &plan.id)?;
    }
    Ok(())
}

async fn advance(state: &AppState, key: &str, plan: Reassignment) -> Result<(), ApiError> {
    let mut next = plan.clone();
    let pty_id = format!("pty-{}", plan.agent_id);
    match plan.phase {
        Phase::RequestInterrupt => {
            let generation = state.pty.active_generation(&pty_id);
            if generation != plan.interrupted_generation {
                set_phase(
                    &mut next,
                    Phase::Blocked,
                    "The session changed before Office could interrupt it. Check the current session and retry.",
                );
            } else if generation.is_none() {
                set_phase(
                    &mut next,
                    Phase::Waiting,
                    "No active session. Waiting to move the resident.",
                );
            } else if let Some((generation, inbox)) = generation.and_then(|generation| {
                state
                    .delivery
                    .native
                    .inbox(&pty_id, generation)
                    .map(|inbox| (generation, inbox))
            }) {
                next.interrupted_generation = Some(generation);
                next.interrupt_deadline = Some(now_ms() + INTERRUPT_TIMEOUT_MS);
                set_phase(
                    &mut next,
                    Phase::InterruptRequested,
                    "Interrupt requested. Waiting for the provider to confirm the turn ended.",
                );
                if update(state, key, &plan, next.clone())?
                    && let Err(error) = inbox.interrupt().await
                {
                    let mut blocked = next.clone();
                    set_phase(
                        &mut blocked,
                        Phase::Blocked,
                        format!("Interrupt could not be confirmed: {error}"),
                    );
                    update(state, key, &next, blocked)?;
                }
                return Ok(());
            } else {
                set_phase(
                    &mut next,
                    Phase::Blocked,
                    "This session has no provider interrupt control. Stop the turn from its terminal, then retry.",
                );
            }
        }
        Phase::InterruptRequested => {
            let same_session = state.pty.active_generation(&pty_id) == plan.interrupted_generation;
            let confirmed = same_session
                && crate::opencode_delivery::worker_turn_activity(state, &plan.agent_id)
                    .is_some_and(|(busy, idle, _)| idle > 0 && idle >= busy);
            if confirmed {
                set_phase(
                    &mut next,
                    Phase::Waiting,
                    "Provider confirmed the turn ended. Ready to reassign.",
                );
            } else if plan
                .interrupt_deadline
                .is_some_and(|deadline| now_ms() >= deadline)
            {
                set_phase(
                    &mut next,
                    Phase::Blocked,
                    "The provider did not confirm the interrupt. Check the resident's terminal and retry or cancel.",
                );
            } else {
                return Ok(());
            }
        }
        Phase::Waiting | Phase::Moving => {
            if plan.phase == Phase::Waiting
                && crate::opencode_delivery::worker_turn_activity(state, &plan.agent_id)
                    .is_some_and(|(busy, idle, _)| busy > idle)
            {
                return Ok(());
            }
            set_phase(
                &mut next,
                Phase::Moving,
                "Reassigning and verifying the new write scope.",
            );
            if !update(state, key, &plan, next.clone())? {
                return Ok(());
            }
            let copy = next.clone();
            let app = state.clone();
            let result = tokio::task::spawn_blocking(move || apply_move(&app, &copy, None))
                .await
                .map_err(storage_error)?;
            let mut result_plan = next.clone();
            match result {
                Ok(()) => set_phase(
                    &mut result_plan,
                    Phase::Complete,
                    "New workspace and write scope verified.",
                ),
                Err(error)
                    if matches!(error.code, "agent_busy" | "office_busy" | "task_changed") =>
                {
                    set_phase(&mut result_plan, Phase::Waiting, error.message);
                }
                Err(error) => set_phase(&mut result_plan, Phase::Blocked, error.message),
            }
            update(state, key, &next, result_plan)?;
            return Ok(());
        }
        Phase::Blocked | Phase::Complete | Phase::Cancelled => return Ok(()),
    }
    update(state, key, &plan, next)?;
    Ok(())
}

pub(crate) async fn tick(state: &AppState) {
    let Some(key) = key(state) else { return };
    let plans = read(&state.db.lock(), &key);
    match plans {
        Ok(plans) => {
            for plan in plans.into_values() {
                if let Err(error) = advance(state, &key, plan).await {
                    tracing::warn!(reason = %error.message, "Resident reassignment will retry");
                }
            }
        }
        Err(error) => {
            tracing::warn!(reason = %error.message, "Could not read resident reassignments")
        }
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use serde_json::json;

    #[tokio::test]
    async fn unconfirmed_resident_interrupt_keeps_the_workspace_and_can_be_cancelled() {
        let (scratch, home, state) =
            crate::routes_hive::tests::hive_test_state("resident-interrupt-timeout");
        let old = home.join("hive/projects/agents/editor");
        let target = home.join("hive/projects/radikal");
        for folder in [&old, &target] {
            std::fs::create_dir_all(folder).unwrap();
        }
        let roster: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
            "agents": [{"id":"editor", "cwd":old, "provider":"opencode"}],
            "archived": [], "restorable": [],
        }))
        .unwrap();
        assert!(state.roster.lock().write(Some(&home), &roster).ok);
        state.hive.lock().sync_roster(&roster.agents, &[]).unwrap();
        request(&state, "editor", Action::Schedule, target.to_str(), None).unwrap();
        let key = key(&state).unwrap();
        let mut plans = read(&state.db.lock(), &key).unwrap();
        let plan = plans.get_mut("editor").unwrap();
        plan.phase = Phase::InterruptRequested;
        plan.interrupted_generation = Some(17);
        plan.interrupt_deadline = Some(now_ms().saturating_sub(1));
        write(&state.db.lock(), &key, &plans).unwrap();

        tick(&state).await;
        assert_eq!(snapshot(&state).unwrap()[0]["phase"], "blocked");
        assert_eq!(
            state.hive.lock().registry()["agents"]["editor"]["cwd"],
            json!(old)
        );
        assert!(holds_delivery(&state, "editor"));
        request(&state, "editor", Action::Cancel, None, None).unwrap();
        assert!(!holds_delivery(&state, "editor"));
        std::fs::remove_dir_all(scratch).ok();
    }

    #[tokio::test]
    async fn resident_move_waits_holds_delivery_and_dispatches_once_after_scope_changes() {
        let (scratch, home, state) =
            crate::routes_hive::tests::hive_test_state("resident-scheduled-move");
        let old = home.join("hive/projects/agents/editor");
        let target = home.join("hive/projects/radikal");
        for folder in [&old, &target] {
            std::fs::create_dir_all(folder).unwrap();
        }
        let roster: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
            "agents": [{"id":"editor", "cwd":old, "provider":"opencode", "name":"Editor"}],
            "archived": [], "restorable": [],
        }))
        .unwrap();
        assert!(state.roster.lock().write(Some(&home), &roster).ok);
        state.hive.lock().sync_roster(&roster.agents, &[]).unwrap();
        assert!(
            state
                .pty
                .spawn(md_pty::manager::SpawnOptions {
                    id: "pty-editor".into(),
                    cwd: old.to_string_lossy().into_owned(),
                    command: "/bin/cat".into(),
                    args: vec![],
                    env: Default::default(),
                    cols: None,
                    rows: None,
                    shell_script: None,
                    provider: None,
                    resume: None,
                    hive: None,
                })
                .ok
        );
        state
            .supervisor
            .lock()
            .note_spawn("editor", Some("opencode"), now_ms());
        state
            .supervisor
            .lock()
            .note_hook("editor", "UserPromptSubmit", None, false, now_ms());
        let task: DispatchReq = serde_json::from_value(json!({
            "taskId":"HAR-2", "to":"editor", "title":"Make a poster", "body":"Write poster.md",
            "expectedArtifacts":["poster.md"],
        }))
        .unwrap();
        state
            .hive
            .lock()
            .add_task(json!({"id":"HAR-2", "status":"todo", "assignee":"editor"}))
            .unwrap();
        let first = request(
            &state,
            "editor",
            Action::Schedule,
            target.to_str(),
            Some(task.clone()),
        )
        .unwrap();
        let repeat = request(
            &state,
            "editor",
            Action::Schedule,
            target.to_str(),
            Some(task.clone()),
        )
        .unwrap();
        assert_eq!(first["id"], repeat["id"]);
        assert!(first["detail"].as_str().unwrap().contains("Office will dispatch"));
        assert!(holds_delivery(&state, "editor"));
        tick(&state).await;
        assert_eq!(snapshot(&state).unwrap()[0]["phase"], "waiting");
        assert_eq!(
            state.hive.lock().registry()["agents"]["editor"]["cwd"],
            json!(old)
        );
        assert_eq!(state.hive.lock().tasks()["tasks"][0]["status"], "todo");

        state
            .supervisor
            .lock()
            .note_hook("editor", "Stop", None, false, now_ms());
        let key = key(&state).unwrap();
        let plan = read(&state.db.lock(), &key)
            .unwrap()
            .remove("editor")
            .unwrap();
        let launch = ("/bin/cat".into(), vec![]);
        apply_move(&state, &plan, Some(launch.clone())).unwrap();
        apply_move(&state, &plan, Some(launch)).unwrap();
        tick(&state).await;
        let target = target.canonicalize().unwrap();
        assert_eq!(
            state.hooks.agent_project("editor").as_deref(),
            Some(target.as_path())
        );
        assert_eq!(snapshot(&state).unwrap()[0]["phase"], "complete");
        let retry = request(&state, "editor", Action::Schedule, target.to_str(), Some(task.clone())).unwrap();
        assert_eq!(retry["id"], first["id"]);
        let mut changed = task;
        changed.title = "Different brief".into();
        let rejected = request(&state, "editor", Action::Schedule, target.to_str(), Some(changed)).unwrap_err();
        assert_eq!(rejected.code, "task_already_assigned");
        state.hive.lock().add_task(json!({"id":"cover","cwd":target,"status":"done","expectedArtifacts":["cover.png"]})).unwrap();
        let duplicate = serde_json::from_value(json!({"taskId":"cover-fix","to":"editor","title":"Redo","expectedArtifacts":["cover.png"]})).unwrap();
        let rejected = request(&state, "editor", Action::Schedule, target.to_str(), Some(duplicate)).unwrap_err();
        assert_eq!(rejected.code, "image_output_in_use");
        assert_eq!(snapshot(&state).unwrap()[0]["id"], first["id"]);
        let late_cancel = request(&state, "editor", Action::Cancel, None, None).unwrap();
        assert_eq!(late_cancel["cancelled"], false);
        assert_eq!(late_cancel["phase"], "complete");
        assert!(!holds_delivery(&state, "editor"));
        let card = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(card["cwd"], json!(target));
        assert_eq!(card["status"], "doing");
        assert_eq!(card["reassignmentId"], first["id"]);
        assert_eq!(card["staffing"]["reason"], "transfer");
        assert_eq!(card["staffing"]["residents"]["editor"], "transferred");
        assert_eq!(
            state
                .hive
                .lock()
                .inbox("editor")
                .iter()
                .filter(|msg| msg["work"] == "HAR-2")
                .count(),
            1
        );
        state.pty.kill_all();
        std::fs::remove_dir_all(scratch).ok();
    }
}
