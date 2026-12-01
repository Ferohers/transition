//! Hive filesystem bootstrap: writes `COMMANDS.md`, refreshes `fleet.json`,
//! initializes per-agent inbox/outbox/spawn-requests/memory directories, and
//! injects provider env vars, hooks, sandbox roots, and initial `seedPrompt`.

use crate::state::AppState;
use md_core::config::expand_tilde;
use md_core::repo_fs::is_safe_id;
use md_pty::manager::SpawnOptions;
use serde_json::{Map, Value, json};
use std::collections::{BTreeMap, HashMap, HashSet};
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;

fn opencode_ui_flag(help: &str) -> Option<&'static str> {
    ["--mini", "--standalone"].into_iter().find(|flag| {
        help.lines()
            .any(|line| line.split_ascii_whitespace().next() == Some(*flag))
    })
}

pub(crate) async fn detect_opencode_ui_flag() -> Option<&'static str> {
    let binary = md_pty::manager::resolve_command("opencode")?;
    let mut command = tokio::process::Command::new(binary);
    command.arg("--help").kill_on_drop(true);
    // A cold OpenCode startup can take more than two seconds in the Linux image.
    let output = tokio::time::timeout(Duration::from_secs(6), command.output())
        .await
        .ok()?
        .ok()?;
    if !output.status.success() {
        return None;
    }
    opencode_ui_flag(&String::from_utf8_lossy(&output.stdout))
        .or_else(|| opencode_ui_flag(&String::from_utf8_lossy(&output.stderr)))
}

pub(crate) use md_core::repo_fs::atomic_write_string;

pub fn write_commands_md(hive_root: &Path) {
    let root_str = hive_root.to_string_lossy();
    let projects_hint = hive_root.join("projects").to_string_lossy().into_owned();
    let platform = md_core::host_node_platform();
    let arch = md_core::host_node_arch();

    let protocol_content = format!(
        r#"# Munder Difflin Agent Protocol

Host environment: `{platform}` (`{arch}`).
Hive root (`$HIVE_ROOT`): `{root_str}`.

1. **Inbox**: your inbox is `$HIVE_ROOT/agents/$AGENT_ID/inbox/`. Read every `.json` file there and move processed files into `inbox/.done/` so they are not re-delivered.
2. **Outbox**: to message another agent, the orchestrator (`god`), everyone (`broadcast`), or the human (`human`), write ONE `.json` file with a unique filename into `$HIVE_ROOT/agents/$AGENT_ID/outbox/<msg-id>.json`. Never write directly into another agent's folder.
   - Schema: `{{"to":"god|<agentId>|broadcast|human","act":"request|inform|done|ask|propose|note","subject":"...","body":"...","work":"<optional task key>"}}`
   - Valid `act` values: `request`, `inform`, `done`, `ask`, `propose`, `note`.
   - When asked to pause/wait or ask the user, use `"to": "human"` or set `humanQA` on a blocked card in `tasks.json`.
3. **Tasks (`$HIVE_ROOT/tasks.json`)**: track every unit of work cleanly. Set `"assignee"` to the owning agent id immediately on dispatch and update `"status"` (`todo`, `doing`, `done`, `blocked`). To request user input/action on a blocked card, push `{{"q":"...","askedAt":"<iso>","from":"$AGENT_ID","options":[{{"label":"...","detail":"..."}}]}}` to its `"humanQA"` array (`"options"` must be a flat array of objects with `"label"`, never a keyed object).
4. **Board (`$HIVE_ROOT/board.md`)**: shared plans and status. `god` is the primary scribe of `board.md`.
5. **Memory**: record durable facts and rules in `$HIVE_ROOT/agents/$AGENT_ID/memory.md` (`# Rules` section for invariants). Read siblings' `$HIVE_ROOT/agents/<id>/memory.md` (indexed in `$HIVE_ROOT/memory-index.md`) when work touches their area.
"#
    );

    let protocol_path = hive_root.join("PROTOCOL.md");
    if fs::read_to_string(&protocol_path).ok().as_deref() != Some(protocol_content.as_str()) {
        let _ = atomic_write_string(&protocol_path, &protocol_content);
    }

    let commands_content = format!(
        r#"# Munder Difflin Hive Protocol & Commands

Host environment: `{platform}` (`{arch}`).
Hive root (`$HIVE_ROOT`): `{root_str}`.
Every agent runs with environment variables: `AGENT_ID`, `AGENT_NAME`, `AGENT_DIR`, `HIVE_ROOT`, `MEMPALACE_PALACE_PATH`, `MD_SERVER_URL`, `MD_HOOK_URL`, `MD_HOOK_TOKEN`, `MD_BROKER_URL`, `MD_BROKER_TOKEN` (and user-defined custom secret env vars, plus `$AGENT_DIR/.broker`).

## 1. Receiving & Sending Mail (`inbox/` & `outbox/`)
- **Read mail**: `$HIVE_ROOT/agents/$AGENT_ID/inbox/*.json` -> move processed files into `inbox/.done/`.
- **Send mail**: write ONE `.json` file to `$HIVE_ROOT/agents/$AGENT_ID/outbox/<msg-id>.json`:
```json
{{
  "to": "god",
  "act": "inform",
  "subject": "Short subject",
  "body": "Message details",
  "needsHuman": false
}}
```
- The server drains `outbox/*.json` every 750ms, routes to the recipient's `inbox/`, and wakes their terminal.

## 2. Starting a Temp Worker (`spawn-requests/`)
- Orchestrator (`god`) writes ONE `.json` file into `$HIVE_ROOT/spawn-requests/<id>.json` (any lasting agent can also write to `$HIVE_ROOT/agents/$AGENT_ID/spawn-requests/<id>.json`):
```json
{{
  "name": "Research temp",
  "objective": "Clear, self-contained task description and where to write outputs",
  "cwd": "{projects_hint}/my-task",
  "cloneOf": "optional-existing-agent-id",
  "agentFile": "optional-template-id",
  "provider": "opencode",
  "model": "",
  "isolate": true,
  "tokenCap": 0,
  "character": "oscar",
  "accent": "peach"
}}
```
- Omit `"model"` (or leave empty) to use the default configured model. Omit `"provider"` to use the floor default.
- If a project folder does not exist yet, create one under `{projects_hint}/<short-name>` (`mkdir -p`) and pass that path in `"cwd"`.
- The harness spawns `worker-<id>`, briefs it with the objective, moves accepted requests to `.done/` and rejected ones to `.failed/` with `{{"error": "..."}}`.
- NEVER use CLI-internal subagent tools (`Task`, `Agent`, `General Task`) for delegated floor work — internal subagents are invisible on the office floor and bypass token caps, circuit breakers, and worker history. Always start managed temps via `spawn-requests/<id>.json`.
- Note: Respects Settings -> Autonomy & Budgets (`orchestratorMaySpawn` & `maxConcurrentWorkers`). While `orchestratorMaySpawn` is off, requests wait in `spawn-requests/`.

## 2b. Adding a Lasting Agent (`hire-requests/`)
- For a persistent specialist that stays on the roster across restarts, `god` writes ONE `.json` file into `$HIVE_ROOT/hire-requests/<id>.json` (`spec: "munder-difflin/hire@1"` with flat fields):
```json
{{
  "spec": "munder-difflin/hire@1",
  "name": "Research analyst",
  "description": "Owns market research and sourced briefs",
  "goal": "Research competitors and audience pains with dated citations.",
  "provider": "opencode",
  "cwd": "{projects_hint}/my-task",
  "isolate": true
}}
```
- Omit `"model"` to use the default configured model; `"cwd"` must be a registered repo or under `{projects_hint}/<name>`.
- Accepted requests move to `hire-requests/.done/` (or `.failed/` with a reason) and notify `god` and the human's Inbox.
- Note: Respects Settings -> Autonomy & Budgets (`orchestratorMayAddLasting`, ON by default) and requires a connected UI window; while off, requests wait in `hire-requests/`.

## 3. Fleet Status, Board, Tasks & Memory
- **Fleet status**: `$HIVE_ROOT/fleet.json` (live per-agent status, breaker state, tokens, inbox backlog) and `$HIVE_ROOT/registry.json`.
- **Shared board**: `$HIVE_ROOT/board.md` (`god` acts as scribe).
- **Kanban tasks**: `$HIVE_ROOT/tasks.json` (`{{"tasks":[{{"id":"...","title":"...","status":"todo|doing|done|blocked","assignee":"...","humanQA":[]}}]}}`).
- **Memory & Index**: `$HIVE_ROOT/agents/$AGENT_ID/memory.md` and `$HIVE_ROOT/memory-index.md`.
- **Integration Broker & Secrets**: use `$MD_BROKER_URL` with `Authorization: Bearer $MD_BROKER_TOKEN` (or read `$AGENT_DIR/.broker`):
  - `GET $MD_BROKER_URL/integrations` or `GET $MD_BROKER_URL/i` — list enabled integrations your token can reach.
  - `<METHOD> $MD_BROKER_URL/i/<id>/<path>` — call a configured REST API integration; the broker injects credentials upstream without revealing secrets.
  - `GET $MD_BROKER_URL/secrets` and `POST $MD_BROKER_URL/secrets/read` (`{{"name":"..."}}`) — list/read secrets if permitted; custom user secrets are also injected directly into your environment.
- Full protocol rules: `$HIVE_ROOT/PROTOCOL.md`.
"#,
    );

    let path = hive_root.join("COMMANDS.md");
    if fs::read_to_string(&path).ok().as_deref() != Some(commands_content.as_str()) {
        let _ = atomic_write_string(&path, &commands_content);
    }
}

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
struct ResolvedMcpServer {
    id: String,
    command: String,
    args: Vec<String>,
    url: Option<String>,
    env: BTreeMap<String, String>,
}

