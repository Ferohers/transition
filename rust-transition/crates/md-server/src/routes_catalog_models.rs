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
    workspace: Option<String>,
}

#[derive(Debug, Default, Deserialize)]
struct ModelsListQuery {
    format: Option<String>,
    #[serde(default)]
    refresh: bool,
}

fn opencode_user_config_dir() -> Option<PathBuf> {
    let xdg = std::env::var_os("XDG_CONFIG_HOME").map(PathBuf::from);
    md_providers::opencode_config::user_config_dir(dirs::home_dir().as_deref(), xdg.as_deref())
}

type ConfigStamp = (PathBuf, u64, Option<std::time::SystemTime>);

fn model_config_stamps(workspace: Option<&Path>) -> Vec<ConfigStamp> {
    let user = opencode_user_config_dir();
    let explicit = std::env::var_os("OPENCODE_CONFIG").map(PathBuf::from);
    let mut candidates = Vec::new();
    for dir in user.iter().cloned().chain(workspace.into_iter().flat_map(|path| {
        path.ancestors().flat_map(|ancestor| [ancestor.to_path_buf(), ancestor.join(".opencode")])
    })) {
        candidates.extend([dir.join("opencode.json"), dir.join("opencode.jsonc")]);
    }
    candidates.extend(explicit);
    candidates.into_iter().filter_map(|path| {
        let metadata = std::fs::metadata(&path).ok()?;
        Some((path, metadata.len(), metadata.modified().ok()))
    }).collect()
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

fn antigravity_picker_list(stdout: &str) -> Option<Vec<Value>> {
    let cleaned = md_pty::screen::strip_ansi(&stdout.replace('\r', "\n"));
    let mut visible: Vec<(String, String)> = Vec::new();
    let mut seen = std::collections::HashSet::new();
    for raw_line in cleaned.lines() {
        let line = raw_line.trim();
        if line.is_empty() || line.starts_with("Fetching") {
            continue;
        }
        let Some((raw_id, raw_label)) = line.split_once('\t').or_else(|| line.split_once("  "))
        else {
            continue;
        };
        let id = raw_id.trim();
        let label = raw_label.trim();
        if id.is_empty()
            || id.len() > 200
            || id.chars().any(char::is_whitespace)
            || !id
                .chars()
                .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.' | '/' | ':'))
            || !seen.insert(id.to_string())
        {
            continue;
        }
        visible.push((
            id.to_string(),
            if label.is_empty() {
                id.to_string()
            } else {
                label.to_string()
            },
        ));
    }
    if visible.is_empty() {
        return None;
    }
    Some(
        std::iter::once(json!({ "label": "CLI default" }))
            .chain(
                visible
                    .into_iter()
                    .map(|(id, label)| json!({ "id": id, "label": label })),
            )
            .collect(),
    )
}

struct AntigravityModelSnapshot {
    fetched_at: std::time::Instant,
    models: Option<Vec<Value>>,
}

async fn antigravity_model_list(refresh: bool) -> Option<Vec<Value>> {
    static CACHE: std::sync::OnceLock<tokio::sync::Mutex<Option<AntigravityModelSnapshot>>> =
        std::sync::OnceLock::new();
    let cache = CACHE.get_or_init(|| tokio::sync::Mutex::new(None));
    let mut guard = cache.lock().await;
    if !refresh
        && let Some(entry) = guard.as_ref()
        && entry.fetched_at.elapsed() < std::time::Duration::from_secs(300)
    {
        return entry.models.clone();
    }
    let result = async {
        let agy = md_pty::manager::resolve_command("agy")?;
        let mut command = tokio::process::Command::new(agy);
        command
            .arg("models")
            .env("AGY_CLI_DISABLE_AUTO_UPDATE", "true")
            .env("BROWSER", "/usr/bin/true")
            .env("NO_BROWSER", "1")
            .stdin(std::process::Stdio::null())
            .kill_on_drop(true);
        let output = tokio::time::timeout(std::time::Duration::from_secs(8), command.output())
            .await
            .ok()?
            .ok()?;
        if !output.status.success() {
            return None;
        }
        let stdout = String::from_utf8_lossy(&output.stdout);
        antigravity_picker_list(&stdout)
    }
    .await;
    let cached = result.or_else(|| guard.as_ref().and_then(|entry| entry.models.clone()));
    *guard = Some(AntigravityModelSnapshot {
        fetched_at: std::time::Instant::now(),
        models: cached.clone(),
    });
    cached
}

struct OpenCodeModelSnapshot {
    config_stamps: Vec<ConfigStamp>,
    fetched_at: std::time::Instant,
    models: Vec<Value>,
}

type OpenCodeModelScope = (PathBuf, Option<PathBuf>);
type OpenCodeModelCache = tokio::sync::Mutex<std::collections::HashMap<OpenCodeModelScope, OpenCodeModelSnapshot>>;

async fn opencode_model_list(
    workspace: Option<&Path>,
    data_dir: &Path,
    refresh: bool,
) -> Option<Vec<Value>> {
    static CACHE: std::sync::OnceLock<OpenCodeModelCache> = std::sync::OnceLock::new();
    let cache = CACHE.get_or_init(OpenCodeModelCache::default);
    let mut guard = cache.lock().await;
    let config_stamps = model_config_stamps(workspace);
    let scope = (data_dir.to_path_buf(), workspace.map(Path::to_path_buf));
    let cached = guard.get(&scope).filter(|entry| entry.config_stamps == config_stamps);
    if !refresh && let Some(entry) = cached
        && entry.fetched_at.elapsed() < std::time::Duration::from_secs(300)
    {
        return Some(entry.models.clone());
    }
    let result = async {
        let opencode = md_pty::manager::resolve_command("opencode")?;
        let mut command = tokio::process::Command::new(opencode);
        command.args(["models", "--standalone"]).kill_on_drop(true);
        let data_home = std::env::var_os("XDG_DATA_HOME").map(PathBuf::from);
        let global_db = md_providers::isolation::opencode_user_db(
            dirs::home_dir().as_deref(), data_home.as_deref(),
        );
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
            opencode_user_config_dir()
                .and_then(|dir| md_providers::opencode_config::read_user_model_config(&dir).ok())
                .and_then(|config| config.get("model").and_then(Value::as_str).map(ToString::to_string))
        } else {
            None
        };
        opencode_picker_list(&stdout, default_model.as_deref())
    }.await;
    if let Some(list) = result {
        if guard.len() >= 16 && !guard.contains_key(&scope)
            && let Some(oldest) = guard.iter().min_by_key(|(_, entry)| entry.fetched_at)
                .map(|(key, _)| key.clone())
        {
            guard.remove(&oldest);
        }
        guard.insert(scope, OpenCodeModelSnapshot {
            config_stamps,
            fetched_at: std::time::Instant::now(),
            models: list.clone(),
        });
        Some(list)
    } else {
        cached.map(|entry| entry.models.clone())
    }
}

