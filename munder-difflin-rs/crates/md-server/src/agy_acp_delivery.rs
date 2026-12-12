//! Opt-in Agy pilot using the normal Office queue and task ledger.

mod project_context;
pub(crate) use project_context::{ProjectFileAccess, ProjectGrant};

use crate::{error::ApiError, routes_backup::ScratchDir, state::AppState};
use md_core::{repo_fs::is_safe_id, time::now_ms};
use md_db::{AcpPromptTiming, OutboundQueueItem, ProviderClaim};
use md_providers::antigravity_acp::{
    AcpClient, AcpError, AcpNativeReadScope, AcpProgress, AcpTurn, install_scratch_tool_guard,
    is_supported_provider,
};
use serde_json::{Map, Value, json};
use std::{
    borrow::Cow,
    collections::HashMap,
    path::{Path, PathBuf},
    time::{Duration, Instant, SystemTime},
};
use tokio::sync::watch;

pub(crate) const TRANSPORT: &str = "agy-acp";
const PROOF: &str = "agy-acp-terminal-result";
const UNCERTAIN: &str =
    "Agy ACP may have received this assignment. Review its outcome before dispatching it again.";
const WARM_IDLE: Duration = Duration::from_secs(30);
const TICKET_WORKSPACE: &str = "agy-acp-ticket";

/// Called after Office locks its data directory, before it recovers delivery.
pub(crate) fn recover_ticket_workspaces(data_dir: &Path) {
    let Ok(entries) = std::fs::read_dir(data_dir) else {
        return;
    };
    let prefix = format!(".md-{TICKET_WORKSPACE}-");
    for entry in entries.flatten() {
        let name = entry.file_name();
        let is_ticket = name
            .to_str()
            .and_then(|name| name.strip_prefix(&prefix))
            .is_some_and(|id| uuid::Uuid::parse_str(id).is_ok());
        if is_ticket
            && entry.file_type().is_ok_and(|kind| kind.is_dir())
            && let Err(error) = std::fs::remove_dir_all(entry.path())
        {
            tracing::warn!(%error, "could not clean an interrupted Agy ACP ticket workspace");
        }
    }
}

/// Held by one delivery actor only after Agy acknowledges session closure.
pub(crate) struct WarmProcess {
    client: AcpClient,
    _process_workspace: ScratchDir,
    executable: PathBuf,
    executable_modified: Option<SystemTime>,
    parked_at: Instant,
}

impl WarmProcess {
    pub(crate) fn expired(&self) -> bool {
        self.parked_at.elapsed() >= WARM_IDLE
    }

    fn matches(&mut self, executable: &Path) -> bool {
        !self.expired()
            && self.executable == executable
            && self.executable_modified
                == executable.metadata().and_then(|file| file.modified()).ok()
            && self.client.running()
    }
}

fn enabled(agent: &str) -> bool {
    agent != "god"
        && is_safe_id(agent)
        && std::env::var("MD_AGY_ACP_PILOT_AGENT").as_deref() == Ok(agent)
}

fn cancelled_or_reset(cancelled: &watch::Receiver<bool>) -> bool {
    *cancelled.borrow() || cancelled.has_changed().is_err()
}

fn save_timing(state: &AppState, item: &OutboundQueueItem, timing: &AcpPromptTiming) {
    if let Err(error) = state.db.lock().record_acp_timing(&item.id, timing) {
        tracing::warn!(queue_id = %item.id, %error, "could not record Agy ACP delivery timing");
    }
}

pub(crate) fn is_pilot_card(card: &Value) -> bool {
    card["directDispatch"] == true && card["deliveryTransport"] == TRANSPORT
}

pub(crate) fn project_file_access(card: &Value) -> ProjectFileAccess {
    if card["projectFileAccess"] == "native-read" {
        ProjectFileAccess::NativeRead
    } else {
        ProjectFileAccess::Embedded
    }
}

