//! Capability catalog, installed MCP/plugin/CLI discovery, and skill/capability installation routes.

use crate::routes_catalog::resources_root;
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::State,
    routing::{get, post},
};
use serde::Deserialize;
use sha2::{Digest, Sha256};
use serde_json::{Value, json};
use std::{
    path::{Path as FsPath, PathBuf},
    process::{ExitStatus, Stdio},
};
use tokio::{
    io::{AsyncBufReadExt, BufReader},
    process::Command,
};

fn push_mcp_server_entry(
    engine: &str,
    name: &str,
    transport: &str,
    where_path: &FsPath,
    seen_keys: &mut std::collections::HashSet<String>,
    servers: &mut Vec<Value>,
) {
    let key = format!("{engine}:mcp:{name}");
    if !seen_keys.insert(key.clone()) {
        return;
    }
    servers.push(json!({
        "key": key,
        "name": name,
        "engine": engine,
        "scope": "user",
        "transport": transport,
        "where": where_path.display().to_string(),
    }));
}

fn collect_codex_mcp_servers(
    path: &FsPath,
    seen_keys: &mut std::collections::HashSet<String>,
    servers: &mut Vec<Value>,
) {
    let Ok(raw) = std::fs::read_to_string(path) else {
        return;
    };
    let Ok(doc) = raw.parse::<toml_edit::DocumentMut>() else {
        return;
    };
    let Some(tbl) = doc.get("mcp_servers").and_then(|v| v.as_table_like()) else {
        return;
    };
    for (name, item) in tbl.iter() {
        let Some(sub) = item.as_table_like() else {
            continue;
        };
        let transport = if sub.contains_key("url") { "http" } else { "stdio" };
        push_mcp_server_entry("codex", name, transport, path, seen_keys, servers);
    }
}

fn json_mcp_transport(cfg: &Value) -> &'static str {
    if cfg.get("url").is_some()
        || cfg.get("httpUrl").is_some()
        || cfg.get("serverUrl").is_some()
        || cfg.get("type").and_then(|t| t.as_str()) == Some("remote")
    {
        "http"
    } else {
        "stdio"
    }
}

fn collect_json_mcp_servers(
    engine: &str,
    settings_path: &FsPath,
    key: &str,
    seen_keys: &mut std::collections::HashSet<String>,
    servers: &mut Vec<Value>,
) {
    let Ok(raw) = std::fs::read_to_string(settings_path) else {
        return;
    };
    let Ok(val) = serde_json::from_str::<Value>(&raw) else {
        return;
    };
    let Some(mcp) = val.get(key).and_then(|m| m.as_object()) else {
        return;
    };
    if engine == "opencode"
        && key == "mcp"
        && let Some(v2_servers) = mcp.get("servers").and_then(|s| s.as_object())
    {
        for (name, cfg) in v2_servers {
            if cfg.is_object() {
                push_mcp_server_entry(
                    engine,
                    name,
                    json_mcp_transport(cfg),
                    settings_path,
                    seen_keys,
                    servers,
                );
            }
        }
    }
    for (name, cfg) in mcp {
        if engine == "opencode"
            && key == "mcp"
            && name == "servers"
            && cfg.get("command").is_none()
            && cfg.get("url").is_none()
        {
            continue;
        }
        if cfg.is_object() {
            push_mcp_server_entry(
                engine,
                name,
                json_mcp_transport(cfg),
                settings_path,
                seen_keys,
                servers,
            );
        }
    }
}

async fn capabilities_catalog() -> Json<Value> {
    crate::error::run_blocking_json(|| {
        if let Some(root) = resources_root() {
            let p = root.join("capabilities").join("catalog.json");
            if let Ok(raw) = std::fs::read_to_string(&p)
                && let Ok(val) = serde_json::from_str::<Value>(&raw)
            {
                return Json(val);
            }
        }
        Json(json!({ "version": 1, "entries": [], "purposes": [] }))
    })
    .await
}

async fn capabilities_installed(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || capabilities_installed_inner(&state)).await
}

