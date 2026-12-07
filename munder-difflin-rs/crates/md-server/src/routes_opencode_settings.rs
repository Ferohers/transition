//! On-demand OpenCode V2 settings inspection and backup-first provider/API-key management.
//!
//! Safety guarantees:
//! - Never polled automatically; fetched only when the user opens Settings -> OpenCode
//!   or explicitly clicks Refresh.
//! - Every write first writes a timestamped backup under `<opencode-config>/backups/`
//!   (chmod 0600 on Unix), validates JSON before atomic replace, and preserves all
//!   unknown keys (`$schema`, `mcp`, `plugins`, `models`, etc.).
//! - Raw API keys are NEVER returned in GET responses (only `hasApiKey` + masked tail).

use crate::state::AppState;
use axum::extract::{Extension, Path, State};
use axum::routing::{delete, get, post};
use axum::{Json, Router};
use parking_lot::Mutex;
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value, json};
use std::fs;
use std::path::{Path as FsPath, PathBuf};
use std::process::Stdio;
use std::sync::Arc;
use std::time::Duration;
use tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader};
use tokio::sync::mpsc;
use url::Url;
use uuid::Uuid;

const MAX_BACKUPS: usize = 5;
const MCP_AUTH_TTL: Duration = Duration::from_secs(300);

fn opencode_config_dir() -> Option<PathBuf> {
    let home = dirs::home_dir();
    let xdg = std::env::var_os("XDG_CONFIG_HOME").map(PathBuf::from);
    md_providers::opencode_config::user_config_dir(home.as_deref(), xdg.as_deref())
}

fn config_file_path(dir: &FsPath) -> PathBuf {
    let json_path = dir.join("opencode.json");
    if json_path.exists() {
        return json_path;
    }
    let jsonc_path = dir.join("opencode.jsonc");
    if jsonc_path.exists() {
        return jsonc_path;
    }
    json_path
}

fn backups_dir(dir: &FsPath) -> PathBuf {
    dir.join("backups")
}

#[cfg(unix)]
fn set_unix_mode(path: &FsPath, mode: u32) {
    use std::os::unix::fs::PermissionsExt;
    let _ = fs::set_permissions(path, fs::Permissions::from_mode(mode));
}

#[cfg(not(unix))]
fn set_unix_mode(_path: &FsPath, _mode: u32) {}

fn mask_secret(raw: &str) -> String {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return String::new();
    }
    if trimmed.starts_with("{env:") || trimmed.starts_with("{file:") {
        return trimmed.to_string();
    }
    let chars: Vec<char> = trimmed.chars().collect();
    if chars.len() <= 4 {
        "••••".to_string()
    } else {
        let tail: String = chars[chars.len() - 4..].iter().collect();
        format!("••••{tail}")
    }
}

fn valid_provider_id(id: &str) -> bool {
    !id.is_empty()
        && id.len() <= 64
        && id
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.'))
}

fn valid_env_var_name(name: &str) -> bool {
    let mut chars = name.chars();
    let Some(first) = chars.next() else {
        return false;
    };
    (first.is_ascii_alphabetic() || first == '_')
        && name.len() <= 128
        && chars.all(|c| c.is_ascii_alphanumeric() || c == '_')
}

fn read_config_object(dir: &FsPath) -> Result<(PathBuf, Map<String, Value>, bool), String> {
    let path = config_file_path(dir);
    if !path.exists() {
        let mut fresh = Map::new();
        fresh.insert(
            "$schema".to_string(),
            Value::String("https://opencode.ai/config.json".to_string()),
        );
        return Ok((path, fresh, false));
    }
    let raw = fs::read_to_string(&path).map_err(|e| format!("Could not read {}: {e}", path.display()))?;
    let parsed: Map<String, Value> = json5::from_str(&raw)
        .map_err(|e| format!("Could not parse {}: {e}", path.display()))?;
    Ok((path, parsed, true))
}

fn is_valid_backup_filename(name: &str) -> bool {
    name.starts_with("opencode-")
        && (name.ends_with(".json") || name.ends_with(".jsonc"))
        && !name.contains('/')
        && !name.contains('\\')
        && !name.contains("..")
}

fn create_backup_file(dir: &FsPath) -> Result<Option<String>, String> {
    let src = config_file_path(dir);
    if !src.exists() {
        return Ok(None);
    }
    let bdir = backups_dir(dir);
    fs::create_dir_all(&bdir).map_err(|e| format!("Could not create backup directory: {e}"))?;
    set_unix_mode(&bdir, 0o700);
    let ts = md_core::time::now_ms();
    let ext = src
        .extension()
        .and_then(|s| s.to_str())
        .filter(|e| matches!(*e, "json" | "jsonc"))
        .unwrap_or("json");
    let name = format!("opencode-{ts}.{ext}");
    let dst = bdir.join(&name);
    fs::copy(&src, &dst).map_err(|e| format!("Could not write backup: {e}"))?;
    set_unix_mode(&dst, 0o600);

    // Keep only the 5 most recent backups to avoid unbounded growth.
    if let Ok(entries) = fs::read_dir(&bdir) {
        let mut files: Vec<PathBuf> = entries
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.is_file())
            .collect();
        files.sort();
        if files.len() > MAX_BACKUPS {
            for old in files.iter().take(files.len() - MAX_BACKUPS) {
                let _ = fs::remove_file(old);
            }
        }
    }
    Ok(Some(name))
}

fn write_config_safely(dir: &FsPath, config: &Map<String, Value>) -> Result<Option<String>, String> {
    fs::create_dir_all(dir).map_err(|e| format!("Could not create OpenCode config dir: {e}"))?;
    set_unix_mode(dir, 0o700);
    let backup_name = create_backup_file(dir)?;
    let target = config_file_path(dir);
    let serialized = serde_json::to_string_pretty(&Value::Object(config.clone()))
        .map_err(|e| format!("Could not serialize OpenCode config: {e}"))?;
    md_core::repo_fs::atomic_write_string(&target, &(serialized + "\n"))
        .map_err(|e| format!("Could not save {}: {e}", target.display()))?;
    set_unix_mode(&target, 0o600);
    Ok(backup_name)
}

fn list_backups(dir: &FsPath) -> Vec<Value> {
    let bdir = backups_dir(dir);
    let Ok(entries) = fs::read_dir(&bdir) else {
        return Vec::new();
    };
    let mut rows: Vec<(u64, Value)> = Vec::new();
    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_file() {
            continue;
        }
        let Some(name) = path.file_name().and_then(|s| s.to_str()) else {
            continue;
        };
        if !is_valid_backup_filename(name) {
            continue;
        }
        let meta = entry.metadata().ok();
        let size = meta.as_ref().map(|m| m.len()).unwrap_or(0);
        let mtime = meta
            .and_then(|m| m.modified().ok())
            .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
            .map(|d| d.as_millis() as u64)
            .unwrap_or(0);
        rows.push((
            mtime,
            json!({
                "name": name,
                "size": size,
                "createdAtMs": mtime,
            }),
        ));
    }
    rows.sort_by_key(|a| std::cmp::Reverse(a.0));
    rows.into_iter().map(|(_, v)| v).collect()
}

fn list_skills(config_dir: &FsPath) -> Vec<Value> {
    let mut roots = vec![config_dir.join("skills")];
    if let Some(home) = dirs::home_dir() {
        let agents_skills = home.join(".agents").join("skills");
        if agents_skills != roots[0] {
            roots.push(agents_skills);
        }
    }
    let mut seen = std::collections::HashSet::new();
    let mut out = Vec::new();
    for root in roots {
        let Ok(entries) = fs::read_dir(&root) else {
            continue;
        };
        for entry in entries.flatten() {
            let path = entry.path();
            if !path.is_dir() {
                continue;
            }
            let Some(name) = path.file_name().and_then(|s| s.to_str()) else {
                continue;
            };
            if name.starts_with('.') || !seen.insert(name.to_string()) {
                continue;
            }
            let skill_md = path.join("SKILL.md");
            let has_md = skill_md.is_file();
            out.push(json!({
                "name": name,
                "source": root.display().to_string(),
                "hasSkillMd": has_md,
            }));
        }
    }
    out.sort_by(|a, b| {
        a.get("name")
            .and_then(Value::as_str)
            .cmp(&b.get("name").and_then(Value::as_str))
    });
    out
}

