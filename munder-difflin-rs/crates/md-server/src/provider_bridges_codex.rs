//! Codex per-agent `CODEX_HOME` (`config.toml`, `hooks.json`) and daemon cleanup.
//! Historical compatibility only — Codex is retired from active runtime.
#![allow(dead_code)]

use crate::provider_bridges::{LOOPBACK_CURL_HOOK, ResolvedMcpServer};
use serde_json::json;
use std::fs;
use std::path::{Path, PathBuf};

/// Terminate detached `codex app-server` daemon processes whose command line references
/// `scope_dir` (e.g. a per-agent `codex-home` or `hive/agents/` root). Never touches `~/.codex`.
pub fn kill_orphan_codex_daemons_under(scope_dir: &Path) {
    #[cfg(unix)]
    {
        let needle = scope_dir.to_string_lossy();
        if needle.is_empty() || needle == "/" {
            return;
        }
        let Ok(out) = std::process::Command::new("/bin/ps")
            .args(["-eo", "pid=,args="])
            .output()
        else {
            return;
        };
        let text = String::from_utf8_lossy(&out.stdout);
        let mut pids = Vec::new();
        for line in text.lines() {
            let trimmed = line.trim_start();
            let Some((pid_str, args)) = trimmed.split_once(char::is_whitespace) else {
                continue;
            };
            if args.contains(needle.as_ref())
                && args.contains("codex app-server")
                && let Ok(pid) = pid_str.trim().parse::<u32>()
                && pid > 1
            {
                pids.push(pid.to_string());
            }
        }
        if !pids.is_empty() {
            let mut args = vec!["-9".to_string()];
            args.extend(pids);
            let _ = std::process::Command::new("/bin/kill")
                .args(&args)
                .stdout(std::process::Stdio::null())
                .stderr(std::process::Stdio::null())
                .status();
        }
    }
    #[cfg(not(unix))]
    let _ = scope_dir;
}

/// Strip desktop-only plugins, marketplaces, and hardcoded global `node_repl` MCP sections
/// from `~/.codex/config.toml` so per-agent headless `codex-home` instances boot quickly
/// without attempting missing marketplace syncs or pointing `CODEX_HOME` back to `~/.codex`.
fn sanitize_codex_config_toml(raw: &str) -> String {
    let mut out = Vec::new();
    let mut skip_section = false;
    for line in raw.lines() {
        let trimmed = line.trim();
        if trimmed.starts_with('[') && trimmed.ends_with(']') && !trimmed.starts_with("[[") {
            let header = trimmed[1..trimmed.len() - 1].trim();
            skip_section = header.starts_with("plugins.")
                || header == "plugins"
                || header.starts_with("marketplaces.")
                || header == "marketplaces"
                || header.starts_with("mcp_servers.node_repl")
                || header.starts_with("mcp_servers.computer-use")
                || header.starts_with("mcp_servers.rea")
                || header.starts_with("desktop");
        }
        if !skip_section {
            out.push(line);
        }
    }
    let mut joined = out.join("\n");
    if !joined.is_empty() && !joined.ends_with('\n') {
        joined.push('\n');
    }
    joined
}