pub(crate) fn accepts_text_result(card: &Value) -> bool {
    md_hive::dag::dependency_ids(card).is_empty()
        && !md_hive::dag::has_approval_gate(card)
        && md_hive::dag::extract_string_list(
            card,
            &["expectedArtifacts", "requiresMcp", "requiresCapabilities"],
        )
        .is_empty()
}

pub(crate) fn check_eligibility(
    state: &AppState,
    agent_id: &str,
    agent: &Value,
    artifacts: &[String],
) -> Result<(), ApiError> {
    if !enabled(agent_id)
        || !agent["provider"]
            .as_str()
            .is_some_and(is_supported_provider)
    {
        return Err(ApiError::bad_request(
            "acp_pilot_unavailable",
            "Choose the Agy resident enabled for this Office's ACP pilot.",
        ));
    }
    if !artifacts.is_empty() {
        return Err(ApiError::bad_request(
            "acp_text_only",
            "The ACP pilot returns a text reply. Send artifact work through the regular resident path.",
        ));
    }
    if state.pty.info(&format!("pty-{agent_id}")).is_some() {
        return Err(ApiError::conflict(
            "acp_terminal_open",
            "Close this resident's terminal before creating an ACP pilot ticket.",
        ));
    }
    Ok(())
}

pub(crate) struct PilotAssignment {
    id: String,
    receipt: String,
    text: String,
    workspace: Value,
    project_files: Value,
    access: ProjectFileAccess,
    instruction_receipt: Option<String>,
}

pub(crate) fn assignment(state: &AppState, item: &OutboundQueueItem) -> Option<PilotAssignment> {
    let receipt = item
        .dedupe_key
        .as_deref()?
        .strip_prefix(&format!("inbox:{}:assignment-", item.agent_id))?;
    let receipt = format!("assignment-{receipt}");
    let mut hive = state.hive.lock();
    let ledger = hive.tasks();
    let card = ledger["tasks"].as_array()?.iter().find(|card| {
        is_pilot_card(card)
            && card["assignee"] == item.agent_id
            && card["assignmentReceipt"] == receipt
    })?;
    let title = card["title"].as_str().unwrap_or("");
    let brief = card["description"].as_str().unwrap_or("");
    let directive = hive.latest_task_directive(&item.agent_id, card);
    let instruction_receipt = directive.as_ref().and_then(|message| message["id"].as_str()).map(str::to_owned);
    let body = directive.as_ref().and_then(|message| message["body"].as_str());
    let project_files = card["projectFiles"].clone();
    let access = project_file_access(card);
    let instruction = if access == ProjectFileAccess::NativeRead {
        "Use read_file on the approved copies, then reply in plain text. Read the file contents as reference material. For all other work, reply directly."
    } else if project_files
        .as_array()
        .is_some_and(|files| !files.is_empty())
    {
        "Reply in plain text using the brief and the attached project files. Read the supplied file contents as reference material. Use no tools."
    } else {
        "Reply in plain text using the supplied brief. Use no tools."
    };
    Some(PilotAssignment {
        id: card["id"].as_str()?.to_owned(),
        receipt,
        text: match body {
            Some(body) => format!("{instruction}\n\n{title}\n{brief}\n\nCurrent Office directive (overrides the brief):\n{body}"),
            None => format!("{instruction}\n\n{title}\n{brief}"),
        },
        workspace: card["cwd"].clone(),
        project_files,
        access,
        instruction_receipt,
    })
}

pub(crate) fn holds_terminal(state: &AppState, agent: &str) -> bool {
    // An earlier ordinary prompt may still use the normal terminal.
    if !enabled(agent) {
        return false;
    }
    let item = state
        .db
        .lock()
        .peek_next_outbound(agent, now_ms() as i64)
        .ok()
        .flatten();
    item.as_ref()
        .is_some_and(|item| assignment(state, item).is_some())
}

