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
fn set_mode_600(path: &FsPath) {
    use std::os::unix::fs::PermissionsExt;
    let _ = fs::set_permissions(path, fs::Permissions::from_mode(0o600));
}

#[cfg(not(unix))]
fn set_mode_600(_path: &FsPath) {}

#[cfg(unix)]
fn set_mode_700(path: &FsPath) {
    use std::os::unix::fs::PermissionsExt;
    let _ = fs::set_permissions(path, fs::Permissions::from_mode(0o700));
}

#[cfg(not(unix))]
fn set_mode_700(_path: &FsPath) {}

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
    let parsed: Map<String, Value> = serde_json::from_str(&raw)
        .map_err(|e| format!("Could not parse {}: {e}", path.display()))?;
    Ok((path, parsed, true))
}

fn create_backup_file(dir: &FsPath) -> Result<Option<String>, String> {
    let src = config_file_path(dir);
    if !src.exists() {
        return Ok(None);
    }
    let bdir = backups_dir(dir);
    fs::create_dir_all(&bdir).map_err(|e| format!("Could not create backup directory: {e}"))?;
    set_mode_700(&bdir);
    let ts = md_core::time::now_ms();
    let name = format!("opencode-{ts}.json");
    let dst = bdir.join(&name);
    fs::copy(&src, &dst).map_err(|e| format!("Could not write backup: {e}"))?;
    set_mode_600(&dst);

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
    set_mode_700(dir);
    let backup_name = create_backup_file(dir)?;
    let target = dir.join("opencode.json");
    let serialized = serde_json::to_string_pretty(&Value::Object(config.clone()))
        .map_err(|e| format!("Could not serialize OpenCode config: {e}"))?;
    // Validate round-trip before touching disk.
    let _: Map<String, Value> = serde_json::from_str(&serialized)
        .map_err(|e| format!("Refused to write invalid JSON: {e}"))?;
    md_core::repo_fs::atomic_write_string(&target, &(serialized + "\n"))
        .map_err(|e| format!("Could not save {}: {e}", target.display()))?;
    set_mode_600(&target);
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
        if !name.starts_with("opencode-") || !name.ends_with(".json") {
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
    rows.sort_by(|a, b| b.0.cmp(&a.0));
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

    // Providers (`providers` preferred in v2, fallback `provider`).
    let mut providers = Vec::new();
    let provider_map = config
        .get("providers")
        .or_else(|| config.get("provider"))
        .and_then(Value::as_object);
    if let Some(map) = provider_map {
        for (id, entry) in map {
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
    Json(
        tokio::task::spawn_blocking(move || {
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            build_overview(&dir, installed, version, available_secrets)
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not inspect OpenCode config." })),
    )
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
    let (_, mut config, _) = read_config_object(dir)?;
    let providers = config
        .entry("providers".to_string())
        .or_insert_with(|| Value::Object(Map::new()))
        .as_object_mut()
        .ok_or_else(|| "Existing `providers` field in opencode.json is not an object.".to_string())?;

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

    let pkg = if req.package.trim().is_empty() {
        entry
            .get("package")
            .and_then(Value::as_str)
            .unwrap_or("@opencode/ai/providers/openai-compatible")
            .to_string()
    } else {
        req.package.trim().to_string()
    };
    entry.insert("package".to_string(), Value::String(pkg));

    if !req.env_var.trim().is_empty() {
        entry.insert(
            "env".to_string(),
            Value::Array(vec![Value::String(req.env_var.trim().to_string())]),
        );
    }

    let mut settings = entry
        .get("settings")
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
        entry.insert("settings".to_string(), Value::Object(settings));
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
    Json(
        tokio::task::spawn_blocking(move || {
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            match upsert_provider_in_dir(&dir, req) {
                Ok(v) => v,
                Err(e) => json!({ "ok": false, "error": e }),
            }
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not save provider." })),
    )
}

fn remove_provider_in_dir(dir: &FsPath, id: &str) -> Result<Value, String> {
    if !valid_provider_id(id) {
        return Err("Invalid provider ID.".into());
    }
    let (_, mut config, _) = read_config_object(dir)?;
    let removed = config
        .get_mut("providers")
        .and_then(Value::as_object_mut)
        .and_then(|map| map.remove(id))
        .is_some();
    if !removed {
        return Err(format!("Provider `{id}` was not found in opencode.json."));
    }
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({ "ok": true, "removed": id, "backup": backup }))
}

async fn delete_provider(Path(id): Path<String>) -> Json<Value> {
    Json(
        tokio::task::spawn_blocking(move || {
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            match remove_provider_in_dir(&dir, &id) {
                Ok(v) => v,
                Err(e) => json!({ "ok": false, "error": e }),
            }
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not remove provider." })),
    )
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
    let (_, mut config, _) = read_config_object(dir)?;
    let providers = config
        .get_mut("providers")
        .and_then(Value::as_object_mut)
        .ok_or_else(|| "No `providers` section found in opencode.json.".to_string())?;
    let entry = providers
        .get_mut(id)
        .and_then(Value::as_object_mut)
        .ok_or_else(|| format!("Provider `{id}` not found."))?;
    let settings = entry
        .entry("settings".to_string())
        .or_insert_with(|| Value::Object(Map::new()))
        .as_object_mut()
        .ok_or_else(|| "Provider `settings` is not an object.".to_string())?;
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
    Json(
        tokio::task::spawn_blocking(move || {
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            match save_api_key_in_dir(&dir, &id, &req.api_key) {
                Ok(v) => v,
                Err(e) => json!({ "ok": false, "error": e }),
            }
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not update API key." })),
    )
}

async fn create_manual_backup() -> Json<Value> {
    Json(
        tokio::task::spawn_blocking(|| {
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            match create_backup_file(&dir) {
                Ok(Some(name)) => json!({ "ok": true, "backup": name }),
                Ok(None) => json!({ "ok": false, "error": "No opencode.json file exists yet to back up." }),
                Err(e) => json!({ "ok": false, "error": e }),
            }
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not create backup." })),
    )
}

#[derive(Deserialize)]
struct RestoreReq {
    name: String,
}

fn restore_backup_in_dir(dir: &FsPath, name: &str) -> Result<Value, String> {
    if !name.starts_with("opencode-")
        || !name.ends_with(".json")
        || name.contains('/')
        || name.contains('\\')
        || name.contains("..")
    {
        return Err("Invalid backup filename.".into());
    }
    let src = backups_dir(dir).join(name);
    if !src.is_file() {
        return Err("Backup file not found.".into());
    }
    let raw = fs::read_to_string(&src).map_err(|e| format!("Could not read backup: {e}"))?;
    let parsed: Map<String, Value> =
        serde_json::from_str(&raw).map_err(|e| format!("Backup is not valid JSON: {e}"))?;
    let safety_backup = write_config_safely(dir, &parsed)?;
    Ok(json!({
        "ok": true,
        "restored": name,
        "safetyBackup": safety_backup,
    }))
}

async fn restore_backup(Json(req): Json<RestoreReq>) -> Json<Value> {
    Json(
        tokio::task::spawn_blocking(move || {
            let Some(dir) = opencode_config_dir() else {
                return json!({ "ok": false, "error": "Could not resolve OpenCode config directory." });
            };
            match restore_backup_in_dir(&dir, req.name.trim()) {
                Ok(v) => v,
                Err(e) => json!({ "ok": false, "error": e }),
            }
        })
        .await
        .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not restore backup." })),
    )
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
}
