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
use std::path::PathBuf;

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

fn codex_picker_catalog(catalog: Value) -> Option<Value> {
    let models = catalog["models"].as_array()?;
    let mut visible = Vec::new();
    let mut seen = std::collections::HashSet::new();
    for model in models {
        if model["visibility"].as_str() != Some("list") {
            continue;
        }
        let Some(id) = model["slug"].as_str().filter(|id| {
            md_core::repo_fs::is_safe_id(id) || id.split('.').all(md_core::repo_fs::is_safe_id)
        }) else {
            continue;
        };
        if id.len() > 128 || !seen.insert(id) {
            continue;
        }
        let efforts: Vec<&str> = model["supported_reasoning_levels"]
            .as_array()
            .into_iter()
            .flatten()
            .filter_map(|entry| entry["effort"].as_str())
            .collect();
        visible.push(json!({
            "id": id,
            "label": model["display_name"].as_str().filter(|name| !name.trim().is_empty()).unwrap_or(id),
            "efforts": efforts,
            "defaultEffort": model["default_reasoning_level"].as_str(),
        }));
    }
    if visible.is_empty() {
        return None;
    }
    visible.insert(0, json!({ "label": "CLI default" }));
    Some(json!({ "providers": { "codex": visible } }))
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
        visible.push(json!({
            "id": id,
            "label": id,
        }));
    }
    if visible.is_empty() {
        return None;
    }
    let default_label = match default_model {
        Some(m) if !m.trim().is_empty() => format!("CLI default ({})", m.trim()),
        _ => "CLI default".to_string(),
    };
    visible.insert(0, json!({ "label": default_label }));
    Some(visible)
}

type OpenCodeModelCache = tokio::sync::Mutex<Option<(std::time::Instant, Vec<Value>)>>;

async fn opencode_model_list(refresh: bool) -> Option<Vec<Value>> {
    static CACHE: std::sync::OnceLock<OpenCodeModelCache> = std::sync::OnceLock::new();
    let cache = CACHE.get_or_init(|| tokio::sync::Mutex::new(None));
    if !refresh {
        let guard = cache.lock().await;
        if let Some((fetched_at, list)) = guard.as_ref()
            && fetched_at.elapsed() < std::time::Duration::from_secs(300)
        {
            return Some(list.clone());
        }
    }
    let opencode = md_pty::manager::resolve_command("opencode")?;
    let mut command = tokio::process::Command::new(opencode);
    command.arg("models").kill_on_drop(true);
    let output = tokio::time::timeout(std::time::Duration::from_secs(5), command.output())
        .await
        .ok()?
        .ok()?;
    if !output.status.success() {
        return None;
    }
    let stdout = String::from_utf8_lossy(&output.stdout);
    let default_model = read_opencode_default_model();
    let list = opencode_picker_list(&stdout, default_model.as_deref())?;
    *cache.lock().await = Some((std::time::Instant::now(), list.clone()));
    Some(list)
}

