//! Provider hook, MCP, skill mirror, and workspace config bridges.
//!
//! Pure per-provider config generators extracted from `hive_bootstrap.rs`.

use md_core::repo_fs::atomic_write_string;
use serde_json::{Map, Value, json};
use sha2::{Digest, Sha256};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::fs;
use std::path::{Path, PathBuf};

/// Installs missing skill files without silently overwriting a user's installed
/// copy when bundled resources change between app image updates.
fn copy_dir_missing(src: &Path, dst: &Path) {
    let Ok(rd) = fs::read_dir(src) else {
        return;
    };
    if fs::create_dir_all(dst).is_err() {
        return;
    }
    for entry in rd.flatten() {
        let name = entry.file_name();
        if name.to_string_lossy() == ".DS_Store" {
            continue;
        }
        let from = entry.path();
        let to = dst.join(&name);
        if from.is_dir() {
            copy_dir_missing(&from, &to);
        } else if from.is_file()
            && !to.exists()
            && let Ok(bytes) = fs::read(&from)
        {
            let _ = fs::write(&to, &bytes);
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct ResolvedMcpServer {
    pub(crate) id: String,
    pub(crate) command: String,
    pub(crate) args: Vec<String>,
    pub(crate) url: Option<String>,
    pub(crate) env: BTreeMap<String, String>,
}

pub(crate) use crate::provider_bridges_opencode::install_opencode_config_content;

const BUILTIN_REMOTE_MCP_CATALOG: &[(&str, &str, bool)] = &[
    ("canva", "https://mcp.canva.com/mcp", false),
    ("figma", "https://mcp.figma.com/mcp", false),
    ("atlassian", "https://mcp.atlassian.com/v2/mcp", false),
    ("exa", "https://mcp.exa.ai/mcp", false),
    ("cloudflare", "https://mcp.cloudflare.com/mcp", false),
    ("fireflies", "https://api.fireflies.ai/mcp", false),
];

pub(crate) fn builtin_mcp_entries() -> Vec<(String, Option<String>, bool)> {
    let mut out = Vec::with_capacity(BUILTIN_MCP_CATALOG.len() + BUILTIN_REMOTE_MCP_CATALOG.len());
    for &(id, _, _, _, default_on) in BUILTIN_MCP_CATALOG {
        out.push((id.to_string(), None, default_on));
    }
    for &(id, url, default_on) in BUILTIN_REMOTE_MCP_CATALOG {
        out.push((id.to_string(), Some(url.to_string()), default_on));
    }
    out
}

/// Returns `(id, is_remote_oauth, required_env_vars)` for every built-in MCP catalog entry.
pub(crate) fn builtin_mcp_auth_specs() -> Vec<(String, bool, &'static [&'static str])> {
    let mut out = Vec::with_capacity(BUILTIN_MCP_CATALOG.len() + BUILTIN_REMOTE_MCP_CATALOG.len());
    for &(id, _, _, req_env, _) in BUILTIN_MCP_CATALOG {
        out.push((id.to_string(), false, req_env));
    }
    for &(id, _, _) in BUILTIN_REMOTE_MCP_CATALOG {
        out.push((id.to_string(), true, &[][..]));
    }
    out
}

pub(crate) fn builtin_mcp_version(id: &str) -> Option<&'static str> {
    let (_, command, args, _, _) = BUILTIN_MCP_CATALOG.iter().find(|entry| entry.0 == id)?;
    if *command == "docker" {
        return args.last()?.rsplit_once(':').map(|(_, tag)| tag);
    }
    args.iter().find_map(|arg| {
        let (_, version) = arg.rsplit_once('@')?;
        version.starts_with(|c: char| c.is_ascii_digit()).then_some(version)
    })
}

type BuiltinMcpEntry<'a> = (&'a str, &'a str, &'a [&'a str], &'a [&'a str], bool);

const BUILTIN_MCP_CATALOG: &[BuiltinMcpEntry<'_>] = &[
    (
        "sequential-thinking",
        "npx",
        &[
            "-y",
            "@modelcontextprotocol/server-sequential-thinking@1.0.0",
        ],
        &[],
        true,
    ),
    ("time", "uvx", &["mcp-server-time@2026.10.10"], &[], true),
    ("fetch", "uvx", &["mcp-server-fetch@2026.10.10"], &[], true),
    (
        "context7",
        "npx",
        &["-y", "@upstash/context7-mcp@4.4.1"],
        &[],
        true,
    ),
    (
        "terraform",
        "docker",
        &["run", "-i", "--rm", "hashicorp/terraform-mcp-server:1.3.0"],
        &[],
        false,
    ),
    (
        "filesystem",
        "npx",
        &[
            "-y",
            "@modelcontextprotocol/server-filesystem@1.0.0",
            "<cwd>",
        ],
        &[],
        false,
    ),
    (
        "git",
        "uvx",
        &["mcp-server-git@2026.10.10", "--repository", "<cwd>"],
        &[],
        false,
    ),
    (
        "playwright",
        "npx",
        &["-y", "@playwright/mcp@0.0.83"],
        &[],
        false,
    ),
    (
        "chrome-devtools",
        "npx",
        &["-y", "chrome-devtools-mcp@1.10.1", "--no-usage-statistics"],
        &[],
        false,
    ),
    (
        "github",
        "docker",
        &[
            "run",
            "-i",
            "--rm",
            "-e",
            "GITHUB_PERSONAL_ACCESS_TOKEN",
            "ghcr.io/github/github-mcp-server:v2.0.2",
        ],
        &["GITHUB_PERSONAL_ACCESS_TOKEN"],
        false,
    ),
    (
        "dbhub",
        "npx",
        &["-y", "@bytebase/dbhub@1.5.0", "--transport", "stdio"],
        &["DSN"],
        false,
    ),
    (
        "mcp-toolbox-databases",
        "npx",
        &[
            "-y",
            "@toolbox-sdk/server@1.14.0",
            "--prebuilt=postgres",
            "--stdio",
        ],
        &["POSTGRES_DATABASE", "POSTGRES_USER", "POSTGRES_PASSWORD"],
        false,
    ),
    (
        "brave-search",
        "npx",
        &[
            "-y",
            "@brave/brave-search-mcp-server@2.1.4",
            "--transport",
            "stdio",
        ],
        &["BRAVE_API_KEY"],
        false,
    ),
    (
        "firecrawl",
        "npx",
        &["-y", "firecrawl-mcp@3.30.0"],
        &["FIRECRAWL_API_KEY"],
        false,
    ),
];

fn mcp_enabled_flag(val: Option<&Value>) -> Option<bool> {
    val.and_then(|v| {
        v.as_bool()
            .or_else(|| v.get("enabled").and_then(|b| b.as_bool()))
    })
}

fn is_safe_mcp_or_skill_name(raw: &str) -> bool {
    raw != "." && !raw.is_empty() && !raw.contains('/') && !raw.contains('\\') && !raw.contains("..")
}

/// Use a packaged executable only when it matches the catalog's exact
/// package spec. Development and older images retain the pinned launcher.
fn packaged_mcp_command<'a>(
    directory: Option<&Path>,
    launcher: &str,
    args: &'a [&'a str],
) -> Option<(PathBuf, &'a [&'a str])> {
    let directory = directory.filter(|path| path.is_absolute())?;
    let (package, rest) = match (launcher, args) {
        ("uvx", [package, rest @ ..]) | ("npx", ["-y", package, rest @ ..]) => (*package, rest),
        _ => return None,
    };
    let (_, version) = package.rsplit_once('@')?;
    if !version.starts_with(|c: char| c.is_ascii_digit()) {
        return None;
    }
    let path = Path::new(package);
    if !path.components().all(|component| matches!(component, std::path::Component::Normal(_))) {
        return None;
    }
    let candidate = directory.join(path);
    md_pty::manager::resolve_command(candidate.to_str()?).map(|binary| (binary, rest))
}

