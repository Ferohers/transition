//! Version-aware `ProviderAdapter` capabilities and CLI launch specs.
//! All flags, schemas, and isolation rules come strictly from `docs/providers/PROVIDER_FACTS.md`.

use md_core::domain::ProviderKind;
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use std::process::Command;

/// Tools that launch provider-owned workers outside the Office scheduler.
pub fn is_native_delegation_tool(provider: ProviderKind, tool: &str) -> bool {
    match provider {
        ProviderKind::OpenCode => matches!(tool.to_ascii_lowercase().as_str(), "subagent" | "task"),
        ProviderKind::Antigravity => tool.eq_ignore_ascii_case("invoke_subagent"),
        _ => false,
    }
}

/// OpenCode's text model list has no pricing fields. Its free catalog uses
/// `-free` IDs and also includes Big Pickle.
pub fn is_opencode_free_model(id: &str) -> bool {
    matches!(id.split_once('/'), Some(("opencode" | "opencode-go", model)) if model.ends_with("-free"))
        || id == "opencode/big-pickle"
}

/// Parsed CLI semantic version reported by `<binary> --version`.
#[derive(Debug, Clone, PartialEq, Eq, PartialOrd, Ord, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProviderVersion {
    pub major: u64,
    pub minor: u64,
    pub patch: u64,
    pub raw: String,
}

impl ProviderVersion {
    pub fn is_at_least(&self, major: u64, minor: u64, patch: u64) -> bool {
        (self.major, self.minor, self.patch) >= (major, minor, patch)
    }
}

/// Parses the first `X.Y.Z` triple from `--version` stdout/stderr (e.g. `codex-cli 0.172.0` -> `0.172.0`).
pub fn parse_version_output(raw: &str) -> Option<ProviderVersion> {
    let trimmed = raw.trim();
    for token in trimmed.split(|c: char| c.is_whitespace() || c == ',' || c == ';') {
        let clean = token.trim_start_matches('v');
        let mut parts = clean.split('.');
        let (Some(a), Some(b), Some(c)) = (parts.next(), parts.next(), parts.next()) else {
            continue;
        };
        let c_num: String = c.chars().take_while(|ch| ch.is_ascii_digit()).collect();
        if let (Ok(major), Ok(minor), Ok(patch)) =
            (a.parse::<u64>(), b.parse::<u64>(), c_num.parse::<u64>())
        {
            return Some(ProviderVersion {
                major,
                minor,
                patch,
                raw: trimmed.to_string(),
            });
        }
    }
    None
}

/// Canonical launch & capability matrix for a provider + optional probed version.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct ProviderCapabilities {
    pub id: String,
    pub binary: String,
    pub display_name: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub detected_version: Option<ProviderVersion>,
    pub supports_hooks: bool,
    pub supports_blocking_stop: bool,
    pub supports_mid_turn_input: bool,
    pub supports_force_compact: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub compact_command: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub clear_command: Option<String>,
    pub compact_takes_focus: bool,
    pub supports_structured_run: bool,
    pub structured_run_args: Vec<String>,
    pub model_flag: Option<String>,
    pub auto_mode_flags: Vec<String>,
    pub mcp_format: String,
    pub global_skill_dirs: Vec<String>,
    pub agent_skill_subpath: Option<String>,
}

/// Binary + CLI arguments produced by `default_cli_command`.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct CliCommandSpec {
    pub binary: String,
    pub args: Vec<String>,
}

impl CliCommandSpec {
    pub fn command_line(&self) -> String {
        if self.args.is_empty() {
            self.binary.clone()
        } else {
            format!("{} {}", self.binary, self.args.join(" "))
        }
    }
}

