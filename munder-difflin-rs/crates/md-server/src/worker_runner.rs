//! Structured non-interactive worker execution using `md_providers::build_structured_command`
//! and line-by-line NDJSON stream decoding into `AgentSupervisor` and `hive/log.jsonl`.

use md_core::time::now_ms;
use md_providers::{StructuredStreamEvent, build_structured_command, parse_structured_event_line};
use md_pty::manager::SpawnOptions;
use serde_json::json;
use std::collections::HashMap;
use std::process::Stdio;
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use tokio::process::Command;

use crate::state::AppState;

pub(crate) struct StructuredTurnSpec {
    pub worker_id: String,
    pub trace_id: String,
    pub name: String,
    pub provider: String,
    pub model: Option<String>,
    pub cwd: String,
    pub prompt: String,
    pub auto_mode: bool,
    pub in_git_repo: bool,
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
        trace_id,
        name,
        provider,
        model,
        cwd,
        prompt,
        auto_mode,
        in_git_repo,
    } = turn;
    let Some(spec) =
        build_structured_command(&provider, model.as_deref(), &prompt, auto_mode, in_git_repo)
    else {
        return Err(format!("Unsupported structured runner provider: {provider}"));
    };

    let mut spawn_opts = SpawnOptions {
        id: format!("pty-{worker_id}"),
        cwd: cwd.clone(),
        command: spec.binary.clone(),
        args: spec.args.clone(),
        cols: Some(100),
        rows: Some(30),
        env: HashMap::new(),
        shell_script: None,
        provider: Some(provider.clone()),
        resume: Some(false),
        hive: None,
    };
    crate::hive_bootstrap::prepare_agent_spawn(
        &state,
        &mut spawn_opts,
        &worker_id,
        &name,
        &provider,
        false,
        Some("temp"),
    )
    .map_err(|e| format!("prepare_agent_spawn failed: {e}"))?;

    let mut cmd = Command::new(&spec.binary);
    cmd.kill_on_drop(true).args(&spawn_opts.args)
        .current_dir(&cwd)
        .env_clear()
        .envs(md_providers::isolation::agent_parent_environment())
        .envs(&spawn_opts.env)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .stdin(if spec.prompt_on_stdin {
            Stdio::piped()
        } else {
            Stdio::null()
        });

    let mut child = cmd
        .spawn()
        .map_err(|e| format!("failed spawning structured CLI `{}`: {e}", spec.binary))?;

    if spec.prompt_on_stdin
        && let Some(mut stdin) = child.stdin.take()
    {
        let input = prompt.clone();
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
        tokio::select! {
            biased;
            _ = &mut cancelled => { let _ = child.kill().await; return; }
            _ = consume_output => {}
        }
        let status = tokio::select! {
            biased;
            _ = &mut cancelled => { let _ = child.kill().await; return; }
            status = child.wait() => status,
        };
        if state.delivery.structured_stops.lock().remove(&worker_id).is_none() {
            return;
        }
        let code = status.as_ref().map_or(1, |s| s.code().unwrap_or(1));
        crate::worker_lifecycle::finish_structured_turn(
            &state,
            &worker_id,
            &trace_id,
            &provider,
            code,
            quota_hit.as_deref(),
            &final_text,
            total_tokens,
            total_cost,
            last_session_id.as_deref(),
        );
    });

    Ok(())
}
