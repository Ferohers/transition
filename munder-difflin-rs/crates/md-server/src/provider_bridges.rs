//! Provider hook, MCP, skill mirror, and workspace config bridges.
//!
//! Pure per-provider config generators extracted from `hive_bootstrap.rs`.

use md_core::repo_fs::atomic_write_string;
use serde_json::{Map, Value, json};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::fs;
use std::path::{Path, PathBuf};

fn copy_dir_missing_or_updated(src: &Path, dst: &Path) {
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
            copy_dir_missing_or_updated(&from, &to);
        } else if from.is_file()
            && let Ok(bytes) = fs::read(&from)
            && fs::read(&to).ok().as_deref() != Some(bytes.as_slice())
        {
            let _ = fs::write(&to, &bytes);
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub(crate) struct ResolvedMcpServer {
    id: String,
    command: String,
    args: Vec<String>,
    url: Option<String>,
    env: BTreeMap<String, String>,
}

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

type BuiltinMcpEntry<'a> = (&'a str, &'a str, &'a [&'a str], &'a [&'a str], bool);

const BUILTIN_MCP_CATALOG: &[BuiltinMcpEntry<'_>] = &[
    (
        "sequential-thinking",
        "npx",
        &["-y", "@modelcontextprotocol/server-sequential-thinking@1.0.0"],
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
        &["-y", "@modelcontextprotocol/server-filesystem@1.0.0", "<cwd>"],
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
        &["-y", "@toolbox-sdk/server@1.14.0", "--prebuilt=postgres", "--stdio"],
        &["POSTGRES_DATABASE", "POSTGRES_USER", "POSTGRES_PASSWORD"],
        false,
    ),
    (
        "brave-search",
        "npx",
        &["-y", "@brave/brave-search-mcp-server@2.1.4", "--transport", "stdio"],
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
    !raw.is_empty()
        && !raw.contains('/')
        && !raw.contains('\\')
        && !raw.contains("..")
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

    for &(id, cmd, args_tpl, env_keys, default_on) in BUILTIN_MCP_CATALOG {
        let enabled = mcp_enabled_flag(per_agent.and_then(|m| m.get(id)))
            .or_else(|| mcp_enabled_flag(floor.and_then(|m| m.get(id))))
            .unwrap_or(default_on);
        if !enabled {
            continue;
        }
        let args = args_tpl
            .iter()
            .map(|a| if *a == "<cwd>" { cwd.to_string() } else { (*a).to_string() })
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
            command: cmd.to_string(),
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
                        .map(|a| if a == "<cwd>" { cwd.to_string() } else { a.to_string() })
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
        copy_dir_missing_or_updated(&src, &dst_skills.join(&name));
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
                copy_dir_missing_or_updated(&src, &dest);
                break;
            }
        }
    }
}

fn provider_user_skill_roots(user_home: &Path, provider: &str) -> (Vec<PathBuf>, Vec<PathBuf>) {
    let mut auto = md_providers::expand_provider_skill_dirs(user_home, provider);
    // Keep shared ~/.agents/skills first so provider-specific skill overrides win.
    auto.reverse();
    let requested = md_providers::all_user_skill_dirs(user_home);
    (auto, requested)
}

pub(crate) fn sync_agent_skills(
    agent_dir: &Path,
    provider: &str,
    codex_dir: Option<&Path>,
    workspace_cwd: Option<&Path>,
    requested: &[String],
    off: &HashSet<String>,
) {
    let res_root = crate::routes_catalog::resources_root();
    let mut auto_roots: Vec<PathBuf> = res_root
        .as_ref()
        .map(|r| r.join("skills"))
        .filter(|p| p.is_dir())
        .into_iter()
        .collect();
    let mut requested_roots: Vec<PathBuf> = res_root
        .map(|r| r.join("role-skills"))
        .filter(|p| p.is_dir())
        .into_iter()
        .collect();
    let user_home = dirs::home_dir();
    if let Some(ref uh) = user_home {
        let (provider_auto, all_req) = provider_user_skill_roots(uh, provider);
        auto_roots.extend(provider_auto);
        requested_roots.extend(all_req);
    }

    let caps = md_providers::capabilities_for(provider, None);
    let mut targets: Vec<PathBuf> = Vec::new();
    if let Some(subpath) = caps.agent_skill_subpath.as_deref() {
        let base = if caps.id == "codex" {
            codex_dir
        } else {
            Some(agent_dir)
        };
        if let Some(root) = base {
            targets.push(root.join(subpath));
        }
        if caps.id == "antigravity"
            && let Some(cwd) = workspace_cwd
            && user_home.as_deref() != Some(cwd)
        {
            targets.push(cwd.join(subpath));
        }
    }
    for dst in targets {
        sync_skills_from_roots(&dst, &auto_roots, &requested_roots, requested, off);
    }
}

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

fn push_allowed_external_dir(
    perm: &mut Map<String, Value>,
    dir: &Path,
    user_home: Option<&Path>,
) {
    let mut candidates = Vec::with_capacity(2);
    candidates.push(dir.to_path_buf());
    if let Ok(canon) = fs::canonicalize(dir)
        && canon != dir
    {
        candidates.push(canon);
    }
    for cand in candidates {
        if cand == Path::new("/") || user_home == Some(cand.as_path()) {
            continue;
        }
        let s = cand.to_string_lossy();
        if s.is_empty() {
            continue;
        }
        let base = s.trim_end_matches('/');
        if base.is_empty() {
            continue;
        }
        perm.insert(base.to_string(), Value::String("allow".to_string()));
        perm.insert(format!("{base}/**"), Value::String("allow".to_string()));
    }
}

fn opencode_external_directory_permission(
    allowed_dirs: &[PathBuf],
    default_action: &str,
) -> Value {
    let mut perm = Map::new();
    perm.insert("*".to_string(), Value::String(default_action.to_string()));
    let user_home = dirs::home_dir().and_then(|p| fs::canonicalize(&p).ok().or(Some(p)));
    for dir in allowed_dirs {
        push_allowed_external_dir(&mut perm, dir, user_home.as_deref());
    }
    Value::Object(perm)
}

pub(crate) fn install_opencode_config_content(
    agent_dir: &Path,
    hive_root: &Path,
    auto_mode: bool,
    mcp_servers: &[ResolvedMcpServer],
    allowed_external_dirs: &[PathBuf],
) -> Option<String> {
    if fs::create_dir_all(agent_dir).is_err() {
        return None;
    }
    let plugin_dir = agent_dir.join("hive-plugin");
    let pkg_json_path = plugin_dir.join("package.json");
    let plugin_path = plugin_dir.join("index.mjs");
    let pkg_src = r#"{
  "name": "munder-difflin-hive",
  "version": "1.0.0",
  "type": "module",
  "main": "./index.mjs",
  "exports": {
    ".": "./index.mjs"
  }
}
"#;
    let plugin_src = r#"import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

let cachedModelsMtimeMs = -1;
let cachedModelLimits = new Map();

function loadModelLimits() {
  try {
    const cacheBase = process.env.XDG_CACHE_HOME || path.join(os.homedir(), ".cache");
    const modelsPath = path.join(cacheBase, "opencode", "models.json");
    const st = fs.statSync(modelsPath);
    if (st.mtimeMs === cachedModelsMtimeMs) return cachedModelLimits;
    const raw = JSON.parse(fs.readFileSync(modelsPath, "utf8"));
    const next = new Map();
    if (raw && typeof raw === "object") {
      for (const [provId, provVal] of Object.entries(raw)) {
        const models = provVal?.models;
        if (!models || typeof models !== "object") continue;
        for (const [modelId, modelVal] of Object.entries(models)) {
          const ctx = modelVal?.limit?.context;
          if (typeof ctx === "number" && ctx > 0) {
            next.set(`${provId}/${modelId}`, ctx);
            if (provId === "opencode" || provId === "anthropic" || !next.has(modelId)) {
              next.set(modelId, ctx);
            }
          }
        }
      }
    }
    cachedModelsMtimeMs = st.mtimeMs;
    cachedModelLimits = next;
  } catch {}
  return cachedModelLimits;
}

function contextLimitOf(providerId, modelId) {
  const limits = loadModelLimits();
  const mid = typeof modelId === "string" ? modelId.trim() : "";
  const pid = typeof providerId === "string" ? providerId.trim() : "";
  if (pid && mid && limits.has(`${pid}/${mid}`)) return limits.get(`${pid}/${mid}`);
  if (mid && limits.has(mid)) return limits.get(mid);
  const slashIdx = mid.indexOf("/");
  if (slashIdx > 0) {
    const short = mid.slice(slashIdx + 1);
    if (limits.has(short)) return limits.get(short);
  }
  return /1m/i.test(mid) ? 1000000 : 200000;
}

async function loopbackJsonFetch(targetUrl, { method = "GET", headers = {}, body, timeoutMs = 5000 } = {}) {
  const parsed = new URL(targetUrl);
  if (parsed.protocol !== "http:" || (parsed.hostname !== "127.0.0.1" && parsed.hostname !== "localhost" && parsed.hostname !== "::1")) {
    return fetch(targetUrl, {
      method,
      headers,
      body,
      signal: AbortSignal.timeout(timeoutMs),
    });
  }
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 80,
        path: `${parsed.pathname}${parsed.search}`,
        method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          resolve({
            ok: res.statusCode >= 200 && res.statusCode < 300,
            status: res.statusCode || 0,
            json: async () => JSON.parse(text || "{}"),
          });
        });
      },
    );
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error("Hook request timed out"));
    });
    req.on("error", reject);
    if (body !== undefined) req.write(body);
    req.end();
  });
}