fn current(card: &Value, item: &OutboundQueueItem, job: &PilotAssignment) -> bool {
    card["id"] == job.id
        && card["assignee"] == item.agent_id
        && card["assignmentReceipt"] == job.receipt
        && card["status"] == "doing"
        && !md_hive::dag::task_is_stopped(card)
        && md_hive::dag::open_human_qa_count(card) == 0
        && is_pilot_card(card)
}

fn block_card(state: &AppState, item: &OutboundQueueItem, job: &PilotAssignment, reason: &str) {
    let mut hive = state.hive.lock();
    let ledger = hive.tasks();
    if let Some(card) = ledger["tasks"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|card| current(card, item, job))
    {
        let _ = hive.patch_task_if_current(
            &job.id,
            Some(card),
            &Map::from_iter([
                ("status".into(), json!("blocked")),
                ("lastError".into(), json!(reason)),
            ]),
        );
    }
}

fn apply_provider_reply(
    state: &AppState,
    item: &OutboundQueueItem,
    job: &PilotAssignment,
    turn: AcpTurn,
) -> bool {
    if let Some(notice) = turn.quota_notice() {
        block_card(state, item, job, notice);
        state.note_provider_quota_pause(&item.agent_id, notice, None);
        return false;
    }
    let reason = if turn.permission_requested || turn.tool_requested {
        "Agy requested an operation outside the ticket's tool policy. Use the regular resident path for other tool work."
            .to_owned()
    } else if job.access == ProjectFileAccess::NativeRead && !turn.native_read_completed {
        "Agy ended the turn without a verified read of an approved file copy.".to_owned()
    } else if turn.can_complete() {
        match crate::routes_hive_orchestration::complete_acp_ticket(
            state,
            &item.agent_id,
            &job.id,
            &job.receipt,
            turn.text,
            job.instruction_receipt.clone(),
        ) {
            Ok(_) => return true,
            Err(error) => error.message,
        }
    } else {
        "Agy ended the turn without a complete text response.".to_owned()
    };
    block_card(state, item, job, &reason);
    false
}

pub(crate) async fn deliver(
    state: &AppState,
    item: &OutboundQueueItem,
    job: PilotAssignment,
    warm: &mut Option<WarmProcess>,
) {
    let (stop, cancelled) = watch::channel(false);
    state
        .delivery
        .acp_turns
        .lock()
        .insert(item.agent_id.clone(), stop);
    let mut safely_stopped = true;
    let outcome = run_turn(state, item, &job, cancelled, &mut safely_stopped, warm).await;
    state.delivery.acp_turns.lock().remove(&item.agent_id);
    match outcome {
        Ok(()) => {}
        Err(reason) => {
            block_card(state, item, &job, &reason);
            let db = state.db.lock();
            if db.provider_owns_outbound(&item.id).unwrap_or(true) {
                let _ = db.hold_outbound_uncertain(&item.id, &reason, now_ms() as i64);
            } else {
                let _ = db.fail_outbound(&item.id, Some(&reason), now_ms() as i64);
            }
        }
    }
    if safely_stopped {
        let _ = crate::task_stop::confirm_task_stop(state, &job.id, &item.agent_id);
    }
    state
        .supervisor
        .lock()
        .note_hook(&item.agent_id, "Stop", None, false, now_ms());
    crate::routes_hive::emit_tasks_changed(state);
    state.emit(
        "queue:changed",
        json!({"agentId":item.agent_id,"itemId":item.id}),
    );
    state.fleet_sync.notify_dirty(state, true);
}