fn merge_codex_config(generated: &str, previous: &str, trusted_dirs: &[PathBuf]) -> Option<String> {
    use toml_edit::{DocumentMut, Item, Table, value};

    let mut generated = generated.parse::<DocumentMut>().ok()?;
    let local_state = previous
        .parse::<DocumentMut>()
        .ok()
        .and_then(|doc| doc.get("hooks")?.get("state").cloned());
    if let Some(hooks) = generated.get_mut("hooks").and_then(Item::as_table_like_mut) {
        hooks.remove("state");
    }
    if let Some(local_state) = local_state {
        if !generated.contains_key("hooks") {
            generated.insert("hooks", Item::Table(Table::new()));
        }
        generated
            .get_mut("hooks")?
            .as_table_like_mut()?
            .insert("state", local_state);
    }
    if !trusted_dirs.is_empty() {
        if !generated.contains_key("projects") {
            generated.insert("projects", Item::Table(Table::new()));
        }
        let projects = generated.get_mut("projects")?.as_table_like_mut()?;
        let untrusted: Vec<_> = projects
            .iter()
            .filter_map(|(path, config)| {
                if config.get("trust_level").and_then(Item::as_str) != Some("untrusted") {
                    return None;
                }
                let path = PathBuf::from(path);
                Some(path.canonicalize().unwrap_or(path))
            })
            .collect();
        for dir in trusted_dirs {
            if untrusted.iter().any(|path| dir.starts_with(path)) {
                continue;
            }
            let key = dir.to_str()?;
            if !projects.contains_key(key) {
                projects.insert(key, Item::Table(Table::new()));
            }
            let project = projects.get_mut(key)?.as_table_like_mut()?;
            if !project.contains_key("trust_level") {
                project.insert("trust_level", value("trusted"));
            }
        }
    }
    Some(generated.to_string())
}

fn write_codex_file_if_changed(path: &Path, content: &str) -> std::io::Result<()> {
    use std::io::Write;

    if fs::read_to_string(path).as_deref().ok() == Some(content) {
        return Ok(());
    }
    let tmp = path.with_extension(format!("{}.tmp", uuid::Uuid::new_v4().simple()));
    let mut opts = fs::OpenOptions::new();
    opts.write(true).create_new(true);
    #[cfg(unix)]
    {
        use std::os::unix::fs::OpenOptionsExt;
        opts.mode(0o600);
    }
    let mut file = opts.open(&tmp)?;
    let result = file.write_all(content.as_bytes());
    drop(file);
    let result = result.and_then(|_| fs::rename(&tmp, path));
    if result.is_err() {
        let _ = fs::remove_file(tmp);
    }
    result
}

fn escape_toml_string(s: &str) -> String {
    s.replace('\\', "\\\\").replace('"', "\\\"")
}

fn toml_key_segment(id: &str) -> String {
    if !id.is_empty()
        && id
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || c == '_' || c == '-')
    {
        id.to_string()
    } else {
        format!("\"{}\"", escape_toml_string(id))
    }
}

/// Appends one `[mcp_servers.<id>]` section (remote HTTP `url` or local `command`/`args`) to
/// Codex `config.toml` if not already defined.
fn append_codex_mcp_server_toml(cfg_text: &mut String, s: &ResolvedMcpServer) {
    if s.url.is_none() && s.command.is_empty() {
        return;
    }
    let bare_section = format!("[mcp_servers.{}]", s.id);
    let quoted_section = format!("[mcp_servers.\"{}\"]", escape_toml_string(&s.id));
    if cfg_text.contains(&bare_section) || cfg_text.contains(&quoted_section) {
        return;
    }
    let key = toml_key_segment(&s.id);
    cfg_text.push_str(&format!("\n[mcp_servers.{key}]\n"));
    if let Some(ref url) = s.url {
        cfg_text.push_str(&format!("url = \"{}\"\n", escape_toml_string(url)));
    } else {
        let args_toml = s
            .args
            .iter()
            .map(|a| format!("\"{}\"", escape_toml_string(a)))
            .collect::<Vec<_>>()
            .join(", ");
        cfg_text.push_str(&format!(
            "command = \"{}\"\nargs = [{args_toml}]\n",
            escape_toml_string(&s.command)
        ));
    }
    if !s.env.is_empty() {
        cfg_text.push_str(&format!("[mcp_servers.{key}.env]\n"));
        for (ek, ev) in &s.env {
            cfg_text.push_str(&format!(
                "{} = \"{}\"\n",
                toml_key_segment(ek),
                escape_toml_string(ev)
            ));
        }
    }
}

