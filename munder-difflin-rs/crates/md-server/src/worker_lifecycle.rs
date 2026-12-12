//! Worker lifecycle, exit/crash handling, worktree merge/preserve cleanup,
//! and structured turn finalization extracted from `routes_hive.rs`.

use crate::routes_hive::deliver_or_enqueue_inner;
use crate::state::{AppState, WorkerRecord};
pub(crate) use crate::worker_worktree::gc_preserved_worktrees;
use crate::worker_worktree::{WorktreeFinalizeOutcome, finalize_worker_worktree};
use md_core::time::now_ms;
use md_hive::manager::{PendingTempReport, TempReportProject};
use std::path::Path;
use md_pty::submitter::strip_ansi;
use serde_json::Value;

pub(crate) fn provider_default_command(
    provider: &str,
    model: Option<&str>,
) -> (String, Vec<String>) {
    let spec = md_providers::default_cli_command(provider, model);
    (spec.binary, spec.args)
}

pub(crate) fn default_worker_model(
    config: &md_core::config::HarnessConfig,
    same_provider_as_god: bool,
) -> Option<&str> {
    let model = |key| {
        config.extra.get(key).and_then(Value::as_str)
            .map(str::trim).filter(|model| !model.is_empty())
    };
    model("subAgentDefaultModel").or_else(|| model("defaultModel")).or_else(|| {
        same_provider_as_god.then(|| model("godModel")).flatten()
    })
}

pub(crate) fn default_temp_model<'a>(
    config: &'a md_core::config::HarnessConfig,
    provider: &str,
    god_provider: &str,
) -> Option<&'a str> {
    let same_provider_as_god = provider == god_provider;
    let Some(selection) = config.extra.get("tempModelOverride") else {
        return default_worker_model(config, same_provider_as_god);
    };
    if selection["enabled"].as_bool() == Some(true)
        && selection["provider"].as_str() == Some(provider)
        && let Some(model) = selection["model"].as_str().map(str::trim).filter(|model| !model.is_empty())
    {
        return Some(model);
    }
    same_provider_as_god.then(|| config.extra.get("godModel").and_then(Value::as_str))
        .flatten().map(str::trim).filter(|model| !model.is_empty())
}

pub(crate) fn stop_archived_agent_terminal(state: &AppState, agent_id: &str) {
    let pty_id = format!("pty-{agent_id}");
    if state.pty.info(&pty_id).is_none() {
        return;
    }
    // A restore can update the registry after the poller took its snapshot.
    let mut hive = state.hive.lock();
    if hive.registry()["agents"][agent_id]["archived"].as_bool() != Some(true) {
        return;
    }
    state.delivery.native.remove(&pty_id);
    let result = state.pty.kill(&pty_id);
    state.pty.forget_pty(&pty_id);
    state.submitter.forget_pty(&pty_id);
    drop(hive);
    if let Err(error) = result {
        tracing::warn!(%agent_id, %error, "could not fully stop archived agent terminal");
    }
    let data_dir = state.data_dir.clone();
    let agent_id = agent_id.to_owned();
    tokio::spawn(async move {
        crate::routes_browser::close_agent(&data_dir, &agent_id).await;
    });
}

pub(crate) fn worker_tokens_used(state: &AppState, worker_id: &str, cwd: &str) -> u64 {
    if let Some(ctx) = state.hooks.context_by_id.lock().get(worker_id) {
        return ctx.tokens;
    }
    let u =
        md_hive::usage::read_agent_usage_in(&md_hive::usage::default_projects_root(), cwd, None);
    u.input_tokens + u.output_tokens + u.cache_write_tokens + u.cache_read_tokens
}

/// Report progress independently of PTY redraws. Quiet turns keep their owner.
pub(crate) fn worker_activity(
    state: &AppState, worker: &WorkerRecord, tasks: &[Value], now: u64,
) -> (&'static str, Option<u64>) {
    let id = &worker.worker_id;
    if worker.releasing { return ("releasing", None); }
    let (start, stop, tool) = {
        let proof = state.hooks.proof.lock();
        (proof.last_event_at(id, "UserPromptSubmit"), proof.last_event_at(id, "Stop"),
         proof.last_event_at(id, "PostToolUse").max(proof.last_event_at(id, "PreToolUse")))
    };
    let structured = worker.command.starts_with("structured:");
    let native = (worker.provider == md_core::domain::ProviderKind::OpenCode.as_str() && !structured)
        .then(|| crate::opencode_delivery::worker_turn_activity(state, id)).flatten();
    let (busy, idle, progress) = native.unwrap_or_default();
    let started = start.max(busy);
    let finished = stop.max(idle);
    let structured_progress = if structured {
        state.hooks.last_active_ts_by_id.lock().get(id).copied()
            .filter(|at| *at >= worker.started_at).unwrap_or(0)
    } else { 0 };
    let latest = started.max(progress).max(tool).max(structured_progress);
    let last_progress = (latest > 0).then_some(latest);
    if tasks.iter().any(|task| task["status"] == "doing" && task["assignee"] == id.as_str()
        && task["id"].as_str().is_some_and(|task_id| {
            crate::opencode_delivery::recovery_wait_since(state, task_id, id)
                .is_some_and(|restored| started <= restored && progress <= restored)
        }))
    {
        return ("needs_recovery", last_progress);
    }
    if started > finished {
        return ("working", last_progress);
    }
    if structured && finished == 0 {
        let status = if structured_progress > 0 && now.saturating_sub(structured_progress) < 180_000 { "working" } else { "waiting" };
        return (status, last_progress);
    }
    ("idle", last_progress)
}

fn is_tui_spinner_noise(line: &str) -> bool {
    line.chars().any(|c| {
        matches!(
            c,
            '⬝' | '■' | '⠋' | '⠙' | '⠹' | '⠸' | '⠼' | '⠴' | '⠦' | '⠧' | '⠇' | '⠏'
        )
    })
}

fn clean_pty_tail_response(tail: &str) -> Value {
    if tail.trim().is_empty() {
        return Value::Null;
    }
    let clean = strip_ansi(tail);
    let lines: Vec<&str> = clean
        .lines()
        .map(str::trim)
        .filter(|l| !l.is_empty() && !is_tui_spinner_noise(l))
        .collect();
    if lines.is_empty() {
        return Value::Null;
    }
    let start = lines.len().saturating_sub(12);
    let joined = lines[start..].join("\n");
    let capped: String = joined.chars().take(1200).collect();
    Value::String(capped)
}

fn extract_final_response(state: &AppState, pty_id: &str) -> Value {
    clean_pty_tail_response(&state.pty.tail(pty_id))
}

fn persist_workers_history(state: &AppState, history: &[Value]) {
    let path = state.data_dir.join("workers-history.json");
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    if let Ok(text) = serde_json::to_string_pretty(history) {
        let _ = std::fs::write(path, text);
    }
}

pub(crate) fn normalize_history_worktree(value: Option<&str>) -> Option<&'static str> {
    match value.map(str::trim).filter(|s| !s.is_empty()) {
        None | Some("none") => None,
        Some("preserved") => Some("preserved"),
        Some("removed") => Some("removed"),
        // Legacy records stored the raw worktree directory path instead of its final status.
        Some(_) => Some("removed"),
    }
}

fn worker_history_row(
    w: &WorkerRecord,
    result: &str,
    ended_at: u64,
    tokens_used: u64,
    final_response: Value,
) -> Value {
    let worktree_status = normalize_history_worktree(w.worktree.as_deref());
    serde_json::json!({
        "id": format!("{}-{}", w.worker_id, ended_at),
        "workerId": w.worker_id,
        "reqId": w.req_id,
        "name": w.name,
        "job": w.job,
        "firstPrompt": w.job,
        "finalResponse": final_response,
        "cwd": w.cwd,
        "baseBranch": w.base_branch,
        "spawnedAt": w.started_at,
        "endedAt": ended_at,
        "tokensUsed": tokens_used,
        "tokenCap": w.token_cap,
        "result": result,
        "worktree": worktree_status,
        "hasSlack": w.has_slack,
        "model": w.model,
        "effort": w.effort,
    })
}

