//! Spawn (`spawn-requests/`) file queue intake extracted from `hive_poller.rs`.
//! Hire (`hire-requests/`) processing lives in `hive_hire.rs`.

pub use crate::hive_hire::process_hire_requests;
pub(crate) use crate::hive_hire::{file_hire_result, inform_god_hire};

use crate::routes_hive::{dispatch_mcp_ids_with_clone, now_ms, preserved_unmerged_keys};
use crate::routes_hive_delivery::{deliver_or_enqueue_inner, deliver_or_enqueue_temp_job};
use crate::routes_hive_orchestration::{brief_in_workspace, workspace_write_guidance};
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

#[derive(serde::Deserialize, serde::Serialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(crate) struct ManagedTempRequest {
    request_id: String,
    #[serde(default)]
    agent_file: String,
    objective: String,
    #[serde(default)]
    cwd: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    shortcut: Option<String>,
    #[serde(default)]
    depends_on: Vec<String>,
    #[serde(default)]
    requires_approved: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    require_approved_dependencies: Option<bool>,
    #[serde(default)]
    expected_artifacts: Vec<String>,
    #[serde(default)]
    requires_mcp: Vec<String>,
    #[serde(default)]
    requires_capabilities: Vec<String>,
}

fn managed_temp_path(state: &AppState, id: &str) -> Result<PathBuf, crate::error::ApiError> {
    use crate::error::ApiError;
    if !md_core::repo_fs::is_safe_id(id) || id.len() > 64 {
        return Err(ApiError::bad_request("invalid_request_id", "Use a short request ID made of letters, numbers, dashes, or underscores."));
    }
    state.harness_home()
        .map(|home| home.join("hive/spawn-requests").join(format!("cli-{id}.json")))
        .ok_or_else(|| ApiError::conflict("office_not_configured", "Set up the Office before hiring a temp."))
}

fn temp_receipt(path: &std::path::Path, receipt_dir: &str) -> Option<Value> {
    let receipt = path.parent()?.join(receipt_dir).join(path.file_name()?);
    serde_json::from_slice(&std::fs::read(receipt).ok()?).ok()
}

fn managed_temp_status(path: &std::path::Path, id: &str) -> Value {
    use serde_json::json;
    let pending = path.is_file();
    if let Some(receipt) = temp_receipt(path, ".done") {
        if !receipt["taskId"].is_string() {
            return json!({"ok":true,"requestId":id,"state":"accepted",
                "message":"The launch receipt has no task ID. Use md-hive status to locate the task before dispatching dependent work."});
        }
        return json!({"ok":true,"requestId":id,"state":"started","taskId":receipt["taskId"],"workerId":receipt["workerId"]});
    }
    if let Some(receipt) = temp_receipt(path, ".failed") {
        return json!({"ok":false,"requestId":id,"state":"rejected","error":receipt["error"]});
    }
    if pending {
        return json!({"ok":true,"requestId":id,"state":"queued"});
    }
    json!({"ok":false,"requestId":id,"state":"unknown","error":"Temp request not found."})
}

pub(crate) fn enqueue_managed_temp(state: &AppState, mut req: ManagedTempRequest) -> Result<(String, PathBuf), crate::error::ApiError> {
    use crate::error::ApiError;
    let _maintenance = state.maintenance.try_read()
        .map_err(|_| ApiError::conflict("office_busy", "Office is applying a workspace change. Retry this request shortly."))?;
    let id = req.request_id.clone();
    let path = managed_temp_path(state, &id)?;
    let cfg = state.config.lock().read();
    if !cfg.orchestrator_may_spawn || cfg.extra.get("allowTemps").and_then(Value::as_bool) == Some(false) {
        return Err(ApiError::conflict("temp_dispatch_disabled", "Temp dispatch is disabled in Office settings."));
    }
    let shortcut = crate::temp_shortcuts::apply_managed_temp_shortcut(state, &cfg, req.shortcut.as_deref(), &mut req.agent_file, &req.cwd)?;
    if req.objective.trim().is_empty() || (shortcut.is_none() && req.cwd.trim().is_empty()) {
        return Err(ApiError::bad_request("incomplete_temp_request", "Provide the temp objective and shared project directory."));
    }
    let payload = serde_json::to_value(&req)
        .map_err(|error| ApiError::internal("temp_request", error.to_string()))?;
    if !req.agent_file.trim().is_empty() && (!md_core::repo_fs::is_safe_id(&req.agent_file)
        || crate::routes_catalog::read_template_file(state, &req.agent_file).is_none())
        || (shortcut.is_none() && req.agent_file.trim().is_empty())
    {
        return Err(ApiError::bad_request("unknown_temp_template", "Choose an installed role template from the fleet catalog."));
    }
    state.sync_hive_home();
    let hive = state.hive.lock();
    hive.ensure_hive()?;
    let status = managed_temp_status(&path, &id);
    if status["state"] == "unknown" {
        md_core::repo_fs::atomic_write_json(&path, &payload)?;
    } else {
        let previous = match status["state"].as_str() {
            Some("started" | "accepted") => temp_receipt(&path, ".done"),
            Some("rejected") => temp_receipt(&path, ".failed")
                .and_then(|receipt| serde_json::from_str(receipt["raw"].as_str()?).ok()),
            _ => std::fs::read(&path).ok().and_then(|raw| serde_json::from_slice(&raw).ok()),
        };
        if let Some(previous) = previous
            && payload.as_object().is_some_and(|fields| fields.iter().any(|(key, value)| previous[key] != *value))
        {
            return Err(ApiError::conflict("temp_request_id_in_use", "Use a new request ID when changing a temp brief."));
        }
    }
    Ok((id, path))
}

pub(crate) async fn wait_managed_temp(path: PathBuf, id: &str) -> Value {
    let deadline = tokio::time::Instant::now() + std::time::Duration::from_secs(4);
    loop {
        let status = managed_temp_status(&path, id);
        if status["state"] != "queued" || tokio::time::Instant::now() >= deadline {
            return status;
        }
        tokio::time::sleep(std::time::Duration::from_millis(100)).await;
    }
}

pub(crate) fn lookup_managed_temp(state: &AppState, id: &str) -> Result<Value, crate::error::ApiError> {
    Ok(managed_temp_status(&managed_temp_path(state, id)?, id))
}

