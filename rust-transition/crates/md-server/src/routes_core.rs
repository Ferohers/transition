//! Core server routes: health, info, floor box/switch, reset, config, integrity, roster, and command history.

use crate::error;
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::StatusCode,
    response::IntoResponse,
    routing::{get, patch, post},
};
use md_core::{
    AppInfo,
    config::HarnessConfig,
    damaged::IntegrityIssue,
    floor_box::{HomeBox, HomeBoxInput, HomeStageKind, OFFICE_FLOOR_H, OFFICE_FLOOR_W, home_box_of},
};
use md_db::CommandHistoryEntry;
use md_hive::{
    manager::HiveManager,
    roster::{RosterSnapshot, RosterStore},
};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};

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

async fn health() -> Json<serde_json::Value> {
    Json(serde_json::json!({
        "ok": true,
        "service": "munder-difflin-rs",
        "version": md_core::APP_VERSION
    }))
}

#[path = "readiness.rs"]
mod readiness;

pub(crate) fn clear_floor_runtime(state: &AppState) {
    state.delivery.clear_all();
    state.workers.lock().clear();
    state.workers_history.lock().clear();
    state.ended_agents.lock().clear();
    state.integrations_activity.lock().clear();
    state.control.lock().clear_all();
    state.breaker.lock().clear_all();
    state.hooks.clear_all();
    *state.supervisor.lock() = md_hive::supervisor::AgentSupervisor::new();
    state.quota_paused_sessions.lock().clear();
    state.wake_failures.lock().clear();
    state.waiting_spawn_notices.lock().clear();
    state.preserved_worktrees.lock().clear();
    *state.wake_filing.lock() = md_hive::wake_filing::WakeFiling::new();
    *state.switch_clear.lock() = md_hive::switch_clear::SwitchClear::new();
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
    let maintenance = state.maintenance.clone().write_owned().await;
    let data_dir = state.data_dir.clone();
    if !state.launching_agents.lock().is_empty() {
        return crate::routes_backup::backup_error("agent launch in progress");
    }
    if let Err(err) = crate::routes_backup_restore::reset_storage(&state) {
        if crate::routes_backup_restore::recovery_pending(&data_dir) {
            *state.recovery_lock.lock() = Some(maintenance);
        }
        return crate::routes_backup::backup_error(err);
    }

    // Reset in-memory config, SQLite tables, hive/hooks runtime state, and registries.
    {
        let mut store = state.config.lock();
        *store = md_core::config::ConfigStore::new(&data_dir);
        let _ = store.read();
    }
    state.secrets.lock().clear_all();
    state.broker.lock().clear_all();
    state.webhooks.lock().clear_all();
    state.file_share.lock().stop_all();
    clear_floor_runtime(&state);
    *state.roster.lock() = RosterStore::new();
    *state.hive.lock() = md_hive::manager::HiveManager::new(None);
    state.sync_hive_home();
    // Emit only `app:reset` (not `config:changed` beforehand) so browsers reload cleanly
    // once instead of flashing into onboarding on `config:changed` and then reloading again.
    let epoch = state.advance_reset_epoch();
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

    if !state.launching_agents.lock().is_empty() {
        return Json(serde_json::json!({"ok":false, "refusal":"launch-in-progress"}));
    }
    let prepare = || -> anyhow::Result<_> {
        crate::floor_store::directory(&state.data_dir, prev_path.as_deref())?;
        let dir = crate::floor_store::directory(&state.data_dir, Some(&expanded))?;
        Ok((md_db::PersistStore::open(dir.join("harness.db"))?, crate::floor_store::history(&dir)))
    };
    let (db, history) = match prepare() {
        Ok(next) => next,
        Err(err) => return Json(serde_json::json!({"ok":false,"refusal":"storage","detail":err.to_string()})),
    };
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

    state.pty.kill_all();
    clear_floor_runtime(&state);
    *state.db.lock() = db;
    *state.workers_history.lock() = history;
    state.sync_config_runtime(&next_cfg);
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
    }
    state.delivery.recover_and_notify_all(&state);
    crate::task_stop::recover_pending_stops(&state);
    state.fleet_sync.notify_dirty(&state, false);

    let epoch = state.advance_reset_epoch();
    state.emit("app:reset", serde_json::json!({ "epoch": epoch, "harnessHome": next_home }));
    schedule_floor_boot(&state, epoch);

    Json(serde_json::json!({ "ok": true, "epoch": epoch, "harnessHome": next_home }))
}

