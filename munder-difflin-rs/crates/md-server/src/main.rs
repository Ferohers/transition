mod codex_folders;
mod hive_bootstrap;
mod memory_automation;
mod routes_agent_file;
mod routes_avatars;
mod routes_backup;
mod routes_browser;
mod routes_catalog;
mod routes_fs_git;
mod routes_hive;
mod routes_integrations;
mod routes_sign_in;
mod routes_silenced;
mod routes_simulation;
mod routes_tool_approvals;
mod routes_usage_memory_kg;
mod routes_workbench;
mod security;
mod state;

use anyhow::Context;
use axum::{
    Extension, Json, Router,
    extract::{
        Path, Query, State,
        ws::{Message, WebSocket, WebSocketUpgrade},
    },
    http::StatusCode,
    response::{Html, IntoResponse, Response},
    routing::{get, post},
};
use md_core::{
    AppInfo,
    config::{ConfigStore, HarnessConfig, default_data_dir},
    damaged::IntegrityIssue,
    floor_box::{HomeBox, HomeBoxInput, HomeStageKind, OFFICE_FLOOR_H, OFFICE_FLOOR_W, home_box_of},
};
use md_db::{CommandHistoryEntry, PersistStore};
use md_hive::{
    breaker::CircuitBreaker,
    control::ControlRegistry,
    hooks::HookEngine,
    manager::HiveManager,
    roster::{RosterSnapshot, RosterStore},
    switch_clear::{AskedCompact, CodexSizeClear, SwitchClear},
    wake_filing::WakeFiling,
};
use md_pty::{
    manager::{PtyEvent, PtyListEntry, PtyManager, SpawnOptions, SpawnResult},
    submitter::{PtySubmitRequest, PtySubmitter, TerminalProbeReply, TerminalProbes},
};
use serde::Deserialize;
use state::{AppState, EndedAgentRecord, IdeState, ServerEvent};
use std::collections::HashMap;
use std::net::{IpAddr, Ipv4Addr, SocketAddr};
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use tokio::sync::broadcast;
use tower_http::trace::TraceLayer;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};
use tower_http::services::ServeDir;

fn spawn_pty_event_forwarder(state: &AppState) {
    let mut rx = state.pty.subscribe();
    let st = state.clone();
    let workers = state.workers.clone();
    let wake_filing = state.wake_filing.clone();
    let switch_clear = state.switch_clear.clone();
    let codex_size = state.codex_size.clone();
    let asked_compact = state.asked_compact.clone();
    let ended_agents = state.ended_agents.clone();
    let pty = state.pty.clone();
    let submitter = state.submitter.clone();
    let events_tx = state.events_tx.clone();
    tokio::spawn(async move {
        let mut hook_review_notified = HashMap::<String, String>::new();
        // ptyId -> stream id for the one-shot free-message signal. Re-armed when
        // the newest screen no longer shows the notice (new prompt / reset passed).
        let mut credit_notified = HashMap::<String, String>::new();
        loop {
            match rx.recv().await {
                Ok(PtyEvent::Data {
                    id,
                    data,
                    stream_id,
                    ..
                }) => {
                    // The hook-review branch below moves `stream_id`; keep a clone
                    // for the independent free-message dedupe key.
                    let credit_stream = stream_id.clone();
                    // Terminal chunks stream exclusively via dedicated `/ws/pty/{id}` sockets;
                    // forwarding high-frequency TUI redraws into `events_tx` overflows `/ws/events`
                    // and drops critical `hive:hookEvent` (`Stop`) updates.
                    if hook_review_notified.get(&id) != Some(&stream_id)
                        && data.contains("review")
                        && md_pty::submitter::codex_hook_review_in_tail(&pty.tail(&id))
                    {
                        hook_review_notified.insert(id.clone(), stream_id);
                        if hook_review_notified.len() > 256 {
                            hook_review_notified.retain(|id, _| pty.info(id).is_some());
                        }
                        let agent_id = id.strip_prefix("pty-").unwrap_or(&id);
                        st.emit(
                            "hive:hookReviewRequired",
                            serde_json::json!({
                                "agentId": agent_id, "ptyId": id,
                            }),
                        );
                    }

                    // Derived, one-shot free-message signal. Raw PtyEvent::Data is
                    // deliberately never forwarded to /ws/events (see above).
                    let lower_chunk = data.to_ascii_lowercase();
                    let maybe_credit = lower_chunk.contains("free")
                        || lower_chunk.contains("reset")
                        || lower_chunk.contains("message")
                        || lower_chunk.contains("limit")
                        || credit_notified.contains_key(&id);
                    if maybe_credit {
                        match md_pty::submitter::credit_exhausted_in_tail(&pty.tail(&id)) {
                            Some(reset_at) => {
                                if credit_notified.get(&id) != Some(&credit_stream) {
                                    credit_notified.insert(id.clone(), credit_stream);
                                    if credit_notified.len() > 256 {
                                        credit_notified.retain(|id, _| pty.info(id).is_some());
                                    }
                                    let agent_id = id.strip_prefix("pty-").unwrap_or(&id);
                                    st.emit(
                                        "provider:freeMessagesExhausted",
                                        serde_json::json!({
                                            "agentId": agent_id,
                                            "ptyId": id,
                                            "message": "Used today's free messages",
                                            "resetAt": reset_at,
                                        }),
                                    );
                                }
                            }
                            None => {
                                // Screen changed (new prompt or reset passed): re-arm.
                                credit_notified.remove(&id);
                            }
                        }
                    }
                }
                Ok(PtyEvent::Exit {
                    id,
                    exit_code,
                    signal,
                    tail,
                    started_at,
                    generation,
                    ..
                }) => {
                    hook_review_notified.remove(&id);
                    credit_notified.remove(&id);
                    if pty
                        .stream_snapshot(&id, false)
                        .is_some_and(|active| active.generation > generation)
                    {
                        continue;
                    }
                    let is_worker = workers.lock().unwrap().iter().any(|w| w.pty_id == id);
                    let agent_id = workers
                        .lock()
                        .unwrap()
                        .iter()
                        .find(|w| w.pty_id == id)
                        .map(|w| w.worker_id.clone())
                        .unwrap_or_else(|| id.strip_prefix("pty-").unwrap_or(&id).to_string());
                    wake_filing.lock().unwrap().forget(&agent_id);
                    let browser_data = st.data_dir.clone();
                    let browser_agent = agent_id.clone();
                    tokio::spawn(async move {
                        routes_browser::close_agent(&browser_data, &browser_agent).await;
                    });
                    switch_clear.lock().unwrap().forget(&agent_id);
                    codex_size.lock().unwrap().forget(&agent_id);
                    asked_compact.lock().unwrap().forget(&agent_id);
                    submitter.forget_pty(&id);
                    if is_worker {
                        pty.forget_pty(&id);
                    } else {
                        let now = std::time::SystemTime::now()
                            .duration_since(std::time::UNIX_EPOCH)
                            .map(|d| d.as_millis() as u64)
                            .unwrap_or(0);
                        let mut ended = ended_agents.lock().unwrap();
                        ended.insert(
                            agent_id.clone(),
                            EndedAgentRecord {
                                agent_id: agent_id.clone(),
                                exit_code,
                                signal: signal.clone(),
                                print_mode: false,
                                at: now,
                            },
                        );
                        if ended.len() > 200
                            && let Some(oldest) = ended
                                .iter()
                                .min_by_key(|(_, r)| r.at)
                                .map(|(k, _)| k.clone())
                        {
                            ended.remove(&oldest);
                        }
                        drop(ended);
                        crate::routes_hive::handle_agent_pty_exit(
                            &st,
                            &agent_id,
                            exit_code,
                            signal.as_deref(),
                            &tail,
                        );
                    }
                    let payload = serde_json::json!({
                        "exitCode": exit_code,
                        "signal": signal,
                        "tail": tail,
                        "startedAt": started_at,
                    });
                    let _ = events_tx.send(ServerEvent {
                        channel: format!("pty:exit:{id}"),
                        payload,
                    });
                    let _ = events_tx.send(ServerEvent {
                        channel: "hive:agentExited".to_string(),
                        payload: serde_json::json!({
                            "agentId": agent_id,
                            "id": id,
                            "exitCode": exit_code,
                            "signal": signal,
                            "printMode": false
                        }),
                    });
                }
                Err(broadcast::error::RecvError::Lagged(_)) => continue,
                Err(broadcast::error::RecvError::Closed) => break,
            }
        }
    });
}

