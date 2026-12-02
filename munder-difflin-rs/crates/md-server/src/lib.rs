pub mod codex_folders;
pub mod error;
pub mod hive_bootstrap;
pub mod hive_poller;
pub mod hive_spawn_hire;
pub mod memory_automation;
pub mod provider_bridges;
pub mod routes_agent_file;
mod routes_avatars;
pub mod routes_backup;
mod routes_browser;
pub mod routes_catalog;
pub mod routes_diagnostics;
mod routes_fs_git;
pub mod routes_hive;
mod routes_hive_delivery;
mod routes_hive_hooks;
mod routes_integrations;
mod routes_sign_in;
mod routes_silenced;
mod routes_simulation;
mod routes_tool_approvals;
mod routes_usage_memory_kg;
mod routes_workbench;
mod security;
pub mod state;
pub mod worker_lifecycle;
mod worker_runner;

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
use parking_lot::Mutex;
use std::sync::Arc;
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
                    let is_worker = workers.lock().iter().any(|w| w.pty_id == id);
                    let agent_id = workers
                        .lock()
                        .iter()
                        .find(|w| w.pty_id == id)
                        .map(|w| w.worker_id.clone())
                        .unwrap_or_else(|| id.strip_prefix("pty-").unwrap_or(&id).to_string());
                    wake_filing.lock().forget(&agent_id);
                    let browser_data = st.data_dir.clone();
                    let browser_agent = agent_id.clone();
                    tokio::spawn(async move {
                        routes_browser::close_agent(&browser_data, &browser_agent).await;
                    });
                    switch_clear.lock().forget(&agent_id);
                    codex_size.lock().forget(&agent_id);
                    asked_compact.lock().forget(&agent_id);
                    submitter.forget_pty(&id);
                    if is_worker {
                        pty.forget_pty(&id);
                    } else {
                        let now = md_core::time::now_ms();
                        let mut ended = ended_agents.lock();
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
                        crate::worker_lifecycle::handle_agent_pty_exit(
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
    state.workers.lock().clear();
    state.workers_history.lock().clear();
    state.ended_agents.lock().clear();
    state.integrations_activity.lock().clear();
    state.codex_waiting.lock().clear();
    state.control.lock().clear_all();
    state.breaker.lock().clear_all();
    state.hooks.clear_all();
    *state.wake_filing.lock() = md_hive::wake_filing::WakeFiling::new();
    *state.switch_clear.lock() = md_hive::switch_clear::SwitchClear::new();
    *state.codex_size.lock() = md_hive::switch_clear::CodexSizeClear::new();
    *state.asked_compact.lock() = md_hive::switch_clear::AskedCompact::new();
    *state.hire_inflight.lock() = None;
    state
        .hire_runner_ready
        .store(false, std::sync::atomic::Ordering::Relaxed);
    {
        let mut ide = state.ide.lock();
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
        crate::provider_bridges::kill_orphan_codex_daemons_under(&home.join("hive").join("agents"));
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
        let mut store = state.config.lock();
        *store = md_core::config::ConfigStore::new(&data_dir);
        store.read()
    };
    let _ = state.db.lock().clear_all();
    state.secrets.lock().clear_all();
    state.broker.lock().clear_all();
    state.webhooks.lock().clear_all();
    state.file_share.lock().stop_all();
    clear_floor_runtime(&state);
    *state.roster.lock() = RosterStore::new();
    *state.hive.lock() = md_hive::manager::HiveManager::new(None);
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
        crate::provider_bridges::kill_orphan_codex_daemons_under(&prev.join("hive").join("agents"));
    }
    clear_floor_runtime(&state);

    let next_cfg = {
        let mut store = state.config.lock();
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

    *state.roster.lock() = RosterStore::new();
    *state.hive.lock() = HiveManager::new(None);
    state.sync_hive_home();
    if let Some(snap) = state
        .harness_home()
        .and_then(|home_dir| state.roster.lock().read(Some(&home_dir)))
    {
        let _ = state
            .hive
            .lock()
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
    let mut store = state.config.lock();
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
        let mut store = state.config.lock();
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
    let store = state.config.lock();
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
    let mut issues = state.config.lock().integrity_issues();
    state.sync_hive_home();
    issues.extend(state.hive.lock().integrity_issues());
    Json(issues)
}

async fn roster_get(State(state): State<AppState>) -> Json<Option<RosterSnapshot>> {
    let home = state.harness_home();
    let store = state.roster.lock();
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
        let mut store = state.roster.lock();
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
            let mut hive = state.hive.lock();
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
) -> Result<Json<serde_json::Value>, error::ApiError> {
    let db = state.db.lock();
    db.add_history(&req.agent_id, req.cwd.as_deref(), &req.text)
        .map_err(|e| error::ApiError::internal("db_error", e.to_string()))?;
    Ok(Json(serde_json::json!({ "ok": true })))
}

async fn history_list(
    State(state): State<AppState>,
    Query(q): Query<HistoryListQuery>,
) -> Result<Json<Vec<CommandHistoryEntry>>, error::ApiError> {
    let db = state.db.lock();
    let limit = q.limit.unwrap_or(100);
    let rows = if let Some(ref query) = q.q {
        db.search_history(query, limit)
    } else {
        db.list_history(q.agent_id.as_deref(), limit)
    }
    .map_err(|e| error::ApiError::internal("db_error", e.to_string()))?;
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
    let explicit_or_meta_provider = opts.provider.clone().or_else(|| {
        hive_meta
            .and_then(|m| m.get("provider").and_then(|v| v.as_str()))
            .map(ToString::to_string)
    });
    let provider = state
        .resolve_agent_provider(explicit_or_meta_provider.as_deref(), &agent_id)
        .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
        .unwrap_or_else(|| "unknown".to_string());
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
        let now = md_core::time::now_ms();
        state.ended_agents.lock().remove(&agent_id);
        state.switch_clear.lock().note_spawn(&agent_id, now);
        state.codex_size.lock().forget(&agent_id);
        state
            .supervisor
            .lock()
            .note_spawn(&agent_id, Some(&provider), now);
        crate::hive_bootstrap::sync_fleet_json(&state);
        crate::routes_diagnostics::emit_flow_health(&state);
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
                crate::provider_bridges::kill_orphan_codex_daemons_under(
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

pub fn pty_replay_offset(tail: &str, offset: u64, previous: u64) -> Option<usize> {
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

pub fn build_router(state: AppState) -> Router {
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
        .nest_service("/src", ServeDir::new(web_root().join("src")))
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
        .merge(routes_diagnostics::router())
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

pub async fn run_server() -> anyhow::Result<()> {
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
    let provider_registry = Arc::new(tokio::task::spawn_blocking(|| {
        md_providers::ProviderRegistry::probe_installed(|b| {
            md_pty::manager::resolve_command(b).map(|p| p.to_string_lossy().into_owned())
        })
    })
    .await
    .unwrap_or_default());
    let state = AppState {
        opencode_ui_flag: hive_bootstrap::detect_opencode_ui_flag().await,
        provider_registry,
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
        supervisor: Arc::new(Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
        quota_paused_sessions: Arc::new(Mutex::new(std::collections::HashSet::new())),
        wake_failures: Arc::new(Mutex::new(HashMap::new())),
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
        let init_cfg = state.config.lock().read();
        state.sync_config_runtime(&init_cfg);
    }
    crate::provider_bridges::sanitize_stale_electron_hooks();
    let boot_roster = state
        .harness_home()
        .and_then(|home_dir| state.roster.lock().read(Some(&home_dir)));
    if let Some(snap) = boot_roster {
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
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