pub(crate) fn schedule_floor_boot(state: &AppState, epoch: u64) {
    let state = state.clone();
    tokio::task::spawn_blocking(move || {
        let _guard = state.maintenance.blocking_read();
        if state.reset_epoch.load(std::sync::atomic::Ordering::Acquire) == epoch {
            crate::routes_hive_delivery::reconcile_floor_boot(&state);
        }
    });
}

async fn app_info(State(state): State<AppState>) -> Json<serde_json::Value> {
    Json(app_info_value(&state))
}

fn app_info_value(state: &AppState) -> serde_json::Value {
    let mut val = serde_json::to_value(AppInfo::default()).unwrap_or_else(|_| serde_json::json!({}));
    if let Some(obj) = val.as_object_mut() {
        obj.insert(
            "resetEpoch".to_string(),
            serde_json::json!(state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst)),
        );
    }
    val
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct StartupSnapshot {
    info: serde_json::Value,
    config: HarnessConfig,
    roster: Option<RosterSnapshot>,
    queues: std::collections::BTreeMap<String, Vec<md_db::OutboundQueueItem>>,
    flow_health: crate::routes_diagnostics::FlowHealthSnapshot,
}

async fn startup_snapshot(State(state): State<AppState>) -> impl IntoResponse {
    let snap = tokio::task::spawn_blocking(move || {
        let config = with_merged_context_trigger(state.config.lock().read());
        let home = config.harness_home.as_deref().map(std::path::Path::new);
        let roster = display_roster(&state, home);
        let items = state.db.lock().list_outbound(None, false).map_err(|err| err.to_string())?;
        let mut queues: std::collections::BTreeMap<String, Vec<md_db::OutboundQueueItem>> =
            std::collections::BTreeMap::new();
        for item in items {
            queues.entry(item.agent_id.clone()).or_default().push(item);
        }
        let flow_health = crate::routes_diagnostics::build_flow_health_snapshot(&state);
        Ok::<_, String>(StartupSnapshot {
            info: app_info_value(&state),
            config,
            roster,
            queues,
            flow_health,
        })
    })
    .await.map_err(|err| err.to_string()).and_then(|result| result);
    match snap {
        Ok(body) => (
            [(axum::http::header::CACHE_CONTROL, "no-store")],
            Json(serde_json::to_value(body).unwrap_or_else(|_| serde_json::json!({ "ok": false }))),
        ),
        Err(err) => (
            [(axum::http::header::CACHE_CONTROL, "no-store")],
            Json(serde_json::json!({ "ok": false, "error": err.to_string() })),
        ),
    }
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

pub(crate) fn with_merged_context_trigger(mut cfg: HarnessConfig) -> HarnessConfig {
    let merged =
        crate::routes_catalog::merged_context_trigger(cfg.extra.get("contextTrigger"));
    cfg.extra.insert("contextTrigger".to_string(), merged);
    if let Ok(val) = serde_json::to_value(crate::temp_shortcuts::resolve_shortcuts_from_config(&cfg)) {
        cfg.extra.insert(crate::temp_shortcuts::CONFIG_KEY.to_string(), val);
    }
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
    // The config mutex serializes these preferences. An exclusive maintenance
    // request would make concurrent roster reads fail even while it waits.
    let preference_only = patch.as_object().is_some_and(|p| {
        p.len() == 1 && (p.contains_key("registeredRepos") || p.contains_key("officeTheme"))
    });
    let conflict = |error: String| (StatusCode::CONFLICT, Json(serde_json::json!({"ok":false, "error":error})));
    let publish = |cfg| {
        let cfg = with_merged_context_trigger(cfg);
        if let Ok(val) = serde_json::to_value(&cfg) {
            state.emit("config:changed", val);
        }
        Json(cfg)
    };
    if preference_only {
        let _guard = state.maintenance.read().await;
        return state.config.lock().update(patch).map(publish).map_err(|e| conflict(e.to_string()));
    }
    let _guard = state.maintenance.write().await;
    if state.mounted_home.is_some()
        && let Some(raw) = patch.get("harnessHome").and_then(serde_json::Value::as_str)
    {
        let path = state
            .mounted_floor_path(&md_core::config::expand_tilde(raw))
            .map_err(conflict)?;
        patch["harnessHome"] = serde_json::json!(path);
    }
    let mut entering = None;
    if let Some(value) = patch.get("harnessHome") {
        let current = state.harness_home();
        let requested = value.as_str().map(md_core::config::expand_tilde);
        if current.is_some() && current != requested {
            return Err(conflict("Use floor/switch to change the active workspace".into()));
        }
        if current.is_none() && let Some(home) = requested {
            let dir = crate::floor_store::directory(&state.data_dir, Some(&home))
                .map_err(|e| (StatusCode::CONFLICT, Json(serde_json::json!({"error": e.to_string()}))))?;
            let db = md_db::PersistStore::open(dir.join("harness.db"))
                .map_err(|e| (StatusCode::CONFLICT, Json(serde_json::json!({"error": e.to_string()}))))?;
            entering = Some((db, crate::floor_store::history(&dir)));
        }
    }
    let has = |key: &str| patch.get(key).is_some();
    let god_model_or_provider_changed = has("godModel") || has("godProvider");
    let shortcuts_changed = has(crate::temp_shortcuts::CONFIG_KEY) || has(crate::browser_manage::PERSISTENT_CONFIG_KEY);
    let cfg = state.config.lock().update(patch).map_err(|e| conflict(e.to_string()))?;
    let changed = entering.is_some();
    if let Some((db, history)) = entering {
        state.delivery.clear_all();
        *state.db.lock() = db;
        *state.workers_history.lock() = history;
    }
    state.sync_hive_home();
    if changed {
        state.delivery.recover_and_notify_all(&state);
    }
    state.sync_config_runtime(&cfg);
    if god_model_or_provider_changed {
        state.clear_quota_pause_for("god");
        let god_model_val = cfg
            .extra
            .get("godModel")
            .and_then(serde_json::Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(|s| serde_json::Value::String(s.to_string()));
        let _ = state.hive.lock().patch_agent_field("god", "model", god_model_val);
        if let Some(home) = state.harness_home() {
            crate::opencode_delivery::clear_saved_opencode_sessions(
                &home.join("hive/agents/god"),
            );
        }
        crate::hive_bootstrap::sync_fleet_json(&state);
    }
    state.fleet_sync.notify_dirty(&state, god_model_or_provider_changed || shortcuts_changed);
    Ok(publish(cfg))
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
    Json(display_roster(&state, home.as_deref()))
}

fn display_roster(state: &AppState, home: Option<&std::path::Path>) -> Option<RosterSnapshot> {
    let mut roster = state.roster.lock().read(home)?;
    let registry = state.hive.lock().registry();
    for row in roster.agents.iter_mut().chain(&mut roster.restorable) {
        let Some(id) = row["id"].as_str() else { continue };
        let agent = &registry["agents"][id];
        if agent["stoppedByRemoval"] == true || agent["isTemp"] == true { continue; }
        if agent.as_object().is_some_and(md_hive::roster::is_stopped) {
            row["stopped"] = serde_json::json!(true);
            row["sleeping"] = serde_json::json!(false);
            row["status"] = serde_json::json!("stopped");
            row["action"] = serde_json::json!("stopped");
        }
    }
    Some(roster)
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct RosterWriteRequest {
    #[serde(flatten)]
    snapshot: RosterSnapshot,
    look_changes: Option<HashMap<String, Vec<String>>>,
    agent_changes: Option<HashMap<String, Vec<String>>>,
    removed_agent_ids: Option<HashSet<String>>,
}

fn retain_omitted_agents(
    snapshot: &mut RosterSnapshot,
    existing: &RosterSnapshot,
    removals: Option<&HashSet<String>>,
) {
    let included: HashSet<_> = snapshot.agents.iter()
        .chain(&snapshot.archived).chain(&snapshot.restorable)
        .filter_map(|agent| agent["id"].as_str().map(str::to_owned)).collect();
    for (destination, source) in [
        (&mut snapshot.agents, &existing.agents),
        (&mut snapshot.archived, &existing.archived),
        (&mut snapshot.restorable, &existing.restorable),
    ] {
        destination.extend(source.iter().filter(|agent| agent["id"].as_str().is_none_or(|id|
            !included.contains(id) && !removals.is_some_and(|ids| ids.contains(id))
        )).cloned());
    }
}

fn preserve_unchanged_fields(
    row: &mut serde_json::Map<String, serde_json::Value>,
    previous: &serde_json::Value,
    fields: &[&str],
    changes_map: Option<&HashMap<String, Vec<String>>>,
    agent_id: &str,
    require_present_when_untracked: bool,
) {
    let changes = changes_map.and_then(|c| c.get(agent_id));
    for &field in fields {
        let edited = if changes_map.is_some() {
            changes.is_some_and(|c| c.iter().any(|key| key == field))
        } else if require_present_when_untracked {
            row.contains_key(field)
        } else {
            true
        };
        if !edited && row.get(field) != previous.get(field) {
            if let Some(value) = previous.get(field) {
                row.insert(field.to_string(), value.clone());
            } else {
                row.remove(field);
            }
        }
    }
}

fn protect_server_owned_agent_fields(
    state: &AppState,
    row: &mut serde_json::Map<String, serde_json::Value>,
    reg_entry: Option<&serde_json::Map<String, serde_json::Value>>,
    previous: Option<&serde_json::Value>,
    hook_sid: Option<&str>,
) {
    let Some(id) = row.get("id").and_then(serde_json::Value::as_str).map(str::to_string) else {
        return;
    };
    let pty_live = !id.is_empty() && state.pty.info(&format!("pty-{id}")).is_some();

    let lookup = |key: &str| -> Option<serde_json::Value> {
        reg_entry
            .and_then(|m| m.get(key))
            .filter(|v| !v.is_null() && !matches!(v, serde_json::Value::String(s) if s.is_empty()))
            .cloned()
            .or_else(|| {
                previous
                    .and_then(|p| p.get(key))
                    .filter(|v| {
                        !v.is_null() && !matches!(v, serde_json::Value::String(s) if s.is_empty())
                    })
                    .cloned()
            })
    };

    if let Some(sid) = hook_sid
        .filter(|s| !s.is_empty())
        .map(|s| serde_json::Value::String(s.to_string()))
        .or_else(|| lookup("sessionId"))
    {
        let incoming_missing = row
            .get("sessionId")
            .is_none_or(|v| v.is_null() || matches!(v, serde_json::Value::String(s) if s.is_empty()));
        if pty_live || incoming_missing {
            row.insert("sessionId".to_string(), sid);
        }
    }

    for key in ["contextTokens", "startedAt", "usd", "tokens"] {
        let incoming_missing = row.get(key).is_none_or(serde_json::Value::is_null);
        if (pty_live || incoming_missing)
            && let Some(val) = lookup(key)
        {
            row.insert(key.to_string(), val);
        }
    }

    if pty_live {
        row.insert("sleeping".to_string(), serde_json::Value::Bool(false));
        row.insert("stopped".to_string(), serde_json::Value::Bool(false));
        for key in ["status", "action", "ptyId", "exit", "pid"] {
            if let Some(val) = lookup(key) {
                row.insert(key.to_string(), val);
            }
        }
        if row.get("status").and_then(serde_json::Value::as_str) == Some("sleeping") {
            row.insert("status".to_string(), serde_json::json!("idle"));
        }
    }
}

fn archive_finished_temps(snapshot: &mut RosterSnapshot, registry: &serde_json::Value) -> bool {
    let mut archived = Vec::new();
    for rows in [&mut snapshot.agents, &mut snapshot.restorable] {
        rows.retain(|row| {
            let Some(id) = row["id"].as_str() else { return true; };
            let agent = &registry["agents"][id];
            if !md_hive::roster::temp_has_finished(agent) {
                return true;
            }
            let mut row = row.clone();
            row["archived"] = serde_json::json!(true);
            row["stopped"] = serde_json::json!(true);
            row["sleeping"] = serde_json::json!(false);
            row["status"] = agent["status"].clone();
            archived.push(row);
            false
        });
    }
    let changed = !archived.is_empty();
    for row in archived {
        if !snapshot.archived.iter().any(|existing| existing["id"] == row["id"]) {
            snapshot.archived.push(row);
        }
    }
    changed
}

pub(crate) fn reconcile_finished_temps(state: &AppState) {
    let Some(home) = state.harness_home() else { return; };
    let mut roster = state.roster.lock();
    let Some(mut snapshot) = roster.read(Some(&home)) else { return; };
    let mut hive = state.hive.lock();
    let registry = hive.registry();
    if archive_finished_temps(&mut snapshot, &registry) && roster.write(Some(&home), &snapshot).ok {
        let _ = hive.sync_roster(&snapshot.agents, &snapshot.archived);
        drop(hive);
        drop(roster);
        state.emit("roster:updated", serde_json::json!({ "count": snapshot.entry_count() }));
    }
}

async fn roster_put(
    State(state): State<AppState>,
    headers: axum::http::HeaderMap,
    Json(RosterWriteRequest { snapshot: mut snap, look_changes, agent_changes, removed_agent_ids }): Json<RosterWriteRequest>,
) -> axum::response::Response {
    let Ok(_maintenance) = state.maintenance.try_read() else {
        return (StatusCode::CONFLICT, Json(serde_json::json!({
            "ok": false, "error": "Office is applying a workspace change. Retry the roster update shortly."
        }))).into_response();
    };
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
    let hook_sessions = state.hooks.session_by_id.lock().clone();
    let res = {
        let mut store = state.roster.lock();
        let mut hive = state.hive.lock();
        hive.set_home(home.clone());
        let reg_val = hive.registry();
        let reg_agents = reg_val.get("agents").and_then(serde_json::Value::as_object);
        let existing = store.read(home.as_deref());
        if snap.entry_count() == 0 && removed_agent_ids.as_ref().is_none_or(HashSet::is_empty)
            && existing.as_ref().is_some_and(|roster| roster.entry_count() > 0)
        {
            return Json(store.write(home.as_deref(), &snap)).into_response();
        }
        let browser_write = removed_agent_ids.is_some() || agent_changes.is_some() || look_changes.is_some();
        if browser_write && let Some(existing) = &existing {
            // A browser can boot or reload with a partial snapshot. Omission
            // from that snapshot is not an instruction to delete an agent.
            retain_omitted_agents(&mut snap, existing, removed_agent_ids.as_ref());
        }
        let previous_agents: HashMap<_, _> = existing
            .as_ref()
            .map(|ex| {
                ex.agents
                    .iter()
                    .chain(&ex.archived)
                    .chain(&ex.restorable)
                    .filter_map(|agent| Some((agent.get("id")?.as_str()?, agent)))
                    .collect()
            })
            .unwrap_or_default();

        // Forget removes the roster row but keeps the archived registry history.
        // A late browser mirror must not copy that history back into the archive.
        if browser_write && existing.is_some() {
            snap.archived.retain(|row| row["id"].as_str().is_none_or(|id| {
                previous_agents.contains_key(id) || reg_val["agents"][id]["archived"] != true
            }));
        }
        archive_finished_temps(&mut snap, &reg_val);
        for agent in snap.agents.iter_mut().chain(&mut snap.archived).chain(&mut snap.restorable) {
            let Some(row) = agent.as_object_mut() else { continue };
            let Some(id) = row.get("id").and_then(serde_json::Value::as_str).map(str::to_string) else {
                continue;
            };
            let prev = previous_agents.get(id.as_str()).copied();
            let reg_entry = reg_agents.and_then(|m| m.get(&id)).and_then(serde_json::Value::as_object);
            if let Some(previous) = prev {
                preserve_unchanged_fields(
                    row,
                    previous,
                    &["character", "accent", "appearanceByTheme"],
                    look_changes.as_ref(),
                    &id,
                    true,
                );
                // Applying a profile writes its identity and instructions together. A
                // browser still displaying the former role cannot edit that new profile.
                if agent_changes.is_some() && previous.get("agentFile").is_some()
                    && previous.get("agentFile") != row.get("agentFile")
                {
                    for field in ["agentFile", "capabilities", "description", "goal"] {
                        if let Some(value) = previous.get(field) {
                            row.insert(field.into(), value.clone());
                        } else {
                            row.remove(field);
                        }
                    }
                }
                preserve_unchanged_fields(
                    row,
                    previous,
                    &["cwd", "model", "provider", "agentFile", "capabilities", "description", "goal"],
                    agent_changes.as_ref(),
                    &id,
                    false,
                );
            }
            protect_server_owned_agent_fields(
                &state,
                row,
                reg_entry,
                prev,
                hook_sessions.get(&id).map(String::as_str),
            );
        }
        if let Some(ref existing) = existing {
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
        let explicit_empty = snap.entry_count() == 0 && removed_agent_ids.as_ref().is_some_and(|ids| {
            existing.as_ref().is_some_and(|existing| existing.entry_count() > 0
                && existing.agents.iter().chain(&existing.archived).chain(&existing.restorable)
                    .all(|agent| agent["id"].as_str().is_some_and(|id| ids.contains(id))))
        });
        let res = if explicit_empty {
            store.write_after_explicit_removal(home.as_deref(), &snap)
        } else {
            store.write(home.as_deref(), &snap)
        };
        if res.ok {
            let _ = hive.sync_roster(&snap.agents, &snap.archived);
        }
        res
    };
    if res.ok {
        state.fleet_sync.notify_dirty(&state, false);
        state.emit(
            "roster:updated",
            serde_json::json!({ "count": snap.entry_count() }),
        );
    }
    Json(res).into_response()
}

async fn roster_agent_patch(
    Path(id): Path<String>,
    State(state): State<AppState>,
    Json(patch_val): Json<serde_json::Value>,
) -> axum::response::Response {
    let Ok(_maintenance) = state.maintenance.try_read() else {
        return (StatusCode::CONFLICT, Json(serde_json::json!({
            "ok": false, "error": "Office is applying a workspace change. Retry the roster update shortly."
        }))).into_response();
    };
    let Some(patch_obj) = patch_val.as_object() else {
        return (
            StatusCode::BAD_REQUEST,
            Json(serde_json::json!({ "ok": false, "error": "expected object patch" })),
        )
            .into_response();
    };
    let home = state.harness_home();
    let hook_sessions = state.hooks.session_by_id.lock().clone();
    let mut store = state.roster.lock();
    let Some(mut snap) = store.read(home.as_deref()) else {
        return (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "ok": false, "error": "roster not found" })),
        )
            .into_response();
    };

    const ALLOWED_KEYS: &[&str] = &[
        "name",
        "character",
        "accent",
        "appearanceByTheme",
        "role",
        "goal",
        "provider",
        "model",
        "cwd",
        "sleeping",
        "onHold",
        "manualWakeOnly",
        "sleepLocked",
        "autoStart",
    ];
    let Some(target) = snap
        .agents
        .iter_mut()
        .chain(&mut snap.archived)
        .find(|a| a.get("id").and_then(serde_json::Value::as_str) == Some(id.as_str()))
    else {
        return (
            StatusCode::NOT_FOUND,
            Json(serde_json::json!({ "ok": false, "error": "agent not found" })),
        )
            .into_response();
    };
    let Some(row) = target.as_object_mut() else {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    };
    let prev = serde_json::Value::Object(row.clone());
    for (k, v) in patch_obj {
        if ALLOWED_KEYS.contains(&k.as_str()) {
            if v.is_null() {
                row.remove(k);
            } else {
                row.insert(k.clone(), v.clone());
            }
        }
    }
    let clear_model = patch_obj
        .get("model")
        .is_some_and(|v| v.is_null() || v.as_str().is_some_and(|s| s.trim().is_empty()));
    let provider_changed = patch_obj.contains_key("provider")
        && prev.get("provider") != row.get("provider");
    if clear_model || (provider_changed && !patch_obj.contains_key("model")) {
        row.remove("model");
    }
    if provider_changed {
        row.remove("sessionId");
        row.remove("spawnedProvider");
        row.remove("command");
    }
    let reg_val = {
        let mut hive = state.hive.lock();
        hive.set_home(home.clone());
        hive.registry()
    };
    let reg_entry = reg_val
        .get("agents")
        .and_then(|a| a.get(&id))
        .and_then(serde_json::Value::as_object);
    protect_server_owned_agent_fields(
        &state,
        row,
        reg_entry,
        Some(&prev),
        hook_sessions.get(&id).map(String::as_str),
    );
    let model_or_provider_changed = patch_obj.contains_key("model") || provider_changed;
    let updated_agent = serde_json::Value::Object(row.clone());

    let write_res = store.write(home.as_deref(), &snap);
    drop(store);
    if write_res.ok {
        if model_or_provider_changed {
            state.clear_quota_pause_for(&id);
            if let Some(ref h) = home {
                crate::opencode_delivery::clear_saved_opencode_sessions(
                    &h.join("hive/agents").join(&id),
                );
            }
        }
        let mut hive = state.hive.lock();
        hive.set_home(home.clone());
        if clear_model || (provider_changed && !patch_obj.contains_key("model")) {
            let _ = hive.patch_agent_field(&id, "model", None);
            for w in state.workers.lock().iter_mut() {
                if w.worker_id == id {
                    w.model = None;
                }
            }
        } else if let Some(new_model) = updated_agent
            .get("model")
            .and_then(serde_json::Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
        {
            let _ = hive.patch_agent_field(
                &id,
                "model",
                Some(serde_json::Value::String(new_model.to_string())),
            );
            for w in state.workers.lock().iter_mut() {
                if w.worker_id == id {
                    w.model = Some(new_model.to_string());
                }
            }
        }
        let _ = hive.sync_roster(&snap.agents, &snap.archived);
    }
    if write_res.ok {
        if model_or_provider_changed {
            crate::hive_bootstrap::sync_fleet_json(&state);
        }
        state.fleet_sync.notify_dirty(&state, model_or_provider_changed);
        state.emit(
            "roster:updated",
            serde_json::json!({ "count": snap.entry_count(), "agentId": id }),
        );
    }
    Json(serde_json::json!({ "ok": write_res.ok, "agent": updated_agent })).into_response()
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

pub(crate) fn core_router() -> Router<AppState> {
    Router::new()
        .route("/health", get(health))
        .route("/ready", get(readiness::ready))
        .route("/api/v1/info", get(app_info))
        .route("/api/v1/startup", get(startup_snapshot))
        .route("/api/v1/floor/box", get(floor_box))
        .route("/api/v1/floor/switch", post(floor_switch))
        .route("/api/v1/reset", post(reset_all))
        .route("/api/v1/config", get(config_get).patch(config_update))
        .route("/api/v1/config/ensure-home", post(config_ensure_home))
        .route("/api/v1/integrity/issues", get(integrity_issues))
        .route("/api/v1/roster", get(roster_get).put(roster_put))
        .route("/api/v1/roster/agents/{id}", patch(roster_agent_patch))
        .route("/api/v1/history", get(history_list).post(history_add))
}

#[cfg(test)]
mod reset_epoch_tests {
    use super::*;

    #[tokio::test]
    async fn reset_epoch_survives_server_restart_and_another_reset() {
        let scratch = crate::routes_backup::ScratchDir::new(
            &std::env::temp_dir(), "md-reset-epoch",
        ).unwrap();
        let state = AppState::test_in(&scratch.0);
        let lock = scratch.0.join(".office.lock");
        std::fs::write(&lock, b"owned").unwrap();
        assert_eq!(reset_all(State(state.clone())).await.0["epoch"], 1);
        assert_eq!(std::fs::read(&lock).unwrap(), b"owned");
        drop(state);

        let restarted = AppState::test_in(&scratch.0);
        assert_eq!(restarted.reset_epoch.load(std::sync::atomic::Ordering::SeqCst), 1);
        assert_eq!(reset_all(State(restarted)).await.0["epoch"], 2);
        assert_eq!(crate::state::load_reset_epoch(&scratch.0), 2);
    }
}