pub(crate) fn send_worker_inform(state: &AppState, to: &str, subject: &str, body: &str) {
    let sent_ok = state
        .hive
        .lock()
        .send_message(
            serde_json::json!({
                "to": to,
                "act": "inform",
                "subject": subject,
                "body": body,
            }),
            "temps",
        )
        .is_ok();
    if sent_ok {
        deliver_or_enqueue_inner(
            state,
            to,
            format!("[HIVE inform from temps] {subject}\n{body}"),
            None,
            true,
        );
    }
}

fn report_worker(worker_id: &str, agent: &Value) -> Option<WorkerRecord> {
    let launch = &agent["tempLaunch"];
    let value = |key| launch[key].as_str().map(str::to_owned);
    Some(WorkerRecord {
        worker_id: worker_id.to_owned(),
        req_id: value("requestId")?,
        pty_id: format!("pty-{worker_id}"),
        name: agent["name"].as_str().unwrap_or(worker_id).to_owned(),
        job: value("objective").unwrap_or_default(),
        cwd: agent["cwd"].as_str()?.to_owned(),
        base_branch: value("baseBranch")?,
        provider: agent["provider"].as_str()?.to_owned(),
        model: agent["model"].as_str().map(str::to_owned),
        command: String::new(),
        started_at: agent["startedAt"].as_u64().unwrap_or_default(),
        token_cap: launch["tokenCap"].as_u64(),
        has_slack: launch["hasSlack"] == true,
        releasing: false,
        worktree: value("worktree"),
        effort: value("effort"),
        requested_by: value("requestedBy").unwrap_or_else(|| "god".into()),
        clone_of: value("cloneOf"),
        template_applied: launch["templateApplied"] == true,
        peak_tokens: 0,
    })
}

fn temp_report_matches_owner(report: &PendingTempReport, task: &Value) -> bool {
    task["id"] == report.task_id
        && task["assignee"] == report.worker_id && task["tempOwner"] == report.worker_id
        && task["tempReportReceipt"].as_str().is_none()
        && !md_hive::dag::task_is_stopped(task)
}

fn report_owns_task(report: &PendingTempReport, task: &Value) -> bool {
    temp_report_matches_owner(report, task)
        && (task["status"] == "doing" || (task["status"] == "blocked" && task["pendingTempReport"] == report.message_id))
        && task["pendingTempReport"].as_str().is_none_or(|id| id == report.message_id)
}

const STALE_TEMP_RESULT: &str =
    "The temp result is from an earlier instruction. Review the current instruction before continuing.";

fn temp_revision_matches(
    hive: &md_hive::manager::HiveManager,
    worker: &str,
    task: &Value,
    submitted: Option<&str>,
) -> bool {
    hive.latest_task_directive(worker, task).as_ref()
        .and_then(|directive| directive["id"].as_str()) == submitted
}

pub(crate) struct StructuredAssignment {
    pub task_id: String,
    pub instruction_epoch: Option<String>,
}

#[derive(Clone, Copy)]
enum WorkerCompletion<'a> {
    Outbox(&'a PendingTempReport),
    Structured(&'a StructuredAssignment),
}

impl WorkerCompletion<'_> {
    fn matches_task(self, worker: &str, task: &Value) -> bool {
        match self {
            Self::Outbox(report) => report_owns_task(report, task),
            Self::Structured(assignment) => {
                task["id"] == assignment.task_id
                    && task["assignee"] == worker
                    && task["instructionEpoch"].as_str() == assignment.instruction_epoch.as_deref()
                    && task["status"] == "doing"
                    && !md_hive::dag::task_is_stopped(task)
            }
        }
    }
}

fn worktree_project(cwd: &Path, checkout: &Path) -> Option<TempReportProject> {
    let workspace = cwd.canonicalize().ok()?;
    let relative = workspace.strip_prefix(checkout).ok()?;
    let repo = md_git::main_repo_sync(checkout)?.canonicalize().ok()?;
    let workspace = repo.join(relative);
    Some(TempReportProject { repo, workspace })
}

pub(crate) fn finish_temp_report(
    state: &AppState,
    report: &mut PendingTempReport,
) -> Result<bool, md_core::CoreError> {
    let Some(_reservation) = state.reserve_project_assignment(&report.worker_id) else {
        return Ok(false);
    };
    let mut hive = state.hive.lock();
    let ledger = hive.task_ledger_for_update()?;
    let Some(tasks) = ledger["tasks"].as_array() else {
        return Ok(false);
    };
    let Some(card) = tasks.iter().find(|task| temp_report_matches_owner(report, task)
        && (task["status"] == "doing" || task["status"] == "blocked"
            && task["pendingTempReport"].is_string())) else {
        return Ok(true);
    };
    if !temp_revision_matches(&hive, &report.worker_id, card, report.instruction_receipt.as_deref()) {
        let cleared = if card["pendingTempReport"] == report.message_id {
            let mut patch = serde_json::Map::from_iter([("pendingTempReport".into(), Value::Null)]);
            if md_hive::dag::open_human_qa_count(card) == 0 {
                patch.insert("status".into(), "doing".into());
                patch.insert("lastError".into(), Value::Null);
            }
            hive.patch_task_if_current(&report.task_id, Some(card), &patch)?
        } else {
            false
        };
        drop(hive);
        if cleared {
            crate::routes_hive::emit_tasks_changed(state);
        }
        crate::routes_hive::send_hive_message(state, serde_json::json!({
            "id": format!("stale-{}", report.message_id),
            "to": report.worker_id,
            "act": "inform",
            "subject": "Temp report rejected",
            "body": format!("{STALE_TEMP_RESULT} If the task is active, resolve its current instruction and submit a new report with instructionReceipt."),
        }), "office")?;
        return Ok(true);
    }
    if !report_owns_task(report, card) {
        // Let the pending report be reconciled before settling another report.
        return Ok(false);
    }
    if md_hive::dag::open_human_qa_count(card) > 0 {
        return Ok(false);
    }
    let registry = hive.registry();
    let agent = &registry["agents"][&report.worker_id];
    let launch = &agent["tempLaunch"];
    if launch["taskId"] != report.task_id || launch["completionMode"] != "outbox" {
        return Err(md_core::CoreError::InvalidPath("could not verify the temp launch for this report".into()));
    }
    drop(hive);

    let live = state.workers.lock().iter()
        .find(|worker| worker.worker_id == report.worker_id).cloned();
    let worker = live.or_else(|| report_worker(&report.worker_id, agent))
        .ok_or_else(|| md_core::CoreError::InvalidPath("the temp launch is missing recovery data".into()))?;
    // Keep the destination even if a crash follows worktree removal but
    // precedes the task write. A replay must verify in the integrated checkout.
    if report.project.is_none()
        && let Some(root) = worker.worktree.as_deref().and_then(|path| Path::new(path).canonicalize().ok())
        && let Some(project) = worktree_project(Path::new(&worker.cwd), &root)
    {
        report.project = Some(project);
        state.hive.lock().save_temp_report(report)?;
    }

    let home = state.harness_home();
    let workspace = Path::new(&worker.cwd);
    let expected = md_hive::dag::extract_string_list(card, &["expectedArtifacts", "artifacts"]);
    let missing = match report.project.as_ref() {
        Some(project) if workspace.is_dir() => crate::routes_hive_orchestration::verify_worktree_artifacts(
            home.as_deref(), workspace, &project.workspace, &expected,
        ),
        Some(project) => crate::routes_hive_orchestration::verify_worktree_artifacts(
            home.as_deref(), &project.workspace, workspace, &expected,
        ),
        None => crate::routes_hive_orchestration::verify_artifacts(home.as_deref(), Some(&worker.cwd), &expected),
    };
    if !missing.is_empty() {
        let reason = format!("Completion report waiting for nonempty files: {}", missing.join(", "));
        if card["lastError"] != reason || card["pendingTempReport"] != report.message_id {
            let changed = state.hive.lock().patch_task_if_current(&report.task_id, Some(card),
                &serde_json::Map::from_iter([
                    ("status".into(), "blocked".into()),
                    ("lastError".into(), reason.into()),
                    ("pendingTempReport".into(), report.message_id.clone().into()),
                ]))?;
            if changed { crate::routes_hive::emit_tasks_changed(state); }
        }
        return Ok(false);
    }
    state.workers.lock().retain(|worker| worker.worker_id != report.worker_id);
    finish_worker_record_with_failure(state, worker, "done", true, Some(&report.body), None,
        Some(WorkerCompletion::Outbox(report)))
}

