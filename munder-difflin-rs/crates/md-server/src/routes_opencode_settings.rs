//! HTTP routes for on-demand OpenCode settings and MCP sign-in.

use crate::state::AppState;
use axum::extract::{Extension, Path, State};
use axum::routing::{delete, get, post};
use axum::{Json, Router};
use md_providers::opencode_mcp_auth::{self, McpAuthStore};
use md_providers::opencode_settings::{self, UpsertMcpReq, UpsertProviderReq};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::path::{Path as FsPath, PathBuf};
use uuid::Uuid;

static OPENCODE_SETTINGS_LOCK: parking_lot::Mutex<()> = parking_lot::Mutex::new(());

fn opencode_config_dir() -> Option<PathBuf> {
    let home = dirs::home_dir();
    let xdg = std::env::var_os("XDG_CONFIG_HOME").map(PathBuf::from);
    md_providers::opencode_config::user_config_dir(home.as_deref(), xdg.as_deref())
}

async fn run_opencode_dir(
    fallback_err: &'static str,
    op: impl FnOnce(&FsPath) -> Result<Value, String> + Send + 'static,
) -> Json<Value> {
    Json(
        tokio::task::spawn_blocking(move || {
            // Keep reads, backup creation, and the resulting write in one
            // transaction when requests edit the same user configuration.
            let _guard = OPENCODE_SETTINGS_LOCK.lock();
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            match op(&dir) {
                Ok(v) => v,
                Err(e) => json!({ "ok": false, "error": e }),
            }
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": fallback_err })),
    )
}

async fn get_overview(State(state): State<AppState>) -> Json<Value> {
    let caps = state.provider_registry.capabilities("opencode");
    let installed = caps.detected_version.is_some();
    let version = caps.detected_version.map(|v| v.raw);
    let available_secrets: Vec<String> = state
        .secrets
        .lock()
        .list_metadata()
        .into_iter()
        .filter(|m| m.kind == "custom")
        .map(|m| m.key_ref)
        .collect();
    let harness_home = state.harness_home();
    run_opencode_dir("Could not inspect OpenCode config.", move |dir| {
        let agent_dirs = opencode_settings::collect_agent_opencode_dirs(harness_home.as_deref());
        Ok(opencode_settings::build_overview_with_agents(
            dir,
            &agent_dirs,
            installed,
            version,
            available_secrets,
            &crate::hive_bootstrap::read_authenticated_opencode_mcp_names(),
        ))
    })
    .await
}

async fn upsert_provider(Json(req): Json<UpsertProviderReq>) -> Json<Value> {
    run_opencode_dir("Could not save provider.", move |dir| {
        opencode_settings::upsert_provider_in_dir(dir, req)
    })
    .await
}

async fn delete_provider(Path(id): Path<String>) -> Json<Value> {
    run_opencode_dir("Could not remove provider.", move |dir| {
        opencode_settings::remove_provider_in_dir(dir, &id)
    })
    .await
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct SaveApiKeyReq {
    api_key: String,
}

async fn save_provider_key(Path(id): Path<String>, Json(req): Json<SaveApiKeyReq>) -> Json<Value> {
    run_opencode_dir("Could not update API key.", move |dir| {
        opencode_settings::save_api_key_in_dir(dir, &id, &req.api_key)
    })
    .await
}

async fn create_manual_backup() -> Json<Value> {
    run_opencode_dir("Could not create backup.", opencode_settings::create_backup).await
}

#[derive(Deserialize)]
struct RestoreReq {
    name: String,
}

async fn restore_backup(Json(req): Json<RestoreReq>) -> Json<Value> {
    run_opencode_dir("Could not restore backup.", move |dir| {
        opencode_settings::restore_backup(dir, req.name.trim())
    })
    .await
}

async fn delete_backup(Path(name): Path<String>) -> Json<Value> {
    run_opencode_dir("Could not remove backup.", move |dir| {
        opencode_settings::delete_backup(dir, name.trim())
    })
    .await
}

async fn upsert_mcp(Json(req): Json<UpsertMcpReq>) -> Json<Value> {
    run_opencode_dir("Could not save MCP server.", move |dir| {
        opencode_settings::upsert_mcp_in_dir(dir, req)
    })
    .await
}

async fn delete_mcp(State(state): State<AppState>, Path(name): Path<String>) -> Json<Value> {
    let harness_home = state.harness_home();
    run_opencode_dir("Could not remove MCP server.", move |dir| {
        let agent_dirs = opencode_settings::collect_agent_opencode_dirs(harness_home.as_deref());
        opencode_settings::remove_mcp_from_scopes(dir, &agent_dirs, &name)
    })
    .await
}

fn auth_result(result: Result<impl Serialize, String>) -> Json<Value> {
    Json(match result {
        Ok(status) => serde_json::to_value(status)
            .unwrap_or_else(|_| json!({ "ok": false, "error": "Serialization error" })),
        Err(error) => json!({ "ok": false, "error": error }),
    })
}

async fn start_mcp_auth(
    Path(name): Path<String>,
    Extension(store): Extension<McpAuthStore>,
) -> Json<Value> {
    if !opencode_mcp_auth::valid_mcp_name(&name) {
        return Json(json!({ "ok": false, "error": "Invalid MCP name." }));
    }
    let Some(binary) = md_pty::manager::resolve_command("opencode") else {
        return Json(json!({ "ok": false, "error": "OpenCode CLI is not installed." }));
    };
    auth_result(Ok(store.start(binary, name)))
}

async fn mcp_auth_status(
    Path(id): Path<String>,
    Extension(store): Extension<McpAuthStore>,
) -> Json<Value> {
    let Ok(id) = Uuid::parse_str(&id) else {
        return Json(json!({ "ok": false, "error": "Invalid sign-in ID." }));
    };
    auth_result(store.status(id))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct McpCallbackReq {
    callback_url: String,
}

async fn submit_mcp_auth_callback(
    Path(id): Path<String>,
    Extension(store): Extension<McpAuthStore>,
    Json(req): Json<McpCallbackReq>,
) -> Json<Value> {
    let Ok(id) = Uuid::parse_str(&id) else {
        return Json(json!({ "ok": false, "error": "Invalid sign-in ID." }));
    };
    auth_result(store.submit_callback(id, &req.callback_url).await)
}

async fn cancel_mcp_auth(
    Path(id): Path<String>,
    Extension(store): Extension<McpAuthStore>,
) -> Json<Value> {
    let Ok(id) = Uuid::parse_str(&id) else {
        return Json(json!({ "ok": false, "error": "Invalid sign-in ID." }));
    };
    store.cancel(id).await;
    Json(json!({ "ok": true, "phase": "cancelled" }))
}

async fn logout_mcp(Path(name): Path<String>) -> Json<Value> {
    if !opencode_mcp_auth::valid_mcp_name(&name) {
        return Json(json!({ "ok": false, "error": "Invalid MCP name." }));
    }
    let Some(binary) = md_pty::manager::resolve_command("opencode") else {
        return Json(json!({ "ok": false, "error": "OpenCode CLI is not installed." }));
    };
    auth_result(
        opencode_mcp_auth::logout(&binary, &name)
            .await
            .map(|()| json!({ "ok": true, "loggedOut": name })),
    )
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/opencode/overview", get(get_overview))
        .route("/api/v1/opencode/providers", post(upsert_provider))
        .route("/api/v1/opencode/providers/{id}", delete(delete_provider))
        .route(
            "/api/v1/opencode/providers/{id}/key",
            post(save_provider_key),
        )
        .route("/api/v1/opencode/mcps", post(upsert_mcp))
        .route("/api/v1/opencode/mcps/{name}", delete(delete_mcp))
        .route("/api/v1/opencode/mcps/{name}/auth", post(start_mcp_auth))
        .route("/api/v1/opencode/mcps/{name}/logout", post(logout_mcp))
        .route(
            "/api/v1/opencode/mcps/auth/{id}",
            get(mcp_auth_status)
                .post(submit_mcp_auth_callback)
                .delete(cancel_mcp_auth),
        )
        .route("/api/v1/opencode/backup", post(create_manual_backup))
        .route("/api/v1/opencode/backups/{name}", delete(delete_backup))
        .route("/api/v1/opencode/restore", post(restore_backup))
        .layer(Extension(McpAuthStore::default()))
}