async fn run_turn(
    state: &AppState,
    item: &OutboundQueueItem,
    job: &PilotAssignment,
    cancelled: watch::Receiver<bool>,
    safely_stopped: &mut bool,
    warm: &mut Option<WarmProcess>,
) -> Result<(), String> {
    if state
        .db
        .lock()
        .provider_owns_outbound(&item.id)
        .map_err(|err| err.to_string())?
    {
        *safely_stopped = false;
        return Err(UNCERTAIN.into());
    }
    if !enabled(&item.agent_id) {
        return Err("The Agy ACP pilot is disabled for this resident.".into());
    }
    let registry = state.hive.lock().registry();
    let agent = &registry["agents"][&item.agent_id];
    if !agent["provider"]
        .as_str()
        .is_some_and(is_supported_provider)
        || agent["archived"] == true
    {
        return Err("The assigned Agy resident is unavailable.".into());
    }
    let executable =
        md_pty::manager::resolve_command("agy").ok_or("Install Agy to run this pilot ticket.")?;
    let effort = state.config.lock().read().antigravity_effort;
    let started_at = now_ms();
    // Use the same receipt-scoped approval for embedded context and native reads.
    let files = if job.project_files.is_null() && job.access == ProjectFileAccess::Embedded {
        Vec::new()
    } else {
        let state = state.clone();
        let (task, agent, receipt, workspace, paths, access) = (
            job.id.clone(),
            item.agent_id.clone(),
            job.receipt.clone(),
            job.workspace.clone(),
            job.project_files.clone(),
            job.access,
        );
        tokio::task::spawn_blocking(move || {
            project_context::approved_files_for(
                &state,
                &task,
                &agent,
                &receipt,
                workspace.as_str().map(Path::new),
                &paths,
                access,
            )
        })
        .await
        .map_err(|_| "Office could not load the approved project files.")??
    };
    let ticket =
        ScratchDir::new(&state.data_dir, TICKET_WORKSPACE).map_err(|error| error.to_string())?;
    let cwd = ticket.0.canonicalize().map_err(|error| error.to_string())?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&cwd, std::fs::Permissions::from_mode(0o700))
            .map_err(|error| error.to_string())?;
    }
    let guard_error = |error| format!("Office could not install the Agy tool guard. {error}");
    let (native_reads, attachments, prompt) = match job.access {
        ProjectFileAccess::Embedded => {
            install_scratch_tool_guard(&cwd).map_err(guard_error)?;
            let resources = files
                .into_iter()
                .map(project_context::ApprovedFile::into_resource)
                .collect::<Result<Vec<_>, _>>()?;
            (None, resources, Cow::Borrowed(job.text.as_str()))
        }
        ProjectFileAccess::NativeRead => {
            let paths = project_context::stage_read_only(&cwd, files).map_err(|error| {
                format!("Office could not stage the approved project files. {error}")
            })?;
            let helper = std::env::current_exe().map_err(|error| error.to_string())?;
            let scope = AcpNativeReadScope::install(&cwd, &helper, paths).map_err(guard_error)?;
            let paths = serde_json::to_string(scope.paths()).map_err(|error| error.to_string())?;
            let prompt = format!(
                "{}\n\nApproved read_file paths (use exact absolute paths): {paths}",
                job.text
            );
            (Some(scope), Vec::new(), Cow::Owned(prompt))
        }
    };
    let model = agent["model"].as_str().filter(|model| !model.is_empty());
    let reused = if let Some(mut parked) = warm.take()
        && parked.matches(&executable)
    {
        parked
            .client
            .open_session(&cwd, model, effort)
            .await
            .ok()
            .map(|selection| (parked, selection))
    } else {
        None
    };
    let (mut process, selection, process_startup_ms) = if let Some((parked, selection)) = reused {
        (parked, selection, None)
    } else {
        if cancelled_or_reset(&cancelled) {
            return Err("The assignment stopped before Agy accepted a prompt.".into());
        }
        let workspace = ScratchDir::new(&state.data_dir, "agy-acp-process")
            .map_err(|error| error.to_string())?;
        let launch_started = now_ms();
        let mut client = AcpClient::launch(
            &executable,
            &workspace.0,
            &workspace.0.join("agy.log"),
            &HashMap::new(),
        )
        .await
        .map_err(|error| error.to_string())?;
        let launch_ms = now_ms().saturating_sub(launch_started);
        let selection = client
            .open_session(&cwd, model, effort)
            .await
            .map_err(|error| error.to_string())?;
        (
            WarmProcess {
                client,
                _process_workspace: workspace,
                executable_modified: executable.metadata().and_then(|file| file.modified()).ok(),
                executable,
                parked_at: Instant::now(),
            },
            selection,
            Some(launch_ms),
        )
    };
    let session_id = process.client.id().to_owned();
    process
        .client
        .check_prompt_resources(&attachments)
        .map_err(|error| error.to_string())?;
    let ready_at = now_ms();
    let mut timing = AcpPromptTiming {
        model: selection.model,
        effort: selection.effort,
        warm_process_reused: process_startup_ms.is_none(),
        ready_at,
        consumed_at: None,
        first_text_at: None,
    };
    {
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        if cancelled_or_reset(&cancelled)
            || !ledger["tasks"]
                .as_array()
                .into_iter()
                .flatten()
                .any(|card| {
                    current(card, item, job)
                        && accepts_text_result(card)
                        && card["cwd"] == job.workspace
                        && card["projectFiles"] == job.project_files
                        && project_file_access(card) == job.access
                        && hive.latest_task_directive(&item.agent_id, card)
                            .as_ref().and_then(|message| message["id"].as_str()) == job.instruction_receipt.as_deref()
                })
        {
            return Err("The assignment changed before Agy accepted a prompt.".into());
        }
        if native_reads.is_some() || !attachments.is_empty() {
            let registry = hive.registry();
            let root = state.hooks.agent_project(&item.agent_id).or_else(|| {
                registry["agents"][&item.agent_id]["cwd"]
                    .as_str()
                    .and_then(|cwd| md_core::config::expand_tilde(cwd).canonicalize().ok())
            });
            if root.as_deref() != job.workspace.as_str().map(Path::new) {
                return Err("The resident's project changed. Create a new ticket to approve files for the current project.".into());
            }
        }
        let db = state.db.lock();
        let claim = db
            .claim_provider_inbox(&item.agent_id, &job.receipt, &item.id, &session_id)
            .map_err(|err| err.to_string())?;
        if claim != ProviderClaim::Send {
            return Err(UNCERTAIN.into());
        }
        let submitted_bytes = prompt.len()
            + attachments
                .iter()
                .map(|file| file.text.len())
                .sum::<usize>();
        db.record_submission_attempt(&item.id, &session_id, ready_at, submitted_bytes)
            .map_err(|error| error.to_string())?;
    }
    save_timing(state, item, &timing);
    state
        .supervisor
        .lock()
        .note_hook(&item.agent_id, "UserPromptSubmit", None, false, now_ms());
    *safely_stopped = false;
    let turn = process
        .client
        .prompt(
            &prompt,
            &attachments,
            native_reads.as_ref(),
            cancelled.clone(),
            |event| {
                match event {
                    AcpProgress::Consumed(at) => timing.consumed_at = Some(at),
                    AcpProgress::FirstText(at) => timing.first_text_at = Some(at),
                }
                save_timing(state, item, &timing);
            },
        )
        .await;
    let reported_at = now_ms();
    let (turn, mut parked_process) = settle_transport(
        process,
        turn,
        !cancelled_or_reset(&cancelled),
        native_reads.is_some(),
        safely_stopped,
    )
    .await?;
    if !turn.has_provider_reply {
        state
            .db
            .lock()
            .fail_outbound(
                &item.id,
                Some("stopped-before-provider-prompt"),
                now_ms() as i64,
            )
            .map_err(|error| error.to_string())?;
        return Ok(());
    }
    let ended_at = now_ms();
    state.hive.lock().append_log(&json!({
        "kind":"agy-acp-turn", "agentId":item.agent_id, "taskId":job.id, "queueId":item.id,
        "warmProcessReused":timing.warm_process_reused, "processStartupMs":process_startup_ms,
        "startupMs":ready_at.saturating_sub(started_at),
        "cleanupMs":ended_at.saturating_sub(reported_at), "sessionClosed":parked_process.is_some(),
        "providerUpdateMs":timing.consumed_at.map(|time| time.saturating_sub(ready_at)),
        "firstTextMs":timing.first_text_at.map(|time| time.saturating_sub(ready_at)),
        "wallMs":ended_at.saturating_sub(started_at), "stopReason":format!("{:?}",turn.stop_reason),
        "permissionRequested":turn.permission_requested, "toolRequested":turn.tool_requested,
        "quotaExhausted":turn.quota_notice().is_some(),
        "nativeReadCompleted":turn.native_read_completed,
    }));
    if !cancelled_or_reset(&cancelled) && !apply_provider_reply(state, item, job, turn) {
        parked_process = None;
    }
    // A final response proves pickup. Preserve the exact inbox owner through a restart.
    {
        let db = state.db.lock();
        db.mark_outbound_delivered(&item.id, "submitted", PROOF, ended_at as i64)
            .map_err(|error| error.to_string())?;
    }
    crate::delivery_actor::record_provider_consumption(
        state,
        &item.agent_id,
        &item.id,
        &session_id,
    );
    if !cancelled_or_reset(&cancelled)
        && let Some(mut process) = parked_process
    {
        process.parked_at = Instant::now();
        *warm = Some(process);
    }
    Ok(())
}