async fn codex_model_catalog(Query(q): Query<ModelCatalogQuery>) -> Json<Value> {
    let codex_home = std::env::var_os("CODEX_HOME")
        .filter(|dir| !dir.is_empty())
        .map(PathBuf::from)
        .or_else(|| dirs::home_dir().map(|home| home.join(".codex")));
    let cache_file = codex_home.map(|home| home.join("models_cache.json"));
    let (cached, fresh) = match cache_file {
        Some(path) => {
            let fresh = tokio::fs::metadata(&path)
                .await
                .ok()
                .and_then(|meta| meta.modified().ok())
                .and_then(|time| time.elapsed().ok())
                .is_some_and(|age| age < std::time::Duration::from_secs(1800));
            let catalog = tokio::fs::read(path)
                .await
                .ok()
                .and_then(|bytes| serde_json::from_slice(&bytes).ok())
                .and_then(codex_picker_catalog);
            (catalog, fresh)
        }
        None => (None, false),
    };
    let codex_list = if !q.refresh && fresh && cached.is_some() {
        cached
            .as_ref()
            .and_then(|c| c["providers"]["codex"].as_array().cloned())
    } else {
        static REFRESH: tokio::sync::Mutex<()> = tokio::sync::Mutex::const_new(());
        let refreshed = if let Ok(_refresh) = REFRESH.try_lock() {
            if let Some(codex) = md_pty::manager::resolve_command("codex") {
                let mut command = tokio::process::Command::new(codex);
                command.args(["debug", "models"]).kill_on_drop(true);
                tokio::time::timeout(std::time::Duration::from_secs(5), command.output())
                    .await
                    .ok()
                    .and_then(Result::ok)
                    .filter(|output| output.status.success())
                    .and_then(|output| serde_json::from_slice(&output.stdout).ok())
                    .and_then(codex_picker_catalog)
            } else {
                None
            }
        } else {
            None
        };
        refreshed
            .or(cached)
            .and_then(|c| c["providers"]["codex"].as_array().cloned())
    };
    let opencode_list = opencode_model_list(q.refresh).await;
    let mut providers = serde_json::Map::new();
    if let Some(codex) = codex_list
        && !codex.is_empty()
    {
        providers.insert("codex".to_string(), Value::Array(codex));
    }
    if let Some(opencode) = opencode_list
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
        codex_model_catalog(Query(ModelCatalogQuery { refresh: q.refresh })).await;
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
        ("claude", "claude", "Claude Code"),
        ("codex", "codex", "Codex"),
        ("opencode", "opencode", "OpenCode"),
        ("gemini", "gemini", "Gemini CLI"),
        ("grok", "grok", "Grok Build"),
        ("antigravity", "agy", "Antigravity"),
        ("cursor", "agent", "Cursor"),
        ("pi", "pi", "Pi"),
        ("kimi", "kimi", "Kimi"),
        ("qwen", "qwen", "Qwen"),
        ("crush", "crush", "Crush"),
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
            let status = if installed { "installed" } else { "not installed" };
            let model_ids: Vec<&str> = e["models"]
                .as_array()
                .map(|arr| {
                    arr.iter()
                        .filter_map(|m| m.get("id").and_then(|v| v.as_str()))
                        .take(8)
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
            md_providers::configured_office_provider(&c.extra, reg_agents)
                .or_else(|| {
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
        .route("/api/v1/catalog/models", get(codex_model_catalog))
        .route("/api/v1/models", get(models_summary))
}

#[cfg(test)]
mod tests {
    use super::{codex_picker_catalog, opencode_picker_list, strip_jsonc_comments};
    use serde_json::{Value, json};

    #[test]
    fn uses_installed_codex_catalog_without_hard_coding_model_versions() {
        let catalog = codex_picker_catalog(json!({
            "models": [
                {"slug": "gpt-6.2-astra", "display_name": "GPT-6.2 Astra", "visibility": "list",
                    "supported_reasoning_levels": [{"effort": "low"}, {"effort": "xhigh"}],
                    "default_reasoning_level": "low"},
                {"slug": "internal-reviewer", "visibility": "hide"},
                {"slug": "future-model", "display_name": "Future model", "visibility": "list"},
                {"slug": "future-model", "visibility": "list"}
            ]
        }))
        .unwrap();
        let codex = catalog["providers"]["codex"].as_array().unwrap();
        assert_eq!(codex.len(), 3);
        assert_eq!(codex[0], json!({"label": "CLI default"}));
        assert_eq!(codex[1]["id"], "gpt-6.2-astra");
        assert_eq!(codex[1]["efforts"], json!(["low", "xhigh"]));
        assert_eq!(codex[1]["defaultEffort"], "low");
        assert_eq!(codex[2]["id"], "future-model");
    }

    #[test]
    fn parses_opencode_models_and_jsonc_default_model() {
        let jsonc = r#"{
            // configured local model
            "model": "omlx/Inkling-2-Mini-oQ4e-mtp"
        }"#;
        let parsed: Value = serde_json::from_str(&strip_jsonc_comments(jsonc)).unwrap();
        assert_eq!(parsed["model"], "omlx/Inkling-2-Mini-oQ4e-mtp");

        let list = opencode_picker_list(
            "opencode/beam-free\nopencode/deepseek-v4.1-flash-free\nopencode/deepseek-v4.1-flash-free\nomlx/Inkling-2-Mini-oQ4e-mtp\n",
            Some("omlx/Inkling-2-Mini-oQ4e-mtp"),
        )
        .unwrap();
        assert_eq!(list.len(), 4);
        assert_eq!(
            list[0],
            json!({"label": "CLI default (omlx/Inkling-2-Mini-oQ4e-mtp)"})
        );
        assert_eq!(
            list[1],
            json!({"id": "opencode/beam-free", "label": "opencode/beam-free"})
        );
        assert_eq!(
            list[2],
            json!({"id": "opencode/deepseek-v4.1-flash-free", "label": "opencode/deepseek-v4.1-flash-free"})
        );
    }
}