pub(crate) fn finish_worker_record(
    state: &AppState,
    w: WorkerRecord,
    result: &str,
    kill_pty: bool,
    done_body: Option<&str>,
) {
    let _ = finish_worker_record_with_failure(state, w, result, kill_pty, done_body, None, None);
}

fn finish_worker_record_with_failure(
    state: &AppState,
    mut w: WorkerRecord,
    result: &str,
    kill_pty: bool,
    done_body: Option<&str>,
    failure_reason: Option<&str>,
    completion: Option<WorkerCompletion<'_>>,
) -> Result<bool, md_core::CoreError> {
    let report = match completion {
        Some(WorkerCompletion::Outbox(report)) => Some(report),
        _ => None,
    };
    let stopped_task = state.hive.lock().tasks()["tasks"].as_array().into_iter().flatten()
        .find(|task| task["assignee"] == w.worker_id && md_hive::dag::task_is_stopped(task)
            && report.is_none_or(|receipt| task["id"] == receipt.task_id))
        .and_then(|task| task["id"].as_str().map(str::to_owned));
    let mut result = if stopped_task.is_some() { "stopped" } else { result };
    let tokens = w
        .peak_tokens
        .max(worker_tokens_used(state, &w.worker_id, &w.cwd));
    let final_resp = done_body
        .map(str::trim)
        .filter(|b| !b.is_empty())
        .map(|b| Value::String(b.chars().take(1200).collect()))
        .unwrap_or_else(|| extract_final_response(state, &w.pty_id));
    if kill_pty {
        state.delivery.structured_stops.lock().remove(&w.worker_id);
        state.delivery.native.remove(&w.pty_id);
        let _ = state.pty.kill(&w.pty_id);
    }
    state.broker.lock().revoke_worker(&w.worker_id);
    state.asked_compact.lock().forget(&w.worker_id);
    if w.template_applied || w.clone_of.is_some() {
        crate::routes_agent_file::forget_template_temp_rows(state, &w.worker_id);
    }
    let recipient = if w.requested_by.is_empty() {
        "god".to_string()
    } else {
        w.requested_by.clone()
    };
    let mut clone_where: Option<String> = None;
    let mut worktree_notice = None;
    let worker_workspace = std::path::PathBuf::from(&w.cwd);
    let checkout = w.worktree.as_deref().map(std::path::Path::new)
        .and_then(|root| root.canonicalize().ok());
    let project = report.and_then(|report| report.project.clone())
        .or_else(|| checkout.as_deref().and_then(|root| worktree_project(&worker_workspace, root)));
    if let Some(ref wt_path) = w.worktree.clone() {
        let p = std::path::Path::new(wt_path);
        if p.is_dir() {
            match finalize_worker_worktree(p, &w.base_branch, &w.worker_id, result) {
                WorktreeFinalizeOutcome::NotGit => {
                    let owned = state.harness_home().is_some_and(|h|
                        p == h.join("worktrees").join(md_hive::manager::project_folder_name(&w.worker_id)));
                    let removed = owned && std::fs::remove_dir(p).is_ok();
                    w.worktree = Some(if removed { "removed" } else { "preserved" }.to_string());
                    if !removed {
                        worktree_notice = Some(("Worker folder retained".to_owned(), format!("Inspect files in {wt_path}.")));
                    }
                }
                WorktreeFinalizeOutcome::Removed {
                    branch,
                    ahead,
                    branch_deleted,
                } => {
                    w.worktree = Some("removed".to_string());
                    if let Some(br) = branch
                        && !branch_deleted
                        && ahead != Some(0)
                    {
                        clone_where = Some(format!(
                            "Its worktree was removed and commits remain on branch `{br}` in `{}`.",
                            w.cwd
                        ));
                    }
                }
                WorktreeFinalizeOutcome::Preserved {
                    branch,
                    detail,
                    reason,
                    refused,
                } => {
                    let preserved_at = now_ms();
                    state.preserved_worktrees.lock().insert(
                        wt_path.clone(),
                        crate::state::PreservedWorktree {
                            worker_id: w.worker_id.clone(),
                            wt_path: wt_path.clone(),
                            orig_cwd: w.cwd.clone(),
                            base_branch: w.base_branch.clone(),
                            branch: branch.clone(),
                            detail: detail.clone(),
                            reason: reason.clone(),
                            refused,
                            requested_by: recipient.clone(),
                            clone_of: w.clone_of.clone(),
                            preserved_at,
                        },
                    );
                    w.worktree = Some("preserved".to_string());
                    let body = if refused {
                        format!(
                            "Ephemeral worker {} ended and its worktree was kept because removal was refused: {reason}\nWorktree: {wt_path}\nBranch: {branch}\nState: {detail}\nNo file or folder in it was deleted.",
                            w.worker_id
                        )
                    } else {
                        format!(
                            "Office retained {}'s worktree for review.\nWorktree: {wt_path}\nBranch: {branch}\nGit state: {detail}\nReason: {reason}\nCheck the task status for artifact verification and downstream delivery.",
                            w.worker_id
                        )
                    };
                    worktree_notice = Some((format!("[worker worktree preserved] {}", w.worker_id), body));
                    clone_where = Some(format!(
                        "Its folder was kept, on branch `{branch}`: {wt_path}"
                    ));
                }
            }
        } else {
            w.worktree = Some("removed".to_string());
        }
    }
    let now = now_ms();
    state.sync_hive_home();
    let task_home = state.harness_home();
    let integration = match (w.worktree.as_deref(), project.as_ref(), checkout.as_deref()) {
        (Some("preserved"), Some(TempReportProject { repo, workspace }), Some(root))
            if md_git::worker_deliverables_dirty_sync(root) == Ok(false)
                && md_git::check_worker_integration_sync(root, &w.base_branch).is_ok() =>
        {
            md_git::head_commit_sync(root).map(|commit| {
                serde_json::json!({
                    "repo": repo, "workspace": workspace, "base": w.base_branch,
                    "files": md_git::changed_files_in_commit_sync(root, &commit),
                    "commit": commit,
                })
            })
        }
        (Some("removed"), Some(TempReportProject { repo, workspace }), _) => {
            Some(serde_json::json!({ "repo": repo, "workspace": workspace }))
        }
        _ => None,
    };
    let unread_notice_lines: Vec<String> = {
        let mut hive = state.hive.lock();
        let mut extra_unread = Vec::new();
        let ledger = if completion.is_some() { hive.task_ledger_for_update()? } else { hive.tasks() };
        let current_tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
        let matches_task = |task: &Value| completion.map_or_else(
            || task["assignee"] == w.worker_id && task["status"] == "doing",
            |completion| completion.matches_task(&w.worker_id, task),
        );
        let stale_revision = result == "done" && current_tasks.iter().any(|task| {
            matches_task(task) && !temp_revision_matches(&hive, &w.worker_id, task,
                report.and_then(|report| report.instruction_receipt.as_deref()))
        });
        if stale_revision {
            result = "blocked";
        } else if result == "done" && completion.is_some() && !current_tasks.iter().any(matches_task) {
            result = "superseded";
        }
        if result == "done" {
            let inbox_items = hive.inbox(&w.worker_id);
            let ids: Vec<String> = inbox_items
                .iter()
                .filter_map(|m| {
                    m.get("id")
                        .and_then(|v| v.as_str())
                        .map(ToString::to_string)
                })
                .collect();
            if !ids.is_empty() {
                for m in &inbox_items {
                    let subj = m.get("subject").and_then(|v| v.as_str()).unwrap_or("");
                    let act = m.get("act").and_then(|v| v.as_str()).unwrap_or("message");
                    let from = m.get("from").and_then(|v| v.as_str()).unwrap_or("unknown");
                    let mid = m.get("id").and_then(|v| v.as_str()).unwrap_or("");
                    if subj != "Temp objective" && from != "temps" {
                        extra_unread.push(format!("- {act} {mid} from {from}: \"{subj}\""));
                    }
                }
                let count = ids.len();
                let _ = hive.file_inbox_messages(&w.worker_id, &ids);
                hive.append_log(&serde_json::json!({
                    "kind": "inbox-settled",
                    "agentId": w.worker_id,
                    "count": count,
                }));
            }
        }
        let _ = hive.patch_agent_field(&w.worker_id, "sleeping", Some(Value::Bool(false)));
        let _ = hive.patch_agent_field(&w.worker_id, "stopped", Some(Value::Bool(true)));
        let _ = hive.patch_agent_field(&w.worker_id, "archived", Some(Value::Bool(true)));
        let _ = hive.patch_agent_field(&w.worker_id, "tempFinishedAt", Some(serde_json::json!(now)));
        let _ = hive.patch_agent_field(
            &w.worker_id,
            "status",
            Some(Value::String(result.to_string())),
        );
        // Settle any open `doing` task cards assigned to this temp so they don't stay
        // stuck in `doing`.
        for t in current_tasks {
            if !matches_task(t) {
                continue;
            }
            let Some(tid) = t.get("id").and_then(Value::as_str) else {
                continue;
            };
            let mut patch = serde_json::Map::new();
            let expected = md_hive::dag::extract_string_list(t, &["expectedArtifacts", "artifacts"]);
            let missing = match (w.worktree.as_deref(), project.as_ref()) {
                (Some("preserved"), Some(TempReportProject { workspace, .. })) => {
                    crate::routes_hive_orchestration::verify_worktree_artifacts(
                        task_home.as_deref(), &worker_workspace, workspace, &expected,
                    )
                }
                (Some("removed"), Some(TempReportProject { workspace, .. })) => {
                    crate::routes_hive_orchestration::verify_worktree_artifacts(
                        task_home.as_deref(), workspace, &worker_workspace, &expected,
                    )
                }
                _ => crate::routes_hive_orchestration::verify_artifacts(
                    task_home.as_deref(), Some(&w.cwd), &expected,
                ),
            };
            if result == "done" && md_hive::dag::open_human_qa_count(t) == 0 && missing.is_empty() {
                // Keep the merge gate on the durable card across a server restart.
                if w.worktree.as_deref() == Some("preserved") {
                    patch.insert("integrationPending".into(), Value::Bool(true));
                }
                if let Some(proof) = &integration {
                    patch.insert("integration".into(), proof.clone());
                }
                patch.insert("status".to_string(), Value::String("done".to_string()));
                patch.insert("completedAt".to_string(), Value::Number(now.into()));
                patch.insert("completedBy".to_string(), Value::String(w.worker_id.clone()));
                patch.insert("lastError".into(), Value::Null);
                if let Some(summary) = done_body.map(str::trim).filter(|s| !s.is_empty()) {
                    patch.insert(
                        "summary".to_string(),
                        Value::String(summary.chars().take(1200).collect()),
                    );
                }
            } else {
                patch.insert("status".to_string(), Value::String("blocked".to_string()));
                patch.insert(
                    "lastError".to_string(),
                    Value::String(if stale_revision {
                        STALE_TEMP_RESULT.into()
                    } else if let Some(reason) = failure_reason {
                        reason.to_owned()
                    } else if !missing.is_empty() {
                        format!("Expected nonempty deliverable files: {}", missing.join(", "))
                    } else if md_hive::dag::open_human_qa_count(t) > 0 {
                        "Waiting for an answer to the open question.".into()
                    } else { format!("Temp worker {} ended ({result})", w.worker_id) }),
                );
            }
            if let Some(receipt) = report {
                patch.insert("pendingTempReport".into(), Value::Null);
                if !stale_revision {
                    patch.insert("tempReportReceipt".into(), Value::String(receipt.message_id.clone()));
                }
            }
            if completion.is_some() {
                if !hive.patch_task_if_current(tid, Some(t), &patch)? {
                    return Ok(false);
                }
            } else {
                let _ = hive.patch_task(tid, &patch);
            }
        }
        hive.append_log(&serde_json::json!({
            "kind": "archive",
            "agentId": w.worker_id,
            "archived": true,
        }));
        extra_unread
    };
    if let Some((subject, body)) = worktree_notice {
        send_worker_inform(state, &recipient, &subject, &body);
    }
    if result == "done"
        && let Some(ref clone_src) = w.clone_of
        && clone_src != &recipient
    {
        let summary = done_body
            .map(str::trim)
            .filter(|b| !b.is_empty())
            .unwrap_or("(none given)");
        let where_line = clone_where
            .as_deref()
            .unwrap_or("Its worktree was removed.");
        send_worker_inform(
            state,
            clone_src,
            &format!("A temp cloned from you is done: {}", w.worker_id),
            &format!(
                "The temp {} was cloned from you for a job {recipient} gave it, and it reported done.\n\nIts summary: {summary}\n\n{where_line}",
                w.worker_id
            ),
        );
    }
    {
        let mut history = state.workers_history.lock();
        history.push(worker_history_row(&w, result, now, tokens, final_resp));
        if history.len() > 200 {
            let drain_n = history.len() - 200;
            history.drain(..drain_n);
        }
        persist_workers_history(state, &history);
    }
    crate::routes_core::reconcile_finished_temps(state);
    crate::routes_hive::emit_tasks_changed(state);
    state.delivery.release_provider_slot(&w.worker_id);
    state.delivery.notify_all();
    if !unread_notice_lines.is_empty() {
        let recipient = if w.requested_by.is_empty() {
            "god"
        } else {
            w.requested_by.as_str()
        };
        let body = format!(
            "Worker {} signaled done and was released. These messages were still unread in its inbox and were filed under inbox/.done without an answer:\n{}\nIf one of them is not the order it just completed, nobody is working on it: resend it to another agent or re-hire the worker.",
            w.worker_id,
            unread_notice_lines.join("\n")
        );
        let subj = format!("[worker released — mail filed unread] {}", w.worker_id);
        let sent_ok = state
            .hive
            .lock()
            .send_message(
                serde_json::json!({
                    "to": recipient,
                    "act": "inform",
                    "subject": subj,
                    "body": body,
                }),
                "temps",
            )
            .is_ok();
        if sent_ok {
            deliver_or_enqueue_inner(
                state,
                recipient,
                format!("[HIVE inform from temps] {subj}\n{body}"),
                None,
                true,
            );
        }
    }
    state.hooks.forget_agent(&w.worker_id);
    state.wake_filing.lock().forget(&w.worker_id);
    state.switch_clear.lock().forget(&w.worker_id);
    state.codex_size.lock().forget(&w.worker_id);
    state.asked_compact.lock().forget(&w.worker_id);
    state.ended_agents.lock().remove(&w.worker_id);
    state.pty.forget_pty(&w.pty_id);
    state.submitter.forget_pty(&w.pty_id);
    let _ = state.db.lock().cancel_agent_outbound(&w.worker_id);
    state.delivery.notify(state, &w.worker_id);
    if result == "stopped" || !w.command.starts_with("structured:") {
        state.supervisor.lock().note_exit(
            &w.worker_id,
            result == "exited" || result == "crashed",
            result,
            now_ms(),
        );
        crate::routes_diagnostics::emit_flow_health(state);
    }
    if let Some(id) = stopped_task
        && let Err(error) = crate::task_stop::confirm_task_stop(state, &id, &w.worker_id)
    {
        tracing::warn!(task_id = %id, error = %error.message, "Could not record worker's confirmed stop");
    }
    state.emit(
        "hive:agentArchived",
        serde_json::json!({ "id": w.worker_id }),
    );
    state.emit(
        "projects:changed",
        crate::routes_fs_git::build_projects_payload(state),
    );
    Ok(true)
}

