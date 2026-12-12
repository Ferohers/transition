//! Structured non-interactive worker execution using `md_providers::build_structured_command`
//! and line-by-line NDJSON stream decoding into `AgentSupervisor` and `hive/log.jsonl`.

use md_core::time::now_ms;
use md_providers::{StructuredStreamEvent, parse_structured_event_line};
use md_providers::runner::{AgyRunResult, structured_result_required};
use md_pty::manager::SpawnOptions;
use serde_json::json;
use std::process::Stdio;
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::Command;

use crate::state::AppState;

pub(crate) struct StructuredTurnSpec {
    pub worker_id: String,
    pub assignment: crate::worker_lifecycle::StructuredAssignment,
    pub trace_id: String,
    pub provider: String,
    pub launch: SpawnOptions,
    pub stdin_prompt: Option<String>,
    pub preparation_ms: u64,
}

/// Launches one isolated non-interactive structured turn (`opencode run --format json`,
/// `codex exec --json`, `agy -p --output-format stream-json`, or `claude -p --output-format stream-json`)
/// in the background, feeding parsed tool/quota/completion events directly into `AppState`.
pub(crate) fn spawn_structured_turn(
    state: AppState,
    turn: StructuredTurnSpec,
    registration: tokio::sync::oneshot::Receiver<()>,
) -> Result<(), String> {
    let StructuredTurnSpec {
        worker_id,
        assignment,
        trace_id,
        provider,
        launch,
        stdin_prompt,
        preparation_ms,
    } = turn;
    let mut cmd = Command::new(&launch.command);
    cmd.kill_on_drop(true).args(&launch.args)
        .current_dir(&launch.cwd)
        .env_clear()
        .envs(md_providers::isolation::agent_parent_environment())
        .envs(&launch.env)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .stdin(if stdin_prompt.is_some() {
            Stdio::piped()
        } else {
            Stdio::null()
        });

    let mut child = cmd
        .spawn()
        .map_err(|e| format!("failed spawning structured CLI `{}`: {e}", launch.command))?;
    let started_at = now_ms();

    if let Some(input) = stdin_prompt
        && let Some(mut stdin) = child.stdin.take()
    {
        tokio::spawn(async move {
            let _ = stdin.write_all(input.as_bytes()).await;
            let _ = stdin.shutdown().await;
        });
    }

    let (stop, mut cancelled) = tokio::sync::oneshot::channel();
    state.delivery.structured_stops.lock().insert(worker_id.clone(), stop);
    let stdout = child.stdout.take();
    let stderr = child.stderr.take();

    tokio::spawn(async move {
        // Publish the roster, trace, and objective before consuming even a fast exit.
        if registration.await.is_err() {
            let _ = child.kill().await;
            return;
        }
        let mut last_session_id: Option<String> = None;
        let mut total_tokens: Option<u64> = None;
        let mut total_cost: Option<f64> = None;
        let mut final_text = String::new();
        let mut quota_hit: Option<String> = None;
        let mut agy_result: Option<AgyRunResult> = None;
        let mut ready_at = None;
        let mut first_text_at = None;

        if let Some(err_stream) = stderr {
            let st_err = state.clone();
            let wid_err = worker_id.clone();
            tokio::spawn(async move {
                let mut reader = BufReader::new(err_stream).lines();
                while let Ok(Some(line)) = reader.next_line().await {
                    if let Some(qa) = md_providers::parse_opencode_quota_error_line(&line) {
                        st_err.note_provider_quota_pause(
                            &wid_err,
                            "Free usage limit reached",
                            (!qa.reset_at.is_empty()).then_some(qa.reset_at.as_str()),
                        );
                        crate::routes_diagnostics::emit_flow_health(&st_err);
                    }
                }
            });
        }

        let consume_output = async {
            if let Some(out_stream) = stdout {
                let mut reader = BufReader::new(out_stream).lines();
                while let Ok(Some(line)) = reader.next_line().await {
                    let ev = parse_structured_event_line(&provider, &line);
                    if matches!(&ev, StructuredStreamEvent::TextDelta { .. }
                        | StructuredStreamEvent::ToolCall { .. }
                        | StructuredStreamEvent::ToolResult { .. })
                    {
                        state.hooks.last_active_ts_by_id.lock().insert(worker_id.clone(), now_ms());
                    }
                    match ev {
                        StructuredStreamEvent::SessionStarted { ref session_id } => {
                            ready_at.get_or_insert_with(now_ms);
                            last_session_id = Some(session_id.clone());
                            state
                                .hooks
                                .session_by_id
                                .lock()
                                .insert(worker_id.clone(), session_id.clone());
                            state.supervisor.lock().note_hook(
                                &worker_id,
                                "SessionStart",
                                None,
                                false,
                                now_ms(),
                            );
                        }
                        StructuredStreamEvent::TextDelta { ref text } => {
                            if !text.trim().is_empty() {
                                first_text_at.get_or_insert_with(now_ms);
                            }
                            if !final_text.is_empty() && !text.starts_with('\n') {
                                final_text.push('\n');
                            }
                            final_text.push_str(text);
                        }
                        StructuredStreamEvent::ToolCall { ref tool, .. } => {
                            state.supervisor.lock().note_hook(
                                &worker_id,
                                "PreToolUse",
                                Some(tool),
                                false,
                                now_ms(),
                            );
                        }
                        StructuredStreamEvent::ToolResult { ref tool, .. } => {
                            state.supervisor.lock().note_hook(
                                &worker_id,
                                "PostToolUse",
                                Some(tool),
                                false,
                                now_ms(),
                            );
                        }
                        StructuredStreamEvent::TurnComplete {
                            ref session_id,
                            cost_usd,
                            tokens,
                        } => {
                            if let Some(sid) = session_id {
                                last_session_id = Some(sid.clone());
                            }
                            if tokens.is_some() {
                                total_tokens = tokens;
                            }
                            if cost_usd.is_some() {
                                total_cost = cost_usd;
                            }
                            state.supervisor.lock().note_hook(
                                &worker_id,
                                "Stop",
                                None,
                                false,
                                now_ms(),
                            );
                        }
                        StructuredStreamEvent::AgyResult { ref result } => {
                            if let Some(id) = result.conversation_id.as_ref().filter(|id| !id.is_empty()) {
                                last_session_id = Some(id.clone());
                            }
                            total_tokens = result.usage.total_tokens;
                            if let Some(response) = result.response.as_ref().filter(|text| !text.trim().is_empty()) {
                                final_text.clone_from(response);
                            }
                            agy_result = Some(result.clone());
                        }
                        StructuredStreamEvent::QuotaError {
                            ref message,
                            ref reset_at,
                        } => {
                            quota_hit = Some(message.clone());
                            state.note_provider_quota_pause(
                                &worker_id,
                                message,
                                reset_at.as_deref(),
                            );
                        }
                        StructuredStreamEvent::Unknown => {}
                    }
                    if !matches!(ev, StructuredStreamEvent::Unknown) {
                        state.emit(
                            "hive:structuredEvent",
                            json!({
                                "agentId": worker_id,
                                "provider": provider,
                                "event": ev,
                            }),
                        );
                    }
                }
            }

        };
        let status = tokio::select! {
            biased;
            stop = &mut cancelled => {
                let stopped = child.kill().await.is_ok() || child.try_wait().is_ok_and(|status| status.is_some());
                if stop.is_ok() && stopped {
                    crate::worker_lifecycle::finish_stopped_worker(&state, &worker_id);
                }
                return;
            }
            status = async {
                consume_output.await;
                child.wait().await
            } => status,
        };
        if state.delivery.structured_stops.lock().remove(&worker_id).is_none() {
            return;
        }
        let code = status.as_ref().map_or(1, |s| s.code().unwrap_or(1));
        let provider_failure = if structured_result_required(&provider) {
            match agy_result.as_ref() {
                Some(result) => result.failure_reason(),
                None => Some(format!("Agy exited without a final result receipt (exit {code}).")),
            }
        } else {
            None
        };
        crate::worker_lifecycle::finish_structured_turn(
            &state,
            &worker_id,
            &trace_id,
            &provider,
            crate::worker_lifecycle::StructuredTurnEnd {
                assignment: &assignment,
                code,
                quota_hit: quota_hit.as_deref(),
                final_text: &final_text,
                total_tokens,
                total_cost,
                session_id: last_session_id.as_deref(),
                provider_failure: provider_failure.as_deref(),
                provider_result: agy_result.as_ref(),
                preparation_ms,
                started_at,
                ready_at,
                first_text_at,
            },
        );
    });

    Ok(())
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use crate::state::WorkerRecord;

    #[tokio::test]
    async fn office_workflow_structured_result_requires_current_launch_instruction() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("agy-terminal-result");
        for (worker, denied, revised) in [
            ("worker-denied", true, false),
            ("worker-success", false, false),
            ("worker-revised", false, true),
        ] {
            let ts = now_ms();
            {
                let mut hive = state.hive.lock();
                hive.register_worker(worker, serde_json::Map::from_iter([
                    ("name".into(), json!(worker)),
                    ("provider".into(), json!("antigravity")),
                    ("tempLaunch".into(), json!({"completionMode":"runner"})),
                ])).unwrap();
                hive.add_task(json!({
                    "id": worker, "status": "doing", "assignee": worker, "tempOwner": worker,
                    "expectedArtifacts": ["verified.txt"], "instructionEpoch": worker,
                })).unwrap();
                hive.add_task(json!({
                    "id": format!("qa-{worker}"), "status": "todo", "assignee": "reviewer",
                    "dependsOn": [worker], "awaitingDependencies": true,
                })).unwrap();
            }
            let cwd = home.join("hive/projects").join(worker);
            std::fs::create_dir_all(&cwd).unwrap();
            std::fs::write(cwd.join("verified.txt"), "verified").unwrap();
            state.workers.lock().push(WorkerRecord {
                worker_id: worker.into(), req_id: worker.into(), pty_id: format!("pty-{worker}"),
                name: worker.into(), job: "Verify an artifact".into(), cwd: cwd.display().to_string(),
                base_branch: "main".into(), provider: "antigravity".into(), model: None,
                command: "structured:agy".into(), started_at: ts, token_cap: None, has_slack: false,
                releasing: false, worktree: None, effort: None, requested_by: "god".into(),
                clone_of: None, template_applied: false, peak_tokens: 0,
            });
            let outbox = home.join("hive/agents").join(worker).join("outbox");
            std::fs::create_dir_all(&outbox).unwrap();
            md_core::repo_fs::atomic_write_json(&outbox.join("done.json"), &json!({
                "to":"god", "act":"done", "subject":"Early report", "body":"Premature completion",
            })).unwrap();
            crate::hive_poller_wake::process_outboxes_tick(&state);
            assert!(outbox.join(".sent/done.json").is_file());
            assert!(state.hive.lock().tasks()["tasks"].as_array().unwrap().iter()
                .any(|task| task["id"] == worker && task["status"] == "doing"));
            assert!(!state.hive.lock().inbox("god").iter().any(|message| message["subject"] == "Early report"));

            let result = json!({"event":"result","result":{
                "status":"SUCCESS", "conversation_id":"agy-test", "response":"Checked the file.",
                "duration_seconds":0.05, "num_turns":2, "usage":{"total_tokens":71},
                "denied_actions": if denied { json!([{"name":"read_file"}]) } else { json!([]) },
            }});
            let script = format!("cat <<'AGY_EVENTS'\n{}\n{}\n{result}\nAGY_EVENTS",
                json!({"event":"init","conversation_id":"agy-test"}),
                json!({"event":"step_update","step_update":{"step_type":"agent_response","text_delta":"Checked"}}));
            let (register, registered) = tokio::sync::oneshot::channel();
            spawn_structured_turn(state.clone(), StructuredTurnSpec {
                worker_id: worker.into(), trace_id: worker.into(), provider: "antigravity".into(),
                assignment: crate::worker_lifecycle::StructuredAssignment {
                    task_id: worker.into(), instruction_epoch: Some(worker.into()),
                },
                launch: SpawnOptions {
                    id: format!("pty-{worker}"), cwd: cwd.display().to_string(), command: "/bin/sh".into(),
                    args: vec!["-c".into(), script], cols: None, rows: None, env: Default::default(),
                    provider: Some("antigravity".into()), resume: None, shell_script: None, hive: None,
                },
                stdin_prompt: None, preparation_ms: 5,
            }, registered).unwrap();
            if revised {
                state.hive.lock().send_message(json!({
                    "to":worker, "act":"request", "work":worker,
                    "subject":"Corrected brief", "body":"Check the revised file.",
                }), "god").unwrap();
            }
            register.send(()).unwrap();
            let card = tokio::time::timeout(std::time::Duration::from_secs(4), async {
                loop {
                    let ledger = state.hive.lock().tasks();
                    let task = ledger["tasks"].as_array().unwrap().iter().find(|task| task["id"] == worker).unwrap();
                    if task["status"] != "doing" {
                        break task.clone();
                    }
                    tokio::time::sleep(std::time::Duration::from_millis(10)).await;
                }
            }).await.unwrap();
            if revised {
                assert_eq!(card["status"], "blocked");
                assert!(card["lastError"].as_str().unwrap().contains("earlier instruction"));
                assert!(card["completedAt"].is_null());
                assert!(card["summary"].is_null());
                assert!(cwd.join("verified.txt").is_file());
                let ledger = state.hive.lock().tasks();
                let qa_id = format!("qa-{worker}");
                let qa = ledger["tasks"].as_array().unwrap().iter().find(|task| task["id"] == qa_id).unwrap();
                assert_eq!(qa["status"], "todo");
                assert!(qa["assignmentReceipt"].is_null());
            } else if denied {
                assert_eq!(card["status"], "blocked");
                assert!(card["lastError"].as_str().unwrap().contains("could not obtain tool approval"));
            } else {
                assert_eq!(card["status"], "done");
                assert_eq!(card["summary"], "Checked the file.");
            }
        }
        state.delivery.clear_all();
        std::fs::remove_dir_all(dir).ok();
    }
}
