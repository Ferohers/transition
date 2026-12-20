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
        let mut overview = opencode_settings::build_overview_with_agents(
            dir,
            &agent_dirs,
            installed,
            version,
            available_secrets,
            &crate::hive_bootstrap::read_authenticated_opencode_mcp_names(),
        );
        annotate_live_mcps(&mut overview, &crate::routes_diagnostics::collect_floor_mcp_summary(&state));
        Ok(overview)
    })
    .await
}

fn annotate_live_mcps(overview: &mut Value, floor: &Value) {
    let (Some(rows), Some(agents)) = (overview["mcps"].as_array_mut(), floor["agents"].as_object()) else {
        return;
    };
    for row in rows {
        if row["disabled"] == true || row["type"] != "remote" { continue; }
        let Some(name) = row["name"].as_str() else { continue; };
        let mut live: Vec<&str> = agents.values().filter_map(|agent| {
            let connected = agent["provider"] == "opencode"
                && agent["connected"].as_array().is_some_and(|ids| ids.iter().any(|id|
                    id.as_str().is_some_and(|id| id.eq_ignore_ascii_case(name))));
            connected.then(|| agent["name"].as_str()).flatten()
        }).collect();
        if !live.is_empty() {
            live.sort_unstable();
            live.dedup();
            row["liveAgents"] = json!(live);
        } else {
            let needs_auth = agents.values().any(|agent| {
                agent["provider"] == "opencode"
                    && agent["observations"].as_object().is_some_and(|obs| {
                        obs.iter().any(|(k, v)| {
                            k.eq_ignore_ascii_case(name)
                                && v.get("status").and_then(Value::as_str) == Some("needs_auth")
                        })
                    })
            });
            if needs_auth {
                row["connected"] = json!(false);
            }
        }
    }
}

#[cfg(test)]
mod live_mcp_tests {
    #[test]
    fn worker_keeps_registered_public_client_when_a_profile_uses_an_alias() {
        let url = "https://mcp.leonardo.ai/v2/mcp";
        let cfg = serde_json::json!({
            "type": "remote", "url": url,
            "oauth": {"client_id":"office-test","callback_port":8787,
                "redirect_uri":"http://localhost:8787/callback","scope":"mcp.generate"}
        });
        let global = std::collections::BTreeMap::from([("leonardo".into(), cfg.clone())]);
        let profile = crate::provider_bridges::ResolvedMcpServer {
            id: "leonardo-ai".into(),
            url: Some(format!("{url}/")),
            command: String::new(),
            args: Vec::new(),
            env: std::collections::BTreeMap::new(),
        };
        let merged = crate::provider_bridges_opencode::merge_opencode_mcp_servers_with_auth(
            global, &[profile], &Default::default(),
        );
        assert_eq!(merged.len(), 1);
        assert_eq!(merged["leonardo"], cfg);
    }

    #[test]
    fn remote_status_distinguishes_live_connection_from_saved_auth() {
        let mut overview = serde_json::json!({"mcps":[
            {"name":"parallel-search","type":"remote","connected":false},
            {"name":"disabled","type":"remote","disabled":true}
        ]});
        let floor = serde_json::json!({"agents":{"designer":{
            "name":"Design Chick","provider":"opencode","connected":["Parallel-Search","disabled"]
        }}});
        super::annotate_live_mcps(&mut overview, &floor);
        assert_eq!(overview["mcps"][0]["liveAgents"], serde_json::json!(["Design Chick"]));
        assert_eq!(overview["mcps"][0]["connected"], false);
        assert!(overview["mcps"][1]["liveAgents"].is_null());
    }

    #[test]
    fn live_needs_auth_overrides_stale_saved_oauth_token() {
        let mut overview = serde_json::json!({"mcps":[
            {"name":"canva","type":"remote","connected":true}
        ]});
        let floor = serde_json::json!({"agents":{"designer":{
            "name":"Design Chick",
            "provider":"opencode",
            "connected":[],
            "observations":{"canva":{"status":"needs_auth"}}
        }}});
        super::annotate_live_mcps(&mut overview, &floor);
        assert_eq!(overview["mcps"][0]["connected"], false);
        assert!(overview["mcps"][0]["liveAgents"].is_null());
    }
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

fn notify_opencode_mcp_changed(state: &AppState) {
    state.fleet_sync.notify_dirty(state, true);
    if let Ok(val) = serde_json::to_value(state.config.lock().read()) {
        state.emit("config:changed", val);
    }
}

async fn upsert_mcp(State(state): State<AppState>, Json(req): Json<UpsertMcpReq>) -> Json<Value> {
    let res = run_opencode_dir("Could not save MCP server.", move |dir| {
        opencode_settings::upsert_mcp_in_dir(dir, req)
    })
    .await;
    if res.0.get("ok").and_then(Value::as_bool) == Some(true) {
        notify_opencode_mcp_changed(&state);
    }
    res
}

async fn delete_mcp(State(state): State<AppState>, Path(name): Path<String>) -> Json<Value> {
    let harness_home = state.harness_home();
    let res = run_opencode_dir("Could not remove MCP server.", move |dir| {
        let agent_dirs = opencode_settings::collect_agent_opencode_dirs(harness_home.as_deref());
        opencode_settings::remove_mcp_from_scopes(dir, &agent_dirs, &name)
    })
    .await;
    if res.0.get("ok").and_then(Value::as_bool) == Some(true) {
        notify_opencode_mcp_changed(&state);
    }
    res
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