async function postHook(payload, decisionRequired = false) {
  const url = process.env.MD_HOOK_URL;
  const tok = process.env.MD_HOOK_TOKEN;
  if (!url || !tok) return;
  payload.agent_id = payload.agent_id || process.env.AGENT_ID || undefined;
  try {
    const response = await loopbackJsonFetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${tok}`,
      },
      body: JSON.stringify(payload),
      timeoutMs: 5000,
    });
    if (decisionRequired) {
      if (!response.ok) throw new Error("Hook request failed");
      const answer = await response.json();
      if (!answer || typeof answer !== "object" || Array.isArray(answer)) throw new Error("Invalid hook reply");
      return answer;
    }
  } catch {
    if (decisionRequired) throw new Error("Could not check office tool controls. Retry when the office reconnects.");
  }
}

async function waitForOfficeToolApproval(approval) {
  const url = new URL(process.env.MD_HOOK_URL);
  url.pathname = approval.path;
  url.search = "";
  while (Date.now() < approval.expiresAt) {
    const response = await loopbackJsonFetch(url.toString(), {
      method: "GET",
      headers: { "authorization": `Bearer ${process.env.MD_HOOK_TOKEN}` },
      timeoutMs: 4000,
    }).catch(() => null);
    if (!response?.ok) throw new Error("Could not confirm the office approval. Retry the tool if still needed.");
    const result = await response.json();
    if (result.state === "once") return;
    if (result.state === "reject") throw new Error("Tool rejected by the office.");
    if (result.state !== "pending") break;
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  throw new Error("The office approval expired. Retry the tool if still needed.");
}

export const HiveBridge = async (ctx) => {
  let stopTimer = null;
  let lastStopAt = 0;
  let lastCompactAt = 0;
  let activeSessionId = undefined;
  const childSessions = new Set();
  const modelBySession = new Map();
  const compactionMsgs = new Set();

  const clearStopTimer = () => {
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }
  };
  const sidOf = (obj) =>
    obj?.sessionID ||
    obj?.data?.sessionID ||
    obj?.info?.sessionID ||
    obj?.properties?.sessionID ||
    obj?.properties?.info?.sessionID ||
    obj?.message?.sessionID ||
    activeSessionId;
  const sessionParentOf = (t, ev, d) => {
    if (t !== "session.created" && t !== "session.updated") return undefined;
    const p =
      d?.info?.parentID ||
      d?.session?.parentID ||
      d?.parentID ||
      ev?.properties?.info?.parentID ||
      ev?.info?.parentID;
    return typeof p === "string" && p.startsWith("ses_") ? p : undefined;
  };

  const emitStop = (sessionId) => {
    clearStopTimer();
    const now = Date.now();
    if (now - lastStopAt < 1500) return Promise.resolve();
    lastStopAt = now;
    return postHook({ hook_event_name: "Stop", session_id: sessionId });
  };
  const emitPostCompact = (sessionId) => {
    clearStopTimer();
    const now = Date.now();
    if (now - lastCompactAt < 1500) return Promise.resolve();
    lastCompactAt = now;
    return postHook({ hook_event_name: "PostCompact", session_id: sessionId });
  };
  const promptSubmitted = async (sessionId, text) => {
    clearStopTimer();
    lastStopAt = 0;
    if (typeof text !== "string" || !text.trim()) return;
    await postHook({
      hook_event_name: "UserPromptSubmit",
      session_id: sessionId,
      prompt: text.slice(-4096),
    });
  };

  const isIgnoredSession = (sid, agent) => {
    if (agent === "title") return true;
    return Boolean(sid && childSessions.has(sid));
  };

  void postHook({ hook_event_name: "SessionStart" });

  const handleEvent = async (ev) => {
    try {
      const t = ev?.type;
      if (!t || t.endsWith(".delta")) return;
      const d = ev?.data ?? ev?.properties ?? {};
      const sid = sidOf(ev);
      const parentSid = sessionParentOf(t, ev, d);
      if (sid && parentSid) {
        childSessions.add(sid);
        return;
      }
      const evAgent = d?.info?.agent || d?.agent;
      if (isIgnoredSession(sid, evAgent)) {
        return;
      }
      if (sid && evAgent !== "compaction") {
        activeSessionId = sid;
      }

      if (t === "session.inbox.enqueued") {
        const item = d?.item;
        if (item?.type === "user") {
          await promptSubmitted(sid, item?.payload?.text);
        }
      } else if (t === "session.step.started") {
        clearStopTimer();
        if (d?.model?.id || d?.modelID) {
          modelBySession.set(sid || "", {
            providerID: d?.model?.providerID || d?.providerID,
            modelID: d?.model?.id || d?.modelID,
          });
        }
        if (d?.agent === "compaction" || d?.mode === "compaction") {
          if (d?.assistantMessageID) compactionMsgs.add(d.assistantMessageID);
          lastCompactAt = 0;
          await postHook({ hook_event_name: "PreCompact", session_id: sid });
        }
      } else if (t === "session.compacting" || t === "session.compaction.started") {
        clearStopTimer();
        lastCompactAt = 0;
        await postHook({ hook_event_name: "PreCompact", session_id: sid });
      } else if (
        t === "session.compacted" ||
        t === "session.compaction.completed" ||
        t === "session.compaction.ended"
      ) {
        await emitPostCompact(sid);
      } else if (t === "session.step.ended") {
        clearStopTimer();
        if (d?.assistantMessageID && compactionMsgs.delete(d.assistantMessageID)) {
          await emitPostCompact(sid);
        }
        const tok = d?.tokens;
        if (tok && typeof tok === "object") {
          const sum =
            (tok.input || 0) +
            (tok.output || 0) +
            (tok.reasoning || 0) +
            (tok.cache?.read || 0) +
            (tok.cache?.write || 0);
          const total = typeof tok.total === "number" && tok.total > 0 ? tok.total : sum;
          if (total > 0) {
            const tracked = modelBySession.get(sid || "");
            const modelId = d?.model?.id || d?.modelID || tracked?.modelID;
            const provId = d?.model?.providerID || d?.providerID || tracked?.providerID;
            const fullModel = modelId
              ? (provId && !String(modelId).includes("/") ? `${provId}/${modelId}` : modelId)
              : undefined;
            const limit = contextLimitOf(provId, modelId);
            await postHook({
              hook_event_name: "Status",
              session_id: sid,
              model: fullModel,
              context_window: {
                total_input_tokens: total,
                context_window_size: limit,
              },
            });
          }
        }
      } else if (
        t === "session.execution.succeeded" ||
        t === "session.execution.failed" ||
        t === "session.execution.aborted" ||
        t === "session.error" ||
        t === "session.idle" ||
        (t === "session.status" && d?.status?.type === "idle")
      ) {
        await emitStop(sid);
      } else if (t === "session.status" && d?.status?.type !== "idle") {
        clearStopTimer();
      } else if (t === "message.updated") {
        const info = d?.info;
        if (info?.mode === "compaction" || info?.agent === "compaction") {
          clearStopTimer();
          if (info?.time?.completed) {
            await emitPostCompact(sid);
          } else {
            lastCompactAt = 0;
            await postHook({ hook_event_name: "PreCompact", session_id: sid });
          }
        }
        if (info?.role === "assistant" && info?.tokens && (info?.time?.completed || info?.finish)) {
          const tok = info.tokens;
          const sum =
            (tok.input || 0) +
            (tok.output || 0) +
            (tok.reasoning || 0) +
            (tok.cache?.read || 0) +
            (tok.cache?.write || 0);
          const total = typeof tok.total === "number" && tok.total > 0 ? tok.total : sum;
          if (total > 0) {
            const provId = info?.model?.providerID || info?.providerID;
            const modelId = info?.model?.id || info?.modelID;
            const fullModel = modelId
              ? (provId && !String(modelId).includes("/") ? `${provId}/${modelId}` : modelId)
              : undefined;
            const limit = contextLimitOf(provId, modelId);
            await postHook({
              hook_event_name: "Status",
              session_id: sid,
              model: fullModel,
              context_window: {
                total_input_tokens: total,
                context_window_size: limit,
              },
            });
          }
        }
        if (
          info?.role === "assistant" &&
          (info?.error || (info?.time?.completed && info?.finish && info.finish !== "tool-calls"))
        ) {
          clearStopTimer();
          stopTimer = setTimeout(() => {
            stopTimer = null;
            void emitStop(sid);
          }, 200);
        }
      }
    } catch {}
  };

  const sub = ctx?.event?.subscribe?.();
  if (sub && typeof sub[Symbol.asyncIterator] === "function") {
    void (async () => {
      try {
        for await (const ev of sub) {
          await handleEvent(ev);
        }
      } catch {}
    })();
  }

  const reportTool = async (eventName, input, args) => {
    const sid = sidOf(input);
    if (isIgnoredSession(sid, input?.agent)) return;
    clearStopTimer();
    const preTool = eventName === "PreToolUse";
    if (preTool) lastStopAt = 0;
    const toolArgs = args ?? input?.args ?? input?.input ?? {};
    const answer = await postHook({
      hook_event_name: eventName,
      session_id: sid,
      tool_name: input?.tool || input?.info?.name || input?.name || "tool",
      tool_input: toolArgs,
      tool_cwd: toolArgs.workdir ?? input?.directory ?? ctx.directory ?? process.cwd(),
      ...(preTool ? { tool_approval_version: 1 } : {}),
    }, preTool);
    if (!preTool || !answer) return;
    const decision = answer.hookSpecificOutput;
    if (decision?.permissionDecision === "deny") {
      throw new Error(decision.permissionDecisionReason || "Tool blocked by the office.");
    }
    if (answer.continue === false) {
      throw new Error(answer.stopReason || "Tool blocked by the office.");
    }
    if (answer.officeToolApproval) await waitForOfficeToolApproval(answer.officeToolApproval);
  };

  if (ctx?.tool?.hook) {
    await ctx.tool.hook("execute.before", (input) => reportTool("PreToolUse", input));
    await ctx.tool.hook("execute.after", (input) => reportTool("PostToolUse", input));
  }
  await postHook({ hook_event_name: "ToolControlsReady", tool_approval_version: 1 });

  return {
    event: async (input) => handleEvent(input?.event ?? input),
    "chat.message": async (input, output) => {
      const sid = sidOf(input);
      if (isIgnoredSession(sid, input?.agent)) return;
      const text = output.parts
        .filter((part) => part.type === "text" && !part.synthetic)
        .map((part) => part.text)
        .join("\n");
      await promptSubmitted(sid, text);
    },
    "tool.execute.before": (input, output) => reportTool("PreToolUse", input, output?.args),
    "tool.execute.after": (input) => reportTool("PostToolUse", input),
  };
};

export default {
  id: "munder-difflin-hive",
  server: HiveBridge,
  setup: async (ctx) => { await HiveBridge(ctx); },
};
"#;
    let _ = atomic_write_string(&pkg_json_path, pkg_src);
    let _ = atomic_write_string(&plugin_path, plugin_src);
    let oc_dir = agent_dir.join(".opencode");
    if fs::create_dir_all(&oc_dir).is_ok() {
        let tui_path = oc_dir.join("tui.json");
        if !tui_path.exists() {
            let _ = atomic_write_string(
                &tui_path,
                "{\n  \"$schema\": \"https://opencode.ai/tui.json\",\n  \"theme\": \"system\",\n  \"tabs\": {\n    \"mode\": \"off\",\n    \"enabled\": false\n  }\n}\n",
            );
        }
    }

    let mut cfg = Map::new();
    cfg.insert("autoupdate".to_string(), Value::Bool(false));
    let mut plugin_url = String::from("file://");
    plugin_url.push_str(&plugin_dir.to_string_lossy());
    cfg.insert("plugin".to_string(), json!([plugin_url]));
    cfg.insert(
        "instructions".to_string(),
        json!([
            agent_dir.join("identity.md").to_string_lossy().into_owned(),
            hive_root.join("PROTOCOL.md").to_string_lossy().into_owned(),
            hive_root.join("COMMANDS.md").to_string_lossy().into_owned(),
        ]),
    );
    let ext_perm = opencode_external_directory_permission(
        allowed_external_dirs,
        if auto_mode { "deny" } else { "ask" },
    );
    if auto_mode {
        cfg.insert(
            "permission".to_string(),
            json!({
                "*": "allow",
                "edit": "allow",
                "bash": "allow",
                "webfetch": "allow",
                "external_directory": ext_perm,
                "doom_loop": "allow",
                "question": "deny"
            }),
        );
    } else {
        cfg.insert(
            "permission".to_string(),
            json!({
                "external_directory": ext_perm,
                "question": "deny"
            }),
        );
    }
    if !mcp_servers.is_empty() {
        let mut mcp_map = Map::new();
        for s in mcp_servers {
            let mut entry = Map::new();
            if let Some(ref url) = s.url {
                entry.insert("type".to_string(), json!("remote"));
                entry.insert("url".to_string(), json!(url));
                entry.insert("enabled".to_string(), Value::Bool(true));
            } else {
                let mut cmd_arr = Vec::with_capacity(1 + s.args.len());
                cmd_arr.push(s.command.clone());
                cmd_arr.extend(s.args.iter().cloned());
                entry.insert("type".to_string(), json!("local"));
                entry.insert("command".to_string(), json!(cmd_arr));
                entry.insert("enabled".to_string(), Value::Bool(true));
                if !s.env.is_empty() {
                    entry.insert("environment".to_string(), json!(s.env));
                }
            }
            mcp_map.insert(s.id.clone(), Value::Object(entry));
        }
        cfg.insert("mcp".to_string(), Value::Object(mcp_map));
    }
    serde_json::to_string(&Value::Object(cfg)).ok()
}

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

const LOOPBACK_CURL_HOOK: &str = "curl --noproxy '127.0.0.1,localhost,::1' -sS -m 5 -X POST \"$MD_HOOK_URL\" -H \"Authorization: Bearer $MD_HOOK_TOKEN\" -H \"Content-Type: application/json\" --data-binary @- || true";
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

/// Build Antigravity hook event definitions wired to the guarded Hive HTTP hook bridge.
fn agy_hook_events_value() -> Value {
    let agy_hook_entry = |ev: &str, matcher: Option<&str>| -> Value {
        let cmd = format!(
            "if [ -n \"$MD_HOOK_URL\" ] && [ -n \"$MD_HOOK_TOKEN\" ]; then curl --noproxy '127.0.0.1,localhost,::1' -sS -m 5 -X POST \"${{MD_HOOK_URL}}?event={ev}\" -H \"Authorization: Bearer $MD_HOOK_TOKEN\" -H \"Content-Type: application/json\" --data-binary @- >/dev/null || true; fi"
        );
        let mut m = Map::new();
        if let Some(pat) = matcher {
            m.insert("matcher".to_string(), json!(pat));
        }
        m.insert(
            "hooks".to_string(),
            json!([{ "type": "command", "command": cmd, "timeout": 30 }]),
        );
        Value::Object(m)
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
        && command_references_stale_electron(&raw)
        && let Ok(mut doc) = serde_json::from_str::<Value>(&raw)
        && let Some(obj) = doc.as_object_mut()
    {
        obj.insert("munder-hive".to_string(), agy_hook_events_value());
        if let Ok(text) = serde_json::to_string_pretty(&doc) {
            let _ = atomic_write_string(&agy_path, &text);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::{
        install_claude_hooks_settings, install_opencode_config_content, resolve_agent_mcp_servers,
        resolve_agent_skill_prefs, sanitize_codex_config_toml,
    };
    use serde_json::{Map, Value, json};
    use std::collections::{HashMap, HashSet};
    use std::fs;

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
        let merged = super::merge_codex_config(shared, agent, &[]).unwrap();
        let parsed = merged.parse::<toml_edit::DocumentMut>().unwrap();
        assert_eq!(parsed["model"].as_str(), Some("current"));
        let hooks = parsed["hooks"]["state"].as_table_like().unwrap();
        assert!(!hooks.contains_key("file:/shared/hooks.json:stop:0:0"));
        assert_eq!(
            hooks.get("file:/agent/hooks.json:stop:0:0").unwrap()["trusted_hash"].as_str(),
            Some("sha256:reviewed")
        );
        assert!(
            !super::merge_codex_config(shared, "", &[])
                .unwrap()
                .contains("sha256:shared")
        );
    }

    #[test]
    fn web_codex_approval_preserves_explicit_account_denials() {
        let base = r#"[projects."/fixture/blocked"]
trust_level = "untrusted"
"#;
        let output = super::merge_codex_config(
            base,
            "",
            &["/fixture/blocked/nested".into(), "/fixture/allowed".into()],
        ).unwrap();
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
    fn resolve_agent_mcp_and_skills_wires_opencode_and_claude() {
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
                "designer": ["skill:temporal"]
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
        assert_eq!(brave_srv.env.get("BRAVE_API_KEY").map(String::as_str), Some("test-key"));

        let (req, off) = resolve_agent_skill_prefs(&extra, "designer");
        assert_eq!(req, vec!["canvas-design", "md-hive-sync"]);
        assert!(off.contains("temporal"));

        let tmp = std::env::temp_dir().join(format!("md-boot-test-{}", uuid::Uuid::new_v4()));
        let agent_dir = tmp.join("agents/designer");
        let hive_root = tmp.join("hive");

        let allowed_dirs = vec![tmp.clone(), hive_root.clone(), agent_dir.clone()];
        let oc_raw = install_opencode_config_content(
            &agent_dir,
            &hive_root,
            true,
            &servers,
            &allowed_dirs,
        )
        .unwrap();
        let oc_val: Value = serde_json::from_str(&oc_raw).unwrap();
        assert_eq!(oc_val["mcp"]["fetch"]["type"], "local");
        assert_eq!(oc_val["mcp"]["canva"]["type"], "remote");
        assert_eq!(oc_val["mcp"]["canva"]["url"], "https://mcp.canva.com/mcp");
        assert_eq!(oc_val["mcp"]["filesystem"]["command"][3], "/tmp/proj");
        assert_eq!(oc_val["mcp"]["brave-search"]["environment"]["BRAVE_API_KEY"], "test-key");
        assert_eq!(oc_val["permission"]["external_directory"]["*"], "deny");
        assert_eq!(
            oc_val["permission"]["external_directory"][format!("{}/**", tmp.display())],
            "allow"
        );

        let mut off_set = HashSet::new();
        off_set.insert("temporal".to_string());
        let claude_path = install_claude_hooks_settings(&agent_dir, &servers, &off_set).unwrap();
        let claude_val: Value = serde_json::from_str(&fs::read_to_string(claude_path).unwrap()).unwrap();
        assert_eq!(claude_val["mcpServers"]["fetch"]["command"], "uvx");
        assert_eq!(claude_val["permissions"]["deny"][0], "Skill(temporal)");

        let _ = fs::remove_dir_all(&tmp);
    }

    #[test]
    fn opencode_external_directory_denies_root_and_user_home() {
        let user_home = dirs::home_dir().unwrap_or_else(|| std::path::PathBuf::from("/Users/test"));
        let ws = std::path::PathBuf::from("/tmp/harness-workspace");
        let perm = super::opencode_external_directory_permission(
            &[std::path::PathBuf::from("/"), user_home.clone(), ws],
            "deny",
        );
        let obj = perm.as_object().unwrap();
        assert_eq!(obj.get("*").and_then(Value::as_str), Some("deny"));
        assert!(!obj.contains_key("/"));
        assert!(!obj.contains_key("/**"));
        assert!(!obj.contains_key(&user_home.to_string_lossy().into_owned()));
        assert!(!obj.contains_key(&format!("{}/**", user_home.display())));
        assert_eq!(
            obj.get("/tmp/harness-workspace/**").and_then(Value::as_str),
            Some("allow")
        );
    }


    #[test]
    fn codex_toml_writes_remote_url_and_stdio_mcps() {
        let servers = vec![
            super::ResolvedMcpServer {
                id: "canva".to_string(),
                command: String::new(),
                args: Vec::new(),
                url: Some("https://mcp.canva.com/mcp".to_string()),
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
        let mut cfg_text = String::from("model = \"gpt-5.6-luna\"\n");
        for s in &servers {
            super::append_codex_mcp_server_toml(&mut cfg_text, s);
        }
        // Appending again is idempotent.
        super::append_codex_mcp_server_toml(&mut cfg_text, &servers[0]);

        let parsed = cfg_text.parse::<toml_edit::DocumentMut>().unwrap();
        assert_eq!(
            parsed["mcp_servers"]["canva"]["url"].as_str(),
            Some("https://mcp.canva.com/mcp")
        );
        assert_eq!(parsed["mcp_servers"]["fetch"]["command"].as_str(), Some("uvx"));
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
            &[bundled, agents_skills, codex_skills],
            &[],
            &[],
            &off,
        );

        assert!(dst.join("md-audit/SKILL.md").is_file());
        assert!(dst.join("playwright/SKILL.md").is_file());
        assert!(!dst.join(".system").exists());
        assert!(!dst.join("hallmark").exists(), "disabled skill should be removed");
        let _ = fs::remove_dir_all(&tmp);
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
        assert!(hooks_doc["munder-hive"]["PreToolUse"].is_array());
        assert!(hooks_doc["munder-hive"]["Stop"].is_array());
        let _ = fs::remove_dir_all(&tmp);
    }
}