fn model_workspace(state: &AppState, requested: &str) -> Option<PathBuf> {
    let workspace = md_core::config::expand_tilde(requested).canonicalize().ok()?;
    if !workspace.is_dir() {
        return None;
    }
    state.mounted_floor_path(&workspace).ok()?;
    let home = state.harness_home();
    let config = state.config.lock().read();
    let roster = state.roster.lock().read(home.as_deref());
    let allowed = home.into_iter()
        .chain(config.registered_repos.iter().map(|path| md_core::config::expand_tilde(path)))
        .chain(roster.iter().flat_map(|snapshot| snapshot.agents.iter().chain(&snapshot.archived))
            .filter_map(|agent| agent.get("cwd").and_then(Value::as_str))
            .map(md_core::config::expand_tilde))
        .filter_map(|path| path.canonicalize().ok())
        .any(|root| workspace.starts_with(root));
    allowed.then_some(workspace)
}

async fn model_catalog(
    State(state): State<AppState>,
    Query(q): Query<ModelCatalogQuery>,
) -> Json<Value> {
    let workspace = if let Some(requested) = q.workspace.as_deref() {
        let Some(workspace) = model_workspace(&state, requested) else {
            return Json(json!({ "catalog": null }));
        };
        Some(workspace)
    } else {
        state.harness_home().and_then(|path| {
            let expanded = md_core::config::expand_tilde(&path.to_string_lossy());
            state.mounted_floor_path(&expanded).ok()
        })
    };
    let (opencode, antigravity) = tokio::join!(
        opencode_model_list(workspace.as_deref(), &state.data_dir, q.refresh),
        antigravity_model_list(q.refresh),
    );
    let mut providers = serde_json::Map::new();
    if let Some(opencode) = opencode
        && !opencode.is_empty()
    {
        providers.insert("opencode".to_string(), Value::Array(opencode));
    }
    if let Some(antigravity) = antigravity
        && !antigravity.is_empty()
    {
        providers.insert("antigravity".to_string(), Value::Array(antigravity));
    }
    let catalog = (!providers.is_empty()).then_some(json!({ "providers": providers }));
    Json(json!({ "catalog": catalog }))
}

async fn models_summary(
    State(state): State<AppState>,
    Query(q): Query<ModelsListQuery>,
) -> Response {
    let Json(cat_val) =
        model_catalog(State(state.clone()), Query(ModelCatalogQuery { refresh: q.refresh, workspace: None })).await;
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
    use super::{antigravity_picker_list, opencode_picker_list};
    use serde_json::json;

    #[test]
    fn lists_all_opencode_models_and_preserves_gateway_ids() {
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

    #[test]
    fn parses_antigravity_models_cli_output() {
        let raw = "\x1b[2K\rFetching available models...\n\
                   gemini-4-hydrogen-high\tGemini 4 Hydrogen (High)\n\
                   gemini-4-hydrogen-xhigh\tGemini 4 Hydrogen (XHigh)\n\
                   gemini-4-hydrogen-medium\tGemini 4 Hydrogen (Medium)\n\
                   gemini-4-hydrogen-low\tGemini 4 Hydrogen (Low)\n\
                   gemini-4-hydrogen-low\tGemini 4 Hydrogen (Low)\n";
        let list = antigravity_picker_list(raw).expect("expected antigravity models");
        assert_eq!(list.len(), 5);
        assert_eq!(list[0], json!({"label": "CLI default"}));
        assert_eq!(
            list[1],
            json!({"id": "gemini-4-hydrogen-high", "label": "Gemini 4 Hydrogen (High)"})
        );
        assert_eq!(
            list[2],
            json!({"id": "gemini-4-hydrogen-xhigh", "label": "Gemini 4 Hydrogen (XHigh)"})
        );
        assert_eq!(
            list[3],
            json!({"id": "gemini-4-hydrogen-medium", "label": "Gemini 4 Hydrogen (Medium)"})
        );
        assert_eq!(
            list[4],
            json!({"id": "gemini-4-hydrogen-low", "label": "Gemini 4 Hydrogen (Low)"})
        );
    }
}