async fn settle_transport(
    mut process: WarmProcess,
    turn: Result<AcpTurn, AcpError>,
    allow_park: bool,
    needs_native_read: bool,
    safely_stopped: &mut bool,
) -> Result<(AcpTurn, Option<WarmProcess>), String> {
    let parked = if allow_park
        && turn.as_ref().is_ok_and(|turn| {
            turn.can_complete() && (!needs_native_read || turn.native_read_completed)
        })
        && process.client.close_session().await.unwrap_or(false)
    {
        Some(process)
    } else {
        if !process.client.shutdown().await {
            return Err(UNCERTAIN.into());
        }
        None
    };
    // The local turn ended. A missing provider receipt still makes delivery uncertain.
    *safely_stopped = true;
    turn.map(|turn| (turn, parked))
        .map_err(|error| format!("{UNCERTAIN} {error}"))
}

#[cfg(test)]
mod tests {
    use super::*;
    use md_db::{EnqueueRequest, QueueItemKind, QueueItemState};

    #[cfg(unix)]
    #[tokio::test]
    async fn reaped_process_confirms_stop_even_without_a_provider_receipt() {
        use std::os::unix::fs::PermissionsExt;

        let workspace = ScratchDir::new(&std::env::temp_dir(), "agy-acp-stop-test").unwrap();
        let executable = workspace.0.join("agy");
        std::fs::write(
            &executable,
            r#"#!/bin/sh
read -r initialize
printf '%s\n' '{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":1}}'
read -r pending
"#,
        )
        .unwrap();
        std::fs::set_permissions(&executable, std::fs::Permissions::from_mode(0o700)).unwrap();
        let client = AcpClient::launch(
            &executable,
            &workspace.0,
            &workspace.0.join("agy.log"),
            &HashMap::new(),
        )
        .await
        .unwrap();
        let process = WarmProcess {
            client,
            _process_workspace: workspace,
            executable,
            executable_modified: None,
            parked_at: Instant::now(),
        };
        let mut safely_stopped = false;
        let outcome = settle_transport(
            process,
            Err(AcpError::Timeout),
            false,
            true,
            &mut safely_stopped,
        )
        .await;
        assert!(safely_stopped);
        assert!(matches!(outcome, Err(reason) if reason.starts_with(UNCERTAIN)));
    }

