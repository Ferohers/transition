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
use axum::extract::{Path, State};
use axum::routing::{delete, get, post};
use axum::{Json, Router};
use serde::Deserialize;
use serde_json::{Map, Value, json};
use std::fs;
use std::path::{Path as FsPath, PathBuf};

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

    // Keep only the 20 most recent backups to avoid unbounded growth.
    if let Ok(entries) = fs::read_dir(&bdir) {
        let mut files: Vec<PathBuf> = entries
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.is_file())
            .collect();
        files.sort();
        if files.len() > 20 {
            for old in files.iter().take(files.len() - 20) {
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

fn build_overview(
    dir: &FsPath,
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

    // MCP servers (`mcp.servers` in v2, fallback flat `mcp`).
    let mut mcps = Vec::new();
    if let Some(mcp_obj) = config.get("mcp").and_then(Value::as_object) {
        let servers = mcp_obj
            .get("servers")
            .and_then(Value::as_object)
            .unwrap_or(mcp_obj);
        for (name, entry) in servers {
            if name == "servers" {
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
            mcps.push(json!({
                "name": name,
                "type": kind,
                "target": target,
                "disabled": disabled,
            }));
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
    run_opencode_dir("Could not inspect OpenCode config.", move |dir| {
        Ok(build_overview(dir, installed, version, available_secrets))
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

    if !req.models.is_empty() {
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

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/opencode/overview", get(get_overview))
        .route("/api/v1/opencode/providers", post(upsert_provider))
        .route("/api/v1/opencode/providers/{id}", delete(delete_provider))
        .route("/api/v1/opencode/providers/{id}/key", post(save_provider_key))
        .route("/api/v1/opencode/backup", post(create_manual_backup))
        .route("/api/v1/opencode/restore", post(restore_backup))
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
            },
        )
        .unwrap_err();
        assert!(bad_env.contains("Models field"), "unexpected err: {bad_env}");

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
}