fn capabilities_installed_inner(state: &AppState) -> Json<Value> {
    let home = std::env::var("HOME").ok().map(PathBuf::from);
    let mut plugins = Vec::new();
    let mut servers = Vec::new();
    let include_claude = state.provider_registry.version("claude").is_some();
    let mut seen_server_keys = std::collections::HashSet::new();
    let codex_home_override = std::env::var_os("CODEX_HOME")
        .filter(|d| !d.is_empty())
        .map(PathBuf::from);
    let xdg_config_home = std::env::var_os("XDG_CONFIG_HOME")
        .filter(|d| !d.is_empty())
        .map(PathBuf::from);

    if let Some(ref ch) = codex_home_override {
        collect_codex_mcp_servers(&ch.join("config.toml"), &mut seen_server_keys, &mut servers);
    }
    if let Some(ref xdg) = xdg_config_home {
        collect_json_mcp_servers(
            "opencode",
            &xdg.join("opencode").join("opencode.json"),
            "mcp",
            &mut seen_server_keys,
            &mut servers,
        );
    }

    if let Some(ref home_dir) = home {
        let claude_dir = home_dir.join(".claude");
        if include_claude {
            let enabled_map: std::collections::HashMap<String, bool> =
                std::fs::read_to_string(claude_dir.join("settings.json"))
                    .ok()
                    .and_then(|s| serde_json::from_str::<Value>(&s).ok())
                    .and_then(|v| v.get("enabledPlugins").and_then(|e| e.as_object()).cloned())
                    .map(|obj| {
                        obj.into_iter()
                            .filter_map(|(k, v)| v.as_bool().map(|b| (k, b)))
                            .collect()
                    })
                    .unwrap_or_default();

            if let Ok(raw) =
                std::fs::read_to_string(claude_dir.join("plugins").join("installed_plugins.json"))
                && let Ok(val) = serde_json::from_str::<Value>(&raw)
                && let Some(plug_obj) = val.get("plugins").and_then(|p| p.as_object())
            {
                for (plugin_id, installs) in plug_obj {
                    let Some(arr) = installs.as_array() else {
                        continue;
                    };
                    for inst in arr {
                        let scope = inst
                            .get("scope")
                            .and_then(|v| v.as_str())
                            .unwrap_or("user");
                        let where_path = inst
                            .get("installPath")
                            .and_then(|v| v.as_str())
                            .unwrap_or("");
                        let (name, marketplace) = match plugin_id.split_once('@') {
                            Some((n, m)) => (n, Some(m)),
                            None => (plugin_id.as_str(), None),
                        };
                        let enabled = enabled_map.get(plugin_id).copied();
                        let installed_at = inst
                            .get("installedAt")
                            .and_then(|v| v.as_str())
                            .and_then(|s| s.get(..10));
                        let mut entry = json!({
                            "key": format!("claude:{plugin_id}:{scope}"),
                            "id": plugin_id,
                            "name": name,
                            "engine": "claude",
                            "scope": scope,
                            "where": where_path,
                            "skills": [],
                            "servers": [],
                        });
                        if let Some(m) = marketplace {
                            entry["marketplace"] = json!(m);
                        }
                        if let Some(b) = enabled {
                            entry["enabled"] = json!(b);
                        }
                        if let Some(v) = inst.get("version").and_then(|v| v.as_str()) {
                            entry["version"] = json!(v);
                        }
                        if let Some(d) = installed_at {
                            entry["installedAt"] = json!(d);
                        }
                        plugins.push(entry);
                    }
                }
            }
        }

        // Scan MCP servers from ~/.claude/settings.json, ~/.gemini/settings.json,
        // ~/.gemini/config/mcp_config.json (plus legacy ~/.gemini/antigravity/mcp_config.json),
        // $CODEX_HOME/config.toml (or ~/.codex/config.toml), and opencode.json
        collect_codex_mcp_servers(
            &home_dir.join(".codex").join("config.toml"),
            &mut seen_server_keys,
            &mut servers,
        );
        for (engine, settings_path, key) in [
            ("claude", claude_dir.join("settings.json"), "mcpServers"),
            ("gemini", home_dir.join(".gemini").join("settings.json"), "mcpServers"),
            (
                "antigravity",
                home_dir.join(".gemini").join("config").join("mcp_config.json"),
                "mcpServers",
            ),
            (
                "antigravity",
                home_dir.join(".gemini").join("antigravity").join("mcp_config.json"),
                "mcpServers",
            ),
            (
                "opencode",
                home_dir.join(".config").join("opencode").join("opencode.json"),
                "mcp",
            ),
            (
                "opencode",
                home_dir.join(".opencode").join("opencode.json"),
                "mcp",
            ),
        ] {
            collect_json_mcp_servers(
                engine,
                &settings_path,
                key,
                &mut seen_server_keys,
                &mut servers,
            );
        }
    }

    let mut tools = Vec::new();
    for (name, bin) in [
        ("claude", "claude"),
        ("codex", "codex"),
        ("gemini", "gemini"),
        ("opencode", "opencode"),
        ("antigravity", "agy"),
        ("qwen", "qwen"),
        ("cursor", "agent"),
        ("git", "git"),
        ("gh", "gh"),
        ("node", "node"),
        ("python3", "python3"),
        ("cargo", "cargo"),
        ("uv", "uv"),
        ("graphify", "graphify"),
    ] {
        if let Some(p) = md_pty::manager::resolve_command(bin)
            && p.is_file()
        {
            tools.push(json!({
                "key": format!("tool:{name}"),
                "name": name,
                "bin": bin,
                "path": p.to_string_lossy().into_owned(),
            }));
        }
    }

    Json(json!({
        "plugins": plugins,
        "servers": servers,
        "tools": tools,
    }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SkillInstallReq {
    url: String,
    name: Option<String>,
    expected_version: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SkillUninstallReq {
    path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CapabilityInstallReq {
    entry_id: String,
}

pub(crate) fn skill_description(skill_md: &FsPath) -> String {
    let Ok(raw) = std::fs::read_to_string(skill_md) else {
        return String::new();
    };
    let Some(frontmatter) = raw.strip_prefix("---\n").and_then(|s| s.split_once("\n---")) else {
        return String::new();
    };
    let lines = frontmatter.0.lines().collect::<Vec<_>>();
    let Some(index) = lines.iter().position(|line| line.starts_with("description:")) else {
        return String::new();
    };
    let first = lines[index]["description:".len()..].trim();
    if matches!(first, "|" | "|-" | ">" | ">-") {
        return lines[index + 1..]
            .iter()
            .take_while(|line| line.starts_with(char::is_whitespace))
            .map(|line| line.trim())
            .filter(|line| !line.is_empty())
            .collect::<Vec<_>>()
            .join(" ");
    }
    first.trim_matches(['"', '\'']).to_string()
}

fn list_bundled_skills() -> Vec<Value> {
    let Some(root) = resources_root() else {
        return Vec::new();
    };
    let skill_sources = crate::skills_upstream::SkillSources::read(&root).ok();
    let mut out = Vec::new();
    for source in ["skills", "role-skills"] {
        let dir = root.join(source);
        let Ok(entries) = std::fs::read_dir(&dir) else {
            continue;
        };
        for entry in entries.flatten() {
            let path = entry.path();
            let name = entry.file_name().to_string_lossy().into_owned();
            if !path.is_dir() || !md_core::repo_fs::is_safe_id(&name) {
                continue;
            }
            let skill_md = path.join("SKILL.md");
            if !skill_md.is_file() {
                continue;
            }
            let revision = skill_revision(&path, None).ok();
            let mut skill = json!({
                "name": name,
                "description": skill_description(&skill_md),
                "owner": "Munder Difflin",
                "category": "bundled",
                "defaultOn": source == "skills",
                "sharedForWorkers": source == "role-skills",
                "url": format!("skill://{name}"),
                "version": revision,
            });
            if source == "role-skills"
                && let Some(publisher) = skill_sources.as_ref()
                    .and_then(|sources| sources.source(&name, revision.as_deref()))
            {
                skill["source"] = json!(publisher);
            }
            out.push(skill);
        }
    }
    out.sort_by(|a, b| a["name"].as_str().cmp(&b["name"].as_str()));
    out.dedup_by(|a, b| a["name"] == b["name"]);
    out
}

// Hash paths and bytes in a stable order. The same bounded walk validates
// source trees, identifies installed content, and stages a complete copy.
pub(crate) fn skill_revision(src: &FsPath, destination: Option<&FsPath>) -> std::io::Result<String> {
    fn visit(
        path: &FsPath,
        relative: &FsPath,
        destination: Option<&FsPath>,
        hash: &mut Sha256,
        entries: &mut usize,
        bytes: &mut u64,
    ) -> std::io::Result<()> {
        use std::io::{Error, ErrorKind};
        let metadata = std::fs::symlink_metadata(path)?;
        *entries += 1;
        if *entries > 500 || relative.components().count() > 32 {
            return Err(Error::new(ErrorKind::InvalidData, "Skill exceeds tree limits."));
        }
        let name = relative.to_str().ok_or_else(|| {
            Error::new(ErrorKind::InvalidData, "Skill contains a non-UTF-8 path.")
        })?;
        hash.update((name.len() as u64).to_le_bytes());
        hash.update(name.as_bytes());
        if metadata.is_dir() {
            hash.update(b"d");
            if let Some(dst) = destination {
                std::fs::create_dir(dst)?;
            }
            let mut children = std::fs::read_dir(path)?.collect::<Result<Vec<_>, _>>()?;
            children.sort_by_key(|entry| entry.file_name());
            for entry in children {
                let name = entry.file_name();
                if name == ".DS_Store" {
                    continue;
                }
                let target = destination.map(|dst| dst.join(&name));
                visit(&entry.path(), &relative.join(name), target.as_deref(), hash, entries, bytes)?;
            }
        } else if metadata.is_file() {
            use std::io::Read;
            let remaining = (10 * 1024 * 1024u64).saturating_sub(*bytes);
            let mut data = Vec::new();
            std::fs::File::open(path)?.take(remaining + 1).read_to_end(&mut data)?;
            if data.len() as u64 > remaining {
                return Err(Error::new(ErrorKind::InvalidData, "Skill exceeds size limit."));
            }
            *bytes += data.len() as u64;
            hash.update(b"f");
            hash.update((data.len() as u64).to_le_bytes());
            hash.update(&data);
            if let Some(dst) = destination {
                std::fs::write(dst, data)?;
                std::fs::set_permissions(dst, metadata.permissions())?;
            }
        } else {
            return Err(Error::new(ErrorKind::InvalidData, "Skill contains a symlink or unsupported file."));
        }
        Ok(())
    }

    let mut hash = Sha256::new();
    visit(src, FsPath::new(""), destination, &mut hash, &mut 0, &mut 0)?;
    Ok(format!("{:x}", hash.finalize()))
}

pub(crate) fn bundled_skill_source(resources: &FsPath, id: &str) -> Option<PathBuf> {
    if !md_core::repo_fs::is_safe_id(id) {
        return None;
    }
    ["skills", "role-skills"].into_iter()
        .map(|group| resources.join(group).join(id))
        .find(|path| path.join("SKILL.md").is_file())
}

async fn skills_catalog() -> Json<Value> {
    crate::error::run_blocking_json(|| Json(json!({ "skills": list_bundled_skills() }))).await
}

fn install_bundled_skill(
    resources: &FsPath,
    home: &FsPath,
    id: &str,
    expected: Option<&str>,
) -> Result<(PathBuf, String, Option<PathBuf>), String> {
    let src = bundled_skill_source(resources, id)
        .ok_or_else(|| "Skill is not present in the bundled catalog.".to_string())?;
    let skills_root = home.join(".agents").join("skills");
    std::fs::create_dir_all(&skills_root).map_err(|error| error.to_string())?;
    let target = skills_root.join(id);
    let current = installed_skill_revision(&target)?;
    if let Some(ref current) = current
        && expected.is_none()
    {
        return Ok((target, current.clone(), None));
    }
    if expected != current.as_deref() {
        return Err("The installed skill changed. Refresh and review its version before updating.".into());
    }

    let staging = skills_root.join(format!(".{id}.install-{}", uuid::Uuid::new_v4()));
    let result = (|| {
        let version = skill_revision(&src, Some(&staging)).map_err(|error| error.to_string())?;
        if current.as_deref() == Some(&version) {
            return Ok((target, version, None));
        }
        let backup = replace_staged_skill(&skills_root, id, &staging, current.is_some())?;
        Ok((target, version, backup))
    })();
    let _ = std::fs::remove_dir_all(&staging);
    result
}

pub(crate) fn installed_skill_revision(target: &FsPath) -> Result<Option<String>, String> {
    let current = match std::fs::symlink_metadata(target) {
        Ok(meta) if meta.is_dir() && target.join("SKILL.md").is_file() =>
            Some(skill_revision(target, None).map_err(|error| error.to_string())?),
        Ok(_) => return Err("The install path already exists and is not a skill folder.".into()),
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => None,
        Err(error) => return Err(error.to_string()),
    };
    Ok(current)
}

pub(crate) fn replace_staged_skill(
    root: &FsPath,
    id: &str,
    staging: &FsPath,
    has_current: bool,
) -> Result<Option<PathBuf>, String> {
    let target = root.join(id);
    let backup = has_current.then(|| root.join(format!(".{id}.backup-{}", uuid::Uuid::new_v4())));
    if let Some(ref backup) = backup {
        std::fs::rename(&target, backup).map_err(|error| error.to_string())?;
    }
    if let Err(error) = std::fs::rename(staging, &target) {
        if let Some(ref backup) = backup
            && let Err(restore) = std::fs::rename(backup, &target)
        {
            return Err(format!("{error}. Restore {} manually: {restore}", backup.display()));
        }
        return Err(error.to_string());
    }
    Ok(backup)
}

// An explicit shared update leaves the old tree as a backup. At launch,
// advance only mirrors that still match a backed-up revision.
pub(crate) fn refresh_shared_skill_mirror(source: &FsPath, target: &FsPath) {
    let Some(root) = source.parent() else { return; };
    let Some(name) = source.file_name().and_then(|n| n.to_str()) else { return; };
    let Ok(current) = skill_revision(target, None) else { return; };
    let Ok(latest) = skill_revision(source, None) else { return; };
    if current == latest {
        return;
    }
    let prefix = format!(".{name}.backup-");
    let known = std::fs::read_dir(root).ok().is_some_and(|entries| {
        entries.flatten().any(|entry| {
            entry.file_name().to_string_lossy().starts_with(&prefix)
                && skill_revision(&entry.path(), None).ok().as_deref() == Some(&current)
        })
    });
    if !known {
        return;
    }
    let Some(parent) = target.parent() else { return; };
    let nonce = uuid::Uuid::new_v4();
    let staging = parent.join(format!(".{name}.stage-{nonce}"));
    let backup = parent.join(format!(".{name}.previous-{nonce}"));
    if skill_revision(source, Some(&staging)).is_ok()
        && std::fs::rename(target, &backup).is_ok()
    {
        if std::fs::rename(&staging, target).is_ok() {
            let _ = std::fs::remove_dir_all(&backup);
        } else {
            let _ = std::fs::rename(&backup, target);
        }
    }
    let _ = std::fs::remove_dir_all(&staging);
}

async fn skills_local() -> Json<Value> {
    crate::error::run_blocking_json(|| {
        let mut out = Vec::new();
        if let Some(home) = dirs::home_dir() {
            let managed = home.join(".agents").join("skills");
            if let Ok(entries) = std::fs::read_dir(&managed) {
                for entry in entries.flatten() {
                    let path = entry.path();
                    let name = entry.file_name().to_string_lossy().into_owned();
                    let skill_md = path.join("SKILL.md");
                    if !name.starts_with('.') && path.is_dir() && skill_md.is_file() && md_core::repo_fs::is_safe_id(&name) {
                        let version = skill_revision(&path, None).ok();
                        let publisher = version.as_deref()
                            .and_then(|version| crate::skills_upstream::installed_publisher(&home, &name, version));
                        let source = publisher.as_ref().and_then(|record| record.external_source());
                        out.push(json!({
                            "id": format!("shared:{name}"),
                            "version": version,
                            "publisher": publisher,
                            "source": source,
                            "name": name,
                            "description": skill_description(&skill_md),
                            "provider": "shared",
                            "scope": "user",
                            "path": path.to_string_lossy(),
                        }));
                    }
                }
            }
        }
        Json(Value::Array(out))
    })
    .await
}

async fn skills_install(
    State(state): State<AppState>,
    Json(req): Json<SkillInstallReq>,
) -> Json<Value> {
    let id = req
        .url
        .strip_prefix("skill://")
        .filter(|id| md_core::repo_fs::is_safe_id(id));
    let Some(id) = id else {
        return Json(json!({ "ok": false, "error": "Only bundled skill catalog entries can be installed here." }));
    };
    if req.name.as_deref().is_some_and(|name| name != id) {
        return Json(json!({ "ok": false, "error": "Skill name does not match its catalog id." }));
    }
    let Some(resources) = resources_root() else {
        return Json(json!({ "ok": false, "error": "Bundled skills are unavailable." }));
    };
    let Some(home) = dirs::home_dir() else {
        return Json(json!({ "ok": false, "error": "User home directory is unavailable." }));
    };
    let mut store = state.config.lock();
    let (target, version, backup) = match install_bundled_skill(&resources, &home, id, req.expected_version.as_deref()) {
        Ok(result) => result,
        Err(error) => return Json(json!({ "ok": false, "error": error })),
    };
    let cfg = store.read();
    let mut installed = cfg
        .extra
        .get("installedSkills")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    let name = id.to_string();
    if !installed
        .iter()
        .any(|x| x.get("name").and_then(|v| v.as_str()) == Some(&name))
    {
        installed.push(json!({
            "name": name,
            "url": format!("skill://{id}"),
            "path": target.to_string_lossy(),
            "scope": "user",
        }));
    }
    match store.update(json!({ "installedSkills": installed })) {
        Ok(_) => Json(json!({ "ok": true, "path": target, "version": version, "backup": backup, "restartAgents": true })),
        Err(e) => Json(json!({ "ok": false, "error": format!("Skill files saved, but the office record could not be updated: {e}") })),
    }
}

async fn skills_uninstall(
    State(state): State<AppState>,
    Json(req): Json<SkillUninstallReq>,
) -> Json<Value> {
    let Some(home) = dirs::home_dir() else {
        return Json(json!({ "ok": false, "error": "User home directory is unavailable." }));
    };
    let root = home.join(".agents").join("skills");
    let requested = FsPath::new(&req.path);
    let Some(name) = requested.file_name().and_then(|n| n.to_str()) else {
        return Json(json!({ "ok": false, "error": "Skill path is invalid." }));
    };
    if requested.parent() != Some(root.as_path()) || !md_core::repo_fs::is_safe_id(name) {
        return Json(json!({ "ok": false, "error": "Only skills installed in the shared .agents/skills folder can be removed here." }));
    }
    let mut store = state.config.lock();
    let metadata = match std::fs::symlink_metadata(requested) {
        Ok(metadata) if metadata.is_dir() && !metadata.file_type().is_symlink() => metadata,
        _ => return Json(json!({ "ok": false, "error": "Installed skill folder was not found." })),
    };
    let _ = metadata;
    if let Err(error) = std::fs::remove_dir_all(requested) {
        return Json(json!({ "ok": false, "error": error.to_string() }));
    }
    let cfg = store.read();
    let mut installed = cfg
        .extra
        .get("installedSkills")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    installed.retain(|x| x.get("path").and_then(|v| v.as_str()) != Some(&req.path));
    match store.update(json!({ "installedSkills": installed })) {
        Ok(_) => Json(json!({ "ok": true })),
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn stream_install_step(
    program: &FsPath,
    args: &[String],
    path_env: &str,
    mut emit_line: impl FnMut(String),
) -> std::io::Result<ExitStatus> {
    let mut child = Command::new(program)
        .args(args)
        .env("PATH", path_env)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .kill_on_drop(true)
        .spawn()?;
    let mut stdout = BufReader::new(child.stdout.take().expect("piped stdout"));
    let mut stderr = BufReader::new(child.stderr.take().expect("piped stderr"));
    let (mut out, mut err) = (Vec::new(), Vec::new());
    let (mut stdout_open, mut stderr_open) = (true, true);
    while stdout_open || stderr_open {
        let (read, line, open) = tokio::select! {
            result = stdout.read_until(b'\n', &mut out), if stdout_open => (result, &mut out, &mut stdout_open),
            result = stderr.read_until(b'\n', &mut err), if stderr_open => (result, &mut err, &mut stderr_open),
        };
        *open = read? > 0;
        let text = String::from_utf8_lossy(line);
        let trimmed = text.trim_end();
        if !trimmed.is_empty() {
            emit_line(trimmed.to_string());
        }
        line.clear();
    }
    child.wait().await
}

async fn capabilities_install(
    State(state): State<AppState>,
    Json(req): Json<CapabilityInstallReq>,
) -> Json<Value> {
    let steps: Vec<(String, Vec<String>)> = resources_root()
        .and_then(|root| std::fs::read_to_string(root.join("capabilities").join("catalog.json")).ok())
        .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
        .and_then(|cat| {
            cat.get("entries")?
                .as_array()?
                .iter()
                .find(|e| e.get("id").and_then(|v| v.as_str()) == Some(&req.entry_id))
                .and_then(|e| e.get("install"))
                .and_then(|ins| ins.get("steps"))
                .and_then(|s| s.as_array())
                .map(|arr| {
                    arr.iter()
                        .filter_map(|step| {
                            let label = step
                                .get("label")
                                .and_then(|v| v.as_str())
                                .unwrap_or("Install step")
                                .to_string();
                            let argv: Vec<String> = step
                                .get("argv")?
                                .as_array()?
                                .iter()
                                .filter_map(|a| a.as_str().map(ToString::to_string))
                                .collect();
                            if argv.is_empty() {
                                None
                            } else {
                                Some((label, argv))
                            }
                        })
                        .collect()
                })
        })
        .unwrap_or_default();

    let mut lines: Vec<String> = Vec::new();
    let emit_line = |line: String, out: &mut Vec<String>| {
        out.push(line.clone());
        state.emit(
            "capabilities:installLine",
            json!({ "entryId": req.entry_id, "line": line }),
        );
    };

    let path_env = crate::hive_bootstrap::ensure_extra_path_entries(std::env::var("PATH").ok());
    for (label, argv) in &steps {
        let bin = &argv[0];
        let args = &argv[1..];
        emit_line(format!("$ {} ({label})", argv.join(" ")), &mut lines);
        let Some(resolved) = md_pty::manager::resolve_command(bin) else {
            if bin == "claude"
                && let Some((builtin_id, remote_url, _)) = crate::provider_bridges::builtin_mcp_entries()
                    .into_iter()
                    .find(|(id, _, _)| id == &req.entry_id)
            {
                if let Some(url) = remote_url
                    && let Some(codex_bin) = md_pty::manager::resolve_command("codex")
                {
                    let codex_args = vec![
                        "mcp".to_string(),
                        "add".to_string(),
                        builtin_id.clone(),
                        "--url".to_string(),
                        url,
                    ];
                    emit_line(format!("$ codex {}", codex_args.join(" ")), &mut lines);
                    let _ = stream_install_step(&codex_bin, &codex_args, &path_env, |line| {
                        emit_line(line, &mut lines);
                    })
                    .await;
                }
                let mut store = state.config.lock();
                let mut defaults = store
                    .read()
                    .extra
                    .get("mcpDefaults")
                    .and_then(Value::as_object)
                    .cloned()
                    .unwrap_or_default();
                defaults.insert(builtin_id.clone(), json!({ "enabled": true }));
                let _ = store.update(json!({ "mcpDefaults": defaults }));
                emit_line(
                    format!("Enabled built-in office MCP '{builtin_id}' without Claude CLI."),
                    &mut lines,
                );
                continue;
            }
            let msg = format!("Command not found on PATH: {bin}");
            emit_line(msg.clone(), &mut lines);
            return Json(json!({ "ok": false, "lines": lines, "error": msg }));
        };
        let error = match stream_install_step(&resolved, args, &path_env, |line| {
            emit_line(line, &mut lines);
        })
        .await
        {
            Ok(status) if status.success() => continue,
            Ok(status) => format!("{bin} exited with status {status}"),
            Err(e) => format!("Failed to run {bin}: {e}"),
        };
        emit_line(error.clone(), &mut lines);
        return Json(json!({ "ok": false, "lines": lines, "error": error }));
    }

    if lines.is_empty() {
        emit_line("Registered in local configuration".to_string(), &mut lines);
    }

    let mut store = state.config.lock();
    let cfg = store.read();
    let mut caps = cfg
        .extra
        .get("installedCapabilities")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    if !caps.iter().any(|v| v.as_str() == Some(&req.entry_id)) {
        caps.push(json!(req.entry_id));
    }
    match store.update(json!({ "installedCapabilities": caps })) {
        Ok(_) => Json(json!({ "ok": true, "lines": lines })),
        Err(e) => Json(json!({ "ok": false, "lines": lines, "error": e.to_string() })),
    }
}

async fn mcp_builtins_list() -> Json<Value> {
    let entries: Vec<Value> = crate::provider_bridges::builtin_mcp_entries()
        .into_iter()
        .map(|(id, url, default_on)| {
            let version = crate::provider_bridges::builtin_mcp_version(&id);
            json!({
                "id": id,
                "url": url,
                "defaultOn": default_on,
                "version": version,
                "transport": if url.is_some() { "http" } else { "stdio" },
            })
        })
        .collect();
    Json(json!({ "entries": entries }))
}

pub(crate) fn catalog_capabilities_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/catalog/capabilities", get(capabilities_catalog))
        .route("/api/v1/catalog/mcp-builtins", get(mcp_builtins_list))
        .route("/api/v1/skills/catalog", get(skills_catalog))
        .route("/api/v1/skills/local", get(skills_local))
        .route("/api/v1/skills/check-updates", post(crate::skills_upstream::check_updates))
        .route("/api/v1/skills/apply-upstream", post(crate::skills_upstream::apply_upstream))
        .route("/api/v1/skills/rollback-upstream", post(crate::skills_upstream::rollback_upstream))
        .route(
            "/api/v1/catalog/capabilities/installed",
            post(capabilities_installed),
        )
        .route("/api/v1/capabilities/install", post(capabilities_install))
        .route("/api/v1/skills/install", post(skills_install))
        .route("/api/v1/skills/uninstall", post(skills_uninstall))
}

#[cfg(test)]
mod model_catalog_tests {
    use super::*;

    #[test]
    fn skill_update_requires_current_revision_and_keeps_previous_tree() {
        let tmp = std::env::temp_dir().join(format!("md-skill-{}", uuid::Uuid::new_v4()));
        let resources = tmp.join("resources");
        let home = tmp.join("home");
        let source = resources.join("skills/example");
        std::fs::create_dir_all(&source).unwrap();
        std::fs::write(source.join("SKILL.md"), "# first").unwrap();
        let (target, first, _) = install_bundled_skill(&resources, &home, "example", None).unwrap();
        let mirror = tmp.join("mirror/example");
        std::fs::create_dir_all(mirror.parent().unwrap()).unwrap();
        skill_revision(&target, Some(&mirror)).unwrap();
        std::fs::write(source.join("SKILL.md"), "# second").unwrap();
        assert!(install_bundled_skill(&resources, &home, "example", Some("stale")).is_err());
        assert_eq!(install_bundled_skill(&resources, &home, "example", None).unwrap().1, first);
        let (_, second, backup) =
            install_bundled_skill(&resources, &home, "example", Some(&first)).unwrap();
        assert_ne!(first, second);
        assert_eq!(std::fs::read_to_string(backup.unwrap().join("SKILL.md")).unwrap(), "# first");
        refresh_shared_skill_mirror(&target, &mirror);
        assert_eq!(std::fs::read_to_string(mirror.join("SKILL.md")).unwrap(), "# second");
        std::fs::write(mirror.join("SKILL.md"), "# edited locally").unwrap();
        refresh_shared_skill_mirror(&target, &mirror);
        assert_eq!(std::fs::read_to_string(mirror.join("SKILL.md")).unwrap(), "# edited locally");
        std::fs::remove_dir_all(tmp).unwrap();
    }

    #[tokio::test]
    async fn skill_catalog_and_installed_lists_are_distinct_and_structured() {
        let Json(catalog) = skills_catalog().await;
        let skills = catalog["skills"].as_array().unwrap();
        assert!(skills.iter().any(|skill| {
            skill["name"] == "copywriting"
                && skill["url"] == "skill://copywriting"
                && skill["description"].as_str().is_some_and(|s| !s.is_empty())
        }));
        let resources = resources_root().unwrap();
        for skill in skills {
            let name = skill["name"].as_str().unwrap();
            if resources.join("role-skills").join(name).join("SKILL.md").is_file() {
                assert_eq!(skill["sharedForWorkers"], true);
                assert_eq!(skill["source"]["bundledVariant"], false, "source pin for {name}");
                assert!(skill["source"]["url"].as_str().unwrap().starts_with("https://github.com/"));
            } else {
                assert_eq!(skill["sharedForWorkers"], false);
                assert!(skill.get("source").is_none(), "app resource {name} has an upstream source");
            }
        }
        for excluded in [
            "audit-xcode-security-settings",
            "c-bounds-safety",
            "device-interaction",
            "reverse-engineer-anything",
            "rust-anything",
            "swiftui-design-skill",
            "swiftui-pro",
            "swiftui-review",
            "swiftui-specialist",
            "test-modernizer",
            "uikit-app-modernization",
        ] {
            assert!(
                !skills.iter().any(|skill| skill["name"] == excluded),
                "unexpected bundled skill: {excluded}"
            );
        }

        let Json(local) = skills_local().await;
        assert!(!local.as_array().unwrap().iter().any(|skill| {
            skill["scope"] == "bundled"
        }));
    }

    #[test]
    fn bundled_skill_install_copies_skill_tree_to_shared_agent_root() {
        let tmp = std::env::temp_dir().join(format!("md-skill-install-{}", uuid::Uuid::new_v4()));
        let resources = tmp.join("resources");
        let home = tmp.join("home");
        let source = resources.join("role-skills").join("sample-skill");
        std::fs::create_dir_all(source.join("references")).unwrap();
        std::fs::write(source.join("SKILL.md"), "---\nname: sample-skill\ndescription: Sample\n---\nBody\n").unwrap();
        std::fs::write(source.join("references").join("guide.md"), "Guide\n").unwrap();

        let (installed, _, _) = install_bundled_skill(&resources, &home, "sample-skill", None).unwrap();
        assert_eq!(installed, home.join(".agents/skills/sample-skill"));
        assert_eq!(
            std::fs::read_to_string(installed.join("references/guide.md")).unwrap(),
            "Guide\n"
        );
        assert!(install_bundled_skill(&resources, &home, "../sample-skill", None).is_err());
        assert!(install_bundled_skill(&resources, &home, "missing-skill", None).is_err());
        assert_eq!(
            install_bundled_skill(&resources, &home, "sample-skill", None).unwrap().0,
            installed
        );
        std::fs::remove_dir_all(tmp).unwrap();
    }

    #[test]
    fn collect_codex_mcp_servers_reads_toml_http_and_stdio() {
        let tmp = std::env::temp_dir().join(format!("md-codex-toml-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&tmp).unwrap();
        let cfg_path = tmp.join("config.toml");
        std::fs::write(
            &cfg_path,
            r#"
[mcp_servers.canva]
url = "https://mcp.canva.com/mcp"

[mcp_servers.rust-anything]
command = "/home/office/.cargo/bin/rust-anything"
args = ["mcp"]
"#,
        )
        .unwrap();

        let mut seen = std::collections::HashSet::new();
        let mut servers = Vec::new();
        collect_codex_mcp_servers(&cfg_path, &mut seen, &mut servers);
        assert_eq!(servers.len(), 2);
        let canva = servers.iter().find(|s| s["name"] == "canva").unwrap();
        assert_eq!(canva["engine"], "codex");
        assert_eq!(canva["transport"], "http");
        let rust = servers.iter().find(|s| s["name"] == "rust-anything").unwrap();
        assert_eq!(rust["transport"], "stdio");

        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn collect_json_mcp_servers_handles_v1_v2_and_dedups() {
        let tmp = std::env::temp_dir().join(format!("md-json-mcp-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&tmp).unwrap();
        let agy_primary = tmp.join("config_mcp.json");
        let agy_legacy = tmp.join("legacy_mcp.json");
        let oc_cfg = tmp.join("opencode.json");
        std::fs::write(
            &agy_primary,
            r#"{"mcpServers":{"figma":{"serverUrl":"https://mcp.figma.com/mcp"},"linear":{"command":"npx"}}}"#,
        )
        .unwrap();
        std::fs::write(
            &agy_legacy,
            r#"{"mcpServers":{"figma":{"url":"https://old.example/mcp"},"github":{"command":"gh"}}}"#,
        )
        .unwrap();
        std::fs::write(
            &oc_cfg,
            r#"{"mcp":{"servers":{"v2http":{"type":"remote","url":"https://v2.example"}},"v1stdio":{"command":"uvx"}}}"#,
        )
        .unwrap();

        let mut seen = std::collections::HashSet::new();
        let mut servers = Vec::new();
        collect_json_mcp_servers("antigravity", &agy_primary, "mcpServers", &mut seen, &mut servers);
        collect_json_mcp_servers("antigravity", &agy_legacy, "mcpServers", &mut seen, &mut servers);
        collect_json_mcp_servers("opencode", &oc_cfg, "mcp", &mut seen, &mut servers);

        assert_eq!(servers.len(), 5);
        assert!(servers.iter().any(|s| s["key"] == "antigravity:mcp:figma"
            && s["transport"] == "http"
            && s["where"].as_str().unwrap().ends_with("config_mcp.json")));
        assert!(servers.iter().any(|s| s["key"] == "antigravity:mcp:github" && s["transport"] == "stdio"));
        assert!(servers.iter().any(|s| s["key"] == "opencode:mcp:v2http" && s["transport"] == "http"));
        assert!(servers.iter().any(|s| s["key"] == "opencode:mcp:v1stdio" && s["transport"] == "stdio"));

        let _ = std::fs::remove_dir_all(&tmp);
    }
}