const BUILTIN_REMOTE_MCP_CATALOG: &[(&str, &str, bool)] =
    &[("canva", "https://mcp.canva.com/mcp", false)];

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

fn resolve_agent_mcp_servers(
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

fn resolve_agent_skill_prefs(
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

fn sync_skills_into_dir(
    dst_skills: &Path,
    bundled_root: Option<&Path>,
    requested: &[String],
    off: &HashSet<String>,
) {
    for disabled in off {
        let target = dst_skills.join(disabled);
        if target.is_dir() {
            let _ = fs::remove_dir_all(&target);
        }
    }
    if let Some(src_skills) = bundled_root
        && let Ok(rd) = fs::read_dir(src_skills)
    {
        for entry in rd.flatten() {
            let src = entry.path();
            if !src.is_dir() {
                continue;
            }
            let name = entry.file_name().to_string_lossy().into_owned();
            if off.contains(&name) {
                continue;
            }
            copy_dir_missing_or_updated(&src, &dst_skills.join(&name));
        }
    }
    if requested.is_empty() {
        return;
    }
    let Some(user_home) = dirs::home_dir() else {
        return;
    };
    let candidate_roots = [
        user_home.join(".claude").join("skills"),
        user_home.join(".agents").join("skills"),
        user_home.join(".config").join("opencode").join("skills"),
        user_home.join(".codex").join("skills"),
    ];
    for name in requested {
        if off.contains(name) {
            continue;
        }
        let dest = dst_skills.join(name);
        if dest.is_dir() {
            continue;
        }
        for root in &candidate_roots {
            let src = root.join(name);
            if src.is_dir() {
                copy_dir_missing_or_updated(&src, &dest);
                break;
            }
        }
    }
}

fn sync_agent_skills(
    agent_dir: &Path,
    provider: &str,
    codex_dir: Option<&Path>,
    requested: &[String],
    off: &HashSet<String>,
) {
    let bundled_root = crate::routes_catalog::resources_root()
        .map(|r| r.join("skills"))
        .filter(|p| p.is_dir());
    let mut targets: Vec<PathBuf> = Vec::new();
    match provider {
        "claude" => targets.push(agent_dir.join(".claude").join("skills")),
        "opencode" => targets.push(agent_dir.join(".opencode").join("skills")),
        "gemini" => targets.push(agent_dir.join(".gemini-hive").join("skills")),
        "antigravity" => targets.push(agent_dir.join(".agents").join("skills")),
        "codex" => {
            if let Some(cd) = codex_dir {
                targets.push(cd.join("skills"));
            }
        }
        _ => {}
    }
    for dst in targets {
        sync_skills_into_dir(&dst, bundled_root.as_deref(), requested, off);
    }
}

fn write_executable_script(path: &Path, content: &str) {
    if fs::read_to_string(path).ok().as_deref() != Some(content)
        && atomic_write_string(path, content).is_ok()
    {
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            let _ = fs::set_permissions(path, fs::Permissions::from_mode(0o755));
        }
    }
}

const MEMORY_GATE_SCRIPT: &str = r#"# md-memory gate, written by Munder Difflin. The app rewrites this file.
# Runs MemPalace under one lock per search store, so only one MemPalace
# process loads its model at a time on this machine. The lock is a kernel lock
# on a file (flock, or msvcrt.locking on Windows): the system drops it when
# this process ends in any way, so it never goes stale.
#
# python -I -S md-memory-gate.py <lock when MEMPALACE_PALACE_PATH is unset> <mempalace> [args...]
# MD_MEMORY_WAIT_SECONDS   how long to wait for the lock (60)
# MD_MEMORY_LIMIT_SECONDS  how long MemPalace may run once started; 0 is no limit (180)
# MD_MEMORY_BUSY_EXIT      exit code when the lock stayed busy (0)
import errno
import os
import signal
import subprocess
import sys
import time

BUSY = "MemPalace is busy with another search. Carry on without it, or try again in a minute."
STATE = {"child": None, "signal": None}


def seconds(name, default):
    try:
        value = float(os.environ.get(name, ""))
    except ValueError:
        return default
    return value if value >= 0 else default


def lock_path(fallback):
    palace = os.environ.get("MEMPALACE_PALACE_PATH", "")
    if not palace:
        return fallback
    return (palace.rstrip("/\\") or palace) + ".lock"


def open_lock(path):
    try:
        return os.open(path, os.O_RDWR | os.O_CREAT, 0o666)
    except OSError:
        pass
    try:
        return os.open(path, os.O_RDONLY)
    except OSError:
        return None


def try_lock(fd):
    if os.name == "nt":
        import msvcrt
        try:
            os.lseek(fd, 0, os.SEEK_SET)
            msvcrt.locking(fd, msvcrt.LK_NBLCK, 1)
            return True
        except OSError as e:
            return False if e.errno in (errno.EACCES, errno.EDEADLK) else None
    import fcntl
    try:
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
        return True
    except OSError as e:
        return False if e.errno in (errno.EAGAIN, errno.EWOULDBLOCK, errno.EACCES) else None


def on_signal(signum, frame):
    child = STATE["child"]
    if child is None:
        os._exit(128 + signum)
    STATE["signal"] = signum
    try:
        child.send_signal(signum)
    except (OSError, ValueError):
        pass


def stop(child):
    if child.poll() is not None:
        return
    try:
        child.terminate()
    except OSError:
        pass
    try:
        child.wait(timeout=3)
    except subprocess.TimeoutExpired:
        try:
            child.kill()
        except OSError:
            pass
        child.wait()


def run(cmd, limit):
    try:
        child = subprocess.Popen(cmd)
    except OSError as e:
        sys.stderr.write("md-memory could not start MemPalace: %s\n" % e)
        return 127
    STATE["child"] = child
    started = time.monotonic()
    while True:
        try:
            code = child.wait(timeout=0.25)
            break
        except subprocess.TimeoutExpired:
            pass
        if STATE["signal"] is not None:
            stop(child)
            return 128 + STATE["signal"]
        if limit > 0 and time.monotonic() - started >= limit:
            stop(child)
            sys.stderr.write("MemPalace ran past its %g second limit and was stopped. Carry on without it.\n" % limit)
            return 124
    return 128 - code if code < 0 else code


def main(argv):
    if len(argv) < 3:
        sys.stderr.write("md-memory: the app did not say where mempalace is.\n")
        return 2
    for name in ("SIGTERM", "SIGINT", "SIGHUP"):
        sig = getattr(signal, name, None)
        if sig is not None:
            try:
                signal.signal(sig, on_signal)
            except (OSError, ValueError):
                pass
    fallback, cmd = argv[1], argv[2:]
    wait = seconds("MD_MEMORY_WAIT_SECONDS", 60.0)
    limit = seconds("MD_MEMORY_LIMIT_SECONDS", 180.0)
    try:
        busy_exit = int(os.environ.get("MD_MEMORY_BUSY_EXIT", "0"))
    except ValueError:
        busy_exit = 0
    fd = open_lock(lock_path(fallback))
    held = None if fd is None else try_lock(fd)
    deadline = time.monotonic() + wait
    while held is False:
        left = deadline - time.monotonic()
        if left <= 0:
            sys.stdout.write(BUSY + "\n")
            sys.stdout.flush()
            return busy_exit
        time.sleep(min(0.2, left))
        held = try_lock(fd)
    return run(cmd, limit)


if __name__ == "__main__":
    sys.exit(main(sys.argv))
"#;

fn ensure_hive_bin_helpers(hive_root: &Path) {
    let bin_dir = hive_root.join("bin");
    if fs::create_dir_all(&bin_dir).is_err() {
        return;
    }
    let md_limits = r#"#!/bin/sh
set -eu
BASE="${MD_SERVER_URL:-http://127.0.0.1:3110}"
if [ "${1:-}" = "--json" ]; then
  exec curl -sf "$BASE/api/v1/usage/limits"
fi
curl -sf "$BASE/api/v1/usage/limits?format=text" || curl -sf "$BASE/api/v1/usage/limits" || echo '{"ok":false,"error":"usage limits unavailable"}'
"#;
    let md_models = r#"#!/bin/sh
set -eu
BASE="${MD_SERVER_URL:-http://127.0.0.1:3110}"
if [ "${1:-}" = "--json" ]; then
  exec curl -sf "$BASE/api/v1/models" || curl -sf "$BASE/api/v1/catalog/models"
fi
curl -sf "$BASE/api/v1/models?format=text" || curl -sf "$BASE/api/v1/catalog/models" || echo '{"ok":false,"error":"models unavailable"}'
"#;
    let gate_path = bin_dir.join("md-memory-gate.py");
    if fs::read_to_string(&gate_path).ok().as_deref() != Some(MEMORY_GATE_SCRIPT) {
        let _ = atomic_write_string(&gate_path, MEMORY_GATE_SCRIPT);
    }
    let fallback_lock = bin_dir.join("md-memory.lock");
    if !fallback_lock.exists() {
        let _ = fs::OpenOptions::new().create(true).append(true).open(&fallback_lock);
    }
    if let Some(palace) = hive_root.parent().map(|h| h.join("palace")) {
        let palace_lock = PathBuf::from(format!("{}.lock", palace.to_string_lossy().trim_end_matches('/')));
        if !palace_lock.exists() {
            let _ = fs::OpenOptions::new().create(true).append(true).open(&palace_lock);
        }
    }
    let md_memory = format!(
        r#"#!/bin/sh
# md-memory: runs mempalace one at a time on this machine. Written by Munder Difflin.
set -eu
MEM_BIN=$(command -v mempalace || true)
if [ -z "$MEM_BIN" ] && [ -x "${{HOME:-}}/.local/bin/mempalace" ]; then
  MEM_BIN="${{HOME}}/.local/bin/mempalace"
fi
if [ -z "$MEM_BIN" ]; then
  echo "mempalace is not installed on this machine." >&2
  exit 127
fi
PY_BIN=$(command -v python3 || command -v python || true)
if [ -n "$PY_BIN" ]; then
  exec "$PY_BIN" -I -S "{gate}" "{lock}" "$MEM_BIN" "$@"
fi
exec "$MEM_BIN" "$@"
"#,
        gate = gate_path.to_string_lossy(),
        lock = fallback_lock.to_string_lossy(),
    );
    write_executable_script(&bin_dir.join("md-limits"), md_limits);
    write_executable_script(&bin_dir.join("md-models"), md_models);
    write_executable_script(&bin_dir.join("md-memory"), &md_memory);
}

pub fn ensure_agent_hive_dirs(hive_root: &Path, agent_id: &str, name: &str) {
    let _ = fs::create_dir_all(hive_root.join("spawn-requests"));
    let _ = fs::create_dir_all(hive_root.join("hire-requests"));
    let _ = fs::create_dir_all(hive_root.join("compact-requests"));
    let _ = fs::create_dir_all(hive_root.join("clear-requests"));
    ensure_hive_bin_helpers(hive_root);
    if !is_safe_id(agent_id) {
        return;
    }
    let agent_dir = hive_root.join("agents").join(agent_id);
    for sub in [
        "inbox",
        "inbox/.done",
        "outbox",
        "outbox/.sent",
        "spawn-requests",
    ] {
        let _ = fs::create_dir_all(agent_dir.join(sub));
    }
    let mem = agent_dir.join("memory.md");
    if !mem.exists() {
        let _ = atomic_write_string(&mem, &format!("# Memory: {name}\n"));
    }
    let handoff = agent_dir.join("handoff.md");
    if !handoff.exists() {
        let _ = atomic_write_string(
            &handoff,
            &format!("# Handoff: {name}\n\n_One section per piece of work. The app keeps the newest 12._\n"),
        );
    }
}

pub fn sync_fleet_json(state: &AppState) {
    let Some(home) = state.harness_home() else {
        return;
    };
    state.sync_hive_home();
    let hive_root = home.join("hive");
    if fs::create_dir_all(&hive_root).is_err() {
        return;
    }
    write_commands_md(&hive_root);

    let reg = state.hive.lock().registry();
    let contexts = state.hooks.context_by_id.lock().clone();
    let models = state.hooks.model_by_id.lock().clone();
    let sessions = state.hooks.session_by_id.lock().clone();
    let last_active_map = state.hooks.last_active_ts_by_id.lock().clone();
    let breakers = state.breaker.lock();
    let ptys = state.pty.list();
    let usage_by_id: std::collections::HashMap<String, md_hive::usage::AgentUsage> =
        crate::routes_usage_memory_kg::collect_agent_usage_rows(state)
            .into_iter()
            .collect();
    let now_ms = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0);

    let mut god_id: Option<String> = None;
    let mut rows = Vec::new();
    if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
        let mut keys: Vec<&String> = agents.keys().collect();
        keys.sort();
        for id in keys {
            let info = &agents[id];
            let is_god = info.get("isGod").and_then(|v| v.as_bool()).unwrap_or(false) || id == "god";
            if is_god && god_id.is_none() {
                god_id = Some(id.clone());
            }
            let is_temp = info.get("isTemp").and_then(|v| v.as_bool()).unwrap_or(false)
                || id.starts_with("worker-");
            let archived = info.get("archived").and_then(|v| v.as_bool()).unwrap_or(false);
            let name = info.get("name").and_then(|v| v.as_str()).unwrap_or(id);
            if !archived {
                ensure_agent_hive_dirs(&hive_root, id, name);
            }
            let pty_running = ptys.iter().any(|p| p.id == format!("pty-{id}"));
            let sleeping =
                info.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false) && !pty_running;
            let stopped = !pty_running && !sleeping;
            if archived || stopped {
                continue;
            }
            let provider = info
                .get("provider")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .unwrap_or("unknown");
            let cwd_str = info.get("cwd").and_then(|v| v.as_str()).unwrap_or("");
            let hook_sid = sessions.get(id).map(String::as_str);
            let started_at = info.get("startedAt").and_then(|v| v.as_u64());
            let mut u = usage_by_id.get(id).cloned();
            let mut oc_ctx: Option<u64> = None;
            if provider == "opencode" && (!cwd_str.is_empty() || hook_sid.is_some()) {
                let expanded = if cwd_str.is_empty() {
                    String::new()
                } else {
                    expand_tilde(cwd_str).to_string_lossy().into_owned()
                };
                if let Some((_, oc_u, latest)) =
                    crate::routes_usage_memory_kg::read_opencode_usage_for_since_excluding(
                        &expanded,
                        hook_sid,
                        u.is_none() && !sleeping,
                        started_at,
                        &std::collections::HashSet::new(),
                    )
                {
                    oc_ctx = latest;
                    if u.is_none() {
                        u = Some(oc_u);
                    }
                }
            }
            let tokens = u
                .as_ref()
                .map(|x| x.input_tokens + x.output_tokens + x.cache_read_tokens + x.cache_write_tokens)
                .unwrap_or(0);
            let usd = u
                .as_ref()
                .map(|x| (x.estimated_cost_usd * 10_000.0).round() / 10_000.0)
                .unwrap_or(0.0);
            let ctx = contexts.get(id).cloned().or_else(|| {
                oc_ctx.map(|tok| {
                    let model_name = u
                        .as_ref()
                        .and_then(|x| x.model.as_deref())
                        .or_else(|| models.get(id).map(String::as_str))
                        .or_else(|| info.get("model").and_then(|v| v.as_str()))
                        .unwrap_or("");
                    let limit = crate::routes_usage_memory_kg::opencode_model_context_limit(
                        None,
                        model_name,
                    );
                    md_hive::hooks::ContextSnapshot {
                        agent_id: id.clone(),
                        tokens: tok,
                        limit,
                        ts: now_ms,
                    }
                })
            });
            let ctx_pct = ctx.as_ref().and_then(|c| {
                if c.limit > 0 {
                    Some((((c.tokens as f64 / c.limit as f64) * 100.0).round() as u64).min(100))
                } else {
                    None
                }
            });
            let inbox_backlog = state.hive.lock().inbox(id).len();
            let last_ts = match (u.as_ref().map(|x| x.as_of).filter(|&t| t > 0), last_active_map.get(id).copied()) {
                (Some(a), Some(b)) => Some(a.max(b)),
                (Some(a), None) => Some(a),
                (None, Some(b)) => Some(b),
                (None, None) => None,
            };
            let last_active_sec_ago = last_ts.map(|t| now_ms.saturating_sub(t) / 1000);
            let status = if sleeping {
                "sleeping"
            } else {
                info.get("status").and_then(|v| v.as_str()).unwrap_or("idle")
            };
            rows.push(json!({
                "id": id,
                "name": name,
                "role": info.get("role").and_then(|v| v.as_str()).unwrap_or(""),
                "provider": provider,
                "model": models
                    .get(id)
                    .cloned()
                    .or_else(|| u.as_ref().and_then(|x| x.model.clone()))
                    .or_else(|| info.get("model").and_then(|v| v.as_str()).map(ToString::to_string)),
                "status": status,
                "sleeping": sleeping,
                "stopped": stopped,
                "archived": archived,
                "onHold": info.get("onHold").and_then(|v| v.as_bool()).unwrap_or(false),
                "isGod": is_god,
                "isTemp": is_temp,
                "cwd": info.get("cwd").cloned().unwrap_or(Value::Null),
                "breaker": breakers.state_for(id).level,
                "tokens": tokens,
                "usd": usd,
                "sessionUsd": usd,
                "lastActiveSecAgo": last_active_sec_ago,
                "contextTokens": ctx.as_ref().map(|c| c.tokens),
                "contextLimit": ctx.as_ref().map(|c| c.limit),
                "contextPct": ctx_pct,
                "inboxBacklog": inbox_backlog,
            }));
        }
    }

    let doc = json!({
        "ts": now_ms,
        "godId": god_id,
        "hiveRoot": hive_root.to_string_lossy().into_owned(),
        "agents": rows,
    });
    let serialized = serde_json::to_string_pretty(&doc).unwrap_or_default();
    let path = hive_root.join("fleet.json");
    if fs::read_to_string(&path).ok().as_deref() != Some(serialized.as_str()) {
        let _ = atomic_write_string(&path, &serialized);
    }
}