fn collect_agent_opencode_dirs(harness_home: Option<&FsPath>) -> Vec<(String, PathBuf)> {
    let Some(home) = harness_home else {
        return Vec::new();
    };
    let agents_root = home.join("hive/agents");
    let Ok(entries) = fs::read_dir(agents_root) else {
        return Vec::new();
    };
    let mut out = Vec::new();
    for entry in entries.flatten() {
        let path = entry.path();
        if !path.is_dir() {
            continue;
        }
        let Some(agent_id) = entry.file_name().to_str().map(ToString::to_string) else {
            continue;
        };
        if !md_core::repo_fs::is_safe_id(&agent_id) {
            continue;
        }
        let oc_dir = path.join(".opencode");
        if oc_dir.is_dir() {
            out.push((agent_id, oc_dir));
        }
    }
    out.sort_by(|a, b| a.0.cmp(&b.0));
    out
}

fn collect_mcps_from_config(
    config: &Map<String, Value>,
    scope: &str,
    seen_mcp_names: &mut std::collections::HashSet<String>,
    mcps: &mut Vec<Value>,
) {
    let Some(mcp_obj) = config.get("mcp").and_then(Value::as_object) else {
        return;
    };
    let sources: [Option<&Map<String, Value>>; 2] = [
        mcp_obj.get("servers").and_then(Value::as_object),
        Some(mcp_obj),
    ];
    for servers in sources.into_iter().flatten() {
        for (name, entry) in servers {
            if name == "servers" || !seen_mcp_names.insert(name.clone()) {
                continue;
            }
            let Some(obj) = entry.as_object() else {
                continue;
            };
            let kind = obj
                .get("type")
                .and_then(Value::as_str)
                .unwrap_or(if obj.contains_key("url") { "remote" } else { "local" });
            let target = obj
                .get("url")
                .and_then(Value::as_str)
                .map(ToString::to_string)
                .or_else(|| {
                    obj.get("command").and_then(Value::as_array).map(|arr| {
                        arr.iter()
                            .filter_map(Value::as_str)
                            .collect::<Vec<_>>()
                            .join(" ")
                    })
                })
                .unwrap_or_default();
            let disabled = obj.get("disabled").and_then(Value::as_bool).unwrap_or(false)
                || obj.get("enabled").and_then(Value::as_bool) == Some(false);
            let connected = if kind == "remote" {
                crate::hive_bootstrap::read_authenticated_opencode_mcp_names()
                    .iter()
                    .any(|a| a.eq_ignore_ascii_case(name))
            } else {
                !disabled
            };
            mcps.push(json!({
                "name": name,
                "type": kind,
                "target": target,
                "disabled": disabled,
                "connected": connected,
                "scope": scope,
            }));
        }
    }
}

#[cfg(test)]
fn build_overview(
    dir: &FsPath,
    installed: bool,
    version: Option<String>,
    available_secrets: Vec<String>,
) -> Value {
    build_overview_with_agents(dir, &[], installed, version, available_secrets)
}

fn build_overview_with_agents(
    dir: &FsPath,
    agent_dirs: &[(String, PathBuf)],
    installed: bool,
    version: Option<String>,
    available_secrets: Vec<String>,
) -> Value {
    let (path, config, exists, parse_error) = match read_config_object(dir) {
        Ok((p, map, ex)) => (p, map, ex, None),
        Err(err) => (config_file_path(dir), Map::new(), true, Some(err)),
    };

    // Providers: merge `providers` (v2) and legacy `provider` (v1), with `providers` taking precedence.
    let mut providers = Vec::new();
    let mut seen_provider_ids = std::collections::HashSet::new();
    for section_key in ["providers", "provider"] {
        let Some(map) = config.get(section_key).and_then(Value::as_object) else {
            continue;
        };
        for (id, entry) in map {
            if !seen_provider_ids.insert(id.clone()) {
                continue;
            }
            let obj = entry.as_object();
            let name = obj
                .and_then(|o| o.get("name"))
                .and_then(Value::as_str)
                .unwrap_or(id.as_str());
            let package = obj
                .and_then(|o| o.get("package").or_else(|| o.get("npm")))
                .and_then(Value::as_str)
                .unwrap_or("");
            let settings = obj
                .and_then(|o| o.get("settings").or_else(|| o.get("options")))
                .and_then(Value::as_object);
            let base_url = settings
                .and_then(|s| s.get("baseURL").or_else(|| s.get("baseUrl")))
                .and_then(Value::as_str)
                .unwrap_or("");
            let api_key_raw = settings
                .and_then(|s| s.get("apiKey"))
                .and_then(Value::as_str)
                .unwrap_or("");
            let env_vars: Vec<String> = obj
                .and_then(|o| o.get("env"))
                .and_then(Value::as_array)
                .map(|arr| {
                    arr.iter()
                        .filter_map(Value::as_str)
                        .map(ToString::to_string)
                        .collect()
                })
                .unwrap_or_default();
            let models: Vec<String> = obj
                .and_then(|o| o.get("models"))
                .and_then(Value::as_object)
                .map(|m| m.keys().cloned().collect())
                .unwrap_or_default();
            providers.push(json!({
                "id": id,
                "name": name,
                "package": package,
                "baseURL": base_url,
                "env": env_vars,
                "models": models,
                "modelCount": models.len(),
                "hasApiKey": !api_key_raw.trim().is_empty(),
                "apiKeyHint": mask_secret(api_key_raw),
            }));
        }
    }

    // MCP servers: merge `mcp.servers` (v2) and flat `mcp` (v1), global first then agent-scoped `.opencode/opencode.json[c]`.
    let mut mcps = Vec::new();
    let mut seen_mcp_names = std::collections::HashSet::new();
    collect_mcps_from_config(&config, "global", &mut seen_mcp_names, &mut mcps);
    for (agent_id, agent_oc_dir) in agent_dirs {
        if let Ok((_, agent_cfg, true)) = read_config_object(agent_oc_dir) {
            let scope = format!("agent:{agent_id}");
            collect_mcps_from_config(&agent_cfg, &scope, &mut seen_mcp_names, &mut mcps);
        }
    }

    // Plugins (`plugins` object/array + local `~/.config/opencode/plugins/`).
    let mut plugins = Vec::new();
    if let Some(p_val) = config.get("plugins").or_else(|| config.get("plugin")) {
        match p_val {
            Value::Object(map) => {
                for (name, enabled) in map {
                    plugins.push(json!({
                        "name": name,
                        "enabled": enabled.as_bool().unwrap_or(true),
                        "source": "config",
                    }));
                }
            }
            Value::Array(arr) => {
                for item in arr {
                    if let Some(name) = item.as_str() {
                        plugins.push(json!({
                            "name": name,
                            "enabled": true,
                            "source": "config",
                        }));
                    }
                }
            }
            _ => {}
        }
    }
    if let Ok(entries) = fs::read_dir(dir.join("plugins")) {
        for entry in entries.flatten() {
            if let Some(name) = entry.file_name().to_str()
                && !name.starts_with('.')
            {
                plugins.push(json!({
                    "name": name,
                    "enabled": true,
                    "source": "local",
                }));
            }
        }
    }

    json!({
        "ok": true,
        "installed": installed,
        "version": version,
        "configPath": path.display().to_string(),
        "configExists": exists,
        "parseError": parse_error,
        "defaultModel": config.get("model").and_then(Value::as_str),
        "smallModel": config.get("small_model").and_then(Value::as_str),
        "providers": providers,
        "mcps": mcps,
        "plugins": plugins,
        "skills": list_skills(dir),
        "backups": list_backups(dir),
        "availableSecrets": available_secrets,
    })
}