#[derive(Debug, Deserialize)]
struct FloorBoxQuery {
    home_w: Option<f64>,
    stage_h: Option<f64>,
    inner: Option<f64>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct EnsureHomeReq {
    path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct HistoryAddReq {
    agent_id: String,
    cwd: Option<String>,
    text: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct HistoryListQuery {
    agent_id: Option<String>,
    limit: Option<usize>,
    q: Option<String>,
}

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

async fn health() -> Json<serde_json::Value> {
    Json(serde_json::json!({
        "ok": true,
        "service": "munder-difflin-rs",
        "version": md_core::APP_VERSION
    }))
}

fn clear_floor_runtime(state: &AppState) {
    state.workers.lock().unwrap().clear();
    state.workers_history.lock().unwrap().clear();
    state.ended_agents.lock().unwrap().clear();
    state.integrations_activity.lock().unwrap().clear();
    state.codex_waiting.lock().unwrap().clear();
    state.control.lock().unwrap().clear_all();
    state.breaker.lock().unwrap().clear_all();
    state.hooks.clear_all();
    *state.wake_filing.lock().unwrap() = md_hive::wake_filing::WakeFiling::new();
    *state.switch_clear.lock().unwrap() = md_hive::switch_clear::SwitchClear::new();
    *state.codex_size.lock().unwrap() = md_hive::switch_clear::CodexSizeClear::new();
    *state.asked_compact.lock().unwrap() = md_hive::switch_clear::AskedCompact::new();
    *state.hire_inflight.lock().unwrap() = None;
    state
        .hire_runner_ready
        .store(false, std::sync::atomic::Ordering::Relaxed);
    {
        let mut ide = state.ide.lock().unwrap();
        ide.unsaved_count = 0;
        ide.open_files.clear();
    }
}

async fn reset_all(State(state): State<AppState>) -> Json<serde_json::Value> {
    let _maintenance = state.maintenance.write().await;
    let data_dir = state.data_dir.clone();
    let prev_home = state.harness_home();

    // Kill every live PTY (including `pty-god`) first so post-reset onboarding
    // does not see stale PTYs and skip spawning the new god agent.
    state.pty.kill_all();
    if let Some(ref home) = prev_home {
        crate::hive_bootstrap::kill_orphan_codex_daemons_under(&home.join("hive").join("agents"));
    }

    // Wipe config/state files in the data dir before re-creating `ConfigStore`
    // while preserving the encryption master key and SQLite database files.
    if let Ok(entries) = std::fs::read_dir(&data_dir) {
        for entry in entries.flatten() {
            let name = entry.file_name();
            let name_str = name.to_string_lossy();
            if name_str == "broker-master.key" || name_str.starts_with("harness.db") {
                continue;
            }
            let path = entry.path();
            if path.is_file() {
                let _ = std::fs::remove_file(&path);
            } else if path.is_dir()
                && matches!(
                    name_str.as_ref(),
                    "knowledge" | "agent-templates" | "office-themes" | "code-themes"
                )
            {
                let _ = std::fs::remove_dir_all(&path);
            }
        }
    }

    // Reset in-memory config, SQLite tables, hive/hooks runtime state, and registries.
    let fresh_cfg = {
        let mut store = state.config.lock().unwrap();
        *store = md_core::config::ConfigStore::new(&data_dir);
        store.read()
    };
    let _ = state.db.lock().unwrap().clear_all();
    state.secrets.lock().unwrap().clear_all();
    state.broker.lock().unwrap().clear_all();
    state.webhooks.lock().unwrap().clear_all();
    state.file_share.lock().unwrap().stop_all();
    clear_floor_runtime(&state);
    *state.roster.lock().unwrap() = RosterStore::new();
    *state.hive.lock().unwrap() = md_hive::manager::HiveManager::new(None);
    state.sync_hive_home();
    if let Ok(val) = serde_json::to_value(&fresh_cfg) {
        state.emit("config:changed", val);
    }
    let epoch = state
        .reset_epoch
        .fetch_add(1, std::sync::atomic::Ordering::SeqCst)
        + 1;
    state.emit("app:reset", serde_json::json!({ "epoch": epoch }));

    Json(serde_json::json!({ "ok": true, "epoch": epoch }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct FloorSwitchReq {
    harness_home: String,
    fresh_theme: Option<String>,
}

async fn floor_switch(
    State(state): State<AppState>,
    Json(req): Json<FloorSwitchReq>,
) -> Json<serde_json::Value> {
    let _maintenance = state.maintenance.write().await;
    let raw = req.harness_home.trim();
    if raw.is_empty() {
        return Json(serde_json::json!({ "ok": false, "refusal": "invalid" }));
    }
    let expanded = md_core::config::expand_tilde(raw);
    if expanded.as_os_str().is_empty() || expanded == std::path::Path::new("/") {
        return Json(serde_json::json!({ "ok": false, "refusal": "invalid" }));
    }
    let same_data = expanded == state.data_dir
        || state.data_dir.starts_with(&expanded)
        || expanded.starts_with(state.data_dir.join("backups"));
    if same_data {
        return Json(serde_json::json!({ "ok": false, "refusal": "same-data-dir" }));
    }
    let expanded = match state.mounted_floor_path(&expanded) {
        Ok(path) => path,
        Err(error) => {
            return Json(serde_json::json!({
                "ok": false, "refusal": "invalid-path", "detail": error,
            }));
        }
    };
    let prev_path = state.harness_home();
    let prev_home = prev_path
        .as_ref()
        .map(|p| p.to_string_lossy().into_owned());
    if prev_home.as_deref() == Some(expanded.to_string_lossy().as_ref()) {
        return Json(serde_json::json!({ "ok": false, "refusal": "current" }));
    }
    if let Some(ref prev) = prev_path
        && (expanded.starts_with(prev) || prev.starts_with(&expanded))
    {
        return Json(serde_json::json!({
            "ok": false,
            "refusal": "nested-floor",
            "detail": format!(
                "A floor folder cannot be inside another floor folder ({}). Pick a sibling folder such as ~/Floor2 instead.",
                prev.display()
            ),
        }));
    }
    if let Err(err) = std::fs::create_dir_all(&expanded) {
        return Json(serde_json::json!({
            "ok": false,
            "refusal": "mkdir-failed",
            "detail": err.to_string(),
        }));
    }
    let next_home = expanded.to_string_lossy().into_owned();

    // Stop active PTYs and reset per-floor runtime state cleanly before switching floors.
    state.pty.kill_all();
    if let Some(ref prev) = prev_path {
        crate::hive_bootstrap::kill_orphan_codex_daemons_under(&prev.join("hive").join("agents"));
    }
    clear_floor_runtime(&state);

    let next_cfg = {
        let mut store = state.config.lock().unwrap();
        let cur = store.read();
        let mut recents: Vec<String> = Vec::new();
        if let Some(prev) = prev_home.filter(|p| !p.is_empty() && p != &next_home) {
            recents.push(prev);
        }
        for r in cur.recent_hives {
            if !r.is_empty() && r != next_home && !recents.contains(&r) {
                recents.push(r);
            }
            if recents.len() >= 20 {
                break;
            }
        }
        let mut patch = serde_json::Map::new();
        patch.insert(
            "harnessHome".to_string(),
            serde_json::Value::String(next_home.clone()),
        );
        patch.insert("recentHives".to_string(), serde_json::json!(recents));
        patch.insert("onboardingComplete".to_string(), serde_json::Value::Bool(true));
        if let Some(ref theme) = req.fresh_theme
            && !theme.trim().is_empty()
        {
            patch.insert(
                "officeTheme".to_string(),
                serde_json::Value::String(theme.trim().to_string()),
            );
        }
        match store.update(serde_json::Value::Object(patch)) {
            Ok(c) => c,
            Err(err) => {
                return Json(serde_json::json!({
                    "ok": false,
                    "refusal": "spawn-failed",
                    "detail": err.to_string(),
                }));
            }
        }
    };

    *state.roster.lock().unwrap() = RosterStore::new();
    *state.hive.lock().unwrap() = HiveManager::new(None);
    state.sync_hive_home();
    if let Some(snap) = state
        .harness_home()
        .and_then(|home_dir| state.roster.lock().unwrap().read(Some(&home_dir)))
    {
        let _ = state
            .hive
            .lock()
            .unwrap()
            .sync_roster(&snap.agents, &snap.archived);
        crate::hive_bootstrap::sync_fleet_json(&state);
    }

    let epoch = state
        .reset_epoch
        .fetch_add(1, std::sync::atomic::Ordering::SeqCst)
        + 1;
    if let Ok(val) = serde_json::to_value(&next_cfg) {
        state.emit("config:changed", val);
    }
    state.emit("app:reset", serde_json::json!({ "epoch": epoch, "harnessHome": next_home }));

    Json(serde_json::json!({ "ok": true, "epoch": epoch, "harnessHome": next_home }))
}

async fn app_info(State(state): State<AppState>) -> Json<serde_json::Value> {
    let mut val = serde_json::to_value(AppInfo::default()).unwrap_or_else(|_| serde_json::json!({}));
    if let Some(obj) = val.as_object_mut() {
        obj.insert(
            "resetEpoch".to_string(),
            serde_json::json!(state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst)),
        );
    }
    Json(val)
}

async fn floor_box(Query(q): Query<FloorBoxQuery>) -> Json<HomeBox> {
    let out = home_box_of(HomeBoxInput {
        kind: HomeStageKind::Floor,
        home_w: q.home_w.unwrap_or(1440.0),
        stage_h: q.stage_h.unwrap_or(900.0),
        inner: q.inner.unwrap_or(OFFICE_FLOOR_W / OFFICE_FLOOR_H),
        receipt: false,
    });
    Json(out)
}

fn with_merged_context_trigger(mut cfg: HarnessConfig) -> HarnessConfig {
    let merged =
        crate::routes_catalog::merged_context_trigger(cfg.extra.get("contextTrigger"));
    cfg.extra.insert("contextTrigger".to_string(), merged);
    cfg
}

async fn config_get(State(state): State<AppState>) -> Json<HarnessConfig> {
    let mut store = state.config.lock().unwrap();
    Json(with_merged_context_trigger(store.read()))
}

async fn config_update(
    State(state): State<AppState>,
    Json(mut patch): Json<serde_json::Value>,
) -> Result<Json<HarnessConfig>, (StatusCode, Json<serde_json::Value>)> {
    if state.mounted_home.is_some()
        && let Some(raw) = patch.get("harnessHome").and_then(serde_json::Value::as_str)
    {
        let path = state
            .mounted_floor_path(&md_core::config::expand_tilde(raw))
            .map_err(|error| {
                (
                    StatusCode::CONFLICT,
                    Json(serde_json::json!({ "ok": false, "error": error })),
                )
            })?;
        patch["harnessHome"] = serde_json::json!(path);
    }
    let next = {
        let mut store = state.config.lock().unwrap();
        store.update(patch)
    };
    match next {
        Ok(cfg) => {
            state.sync_hive_home();
            state.sync_config_runtime(&cfg);
            crate::hive_bootstrap::sync_fleet_json(&state);
            let cfg = with_merged_context_trigger(cfg);
            if let Ok(val) = serde_json::to_value(&cfg) {
                state.emit("config:changed", val);
            }
            Ok(Json(cfg))
        }
        Err(e) => Err((
            StatusCode::CONFLICT,
            Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
        )),
    }
}

async fn config_ensure_home(
    State(state): State<AppState>,
    Json(req): Json<EnsureHomeReq>,
) -> Json<serde_json::Value> {
    let path = match state.mounted_floor_path(&md_core::config::expand_tilde(&req.path)) {
        Ok(path) => path,
        Err(error) => return Json(serde_json::json!({ "ok": false, "error": error })),
    };
    let store = state.config.lock().unwrap();
    let raw = if state.mounted_home.is_some() {
        path.to_string_lossy()
    } else {
        std::borrow::Cow::Borrowed(req.path.as_str())
    };
    match store.ensure_harness_home(&raw) {
        Ok(path) => Json(serde_json::json!({ "ok": true, "path": path })),
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn integrity_issues(State(state): State<AppState>) -> Json<Vec<IntegrityIssue>> {
    let mut issues = state.config.lock().unwrap().integrity_issues();
    state.sync_hive_home();
    issues.extend(state.hive.lock().unwrap().integrity_issues());
    Json(issues)
}

async fn roster_get(State(state): State<AppState>) -> Json<Option<RosterSnapshot>> {
    let home = state.harness_home();
    let store = state.roster.lock().unwrap();
    Json(store.read(home.as_deref()))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct RosterWriteRequest {
    #[serde(flatten)]
    snapshot: RosterSnapshot,
    look_changes: Option<HashMap<String, Vec<String>>>,
}

async fn roster_put(
    State(state): State<AppState>,
    headers: axum::http::HeaderMap,
    Json(RosterWriteRequest { snapshot: mut snap, look_changes }): Json<RosterWriteRequest>,
) -> axum::response::Response {
    if let Some(raw_epoch) = headers.get("x-md-epoch").and_then(|v| v.to_str().ok())
        && let Ok(client_epoch) = raw_epoch.trim().parse::<u64>()
    {
        let current = state
            .reset_epoch
            .load(std::sync::atomic::Ordering::SeqCst);
        if client_epoch != current {
            return (
                StatusCode::CONFLICT,
                Json(serde_json::json!({
                    "ok": false,
                    "error": "stale-session",
                    "epoch": current,
                })),
            )
                .into_response();
        }
    }
    let home = state.harness_home();
    let res = {
        let mut store = state.roster.lock().unwrap();
        if let Some(existing) = store.read(home.as_deref()) {
            // A queued or before-unload roster save can carry an old portrait
            // even when the browser only changed the inbox or selected agent.
            let previous_agents: HashMap<_, _> = existing.agents.iter()
                .chain(&existing.archived)
                .chain(&existing.restorable)
                .filter_map(|agent| Some((agent.get("id")?.as_str()?, agent)))
                .collect();
            for agent in snap.agents.iter_mut().chain(&mut snap.archived).chain(&mut snap.restorable) {
                let Some(row) = agent.as_object_mut() else { continue };
                let Some(id) = row.get("id").and_then(serde_json::Value::as_str) else { continue };
                let Some(previous) = previous_agents.get(id) else { continue };
                let changes = look_changes.as_ref().and_then(|changes| changes.get(id));
                for field in ["character", "accent", "appearanceByTheme"] {
                    let edited = if look_changes.is_some() {
                        changes.is_some_and(|changes| changes.iter().any(|key| key == field))
                    } else {
                        row.contains_key(field)
                    };
                    if !edited {
                        if let Some(value) = previous.get(field) {
                            row.insert(field.to_string(), value.clone());
                        } else {
                            row.remove(field);
                        }
                    }
                }
            }
            let mut prev_models: std::collections::HashMap<String, (Option<String>, serde_json::Value)> =
                std::collections::HashMap::new();
            for a in existing.agents.iter().chain(existing.archived.iter()) {
                if let Some(id) = a.get("id").and_then(|v| v.as_str())
                    && let Some(m) = a.get("model")
                    && !m.is_null()
                {
                    let prov = a.get("provider").and_then(|v| v.as_str()).map(ToString::to_string);
                    prev_models.insert(id.to_string(), (prov, m.clone()));
                }
            }
            for item in &mut snap.agents {
                if let Some(obj) = item.as_object_mut()
                    && let Some(id) = obj.get("id").and_then(|v| v.as_str())
                    && obj.get("model").is_none_or(|m| m.is_null())
                    && let Some((prev_prov, prev_m)) = prev_models.get(id)
                {
                    let cur_prov = obj.get("provider").and_then(|v| v.as_str()).map(ToString::to_string);
                    if &cur_prov == prev_prov {
                        obj.insert("model".to_string(), prev_m.clone());
                    }
                }
            }
        }
        let res = store.write(home.as_deref(), &snap);
        if res.ok {
            let mut hive = state.hive.lock().unwrap();
            hive.set_home(home.clone());
            let _ = hive.sync_roster(&snap.agents, &snap.archived);
        }
        res
    };
    if res.ok {
        crate::hive_bootstrap::sync_fleet_json(&state);
        state.emit(
            "roster:updated",
            serde_json::json!({ "count": snap.entry_count() }),
        );
    }
    Json(res).into_response()
}

async fn history_add(
    State(state): State<AppState>,
    Json(req): Json<HistoryAddReq>,
) -> Result<Json<serde_json::Value>, StatusCode> {
    let db = state.db.lock().unwrap();
    db.add_history(&req.agent_id, req.cwd.as_deref(), &req.text)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(serde_json::json!({ "ok": true })))
}

async fn history_list(
    State(state): State<AppState>,
    Query(q): Query<HistoryListQuery>,
) -> Result<Json<Vec<CommandHistoryEntry>>, StatusCode> {
    let db = state.db.lock().unwrap();
    let limit = q.limit.unwrap_or(100);
    let rows = if let Some(ref query) = q.q {
        db.search_history(query, limit)
    } else {
        db.list_history(q.agent_id.as_deref(), limit)
    }
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(Json(rows))
}

async fn pty_spawn(
    State(state): State<AppState>,
    Json(mut opts): Json<SpawnOptions>,
) -> Json<SpawnResult> {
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
    let name = hive_meta
        .and_then(|m| m.get("name").and_then(|v| v.as_str()))
        .map(ToString::to_string)
        .unwrap_or_else(|| agent_id.clone());
    let provider = opts
        .provider
        .clone()
        .or_else(|| {
            hive_meta
                .and_then(|m| m.get("provider").and_then(|v| v.as_str()))
                .map(ToString::to_string)
        })
        .unwrap_or_else(|| "claude".to_string());
    let is_god = hive_meta
        .and_then(|m| m.get("isGod").and_then(|v| v.as_bool()))
        .unwrap_or(agent_id == "god");
    let role = hive_meta
        .and_then(|m| m.get("role").and_then(|v| v.as_str()))
        .map(ToString::to_string);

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
        &state,
        &mut opts,
        &agent_id,
        &name,
        &provider,
        is_god,
        role.as_deref(),
    ) {
        Ok(seed) => seed,
        Err(error) => return Json(SpawnResult {
            ok: false,
            cwd: None,
            cli_missing: None,
            error: Some(error),
            seed_prompt: None,
            resumed: None,
            resume_not_found: None,
        }),
    };
    let mut res = state.pty.spawn(opts);
    if res.ok {
        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_millis() as u64)
            .unwrap_or(0);
        state.ended_agents.lock().unwrap().remove(&agent_id);
        state.switch_clear.lock().unwrap().note_spawn(&agent_id, now);
        state.codex_size.lock().unwrap().forget(&agent_id);
        crate::hive_bootstrap::sync_fleet_json(&state);
        res.seed_prompt = seed_prompt;
        res.resumed = Some(false);
    }
    Json(res)
}

async fn pty_write(
    State(state): State<AppState>,
    Json(req): Json<PtyWriteReq>,
) -> Json<serde_json::Value> {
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
    match state.pty.kill(&req.id) {
        Ok(()) => {
            state.pty.forget_pty(&req.id);
            state.submitter.forget_pty(&req.id);
            let agent_id = req.id.strip_prefix("pty-").unwrap_or(&req.id);
            if md_core::repo_fs::is_safe_id(agent_id)
                && let Some(home) = state.harness_home()
            {
                crate::hive_bootstrap::kill_orphan_codex_daemons_under(
                    &home.join("hive").join("agents").join(agent_id).join("codex-home"),
                );
            }
            Json(serde_json::json!({ "ok": true }))
        }
        Err(e) => Json(serde_json::json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn pty_list(State(state): State<AppState>) -> Json<Vec<PtyListEntry>> {
    Json(state.pty.list())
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
    let eff_agent_id = req
        .agent_id
        .clone()
        .or_else(|| req.pty_id.strip_prefix("pty-").map(ToString::to_string));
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
    let Some(info) = state.pty.info(&req.id) else {
        return Json(serde_json::json!({ "ok": false, "error": "no pty" }));
    };
    let (probe_req, rx) = state.probes.register(&req.id, info.cols, info.rows);
    let probe_id = probe_req.id.clone();
    if let Ok(val) = serde_json::to_value(&probe_req) {
        state.emit("terminal:probe", val);
    }
    let reply = state.probes.wait_with_timeout(&probe_id, rx).await;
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
    loop {
        tokio::select! {
            _ = heartbeat.tick() => {
                if socket.send(Message::Ping(Vec::new().into())).await.is_err() {
                    break;
                }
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
                    Err(broadcast::error::RecvError::Lagged(_)) => continue,
                    Err(broadcast::error::RecvError::Closed) => break,
                }
            }
            incoming = socket.recv() => {
                match incoming {
                    Some(Ok(Message::Ping(bytes))) => {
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
    #[serde(skip)]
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

fn pty_replay_offset(tail: &str, offset: u64, previous: u64) -> Option<usize> {
    let gap = usize::try_from(offset.checked_sub(previous)?).ok()?;
    // Trimmed tails may start with a synthetic alternate-screen escape.
    let synthetic_prefix = if offset > tail.len() as u64 { 8 } else { 0 };
    let start = tail.len().checked_sub(gap)?;
    (start >= synthetic_prefix.min(tail.len()) && tail.is_char_boundary(start)).then_some(start)
}

async fn sync_pty_socket(
    socket: &mut WebSocket,
    pty: &PtyManager,
    id: &str,
    cursor: &mut PtyCursor,
) -> Result<(), axum::Error> {
    let Some(snapshot) = pty.stream_snapshot(id, cursor.stream_id.is_some()) else {
        return Ok(());
    };
    let same_stream = cursor.stream_id.as_deref() == Some(&snapshot.stream_id);
    if snapshot.exit.is_some() && (!same_stream || cursor.exit_sent) {
        return Ok(());
    }
    let tail = match &snapshot.exit {
        Some(PtyEvent::Exit { tail, .. }) => tail,
        _ => &snapshot.tail,
    };
    let start = cursor
        .offset
        .filter(|_| same_stream)
        .and_then(|previous| pty_replay_offset(tail, snapshot.offset, previous));
    let reset = cursor.stream_id.is_some() && start.is_none();
    let replay = &tail[start.unwrap_or(0)..];
    let msg = serde_json::json!({
        "kind": "data", "id": id, "data": replay, "reset": reset,
        "streamId": snapshot.stream_id, "offset": snapshot.offset,
    });
    socket.send(Message::Text(msg.to_string().into())).await?;
    cursor.stream_id = Some(snapshot.stream_id);
    cursor.offset = Some(snapshot.offset);
    cursor.exit_sent = snapshot.exit.is_some();
    cursor.generation = snapshot.generation;
    if let Some(exit) = snapshot.exit {
        socket
            .send(Message::Text(serde_json::to_string(&exit).unwrap().into()))
            .await?;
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
    loop {
        tokio::select! {
            _ = heartbeat.tick() => {
                if socket.send(Message::Ping(Vec::new().into())).await.is_err() {
                    break;
                }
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
                        if socket.send(Message::Text(serde_json::to_string(exit).unwrap().into())).await.is_err() {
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
                    Some(Ok(Message::Text(txt))) => {
                        let Ok(_maintenance) = state.maintenance.try_read() else { continue };
                        match serde_json::from_str::<PtyWsInput>(&txt) {
                            Ok(PtyWsInput::Input { data }) => { let _ = state.pty.write(&id, &data).await; }
                            Ok(PtyWsInput::Resize { cols, rows }) => { let _ = state.pty.resize(&id, cols, rows); }
                            Err(_) => { let _ = state.pty.write(&id, &txt).await; }
                        }
                    }
                    Some(Ok(Message::Ping(bytes))) => {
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

fn web_root() -> PathBuf {
    if let Ok(explicit) = std::env::var("MD_WEB_DIR") {
        let p = PathBuf::from(explicit.trim());
        if p.is_dir() {
            return p;
        }
    }
    let cwd_web = PathBuf::from("./web");
    if cwd_web.is_dir() {
        return cwd_web;
    }
    if let Ok(exe) = std::env::current_exe() {
        for ancestor in exe.ancestors().skip(1).take(4) {
            let p = ancestor.join("web");
            if p.is_dir() {
                return p;
            }
        }
    }
    let manifest_web = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("..")
        .join("web");
    if manifest_web.is_dir() {
        return manifest_web;
    }
    cwd_web
}

async fn index_html() -> impl IntoResponse {
    let p = web_root().join("index.html");
    let html = tokio::fs::read_to_string(&p)
        .await
        .unwrap_or_else(|_| include_str!("../static/index.html").to_string());
    ([(axum::http::header::CACHE_CONTROL, "no-store")], Html(html))
}

async fn ide_html() -> impl IntoResponse {
    let p = web_root().join("ide.html");
    let html = tokio::fs::read_to_string(&p)
        .await
        .unwrap_or_else(|_| "<!doctype html><body>IDE bundle missing</body>".to_string());
    ([(axum::http::header::CACHE_CONTROL, "no-store")], Html(html))
}

async fn cth_web_js() -> impl IntoResponse {
    let p = web_root().join("cth-web.js");
    let body = tokio::fs::read_to_string(&p).await.unwrap_or_default();
    (
        [
            (axum::http::header::CONTENT_TYPE, "application/javascript; charset=utf-8"),
            (axum::http::header::CACHE_CONTROL, "no-store"),
        ],
        body,
    )
}

async fn assets_styles() -> impl IntoResponse {
    (
        [(axum::http::header::CONTENT_TYPE, "text/css; charset=utf-8")],
        include_str!("../static/styles.css"),
    )
}

async fn assets_app_js() -> impl IntoResponse {
    (
        [(
            axum::http::header::CONTENT_TYPE,
            "application/javascript; charset=utf-8",
        )],
        include_str!("../static/app.js"),
    )
}

async fn workspace_maintenance_guard(
    State(state): State<AppState>,
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> Response {
    let path = request.uri().path();
    if matches!(
        path,
        "/api/v1/backups/create"
            | "/api/v1/backups/restore"
            | "/api/v1/browser/install"
            | "/api/v1/browser/open"
            | "/api/v1/reset"
            | "/api/v1/floor/switch"
            | "/api/v1/projects/manage/remove"
    ) || !matches!(
        path.split('/').nth(1),
        Some("api" | "hook" | "webhooks" | "share")
    ) {
        return next.run(request).await;
    }
    let Ok(_guard) = state.maintenance.try_read() else {
        return (
            StatusCode::SERVICE_UNAVAILABLE,
            Json(serde_json::json!({
                "ok": false, "error": "Workspace backup or maintenance is in progress",
            })),
        )
            .into_response();
    };
    next.run(request).await
}

#[cfg(test)]
fn build_router(state: AppState) -> Router {
    build_router_with_origin(state, None)
}

fn build_router_with_origin(
    state: AppState,
    trusted_origin: Option<security::TrustedOrigin>,
) -> Router {
    let assets_dir = web_root().join("assets");
    let antigravity_limits = routes_usage_memory_kg::AntigravityLimitsCache::default();
    Router::new()
        .route("/", get(index_html))
        .route("/ide", get(ide_html))
        .route("/ide.html", get(ide_html))
        .route("/cth-web.js", get(cth_web_js))
        .route("/cth-web-20261201-1.js", get(cth_web_js))
        .route("/cth-web-20261130-7.js", get(cth_web_js))
        .route("/cth-web-20261130-6.js", get(cth_web_js))
        .route("/cth-web-20261130-5.js", get(cth_web_js))
        .route("/cth-web-20261129-4.js", get(cth_web_js))
        .route("/cth-web-20261129-3.js", get(cth_web_js))
        .route("/cth-web-20261129-2.js", get(cth_web_js))
        .route("/static/styles.css", get(assets_styles))
        .route("/static/app.js", get(assets_app_js))
        .nest_service("/assets-20261201-1", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-7", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-6", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-5", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-4", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-3", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-2", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261130-1", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261129-6", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261129-5", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261129-4", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261129-3", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261129-2", ServeDir::new(&assets_dir))
        .nest_service("/assets", ServeDir::new(assets_dir))
        .route("/health", get(health))
        .route("/ws/events", get(ws_events))
        .route("/ws/pty/{id}", get(ws_pty))
        .route("/api/v1/info", get(app_info))
        .route("/api/v1/floor/box", get(floor_box))
        .route("/api/v1/floor/switch", post(floor_switch))
        .route("/api/v1/reset", post(reset_all))
        .route("/api/v1/config", get(config_get).patch(config_update))
        .route("/api/v1/config/ensure-home", post(config_ensure_home))
        .route("/api/v1/integrity/issues", get(integrity_issues))
        .route("/api/v1/roster", get(roster_get).put(roster_put))
        .route("/api/v1/history", get(history_list).post(history_add))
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
        .merge(codex_folders::router())
        .merge(routes_avatars::router())
        .merge(routes_hive::hive_router())
        .merge(routes_tool_approvals::router())
        .merge(routes_fs_git::fs_git_router())
        .merge(routes_silenced::silenced_router())
        .merge(
            routes_usage_memory_kg::usage_memory_kg_router()
                .layer(Extension(antigravity_limits.clone())),
        )
        .merge(routes_sign_in::router().layer(Extension(antigravity_limits)))
        .merge(memory_automation::router())

        .merge(routes_integrations::integrations_router())
        .merge(routes_catalog::catalog_router())
        .merge(routes_workbench::router())
        .merge(routes_simulation::router())
        .merge(routes_agent_file::agent_file_router())
        .merge(routes_backup::backup_router())
        .merge(routes_browser::router())
        .layer(axum::middleware::from_fn_with_state(
            state.clone(),
            workspace_maintenance_guard,
        ))
        .with_state(state)
        .layer(axum::middleware::from_fn_with_state(
            trusted_origin,
            security::origin_guard,
        ))
        .layer(TraceLayer::new_for_http())
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    let mut args = std::env::args().skip(1);
    if args.next().as_deref() == Some("browse") {
        return routes_browser::agent_command(args.collect()).await;
    }
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "md_server=info,tower_http=info".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    let bind_ip: IpAddr = match std::env::var("MD_BIND_ADDR") {
        Ok(raw) => raw.parse().context("MD_BIND_ADDR must be an IP address")?,
        Err(std::env::VarError::NotPresent) => Ipv4Addr::LOCALHOST.into(),
        Err(err) => return Err(err).context("read MD_BIND_ADDR"),
    };
    let trusted_origin = match std::env::var("MD_TRUSTED_ORIGIN") {
        Ok(raw) if !raw.is_empty() => Some(raw.parse::<security::TrustedOrigin>()?),
        Ok(_) | Err(std::env::VarError::NotPresent) => None,
        Err(err) => return Err(err).context("read MD_TRUSTED_ORIGIN"),
    };
    let data_dir = default_data_dir();
    let mounted_home = std::env::var_os("MD_MOUNTED_HOME")
        .map(|path| std::fs::canonicalize(PathBuf::from(path)))
        .transpose()
        .context("open MD_MOUNTED_HOME")?;
    routes_backup::recover_pending_restore(&data_dir)?;
    let mut config = ConfigStore::new(&data_dir);
    let home = config.read().harness_home.map(PathBuf::from);
    let db = PersistStore::open(data_dir.join("harness.db"))?;
    let pty = PtyManager::new();
    let submitter = PtySubmitter::new(pty.clone());
    let control = Arc::new(Mutex::new(ControlRegistry::new()));
    let breaker = Arc::new(Mutex::new(CircuitBreaker::new()));
    let wake_filing = Arc::new(Mutex::new(WakeFiling::new()));
    let switch_clear = Arc::new(Mutex::new(SwitchClear::new()));
    let codex_size = Arc::new(Mutex::new(CodexSizeClear::new()));
    let asked_compact = Arc::new(Mutex::new(AskedCompact::new()));
    let hook_token = uuid::Uuid::new_v4().to_string();
    let hooks = HookEngine::new(control.clone(), breaker.clone(), hook_token);
    let (events_tx, _) = broadcast::channel(1024);
    let workers = Arc::new(Mutex::new(Vec::new()));
    let ended_agents = Arc::new(Mutex::new(HashMap::new()));
    let secrets = md_integrations::secrets::SecretStore::open(&data_dir)
        .map_err(|e| anyhow::anyhow!(e))?;
    let webhooks = md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir));
    let workers_history_path = data_dir.join("workers-history.json");
    let workers_history: Vec<serde_json::Value> = std::fs::read_to_string(&workers_history_path)
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default();
    let port: u16 = std::env::var("MD_PORT")
        .ok()
        .and_then(|s| s.parse().ok())
        .unwrap_or(3110);
    let state = AppState {
        opencode_ui_flag: hive_bootstrap::detect_opencode_ui_flag().await,
        mounted_home,
        port,
        data_dir: data_dir.clone(),
        config: Arc::new(Mutex::new(config)),
        db: Arc::new(Mutex::new(db)),
        roster: Arc::new(Mutex::new(RosterStore::new())),
        hive: Arc::new(Mutex::new(HiveManager::new(home))),
        control,
        breaker,
        wake_filing,
        switch_clear,
        codex_size,
        codex_waiting: Arc::new(Mutex::new(HashMap::new())),
        asked_compact,
        hooks,
        pty,
        submitter,
        probes: TerminalProbes::new(),
        ide: Arc::new(Mutex::new(IdeState {
            unsaved_count: 0,
            open_files: Vec::new(),
        })),
        secrets: Arc::new(Mutex::new(secrets)),
        broker: Arc::new(Mutex::new(md_integrations::secrets::IntegrationBroker::open(&data_dir))),
        webhooks: Arc::new(Mutex::new(webhooks)),
        file_share: Arc::new(Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
        workers,
        workers_history: Arc::new(Mutex::new(workers_history)),
        preserved_worktrees: Arc::new(Mutex::new(HashMap::new())),
        waiting_spawn_notices: Arc::new(Mutex::new(std::collections::HashSet::new())),
        ended_agents,
        integrations_activity: Arc::new(Mutex::new(Vec::new())),
        hire_runner_ready: Arc::new(std::sync::atomic::AtomicBool::new(false)),
        hire_inflight: Arc::new(Mutex::new(None)),
        reset_epoch: Arc::new(std::sync::atomic::AtomicU64::new(0)),
        maintenance: Arc::new(tokio::sync::RwLock::new(())),
        memory: memory_automation::Automation::default(),
        events_tx,
    };
    if let Some(floor) = state.harness_home() {
        state.mounted_floor_path(&floor).map_err(anyhow::Error::msg)?;
    }
    spawn_pty_event_forwarder(&state);
    {
        let init_cfg = state.config.lock().unwrap().read();
        state.sync_config_runtime(&init_cfg);
    }
    crate::hive_bootstrap::sanitize_stale_electron_hooks();
    let boot_roster = state
        .harness_home()
        .and_then(|home_dir| state.roster.lock().unwrap().read(Some(&home_dir)));
    if let Some(snap) = boot_roster {
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
            .unwrap()
            .sync_roster(&snap.agents, &snap.archived);
        crate::hive_bootstrap::sync_fleet_json(&state);
    }
    routes_hive::spawn_hive_poller(state.clone());
    routes_integrations::spawn_share_cleanup(state.clone());
    memory_automation::spawn_poller(state.clone());
    routes_simulation::spawn_poller(state.clone());

    let shutdown_pty = state.pty.clone();
    let browser_data_dir = state.data_dir.clone();
    let addr = SocketAddr::new(bind_ip, port);
    tracing::info!("listening on http://{addr}");
    let listener = tokio::net::TcpListener::bind(addr).await?;
    axum::serve(listener, build_router_with_origin(state, trusted_origin))
        .with_graceful_shutdown(shutdown_signal(shutdown_pty, browser_data_dir))
        .await?;
    Ok(())
}

async fn shutdown_signal(pty: PtyManager, browser_data_dir: PathBuf) {
    let ctrl_c = async {
        let _ = tokio::signal::ctrl_c().await;
    };
    #[cfg(unix)]
    let terminate = async {
        if let Ok(mut sig) =
            tokio::signal::unix::signal(tokio::signal::unix::SignalKind::terminate())
        {
            sig.recv().await;
        } else {
            std::future::pending::<()>().await;
        }
    };
    #[cfg(not(unix))]
    let terminate = std::future::pending::<()>();
    tokio::select! {
        _ = ctrl_c => {}
        _ = terminate => {}
    }
    tracing::info!("shutting down; stopping live PTY sessions");
    pty.kill_all();
    routes_browser::close_all(&browser_data_dir).await;
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::Request;
    use tower::ServiceExt;

    fn test_state(dir: &std::path::Path) -> AppState {
        let pty = PtyManager::new();
        let submitter = PtySubmitter::with_timings(
            pty.clone(),
            md_pty::submitter::SubmitTimings::fast_for_test(),
        );
        let control = Arc::new(Mutex::new(ControlRegistry::new()));
        let breaker = Arc::new(Mutex::new(CircuitBreaker::new()));
        let wake_filing = Arc::new(Mutex::new(WakeFiling::new()));
        let switch_clear = Arc::new(Mutex::new(SwitchClear::new()));
        let codex_size = Arc::new(Mutex::new(CodexSizeClear::new()));
        let asked_compact = Arc::new(Mutex::new(AskedCompact::new()));
        let hooks = HookEngine::new(control.clone(), breaker.clone(), "test-hook-token".into());
        let (events_tx, _) = broadcast::channel(32);
        AppState {
            opencode_ui_flag: Some("--mini"),
            mounted_home: None,
            port: 3110,
            data_dir: dir.to_path_buf(),
            config: Arc::new(Mutex::new(ConfigStore::new(dir))),
            db: Arc::new(Mutex::new(PersistStore::open_in_memory().unwrap())),
            roster: Arc::new(Mutex::new(RosterStore::new())),
            hive: Arc::new(Mutex::new(HiveManager::new(None))),
            control,
            breaker,
            wake_filing,
            switch_clear,
            codex_size,
            codex_waiting: Arc::new(Mutex::new(HashMap::new())),
            asked_compact,
            hooks,
            pty,
            submitter,
            probes: TerminalProbes::new(),
            ide: Arc::new(Mutex::new(IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: Arc::new(Mutex::new(md_integrations::secrets::SecretStore::open_in_memory())),
            broker: Arc::new(Mutex::new(md_integrations::secrets::IntegrationBroker::new())),
            webhooks: Arc::new(Mutex::new(md_integrations::webhooks::WebhookRegistry::open(None))),
            file_share: Arc::new(Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
            workers: Arc::new(Mutex::new(Vec::new())),
            workers_history: Arc::new(Mutex::new(Vec::new())),
            preserved_worktrees: Arc::new(Mutex::new(HashMap::new())),
            waiting_spawn_notices: Arc::new(Mutex::new(std::collections::HashSet::new())),
            ended_agents: Arc::new(Mutex::new(HashMap::new())),
            integrations_activity: Arc::new(Mutex::new(Vec::new())),
            hire_runner_ready: Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: Arc::new(Mutex::new(None)),
            reset_epoch: Arc::new(std::sync::atomic::AtomicU64::new(0)),
            maintenance: Arc::new(tokio::sync::RwLock::new(())),
            memory: memory_automation::Automation::default(),
            events_tx,
        }
    }

    #[tokio::test]
    async fn stale_browser_roster_preserves_new_looks_but_accepts_a_deliberate_edit() {
        let dir = std::env::temp_dir().join(format!("md-roster-look-{}", uuid::Uuid::new_v4()));
        let state = test_state(&dir);
        state.config.lock().unwrap().update(serde_json::json!({ "harnessHome": dir.join("office") })).unwrap();
        let app = build_router(state.clone());
        let stale = serde_json::json!({
            "agents": [{ "id": "agent", "character": "jim", "accent": "mint" }],
            "archived": [], "restorable": [], "lookChanges": {}
        });
        for body in [stale.clone(), serde_json::json!({ "id": "agent", "look": {
            "character": "custom:abcd", "appearanceByTheme": { "classic": { "bodyId": "body" } }
        }}), stale.clone()] {
            let path = if body.get("look").is_some() { "/api/v1/hive/agent/look" } else { "/api/v1/roster" };
            let method = if path.ends_with("look") { "POST" } else { "PUT" };
            let response = app.clone().oneshot(Request::builder().method(method).uri(path)
                .header("content-type", "application/json").body(Body::from(body.to_string())).unwrap()).await.unwrap();
            let bytes = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
            assert_eq!(serde_json::from_slice::<serde_json::Value>(&bytes).unwrap()["ok"], true);
        }
        let mut edited = stale;
        edited["agents"][0]["accent"] = serde_json::json!("lilac");
        edited["lookChanges"]["agent"] = serde_json::json!(["accent"]);
        let response = app.oneshot(Request::builder().method("PUT").uri("/api/v1/roster")
            .header("content-type", "application/json").body(Body::from(edited.to_string())).unwrap()).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
        let snapshot = state.roster.lock().unwrap().read(state.harness_home().as_deref()).unwrap();
        assert_eq!(snapshot.agents[0]["character"], "custom:abcd");
        assert_eq!(snapshot.agents[0]["appearanceByTheme"]["classic"]["bodyId"], "body");
        assert_eq!(snapshot.agents[0]["accent"], "lilac");
        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn codex_settings_wait_for_web_approval_and_withdrawal_blocks_restart() {
        let dir = std::env::temp_dir().join(format!("md-codex-consent-{}", uuid::Uuid::new_v4()));
        let cwd = dir.join("workspace/project");
        let dot_codex = cwd.join(".codex");
        std::fs::create_dir_all(&dot_codex).unwrap();
        std::fs::write(dot_codex.join("config.toml"), "model = 'fixture'").unwrap();
        let state = test_state(&dir);
        state.config.lock().unwrap().update(serde_json::json!({ "harnessHome": dir.join("workspace") })).unwrap();
        let app = build_router(state.clone());
        let request = |path: &'static str, body: Option<serde_json::Value>| {
            let app = app.clone();
            async move {
                let method = if body.is_some() { "POST" } else { "GET" };
                let response = app.oneshot(Request::builder()
                    .method(method)
                    .uri(path)
                    .header("content-type", "application/json")
                    .body(body.map_or_else(Body::empty, |value| Body::from(value.to_string())))
                    .unwrap()).await.unwrap();
                let status = response.status();
                let bytes = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
                let value = serde_json::from_slice::<serde_json::Value>(&bytes).unwrap_or_default();
                (status, value)
            }
        };
        let spawn = serde_json::json!({ "id": "pty-consent", "cwd": cwd, "provider": "codex", "command": "/bin/sh", "args": ["-c", "true"] });
        let folder = serde_json::json!({ "folder": dot_codex.canonicalize().unwrap() });
        let allow = "/api/v1/codex/allow-folder";
        assert_eq!(request(allow, Some(folder.clone())).await.0, StatusCode::NOT_FOUND);
        let (_, held) = request("/api/v1/pty/spawn", Some(spawn.clone())).await;
        assert_eq!(held["ok"], false);
        assert!(held["error"].as_str().unwrap().contains("Codex folders"));
        assert!(state.pty.info("pty-consent").is_none());

        let (_, waiting) = request("/api/v1/codex/waiting-folders", None).await;
        assert_eq!(waiting[0]["folder"], folder["folder"]);
        assert_eq!(waiting[0]["loads"][0]["files"], serde_json::json!(["config.toml"]));
        assert_eq!(request(allow, Some(folder.clone())).await.0, StatusCode::OK);
        let (_, saved) = request("/api/v1/codex/allowed-folders", None).await;
        assert_eq!(saved, serde_json::json!([folder["folder"]]));
        let (_, started) = request("/api/v1/pty/spawn", Some(spawn.clone())).await;
        assert_eq!(started["ok"], true, "{started}");
        if dirs::home_dir().is_some() {
            let raw = std::fs::read_to_string(dir.join("workspace/hive/agents/consent/codex-home/config.toml")).unwrap();
            let config = raw.parse::<toml_edit::DocumentMut>().unwrap();
            let key = cwd.canonicalize().unwrap();
            assert_eq!(config["projects"][key.to_str().unwrap()]["trust_level"].as_str(), Some("trusted"));
        }
        assert_eq!(request("/api/v1/codex/withdraw-folder", Some(folder)).await.0, StatusCode::OK);
        let (_, restart) = request("/api/v1/pty/spawn", Some(spawn)).await;
        assert_eq!(restart["ok"], false);
        assert!(restart["error"].as_str().unwrap().contains("Codex folders"));
        state.pty.kill_all();
        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn open_code_approval_releases_only_the_held_call() {
        let dir = std::env::temp_dir().join(format!("md-approval-test-{}", uuid::Uuid::new_v4()));
        let app = build_router(test_state(&dir));
        let call = |path: String, body: Option<serde_json::Value>, authenticated: bool| {
            let app = app.clone();
            async move {
                let mut req = Request::builder().uri(path);
                if authenticated {
                    req = req.header("Authorization", "Bearer test-hook-token");
                }
                let body = match body {
                    Some(body) => {
                        req = req
                            .method("POST")
                            .header("content-type", "application/json");
                        Body::from(body.to_string())
                    }
                    None => Body::empty(),
                };
                let response = app.oneshot(req.body(body).unwrap()).await.unwrap();
                let status = response.status();
                let bytes = axum::body::to_bytes(response.into_body(), 128 * 1024)
                    .await
                    .unwrap();
                let json = serde_json::from_slice::<serde_json::Value>(&bytes).unwrap_or_default();
                (status, json)
            }
        };
        let post =
            |path: &str, body, authenticated| call(path.to_owned(), Some(body), authenticated);
        let mode = |mode| serde_json::json!({"agentId":"god", "tool":"shell", "mode":mode});
        let tool = |command| {
            serde_json::json!({
                "hook_event_name": "PreToolUse", "tool_name":"bash",
                "tool_approval_version":1, "tool_input":{"command":command}
            })
        };
        let (_, old) = post("/api/v1/control/tool-mode", mode("ask"), false).await;
        assert_eq!(old["ok"], false);
        let (_, _) = post(
            "/hook/god",
            serde_json::json!({"hook_event_name":"ToolControlsReady","tool_approval_version":1}),
            true,
        )
        .await;
        let (_, chosen) = post("/api/v1/control/tool-mode", mode("ask"), false).await;
        assert_eq!(chosen["ok"], true);
        let (_, first) = post("/hook/god", tool("printf first"), true).await;
        let (_, second) = post("/hook/god", tool("printf second"), true).await;
        let first = first["officeToolApproval"]["id"].as_str().unwrap();
        let second = second["officeToolApproval"]["id"].as_str().unwrap();
        assert_ne!(first, second);
        let (_, delegated) = post("/hook/local-session", serde_json::json!({
            "agent_id":"god", "hook_event_name":"PreToolUse",
            "tool_approval_version":1, "tool_name":"bash", "tool_input":{"command":"printf delegated"},
        }), true).await;
        let delegated_path = delegated["officeToolApproval"]["path"].as_str().unwrap();
        assert!(delegated_path.starts_with("/hook/god/tool-approvals/"));
        let (_, delegated_pending) = call(delegated_path.to_owned(), None, true).await;
        assert_eq!(delegated_pending["state"], "pending");
        let hook = |agent: &str, id: &str| format!("/hook/{agent}/tool-approvals/{id}");
        let decide = |agent: &str, id: &str, decision| {
            call(
                format!("/api/v1/control/{agent}/approvals/{id}"),
                Some(serde_json::json!({"decision":decision})),
                false,
            )
        };
        let (unauthorized, _) = call(hook("god", first), None, false).await;
        assert_eq!(unauthorized, StatusCode::UNAUTHORIZED);
        let (_, pending) = call(hook("god", first), None, true).await;
        assert_eq!(pending["state"], "pending");
        let (_, wrong_agent) = decide("jim", first, "once").await;
        assert_eq!(wrong_agent["ok"], false);
        let (_, approved) = decide("god", first, "once").await;
        assert_eq!(approved["ok"], true);
        assert!(
            approved["snapshot"]["toolApprovals"][0]["detail"]
                .as_str()
                .unwrap()
                .contains("printf second")
        );
        let (_, duplicate) = decide("god", first, "once").await;
        assert_eq!(duplicate["ok"], false);
        let (_, granted) = call(hook("god", first), None, true).await;
        assert_eq!(granted["state"], "once");
        let (_, replay) = call(hook("god", first), None, true).await;
        assert_eq!(replay["state"], "closed");
        let (_, pending) = call(hook("god", second), None, true).await;
        assert_eq!(pending["state"], "pending");
        let (_, _) = decide("god", second, "reject").await;
        let (_, rejected) = call(hook("god", second), None, true).await;
        assert_eq!(rejected["state"], "reject");
        let (_, third) = post("/hook/god", tool("printf third"), true).await;
        let third = third["officeToolApproval"]["id"].as_str().unwrap();
        let (_, _) = decide("god", third, "once").await;
        let (_, blocked) = post("/api/v1/control/tool-mode", mode("block"), false).await;
        assert_eq!(blocked["ok"], true);
        let (_, blocked) = call(hook("god", third), None, true).await;
        assert_eq!(blocked["state"], "reject");

        let _ = std::fs::remove_dir_all(dir);
    }

    #[tokio::test]
    async fn health_config_roster_history_pty_and_hooks_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home_dir = dir.join("hive-home");
        let app = build_router(test_state(&dir));

        let res = app
            .clone()
            .oneshot(Request::builder().uri("/health").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(res.status(), StatusCode::OK);

        let patch_body = serde_json::json!({
            "harnessHome": home_dir.to_string_lossy(),
            "onboardingComplete": true
        });
        let cfg_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(patch_body.to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(cfg_res.status(), StatusCode::OK);

        // Unauthorized hook is rejected; authorized hook succeeds.
        let unauth_hook = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/michael")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"hook_event_name":"PreToolUse","tool_name":"Bash"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(unauth_hook.status(), StatusCode::UNAUTHORIZED);

        let auth_hook = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/michael")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"hook_event_name":"Status","context_window":{"total_input_tokens":1200,"context_window_size":200000}}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(auth_hook.status(), StatusCode::OK);

        // Task creation through hive endpoint
        let task_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/tasks")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"id":"MD-10","title":"Verify Phase 3"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(task_res.status(), StatusCode::OK);

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn fs_git_and_ide_routes_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-fs-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        let app = build_router(test_state(&dir));

        let create_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/fs/create")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "root": dir.to_string_lossy(),
                            "rel": "hello.txt"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(create_res.status(), StatusCode::OK);

        let write_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/fs/write")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "root": dir.to_string_lossy(),
                            "rel": "hello.txt",
                            "content": "phase-4-ok"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(write_res.status(), StatusCode::OK);

        let read_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/fs/read")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "root": dir.to_string_lossy(),
                            "rel": "hello.txt"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(read_res.status(), StatusCode::OK);

        let git_uri = format!("/api/v1/git/is-repo?cwd={}", dir.to_string_lossy());
        let git_res = app
            .clone()
            .oneshot(Request::builder().uri(git_uri).body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(git_res.status(), StatusCode::OK);

        let ide_dirty_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/ide/dirty")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"unsaved":2,"openFiles":["hello.txt"]}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(ide_dirty_res.status(), StatusCode::OK);

        let ide_page_res = app
            .clone()
            .oneshot(Request::builder().uri("/ide").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(ide_page_res.status(), StatusCode::OK);

        let ide_state_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/ide/state")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(ide_state_res.status(), StatusCode::OK);

        for uri in [
            "/api/v1/cloud/list",
            "/api/v1/connections/list",
            "/api/v1/update/status",
            "/api/v1/license/status",
        ] {
            let res = app
                .clone()
                .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(res.status(), StatusCode::OK, "failed silenced GET {uri}");
        }

        let analytics_res = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/analytics/funnel")
                    .header("content-type", "application/json")
                    .body(Body::from("{}"))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(analytics_res.status(), StatusCode::OK);

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn usage_memory_and_kg_routes_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-phase5-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home = dir.join("hive-home");
        std::fs::create_dir_all(&home).unwrap();
        let app = build_router(test_state(&dir));

        let cfg_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "harnessHome": home.to_string_lossy() }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(cfg_res.status(), StatusCode::OK);

        let limit_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/config/token-limit")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentId":"michael","limit":500000}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(limit_res.status(), StatusCode::OK);

        let mem_put = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PUT")
                    .uri("/api/v1/memory/michael")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"content":"Always verify with cargo test."}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(mem_put.status(), StatusCode::OK);

        let mem_search = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/memory/search?q=cargo")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(mem_search.status(), StatusCode::OK);

        let kg_ingest = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/kg/ingest")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"title":"Guide","text":"Floor sizing preserves viewport aspect."}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(kg_ingest.status(), StatusCode::OK);

        let kg_search = app
            .oneshot(
                Request::builder()
                    .uri("/api/v1/kg/search?q=viewport")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(kg_search.status(), StatusCode::OK);

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn integrations_webhooks_share_and_realtime_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-phase6-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        std::fs::create_dir_all(dir.join("hive/projects")).unwrap();
        std::fs::write(dir.join("hive/projects/report.txt"), "hello-share").unwrap();
        let state = test_state(&dir);
        state.config.lock().unwrap()
            .update(serde_json::json!({"harnessHome": dir}))
            .unwrap();
        *state.webhooks.lock().unwrap() = md_integrations::webhooks::WebhookRegistry::open(Some(&dir));
        let app = build_router(state);

        let set_secret = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/secrets")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"keyRef":"apikey:openai","kind":"provider","value":"sk-secret-12345"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(set_secret.status(), StatusCode::OK);

        let rt_key = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/realtime/has-key")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(rt_key.status(), StatusCode::OK);

        let wh_upsert = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/webhooks/endpoints")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"id":"gh","name":"GitHub","secret":"wh-sec","mode":"awaiting-approval"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(wh_upsert.status(), StatusCode::OK);

        let wh_post = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/webhooks/gh")
                    .header("content-type", "application/json")
                    .header("x-md-webhook-secret", "wh-sec")
                    .body(Body::from(r#"{"message":"build passed"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(wh_post.status(), StatusCode::ACCEPTED);
        let reopened = md_integrations::webhooks::WebhookRegistry::open(Some(&dir));
        assert_eq!(reopened.list_history().len(), 1);

        let clear = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("DELETE")
                    .uri("/api/v1/triggers/history")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"source":"webhook"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(clear.status(), StatusCode::OK);
        let reopened = md_integrations::webhooks::WebhookRegistry::open(Some(&dir));
        assert!(reopened.list_history().is_empty());

        let share_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/share")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "root": dir.to_string_lossy(),
                            "rel": "hive/projects/report.txt"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(share_res.status(), StatusCode::OK);

        let save_int = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/integrations/save")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "record": {
                                "id": "stripe",
                                "label": "Stripe",
                                "kind": "custom-rest",
                                "baseUrl": "https://api.stripe.com/v1",
                                "authType": "bearer",
                                "secretRef": "int:stripe",
                                "templateId": "stripe",
                                "enabled": true,
                                "createdAt": 1,
                                "updatedAt": 1
                            },
                            "secret": "sk_test_123456"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(save_int.status(), StatusCode::OK);

        let list_int = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/integrations")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(list_int.status(), StatusCode::OK);
        let list_bytes = axum::body::to_bytes(list_int.into_body(), usize::MAX).await.unwrap();
        let list_json: serde_json::Value = serde_json::from_slice(&list_bytes).unwrap();
        assert_eq!(list_json[0]["id"], "stripe");
        assert_eq!(list_json[0]["hasSecret"], true);

        let del_int = app
            .oneshot(
                Request::builder()
                    .method("DELETE")
                    .uri("/api/v1/integrations/stripe")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(del_int.status(), StatusCode::OK);

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn frontend_and_catalog_routes_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-phase7-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        let app = build_router(test_state(&dir));

        for uri in [
            "/",
            "/cth-web.js",
            "/ide.html",
            "/static/styles.css",
            "/static/app.js",
            "/api/v1/templates",
            "/api/v1/presets",
            "/api/v1/skills",
            "/api/v1/themes/workbench",
        ] {
            let res = app
                .clone()
                .oneshot(Request::builder().uri(uri).body(Body::empty()).unwrap())
                .await
                .unwrap();
            assert_eq!(res.status(), StatusCode::OK, "failed GET {uri}");
        }

        let export_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agents/export")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"id":"michael","name":"Michael"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(export_res.status(), StatusCode::OK);

        // Cross-origin & DNS-rebinding requests are rejected with 403.
        let evil_origin = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/tasks")
                    .header("origin", "https://evil.example")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"id":"MD-99","title":"Blocked"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(evil_origin.status(), StatusCode::FORBIDDEN);

        let evil_host = app
            .oneshot(
                Request::builder()
                    .uri("/api/v1/config")
                    .header("host", "evil.example:3110")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(evil_host.status(), StatusCode::FORBIDDEN);

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn fixes_regression_suite_works() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-fixes-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home = dir.join("hive-home");
        std::fs::create_dir_all(&home).unwrap();
        let state = test_state(&dir);
        let app = build_router(state.clone());

        // 1. PtyEvent::Exit serializes camelCase fields (exitCode, startedAt).
        let exit_json = serde_json::to_value(PtyEvent::Exit {
            id: "pty-god".to_string(),
            exit_code: 0,
            signal: None,
            tail: String::new(),
            started_at: 42,
            stream_id: "stream".into(),
            offset: 0,
            generation: 1,
        })
        .unwrap();
        assert_eq!(exit_json["exitCode"], 0);
        assert_eq!(exit_json["startedAt"], 42);
        assert!(exit_json.get("exit_code").is_none());

        // 2. memory_status honors semanticMemory & embeddingModel config keys.
        let cfg_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "harnessHome": home.to_string_lossy(),
                            "semanticMemory": false,
                            "embeddingModel": "embeddinggemma"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(cfg_res.status(), StatusCode::OK);
        let mem_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/memory/status").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let mem_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(mem_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(mem_json["enabled"], false);
        assert_eq!(mem_json["model"], "embeddinggemma");

        // 3. Token limit accepts { period, cap } objects and token-limits/view returns structured view.
        let lim_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/config/token-limit")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentId":"god","limit":{"period":"week","cap":250000}}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(lim_res.status(), StatusCode::OK);
        let view_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/token-limits/view")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentIds":["god"]}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let view_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(view_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(view_json["agents"]["god"]["limit"]["cap"], 250000);
        assert_eq!(view_json["agents"]["god"]["period"], "week");

        // 4. Webhooks batch save & status work, and persist disabled flag.
        let wh_save = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/webhooks/save")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"[{"id":"wh-1","name":"CI","secret":"sec-1","mode":"auto-dispatch","enabled":true}]"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(wh_save.status(), StatusCode::OK);
        let wh_st = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/webhooks/status").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let wh_st_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(wh_st.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(wh_st_json["running"], true);
        assert_eq!(wh_st_json["endpoints"][0]["id"], "wh-1");

        // 5. Integration delete removes custom secretRef cleanly.
        let save_int = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/integrations/save")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"record":{"id":"gh","label":"GH","baseUrl":"https://api.github.com","authType":"bearer","secretRef":"custom:gh-ref"},"secret":"ghp_secret123"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(save_int.status(), StatusCode::OK);
        let del_int = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("DELETE")
                    .uri("/api/v1/integrations/gh")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(del_int.status(), StatusCode::OK);
        assert!(!state.secrets.lock().unwrap().has_secret("custom:gh-ref"));

        // 6. ide/dirty clears openFiles when empty array is sent.
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/ide/dirty")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"unsaved":1,"openFiles":["a.rs"]}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/ide/dirty")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"unsaved":0,"openFiles":[]}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert!(state.ide.lock().unwrap().open_files.is_empty());

        // 7. hive/send includes targets array and hive/human-mail-since surfaces human mail.
        let send_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/send")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"from":"god","msg":{"to":"human","subject":"Check","body":"Ready for review"}}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let send_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(send_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(send_json["message"]["targets"][0], "human");

        let mail_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/human-mail-since")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let mail_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(mail_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(mail_json["god"]["count"], 1);
        for (cursor, expect_unread) in [
            (serde_json::json!(0), true),
            (serde_json::json!("1970-01-01T00:00:00Z"), true),
            (serde_json::json!("9999-01-01T00:00:00Z"), false),
        ] {
            let response = app
                .clone()
                .oneshot(
                    Request::builder()
                        .method("POST")
                        .uri("/api/v1/hive/human-mail-since")
                        .header("content-type", "application/json")
                        .body(Body::from(serde_json::json!({ "god": cursor }).to_string()))
                        .unwrap(),
                )
                .await
                .unwrap();
            assert_eq!(response.status(), StatusCode::OK);
            let payload: serde_json::Value =
                serde_json::from_slice(&axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap())
                    .unwrap();
            assert_eq!(payload["god"]["count"].as_u64().unwrap_or(0), u64::from(expect_unread));
        }

        // 8. tools/status includes opencode.
        let tools_res = app
            .oneshot(Request::builder().uri("/api/v1/tools/status").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let tools_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(tools_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert!(
            tools_json
                .as_array()
                .unwrap()
                .iter()
                .any(|t| t["id"] == "engine:opencode")
        );

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn agent_file_templates_and_extended_endpoints_work() {
        let dir = std::env::temp_dir().join(format!("md-server-ext-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&dir).unwrap();
        let state = test_state(&dir);
        state.config.lock().unwrap().update(serde_json::json!({
            "harnessHome": dir.to_string_lossy().into_owned(),
            "registeredRepos": [dir.to_string_lossy().into_owned()]
        })).unwrap();
        let app = build_router(state.clone());

        let sample_file = serde_json::json!({
            "spec": "munder-difflin/agent@2",
            "name": "Research Analyst",
            "description": "Public source analyst",
            "parts": ["configs", "mcpServers", "skills", "memories"],
            "configs": {
                "provider": "claude",
                "role": "Research markets",
                "goal": "Write grounded briefs"
            },
            "mcpServers": [
                { "id": "mcp-fetch", "command": "npx", "args": ["-y", "fetch-mcp"] }
            ],
            "skills": [
                { "name": "brief-writer", "description": "Brief skill", "files": { "SKILL.md": "# Brief Writer\n" } }
            ],
            "memories": [
                { "content": "Always cite primary sources." }
            ]
        });

        // 1. agentFilePlan
        let plan_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agent-file/plan")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "agentId": null, "file": sample_file }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(plan_res.status(), StatusCode::OK);
        let plan_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(plan_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(plan_json["ok"], true);
        assert!(!plan_json["changes"].as_array().unwrap().is_empty());

        // Seed analyst-1 in roster first (as UI does before agentFileApply / agentFileExport)
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PUT")
                    .uri("/api/v1/roster")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "agents": [{
                                "id": "analyst-1",
                                "name": "Research Analyst",
                                "provider": "claude",
                                "description": "Initial role"
                            }],
                            "archived": [],
                            "restorable": []
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();

        // 2. agentFileApply -> agentFileExport -> skill-choices
        let accept_ids: Vec<String> = plan_json["changes"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|c| c["id"].as_str().map(ToString::to_string))
            .collect();
        let apply_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agent-file/apply")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "agentId": "analyst-1",
                            "file": sample_file,
                            "accept": accept_ids,
                            "fresh": true
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let apply_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(apply_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(apply_json["ok"], true);
        assert_eq!(apply_json["card"]["name"], "Research Analyst");

        let exp_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agent-file/export")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "agentId": "analyst-1", "parts": ["configs", "memories", "skills"] }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let exp_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(exp_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(exp_json["ok"], true);
        assert!(exp_json["json"].as_str().unwrap().contains("Research Analyst"));

        // 3. template save + list + delete
        let save_tpl = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/templates/pro/save")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": "My Custom Template",
                            "description": "Saved from web",
                            "file": sample_file,
                            "accepted": ["configs"]
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let save_tpl_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(save_tpl.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(save_tpl_json["ok"], true);
        let tpl_id = save_tpl_json["id"].as_str().unwrap().to_string();

        let del_tpl = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("DELETE")
                    .uri(format!("/api/v1/templates/pro/{tpl_id}"))
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let del_tpl_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(del_tpl.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(del_tpl_json["ok"], true);

        // 4. capabilitiesInstalled includes tools; agents/settings updates config
        let cap_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/catalog/capabilities/installed")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"cwds":[],"agentIds":[]}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let cap_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(cap_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert!(cap_json["tools"].is_array());

        let set_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agents/settings")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentId":"analyst-1","kind":"codexMemory","value":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let set_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(set_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert!(set_json["agentCodexMemoryOn"].as_array().unwrap().iter().any(|x| x == "analyst-1"));

        // 5. fs/upload + fs/raw (and 403 outside allowed roots) + share/inspect
        let up_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/fs/upload")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"name":"note.txt","base64":"SGVsbG8gd29ybGQ="}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let up_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(up_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(up_json["ok"], true);
        let uploaded_path = up_json["path"].as_str().unwrap().to_string();

        // Large attachment (> 2 MB default Axum limit, e.g. photo upload) succeeds via /api/v1/fs/upload.
        let large_bytes = vec![0xABu8; 2_500_000];
        let large_b64 =
            base64::Engine::encode(&base64::engine::general_purpose::STANDARD, &large_bytes);
        let large_body = serde_json::json!({
            "name": "photo.jpg",
            "base64": large_b64,
            "scope": "attachments"
        })
        .to_string();
        let large_up_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/fs/upload")
                    .header("content-type", "application/json")
                    .body(Body::from(large_body))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(large_up_res.status(), StatusCode::OK);
        let large_up_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(large_up_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(large_up_json["ok"], true);
        assert_eq!(large_up_json["bytes"], 2_500_000);

        let raw_ok = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(format!("/api/v1/fs/raw?path={uploaded_path}"))
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(raw_ok.status(), StatusCode::OK);
        let raw_bytes = axum::body::to_bytes(raw_ok.into_body(), usize::MAX).await.unwrap();
        assert_eq!(raw_bytes.as_ref(), b"Hello world");

        let raw_forbidden = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/fs/raw?path=/etc/hosts")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(raw_forbidden.status(), StatusCode::FORBIDDEN);

        let inspect_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/share/inspect")
                    .header("content-type", "application/json")
                    .body(Body::from(serde_json::json!({ "paths": [uploaded_path] }).to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        let inspect_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(inspect_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(inspect_json[0]["ok"], true);
        assert_eq!(inspect_json[0]["size"], 11);

        // 6. kg/upload + integrations/activity + wake + screen-lines + usage/limits
        let kg_up = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/kg/upload")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"fileName":"brief.md","text":"Quantum caching design notes."}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let kg_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(kg_up.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(kg_json["ok"], true);

        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/integrations/save")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"record":{"id":"crm","label":"CRM","baseUrl":"https://example.com","authType":"bearer"},"secret":"tok"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let act_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/integrations/activity").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let act_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(act_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert!(!act_json.as_array().unwrap().is_empty());

        let limits_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/usage/limits").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let limits_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(limits_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(limits_json["engines"].as_array().unwrap().len(), 5);
        assert!(limits_json["engines"][0]["windows"].is_array());
        assert_eq!(limits_json["engines"][0]["engine"], "claude");

        let lines_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/pty/screen-lines")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"ptyId":"none","lines":10}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let lines_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(lines_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(lines_json["ok"], true);

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn hive_bootstrap_hooks_temp_comms_and_wake_work() {
        let dir = std::env::temp_dir().join(format!("md-hive-e2e-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&dir).unwrap();
        let state = test_state(&dir);
        state
            .config
            .lock()
            .unwrap()
            .update(serde_json::json!({
                "harnessHome": dir.to_string_lossy().into_owned(),
                "onboardingComplete": true
            }))
            .unwrap();
        let app = build_router(state.clone());
        let mut rx = state.events_tx.subscribe();

        // 1. Spawning Michael bootstraps COMMANDS.md, fleet.json, agent dirs, memory.md, and returns seedPrompt
        let spawn_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/pty/spawn")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "id": "pty-god",
                            "cwd": dir.to_string_lossy().into_owned(),
                            "command": "/bin/sh",
                            "args": ["-c", "echo ready; cat >/dev/null"],
                            "provider": "opencode",
                            "resume": true,
                            "hive": { "id": "god", "name": "Michael", "provider": "opencode", "isGod": true }
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let spawn_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(spawn_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(spawn_json["ok"], true);
        assert_eq!(spawn_json["resumed"], false);
        let seed = spawn_json["seedPrompt"].as_str().unwrap();
        assert!(seed.contains("COMMANDS.md"));
        assert!(seed.contains("spawn-requests"));

        let hive_root = dir.join("hive");
        assert!(hive_root.join("COMMANDS.md").is_file());
        assert!(hive_root.join("fleet.json").is_file());
        assert!(hive_root.join("agents/god/inbox").is_dir());
        assert!(hive_root.join("agents/god/outbox").is_dir());
        assert!(hive_root.join("agents/god/memory.md").is_file());

        // 2. hive/send emits hive:enqueue for non-human recipients & Stop hook blocks while inbox non-empty
        let send_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/send")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"from":"human","msg":{"to":"god","act":"propose","subject":"Board update","body":"Add Q4 plan"}}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let send_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(send_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(send_json["ok"], true);

        let mut saw_enqueue = false;
        let mut saw_from_inbox = false;
        while let Ok(ev) = rx.try_recv() {
            if ev.channel == "hive:enqueue" && ev.payload["targetId"] == "god" {
                saw_enqueue = true;
                saw_from_inbox = ev.payload["fromInbox"] == true;
            }
        }
        assert!(saw_enqueue, "hive_send should emit hive:enqueue to wake god");
        assert!(saw_from_inbox, "hive_send enqueue should carry fromInbox: true");

        let hook_stop = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"hook_event_name":"Stop"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let hook_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(hook_stop.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert!(
            hook_json.get("decision").is_none(),
            "opencode Stop hook should never return blocking decision (avoids UI idle deadlock): {hook_json}"
        );

        // 2b. wake-text returns structured wake -> pty_submit + Stop auto-files inbox to inbox/.done
        let wake_text_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/hive/wake-text/god")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let wake_text_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(wake_text_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        let wake_str = wake_text_json.as_str().expect("wake-text should return string");
        assert!(wake_str.contains("You have new hive inbox message(s): 1, printed below."));
        assert!(wake_str.contains("These messages are filed for you when your turn ends:"));

        let submit_stuck = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/pty/submit")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "ptyId": "pty-god",
                            "agentId": "god",
                            "provider": "opencode",
                            "text": wake_str,
                            "source": "queue"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let stuck_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(submit_stuck.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(stuck_json["ok"], true);
        assert_eq!(stuck_json["sent"], false);
        assert_eq!(stuck_json["result"]["outcome"], "stuck");

        // Now deliver with a simulated UserPromptSubmit hook triggered on `pty:began`
        let app_hook = app.clone();
        let wake_for_hook = wake_str.to_string();
        let mut began_rx = state.events_tx.subscribe();
        tokio::spawn(async move {
            while let Ok(ev) = began_rx.recv().await {
                if ev.channel == "pty:began" {
                    let _ = app_hook
                        .oneshot(
                            Request::builder()
                                .method("POST")
                                .uri("/hook/god")
                                .header("authorization", "Bearer test-hook-token")
                                .header("content-type", "application/json")
                                .body(Body::from(
                                    serde_json::json!({
                                        "hook_event_name": "UserPromptSubmit",
                                        "prompt": wake_for_hook
                                    })
                                    .to_string(),
                                ))
                                .unwrap(),
                        )
                        .await;
                    break;
                }
            }
        });

        let submit_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/pty/submit")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "ptyId": "pty-god",
                            "agentId": "god",
                            "provider": "opencode",
                            "text": wake_str,
                            "source": "queue"
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let submit_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(submit_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(submit_json["ok"], true);
        assert_eq!(submit_json["sent"], true);
        assert_eq!(submit_json["result"]["outcome"], "submitted");
        assert_eq!(submit_json["result"]["proof"], "hook");

        let hook_stop_after = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"hook_event_name":"Stop"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let hook_after_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(hook_stop_after.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(
            hook_after_json.get("decision").is_none(),
            "Stop should not block after WakeFiling files the inbox message: {hook_after_json}"
        );
        assert!(state.hive.lock().unwrap().inbox("god").is_empty());
        assert!(hive_root.join("agents/god/inbox/.done").is_dir());

        // 3. Temp spawn request spawns worker, routes outbox back to boss inbox, and handles exit pruning
        let req_dir = hive_root.join("spawn-requests");
        std::fs::create_dir_all(&req_dir).unwrap();
        std::fs::write(
            req_dir.join("test-worker.json"),
            serde_json::json!({
                "name": "Temp Analyst",
                "objective": "Write report and reply",
                "cwd": dir.to_string_lossy().into_owned(),
                "command": "/bin/sh -c true",
                "provider": "opencode"
            })
            .to_string(),
        )
        .unwrap();
        routes_hive::process_spawn_requests(&state);
        assert!(hive_root.join("agents/worker-test-worker/outbox").is_dir());
        let worker_inbox = state.hive.lock().unwrap().inbox("worker-test-worker");
        assert!(worker_inbox.iter().any(|message| {
            message["body"].as_str().is_some_and(|body| {
                body.contains("Write report and reply")
                    && body.contains("`\"$MD_BROWSER_CLI\" browse help`")
            })
        }));

        // Write a message from temp's outbox -> drain_outboxes -> arrives in god's inbox
        let out_file = hive_root.join("agents/worker-test-worker/outbox/done-1.json");
        std::fs::write(
            &out_file,
            r#"{"to":"god","act":"done","subject":"Finished","body":"Report saved"}"#,
        )
        .unwrap();
        let routed = state.hive.lock().unwrap().drain_outboxes();
        assert_eq!(routed.len(), 1);
        assert_eq!(routed[0]["from"], "worker-test-worker");
        assert!(state
            .hive
            .lock()
            .unwrap()
            .inbox("god")
            .iter()
            .any(|m| m["from"] == "worker-test-worker" && m["act"] == "done"));

        // Wait briefly for `/bin/sh -c exit 0` to exit then prune
        tokio::time::sleep(std::time::Duration::from_millis(200)).await;
        routes_hive::prune_exited_workers(&state);
        let hist_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/workers/history").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let hist_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(hist_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert!(hist_json
            .as_array()
            .unwrap()
            .iter()
            .any(|r| r["workerId"] == "worker-test-worker"));

        // Archived/ended temp worker cannot be resurrected via hive_wake
        let wake_arch = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/wake")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentId":"worker-test-worker"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let wake_arch_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(wake_arch.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(wake_arch_json["ok"], false);
        assert_eq!(wake_arch_json["skipped"], "archived");

        // Projects list discovers hive/projects/* subfolders
        std::fs::create_dir_all(hive_root.join("projects/acme-demo")).unwrap();
        let proj_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/projects/list").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let proj_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(proj_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(proj_json["projects"]
            .as_array()
            .unwrap()
            .iter()
            .any(|p| p["name"] == "acme-demo" && p["local"]["path"].is_string()));

        // Hook updates registry status (`working` on PreToolUse -> `idle` on Stop)
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"hook_event_name":"PreToolUse","tool_name":"bash"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(state.hive.lock().unwrap().registry()["agents"]["god"]["status"], "working");
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"hook_event_name":"Stop"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(state.hive.lock().unwrap().registry()["agents"]["god"]["status"], "idle");

        // /api/v1/config always merges default contextTrigger rules so auto-compact fires without manual setup
        let cfg_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/config").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let cfg_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(cfg_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(cfg_json["contextTrigger"]["compact"]["enabled"], true);
        assert_eq!(cfg_json["contextTrigger"]["compact"]["minContextPct"], 50);

        let _ = state.pty.kill("pty-god");
        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn autonomy_delivery_breaker_tools_and_info_work() {
        let dir = std::env::temp_dir().join(format!("md-autonomy-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&dir).unwrap();
        let state = test_state(&dir);
        let app = build_router(state.clone());

        // 1. /api/v1/info exposes host platform and arch
        let info_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/info").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let info_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(info_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(info_json["platform"], md_core::host_node_platform());
        assert_eq!(info_json["arch"], md_core::host_node_arch());

        // 2. /api/v1/tools/status returns prerequisite, memory, and engine rows
        let tools_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/tools/status").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let tools_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(tools_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        let tools_arr = tools_json.as_array().unwrap();
        assert!(tools_arr.iter().any(|t| t["id"] == "uv" && t["kind"] == "prerequisite"));
        assert!(tools_arr.iter().any(|t| t["id"] == "mempalace" && t["kind"] == "memory"));
        assert!(tools_arr.iter().any(|t| t["id"] == "engine:claude" && t["kind"] == "engine"));

        // 3. control/auto-delivery persists autoDeliveryPausedAgents and toggles delivery control
        let ad_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/control/auto-delivery")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentId":"god","on":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let ad_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(ad_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(ad_json["ok"], true);
        assert_eq!(ad_json["snapshot"]["autoDeliveryPaused"], true);
        assert_eq!(
            state.config.lock().unwrap().read().extra["autoDeliveryPausedAgents"]["god"],
            true
        );

        // 4. orchestratorMaySpawn=false keeps spawn-requests paused, maxConcurrentWorkers=2 reflects on /api/v1/workers
        app.clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "harnessHome": dir.to_string_lossy().into_owned(),
                            "orchestratorMaySpawn": false,
                            "maxConcurrentWorkers": 2,
                            "circuitBreaker": { "enabled": true, "hardStop": true, "repeatedToolLimit": 4 }
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert!(state.breaker.lock().unwrap().config().hard_stop);
        let workers_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/workers").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let workers_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(workers_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(workers_json["maxWorkers"], 2);

        let hive_root = dir.join("hive");
        std::fs::create_dir_all(hive_root.join("spawn-requests")).unwrap();
        std::fs::write(
            hive_root.join("spawn-requests/blocked-temp.json"),
            serde_json::json!({
                "objective": "Hold until enabled",
                "cwd": hive_root.join("projects/demo").to_string_lossy().into_owned(),
                "command": "/bin/sh -c true"
            })
            .to_string(),
        )
        .unwrap();
        routes_hive::process_spawn_requests(&state);
        assert!(hive_root.join("spawn-requests/blocked-temp.json").is_file());

        // Turn orchestratorMaySpawn back on -> spawns & creates hive/projects/demo
        app.clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"orchestratorMaySpawn":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        routes_hive::process_spawn_requests(&state);
        assert!(hive_root.join("spawn-requests/.done/blocked-temp.json").is_file());
        assert!(hive_root.join("projects/demo").is_dir());
        assert!(hive_root.join("PROTOCOL.md").is_file());
        assert!(hive_root.join("memory-index.md").is_file());

        // 5. /api/v1/pty/{id}/sleep-screen returns "" for live PTY
        let _ = state.pty.spawn(md_pty::manager::SpawnOptions {
            id: "pty-live-test".to_string(),
            cwd: dir.to_string_lossy().into_owned(),
            command: "/bin/sh".to_string(),
            args: vec!["-c".to_string(), "sleep 1".to_string()],
            cols: None,
            rows: None,
            env: std::collections::HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        let ss_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/pty/pty-live-test/sleep-screen")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let ss_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(ss_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(ss_json["screen"], "");
        let _ = state.pty.kill("pty-live-test");

        // 6. workspaces/ensure creates dirs under harnessHome & opencode plugin/permissions get injected
        let ws_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/workspaces/ensure")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"path":"Projects"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let ws_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(ws_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(ws_json["ok"], true);
        assert!(dir.join("Projects").is_dir());

        let mut oc_opts = md_pty::manager::SpawnOptions {
            id: "pty-god".to_string(),
            cwd: dir.join("Projects").to_string_lossy().into_owned(),
            command: "opencode".to_string(),
            args: vec!["--auto".to_string(), "--standalone".to_string()],
            cols: None,
            rows: None,
            env: std::collections::HashMap::new(),
            shell_script: None,
            provider: Some("opencode".to_string()),
            resume: None,
            hive: None,
        };
        let _ = crate::hive_bootstrap::prepare_agent_spawn(
            &state,
            &mut oc_opts,
            "god",
            "Michael",
            "opencode",
            true,
            None,
        );
        let oc_cfg: serde_json::Value = serde_json::from_str(
            oc_opts
                .env
                .get("OPENCODE_CONFIG_CONTENT")
                .expect("OPENCODE_CONFIG_CONTENT should be set"),
        )
        .unwrap();
        assert_eq!(oc_cfg["permission"]["question"], "deny");
        assert_eq!(oc_cfg["permission"]["*"], "allow");
        let oc_cli_cfg: serde_json::Value = serde_json::from_str(
            oc_opts
                .env
                .get("OPENCODE_CLI_CONFIG_CONTENT")
                .expect("OPENCODE_CLI_CONFIG_CONTENT should be set"),
        )
        .unwrap();
        assert_eq!(oc_cli_cfg["tabs"]["mode"], "off");
        assert_eq!(oc_cli_cfg["tabs"]["enabled"], false);
        assert!(hive_root.join("agents/god/hive-plugin/package.json").is_file());
        assert!(hive_root.join("agents/god/hive-plugin/index.mjs").is_file());
        assert_eq!(oc_opts.args, ["--auto", "--mini"]);

        // 7. context-trigger defaults + webhook inbound auto-dispatch into god inbox
        let ct_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/context-trigger").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let ct_json: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(ct_res.into_body(), usize::MAX).await.unwrap())
                .unwrap();
        assert_eq!(ct_json["compact"]["enabled"], true);

        let _ = state
            .webhooks
            .lock()
            .unwrap()
            .upsert_endpoint(md_integrations::webhooks::WebhookEndpointInput {
                id: "ci-hook".to_string(),
                name: "CI".to_string(),
                secret: "topsecret".to_string(),
                mode: md_integrations::webhooks::TriggerMode::AutoDispatch,
                extra: Default::default(),
            });
        let wh_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/webhooks/ci-hook")
                    .header("content-type", "application/json")
                    .header("x-md-webhook-secret", "topsecret")
                    .body(Body::from(r#"{"message":"Deploy completed","title":"Build #42","from":"CI"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(wh_res.status(), StatusCode::OK);
        assert!(state
            .hive
            .lock()
            .unwrap()
            .inbox("god")
            .iter()
            .any(|m| m["from"] == "webhook" && m["body"].as_str().unwrap_or("").contains("Deploy completed")));

        // 8. Calling /api/v1/hive/wake on a live PTY while WS listener is subscribed must NOT emit `hive:enqueue` loop
        let mut wake_rx = state.events_tx.subscribe();
        let _ = state.pty.spawn(md_pty::manager::SpawnOptions {
            id: "pty-god".to_string(),
            cwd: dir.to_string_lossy().into_owned(),
            command: "/bin/sh".to_string(),
            args: vec!["-c".to_string(), "sleep 1".to_string()],
            cols: None,
            rows: None,
            env: std::collections::HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        let wake_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/wake")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"agentId":"god"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(wake_res.status(), StatusCode::OK);
        while let Ok(ev) = wake_rx.try_recv() {
            assert_ne!(
                ev.channel, "hive:enqueue",
                "hive_wake must never re-emit hive:enqueue back into the UI queue on live PTYs"
            );
        }
        let _ = state.pty.kill("pty-god");

        // 9. /api/v1/hive/ended-agents returns exited non-worker agents and omits live ones
        state.ended_agents.lock().unwrap().insert(
            "analyst-1".to_string(),
            state::EndedAgentRecord {
                agent_id: "analyst-1".to_string(),
                exit_code: 0,
                signal: None,
                print_mode: false,
                at: 12345,
            },
        );
        let ended_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/hive/ended-agents")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let ended_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(ended_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(ended_json
            .as_array()
            .unwrap()
            .iter()
            .any(|e| e["agentId"] == "analyst-1"));

        // 10. switch-clear-gate holds when a subagent tool call is open and releases on PostToolUse
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"hook_event_name":"PreToolUse","tool_name":"Agent","tool_use_id":"sub-1"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let gate_hold = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/hive/switch-clear-gate/god")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let gate_hold_val: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(gate_hold.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(gate_hold_val, "hold");

        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"hook_event_name":"PostToolUse","tool_name":"Agent","tool_use_id":"sub-1"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let gate_go = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/hive/switch-clear-gate/god")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let gate_go_val: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(gate_go.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(gate_go_val, "go");

        // 11. codex-size-clear-text returns null for non-codex or under-threshold codex agents
        let size_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/hive/codex-size-clear-text/god")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let size_val: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(size_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(size_val.is_null());

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn projects_worktrees_and_asked_compact_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-parity-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home_dir = dir.join("home");
        let state = test_state(&dir);
        let app = build_router(state.clone());

        let cfg_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "harnessHome": home_dir.to_string_lossy(),
                            "orchestratorMaySpawn": true
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(cfg_res.status(), StatusCode::OK);

        // Spawn request without `cwd` defaults to `<hive>/projects/<worker_id>`, initializes git repo + commit,
        // adds `/projects/` to `hive/.gitignore`, and creates an isolated git worktree under `<home>/worktrees/`.
        let sr_dir = home_dir.join("hive/spawn-requests");
        std::fs::create_dir_all(&sr_dir).unwrap();
        std::fs::write(
            sr_dir.join("anvil-research.json"),
            serde_json::json!({
                "name": "Anvil Research",
                "objective": "Verify isolated worktree spawn",
                "command": "/bin/sh -c true"
            })
            .to_string(),
        )
        .unwrap();
        routes_hive::process_spawn_requests(&state);

        assert!(sr_dir.join(".done/anvil-research.json").is_file());
        let default_proj = home_dir.join("hive/projects/worker-anvil-research");
        assert!(default_proj.join(".git").exists());
        assert!(md_git::is_repo_sync(&default_proj));
        let expected_wt = home_dir.join("worktrees/worker-anvil-research");
        assert!(expected_wt.is_dir());
        assert!(md_git::is_repo_sync(&expected_wt));
        for (path, can_measure) in [(&expected_wt, true), (&default_proj, false)] {
            let response = app
                .clone()
                .oneshot(
                    Request::builder()
                        .method("POST")
                        .uri("/api/v1/worktrees/size")
                        .header("content-type", "application/json")
                        .body(Body::from(serde_json::json!({ "path": path }).to_string()))
                        .unwrap(),
                )
                .await
                .unwrap();
            let body = axum::body::to_bytes(response.into_body(), usize::MAX).await.unwrap();
            let bytes: Option<u64> = serde_json::from_slice(&body).unwrap();
            assert_eq!(bytes.is_some(), can_measure);
        }
        let hive_gi = std::fs::read_to_string(home_dir.join("hive/.gitignore")).unwrap();
        assert!(hive_gi.contains("/projects/"));

        // `/api/v1/projects/list` includes `local.git: true`
        let proj_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/projects/list").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let proj_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(proj_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(proj_json["projects"]
            .as_array()
            .unwrap()
            .iter()
            .any(|p| p["name"] == "worker-anvil-research" && p["local"]["git"] == true));

        // workspaces/ensure inside `<hive>/projects/<name>` also initializes its git repo
        let launcher_proj = home_dir.join("hive/projects/launcher-proj");
        let ens_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/workspaces/ensure")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "path": launcher_proj.to_string_lossy() }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(ens_res.status(), StatusCode::OK);
        assert!(md_git::is_repo_sync(&launcher_proj));

        // compact-requests enforces AskedCompact: accepts live registered agent, rejects second within cooldown,
        // and clears waiting list once `/compact` goes through `note_agent_prompt_submitted`.
        state.sync_hive_home();
        state
            .hive
            .lock()
            .unwrap()
            .register_worker(
                "god",
                serde_json::json!({
                    "id": "god",
                    "name": "Michael",
                    "provider": "opencode",
                    "isGod": true,
                    "archived": false
                })
                .as_object()
                .unwrap()
                .clone(),
            )
            .unwrap();
        let _ = state.pty.spawn(md_pty::manager::SpawnOptions {
            id: "pty-god".into(),
            cwd: home_dir.to_string_lossy().into_owned(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "sleep 2".into()],
            cols: Some(80),
            rows: Some(24),
            env: Default::default(),
            shell_script: None,
            provider: Some("opencode".into()),
            resume: None,
            hive: None,
        });

        let cr_dir = home_dir.join("hive/compact-requests");
        std::fs::create_dir_all(&cr_dir).unwrap();
        std::fs::write(
            cr_dir.join("ask1.json"),
            r#"{"agent":"god","reason":"high ctx"}"#,
        )
        .unwrap();
        routes_hive::run_compact_and_clear_requests(&state);
        assert!(cr_dir.join(".done/ask1.json").is_file());
        assert_eq!(state.asked_compact.lock().unwrap().waiting(), vec!["god".to_string()]);

        // Duplicate while waiting -> moved to .failed
        std::fs::write(
            cr_dir.join("ask2.json"),
            r#"{"agent":"god","reason":"dup"}"#,
        )
        .unwrap();
        routes_hive::run_compact_and_clear_requests(&state);
        assert!(cr_dir.join(".failed/ask2.json").is_file());

        // Delivering `/compact` clears AskedCompact waiting state
        routes_hive::note_agent_prompt_submitted(
            &state,
            "god",
            "/compact",
            "submitted",
            10,
            false,
            Some("opencode"),
        );
        assert!(state.asked_compact.lock().unwrap().waiting().is_empty());

        // Gemini & Pi isolated hook injection + event normalization (`BeforeAgent`/`AfterAgent`)
        let mut gemini_opts = md_pty::manager::SpawnOptions {
            id: "pty-gem-1".into(),
            cwd: home_dir.to_string_lossy().into_owned(),
            command: "gemini".into(),
            args: vec![],
            cols: None,
            rows: None,
            env: Default::default(),
            shell_script: None,
            provider: Some("gemini".into()),
            resume: None,
            hive: None,
        };
        crate::hive_bootstrap::prepare_agent_spawn(
            &state,
            &mut gemini_opts,
            "gem1",
            "Gemini",
            "gemini",
            false,
            None,
        ).unwrap();
        assert!(gemini_opts.env.contains_key("GEMINI_CLI_SYSTEM_SETTINGS_PATH"));
        assert!(home_dir
            .join("hive/agents/gem1/.gemini-hive/system-settings.json")
            .is_file());

        let mut pi_opts = gemini_opts.clone();
        pi_opts.id = "pty-pi-1".into();
        pi_opts.provider = Some("pi".into());
        crate::hive_bootstrap::prepare_agent_spawn(
            &state,
            &mut pi_opts,
            "pi1",
            "Pi",
            "pi",
            false,
            None,
        ).unwrap();
        assert!(pi_opts.env.contains_key("PI_CODING_AGENT_DIR"));
        assert!(home_dir
            .join("hive/agents/pi1/.pi-agent/extensions/hive-bridge.js")
            .is_file());

        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/hook/god")
                    .header("authorization", "Bearer test-hook-token")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"hook_event_name":"BeforeAgent","prompt":"ship gemini fix"}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(
            state.hive.lock().unwrap().registry()["agents"]["god"]["status"],
            "working"
        );
        assert!(state
            .hooks
            .proof
            .lock()
            .unwrap()
            .prompt_seen("god", 0, "shipgeminifix"));

        // Durable hire-requests flow: respects orchestratorMayAddLasting + hireRunnerReady + creates project repo + files .done
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"orchestratorMayAddLasting":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/hire-runner-ready")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let mut hire_rx = state.events_tx.subscribe();
        let hr_dir = home_dir.join("hive/hire-requests");
        std::fs::create_dir_all(&hr_dir).unwrap();
        std::fs::write(
            hr_dir.join("add-designer.json"),
            r#"{"name":"Designer","configs":{"role":"Visual designer","provider":"opencode"}}"#,
        )
        .unwrap();
        routes_hive::process_hire_requests(&state);
        assert!(hr_dir.join(".inflight-add-designer.json").is_file());
        assert!(md_git::is_repo_sync(&home_dir.join("hive/projects/designer")));
        let mut saw_hire_ev = false;
        while let Ok(ev) = hire_rx.try_recv() {
            if ev.channel == "hire:request" && ev.payload["agentId"] == "designer" {
                saw_hire_ev = true;
            }
        }
        assert!(saw_hire_ev);

        let hd_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/hire-done")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"reqId":"add-designer","answer":{"ok":true,"provider":"opencode"}}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(hd_res.status(), StatusCode::OK);
        assert!(hr_dir.join(".done/add-designer.json").is_file());
        assert!(state
            .hive
            .lock()
            .unwrap()
            .inbox("god")
            .iter()
            .any(|m| m["subject"].as_str().unwrap_or("").contains("Designer")));

        // Flat `munder-difflin/hire@1` hire request maps `description` -> `card.role` and top-level fields.
        let mut flat_rx = state.events_tx.subscribe();
        std::fs::write(
            hr_dir.join("add-researcher.json"),
            r#"{"spec":"munder-difflin/hire@1","name":"Researcher","description":"Market analyst","goal":"Cite every claim","provider":"opencode","character":"oscar","accent":"peach","isolate":false}"#,
        )
        .unwrap();
        routes_hive::process_hire_requests(&state);
        let mut flat_card: Option<serde_json::Value> = None;
        while let Ok(ev) = flat_rx.try_recv() {
            if ev.channel == "hire:request" && ev.payload["agentId"] == "researcher" {
                flat_card = Some(ev.payload["card"].clone());
            }
        }
        let flat_card = flat_card.expect("flat hire:request emitted");
        assert_eq!(flat_card["role"], "Market analyst");
        assert_eq!(flat_card["goal"], "Cite every claim");
        assert_eq!(flat_card["provider"], "opencode");
        assert_eq!(flat_card["character"], "oscar");
        assert_eq!(flat_card["accent"], "peach");
        assert_eq!(flat_card["isolate"], false);

        let _ = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/hive/hire-done")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        r#"{"reqId":"add-researcher","answer":{"ok":true,"provider":"opencode"}}"#,
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert!(hr_dir.join(".done/add-researcher.json").is_file());

        let _ = state.pty.kill("pty-god");
        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn reset_all_kills_ptys_and_clears_state() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-reset-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home_dir = dir.join("home");
        std::fs::create_dir_all(&home_dir).unwrap();
        let state = test_state(&dir);
        let app = build_router(state.clone());

        // 1. Configure harnessHome + save roster + record hook/compact state + spawn pty-god.
        let cfg_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "harnessHome": home_dir.to_string_lossy(),
                            "onboardingComplete": true
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(cfg_res.status(), StatusCode::OK);

        let roster_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PUT")
                    .uri("/api/v1/roster")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "agents": [{ "id": "god", "name": "Michael", "ptyId": "pty-god", "status": "idle" }],
                            "archived": [],
                            "restorable": []
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(roster_res.status(), StatusCode::OK);

        state.hooks.handle_hook(
            "god",
            &serde_json::json!({ "hook_event_name": "SessionStart", "session_id": "sess-1", "model": "opus" }),
            None,
            None,
            None,
            None,
        );
        state.asked_compact.lock().unwrap().ask("god", 100);
        state
            .hire_runner_ready
            .store(true, std::sync::atomic::Ordering::Relaxed);

        let spawn_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/pty/spawn")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "id": "pty-god",
                            "cwd": home_dir.to_string_lossy(),
                            "command": "/bin/sh",
                            "args": ["-c", "sleep 30"]
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(spawn_res.status(), StatusCode::OK);
        assert_eq!(state.pty.list().len(), 1);

        // 2. Call POST /api/v1/reset.
        let reset_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/reset")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(reset_res.status(), StatusCode::OK);

        // 3. Assert live PTYs are gone, config.json was wiped, and runtime state was cleared.
        let list_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/pty/list").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let list_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(list_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(list_json, serde_json::json!([]));

        let cfg_after_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/config").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let cfg_after: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(cfg_after_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(cfg_after["onboardingComplete"], false);
        assert!(cfg_after["harnessHome"].is_null());

        let roster_after_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/roster").body(Body::empty()).unwrap())
            .await
            .unwrap();
        let roster_after: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(roster_after_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(roster_after.is_null());
        assert!(state.hooks.session_by_id.lock().unwrap().is_empty());
        assert!(state.hooks.model_by_id.lock().unwrap().is_empty());
        assert!(state.asked_compact.lock().unwrap().waiting().is_empty());
        assert!(!state
            .hire_runner_ready
            .load(std::sync::atomic::Ordering::Relaxed));

        // 4. Re-spawning `pty-god` after reset succeeds immediately (not blocked by stale pty-god).
        let spawn2_res = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/pty/spawn")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "id": "pty-god",
                            "cwd": home_dir.to_string_lossy(),
                            "command": "/bin/sh",
                            "args": ["-c", "sleep 30"]
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(spawn2_res.status(), StatusCode::OK);
        let spawn2_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(spawn2_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(spawn2_json["ok"], true);

        state.pty.kill_all();
        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn worker_release_cleans_worktree_logs_unread_mail_and_seeds_artifacts() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-rel-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home_dir = dir.join("HarnessReleaseTest");
        std::fs::create_dir_all(&home_dir).unwrap();
        let state = test_state(&dir);
        let app = build_router(state.clone());

        let cfg_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "harnessHome": home_dir.to_string_lossy(),
                            "orchestratorMaySpawn": true
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(cfg_res.status(), StatusCode::OK);
        let cfg_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(cfg_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(cfg_json["orchestratorMayAddLasting"], true);
        assert_eq!(cfg_json["maxConcurrentWorkers"], 4);

        // Spawn temp into a project folder under hive/projects/acme
        let sr_dir = home_dir.join("hive/spawn-requests");
        std::fs::create_dir_all(&sr_dir).unwrap();
        std::fs::write(
            sr_dir.join("poster-task.json"),
            serde_json::json!({
                "name": "Poster Temp",
                "objective": "Very long objective text that should stay out of registry role",
                "provider": "opencode",
                "command": "/bin/sh -c 'sleep 30'"
            })
            .to_string(),
        )
        .unwrap();
        routes_hive::process_spawn_requests(&state);

        // Verify role is "temp", startedAt is recorded, identity.md / handoff.md / tui.json / hive/bin exist.
        let reg = state.hive.lock().unwrap().registry();
        assert_eq!(reg["agents"]["worker-poster-task"]["role"], "temp");
        assert!(reg["agents"]["worker-poster-task"]["startedAt"].is_u64());
        assert!(home_dir.join("hive/agents/worker-poster-task/identity.md").is_file());
        assert!(home_dir.join("hive/agents/worker-poster-task/handoff.md").is_file());
        assert!(home_dir.join("hive/agents/worker-poster-task/.opencode/tui.json").is_file());
        assert!(home_dir.join("hive/bin/md-models").is_file());
        assert!(home_dir.join("hive/bin/md-limits").is_file());
        let wt_dir = home_dir.join("worktrees/worker-poster-task");
        assert!(wt_dir.is_dir());

        // Add an extra unread message to worker's inbox so release triggers `[worker released — mail filed unread]`
        let _ = state.hive.lock().unwrap().send_message(
            serde_json::json!({
                "to": "worker-poster-task",
                "act": "request",
                "subject": "QA defect",
                "body": "Fix glyph",
            }),
            "god",
        );

        // Worker writes a file in its worktree and signals done via outbox.
        std::fs::write(wt_dir.join("poster.txt"), "done").unwrap();
        let outbox = home_dir.join("hive/agents/worker-poster-task/outbox");
        std::fs::write(
            outbox.join("done.json"),
            r#"{"to":"god","act":"done","subject":"Poster complete","body":"All done"}"#,
        )
        .unwrap();
        routes_hive::process_outboxes_tick(&state);

        // Worktree directory is cleaned up after release, while commit remains in main repo branch,
        // unread mail was settled, and god received `[worker released — mail filed unread]`.
        assert!(!wt_dir.exists());
        let proj_dir = home_dir.join("hive/projects/worker-poster-task");
        let log_raw = std::fs::read_to_string(home_dir.join("hive/log.jsonl")).unwrap();
        assert!(log_raw.contains("\"kind\":\"inbox-settled\""));
        assert!(log_raw.contains("\"kind\":\"archive\""));
        assert!(md_git::is_repo_sync(&proj_dir));
        let god_inbox = state.hive.lock().unwrap().inbox("god");
        assert!(god_inbox.iter().any(|m| {
            m["from"] == "temps"
                && m["subject"]
                    .as_str()
                    .unwrap_or("")
                    .contains("[worker released — mail filed unread] worker-poster-task")
        }));

        state.pty.kill_all();
        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn damaged_backup_keeps_live_workspace_and_database() {
        use std::fs;

        let root = std::env::temp_dir().join(format!("md-damaged-backup-{}", uuid::Uuid::new_v4()));
        let data = root.join("data");
        let home = root.join("workspace");
        let stage = root.join("archive");
        fs::create_dir_all(data.join("backups")).unwrap();
        fs::create_dir_all(&home).unwrap();
        fs::create_dir_all(stage.join("data")).unwrap();
        fs::create_dir_all(stage.join("home")).unwrap();
        fs::write(home.join("project.txt"), "current project").unwrap();
        fs::write(stage.join("home/project.txt"), "old project").unwrap();
        fs::write(stage.join("data/harness.db"), b"damaged database").unwrap();
        fs::write(
            stage.join("manifest.json"),
            serde_json::json!({
                "version": 1, "app": "duman-office", "createdAt": "", "createdAtMs": 0,
                "items": ["home/project.txt", "data/harness.db"],
            })
            .to_string(),
        )
        .unwrap();

        let name = "damaged.tar.gz";
        let tar = std::process::Command::new("tar")
            .arg("-czf")
            .arg(data.join("backups").join(name))
            .arg("-C")
            .arg(&stage)
            .args(["manifest.json", "data", "home"])
            .status()
            .unwrap();
        assert!(tar.success());
        let state = test_state(&data);
        *state.db.lock().unwrap() = PersistStore::open(data.join("harness.db")).unwrap();
        state
            .db
            .lock()
            .unwrap()
            .set_kv("keep", &serde_json::json!(true))
            .unwrap();

        let res = build_router(state.clone())
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/restore")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": name, "targetHome": home, "cleanDirty": true,
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let reply: serde_json::Value =
            serde_json::from_slice(&axum::body::to_bytes(res.into_body(), 8192).await.unwrap())
                .unwrap();
        assert_eq!(reply["ok"], false, "{reply}");
        assert!(
            reply["error"].as_str().unwrap().contains("SQLite"),
            "{reply}"
        );
        assert_eq!(
            state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst),
            0
        );
        assert_eq!(
            fs::read_to_string(home.join("project.txt")).unwrap(),
            "current project"
        );
        let saved = PersistStore::open(data.join("harness.db")).unwrap();
        assert_eq!(saved.get_kv("keep").unwrap(), Some(serde_json::json!(true)));
        drop(saved);
        drop(state);
        fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn terminal_replay_seeks_by_utf8_bytes_and_rejects_truncated_cursors() {
        let text = "a界b";
        assert_eq!(pty_replay_offset(text, 5, 1), Some(1));
        assert_eq!(pty_replay_offset(text, 5, 2), None);
        assert_eq!(pty_replay_offset(text, 5, 6), None);
        let trimmed = "\x1b[?1049hterminal";
        assert_eq!(pty_replay_offset(trimmed, 50, 41), None);
        assert_eq!(pty_replay_offset(trimmed, 50, 47), Some(trimmed.len() - 3));
    }

    #[tokio::test]
    async fn backup_create_inspect_dirty_restore_and_epoch_guard_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-srv-backup-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let home_dir = dir.join("home");
        std::fs::create_dir_all(home_dir.join("hive/projects/demo")).unwrap();
        std::fs::create_dir_all(home_dir.join("worktrees/temp-wt")).unwrap();
        std::fs::write(home_dir.join("hive/projects/demo/note.txt"), "important project").unwrap();
        std::fs::write(home_dir.join("hive/board.md"), "# Board\nSaved plan\n").unwrap();
        std::fs::write(home_dir.join("hive/log.jsonl"), "{\"kind\":\"noise\"}\n").unwrap();

        let state = test_state(&dir);
        // Real file-backed DB in data_dir so backup/restore exercises SQLite swap.
        *state.db.lock().unwrap() = PersistStore::open(dir.join("harness.db")).unwrap();
        state.db.lock().unwrap().set_kv("k1", &serde_json::json!("v1")).unwrap();
        std::fs::write(dir.join("broker-master.key"), "secret-key").unwrap();
        std::fs::write(dir.join("integration-secrets.json"), "{\"openai\":\"sk-secret\"}").unwrap();
        state
            .config
            .lock()
            .unwrap()
            .update(serde_json::json!({
                "onboardingComplete": true,
                "harnessHome": home_dir.to_string_lossy(),
                "godName": "Altan"
            }))
            .unwrap();
        state.sync_hive_home();
        let app = build_router(state.clone());

        // Spawn a live PTY; create without stopFirst must refuse and request stop.
        let _ = state.pty.spawn(SpawnOptions {
            id: "pty-god".into(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "sleep 30".into()],
            cwd: home_dir.to_string_lossy().into_owned(),
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            provider: Some("opencode".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });

        let refuse_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/create")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"stopFirst":false}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let refuse_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(refuse_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(refuse_json["ok"], false);
        assert_eq!(refuse_json["needsStop"], true);

        // Create backup with stopFirst=true.
        let create_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/create")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"stopFirst":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let create_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(create_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(create_json["ok"], true, "backup create failed: {create_json}");
        let bname = create_json["backup"]["name"].as_str().unwrap().to_string();
        assert!(state.pty.list().is_empty());

        // Verify tar excludes secrets, worktrees, and log.jsonl.
        let archive_path = dir.join("backups").join(&bname);
        let tar_ls = std::process::Command::new("/usr/bin/tar")
            .arg("-tzf")
            .arg(&archive_path)
            .output()
            .unwrap();
        let listing = String::from_utf8_lossy(&tar_ls.stdout);
        assert!(!listing.contains("broker-master.key"));
        assert!(!listing.contains("integration-secrets.json"));
        assert!(!listing.contains("worktrees"));
        assert!(!listing.contains("log.jsonl"));
        assert!(listing.contains("home/hive/projects/demo/note.txt"));

        // Make target folder dirty with leftover file, modify board & DB, test restore guard.
        std::fs::write(home_dir.join("leftover-dirty.txt"), "stale").unwrap();
        std::fs::write(home_dir.join("hive/board.md"), "corrupted").unwrap();
        state.db.lock().unwrap().clear_all().unwrap();

        let dirty_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/restore")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "name": bname, "cleanDirty": false }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let dirty_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(dirty_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(dirty_json["ok"], false);
        assert_eq!(dirty_json["needsClean"], true);

        // Clean restore wipes dirty file, restores board/project/db, preserves secrets, bumps epoch.
        let restore_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/restore")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "name": bname, "cleanDirty": true }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let restore_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(restore_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(restore_json["ok"], true, "restore failed: {restore_json}");
        assert!(!home_dir.join("leftover-dirty.txt").exists());
        assert_eq!(
            std::fs::read_to_string(home_dir.join("hive/board.md")).unwrap(),
            "# Board\nSaved plan\n"
        );
        assert_eq!(
            std::fs::read_to_string(dir.join("broker-master.key")).unwrap(),
            "secret-key"
        );
        assert_eq!(
            state.db.lock().unwrap().get_kv("k1").unwrap(),
            Some(serde_json::json!("v1"))
        );

        // Stale x-md-epoch header on PUT /api/v1/roster is rejected with 409 Conflict.
        let stale_put = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("PUT")
                    .uri("/api/v1/roster")
                    .header("content-type", "application/json")
                    .header("x-md-epoch", "0")
                    .body(Body::from(r#"{"agents":[],"archived":[],"restorable":[]}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(stale_put.status(), StatusCode::CONFLICT);

        // Custom backup folder validation: reject file path, accept writable directory.
        let bad_file = dir.join("not-a-dir.txt");
        std::fs::write(&bad_file, "x").unwrap();
        let bad_dir_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/set-dir")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "path": bad_file.to_string_lossy() }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let bad_dir_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(bad_dir_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(bad_dir_json["ok"], false);
        assert_eq!(bad_dir_json["dirCheck"]["writable"], false);

        let custom_dir = dir.join("custom-backups");
        let good_dir_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/set-dir")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "path": custom_dir.to_string_lossy() }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let good_dir_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(good_dir_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(good_dir_json["ok"], true);
        assert_eq!(good_dir_json["dirCheck"]["writable"], true);
        assert!(custom_dir.is_dir());

        // Nested floor inside current harnessHome is refused without creating the directory.
        let nested_floor = home_dir.join("nested-floor");
        let nested_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/floor/switch")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "harnessHome": nested_floor.to_string_lossy() })
                            .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let nested_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(nested_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(nested_json["ok"], false);
        assert_eq!(nested_json["refusal"], "nested-floor");
        assert!(!nested_floor.exists());

        // Switching to a second sibling floor creates the folder, records recentHives, and bumps resetEpoch.
        let floor2 = dir.join("floor-two");
        let switch_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/floor/switch")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "harnessHome": floor2.to_string_lossy() }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let switch_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(switch_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(switch_json["ok"], true);
        assert!(floor2.is_dir());
        let cfg_after_switch = state.config.lock().unwrap().read();
        assert_eq!(
            cfg_after_switch.harness_home.as_deref(),
            Some(floor2.to_string_lossy().as_ref())
        );
        assert!(cfg_after_switch
            .recent_hives
            .contains(&home_dir.to_string_lossy().to_string()));

        // Deleting active floor2 on disk still allows switching cleanly back to home_dir.
        std::fs::remove_dir_all(&floor2).unwrap();
        let recover_res = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/floor/switch")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({ "harnessHome": home_dir.to_string_lossy() }).to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let recover_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(recover_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(recover_json["ok"], true);
        assert_eq!(
            state.config.lock().unwrap().read().harness_home.as_deref(),
            Some(home_dir.to_string_lossy().as_ref())
        );

        std::fs::remove_dir_all(&dir).ok();
    }

    #[tokio::test]
    async fn fresh_install_backup_import_inspect_and_restore_boots_cleanly() {
        use base64::Engine as _;

        let root = std::env::temp_dir().join(format!(
            "md-fresh-restore-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let src_data = root.join("src-data");
        let src_home = root.join("src-home");
        let src_backups = root.join("src-backups");
        let fresh_data = root.join("fresh-data");
        let fresh_target = root.join("fresh-target");
        std::fs::create_dir_all(src_home.join("hive/agents")).unwrap();
        std::fs::create_dir_all(src_home.join("agent1/.crush")).unwrap();
        std::fs::write(src_home.join("agent1/.crush/state.txt"), "kept").unwrap();
        std::fs::create_dir_all(&src_backups).unwrap();
        std::fs::create_dir_all(&fresh_data).unwrap();
        std::fs::create_dir_all(&fresh_target).unwrap();
        std::fs::write(
            src_home.join("roster.json"),
            serde_json::json!({
                "agents": [{
                    "id": "god",
                    "name": "Dwight",
                    "provider": "claude",
                    "cwd": src_home.to_string_lossy(),
                    "isGod": true
                }, {
                    "id": "account-exec",
                    "name": "Account executive",
                    "provider": "opencode",
                    "cwd": src_home.join("agent1").to_string_lossy(),
                    "isGod": false
                }, {
                    "id": "worker-temp-1",
                    "name": "Temp worker",
                    "description": "temp",
                    "provider": "opencode",
                    "cwd": src_home.join("worktrees/worker-temp-1").to_string_lossy(),
                    "isGod": false
                }],
                "archived": []
            })
            .to_string(),
        )
        .unwrap();
        std::fs::write(src_home.join("hive/agents/altan.md"), "# Altan\n").unwrap();

        let src_state = test_state(&src_data);
        src_state
            .config
            .lock()
            .unwrap()
            .update(serde_json::json!({
                "onboardingComplete": true,
                "harnessHome": src_home.to_string_lossy(),
                "backupDir": src_backups.to_string_lossy(),
                "godName": "Dwight",
            }))
            .unwrap();
        let src_app = build_router(src_state);

        let create_res = src_app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/create")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"stopFirst":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        let create_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(create_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(create_json["ok"], true);
        let archive_name = create_json["backup"]["name"].as_str().unwrap().to_string();
        let archive_bytes = std::fs::read(src_backups.join(&archive_name)).unwrap();

        // Simulate fresh install (onboardingComplete=false, harnessHome=null) with a dirty target folder.
        std::fs::write(fresh_target.join("leftover.txt"), "stale").unwrap();
        let fresh_state = test_state(&fresh_data);
        let fresh_app = build_router(fresh_state.clone());

        let import_res = fresh_app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/import")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": archive_name,
                            "dataBase64": base64::engine::general_purpose::STANDARD.encode(&archive_bytes),
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let import_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(import_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(import_json["ok"], true);
        let imported_name = import_json["backup"]["name"].as_str().unwrap().to_string();

        let inspect_res = fresh_app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/inspect")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": imported_name,
                            "targetHome": fresh_target.to_string_lossy(),
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let inspect_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(inspect_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(inspect_json["ok"], true);
        assert_eq!(inspect_json["targetDirty"]["dirty"], true);
        assert_eq!(inspect_json["manifest"]["godName"], "Dwight");

        // Unsafe target paths (root, traversal, backups dir overlap) are rejected before restore.
        for bad_target in [
            "/",
            "/tmp/../escape",
            fresh_data.join("backups").to_string_lossy().as_ref(),
        ] {
            let bad_res = fresh_app
                .clone()
                .oneshot(
                    Request::builder()
                        .method("POST")
                        .uri("/api/v1/backups/inspect")
                        .header("content-type", "application/json")
                        .body(Body::from(
                            serde_json::json!({
                                "name": imported_name,
                                "targetHome": bad_target,
                            })
                            .to_string(),
                        ))
                        .unwrap(),
                )
                .await
                .unwrap();
            let bad_json: serde_json::Value = serde_json::from_slice(
                &axum::body::to_bytes(bad_res.into_body(), usize::MAX)
                    .await
                    .unwrap(),
            )
            .unwrap();
            assert_eq!(bad_json["ok"], false, "expected unsafe rejection for {bad_target}");
        }

        // Guard rejects without cleanDirty, then succeeds cleanly when cleanDirty=true.
        let guard_res = fresh_app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/restore")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": imported_name,
                            "cleanDirty": false,
                            "targetHome": fresh_target.to_string_lossy(),
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let guard_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(guard_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(guard_json["ok"], false);
        assert_eq!(guard_json["needsClean"], true);

        let restore_res = fresh_app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/backups/restore")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "name": imported_name,
                            "cleanDirty": true,
                            "targetHome": fresh_target.to_string_lossy(),
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        let restore_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(restore_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(restore_json["ok"], true, "restore failed: {restore_json}");
        assert!(!fresh_target.join("leftover.txt").exists());
        assert!(fresh_target.join("roster.json").is_file());
        assert!(fresh_target.join("hive/agents/altan.md").is_file());
        assert!(fresh_target.join("agent1/.crush/state.txt").is_file());
        let relocated_roster: serde_json::Value = serde_json::from_str(
            &std::fs::read_to_string(fresh_target.join("roster.json")).unwrap(),
        )
        .unwrap();
        assert_eq!(
            relocated_roster["agents"][0]["cwd"],
            fresh_target.to_string_lossy().as_ref()
        );
        assert_eq!(relocated_roster["agents"].as_array().unwrap().len(), 2);
        assert_eq!(
            relocated_roster["agents"][1]["cwd"],
            fresh_target.join("agent1").to_string_lossy().as_ref()
        );

        // Reloaded /api/v1/config boots straight past onboarding with restored state.
        let cfg_res = fresh_app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/config")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let cfg_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(cfg_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(cfg_json["onboardingComplete"], true);
        assert_eq!(cfg_json["godName"], "Dwight");
        assert_eq!(cfg_json["harnessHome"], fresh_target.to_string_lossy().as_ref());
        assert!(cfg_json["backupDir"].is_null());

        let hive_res = fresh_app
            .oneshot(
                Request::builder()
                    .uri("/api/v1/hive/registry")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(hive_res.status(), 200);
        let hive_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(hive_res.into_body(), usize::MAX)
                .await
                .unwrap(),
        )
        .unwrap();
        assert!(hive_json.is_object());

        std::fs::remove_dir_all(&root).ok();
    }

    #[tokio::test]
    async fn project_management_download_and_safe_removal() {
        use std::fs;

        let root = std::env::temp_dir().join(format!("md-project-management-{}", uuid::Uuid::new_v4()));
        let data = root.join("data");
        let home = root.join("workspace");
        let managed = home.join("hive/projects/example");
        let external = root.join("external");
        let protected = root.join("unknown");
        for folder in [&data, &managed, &external, &protected] {
            fs::create_dir_all(folder).unwrap();
        }
        fs::write(managed.join("source.txt"), "project source").unwrap();
        fs::write(external.join("README"), "keep").unwrap();

        let state = test_state(&data);
        state.config.lock().unwrap().update(serde_json::json!({
            "harnessHome": home,
            "registeredRepos": [external, root],
        })).unwrap();
        let app = build_router(state.clone());
        let call = |method: &str, uri: &str, body: Option<serde_json::Value>| {
            let req = Request::builder().method(method).uri(uri);
            let req = match body {
                Some(body) => req.header("content-type", "application/json").body(Body::from(body.to_string())).unwrap(),
                None => req.body(Body::empty()).unwrap(),
            };
            app.clone().oneshot(req)
        };
        let names = async |response: Response| -> serde_json::Value {
            let bytes = axum::body::to_bytes(response.into_body(), 128 * 1024).await.unwrap();
            serde_json::from_slice(&bytes).unwrap()
        };

        let list = names(call("GET", "/api/v1/projects/manage", None).await.unwrap()).await;
        let rows = list["projects"].as_array().unwrap();
        assert_eq!(rows.len(), 2);
        let code = rows.iter().find(|p| p["name"] == "example").unwrap();
        let outside = rows.iter().find(|p| p["name"] == "external").unwrap();
        assert_eq!(code["action"], "trash");
        assert_eq!(outside["action"], "remove");
        let key = code["key"].as_str().unwrap();
        let encoded: String = key.bytes().map(|byte| format!("%{byte:02X}")).collect();
        let archive = call("GET", &format!("/api/v1/projects/manage/download?key={encoded}"), None).await.unwrap();
        assert_eq!(archive.status(), StatusCode::OK);
        assert!(archive.headers()["content-disposition"].to_str().unwrap().contains("example.tar.gz"));
        let bytes = axum::body::to_bytes(archive.into_body(), 128 * 1024).await.unwrap();
        let package = root.join("download.tar.gz");
        fs::write(&package, bytes).unwrap();
        let stored = std::process::Command::new("tar").arg("-xOzf").arg(&package)
            .arg("example/source.txt").output().unwrap();
        assert!(stored.status.success());
        assert_eq!(stored.stdout, b"project source");

        // An unlisted path cannot be downloaded, and external entries cannot be trashed.
        let denied: String = protected.to_string_lossy().bytes().map(|byte| format!("%{byte:02X}")).collect();
        assert_eq!(call("GET", &format!("/api/v1/projects/manage/download?key={denied}"), None)
            .await.unwrap().status(), StatusCode::NOT_FOUND);
        let trash = names(call("POST", "/api/v1/projects/manage/remove",
            Some(serde_json::json!({"key": outside["key"], "action": "trash"}))).await.unwrap()).await;
        assert_eq!(trash["ok"], false);

        let remove = names(call("POST", "/api/v1/projects/manage/remove",
            Some(serde_json::json!({"key": outside["key"], "action": "remove"}))).await.unwrap()).await;
        assert_eq!(remove["ok"], true, "{remove}");
        assert_eq!(fs::read_to_string(external.join("README")).unwrap(), "keep");
        let list = names(call("GET", "/api/v1/projects/manage", None).await.unwrap()).await;
        assert_eq!(list["projects"].as_array().unwrap().len(), 1);

        // The same removal request is refused after another UI assigns the project.
        let roster = RosterSnapshot {
            version: 1, saved_at: None, archived: vec![], restorable: vec![], queues: HashMap::new(), selected_id: None,
            agents: vec![serde_json::json!({"id": "agent-1", "cwd": managed})],
        };
        assert!(state.roster.lock().unwrap().write(Some(&home), &roster).ok);
        let blocked = names(call("POST", "/api/v1/projects/manage/remove",
            Some(serde_json::json!({"key": key, "action": "trash"}))).await.unwrap()).await;
        assert_eq!(blocked["ok"], false);
        assert!(managed.is_dir());
        fs::remove_dir_all(root).unwrap();
    }

    #[tokio::test]
    async fn project_zip_and_ide_file_sharing_with_styled_page() {
        use std::fs;

        let root = std::env::temp_dir().join(format!("md-share-zip-{}", uuid::Uuid::new_v4()));
        let data = root.join("data");
        let home = root.join("workspace");
        let managed = home.join("hive/projects/example");
        let external = root.join("external");
        let secret = root.join("secret.txt");
        for folder in [&data, &managed, &external] {
            fs::create_dir_all(folder).unwrap();
        }
        fs::write(managed.join("source.txt"), "project source").unwrap();
        fs::write(external.join("notes.md"), "# External Note").unwrap();
        fs::write(&secret, "top secret").unwrap();
        #[cfg(unix)]
        {
            std::os::unix::fs::symlink(&secret, managed.join("escape-link.txt")).unwrap();
            std::os::unix::fs::symlink(&secret, external.join("escape-file.txt")).unwrap();
        }

        let state = test_state(&data);
        state
            .config
            .lock()
            .unwrap()
            .update(serde_json::json!({
                "harnessHome": home,
                "registeredRepos": [external],
            }))
            .unwrap();
        let app = build_router(state);

        let list_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/projects/manage")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let list_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(list_res.into_body(), 128 * 1024)
                .await
                .unwrap(),
        )
        .unwrap();
        let key = list_json["projects"]
            .as_array()
            .unwrap()
            .iter()
            .find(|p| p["name"] == "example")
            .unwrap()["key"]
            .as_str()
            .unwrap()
            .to_string();
        let encoded: String = key.bytes().map(|b| format!("%{b:02X}")).collect();

        // 1. Download ?format=zip skips symlinks and returns a valid zip.
        let zip_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(format!("/api/v1/projects/manage/download?format=zip&key={encoded}"))
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(zip_res.status(), StatusCode::OK);
        assert_eq!(zip_res.headers()["content-type"], "application/zip");
        assert!(
            zip_res.headers()["content-disposition"]
                .to_str()
                .unwrap()
                .contains("example.zip")
        );
        let zip_bytes = axum::body::to_bytes(zip_res.into_body(), 256 * 1024)
            .await
            .unwrap();
        let zip_file = root.join("dl.zip");
        fs::write(&zip_file, &zip_bytes).unwrap();
        let unzip_list = std::process::Command::new("unzip")
            .args(["-Z", "-1"])
            .arg(&zip_file)
            .output()
            .unwrap();
        assert!(unzip_list.status.success());
        let entries = String::from_utf8_lossy(&unzip_list.stdout);
        assert!(entries.contains("example/source.txt"), "{entries}");
        assert!(!entries.contains("escape-link.txt"), "{entries}");

        // 2. Share project zip -> creates password-protected share listed via /api/v1/share.
        let share_proj_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/share/project")
                    .header("content-type", "application/json")
                    .body(Body::from(serde_json::json!({ "key": key }).to_string()))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(share_proj_res.status(), StatusCode::OK);
        let share_proj_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(share_proj_res.into_body(), 128 * 1024)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(share_proj_json["ok"], true);
        let share_id = share_proj_json["share"]["id"].as_str().unwrap().to_string();
        let share_pw = share_proj_json["password"].as_str().unwrap().to_string();
        assert_eq!(share_proj_json["share"]["fileName"], "example.zip");

        // Styled HTML password prompt & wrong-password alert.
        let html_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(format!("/share/{share_id}"))
                    .header("accept", "text/html")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(html_res.status(), StatusCode::OK);
        let html_body = String::from_utf8(
            axum::body::to_bytes(html_res.into_body(), 128 * 1024)
                .await
                .unwrap()
                .to_vec(),
        )
        .unwrap();
        assert!(html_body.contains("example.zip"));
        assert!(html_body.contains("Download shared file"));
        assert!(html_body.contains("--cth-cream-100"));

        let bad_form = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri(format!("/share/{share_id}"))
                    .header("content-type", "application/x-www-form-urlencoded")
                    .body(Body::from("password=WRONG"))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(bad_form.status(), StatusCode::UNAUTHORIZED);

        // Correct password (with hyphens / lowercase) downloads zip bytes safely.
        let grouped_pw = format!("{}-{}-{}", &share_pw[0..4], &share_pw[4..8], &share_pw[8..12]).to_lowercase();
        let good_form = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri(format!("/share/{share_id}"))
                    .header("content-type", "application/x-www-form-urlencoded")
                    .body(Body::from(format!("password={grouped_pw}")))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(good_form.status(), StatusCode::OK);
        let shared_zip_bytes = axum::body::to_bytes(good_form.into_body(), 256 * 1024)
            .await
            .unwrap();
        assert_eq!(shared_zip_bytes.as_ref().get(0..2), Some(b"PK".as_slice()));

        // 3. IDE single file share inside a registered project works; symlink is refused.
        let ide_share_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/share")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "root": external.to_string_lossy(),
                            "rel": "notes.md",
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(ide_share_res.status(), StatusCode::OK);
        let ide_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(ide_share_res.into_body(), 128 * 1024)
                .await
                .unwrap(),
        )
        .unwrap();
        assert_eq!(ide_json["ok"], true);
        let ide_id = ide_json["share"]["id"].as_str().unwrap();
        let ide_pw = ide_json["password"].as_str().unwrap();
        let dl_ide = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri(format!("/share/{ide_id}"))
                    .header("x-md-share-password", ide_pw)
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(dl_ide.status(), StatusCode::OK);
        let dl_bytes = axum::body::to_bytes(dl_ide.into_body(), 128 * 1024)
            .await
            .unwrap();
        assert_eq!(dl_bytes.as_ref(), b"# External Note");

        #[cfg(unix)]
        {
            let sym_share = app
                .clone()
                .oneshot(
                    Request::builder()
                        .method("POST")
                        .uri("/api/v1/share")
                        .header("content-type", "application/json")
                        .body(Body::from(
                            serde_json::json!({
                                "root": external.to_string_lossy(),
                                "rel": "escape-file.txt",
                            })
                            .to_string(),
                        ))
                        .unwrap(),
                )
                .await
                .unwrap();
            let sym_json: serde_json::Value = serde_json::from_slice(
                &axum::body::to_bytes(sym_share.into_body(), 128 * 1024)
                    .await
                    .unwrap(),
            )
            .unwrap();
            assert_eq!(sym_json["ok"], false);
        }

        fs::remove_dir_all(root).unwrap();
    }

    #[tokio::test]
    async fn projects_and_workspaces_filter_harness_home_and_show_real_projects() {
        let root = std::env::temp_dir().join(format!("md-proj-filter-{}", uuid::Uuid::new_v4()));
        let data_dir = root.join("data");
        let home_dir = root.join("HarnessAgents2");
        let other_floor = root.join("HarnessAgents");
        let real_repo_reg = root.join("my-real-app");
        let real_repo_agent = root.join("agent-real-repo");
        let hive_proj = home_dir.join("hive/projects/temp-proj");

        std::fs::create_dir_all(&data_dir).unwrap();
        std::fs::create_dir_all(home_dir.join("hive/agents/god")).unwrap();
        std::fs::create_dir_all(home_dir.join("worktrees/wt-1")).unwrap();
        std::fs::create_dir_all(&hive_proj).unwrap();
        std::fs::create_dir_all(other_floor.join("hive")).unwrap();
        std::fs::write(other_floor.join("roster.json"), r#"{"agents":[]}"#).unwrap();
        std::fs::write(other_floor.join("hive/registry.json"), r#"{"agents":{}}"#).unwrap();
        std::fs::create_dir_all(&real_repo_reg).unwrap();
        std::fs::create_dir_all(&real_repo_agent).unwrap();
        let _ = md_git::init_repo_sync(&real_repo_reg, Some("init"));
        let _ = md_git::init_repo_sync(&real_repo_agent, Some("init"));

        let state = test_state(&data_dir);
        state
            .config
            .lock()
            .unwrap()
            .update(serde_json::json!({
                "harnessHome": home_dir.to_string_lossy().into_owned(),
                "registeredRepos": [
                    home_dir.to_string_lossy().into_owned(),
                    home_dir.join("hive").to_string_lossy().into_owned(),
                    home_dir.join("worktrees/wt-1").to_string_lossy().into_owned(),
                    other_floor.to_string_lossy().into_owned(),
                    data_dir.to_string_lossy().into_owned(),
                    real_repo_reg.to_string_lossy().into_owned(),
                ]
            }))
            .unwrap();

        // Also seed roster with god at harnessHome and an agent at real_repo_agent.
        std::fs::write(
            home_dir.join("roster.json"),
            serde_json::json!({
                "agents": [
                    {
                        "id": "god",
                        "name": "Altan",
                        "cwd": home_dir.to_string_lossy().into_owned()
                    },
                    {
                        "id": "dev-1",
                        "name": "Ada",
                        "cwd": real_repo_agent.to_string_lossy().into_owned()
                    }
                ],
                "archived": [],
                "restorable": []
            })
            .to_string(),
        )
        .unwrap();

        let app = build_router(state);

        // /api/v1/projects/list must exclude HarnessAgents2, HarnessAgents, hive, worktrees, data_dir,
        // and include real_repo_reg, real_repo_agent, and hive/projects/temp-proj.
        let proj_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/projects/list").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(proj_res.status(), StatusCode::OK);
        let proj_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(proj_res.into_body(), usize::MAX).await.unwrap(),
        )
        .unwrap();
        let names: Vec<&str> = proj_json["projects"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|p| p["name"].as_str())
            .collect();
        assert!(!names.contains(&"HarnessAgents2"), "unexpected HarnessAgents2 in {names:?}");
        assert!(!names.contains(&"HarnessAgents"), "unexpected HarnessAgents in {names:?}");
        assert!(!names.contains(&"hive"), "unexpected hive in {names:?}");
        assert!(!names.contains(&"wt-1"), "unexpected wt-1 in {names:?}");
        assert!(!names.contains(&"data"), "unexpected data_dir in {names:?}");
        assert!(names.contains(&"my-real-app"), "missing my-real-app in {names:?}");
        assert!(names.contains(&"agent-real-repo"), "missing agent-real-repo in {names:?}");
        assert!(names.contains(&"temp-proj"), "missing temp-proj in {names:?}");

        // /api/v1/workspaces/list must not include harnessHome or its internal subdirectories.
        let ws_res = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/workspaces/list").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(ws_res.status(), StatusCode::OK);
        let ws_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(ws_res.into_body(), usize::MAX).await.unwrap(),
        )
        .unwrap();
        let folders: Vec<&str> = ws_json["folders"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|v| v.as_str())
            .collect();
        let home_str = home_dir.to_string_lossy().into_owned();
        assert!(!folders.contains(&home_str.as_str()));
        assert!(folders.iter().any(|f| f.ends_with("my-real-app")));

        // /api/v1/workspaces/browse on `root` skips HarnessAgents2 & HarnessAgents, shows real repos.
        let browse_uri = format!(
            "/api/v1/workspaces/browse?path={}",
            root.to_string_lossy().replace(' ', "%20")
        );
        let br_res = app
            .oneshot(Request::builder().uri(&browse_uri).body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(br_res.status(), StatusCode::OK);
        let br_json: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(br_res.into_body(), usize::MAX).await.unwrap(),
        )
        .unwrap();
        let dir_names: Vec<&str> = br_json["dirs"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|d| d["name"].as_str())
            .collect();
        assert!(!dir_names.contains(&"HarnessAgents2"));
        assert!(!dir_names.contains(&"HarnessAgents"));
        assert!(dir_names.contains(&"my-real-app"));
        assert!(dir_names.contains(&"agent-real-repo"));

        std::fs::remove_dir_all(&root).ok();
    }

    #[tokio::test]
    async fn mounted_project_creation_stays_in_hive_projects() {
        use std::fs;

        let scratch =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "mounted-projects")
                .unwrap();
        let root = scratch.0.canonicalize().unwrap();
        let mounted = root.join("office");
        let home = mounted.join("workspace");
        let projects = home.join("hive/projects");
        fs::create_dir_all(&projects).unwrap();
        let elsewhere = mounted.join("elsewhere");
        fs::create_dir(&elsewhere).unwrap();
        #[cfg(unix)]
        std::os::unix::fs::symlink(&elsewhere, projects.join("escape")).unwrap();

        let mut state = test_state(&root.join("state"));
        state.mounted_home = Some(mounted);
        state
            .config
            .lock()
            .unwrap()
            .update(serde_json::json!({ "harnessHome": home }))
            .unwrap();
        let app = build_router(state);
        let ensure = |path: &str| {
            Request::builder()
                .method("POST")
                .uri("/api/v1/workspaces/ensure")
                .header("content-type", "application/json")
                .body(Body::from(serde_json::json!({ "path": path }).to_string()))
                .unwrap()
        };
        let res = app.clone().oneshot(ensure("demo/nested")).await.unwrap();
        let created: serde_json::Value = serde_json::from_slice(
            &axum::body::to_bytes(res.into_body(), usize::MAX).await.unwrap(),
        )
        .unwrap();
        assert_eq!(
            created["path"],
            serde_json::json!(projects.join("demo/nested"))
        );
        assert!(projects.join("demo/nested").is_dir());

        for path in ["../outside", elsewhere.to_str().unwrap(), "escape/child"] {
            // On Unix, "escape" links to an existing folder outside the projects root.
            if path == "escape/child" && cfg!(not(unix)) {
                continue;
            }
            let res = app.clone().oneshot(ensure(path)).await.unwrap();
            let rejected: serde_json::Value = serde_json::from_slice(
                &axum::body::to_bytes(res.into_body(), usize::MAX).await.unwrap(),
            )
            .unwrap();
            assert_eq!(rejected["ok"], false, "{path}: {rejected}");
        }
        assert!(!elsewhere.join("child").exists());
        assert!(!home.join("hive/outside").exists());
    }

    #[tokio::test]
    async fn spawn_requests_agent_file_floor_full_preserved_wt_and_hire_guard_work() {
        let root = std::env::temp_dir().join(format!("md-parity-{}", uuid::Uuid::new_v4()));
        let home_dir = root.join("HarnessParity");
        let hive_root = home_dir.join("hive");
        std::fs::create_dir_all(hive_root.join("spawn-requests")).unwrap();
        std::fs::create_dir_all(hive_root.join("hire-requests/.done")).unwrap();
        let state = test_state(&root);
        let app = build_router(state.clone());

        // 1. Update harnessHome + maxConcurrentWorkers=1 + orchestratorMaySpawn=false
        app.clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(
                        serde_json::json!({
                            "harnessHome": home_dir.to_string_lossy(),
                            "orchestratorMaySpawn": false,
                            "maxConcurrentWorkers": 1
                        })
                        .to_string(),
                    ))
                    .unwrap(),
            )
            .await
            .unwrap();

        // Write a custom user template for agentFile testing
        let tpl_dir = crate::routes_agent_file::user_templates_dir(&state);
        std::fs::create_dir_all(&tpl_dir).unwrap();
        std::fs::write(
            tpl_dir.join("brand-critic.agent.json"),
            serde_json::json!({
                "name": "Brand Critic",
                "configs": {
                    "role": "Critiques brand assets",
                    "goal": "Review typography and pixel art faithfulness",
                    "provider": "opencode"
                },
                "skills": { "catalog": ["today"] },
                "memories": { "content": "Always verify brand contrast." }
            })
            .to_string(),
        )
        .unwrap();

        // Ensure god exists + fleet.json + hive/bin scripts
        let mut agents = vec![serde_json::json!({"id":"god","isGod":true,"name":"Altan","provider":"claude","status":"idle","action":"idle","cwd":home_dir})];
        state.hive.lock().unwrap().sync_roster(&agents, &[]).unwrap();
        crate::hive_bootstrap::sync_fleet_json(&state);
        assert!(hive_root.join("bin/md-memory").is_file());
        assert!(hive_root.join("bin/md-memory-gate.py").is_file());
        assert!(hive_root.join("bin/md-limits").is_file());
        assert!(hive_root.join("bin/md-models").is_file());

        // Check /api/v1/usage/limits?format=text and /api/v1/models?format=text
        let lim_txt = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/usage/limits?format=text").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(lim_txt.status(), StatusCode::OK);
        let lim_body = String::from_utf8(axum::body::to_bytes(lim_txt.into_body(), usize::MAX).await.unwrap().to_vec()).unwrap();
        assert!(lim_body.contains("Usage limits on this computer"));

        let mod_txt = app
            .clone()
            .oneshot(Request::builder().uri("/api/v1/models?format=text").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(mod_txt.status(), StatusCode::OK);
        let mod_body = String::from_utf8(axum::body::to_bytes(mod_txt.into_body(), usize::MAX).await.unwrap().to_vec()).unwrap();
        assert!(mod_body.contains("Engines & models on this computer"));

        // 2. While orchestratorMaySpawn=false, regular request stays queued, inbound request spawns with agentFile!
        std::fs::write(
            hive_root.join("spawn-requests/regular.json"),
            serde_json::json!({ "objective": "Regular paused", "command": "/bin/sleep 30" }).to_string(),
        )
        .unwrap();
        std::fs::write(
            hive_root.join("spawn-requests/inbound-critic.json"),
            serde_json::json!({
                "origin": "inbound",
                "agentFile": "brand-critic",
                "objective": "Audit pixel logo",
                "command": "/bin/sleep 30"
            })
            .to_string(),
        )
        .unwrap();
        routes_hive::process_spawn_requests(&state);
        assert!(hive_root.join("spawn-requests/regular.json").is_file());
        assert!(hive_root.join("spawn-requests/.done/inbound-critic.json").is_file());

        // Template applied name, goal, memory, and skills
        let reg = state.hive.lock().unwrap().registry();
        assert_eq!(reg["agents"]["worker-inbound-critic"]["name"], "Brand Critic (temp)");
        assert_eq!(reg["agents"]["worker-inbound-critic"]["goal"], "Review typography and pixel art faithfulness");
        assert!(
            std::fs::read_to_string(hive_root.join("agents/worker-inbound-critic/memory.md"))
                .unwrap()
                .contains("Always verify brand contrast.")
        );

        // 3. Re-enable spawn while floor is full (maxConcurrentWorkers=1) -> regular stays queued and god gets floor-full notice
        app.clone()
            .oneshot(
                Request::builder()
                    .method("PATCH")
                    .uri("/api/v1/config")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"orchestratorMaySpawn":true}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        routes_hive::process_spawn_requests(&state);
        assert!(hive_root.join("spawn-requests/regular.json").is_file());
        let god_inbox = state.hive.lock().unwrap().inbox("god");
        assert!(god_inbox.iter().any(|m| m["subject"].as_str().unwrap_or("").contains("floor full")));

        // 4. Reused spawn-request ID in .done rejects cleanly to .failed
        std::fs::write(
            hive_root.join("spawn-requests/dup-after-free.json"),
            serde_json::json!({ "id": "inbound-critic", "objective": "Duplicate id", "command": "/bin/sh -c true" }).to_string(),
        )
        .unwrap();
        // Release worker first so floor has a slot, then test detached worktree preservation!
        let wt_dir = home_dir.join("worktrees/worker-inbound-critic");
        assert!(wt_dir.is_dir());
        std::fs::write(wt_dir.join("untracked.txt"), "keep me").unwrap();
        let _ = std::process::Command::new("git")
            .args(["checkout", "--detach"])
            .current_dir(&wt_dir)
            .output()
            .unwrap();
        let stop_res = app
            .clone()
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/workers/worker-inbound-critic/stop")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(stop_res.status(), StatusCode::OK);
        assert!(wt_dir.is_dir(), "detached dirty worktree must be preserved");
        assert!(!state.preserved_worktrees.lock().unwrap().is_empty());

        // Now slot is free; dup id rejects to .failed
        routes_hive::process_spawn_requests(&state);
        assert!(hive_root.join("spawn-requests/.failed/dup-after-free.json").is_file());

        // 5. Enriched LIVE ROSTER includes active telemetry & snapshot age for god
        let mut live_agents = agents.clone();
        live_agents[0]["sleeping"] = serde_json::json!(true);
        state.hive.lock().unwrap().sync_roster(&live_agents, &[]).unwrap();
        let _ = state.hive.lock().unwrap().send_message(
            serde_json::json!({"to":"god","act":"inform","subject":"hi","body":"ping"}),
            "copywriter-1",
        );
        state.hooks.last_active_ts_by_id.lock().unwrap().insert("god".to_string(), 1);
        crate::hive_bootstrap::sync_fleet_json(&state);
        let (_, _, _, roster_ctx) = crate::hive_bootstrap::build_hook_context_for_agent(&state, "god");
        let rctx = roster_ctx.expect("god should receive LIVE ROSTER");
        assert!(
            rctx.contains("snapshot ") && rctx.contains("active ") && rctx.contains("inbox "),
            "got: {rctx}"
        );

        // 6. hire-requests addedBefore guard + default orchestratorMayAddLasting=true
        state.hire_runner_ready.store(true, std::sync::atomic::Ordering::Relaxed);
        let _rx = state.events_tx.subscribe();
        agents.push(serde_json::json!({"id":"copywriter-1","name":"Copywriter","role":"Writes copy","archived":false,"stopped":false}));
        state.hive.lock().unwrap().sync_roster(&agents, &[]).unwrap();
        std::fs::write(
            hive_root.join("hire-requests/.done/first.json"),
            serde_json::json!({
                "agentId": "copywriter-1",
                "request": { "name": "Copywriter", "description": "Writes copy" }
            })
            .to_string(),
        )
        .unwrap();
        std::fs::write(
            hive_root.join("hire-requests/second.json"),
            serde_json::json!({ "spec": "munder-difflin/hire@1", "name": "Copywriter", "description": "Writes copy" }).to_string(),
        )
        .unwrap();
        routes_hive::process_hire_requests(&state);
        assert!(hive_root.join("hire-requests/.failed/second.json").is_file());

        state.pty.kill_all();
        std::fs::remove_dir_all(&root).ok();
    }
}
