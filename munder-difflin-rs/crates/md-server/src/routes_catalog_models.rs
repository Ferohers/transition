//! Provider capabilities overview and installed model catalog discovery.

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Query, State},
    response::{IntoResponse, Response},
    routing::get,
};
use serde::Deserialize;
use serde_json::{Value, json};
use std::path::{Path, PathBuf};

#[derive(Deserialize)]
struct ModelCatalogQuery {
    #[serde(default)]
    refresh: bool,
}

#[derive(Debug, Default, Deserialize)]
struct ModelsListQuery {
    format: Option<String>,
    #[serde(default)]
    refresh: bool,
}

fn strip_jsonc_comments(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len());
    let bytes = raw.as_bytes();
    let mut i = 0;
    let mut in_string = false;
    let mut escaped = false;
    while i < bytes.len() {
        let ch = bytes[i];
        if in_string {
            out.push(ch as char);
            if escaped {
                escaped = false;
            } else if ch == b'\\' {
                escaped = true;
            } else if ch == b'"' {
                in_string = false;
            }
            i += 1;
            continue;
        }
        if ch == b'"' {
            in_string = true;
            out.push('"');
            i += 1;
            continue;
        }
        if ch == b'/' && i + 1 < bytes.len() {
            if bytes[i + 1] == b'/' {
                i += 2;
                while i < bytes.len() && bytes[i] != b'\n' {
                    i += 1;
                }
                continue;
            }
            if bytes[i + 1] == b'*' {
                i += 2;
                while i + 1 < bytes.len() && !(bytes[i] == b'*' && bytes[i + 1] == b'/') {
                    i += 1;
                }
                i = (i + 2).min(bytes.len());
                continue;
            }
        }
        out.push(ch as char);
        i += 1;
    }
    out
}

fn read_opencode_default_model() -> Option<String> {
    let home = std::env::var_os("HOME")
        .filter(|s| !s.is_empty())
        .map(PathBuf::from)
        .or_else(dirs::home_dir)?;
    let candidates = [
        home.join(".config").join("opencode").join("opencode.jsonc"),
        home.join(".config").join("opencode").join("opencode.json"),
        home.join(".opencode").join("opencode.jsonc"),
        home.join(".opencode").join("opencode.json"),
    ];
    for path in candidates {
        let Ok(raw) = std::fs::read_to_string(&path) else {
            continue;
        };
        let cleaned = strip_jsonc_comments(&raw);
        let Ok(val) = serde_json::from_str::<Value>(&cleaned) else {
            continue;
        };
        if let Some(model) = val
            .get("model")
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
        {
            return Some(model.to_string());
        }
    }
    None
}

fn opencode_picker_list(stdout: &str, default_model: Option<&str>) -> Option<Vec<Value>> {
    let mut visible = Vec::new();
    let mut seen = std::collections::HashSet::new();
    for line in stdout.lines() {
        let id = line.trim();
        if id.is_empty()
            || !id.contains('/')
            || id.len() > 200
            || id.chars().any(char::is_whitespace)
            || !seen.insert(id.to_string())
        {
            continue;
        }
        visible.push(id);
    }
    if visible.is_empty() {
        return None;
    }
    visible.sort_by_key(|id| !md_providers::adapter::is_opencode_free_model(id));
    let default_label = match default_model {
        Some(m) if !m.trim().is_empty() => format!("CLI default ({})", m.trim()),
        _ => "CLI default".to_string(),
    };
    Some(std::iter::once(json!({ "label": default_label }))
        .chain(visible.into_iter().map(|id| json!({ "id": id, "label": id })))
        .collect())
}

struct OpenCodeModelSnapshot {
    workspace: Option<PathBuf>,
    fetched_at: std::time::Instant,
    models: Vec<Value>,
}

type OpenCodeModelCache = tokio::sync::Mutex<Option<OpenCodeModelSnapshot>>;