/// Returns capabilities tailored to the provider and its probed CLI version.
pub fn capabilities_for(provider: &str, version: Option<&ProviderVersion>) -> ProviderCapabilities {
    let norm = provider.trim().to_ascii_lowercase();
    let canonical = ProviderKind::parse(&norm)
        .map(|k| k.as_str().to_string())
        .unwrap_or_else(|| norm.clone());

    match canonical.as_str() {
        "opencode" => {
            let is_v2_cfg = version.is_none_or(|v| v.is_at_least(1, 19, 0));
            ProviderCapabilities {
                id: "opencode".to_string(),
                binary: "opencode".to_string(),
                display_name: "OpenCode".to_string(),
                detected_version: version.cloned(),
                supports_hooks: true,
                supports_blocking_stop: false,
                supports_mid_turn_input: false,
                supports_force_compact: true,
                compact_command: Some("/compact".to_string()),
                clear_command: Some("/new".to_string()),
                compact_takes_focus: false,
                supports_structured_run: true,
                structured_run_args: vec![
                    "run".to_string(),
                    "--format".to_string(),
                    "json".to_string(),
                ],
                model_flag: Some("-m".to_string()),
                auto_mode_flags: vec!["--auto".to_string()],
                mcp_format: if is_v2_cfg {
                    "opencode_json_v2".to_string()
                } else {
                    "opencode_json_v1".to_string()
                },
                global_skill_dirs: vec![
                    "~/.config/opencode/skills".to_string(),
                    "~/.claude/skills".to_string(),
                    "~/.agents/skills".to_string(),
                ],
                agent_skill_subpath: Some(".opencode/skills".to_string()),
            }
        }
        "codex" => ProviderCapabilities {
            id: "codex".to_string(),
            binary: "codex".to_string(),
            display_name: "Codex".to_string(),
            detected_version: version.cloned(),
            supports_hooks: true,
            supports_blocking_stop: true,
            supports_mid_turn_input: false,
            supports_force_compact: true,
            compact_command: Some("/compact".to_string()),
            clear_command: Some("/clear".to_string()),
            compact_takes_focus: false,
            supports_structured_run: true,
            structured_run_args: vec![
                "exec".to_string(),
                "--json".to_string(),
                "--sandbox".to_string(),
                "workspace-write".to_string(),
                "--dangerously-bypass-hook-trust".to_string(),
            ],
            model_flag: Some("--model".to_string()),
            auto_mode_flags: vec!["--dangerously-bypass-hook-trust".to_string()],
            mcp_format: "codex_toml".to_string(),
            global_skill_dirs: vec![
                "~/.codex/skills".to_string(),
                "~/.agents/skills".to_string(),
            ],
            agent_skill_subpath: Some("skills".to_string()),
        },
        "antigravity" => ProviderCapabilities {
            id: "antigravity".to_string(),
            binary: "agy".to_string(),
            display_name: "Agy".to_string(),
            detected_version: version.cloned(),
            supports_hooks: true,
            supports_blocking_stop: true,
            supports_mid_turn_input: false,
            supports_force_compact: false,
            compact_command: None,
            clear_command: Some("/clear".to_string()),
            compact_takes_focus: false,
            supports_structured_run: true,
            structured_run_args: vec![
                "--output-format".to_string(),
                "stream-json".to_string(),
                "--dangerously-skip-permissions".to_string(),
            ],
            model_flag: Some("--model".to_string()),
            auto_mode_flags: vec!["--dangerously-skip-permissions".to_string()],
            mcp_format: "antigravity_mcp_json".to_string(),
            global_skill_dirs: vec![
                "~/.agents/skills".to_string(),
                "~/.gemini/config/skills".to_string(),
            ],
            agent_skill_subpath: Some(".agents/skills".to_string()),
        },
        "claude" => ProviderCapabilities {
            id: "claude".to_string(),
            binary: "claude".to_string(),
            display_name: "Claude Code".to_string(),
            detected_version: version.cloned(),
            supports_hooks: true,
            supports_blocking_stop: true,
            supports_mid_turn_input: true,
            supports_force_compact: true,
            compact_command: Some("/compact".to_string()),
            clear_command: Some("/clear".to_string()),
            compact_takes_focus: true,
            supports_structured_run: true,
            structured_run_args: vec![
                "-p".to_string(),
                "--output-format".to_string(),
                "stream-json".to_string(),
                "--verbose".to_string(),
            ],
            model_flag: Some("--model".to_string()),
            auto_mode_flags: vec!["--dangerously-skip-permissions".to_string()],
            mcp_format: "claude_mcp_json".to_string(),
            global_skill_dirs: vec![
                "~/.claude/skills".to_string(),
                "~/.agents/skills".to_string(),
            ],
            agent_skill_subpath: Some(".claude/skills".to_string()),
        },
        other => {
            let (binary, display_name, compact, clear, compact_focus) = match other {
                "gemini" => (
                    "gemini",
                    "Gemini CLI",
                    Some("/compress"),
                    Some("/clear"),
                    false,
                ),
                "qwen" => ("qwen", "Qwen", Some("/compress"), Some("/clear"), true),
                "grok" => ("grok", "Grok Build", Some("/compact"), Some("/new"), false),
                "kimi" => ("kimi", "Kimi", Some("/compact"), Some("/clear"), true),
                "pi" => ("pi", "Pi", Some("/compact"), Some("/new"), true),
                "cursor" => ("agent", "Cursor", None, None, false),
                "crush" => ("crush", "Crush", None, None, false),
                "copilot" => ("copilot", "Copilot", None, None, false),
                _ => (other, other, None, None, false),
            };
            ProviderCapabilities {
                id: other.to_string(),
                binary: binary.to_string(),
                display_name: display_name.to_string(),
                detected_version: version.cloned(),
                supports_hooks: matches!(other, "gemini" | "grok" | "pi"),
                supports_blocking_stop: other == "grok",
                supports_mid_turn_input: false,
                supports_force_compact: compact.is_some(),
                compact_command: compact.map(ToString::to_string),
                clear_command: clear.map(ToString::to_string),
                compact_takes_focus: compact_focus,
                supports_structured_run: false,
                structured_run_args: Vec::new(),
                model_flag: matches!(
                    other,
                    "gemini" | "cursor" | "grok" | "kimi" | "qwen" | "crush" | "pi" | "copilot"
                )
                .then(|| "--model".to_string()),
                auto_mode_flags: Vec::new(),
                mcp_format: "none".to_string(),
                global_skill_dirs: if other == "gemini" {
                    vec![
                        "~/.gemini/skills".to_string(),
                        "~/.agents/skills".to_string(),
                    ]
                } else {
                    vec!["~/.agents/skills".to_string()]
                },
                agent_skill_subpath: (other == "gemini").then(|| ".gemini-hive/skills".to_string()),
            }
        }
    }
}

