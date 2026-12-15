//! Structured non-interactive worker execution using `md_providers::build_structured_command`
//! and line-by-line NDJSON stream decoding into `AgentSupervisor` and `hive/log.jsonl`.

use md_core::time::now_ms;
use md_providers::{StructuredStreamEvent, parse_structured_event_line};
use md_providers::runner::{AgyRunResult, structured_result_required};
use md_pty::manager::SpawnOptions;
use serde_json::json;
use std::process::Stdio;
use tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader};
use std::time::Duration;

const OUTPUT_LIMIT: usize = 4 * 1024 * 1024;

async fn next_event(reader: &mut (impl tokio::io::AsyncBufRead + Unpin)) -> std::io::Result<Option<String>> {
    let mut bytes = Vec::new();
    let size = reader.take(OUTPUT_LIMIT as u64 + 1).read_until(b'\n', &mut bytes).await?;
    if size > OUTPUT_LIMIT {
        return Err(std::io::Error::other("structured event exceeds 4 MiB"));
    }
    Ok((size > 0).then(|| String::from_utf8_lossy(&bytes).into_owned()))
}

async fn terminate(child: &mut tokio::process::Child) -> bool {
    #[cfg(unix)]
    if let Some(pid) = child.id() {
        md_core::bounded_process::kill_group(pid);
    }
    child.kill().await.is_ok() || child.try_wait().is_ok_and(|status| status.is_some())
}
use tokio::process::Command;

use crate::state::AppState;

pub(crate) struct StructuredTurnSpec {
    pub worker_id: String,
    pub trace_id: String,
    pub provider: String,
    pub launch: SpawnOptions,
    pub stdin_prompt: Option<String>,
    pub preparation_ms: u64,
}

/// Launches one isolated non-interactive structured turn (`opencode run --format json`,
/// Wraps an agent command in the host OS kernel sandbox (`sandbox-exec` on macOS,
/// `bwrap` on Linux) when `agentSandbox` is enabled (default `true`) and the host
/// runtime supports it (auto-probed once at boot; falls back cleanly in restricted Docker).
pub(crate) fn sandbox_wrap_for_state(
    state: &AppState,
    cwd: &std::path::Path,
    agent_dir: Option<&std::path::Path>,
    program: &str,
    args: &[String],
) -> (String, Vec<String>) {
    let cfg = state.config.lock().read();
    let sandbox_enabled = cfg
        .extra
        .get("agentSandbox")
        .and_then(serde_json::Value::as_bool)
        .unwrap_or(true);
    if !sandbox_enabled {
        return (program.to_string(), args.to_vec());
    }
    let extra_protected: Vec<std::path::PathBuf> = cfg
        .extra
        .get("protectedPaths")
        .and_then(serde_json::Value::as_array)
        .map(|arr| {
            arr.iter()
                .filter_map(serde_json::Value::as_str)
                .map(md_core::config::expand_tilde)
                .collect()
        })
        .unwrap_or_default();
    let policy = md_providers::sandbox::policy_for_agent(
        cwd,
        agent_dir,
        state.harness_home().as_deref(),
        &extra_protected,
    );
    match md_providers::sandbox::wrap_command(program, args, &policy) {
        Some(wrapped) => (wrapped.program, wrapped.args),
        None => (program.to_string(), args.to_vec()),
    }
}

