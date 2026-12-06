//! Hire (`hire-requests/`) file queue intake extracted from `hive_spawn_hire.rs`.

use crate::routes_hive::{deliver_or_enqueue_inner, now_ms, wake_agent_pty};
use crate::state::AppState;
use md_core::config::expand_tilde;
use md_hive::manager::{hive_project_top_of, in_hive_projects, project_folder_name};
use serde_json::{Map, Value};
use std::collections::HashMap;
use std::path::PathBuf;

fn fill_hire_model_default(state: &AppState, card: &mut Map<String, Value>) {
    if card.get("model").and_then(Value::as_str).is_some_and(|model| !model.trim().is_empty()) {
        return;
    }
    let god_provider = state.resolve_agent_provider(None, "god");
    let provider_kind = |provider: Option<&str>| provider.and_then(md_core::domain::ProviderKind::parse);
    let god_kind = provider_kind(god_provider.as_deref());
    let hire_kind = provider_kind(card.get("provider").and_then(Value::as_str).or(god_provider.as_deref()));
    let config = state.config.lock().read();
    if let Some(model) = crate::worker_lifecycle::default_worker_model(&config, god_kind.is_some() && hire_kind == god_kind) {
        card.insert("model".into(), Value::String(model.to_owned()));
    }
}

pub(crate) fn file_hire_result(
    dir: &std::path::Path,
    src: &std::path::Path,
    sub: &str,
    name: &str,
    body: &Value,
) {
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
        .load(std::sync::atomic::Ordering::Relaxed);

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

    let template = match raw_val.get("agentFile") {
        None => None,
        Some(value) => {
            let resolved = value.as_str().filter(|id| md_core::repo_fs::is_safe_id(id))
                .and_then(|id| crate::routes_catalog::read_template_file(state, id));
            let Some(template) = resolved else {
                let error = "The requested agent template was not found.";
                file_hire_result(&dir, &file, ".failed", &fname,
                    &serde_json::json!({ "error": error, "request": raw_val }));
                inform_god_hire(state, &format!("Hire request {req_id} rejected"), error);
                return;
            };
            Some(template)
        }
    };
    let cfg_obj = raw_val.get("configs");
    let folder: Option<String>;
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
    } else {
        // No folder requested: every hired agent gets its own private folder.
        let projects = hive_root.join("projects");
        let default_dir = md_hive::workspace::ensure_agent_workspace(&hive_root, &agent_id, now_ms())
            .unwrap_or_else(|_| projects.join(&agent_id));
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
        crate::routes_agent_workspaces::log_workspace_event(
            state,
            &agent_id,
            "Private folder assigned",
            format!("{agent_id} works in {}", default_dir.display()),
        );
        folder = Some(default_dir.to_string_lossy().into_owned());
    }

    let claimed = dir.join(format!(".inflight-{fname}"));
    if std::fs::rename(&file, &claimed).is_err() {
        return;
    }

    let mut card = serde_json::Map::new();
    let display_name = if let Some(tpl) = template.as_ref()
        && tpl
            .get("name")
            .and_then(Value::as_str)
            .is_some_and(|tn| tn.eq_ignore_ascii_case(name))
        && let Some(char_raw) = cfg_obj
            .and_then(|v| v.get("character"))
            .or_else(|| raw_val.get("character"))
            .or_else(|| tpl.get("configs").and_then(|c| c.get("character")))
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
    {
        let mut chars = char_raw.chars();
        let cap = match chars.next() {
            Some(first) => format!("{}{}", first.to_uppercase(), chars.as_str()),
            None => String::new(),
        };
        if !cap.is_empty() && !name.to_lowercase().starts_with(&cap.to_lowercase()) {
            format!("{cap} · {name}")
        } else {
            name.to_string()
        }
    } else {
        name.to_string()
    };
    card.insert("name".to_string(), Value::String(display_name));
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

    if ui_hire_runner && template.is_none() {
        fill_hire_model_default(state, &mut card);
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
    if !card.get("provider").and_then(Value::as_str).is_some_and(md_providers::is_supported_office_provider) {
        let error = "Choose OpenCode or Agy for the hire.";
        file_hire_result(&dir, &claimed, ".failed", &fname,
            &serde_json::json!({ "error": error, "request": raw_val }));
        inform_god_hire(state, &format!("Hire request {req_id} rejected"), error);
        return;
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

    if let Some(template) = template {
        let provider = card.get("provider").and_then(Value::as_str).unwrap_or("opencode");
        let resolved = crate::routes_agent_file::resolve_agent_file_for_provider(&template, provider);
        let accept = crate::routes_agent_file::collect_template_accept_ids(state, &resolved);
        let result = crate::routes_agent_file::apply_agent_file_sync(state, &agent_id, &resolved, &accept);
        if result.get("ok").and_then(Value::as_bool) != Some(true) {
            let error = result.get("error").and_then(Value::as_str).unwrap_or("Unable to apply the agent template.");
            crate::routes_agent_file::forget_template_temp_rows(state, &agent_id);
            file_hire_result(&dir, &claimed, ".failed", &fname,
                &serde_json::json!({ "error": error, "request": raw_val }));
            inform_god_hire(state, &format!("Hire request {req_id} failed"), error);
            return;
        }
        if let Some(fields) = result.get("card").and_then(Value::as_object) {
            for (key, value) in fields {
                if key == "description" {
                    if let Some(role) = card.get("role").cloned() {
                        card.insert("description".into(), role);
                    } else {
                        card.insert("role".into(), value.clone());
                        card.insert("description".into(), value.clone());
                    }
                } else {
                    card.entry(key.clone()).or_insert_with(|| value.clone());
                }
            }
        }
    }

    fill_hire_model_default(state, &mut card);
    let agent_card_val = Value::Object(card.clone());
    let roster_count = {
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
        snap.entry_count()
    };
    state.fleet_sync.notify_dirty(state, false);
    state.emit(
        "roster:updated",
        serde_json::json!({ "count": roster_count, "agentId": agent_id }),
    );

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
