//! Phase 7 routes: bundled agent templates, simulation presets, skills,
//! theme workbench, and `.agent.json` import/export.

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    path::{Path as FsPath, PathBuf},
    process::{ExitStatus, Stdio},
};
use tokio::{
    io::{AsyncBufReadExt, BufReader},
    process::Command,
};

pub(crate) fn resources_root() -> Option<PathBuf> {
    if let Ok(explicit) = std::env::var("MD_RESOURCES_DIR") {
        let p = PathBuf::from(explicit.trim());
        if p.is_dir() {
            return Some(p);
        }
    }
    let cwd_res = PathBuf::from("./resources");
    if cwd_res.is_dir() {
        return Some(cwd_res);
    }
    if let Ok(exe) = std::env::current_exe() {
        for ancestor in exe.ancestors().skip(1).take(4) {
            let p = ancestor.join("resources");
            if p.is_dir() {
                return Some(p);
            }
        }
    }
    let manifest_res = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("..")
        .join("resources");
    if manifest_res.is_dir() {
        return Some(manifest_res);
    }
    None
}

fn list_dir_names(subdir: &str, only_dirs: bool) -> Vec<String> {
    let Some(root) = resources_root() else {
        return Vec::new();
    };
    let dir = root.join(subdir);
    let Ok(rd) = std::fs::read_dir(dir) else {
        return Vec::new();
    };
    let mut names: Vec<String> = rd
        .flatten()
        .filter_map(|e| {
            let p = e.path();
            if only_dirs && !p.is_dir() {
                return None;
            }
            if !only_dirs && !p.is_file() {
                return None;
            }
            Some(e.file_name().to_string_lossy().into_owned())
        })
        .collect();
    names.sort();
    names
}

async fn templates_list() -> Json<Value> {
    crate::error::run_blocking_json(|| {
        let Some(root) = resources_root() else {
            return Json(json!([]));
        };
        let dir = root.join("agent-templates");
        let Ok(rd) = std::fs::read_dir(dir) else {
            return Json(json!([]));
        };
        let mut out = Vec::new();
        for entry in rd.flatten() {
            let p = entry.path();
            if p.extension().and_then(|s| s.to_str()) != Some("json") {
                continue;
            }
            let file = entry.file_name().to_string_lossy().into_owned();
            if let Ok(raw) = std::fs::read_to_string(&p)
                && let Ok(val) = serde_json::from_str::<Value>(&raw)
            {
                out.push(json!({ "file": file, "template": val }));
            }
        }
        out.sort_by(|a, b| a["file"].as_str().cmp(&b["file"].as_str()));
        Json(Value::Array(out))
    })
    .await
}

async fn presets_list() -> Json<Vec<String>> {
    Json(
        tokio::task::spawn_blocking(|| list_dir_names("simulation-presets", true))
            .await
            .unwrap_or_default(),
    )
}

fn collect_skill_dirs(dir: &FsPath, out: &mut std::collections::BTreeSet<String>) {
    let Ok(rd) = std::fs::read_dir(dir) else {
        return;
    };
    for e in rd.flatten() {
        let p = e.path();
        if !p.is_dir() {
            continue;
        }
        let name = e.file_name().to_string_lossy().into_owned();
        if !name.starts_with('.') {
            out.insert(name);
        }
    }
}

