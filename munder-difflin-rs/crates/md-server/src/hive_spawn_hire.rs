//! Spawn (`spawn-requests/`) and hire (`hire-requests/`) file queue intake
//! extracted from `hive_poller.rs`.

use crate::routes_hive::{
    available_mcp_ids, deliver_or_enqueue, deliver_or_enqueue_inner, now_ms,
    preserved_unmerged_keys, wake_agent_pty,
};
use crate::state::{AppState, WorkerRecord};
use crate::worker_lifecycle::{
    provider_default_command, prune_exited_workers, send_worker_inform,
};
use md_core::config::expand_tilde;
use md_hive::manager::{hive_project_top_of, in_hive_projects, project_folder_name};
use md_pty::manager::SpawnOptions;
use serde_json::{Map, Value};
use std::collections::HashMap;
use std::path::PathBuf;

fn spawn_request_origin(req: &Value) -> Option<&str> {
    req.get("origin")
        .and_then(|v| v.as_str())
        .filter(|s| matches!(*s, "slack" | "inbound"))
}

fn spawn_request_id(req: &Value, fname: &str) -> String {
    let raw_id = req
        .get("id")
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or_else(|| fname.trim_end_matches(".json"));
    let slug: String = raw_id
        .chars()
        .map(|c| if c.is_ascii_alphanumeric() || c == '-' || c == '_' { c } else { '-' })
        .collect();
    let stripped = slug.strip_prefix("worker-").unwrap_or(&slug);
    if stripped.is_empty() {
        "temp".to_string()
    } else {
        stripped.to_string()
    }
}

fn temp_id_filed(dirs: &[(PathBuf, String)], req_id: &str) -> bool {
    let file = format!("{req_id}.json");
    dirs.iter()
        .any(|(d, _)| d.join(".done").join(&file).is_file() || d.join(".failed").join(&file).is_file())
}

fn try_send_inbound_fallback(state: &AppState, req: &Value, reason: &str) -> bool {
    if spawn_request_origin(req).is_none() {
        return false;
    }
    let Some(fb) = req.get("fallback") else {
        return false;
    };
    let subject = fb.get("subject").and_then(|v| v.as_str()).unwrap_or("").trim();
    let body = fb.get("body").and_then(|v| v.as_str()).unwrap_or("").trim();
    if subject.is_empty() && body.is_empty() {
        return false;
    }
    let sender = req
        .get("source")
        .and_then(|v| v.as_str())
        .filter(|s| matches!(*s, "slack" | "webhook" | "mission" | "stapler" | "teammate"))
        .unwrap_or("temps");
    let full_subj = if subject.is_empty() {
        "[inbound fallback]".to_string()
    } else {
        subject.to_string()
    };
    let full_body = format!("{body}\n\n[Note] Temp fallback triggered: {reason}");
    let ok = state
        .hive
        .lock()
        .send_message(
            serde_json::json!({
                "to": "god",
                "act": "request",
                "subject": full_subj,
                "body": full_body,
            }),
            sender,
        )
        .is_ok();
    if ok {
        deliver_or_enqueue_inner(
            state,
            "god",
            format!("[HIVE request from {sender}] {full_subj}\n{full_body}"),
            None,
            true,
        );
    }
    ok
}

fn handle_floor_full_spawn(
    state: &AppState,
    dir: &std::path::Path,
    path: &std::path::Path,
    fname: &str,
    requester: &str,
    max_workers: usize,
) {
    let key = path.to_string_lossy().into_owned();
    let raw = std::fs::read_to_string(path).ok();
    let req_opt = raw
        .as_deref()
        .and_then(|s| serde_json::from_str::<Value>(s).ok());
    if let Some(ref req) = req_opt
        && spawn_request_origin(req).is_some()
        && let Ok(meta) = std::fs::metadata(path)
        && let Ok(modified) = meta.modified()
        && let Ok(elapsed) = modified.elapsed()
        && elapsed >= std::time::Duration::from_secs(300)
    {
        let req_id = spawn_request_id(req, fname);
        let reason = "no free temp slot in 5 minutes; sent to the orchestrator";
        if try_send_inbound_fallback(state, req, reason) {
            let failed_dir = dir.join(".failed");
            let _ = std::fs::create_dir_all(&failed_dir);
            let _ = std::fs::write(
                failed_dir.join(format!("{req_id}.json")),
                serde_json::json!({ "error": reason, "raw": raw.unwrap_or_default() }).to_string(),
            );
            let _ = std::fs::remove_file(path);
            state.waiting_spawn_notices.lock().remove(&key);
            return;
        }
    }
    let first_notice = state.waiting_spawn_notices.lock().insert(key);
    if first_notice {
        let target = if requester.is_empty() { "god" } else { requester };
        send_worker_inform(
            state,
            target,
            &format!("[temp queued — floor full] {fname}"),
            &format!(
                "Spawn request `{fname}` is waiting in `spawn-requests/` because {max_workers}/{max_workers} temp slots are currently busy. It will start automatically as soon as a worker finishes."
            ),
        );
    }
}

