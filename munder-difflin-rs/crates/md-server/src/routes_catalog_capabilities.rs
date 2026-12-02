//! Capability catalog, installed MCP/plugin/CLI discovery, and skill/capability installation routes.

use crate::routes_catalog::resources_root;
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::State,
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

pub(crate) fn catalog_capabilities_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/catalog/capabilities", get(capabilities_catalog))
        .route("/api/v1/catalog/mcp-builtins", get(mcp_builtins_list))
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