async fn run_opencode_dir(
    fallback_err: &'static str,
    op: impl FnOnce(&FsPath) -> Result<Value, String> + Send + 'static,
) -> Json<Value> {
    Json(
        tokio::task::spawn_blocking(move || {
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
        let agent_dirs = collect_agent_opencode_dirs(harness_home.as_deref());
        Ok(build_overview_with_agents(
            dir,
            &agent_dirs,
            installed,
            version,
            available_secrets,
        ))
    })
    .await
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct UpsertProviderReq {
    id: String,
    #[serde(default)]
    name: String,
    #[serde(default)]
    package: String,
    #[serde(default)]
    base_url: String,
    #[serde(default)]
    env_var: String,
    #[serde(default)]
    api_key: String,
    #[serde(default)]
    models: Vec<String>,
    #[serde(default)]
    replace_models: bool,
}

fn upsert_provider_in_dir(dir: &FsPath, req: UpsertProviderReq) -> Result<Value, String> {
    let id = req.id.trim().to_string();
    if !valid_provider_id(&id) {
        return Err("Provider ID must use only letters, numbers, '-', '_', or '.'.".into());
    }
    let (path, mut config, _) = read_config_object(dir)?;
    let cfg_name = path
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("opencode.json");
    let in_legacy_only = config
        .get("providers")
        .and_then(Value::as_object)
        .is_none_or(|m| !m.contains_key(&id))
        && config
            .get("provider")
            .and_then(Value::as_object)
            .is_some_and(|m| m.contains_key(&id));
    let section_key = if in_legacy_only { "provider" } else { "providers" };
    let providers = config
        .entry(section_key.to_string())
        .or_insert_with(|| Value::Object(Map::new()))
        .as_object_mut()
        .ok_or_else(|| format!("Existing `{section_key}` field in {cfg_name} is not an object."))?;

    let mut entry = providers
        .get(&id)
        .and_then(Value::as_object)
        .cloned()
        .unwrap_or_default();

    let display_name = if req.name.trim().is_empty() {
        id.clone()
    } else {
        req.name.trim().to_string()
    };
    entry.insert("name".to_string(), Value::String(display_name));

    let pkg_key = if entry.contains_key("npm") && !entry.contains_key("package") {
        "npm"
    } else {
        "package"
    };
    let pkg = if req.package.trim().is_empty() {
        entry
            .get("package")
            .or_else(|| entry.get("npm"))
            .and_then(Value::as_str)
            .unwrap_or("@opencode/ai/providers/openai-compatible")
            .to_string()
    } else {
        req.package.trim().to_string()
    };
    entry.insert(pkg_key.to_string(), Value::String(pkg));

    if !req.env_var.trim().is_empty() {
        let env_name = req.env_var.trim();
        if !valid_env_var_name(env_name) {
            return Err(
                "Env var name must use only letters, numbers, and '_' (e.g. MY_API_KEY). Put model IDs in the Models field."
                    .into(),
            );
        }
        entry.insert(
            "env".to_string(),
            Value::Array(vec![Value::String(env_name.to_string())]),
        );
    }

    let settings_key = if entry.contains_key("options") && !entry.contains_key("settings") {
        "options"
    } else {
        "settings"
    };
    let mut settings = entry
        .get(settings_key)
        .and_then(Value::as_object)
        .cloned()
        .unwrap_or_default();
    if !req.base_url.trim().is_empty() {
        settings.insert(
            "baseURL".to_string(),
            Value::String(req.base_url.trim().to_string()),
        );
    }
    if !req.api_key.trim().is_empty() {
        settings.insert(
            "apiKey".to_string(),
            Value::String(req.api_key.trim().to_string()),
        );
    }
    if !settings.is_empty() {
        entry.insert(settings_key.to_string(), Value::Object(settings));
    }

    if req.replace_models {
        let old_models = entry
            .get("models")
            .and_then(Value::as_object)
            .cloned()
            .unwrap_or_default();
        let mut next_models = Map::new();
        for m in req.models {
            let mid = m.trim();
            if mid.is_empty() || next_models.contains_key(mid) {
                continue;
            }
            let val = old_models
                .get(mid)
                .cloned()
                .unwrap_or_else(|| json!({ "name": mid }));
            next_models.insert(mid.to_string(), val);
        }
        entry.insert("models".to_string(), Value::Object(next_models));
    } else if !req.models.is_empty() {
        let mut models_map = entry
            .get("models")
            .and_then(Value::as_object)
            .cloned()
            .unwrap_or_default();
        for m in req.models {
            let mid = m.trim();
            if !mid.is_empty() && !models_map.contains_key(mid) {
                models_map.insert(mid.to_string(), json!({ "name": mid }));
            }
        }
        entry.insert("models".to_string(), Value::Object(models_map));
    }

    providers.insert(id.clone(), Value::Object(entry));
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({ "ok": true, "id": id, "backup": backup }))
}

async fn upsert_provider(Json(req): Json<UpsertProviderReq>) -> Json<Value> {
    run_opencode_dir("Could not save provider.", move |dir| upsert_provider_in_dir(dir, req)).await
}

fn remove_provider_in_dir(dir: &FsPath, id: &str) -> Result<Value, String> {
    if !valid_provider_id(id) {
        return Err("Invalid provider ID.".into());
    }
    let (path, mut config, _) = read_config_object(dir)?;
    let cfg_name = path
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("opencode.json");
    let mut removed = false;
    for section_key in ["providers", "provider"] {
        if config
            .get_mut(section_key)
            .and_then(Value::as_object_mut)
            .and_then(|map| map.remove(id))
            .is_some()
        {
            removed = true;
        }
    }
    if !removed {
        return Err(format!("Provider `{id}` was not found in {cfg_name}."));
    }
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({ "ok": true, "removed": id, "backup": backup }))
}

async fn delete_provider(Path(id): Path<String>) -> Json<Value> {
    run_opencode_dir("Could not remove provider.", move |dir| remove_provider_in_dir(dir, &id)).await
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct SaveApiKeyReq {
    api_key: String,
}

fn save_api_key_in_dir(dir: &FsPath, id: &str, api_key: &str) -> Result<Value, String> {
    if !valid_provider_id(id) {
        return Err("Invalid provider ID.".into());
    }
    let (path, mut config, _) = read_config_object(dir)?;
    let cfg_name = path
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("opencode.json");
    let section_key = if config
        .get("providers")
        .and_then(Value::as_object)
        .is_some_and(|m| m.contains_key(id))
    {
        "providers"
    } else if config
        .get("provider")
        .and_then(Value::as_object)
        .is_some_and(|m| m.contains_key(id))
    {
        "provider"
    } else if config.get("providers").and_then(Value::as_object).is_some()
        || config.get("provider").and_then(Value::as_object).is_some()
    {
        return Err(format!("Provider `{id}` not found."));
    } else {
        return Err(format!("No `providers` section found in {cfg_name}."));
    };
    let entry = config
        .get_mut(section_key)
        .and_then(Value::as_object_mut)
        .and_then(|map| map.get_mut(id))
        .and_then(Value::as_object_mut)
        .ok_or_else(|| format!("Provider `{id}` not found."))?;
    let settings_key = if entry.contains_key("options") && !entry.contains_key("settings") {
        "options"
    } else {
        "settings"
    };
    let settings = entry
        .entry(settings_key.to_string())
        .or_insert_with(|| Value::Object(Map::new()))
        .as_object_mut()
        .ok_or_else(|| format!("Provider `{settings_key}` is not an object."))?;
    let trimmed = api_key.trim();
    if trimmed.is_empty() {
        settings.remove("apiKey");
    } else {
        settings.insert("apiKey".to_string(), Value::String(trimmed.to_string()));
    }
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({
        "ok": true,
        "id": id,
        "hasApiKey": !trimmed.is_empty(),
        "apiKeyHint": mask_secret(trimmed),
        "backup": backup,
    }))
}

async fn save_provider_key(Path(id): Path<String>, Json(req): Json<SaveApiKeyReq>) -> Json<Value> {
    run_opencode_dir("Could not update API key.", move |dir| {
        save_api_key_in_dir(dir, &id, &req.api_key)
    })
    .await
}

async fn create_manual_backup() -> Json<Value> {
    run_opencode_dir("Could not create backup.", |dir| match create_backup_file(dir)? {
        Some(name) => Ok(json!({ "ok": true, "backup": name })),
        None => Err("No opencode.json file exists yet to back up.".into()),
    })
    .await
}

#[derive(Deserialize)]
struct RestoreReq {
    name: String,
}