pub fn process_spawn_requests(state: &AppState) {
    let Some(home) = state.harness_home() else {
        return;
    };
    if state.supervisor.lock().is_dispatch_paused_by_god() {
        return;
    }
    let (allow_temps, max_workers, max_temps_per_agent, default_provider, default_subagent_model, god_model) = {
        let mut cfg_store = state.config.lock();
        let cfg = cfg_store.read();
        let allow = cfg.orchestrator_may_spawn
            && cfg
                .extra
                .get("allowTemps")
                .and_then(|v| v.as_bool())
                .unwrap_or(true);
        let max_w = cfg
            .extra
            .get("maxConcurrentWorkers")
            .or_else(|| cfg.extra.get("maxWorkers"))
            .and_then(|v| v.as_u64())
            .unwrap_or(4) as usize;
        let max_per_agent = cfg
            .extra
            .get("maxTempsPerAgent")
            .and_then(|v| v.as_u64())
            .unwrap_or(2) as usize;
        let reg = state.hive.lock().registry();
        let reg_agents = reg.get("agents").and_then(|v| v.as_object());
        let prov = md_providers::configured_office_provider(&cfg.extra, reg_agents)
            .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
            .unwrap_or_else(|| "opencode".to_string());
        let sub_model = cfg
            .extra
            .get("subAgentDefaultModel")
            .or_else(|| cfg.extra.get("defaultModel"))
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToString::to_string);
        let g_model = cfg
            .extra
            .get("godModel")
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToString::to_string);
        (allow, max_w, max_per_agent, prov, sub_model, g_model)
    };
    if max_workers == 0 {
        return;
    }

    let hive_root = home.join("hive");
    let projects_root = hive_root.join("projects");
    let mut dirs = vec![(hive_root.join("spawn-requests"), "god".to_string())];
    if allow_temps
        && let Ok(agent_dirs) = std::fs::read_dir(hive_root.join("agents"))
    {
        for entry in agent_dirs.flatten() {
            let sr = entry.path().join("spawn-requests");
            if sr.is_dir() {
                dirs.push((sr, entry.file_name().to_string_lossy().into_owned()));
            }
        }
    }

    for i in 0..dirs.len() {
        let (dir, requester) = dirs[i].clone();
        // Non-god agents are capped by `maxTempsPerAgent` (`0` disables agent-initiated temps).
        if requester != "god" && max_temps_per_agent == 0 {
            continue;
        }
        let Ok(entries) = std::fs::read_dir(&dir) else {
            continue;
        };
        let mut files: Vec<PathBuf> = entries
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.is_file() && p.extension().and_then(|s| s.to_str()) == Some("json"))
            .collect();
        files.sort();

        for path in files {
            let fname = path
                .file_name()
                .map(|n| n.to_string_lossy().into_owned())
                .unwrap_or_else(|| "req.json".to_string());
            let raw = match std::fs::read_to_string(&path) {
                Ok(s) => s,
                Err(_) => continue,
            };
            let parsed_req = serde_json::from_str::<Value>(&raw).ok();
            let is_inbound = parsed_req
                .as_ref()
                .and_then(spawn_request_origin)
                .is_some();
            if !allow_temps && !(requester == "god" && is_inbound) {
                continue;
            }
            prune_exited_workers(state);
            if state.workers.lock().len() >= max_workers {
                handle_floor_full_spawn(state, &dir, &path, &fname, &requester, max_workers);
                if requester == "god" {
                    continue;
                }
                return;
            }
            state
                .waiting_spawn_notices
                .lock()
                .remove(&path.to_string_lossy().into_owned());
            if requester != "god"
                && state
                    .workers
                    .lock()
                    .iter()
                    .filter(|w| w.requested_by == requester)
                    .count()
                    >= max_temps_per_agent
            {
                break;
            }
            let fail_file = |reason: &str| {
                let failed_dir = dir.join(".failed");
                let _ = std::fs::create_dir_all(&failed_dir);
                let _ = std::fs::write(
                    failed_dir.join(&fname),
                    serde_json::json!({ "error": reason, "raw": raw }).to_string(),
                );
                let _ = std::fs::remove_file(&path);
            };
            let Some(req) = parsed_req else {
                fail_file("invalid JSON in spawn request");
                continue;
            };
            let objective = req
                .get("objective")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .unwrap_or("");
            if objective.is_empty() {
                fail_file("missing required 'objective'");
                continue;
            }
            let base_slug = spawn_request_id(&req, &fname);
            let worker_id = format!("worker-{base_slug}");
            let pty_id = format!("pty-{worker_id}");
            let already_running = state.pty.info(&pty_id).is_some()
                || state
                    .workers
                    .lock()
                    .iter()
                    .any(|w| w.worker_id == worker_id);
            if already_running || temp_id_filed(&dirs, &base_slug) {
                let reason = format!(
                    "id already used. An id names one temp for good: {worker_id} is running, or a request under this id is filed in .done or .failed. Write the request again under a new id."
                );
                if !try_send_inbound_fallback(state, &req, &reason) {
                    let target = if requester.is_empty() { "god" } else { requester.as_str() };
                    send_worker_inform(
                        state,
                        target,
                        "[worker spawn rejected] id already used",
                        &format!("Spawn-request `{fname}` rejected: {reason}"),
                    );
                }
                fail_file(&reason);
                continue;
            }
            let slug = base_slug;

            let has_registered_repos = {
                let mut cfg_store = state.config.lock();
                !cfg_store.read().registered_repos.is_empty()
            };
            let clone_of = req
                .get("cloneOf")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty());
            let clone_meta = clone_of.and_then(|cid| {
                let reg = state.hive.lock().registry();
                let obj = reg.get("agents").and_then(|a| a.get(cid))?;
                let src_name = obj
                    .get("name")
                    .and_then(|v| v.as_str())
                    .unwrap_or(cid)
                    .to_string();
                let src_provider = obj
                    .get("provider")
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string);
                let src_model = obj
                    .get("model")
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string);
                let src_cwd = obj
                    .get("cwd")
                    .and_then(|v| v.as_str())
                    .map(expand_tilde)
                    .filter(|p| p.is_dir());
                Some((cid.to_string(), src_name, src_provider, src_model, src_cwd))
            });
            let clone_cwd = clone_meta.as_ref().and_then(|(_, _, _, _, c)| c.clone());
            let mut clone_folder: Option<PathBuf> = None;
            if let Some(ref ccwd) = clone_cwd
                && !md_git::is_repo_sync(ccwd)
            {
                let wt_dir = home.join("worktrees").join(project_folder_name(&worker_id));
                if std::fs::create_dir_all(&wt_dir).is_ok() {
                    clone_folder = Some(wt_dir);
                }
            }

            let cwd_raw = req
                .get("cwd")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .unwrap_or("");
            let base_cwd = if let Some(ref cf) = clone_folder {
                cf.clone()
            } else if let Some(ref ccwd) = clone_cwd {
                ccwd.clone()
            } else if !cwd_raw.is_empty() {
                expand_tilde(cwd_raw)
            } else if !has_registered_repos {
                projects_root.join(project_folder_name(&worker_id))
            } else {
                fail_file("missing required 'cwd'");
                continue;
            };
            if in_hive_projects(&hive_root, &base_cwd) {
                if state.mounted_home.is_some()
                    && let Err(error) = state.mounted_project_path(&projects_root, &base_cwd)
                {
                    fail_file(&error);
                    continue;
                }
                if !base_cwd.exists() && std::fs::create_dir_all(&base_cwd).is_err() {
                    fail_file(&format!("could not create project folder: {}", base_cwd.display()));
                    continue;
                }
                if let Some(top) = hive_project_top_of(&hive_root, &base_cwd) {
                    let _ = md_git::init_repo_sync(&top, Some("Project folder made by Munder Difflin"));
                }
            }
            if !base_cwd.is_dir() {
                fail_file(&format!("cwd does not exist: {}", base_cwd.display()));
                continue;
            }

            let isolate = clone_folder.is_none()
                && (clone_cwd.is_some() || req.get("isolate").and_then(|v| v.as_bool()) != Some(false));
            let explicit_wt = req
                .get("worktree")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string);

            let linked_task_id = req
                .get("taskId")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string);
            let all_tasks = state
                .hive
                .lock()
                .tasks()
                .get("tasks")
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            let linked_task = linked_task_id.as_ref().and_then(|tid| {
                all_tasks
                    .iter()
                    .find(|t| t.get("id").and_then(Value::as_str) == Some(tid.as_str()))
                    .cloned()
            });
            let in_git_repo = md_git::is_repo_sync(&base_cwd);
            let non_git_busy = if isolate && explicit_wt.is_none() && clone_folder.is_none() && !in_git_repo {
                let canon_base = std::fs::canonicalize(&base_cwd).unwrap_or_else(|_| base_cwd.clone());
                state
                    .workers
                    .lock()
                    .iter()
                    .find(|w| {
                        let w_canon = std::fs::canonicalize(&w.cwd)
                            .unwrap_or_else(|_| PathBuf::from(&w.cwd));
                        w_canon == canon_base
                    })
                    .map(|w| w.worker_id.clone())
            } else {
                None
            };
            let unmerged_keys = preserved_unmerged_keys(state);
            let avail_mcps = available_mcp_ids(state);
            match md_hive::dag::evaluate_dispatch_preflight(
                &req,
                linked_task.as_ref(),
                &all_tasks,
                &unmerged_keys,
                &avail_mcps,
                non_git_busy.as_deref(),
            ) {
                md_hive::dag::DispatchPreflight::Ready => {}
                md_hive::dag::DispatchPreflight::Deferred { reason } => {
                    let key = format!("defer:{}", path.to_string_lossy());
                    if state.waiting_spawn_notices.lock().insert(key) {
                        state.hive.lock().append_log(&serde_json::json!({
                            "kind": "spawn-deferred",
                            "workerId": worker_id,
                            "reason": reason,
                        }));
                    }
                    continue;
                }
                md_hive::dag::DispatchPreflight::Blocked { reason } => {
                    let trace_id = format!("tr-{worker_id}-{}", now_ms());
                    {
                        let mut sup = state.supervisor.lock();
                        sup.begin_trace(
                            &trace_id,
                            &objective.chars().take(80).collect::<String>(),
                            Some(&worker_id),
                            linked_task_id.as_deref(),
                            "Preflight",
                            Some(reason.clone()),
                            now_ms(),
                        );
                        sup.advance_trace(
                            &trace_id,
                            "Blocked",
                            md_core::domain::FlowHopStatus::Failed,
                            Some(reason.clone()),
                            now_ms(),
                        );
                    }
                    if !try_send_inbound_fallback(state, &req, &reason) {
                        let target = if requester.is_empty() { "god" } else { requester.as_str() };
                        send_worker_inform(
                            state,
                            target,
                            "[worker spawn blocked] preflight failed",
                            &format!("Spawn-request `{fname}` blocked: {reason}"),
                        );
                    }
                    fail_file(&reason);
                    crate::routes_diagnostics::emit_flow_health(state);
                    continue;
                }
            }

            let mut created_worktree: Option<PathBuf> = None;
            let cwd_path = if isolate && explicit_wt.is_none() && in_git_repo {
                let wt_dir = home.join("worktrees").join(project_folder_name(&worker_id));
                let branch = format!("temp/{worker_id}");
                let base_br = req.get("baseBranch").and_then(|v| v.as_str());
                if !wt_dir.exists()
                    && md_git::add_worktree_sync(&base_cwd, &wt_dir, &branch, base_br).is_ok()
                {
                    created_worktree = Some(wt_dir.clone());
                    wt_dir
                } else {
                    base_cwd.clone()
                }
            } else {
                base_cwd.clone()
            };
            let worktree_val = explicit_wt.or_else(|| {
                created_worktree
                    .as_ref()
                    .map(|p| p.to_string_lossy().into_owned())
            });
            let template_file = if clone_meta.is_none() {
                req.get("agentFile")
                    .and_then(|v| v.as_str())
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .and_then(|tid| crate::routes_catalog::read_template_file(state, tid))
            } else {
                None
            };
            let tpl_cfg = template_file.as_ref().and_then(|t| t.get("configs"));
            let explicit_req_cmd = req
                .get("command")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty());
            let explicit_req_prov = req
                .get("provider")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty());
            let tpl_provider = tpl_cfg
                .and_then(|c| c.get("provider"))
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty() && *s != "custom")
                .map(ToString::to_string);
            let tpl_model = tpl_cfg
                .and_then(|c| c.get("model"))
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string);
            let tpl_flags: Vec<String> = if explicit_req_cmd.is_none() && explicit_req_prov.is_none() {
                tpl_cfg
                    .and_then(|c| c.get("commandFlags"))
                    .and_then(|v| v.as_array())
                    .map(|arr| {
                        let raw_flags: Vec<&str> = arr
                            .iter()
                            .filter_map(|v| v.as_str().map(str::trim).filter(|s| !s.is_empty()))
                            .collect();
                        let has_model = req
                            .get("model")
                            .and_then(|v| v.as_str())
                            .is_some_and(|s| !s.trim().is_empty())
                            || tpl_model.is_some();
                        let mut kept = Vec::new();
                        let mut skip_next = false;
                        for fl in raw_flags {
                            if skip_next {
                                skip_next = false;
                                continue;
                            }
                            if has_model && matches!(fl, "--model" | "-m") {
                                skip_next = true;
                                continue;
                            }
                            if has_model && fl.starts_with("--model=") {
                                continue;
                            }
                            kept.push(fl.to_string());
                        }
                        kept
                    })
                    .unwrap_or_default()
            } else {
                Vec::new()
            };

            let provider = explicit_req_prov
                .map(ToString::to_string)
                .or_else(|| clone_meta.as_ref().and_then(|(_, _, p, _, _)| p.clone()))
                .or(tpl_provider)
                .unwrap_or_else(|| default_provider.clone());
            let model_opt = req
                .get("model")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .or_else(|| clone_meta.as_ref().and_then(|(_, _, _, m, _)| m.as_deref()))
                .or(tpl_model.as_deref())
                .or(default_subagent_model.as_deref())
                .or_else(|| {
                    if provider == default_provider {
                        god_model.as_deref()
                    } else {
                        None
                    }
                });
            let (cmd_bin, cmd_args, command_str) = match explicit_req_cmd {
                Some(raw_cmd) if !raw_cmd.trim().is_empty() => {
                    let mut parts = raw_cmd.split_whitespace();
                    let bin = parts.next().map(ToString::to_string).unwrap_or_else(|| {
                        md_providers::default_cli_command(&provider, model_opt).binary
                    });
                    let args: Vec<String> = parts.map(ToString::to_string).collect();
                    (bin, args, raw_cmd.to_string())
                }
                None | Some(_) => {
                    let (bin, mut args) = provider_default_command(&provider, model_opt);
                    for fl in tpl_flags {
                        if !args.contains(&fl) {
                            args.push(fl);
                        }
                    }
                    let full = if args.is_empty() {
                        bin.clone()
                    } else {
                        format!("{bin} {}", args.join(" "))
                    };
                    (bin, args, full)
                }
            };
            let template_name = template_file
                .as_ref()
                .and_then(|t| t.get("name"))
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string);
            let name = req
                .get("name")
                .and_then(|v| v.as_str())
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
                .or_else(|| clone_meta.as_ref().map(|(_, sname, _, _, _)| format!("{sname} (temp)")))
                .or_else(|| template_name.map(|tname| format!("{tname} (temp)")))
                .unwrap_or_else(|| worker_id.clone());

            let template_applied = if let Some(ref tpl) = template_file {
                let resolved_tpl =
                    crate::routes_agent_file::resolve_agent_file_for_provider(tpl, &provider);
                let accept =
                    crate::routes_agent_file::collect_template_accept_ids(state, &resolved_tpl);
                if accept.is_empty() {
                    false
                } else {
                    let _ = crate::routes_agent_file::apply_agent_file_sync(
                        state,
                        &worker_id,
                        &resolved_tpl,
                        &accept,
                    );
                    true
                }
            } else {
                false
            };

            let mut spawn_opts = SpawnOptions {
                id: pty_id.clone(),
                cwd: cwd_path.to_string_lossy().into_owned(),
                command: cmd_bin,
                args: cmd_args,
                cols: Some(100),
                rows: Some(30),
                env: HashMap::new(),
                shell_script: None,
                provider: Some(provider.clone()),
                resume: Some(false),
                hive: None,
            };
            let prepared = crate::hive_bootstrap::prepare_agent_spawn(
                state,
                &mut spawn_opts,
                &worker_id,
                &name,
                &provider,
                false,
                Some("temp"),
            );
            let browser_guidance = if spawn_opts.env.contains_key(crate::routes_browser::CLI_ENV)
                && crate::routes_browser::enabled(&state.config.lock().read(), &worker_id)
            {
                crate::routes_browser::AGENT_GUIDANCE
            } else {
                ""
            };
            let structured_mode = req
                .get("structured")
                .and_then(|v| v.as_bool())
                .unwrap_or(false)
                || req.get("mode").and_then(|v| v.as_str()) == Some("structured");
            let auto_mode_cfg = {
                let mut cs = state.config.lock();
                let c = cs.read();
                c.extra.get("autoMode").and_then(|v| v.as_bool()).unwrap_or(false)
            };
            let hr_str = hive_root.to_string_lossy().into_owned();
            let cwd_disp = cwd_path.to_string_lossy().into_owned();
            let clone_line = clone_meta
                .as_ref()
                .map(|(cid, sname, _, _, src_cwd)| {
                    let mem = hive_root
                        .join("agents")
                        .join(cid)
                        .join("memory.md")
                        .to_string_lossy()
                        .into_owned();
                    let ro = if clone_folder.is_some() {
                        src_cwd
                            .as_ref()
                            .map(|p| format!(" Read source repo `{}` without editing it.", p.display()))
                            .unwrap_or_default()
                    } else {
                        String::new()
                    };
                    format!("[CLONE OF {sname} (`{cid}`)] Read source memory at `{mem}`.{ro}\n")
                })
                .unwrap_or_default();
            let memory_ctx_line = format!(
                "[CONTEXT] Before you start, read `{hr_str}/memory-index.md` and read the `memory.md` of any sibling whose role touches your task (read-only; write only your own).\n"
            );
            let job_prompt = format!(
                "{clone_line}{memory_ctx_line}[TEMP JOB from {requester}] {objective}\nYour workspace: `{cwd_disp}`\nYour AGENT_ID is `{worker_id}`. Read `{hr_str}/COMMANDS.md` if needed.{browser_guidance}\nWhen finished, write ONE JSON file to `{hr_str}/agents/{worker_id}/outbox/done-{worker_id}.json` containing:\n{{\"to\":\"{requester}\",\"act\":\"done\",\"subject\":\"Result\",\"body\":\"<concise summary of your findings/files written>\"}}"
            );
            let trace_id = format!("tr-{worker_id}-{}", now_ms());

            let started = prepared.and_then(|seed_prompt| {
                if structured_mode
                    && md_providers::capabilities_for(
                        &provider,
                        state.provider_registry.version(&provider),
                    )
                    .supports_structured_run {
                    let full_prompt = match seed_prompt {
                        Some(s) if !s.is_empty() => format!("{s}\n\n{job_prompt}"),
                        _ => job_prompt.clone(),
                    };
                    crate::worker_runner::spawn_structured_turn(
                        state.clone(),
                        crate::worker_runner::StructuredTurnSpec {
                            worker_id: worker_id.clone(),
                            trace_id: trace_id.clone(),
                            name: name.clone(),
                            provider: provider.clone(),
                            model: model_opt.map(ToString::to_string),
                            cwd: cwd_path.to_string_lossy().into_owned(),
                            prompt: full_prompt,
                            auto_mode: auto_mode_cfg,
                            in_git_repo,
                        },
                    )
                } else {
                    let res = state.pty.spawn(spawn_opts);
                    res.ok.then_some(()).ok_or_else(|| res.error.unwrap_or_else(|| "spawn failed".to_string()))
                }
            });
            if let Err(error) = started {
                if template_applied {
                    crate::routes_agent_file::forget_template_temp_rows(state, &worker_id);
                }
                if let Some(ref wt) = created_worktree {
                    md_git::remove_worktree_sync(&base_cwd, wt);
                }
                if let Some(ref cf) = clone_folder {
                    let _ = std::fs::remove_dir_all(cf);
                }
                fail_file(&error);
                continue;
            }

            let done_dir = dir.join(".done");
            let _ = std::fs::create_dir_all(&done_dir);
            let _ = std::fs::rename(&path, done_dir.join(&fname));

            {
                let mut sup = state.supervisor.lock();
                let now = now_ms();
                sup.note_spawn(&worker_id, Some(&provider), now);
                sup.begin_trace(
                    &trace_id,
                    &objective.chars().take(80).collect::<String>(),
                    Some(&worker_id),
                    linked_task_id.as_deref(),
                    if structured_mode { "Structured Runner" } else { "PTY Spawned" },
                    Some(format!("{provider} in {}", cwd_path.display())),
                    now,
                );
            }
            crate::routes_diagnostics::emit_flow_health(state);

            let mut entry = Map::new();
            entry.insert("id".to_string(), Value::String(worker_id.clone()));
            entry.insert("name".to_string(), Value::String(name.clone()));
            entry.insert("role".to_string(), Value::String("temp".to_string()));
            if let Some(goal) = tpl_cfg
                .and_then(|c| c.get("goal"))
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
            {
                entry.insert("goal".to_string(), Value::String(goal.to_string()));
            }
            entry.insert("provider".to_string(), Value::String(provider.clone()));
            entry.insert("cwd".to_string(), Value::String(cwd_path.to_string_lossy().into_owned()));
            entry.insert("isTemp".to_string(), Value::Bool(true));
            entry.insert("archived".to_string(), Value::Bool(false));
            entry.insert("sleeping".to_string(), Value::Bool(false));
            entry.insert("stopped".to_string(), Value::Bool(false));
            entry.insert("status".to_string(), Value::String("working".to_string()));
            entry.insert("startedAt".to_string(), Value::Number(now_ms().into()));

            let full_objective = format!("{clone_line}{memory_ctx_line}{objective}{browser_guidance}");

            let mut temp_msg_id: Option<String> = None;
            {
                let mut hive = state.hive.lock();
                let _ = hive.register_worker(&worker_id, entry);
                if let Ok(saved_msg) = hive.send_message(
                    serde_json::json!({
                        "to": worker_id,
                        "act": "request",
                        "subject": "Temp objective",
                        "body": full_objective,
                    }),
                    &requester,
                ) {
                    temp_msg_id = saved_msg
                        .get("id")
                        .and_then(|v| v.as_str())
                        .map(ToString::to_string);
                }
                hive.append_log(&serde_json::json!({
                    "kind": "spawn",
                    "agentId": worker_id,
                    "name": name,
                    "temp": true,
                }));
            }

            let worker_cmd_record = if structured_mode {
                format!("structured:{command_str}")
            } else {
                command_str.clone()
            };
            let started_at = now_ms();
            state.workers.lock().push(WorkerRecord {
                worker_id: worker_id.clone(),
                req_id: slug,
                pty_id: pty_id.clone(),
                name: name.clone(),
                job: objective.to_string(),
                cwd: cwd_path.to_string_lossy().into_owned(),
                base_branch: req
                    .get("baseBranch")
                    .and_then(|v| v.as_str())
                    .unwrap_or("main")
                    .to_string(),
                provider: provider.clone(),
                model: req.get("model").and_then(|v| v.as_str()).map(ToString::to_string),
                command: worker_cmd_record,
                started_at,
                token_cap: req.get("tokenCap").and_then(|v| v.as_u64()),
                has_slack: req.get("slack").is_some(),
                releasing: false,
                worktree: worktree_val,
                effort: req
                    .get("effort")
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string),
                requested_by: requester.clone(),
                clone_of: clone_of.map(ToString::to_string),
                template_applied,
            });

            crate::hive_bootstrap::sync_fleet_json(state);
            state.emit(
                "projects:changed",
                crate::routes_fs_git::build_projects_payload(state),
            );
            state.emit(
                "hive:agentSpawned",
                serde_json::json!({
                    "id": worker_id,
                    "ptyId": pty_id,
                    "name": name,
                    "cwd": cwd_path.to_string_lossy().into_owned(),
                    "command": command_str,
                    "provider": provider,
                    "model": req.get("model").cloned().unwrap_or(Value::Null),
                    "character": req.get("character").cloned().unwrap_or(Value::Null),
                    "accent": req.get("accent").cloned().unwrap_or(Value::Null),
                    "role": "temp",
                }),
            );
            if structured_mode {
                if let Some(mid) = temp_msg_id {
                    let _ = state.hive.lock().file_inbox_messages(&worker_id, &[mid]);
                }
            } else {
                let st_delayed = state.clone();
                let tid_delayed = worker_id.clone();
                let prov_delayed = provider.clone();
                tokio::spawn(async move {
                    tokio::time::sleep(std::time::Duration::from_millis(2200)).await;
                    if let Some(mid) = temp_msg_id {
                        let _ = st_delayed
                            .hive
                            .lock()
                            .file_inbox_messages(&tid_delayed, &[mid]);
                    }
                    deliver_or_enqueue(&st_delayed, &tid_delayed, job_prompt, Some(&prov_delayed));
                });
            }
        }
    }
}