pub(crate) fn finish_stopped_worker(state: &AppState, agent: &str) {
    let worker = {
        let mut workers = state.workers.lock();
        workers.iter().position(|worker| worker.worker_id == agent).map(|index| workers.remove(index))
    };
    if let Some(worker) = worker {
        finish_worker_record(state, worker, "stopped", false, None);
    }
}

pub fn prune_exited_workers(state: &AppState) {
    let ptys = state.pty.list();
    let exited: Vec<_> = state.workers.lock().iter()
        .filter(|worker| !worker.command.starts_with("structured:")
            && !ptys.iter().any(|pty| pty.id == worker.pty_id))
        .map(|worker| worker.worker_id.clone())
        .collect();
    let mut changed = false;
    for worker_id in exited {
        let Some(_reservation) = state.reserve_launch(&worker_id) else { continue; };
        let record = {
            let mut workers = state.workers.lock();
            workers.iter().position(|worker| worker.worker_id == worker_id)
                .map(|index| workers.remove(index))
        };
        if let Some(record) = record {
            finish_worker_record(state, record, "exited", false, None);
            changed = true;
        }
    }
    if changed {
        crate::hive_bootstrap::sync_fleet_json(state);
    }
}

#[allow(clippy::too_many_arguments)]
pub(crate) struct StructuredTurnEnd<'a> {
    pub assignment: &'a StructuredAssignment,
    pub code: i32,
    pub quota_hit: Option<&'a str>,
    pub final_text: &'a str,
    pub total_tokens: Option<u64>,
    pub total_cost: Option<f64>,
    pub session_id: Option<&'a str>,
    pub provider_failure: Option<&'a str>,
    pub provider_result: Option<&'a md_providers::runner::AgyRunResult>,
    pub preparation_ms: u64,
    pub started_at: u64,
    pub ready_at: Option<u64>,
    pub first_text_at: Option<u64>,
}