fn restore_backup_in_dir(dir: &FsPath, name: &str) -> Result<Value, String> {
    if !is_valid_backup_filename(name) {
        return Err("Invalid backup filename.".into());
    }
    let src = backups_dir(dir).join(name);
    if !src.is_file() {
        return Err("Backup file not found.".into());
    }
    let raw = fs::read_to_string(&src).map_err(|e| format!("Could not read backup: {e}"))?;
    let parsed: Map<String, Value> =
        json5::from_str(&raw).map_err(|e| format!("Backup is not valid JSON/JSONC: {e}"))?;
    let safety_backup = write_config_safely(dir, &parsed)?;
    Ok(json!({
        "ok": true,
        "restored": name,
        "safetyBackup": safety_backup,
    }))
}

async fn restore_backup(Json(req): Json<RestoreReq>) -> Json<Value> {
    run_opencode_dir("Could not restore backup.", move |dir| {
        restore_backup_in_dir(dir, req.name.trim())
    })
    .await
}

fn delete_backup_in_dir(dir: &FsPath, name: &str) -> Result<Value, String> {
    if !is_valid_backup_filename(name) {
        return Err("Invalid backup filename.".into());
    }
    let path = backups_dir(dir).join(name);
    if !path.is_file() {
        return Err("Backup file not found.".into());
    }
    fs::remove_file(&path).map_err(|e| format!("Could not remove backup: {e}"))?;
    Ok(json!({ "ok": true, "deleted": name }))
}

async fn delete_backup(Path(name): Path<String>) -> Json<Value> {
    run_opencode_dir("Could not remove backup.", move |dir| {
        delete_backup_in_dir(dir, name.trim())
    })
    .await
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct UpsertMcpReq {
    name: String,
    #[serde(default = "default_mcp_kind")]
    kind: String,
    #[serde(default)]
    url: String,
    #[serde(default)]
    command: Vec<String>,
}

fn default_mcp_kind() -> String {
    "remote".to_string()
}

fn upsert_mcp_in_dir(dir: &FsPath, req: UpsertMcpReq) -> Result<Value, String> {
    let name = req.name.trim().to_string();
    if !valid_provider_id(&name) || name == "servers" {
        return Err("MCP name must use only letters, numbers, '-', '_', or '.'.".into());
    }
    let kind = req.kind.trim().to_ascii_lowercase();
    let mut entry = Map::new();
    match kind.as_str() {
        "remote" => {
            let raw_url = req.url.trim();
            let parsed = Url::parse(raw_url)
                .map_err(|_| "Remote MCP URL must be a valid https:// URL.".to_string())?;
            let allowed_scheme = parsed.scheme() == "https"
                || (parsed.scheme() == "http"
                    && matches!(parsed.host_str(), Some("127.0.0.1" | "localhost")));
            if !allowed_scheme {
                return Err("Remote MCP URL must start with https:// (or http://localhost).".into());
            }
            entry.insert("type".to_string(), Value::String("remote".to_string()));
            entry.insert("url".to_string(), Value::String(raw_url.to_string()));
        }
        "local" => {
            let cmd: Vec<Value> = req
                .command
                .into_iter()
                .map(|s| s.trim().to_string())
                .filter(|s| !s.is_empty())
                .map(Value::String)
                .collect();
            if cmd.is_empty() {
                return Err("Local MCP requires a command.".into());
            }
            entry.insert("type".to_string(), Value::String("local".to_string()));
            entry.insert("command".to_string(), Value::Array(cmd));
        }
        _ => return Err("MCP type must be `remote` or `local`.".into()),
    }

    let (_, mut config, _) = read_config_object(dir)?;
    let mcp_obj = config
        .entry("mcp".to_string())
        .or_insert_with(|| Value::Object(Map::new()))
        .as_object_mut()
        .ok_or_else(|| "Existing `mcp` field in config is not an object.".to_string())?;
    let servers = mcp_obj
        .entry("servers".to_string())
        .or_insert_with(|| Value::Object(Map::new()))
        .as_object_mut()
        .ok_or_else(|| "Existing `mcp.servers` field in config is not an object.".to_string())?;
    servers.insert(name.clone(), Value::Object(entry));
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({ "ok": true, "name": name, "backup": backup }))
}

async fn upsert_mcp(Json(req): Json<UpsertMcpReq>) -> Json<Value> {
    run_opencode_dir("Could not save MCP server.", move |dir| upsert_mcp_in_dir(dir, req)).await
}

fn remove_mcp_in_dir(dir: &FsPath, name: &str) -> Result<Value, String> {
    if !valid_provider_id(name) || name == "servers" {
        return Err("Invalid MCP name.".into());
    }
    let (path, mut config, _) = read_config_object(dir)?;
    let cfg_name = path
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or("opencode.json");
    let mut removed = false;
    if let Some(mcp_obj) = config.get_mut("mcp").and_then(Value::as_object_mut) {
        if mcp_obj
            .get_mut("servers")
            .and_then(Value::as_object_mut)
            .and_then(|s| s.remove(name))
            .is_some()
        {
            removed = true;
        }
        if mcp_obj.remove(name).is_some() {
            removed = true;
        }
    }
    if !removed {
        return Err(format!("MCP server `{name}` was not found in {cfg_name}."));
    }
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({ "ok": true, "removed": name, "backup": backup }))
}

fn remove_mcp_from_scopes(
    global_dir: &FsPath,
    agent_dirs: &[(String, PathBuf)],
    name: &str,
) -> Result<Value, String> {
    if !valid_provider_id(name) || name == "servers" {
        return Err("Invalid MCP name.".into());
    }
    let mut removed_scopes = Vec::new();
    let mut last_backup = None;
    if let Ok(res) = remove_mcp_in_dir(global_dir, name) {
        removed_scopes.push("global".to_string());
        last_backup = res.get("backup").and_then(Value::as_str).map(ToString::to_string);
    }
    for (agent_id, agent_oc_dir) in agent_dirs {
        if remove_mcp_in_dir(agent_oc_dir, name).is_ok() {
            removed_scopes.push(format!("agent:{agent_id}"));
        }
    }
    if removed_scopes.is_empty() {
        let cfg_name = config_file_path(global_dir)
            .file_name()
            .and_then(|s| s.to_str())
            .unwrap_or("opencode.json")
            .to_string();
        return Err(format!("MCP server `{name}` was not found in {cfg_name}."));
    }
    Ok(json!({
        "ok": true,
        "removed": name,
        "scopes": removed_scopes,
        "backup": last_backup,
    }))
}

async fn delete_mcp(State(state): State<AppState>, Path(name): Path<String>) -> Json<Value> {
    let harness_home = state.harness_home();
    run_opencode_dir("Could not remove MCP server.", move |dir| {
        let agent_dirs = collect_agent_opencode_dirs(harness_home.as_deref());
        remove_mcp_from_scopes(dir, &agent_dirs, &name)
    })
    .await
}

// ---------------------------------------------------------------------------
// Browser-guided OAuth for OpenCode remote MCP servers (e.g. Canva)
// ---------------------------------------------------------------------------

#[derive(Clone, Default)]
struct McpAuthStore(Arc<Mutex<Option<McpAuthAttempt>>>);

