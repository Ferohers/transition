pub mod delivery_actor;
mod opencode_delivery;
pub mod error;
pub mod fleet_sync;
pub mod hive_bootstrap;
mod agy_acp_delivery;
mod agy_context;
mod hive_commands_md;
mod hive_hire;
pub mod hive_poller;
mod floor_store;
mod hive_poller_maintenance;
mod hive_poller_wake;
pub mod hive_spawn_hire;
pub mod memory_automation;
mod office_memory;
pub mod provider_bridges;
mod provider_bridges_opencode;
mod role_profiles;
pub mod routes_agent_file;
mod routes_agent_file_plan;
mod routes_avatars;
pub mod routes_backup;
mod routes_backup_restore;
mod routes_browser;
#[doc(hidden)]
pub use routes_browser::profile::launch_if_requested;
pub mod routes_catalog;
mod routes_catalog_capabilities;
mod routes_catalog_models;
mod routes_core;
pub mod routes_diagnostics;
mod routes_fs_git;
pub mod routes_hive;
pub mod routes_hive_delivery;
mod routes_hive_hooks;
mod routes_hive_orchestration;
mod task_stop;
mod routes_integrations;
mod routes_memory_kg;
mod routes_opencode_settings;
mod routes_projects;
mod resident_identity;
mod routes_pty;
mod terminal_activity;
mod routes_share;
mod routes_sign_in;
mod routes_voice;
mod routes_silenced;
mod routes_simulation;
mod routes_skill_history;
mod routes_skill_proposals;
mod routes_tool_approvals;
mod routes_usage_memory_kg;
mod routes_workbench;
mod blockers;
pub mod browser_manage;
mod mission_schedule;
mod routes_agent_workspaces;
mod resident_reassignment;
mod routes_brand_kit;
mod routes_workspaces;
mod security;
mod skills_upstream;
pub mod state;
mod temp_completion;
pub mod temp_shortcuts;
pub mod worker_lifecycle;
mod worker_runner;
mod worker_worktree;

pub(crate) use routes_core::with_merged_context_trigger;
pub use routes_pty::pty_replay_offset;

use anyhow::Context;
use axum::{
    Extension, Json, Router,
    extract::State,
    http::StatusCode,
    response::{Html, IntoResponse, Response},
    routing::get,
};
use md_core::config::{ConfigStore, default_data_dir};
use md_db::PersistStore;
use md_hive::{
    breaker::CircuitBreaker,
    control::ControlRegistry,
    hooks::HookEngine,
    manager::HiveManager,
    roster::RosterStore,
    switch_clear::{AskedCompact, SwitchClear},
    wake_filing::WakeFiling,
};
use md_pty::{
    manager::{PtyEvent, PtyManager},
    submitter::{PtySubmitter, TerminalProbes},
};
use state::{AppState, EndedAgentRecord, IdeState, ServerEvent};
use std::collections::HashMap;
use std::net::{IpAddr, Ipv4Addr, SocketAddr};
use std::path::PathBuf;
use parking_lot::Mutex;
use std::sync::Arc;
use tokio::sync::broadcast;
use tower_http::trace::TraceLayer;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};
use tower_http::services::{ServeDir, ServeFile};