pub(crate) fn file_hire_result(dir: &std::path::Path, src: &std::path::Path, sub: &str, name: &str, body: &Value) {
    let target_dir = dir.join(sub);
    let _ = std::fs::create_dir_all(&target_dir);
    let _ = std::fs::write(
        target_dir.join(name),
        serde_json::to_string_pretty(body).unwrap_or_default(),
    );
    let _ = std::fs::remove_file(src);
}

pub(crate) fn inform_god_hire(state: &AppState, subject: &str, body: &str) {
    state.sync_hive_home();
    let msg = serde_json::json!({
        "to": "god",
        "act": "inform",
        "subject": subject,
        "body": body,
    });
    if let Ok(saved) = state.hive.lock().send_message(msg, "app") {
        state.emit("hive:message", saved);
        let text = format!("[HIRE] {subject}\n{body}");
        deliver_or_enqueue_inner(state, "god", text, None, true);
    }
}

fn hire_repeat_key(val: &Value) -> (String, String) {
    let name = val
        .get("name")
        .and_then(|v| v.as_str())
        .map(str::trim)
        .unwrap_or("")
        .to_lowercase();
    let cfg = val.get("configs").and_then(|v| v.as_object());
    let role = cfg
        .and_then(|c| c.get("role"))
        .or_else(|| val.get("role"))
        .or_else(|| cfg.and_then(|c| c.get("description")))
        .or_else(|| val.get("description"))
        .and_then(|v| v.as_str())
        .map(str::trim)
        .unwrap_or("")
        .to_lowercase();
    (name, role)
}