pub(crate) fn resolve_agent_mcp_servers(
    extra: &Map<String, Value>,
    agent_id: &str,
    cwd: &str,
    env_map: &HashMap<String, String>,
) -> Vec<ResolvedMcpServer> {
    let floor = extra.get("mcpDefaults").and_then(|v| v.as_object());
    let per_agent = extra
        .get("agentMcp")
        .and_then(|v| v.as_object())
        .and_then(|m| m.get(agent_id))
        .and_then(|v| v.as_object());

    let mut out = Vec::new();
    let mut seen = HashSet::new();

    let bundled_directory = std::env::var_os("MD_BUNDLED_MCP_DIR").map(PathBuf::from);
    for &(id, cmd, args_tpl, env_keys, default_on) in BUILTIN_MCP_CATALOG {
        let enabled = mcp_enabled_flag(per_agent.and_then(|m| m.get(id)))
            .or_else(|| mcp_enabled_flag(floor.and_then(|m| m.get(id))))
            .unwrap_or(default_on);
        if !enabled {
            continue;
        }
        let (command, args_tpl) = match packaged_mcp_command(bundled_directory.as_deref(), cmd, args_tpl) {
            Some((path, args)) => (path.to_string_lossy().into_owned(), args),
            None => (cmd.to_owned(), args_tpl),
        };
        let args = args_tpl
            .iter()
            .map(|a| {
                if *a == "<cwd>" {
                    cwd.to_string()
                } else {
                    (*a).to_string()
                }
            })
            .collect();
        let mut env = BTreeMap::new();
        for &k in env_keys {
            if let Some(v) = env_map
                .get(k)
                .filter(|s| !s.is_empty())
                .cloned()
                .or_else(|| std::env::var(k).ok().filter(|s| !s.is_empty()))
            {
                env.insert(k.to_string(), v);
            }
        }
        seen.insert(id.to_string());
        out.push(ResolvedMcpServer {
            id: id.to_string(),
            command,
            args,
            url: None,
            env,
        });
    }

    for &(id, url, default_on) in BUILTIN_REMOTE_MCP_CATALOG {
        if seen.contains(id) {
            continue;
        }
        let enabled = mcp_enabled_flag(per_agent.and_then(|m| m.get(id)))
            .or_else(|| mcp_enabled_flag(floor.and_then(|m| m.get(id))))
            .unwrap_or(default_on);
        if !enabled {
            continue;
        }
        seen.insert(id.to_string());
        out.push(ResolvedMcpServer {
            id: id.to_string(),
            command: String::new(),
            args: Vec::new(),
            url: Some(url.to_string()),
            env: BTreeMap::new(),
        });
    }

    if let Some(custom_list) = extra
        .get("agentCustomMcp")
        .and_then(|v| v.as_object())
        .and_then(|m| m.get(agent_id))
        .and_then(|v| v.as_array())
    {
        for item in custom_list {
            let Some(obj) = item.as_object() else {
                continue;
            };
            if obj.get("enabled").and_then(|v| v.as_bool()) == Some(false) {
                continue;
            }
            let Some(id) = obj
                .get("name")
                .or_else(|| obj.get("id"))
                .and_then(|v| v.as_str())
                .filter(|s| is_safe_mcp_or_skill_name(s) && !seen.contains(*s))
            else {
                continue;
            };
            let remote_url = obj
                .get("url")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| s.starts_with("https://") || s.starts_with("http://"))
                .map(ToString::to_string);
            let cmd = obj
                .get("command")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .unwrap_or("");
            if remote_url.is_none() && cmd.is_empty() {
                continue;
            }
            let args: Vec<String> = obj
                .get("args")
                .and_then(|v| v.as_array())
                .map(|arr| {
                    arr.iter()
                        .filter_map(|x| x.as_str())
                        .map(|a| {
                            if a == "<cwd>" {
                                cwd.to_string()
                            } else {
                                a.to_string()
                            }
                        })
                        .collect()
                })
                .unwrap_or_default();
            let mut env = BTreeMap::new();
            if let Some(env_obj) = obj.get("env").and_then(|v| v.as_object()) {
                for (ek, ev) in env_obj {
                    if let Some(val) = ev.as_str().filter(|s| !s.is_empty()) {
                        env.insert(ek.clone(), val.to_string());
                    } else if let Some(val) = env_map
                        .get(ek)
                        .filter(|s| !s.is_empty())
                        .cloned()
                        .or_else(|| std::env::var(ek).ok().filter(|s| !s.is_empty()))
                    {
                        env.insert(ek.clone(), val);
                    }
                }
            }
            seen.insert(id.to_string());
            out.push(ResolvedMcpServer {
                id: id.to_string(),
                command: cmd.to_string(),
                args,
                url: remote_url,
                env,
            });
        }
    }

    out
}