fn spawn_pty_event_forwarder(state: &AppState) {
    let mut rx = state.pty.subscribe();
    let mut exits = state.pty.subscribe_exits();
    let st = state.clone();
    let workers = state.workers.clone();
    let wake_filing = state.wake_filing.clone();
    let switch_clear = state.switch_clear.clone();
    let asked_compact = state.asked_compact.clone();
    let ended_agents = state.ended_agents.clone();
    let pty = state.pty.clone();
    let submitter = state.submitter.clone();
    let events_tx = state.events_tx.clone();
    tokio::spawn(async move {
        // ptyId -> stream id for the one-shot free-message signal. Re-armed when
        // the newest screen no longer shows the notice (new prompt / reset passed).
        let mut credit_notified = HashMap::<String, String>::new();
        let mut activity = HashMap::new();
        let mut changed_terminals = std::collections::HashSet::<String>::new();
        let mut sample_timer = tokio::time::interval(std::time::Duration::from_millis(250));
        sample_timer.set_missed_tick_behavior(tokio::time::MissedTickBehavior::Skip);
        loop {
            let event = tokio::select! {
                Some(exit) = exits.recv() => Ok(exit),
                event = rx.recv() => match event {
                    Ok(PtyEvent::Exit { .. }) => continue,
                    other => other,
                },
                _ = sample_timer.tick(), if !changed_terminals.is_empty() => {
                    for id in changed_terminals.drain() {
                        let Some(lines) = pty.screen_lines(&id) else { continue };
                        let next = crate::terminal_activity::terminal_activity(&lines);
                        if activity.get(&id) != Some(&next) {
                            st.emit("pty:activity", serde_json::json!({
                                "ptyId": id, "activity": next, "at": md_core::time::now_ms(),
                            }));
                            activity.insert(id, next);
                        }
                    }
                    continue;
                }
            };
            match event {
                Ok(PtyEvent::Data {
                    id,
                    data,
                    stream_id,
                    ..
                }) => {
                    // The hook-review branch below moves `stream_id`; keep a clone
                    // for the independent free-message dedupe key.
                    let credit_stream = stream_id.clone();
                    changed_terminals.insert(id.clone());
                    // Terminal chunks stream exclusively via dedicated `/ws/pty/{id}` sockets;
                    // forwarding high-frequency TUI redraws into `events_tx` overflows `/ws/events`
                    // and drops critical `hive:hookEvent` (`Stop`) updates.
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
                Ok(PtyEvent::Retired { id, generation }) => {
                    if pty.active_generation(&id).is_none_or(|g| g <= generation) {
                        activity.remove(&id);
                        changed_terminals.remove(&id);
                        credit_notified.remove(&id);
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
                    let _guard = st.maintenance.read().await;
                    if pty.active_generation(&id).is_some_and(|g| g > generation) { continue; }
                    activity.remove(&id);
                    changed_terminals.remove(&id);
                    credit_notified.remove(&id);
                    if pty.generation_retired(generation) { continue; }
                    st.delivery.native.end(&id, generation);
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
                    asked_compact.lock().forget(&agent_id);
                    submitter.forget_pty(&id);
                    let exited_at = md_core::time::now_ms();
                    if is_worker {
                        pty.forget_pty(&id);
                    } else {
                        let mut ended = ended_agents.lock();
                        ended.insert(
                            agent_id.clone(),
                            EndedAgentRecord {
                                agent_id: agent_id.clone(),
                                exit_code,
                                signal: signal.clone(),
                                print_mode: false,
                                at: exited_at,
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
                            "at": exited_at,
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

mod web_release;

async fn index_html(axum::Extension(release): axum::Extension<Option<web_release::WebRelease>>) -> impl IntoResponse {
    let p = web_root().join("index.html");
    let html = tokio::fs::read_to_string(&p)
        .await
        .unwrap_or_else(|_| include_str!("../static/index.html").to_string());
    let html = release.as_ref().map(|release| release.render(&html)).unwrap_or(html);
    ([(axum::http::header::CACHE_CONTROL, "no-store")], Html(html))
}

async fn ide_html(axum::Extension(release): axum::Extension<Option<web_release::WebRelease>>) -> impl IntoResponse {
    let p = web_root().join("ide.html");
    let html = tokio::fs::read_to_string(&p)
        .await
        .unwrap_or_else(|_| "<!doctype html><body>IDE bundle missing</body>".to_string());
    let html = release.as_ref().map(|release| release.render(&html)).unwrap_or(html);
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

async fn no_store_response(
    req: axum::extract::Request,
    next: axum::middleware::Next,
) -> Response {
    let mut res = next.run(req).await;
    res.headers_mut().insert(
        axum::http::header::CACHE_CONTROL,
        axum::http::HeaderValue::from_static("no-store"),
    );
    res
}

fn no_store_dir(dir: PathBuf) -> Router<AppState> {
    Router::new()
        .fallback_service(ServeDir::new(dir))
        .layer(axum::middleware::from_fn(no_store_response))
}

async fn workspace_maintenance_guard(
    State(state): State<AppState>,
    request: axum::extract::Request,
    next: axum::middleware::Next,
) -> Response {
    let path = request.uri().path();
    if path != "/health" && state.recovery_lock.lock().is_some() {
        return (axum::http::StatusCode::SERVICE_UNAVAILABLE, axum::Json(serde_json::json!({
            "ok": false, "error": "Workspace recovery required. Restart Office before continuing."
        }))).into_response();
    }
    if path == "/api/v1/config" && request.method() == axum::http::Method::PATCH {
        // config_update selects the guard after decoding the patch.
        return next.run(request).await;
    }
    if matches!(
        path,
        "/api/v1/backups/create"
            | "/api/v1/backups/restore"
            | "/api/v1/browser/install"
            | "/api/v1/browser/open"
            | "/api/v1/reset"
            | "/api/v1/floor/switch"
            | "/api/v1/projects/manage/remove"
            | "/api/v1/hive/assign-project"
    ) || !matches!(
        path.split('/').nth(1),
        Some("api" | "hook" | "webhooks" | "share")
    ) {
        return next.run(request).await;
    }
    // A new browser needs a coherent startup snapshot. Other requests may
    // fail fast and retry without crossing the maintenance boundary.
    let _guard = if path == "/api/v1/startup" && request.method() == axum::http::Method::GET {
        state.maintenance.read().await
    } else if let Ok(guard) = state.maintenance.try_read() {
        guard
    } else {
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
    build_router_with_origin(state, None, None, None)
}

fn build_router_with_origin(
    state: AppState,
    trusted_origin: Option<security::TrustedOrigin>,
    published_web: Option<web_release::WebRelease>,
    operator: Option<std::sync::Arc<str>>,
) -> Router {
    let web_dir = web_root();
    let assets_dir = web_dir.join("assets");
    let favicon_dir = assets_dir.join("favicon");
    let antigravity_limits = routes_usage_memory_kg::AntigravityLimitsCache::default();
    let mut router = Router::new()
        .route("/", get(index_html))
        .route("/ide", get(ide_html))
        .route("/ide.html", get(ide_html))
        .route("/office-static/{revision}/{*name}", get(web_release::asset))
        .route("/cth-web.js", get(cth_web_js))
        .route("/cth-web-20261202-1.js", get(cth_web_js))
        .route("/cth-web-20261201-1.js", get(cth_web_js))
        .route("/cth-web-20261130-7.js", get(cth_web_js))
        .route("/cth-web-20261130-6.js", get(cth_web_js))
        .route("/cth-web-20261130-5.js", get(cth_web_js))
        .route("/cth-web-20261129-4.js", get(cth_web_js))
        .route("/cth-web-20261129-3.js", get(cth_web_js))
        .route("/cth-web-20261129-2.js", get(cth_web_js))
        .route("/static/styles.css", get(assets_styles))
        .route("/static/app.js", get(assets_app_js))
        .nest_service("/assets-20261202-2", ServeDir::new(&assets_dir))
        .nest_service("/assets-20261202-1", ServeDir::new(&assets_dir))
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
        .nest("/src-20261202-1", no_store_dir(web_dir.join("src")))
        .nest("/src", no_store_dir(web_dir.join("src")));
    for file in [
        "favicon.ico",
        "favicon-16x16.png",
        "favicon-32x32.png",
        "apple-touch-icon.png",
        "android-chrome-192x192.png",
        "android-chrome-512x512.png",
        "site.webmanifest",
    ] {
        router = router.route_service(
            &format!("/{file}"),
            ServeFile::new(favicon_dir.join(file)),
        );
    }
    router
        .merge(routes_core::core_router())
        .merge(routes_pty::pty_router())
        .merge(routes_avatars::router())
        .merge(routes_hive::hive_router())
        .merge(routes_hive_orchestration::router())
        .merge(routes_skill_proposals::router())
        .merge(routes_tool_approvals::router())
        .merge(routes_fs_git::fs_git_router())
        .merge(routes_brand_kit::router())
        .merge(routes_silenced::silenced_router())
        .merge(
            routes_usage_memory_kg::usage_memory_kg_router()
                .layer(Extension(antigravity_limits.clone())),
        )
        .merge(routes_voice::router())
        .merge(routes_sign_in::router().layer(Extension(antigravity_limits)))
        .merge(memory_automation::router())
        .merge(office_memory::router())

        .merge(routes_integrations::integrations_router())
        .merge(routes_catalog::catalog_router())
        .merge(routes_diagnostics::router())
        .merge(blockers::router())
        .merge(routes_opencode_settings::router())
        .merge(routes_workbench::router())
        .merge(routes_simulation::router())
        .merge(routes_agent_file::agent_file_router())
        .merge(routes_backup::backup_router())
        .merge(routes_browser::router())
        .layer(axum::middleware::from_fn_with_state(
            state.clone(),
            workspace_maintenance_guard,
        ))
        .layer(axum::middleware::from_fn_with_state(
            (state.clone(), operator),
            security::office_access,
        ))
        .with_state(state)
        .layer(axum::Extension(published_web))
        .layer(axum::middleware::from_fn_with_state(
            trusted_origin,
            security::origin_guard,
        ))
        .layer(TraceLayer::new_for_http())
}

struct OfficeDataLock(std::fs::File);

impl Drop for OfficeDataLock {
    fn drop(&mut self) {
        // A concurrent fork may keep the descriptor open until exec. Release
        // ownership at shutdown instead of waiting for the last copy to close.
        if let Err(error) = self.0.unlock() {
            tracing::warn!(%error, "failed to unlock Office data on shutdown");
        }
    }
}

fn lock_office_data(dir: &std::path::Path) -> anyhow::Result<OfficeDataLock> {
    std::fs::create_dir_all(dir)?;
    let file = std::fs::File::options().create(true).truncate(false)
        .read(true).write(true).open(dir.join(".office.lock"))?;
    file.try_lock().with_context(|| format!("Cannot acquire Office data lock in {}", dir.display()))?;
    Ok(OfficeDataLock(file))
}

pub async fn run_server() -> anyhow::Result<()> {
    let mut args = std::env::args().skip(1);
    match args.next().as_deref() {
        Some("browse") => return routes_browser::agent_command(args.collect()).await,
        Some("hive") => return routes_hive_orchestration::cli_command(args.collect()).await,
        _ => {}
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
    let mut trusted_origin = match std::env::var("MD_TRUSTED_ORIGIN") {
        Ok(raw) if !raw.is_empty() => Some(raw.parse::<security::TrustedOrigin>()?),
        Ok(_) | Err(std::env::VarError::NotPresent) => None,
        Err(err) => return Err(err).context("read MD_TRUSTED_ORIGIN"),
    };
    match std::env::var("MD_TRUSTED_SHARE_PROXY_IP") {
        Ok(raw) if !raw.is_empty() => {
            let ip: IpAddr = raw.parse().context("MD_TRUSTED_SHARE_PROXY_IP must be an IP address")?;
            trusted_origin.as_mut().context("MD_TRUSTED_SHARE_PROXY_IP requires MD_TRUSTED_ORIGIN")?
                .share_proxy_ip = Some(ip.to_canonical());
        }
        Ok(_) | Err(std::env::VarError::NotPresent) => {}
        Err(err) => return Err(err).context("read MD_TRUSTED_SHARE_PROXY_IP"),
    }
    let port: u16 = std::env::var("MD_PORT")
        .ok()
        .and_then(|s| s.parse().ok())
        .unwrap_or(3110);
    // Own the socket and the state directory before recovery can wake any agents.
    let listener = tokio::net::TcpListener::bind(SocketAddr::new(bind_ip, port)).await?;
    let addr = listener.local_addr()?;
    let port = addr.port();
    let data_dir = default_data_dir();
    let _office_lock = lock_office_data(&data_dir)?;
    let mounted_home = std::env::var_os("MD_MOUNTED_HOME")
        .map(|path| std::fs::canonicalize(PathBuf::from(path)))
        .transpose()
        .context("open MD_MOUNTED_HOME")?;
    routes_backup::recover_pending_restore(&data_dir)?;
    agy_acp_delivery::recover_ticket_workspaces(&data_dir);
    let mut config = ConfigStore::new(&data_dir);
    let home = config.read().harness_home.map(PathBuf::from);
    let floor_dir = floor_store::directory(&data_dir, home.as_deref())?;
    let db = PersistStore::open(floor_dir.join("harness.db"))?;
    let reset_epoch = state::load_reset_epoch(&data_dir);
    let pty = PtyManager::new();
    let submitter = PtySubmitter::new(pty.clone());
    let control = Arc::new(Mutex::new(ControlRegistry::new()));
    let breaker = Arc::new(Mutex::new(CircuitBreaker::new()));
    let wake_filing = Arc::new(Mutex::new(WakeFiling::new()));
    let switch_clear = Arc::new(Mutex::new(SwitchClear::new()));
    let asked_compact = Arc::new(Mutex::new(AskedCompact::new()));
    let hook_token = uuid::Uuid::new_v4().to_string();
    let hooks = HookEngine::new(control.clone(), breaker.clone(), hook_token);
    let (events_tx, _) = broadcast::channel(1024);
    let workers = Arc::new(Mutex::new(Vec::new()));
    let ended_agents = Arc::new(Mutex::new(HashMap::new()));
    let secrets = md_integrations::secrets::SecretStore::open(&data_dir)
        .map_err(|e| anyhow::anyhow!(e))?;
    let webhooks = md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir));
    let workers_history_path = floor_dir.join("workers-history.json");
    let workers_history: Vec<serde_json::Value> = std::fs::read_to_string(&workers_history_path)
        .ok()
        .and_then(|s| serde_json::from_str(&s).ok())
        .unwrap_or_default();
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
        reset_epoch: Arc::new(std::sync::atomic::AtomicU64::new(reset_epoch)),
        maintenance: Arc::new(tokio::sync::RwLock::new(())),
        recovery_lock: Default::default(),
        delivery: delivery_actor::DeliveryCoordinator::new(),
        launching_agents: Default::default(),
        resident_creation: Default::default(),
        temp_launch_commands: Vec::new(),
        fleet_sync: fleet_sync::FleetSyncCoordinator::new(),
        memory: memory_automation::Automation::default(),
        events_tx,
    };
    state.fleet_sync.ensure_worker_started(&state);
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
    if let Some(ref snap) = boot_roster {
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
            .sync_roster(&snap.agents, &snap.archived);
    }
    crate::task_stop::recover_pending_stops(&state);
    if boot_roster.is_some() {
        crate::hive_bootstrap::sync_fleet_json(&state);
    }
    let (shutdown_tx, shutdown_rx) = tokio::sync::watch::channel(false);
    hive_poller::spawn_hive_poller_until(state.clone(), shutdown_rx.clone());
    state.delivery.recover_and_notify_all(&state);
    routes_core::schedule_floor_boot(&state, reset_epoch);
    routes_share::spawn_share_cleanup_until(state.clone(), shutdown_rx.clone());
    memory_automation::spawn_poller_until(state.clone(), shutdown_rx.clone());
    routes_simulation::spawn_poller_until(state.clone(), shutdown_rx);

    let shutdown_pty = state.pty.clone();
    let shutdown_delivery = state.delivery.clone();
    let browser_data_dir = state.data_dir.clone();
    tracing::info!("listening on http://{addr}");
    let published_web = match web_release::WebRelease::prepare(&web_root(), &state.data_dir) {
        Ok(release) => Some(release),
        Err(error) => {
            tracing::warn!(%error, "could not publish content-addressed Office assets");
            None
        }
    };
    let operator = std::env::var("MD_OPERATOR_PASSWORD").ok().filter(|value| !value.is_empty())
        .map(|value| security::operator_authorization(&value));
    let service = build_router_with_origin(state, trusted_origin, published_web, operator).into_make_service_with_connect_info::<SocketAddr>();
    axum::serve(listener, service)
        .with_graceful_shutdown(shutdown_signal(
            shutdown_tx,
            shutdown_pty,
            shutdown_delivery,
            browser_data_dir,
        ))
        .await?;
    Ok(())
}

async fn shutdown_signal(
    shutdown_tx: tokio::sync::watch::Sender<bool>,
    pty: PtyManager,
    delivery: delivery_actor::DeliveryCoordinator,
    browser_data_dir: PathBuf,
) {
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
    tracing::info!("shutting down; stopping pollers, actors, and live PTY sessions");
    let _ = shutdown_tx.send(true);
    delivery.clear_all();
    pty.kill_all();
    routes_browser::close_all(&browser_data_dir).await;
}

#[cfg(test)]
mod office_lock_tests {
    #[tokio::test]
    async fn terminal_exits_survive_exclusive_maintenance() {
        let (dir, home, mut state) = crate::routes_hive::tests::hive_test_state("exit-burst");
        // Match run_server. The small fixture bus holds only 32 notifications.
        state.events_tx = tokio::sync::broadcast::channel(1024).0;
        let guard = state.maintenance.write().await;
        let mut events = state.events_tx.subscribe();
        let mut raw = state.pty.subscribe();
        super::spawn_pty_event_forwarder(&state);
        let mut expected = std::collections::HashSet::new();
        for i in 0..12 {
            let id = format!("pty-burst-{i}");
            expected.insert(format!("pty:exit:{id}"));
            let opts = serde_json::from_value(serde_json::json!({
                "id": id, "cwd": home, "command": "/bin/sh", "args": ["-c", "exit 0"]
            }))
            .unwrap();
            assert!(state.pty.spawn(opts).ok);
        }
        tokio::time::timeout(std::time::Duration::from_secs(10), async {
            for _ in 0..expected.len() {
                while !matches!(raw.recv().await.unwrap(), super::PtyEvent::Exit { .. }) {}
            }
            assert!(state.ended_agents.lock().is_empty());
            drop(guard);
            while !expected.is_empty() {
                let event = events.recv().await.unwrap();
                if event.channel.starts_with("pty:exit:") {
                    assert!(expected.remove(&event.channel));
                    assert_eq!(event.payload["exitCode"], 0);
                }
            }
        })
        .await
        .unwrap();
        assert_eq!(state.ended_agents.lock().len(), 12);
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn concurrent_offices_cannot_recover_the_same_data() {
        let root = std::env::temp_dir().join(uuid::Uuid::new_v4().to_string());
        let first = super::lock_office_data(&root).unwrap();
        // A concurrent fork can retain an open descriptor until exec.
        #[cfg(unix)]
        let inherited = first.0.try_clone().unwrap();
        assert!(super::lock_office_data(&root).is_err());
        drop(first);
        let second = super::lock_office_data(&root).unwrap();
        #[cfg(unix)]
        drop(inherited);
        assert!(super::lock_office_data(&root).is_err());
        drop(second);
        std::fs::remove_dir_all(root).unwrap();
    }
}