struct McpAuthAttempt {
    id: Uuid,
    status: McpAuthStatus,
    callback_port: Option<u16>,
    callback_path: Option<String>,
    expected_state: Option<String>,
    commands: mpsc::Sender<McpAuthCmd>,
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct McpAuthStatus {
    ok: bool,
    id: String,
    mcp_name: String,
    phase: &'static str,
    approval_url: Option<String>,
    error: Option<String>,
}

impl McpAuthStatus {
    fn new(id: Uuid, mcp_name: String, phase: &'static str) -> Self {
        Self {
            ok: true,
            id: id.to_string(),
            mcp_name,
            phase,
            approval_url: None,
            error: None,
        }
    }
}

enum McpAuthCmd {
    Callback(String),
    Cancel,
}

impl McpAuthStore {
    fn update(&self, id: Uuid, f: impl FnOnce(&mut McpAuthAttempt)) {
        if let Some(attempt) = self.0.lock().as_mut().filter(|a| a.id == id) {
            f(attempt);
        }
    }
}

fn extract_mcp_approval_url(line: &str) -> Option<(String, u16, String, Option<String>)> {
    let cleaned = md_pty::submitter::strip_ansi(line);
    for token in cleaned.split_whitespace() {
        let trimmed = token.trim_matches(|c: char| matches!(c, '"' | '\'' | '<' | '>' | '(' | ')'));
        if !trimmed.starts_with("https://") {
            continue;
        }
        let Ok(url) = Url::parse(trimmed) else {
            continue;
        };
        let redirect_raw = url
            .query_pairs()
            .find(|(k, _)| k == "redirect_uri")
            .map(|(_, v)| v.into_owned())?;
        let Ok(redirect) = Url::parse(&redirect_raw) else {
            continue;
        };
        if redirect.scheme() != "http"
            || !matches!(redirect.host_str(), Some("127.0.0.1" | "localhost"))
        {
            continue;
        }
        let port = redirect.port()?;
        let path = redirect.path().to_string();
        if !path.starts_with('/') {
            continue;
        }
        let state = url
            .query_pairs()
            .find(|(k, _)| k == "state")
            .map(|(_, v)| v.into_owned());
        return Some((trimmed.to_string(), port, path, state));
    }
    None
}

fn validate_mcp_callback(
    raw: &str,
    expected_port: u16,
    expected_path: &str,
    expected_state: Option<&str>,
) -> Result<String, String> {
    let trimmed = raw.trim();
    if trimmed.is_empty()
        || trimmed.len() > 8192
        || trimmed.chars().any(char::is_whitespace)
    {
        return Err("Paste the complete callback URL on one line.".into());
    }
    let parsed = Url::parse(trimmed)
        .map_err(|_| "Paste the complete callback URL (http://127.0.0.1:.../callback?...)." .to_string())?;
    if parsed.scheme() != "http"
        || !matches!(parsed.host_str(), Some("127.0.0.1" | "localhost"))
        || parsed.port() != Some(expected_port)
        || parsed.path() != expected_path
    {
        return Err("Callback URL does not match the active MCP sign-in.".into());
    }
    let query = parsed
        .query()
        .filter(|q| !q.is_empty())
        .ok_or_else(|| "Callback URL is missing OAuth parameters.".to_string())?;
    let has_code_or_error = parsed
        .query_pairs()
        .any(|(k, v)| (k == "code" || k == "error") && !v.is_empty());
    if !has_code_or_error {
        return Err("Callback URL does not contain an authorization code.".into());
    }
    if let Some(expected) = expected_state {
        let got = parsed
            .query_pairs()
            .find(|(k, _)| k == "state")
            .map(|(_, v)| v.into_owned());
        if got.as_deref() != Some(expected) {
            return Err("Callback state does not match the active sign-in.".into());
        }
    }
    Ok(format!("{expected_path}?{query}"))
}

async fn deliver_local_callback(port: u16, path_and_query: &str) -> Result<u16, String> {
    let mut stream = tokio::time::timeout(
        Duration::from_secs(5),
        tokio::net::TcpStream::connect(("127.0.0.1", port)),
    )
    .await
    .map_err(|_| "Timed out connecting to OpenCode callback listener.".to_string())?
    .map_err(|e| format!("Could not reach OpenCode callback listener: {e}"))?;

    let req = format!(
        "GET {path_and_query} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nConnection: close\r\n\r\n"
    );
    stream
        .write_all(req.as_bytes())
        .await
        .map_err(|e| format!("Failed sending callback: {e}"))?;
    let _ = stream.flush().await;

    let mut buf = [0u8; 256];
    let n = tokio::time::timeout(Duration::from_secs(10), stream.read(&mut buf))
        .await
        .map_err(|_| "Timed out waiting for OpenCode callback response.".to_string())?
        .map_err(|e| format!("Failed reading callback response: {e}"))?;
    let header = String::from_utf8_lossy(&buf[..n]);
    let status = header
        .lines()
        .next()
        .and_then(|line| line.split_whitespace().nth(1))
        .and_then(|code| code.parse::<u16>().ok())
        .unwrap_or(200);
    Ok(status)
}

async fn run_mcp_auth_task(
    opencode_bin: PathBuf,
    mcp_name: String,
    store: McpAuthStore,
    id: Uuid,
    mut rx: mpsc::Receiver<McpAuthCmd>,
) {
    let mut cmd = tokio::process::Command::new(opencode_bin);
    cmd.args(["mcp", "auth", &mcp_name, "--standalone"])
        .env("NO_COLOR", "1")
        .env("TERM", "dumb")
        .env("BROWSER", "/bin/false")
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .kill_on_drop(true);

    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => {
            store.update(id, |a| {
                a.status.phase = "failed";
                a.status.error = Some(format!("Could not start `opencode mcp auth`: {e}"));
            });
            return;
        }
    };

    let (line_tx, mut line_rx) = mpsc::channel::<String>(64);
    if let Some(stdout) = child.stdout.take() {
        let tx = line_tx.clone();
        tokio::spawn(async move {
            let mut lines = BufReader::new(stdout).lines();
            while let Ok(Some(line)) = lines.next_line().await {
                if tx.send(line).await.is_err() {
                    break;
                }
            }
        });
    }
    if let Some(stderr) = child.stderr.take() {
        let tx = line_tx.clone();
        tokio::spawn(async move {
            let mut lines = BufReader::new(stderr).lines();
            while let Ok(Some(line)) = lines.next_line().await {
                if tx.send(line).await.is_err() {
                    break;
                }
            }
        });
    }
    drop(line_tx);

    let deadline = tokio::time::Instant::now() + MCP_AUTH_TTL;
    let mut callback_port: Option<u16> = None;
    let mut last_detail = String::new();

    loop {
        tokio::select! {
            _ = tokio::time::sleep_until(deadline) => {
                let _ = child.kill().await;
                store.update(id, |a| {
                    a.status.phase = "expired";
                    a.status.error = Some("Sign-in timed out after 5 minutes.".into());
                });
                return;
            }
            maybe_line = line_rx.recv() => {
                if let Some(line) = maybe_line {
                    let clean = md_pty::submitter::strip_ansi(&line).trim().to_string();
                    if !clean.is_empty() && !clean.starts_with('┌') && !clean.starts_with('│') && !clean.starts_with('└') {
                        last_detail = clean.clone();
                    }
                    if callback_port.is_none()
                        && let Some((url, port, path, state)) = extract_mcp_approval_url(&line)
                    {
                        callback_port = Some(port);
                        store.update(id, |a| {
                            a.status.phase = "approval";
                            a.status.approval_url = Some(url);
                            a.callback_port = Some(port);
                            a.callback_path = Some(path);
                            a.expected_state = state;
                        });
                    }
                } else {
                    break;
                }
            }
            maybe_cmd = rx.recv() => {
                match maybe_cmd {
                    Some(McpAuthCmd::Cancel) | None => {
                        let _ = child.kill().await;
                        store.update(id, |a| {
                            a.status.phase = "cancelled";
                        });
                        return;
                    }
                    Some(McpAuthCmd::Callback(path_and_query)) => {
                        let Some(port) = callback_port else {
                            continue;
                        };
                        store.update(id, |a| {
                            a.status.phase = "verifying";
                            a.status.error = None;
                        });
                        if let Err(err) = deliver_local_callback(port, &path_and_query).await {
                            store.update(id, |a| {
                                a.status.phase = "approval";
                                a.status.error = Some(err);
                            });
                            continue;
                        }
                        match tokio::time::timeout(Duration::from_secs(20), child.wait()).await {
                            Ok(Ok(exit)) if exit.success() => {
                                store.update(id, |a| {
                                    a.status.phase = "connected";
                                    a.status.error = None;
                                });
                            }
                            Ok(Ok(_)) => {
                                store.update(id, |a| {
                                    a.status.phase = "failed";
                                    a.status.error = Some(if last_detail.is_empty() {
                                        "OpenCode rejected the OAuth callback.".into()
                                    } else {
                                        last_detail.clone()
                                    });
                                });
                            }
                            _ => {
                                let _ = child.kill().await;
                                store.update(id, |a| {
                                    a.status.phase = "failed";
                                    a.status.error = Some("Timed out finalizing MCP OAuth.".into());
                                });
                            }
                        }
                        return;
                    }
                }
            }
            exit = child.wait() => {
                match exit {
                    Ok(status) if status.success() => {
                        store.update(id, |a| {
                            a.status.phase = "connected";
                            a.status.error = None;
                        });
                    }
                    _ => {
                        store.update(id, |a| {
                            a.status.phase = "failed";
                            a.status.error = Some(if last_detail.is_empty() {
                                "MCP sign-in exited before completing.".into()
                            } else {
                                last_detail.clone()
                            });
                        });
                    }
                }
                return;
            }
        }
    }