fn added_before_hire(dir: &std::path::Path, reg: &Value, incoming: &Value) -> Option<String> {
    let target = hire_repeat_key(incoming);
    if target.0.is_empty() {
        return None;
    }
    let done_dir = dir.join(".done");
    let rd = std::fs::read_dir(&done_dir).ok()?;
    for entry in rd.flatten() {
        let p = entry.path();
        if !p.is_file() || p.extension().and_then(|s| s.to_str()) != Some("json") {
            continue;
        }
        let Ok(txt) = std::fs::read_to_string(&p) else {
            continue;
        };
        let Ok(was) = serde_json::from_str::<Value>(&txt) else {
            continue;
        };
        let Some(agent_id) = was.get("agentId").and_then(|v| v.as_str()) else {
            continue;
        };
        let Some(agent) = reg.get("agents").and_then(|a| a.get(agent_id)) else {
            continue;
        };
        if agent.get("archived").and_then(|v| v.as_bool()).unwrap_or(false) {
            continue;
        }
        let Some(prev_req) = was.get("request") else {
            continue;
        };
        if hire_repeat_key(prev_req) == target {
            return Some(agent_id.to_string());
        }
    }
    None
}

pub fn process_hire_requests(state: &AppState) {
    let Some(home) = state.harness_home() else {
        return;
    };
    let hive_root = home.join("hive");
    let dir = hive_root.join("hire-requests");
    if !dir.is_dir() {
        return;
    }

    let now = now_ms();
    // Clean expired or orphaned inflight requests
    let inflight_timed_out = {
        let mut guard = state.hire_inflight.lock();
        if let Some(ref cur) = *guard {
            if now.saturating_sub(cur.started_at) >= 300_000 {
                guard.take()
            } else {
                None
            }
        } else {
            None
        }
    };
    if let Some(cur) = inflight_timed_out {
        let raw_val: Value = std::fs::read_to_string(&cur.file_path)
            .ok()
            .and_then(|s| serde_json::from_str(&s).ok())
            .unwrap_or(Value::Null);
        let err = "the app window did not add the agent in 5 minutes";
        file_hire_result(
            &dir,
            &cur.file_path,
            ".failed",
            &format!("{}.json", cur.req_id),
            &serde_json::json!({ "error": err, "request": raw_val }),
        );
        inform_god_hire(state, &format!("Hire request {} failed", cur.req_id), err);
    }

    if state.hire_inflight.lock().is_none()
        && let Ok(entries) = std::fs::read_dir(&dir)
    {
        for entry in entries.flatten() {
            let p = entry.path();
            let fname = entry.file_name().to_string_lossy().into_owned();
            if fname.starts_with(".inflight-") && fname.ends_with(".json") && p.is_file() {
                let req_id = fname
                    .trim_start_matches(".inflight-")
                    .trim_end_matches(".json")
                    .to_string();
                let raw_val: Value = std::fs::read_to_string(&p)
                    .ok()
                    .and_then(|s| serde_json::from_str(&s).ok())
                    .unwrap_or(Value::Null);
                file_hire_result(
                    &dir,
                    &p,
                    ".failed",
                    &format!("{req_id}.json"),
                    &serde_json::json!({
                        "error": "the app stopped while this agent was being added",
                        "request": raw_val
                    }),
                );
            }
        }
    }

    if state.hire_inflight.lock().is_some() {
        return;
    }
    let (may_add, registered_repos) = {
        let mut cfg_store = state.config.lock();
        let cfg = cfg_store.read();
        let may = cfg
            .extra
            .get("orchestratorMayAddLasting")
            .and_then(|v| v.as_bool())
            .unwrap_or(true);
        (may, cfg.registered_repos)
    };
    if !may_add {
        return;
    }
    let ui_hire_runner = state
        .hire_runner_ready
        .load(std::sync::atomic::Ordering::Relaxed)
        && state.events_tx.receiver_count() > 0;

    let Ok(entries) = std::fs::read_dir(&dir) else {
        return;
    };
    let mut files: Vec<PathBuf> = entries
        .flatten()
        .map(|e| e.path())
        .filter(|p| {
            p.is_file()
                && p.extension().and_then(|s| s.to_str()) == Some("json")
                && !p
                    .file_name()
                    .and_then(|n| n.to_str())
                    .is_some_and(|n| n.starts_with('.'))
        })
        .collect();
    files.sort();
    let Some(file) = files.into_iter().next() else {
        return;
    };
    let fname = file
        .file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .unwrap_or_else(|| "hire.json".to_string());
    let req_id = fname.trim_end_matches(".json").to_string();
    let raw_text = match std::fs::read_to_string(&file) {
        Ok(s) => s,
        Err(_) => return,
    };
    let raw_val: Value = match serde_json::from_str(&raw_text) {
        Ok(v) => v,
        Err(_) => {
            file_hire_result(
                &dir,
                &file,
                ".failed",
                &fname,
                &serde_json::json!({ "error": "invalid JSON in hire request" }),
            );
            return;
        }
    };
    if dir.join(".done").join(&fname).is_file() {
        let err = "a request with this id was run before; give a new request a new file name";
        file_hire_result(
            &dir,
            &file,
            ".failed",
            &fname,
            &serde_json::json!({ "error": err, "request": raw_val }),
        );
        inform_god_hire(state, &format!("Hire request {req_id} rejected"), err);
        return;
    }
    let name = raw_val
        .get("name")
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("");
    if name.is_empty() {
        let err = "the file names no agent";
        file_hire_result(
            &dir,
            &file,
            ".failed",
            &fname,
            &serde_json::json!({ "error": err, "request": raw_val }),
        );
        inform_god_hire(state, &format!("Hire request {req_id} rejected"), err);
        return;
    }

    let reg = state.hive.lock().registry();
    if let Some(before) = added_before_hire(&dir, &reg, &raw_val) {
        let err = format!(
            "{name} with this role is already here as {before}, from an earlier request, so this one was not run. To add another, give it a different name."
        );
        file_hire_result(
            &dir,
            &file,
            ".failed",
            &fname,
            &serde_json::json!({ "error": err, "request": raw_val }),
        );
        inform_god_hire(state, &format!("Hire request {req_id} rejected"), &err);
        return;
    }
    let base_id = project_folder_name(name);
    let mut agent_id = base_id.clone();
    let mut n = 2usize;
    while reg
        .get("agents")
        .and_then(|a| a.get(&agent_id))
        .is_some()
        || state.pty.info(&format!("pty-{agent_id}")).is_some()
    {
        agent_id = format!("{base_id}-{n}");
        n += 1;
    }

    let cfg_obj = raw_val.get("configs");
    let mut folder: Option<String> = None;
    if let Some(cwd_str) = raw_val.get("cwd").and_then(|v| v.as_str()).map(str::trim)
        && !cwd_str.is_empty()
    {
        let expanded = expand_tilde(cwd_str);
        let allowed_registered = registered_repos.iter().any(|r| expand_tilde(r) == expanded);
        let allowed_project = if state.mounted_home.is_some() {
            state.mounted_project_path(&hive_root.join("projects"), &expanded).is_ok()
        } else {
            in_hive_projects(&hive_root, &expanded)
        };
        if !allowed_registered && !allowed_project {
            let err = format!(
                "the folder {cwd_str} is not in registeredRepos nor under hive/projects"
            );
            file_hire_result(
                &dir,
                &file,
                ".failed",
                &fname,
                &serde_json::json!({ "error": err, "request": raw_val }),
            );
            inform_god_hire(state, &format!("Hire request {req_id} rejected"), &err);
            return;
        }
        if allowed_project {
            let _ = std::fs::create_dir_all(&expanded);
            if let Some(top) = hive_project_top_of(&hive_root, &expanded) {
                let _ = md_git::init_repo_sync(&top, Some("Project folder made by Munder Difflin"));
            }
        }
        folder = Some(expanded.to_string_lossy().into_owned());
    } else if registered_repos.is_empty() {
        let projects = hive_root.join("projects");
        let default_dir = projects.join(&agent_id);
        if state.mounted_home.is_some()
            && let Err(error) = state.mounted_project_path(&projects, &default_dir)
        {
            file_hire_result(
                &dir, &file, ".failed", &fname, &serde_json::json!({ "error": error, "request": raw_val }),
            );
            inform_god_hire(state, &format!("Hire request {req_id} rejected"), &error);
            return;
        }
        let _ = std::fs::create_dir_all(&default_dir);
        let _ = md_git::init_repo_sync(&default_dir, Some("Project folder made by Munder Difflin"));
        folder = Some(default_dir.to_string_lossy().into_owned());
    }

    let claimed = dir.join(format!(".inflight-{fname}"));
    if std::fs::rename(&file, &claimed).is_err() {
        return;
    }

    let mut card = serde_json::Map::new();
    card.insert("name".to_string(), Value::String(name.to_string()));
    let src_obj = cfg_obj
        .and_then(|v| v.as_object())
        .or_else(|| raw_val.as_object());
    if let Some(c) = src_obj {
        for key in ["role", "goal", "character", "accent", "provider", "model", "commandFlags", "capabilities"] {
            let val = c.get(key).or_else(|| raw_val.get(key));
            if let Some(val) = val
                && !val.is_null()
            {
                card.insert(key.to_string(), val.clone());
            }
        }
        // `munder-difflin/hire@1` uses flat `description` for the agent's role.
        if !card.contains_key("role")
            && let Some(desc) = c.get("description").or_else(|| raw_val.get("description"))
            && !desc.is_null()
        {
            card.insert("role".to_string(), desc.clone());
        }
        let isolate = c
            .get("isolate")
            .or_else(|| raw_val.get("isolate"))
            .and_then(|v| v.as_bool())
            .unwrap_or(true);
        card.insert("isolate".to_string(), Value::Bool(isolate));
    } else {
        card.insert("isolate".to_string(), Value::Bool(true));
    }

    if ui_hire_runner {
        *state.hire_inflight.lock() = Some(crate::state::HireInflight {
            req_id: req_id.clone(),
            file_path: claimed,
            agent_id: agent_id.clone(),
            name: name.to_string(),
            started_at: now,
        });
        let mut job = Map::new();
        job.insert("reqId".to_string(), Value::String(req_id.clone()));
        job.insert("agentId".to_string(), Value::String(agent_id.clone()));
        job.insert("card".to_string(), Value::Object(card));
        if let Some(cwd_val) = folder {
            job.insert("cwd".to_string(), Value::String(cwd_val));
        }
        state.emit("hire:request", Value::Object(job));
        return;
    }

    // Headless hire path: persist into roster + registry + start agent PTY directly without requiring browser UI.
    card.insert("id".to_string(), Value::String(agent_id.clone()));
    if !card.contains_key("provider") {
        let resolved = state
            .resolve_agent_provider(None, "god")
            .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
            .unwrap_or_else(|| "opencode".to_string());
        card.insert("provider".to_string(), Value::String(resolved));
    }
    if let Some(ref cwd_val) = folder {
        card.insert("cwd".to_string(), Value::String(cwd_val.clone()));
    }
    card.entry("status".to_string())
        .or_insert_with(|| Value::String("idle".to_string()));
    card.entry("action".to_string())
        .or_insert_with(|| Value::String("idle".to_string()));
    card.insert("archived".to_string(), Value::Bool(false));
    card.insert("stopped".to_string(), Value::Bool(false));

    let agent_card_val = Value::Object(card.clone());
    {
        let mut store = state.roster.lock();
        let mut snap = store.read(Some(&home)).unwrap_or(md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            agents: Vec::new(),
            archived: Vec::new(),
            restorable: Vec::new(),
            queues: HashMap::new(),
            selected_id: None,
        });
        snap.agents
            .retain(|a| a.get("id").and_then(Value::as_str) != Some(agent_id.as_str()));
        snap.agents.push(agent_card_val.clone());
        let _ = store.write(Some(&home), &snap);
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
            .sync_roster(&snap.agents, &snap.archived);
    }

    let pty_started = wake_agent_pty(state, &agent_id, &card);
    file_hire_result(
        &dir,
        &claimed,
        ".done",
        &format!("{req_id}.json"),
        &serde_json::json!({
            "agentId": agent_id,
            "name": name,
            "headless": true,
            "ptyStarted": pty_started,
            "request": raw_val,
        }),
    );
    state.emit(
        "hive:agentHired",
        serde_json::json!({ "reqId": req_id, "agentId": agent_id, "card": agent_card_val }),
    );
    state.emit(
        "projects:changed",
        crate::routes_fs_git::build_projects_payload(state),
    );
    state.hive.lock().append_log(&serde_json::json!({
        "kind": "hire-request-done",
        "reqId": req_id,
        "agentId": agent_id,
        "name": name,
        "headless": true,
        "ptyStarted": pty_started,
    }));
    inform_god_hire(
        state,
        &format!("Hired {name} ({agent_id})"),
        &format!("Agent `{name}` (`{agent_id}`) was added headlessly and persisted to roster/registry."),
    );
    crate::routes_diagnostics::emit_flow_health(state);
}

