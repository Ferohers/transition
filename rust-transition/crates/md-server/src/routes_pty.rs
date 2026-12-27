//! PTY process management routes, terminal probe handlers, and WebSocket event/PTY streams.

use crate::routes_hive;
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{
        Path, Query, State,
        ws::{Message, WebSocket, WebSocketUpgrade},
    },
    response::IntoResponse,
    routing::{get, post},
};
use md_pty::{
    manager::{PtyEvent, PtyListEntry, PtyManager, SpawnOptions, SpawnResult},
    submitter::{PtySubmitRequest, TerminalProbeReply},
};
use serde::{Deserialize, Serialize};
use std::borrow::Cow;
use tokio::sync::broadcast;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PtyWriteReq {
    id: String,
    data: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PtyResizeReq {
    id: String,
    cols: u16,
    rows: u16,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PtyIdReq {
    id: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PtyWithdrawReq {
    #[serde(rename = "ref")]
    ref_id: String,
}

async fn pty_spawn(
    State(state): State<AppState>,
    Json(opts): Json<SpawnOptions>,
) -> Json<SpawnResult> {
    match tokio::task::spawn_blocking(move || {
        let Ok(_maintenance) = state.maintenance.try_read() else {
            return SpawnResult { ok: false, cwd: None, cli_missing: None,
                error: Some("Office is applying a workspace change. Retry opening the terminal shortly.".into()),
                seed_prompt: None, resumed: None, resume_not_found: None };
        };
        pty_spawn_sync(&state, opts)
    }).await {
        Ok(res) => Json(res),
        Err(err) => Json(SpawnResult {
            ok: false,
            cwd: None,
            cli_missing: None,
            error: Some(err.to_string()),
            seed_prompt: None,
            resumed: None,
            resume_not_found: None,
        }),
    }
}

pub(crate) fn pty_spawn_sync(state: &AppState, mut opts: SpawnOptions) -> SpawnResult {
    let hive_meta = opts.hive.as_ref().and_then(|v| v.as_object());
    let agent_id = hive_meta
        .and_then(|m| m.get("id").and_then(|v| v.as_str()))
        .map(ToString::to_string)
        .unwrap_or_else(|| {
            opts.id
                .strip_prefix("pty-")
                .unwrap_or(&opts.id)
                .to_string()
        });
    let Some(_launch) = state.reserve_launch(&agent_id) else {
        return SpawnResult { ok: false, error: Some(format!("Agent {agent_id} is running or starting")),
            cwd: None, cli_missing: None, seed_prompt: None, resumed: None, resume_not_found: None };
    };
    let name = hive_meta
        .and_then(|m| m.get("name").and_then(|v| v.as_str()))
        .map(ToString::to_string)
        .unwrap_or_else(|| agent_id.clone());
    let explicit_or_meta_provider = opts.provider.clone().or_else(|| {
        hive_meta
            .and_then(|m| m.get("provider").and_then(|v| v.as_str()))
            .map(ToString::to_string)
    });
    let provider = state
        .resolve_agent_provider(explicit_or_meta_provider.as_deref(), &agent_id)
        .or_else(|| {
            state
                .provider_registry
                .first_installed()
                .map(ToString::to_string)
        })
        .unwrap_or_else(|| "unknown".to_string());
    let is_god = hive_meta
        .and_then(|m| m.get("isGod").and_then(|v| v.as_bool()))
        .unwrap_or(agent_id == "god");
    let role = hive_meta
        .and_then(|m| m.get("role").and_then(|v| v.as_str()))
        .map(ToString::to_string);
    let addition = if let Some(meta) = opts.hive.as_ref().filter(|meta| !is_god || meta.get("residentAddition").is_some()) {
        match crate::resident_identity::admit(state, &agent_id, &name, meta) {
            Ok(addition) => addition,
            Err(error) => return SpawnResult { ok: false, error: Some(error), cwd: None,
                cli_missing: None, seed_prompt: None, resumed: None, resume_not_found: None },
        }
    } else {
        None
    };
    // Inherit configured model if none was supplied in `opts.hive.model`:
    // - For `god`, inherit `config.godModel` when spawning on the configured `godProvider`.
    // - For workers, inherit `default_worker_model` (falling back to `godModel` on same provider).
    let has_model = opts
        .hive
        .as_ref()
        .and_then(|v| v.get("model"))
        .and_then(|v| v.as_str())
        .is_some_and(|s| !s.trim().is_empty());
    if !has_model {
        let cfg = state.config.lock().read();
        let god_provider = cfg
            .extra
            .get("godProvider")
            .and_then(|v| v.as_str())
            .unwrap_or("opencode");
        let inherited = if is_god {
            (provider == god_provider)
                .then(|| {
                    cfg.extra
                        .get("godModel")
                        .and_then(|v| v.as_str())
                        .map(str::trim)
                        .filter(|s| !s.is_empty())
                })
                .flatten()
        } else {
            crate::worker_lifecycle::default_worker_model(&cfg, provider == god_provider)
        };
        if let Some(inherited) = inherited {
            let inherited = inherited.to_string();
            let hive_obj = opts
                .hive
                .get_or_insert_with(|| serde_json::json!({}));
            if let Some(map) = hive_obj.as_object_mut() {
                map.insert("model".to_string(), serde_json::Value::String(inherited));
            }
        }
    }

    // An empty or `@auto` folder means "give this agent its own private folder".
    let was_auto = md_hive::workspace::is_auto_cwd(&opts.cwd);
    match crate::routes_agent_workspaces::resolve_spawn_cwd(state, &agent_id, &opts.cwd) {
        Ok(cwd) => {
            if let Some(hive) = opts.hive.as_mut().and_then(|v| v.as_object_mut()) {
                hive.insert("cwd".to_string(), serde_json::Value::String(cwd.clone()));
            }
            opts.cwd = cwd;
        }
        Err(error) => {
            return SpawnResult {
                ok: false,
                cwd: None,
                cli_missing: None,
                error: Some(error),
                seed_prompt: None,
                resumed: None,
                resume_not_found: None,
            };
        }
    }
    if !was_auto {
        crate::routes_agent_workspaces::warn_if_shared(
            state,
            &agent_id,
            &md_core::config::expand_tilde(&opts.cwd),
        );
    }

    // On web, allow creating new workspace subfolders inside configured `harnessHome`
    // (e.g. `<harnessHome>/Projects`) when adding an agent.
    if let Some(home) = state.harness_home() {
        let hive_root = home.join("hive");
        let cwd_path = md_core::config::expand_tilde(&opts.cwd);
        let canon_h = std::fs::canonicalize(&home).unwrap_or_else(|_| home.clone());
        if !cwd_path.is_dir() {
            let new_path = if let Some(projects) = state.mounted_projects_root() {
                state.mounted_project_path(&projects, &cwd_path).ok()
            } else {
                (cwd_path.starts_with(&home) || cwd_path.starts_with(&canon_h))
                    .then(|| cwd_path.clone())
            };
            if let Some(path) = new_path {
                let _ = std::fs::create_dir_all(path);
            }
        }
        if md_hive::manager::in_hive_projects(&hive_root, &cwd_path)
            && let Some(top) = md_hive::manager::hive_project_top_of(&hive_root, &cwd_path)
        {
            let _ = md_git::init_repo_sync(&top, Some("Project folder made by Munder Difflin"));
        }
    }

    let seed_prompt = match crate::hive_bootstrap::prepare_agent_spawn(
        state,
        &mut opts,
        &agent_id,
        &name,
        &provider,
        is_god,
        role.as_deref(),
    ) {
        Ok(seed) => seed,
        Err(error) => {
            return SpawnResult {
                ok: false,
                cwd: None,
                cli_missing: None,
                error: Some(error),
                seed_prompt: None,
                resumed: None,
                resume_not_found: None,
            };
        }
    };
    opts.provider = Some(provider.clone());
    let mut res = crate::opencode_delivery::spawn_terminal(state, opts);
    if let Some(addition) = addition {
        addition.finish(state, &agent_id, res.ok);
    }
    if res.ok {
        let now = md_core::time::now_ms();
        state.ended_agents.lock().remove(&agent_id);
        state.clear_quota_pause_for(&agent_id);
        state.switch_clear.lock().note_spawn(&agent_id, now);
        state
            .supervisor
            .lock()
            .note_spawn(&agent_id, Some(&provider), now);
        crate::hive_bootstrap::sync_fleet_json(state);
        state.fleet_sync.notify_dirty(state, true);
        state.emit("pty:spawned", serde_json::json!({ "agentId": agent_id }));
        let mut seed_prompt = seed_prompt.filter(|_| res.resumed != Some(true));
        if res.resume_not_found == Some(true) && let Some(seed) = &mut seed_prompt {
            seed.push_str("\nThe previous OpenCode conversation is missing. Read your handoff.md and the current task board, preserve verified work, and check pending mail before taking another action.");
        }
        if let Some(ref seed) = seed_prompt {
            let _ = state.delivery.enqueue_and_notify(
                state,
                md_db::EnqueueRequest {
                    agent_id: agent_id.clone(),
                    kind: md_db::QueueItemKind::Seed,
                    priority: Some(0),
                    text: seed.clone(),
                    source: "pty-spawn-seed".to_string(),
                    provider_hint: Some(provider.clone()),
                    precondition: None,
                    dedupe_key: Some(format!("seed:{agent_id}")),
                    meta_json: None,
                    now_ms: now as i64,
                },
            );
        } else {
            state.delivery.notify(state, &agent_id);
        }
        res.seed_prompt = seed_prompt;
        res.resumed = res.resumed.or(Some(false));
    }
    res
}

async fn pty_write(
    State(state): State<AppState>,
    Json(req): Json<PtyWriteReq>,
) -> Json<serde_json::Value> {
    let Ok(_maintenance) = state.maintenance.try_read() else {
        return Json(serde_json::json!({ "ok": false, "error": "Office is applying a workspace change. Retry the terminal input shortly." }));
    };
    match state.pty.write(&req.id, &req.data).await {
        Ok(()) => Json(serde_json::json!({ "ok": true })),
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn pty_resize(
    State(state): State<AppState>,
    Json(req): Json<PtyResizeReq>,
) -> Json<serde_json::Value> {
    match state.pty.resize(&req.id, req.cols, req.rows) {
        Ok(pending) => {
            if pending {
                Json(serde_json::json!({ "ok": true, "pending": true }))
            } else {
                Json(serde_json::json!({ "ok": true }))
            }
        }
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn pty_redraw(
    State(state): State<AppState>,
    Json(req): Json<PtyIdReq>,
) -> Json<serde_json::Value> {
    match state.pty.redraw(&req.id).await {
        Ok(()) => Json(serde_json::json!({ "ok": true })),
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn pty_kill(
    State(state): State<AppState>,
    Json(req): Json<PtyIdReq>,
) -> Json<serde_json::Value> {
    let Ok(_maintenance) = state.maintenance.try_read() else {
        return Json(serde_json::json!({ "ok": false, "error": "Office is applying a workspace change. Retry closing the terminal shortly." }));
    };
    match close_terminal(&state, &req.id) {
        Ok(()) => Json(serde_json::json!({ "ok": true })),
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

pub(crate) fn close_terminal(state: &AppState, id: &str) -> Result<(), md_pty::manager::PtyError> {
    state.delivery.native.remove(id);
    state.pty.kill(id)?;
    state.pty.forget_pty(id);
    state.submitter.forget_pty(id);
    state.clear_quota_pause_for(id.strip_prefix("pty-").unwrap_or(id));
    Ok(())
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct PtyListRow {
    #[serde(flatten)]
    terminal: PtyListEntry,
    activity: crate::terminal_activity::TerminalActivity,
    activity_at: u64,
    phase: Option<crate::terminal_activity::Phase>,
    turn_started_at: Option<u64>,
}

async fn pty_list(State(state): State<AppState>) -> Result<Json<Vec<PtyListRow>>, crate::error::ApiError> {
    tokio::task::spawn_blocking(move || Json(
        state.pty.list().into_iter().map(|terminal| {
            let activity_at = md_core::time::now_ms();
            let lines = state.pty.screen_lines(&terminal.id).unwrap_or_default();
            let activity = crate::terminal_activity::terminal_activity(&lines);
            let (phase, turn_started_at) = crate::terminal_activity::phase_and_turn_start(&state, &terminal.id, activity, activity_at);
            PtyListRow {
                phase, turn_started_at,
                terminal,
                activity,
                activity_at,
            }
        }).collect(),
    )).await.map_err(|e| crate::error::ApiError::internal("join_error", e.to_string()))
}

async fn pty_tail(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Json<serde_json::Value> {
    Json(serde_json::json!({ "id": id, "tail": state.pty.tail(&id) }))
}

async fn pty_sleep_screen(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Json<serde_json::Value> {
    // When PTY is live, `ws_pty` already replays the tail buffer; returning empty here
    // prevents double-writing ANSI screen bytes (`upstream/src/main/index.ts:4851`).
    if state.pty.info(&id).is_some() {
        return Json(serde_json::json!({ "id": id, "screen": "" }));
    }
    let agent_id = id.strip_prefix("pty-").unwrap_or(&id);
    let screen = if md_core::repo_fs::is_safe_id(agent_id)
        && let Some(home) = state.harness_home()
    {
        let p = home
            .join("hive")
            .join("agents")
            .join(agent_id)
            .join("sleep-screen.ansi");
        std::fs::read_to_string(p).unwrap_or_default()
    } else {
        String::new()
    };
    Json(serde_json::json!({ "id": id, "screen": screen }))
}

async fn pty_submit(
    State(state): State<AppState>,
    Json(req): Json<PtySubmitRequest>,
) -> Json<serde_json::Value> {
    let eff_agent_id = req
        .agent_id
        .clone()
        .or_else(|| req.pty_id.strip_prefix("pty-").map(ToString::to_string));
    if !req.press_only && req.text.trim() == "/compact" {
        let Ok(_guard) = state.maintenance.try_read() else {
            return Json(serde_json::json!({"ok":false,"error":"Workspace change in progress"}));
        };
        let Some(id) = eff_agent_id.as_deref().filter(|id| req.pty_id == format!("pty-{id}")) else {
            return Json(serde_json::json!({"ok":false,"error":"Missing compact target"}));
        };
        return match crate::hive_poller_maintenance::request_compact(&state, id) {
            Ok(item) => Json(serde_json::json!({"ok":true,"sent":false,"item":item,
                "result":{"ok":true,"outcome":"queued","proof":"none","presses":0,"ms":0,"chars":0}})),
            Err(error) => Json(serde_json::json!({"ok":false,"error":error.to_string()})),
        };
    }
    if !req.press_only
        && !req.text.trim_start().starts_with('/')
        && let Some(generation) = state.pty.active_generation(&req.pty_id)
        && let Some(inbox) = state.delivery.native.inbox(&req.pty_id, generation)
    {
        let started = std::time::Instant::now();
        let queue_id = req
            .ref_id
            .clone()
            .filter(|r| !r.is_empty())
            .unwrap_or_else(|| format!("pty-submit-{}", md_core::time::now_ms()));
        let source = if req.source.is_empty() {
            "pty-submit"
        } else {
            req.source.as_str()
        };
        if let Err(err) = inbox.ensure_session().await {
            return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
        }
        if let Err(err) = inbox.submit(&queue_id, source, &req.text, false).await {
            return Json(serde_json::json!({ "ok": false, "error": err.to_string() }));
        }
        let elapsed_ms = started.elapsed().as_millis() as u64;
        if let Some(ref aid) = eff_agent_id {
            routes_hive::note_agent_prompt_submitted(
                &state,
                aid,
                &req.text,
                "submitted",
                elapsed_ms,
                false,
                Some(&req.provider),
            );
        }
        return Json(serde_json::json!({
            "ok": true,
            "sent": true,
            "result": md_pty::submitter::SubmitResult {
                ok: true,
                outcome: "submitted".into(),
                proof: crate::delivery_actor::NATIVE_ADMISSION_PROOF.into(),
                presses: 0,
                ms: elapsed_ms,
                reason: None,
                chars: req.text.chars().count(),
                behind: false,
                moved: false,
                left: false,
            },
        }));
    }

    if !req.press_only
        && req.source != "queue"
        && !routes_hive::probe_terminal_safe(&state, &req.pty_id).await
    {
        return Json(serde_json::json!({
            "ok": true,
            "sent": false,
            "result": {
                "ok": false,
                "outcome": "held",
                "proof": "none",
                "presses": 0,
                "ms": 0,
                "reason": "draft-or-menu",
                "chars": req.text.len(),
            }
        }));
    }
    let state_clone = state.clone();
    let provider = req.provider.clone();
    let text = req.text.clone();
    let press_only = req.press_only;
    let probe = routes_hive::AppScreenProbe::new(&state);
    let hooks = routes_hive::AppSubmitHooks(&state);
    match state
        .submitter
        .submit_with_context(req, Some(&probe), &hooks, move |r| {
            state_clone.emit("pty:began", serde_json::json!(r.pty_id));
        })
        .await
    {
        Ok(res) => {
            if let Some(ref aid) = eff_agent_id {
                routes_hive::note_agent_prompt_submitted(
                    &state,
                    aid,
                    &text,
                    &res.outcome,
                    res.ms,
                    press_only,
                    Some(&provider),
                );
            }
            Json(serde_json::json!({
                "ok": true,
                "sent": res.outcome == "submitted" || res.outcome == "unconfirmed",
                "result": res,
            }))
        }
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn pty_withdraw(
    State(state): State<AppState>,
    Json(req): Json<PtyWithdrawReq>,
) -> Json<serde_json::Value> {
    Json(serde_json::json!({ "ok": state.submitter.withdraw(&req.ref_id) }))
}

async fn terminal_probe(
    State(state): State<AppState>,
    Json(req): Json<PtyIdReq>,
) -> Json<serde_json::Value> {
    let Some(lines) = state.pty.screen_lines(&req.id) else {
        return Json(serde_json::json!({ "ok": false, "error": "no pty" }));
    };
    let safe = !md_pty::screen::prompt_on_screen(&lines)
        && !md_pty::screen::box_has_unsent_draft(&lines);
    let reply = md_pty::submitter::TerminalProbeReply {
        id: "in-process".to_string(),
        lines: Some(lines),
        safe,
        pooled: false,
    };
    Json(serde_json::json!({ "ok": true, "reply": reply }))
}

async fn terminal_probe_reply(
    State(state): State<AppState>,
    Json(reply): Json<TerminalProbeReply>,
) -> Json<serde_json::Value> {
    Json(serde_json::json!({ "ok": state.probes.resolve(reply) }))
}

async fn ws_events(ws: WebSocketUpgrade, State(state): State<AppState>) -> impl IntoResponse {
    ws.on_upgrade(move |socket| handle_ws_events(socket, state))
}

fn websocket_heartbeat() -> tokio::time::Interval {
    let period = std::time::Duration::from_secs(20);
    let mut heartbeat = tokio::time::interval_at(tokio::time::Instant::now() + period, period);
    heartbeat.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
    heartbeat
}

async fn handle_ws_events(mut socket: WebSocket, state: AppState) {
    let mut rx = state.events_tx.subscribe();
    let mut heartbeat = websocket_heartbeat();
    let mut awaiting_pong = false;
    loop {
        tokio::select! {
            _ = heartbeat.tick() => {
                if awaiting_pong {
                    break;
                }
                if socket.send(Message::Ping(Vec::new().into())).await.is_err() {
                    break;
                }
                awaiting_pong = true;
            }
            evt = rx.recv() => {
                match evt {
                    Ok(ev) => {
                        if let Ok(text) = serde_json::to_string(&ev)
                            && socket.send(Message::Text(text.into())).await.is_err()
                        {
                            break;
                        }
                    }
                    Err(broadcast::error::RecvError::Lagged(skipped)) => {
                        let gap = serde_json::json!({
                            "channel": "events:resync",
                            "payload": { "skipped": skipped },
                        });
                        if let Ok(text) = serde_json::to_string(&gap)
                            && socket.send(Message::Text(text.into())).await.is_err()
                        {
                            break;
                        }
                    }
                    Err(broadcast::error::RecvError::Closed) => break,
                }
            }
            incoming = socket.recv() => {
                match incoming {
                    Some(Ok(Message::Pong(_))) => {
                        awaiting_pong = false;
                    }
                    Some(Ok(Message::Text(txt))) => {
                        awaiting_pong = false;
                        if let Ok(v) = serde_json::from_str::<serde_json::Value>(&txt)
                            && v.get("type").and_then(|t| t.as_str()) == Some("ping")
                        {
                            let pong = serde_json::json!({
                                "channel": "ws:pong",
                                "payload": { "ts": md_core::time::now_ms() },
                            });
                            if socket.send(Message::Text(pong.to_string().into())).await.is_err() {
                                break;
                            }
                        }
                    }
                    Some(Ok(Message::Ping(bytes))) => {
                        awaiting_pong = false;
                        if socket.send(Message::Pong(bytes)).await.is_err() {
                            break;
                        }
                    }
                    Some(Ok(Message::Close(_))) | None | Some(Err(_)) => break,
                    _ => {}
                }
            }
        }
    }
}

#[derive(Debug, Default, Deserialize)]
#[serde(rename_all = "camelCase")]
struct PtyCursor {
    stream_id: Option<String>,
    offset: Option<u64>,
    #[serde(default)]
    include_exit: bool,
    #[serde(default)]
    exit_sent: bool,
    #[serde(skip)]
    generation: u64,
}

async fn ws_pty(
    Path(id): Path<String>,
    Query(cursor): Query<PtyCursor>,
    ws: WebSocketUpgrade,
    State(state): State<AppState>,
) -> impl IntoResponse {
    ws.on_upgrade(move |socket| handle_ws_pty(socket, state, id, cursor))
}

#[derive(Debug, Deserialize)]
#[serde(tag = "type", rename_all = "camelCase")]
enum PtyWsInput {
    Input { data: String },
    Resize { cols: u16, rows: u16 },
}

pub fn pty_replay_offset(tail: &str, offset: u64, previous: u64) -> Option<usize> {
    let gap = usize::try_from(offset.checked_sub(previous)?).ok()?;
    // Trimmed tails may start with a synthetic alternate-screen escape.
    let synthetic_prefix = if offset > tail.len() as u64 { 8 } else { 0 };
    let start = tail.len().checked_sub(gap)?;
    (start >= synthetic_prefix.min(tail.len()) && tail.is_char_boundary(start)).then_some(start)
}

/// Strips terminal color / cursor / device query sequences from replayed PTY output
/// so reconnecting browsers never bounce unsolicited OSC replies (like `1a/1919/1616`)
/// back into the agent's prompt composer.
fn strip_terminal_queries(input: &str) -> Cow<'_, str> {
    if !input.contains('\x1b') {
        return Cow::Borrowed(input);
    }
    let bytes = input.as_bytes();
    let mut out = String::with_capacity(input.len());
    let mut i = 0;
    let mut modified = false;
    while i < bytes.len() {
        if bytes[i] == 0x1b {
            // OSC 10/11/12 color queries: ESC ] 10;? BEL  or  ESC ] 11;? ESC \
            if let Some(rest) = input.get(i..)
                && (rest.starts_with("\x1b]10;?")
                    || rest.starts_with("\x1b]11;?")
                    || rest.starts_with("\x1b]12;?"))
            {
                let end = rest
                    .find('\x07')
                    .map(|p| p + 1)
                    .or_else(|| rest.find("\x1b\\").map(|p| p + 2));
                if let Some(len) = end {
                    i += len;
                    modified = true;
                    continue;
                }
            }
            // CSI cursor position / device attributes queries: ESC[6n, ESC[c, ESC[0c, ESC[>c
            if let Some(rest) = input.get(i..)
                && let Some(pat) = ["\x1b[6n", "\x1b[0c", "\x1b[>c", "\x1b[>0c", "\x1b[c"]
                    .into_iter()
                    .find(|p| rest.starts_with(p))
            {
                i += pat.len();
                modified = true;
                continue;
            }
        }
        let Some(ch) = input.get(i..).and_then(|s| s.chars().next()) else {
            break;
        };
        out.push(ch);
        i += ch.len_utf8();
    }
    if modified {
        Cow::Owned(out)
    } else {
        Cow::Borrowed(input)
    }
}

async fn sync_pty_socket(
    socket: &mut WebSocket,
    pty: &PtyManager,
    id: &str,
    cursor: &mut PtyCursor,
) -> Result<(), axum::Error> {
    let Some(snapshot) = pty.stream_snapshot(id, cursor.include_exit || cursor.stream_id.is_some())
    else {
        return Ok(());
    };
    let same_stream = cursor.stream_id.as_deref() == Some(&snapshot.stream_id);
    if snapshot.exit.is_some() {
        if same_stream && cursor.exit_sent {
            cursor.generation = snapshot.generation;
            return Ok(());
        }
        if !same_stream && !cursor.include_exit {
            return Ok(());
        }
    }
    let tail: &str = match &snapshot.exit {
        Some(PtyEvent::Exit { tail, .. }) => tail,
        _ => &snapshot.tail,
    };
    let start = cursor
        .offset
        .filter(|_| same_stream)
        .and_then(|previous| pty_replay_offset(tail, snapshot.offset, previous));
    let reset = cursor.stream_id.is_some() && !cursor.exit_sent && start.is_none();
    let viewport = snapshot.viewport.as_ref().filter(|_| start.is_none());
    let replay = viewport.map_or(&tail[start.unwrap_or(0)..], |frame| frame.data.as_str());
    let sanitized_replay = strip_terminal_queries(replay);
    // A new viewport may start after the TUI enabled mouse tracking. Keep
    // synthetic mode bytes out of cursor-based replay and its byte offsets.
    let data = if start.is_none() && !snapshot.mouse_replay_prefix.is_empty() {
        Cow::Owned(snapshot.mouse_replay_prefix + sanitized_replay.as_ref())
    } else {
        sanitized_replay
    };
    let msg = serde_json::json!({
        "kind": "data", "id": id, "data": data, "reset": reset,
        "streamId": snapshot.stream_id, "offset": snapshot.offset,
        "viewport": viewport.map(|frame| serde_json::json!({"cols": frame.cols, "rows": frame.rows})),
    });
    socket.send(Message::Text(msg.to_string().into())).await?;
    cursor.stream_id = Some(snapshot.stream_id);
    cursor.offset = Some(snapshot.offset);
    cursor.exit_sent = snapshot.exit.is_some();
    cursor.generation = snapshot.generation;
    if let Some(exit) = snapshot.exit
        && let Ok(payload) = serde_json::to_string(&exit)
    {
        socket.send(Message::Text(payload.into())).await?;
    }
    Ok(())
}

async fn handle_ws_pty(mut socket: WebSocket, state: AppState, id: String, mut cursor: PtyCursor) {
    let mut rx = state.pty.subscribe();
    if sync_pty_socket(&mut socket, &state.pty, &id, &mut cursor)
        .await
        .is_err()
    {
        return;
    }
    let mut heartbeat = websocket_heartbeat();
    let mut awaiting_pong = false;
    loop {
        tokio::select! {
            _ = heartbeat.tick() => {
                if awaiting_pong {
                    break;
                }
                if socket.send(Message::Ping(Vec::new().into())).await.is_err() {
                    break;
                }
                awaiting_pong = true;
            }
            evt = rx.recv() => {
                match evt {
                    Ok(PtyEvent::Data { id: ev_id, data, stream_id, offset, generation }) if ev_id == id => {
                        if generation < cursor.generation
                            || (cursor.generation == generation && cursor.offset.is_some_and(|previous| offset <= previous))
                        {
                            continue;
                        }
                        let reset = cursor.stream_id.as_deref().is_some_and(|old| old != stream_id)
                            && !cursor.exit_sent;
                        let msg = serde_json::json!({
                            "kind": "data", "id": id, "data": data, "streamId": stream_id,
                            "offset": offset, "reset": reset,
                        });
                        cursor.stream_id = Some(stream_id);
                        cursor.offset = Some(offset);
                        cursor.exit_sent = false;
                        cursor.generation = generation;
                        if socket.send(Message::Text(msg.to_string().into())).await.is_err() {
                            break;
                        }
                    }
                    Ok(ref exit @ PtyEvent::Exit { id: ref ev_id, ref stream_id, offset, generation, .. }) if ev_id == &id => {
                        if generation < cursor.generation || (cursor.generation == generation && cursor.exit_sent) {
                            continue;
                        }
                        if let Ok(payload) = serde_json::to_string(exit)
                            && socket.send(Message::Text(payload.into())).await.is_err()
                        {
                            break;
                        }
                        cursor.stream_id = Some(stream_id.clone());
                        cursor.offset = Some(offset);
                        cursor.exit_sent = true;
                        cursor.generation = generation;
                    }
                    Ok(_) => {}
                    Err(broadcast::error::RecvError::Lagged(skipped)) => {
                        tracing::debug!(pty = %id, skipped, "resynchronizing terminal stream");
                        if sync_pty_socket(&mut socket, &state.pty, &id, &mut cursor).await.is_err() {
                            break;
                        }
                    }
                    Err(broadcast::error::RecvError::Closed) => break,
                }
            }
            incoming = socket.recv() => {
                match incoming {
                    Some(Ok(Message::Pong(_))) => {
                        awaiting_pong = false;
                    }
                    Some(Ok(Message::Text(txt))) => {
                        awaiting_pong = false;
                        let Ok(_maintenance) = state.maintenance.try_read() else { continue };
                        match serde_json::from_str::<PtyWsInput>(&txt) {
                            Ok(PtyWsInput::Input { data }) => { let _ = state.pty.write(&id, &data).await; }
                            Ok(PtyWsInput::Resize { cols, rows }) => { let _ = state.pty.resize(&id, cols, rows); }
                            Err(_) => { let _ = state.pty.write(&id, &txt).await; }
                        }
                    }
                    Some(Ok(Message::Ping(bytes))) => {
                        awaiting_pong = false;
                        if socket.send(Message::Pong(bytes)).await.is_err() {
                            break;
                        }
                    }
                    Some(Ok(Message::Close(_))) | None | Some(Err(_)) => break,
                    _ => {}
                }
            }
        }
    }
}

pub(crate) fn pty_router() -> Router<AppState> {
    Router::new()
        .route("/ws/events", get(ws_events))
        .route("/ws/pty/{id}", get(ws_pty))
        .route("/api/v1/roster/check-addition", post(crate::resident_identity::preview))
        .route("/api/v1/pty/spawn", post(pty_spawn))
        .route("/api/v1/pty/write", post(pty_write))
        .route("/api/v1/pty/resize", post(pty_resize))
        .route("/api/v1/pty/redraw", post(pty_redraw))
        .route("/api/v1/pty/kill", post(pty_kill))
        .route("/api/v1/pty/list", get(pty_list))
        .route("/api/v1/pty/{id}/tail", get(pty_tail))
        .route("/api/v1/pty/{id}/sleep-screen", get(pty_sleep_screen))
        .route("/api/v1/pty/submit", post(pty_submit))
        .route("/api/v1/pty/withdraw", post(pty_withdraw))
        .route("/api/v1/terminal/probe", post(terminal_probe))
        .route("/api/v1/terminal/probe-reply", post(terminal_probe_reply))
}

#[cfg(test)]
mod tests {
    use super::pty_replay_offset;

    #[test]
    fn property_pty_replay_offset_never_slices_mid_utf8_codepoint() {
        fn next_u64(state: &mut u64) -> u64 {
            *state = state.wrapping_add(0x9E37_79B9_7F4A_7C15);
            let mut z = *state;
            z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
            z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
            z ^ (z >> 31)
        }
        const ATOMS: &[&str] = &[
            "\x1b[?1049h",
            "a",
            "ğ",
            "İ",
            "🚀",
            "✨",
            "日本語",
            "\x1b[32mok\x1b[0m\r\n",
        ];
        let mut rng = 0x5151_8899_AABB_CCDD_u64;
        for case in 0..512 {
            let parts = next_u64(&mut rng) as usize % 24;
            let mut tail = String::new();
            for _ in 0..parts {
                tail.push_str(ATOMS[(next_u64(&mut rng) as usize) % ATOMS.len()]);
            }
            let offset = next_u64(&mut rng) % 300;
            let previous = next_u64(&mut rng) % 300;
            if let Some(start) = pty_replay_offset(&tail, offset, previous) {
                assert!(
                    tail.is_char_boundary(start),
                    "case {case}: non-UTF8 boundary {start} for len {}",
                    tail.len()
                );
                let _slice = &tail[start..];
                if offset > tail.len() as u64 {
                    assert!(start >= 8.min(tail.len()));
                }
            }
        }
    }
}