pub(crate) fn finish_structured_turn(
    state: &AppState,
    worker_id: &str,
    trace_id: &str,
    provider: &str,
    end: StructuredTurnEnd<'_>,
) {
    let StructuredTurnEnd { assignment, code, quota_hit, final_text, total_tokens, total_cost, session_id,
        provider_failure, provider_result, preparation_ms, started_at, ready_at, first_text_at } = end;
    let ts = now_ms();
    let crashed = code != 0 && quota_hit.is_none() && provider_failure.is_none();
    let requires_result = md_providers::runner::structured_result_required(provider);
    let exit_reason = provider_failure.map(str::to_owned)
        .unwrap_or_else(|| format!("structured runner exited with code {code}"));
    state.sync_hive_home();
    {
        let hive = state.hive.lock();
        hive.append_log(&serde_json::json!({
            "kind": "structured-turn-finished",
            "agentId": worker_id,
            "provider": provider,
            "sessionId": session_id,
            "exitCode": code,
            "tokens": total_tokens,
            "costUsd": total_cost,
            "outputChars": final_text.len(),
            "preparationMs": preparation_ms,
            "startupMs": ready_at.map(|at| at.saturating_sub(started_at)),
            "firstTextMs": first_text_at.map(|at| at.saturating_sub(started_at)),
            "wallMs": ts.saturating_sub(started_at),
            "providerStatus": provider_result.map(|result| result.status),
            "providerDurationSeconds": provider_result.and_then(|result| result.duration_seconds),
            "providerTurns": provider_result.and_then(|result| result.num_turns),
            "providerUsage": provider_result.map(|result| &result.usage),
            "providerDeniedActions": provider_result.map(|result| result.has_denied_actions()),
        }));
    }

    {
        let mut sup = state.supervisor.lock();
        if quota_hit.is_none() {
            sup.note_exit(
                worker_id,
                crashed,
                &exit_reason,
                ts,
            );
        }
        if crashed {
            sup.advance_trace(
                trace_id,
                "Structured Exit",
                md_core::domain::FlowHopStatus::Failed,
                Some(format!("structured runner exited with code {code}")),
                ts,
            );
        } else if let Some(q) = quota_hit {
            sup.advance_trace(
                trace_id,
                "Quota Exhausted",
                md_core::domain::FlowHopStatus::Blocked,
                Some(q.to_string()),
                ts,
            );
        } else if let Some(reason) = provider_failure {
            sup.advance_trace(
                trace_id, "Provider Result", md_core::domain::FlowHopStatus::Blocked,
                Some(reason.to_owned()), ts,
            );
        } else {
            let mut detail = format!("completed ({} chars output)", final_text.len());
            if let Some(ready) = ready_at {
                detail.push_str(&format!(", startup {} ms", ready.saturating_sub(started_at)));
            }
            if let Some(text) = first_text_at {
                detail.push_str(&format!(", first text {} ms", text.saturating_sub(started_at)));
            }
            sup.advance_trace(
                trace_id,
                "Structured Exit",
                md_core::domain::FlowHopStatus::Ok,
                Some(detail),
                ts,
            );
        }
    }

    let worker_rec = {
        let mut workers = state.workers.lock();
        workers
            .iter()
            .position(|w| w.worker_id == worker_id)
            .map(|idx| workers.remove(idx))
    };
    if let Some(w) = worker_rec {
        let result = if provider_failure.is_some() {
            "blocked"
        } else if crashed || quota_hit.is_some() {
            "exited"
        } else {
            "done"
        };
        let body = (!final_text.trim().is_empty()).then_some(final_text.trim());
        let recipient = if w.requested_by.is_empty() {
            "god".to_string()
        } else {
            w.requested_by.clone()
        };
        if crashed {
            send_worker_inform(
                state,
                &recipient,
                &format!("[agent crashed] {worker_id} exited (code {code})"),
                &format!(
                    "Structured worker `{worker_id}` exited unexpectedly (code {code}).\nOutput tail:\n{}",
                    final_text.chars().take(1200).collect::<String>()
                ),
            );
        }
        let completion_owner = requires_result.then(|| w.worker_id.clone());
        let _ = finish_worker_record_with_failure(state, w, result, false, body, provider_failure,
            Some(WorkerCompletion::Structured(assignment)));
        if let Some(owner) = completion_owner {
            let ledger = state.hive.lock().tasks();
            if let Some(card) = ledger["tasks"].as_array().into_iter().flatten()
                .find(|card| card["id"] == assignment.task_id && card["tempOwner"] == owner
                    && card["instructionEpoch"].as_str() == assignment.instruction_epoch.as_deref()
                    && !md_hive::dag::task_is_stopped(card))
            {
                let id = card["id"].as_str().unwrap_or(&owner);
                if card["status"] == "done" {
                    send_worker_inform(state, &recipient, &format!("Temp completed {id}"),
                        card["summary"].as_str().unwrap_or("The task and its deliverables are recorded on the card."));
                } else if let Some(reason) = card["lastError"].as_str() {
                    send_worker_inform(state, &recipient, &format!("Temp blocked on {id}"), reason);
                }
            }
        }
        crate::hive_bootstrap::sync_fleet_json(state);
    } else if quota_hit.is_none() {
        handle_agent_pty_exit(
            state,
            worker_id,
            u32::try_from(code).unwrap_or(1),
            None,
            final_text,
        );
    }
    crate::routes_diagnostics::emit_flow_health(state);
}