fn install_claude_hooks_settings(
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

fn install_opencode_config_content(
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

fn install_codex_home(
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
        let esc = |p: &str| p.replace('\\', "\\\\").replace('"', "\\\"");
        if !cfg_text.contains("[sandbox_workspace_write]") {
            let h_str = esc(&home.to_string_lossy());
            let hr_str = esc(&hive_root.to_string_lossy());
            cfg_text.push_str(&format!(
                "\n[sandbox_workspace_write]\nwritable_roots = [\"{h_str}\", \"{hr_str}\"]\n"
            ));
        }
        for s in mcp_servers {
            if s.url.is_some() || s.command.is_empty() {
                continue;
            }
            let section = format!("[mcp_servers.{}]", s.id);
            let quoted_section = format!("[mcp_servers.\"{}\"]", s.id);
            if cfg_text.contains(&section) || cfg_text.contains(&quoted_section) {
                continue;
            }
            let args_toml = s
                .args
                .iter()
                .map(|a| format!("\"{}\"", esc(a)))
                .collect::<Vec<_>>()
                .join(", ");
            cfg_text.push_str(&format!(
                "\n{section}\ncommand = \"{}\"\nargs = [{args_toml}]\n",
                esc(&s.command)
            ));
            if !s.env.is_empty() {
                cfg_text.push_str(&format!("[mcp_servers.{}.env]\n", s.id));
                for (ek, ev) in &s.env {
                    cfg_text.push_str(&format!("{ek} = \"{}\"\n", esc(ev)));
                }
            }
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

fn install_gemini_hooks(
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

fn install_pi_hooks(agent_dir: &Path) -> Option<PathBuf> {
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
        obj.insert(
            "munder-hive".to_string(),
            json!({
                "PreToolUse": [agy_hook_entry("PreToolUse", Some("*"))],
                "PostToolUse": [agy_hook_entry("PostToolUse", Some("*"))],
                "PreInvocation": [agy_hook_entry("PreInvocation", None)],
                "PostInvocation": [agy_hook_entry("PostInvocation", None)],
                "Stop": [agy_hook_entry("Stop", None)],
            }),
        );
        if let Ok(text) = serde_json::to_string_pretty(&doc) {
            let _ = atomic_write_string(&agy_path, &text);
        }
    }
}

pub fn build_seed_prompt(
    hive_root: &Path,
    agent_id: &str,
    name: &str,
    is_god: bool,
    role: Option<&str>,
    cwd: &str,
) -> String {
    let hr = hive_root.to_string_lossy();
    let agent_dir = format!("{hr}/agents/{agent_id}");
    let projects_dir = format!("{hr}/projects");
    let platform = md_core::host_node_platform();
    let arch = md_core::host_node_arch();
    let is_temp = role == Some("temp") || agent_id.starts_with("worker-");
    let shared_memory = format!(
        "Shared memory: every agent on this floor keeps durable notes at `{hr}/agents/<id>/memory.md`, and `{hr}/memory-index.md` lists them with path, size, and last update. Read any sibling's notes when a task touches their work; write only your own `{agent_dir}/memory.md` (with `# Rules` for hard constraints)."
    );

    if is_god {
        format!(
            r#"YOU ARE THE ORCHESTRATOR (AGENT_ID: `god`, name: {name}). Host environment: `{platform}` (`{arch}`). Workspace: `{cwd}`. HIVE_ROOT: `{hr}`.
You run the office; you do not do the work yourself. Own decomposition, dispatch, sign-offs, conflicts, integration, and final QA.
1. KNOW THE FLOOR. Maintain an accurate view of all active/idle/sleeping/archived agents (`{hr}/registry.json` for who exists, `{hr}/fleet.json` for live status, breaker level, tokens, context, and inbox backlog). Drain `{agent_dir}/inbox/` continually (move handled `.json` files to `inbox/.done/`).
2. DELEGATE. Decompose work, hand each piece to an owner through `{hr}/agents/<id>/inbox/`, and do not take on raw implementation. Before starting anyone new, check `{hr}/registry.json` and `{hr}/fleet.json` and prefer an agent already on the floor. When nobody on the floor fits, start a temp (`{hr}/spawn-requests/<id>.json`) for a one-off job or add a lasting specialist (`{hr}/hire-requests/<id>.json`) for a recurring role. Never do multi-role or specialist work solo when the request calls for sub-agents, specialists, workers, or temps — start them via `spawn-requests/` or `hire-requests/` and tell the human which you started. Run dependent stages sequentially (wait for upstream research, copy, or QA fixes to finish before spawning downstream design/production), and pre-check required MCPs/integrations (`$MD_BROKER_URL/integrations`) upfront before downstream planning.
3. OWN BOARD & TASKS. You are the primary scribe of `{hr}/board.md`. Keep `{hr}/tasks.json` accurate: add a card in `{hr}/tasks.json` for each piece of work, set `"assignee"` to the owning agent id immediately on dispatch, update `"status"` (`todo|doing|done|blocked`), and push `{{"q":"...","askedAt":"<iso>","from":"<agentId>","options":[{{"label":"...","detail":"..."}}]}}` into `"humanQA"` when human input is needed (`"options"` must be a flat array of objects with `"label"`, never a keyed object). When you ask the human for missing critical specs (`act: "ask"` / `humanQA`), WAIT for the human reply rather than racing down an unconfirmed fallback branch.
4. PROJECT FOLDERS: Keep new project folders and deliverables under `{projects_dir}`. `{hr}/drops/` and `{hr}/attachments/` are read-only attachment inboxes—never write outputs there. For any task that produces files, reports, or screenshots, create `{projects_dir}/<short-name>` first, use it as the command working directory, pass it as `"cwd"` when delegating, and include exact relative paths (`hive/projects/<short-name>/<file>`) in your reply after verifying they exist.
5. STARTING A TEMP: Write ONE JSON file into `{hr}/spawn-requests/<id>.json`:
   `{{"name":"...","objective":"...","cwd":"{projects_dir}/<short-name>","provider":"opencode","model":"","isolate":true,"tokenCap":0}}`
   (optional `"cloneOf"`, `"agentFile"`, `"character"`, `"accent"`; omit `"model"` to use defaults; accepted requests move to `spawn-requests/.done/`, rejections to `.failed/`). Respects Settings -> Autonomy & Budgets (`orchestratorMaySpawn` & `maxConcurrentWorkers`); while `orchestratorMaySpawn` is off, requests wait in `spawn-requests/`.
6. ADDING A LASTING AGENT: For a persistent specialist that stays on the roster, write ONE JSON file into `{hr}/hire-requests/<id>.json` with `"spec":"munder-difflin/hire@1"` and flat fields:
   `{{"spec":"munder-difflin/hire@1","name":"...","description":"<role>","goal":"...","provider":"opencode","cwd":"{projects_dir}/<short-name>","isolate":true}}`
   (optional `"model"`, `"character"`, `"accent"`, `"capabilities"`; accepted requests move to `hire-requests/.done/` and notify your inbox and the human's Inbox). Respects Settings -> Autonomy & Budgets (`orchestratorMayAddLasting`) and requires a connected UI window; while off, requests wait in `hire-requests/`.
7. MESSAGING & ESCALATION: Send messages by writing ONE `.json` file to `{agent_dir}/outbox/<msg-id>.json` (`{{"to":"<agentId|broadcast|human>","act":"request|inform|done|ask|propose|note","subject":"...","body":"..."}}`). Read `{hr}/PROTOCOL.md` and `{hr}/COMMANDS.md` for full schemas.
8. {shared_memory}"#
        )
    } else if is_temp {
        let job_line = role
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(|r| format!("Your objective: {r}\n"))
            .unwrap_or_default();
        format!(
            "[HIVE BOOTSTRAP]\nYour AGENT_ID is `temp` (`{agent_id}`, name: {name}). Host: `{platform}` (`{arch}`). Workspace: `{cwd}`. HIVE_ROOT: `{hr}`.\n{job_line}YOU ARE A TEMP: complete this one job cleanly, then send ONE outbox JSON file to `{agent_dir}/outbox/done-{agent_id}.json` with `{{\"to\":\"god\",\"act\":\"done\",\"subject\":\"Result\",\"body\":\"<concise summary and files written>\"}}`.\n- Full protocol: `{hr}/PROTOCOL.md` & `{hr}/COMMANDS.md`.\n- {shared_memory}"
        )
    } else {
        let role_line = role
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(|r| format!("Your role/goal: {r}\n"))
            .unwrap_or_default();
        format!(
            "[HIVE BOOTSTRAP]\nYour AGENT_ID is `{agent_id}` (name: {name}). Host: `{platform}` (`{arch}`). Workspace: `{cwd}`. HIVE_ROOT: `{hr}`.\n{role_line}- Read `{hr}/PROTOCOL.md`, `{hr}/COMMANDS.md`, and `{agent_dir}/memory.md`.\n- Check mail in `{agent_dir}/inbox/` (move processed `.json` files to `inbox/.done/`).\n- Send replies/reports by writing a `.json` file to `{agent_dir}/outbox/<id>.json` with `{{\"to\":\"god\",\"act\":\"done|inform|ask\",\"subject\":\"...\",\"body\":\"...\"}}`.\n- For side tasks you can write `{agent_dir}/spawn-requests/<id>.json` (`{{\"objective\":\"...\",\"cwd\":\"{cwd}\"}}`).\n- Shared board/tasks: `{hr}/board.md`, `{hr}/tasks.json`.\n- {shared_memory}"
        )
    }
}

fn model_from_spawn_args(args: &[String]) -> Option<String> {
    let mut iter = args.iter();
    while let Some(arg) = iter.next() {
        if matches!(arg.as_str(), "-m" | "--model") {
            return iter
                .next()
                .map(|s| s.trim().to_string())
                .filter(|s| !s.is_empty());
        }
        if let Some(rest) = arg
            .strip_prefix("--model=")
            .or_else(|| arg.strip_prefix("-m="))
        {
            let trimmed = rest.trim();
            if !trimmed.is_empty() {
                return Some(trimmed.to_string());
            }
        }
    }
    None
}

fn ensure_loopback_no_proxy(env: &mut HashMap<String, String>) {
    let raw = env
        .get("NO_PROXY")
        .or_else(|| env.get("no_proxy"))
        .cloned()
        .or_else(|| std::env::var("NO_PROXY").ok())
        .or_else(|| std::env::var("no_proxy").ok())
        .unwrap_or_default();
    let mut parts: Vec<String> = raw
        .split(',')
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string)
        .collect();
    for host in ["127.0.0.1", "localhost", "::1"] {
        if !parts.iter().any(|p| p.eq_ignore_ascii_case(host)) {
            parts.push(host.to_string());
        }
    }
    let joined = parts.join(",");
    env.insert("NO_PROXY".to_string(), joined.clone());
    env.insert("no_proxy".to_string(), joined);
}

pub fn prepare_agent_spawn(
    state: &AppState,
    opts: &mut SpawnOptions,
    agent_id: &str,
    name: &str,
    provider: &str,
    is_god: bool,
    role: Option<&str>,
) -> Result<Option<String>, String> {
    let Some(home) = state.harness_home() else {
        return Ok(None);
    };
    let codex_trusted_dirs = if provider == "codex"
        && is_safe_id(agent_id)
        && !opts.env.contains_key("CODEX_HOME")
    {
        crate::codex_folders::trusted_directories(state, opts)?
    } else {
        Vec::new()
    };
    state.sync_hive_home();
    let hive_root = home.join("hive");
    let _ = fs::create_dir_all(hive_root.join("projects"));
    let _ = state.hive.lock().ensure_hive();
    write_commands_md(&hive_root);
    ensure_agent_hive_dirs(&hive_root, agent_id, name);

    let agent_dir_path = hive_root.join("agents").join(agent_id);
    if is_safe_id(agent_id) {
        let role_label = if is_god {
            "orchestrator (god)"
        } else {
            role.filter(|s| !s.trim().is_empty()).unwrap_or("agent")
        };
        let cwd_disp = expand_tilde(&opts.cwd).to_string_lossy().into_owned();
        let identity_body = if is_god {
            format!(
                "# {name} ({agent_id})\n- Role: {role_label}\n- Working directory: {cwd_disp}\n- You are the **god / orchestrator**. Coordinate the floor, delegate execution to agents or temps, and own decomposition, sign-offs, and final QA.\n- Monitor the team with `fleet.json` and `registry.json`; full command reference in `COMMANDS.md`.\n"
            )
        } else {
            format!(
                "# {name} ({agent_id})\n- Role: {role_label}\n- Working directory: {cwd_disp}\n"
            )
        };
        let id_path = agent_dir_path.join("identity.md");
        if fs::read_to_string(&id_path).ok().as_deref() != Some(identity_body.as_str()) {
            let _ = atomic_write_string(&id_path, &identity_body);
        }
    }

    // Ensure agent exists in registry.json
    if is_safe_id(agent_id) {
        let mut entry = Map::new();
        entry.insert("id".to_string(), Value::String(agent_id.to_string()));
        entry.insert("name".to_string(), Value::String(name.to_string()));
        entry.insert("provider".to_string(), Value::String(provider.to_string()));
        if let Some(model) = model_from_spawn_args(&opts.args) {
            entry.insert("model".to_string(), Value::String(model));
        }
        entry.insert(
            "cwd".to_string(),
            Value::String(expand_tilde(&opts.cwd).to_string_lossy().into_owned()),
        );
        entry.insert("isGod".to_string(), Value::Bool(is_god));
        entry.insert("archived".to_string(), Value::Bool(false));
        entry.insert("sleeping".to_string(), Value::Bool(false));
        entry.insert("stopped".to_string(), Value::Bool(false));
        if opts.resume != Some(true) {
            let now_ms = std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .map(|d| d.as_millis() as u64)
                .unwrap_or(0);
            entry.insert("startedAt".to_string(), Value::Number(now_ms.into()));
        }
        let effective_role = role
            .filter(|s| !s.trim().is_empty())
            .or(if is_god {
                Some("orchestrator (god)")
            } else {
                None
            });
        if let Some(r) = effective_role {
            entry.insert("role".to_string(), Value::String(r.to_string()));
        }
        let _ = state.hive.lock().register_worker(agent_id, entry);
    }

    let _ = md_hive::memory::write_memory_index(&home);

    let port = state.port;
    opts.env
        .entry("AGENT_ID".to_string())
        .or_insert_with(|| agent_id.to_string());
    opts.env
        .entry("AGENT_NAME".to_string())
        .or_insert_with(|| name.to_string());
    opts.env
        .entry("AGENT_DIR".to_string())
        .or_insert_with(|| agent_dir_path.to_string_lossy().into_owned());
    opts.env
        .entry("HIVE_ROOT".to_string())
        .or_insert_with(|| hive_root.to_string_lossy().into_owned());
    opts.env
        .entry("MEMPALACE_PALACE_PATH".to_string())
        .or_insert_with(|| home.join("palace").to_string_lossy().into_owned());
    opts.env
        .entry("MD_SERVER_URL".to_string())
        .or_insert_with(|| format!("http://127.0.0.1:{port}"));
    opts.env
        .entry("MD_HOOK_URL".to_string())
        .or_insert_with(|| format!("http://127.0.0.1:{port}/hook/{agent_id}"));
    opts.env
        .entry("MD_HOOK_TOKEN".to_string())
        .or_insert_with(|| state.hooks.http_token.clone());

    let broker_url = format!("http://127.0.0.1:{port}/broker");
    let broker_tok = {
        let mut broker = state.broker.lock();
        let allowed_ids: Vec<String> = broker
            .list_records()
            .into_iter()
            .filter(|r| r.enabled)
            .map(|r| r.id.clone())
            .collect();
        broker.grant_capability(agent_id, allowed_ids, true)
    };
    opts.env
        .entry("MD_BROKER_URL".to_string())
        .or_insert_with(|| broker_url.clone());
    opts.env
        .entry("MD_BROKER_TOKEN".to_string())
        .or_insert_with(|| broker_tok.clone());
    ensure_loopback_no_proxy(&mut opts.env);
    let broker_file = agent_dir_path.join(".broker");
    if let Ok(payload) = serde_json::to_string(&serde_json::json!({
        "url": broker_url,
        "token": broker_tok,
    })) && atomic_write_string(&broker_file, &payload).is_ok()
    {
        #[cfg(unix)]
        {
            use std::os::unix::fs::PermissionsExt;
            let _ = fs::set_permissions(&broker_file, fs::Permissions::from_mode(0o600));
        }
    }
    let custom_env = state.secrets.lock().custom_secret_env(&opts.env);
    for (k, v) in custom_env {
        opts.env.entry(k).or_insert(v);
    }
    let cur_path = opts
        .env
        .get("PATH")
        .cloned()
        .unwrap_or_else(|| ensure_extra_path_entries(std::env::var("PATH").ok()));
    let bin_str = hive_root.join("bin").to_string_lossy().into_owned();
    if !cur_path.split(':').any(|p| p == bin_str) {
        opts.env
            .insert("PATH".to_string(), format!("{bin_str}:{cur_path}"));
    } else {
        opts.env.entry("PATH".to_string()).or_insert(cur_path);
    }

    // Apply `maxTurns`, per-agent MCP servers, skills, and provider config/hook bridges.
    let (max_turns, auto_mode, cfg_extra, registered_repos) = {
        let mut store = state.config.lock();
        let cfg = store.read();
        let mt = cfg
            .extra
            .get("maxTurns")
            .and_then(|v| v.as_u64())
            .filter(|&n| n > 0);
        let am = cfg
            .extra
            .get("autoMode")
            .and_then(|v| v.as_bool())
            .unwrap_or(true);
        (mt, am, cfg.extra, cfg.registered_repos)
    };
    apply_auto_mode_flags(provider, &opts.command, &mut opts.args, auto_mode);
    let cwd_expanded = expand_tilde(&opts.cwd);
    let cwd_str_resolved = cwd_expanded.to_string_lossy().into_owned();
    let mcp_servers = resolve_agent_mcp_servers(&cfg_extra, agent_id, &cwd_str_resolved, &opts.env);
    let (requested_skills, skills_off) = resolve_agent_skill_prefs(&cfg_extra, agent_id);
    if provider == "claude"
        && !opts.args.iter().any(|a| a == "--max-turns")
        && let Some(n) = max_turns
    {
        opts.args.push("--max-turns".to_string());
        opts.args.push(n.to_string());
    }

    if is_safe_id(agent_id) {
        let agent_dir = hive_root.join("agents").join(agent_id);
        let mut codex_dir_for_skills: Option<PathBuf> = None;
        match provider {
            "claude" => {
                if !opts.args.iter().any(|a| a == "--settings")
                    && let Some(settings_path) =
                        install_claude_hooks_settings(&agent_dir, &mcp_servers, &skills_off)
                {
                    let sp = settings_path.to_string_lossy().into_owned();
                    opts.args.push("--settings".to_string());
                    opts.args.push(sp.clone());
                    if !mcp_servers.is_empty()
                        && !opts.args.iter().any(|a| a.starts_with("--mcp-config"))
                    {
                        opts.args.push(format!("--mcp-config={sp}"));
                    }
                }
            }
            "codex" => {
                if let Some(ch) = opts.env.get("CODEX_HOME") {
                    codex_dir_for_skills = Some(PathBuf::from(ch));
                } else {
                    let codex_home = install_codex_home(
                        &home,
                        &hive_root,
                        &agent_dir,
                        &mcp_servers,
                        &codex_trusted_dirs,
                    )
                    .map_err(|error| format!("Could not prepare the Codex configuration: {error}"))?;
                    let codex_plan = md_providers::plan_codex_isolation(&codex_home, false);
                    md_providers::apply_isolation_plan(&codex_plan, &mut opts.env, &mut opts.args);
                    codex_dir_for_skills = Some(codex_home);
                }
            }
            "opencode" => {
                let oc_bin = Path::new(opts.command.trim())
                    .file_name()
                    .and_then(|n| n.to_str())
                    .unwrap_or(opts.command.trim());
                if oc_bin == "opencode" {
                    // OpenCode 2.x CLI rejects `--model` (`Unrecognized flag: --model`);
                    // strip any stale `--model <val>` or `--model=<val>` before spawning.
                    let mut cleaned = Vec::with_capacity(opts.args.len());
                    let mut skip_next = false;
                    for arg in opts.args.drain(..) {
                        if skip_next {
                            skip_next = false;
                            continue;
                        }
                        if arg == "--model" {
                            skip_next = true;
                            continue;
                        }
                        if arg.starts_with("--model=") || matches!(arg.as_str(), "--mini" | "--standalone") {
                            continue;
                        }
                        cleaned.push(arg);
                    }
                    opts.args = cleaned;
                    if let Some(flag) = state.opencode_ui_flag {
                        opts.args.push(flag.to_string());
                    }
                }
                // Isolate XDG_CONFIG_HOME + XDG_DATA_HOME/STATE/CACHE per office so Hive
                // OpenCode agents do not inherit personal MCPs or bloat global opencode.log,
                // while preserving signed-in auth via OPENCODE_DB and mcp-auth.json.
                let oc_plan = md_providers::plan_opencode_isolation(
                    &home,
                    &agent_dir,
                    dirs::home_dir().as_deref(),
                );
                md_providers::apply_isolation_plan(&oc_plan, &mut opts.env, &mut opts.args);
                let mut allowed_external_dirs = vec![
                    home.clone(),
                    hive_root.clone(),
                    agent_dir.clone(),
                    cwd_expanded.clone(),
                ];
                for repo in &registered_repos {
                    let exp = expand_tilde(repo);
                    if !exp.as_os_str().is_empty() && !allowed_external_dirs.contains(&exp) {
                        allowed_external_dirs.push(exp);
                    }
                }
                if !opts.env.contains_key("OPENCODE_CONFIG_CONTENT")
                    && let Some(content) = install_opencode_config_content(
                        &agent_dir,
                        &hive_root,
                        auto_mode,
                        &mcp_servers,
                        &allowed_external_dirs,
                    )
                {
                    opts.env
                        .insert("OPENCODE_CONFIG_CONTENT".to_string(), content);
                }
                if !opts.env.contains_key("OPENCODE_CONFIG_DIR") {
                    opts.env.insert(
                        "OPENCODE_CONFIG_DIR".to_string(),
                        agent_dir.join(".opencode").to_string_lossy().into_owned(),
                    );
                }
                if !opts.env.contains_key("OPENCODE_CLI_CONFIG_CONTENT") {
                    opts.env.insert(
                        "OPENCODE_CLI_CONFIG_CONTENT".to_string(),
                        r#"{"tabs":{"mode":"off","enabled":false}}"#.to_string(),
                    );
                }
            }
            "gemini" => {
                if !opts.env.contains_key("GEMINI_CLI_SYSTEM_SETTINGS_PATH")
                    && let Some(settings_path) = install_gemini_hooks(&agent_dir, &mcp_servers)
                {
                    opts.env.insert(
                        "GEMINI_CLI_SYSTEM_SETTINGS_PATH".to_string(),
                        settings_path.to_string_lossy().into_owned(),
                    );
                }
            }
            "pi" => {
                if !opts.env.contains_key("PI_CODING_AGENT_DIR")
                    && let Some(pi_dir) = install_pi_hooks(&agent_dir)
                {
                    opts.env.insert(
                        "PI_CODING_AGENT_DIR".to_string(),
                        pi_dir.to_string_lossy().into_owned(),
                    );
                }
            }
            "grok" => {
                install_grok_hooks();
            }
            "antigravity" => {
                sanitize_stale_electron_hooks();
                if !opts.args.iter().any(|a| a == "--log-file") {
                    let agy_plan = md_providers::plan_antigravity_isolation(&home, agent_id);
                    md_providers::apply_isolation_plan(&agy_plan, &mut opts.env, &mut opts.args);
                }
            }
            _ => {}
        }
        sync_agent_skills(
            &agent_dir,
            provider,
            codex_dir_for_skills.as_deref(),
            &requested_skills,
            &skills_off,
        );
    }

    let browser_enabled = crate::routes_browser::add_agent_environment(state, &home, agent_id, opts);
    sync_fleet_json(state);
    let mut seed = build_seed_prompt(
        &hive_root,
        agent_id,
        name,
        is_god,
        role,
        &opts.cwd,
    );
    if browser_enabled {
        seed.push_str(crate::routes_browser::AGENT_GUIDANCE);
    }
    Ok(Some(seed))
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

fn apply_auto_mode_flags(provider: &str, command: &str, args: &mut Vec<String>, auto_mode: bool) {
    let bin = Path::new(command.trim())
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or(command.trim());
    let expected_bin = match provider {
        "claude" => "claude",
        "codex" => "codex",
        "grok" => "grok",
        "opencode" => "opencode",
        _ => return,
    };
    if bin != expected_bin {
        return;
    }
    if provider == "opencode" {
        if auto_mode {
            if !args.iter().take_while(|a| a.as_str() != "--").any(|a| cli_option_name(a) == "--auto") {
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
        _ => {}
    }
}

fn format_ago_sec(s: u64) -> String {
    if s < 90 {
        format!("{s}s ago")
    } else if s < 5400 {
        format!("{}m ago", (s as f64 / 60.0).round() as u64)
    } else {
        format!("{}h ago", (s as f64 / 3600.0).round() as u64)
    }
}

pub fn build_hook_context_for_agent(
    state: &AppState,
    agent_id: &str,
) -> (Option<String>, Option<String>, Option<String>, Option<String>) {
    state.sync_hive_home();
    let cfg = state.config.lock().read();
    let response_style = cfg
        .extra
        .get("responseStyle")
        .and_then(|v| v.as_str())
        .map(ToString::to_string);
    let reg = state.hive.lock().registry();
    let agents = reg.get("agents").and_then(|v| v.as_object());
    let agent = agents.and_then(|m| m.get(agent_id)).and_then(|v| v.as_object());
    let standing_goal = agent
        .and_then(|a| a.get("goal").or_else(|| a.get("role")))
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string);
    let is_god = agent_id == "god"
        || reg.get("godId").and_then(|v| v.as_str()) == Some(agent_id)
        || agent
            .and_then(|a| a.get("isGod"))
            .and_then(|v| v.as_bool())
            .unwrap_or(false);
    let hive_root = state
        .harness_home()
        .map(|h| h.join("hive").to_string_lossy().into_owned())
        .unwrap_or_default();
    let name = agent
        .and_then(|a| a.get("name"))
        .and_then(|v| v.as_str())
        .unwrap_or(agent_id);
    let identity = if hive_root.is_empty() {
        Some(format!("AGENT_ID={agent_id}, AGENT_NAME={name}"))
    } else {
        Some(format!(
            "AGENT_ID={agent_id}, AGENT_NAME={name}, HIVE_ROOT={hive_root}"
        ))
    };
    let roster_ctx = if is_god {
        let contexts = state.hooks.context_by_id.lock().clone();
        let fleet_file = state
            .harness_home()
            .map(|h| h.join("hive").join("fleet.json"));
        let fleet_path = if hive_root.is_empty() {
            "fleet.json".to_string()
        } else {
            format!("{hive_root}/fleet.json")
        };
        let snap: Option<Value> = fleet_file
            .as_ref()
            .and_then(|p| fs::read_to_string(p).ok())
            .and_then(|s| serde_json::from_str(&s).ok());
        let snap_agents = snap
            .as_ref()
            .and_then(|v| v.get("agents"))
            .and_then(|v| v.as_array())
            .cloned()
            .unwrap_or_default();

        let now_ms = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_millis() as u64)
            .unwrap_or(0);
        let mut any_ctx = false;
        let mut any_hold = false;
        const MAX_ROWS: usize = 24;
        let rows: Vec<String> = if !snap_agents.is_empty() {
            snap_agents
                .iter()
                .take(MAX_ROWS)
                .filter_map(|a| {
                    let id = a.get("id").and_then(|v| v.as_str())?;
                    let pname = a.get("name").and_then(|v| v.as_str()).unwrap_or(id);
                    let role = a
                        .get("role")
                        .and_then(|v| v.as_str())
                        .filter(|s| !s.is_empty())
                        .unwrap_or("agent");
                    let active = match a.get("lastActiveSecAgo").and_then(|v| v.as_u64()) {
                        Some(sec) => format!("active {}", format_ago_sec(sec)),
                        None => "no activity yet".to_string(),
                    };
                    let mut bits = vec![role.to_string(), active];
                    if a.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false) {
                        bits.push("Sleeping".to_string());
                    }
                    if let Some(tok) = a.get("tokens").and_then(|v| v.as_u64()).filter(|&t| t > 0) {
                        bits.push(format!("{}k tok", (tok as f64 / 1000.0).round() as u64));
                    }
                    if let Some(usd) = a.get("usd").and_then(|v| v.as_f64()).filter(|&u| u > 0.0) {
                        bits.push(format!("${usd:.2}"));
                    }
                    if let Some(inq) = a.get("inboxBacklog").and_then(|v| v.as_u64()).filter(|&n| n > 0) {
                        bits.push(format!("inbox {inq}"));
                    }
                    if let Some(br) = a
                        .get("breaker")
                        .and_then(|v| v.as_str())
                        .filter(|s| !s.is_empty() && !matches!(*s, "ok" | "none" | "healthy"))
                    {
                        bits.push(format!("breaker {br}"));
                    }
                    if a.get("isGod").and_then(|v| v.as_bool()).unwrap_or(false) || id == agent_id {
                        bits.push("you".to_string());
                    }
                    if a.get("onHold").and_then(|v| v.as_bool()).unwrap_or(false) {
                        bits.push("ON HOLD — 1:1 with the human".to_string());
                        any_hold = true;
                    }
                    if let Some(cw) = contexts.get(id)
                        && cw.limit > 0
                    {
                        let pct = ((cw.tokens as f64 / cw.limit as f64) * 100.0).round() as u64;
                        bits.push(format!("ctx {}%", pct.min(100)));
                        any_ctx = true;
                    }
                    Some(format!("{id} \"{pname}\" ({})", bits.join(", ")))
                })
                .collect()
        } else {
            Vec::new()
        };

        if rows.is_empty() {
            None
        } else {
            let total = snap_agents.len();
            let more = if total > rows.len() {
                format!(" +{} more", total - rows.len())
            } else {
                String::new()
            };
            let snap_age = snap
                .as_ref()
                .and_then(|s| s.get("ts"))
                .and_then(|v| v.as_u64())
                .map(|ts| format_ago_sec(now_ms.saturating_sub(ts) / 1000))
                .unwrap_or_else(|| "unknown".to_string());
            let ctx_note = if any_ctx {
                "`ctx NN%` = live window occupancy; absent = not yet reported (unknown, not empty). "
            } else {
                ""
            };
            let hold_note = if any_hold {
                "An agent marked `ON HOLD — 1:1 with the human` is in direct conversation with the human: do NOT message it or send it work. "
            } else {
                ""
            };
            Some(format!(
                "[LIVE ROSTER — auto-injected from {fleet_path}, snapshot {snap_age}] {total} ACTIVE agent(s): {}.{} This is the CURRENT floor and it SUPERSEDES any roster earlier in this conversation — agents you remember that are absent here have been archived or stopped, so do not message them. {ctx_note}{hold_note}Route work to someone on this list before spawning anyone new; when hiring temps for parallel/unmatched work, write $HIVE_ROOT/spawn-requests/<id>.json (never use CLI-internal Task/Agent subagent tools).",
                rows.join("; "),
                more,
            ))
        }
    } else {
        None
    };
    (standing_goal, response_style, identity, roster_ctx)
}

pub fn ensure_extra_path_entries(existing: Option<String>) -> String {
    let mut seen = HashSet::new();
    let mut parts: Vec<PathBuf> = Vec::new();
    let mut push_dir = |p: PathBuf| {
        let key = p.to_string_lossy().into_owned();
        if !key.is_empty() && seen.insert(key) {
            parts.push(p);
        }
    };
    if let Some(cur) = existing {
        for p in std::env::split_paths(&cur) {
            push_dir(p);
        }
    }
    #[cfg(not(windows))]
    for sys in [
        "/opt/homebrew/bin",
        "/home/linuxbrew/.linuxbrew/bin",
        "/usr/local/bin",
        "/usr/bin",
        "/bin",
    ] {
        push_dir(PathBuf::from(sys));
    }
    if let Some(home) = dirs::home_dir() {
        for rel in [".local/bin", ".cargo/bin", ".bun/bin", ".npm-global/bin", ".grok/bin"] {
            push_dir(home.join(rel));
        }
    }
    std::env::join_paths(parts)
        .map(|os| os.to_string_lossy().into_owned())
        .unwrap_or_default()
}

#[cfg(test)]
mod tests {
    #[test]
    fn selects_the_open_code_interface_advertised_by_the_cli() {
        use super::opencode_ui_flag;

        assert_eq!(opencode_ui_flag("  --standalone  legacy\n  --mini  current"), Some("--mini"));
        assert_eq!(opencode_ui_flag("  --standalone  legacy"), Some("--standalone"));
        assert_eq!(opencode_ui_flag("  --miniature  unrelated"), None);
    }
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
CODEX_HOME = "/Users/altan/.codex"

[mcp_servers.rust-anything]
command = "/Users/altan/.cargo/bin/rust-anything"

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
    fn apply_auto_mode_flags_gates_provider_flags_by_auto_mode() {
        let mut oc = vec!["-m".to_string(), "opencode/big-pickle".to_string()];
        super::apply_auto_mode_flags("opencode", "opencode", &mut oc, true);
        assert_eq!(oc, ["-m", "opencode/big-pickle", "--auto"]);
        super::apply_auto_mode_flags("opencode", "opencode", &mut oc, false);
        assert_eq!(oc, ["-m", "opencode/big-pickle"]);

        let mut claude_args = Vec::new();
        super::apply_auto_mode_flags("claude", "claude", &mut claude_args, true);
        assert_eq!(claude_args, ["--permission-mode", "bypassPermissions"]);

        let mut codex_args = Vec::new();
        super::apply_auto_mode_flags("codex", "codex", &mut codex_args, true);
        assert_eq!(codex_args, ["-a", "never", "-s", "workspace-write"]);

        let mut shell_args = Vec::new();
        super::apply_auto_mode_flags("claude", "/bin/sh", &mut shell_args, true);
        assert!(shell_args.is_empty());
    }

    #[test]
    fn ensure_loopback_no_proxy_merges_loopback_hosts() {
        let mut env = std::collections::HashMap::new();
        env.insert("NO_PROXY".to_string(), "corp.internal,127.0.0.1".to_string());
        super::ensure_loopback_no_proxy(&mut env);
        let val = env.get("NO_PROXY").unwrap();
        assert_eq!(val, "corp.internal,127.0.0.1,localhost,::1");
        assert_eq!(env.get("no_proxy").unwrap(), val);
    }
}