fn inherit_clone_config_rows(state: &AppState, src_id: &str, dst_id: &str) -> bool {
    let mut cfg_store = state.config.lock();
    let cur = cfg_store.read();
    let mut patch = Map::new();
    for key in ["agentCapabilityOverrides", "agentMcp", "agentCustomMcp", "agentSkills", "agentSkillsOff"] {
        let Some(mut map) = cur.extra.get(key).and_then(Value::as_object).cloned() else {
            continue;
        };
        let Some(src_val) = map.get(src_id).cloned() else {
            continue;
        };
        if !map.contains_key(dst_id) {
            map.insert(dst_id.to_string(), src_val);
            patch.insert(key.to_string(), Value::Object(map));
        }
    }
    if patch.is_empty() {
        false
    } else {
        cfg_store.update(Value::Object(patch)).is_ok()
    }
}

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

/// Only a named, interrupted temp may be retired by a replacement request.
fn retire_replaced_worker(state: &AppState, task: &Value, owner: &str) -> Result<(), String> {
    let id = task["id"].as_str().ok_or("Missing task ID")?;
    let pty_id = format!("pty-{owner}");
    let ledger = state.hive.lock().tasks();
    let tasks = ledger["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    if !tasks.iter().any(|current| current == task) {
        return Err("Task changed before handoff. Read the current board.".into());
    }
    if state.launching_agents.lock().contains(owner) {
        return Err("The original temp is starting. Wait and check its progress.".into());
    }
    let worker = state.workers.lock().iter().find(|w| w.worker_id == owner).cloned();
    if let Some(worker) = worker {
        if crate::worker_lifecycle::worker_activity(state, &worker, tasks, now_ms()).0 != "needs_recovery"
            || crate::opencode_delivery::recovery_wait_since(state, id, owner).is_none()
        {
            return Err("The original temp has no confirmed interrupted turn. Leave it running or stop it explicitly before replacing it.".into());
        }
        let removed = {
            let mut workers = state.workers.lock();
            workers.iter().position(|w| w.worker_id == owner && !w.releasing)
                .map(|i| workers.remove(i))
        };
        let Some(removed) = removed else {
            return Err("The original temp is finishing. Read the current board.".into());
        };
        crate::worker_lifecycle::finish_worker_record(state, removed, "superseded", true, None);
    } else if state.pty.info(&pty_id).is_some() {
        return Err("The original temp still has a terminal. Stop it before replacing it.".into());
    }
    Ok(())
}