async fn opencode_model_list(
    workspace: Option<&Path>,
    data_dir: &Path,
    refresh: bool,
) -> Option<Vec<Value>> {
    static CACHE: std::sync::OnceLock<OpenCodeModelCache> = std::sync::OnceLock::new();
    let cache = CACHE.get_or_init(|| tokio::sync::Mutex::new(None));
    let mut guard = cache.lock().await;
    let cached = guard.as_ref().filter(|entry| entry.workspace.as_deref() == workspace);
    if !refresh && let Some(entry) = cached
        && entry.fetched_at.elapsed() < std::time::Duration::from_secs(300)
    {
        return Some(entry.models.clone());
    }
    let result = async {
        let opencode = md_pty::manager::resolve_command("opencode")?;
        let mut command = tokio::process::Command::new(opencode);
        command.args(["models", "--standalone"]).kill_on_drop(true);
        let global_db = std::env::var_os("XDG_DATA_HOME")
            .filter(|path| !path.is_empty())
            .map(|path| PathBuf::from(path).join("opencode/opencode.db"))
            .or_else(|| md_providers::global_opencode_db_path(dirs::home_dir().as_deref()));
        if std::env::var_os("OPENCODE_DB").is_none()
            && let Some(db) = global_db.filter(|path| path.is_file())
        {
            command.env("OPENCODE_DB", db);
        }
        command.env("XDG_DATA_HOME", data_dir.join("model-catalog/opencode-data"));
        if let Some(workspace) = workspace {
            command.current_dir(workspace);
        }
        let output = tokio::time::timeout(std::time::Duration::from_secs(5), command.output())
            .await.ok()?.ok()?;
        if !output.status.success() {
            return None;
        }
        let stdout = String::from_utf8_lossy(&output.stdout);
        let default_model = if workspace.is_none() {
            read_opencode_default_model()
        } else {
            None
        };
        opencode_picker_list(&stdout, default_model.as_deref())
    }.await;
    if let Some(list) = result {
        *guard = Some(OpenCodeModelSnapshot {
            workspace: workspace.map(Path::to_path_buf),
            fetched_at: std::time::Instant::now(),
            models: list.clone(),
        });
        Some(list)
    } else {
        cached.map(|entry| entry.models.clone())
    }
}

async fn model_catalog(
    State(state): State<AppState>,
    Query(q): Query<ModelCatalogQuery>,
) -> Json<Value> {
    let workspace = state.harness_home().and_then(|path| {
        let expanded = md_core::config::expand_tilde(&path.to_string_lossy());
        state.mounted_floor_path(&expanded).ok()
    });
    let mut providers = serde_json::Map::new();
    if let Some(opencode) = opencode_model_list(workspace.as_deref(), &state.data_dir, q.refresh).await
        && !opencode.is_empty()
    {
        providers.insert("opencode".to_string(), Value::Array(opencode));
    }
    let catalog = (!providers.is_empty()).then_some(json!({ "providers": providers }));
    Json(json!({ "catalog": catalog }))
}

async fn models_summary(
    State(state): State<AppState>,
    Query(q): Query<ModelsListQuery>,
) -> Response {
    let Json(cat_val) =
        model_catalog(State(state.clone()), Query(ModelCatalogQuery { refresh: q.refresh })).await;
    let providers_map = cat_val
        .get("catalog")
        .and_then(|c| c.get("providers"))
        .and_then(|p| p.as_object())
        .cloned()
        .unwrap_or_default();
    let (default_provider, default_model, sub_model) = {
        let mut cfg = state.config.lock();
        let c = cfg.read();
        let reg = state.hive.lock().registry();
        let reg_agents = reg.get("agents").and_then(Value::as_object);
        let resolved_prov = md_providers::configured_office_provider(&c.extra, reg_agents)
            .or_else(|| {
                state
                    .provider_registry
                    .first_installed()
                    .map(ToString::to_string)
            })
            .unwrap_or_else(|| "unconfigured".to_string());
        (
            resolved_prov,
            c.extra
                .get("defaultModel")
                .and_then(|v| v.as_str())
                .map(ToString::to_string),
            c.extra
                .get("subAgentDefaultModel")
                .and_then(|v| v.as_str())
                .map(ToString::to_string),
        )
    };
    let specs = [
        ("opencode", "opencode", "OpenCode"),
        ("antigravity", "agy", "Agy"),
    ];
    let mut engines = Vec::new();
    for (id, cmd, label) in specs {
        let installed = md_pty::manager::resolve_command(cmd).is_some();
        let models = providers_map
            .get(id)
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();
        engines.push(json!({
            "id": id,
            "label": label,
            "command": cmd,
            "installed": installed,
            "models": models,
        }));
    }
    if q.format.as_deref() == Some("text") {
        let mut lines = vec![format!(
            "Engines & models on this computer (default provider: {default_provider}):"
        )];
        for e in &engines {
            let id = e["id"].as_str().unwrap_or("");
            let label = e["label"].as_str().unwrap_or(id);
            let installed = e["installed"].as_bool().unwrap_or(false);
            let status = if installed {
                "installed"
            } else {
                "not installed"
            };
            let model_ids: Vec<&str> = e["models"]
                .as_array()
                .map(|arr| {
                    arr.iter()
                        .filter_map(|m| m.get("id").and_then(|v| v.as_str()))
                        .collect()
                })
                .unwrap_or_default();
            if model_ids.is_empty() {
                lines.push(format!("  {id} ({label}): {status}"));
            } else {
                lines.push(format!(
                    "  {id} ({label}): {status} [{}]",
                    model_ids.join(", ")
                ));
            }
        }
        return format!("{}\n", lines.join("\n")).into_response();
    }
    Json(json!({
        "defaultProvider": default_provider,
        "defaultModel": default_model,
        "subAgentDefaultModel": sub_model,
        "engines": engines,
        "capabilities": state.provider_registry.all_capabilities(),
    }))
    .into_response()
}