pub(crate) fn resolve_agent_skill_prefs(
    extra: &Map<String, Value>,
    agent_id: &str,
) -> (Vec<String>, HashSet<String>) {
    let strip_skill = |raw: &str| -> Option<String> {
        let name = raw.trim().strip_prefix("skill:").unwrap_or(raw.trim());
        is_safe_mcp_or_skill_name(name).then(|| name.to_string())
    };
    let requested = extra
        .get("agentSkills")
        .and_then(|v| v.as_object())
        .and_then(|m| m.get(agent_id))
        .and_then(|v| v.as_array())
        .map(|arr| {
            arr.iter()
                .filter_map(|v| v.as_str().and_then(strip_skill))
                .collect()
        })
        .unwrap_or_default();
    let off = extra
        .get("agentSkillsOff")
        .and_then(|v| v.as_object())
        .and_then(|m| m.get(agent_id))
        .and_then(|v| v.as_array())
        .map(|arr| {
            arr.iter()
                .filter_map(|v| v.as_str().and_then(strip_skill))
                .collect()
        })
        .unwrap_or_default();
    (requested, off)
}

#[allow(dead_code)]
fn mcp_servers_stdio_map(servers: &[ResolvedMcpServer]) -> Map<String, Value> {
    let mut map = Map::new();
    for s in servers {
        let mut entry = Map::new();
        if let Some(ref url) = s.url {
            entry.insert("type".to_string(), json!("http"));
            entry.insert("url".to_string(), json!(url));
        } else {
            entry.insert("command".to_string(), json!(s.command));
            entry.insert("args".to_string(), json!(s.args));
            if !s.env.is_empty() {
                entry.insert("env".to_string(), json!(s.env));
            }
        }
        map.insert(s.id.clone(), Value::Object(entry));
    }
    map
}

fn remove_skill_path(target: &Path) {
    let Ok(meta) = fs::symlink_metadata(target) else {
        return;
    };
    if meta.file_type().is_dir() {
        let _ = fs::remove_dir_all(target);
    } else {
        let _ = fs::remove_file(target);
    }
}

fn mirror_non_hidden_skills(src_root: &Path, dst_skills: &Path, off: &HashSet<String>) {
    let Ok(rd) = fs::read_dir(src_root) else {
        return;
    };
    for entry in rd.flatten() {
        let src = entry.path();
        if !src.is_dir() {
            continue;
        }
        let name = entry.file_name().to_string_lossy().into_owned();
        if name.starts_with('.') || off.contains(&name) {
            continue;
        }
        let target = dst_skills.join(&name);
        if dirs::home_dir().is_some_and(|home| src_root == home.join(".agents/skills")) {
            crate::routes_catalog_capabilities::refresh_shared_skill_mirror(&src, &target);
        }
        if !target.join("SKILL.md").is_file() {
            copy_dir_missing(&src, &target);
        }
    }
}

fn sync_skills_from_roots(
    dst_skills: &Path,
    auto_roots: &[PathBuf],
    requested_roots: &[PathBuf],
    requested: &[String],
    off: &HashSet<String>,
) {
    for disabled in off {
        remove_skill_path(&dst_skills.join(disabled));
    }
    for root in auto_roots {
        mirror_non_hidden_skills(root, dst_skills, off);
    }
    if requested.is_empty() {
        return;
    }
    for name in requested {
        if off.contains(name) {
            continue;
        }
        let dest = dst_skills.join(name);
        if dest.is_dir() {
            continue;
        }
        for root in requested_roots {
            let src = root.join(name);
            if src.is_dir() {
                copy_dir_missing(&src, &dest);
                break;
            }
        }
    }
}

fn provider_user_skill_roots(user_home: &Path, provider: &str) -> (Vec<PathBuf>, Vec<PathBuf>) {
    let mut auto = md_providers::expand_provider_skill_dirs(user_home, provider);
    // Prefer the provider root and explicitly installed shared copies before bundled defaults.
    auto.reverse();
    let requested = md_providers::all_user_skill_dirs(user_home);
    (auto, requested)
}

fn refresh_bundled_agy_image_skill(source: &Path, destination: &Path) -> std::io::Result<()> {
    const PREVIOUS: &[(&str, &[&str])] = &[
        (
            "SKILL.md",
            &["8232ae318cdb5ad538d39bf90a5ff9bec625c26917bfbfec2a9615d9af13795b"],
        ),
        (
            "scripts/generate-image.py",
            &[
                "33435e2302e6cfbe0ff5ba91949e8b4ba8cb53db7969b2bf2fa176eb085a5a1a",
                "d75f13f902e8c8f81a6451487d7284be915b5035c99437a7e35af4cce727de60",
                "55196e1fea269ba513c5144f42bb9abfc76e5af93a8fa546599d754c2aa0c8ed",
            ],
        ),
    ];
    // Upgrade previously bundled files while preserving edited copies.
    for (relative_path, previous_hashes) in PREVIOUS {
        let installed_path = destination.join("agy-image-production").join(relative_path);
        if let Ok(installed) = fs::read(&installed_path)
            && previous_hashes.contains(&format!("{:x}", Sha256::digest(&installed)).as_str())
        {
            atomic_write_string(&installed_path, &fs::read_to_string(source.join(relative_path))?)?;
        }
    }
    Ok(())
}

pub(crate) fn sync_agent_skills(
    agent_dir: &Path,
    provider: &str,
    scoped_skills: Option<&Path>,
    requested: &[String],
    off: &HashSet<String>,
    orchestrator: bool,
    args: &mut Vec<String>,
) -> std::io::Result<()> {
    let res_root = crate::routes_catalog::resources_root();
    let bundled_skills = res_root
        .as_ref()
        .map(|r| r.join("skills"))
        .filter(|p| p.is_dir());
    let mut auto_roots: Vec<PathBuf> = bundled_skills.iter().cloned().collect();
    let role_skills_root = res_root
        .map(|r| r.join("role-skills"))
        .filter(|p| p.is_dir());
    let mut requested_roots: Vec<PathBuf> = role_skills_root.iter().cloned().collect();
    let user_home = dirs::home_dir();
    if let Some(ref uh) = user_home {
        let (provider_auto, all_req) = provider_user_skill_roots(uh, provider);
        auto_roots.splice(0..0, provider_auto);
        requested_roots.extend(all_req);
    }

    let caps = md_providers::capabilities_for(provider, None);
    if let Some(subpath) = caps.agent_skill_subpath.as_deref().filter(|_| caps.id != "codex") {
        let dst = agent_dir.join(subpath);
        sync_skills_from_roots(&dst, &auto_roots, &requested_roots, requested, off);
        if let Some(source) = bundled_skills
            .as_ref()
            .map(|path| path.join("agy-image-production"))
            .filter(|path| path.is_dir())
        {
            refresh_bundled_agy_image_skill(&source, &dst)?;
        }
        if caps.id == "antigravity" {
            let bundled = role_skills_root.as_deref().filter(|_| !orchestrator);
            md_providers::configure_antigravity_skill_workspace(
                agent_dir, &dst, bundled, scoped_skills, off, args,
                |source, destination| crate::routes_catalog_capabilities::skill_revision(source, Some(destination)).map(|_| ()),
            )?;
        }
    }
    Ok(())
}