async fn skills_list() -> Json<Vec<String>> {
    let list = tokio::task::spawn_blocking(|| {
        let mut names = std::collections::BTreeSet::new();
        if let Some(root) = resources_root() {
            collect_skill_dirs(&root.join("skills"), &mut names);
            collect_skill_dirs(&root.join("role-skills"), &mut names);
        }
        if let Some(home) = std::env::var("HOME").ok().map(PathBuf::from) {
            for dir in md_providers::all_user_skill_dirs(&home) {
                collect_skill_dirs(&dir, &mut names);
            }
        }
        names.into_iter().collect::<Vec<String>>()
    })
    .await
    .unwrap_or_default();
    Json(list)
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ThemeUpdateReq {
    office_theme: Option<String>,
    theme: Option<String>,
    skin: Option<String>,
}

async fn theme_workbench_get(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    Json(json!({
        "theme": cfg.theme,
        "skin": cfg.skin,
        "officeTheme": cfg.office_theme.unwrap_or_else(|| "executive-wing".to_string()),
        "presets": list_dir_names("simulation-presets", true),
    }))
}

async fn theme_workbench_set(
    State(state): State<AppState>,
    Json(req): Json<ThemeUpdateReq>,
) -> Json<Value> {
    let mut patch = serde_json::Map::new();
    if let Some(t) = req.theme {
        patch.insert("theme".to_string(), json!(t));
    }
    if let Some(s) = req.skin {
        patch.insert("skin".to_string(), json!(s));
    }
    if let Some(o) = req.office_theme {
        patch.insert("officeTheme".to_string(), json!(o));
    }
    match state.config.lock().update(Value::Object(patch)) {
        Ok(cfg) => {
            if let Ok(val) = serde_json::to_value(&cfg) {
                state.emit("config:changed", val);
            }
            Json(json!({ "ok": true, "config": cfg }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ExportAgentReq {
    id: String,
    name: String,
    role: Option<String>,
    engine: Option<String>,
}

async fn agent_export(State(state): State<AppState>, Json(req): Json<ExportAgentReq>) -> Json<Value> {
    let engine = state
        .resolve_agent_provider(req.engine.as_deref(), &req.id)
        .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
        .unwrap_or_else(|| "unknown".to_string());
    Json(json!({
        "format": "munder-difflin.agent.v1",
        "agent": {
            "id": req.id,
            "name": req.name,
            "role": req.role.unwrap_or_else(|| "engineer".to_string()),
            "engine": engine
        }
    }))
}

async fn agent_import(Json(bundle): Json<Value>) -> Json<Value> {
    let valid = bundle.get("agent").and_then(|a| a.get("name")).is_some();
    if !valid {
        return Json(json!({ "ok": false, "error": "missing agent.name in .agent.json" }));
    }
    Json(json!({ "ok": true, "agent": bundle["agent"] }))
}

fn collect_templates_from(dir: &std::path::Path, built_in: bool, out: &mut Vec<Value>) {
    let Ok(rd) = std::fs::read_dir(dir) else {
        return;
    };
    for entry in rd.flatten() {
        let p = entry.path();
        if p.extension().and_then(|s| s.to_str()) != Some("json") {
            continue;
        }
        let file = entry.file_name().to_string_lossy().into_owned();
        let id = file
            .strip_suffix(".agent.json")
            .or_else(|| file.strip_suffix(".json"))
            .unwrap_or(&file)
            .to_string();
        if let Ok(raw) = std::fs::read_to_string(&p)
            && let Ok(val) = serde_json::from_str::<Value>(&raw)
        {
            let name = val
                .get("name")
                .and_then(|v| v.as_str())
                .unwrap_or(&id)
                .to_string();
            let description = val
                .get("description")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            let role = val
                .get("configs")
                .and_then(|c| c.get("role"))
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            let parts = val
                .get("parts")
                .cloned()
                .unwrap_or_else(|| json!([]));
            let profile_engines: Vec<String> = val
                .get("profiles")
                .and_then(|v| v.as_object())
                .map(|o| o.keys().cloned().collect())
                .unwrap_or_default();
            out.push(json!({
                "id": id,
                "name": name,
                "description": description,
                "role": role,
                "builtIn": built_in,
                "parts": parts,
                "profileEngines": profile_engines,
            }));
        }
    }
}

async fn templates_pro_list(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let mut out = Vec::new();
        let user_dir = crate::routes_agent_file::user_templates_dir(&state);
        collect_templates_from(&user_dir, false, &mut out);
        if let Some(root) = resources_root() {
            collect_templates_from(&root.join("agent-templates"), true, &mut out);
        }
        out.sort_by(|a, b| a["name"].as_str().cmp(&b["name"].as_str()));
        Json(Value::Array(out))
    })
    .await
}

pub(crate) fn read_template_file(state: &AppState, id: &str) -> Option<Value> {
    if id.is_empty() || id.contains('/') || id.contains('\\') || id.contains("..") {
        return None;
    }
    let user_dir = crate::routes_agent_file::user_templates_dir(state);
    let mut dirs = vec![user_dir];
    if let Some(root) = resources_root() {
        dirs.push(root.join("agent-templates"));
    }
    for dir in dirs {
        for p in [
            dir.join(format!("{id}.agent.json")),
            dir.join(format!("{id}.json")),
            dir.join(id),
        ] {
            if p.is_file()
                && let Ok(raw) = std::fs::read_to_string(&p)
                && let Ok(val) = serde_json::from_str::<Value>(&raw)
            {
                return Some(val);
            }
        }
    }
    None
}

#[derive(Debug, Deserialize, Default)]
struct TemplateReadQuery {
    #[serde(default)]
    provider: Option<String>,
}

async fn templates_pro_read(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(q): Query<TemplateReadQuery>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if id.contains('/') || id.contains('\\') || id.contains("..") {
            return Json(json!({ "ok": false, "error": "invalid template id" }));
        }
        if let Some(val) = read_template_file(&state, &id) {
            let out = if let Some(ref prov) = q.provider
                && !prov.trim().is_empty()
            {
                crate::routes_agent_file::resolve_agent_file_for_provider(&val, prov)
            } else {
                val
            };
            return Json(json!({ "ok": true, "file": out }));
        }
        Json(json!({ "ok": false, "error": "template not found" }))
    })
    .await
}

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

async fn missions_list(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    let list = cfg
        .extra
        .get("missions")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    Json(Value::Array(list))
}

async fn missions_save(
    State(state): State<AppState>,
    Json(missions): Json<Vec<Value>>,
) -> Json<Value> {
    match state
        .config
        .lock()
        .update(json!({ "missions": missions }))
    {
        Ok(_) => {
            state.emit("missions:updated", json!({ "ok": true }));
            Json(json!({ "ok": true }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

fn default_context_trigger() -> Value {
    json!({
        "compact": {
            "enabled": true,
            "everyMs": 2_400_000u64,
            "minContextPct": 50u64,
            "minContextPctLargeWindow": 30u64,
            "message": "Keep the current task, recent decisions, open questions, and file paths in play. Drop resolved tangents.",
            "force": false
        },
        "clear": {
            "enabled": false,
            "everyMs": 7_200_000u64,
            "minContextPct": 80u64,
            "minContextPctLargeWindow": 50u64,
            "message": ""
        },
        "switchClear": {
            "enabled": false,
            "minContextPct": 50u64,
            "minContextPctLargeWindow": 30u64
        }
    })
}

pub(crate) fn merged_context_trigger(raw: Option<&Value>) -> Value {
    let mut base = default_context_trigger();
    if let (Some(base_obj), Some(ovr_obj)) = (base.as_object_mut(), raw.and_then(|v| v.as_object()))
    {
        for (k, v) in ovr_obj {
            if let (Some(b_sub), Some(o_sub)) =
                (base_obj.get_mut(k).and_then(|x| x.as_object_mut()), v.as_object())
            {
                for (sk, sv) in o_sub {
                    b_sub.insert(sk.clone(), sv.clone());
                }
            } else {
                base_obj.insert(k.clone(), v.clone());
            }
        }
    }
    base
}

async fn context_trigger_get(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    Json(merged_context_trigger(cfg.extra.get("contextTrigger")))
}

async fn context_trigger_set(
    State(state): State<AppState>,
    Json(body): Json<Value>,
) -> Json<Value> {
    for section in ["compact", "clear"] {
        if let Some(msg) = body
            .get(section)
            .and_then(|s| s.get("message"))
            .and_then(|m| m.as_str())
            && msg.chars().count() > 4000
        {
            return Json(json!({
                "ok": false,
                "error": "not saved: the message is longer than 4000 characters"
            }));
        }
    }
    let stored = {
        let cfg = state.config.lock().read();
        cfg.extra.get("contextTrigger").cloned()
    };
    let next = if let Some(mut base) = stored.and_then(|v| v.as_object().cloned()) {
        if let Some(inc) = body.as_object() {
            for (k, v) in inc {
                base.insert(k.clone(), v.clone());
            }
        }
        merged_context_trigger(Some(&Value::Object(base)))
    } else {
        merged_context_trigger(Some(&body))
    };
    match state
        .config
        .lock()
        .update(json!({ "contextTrigger": next }))
    {
        Ok(mut cfg) => {
            let effective = merged_context_trigger(cfg.extra.get("contextTrigger"));
            cfg.extra
                .insert("contextTrigger".to_string(), effective.clone());
            if let Ok(val) = serde_json::to_value(&cfg) {
                state.emit("config:changed", val);
            }
            state.emit("context:triggerUpdated", effective.clone());
            Json(json!({ "ok": true, "contextTrigger": effective }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentSettingPatchReq {
    kind: String,
    agent_id: Option<String>,
    key: Option<String>,
    value: Value,
}

async fn agent_settings_set(
    State(state): State<AppState>,
    Json(req): Json<AgentSettingPatchReq>,
) -> Json<Value> {
    let mut store = state.config.lock();
    let cfg = store.read();
    let aid = req.agent_id.as_deref().unwrap_or("");
    let patch = match req.kind.as_str() {
        "mcp" => {
            let mut map = cfg
                .extra
                .get("agentMcp")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            let mut row = map
                .get(aid)
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            if let Some(k) = req.key.as_deref() {
                if req.value.is_null() {
                    row.remove(k);
                } else {
                    row.insert(k.to_string(), req.value);
                }
            }
            map.insert(aid.to_string(), Value::Object(row));
            json!({ "agentMcp": map })
        }
        "skillOff" => {
            let mut map = cfg
                .extra
                .get("agentSkillsOff")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            let mut arr: Vec<String> = map
                .get(aid)
                .and_then(|v| v.as_array())
                .map(|a| a.iter().filter_map(|x| x.as_str().map(ToString::to_string)).collect())
                .unwrap_or_default();
            if let Some(folder) = req.key {
                let off = req.value.as_bool().unwrap_or(false);
                arr.retain(|x| x != &folder);
                if off {
                    arr.push(folder);
                }
            }
            map.insert(aid.to_string(), json!(arr));
            json!({ "agentSkillsOff": map })
        }
        "codexMemory" => {
            let mut arr: Vec<String> = cfg
                .extra
                .get("agentCodexMemoryOn")
                .and_then(|v| v.as_array())
                .map(|a| a.iter().filter_map(|x| x.as_str().map(ToString::to_string)).collect())
                .unwrap_or_default();
            let on = req.value.as_bool().unwrap_or(false);
            arr.retain(|x| x != aid);
            if on && !aid.is_empty() {
                arr.push(aid.to_string());
            }
            json!({ "agentCodexMemoryOn": arr })
        }
        "browser" => {
            let Some(on) = req.value.as_bool().filter(|_| md_core::repo_fs::is_safe_id(aid)) else {
                return Json(json!({ "ok": false, "error": "Invalid browser setting" }));
            };
            let mut off = cfg.extra.get("agentBrowserOff").and_then(Value::as_array).cloned().unwrap_or_default();
            off.retain(|id| id.as_str() != Some(aid));
            if !on {
                off.push(json!(aid));
            }
            let mut legacy = cfg.extra.get("agentBrowser").and_then(Value::as_object).cloned().unwrap_or_default();
            legacy.remove(aid);
            json!({ "agentBrowserOff": off, "agentBrowser": legacy })
        }
        "customMcp" => {
            if !md_core::repo_fs::is_safe_id(aid) {
                return Json(json!({ "ok": false, "error": "Invalid agentId" }));
            }
            let mut map = cfg
                .extra
                .get("agentCustomMcp")
                .and_then(Value::as_object)
                .cloned()
                .unwrap_or_default();
            let mut list: Vec<Value> = map
                .get(aid)
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            let key_name = req
                .key
                .as_deref()
                .or_else(|| req.value.get("name").and_then(Value::as_str))
                .or_else(|| req.value.get("id").and_then(Value::as_str))
                .unwrap_or("")
                .trim();
            if key_name.is_empty() {
                return Json(json!({ "ok": false, "error": "Custom MCP name is required" }));
            }
            list.retain(|item| {
                item.get("name").and_then(Value::as_str) != Some(key_name)
                    && item.get("id").and_then(Value::as_str) != Some(key_name)
            });
            if !req.value.is_null() {
                let mut entry = req.value.clone();
                if let Some(obj) = entry.as_object_mut() {
                    obj.entry("name".to_string()).or_insert_with(|| json!(key_name));
                    obj.entry("enabled".to_string()).or_insert(Value::Bool(true));
                }
                list.push(entry);
            }
            map.insert(aid.to_string(), Value::Array(list));
            json!({ "agentCustomMcp": map })
        }
        _ => return Json(json!({ "ok": false, "error": "unknown setting kind" })),
    };

    match store.update(patch) {
        Ok(next) => {
            if req.kind == "browser" && !crate::routes_browser::enabled(&next, aid) {
                let data_dir = state.data_dir.clone();
                let agent_id = aid.to_string();
                tokio::spawn(async move { crate::routes_browser::close_agent(&data_dir, &agent_id).await; });
            }
            let val = serde_json::to_value(&next).unwrap_or(Value::Null);
            state.emit("config:changed", val.clone());
            Json(val)
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SkillInstallReq {
    url: String,
    name: Option<String>,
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

async fn skills_install(
    State(state): State<AppState>,
    Json(req): Json<SkillInstallReq>,
) -> Json<Value> {
    let mut store = state.config.lock();
    let cfg = store.read();
    let mut installed = cfg
        .extra
        .get("installedSkills")
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();
    let name = req.name.unwrap_or_else(|| req.url.clone());
    if !installed
        .iter()
        .any(|x| x.get("name").and_then(|v| v.as_str()) == Some(&name))
    {
        installed.push(json!({
            "name": name,
            "url": req.url,
            "path": format!("skills/{name}"),
            "scope": "user",
        }));
    }
    match store.update(json!({ "installedSkills": installed })) {
        Ok(_) => Json(json!({ "ok": true })),
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn skills_uninstall(
    State(state): State<AppState>,
    Json(req): Json<SkillUninstallReq>,
) -> Json<Value> {
    let mut store = state.config.lock();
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

async fn office_themes_list(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let dir = state.data_dir.join("office-themes");
        let mut themes = Vec::new();
        let bad: Vec<Value> = Vec::new();
        if let Ok(rd) = std::fs::read_dir(&dir) {
            for entry in rd.flatten() {
                let p = entry.path();
                let id = entry.file_name().to_string_lossy().into_owned();
                if !md_core::repo_fs::is_safe_id(&id)
                    || !entry.file_type().is_ok_and(|ty| ty.is_dir())
                {
                    continue;
                }
                let info = std::fs::read_to_string(p.join("theme.json"))
                    .ok()
                    .and_then(|s| serde_json::from_str::<Value>(&s).ok());
                if let Some(info) = info.as_ref().filter(|info| info["id"] == format!("custom:own:{id}")) {
                    themes.push(info.clone());
                    continue;
                }
                let label = info.as_ref().and_then(|info| info["label"].as_str()).unwrap_or(&id);
                themes.push(json!({ "id": id, "label": label }));
            }
        }
        Json(json!({ "themes": themes, "bad": bad }))
    })
    .await
}

async fn office_themes_read(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        Json(crate::routes_simulation::read_office(&state.data_dir, &id).unwrap_or_else(|| {
            json!({"ok":false,"refusal":"missing","detail":"The office kit is missing or could not be read."})
        }))
    })
    .await
}

async fn code_themes_list(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let dir = state.data_dir.join("code-themes");
        let mut out = Vec::new();
        if let Ok(rd) = std::fs::read_dir(&dir) {
            for entry in rd.flatten() {
                if entry.path().extension().and_then(|ext| ext.to_str()) != Some("json") {
                    continue;
                }
                if let Ok(raw) = std::fs::read_to_string(entry.path())
                    && let Ok(val) = serde_json::from_str::<Value>(&raw)
                {
                    out.push(val);
                }
            }
        }
        Json(Value::Array(out))
    })
    .await
}

#[derive(Deserialize)]
struct ModelCatalogQuery {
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
        let efforts: Vec<&str> = model["supported_reasoning_levels"].as_array().into_iter()
            .flatten().filter_map(|entry| entry["effort"].as_str()).collect();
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
            let fresh = tokio::fs::metadata(&path).await.ok()
                .and_then(|meta| meta.modified().ok())
                .and_then(|time| time.elapsed().ok())
                .is_some_and(|age| age < std::time::Duration::from_secs(1800));
            let catalog = tokio::fs::read(path).await.ok()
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

#[derive(Debug, Default, Deserialize)]
struct ModelsListQuery {
    format: Option<String>,
    #[serde(default)]
    refresh: bool,
}

async fn models_summary(
    State(state): State<AppState>,
    Query(q): Query<ModelsListQuery>,
) -> Response {
    let Json(cat_val) = codex_model_catalog(Query(ModelCatalogQuery { refresh: q.refresh })).await;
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
            .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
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
                .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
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

async fn mcp_builtins_list() -> Json<Value> {
    let entries: Vec<Value> = crate::provider_bridges::builtin_mcp_entries()
        .into_iter()
        .map(|(id, url, default_on)| {
            json!({
                "id": id,
                "url": url,
                "defaultOn": default_on,
                "transport": if url.is_some() { "http" } else { "stdio" },
            })
        })
        .collect();
    Json(json!({ "entries": entries }))
}

pub fn catalog_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/providers", get(providers_overview))
        .route("/api/v1/templates", get(templates_list))
        .route("/api/v1/templates/pro", get(templates_pro_list))
        .route("/api/v1/templates/pro/{id}", get(templates_pro_read))
        .route("/api/v1/catalog/capabilities", get(capabilities_catalog))
        .route("/api/v1/catalog/mcp-builtins", get(mcp_builtins_list))
        .route("/api/v1/catalog/models", get(codex_model_catalog))
        .route("/api/v1/models", get(models_summary))
        .route(
            "/api/v1/catalog/capabilities/installed",
            post(capabilities_installed),
        )
        .route("/api/v1/capabilities/install", post(capabilities_install))
        .route("/api/v1/presets", get(presets_list))
        .route("/api/v1/skills", get(skills_list))
        .route("/api/v1/skills/install", post(skills_install))
        .route("/api/v1/skills/uninstall", post(skills_uninstall))
        .route(
            "/api/v1/themes/workbench",
            get(theme_workbench_get).post(theme_workbench_set),
        )
        .route("/api/v1/themes/office", get(office_themes_list))
        .route("/api/v1/themes/office/{id}", get(office_themes_read))
        .route("/api/v1/themes/code", get(code_themes_list))
        .route("/api/v1/agents/export", post(agent_export))
        .route("/api/v1/agents/import", post(agent_import))
        .route("/api/v1/agents/settings", post(agent_settings_set))
        .route("/api/v1/missions", get(missions_list).post(missions_save))
        .route(
            "/api/v1/context-trigger",
            get(context_trigger_get).post(context_trigger_set),
        )
}

#[cfg(test)]
mod model_catalog_tests {
    use super::*;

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
        assert_eq!(list[1], json!({"id": "opencode/beam-free", "label": "opencode/beam-free"}));
        assert_eq!(
            list[2],
            json!({"id": "opencode/deepseek-v4.1-flash-free", "label": "opencode/deepseek-v4.1-flash-free"})
        );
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