/// Handle unexpected/natural exit of a lasting (non-worker) agent PTY: clean up orphan
/// Codex daemons, write a crash log on abnormal exit, sync `registry.json`/`roster.json`,
/// and alert `god` if the agent exited non-zero or left unread inbox / `doing` tasks behind.
pub(crate) fn handle_agent_pty_exit(
    state: &AppState,
    agent_id: &str,
    exit_code: u32,
    signal: Option<&str>,
    tail: &str,
) {
    handle_agent_pty_exit_with_mode(state, agent_id, exit_code, signal, tail, false);
}

pub(crate) fn handle_agent_pty_exit_with_mode(
    state: &AppState,
    agent_id: &str,
    exit_code: u32,
    signal: Option<&str>,
    tail: &str,
    intentional: bool,
) {
    let Some(home) = state.harness_home() else {
        return;
    };
    if intentional
        && state
            .pty
            .info(&format!("pty-{agent_id}"))
            .is_some()
    {
        return;
    }
    let hive_root = home.join("hive");
    let crashed = !intentional && (exit_code != 0 || signal.is_some());
    let ts = now_ms();
    let mut crash_log_path: Option<String> = None;
    if crashed && md_core::repo_fs::is_safe_id(agent_id) {
        let crashes_dir = hive_root.join("crashes");
        if std::fs::create_dir_all(&crashes_dir).is_ok() {
            let log_path = crashes_dir.join(format!("{agent_id}-{ts}.log"));
            let clean_tail = strip_ansi(tail);
            let snippet: String = clean_tail
                .chars()
                .rev()
                .take(4000)
                .collect::<String>()
                .chars()
                .rev()
                .collect();
            let content = format!(
                "agentId: {agent_id}\nexitCode: {exit_code}\nsignal: {}\natMs: {ts}\n\n--- PTY TAIL ---\n{snippet}\n",
                signal.unwrap_or("none")
            );
            if std::fs::write(&log_path, content).is_ok() {
                crash_log_path = Some(log_path.to_string_lossy().into_owned());
            }
        }
    }

    state.sync_hive_home();
    let reg_status = if crashed { "crashed" } else { "idle" };
    let (unread_count, doing_tasks) = {
        let mut hive = state.hive.lock();
        let _ = hive.patch_agent_field(agent_id, "stopped", Some(Value::Bool(true)));
        let _ = hive.patch_agent_field(agent_id, "sleeping", Some(Value::Bool(false)));
        let _ = hive.patch_agent_field(
            agent_id,
            "status",
            Some(Value::String(reg_status.to_string())),
        );
        let unread = hive.inbox(agent_id).len();
        let tasks_val = hive.tasks();
        let doing: Vec<String> = tasks_val
            .get("tasks")
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter(|t| {
                        t.get("assignee").and_then(|v| v.as_str()) == Some(agent_id)
                            && t.get("status").and_then(|v| v.as_str()) == Some("doing")
                    })
                    .filter_map(|t| {
                        t.get("id")
                            .and_then(|v| v.as_str())
                            .map(ToString::to_string)
                    })
                    .collect()
            })
            .unwrap_or_default();
        (unread, doing)
    };

    {
        let mut store = state.roster.lock();
        if let Some(mut snap) = store.read(Some(&home)) {
            let mut changed = false;
            let action_label = if crashed { "crashed" } else { "stopped" };
            for item in &mut snap.agents {
                if item.get("id").and_then(|v| v.as_str()) == Some(agent_id)
                    && let Some(obj) = item.as_object_mut()
                {
                    obj.insert("status".to_string(), Value::String("idle".to_string()));
                    obj.insert(
                        "action".to_string(),
                        Value::String(action_label.to_string()),
                    );
                    obj.remove("carrying");
                    changed = true;
                    break;
                }
            }
            if changed {
                let _ = store.write(Some(&home), &snap);
            }
        }
    }

    crate::hive_bootstrap::sync_fleet_json(state);

    let exit_detail = if let Some(ref lp) = crash_log_path {
        format!(
            "exitCode={exit_code}, signal={} (crash log: {lp})",
            signal.unwrap_or("none")
        )
    } else {
        format!("exitCode={exit_code}, signal={}", signal.unwrap_or("none"))
    };
    state
        .supervisor
        .lock()
        .note_exit(agent_id, crashed, &exit_detail, ts);

    if agent_id == "god" && crashed {
        let subj = format!("[orchestrator crashed] god exited (code {exit_code})");
        let mut details = vec![format!(
            "Primary orchestrator `god` exited unexpectedly ({exit_detail}). Automatic temp dispatches are paused until recovered."
        )];
        if !doing_tasks.is_empty() {
            details.push(format!("In-progress tasks: {}", doing_tasks.join(", ")));
        }
        let body = details.join("\n");
        let _ = state.hive.lock().send_message(
            serde_json::json!({
                "to": "human",
                "act": "inform",
                "subject": subj,
                "body": body,
            }),
            "temps",
        );
    }

    crate::routes_diagnostics::emit_flow_health(state);

    if !intentional
        && agent_id != "god"
        && (crashed || unread_count > 0 || !doing_tasks.is_empty())
    {
        let subj = format!("[agent {reg_status}] {agent_id} exited (code {exit_code})");
        let mut details = vec![format!(
            "Agent `{agent_id}` exited unexpectedly (exitCode={exit_code}, signal={}).",
            signal.unwrap_or("none")
        )];
        if !doing_tasks.is_empty() {
            details.push(format!(
                "In-progress tasks still assigned: {}",
                doing_tasks.join(", ")
            ));
        }
        if unread_count > 0 {
            details.push(format!("Unread inbox messages left behind: {unread_count}"));
        }
        if let Some(ref lp) = crash_log_path {
            details.push(format!("Crash log: {lp}"));
        }
        details.push(
            "Reassign affected work or spawn a temp worker (`spawn-requests/<slug>.json`) to avoid stalling."
                .to_string(),
        );
        let body = details.join("\n");
        let sent_ok = state
            .hive
            .lock()
            .send_message(
                serde_json::json!({
                    "to": "god",
                    "act": "inform",
                    "subject": subj,
                    "body": body,
                }),
                "temps",
            )
            .is_ok();
        if sent_ok {
            deliver_or_enqueue_inner(
                state,
                "god",
                format!("[HIVE inform from temps] {subj}\n{body}"),
                None,
                true,
            );
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashMap;

    #[test]
    fn clean_pty_tail_response_drops_tui_spinner_noise() {
        let noisy = "\x1b[32m⬝⬝⬝⬝⬝■■■EINC. platfoslog\n⠋ Working...\nDeliverable written to strategy/platform-and-slogan.md\n";
        assert_eq!(
            clean_pty_tail_response(noisy),
            Value::String("Deliverable written to strategy/platform-and-slogan.md".to_string())
        );
        assert_eq!(
            clean_pty_tail_response("⬝⬝⬝■■■ ⠏ spinner only"),
            Value::Null
        );
    }

    #[test]
    fn temp_model_override_only_applies_to_its_provider_and_leaves_hire_defaults_intact() {
        let config_for = |enabled| -> md_core::config::HarnessConfig {
            serde_json::from_value(serde_json::json!({
                "godModel": "opencode/office",
                "subAgentDefaultModel": "opencode/legacy",
                "tempModelOverride": {
                    "enabled": enabled, "provider": "opencode", "model": "office-gateway/quick",
                },
            })).unwrap()
        };
        let enabled = config_for(true);
        assert_eq!(default_temp_model(&enabled, "opencode", "opencode"), Some("office-gateway/quick"));
        assert_eq!(default_temp_model(&enabled, "antigravity", "opencode"), None);
        assert_eq!(default_worker_model(&enabled, true), Some("opencode/legacy"));
        assert_eq!(default_temp_model(&config_for(false), "opencode", "opencode"), Some("opencode/office"));
    }

    #[test]
    fn provider_default_command_does_not_pass_model_to_opencode_tui() {
        let (bin, args) =
            provider_default_command("opencode", Some("opencode/deepseek-v4.1-flash-free"));
        assert_eq!(bin, "opencode");
        assert!(
            !args
                .iter()
                .any(|a| matches!(a.as_str(), "--model" | "-m") || a.starts_with("--model="))
        );
        assert_eq!(args, ["--auto"]);
    }

    #[test]
    fn handle_agent_pty_exit_writes_crash_log_syncs_state_and_alerts_god() {
        let tmp = std::env::temp_dir().join(format!(
            "md-crash-alert-test-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let data_dir = tmp.join("data");
        let home_dir = tmp.join("home");
        std::fs::create_dir_all(&data_dir).unwrap();
        std::fs::create_dir_all(&home_dir).unwrap();

        let mut config = md_core::config::ConfigStore::new(&data_dir);
        config
            .update(serde_json::json!({
                "harnessHome": home_dir.to_string_lossy(),
                "onboardingComplete": true,
            }))
            .unwrap();
        let db = md_db::PersistStore::open(data_dir.join("harness.db")).unwrap();
        let pty = md_pty::manager::PtyManager::new();
        let submitter = md_pty::submitter::PtySubmitter::new(pty.clone());
        let control = std::sync::Arc::new(parking_lot::Mutex::new(
            md_hive::control::ControlRegistry::new(),
        ));
        let breaker = std::sync::Arc::new(parking_lot::Mutex::new(
            md_hive::breaker::CircuitBreaker::new(),
        ));
        let hooks = md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
        let (events_tx, _) = tokio::sync::broadcast::channel(32);
        let state = AppState {
            opencode_ui_flag: None,
            provider_registry: std::sync::Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: None,
            port: 3110,
            data_dir: data_dir.clone(),
            config: std::sync::Arc::new(parking_lot::Mutex::new(config)),
            db: std::sync::Arc::new(parking_lot::Mutex::new(db)),
            roster: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::roster::RosterStore::new(),
            )),
            hive: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::manager::HiveManager::new(
                Some(home_dir.clone()),
            ))),
            control,
            breaker,
            wake_filing: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::wake_filing::WakeFiling::new(),
            )),
            switch_clear: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::switch_clear::SwitchClear::new(),
            )),
            codex_size: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::switch_clear::CodexSizeClear::new(),
            )),
            asked_compact: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::switch_clear::AskedCompact::new(),
            )),
            hooks,
            pty,
            submitter,
            probes: md_pty::submitter::TerminalProbes::new(),
            ide: std::sync::Arc::new(parking_lot::Mutex::new(crate::state::IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::secrets::SecretStore::open(&data_dir).unwrap(),
            )),
            broker: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::secrets::IntegrationBroker::open(&data_dir),
            )),
            webhooks: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir)),
            )),
            file_share: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::file_share::FileShareRegistry::new(),
            )),
            workers: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            workers_history: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            preserved_worktrees: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            waiting_spawn_notices: std::sync::Arc::new(parking_lot::Mutex::new(
                std::collections::HashSet::new(),
            )),
            ended_agents: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            integrations_activity: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            hire_runner_ready: std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: std::sync::Arc::new(parking_lot::Mutex::new(None)),
            reset_epoch: std::sync::Arc::new(std::sync::atomic::AtomicU64::new(0)),
            supervisor: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::supervisor::AgentSupervisor::new(),
            )),
            quota_paused_sessions: std::sync::Arc::new(parking_lot::Mutex::new(
                std::collections::HashSet::new(),
            )),
            wake_failures: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            memory: crate::memory_automation::Automation::default(),
            delivery: crate::delivery_actor::DeliveryCoordinator::new(),
            launching_agents: Default::default(),
            temp_launch_commands: Vec::new(),
            fleet_sync: crate::fleet_sync::FleetSyncCoordinator::new(),
            maintenance: std::sync::Arc::new(tokio::sync::RwLock::new(())),
            events_tx,
        };

        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: vec![
                serde_json::json!({"id":"god","isGod":true,"name":"Altan","provider":"opencode","status":"idle","action":"idle","cwd":home_dir}),
                serde_json::json!({"id":"designer-1","name":"Designer","provider":"codex","status":"working","action":"starting up","cwd":home_dir}),
            ],
            archived: vec![],
            restorable: vec![],
            queues: HashMap::new(),
            selected_id: None,
        };
        assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);
        state.hive.lock().ensure_hive().unwrap();
        state
            .hive
            .lock()
            .sync_roster(&snap.agents, &snap.archived)
            .unwrap();
        state
            .hive
            .lock()
            .add_task(serde_json::json!({
                "id": "kuku-03",
                "title": "Build poster",
                "status": "doing",
                "assignee": "designer-1"
            }))
            .unwrap();

        handle_agent_pty_exit(&state, "designer-1", 1, None, "fatal codex error");

        let crashes_dir = home_dir.join("hive/crashes");
        let crash_files: Vec<_> = std::fs::read_dir(&crashes_dir).unwrap().flatten().collect();
        assert_eq!(crash_files.len(), 1);

        let reg = state.hive.lock().registry();
        assert_eq!(reg["agents"]["designer-1"]["status"], "crashed");
        assert_eq!(reg["agents"]["designer-1"]["stopped"], true);

        let r2 = state.roster.lock().read(Some(&home_dir)).unwrap();
        let d_row = r2.agents.iter().find(|a| a["id"] == "designer-1").unwrap();
        assert_eq!(d_row["action"], "crashed");
        assert_eq!(d_row["status"], "idle");

        let god_inbox = state.hive.lock().inbox("god");
        assert_eq!(god_inbox.len(), 1);
        let body = god_inbox[0]["body"].as_str().unwrap();
        assert!(body.contains("designer-1"));
        assert!(body.contains("kuku-03"));

        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn finish_structured_turn_completes_trace_and_releases_worker() {
        let (tmp, home_dir, state) =
            crate::routes_hive::tests::hive_test_state("structured-finish");
        let now = now_ms();
        {
            let mut hive = state.hive.lock();
            hive.ensure_hive().unwrap();
            let _ = hive.register_worker(
                "worker-s1",
                serde_json::json!({
                    "id": "worker-s1",
                    "name": "Structured One",
                    "role": "temp",
                    "provider": "opencode",
                    "status": "working"
                })
                .as_object()
                .cloned()
                .unwrap(),
            );
        }
        state.workers.lock().push(crate::state::WorkerRecord {
            worker_id: "worker-s1".to_string(),
            req_id: "s1".to_string(),
            pty_id: "pty-worker-s1".to_string(),
            name: "Structured One".to_string(),
            job: "Summarize files".to_string(),
            cwd: home_dir.to_string_lossy().into_owned(),
            base_branch: "main".to_string(),
            provider: "opencode".to_string(),
            model: None,
            command: "structured:opencode".to_string(),
            started_at: now,
            token_cap: None,
            has_slack: false,
            releasing: false,
            worktree: None,
            effort: None,
            requested_by: "god".to_string(),
            clone_of: None,
            template_applied: false,
            peak_tokens: 0,
        });
        {
            let mut sup = state.supervisor.lock();
            sup.note_spawn("worker-s1", Some("opencode"), now);
            sup.begin_trace(
                "tr-s1",
                "Summarize files",
                Some("worker-s1"),
                None,
                "Structured Runner",
                None,
                now,
            );
        }

        state.supervisor.lock().note_hook("worker-s1", "Stop", None, false, now);
        prune_exited_workers(&state);
        assert_eq!(state.workers.lock().len(), 1, "the runner still owns the child");
        assert!(state.workers_history.lock().is_empty());

        crate::hive_bootstrap::sync_fleet_json(&state);
        let fleet: Value = serde_json::from_slice(&std::fs::read(home_dir.join("hive/fleet.json")).unwrap()).unwrap();
        assert!(fleet["agents"].as_array().unwrap().iter().any(|a| a["id"] == "worker-s1" && a["stopped"] == false));
        state.hive.lock().add_task(serde_json::json!({
            "id": "structured-job", "assignee": "worker-s1", "tempOwner": "worker-s1", "status": "doing",
        })).unwrap();
        finish_structured_turn(
            &state,
            "worker-s1",
            "tr-s1",
            "opencode",
            StructuredTurnEnd {
                assignment: &StructuredAssignment { task_id: "structured-job".into(), instruction_epoch: None },
                code: 0,
                quota_hit: None,
                final_text: "Structured summary done.",
                total_tokens: Some(420),
                total_cost: Some(0.01),
                session_id: Some("sess-s1"),
                provider_failure: None,
                provider_result: None,
                preparation_ms: 0,
                started_at: now,
                ready_at: None,
                first_text_at: None,
            },
        );

        assert!(state.workers.lock().is_empty());
        let sup_traces = state.supervisor.lock().traces();
        let tr = sup_traces.iter().find(|t| t.trace_id == "tr-s1").unwrap();
        assert_eq!(tr.hops.last().unwrap().stage, "Structured Exit");
        assert_eq!(
            tr.hops.last().unwrap().status,
            md_core::domain::FlowHopStatus::Ok
        );
        let hist = state.workers_history.lock();
        assert_eq!(hist.last().and_then(|v| v["result"].as_str()), Some("done"));
        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn intentional_god_kill_does_not_mark_crashed_or_degraded() {
        let (tmp, home_dir, state) =
            crate::routes_hive::tests::hive_test_state("intentional-god-kill");
        {
            let mut hive = state.hive.lock();
            hive.ensure_hive().unwrap();
            let _ = hive.register_worker(
                "god",
                serde_json::json!({
                    "id": "god",
                    "name": "god",
                    "role": "god",
                    "provider": "opencode",
                    "status": "working",
                    "stopped": false
                })
                .as_object()
                .cloned()
                .unwrap(),
            );
        }

        handle_agent_pty_exit_with_mode(&state, "god", 143, Some("SIGTERM"), "terminated", true);

        let crashes_dir = home_dir.join("hive/crashes");
        let crash_files: Vec<_> = std::fs::read_dir(&crashes_dir)
            .ok()
            .into_iter()
            .flatten()
            .flatten()
            .collect();
        assert!(crash_files.is_empty(), "planned kill must not create crash log");
        assert_eq!(state.supervisor.lock().god_degraded_reason(), None);
        assert!(state.hive.lock().inbox("human").is_empty());

        let reg = state.hive.lock().registry();
        assert_eq!(reg["agents"]["god"]["status"], "idle");
        assert_eq!(reg["agents"]["god"]["stopped"], true);

        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn clear_quota_pause_and_reset_clear_runtime_state() {
        let (tmp, _home_dir, state) =
            crate::routes_hive::tests::hive_test_state("clear-quota-and-reset");
        let now = now_ms();
        state
            .quota_paused_sessions
            .lock()
            .insert(("god".to_string(), "ses_1".to_string()));
        state
            .quota_paused_sessions
            .lock()
            .insert(("designer-1".to_string(), "ses_2".to_string()));
        state
            .supervisor
            .lock()
            .note_quota_exhausted("god", "Free usage limit reached", None, now);
        state
            .supervisor
            .lock()
            .note_spawn("designer-1", Some("opencode"), now);
        state
            .wake_failures
            .lock()
            .insert("god".to_string(), (now, 2));
        state
            .waiting_spawn_notices
            .lock()
            .insert("worker-1".to_string());

        state.clear_quota_pause_for("god");
        assert!(!state.quota_paused_sessions.lock().contains(&("god".into(), "ses_1".into())));
        assert!(state.quota_paused_sessions.lock().contains(&("designer-1".into(), "ses_2".into())));
        {
            let sup = state.supervisor.lock();
            let god = sup.agent_state("god").unwrap();
            assert_eq!(god.fsm, md_core::domain::AgentFsmState::Ready);
            assert!(god.quota_reason.is_none());
        }

        crate::routes_core::clear_floor_runtime(&state);
        assert!(state.supervisor.lock().agent_states().is_empty());
        assert!(state.quota_paused_sessions.lock().is_empty());
        assert!(state.wake_failures.lock().is_empty());
        assert!(state.waiting_spawn_notices.lock().is_empty());
        assert!(state.preserved_worktrees.lock().is_empty());

        std::fs::remove_dir_all(&tmp).ok();
    }

    #[test]
    fn finish_worker_normalizes_worktree_status_and_preserves_peak_tokens() {
        assert_eq!(normalize_history_worktree(None), None);
        assert_eq!(normalize_history_worktree(Some("")), None);
        assert_eq!(normalize_history_worktree(Some("none")), None);
        assert_eq!(normalize_history_worktree(Some("preserved")), Some("preserved"));
        assert_eq!(normalize_history_worktree(Some("removed")), Some("removed"));
        assert_eq!(
            normalize_history_worktree(Some("/home/office/HarnessAgents/worktrees/worker-foo")),
            Some("removed")
        );

        let (tmp, home_dir, state) =
            crate::routes_hive::tests::hive_test_state("worktree-and-peak-tokens");
        let wt_dir = home_dir.join("worktrees/worker-peak-test");
        std::fs::create_dir_all(&wt_dir).unwrap();
        let now = now_ms();
        // Simulate post-compaction drop: peak_tokens was 156_945, current ctx dropped to 36_000.
        state.hooks.context_by_id.lock().insert(
            "worker-peak-test".to_string(),
            md_hive::hooks::ContextSnapshot {
                agent_id: "worker-peak-test".to_string(),
                tokens: 36_000,
                limit: 200_000,
                ts: now,
            },
        );
        let rec = crate::state::WorkerRecord {
            worker_id: "worker-peak-test".to_string(),
            req_id: "peak-test".to_string(),
            pty_id: "pty-worker-peak-test".to_string(),
            name: "Peak Test".to_string(),
            job: "Research".to_string(),
            cwd: wt_dir.to_string_lossy().into_owned(),
            base_branch: "main".to_string(),
            provider: "opencode".to_string(),
            model: Some("free-mimo/mimo-v2.6-flash:free".to_string()),
            command: "opencode --auto".to_string(),
            started_at: now,
            token_cap: None,
            has_slack: false,
            releasing: false,
            worktree: Some(wt_dir.to_string_lossy().into_owned()),
            effort: None,
            requested_by: "god".to_string(),
            clone_of: None,
            template_applied: false,
            peak_tokens: 156_945,
        };
        finish_worker_record(&state, rec, "done", false, Some("Completed"));
        let hist = state.workers_history.lock();
        assert_eq!(hist.len(), 1);
        assert_eq!(
            hist[0]["worktree"], "removed",
            "history worktree must be normalized enum, never raw path"
        );
        assert_eq!(
            hist[0]["tokensUsed"], 156_945,
            "history tokensUsed must retain peak_tokens across compaction"
        );

        std::fs::remove_dir_all(&tmp).ok();
    }
}