pub(crate) fn scoped_skill_home(agent_dir: &Path, workspace: &Path) -> PathBuf {
    let key = Sha256::digest(workspace.as_os_str().as_encoded_bytes());
    agent_dir.join("project-skills").join(format!("{key:x}"))
}

pub(crate) fn prepared_skill_files(
    agent_dir: &Path,
    workspace: &Path,
    provider: &str,
    disabled: &HashSet<String>,
    orchestrator: bool,
) -> BTreeMap<String, PathBuf> {
    let caps = md_providers::capabilities_for(provider, None);
    let Some(subpath) = caps.agent_skill_subpath.as_deref() else {
        return BTreeMap::new();
    };
    let bundled = (!orchestrator).then(crate::routes_catalog::resources_root).flatten()
        .map(|root| root.join("role-skills"));
    let scoped = workspace.canonicalize().ok()
        .map(|path| scoped_skill_home(agent_dir, &path).join(".agents/skills"));
    let roots = bundled.into_iter().chain(std::iter::once(agent_dir.join(subpath))).chain(scoped);
    let mut files = BTreeMap::new();
    for root in roots {
        let Ok(entries) = fs::read_dir(root) else { continue };
        for entry in entries.flatten() {
            let Ok(name) = entry.file_name().into_string() else { continue };
            if !md_core::repo_fs::is_safe_id(&name) || disabled.contains(&name) {
                continue;
            }
            let file = entry.path().join("SKILL.md");
            if file.is_file() {
                files.insert(name, file);
            }
        }
    }
    files
}

#[allow(dead_code)]
pub(crate) fn install_claude_hooks_settings(
    agent_dir: &Path,
    mcp_servers: &[ResolvedMcpServer],
    skills_off: &HashSet<String>,
) -> Option<PathBuf> {
    let settings_path = agent_dir.join("claude-settings.json");
    let hook_cmd = LOOPBACK_CURL_HOOK;
    let hook_entry = |matcher: Option<&str>| -> Value {
        let mut obj = Map::new();
        if let Some(m) = matcher {
            obj.insert("matcher".to_string(), json!(m));
        }
        obj.insert(
            "hooks".to_string(),
            json!([{ "type": "command", "command": hook_cmd }]),
        );
        Value::Object(obj)
    };
    let mut doc = Map::new();
    doc.insert(
        "hooks".to_string(),
        json!({
            "SessionStart": [hook_entry(None)],
            "UserPromptSubmit": [hook_entry(None)],
            "PreToolUse": [hook_entry(Some("*"))],
            "PostToolUse": [hook_entry(Some("*"))],
            "PreCompact": [hook_entry(None)],
            "PostCompact": [hook_entry(None)],
            "Stop": [hook_entry(None)],
            "Notification": [hook_entry(None)],
        }),
    );
    if !mcp_servers.is_empty() {
        doc.insert(
            "mcpServers".to_string(),
            Value::Object(mcp_servers_stdio_map(mcp_servers)),
        );
    }
    if !skills_off.is_empty() {
        let mut deny: Vec<String> = Vec::new();
        let mut sorted: Vec<&String> = skills_off.iter().collect();
        sorted.sort();
        for name in sorted {
            deny.push(format!("Skill({name})"));
            deny.push(format!("Skill({name}:*)"));
        }
        doc.insert("permissions".to_string(), json!({ "deny": deny }));
    }
    if let Ok(text) = serde_json::to_string_pretty(&Value::Object(doc))
        && atomic_write_string(&settings_path, &text).is_ok()
    {
        return Some(settings_path);
    }
    None
}

#[allow(dead_code)]
pub(crate) fn install_gemini_hooks(
    agent_dir: &Path,
    mcp_servers: &[ResolvedMcpServer],
) -> Option<PathBuf> {
    let gemini_dir = agent_dir.join(".gemini-hive");
    let settings_path = gemini_dir.join("system-settings.json");
    let hook_cmd = LOOPBACK_CURL_HOOK;
    let hook_entry = |name: &str, matcher: Option<&str>| -> Value {
        let mut obj = Map::new();
        if let Some(m) = matcher {
            obj.insert("matcher".to_string(), json!(m));
        }
        obj.insert("sequential".to_string(), json!(true));
        obj.insert(
            "hooks".to_string(),
            json!([{
                "name": format!("munder-hive-{name}"),
                "type": "command",
                "command": hook_cmd,
                "timeout": 30000
            }]),
        );
        Value::Object(obj)
    };
    let mut doc = Map::new();
    doc.insert(
        "hooksConfig".to_string(),
        json!({ "enabled": true, "notifications": false }),
    );
    doc.insert(
        "hooks".to_string(),
        json!({
            "SessionStart": [hook_entry("session-start", None)],
            "BeforeAgent": [hook_entry("before-agent", None)],
            "BeforeTool": [hook_entry("before-tool", Some(".*"))],
            "AfterTool": [hook_entry("after-tool", Some(".*"))],
            "AfterAgent": [hook_entry("after-agent", None)],
        }),
    );
    if !mcp_servers.is_empty() {
        doc.insert(
            "mcpServers".to_string(),
            Value::Object(mcp_servers_stdio_map(mcp_servers)),
        );
    }
    if let Ok(text) = serde_json::to_string_pretty(&Value::Object(doc))
        && atomic_write_string(&settings_path, &text).is_ok()
    {
        return Some(settings_path);
    }
    None
}