pub(crate) fn install_codex_home(
    home: &Path,
    hive_root: &Path,
    agent_dir: &Path,
    mcp_servers: &[ResolvedMcpServer],
    trusted_dirs: &[PathBuf],
) -> std::io::Result<PathBuf> {
    let codex_dir = agent_dir.join("codex-home");
    kill_orphan_codex_daemons_under(&codex_dir);
    fs::create_dir_all(&codex_dir)?;
    if let Some(user_home) = dirs::home_dir() {
        let global_codex = user_home.join(".codex");
        let auth_src = global_codex.join("auth.json");
        let auth_dst = codex_dir.join("auth.json");
        if auth_src.is_file() && !auth_dst.exists() {
            #[cfg(unix)]
            {
                let _ = std::os::unix::fs::symlink(&auth_src, &auth_dst);
            }
            #[cfg(not(unix))]
            {
                let _ = fs::copy(&auth_src, &auth_dst);
            }
        }
        let cfg_src = global_codex.join("config.toml");
        let raw_cfg = fs::read_to_string(&cfg_src).unwrap_or_default();
        let mut cfg_text = sanitize_codex_config_toml(&raw_cfg);
        if !cfg_text.contains("[sandbox_workspace_write]") {
            let h_str = escape_toml_string(&home.to_string_lossy());
            let hr_str = escape_toml_string(&hive_root.to_string_lossy());
            cfg_text.push_str(&format!(
                "\n[sandbox_workspace_write]\nwritable_roots = [\"{h_str}\", \"{hr_str}\"]\n"
            ));
        }
        for s in mcp_servers {
            append_codex_mcp_server_toml(&mut cfg_text, s);
        }
        let config_path = codex_dir.join("config.toml");
        let previous = fs::read_to_string(&config_path).unwrap_or_default();
        let cfg_text = merge_codex_config(&cfg_text, &previous, trusted_dirs)
            .ok_or_else(|| std::io::Error::new(std::io::ErrorKind::InvalidData, "invalid Codex configuration"))?;
        write_codex_file_if_changed(&config_path, &cfg_text)?;
    }
    let hook_cmd = LOOPBACK_CURL_HOOK;
    let hooks_doc = json!({
        "hooks": {
            "SessionStart": [{ "hooks": [{ "type": "command", "command": hook_cmd }] }],
            "UserPromptSubmit": [{ "hooks": [{ "type": "command", "command": hook_cmd }] }],
            "PreToolUse": [{ "matcher": "*", "hooks": [{ "type": "command", "command": hook_cmd }] }],
            "PostToolUse": [{ "matcher": "*", "hooks": [{ "type": "command", "command": hook_cmd }] }],
            "PreCompact": [{ "hooks": [{ "type": "command", "command": hook_cmd }] }],
            "PostCompact": [{ "hooks": [{ "type": "command", "command": hook_cmd }] }],
            "Stop": [{ "hooks": [{ "type": "command", "command": hook_cmd }] }],
        }
    });
    if let Ok(text) = serde_json::to_string_pretty(&hooks_doc)
        && let Err(err) = write_codex_file_if_changed(&codex_dir.join("hooks.json"), &text)
    {
        tracing::warn!(%err, "could not update agent Codex hooks");
    }
    Ok(codex_dir)
}

#[cfg(test)]
mod tests {
    use super::{append_codex_mcp_server_toml, merge_codex_config, sanitize_codex_config_toml};
    use crate::provider_bridges::ResolvedMcpServer;