    match child.wait().await {
        Ok(status) if status.success() => {
            store.update(id, |a| {
                a.status.phase = "connected";
                a.status.error = None;
            });
        }
        _ => {
            store.update(id, |a| {
                a.status.phase = "failed";
                a.status.error = Some(if last_detail.is_empty() {
                    "MCP sign-in did not produce an authorization link.".into()
                } else {
                    last_detail
                });
            });
        }
    }
}

async fn start_mcp_auth(
    Path(name): Path<String>,
    Extension(store): Extension<McpAuthStore>,
) -> Json<Value> {
    if !valid_provider_id(&name) || name == "servers" {
        return Json(json!({ "ok": false, "error": "Invalid MCP name." }));
    }
    let Some(opencode_bin) = md_pty::manager::resolve_command("opencode") else {
        return Json(json!({ "ok": false, "error": "OpenCode CLI is not installed." }));
    };

    // Cancel any previous active attempt before starting a new one.
    let prev = store.0.lock().take();
    if let Some(old) = prev {
        let _ = old.commands.try_send(McpAuthCmd::Cancel);
    }

    let id = Uuid::new_v4();
    let (tx, rx) = mpsc::channel(4);
    let status = McpAuthStatus::new(id, name.clone(), "starting");
    *store.0.lock() = Some(McpAuthAttempt {
        id,
        status: status.clone(),
        callback_port: None,
        callback_path: None,
        expected_state: None,
        commands: tx,
    });
    tokio::spawn(run_mcp_auth_task(opencode_bin, name, store, id, rx));
    Json(serde_json::to_value(status).unwrap_or_else(|_| json!({ "ok": false, "error": "Serialization error" })))
}

async fn mcp_auth_status(
    Path(id): Path<String>,
    Extension(store): Extension<McpAuthStore>,
) -> Json<Value> {
    let Ok(parsed) = Uuid::parse_str(&id) else {
        return Json(json!({ "ok": false, "error": "Invalid sign-in ID." }));
    };
    let guard = store.0.lock();
    if let Some(attempt) = guard.as_ref().filter(|a| a.id == parsed) {
        return Json(
            serde_json::to_value(&attempt.status)
                .unwrap_or_else(|_| json!({ "ok": false, "error": "Serialization error" })),
        );
    }
    Json(json!({ "ok": false, "error": "Sign-in attempt not found or expired." }))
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
    let Ok(parsed) = Uuid::parse_str(&id) else {
        return Json(json!({ "ok": false, "error": "Invalid sign-in ID." }));
    };
    let (tx, validated, status_snapshot) = {
        let guard = store.0.lock();
        let Some(attempt) = guard.as_ref().filter(|a| a.id == parsed) else {
            return Json(json!({ "ok": false, "error": "Sign-in attempt not found or expired." }));
        };
        let (Some(port), Some(path)) = (attempt.callback_port, attempt.callback_path.as_deref()) else {
            return Json(json!({ "ok": false, "error": "Authorization URL is not ready yet." }));
        };
        let validated = validate_mcp_callback(
            &req.callback_url,
            port,
            path,
            attempt.expected_state.as_deref(),
        );
        (attempt.commands.clone(), validated, attempt.status.clone())
    };

    let path_and_query = match validated {
        Ok(pq) => pq,
        Err(err) => return Json(json!({ "ok": false, "error": err })),
    };

    if tx.send(McpAuthCmd::Callback(path_and_query)).await.is_err() {
        return Json(json!({ "ok": false, "error": "Sign-in process is no longer active." }));
    }
    let mut updated = status_snapshot;
    updated.phase = "verifying";
    updated.error = None;
    Json(serde_json::to_value(updated).unwrap_or_else(|_| json!({ "ok": true })))
}

async fn cancel_mcp_auth(
    Path(id): Path<String>,
    Extension(store): Extension<McpAuthStore>,
) -> Json<Value> {
    let Ok(parsed) = Uuid::parse_str(&id) else {
        return Json(json!({ "ok": false, "error": "Invalid sign-in ID." }));
    };
    let tx = store
        .0
        .lock()
        .as_ref()
        .filter(|a| a.id == parsed)
        .map(|a| a.commands.clone());
    if let Some(tx) = tx {
        let _ = tx.send(McpAuthCmd::Cancel).await;
        return Json(json!({ "ok": true, "phase": "cancelled" }));
    }
    Json(json!({ "ok": true, "phase": "cancelled" }))
}