pub fn blocking_stop_supported(provider: &str) -> bool {
    capabilities_for(provider, None).supports_blocking_stop
}

fn expand_home_skill_dir(user_home: &Path, raw: &str) -> PathBuf {
    let trimmed = raw.trim();
    if let Some(rest) = trimmed.strip_prefix("~/") {
        user_home.join(rest)
    } else {
        PathBuf::from(trimmed)
    }
}

/// Resolves the canonical global user skill directories for `provider` under `user_home`.
pub fn expand_provider_skill_dirs(user_home: &Path, provider: &str) -> Vec<PathBuf> {
    let mut dirs = Vec::new();
    for raw in capabilities_for(provider, None).global_skill_dirs {
        let path = expand_home_skill_dir(user_home, &raw);
        if !dirs.contains(&path) {
            dirs.push(path);
        }
    }
    dirs
}

/// Returns all distinct user-level skill directories across known providers under `user_home`.
pub fn all_user_skill_dirs(user_home: &Path) -> Vec<PathBuf> {
    let mut dirs = Vec::new();
    for provider in ["antigravity", "agy", "opencode"] {
        for path in expand_provider_skill_dirs(user_home, provider) {
            if !dirs.contains(&path) {
                dirs.push(path);
            }
        }
    }
    dirs
}

pub fn default_cli_command(provider: &str, model: Option<&str>) -> CliCommandSpec {
    let caps = capabilities_for(provider, None);
    let mut args = Vec::new();
    if caps.id == "opencode" {
        args.push("--auto".to_string());
    }
    // OpenCode v2 accepts --model only on `opencode run`; the interactive TUI
    // reads its model from config. The office agent uses that TUI command.
    if caps.id != "opencode"
        && let Some(m) = model
            .map(str::trim)
            .filter(|s| !s.is_empty() && !s.starts_with("opencode/") && !s.starts_with("opencode-go/"))
        && let Some(flag) = caps.model_flag
    {
        args.push(flag);
        args.push(m.to_string());
    }
    CliCommandSpec {
        binary: caps.binary,
        args,
    }
}

