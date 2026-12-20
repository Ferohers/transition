//! Inspection and mutation of OpenCode user and Office agent settings.

mod backup;

use backup::{config_file_path, create_backup_file, list_backups, write_config_safely};
use reqwest::Url;
use serde::Deserialize;
use serde_json::{Map, Value, json};
use std::collections::HashSet;
use std::fs;
use std::path::{Path as FsPath, PathBuf};

pub fn create_backup(dir: &FsPath) -> Result<Value, String> {
    let name = create_backup_file(dir)?
        .ok_or_else(|| "No opencode.json file exists yet to back up.".to_string())?;
    Ok(json!({ "ok": true, "backup": name }))
}

pub fn restore_backup(dir: &FsPath, name: &str) -> Result<Value, String> {
    backup::restore_backup_in_dir(dir, name)
}

pub fn delete_backup(dir: &FsPath, name: &str) -> Result<Value, String> {
    backup::delete_backup_in_dir(dir, name)
}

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

pub(crate) fn valid_provider_id(id: &str) -> bool {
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
    let raw =
        fs::read_to_string(&path).map_err(|e| format!("Could not read {}: {e}", path.display()))?;
    let parsed: Map<String, Value> =
        json5::from_str(&raw).map_err(|e| format!("Could not parse {}: {e}", path.display()))?;
    Ok((path, parsed, true))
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

pub fn collect_agent_opencode_dirs(harness_home: Option<&FsPath>) -> Vec<(String, PathBuf)> {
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
    authenticated_mcps: &HashSet<String>,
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
            let kind =
                obj.get("type")
                    .and_then(Value::as_str)
                    .unwrap_or(if obj.contains_key("url") {
                        "remote"
                    } else {
                        "local"
                    });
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
            let disabled = obj
                .get("disabled")
                .and_then(Value::as_bool)
                .unwrap_or(false)
                || obj.get("enabled").and_then(Value::as_bool) == Some(false);
            let no_auth = obj.get("oauth").and_then(Value::as_bool) == Some(false);
            let connected = if kind == "remote" && !no_auth {
                authenticated_mcps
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
                "noAuth": no_auth,
                "registeredClient": obj.get("oauth").and_then(|o| o.get("client_id")).is_some_and(Value::is_string),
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
    build_overview_with_agents(
        dir,
        &[],
        installed,
        version,
        available_secrets,
        &HashSet::new(),
    )
}

pub fn build_overview_with_agents(
    dir: &FsPath,
    agent_dirs: &[(String, PathBuf)],
    installed: bool,
    version: Option<String>,
    available_secrets: Vec<String>,
    authenticated_mcps: &HashSet<String>,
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
    collect_mcps_from_config(
        &config,
        "global",
        authenticated_mcps,
        &mut seen_mcp_names,
        &mut mcps,
    );
    for (agent_id, agent_oc_dir) in agent_dirs {
        if let Ok((_, agent_cfg, true)) = read_config_object(agent_oc_dir) {
            let scope = format!("agent:{agent_id}");
            collect_mcps_from_config(
                &agent_cfg,
                &scope,
                authenticated_mcps,
                &mut seen_mcp_names,
                &mut mcps,
            );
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

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct UpsertProviderReq {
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

pub fn upsert_provider_in_dir(dir: &FsPath, req: UpsertProviderReq) -> Result<Value, String> {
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
    let section_key = if in_legacy_only {
        "provider"
    } else {
        "providers"
    };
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

pub fn remove_provider_in_dir(dir: &FsPath, id: &str) -> Result<Value, String> {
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

pub fn save_api_key_in_dir(dir: &FsPath, id: &str, api_key: &str) -> Result<Value, String> {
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

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct UpsertMcpReq {
    name: String,
    #[serde(default = "default_mcp_kind")]
    kind: String,
    #[serde(default)]
    url: String,
    #[serde(default)]
    command: Vec<String>,
    #[serde(default)]
    no_auth: bool,
    #[serde(default)]
    oauth: Option<PublicMcpOAuth>,
    #[serde(default, rename = "resetOAuth")]
    reset_oauth: bool,
}

/// OpenCode V2 public-client metadata. Credentials belong to OpenCode's sign-in flow.
#[derive(Deserialize, serde::Serialize)]
#[serde(deny_unknown_fields)]
struct PublicMcpOAuth {
    client_id: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    callback_port: Option<u16>,
    #[serde(skip_serializing_if = "Option::is_none")]
    redirect_uri: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    scope: Option<String>,
}

impl PublicMcpOAuth {
    fn validated(self) -> Result<Value, String> {
        if self.client_id.is_empty()
            || self.client_id.len() > 256
            || !self
                .client_id
                .bytes()
                .all(|b| b.is_ascii_graphic() && !matches!(b, b'{' | b'}'))
        {
            return Err("Enter a public OAuth client ID.".into());
        }
        if self.callback_port == Some(0) {
            return Err("Choose a callback port between 1 and 65535.".into());
        }
        if let Some(uri) = &self.redirect_uri {
            let redirect = Url::parse(uri).map_err(|_| "Invalid OAuth callback URL.")?;
            if redirect.scheme() != "http"
                || !matches!(redirect.host_str(), Some("localhost" | "127.0.0.1"))
                || redirect.port().is_none()
                || redirect.port() != self.callback_port
                || !redirect.username().is_empty()
                || redirect.password().is_some()
                || redirect.query().is_some()
                || redirect.fragment().is_some()
                || redirect.as_str() != uri
                || uri.contains(['{', '}'])
            {
                return Err(
                    "Use an HTTP localhost or 127.0.0.1 callback URL with the specified port."
                        .into(),
                );
            }
        }
        if let Some(scope) = &self.scope
            && (scope.trim().is_empty()
                || scope.len() > 1024
                || !scope.bytes().all(|b| {
                    (b' '..=b'~').contains(&b) && !matches!(b, b'{' | b'}' | b'"' | b'\\')
                }))
        {
            return Err("Enter space-separated OAuth scopes.".into());
        }
        serde_json::to_value(self).map_err(|_| "Could not encode OAuth settings.".into())
    }
}

pub fn mcp_requires_sign_in(cfg: &Value) -> bool {
    cfg.get("oauth").is_some_and(Value::is_object)
        || cfg
            .get("url")
            .and_then(Value::as_str)
            .is_some_and(|url| url.trim_end_matches('/') == "https://mcp.leonardo.ai/v2/mcp")
}

fn default_mcp_kind() -> String {
    "remote".to_string()
}

pub fn upsert_mcp_in_dir(dir: &FsPath, req: UpsertMcpReq) -> Result<Value, String> {
    let name = req.name.trim().to_string();
    if !valid_provider_id(&name) || name == "servers" {
        return Err("MCP name must use only letters, numbers, '-', '_', or '.'.".into());
    }
    let kind = req.kind.trim().to_ascii_lowercase();
    if req.reset_oauth && (req.oauth.is_some() || req.no_auth || kind != "remote") {
        return Err("Choose a single sign-in method for the remote MCP.".into());
    }
    if req.oauth.is_some() && (kind != "remote" || req.no_auth) {
        return Err("OAuth settings require a remote MCP with sign-in enabled.".into());
    }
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
                return Err(
                    "Remote MCP URL must start with https:// (or http://localhost).".into(),
                );
            }
            entry.insert("type".to_string(), Value::String("remote".to_string()));
            entry.insert("url".to_string(), Value::String(raw_url.to_string()));
            if let Some(oauth) = req.oauth {
                entry.insert("oauth".to_string(), oauth.validated()?);
            } else if req.no_auth {
                entry.insert("oauth".to_string(), Value::Bool(false));
            }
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
    // Saving the same endpoint must not erase existing provider-specific settings,
    // or carry headers and OAuth registrations across a change of server.
    if kind == "remote"
        && let Some(old) = servers.get(&name).and_then(Value::as_object)
        && old.get("url") == entry.get("url")
    {
        let mut merged = old.clone();
        if req.reset_oauth || merged.get("oauth") == Some(&Value::Bool(false)) {
            merged.remove("oauth");
        }
        merged.extend(entry);
        entry = merged;
    }
    servers.insert(name.clone(), Value::Object(entry));
    let backup = write_config_safely(dir, &config)?;
    Ok(json!({ "ok": true, "name": name, "backup": backup }))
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

pub fn remove_mcp_from_scopes(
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
        last_backup = res
            .get("backup")
            .and_then(Value::as_str)
            .map(ToString::to_string);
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

#[cfg(test)]
mod tests;