async fn logout_mcp(Path(name): Path<String>) -> Json<Value> {
    if !valid_provider_id(&name) || name == "servers" {
        return Json(json!({ "ok": false, "error": "Invalid MCP name." }));
    }
    let Some(opencode_bin) = md_pty::manager::resolve_command("opencode") else {
        return Json(json!({ "ok": false, "error": "OpenCode CLI is not installed." }));
    };
    let mut cmd = tokio::process::Command::new(opencode_bin);
    cmd.args(["mcp", "logout", &name, "--standalone"])
        .env("NO_COLOR", "1")
        .stdin(Stdio::null())
        .kill_on_drop(true);
    match tokio::time::timeout(Duration::from_secs(15), cmd.output()).await {
        Ok(Ok(out)) if out.status.success() => Json(json!({ "ok": true, "loggedOut": name })),
        Ok(Ok(out)) => {
            let msg = String::from_utf8_lossy(&out.stderr).trim().to_string();
            Json(json!({
                "ok": false,
                "error": if msg.is_empty() { "Could not disconnect MCP credentials." } else { &msg }
            }))
        }
        _ => Json(json!({ "ok": false, "error": "Timed out disconnecting MCP credentials." })),
    }
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/opencode/overview", get(get_overview))
        .route("/api/v1/opencode/providers", post(upsert_provider))
        .route("/api/v1/opencode/providers/{id}", delete(delete_provider))
        .route("/api/v1/opencode/providers/{id}/key", post(save_provider_key))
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

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn backup_first_provider_crud_preserves_existing_schema_and_masks_keys() {
        let dir_buf = std::env::temp_dir().join(format!("md-opencode-test-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();
        let initial = json!({
            "$schema": "https://opencode.ai/config.json",
            "mcp": {
                "servers": {
                    "canva": { "type": "remote", "url": "https://mcp.canva.com/mcp" }
                }
            },
            "providers": {
                "evren": {
                    "name": "EVREN",
                    "package": "@opencode/ai/providers/openai-compatible",
                    "settings": { "baseURL": "https://example.test/v1", "apiKey": "sk-secret-9876" },
                    "models": { "glm-5.3": { "name": "GLM-5.3" } }
                }
            }
        });
        fs::write(dir.join("opencode.json"), serde_json::to_string_pretty(&initial).unwrap()).unwrap();

        // Overview masks raw key and reports MCPs & providers cleanly.
        let ov = build_overview(dir, true, Some("2.4.3".into()), vec!["MY_API_TOKEN".into()]);
        let ov_text = ov.to_string();
        assert!(!ov_text.contains("sk-secret-9876"), "raw API key must never leak");
        assert_eq!(ov["providers"][0]["apiKeyHint"], "••••9876");
        assert_eq!(ov["mcps"][0]["name"], "canva");
        assert_eq!(ov["availableSecrets"][0], "MY_API_TOKEN");

        // Adding a new provider creates a backup and preserves `evren` + `mcp`.
        let added = upsert_provider_in_dir(
            dir,
            UpsertProviderReq {
                id: "my-llm".into(),
                name: "My LLM".into(),
                package: String::new(),
                base_url: "https://llm.local/v1".into(),
                env_var: "MY_LLM_KEY".into(),
                api_key: "sk-new-4321".into(),
                models: vec!["model-a".into()],
                replace_models: false,
            },
        )
        .unwrap();
        let backup_name = added["backup"].as_str().expect("backup created").to_string();
        let after_add = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
        assert_eq!(after_add["providers"].as_array().unwrap().len(), 2);
        assert_eq!(after_add["mcps"][0]["name"], "canva");

        // Removing the provider preserves `evren`.
        remove_provider_in_dir(dir, "my-llm").unwrap();
        let after_rm = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
        assert_eq!(after_rm["providers"].as_array().unwrap().len(), 1);
        assert_eq!(after_rm["providers"][0]["id"], "evren");
        assert_eq!(after_rm["providers"][0]["modelCount"], 1);

        // Restoring the first backup succeeds and keeps valid JSON.
        let restored = restore_backup_in_dir(dir, &backup_name).unwrap();
        assert_eq!(restored["ok"], true);
        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn opencode_jsonc_with_comments_and_trailing_commas_loads_and_backs_up_cleanly() {
        let dir_buf = std::env::temp_dir().join(format!("md-opencode-jsonc-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();
        let raw_jsonc = r#"{
            // User comment that must not break OpenCode Settings
            "$schema": "https://opencode.ai/config.json",
            "model": "evren/glm-5.3",
            "providers": {
                "evren": {
                    "name": "EVREN",
                    "settings": { "apiKey": "{env:EVREN_KEY}", },
                },
            },
        }"#;
        fs::write(dir.join("opencode.jsonc"), raw_jsonc).unwrap();

        let ov = build_overview(dir, true, Some("2.4.3".into()), vec!["EVREN_KEY".into()]);
        assert!(ov["parseError"].is_null(), "jsonc comments must parse cleanly");
        assert_eq!(ov["providers"][0]["apiKeyHint"], "{env:EVREN_KEY}");

        let saved = save_api_key_in_dir(dir, "evren", "sk-jsonc-9999").unwrap();
        let bname = saved["backup"].as_str().unwrap();
        assert!(bname.ends_with(".jsonc"), "backup keeps .jsonc extension");
        assert!(
            !dir.join("opencode.json").exists(),
            "updating opencode.jsonc must not create a shadowing opencode.json"
        );
        let backup_raw = fs::read_to_string(dir.join("backups").join(bname)).unwrap();
        assert!(backup_raw.contains("// User comment"));

        let restored = restore_backup_in_dir(dir, bname).unwrap();
        assert_eq!(restored["ok"], true);
        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn legacy_singular_provider_and_options_support_key_update_merge_and_delete() {
        let dir_buf = std::env::temp_dir().join(format!("md-opencode-v1-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();
        let initial = json!({
            "$schema": "https://opencode.ai/config.json",
            "model": "omlx/Inkling-2-Mini-oQ4e-mtp",
            "provider": {
                "omlx": {
                    "name": "oMLX",
                    "npm": "@ai-sdk/openai-compatible",
                    "options": {
                        "apiKey": "{env:OMLX_API_KEY}",
                        "baseURL": "https://altan.nouva.cloud/v1"
                    },
                    "models": {
                        "Inkling-2-Mini-oQ4e-mtp": { "name": "Inkling-2-Mini-oQ4e-mtp" }
                    }
                }
            },
            "providers": {
                "mimo-free": {
                    "name": "mimo-free",
                    "package": "@opencode/ai/providers/openai-compatible",
                    "settings": {
                        "apiKey": "sk-mimo-1234",
                        "baseURL": "https://tokenharbor.ai/v1"
                    }
                }
            }
        });
        fs::write(
            dir.join("opencode.jsonc"),
            serde_json::to_string_pretty(&initial).unwrap(),
        )
        .unwrap();

        // Both `providers` and legacy `provider` entries are visible.
        let ov = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
        let ids: Vec<&str> = ov["providers"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|p| p["id"].as_str())
            .collect();
        assert!(ids.contains(&"omlx"), "legacy provider must be visible");
        assert!(ids.contains(&"mimo-free"), "v2 provider must be visible");

        // Clearing API key on legacy `provider` updates `options.apiKey` in place.
        let cleared = save_api_key_in_dir(dir, "omlx", "").unwrap();
        assert_eq!(cleared["hasApiKey"], false);
        let (_, cfg_after_clear, _) = read_config_object(dir).unwrap();
        assert!(
            cfg_after_clear["provider"]["omlx"]["options"]
                .get("apiKey")
                .is_none(),
            "apiKey should be removed from legacy options"
        );
        assert!(
            cfg_after_clear["provider"]["omlx"].get("settings").is_none(),
            "should not create duplicate settings alongside options"
        );

        // Removing legacy `omlx` succeeds and keeps `mimo-free`.
        let removed = remove_provider_in_dir(dir, "omlx").unwrap();
        assert_eq!(removed["ok"], true);
        let ov_after = build_overview(dir, true, Some("2.4.3".into()), Vec::new());
        let ids_after: Vec<&str> = ov_after["providers"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|p| p["id"].as_str())
            .collect();
        assert_eq!(ids_after, vec!["mimo-free"]);

        // Removing a missing provider reports the actual filename (`opencode.jsonc`).
        let err = remove_provider_in_dir(dir, "omlx").unwrap_err();
        assert!(err.contains("opencode.jsonc"), "unexpected err: {err}");

        // Putting a model ID with ':' or '-' into env_var fails fast with a clear message.
        let bad_env = upsert_provider_in_dir(
            dir,
            UpsertProviderReq {
                id: "bad-env".into(),
                name: String::new(),
                package: String::new(),
                base_url: "https://tokenharbor.ai/v1".into(),
                env_var: "mimo-v2.6-flash:free".into(),
                api_key: String::new(),
                models: Vec::new(),
                replace_models: false,
            },
        )
        .unwrap_err();
        assert!(bad_env.contains("Models field"), "unexpected err: {bad_env}");

        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn upsert_provider_replace_models_edits_models_and_key_together() {
        let dir_buf = std::env::temp_dir().join(format!("md-oc-edit-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();
        let initial = json!({
            "providers": {
                "evren": {
                    "name": "EVREN",
                    "package": "@opencode/ai/providers/openai-compatible",
                    "settings": { "baseURL": "https://old.example/v1", "apiKey": "sk-keep-1111" },
                    "models": {
                        "glm-5": { "name": "GLM-5", "limit": { "context": 128000 } },
                        "old-model": { "name": "Old Model" }
                    }
                }
            }
        });
        fs::write(dir.join("opencode.json"), serde_json::to_string_pretty(&initial).unwrap()).unwrap();

        // Add a new model, remove `old-model`, keep existing API key when api_key is blank, preserve glm-5 metadata.
        upsert_provider_in_dir(
            dir,
            UpsertProviderReq {
                id: "evren".into(),
                name: "EVREN".into(),
                package: String::new(),
                base_url: "https://new.example/v1".into(),
                env_var: String::new(),
                api_key: String::new(),
                models: vec!["glm-5".into(), "qwen-3".into()],
                replace_models: true,
            },
        )
        .unwrap();

        let (_, cfg, _) = read_config_object(dir).unwrap();
        let evren = &cfg["providers"]["evren"];
        assert_eq!(evren["settings"]["apiKey"], "sk-keep-1111");
        assert_eq!(evren["settings"]["baseURL"], "https://new.example/v1");
        assert_eq!(evren["models"]["glm-5"]["limit"]["context"], 128000);
        assert!(evren["models"].get("qwen-3").is_some());
        assert!(evren["models"].get("old-model").is_none());

        // Now update API key and models together.
        upsert_provider_in_dir(
            dir,
            UpsertProviderReq {
                id: "evren".into(),
                name: "EVREN".into(),
                package: String::new(),
                base_url: "https://new.example/v1".into(),
                env_var: String::new(),
                api_key: "sk-updated-9999".into(),
                models: vec!["glm-5".into(), "qwen-3".into(), "deepseek-r1".into()],
                replace_models: true,
            },
        )
        .unwrap();
        let ov = build_overview(dir, true, None, Vec::new());
        assert_eq!(ov["providers"][0]["apiKeyHint"], "••••9999");
        assert_eq!(ov["providers"][0]["modelCount"], 3);

        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn property_secret_never_leaks_and_unknown_keys_survive_crud() {
        fn next_u64(state: &mut u64) -> u64 {
            *state = state.wrapping_add(0x9E37_79B9_7F4A_7C15);
            let mut z = *state;
            z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
            z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
            z ^ (z >> 31)
        }
        const ALPHANUM: &[u8] = b"abcdefghijklmnopqrstuvwxyz0123456789_-";
        let dir_buf = std::env::temp_dir().join(format!("md-oc-prop-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();

        let mut rng = 0xD00D_BEEF_CAFE_1234_u64;
        for case in 0..48 {
            let pid_len = 2 + (next_u64(&mut rng) as usize % 14);
            let mut pid = String::from("p");
            for _ in 0..pid_len {
                pid.push(ALPHANUM[(next_u64(&mut rng) as usize) % ALPHANUM.len()] as char);
            }
            let raw_secret = format!("sk-{:016x}{:016x}", next_u64(&mut rng), next_u64(&mut rng));
            let custom_tag = format!("small-model-{case}");

            let seed = json!({
                "$schema": "https://opencode.ai/config.json",
                "small_model": custom_tag,
                "plugin": ["@custom/plugin"],
            });
            fs::write(dir.join("opencode.json"), serde_json::to_string(&seed).unwrap()).unwrap();

            upsert_provider_in_dir(
                dir,
                UpsertProviderReq {
                    id: pid.clone(),
                    name: "Prop".into(),
                    package: String::new(),
                    base_url: "https://api.example.test/v1".into(),
                    env_var: "PROP_KEY".into(),
                    api_key: raw_secret.clone(),
                    models: vec!["m1".into()],
                    replace_models: false,
                },
            )
            .unwrap();

            let ov = build_overview(dir, true, None, Vec::new());
            assert!(
                !ov.to_string().contains(&raw_secret),
                "case {case}: raw secret leaked in overview"
            );
            assert_eq!(ov["smallModel"].as_str(), Some(custom_tag.as_str()));
            assert_eq!(ov["plugins"].as_array().unwrap().len(), 1);

            remove_provider_in_dir(dir, &pid).unwrap();
            let ov_after = build_overview(dir, true, None, Vec::new());
            assert_eq!(ov_after["providers"].as_array().unwrap().len(), 0);
            assert_eq!(ov_after["smallModel"].as_str(), Some(custom_tag.as_str()));
        }
        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn backups_capped_at_five_and_deletable() {
        let dir_buf = std::env::temp_dir().join(format!("md-oc-bak5-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();
        fs::write(dir.join("opencode.json"), r#"{"$schema":"https://opencode.ai/config.json"}"#).unwrap();

        let bdir = backups_dir(dir);
        fs::create_dir_all(&bdir).unwrap();
        for i in 1..=7 {
            fs::write(bdir.join(format!("opencode-170000000000{i}.json")), "{}").unwrap();
        }
        // Triggering one more backup prunes down to MAX_BACKUPS (5).
        let newest = create_backup_file(dir).unwrap().expect("backup created");
        let listed = list_backups(dir);
        assert_eq!(listed.len(), MAX_BACKUPS);
        assert!(listed.iter().any(|b| b["name"].as_str() == Some(newest.as_str())));

        // Deleting a valid backup removes it; traversal is rejected.
        assert!(delete_backup_in_dir(dir, "../opencode.json").is_err());
        let deleted = delete_backup_in_dir(dir, &newest).unwrap();
        assert_eq!(deleted["ok"], true);
        assert_eq!(list_backups(dir).len(), MAX_BACKUPS - 1);
        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn mcp_crud_and_oauth_url_validation() {
        let dir_buf = std::env::temp_dir().join(format!("md-oc-mcp-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(&dir_buf).unwrap();
        let dir = dir_buf.as_path();
        fs::write(
            dir.join("opencode.json"),
            r#"{"mcp":{"legacy":{"type":"remote","url":"https://legacy.example/mcp"}}}"#,
        )
        .unwrap();

        upsert_mcp_in_dir(
            dir,
            UpsertMcpReq {
                name: "canva".into(),
                kind: "remote".into(),
                url: "https://mcp.canva.com/mcp".into(),
                command: Vec::new(),
            },
        )
        .unwrap();
        let ov = build_overview(dir, true, None, Vec::new());
        let names: Vec<&str> = ov["mcps"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|m| m["name"].as_str())
            .collect();
        assert!(names.contains(&"canva"));
        assert!(names.contains(&"legacy"));

        remove_mcp_in_dir(dir, "legacy").unwrap();
        remove_mcp_in_dir(dir, "canva").unwrap();
        let ov2 = build_overview(dir, true, None, Vec::new());
        assert_eq!(ov2["mcps"].as_array().unwrap().len(), 0);

        // OAuth approval URL extraction & strict loopback callback validation.
        let line = "●  https://mcp.canva.com/authorize?response_type=code&redirect_uri=http%3A%2F%2F127.0.0.1%3A37997%2Fcallback&state=abc123";
        let (url, port, path, state) = extract_mcp_approval_url(line).expect("extracted");
        assert!(url.starts_with("https://mcp.canva.com/authorize"));
        assert_eq!(port, 37997);
        assert_eq!(path, "/callback");
        assert_eq!(state.as_deref(), Some("abc123"));

        let ok = validate_mcp_callback(
            "http://127.0.0.1:37997/callback?code=xyz&state=abc123",
            37997,
            "/callback",
            Some("abc123"),
        )
        .unwrap();
        assert_eq!(ok, "/callback?code=xyz&state=abc123");
        assert!(validate_mcp_callback("https://evil.test/callback?code=xyz&state=abc123", 37997, "/callback", Some("abc123")).is_err());
        assert!(validate_mcp_callback("http://127.0.0.1:9999/callback?code=xyz&state=abc123", 37997, "/callback", Some("abc123")).is_err());
        assert!(validate_mcp_callback("http://127.0.0.1:37997/callback?code=xyz&state=wrong", 37997, "/callback", Some("abc123")).is_err());

        let _ = fs::remove_dir_all(&dir_buf);
    }

    #[test]
    fn overview_and_delete_cover_agent_scoped_opencode_mcps() {
        let base = std::env::temp_dir().join(format!("md-oc-agent-mcp-{}", uuid::Uuid::new_v4()));
        let global_dir = base.join("global");
        let agent_oc_dir = base.join("hive/agents/meredith-1/.opencode");
        fs::create_dir_all(&global_dir).unwrap();
        fs::create_dir_all(&agent_oc_dir).unwrap();

        fs::write(
            global_dir.join("opencode.json"),
            serde_json::to_string_pretty(&json!({
                "mcp": {
                    "servers": {
                        "parallel-mcp": { "type": "remote", "url": "https://mcp.parallel.ai/mcp" }
                    }
                }
            }))
            .unwrap(),
        )
        .unwrap();
        fs::write(
            agent_oc_dir.join("opencode.json"),
            serde_json::to_string_pretty(&json!({
                "mcp": {
                    "servers": {
                        "canva": { "type": "remote", "url": "https://mcp.canva.com/mcp" }
                    }
                }
            }))
            .unwrap(),
        )
        .unwrap();

        let agent_dirs = collect_agent_opencode_dirs(Some(&base));
        assert_eq!(agent_dirs.len(), 1);
        assert_eq!(agent_dirs[0].0, "meredith-1");

        let ov = build_overview_with_agents(&global_dir, &agent_dirs, true, None, Vec::new());
        let mcps = ov["mcps"].as_array().unwrap();
        assert_eq!(mcps.len(), 2);
        let canva = mcps.iter().find(|m| m["name"] == "canva").expect("canva surfaced");
        assert_eq!(canva["scope"], "agent:meredith-1");
        assert_eq!(canva["target"], "https://mcp.canva.com/mcp");
        let parallel = mcps.iter().find(|m| m["name"] == "parallel-mcp").expect("parallel surfaced");
        assert_eq!(parallel["scope"], "global");

        let rm = remove_mcp_from_scopes(&global_dir, &agent_dirs, "canva").unwrap();
        assert_eq!(rm["removed"], "canva");
        assert_eq!(rm["scopes"], json!(["agent:meredith-1"]));

        let ov2 = build_overview_with_agents(&global_dir, &agent_dirs, true, None, Vec::new());
        let names2: Vec<&str> = ov2["mcps"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|m| m["name"].as_str())
            .collect();
        assert_eq!(names2, vec!["parallel-mcp"]);

        let _ = fs::remove_dir_all(&base);
    }
}