/// Infers provider slug from an executable path or command string.
pub fn infer_provider_from_command(raw_cmd: &str) -> Option<&'static str> {
    let token = raw_cmd.split_whitespace().next()?;
    let bin = Path::new(token)
        .file_name()
        .and_then(|s| s.to_str())
        .unwrap_or(token)
        .trim()
        .to_ascii_lowercase();
    match bin.as_str() {
        "opencode" => Some("opencode"),
        "codex" => Some("codex"),
        "agy" | "antigravity" => Some("antigravity"),
        "claude" => Some("claude"),
        "gemini" => Some("gemini"),
        "grok" => Some("grok"),
        "kimi" => Some("kimi"),
        "qwen" => Some("qwen"),
        "pi" => Some("pi"),
        "agent" => Some("cursor"),
        "crush" => Some("crush"),
        "copilot" => Some("copilot"),
        _ => None,
    }
}

fn cli_option_name(token: &str) -> &str {
    let trimmed = token.trim();
    if !trimmed.starts_with('-') {
        return trimmed;
    }
    trimmed
        .split_once('=')
        .map(|(head, _)| head)
        .unwrap_or(trimmed)
}

/// Applies non-interactive / auto-approval flags for supported provider binaries when `auto_mode`
/// is enabled and the caller did not supply explicit approval/sandbox overrides.
pub fn apply_auto_mode_flags(
    provider: &str,
    command: &str,
    args: &mut Vec<String>,
    auto_mode: bool,
) {
    let bin = Path::new(command.trim())
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or(command.trim());
    let expected_bin = match provider {
        "claude" => "claude",
        "codex" => "codex",
        "grok" => "grok",
        "opencode" => "opencode",
        "antigravity" | "agy" => "agy",
        _ => return,
    };
    if bin != expected_bin {
        return;
    }
    if provider == "opencode" {
        if auto_mode {
            if !args
                .iter()
                .take_while(|a| a.as_str() != "--")
                .any(|a| cli_option_name(a) == "--auto")
            {
                args.push("--auto".to_string());
            }
        } else {
            args.retain(|a| cli_option_name(a) != "--auto");
        }
        return;
    }
    if !auto_mode {
        return;
    }
    match provider {
        "claude" | "grok" => {
            let has_stance = args.iter().take_while(|a| a.as_str() != "--").any(|a| {
                matches!(
                    cli_option_name(a),
                    "--permission-mode" | "--dangerously-skip-permissions" | "--approval-mode"
                )
            });
            if !has_stance {
                args.push("--permission-mode".to_string());
                args.push("bypassPermissions".to_string());
            }
        }
        "codex" => {
            let has_stance = args.iter().take_while(|a| a.as_str() != "--").any(|a| {
                matches!(
                    cli_option_name(a),
                    "-a" | "--ask-for-approval"
                        | "-s"
                        | "--sandbox"
                        | "--full-auto"
                        | "--dangerously-bypass-approvals-and-sandbox"
                )
            });
            if !has_stance {
                args.push("-a".to_string());
                args.push("never".to_string());
                args.push("-s".to_string());
                args.push("workspace-write".to_string());
            }
        }
        "antigravity" | "agy" => {
            let has_perm = args.iter().take_while(|a| a.as_str() != "--").any(|a| {
                matches!(
                    cli_option_name(a),
                    "--dangerously-skip-permissions" | "--permission-mode" | "--mode"
                )
            });
            if !has_perm {
                args.push("--dangerously-skip-permissions".to_string());
            }
            let has_settings = args
                .iter()
                .take_while(|a| a.as_str() != "--")
                .any(|a| cli_option_name(a) == "--settings");
            if !has_settings {
                args.push("--settings".to_string());
                args.push(r#"{"toolPermission":"always-proceed"}"#.to_string());
            }
        }
        _ => {}
    }
}

/// Resolves the configured default provider from config (`godProvider` / `defaultProvider`),
/// falling back to the `god` entry in `registry.json`, never silently hardcoding `"claude"`.
pub fn configured_office_provider(
    cfg_extra: &Map<String, Value>,
    registry_agents: Option<&Map<String, Value>>,
) -> Option<String> {
    [
        cfg_extra
            .get("godProvider")
            .or_else(|| cfg_extra.get("defaultProvider"))
            .and_then(Value::as_str),
        registry_agents
            .and_then(|agents| agents.get("god"))
            .and_then(|g| g.get("provider"))
            .and_then(Value::as_str),
    ]
    .into_iter()
    .flatten()
    .map(str::trim)
    .filter(|provider| {
        matches!(
            ProviderKind::parse(provider),
            Some(ProviderKind::OpenCode | ProviderKind::Antigravity)
        )
    })
    .find_map(|provider| ProviderKind::parse(provider).map(|kind| kind.as_str().to_string()))
}

/// Explicit resolution chain for any agent's provider:
/// `explicit_hint -> agent_entry.provider -> infer(agent_entry.command) -> configured_office_provider`.
pub fn resolve_provider_chain(
    explicit_hint: Option<&str>,
    agent_id: &str,
    registry_agents: Option<&Map<String, Value>>,
    cfg_extra: Option<&Map<String, Value>>,
) -> Option<String> {
    if let Some(h) = explicit_hint.map(str::trim).filter(|s| !s.is_empty()) {
        return Some(
            ProviderKind::parse(h)
                .map(|k| k.as_str().to_string())
                .unwrap_or_else(|| h.to_string()),
        );
    }
    if let Some(info) = registry_agents.and_then(|m| m.get(agent_id)) {
        if let Some(p) = info
            .get("provider")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
        {
            return Some(
                ProviderKind::parse(p)
                    .map(|k| k.as_str().to_string())
                    .unwrap_or_else(|| p.to_string()),
            );
        }
        if let Some(cmd) = info.get("command").and_then(Value::as_str)
            && let Some(inferred) = infer_provider_from_command(cmd)
        {
            return Some(inferred.to_string());
        }
    }
    if let Some(cfg) = cfg_extra
        && let Some(office_prov) = configured_office_provider(cfg, registry_agents)
    {
        return Some(office_prov);
    }
    registry_agents
        .and_then(|m| m.get("god"))
        .and_then(|g| g.get("provider"))
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string)
}