    #[test]
    fn retains_only_hook_trust_from_the_same_agent_config() {
        let shared = r#"
model = "current"
[hooks.state."file:/shared/hooks.json:stop:0:0"]
trusted_hash = "sha256:shared"
"#;
        let agent = r#"
[hooks.state."file:/agent/hooks.json:stop:0:0"]
trusted_hash = "sha256:reviewed"
enabled = true
"#;
        let merged = merge_codex_config(shared, agent, &[]).unwrap();
        let parsed = merged.parse::<toml_edit::DocumentMut>().unwrap();
        assert_eq!(parsed["model"].as_str(), Some("current"));
        let hooks = parsed["hooks"]["state"].as_table_like().unwrap();
        assert!(!hooks.contains_key("file:/shared/hooks.json:stop:0:0"));
        assert_eq!(
            hooks.get("file:/agent/hooks.json:stop:0:0").unwrap()["trusted_hash"].as_str(),
            Some("sha256:reviewed")
        );
        assert!(
            !merge_codex_config(shared, "", &[])
                .unwrap()
                .contains("sha256:shared")
        );
    }

    #[test]
    fn web_codex_approval_preserves_explicit_account_denials() {
        let base = r#"[projects."/fixture/blocked"]
trust_level = "untrusted"
"#;
        let output = merge_codex_config(
            base,
            "",
            &["/fixture/blocked/nested".into(), "/fixture/allowed".into()],
        )
        .unwrap();
        let parsed = output.parse::<toml_edit::DocumentMut>().unwrap();
        let projects = &parsed["projects"];
        assert!(projects.get("/fixture/blocked/nested").is_none());
        assert_eq!(projects["/fixture/blocked"]["trust_level"].as_str(), Some("untrusted"));
        assert_eq!(projects["/fixture/allowed"]["trust_level"].as_str(), Some("trusted"));
    }

    #[test]
    fn sanitize_codex_config_strips_desktop_plugins_and_node_repl() {
        let raw = r#"
model = "gpt-5.6-luna"

[plugins."documents@openai-primary-runtime"]
enabled = true

[marketplaces.openai-bundled]
source_type = "local"

[mcp_servers.node_repl]
command = "/Applications/ChatGPT.app/node_repl"

[mcp_servers.node_repl.env]
CODEX_HOME = "/home/office/.codex"

[mcp_servers.rust-anything]
command = "/home/office/.cargo/bin/rust-anything"

[desktop]
dock-icon-preference = "codex-system"

[tui]
screen_reader_detection_done = true
"#;
        let cleaned = sanitize_codex_config_toml(raw);
        assert!(cleaned.contains("model = \"gpt-5.6-luna\""));
        assert!(cleaned.contains("[mcp_servers.rust-anything]"));
        assert!(cleaned.contains("[tui]"));
        assert!(!cleaned.contains("[plugins."));
        assert!(!cleaned.contains("[marketplaces."));
        assert!(!cleaned.contains("[mcp_servers.node_repl"));
        assert!(!cleaned.contains("[desktop]"));
    }

    #[test]
    fn codex_toml_writes_remote_url_and_stdio_mcps() {
        let servers = vec![
            ResolvedMcpServer {
                id: "canva".to_string(),
                command: String::new(),
                args: Vec::new(),
                url: Some("https://mcp.canva.com/mcp".to_string()),
                env: std::collections::BTreeMap::new(),
            },
            ResolvedMcpServer {
                id: "fetch".to_string(),
                command: "uvx".to_string(),
                args: vec!["mcp-server-fetch@2026.10.10".to_string()],
                url: None,
                env: std::collections::BTreeMap::new(),
            },
        ];
        let mut cfg_text = String::from("model = \"gpt-5.6-luna\"\n");
        for s in &servers {
            append_codex_mcp_server_toml(&mut cfg_text, s);
        }
        // Appending again is idempotent.
        append_codex_mcp_server_toml(&mut cfg_text, &servers[0]);

        let parsed = cfg_text.parse::<toml_edit::DocumentMut>().unwrap();
        assert_eq!(
            parsed["mcp_servers"]["canva"]["url"].as_str(),
            Some("https://mcp.canva.com/mcp")
        );
        assert_eq!(parsed["mcp_servers"]["fetch"]["command"].as_str(), Some("uvx"));
    }
}