    #[test]
    fn quota_reply_blocks_the_card_and_keeps_the_resident_paused_after_stop() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("agy-acp-quota");
        let agent = "resident";
        let receipt = "assignment-pilot";
        state
            .hive
            .lock()
            .add_task(json!({
                "id":"acp-ticket", "assignee":agent, "status":"doing", "title":"Text pilot",
                "directDispatch":true, "deliveryTransport":TRANSPORT, "assignmentReceipt":receipt,
            }))
            .unwrap();
        let item = state
            .db
            .lock()
            .enqueue_outbound(EnqueueRequest {
                agent_id: agent.into(),
                kind: QueueItemKind::InboxWake,
                priority: None,
                text: "Pilot".into(),
                source: "test".into(),
                provider_hint: Some("antigravity".into()),
                precondition: Some("inbox-nonempty".into()),
                dedupe_key: Some(format!("inbox:{agent}:{receipt}")),
                meta_json: None,
                now_ms: 10,
            })
            .unwrap();
        let job = assignment(&state, &item).unwrap();
        let reply = AcpTurn {
            text: "⚠ Individual quota reached. Please upgrade your subscription to increase your limits. Resets in 63h4m44s.".into(),
            stop_reason: md_providers::antigravity_acp::StopReason::EndTurn,
            has_provider_reply: true, permission_requested: false, tool_requested: false,
            native_read_completed: false,
        };
        assert!(!reply.can_complete());
        assert!(!apply_provider_reply(&state, &item, &job, reply));
        state
            .supervisor
            .lock()
            .note_hook(agent, "Stop", None, false, 12);
        let card = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(card["status"], "blocked");
        assert!(
            card["lastError"]
                .as_str()
                .unwrap()
                .contains("Individual quota reached")
        );
        assert!(card["completedAt"].is_null());
        assert!(state.supervisor.lock().blocks_maintenance_or_wake(agent));
        state.clear_quota_pause_for(agent);
        assert!(!state.supervisor.lock().blocks_maintenance_or_wake(agent));
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn recovered_inflight_ticket_with_provider_owner_is_held_without_opening_a_session() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("agy-acp-recovery");
        let agent = "resident";
        let receipt = "assignment-pilot";
        state
            .hive
            .lock()
            .add_task(json!({
                "id":"acp-ticket", "assignee":agent, "status":"doing", "title":"Text pilot",
                "directDispatch":true, "deliveryTransport":TRANSPORT, "assignmentReceipt":receipt,
            }))
            .unwrap();
        let item = {
            let db = state.db.lock();
            let item = db
                .enqueue_outbound(EnqueueRequest {
                    agent_id: agent.into(),
                    kind: QueueItemKind::InboxWake,
                    priority: None,
                    text: "Pilot".into(),
                    source: "test".into(),
                    provider_hint: Some("antigravity".into()),
                    precondition: Some("inbox-nonempty".into()),
                    dedupe_key: Some(format!("inbox:{agent}:{receipt}")),
                    meta_json: None,
                    now_ms: 10,
                })
                .unwrap();
            db.claim_next_outbound(agent, 11).unwrap().unwrap();
            assert_eq!(
                db.claim_provider_inbox(agent, receipt, &item.id, "old-acp")
                    .unwrap(),
                ProviderClaim::Send
            );
            db.recover_inflight_outbound(12).unwrap();
            db.claim_next_outbound(agent, 12).unwrap().unwrap()
        };
        let job = assignment(&state, &item).unwrap();
        deliver(&state, &item, job, &mut None).await;
        let queue = state.db.lock().list_outbound(Some(agent), true).unwrap();
        assert_eq!(queue[0].state, QueueItemState::Uncertain);
        assert!(state.db.lock().provider_owns_outbound(&item.id).unwrap());
        let card = state.hive.lock().tasks()["tasks"][0].clone();
        assert_eq!(card["status"], "blocked");
        assert_eq!(card["lastError"], UNCERTAIN);
        std::fs::remove_dir_all(dir).ok();
    }
}