/// Runs a structured streaming CLI turn (`opencode run --format json` or
/// `agy -p --output-format stream-json`) in the background, feeding parsed
/// tool/quota/completion events directly into `AppState`.
pub(crate) fn spawn_structured_turn(
    state: AppState,
    turn: StructuredTurnSpec,
    registration: tokio::sync::oneshot::Receiver<()>,
) -> Result<(), String> {
    let StructuredTurnSpec {
        worker_id,
        trace_id,
        provider,
        launch,
        stdin_prompt,
        preparation_ms,
    } = turn;
    let agent_dir = launch.env.get("AGENT_DIR").map(std::path::PathBuf::from);
    let (program, args) = sandbox_wrap_for_state(
        &state,
        std::path::Path::new(&launch.cwd),
        agent_dir.as_deref(),
        &launch.command,
        &launch.args,
    );
    let mut cmd = Command::new(&program);
    cmd.kill_on_drop(true).args(&args)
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

    #[cfg(unix)]
    cmd.process_group(0);
    let epoch = state.reset_epoch.load(std::sync::atomic::Ordering::Acquire);
    let idle = Duration::from_secs(state.config.lock().read().extra.get("workerIdleTimeoutMinutes")
        .and_then(serde_json::Value::as_u64).unwrap_or(20).clamp(1, 1440) * 60);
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
            terminate(&mut child).await;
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

        let mut failure = None;
        let mut complete = false;
        let stderr_output = async {
            let mut quota = None;
            if let Some(err_stream) = stderr {
                let mut reader = BufReader::new(err_stream);
                while let Some(line) = next_event(&mut reader).await? {
                    if let Some(qa) = md_providers::parse_opencode_quota_error_line(&line) {
                        let _guard = state.maintenance.read().await;
                        if epoch != state.reset_epoch.load(std::sync::atomic::Ordering::Acquire) {
                            return Err(std::io::Error::other("floor changed"));
                        }
                        state.note_provider_quota_pause(
                            &worker_id, "Free usage limit reached",
                            (!qa.reset_at.is_empty()).then_some(qa.reset_at.as_str()),
                        );
                        quota = Some("Free usage limit reached".to_owned());
                    }
                }
            }
            Ok::<_, std::io::Error>(quota)
        };
        let consume_output = async {
            if let Some(out_stream) = stdout {
                let mut reader = BufReader::new(out_stream);
                while let Some(line) = tokio::time::timeout(idle, next_event(&mut reader)).await
                    .map_err(|_| std::io::Error::other("structured worker idle timeout"))??
                {
                    let _guard = state.maintenance.read().await;
                    if epoch != state.reset_epoch.load(std::sync::atomic::Ordering::Acquire) {
                        return Err(std::io::Error::other("floor changed"));
                    }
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
                            if final_text.len().saturating_add(text.len()) > OUTPUT_LIMIT {
                                return Err(std::io::Error::other("structured response exceeds 4 MiB"));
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
                            complete = true;
                        }
                        StructuredStreamEvent::Failure { ref message } => {
                            failure = Some(message.clone());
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

            Ok::<_, std::io::Error>(())
        };
        let outcome = tokio::select! {
            biased;
            stop = &mut cancelled => {
                if terminate(&mut child).await && stop.is_ok() {
                    let _guard = state.maintenance.read().await;
                    if epoch == state.reset_epoch.load(std::sync::atomic::Ordering::Acquire) {
                        crate::worker_lifecycle::finish_stopped_worker(&state, &worker_id);
                    }
                }
                return;
            }
            result = async {
                tokio::pin!(stderr_output);
                tokio::pin!(consume_output);
                let mut stderr_result = None;
                tokio::select! {
                    result = &mut stderr_output => {
                        stderr_result = Some(result?);
                        consume_output.await?;
                    }
                    result = &mut consume_output => result?,
                }
                tokio::time::timeout(Duration::from_secs(30), async {
                    let quota = match stderr_result {
                        Some(result) => result,
                        None => stderr_output.await?,
                    };
                    Ok::<_, std::io::Error>((quota, child.wait().await?))
                }).await.map_err(|_| std::io::Error::other("structured worker exit timeout"))?
            } => result,
        };
        let code = match outcome {
            Ok((stderr_quota, status)) => {
                quota_hit = quota_hit.or(stderr_quota);
                status.code().unwrap_or(1)
            }
            Err(err) => {
                terminate(&mut child).await;
                failure = Some(err.to_string());
                1
            }
        };
        let _guard = state.maintenance.read().await;
        if epoch != state.reset_epoch.load(std::sync::atomic::Ordering::Acquire)
            || state.delivery.structured_stops.lock().remove(&worker_id).is_none() {
            return;
        }
        let provider_failure = if quota_hit.is_some() {
            None
        } else if failure.is_some() {
            failure
        } else if structured_result_required(&provider) {
            match agy_result.as_ref() {
                Some(result) => result.failure_reason(),
                None => Some(format!("Agy exited without a final result receipt (exit {code}).")),
            }
        } else if code == 0 && !complete {
            Some("OpenCode exited without a completed step.".to_string())
        } else {
            None
        };
        if complete && code == 0 && provider_failure.is_none() && quota_hit.is_none() {
            state.supervisor.lock().note_hook(&worker_id, "Stop", None, false, now_ms());
        }
        crate::worker_lifecycle::finish_structured_turn(
            &state,
            &worker_id,
            &trace_id,
            &provider,
            crate::worker_lifecycle::StructuredTurnEnd {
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
    async fn structured_result_owns_completion_even_with_an_early_outbox_report() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("agy-terminal-result");
        for (worker, denied) in [
            ("worker-denied", true), ("worker-success", false),
            ("worker-error", false), ("worker-empty", false), ("worker-complete", false),
        ] {
            let provider = if matches!(worker, "worker-success" | "worker-denied") { "antigravity" } else { "opencode" };
            let ts = now_ms();
            {
                let mut hive = state.hive.lock();
                hive.register_worker(worker, serde_json::Map::from_iter([
                    ("name".into(), json!(worker)),
                    ("provider".into(), json!(provider)),
                    ("tempLaunch".into(), json!({"completionMode":"runner"})),
                ])).unwrap();
                hive.add_task(json!({
                    "id": worker, "status": "doing", "assignee": worker, "tempOwner": worker,
                    "expectedArtifacts": ["verified.txt"],
                })).unwrap();
            }
            let cwd = home.join("hive/projects").join(worker);
            std::fs::create_dir_all(&cwd).unwrap();
            std::fs::write(cwd.join("verified.txt"), "verified").unwrap();
            state.workers.lock().push(WorkerRecord {
                worker_id: worker.into(), req_id: worker.into(), pty_id: format!("pty-{worker}"),
                name: worker.into(), job: "Verify an artifact".into(), cwd: cwd.display().to_string(),
                base_branch: "main".into(), provider: provider.into(), model: None,
                command: format!("structured:{provider}"), started_at: ts, token_cap: None, has_slack: false,
                releasing: false, worktree: None, effort: None, requested_by: "god".into(),
                clone_of: None, template_applied: false, peak_tokens: 0,
                shortcut_id: None, max_tool_calls: None, tool_calls_used: 0,
            });
            let outbox = home.join("hive/agents").join(worker).join("outbox");
            std::fs::create_dir_all(&outbox).unwrap();
            md_core::repo_fs::atomic_write_json(&outbox.join("done.json"), &json!({
                "to":"god", "act":"done", "subject":"Early report", "body":"Premature completion",
            })).unwrap();
            crate::hive_poller_wake::process_outboxes_tick(&state);
            assert!(outbox.join(".sent/done.json").is_file());
            assert_eq!(state.hive.lock().tasks()["tasks"].as_array().unwrap().last().unwrap()["status"], "doing");
            assert!(!state.hive.lock().inbox("god").iter().any(|message| message["subject"] == "Early report"));

            let result = json!({"event":"result","result":{
                "status":"SUCCESS", "conversation_id":"agy-test", "response":"Checked the file.",
                "duration_seconds":0.05, "num_turns":2, "usage":{"total_tokens":71},
                "denied_actions": if denied { json!([{"name":"read_file"}]) } else { json!([]) },
            }});
            let script = format!("cat <<'AGY_EVENTS'\n{}\n{}\n{result}\nAGY_EVENTS",
                json!({"event":"init","conversation_id":"agy-test"}),
                json!({"event":"step_update","step_update":{"step_type":"agent_response","text_delta":"Checked"}}));
            let script = match worker {
                "worker-error" => r#"echo '{"type":"error","error":{"data":{"message":"model unavailable"}}}'"#.into(),
                "worker-empty" => r#"echo '{"type":"step_finish","part":{"reason":"tool-calls"}}'"#.into(),
                "worker-complete" => r#"echo '{"type":"text","part":{"text":"Checked the file."}}'; echo '{"type":"step_finish","part":{"reason":"stop"}}'"#.into(),
                _ => script,
            };
            let (register, registered) = tokio::sync::oneshot::channel();
            spawn_structured_turn(state.clone(), StructuredTurnSpec {
                worker_id: worker.into(), trace_id: worker.into(), provider: provider.into(),
                launch: SpawnOptions {
                    id: format!("pty-{worker}"), cwd: cwd.display().to_string(), command: "/bin/sh".into(),
                    args: vec!["-c".into(), script], cols: None, rows: None, env: Default::default(),
                    provider: Some(provider.into()), resume: None, shell_script: None, hive: None,
                },
                stdin_prompt: None, preparation_ms: 5,
            }, registered).unwrap();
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
            if matches!(worker, "worker-empty" | "worker-error") {
                assert_eq!(card["status"], "blocked");
                let expected = if worker == "worker-empty" { "without a completed step" } else { "model unavailable" };
                assert!(card["lastError"].as_str().unwrap().contains(expected));
                assert!(state.hive.lock().inbox("god").iter().any(|message| message["body"].as_str().is_some_and(|s| s.contains(expected))));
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