#[allow(dead_code)]
pub(crate) fn install_pi_hooks(agent_dir: &Path) -> Option<PathBuf> {
    let pi_dir = agent_dir.join(".pi-agent");
    let ext_path = pi_dir.join("extensions").join("hive-bridge.js");
    let ext_src = r#"async function postHook(payload) {
  try {
    const url = process.env.MD_HOOK_URL;
    const tok = process.env.MD_HOOK_TOKEN;
    if (!url || !tok) return;
    payload.agent_id = payload.agent_id || process.env.AGENT_ID || undefined;
    await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${tok}`,
      },
      body: JSON.stringify(payload),
    }).catch(() => {});
  } catch {}
}

export default function (pi) {
  void postHook({ hook_event_name: "SessionStart" });
  pi.on("tool_call", async (event) => {
    await postHook({ hook_event_name: "PreToolUse", tool_name: event?.toolName || event?.tool });
  });
  pi.on("tool_result", async (event) => {
    await postHook({ hook_event_name: "PostToolUse", tool_name: event?.toolName || event?.tool });
  });
  pi.on("agent_end", async () => {
    await postHook({ hook_event_name: "Stop" });
  });
}
"#;
    if atomic_write_string(&ext_path, ext_src).is_err() {
        return None;
    }
    let manifest = json!({
        "name": "munder-hive-bridge",
        "version": "0.3.2",
        "main": "extensions/hive-bridge.js",
        "auto": true
    });
    if let Ok(text) = serde_json::to_string_pretty(&manifest) {
        let _ = atomic_write_string(&pi_dir.join("extensions.json"), &text);
    }
    Some(pi_dir)
}

pub(crate) const LOOPBACK_CURL_HOOK: &str = "curl --noproxy '127.0.0.1,localhost,::1' -sS -m 5 -X POST \"$MD_HOOK_URL\" -H \"Authorization: Bearer $MD_HOOK_TOKEN\" -H \"Content-Type: application/json\" --data-binary @- || true";
const GUARDED_CURL_HOOK: &str = "if [ -n \"$MD_HOOK_URL\" ] && [ -n \"$MD_HOOK_TOKEN\" ]; then curl --noproxy '127.0.0.1,localhost,::1' -sS -m 5 -X POST \"$MD_HOOK_URL\" -H \"Authorization: Bearer $MD_HOOK_TOKEN\" -H \"Content-Type: application/json\" --data-binary @- || true; fi";

fn command_references_stale_electron(s: &str) -> bool {
    s.contains("munder-difflin/shared/bin") || s.contains("Munder Difflin.app")
}

pub fn install_grok_hooks() {
    let Some(home) = dirs::home_dir() else {
        return;
    };
    let path = home.join(".grok/hooks/munder-hive.json");
    let matched_entry = || {
        json!([{
            "matcher": ".*",
            "hooks": [{ "type": "command", "command": GUARDED_CURL_HOOK }]
        }])
    };
    let plain_entry = || {
        json!([{
            "hooks": [{ "type": "command", "command": GUARDED_CURL_HOOK }]
        }])
    };
    let doc = json!({
        "hooks": {
            "PreToolUse": matched_entry(),
            "PostToolUse": matched_entry(),
            "PostToolUseFailure": matched_entry(),
            "Stop": plain_entry(),
            "StopFailure": plain_entry(),
            "SubagentStop": matched_entry(),
            "SessionStart": matched_entry(),
            "UserPromptSubmit": plain_entry(),
            "Notification": plain_entry(),
            "PreCompact": matched_entry(),
            "PostCompact": matched_entry(),
        }
    });
    if let Ok(text) = serde_json::to_string_pretty(&doc)
        && fs::read_to_string(&path).ok().as_deref() != Some(text.as_str())
    {
        let _ = atomic_write_string(&path, &text);
    }
}

pub(crate) fn agy_pre_tool_reply(reply: &Value) -> Value {
    let decision = &reply["hookSpecificOutput"];
    if decision["permissionDecision"] == "deny" || reply["continue"] == false {
        let reason = decision["permissionDecisionReason"].as_str()
            .or_else(|| reply["stopReason"].as_str())
            .unwrap_or("Tool blocked by the office.");
        json!({ "decision": "deny", "reason": reason })
    } else {
        json!({ "decision": "allow" })
    }
}

/// Build Antigravity hook event definitions wired to the guarded Hive HTTP hook bridge.
fn agy_hook_events_value() -> Value {
    let agy_hook_entry = |ev: &str, matcher: Option<&str>| -> Value {
        let curl = format!(
            "curl --noproxy '127.0.0.1,localhost,::1' -fsS -m 5 -X POST \"${{MD_HOOK_URL}}?event={ev}&format=agy\" -H \"Authorization: Bearer $MD_HOOK_TOKEN\" -H \"Content-Type: application/json\" --data-binary @-"
        );
        let cmd = if ev == "PreToolUse" {
            format!(r#"if [ -n "$MD_HOOK_URL" ] && [ -n "$MD_HOOK_TOKEN" ] && reply=$({curl}); then printf '%s\n' "$reply"; else printf '%s\n' '{{"decision":"deny","reason":"Office tool policy is unavailable. Retry when the office is online."}}'; fi"#)
        } else {
            format!(r#"if [ -n "$MD_HOOK_URL" ] && [ -n "$MD_HOOK_TOKEN" ]; then {curl} >/dev/null || true; fi"#)
        };
        let handler = json!({ "type": "command", "command": cmd, "timeout": 30 });
        match matcher {
            Some(pat) => json!({ "matcher": pat, "hooks": [handler] }),
            None => handler,
        }
    };
    json!({
        "PreToolUse": [agy_hook_entry("PreToolUse", Some("*"))],
        "PostToolUse": [agy_hook_entry("PostToolUse", Some("*"))],
        "PreInvocation": [agy_hook_entry("PreInvocation", None)],
        "PostInvocation": [agy_hook_entry("PostInvocation", None)],
        "Stop": [agy_hook_entry("Stop", None)],
    })
}

/// Write Antigravity workspace-level MCP (`<cwd>/.agents/mcp_config.json` with `serverUrl` for
/// Streamable HTTP and `command`/`args`/`env` for stdio) and hook definitions (`<cwd>/.agents/hooks.json`).
pub(crate) fn install_antigravity_workspace_config(cwd: &Path, mcp_servers: &[ResolvedMcpServer]) {
    let agents_dir = cwd.join(".agents");
    let _ = fs::create_dir_all(&agents_dir);

    let hooks_path = agents_dir.join("hooks.json");
    let mut hooks_doc = fs::read_to_string(&hooks_path)
        .ok()
        .and_then(|raw| serde_json::from_str::<Map<String, Value>>(&raw).ok())
        .unwrap_or_default();
    hooks_doc.insert("munder-hive".to_string(), agy_hook_events_value());
    if let Ok(text) = serde_json::to_string_pretty(&Value::Object(hooks_doc)) {
        let _ = atomic_write_string(&hooks_path, &text);
    }

    if mcp_servers.is_empty() {
        return;
    }
    let mcp_path = agents_dir.join("mcp_config.json");
    let mut root_doc = fs::read_to_string(&mcp_path)
        .ok()
        .and_then(|raw| serde_json::from_str::<Map<String, Value>>(&raw).ok())
        .unwrap_or_default();
    let mut servers_map = root_doc
        .get("mcpServers")
        .and_then(|v| v.as_object())
        .cloned()
        .unwrap_or_default();
    for s in mcp_servers {
        let mut entry = Map::new();
        if let Some(ref url) = s.url {
            entry.insert("serverUrl".to_string(), Value::String(url.clone()));
        } else if !s.command.is_empty() {
            entry.insert("command".to_string(), Value::String(s.command.clone()));
            entry.insert("args".to_string(), json!(s.args));
            if !s.env.is_empty() {
                entry.insert("env".to_string(), json!(s.env));
            }
        } else {
            continue;
        }
        servers_map.insert(s.id.clone(), Value::Object(entry));
    }
    root_doc.insert("mcpServers".to_string(), Value::Object(servers_map));
    if let Ok(text) = serde_json::to_string_pretty(&Value::Object(root_doc)) {
        let _ = atomic_write_string(&mcp_path, &text);
    }
}

pub fn sanitize_stale_electron_hooks() {
    let Some(home) = dirs::home_dir() else {
        return;
    };
    let grok_path = home.join(".grok/hooks/munder-hive.json");
    if let Ok(raw) = fs::read_to_string(&grok_path)
        && command_references_stale_electron(&raw)
    {
        install_grok_hooks();
    }

    let agy_path = home.join(".gemini/config/hooks.json");
    if let Ok(raw) = fs::read_to_string(&agy_path)
        && let Ok(mut doc) = serde_json::from_str::<Value>(&raw)
        && let Some(obj) = doc.as_object_mut()
        && let Some(office_hooks) = obj.get("munder-hive")
        && (command_references_stale_electron(&office_hooks.to_string())
            || ["PreInvocation", "PostInvocation", "Stop"].iter().any(|name| {
                office_hooks[*name][0]["hooks"][0]["command"].as_str()
                    .is_some_and(|command| command.contains("MD_HOOK_URL"))
            }))
    {
        obj.insert("munder-hive".to_string(), agy_hook_events_value());
        if let Ok(text) = serde_json::to_string_pretty(&doc) {
            let _ = atomic_write_string(&agy_path, &text);
        }
    }
}

#[cfg(test)]
mod tests {
    #[cfg(unix)]
    #[test]
    fn packaged_mcp_command_requires_the_exact_executable_version() {
        use std::os::unix::fs::PermissionsExt;

        let directory = std::env::temp_dir().join(format!("md-packaged-mcp-{}", uuid::Uuid::new_v4().simple()));
        let package = "@example/mcp@1.2.3";
        let alias = directory.join(package);
        std::fs::create_dir_all(alias.parent().unwrap()).unwrap();
        std::fs::write(&alias, "#!/bin/sh\nexit 0\n").unwrap();
        let args = ["-y", package, "--stdio"];
        assert!(super::packaged_mcp_command(Some(&directory), "npx", &args).is_none());
        std::fs::set_permissions(&alias, std::fs::Permissions::from_mode(0o755)).unwrap();
        assert_eq!(
            super::packaged_mcp_command(Some(&directory), "npx", &args),
            Some((alias, &args[2..])),
        );
        assert!(super::packaged_mcp_command(Some(&directory), "npx", &["-y", "@example/mcp@1.2.4"]).is_none());
        assert!(super::packaged_mcp_command(None, "npx", &args).is_none());
        assert!(super::packaged_mcp_command(Some(&directory), "docker", &args).is_none());
        std::fs::remove_dir_all(directory).unwrap();
    }

    use super::{
        install_claude_hooks_settings, install_opencode_config_content, resolve_agent_mcp_servers,
        prepared_skill_files, resolve_agent_skill_prefs, scoped_skill_home,
    };
    use serde_json::{Map, Value, json};
    use std::collections::{HashMap, HashSet};
    use std::fs;

    #[test]
    fn prepared_inventory_excludes_disabled_and_out_of_scope_skills() {
        let tmp = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "md-skill-scope").unwrap();
        let project = tmp.0.join("project");
        let other = tmp.0.join("other");
        fs::create_dir_all(&project).unwrap();
        fs::create_dir_all(&other).unwrap();
        let project = project.canonicalize().unwrap();
        let agent = tmp.0.join("agent");
        let scoped = scoped_skill_home(&agent, &project).join(".agents/skills/scope-fixture");
        fs::create_dir_all(&scoped).unwrap();
        fs::write(scoped.join("SKILL.md"), "# Scoped").unwrap();
        let inventory = |agent: &std::path::Path, workspace: &std::path::Path, disabled: HashSet<String>| {
            prepared_skill_files(agent, workspace, "opencode", &disabled, false)
        };
        assert!(inventory(&agent, &project, HashSet::new()).contains_key("scope-fixture"));
        assert!(!inventory(&agent, &other, HashSet::new()).contains_key("scope-fixture"));
        assert!(!inventory(&tmp.0.join("other-agent"), &project, HashSet::new()).contains_key("scope-fixture"));
        assert!(!inventory(&agent, &project, HashSet::from(["scope-fixture".into()])).contains_key("scope-fixture"));
    }

    #[test]
    fn resolve_agent_mcp_and_skills_wires_opencode_v2() {
        let extra_val = json!({
            "mcpDefaults": {
                "fetch": { "enabled": true },
                "time": { "enabled": false },
                "context7": { "enabled": false },
                "sequential-thinking": { "enabled": false },
                "canva": { "enabled": true }
            },
            "agentMcp": {
                "designer": {
                    "filesystem": true,
                    "brave-search": { "enabled": true }
                }
            },
            "agentCustomMcp": {
                "designer": [
                    { "name": "my-custom", "command": "node", "args": ["srv.js", "<cwd>"], "enabled": true }
                ]
            },
            "agentSkills": {
                "designer": ["skill:canvas-design", "md-hive-sync"]
            },
            "agentSkillsOff": {
                "designer": ["skill:temporal", "."]
            }
        });
        let extra: Map<String, Value> = extra_val.as_object().cloned().unwrap();
        let mut env_map = HashMap::new();
        env_map.insert("BRAVE_API_KEY".to_string(), "test-key".to_string());

        let servers = resolve_agent_mcp_servers(&extra, "designer", "/tmp/proj", &env_map);
        let ids: Vec<&str> = servers.iter().map(|s| s.id.as_str()).collect();
        assert_eq!(
            ids,
            vec!["fetch", "filesystem", "brave-search", "canva", "my-custom"]
        );
        let fs_srv = servers.iter().find(|s| s.id == "filesystem").unwrap();
        assert!(fs_srv.args.contains(&"/tmp/proj".to_string()));
        let brave_srv = servers.iter().find(|s| s.id == "brave-search").unwrap();
        assert_eq!(
            brave_srv.env.get("BRAVE_API_KEY").map(String::as_str),
            Some("test-key")
        );

        let (req, off) = resolve_agent_skill_prefs(&extra, "designer");
        assert_eq!(req, vec!["canvas-design", "md-hive-sync"]);
        assert!(off.contains("temporal"));
        assert!(!off.contains("."));

        let tmp = std::env::temp_dir().join(format!("md-boot-test-{}", uuid::Uuid::new_v4()));
        let agent_dir = tmp.join("agents/designer");
        let hive_root = tmp.join("hive");
        let scoped = scoped_skill_home(&agent_dir, &tmp.join("assigned")).join(".agents/skills");
        fs::create_dir_all(scoped.join("assigned-skill")).unwrap();
        fs::write(scoped.join("assigned-skill/SKILL.md"), "# Approved for this agent").unwrap();
        assert!(!scoped_skill_home(&agent_dir, &tmp.join("other-project")).exists());
        assert!(!scoped_skill_home(&tmp.join("agents/other"), &tmp.join("assigned")).exists());

        let allowed_dirs = vec![tmp.clone(), hive_root.clone(), agent_dir.clone()];
        let oc_raw = install_opencode_config_content(
            &agent_dir,
            &hive_root,
            Some("opencode/example-model"),
            true,
            &servers,
            &allowed_dirs,
            &off,
            false,
            Some(&scoped),
        )
        .unwrap();
        let oc_val: Value = serde_json::from_str(&oc_raw).unwrap();
        let bundled_role_skills = fs::canonicalize(
            crate::routes_catalog::resources_root().unwrap().join("role-skills"),
        )
        .unwrap();
        let private_skills = fs::canonicalize(&agent_dir).unwrap().join(".opencode/skills");
        assert_eq!(
            oc_val["skills"],
            json!([bundled_role_skills, private_skills, fs::canonicalize(scoped).unwrap()])
        );
        assert_eq!(oc_val["policies"], json!([
            { "action": "skill.use", "resource": "temporal", "effect": "deny" }
        ]));
        let god_config: Value = serde_json::from_str(&install_opencode_config_content(
            &agent_dir, &hive_root, None, true, &[], &allowed_dirs, &HashSet::new(), true, None,
        ).unwrap()).unwrap();
        assert_eq!(god_config["skills"], json!([private_skills]));
        assert_eq!(god_config["policies"], json!([
            { "action": "mcp.use", "resource": "*", "effect": "deny" }
        ]));
        assert_eq!(oc_val["model"], "opencode/example-model");
        assert_eq!(oc_val["mcp"]["servers"]["fetch"]["type"], "local");
        assert_eq!(oc_val["mcp"]["servers"]["fetch"]["disabled"], false);
        // Remote built-in MCPs (like canva) are wired when authenticated and pruned when unauthenticated (P0.1).
        let authed = HashSet::from(["canva".to_string()]);
        let merged_authed = crate::provider_bridges_opencode::merge_opencode_mcp_servers_with_auth(
            Default::default(),
            &servers,
            &authed,
        );
        assert_eq!(merged_authed["canva"]["type"], "remote");
        assert_eq!(
            merged_authed["canva"]["url"],
            "https://mcp.canva.com/mcp"
        );
        let merged_unauthed = crate::provider_bridges_opencode::merge_opencode_mcp_servers_with_auth(
            Default::default(),
            &servers,
            &HashSet::new(),
        );
        assert!(merged_unauthed.get("canva").is_none());
        assert_eq!(
            oc_val["mcp"]["servers"]["filesystem"]["command"][3],
            "/tmp/proj"
        );
        assert_eq!(
            oc_val["mcp"]["servers"]["brave-search"]["environment"]["BRAVE_API_KEY"],
            "test-key"
        );
        assert_eq!(
            oc_val["plugins"][0],
            agent_dir.join("hive-plugin").to_string_lossy().as_ref()
        );
        assert!(
            oc_val["permissions"]
                .as_array()
                .unwrap()
                .iter()
                .any(|rule| {
                    rule["action"] == "external_directory"
                        && rule["resource"] == "*"
                        && rule["effect"] == "deny"
                })
        );
        assert!(
            oc_val["permissions"]
                .as_array()
                .unwrap()
                .iter()
                .any(|rule| {
                    rule["action"] == "external_directory"
                        && rule["resource"] == format!("{}/**", tmp.display())
                        && rule["effect"] == "allow"
                })
        );

        let mut off_set = HashSet::new();
        off_set.insert("temporal".to_string());
        let claude_path = install_claude_hooks_settings(&agent_dir, &servers, &off_set).unwrap();
        let claude_val: Value =
            serde_json::from_str(&fs::read_to_string(claude_path).unwrap()).unwrap();
        assert_eq!(claude_val["mcpServers"]["fetch"]["command"], "uvx");
        assert_eq!(claude_val["permissions"]["deny"][0], "Skill(temporal)");

        let _ = fs::remove_dir_all(&tmp);
    }

    #[test]
    fn sync_skills_from_roots_mirrors_user_skills_and_honors_off() {
        let tmp = std::env::temp_dir().join(format!("md-skill-sync-{}", uuid::Uuid::new_v4()));
        let bundled = tmp.join("bundled");
        let agents_skills = tmp.join("agents-skills");
        let codex_skills = tmp.join("codex-skills");
        let dst = tmp.join("dst-skills");
        fs::create_dir_all(bundled.join("md-audit")).unwrap();
        fs::write(bundled.join("md-audit/SKILL.md"), "# audit\n").unwrap();
        fs::create_dir_all(agents_skills.join("hallmark")).unwrap();
        fs::write(agents_skills.join("hallmark/SKILL.md"), "# hallmark\n").unwrap();
        fs::create_dir_all(codex_skills.join(".system")).unwrap();
        fs::create_dir_all(codex_skills.join("playwright")).unwrap();
        fs::write(codex_skills.join("playwright/SKILL.md"), "# pw\n").unwrap();
        fs::create_dir_all(dst.join("hallmark")).unwrap();

        let mut off = HashSet::new();
        off.insert("hallmark".to_string());
        super::sync_skills_from_roots(
            &dst,
            &[bundled.clone(), agents_skills.clone(), codex_skills.clone()],
            &[],
            &[],
            &off,
        );

        assert!(dst.join("md-audit/SKILL.md").is_file());
        assert!(dst.join("playwright/SKILL.md").is_file());
        assert_eq!(
            fs::read_to_string(dst.join("md-audit/SKILL.md")).unwrap(),
            "# audit\n"
        );
        fs::write(bundled.join("md-audit/SKILL.md"), "# audit updated\n").unwrap();
        super::sync_skills_from_roots(
            &dst,
            &[bundled, agents_skills, codex_skills],
            &[],
            &[],
            &off,
        );
        assert_eq!(
            fs::read_to_string(dst.join("md-audit/SKILL.md")).unwrap(),
            "# audit\n",
            "image updates must not overwrite an installed skill automatically"
        );
        assert!(!dst.join(".system").exists());
        assert!(
            !dst.join("hallmark").exists(),
            "disabled skill should be removed"
        );
        let _ = fs::remove_dir_all(&tmp);
    }

    #[test]
    fn antigravity_skill_discovery_keeps_exclusions_private() {
        let tmp = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "agy-skills").unwrap();
        let bundled = tmp.0.join("bundled");
        for name in ["customer-research", "signup"] {
            fs::create_dir_all(bundled.join(name)).unwrap();
            fs::write(bundled.join(name).join("SKILL.md"), "# Bundled").unwrap();
        }
        let worker = tmp.0.join("worker");
        let private = worker.join(".agents/skills/customer-research");
        fs::create_dir_all(&private).unwrap();
        fs::write(private.join("SKILL.md"), "# Pinned revision").unwrap();
        let mut args = vec!["--add-dir=/existing-workspace".to_string()];
        let disabled = HashSet::from(["signup".to_string()]);
        for _ in 0..2 {
            md_providers::configure_antigravity_skill_workspace(
                &worker,
                private.parent().unwrap(),
                Some(&bundled),
                None,
                &disabled,
                &mut args,
                |source, destination| crate::routes_catalog_capabilities::skill_revision(source, Some(destination)).map(|_| ()),
            )
            .unwrap();
        }
        let workspace = fs::canonicalize(worker.join("agy-skill-workspace")).unwrap();
        assert_eq!(
            args,
            [
                "--add-dir=/existing-workspace".to_string(),
                format!("--add-dir={}", workspace.display()),
            ]
        );
        let manifest: Value =
            serde_json::from_slice(&fs::read(workspace.join(".agents/skills.json")).unwrap())
                .unwrap();
        assert_eq!(manifest["exclude"], json!(["signup"]));
        let visible = workspace.join(".agents/skills");
        assert_eq!(fs::read_to_string(visible.join("customer-research/SKILL.md")).unwrap(), "# Pinned revision");
        assert!(!visible.join("signup").exists());

        let other = tmp.0.join("other-worker");
        md_providers::configure_antigravity_skill_workspace(
            &other,
            &other.join(".agents/skills"),
            Some(&bundled),
            None,
            &HashSet::new(),
            &mut Vec::new(),
            |source, destination| crate::routes_catalog_capabilities::skill_revision(source, Some(destination)).map(|_| ()),
        )
        .unwrap();
        let other_manifest: Value = serde_json::from_slice(
            &fs::read(other.join("agy-skill-workspace/.agents/skills.json")).unwrap(),
        )
        .unwrap();
        assert_eq!(other_manifest["exclude"], json!([]));
        assert_eq!(fs::read_to_string(other.join("agy-skill-workspace/.agents/skills/signup/SKILL.md")).unwrap(), "# Bundled");
    }

    #[test]
    fn antigravity_workspace_config_writes_server_url_and_hooks() {
        let tmp = std::env::temp_dir().join(format!("md-agy-cfg-{}", uuid::Uuid::new_v4()));
        let agents_dir = tmp.join(".agents");
        fs::create_dir_all(&agents_dir).unwrap();
        fs::write(
            agents_dir.join("mcp_config.json"),
            r#"{"mcpServers":{"existing":{"command":"echo"}}}"#,
        )
        .unwrap();

        let servers = vec![
            super::ResolvedMcpServer {
                id: "figma".to_string(),
                command: String::new(),
                args: Vec::new(),
                url: Some("https://mcp.figma.com/mcp".to_string()),
                env: std::collections::BTreeMap::new(),
            },
            super::ResolvedMcpServer {
                id: "fetch".to_string(),
                command: "uvx".to_string(),
                args: vec!["mcp-server-fetch@2026.10.10".to_string()],
                url: None,
                env: std::collections::BTreeMap::new(),
            },
        ];

        super::install_antigravity_workspace_config(&tmp, &servers);

        let mcp_doc: Value =
            serde_json::from_str(&fs::read_to_string(agents_dir.join("mcp_config.json")).unwrap())
                .unwrap();
        assert_eq!(mcp_doc["mcpServers"]["existing"]["command"], "echo");
        assert_eq!(
            mcp_doc["mcpServers"]["figma"]["serverUrl"],
            "https://mcp.figma.com/mcp"
        );
        assert_eq!(mcp_doc["mcpServers"]["fetch"]["command"], "uvx");

        let hooks_doc: Value =
            serde_json::from_str(&fs::read_to_string(agents_dir.join("hooks.json")).unwrap())
                .unwrap();
        let events = &hooks_doc["munder-hive"];
        assert!(events["PreToolUse"][0]["hooks"][0]["command"].is_string());
        assert!(events["PostToolUse"][0]["hooks"][0]["command"].is_string());
        for name in ["PreInvocation", "PostInvocation", "Stop"] {
            let handler = &events[name][0];
            assert!(handler["command"].is_string(), "{name}");
            assert!(handler.get("hooks").is_none(), "{name}");
        }
        let _ = fs::remove_dir_all(&tmp);
    }
}