fn temp_id_filed(dirs: &[(PathBuf, String)], req_id: &str, receipt_dir: &str) -> bool {
    let file = format!("{req_id}.json");
    dirs.iter()
        .any(|(d, _)| d.join(receipt_dir).join(&file).is_file())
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
        .filter(|s| matches!(*s, "slack" | "webhook" | "mission" | "teammate"))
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
    let (allow_temps, max_workers, max_temps_per_agent, default_provider, config) = {
        let cfg = state.config.lock().read();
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
        (allow, max_w, max_per_agent, prov, cfg)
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
            let replacement_slot = parsed_req.as_ref()
                .and_then(|req| req["replaceWorkerId"].as_str())
                .filter(|_| requester == "god")
                .is_some_and(|id| state.workers.lock().iter().any(|worker| worker.worker_id == id));
            if state.workers.lock().len() >= max_workers && !replacement_slot {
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
                let receipt = dir.join(".failed").join(&fname);
                if !receipt.is_file()
                    && let Err(error) = md_core::repo_fs::atomic_write_json(
                        &receipt,
                        &serde_json::json!({ "error": reason, "raw": raw }),
                    )
                {
                    tracing::warn!(request = %fname, %error, "could not file the temp launch rejection");
                    return;
                }
                if let Err(error) = std::fs::remove_file(&path) {
                    tracing::warn!(request = %fname, %error, "could not remove the rejected temp request");
                }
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
            if let Some(obj) = req.as_object() {
                const TYPO_HINTS: &[(&str, &str)] = &[
                    ("requiresMcps", "requiresMcp"),
                    ("requiredMcps", "requiresMcp"),
                    ("expectedArtifact", "expectedArtifacts"),
                    ("dependOn", "dependsOn"),
                    ("requireCapabilities", "requiresCapabilities"),
                    ("requiresCapability", "requiresCapabilities"),
                ];
                if let Some((bad, good)) = TYPO_HINTS.iter().find(|(bad, _)| obj.contains_key(*bad)) {
                    fail_file(&format!("Unknown field '{bad}' — use '{good}'."));
                    continue;
                }
                if let Some(arts) = obj.get("expectedArtifacts").and_then(Value::as_array)
                    && let Some(bad_dir) = arts.iter().filter_map(Value::as_str).find(|p| {
                        let t = p.trim();
                        t.ends_with('/') || t.ends_with('\\') || t == "." || t == ".."
                    })
                {
                    fail_file(&format!(
                        "expectedArtifacts must list individual file paths, not directory '{bad_dir}'."
                    ));
                    continue;
                }
            }
            let active_shortcut = match crate::temp_shortcuts::resolve_spawn_shortcut(state, &config, &req) {
                Ok(s) => s, Err(err) => { fail_file(&err); continue; }
            };
            let base_slug = spawn_request_id(&req, &fname);
            let worker_id = format!("worker-{base_slug}");
            let pty_id = format!("pty-{worker_id}");
            let already_running = state.pty.info(&pty_id).is_some()
                || state
                    .workers
                    .lock()
                    .iter()
                    .any(|w| w.worker_id == worker_id);
            let archived = state.hive.lock().registry()["agents"][&worker_id]["archived"] == true;
            let accepted = dir.join(".done").join(&fname).is_file() || temp_id_filed(&dirs, &base_slug, ".done");
            let rejected = dir.join(".failed").join(&fname).is_file() || temp_id_filed(&dirs, &base_slug, ".failed");
            if already_running || archived || accepted || rejected {
                let reason = if already_running || archived || accepted {
                    format!("Request ID already used. Inspect the existing .done receipt and the task for {worker_id} before taking further action.")
                } else {
                    "Request ID already used by a rejected launch. Read the original .failed receipt. Correct the request and submit it under a new filename. Omit the explicit id or use a new id.".to_owned()
                };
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
            let Some(_launch) = state.reserve_launch(&worker_id) else { continue; };
            let slug = base_slug;

            let has_registered_repos = !config.registered_repos.is_empty();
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
                if std::fs::create_dir_all(home.join("worktrees")).is_err() || std::fs::create_dir(&wt_dir).is_err() {
                    fail_file("Could not allocate a private clone workspace. Inspect the existing worker folder.");
                    continue;
                }
                clone_folder = Some(wt_dir);
            }

            let cwd_raw = req.get("cwd").and_then(|v| v.as_str()).map(str::trim).unwrap_or("");
            let shortcut_scratch = if active_shortcut.as_ref().is_some_and(|s| s.output_mode == crate::temp_shortcuts::ShortcutOutputMode::Summary) && cwd_raw.is_empty() && clone_meta.is_none() {
                match crate::temp_shortcuts::prepare_shortcut_scratch(&hive_root, &worker_id) {
                    Ok(dir) => Some(dir), Err(err) => { fail_file(&err); continue; }
                }
            } else { None };
            let base_cwd = if let Some(ref sd) = shortcut_scratch { sd.clone() }
                else if let Some(ref cf) = clone_folder { cf.clone() }
                else if let Some(ref ccwd) = clone_cwd { ccwd.clone() }
                else if !cwd_raw.is_empty() { expand_tilde(cwd_raw) }
                else if !has_registered_repos { projects_root.join(project_folder_name(&worker_id)) }
                else { fail_file("missing required 'cwd'"); continue; };
            let managed_project = in_hive_projects(&hive_root, &base_cwd);
            if !managed_project && clone_meta.is_none() && shortcut_scratch.is_none() {
                let registered = base_cwd.canonicalize().ok().is_some_and(|cwd| {
                    config.registered_repos.iter().any(|repo| expand_tilde(repo).canonicalize()
                        .is_ok_and(|root| cwd.starts_with(root)))
                });
                if !registered {
                    fail_file("Choose a registered repository or a folder under hive/projects.");
                    continue;
                }
            }
            if managed_project {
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

            let isolate = clone_folder.is_none() && shortcut_scratch.is_none()
                && (clone_cwd.is_some() || if active_shortcut.is_some() { req.get("isolate").and_then(|v| v.as_bool()) == Some(true) } else { req.get("isolate").and_then(|v| v.as_bool()) != Some(false) });
            if req.get("worktree").and_then(Value::as_str).is_some_and(|p| !p.trim().is_empty()) {
                fail_file("Use cwd for an existing workspace, or isolate:true for an office-managed worktree.");
                continue;
            }
            let requested_task_id = req
                .get("taskId")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string);
            let replacing = req["replaceWorkerId"].as_str();
            if req.get("replaceWorkerId").is_some() && !(requester == "god" && requested_task_id.is_some()
                && replacing.is_some_and(|id| id.starts_with("worker-") && md_core::repo_fs::is_safe_id(id) && id != worker_id))
            {
                fail_file("Only the orchestrator can replace a temp. Supply taskId and the current temp ID in replaceWorkerId.");
                continue;
            }
            let all_tasks = state
                .hive
                .lock()
                .tasks()
                .get("tasks")
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            let short_id = worker_id.strip_prefix("worker-").unwrap_or(&worker_id);
            let linked_task = all_tasks.iter().find(|task| {
                if let Some(id) = &requested_task_id {
                    return task["id"] == id.as_str();
                }
                task["id"].is_string()
                    && md_hive::dag::task_accepts_human_qa(task)
                    && matches!(task["assignee"].as_str(), Some(id) if id == worker_id || id == short_id)
            }).cloned();
            let linked_task_id = linked_task.as_ref().and_then(|task| task["id"].as_str());
            if let Some(id) = requested_task_id.as_deref() && linked_task.is_none() {
                fail_file(&format!("Task `{id}` does not exist. For a new task, omit taskId. Office creates its card and returns the assigned taskId in the .done receipt. To attach a temp to existing work, use a taskId from the board."));
                continue;
            }
            if let Some(task) = &linked_task && !md_hive::dag::task_accepts_human_qa(task) {
                fail_file("The linked task is closed. Use an unfinished card for existing work or omit taskId to create a new task.");
                continue;
            }
            if let Some(owner) = replacing
                && linked_task.as_ref().and_then(|task| task["assignee"].as_str()) != Some(owner)
            {
                fail_file("The original temp no longer owns this task. Read the current board.");
                continue;
            }
            if let Some(task) = &linked_task
                && let Some(owner) = task["assignee"].as_str()
                && replacing != Some(owner)
                && state.workers.lock().iter().any(|w| w.worker_id == owner)
            {
                fail_file(&format!("Task already has a running temp: {owner}. Read its card before retrying."));
                continue;
            }
            if let Some(task) = &linked_task
                && task["status"] == "doing"
                && task["assignee"].as_str().is_some_and(|id| !id.is_empty() && id != worker_id && id != short_id && id != requester && replacing != Some(id))
            {
                fail_file("The card already has an active assignee. Use a separate dependent card for this temp.");
                continue;
            }
            if requester == "god" && linked_task_id.is_none() && !is_inbound {
                let workers = state.workers.lock().clone();
                let project = base_cwd.canonicalize().ok();
                let prior_task = all_tasks.iter().find(|task| {
                    let Some((task_id, owner)) = task["id"].as_str().zip(task["assignee"].as_str()) else { return false; };
                    if task["status"] != "doing" || crate::opencode_delivery::recovery_wait_since(state, task_id, owner).is_none() {
                        return false;
                    }
                    let Some(worker) = workers.iter().find(|w| w.worker_id == owner && w.requested_by == requester) else { return false; };
                    if crate::worker_lifecycle::worker_activity(state, worker, &all_tasks, now_ms()).0 != "needs_recovery" {
                        return false;
                    }
                    let receipt = dir.join(".done").join(format!("{}.json", worker.req_id));
                    let original_cwd = std::fs::read_to_string(receipt).ok()
                        .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
                        .and_then(|request| request["cwd"].as_str().map(expand_tilde))
                        .unwrap_or_else(|| PathBuf::from(&worker.cwd));
                    project.is_some() && original_cwd.canonicalize().ok() == project
                });
                if let Some(task) = prior_task {
                    fail_file(&format!(
                        "This project has interrupted work on {}. Link the existing task with taskId and replaceWorkerId, or link a separate card for genuinely new work.",
                        task["id"]
                    ));
                    continue;
                }
            }
            let in_git_repo = md_git::is_repo_sync(&base_cwd);
            let non_git_busy = if isolate && clone_folder.is_none() && !in_git_repo {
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
            let template_file = if clone_meta.is_none() {
                req.get("agentFile").and_then(|v| v.as_str()).map(str::trim).filter(|s| !s.is_empty())
                    .or_else(|| active_shortcut.as_ref().and_then(|s| s.agent_file.as_deref()))
                    .and_then(|tid| crate::routes_catalog::read_template_file(state, tid))
            } else { None };
            let mut req = req.clone();
            if req.get("requireApprovedDependencies").is_none()
                && req["agentFile"] == "legal-and-compliance" && template_file.is_some()
                && (!md_hive::dag::dependency_ids(&req).is_empty()
                    || linked_task.as_ref().is_some_and(|task|
                        !md_hive::dag::dependency_ids(task).is_empty()))
            {
                req["requireApprovedDependencies"] = Value::Bool(true);
            }
            let brand_kit_writes = match req.get("brandKitWrites") {
                None => None,
                Some(value) if requester == "god" && !is_inbound => {
                    let result = serde_json::from_value::<Vec<String>>(value.clone())
                        .map_err(|_| "brandKitWrites must be a list of Brand Kit file paths.")
                        .and_then(|paths| md_hive::workspace::validate_brand_kit_writes(&paths));
                    match result {
                        Ok(paths) => Some(paths),
                        Err(reason) => { fail_file(reason); continue; }
                    }
                }
                Some(_) => { fail_file("Only God can grant Brand Kit writes."); continue; }
            };
            let tpl_cfg = template_file.as_ref().and_then(|t| t.get("configs"));
            let explicit_req_cmd = req
                .get("command")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty());
            if explicit_req_cmd.is_some_and(|cmd| !state.temp_launch_commands.iter().any(|allowed| allowed == cmd)) {
                fail_file("Select the engine with provider and model. Custom launch commands require a server-approved command.");
                continue;
            }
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
                .or_else(|| active_shortcut.as_ref().and_then(|s| s.provider.clone()))
                .or_else(|| clone_meta.as_ref().and_then(|(_, _, p, _, _)| p.clone()))
                .or(tpl_provider)
                .unwrap_or_else(|| default_provider.clone());
            if !md_providers::is_supported_office_provider(&provider) {
                fail_file("Unsupported office engine. Select a configured provider.");
                continue;
            }
            let resolved_template = template_file.as_ref().map(|file| {
                crate::routes_agent_file::resolve_agent_file_for_provider(file, &provider)
            });
            let accepted_template_parts = resolved_template.as_ref().map(|file| {
                crate::routes_agent_file::collect_template_accept_ids(state, file)
            }).unwrap_or_default();
            let clone_src_id = clone_meta.as_ref().map(|(cid, _, _, _, _)| cid.as_str());
            let capabilities = if let Some(id) = clone_src_id {
                state.hive.lock().registry()["agents"][id]["capabilities"].clone()
            } else {
                resolved_template.as_ref().map(|file| file["configs"]["capabilities"].clone()).unwrap_or_default()
            };
            let avail_mcps = dispatch_mcp_ids_with_clone(
                state,
                &worker_id,
                clone_src_id,
                &accepted_template_parts,
            );
            let missing = md_hive::dag::missing_dispatch_capabilities(&req, linked_task.as_ref(), &capabilities);
            if !missing.is_empty() {
                let declared = capabilities.as_array().into_iter().flatten().filter_map(Value::as_str).collect::<Vec<_>>();
                let tool_ids: Vec<_> = missing.iter().filter(|name| {
                    avail_mcps.iter().any(|id| id.eq_ignore_ascii_case(name))
                }).map(String::as_str).collect();
                let mut reason = format!(
                    "The temp lacks required capabilities: {}. Declared capabilities: {}. Use those role labels in requiresCapabilities and describe methods or deliverables in objective. If a required role capability is missing, choose a template that declares it.",
                    missing.join(", "),
                    if declared.is_empty() { "none".into() } else { declared.join(", ") },
                );
                if !tool_ids.is_empty() {
                    reason.push_str(&format!(" Use requiresMcp for configured MCP IDs such as {}.", tool_ids.join(", ")));
                }
                fail_file(&reason);
                continue;
            }

            let unmerged_keys = preserved_unmerged_keys(state);
            match md_hive::dag::evaluate_dispatch_preflight(
                &req,
                linked_task.as_ref(),
                &all_tasks,
                &unmerged_keys,
                &avail_mcps,
                non_git_busy.as_deref().filter(|id| Some(*id) != replacing),
            ) {
                md_hive::dag::DispatchPreflight::Ready => {
                    let mut req_mcps =
                        md_hive::dag::extract_string_list(&req, &["requiresMcp", "requiredMcp"]);
                    if let Some(ref t) = linked_task {
                        req_mcps.extend(md_hive::dag::extract_string_list(
                            t,
                            &["requiresMcp", "requiredMcp"],
                        ));
                    }
                    if !req_mcps.is_empty() {
                        let unhealthy =
                            crate::routes_diagnostics::observed_needs_auth_mcps(state);
                        let broken: Vec<String> = req_mcps
                            .into_iter()
                            .filter(|m| unhealthy.contains_key(&m.trim().to_ascii_lowercase()))
                            .collect();
                        if !broken.is_empty() {
                            let reason = format!(
                                "required MCP auth expired or missing ({}): reconnect in Settings → OpenCode MCP before spawning",
                                broken.join(", ")
                            );
                            let trace_id = format!("tr-{worker_id}-{}", now_ms());
                            {
                                let mut sup = state.supervisor.lock();
                                sup.begin_trace(
                                    &trace_id,
                                    &objective.chars().take(80).collect::<String>(),
                                    Some(&worker_id),
                                    linked_task_id,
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
                                let target = if requester.is_empty() {
                                    "god"
                                } else {
                                    requester.as_str()
                                };
                                send_worker_inform(
                                    state,
                                    target,
                                    "[worker spawn blocked] MCP needs auth",
                                    &format!("Spawn-request `{fname}` blocked: {reason}"),
                                );
                            }
                            fail_file(&reason);
                            crate::routes_diagnostics::emit_flow_health(state);
                            continue;
                        }
                    }
                }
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
                            linked_task_id,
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

            let source_workspace = base_cwd.canonicalize().unwrap_or_else(|_| base_cwd.clone());
            let mut created_worktree: Option<PathBuf> = None;
            let cwd_path = if isolate && in_git_repo {
                let Some(relative) = md_git::checkout_root_sync(&source_workspace)
                    .and_then(|root| root.canonicalize().ok())
                    .and_then(|root| source_workspace.strip_prefix(root).ok().map(std::path::Path::to_path_buf))
                else {
                    fail_file("Could not resolve the project folder inside its Git checkout.");
                    continue;
                };
                let wt_dir = home.join("worktrees").join(project_folder_name(&worker_id));
                let branch = format!("temp/{worker_id}");
                let base_br = req.get("baseBranch").and_then(|v| v.as_str());
                if !wt_dir.exists()
                    && md_git::add_worktree_sync(&base_cwd, &wt_dir, &branch, base_br).is_ok()
                {
                    let workspace = if relative.as_os_str().is_empty() {
                        Some(wt_dir.clone())
                    } else {
                        wt_dir.to_str().zip(relative.to_str())
                            .and_then(|(root, rel)| md_core::repo_fs::safe_resolve(root, rel))
                            .filter(|folder| std::fs::create_dir_all(folder).is_ok())
                    };
                    let Some(workspace) = workspace else {
                        md_git::remove_worktree_sync(&base_cwd, &wt_dir);
                        fail_file("Could not open the project folder inside the isolated worktree.");
                        continue;
                    };
                    created_worktree = Some(wt_dir);
                    workspace
                } else {
                    fail_file("Could not create the isolated Git worktree. Inspect the base branch and existing worktree before retrying.");
                    continue;
                }
            } else {
                base_cwd.clone()
            };
            let worktree_val = created_worktree.as_ref().map(|p| p.to_string_lossy().into_owned());
            let model_opt = req
                .get("model")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .or_else(|| clone_meta.as_ref().and_then(|(_, _, _, m, _)| m.as_deref()))
                .or(tpl_model.as_deref())
                .or_else(|| crate::worker_lifecycle::default_temp_model(&config, &provider, &default_provider));
            let has_explicit_cmd = explicit_req_cmd
                .is_some_and(|s| !s.trim().is_empty());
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

            let mut template_applied = if let Some(file) = resolved_template.as_ref()
                && !accepted_template_parts.is_empty()
            {
                let result = crate::routes_agent_file::apply_agent_file_sync(
                    state, &worker_id, file, &accepted_template_parts,
                );
                if result["ok"].as_bool() != Some(true) {
                    crate::routes_agent_file::forget_template_temp_rows(state, &worker_id);
                    if let Some(ref wt) = created_worktree {
                        md_git::remove_worktree_sync(&base_cwd, wt);
                    }
                    fail_file(result["error"].as_str().unwrap_or("Unable to apply the worker template."));
                    continue;
                }
                true
            } else {
                false
            };

            // P1.1: Allow `spawn-requests/*.json` to attach bundled `skills`/`role-skills`
            // directly (`"skills": ["competitor-profiling", "hallmark"]`) with zero friction.
            if let Some(extra_skills) = req.get("skills").and_then(Value::as_array) {
                let valid: Vec<String> = extra_skills
                    .iter()
                    .filter_map(Value::as_str)
                    .map(str::trim)
                    .filter(|s| md_core::repo_fs::is_safe_id(s))
                    .map(ToString::to_string)
                    .collect();
                if !valid.is_empty() {
                    let mut cfg_store = state.config.lock();
                    let cfg = cfg_store.read();
                    let mut agent_skills = cfg
                        .extra
                        .get("agentSkills")
                        .and_then(Value::as_object)
                        .cloned()
                        .unwrap_or_default();
                    let mut list: Vec<String> = agent_skills
                        .get(&worker_id)
                        .and_then(Value::as_array)
                        .map(|arr| {
                            arr.iter()
                                .filter_map(Value::as_str)
                                .map(ToString::to_string)
                                .collect()
                        })
                        .unwrap_or_default();
                    for s in valid {
                        if !list.iter().any(|existing| existing == &s) {
                            list.push(s);
                        }
                    }
                    agent_skills.insert(worker_id.clone(), serde_json::json!(list));
                    let _ = cfg_store.update(serde_json::json!({ "agentSkills": agent_skills }));
                    template_applied = true;
                }
            }

            let clone_config_inherited = if !template_applied
                && let Some(src_id) = clone_src_id
            {
                inherit_clone_config_rows(state, src_id, &worker_id)
            } else {
                false
            };

            let structured_supported = md_providers::capabilities_for(
                &provider,
                state.provider_registry.version(&provider),
            ).supports_structured_run;
            let structured_requested = req.get("structured").and_then(Value::as_bool)
                .unwrap_or_else(|| req["mode"] == "structured" ||
                    (md_providers::runner::structured_result_required(&provider) && !has_explicit_cmd));
            let structured = (structured_supported && structured_requested)
                .then(|| {
                    let auto_mode = state.config.lock().read().extra
                        .get("autoMode").and_then(Value::as_bool).unwrap_or(true);
                    md_providers::build_structured_command(&provider, model_opt, auto_mode, in_git_repo)
                })
                .flatten();
            let structured_mode = structured.is_some();
            let (command, args) = match &structured {
                Some(spec) => (spec.binary.clone(), spec.args.clone()),
                None => (cmd_bin, cmd_args),
            };
            let mut spawn_opts = SpawnOptions {
                id: pty_id.clone(),
                cwd: cwd_path.to_string_lossy().into_owned(),
                command,
                args,
                cols: Some(100),
                rows: Some(30),
                env: HashMap::new(),
                shell_script: None,
                provider: Some(provider.clone()),
                resume: Some(false),
                hive: model_opt.map(|model| serde_json::json!({ "model": model })),
            };
            let prepare_started = std::time::Instant::now();
            let prepared = crate::hive_bootstrap::prepare_agent_spawn(
                state,
                &mut spawn_opts,
                &worker_id,
                &name,
                &provider,
                false,
                Some("temp"),
            );
            let preparation_ms = prepare_started.elapsed().as_millis() as u64;
            let requested_effort = req["effort"].as_str();
            let effective_effort = if md_providers::runner::structured_result_required(&provider) {
                md_providers::antigravity_effort::launch_effort(&spawn_opts.args)
            } else {
                requested_effort
            }.map(str::to_owned);
            let browser_guidance = if spawn_opts.env.contains_key(crate::routes_browser::CLI_ENV)
                && crate::routes_browser::enabled(&state.config.lock().read(), &worker_id)
            {
                crate::routes_browser::AGENT_GUIDANCE
            } else {
                ""
            };
            let hr_str = hive_root.to_string_lossy().into_owned();
            let write_root = state.hooks.agent_project(&worker_id)
                .unwrap_or_else(|| cwd_path.clone());
            let cwd_disp = write_root.to_string_lossy();
            let worker_objective = if created_worktree.is_some() {
                let mapped = brief_in_workspace(objective, &base_cwd.to_string_lossy(), &cwd_disp);
                if source_workspace != base_cwd {
                    brief_in_workspace(&mapped, &source_workspace.to_string_lossy(), &cwd_disp)
                } else {
                    mapped
                }
            } else {
                objective.to_owned()
            };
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
            let mut role_context = String::new();
            if let Some(config) = resolved_template.as_ref().and_then(|file| file.get("configs")) {
                for (key, label) in [("role", "Role"), ("goal", "Goal")] {
                    if let Some(text) = config[key].as_str().map(str::trim).filter(|text| !text.is_empty()) {
                        role_context.push_str(&format!("{label}: {text}\n"));
                    }
                }
            }
            let job_context = format!("{clone_line}{role_context}");
            let skill_guidance = crate::hive_bootstrap::agent_skill_guidance(
                &hive_root.join("agents").join(&worker_id), &cwd_path, &worker_id, &provider,
                &state.config.lock().read().extra,
            );
            let brand_kit_guidance = crate::routes_hive_orchestration::brand_kit_write_guidance(
                std::path::Path::new(&hr_str),
                brand_kit_writes.as_deref().unwrap_or_default(),
            );
            let write_guidance = workspace_write_guidance(&cwd_disp);
            let runner_reports_completion = structured_mode && md_providers::runner::structured_result_required(&provider);
            let completion = if runner_reports_completion {
                "When finished, return a concise result and the paths of the files you wrote in your final response. Office records completion when the provider finishes the turn.".to_owned()
            } else {
                format!("When finished, write ONE JSON file to `{hr_str}/agents/{worker_id}/outbox/done-{worker_id}.json` containing:\n{{\"to\":\"{requester}\",\"act\":\"done\",\"subject\":\"Result\",\"body\":\"<concise summary of your findings/files written>\"}}")
            };
            let job_prompt = if let Some(ref sc) = active_shortcut {
                crate::temp_shortcuts::build_shortcut_job_prompt(&write_guidance, &requester, &worker_objective, &worker_id, sc, &completion)
            } else {
                format!("{write_guidance}\n{job_context}[TEMP JOB from {requester}] {worker_objective}\nYour AGENT_ID is `{worker_id}`. Read `{hr_str}/COMMANDS.md` if needed.{brand_kit_guidance}{browser_guidance}{skill_guidance}\n{completion}")
            };
            let trace_id = format!("tr-{worker_id}-{}", now_ms());

            let (registered, registration) = tokio::sync::oneshot::channel();
            let mut claim = None;
            let mut retry_preflight = false;
            let started = prepared.and_then(|seed_prompt| {
                let original_card = if let (Some(tid), Some(original)) = (linked_task_id, &linked_task) {
                    let card = if let Some(owner) = replacing {
                        retire_replaced_worker(state, original, owner)?;
                        let ledger = state.hive.lock().tasks();
                        ledger["tasks"].as_array().into_iter().flatten()
                            .find(|card| card["id"] == tid && card["assignee"] == owner
                                && md_hive::dag::task_accepts_human_qa(card)
                                && md_hive::dag::open_human_qa_count(card) == 0)
                            .cloned().ok_or("Task changed during handoff. Read the current board.")?
                    } else {
                        original.clone()
                    };
                    Some(card)
                } else {
                    None
                };
                if state.workers.lock().len() >= max_workers {
                    return Err("Temp capacity changed before launch. Read the current board.".into());
                }
                let mut patch = Map::from_iter([
                    ("assignee".into(), Value::String(worker_id.clone())),
                    ("tempOwner".into(), Value::String(worker_id.clone())),
                    ("cwd".into(), serde_json::json!(write_root)),
                    ("status".into(), Value::String("doing".into())),
                    ("lastError".into(), Value::Null),
                ]);
                if req["requireApprovedDependencies"] == true {
                    patch.insert("requireApprovedDependencies".into(), Value::Bool(true));
                }
                if let Some(paths) = &brand_kit_writes {
                    patch.insert("brandKitWrites".into(), serde_json::json!(paths));
                } else if original_card.as_ref().is_some_and(|card| card.get("brandKitWrites").is_some())
                    && !(requester == "god" && replacing.is_some()) {
                    patch.insert("brandKitWrites".into(), Value::Null);
                }
                for field in ["dependsOn", "requiresApproved", "requiresMcp", "requiresCapabilities", "expectedArtifacts"] {
                    let requested = md_hive::dag::extract_string_list(&req, &[field]);
                    if requested.is_empty() && field != "expectedArtifacts" {
                        continue;
                    }
                    let mut values = original_card.as_ref().map(|card| {
                        md_hive::dag::extract_string_list(card, &[field])
                    }).unwrap_or_default();
                    for value in requested {
                        if !values.contains(&value) {
                            values.push(value);
                        }
                    }
                    if field == "expectedArtifacts" && created_worktree.is_some() {
                        for value in &mut values {
                            let path = std::path::Path::new(value);
                            if let Ok(relative) = path.strip_prefix(&base_cwd)
                                .or_else(|_| path.strip_prefix(&source_workspace))
                                .or_else(|_| {
                                    base_cwd.strip_prefix(&home)
                                        .and_then(|project| path.strip_prefix(project))
                                })
                                && !relative.as_os_str().is_empty()
                            {
                                *value = relative.to_string_lossy().into_owned();
                            }
                        }
                        let mut seen = std::collections::HashSet::new();
                        values.retain(|value| seen.insert(value.clone()));
                    }
                    if !values.is_empty() {
                        patch.insert(field.into(), serde_json::json!(values));
                    }
                }
                let mut hive = state.hive.lock();
                let current = hive.tasks();
                let tasks = current["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
                if md_hive::dag::evaluate_dispatch_preflight(
                    &req, original_card.as_ref(), tasks, &unmerged_keys, &avail_mcps, None,
                ) != md_hive::dag::DispatchPreflight::Ready
                    || std::fs::read_to_string(&path).ok().as_deref() != Some(raw.as_str())
                {
                    retry_preflight = true;
                    return Err("Prerequisites changed before launch. Read the current board.".into());
                }
                let task_id = match linked_task_id {
                    Some(id) => id.to_owned(),
                    None => hive.next_task_id().map_err(|e| e.to_string())?,
                };
                let mut claimed = original_card.clone().unwrap_or_else(|| serde_json::json!({
                    "id": task_id,
                    "title": name,
                    "humanQA": [],
                }));
                for (key, value) in &patch {
                    claimed[key] = value.clone();
                }
                let saved = if original_card.is_some() {
                    hive.patch_task_if_current(&task_id, original_card.as_ref(), &patch)
                } else {
                    hive.add_task(claimed.clone())
                }.map_err(|e| e.to_string())?;
                if !saved {
                    return Err("Task changed before launch. Read the current board.".into());
                }
                claim = Some((task_id, claimed, original_card));
                drop(hive);
                if let Some(spec) = structured {
                    let eff_seed = active_shortcut.as_ref().map(|sc| crate::temp_shortcuts::build_shortcut_seed_prompt(&worker_id, &name, &cwd_disp, sc)).or(seed_prompt);
                    let full_prompt = match eff_seed {
                        Some(s) if !s.is_empty() => format!("{s}\n\n{job_prompt}"),
                        _ => job_prompt.clone(),
                    };
                    let stdin_prompt = spec.attach_prompt(&mut spawn_opts.args, full_prompt);
                    crate::worker_runner::spawn_structured_turn(
                        state.clone(),
                        crate::worker_runner::StructuredTurnSpec {
                            worker_id: worker_id.clone(),
                            trace_id: trace_id.clone(),
                            provider: provider.clone(),
                            launch: spawn_opts,
                            stdin_prompt,
                            preparation_ms,
                        },
                        registration,
                    )
                } else {
                    let res = crate::opencode_delivery::spawn_terminal(state, spawn_opts);
                    res.ok.then_some(()).ok_or_else(|| res.error.unwrap_or_else(|| "spawn failed".to_string()))
                }
            });
            if let Err(error) = started {
                if let Some((tid, claimed, previous)) = &claim {
                    let mut patch = Map::from_iter([
                        ("status".into(), Value::String("blocked".into())),
                        ("lastError".into(), Value::String(error.clone())),
                    ]);
                    if let Some(previous) = previous {
                        patch.insert("assignee".into(), previous["assignee"].clone());
                        patch.insert("tempOwner".into(), previous["tempOwner"].clone());
                    }
                    let _ = state.hive.lock().patch_task_if_current(tid, Some(claimed), &patch);
                    crate::routes_hive::emit_tasks_changed(state);
                }
                if template_applied || clone_config_inherited {
                    crate::routes_agent_file::forget_template_temp_rows(state, &worker_id);
                }
                if let Some(ref wt) = created_worktree {
                    md_git::remove_worktree_sync(&base_cwd, wt);
                }
                if let Some(ref cf) = clone_folder {
                    let _ = std::fs::remove_dir(cf);
                }
                if !retry_preflight {
                    fail_file(&error);
                }
                continue;
            }

            let base_branch = req["baseBranch"].as_str().map(str::to_owned)
                .or_else(|| md_git::branch_sync(&base_cwd)).unwrap_or_else(|| "main".into());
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
            let effective_model = req
                .get("model")
                .and_then(|v| v.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
                .or_else(|| model_opt.map(ToString::to_string));
            if let Some(ref eff_m) = effective_model {
                entry.insert("model".to_string(), Value::String(eff_m.clone()));
            }
            entry.insert("cwd".to_string(), Value::String(cwd_path.to_string_lossy().into_owned()));
            entry.insert("isTemp".to_string(), Value::Bool(true));
            entry.insert("tempFinishedAt".into(), Value::Null);
            entry.insert("archived".to_string(), Value::Bool(false));
            entry.insert("sleeping".to_string(), Value::Bool(false));
            entry.insert("stopped".to_string(), Value::Bool(false));
            entry.insert("status".to_string(), Value::String("working".to_string()));
            entry.insert("startedAt".to_string(), Value::Number(now_ms().into()));
            let effective_token_cap = req.get("tokenCap").and_then(Value::as_u64).or_else(|| active_shortcut.as_ref().and_then(|s| s.token_cap));
            let shortcut_id = active_shortcut.as_ref().map(|s| s.id.clone());
            let max_tool_calls = active_shortcut.as_ref().and_then(|s| s.max_tool_calls);
            entry.insert("tempLaunch".to_string(), serde_json::json!({
                "requestId": slug, "objective": objective, "baseBranch": base_branch,
                "worktree": worktree_val, "tokenCap": effective_token_cap,
                "shortcut": shortcut_id, "maxToolCalls": max_tool_calls,
                "requestedBy": requester, "cloneOf": clone_of,
                "hasSlack": req.get("slack").is_some(), "effort": effective_effort,
                "requestedEffort": requested_effort,
                "templateApplied": template_applied, "structured": structured_mode,
                "completionMode": if runner_reports_completion { "runner" } else { "outbox" },
                "taskId": linked_task_id, "replacesWorkerId": replacing,
            }));

            let task_id = claim.map(|(id, _, _)| id);
            let mut temp_msg_id: Option<String> = None;
            {
                let mut hive = state.hive.lock();
                if let Some(launch) = entry.get_mut("tempLaunch") {
                    launch["taskId"] = serde_json::json!(task_id);
                }
                let _ = hive.register_worker(&worker_id, entry);
                if let Ok(saved_msg) = hive.send_message(
                    serde_json::json!({
                        "to": worker_id,
                        "act": "request",
                        "subject": "Temp objective",
                        "body": job_prompt,
                    }),
                    &requester,
                ) {
                    temp_msg_id = saved_msg
                        .get("id")
                        .and_then(|v| v.as_str())
                        .map(ToString::to_string);
                }
                if structured_mode && let Some(id) = temp_msg_id.as_ref() {
                    // Structured runs already carry the launch prompt. Keep its history copy
                    // outside the manual inbox before exposing the worker registration.
                    hive.file_inbox_messages(&worker_id, std::slice::from_ref(id));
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
                base_branch,
                provider: provider.clone(),
                model: effective_model.clone(),
                command: worker_cmd_record,
                started_at,
                token_cap: effective_token_cap,
                has_slack: req.get("slack").is_some(),
                releasing: false,
                worktree: worktree_val,
                effort: effective_effort.clone(),
                requested_by: requester.clone(),
                clone_of: clone_of.map(ToString::to_string),
                template_applied,
                peak_tokens: 0,
                shortcut_id,
                max_tool_calls,
                tool_calls_used: 0,
            });

            // Publish the receipt after the board and runtime contain the same worker/task link.
            let done_path = dir.join(".done").join(&fname);
            let mut receipt = req.clone();
            receipt["taskId"] = serde_json::json!(task_id);
            receipt["workerId"] = serde_json::json!(worker_id);
            receipt["resolvedModel"] = serde_json::json!(effective_model);
            if let Some(effort) = effective_effort {
                receipt["appliedEffort"] = serde_json::json!(effort);
            }
            if let Err(error) = md_core::repo_fs::atomic_write_json(&done_path, &receipt) {
                tracing::warn!(%worker_id, %error, "could not publish the managed spawn receipt");
                let _ = std::fs::rename(&path, &done_path);
            } else if let Err(error) = std::fs::remove_file(&path) {
                tracing::warn!(%worker_id, %error, "could not remove the filed spawn request");
            }

            {
                let mut sup = state.supervisor.lock();
                let now = now_ms();
                sup.note_spawn(&worker_id, Some(&provider), now);
                sup.begin_trace(
                    &trace_id,
                    &objective.chars().take(80).collect::<String>(),
                    Some(&worker_id),
                    task_id.as_deref(),
                    if structured_mode { "Structured Runner" } else { "PTY Spawned" },
                    Some(format!("{provider} in {}", cwd_path.display())),
                    now,
                );
            }
            crate::routes_hive::emit_tasks_changed(state);
            crate::routes_diagnostics::emit_flow_health(state);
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
                    "model": effective_model,
                    "character": req.get("character").cloned().unwrap_or(Value::Null),
                    "accent": req.get("accent").cloned().unwrap_or(Value::Null),
                    "role": "temp", "shortcut": active_shortcut.as_ref().map(|s| s.id.as_str()),
                }),
            );
            if structured_mode {
                let _ = registered.send(());
            } else if state
                .pty
                .active_generation(&pty_id)
                .and_then(|generation| state.delivery.native.inbox(&pty_id, generation))
                .is_some()
            {
                deliver_or_enqueue_temp_job(state, &worker_id, job_prompt, &provider, temp_msg_id.as_deref());
            } else {
                let st_delayed = state.clone();
                let tid_delayed = worker_id.clone();
                let prov_delayed = provider.clone();
                tokio::spawn(async move {
                    tokio::time::sleep(std::time::Duration::from_millis(2200)).await;
                    deliver_or_enqueue_temp_job(
                        &st_delayed, &tid_delayed, job_prompt, &prov_delayed, temp_msg_id.as_deref(),
                    );
                });
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[tokio::test]
    async fn rejected_temp_attempts_preserve_recovery_details_and_retry_without_a_card() {
        let (dir, home, mut state) =
            crate::routes_hive::tests::hive_test_state("temp-launch-recovery");
        state.config.lock().update(json!({
            "godProvider": "opencode", "orchestratorMaySpawn": true,
        })).unwrap();
        state.temp_launch_commands.push("/bin/cat".into());
        let project = home.join("hive/projects/research");
        let requests = home.join("hive/spawn-requests");
        std::fs::create_dir_all(&project).unwrap();
        std::fs::create_dir_all(&requests).unwrap();
        let valid = json!({
            "provider": "opencode", "objective": "Find sources and write research.md",
            "agentFile": "research-analyst", "cwd": project, "command": "/bin/cat",
            "isolate": false, "requiresCapabilities": ["research"], "requiresMcp": ["fetch"],
        });
        let submit = |name: &str, request: &Value| {
            let path = requests.join(format!("{name}.json"));
            std::fs::write(&path, request.to_string()).unwrap();
            process_spawn_requests(&state);
            assert!(!path.exists(), "request should have a receipt");
        };
        let mut missing_card = valid.clone();
        missing_card["taskId"] = json!("uncreated-research");
        submit("missing-card", &missing_card);
        let receipt = requests.join(".failed/missing-card.json");
        let original = std::fs::read_to_string(&receipt).unwrap();
        assert!(original.contains("omit taskId"));
        assert!(original.contains("uncreated-research"));

        submit("missing-card", &valid);
        assert_eq!(std::fs::read_to_string(&receipt).unwrap(), original);
        assert!(state.workers.lock().is_empty());
        assert!(state.hive.lock().tasks()["tasks"].as_array().unwrap().is_empty());

        let mut wrong_fields = valid.clone();
        wrong_fields["requiresCapabilities"] = json!(["research", "fetch", "web archiving"]);
        submit("wrong-fields", &wrong_fields);
        let rejected: Value = serde_json::from_str(
            &std::fs::read_to_string(requests.join(".failed/wrong-fields.json")).unwrap(),
        ).unwrap();
        let error = rejected["error"].as_str().unwrap();
        assert!(error.contains("Declared capabilities: research"));
        assert!(error.contains("deliverables in objective"));
        assert!(error.contains("requiresMcp for configured MCP IDs such as fetch"));

        submit("corrected", &valid);
        let accepted: Value = serde_json::from_str(
            &std::fs::read_to_string(requests.join(".done/corrected.json")).unwrap(),
        ).unwrap();
        let id = accepted["taskId"].as_str().unwrap();
        assert_eq!(accepted["workerId"], "worker-corrected");
        let ledger = state.hive.lock().tasks();
        let cards = ledger["tasks"].as_array().unwrap();
        assert_eq!(cards.len(), 1);
        assert_eq!(cards[0]["id"], id);
        assert_eq!(cards[0]["assignee"], "worker-corrected");
        assert_eq!(cards[0]["requiresCapabilities"], json!(["research"]));
        assert_eq!(cards[0]["requiresMcp"], json!(["fetch"]));
        state.pty.kill_all();
        std::fs::remove_dir_all(dir).ok();
    }
}

