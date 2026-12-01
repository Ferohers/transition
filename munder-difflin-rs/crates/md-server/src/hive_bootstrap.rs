//! Hive filesystem bootstrap: writes `COMMANDS.md`, refreshes `fleet.json`,
//! initializes per-agent inbox/outbox/spawn-requests/memory directories, and
//! injects provider env vars, hooks, sandbox roots, and initial `seedPrompt`.

use crate::provider_bridges::{
    install_antigravity_workspace_config, install_claude_hooks_settings, install_codex_home,
    install_gemini_hooks, install_grok_hooks, install_opencode_config_content, install_pi_hooks,
    resolve_agent_mcp_servers, resolve_agent_skill_prefs, sanitize_stale_electron_hooks,
    sync_agent_skills,
};
use crate::state::AppState;
use md_core::config::expand_tilde;
use md_core::repo_fs::is_safe_id;
use md_pty::manager::SpawnOptions;
use serde_json::{Map, Value, json};
use std::collections::{HashMap, HashSet};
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
    let now_ms = md_core::time::now_ms();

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
            let now_ms = md_core::time::now_ms();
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
    md_providers::apply_auto_mode_flags(provider, &opts.command, &mut opts.args, auto_mode);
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
                install_antigravity_workspace_config(&cwd_expanded, &mcp_servers);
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
            Some(&cwd_expanded),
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

        let now_ms = md_core::time::now_ms();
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
    #[test]
    fn apply_auto_mode_flags_gates_provider_flags_by_auto_mode() {
        let mut oc = vec!["-m".to_string(), "opencode/big-pickle".to_string()];
        md_providers::apply_auto_mode_flags("opencode", "opencode", &mut oc, true);
        assert_eq!(oc, ["-m", "opencode/big-pickle", "--auto"]);
        md_providers::apply_auto_mode_flags("opencode", "opencode", &mut oc, false);
        assert_eq!(oc, ["-m", "opencode/big-pickle"]);

        let mut claude_args = Vec::new();
        md_providers::apply_auto_mode_flags("claude", "claude", &mut claude_args, true);
        assert_eq!(claude_args, ["--permission-mode", "bypassPermissions"]);

        let mut codex_args = Vec::new();
        md_providers::apply_auto_mode_flags("codex", "codex", &mut codex_args, true);
        assert_eq!(codex_args, ["-a", "never", "-s", "workspace-write"]);

        let mut shell_args = Vec::new();
        md_providers::apply_auto_mode_flags("claude", "/bin/sh", &mut shell_args, true);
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
