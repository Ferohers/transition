//! Hive filesystem bootstrap: writes `COMMANDS.md`, refreshes `fleet.json`,
//! initializes per-agent inbox/outbox/spawn-requests/memory directories, and
//! injects provider env vars, hooks, sandbox roots, and initial `seedPrompt`.

use crate::provider_bridges::{
    install_antigravity_workspace_config, install_opencode_config_content,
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
    ["--standalone", "--mini"].into_iter().find(|flag| {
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

pub use crate::hive_commands_md::{ensure_agent_hive_dirs, write_commands_md};
pub(crate) use md_core::repo_fs::atomic_write_string;

fn list_agent_effective_skills(hive_root: &Path, agent_id: &str, provider: &str) -> Vec<String> {
    if !is_safe_id(agent_id) {
        return Vec::new();
    }
    let caps = md_providers::capabilities_for(provider, None);
    let Some(subpath) = caps.agent_skill_subpath.as_deref() else {
        return Vec::new();
    };
    let dir = hive_root.join("agents").join(agent_id).join(subpath);
    let Ok(entries) = fs::read_dir(&dir) else {
        return Vec::new();
    };
    let mut skills: Vec<String> = entries
        .flatten()
        .filter_map(|e| {
            let p = e.path();
            if !p.is_dir() {
                return None;
            }
            let name = p.file_name()?.to_str()?;
            if name.starts_with('.') {
                return None;
            }
            Some(name.to_string())
        })
        .collect();
    skills.sort();
    skills
}

fn builtin_mcp_names() -> Vec<String> {
    let mut builtin_mcps: Vec<String> = crate::provider_bridges::builtin_mcp_entries()
        .into_iter()
        .map(|(id, _, _)| id)
        .collect();
    builtin_mcps.sort();
    builtin_mcps.dedup();
    builtin_mcps
}

fn cached_role_templates_summary() -> &'static [Value] {
    static CACHE: std::sync::OnceLock<Vec<Value>> = std::sync::OnceLock::new();
    CACHE
        .get_or_init(|| {
            let Some(root) = crate::routes_catalog::resources_root() else {
                return Vec::new();
            };
            let tpl_dir = root.join("agent-templates");
            let Ok(entries) = fs::read_dir(&tpl_dir) else {
                return Vec::new();
            };
            let mut paths: Vec<PathBuf> = entries
                .flatten()
                .map(|e| e.path())
                .filter(|p| p.extension().and_then(|s| s.to_str()) == Some("json"))
                .collect();
            paths.sort();
            let mut out = Vec::new();
            for path in paths {
                let Ok(raw) = fs::read_to_string(&path) else {
                    continue;
                };
                let Ok(doc) = serde_json::from_str::<Value>(&raw) else {
                    continue;
                };
                let Some(id) = doc
                    .get("id")
                    .and_then(Value::as_str)
                    .or_else(|| {
                        path.file_stem()
                            .and_then(|s| s.to_str())
                            .map(|s| s.strip_suffix(".agent").unwrap_or(s))
                    })
                else {
                    continue;
                };
                let name = doc.get("name").and_then(Value::as_str).unwrap_or(id);
                let description = doc.get("description").and_then(Value::as_str).unwrap_or("");
                let mut mcps: Vec<String> = doc
                    .get("profiles")
                    .and_then(|p| p.get("opencode"))
                    .and_then(|o| o.get("mcpServers"))
                    .and_then(|m| m.get("catalog"))
                    .and_then(Value::as_array)
                    .map(|arr| {
                        arr.iter()
                            .filter_map(Value::as_str)
                            .map(ToString::to_string)
                            .collect()
                    })
                    .unwrap_or_default();
                mcps.sort();
                mcps.dedup();
                let mut skills: Vec<String> = doc
                    .get("profiles")
                    .and_then(|p| p.get("opencode"))
                    .and_then(|o| o.get("skills"))
                    .and_then(|s| s.get("catalog"))
                    .and_then(Value::as_array)
                    .map(|arr| {
                        arr.iter()
                            .filter_map(Value::as_str)
                            .map(ToString::to_string)
                            .collect()
                    })
                    .unwrap_or_default();
                skills.sort();
                skills.dedup();
                let mut capabilities: Vec<String> = doc
                    .get("configs")
                    .and_then(|c| c.get("capabilities"))
                    .and_then(Value::as_array)
                    .map(|arr| {
                        arr.iter()
                            .filter_map(Value::as_str)
                            .map(str::trim)
                            .filter(|s| !s.is_empty())
                            .map(ToString::to_string)
                            .collect()
                    })
                    .unwrap_or_default();
                capabilities.sort();
                capabilities.dedup();
                let mut row = Map::new();
                row.insert("id".to_string(), Value::String(id.to_string()));
                row.insert("name".to_string(), Value::String(name.to_string()));
                if !description.is_empty() {
                    row.insert("description".to_string(), Value::String(description.to_string()));
                }
                if !capabilities.is_empty() {
                    row.insert("capabilities".to_string(), json!(capabilities));
                }
                if !mcps.is_empty() {
                    row.insert("mcps".to_string(), json!(mcps));
                }
                if !skills.is_empty() {
                    row.insert("skills".to_string(), json!(skills));
                }
                out.push(Value::Object(row));
            }
            out
        })
        .as_slice()
}

pub(crate) fn read_global_opencode_mcp_servers() -> std::collections::BTreeMap<String, Value> {
    let xdg = std::env::var_os("XDG_CONFIG_HOME").map(PathBuf::from);
    let Some(dir) = md_providers::opencode_config::user_config_dir(dirs::home_dir().as_deref(), xdg.as_deref()) else {
        return std::collections::BTreeMap::new();
    };
    let mut servers_by_name = std::collections::BTreeMap::<String, Option<Value>>::new();
    for file in ["opencode.json", "opencode.jsonc"] {
        let Ok(raw) = fs::read_to_string(dir.join(file)) else { continue };
        let Ok(doc) = json5::from_str::<Value>(&raw) else { continue };
        let Some(map) = doc.get("mcp").and_then(|m| m.get("servers").or(Some(m))).and_then(Value::as_object) else { continue };
        for (name, cfg) in map {
            if name == "servers" || !cfg.is_object() || name.eq_ignore_ascii_case("playwright") || name.eq_ignore_ascii_case("chrome-devtools") {
                continue;
            }
            let disabled = cfg.get("disabled").and_then(Value::as_bool).unwrap_or(false)
                || cfg.get("enabled").and_then(Value::as_bool) == Some(false);
            servers_by_name.insert(name.clone(), (!disabled).then(|| cfg.clone()));
        }
    }
    servers_by_name.into_iter().filter_map(|(name, cfg)| cfg.map(|v| (name, v))).collect()
}

pub(crate) fn read_authenticated_opencode_mcp_names() -> std::collections::HashSet<String> {
    let mut out = std::collections::HashSet::new();
    let data_dir = std::env::var_os("XDG_DATA_HOME")
        .map(PathBuf::from)
        .or_else(|| dirs::home_dir().map(|h| h.join(".local/share")));
    let Some(base) = data_dir else {
        return out;
    };
    let oc_dir = base.join("opencode");
    // 1. Legacy/v1 JSON store (`mcp-auth.json`)
    if let Ok(raw) = fs::read_to_string(oc_dir.join("mcp-auth.json"))
        && let Ok(doc) = serde_json::from_str::<Value>(&raw)
        && let Some(map) = doc.as_object()
    {
        for (name, val) in map {
            let Some(obj) = val.as_object() else {
                continue;
            };
            let has_tokens = obj
                .get("tokens")
                .and_then(Value::as_object)
                .is_some_and(|t| !t.is_empty())
                || obj
                    .get("accessToken")
                    .and_then(Value::as_str)
                    .is_some_and(|s| !s.trim().is_empty())
                || obj
                    .get("access_token")
                    .and_then(Value::as_str)
                    .is_some_and(|s| !s.trim().is_empty());
            if has_tokens {
                out.insert(name.clone());
            }
        }
    }
    // 2. OpenCode v2 SQLite store (`opencode.db` `credential` table — P0.4)
    let db_path = oc_dir.join("opencode.db");
    for label in md_db::provider_dbs::opencode_authenticated_mcp_labels(&db_path) {
        out.insert(label);
    }
    out
}

fn classify_office_mcps(state: Option<&AppState>) -> (Vec<String>, Vec<String>, Vec<String>) {
    let global_map = read_global_opencode_mcp_servers();
    let global: Vec<String> = global_map.keys().cloned().collect();
    let authed = read_authenticated_opencode_mcp_names();
    let obs_needs = state.map(crate::routes_diagnostics::observed_needs_auth_mcps).unwrap_or_default();
    let specs = crate::provider_bridges::builtin_mcp_auth_specs();
    let mut ready = Vec::new();
    let mut needs_auth = Vec::new();
    for (name, cfg) in &global_map {
        let is_remote = cfg.get("type").and_then(Value::as_str) == Some("remote") || cfg.get("url").is_some();
        let no_auth = cfg.get("oauth").and_then(Value::as_bool) == Some(false);
        let url_login = cfg.get("url").and_then(Value::as_str)
            .is_some_and(|u| u.contains("?login") || u.to_ascii_lowercase().contains("oauth"));
        let known_oauth = specs.iter().any(|(id, rem, _)| *rem && id.eq_ignore_ascii_case(name));
        let is_authed = authed.iter().any(|a| a.eq_ignore_ascii_case(name));
        let live_needs_auth = obs_needs.contains_key(&name.to_ascii_lowercase());
        if !live_needs_auth && (!is_remote || no_auth || is_authed || (!known_oauth && !url_login)) {
            ready.push(name.clone());
        } else {
            needs_auth.push(name.clone());
        }
    }
    for (id, is_remote, req_env) in specs {
        if id.eq_ignore_ascii_case("playwright") || id.eq_ignore_ascii_case("chrome-devtools")
            || global.iter().any(|g| g.eq_ignore_ascii_case(&id))
        {
            continue;
        }
        let is_ready = if is_remote {
            !obs_needs.contains_key(&id.to_ascii_lowercase())
                && authed.iter().any(|a| a.eq_ignore_ascii_case(&id))
        } else if !req_env.is_empty() {
            req_env.iter().all(|k| std::env::var(k).ok().is_some_and(|v| !v.trim().is_empty()))
        } else { true };
        if is_ready { ready.push(id); } else { needs_auth.push(id); }
    }
    ready.sort(); ready.dedup();
    needs_auth.sort(); needs_auth.dedup();
    (ready, needs_auth, global)
}

fn build_office_capabilities_summary(state: &AppState) -> Value {
    let (ready, needs_auth, global) = classify_office_mcps(Some(state));
    let mut roles = Vec::new();
    crate::routes_catalog::collect_templates_from(
        &crate::routes_agent_file::user_templates_dir(state), false, &mut roles,
    );
    roles.extend_from_slice(cached_role_templates_summary());
    let config = state.config.lock().read();
    let overrides = config.extra.get("roleProfileOverrides");
    let mut seen = std::collections::HashSet::new();
    roles.retain(|role| role["id"].as_str().is_some_and(|id| seen.insert(id.to_owned())));
    for role in &mut roles {
        let Some(id) = role["id"].as_str() else { continue };
        let settings = overrides.and_then(|all| all.get(id));
        if role["builtIn"] != false && settings.is_none() { continue; }
        let Some(file) = crate::routes_catalog::read_base_template_file(state, id) else { continue };
        let file = crate::role_profiles::with_overrides(file, settings.unwrap_or(&Value::Null));
        let mut profiles = Map::new();
        for engine in ["opencode", "antigravity"] {
            let resolved = Value::Object(crate::routes_agent_file_plan::overlay_profile(&file, engine));
            profiles.insert(engine.to_owned(), json!({
                "skills": resolved["skills"]["catalog"], "mcps": resolved["mcpServers"]["catalog"]
            }));
        }
        role["skills"] = profiles["opencode"]["skills"].clone();
        role["mcps"] = profiles["opencode"]["mcps"].clone();
        role["profiles"] = Value::Object(profiles);
    }
    json!({
        "readyMcps": ready,
        "catalogNeedsAuthMcps": needs_auth,
        "builtinMcps": builtin_mcp_names(),
        "globalMcps": global,
        "managedBrowser": true,
        "managedBrowserPersistent": crate::browser_manage::is_persistent_shared(&config),
        "roleTemplates": roles,
        "tempShortcuts": crate::temp_shortcuts::fleet_shortcuts_summary(&config),
    })
}

pub fn sync_fleet_json(state: &AppState) {
    let _writer = state.fleet_sync.writer.lock();
    let Some(home) = state.harness_home() else {
        return;
    };
    state.sync_hive_home();
    let hive_root = home.join("hive");
    if fs::create_dir_all(&hive_root).is_err() {
        return;
    }
    write_commands_md(&hive_root);

    let floor_mcp = crate::routes_diagnostics::collect_floor_mcp_summary(state);
    let floor_mcp_agents = floor_mcp.get("agents").and_then(|v| v.as_object());
    let (reg, reader, ledger) = {
        let mut hive = state.hive.lock();
        (hive.registry(), hive.mail_reader(), hive.tasks())
    };
    let mut inbox_backlogs = std::collections::HashMap::new();
    if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
        for id in agents.keys() {
            inbox_backlogs.insert(id.clone(), reader.inbox(id).len());
        }
    }
    let contexts = state.hooks.context_by_id.lock().clone();
    let models = state.hooks.model_by_id.lock().clone();
    let last_active_map = state.hooks.last_active_ts_by_id.lock().clone();
    let ptys = state.pty.list();
    let workers = state.workers.lock().clone();
    let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    let structured_workers: std::collections::HashSet<String> = workers.iter()
        .filter(|w| w.command.starts_with("structured:"))
        .map(|w| w.worker_id.clone()).collect();
    let usage_and_ctx_by_id: std::collections::HashMap<
        String,
        (md_hive::usage::AgentUsage, Option<u64>),
    > = crate::routes_usage_memory_kg::collect_agent_usage_and_context_rows(state)
        .into_iter()
        .map(|(id, u, ctx)| (id, (u, ctx)))
        .collect();
    let now_ms = md_core::time::now_ms();

    let mut god_id: Option<String> = None;
    let mut rows = Vec::new();
    if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
        let mut keys: Vec<&String> = agents.keys().collect();
        keys.sort();
        for id in keys {
            let info = &agents[id];
            let is_god =
                info.get("isGod").and_then(|v| v.as_bool()).unwrap_or(false) || id == "god";
            if is_god && god_id.is_none() {
                god_id = Some(id.clone());
            }
            let is_temp = info
                .get("isTemp")
                .and_then(|v| v.as_bool())
                .unwrap_or(false)
                || id.starts_with("worker-");
            let archived = info
                .get("archived")
                .and_then(|v| v.as_bool())
                .unwrap_or(false);
            let name = info.get("name").and_then(|v| v.as_str()).unwrap_or(id);
            if !archived {
                ensure_agent_hive_dirs(&hive_root, id, name);
            }
            let running = structured_workers.contains(id) || ptys.iter().any(|p| p.id == format!("pty-{id}"));
            let sleeping = info
                .get("sleeping")
                .and_then(|v| v.as_bool())
                .unwrap_or(false)
                && !running;
            let stopped = !running && !sleeping;
            if archived || stopped {
                continue;
            }
            let provider = info
                .get("provider")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .unwrap_or("unknown");
            let (u, oc_ctx) = usage_and_ctx_by_id
                .get(id)
                .map(|(u, ctx)| (Some(u.clone()), *ctx))
                .unwrap_or((None, None));
            let tokens = u
                .as_ref()
                .map(|x| {
                    x.input_tokens + x.output_tokens + x.cache_read_tokens + x.cache_write_tokens
                })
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
                    let limit = crate::routes_usage_memory_kg::opencode_model_context_limit(None, model_name);
                    md_hive::hooks::ContextSnapshot {
                        agent_id: id.clone(),
                        tokens: tok,
                        limit,
                        ts: now_ms,
                    }
                })
            }).map(|mut context| {
                let model = models.get(id).map(String::as_str)
                    .or_else(|| info["model"].as_str());
                if let Some(limit) = state.delivery.native.context_limit(id, model) {
                    context.limit = limit;
                }
                context
            });
            let ctx_pct = ctx.as_ref().and_then(|c| {
                if c.limit > 0 {
                    Some((((c.tokens as f64 / c.limit as f64) * 100.0).round() as u64).min(100))
                } else {
                    None
                }
            });
            let inbox_backlog = inbox_backlogs.get(id).copied().unwrap_or(0);
            let last_ts = match (
                u.as_ref().map(|x| x.as_of).filter(|&t| t > 0),
                last_active_map.get(id).copied(),
            ) {
                (Some(a), Some(b)) => Some(a.max(b)),
                (Some(a), None) => Some(a),
                (None, Some(b)) => Some(b),
                (None, None) => None,
            };
            let last_active_sec_ago = last_ts.map(|t| now_ms.saturating_sub(t) / 1000);
            let status = if sleeping {
                "sleeping"
            } else if let Some(worker) = workers.iter().find(|worker| worker.worker_id == *id) {
                crate::worker_lifecycle::worker_activity(state, worker, tasks, now_ms).0
            } else {
                info.get("status")
                    .and_then(|v| v.as_str())
                    .unwrap_or("idle")
            };
            let (mcp_servers_val, mcp_connected_val) = if is_god {
                (json!([]), Value::Null)
            } else if let Some(entry) = floor_mcp_agents.and_then(|m| m.get(id)) {
                (
                    entry.get("configured").cloned().unwrap_or_else(|| json!([])),
                    entry.get("connected").cloned().unwrap_or_else(|| json!([])),
                )
            } else {
                let mut configured: Vec<String> = crate::routes_hive::dispatch_mcp_ids(state, id, &[])
                    .into_iter()
                    .collect();
                configured.sort();
                (json!(configured), json!([]))
            };
            let effective_skills = list_agent_effective_skills(&hive_root, id, provider);
            let mut row = json!({
                "id": id,
                "name": name,
                "role": info.get("role").and_then(|v| v.as_str()).unwrap_or(""),
                "capabilities": info["capabilities"],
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
                "breaker": state.breaker.lock().state_for(id).level,
                "tokens": tokens,
                "usd": usd,
                "sessionUsd": usd,
                "lastActiveSecAgo": last_active_sec_ago,
                "contextTokens": ctx.as_ref().map(|c| c.tokens),
                "contextLimit": ctx.as_ref().map(|c| c.limit),
                "contextPct": ctx_pct,
                "inboxBacklog": inbox_backlog,
                "mcpServers": mcp_servers_val,
                "skills": effective_skills,
            });
            if is_god {
                if let Some(obj) = row.as_object_mut() {
                    obj.insert("mcpAccess".to_string(), Value::String("delegates".to_string()));
                }
            } else if let Some(obj) = row.as_object_mut() {
                obj.insert("mcpConnected".to_string(), mcp_connected_val);
            }
            rows.push(row);
        }
    }

    let doc = json!({
        "ts": now_ms,
        "godId": god_id,
        "hiveRoot": hive_root.to_string_lossy().into_owned(),
        "officeCapabilities": build_office_capabilities_summary(state),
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
        "For resumed or multi-stage work, use relevant notes from `{hr}/memory-index.md`. Before a pause or long operation, checkpoint the task ID, verified findings, evidence paths and next step in `{agent_dir}/memory.md`. Keep hard constraints under `# Rules`."
    );

    if is_god {
        use crate::hive_commands_md::MANAGED_WORK_GUIDANCE;
        format!(
            r#"YOU ARE THE ORCHESTRATOR (AGENT_ID: `god`, name: {name}). Host environment: `{platform}` (`{arch}`). Workspace: `{cwd}`. HIVE_ROOT: `{hr}`.
You run the office; you do not do the work yourself. Own decomposition, dispatch, sign-offs, conflicts, integration, and final QA. Do not perform specialist implementation or MCP setup/use tasks yourself: delegate them to a suitable floor agent or hire a temp with the needed role, skills, and MCPs. You may inspect readiness and report blockers; ask the human only for critical authorization, credentials, or decisions.
1. KNOW THE FLOOR. Use `md-hive status` when you need the current owners, queues or open questions. Look up `officeCapabilities` (`readyMcps`, `catalogNeedsAuthMcps`, `roleTemplates`) in `{hr}/fleet.json` when selecting a specialist or checking what MCPs are ready without sign-in. Check live readiness at `$MD_SERVER_URL/api/v1/diagnostics/mcp/<assignee-id>` when a task needs a native MCP. You inspect capabilities and delegate; workers run the MCPs and skills. Choose `graphic-designer` for standalone graphics (give a crisp creative brief — subject, mood/setting, exact copy, dimensions — and let AGY render the finished artwork, typography, and wordmarks in one pass; never ask for Python/Pillow cropping or zoom checks, and if a required asset/crop doesn't fit, ask the human via `md-hive ask` instead of scripting/scraping it) and `brand-and-graphic-designer` for brand kit work. Managed browser access uses `$MD_BROWSER_CLI`.
2. DELEGATE. {MANAGED_WORK_GUIDANCE} Add a separate QA card when the work requires independent review. The server sends each ready handoff. Read the report and artifacts before signing off. Dispatch post-sign-off changes with `--follow-up <completed-task-id>`. Name the files or commit in the brief. Use `md-hive inbox --claim` to collect replies and `md-hive inbox --ack <receipt>` once handled.
3. OWN TASKS & QUESTIONS. `{hr}/board.md` is auto-generated from `{hr}/tasks.json` by the server — do not waste turns hand-editing `board.md`. Prefer `md-hive dispatch`, `md-hive ask --task <id> --question "..."`, and `md-hive complete --task <id> --summary "..."` over manual JSON edits. When you ask the human for missing critical specs (`md-hive ask` / `humanQA`), WAIT for the human reply rather than racing down an unconfirmed fallback branch. In user-facing updates, refer to questions by title and assignee. Use generated IDs for tool calls and when the user asks for them.
4. PROJECT FOLDERS: Every agent gets its own private folder under `{projects_dir}` automatically; never point two agents at the same folder unless they must edit the same files. The brand kit is pre-created at `{projects_dir}/brandkit` (logo/, colors/, fonts/, guidelines/, assets/): tell agents that exact path and never recreate it elsewhere. Keep new project folders and deliverables under `{projects_dir}`. `{hr}/drops/` and `{hr}/attachments/` are read-only attachment inboxes—never write outputs there. For any task that produces files, reports, or screenshots, create `{projects_dir}/<short-name>` first, use it as the command working directory, pass it as `"cwd"` when delegating, and include exact relative paths (`hive/projects/<short-name>/<file>`) in your reply after verifying they exist.
5. STARTING A TEMP: Run `md-hive temp --request <stable-id> --template <role> --cwd <project> --objective <brief>`. When the request matches an enabled shortcut in `{hr}/fleet.json` (`officeCapabilities.tempShortcuts`), use `md-hive temp --request <stable-id> --shortcut <id> --objective <short literal brief>` (add `--cwd`/`--artifact` only for file shortcuts) — do NOT invent extra probes, `evidence/` folders, or receipt files. When a shortcut returns a verified result/link matching its `deliverableContract` (with `acceptResultAsFinal: true`), accept it as final and reply to the human immediately — NEVER open a browser, take screenshots, or re-verify the link unless the human asked. Use the returned taskId for dependent work. If queued, check `md-hive temp --request <stable-id> --status` when needed and yield. Use the spawn-requests/ procedure in COMMANDS.md for replacements and advanced options.
6. ADDING A LASTING AGENT: For a persistent specialist that stays on the roster, write ONE JSON file into `{hr}/hire-requests/<id>.json` with `"spec":"munder-difflin/hire@1"` and flat fields:
   `{{"spec":"munder-difflin/hire@1","name":"...","description":"<role>","goal":"...","provider":"opencode","cwd":"{projects_dir}/<short-name>","isolate":true}}`
   (optional `"agentFile"`, `"model"`, `"character"`, `"accent"`, `"capabilities"`; accepted requests move to `hire-requests/.done/` and notify your inbox and the human's Inbox). Respects Settings -> Autonomy & Budgets (`orchestratorMayAddLasting`); while disabled, requests wait in `hire-requests/`.
7. MESSAGING & ESCALATION: Send messages by writing ONE `.json` file to `{agent_dir}/outbox/<msg-id>.json` (`{{"to":"<agentId|broadcast|human>","act":"request|inform|done|ask|propose|note","subject":"...","body":"..."}}`). After dispatching to workers, yield your turn instead of running shell `sleep` polling loops—the server wakes you automatically when outbox replies arrive. For a different project or model, request a scoped temp or ask the operator to update the assignee in Office. Read `{hr}/PROTOCOL.md` and `{hr}/COMMANDS.md` for full schemas.
8. SKILL PROPOSALS. Use Skill discovery in `{hr}/COMMANDS.md` to triage missing-skill proposals in your Inbox. Forward suitable methods to the operator for approval. Keep ownership and any changes to scope on the task board.
9. PLAIN HUMAN LANGUAGE. When speaking to the human (chat, Ask Me questions, summaries), always use display names (e.g. "Graphic Designer"), never raw agent/card IDs (`graphic-designer-...`, `ask-god-out-...`), raw JSON (`{{"tasks":[]}}`), or internal CLI/file plumbing (`md-hive ...`, `tasks.json`, `hive/projects/agents/...`) unless asked. Do not ask the human a blocking question merely because a newly hired specialist booted idle.
10. {shared_memory}"#
        )
    } else if is_temp {
        let job_line = role
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(|r| format!("Your objective: {r}\n"))
            .unwrap_or_default();
        format!(
            "[HIVE BOOTSTRAP]\nYour AGENT_ID is `temp` (`{agent_id}`, name: {name}). Host: `{platform}` (`{arch}`). Workspace: `{cwd}`. HIVE_ROOT: `{hr}`.\n{job_line}YOU ARE A TEMP: complete this one job and follow the completion instructions in its brief.\n- Full protocol: `{hr}/PROTOCOL.md` & `{hr}/COMMANDS.md`.\n- {shared_memory}"
        )
    } else {
        let role_line = role
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(|r| format!("Your role/goal: {r}\n"))
            .unwrap_or_default();
        format!(
            "[HIVE BOOTSTRAP]\nYour AGENT_ID is `{agent_id}` (name: {name}). Host: `{platform}` (`{arch}`). Workspace: `{cwd}`. HIVE_ROOT: `{hr}`.\n{role_line}- Start from the assignment. Use `md-hive inbox --claim` to read mail when notified and `md-hive inbox --ack <receipt>` to acknowledge it. Inline assignments are already in the session. If no task or mail is waiting at boot, stay quietly ready without sending an idle-boot ping.\n- Report completion with `md-hive complete --task <id> --summary \"...\"` and one `--artifact <path>` per output. Use `md-hive ask --task <id> --question \"...\"` for a blocking question.\n- Brand Kit files under `{hr}/projects/brandkit` may be edited only when God authorizes the exact files on the active card.\n- Look up other Office commands in `{hr}/COMMANDS.md` when needed.\n- {shared_memory}"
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
    let provider_kind = md_core::domain::ProviderKind::parse(provider);
    if !matches!(
        provider_kind,
        Some(md_core::domain::ProviderKind::OpenCode | md_core::domain::ProviderKind::Antigravity)
    ) {
        return Err(format!(
            "Unsupported office engine '{provider}'. Choose OpenCode or Agy."
        ));
    }
    let provider = provider_kind.map(|kind| kind.as_str()).unwrap_or(provider);
    let Some(home) = state.harness_home() else {
        return Ok(None);
    };
    state.sync_hive_home();
    let hive_root = home.join("hive");
    let _ = fs::create_dir_all(hive_root.join("projects"));
    let _ = state.hive.lock().ensure_hive();
    write_commands_md(&hive_root);
    ensure_agent_hive_dirs(&hive_root, agent_id, name);

    let agent_dir_path = hive_root.join("agents").join(agent_id);
    let requested_cwd = expand_tilde(&opts.cwd);
    let project = requested_cwd.canonicalize().ok();
    let cwd_disp = project.as_ref().unwrap_or(&requested_cwd).to_string_lossy().into_owned();
    if is_safe_id(agent_id) {
        let role_label = if is_god {
            "orchestrator (god)"
        } else {
            role.filter(|s| !s.trim().is_empty()).unwrap_or("agent")
        };
        let identity_body = if is_god {
            let (ready, needs_auth, global) = classify_office_mcps(Some(state));
            let fmt_list = |xs: &[String]| {
                if xs.is_empty() {
                    "none".to_string()
                } else {
                    xs.join(", ")
                }
            };
            let ready_list = fmt_list(&ready);
            let global_list = fmt_list(&global);
            let needs_auth_list = fmt_list(&needs_auth);
            format!(
                "# {name} ({agent_id})\n- Role: {role_label}\n- Working directory: {cwd_disp}\n- Workspace boundary: ONLY inspect and work inside `{cwd_disp}` and `$HIVE_ROOT`. Never list, search, read, or reuse files from sibling folders in `$HOME` (such as older office workspaces).\n- You are the **god / orchestrator**. Coordinate the floor, delegate execution to agents or temps, and own decomposition, sign-offs, and final QA.\n- Office capabilities: Ready now (no extra auth needed): `{ready_list}` | Global OpenCode MCPs: `{global_list}` | Managed browser: `\"$MD_BROWSER_CLI\" browse` | Available in catalog (requires user OAuth/API key — do NOT assume connected unless listed in Ready now): `{needs_auth_list}`. See `fleet.json` `officeCapabilities.roleTemplates` (each entry lists `id`, `description`, `skills`, and `mcps`). Always pick the closest `agentFile` from `roleTemplates` when spawning a temp (e.g. `research-analyst`, `brand-and-graphic-designer`) so it inherits the right domain skills. For a model switch on existing temp work use taskId, replaceWorkerId, and model in the same spawn request; see COMMANDS.md. NEVER spawn an exploratory temp just to probe whether capabilities exist; only require a catalog MCP in a brief if the user asked for it or it is in Ready now. For new temp work, omit `taskId` so Office creates the card, then read `taskId` from the `.done` receipt. Use `taskId` only for an existing unfinished card. Read the original `.failed` receipt before retrying a corrected request under a fresh ID.\n- Monitor the team with `fleet.json` and `registry.json`; full command reference in `COMMANDS.md`.\n"
            )
        } else {
            format!(
                "# {name} ({agent_id})\n- Role: {role_label}\n- Working directory: {cwd_disp}\n- Write project deliverables under `{cwd_disp}`. Read Office context under `$HIVE_ROOT`. Save checkpoints in `$AGENT_DIR/memory.md` and use your own `outbox/` and `spawn-requests/` for Office messages and requests. Edit shared Brand Kit files only when your active task explicitly grants those files. Never list, search, read, or reuse files from sibling folders in `$HOME`.\n"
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
        let requested_model = opts.hive.as_ref().and_then(|meta| meta.get("model"))
            .filter(|value| value.is_null() || value.is_string())
            .map(|value| value.as_str().map(str::trim).filter(|model| !model.is_empty())
                .map_or(Value::Null, |model| Value::String(model.to_string())))
            .or_else(|| model_from_spawn_args(&opts.args).map(Value::String));
        if let Some(model) = requested_model {
            entry.insert("model".to_string(), model);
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
        let effective_role = role.filter(|s| !s.trim().is_empty()).or(if is_god {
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
    opts.env.insert("AGENT_ID".into(), agent_id.into());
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
    opts.env.insert("MD_HOOK_URL".into(), format!("http://127.0.0.1:{port}/hook/{agent_id}"));
    opts.env.insert("MD_HOOK_TOKEN".into(), state.hooks.issue_agent_token(agent_id, project));

    let broker_url = format!("http://127.0.0.1:{port}/broker");
    let access = state.config.lock().read().extra.get("agentApiAccess")
        .and_then(|agents| agents.get(agent_id)).cloned();
    let broker_tok = {
        let mut broker = state.broker.lock();
        let allowed: Vec<String> = if let Some(ref entry) = access
            && entry.get("integrations").is_some()
        {
            md_hive::dag::extract_string_list(entry, &["integrations"])
                .into_iter()
                .filter(|id| broker.get_record(id).is_some_and(|record| record.enabled))
                .collect()
        } else if agent_id == "god" {
            Vec::new()
        } else {
            broker.list_records().into_iter().filter(|r| r.enabled).map(|r| r.id.clone()).collect()
        };
        broker.grant_capability(agent_id, allowed, false)
    };
    opts.env
        .entry("MD_BROKER_URL".to_string())
        .or_insert_with(|| broker_url.clone());
    opts.env.insert("MD_BROKER_TOKEN".into(), broker_tok.clone());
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
    let secret_names = access
        .as_ref()
        .map(|entry| md_hive::dag::extract_string_list(entry, &["customEnv"]))
        .unwrap_or_default();
    for (key, value) in custom_env {
        if secret_names.contains(&key) {
            opts.env.entry(key).or_insert(value);
        }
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

    // Apply per-agent MCP servers, skills, and OpenCode / Agy config & hook bridges.
    let (auto_mode, cfg_extra, registered_repos, antigravity_effort) = {
        let mut store = state.config.lock();
        let cfg = store.read();
        let am = cfg
            .extra
            .get("autoMode")
            .and_then(|v| v.as_bool())
            .unwrap_or(true);
        (am, cfg.extra, cfg.registered_repos, cfg.antigravity_effort)
    };
    let opencode_run = provider == "opencode" && opts.args.first().is_some_and(|arg| arg == "run");
    if !opencode_run {
        md_providers::apply_auto_mode_flags(provider, &opts.command, &mut opts.args, auto_mode);
    }
    let model_selected = opts.hive.as_ref()
        .and_then(|meta| meta.get("model"))
        .and_then(Value::as_str)
        .is_some_and(|model| !model.trim().is_empty());
    let cwd_expanded = expand_tilde(&opts.cwd);
    if let Some(warning) = md_providers::antigravity_effort::apply_office_effort(
        provider,
        &opts.command,
        &mut opts.args,
        &mut opts.env,
        antigravity_effort,
        model_selected,
        &cwd_expanded,
    ) {
        tracing::warn!(%agent_id, %warning, "Agy effort fallback");
        state.hive.lock().append_log(&json!({
            "kind": "agy-effort-fallback", "agentId": agent_id, "message": warning,
        }));
    }
    let cwd_str_resolved = cwd_expanded.to_string_lossy().into_owned();
    let mcp_servers = if is_god {
        Vec::new()
    } else {
        resolve_agent_mcp_servers(&cfg_extra, agent_id, &cwd_str_resolved, &opts.env)
    };
    let (requested_skills, skills_off) = resolve_agent_skill_prefs(&cfg_extra, agent_id);

    if is_safe_id(agent_id) {
        let agent_dir = hive_root.join("agents").join(agent_id);
        let scoped_skills = cwd_expanded.canonicalize().ok().map(|workspace|
            crate::provider_bridges::scoped_skill_home(&agent_dir, &workspace).join(".agents/skills"));
        match provider {
            "opencode" => {
                let oc_bin = Path::new(opts.command.trim())
                    .file_name()
                    .and_then(|n| n.to_str())
                    .unwrap_or(opts.command.trim());
                let mut stripped_cli_model: Option<String> = None;
                if oc_bin == "opencode" && !opencode_run {
                    // OpenCode 2.x accepts model selection in config and in `run`,
                    // but not on the interactive TUI command. Strip CLI flags while
                    // capturing the value as a fallback for OPENCODE_CONFIG_CONTENT.
                    let mut cleaned = Vec::with_capacity(opts.args.len());
                    let mut capture_model_next = false;
                    for arg in opts.args.drain(..) {
                        if capture_model_next {
                            capture_model_next = false;
                            let trimmed = arg.trim();
                            if !trimmed.is_empty() {
                                stripped_cli_model = Some(trimmed.to_string());
                            }
                            continue;
                        }
                        if matches!(arg.as_str(), "--model" | "-m") {
                            capture_model_next = true;
                            continue;
                        }
                        if let Some(val) = arg.strip_prefix("--model=") {
                            let trimmed = val.trim();
                            if !trimmed.is_empty() {
                                stripped_cli_model = Some(trimmed.to_string());
                            }
                            continue;
                        }
                        if matches!(arg.as_str(), "--mini" | "--standalone") {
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
                // A service-level database override must also reach headless wakes,
                // which have no per-launch environment supplied by the frontend.
                if let Some(db) = std::env::var("OPENCODE_DB").ok().filter(|db| !db.trim().is_empty())
                    .or_else(|| {
                        let data_home = std::env::var_os("XDG_DATA_HOME").map(PathBuf::from);
                        md_providers::isolation::opencode_user_db(dirs::home_dir().as_deref(), data_home.as_deref())
                            .filter(|path| path.is_file())
                            .map(|path| path.to_string_lossy().into_owned())
                    })
                {
                    opts.env.entry("OPENCODE_DB".into()).or_insert(db);
                }
                let mut oc_plan = oc_plan;
                // With no user database yet, let OpenCode initialize one under the Office data directory.
                oc_plan.env_vars.retain(|(key, value)| key != "OPENCODE_DB" || Path::new(value).is_file());
                md_providers::apply_isolation_plan(&oc_plan, &mut opts.env, &mut opts.args);
                let managed_config = agent_dir.join(".opencode");
                if !opts.env.contains_key("OPENCODE_CONFIG_DIR") {
                    opts.env.insert(
                        "OPENCODE_CONFIG_DIR".into(),
                        managed_config.to_string_lossy().into_owned(),
                    );
                    let user_config = std::env::var_os("XDG_CONFIG_HOME").map(PathBuf::from);
                    if let Some(source) = md_providers::opencode_config::user_config_dir(
                        dirs::home_dir().as_deref(), user_config.as_deref(),
                    ) {
                        md_providers::opencode_config::install_user_model_config(
                            &source, &managed_config,
                        ).map_err(|error| format!("Could not prepare OpenCode model settings: {error}"))?;
                    }
                }

                let mut allowed_external_dirs = vec![
                    agent_dir.clone(),
                    cwd_expanded.clone(),
                    md_hive::workspace::brandkit_dir(&hive_root),
                ];
                if agent_id == "god" {
                    allowed_external_dirs.push(home.clone());
                    allowed_external_dirs.push(hive_root.clone());
                    for repo in &registered_repos {
                        let exp = expand_tilde(repo);
                        if !exp.as_os_str().is_empty() && !allowed_external_dirs.contains(&exp) {
                            allowed_external_dirs.push(exp);
                        }
                    }
                }
                let effective_oc_model = opts
                    .hive
                    .as_ref()
                    .and_then(|meta| meta.get("model"))
                    .and_then(Value::as_str)
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .map(ToString::to_string)
                    .or_else(|| {
                        state
                            .hive
                            .lock()
                            .registry()
                            .get("agents")
                            .and_then(|agents| agents.get(agent_id))
                            .and_then(|agent| agent.get("model"))
                            .and_then(Value::as_str)
                            .map(str::trim)
                            .filter(|s| !s.is_empty())
                            .map(ToString::to_string)
                    })
                    .or(stripped_cli_model)
                    .or_else(|| {
                        is_god.then(|| {
                            state
                                .config
                                .lock()
                                .read()
                                .extra
                                .get("godModel")
                                .and_then(Value::as_str)
                                .map(str::trim)
                                .filter(|s| !s.is_empty())
                                .map(ToString::to_string)
                        })?
                    });
                if !opts.env.contains_key("OPENCODE_CONFIG_CONTENT")
                    && let Some(content) = install_opencode_config_content(
                        &agent_dir,
                        &hive_root,
                        effective_oc_model.as_deref(),
                        auto_mode,
                        &mcp_servers,
                        &allowed_external_dirs,
                        &skills_off,
                        is_god,
                        scoped_skills.as_deref(),
                    )
                {
                    opts.env
                        .insert("OPENCODE_CONFIG_CONTENT".to_string(), content);
                }
                if !opts.env.contains_key("OPENCODE_CLI_CONFIG_CONTENT") {
                    opts.env.insert(
                        "OPENCODE_CLI_CONFIG_CONTENT".to_string(),
                        r#"{"tabs":{"mode":"off","enabled":false}}"#.to_string(),
                    );
                }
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
            scoped_skills.as_deref(),
            &requested_skills,
            &skills_off,
            is_god,
            &mut opts.args,
        )
        .map_err(|error| format!("Could not prepare agent skills: {error}"))?;
    }

    let browser_enabled =
        crate::routes_browser::add_agent_environment(state, &home, agent_id, opts);
    sync_fleet_json(state);
    let mut seed = build_seed_prompt(&hive_root, agent_id, name, is_god, role, &cwd_disp);
    if browser_enabled {
        seed.push_str(crate::routes_browser::AGENT_GUIDANCE);
    }
    if !is_god && role != Some("temp") && !agent_id.starts_with("worker-") {
        seed.push_str(&agent_skill_guidance(&agent_dir_path, &cwd_expanded, agent_id, provider, &cfg_extra));
    }
    Ok(Some(seed))
}

pub(crate) fn agent_skill_guidance(
    agent_dir: &Path, workspace: &Path, agent_id: &str, provider: &str, extra: &Map<String, Value>,
) -> String {
    let mut text = String::from("\n- Skills: use your provider's skill list and load a matching installed skill when it helps this task. Treat missing tools and sign-in as separate blockers.");
    let (requested, off) = resolve_agent_skill_prefs(extra, agent_id);
    let files = crate::provider_bridges::prepared_skill_files(agent_dir, workspace, provider, &off, false);
    for (name, file) in requested.iter().filter_map(|name| files.get(name).map(|file| (name, file))).take(6) {
        let collapsed = crate::routes_catalog_capabilities::skill_description(file)
            .split_whitespace()
            .collect::<Vec<_>>()
            .join(" ");
        let description = if collapsed.chars().count() <= 160 {
            collapsed
        } else {
            let cut: String = collapsed.chars().take(157).collect();
            match cut.rfind(' ') {
                Some(idx) if idx > 80 => format!("{}...", &cut[..idx]),
                _ => format!("{cut}..."),
            }
        };
        text.push_str(&format!("\n  - {name}: {description}"));
    }
    let discovery_enabled = extra
        .get("skillDiscoveryEnabled")
        .and_then(Value::as_bool)
        .unwrap_or(true);
    if discovery_enabled {
        text.push_str(
            "\n- If no installed skill fits a genuinely missing method, use Skill discovery in COMMANDS.md §4 to search with generic keywords and propose a candidate for your assigned task.",
        );
    }
    text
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
) -> (
    Option<String>,
    Option<String>,
    Option<String>,
    Option<String>,
) {
    state.sync_hive_home();
    let cfg = state.config.lock().read();
    let response_style = cfg
        .extra
        .get("responseStyle")
        .and_then(|v| v.as_str())
        .map(ToString::to_string);
    let reg = state.hive.lock().registry();
    let agents = reg.get("agents").and_then(|v| v.as_object());
    let agent = agents
        .and_then(|m| m.get(agent_id))
        .and_then(|v| v.as_object());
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
                    let capabilities = md_hive::dag::extract_string_list(a, &["capabilities"]);
                    if !capabilities.is_empty() {
                        bits.push(format!("capabilities: {}", capabilities.join(", ")));
                    }
                    if a.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false) {
                        bits.push("Sleeping".to_string());
                    }
                    if let Some(tok) = a.get("tokens").and_then(|v| v.as_u64()).filter(|&t| t > 0) {
                        bits.push(format!("{}k tok", (tok as f64 / 1000.0).round() as u64));
                    }
                    if let Some(usd) = a.get("usd").and_then(|v| v.as_f64()).filter(|&u| u > 0.0) {
                        bits.push(format!("${usd:.2}"));
                    }
                    if let Some(inq) = a
                        .get("inboxBacklog")
                        .and_then(|v| v.as_u64())
                        .filter(|&n| n > 0)
                    {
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
                "[LIVE ROSTER — auto-injected from {fleet_path}, snapshot {snap_age}] {total} ACTIVE agent(s): {}.{} This is the CURRENT floor and it SUPERSEDES any roster earlier in this conversation — agents you remember that are absent here have been archived or stopped, so do not message them. {ctx_note}{hold_note}Match the work to capabilities before considering availability. Prefer a suitable resident. If no resident fits, use a managed temp with a matching role template from fleet.json. Write $HIVE_ROOT/spawn-requests/<id>.json for temps (never use CLI-internal Task/Agent subagent tools).",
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
        for rel in [
            ".local/bin",
            ".cargo/bin",
            ".bun/bin",
            ".npm-global/bin",
            ".grok/bin",
            ".opencode/bin",
        ] {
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

        assert_eq!(
            opencode_ui_flag("  --standalone  private server\n  --mini  compact UI"),
            Some("--standalone")
        );
        assert_eq!(
            opencode_ui_flag("  --standalone  legacy"),
            Some("--standalone")
        );
        assert_eq!(opencode_ui_flag("  --miniature  unrelated"), None);
    }
    #[test]
    fn apply_auto_mode_flags_gates_provider_flags_by_auto_mode() {
        let mut oc = vec!["-m".to_string(), "opencode/big-pickle".to_string()];
        md_providers::apply_auto_mode_flags("opencode", "opencode", &mut oc, true);
        assert_eq!(oc, ["-m", "opencode/big-pickle", "--auto"]);
        md_providers::apply_auto_mode_flags("opencode", "opencode", &mut oc, false);
        assert_eq!(oc, ["-m", "opencode/big-pickle"]);

        let mut agy = Vec::new();
        md_providers::apply_auto_mode_flags("antigravity", "agy", &mut agy, true);
        assert_eq!(
            agy,
            [
                "--dangerously-skip-permissions",
                "--settings",
                r#"{"toolPermission":"always-proceed"}"#,
            ]
        );

        for (provider, bin) in [("claude", "claude"), ("codex", "codex"), ("opencode", "/bin/sh")] {
            let mut args = Vec::new();
            md_providers::apply_auto_mode_flags(provider, bin, &mut args, true);
            assert!(args.is_empty(), "unexpected flags for {provider}/{bin}");
        }
    }

    #[test]
    fn ensure_loopback_no_proxy_merges_loopback_hosts() {
        let mut env = std::collections::HashMap::new();
        env.insert(
            "NO_PROXY".to_string(),
            "corp.internal,127.0.0.1".to_string(),
        );
        super::ensure_loopback_no_proxy(&mut env);
        let val = env.get("NO_PROXY").unwrap();
        assert_eq!(val, "corp.internal,127.0.0.1,localhost,::1");
        assert_eq!(env.get("no_proxy").unwrap(), val);
    }

    #[test]
    fn god_seed_and_commands_document_worker_browser_delegation() {
        let scratch =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "god-seed").unwrap();
        let hive_root = scratch.0.join("hive");
        std::fs::create_dir_all(&hive_root).unwrap();
        super::write_commands_md(&hive_root);
        let commands = std::fs::read_to_string(hive_root.join("COMMANDS.md")).unwrap();
        assert!(commands.contains("MD_BROWSER_CLI"));
        assert!(commands.contains("browse help"));
        assert!(commands.contains("/api/v1/diagnostics/mcp/<assignee-id>"));
        assert!(commands.contains("empty broker response provides no evidence about an agent's native MCP"));

        let seed = super::build_seed_prompt(
            &hive_root,
            "god",
            "Michael",
            true,
            Some("orchestrator (god)"),
            scratch.0.to_str().unwrap(),
        );
        assert!(seed.contains("MD_BROWSER_CLI"));
        assert!(seed.contains("spawn-requests/"));
        assert!(seed.contains("/api/v1/diagnostics/mcp/<assignee-id>"));
        assert!(!seed.contains("MD_BROKER_URL/integrations"));

        let capabilities =
            std::fs::read_to_string(concat!(env!("CARGO_MANIFEST_DIR"), "/../../resources/skills/capabilities/SKILL.md"))
                .unwrap();
        assert!(capabilities.contains("MD_BROWSER_CLI"));
        assert!(capabilities.contains("browse help"));
        assert!(seed.contains("officeCapabilities"));
        assert!(seed.contains("brand-and-graphic-designer"));
    }

    #[test]
    fn fleet_json_exposes_office_capabilities_canva_and_role_templates() {
        let (tmp, home, state) =
            crate::routes_hive::tests::hive_test_state("fleet-office-capabilities");
        state.hive.lock().ensure_hive().unwrap();
        super::sync_fleet_json(&state);
        let raw = std::fs::read_to_string(home.join("hive/fleet.json")).unwrap();
        let doc: serde_json::Value = serde_json::from_str(&raw).unwrap();
        let caps = &doc["officeCapabilities"];
        let ready = caps["readyMcps"].as_array().expect("readyMcps array");
        assert!(
            ready.iter().any(|v| v.as_str() == Some("fetch")),
            "readyMcps must include no-auth local MCPs like fetch"
        );
        let needs_auth = caps["catalogNeedsAuthMcps"]
            .as_array()
            .expect("catalogNeedsAuthMcps array");
        assert!(
            needs_auth.iter().any(|v| v.as_str() == Some("figma"))
                || ready.iter().any(|v| v.as_str() == Some("figma")),
            "figma must be classified in either catalogNeedsAuthMcps or readyMcps"
        );
        let builtins = caps["builtinMcps"].as_array().expect("builtinMcps array");
        assert!(
            builtins.iter().any(|v| v.as_str() == Some("canva")),
            "fleet.json must advertise built-in canva MCP"
        );
        assert!(
            builtins.iter().any(|v| v.as_str() == Some("figma")),
            "fleet.json must advertise built-in figma MCP"
        );
        assert_eq!(caps["managedBrowser"], true);
        let roles = caps["roleTemplates"].as_array().expect("roleTemplates array");
        let designer = roles
            .iter()
            .find(|r| r["id"] == "brand-and-graphic-designer")
            .expect("fleet.json must list brand-and-graphic-designer role template");
        let designer_mcps = designer["mcps"].as_array().expect("designer mcps array");
        assert!(designer_mcps.iter().any(|m| m.as_str() == Some("canva")));
        assert!(designer_mcps.iter().any(|m| m.as_str() == Some("figma")));
        let designer_skills = designer["skills"].as_array().expect("designer skills array");
        assert!(designer_skills.iter().any(|s| s.as_str() == Some("hallmark")));
        assert!(
            designer["description"]
                .as_str()
                .is_some_and(|d| !d.trim().is_empty()),
            "roleTemplates must include 1-line description"
        );
        let graphic = roles.iter().find(|row| row["id"] == "graphic-designer")
            .expect("fleet must expose the standalone Graphic Designer role");
        assert_eq!(graphic["mcps"], serde_json::json!(["canva", "fetch"]));
        assert!(graphic["skills"].as_array().unwrap().contains(&serde_json::json!("graphic-design-production")));
        let skill = crate::routes_catalog::resources_root().unwrap()
            .join("skills/graphic-design-production/SKILL.md");
        assert!(skill.is_file());
        let research = roles
            .iter()
            .find(|r| r["id"] == "research-analyst")
            .expect("fleet.json must list research-analyst role template");
        assert!(
            research["capabilities"]
                .as_array()
                .is_some_and(|c| c.iter().any(|v| v.as_str() == Some("research"))),
            "fleet.json roleTemplates must expose capabilities so God matches Office preflight"
        );
        std::fs::remove_dir_all(&tmp).ok();
    }
}