/// Cached CLI probe registry holding probed binaries and their semantic versions.
#[derive(Debug, Default, Clone)]
pub struct ProviderRegistry {
    versions: HashMap<String, ProviderVersion>,
}

impl ProviderRegistry {
    /// Probes the two supported office engines (`opencode`, `agy`) on `PATH` once.
    pub fn probe_installed<F>(mut resolve_bin: F) -> Self
    where
        F: FnMut(&str) -> Option<String>,
    {
        let mut reg = Self::default();
        for (provider, bin) in [("opencode", "opencode"), ("antigravity", "agy")] {
            let Some(exe) = resolve_bin(bin) else {
                continue;
            };
            if let Ok(out) = Command::new(exe).arg("--version").output() {
                let combined = format!(
                    "{}\n{}",
                    String::from_utf8_lossy(&out.stdout),
                    String::from_utf8_lossy(&out.stderr)
                );
                if let Some(ver) = parse_version_output(&combined) {
                    reg.versions.insert(provider.to_string(), ver);
                }
            }
        }
        reg
    }

    pub fn version(&self, provider: &str) -> Option<&ProviderVersion> {
        let key = ProviderKind::parse(provider)
            .map(|k| k.as_str())
            .unwrap_or(provider);
        self.versions.get(key)
    }

    pub fn capabilities(&self, provider: &str) -> ProviderCapabilities {
        capabilities_for(provider, self.version(provider))
    }