async fn providers_overview(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let home = state.harness_home();
        let default_provider = {
            let mut cfg = state.config.lock();
            let c = cfg.read();
            let reg = state.hive.lock().registry();
            let reg_agents = reg.get("agents").and_then(Value::as_object);
            md_providers::configured_office_provider(&c.extra, reg_agents).or_else(|| {
                state
                    .provider_registry
                    .first_installed()
                    .map(ToString::to_string)
            })
        };
        let user_home = dirs::home_dir();
        let log_health = md_providers::collect_log_health(
            home.as_deref(),
            user_home.as_deref(),
            md_providers::DEFAULT_MAX_LOG_BYTES,
        );
        Json(json!({
            "ok": true,
            "defaultProvider": default_provider,
            "capabilities": state.provider_registry.all_capabilities(),
            "logHealth": log_health,
        }))
    })
    .await
}

pub(crate) fn catalog_models_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/providers", get(providers_overview))
        .route("/api/v1/catalog/models", get(model_catalog))
        .route("/api/v1/models", get(models_summary))
}

#[cfg(test)]
mod tests {
    use super::{opencode_picker_list, strip_jsonc_comments};
    use serde_json::{Value, json};

    #[test]
    fn parses_opencode_models_and_jsonc_default_model() {
        let jsonc = r#"{
            // configured local model
            "model": "omlx/Inkling-2-Mini-oQ4e-mtp"
        }"#;
        let parsed: Value = serde_json::from_str(&strip_jsonc_comments(jsonc)).unwrap();
        assert_eq!(parsed["model"], "omlx/Inkling-2-Mini-oQ4e-mtp");

        let list = opencode_picker_list(
            "omlx/Inkling-2-Mini-oQ4e-mtp\nopencode/gpt-6.1-sol\nopencode/big-pickle\nopencode/beam-free\nopencode/deepseek-v4.1-flash-free\nopencode/deepseek-v4.1-flash-free\n",
            Some("omlx/Inkling-2-Mini-oQ4e-mtp"),
        )
        .unwrap();
        assert_eq!(list.len(), 6);
        assert_eq!(
            list[0],
            json!({"label": "CLI default (omlx/Inkling-2-Mini-oQ4e-mtp)"})
        );
        assert_eq!(
            list[1],
            json!({"id": "opencode/big-pickle", "label": "opencode/big-pickle"})
        );
        assert_eq!(
            list[2],
            json!({"id": "opencode/beam-free", "label": "opencode/beam-free"})
        );
        assert_eq!(
            list[3],
            json!({"id": "opencode/deepseek-v4.1-flash-free", "label": "opencode/deepseek-v4.1-flash-free"})
        );
        assert_eq!(list[4]["id"], "omlx/Inkling-2-Mini-oQ4e-mtp");
        assert_eq!(list[5]["id"], "opencode/gpt-6.1-sol");
    }
}