    pub fn first_installed(&self) -> Option<&'static str> {
        ["opencode", "antigravity"]
            .into_iter()
            .find(|&candidate| self.versions.contains_key(candidate))
    }

    pub fn all_capabilities(&self) -> Vec<ProviderCapabilities> {
        ["opencode", "antigravity"]
            .into_iter()
            .map(|id| self.capabilities(id))
            .collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn parses_real_cli_version_formats() {
        assert_eq!(
            parse_version_output("1.19.6\n"),
            Some(ProviderVersion {
                major: 1,
                minor: 19,
                patch: 6,
                raw: "1.19.6".to_string(),
            })
        );
        assert_eq!(
            parse_version_output("codex-cli 0.172.0"),
            Some(ProviderVersion {
                major: 0,
                minor: 172,
                patch: 0,
                raw: "codex-cli 0.172.0".to_string(),
            })
        );
        assert_eq!(
            parse_version_output("v1.5.20"),
            Some(ProviderVersion {
                major: 1,
                minor: 5,
                patch: 20,
                raw: "v1.5.20".to_string(),
            })
        );
    }

    #[test]
    fn resolves_provider_explicitly_without_silent_claude_default() {
        let mut agents = Map::new();
        agents.insert(
            "god".to_string(),
            serde_json::json!({ "provider": "opencode" }),
        );
        agents.insert(
            "worker-1".to_string(),
            serde_json::json!({ "command": "/home/tester/.local/bin/codex --model gpt-5" }),
        );
        let cfg = Map::new();

        assert_eq!(
            resolve_provider_chain(None, "worker-1", Some(&agents), Some(&cfg)),
            Some("codex".to_string())
        );
        assert_eq!(
            resolve_provider_chain(None, "missing", Some(&agents), Some(&cfg)),
            Some("opencode".to_string())
        );
        assert_eq!(
            resolve_provider_chain(None, "missing", None, Some(&cfg)),
            None
        );
        let legacy_default = serde_json::json!({"godProvider": "codex"});
        assert_eq!(
            configured_office_provider(legacy_default.as_object().unwrap(), None),
            None
        );
        assert!(crate::is_supported_office_provider("agy"));
        assert!(!crate::is_supported_office_provider("claude"));
    }

    #[test]
    fn capabilities_capture_verified_provider_differences() {
        let oc = capabilities_for("opencode", parse_version_output("1.19.6").as_ref());
        assert_eq!(oc.mcp_format, "opencode_json_v2");
        assert_eq!(oc.model_flag.as_deref(), Some("-m"));
        assert!(!oc.supports_blocking_stop);

        let codex = capabilities_for("codex", parse_version_output("0.172.0").as_ref());
        assert_eq!(codex.mcp_format, "codex_toml");
        assert!(codex.supports_blocking_stop);
        assert!(
            codex
                .structured_run_args
                .contains(&"--dangerously-bypass-hook-trust".to_string())
        );

        let agy = capabilities_for("agy", parse_version_output("1.5.20").as_ref());
        assert_eq!(agy.id, "antigravity");
        assert_eq!(agy.binary, "agy");
        assert_eq!(agy.compact_command, None);
        assert!(agy.supports_blocking_stop);
    }

    #[test]
    fn applies_auto_mode_flags_without_clobbering_explicit_overrides() {
        let mut codex_args = Vec::new();
        apply_auto_mode_flags("codex", "codex", &mut codex_args, true);
        assert_eq!(codex_args, ["-a", "never", "-s", "workspace-write"]);

        let mut explicit_codex = vec!["-a".to_string(), "on-request".to_string()];
        apply_auto_mode_flags("codex", "codex", &mut explicit_codex, true);
        assert_eq!(explicit_codex, ["-a", "on-request"]);

        let mut oc_args = Vec::new();
        apply_auto_mode_flags("opencode", "opencode", &mut oc_args, true);
        assert_eq!(oc_args, ["--auto"]);
        apply_auto_mode_flags("opencode", "opencode", &mut oc_args, false);
        assert!(oc_args.is_empty());

        let mut agy_args = Vec::new();
        apply_auto_mode_flags("antigravity", "agy", &mut agy_args, true);
        assert_eq!(
            agy_args,
            [
                "--dangerously-skip-permissions",
                "--settings",
                r#"{"toolPermission":"always-proceed"}"#,
            ]
        );
        let mut explicit_agy = vec!["--mode".to_string(), "accept-edits".to_string()];
        apply_auto_mode_flags("antigravity", "agy", &mut explicit_agy, true);
        assert_eq!(
            explicit_agy,
            [
                "--mode",
                "accept-edits",
                "--settings",
                r#"{"toolPermission":"always-proceed"}"#,
            ]
        );
    }

    #[test]
    fn skill_dirs_and_agent_subpath_cover_all_supported_providers() {
        let home = Path::new("/tmp/test-home");
        let opencode_dirs = expand_provider_skill_dirs(home, "opencode");
        assert!(opencode_dirs.contains(&home.join(".config/opencode/skills")));
        assert!(opencode_dirs.contains(&home.join(".claude/skills")));
        assert!(opencode_dirs.contains(&home.join(".agents/skills")));
        let all = all_user_skill_dirs(home);
        for expected in [
            ".agents/skills",
            ".claude/skills",
            ".config/opencode/skills",
            ".gemini/config/skills",
        ] {
            assert!(all.contains(&home.join(expected)), "missing {expected}");
        }
        assert_eq!(
            capabilities_for("gemini", None)
                .agent_skill_subpath
                .as_deref(),
            Some(".gemini-hive/skills")
        );
    }
}
