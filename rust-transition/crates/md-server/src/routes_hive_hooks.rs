use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::{HeaderMap, StatusCode},
    routing::{get, post},
};
use md_core::repo_fs::is_protected_control_file;
use md_core::time::now_ms;
use md_hive::{breaker::BreakerState, switch_clear::HookFacts};
use serde::Deserialize;
use serde_json::Value;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentToggleReq {
    agent_id: String,
    on: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GateToolReq {
    agent_id: String,
    tool: String,
    on: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SteerReq {
    agent_id: String,
    text: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentIdReq {
    agent_id: String,
}

#[derive(Debug, Deserialize, Default)]
struct HookQuery {
    event: Option<String>,
    format: Option<String>,
}

pub(crate) fn normalize_hook_payload(payload: &mut Value, event_override: Option<&str>) {
    let Some(obj) = payload.as_object_mut() else {
        return;
    };
    if let Some(ev) = event_override.map(str::trim).filter(|s| !s.is_empty())
        && !obj.contains_key("hook_event_name")
    {
        obj.insert("hook_event_name".to_string(), Value::String(ev.to_string()));
    }
    let key_aliases = [
        ("hookEventName", "hook_event_name"),
        ("toolName", "tool_name"),
        ("toolInput", "tool_input"),
        ("toolUseId", "tool_use_id"),
        ("sessionId", "session_id"),
        ("conversationId", "session_id"),
        ("transcriptPath", "transcript_path"),
        ("notificationType", "notification_type"),
        ("stopHookActive", "stop_hook_active"),
        ("modelName", "model"),
    ];
    for (camel, snake) in key_aliases {
        if !obj.contains_key(snake)
            && let Some(val) = obj.get(camel).cloned()
        {
            obj.insert(snake.to_string(), val);
        }
    }
    if !obj.contains_key("tool_name")
        && let Some(name) = obj
            .get("toolCall")
            .and_then(|tc| tc.get("name"))
            .and_then(|v| v.as_str())
    {
        obj.insert("tool_name".to_string(), Value::String(name.to_string()));
    }
    if !obj.contains_key("tool_input")
        && let Some(args) = obj.get("toolCall").and_then(|tc| tc.get("args")).cloned()
    {
        obj.insert("tool_input".to_string(), args);
    }
    if let Some(raw_ev) = obj.get("hook_event_name").and_then(|v| v.as_str()) {
        let norm = md_hive::hooks::normalize_hook_event(raw_ev).to_string();
        obj.insert("hook_event_name".to_string(), Value::String(norm));
    }
}

fn writable_tool_path(root: &std::path::Path, raw: &str) -> bool {
    let raw = std::path::Path::new(raw);
    if raw.as_os_str().is_empty() || raw.components().any(|part|
        matches!(part, std::path::Component::ParentDir)) {
        return false;
    }
    root.to_str().zip(raw.to_str())
        .is_some_and(|(root, path)| md_core::repo_fs::safe_resolve(root, path).is_some())
}

fn project_write_denied(state: &AppState, agent: &str, payload: &Value) -> bool {
    let tool = payload["tool_name"].as_str().unwrap_or("").to_ascii_lowercase();
    let input = &payload["tool_input"];
    let paths: Vec<(&str, bool)> = match tool.as_str() {
        "write" | "edit" | "multiedit" | "write_file" | "edit_file" => {
            ["filePath", "file_path", "path"].iter()
                .find_map(|key| input[*key].as_str()).map(|path| (path, true))
                .into_iter().collect()
        }
        "apply_patch" | "patch" => input["patchText"].as_str().or_else(|| input["patch"].as_str())
            .unwrap_or_default().lines().filter_map(|line| {
                [
                    ("*** Add File: ", true), ("*** Update File: ", true),
                    ("*** Delete File: ", false), ("*** Move to: ", false),
                ].iter().find_map(|(prefix, can_checkpoint)| {
                    line.strip_prefix(*prefix).map(|path| (path, *can_checkpoint))
                })
            }).collect(),
        _ => return false,
    };
    let project = state.hooks.agent_project(agent);
    let hive_home = state.harness_home().and_then(|home| home.canonicalize().ok())
        .map(|home| home.join("hive"));
    let brand_kit = hive_home.as_deref().map(md_hive::workspace::brandkit_dir);
    let own = hive_home.as_ref().filter(|_| md_core::repo_fs::is_safe_id(agent))
        .map(|hive| hive.join("agents").join(agent));
    let own_checkpoint = own.as_ref().map(|dir| dir.join("memory.md"));
    let mut roots: Vec<_> = project.iter().cloned().collect();
    if let Some(own) = own {
        roots.extend(["outbox", "spawn-requests", "tmp"].into_iter()
            .map(|folder| own.join(folder))
            .filter(|path| path.canonicalize().as_ref().ok() == Some(path)));
    }
    if agent == "god"
        && let Some(ref hive) = hive_home
    {
        roots.extend(["spawn-requests", "hire-requests"].into_iter()
            .filter_map(|folder| hive.join(folder).canonicalize().ok())
            .filter(|path| path.starts_with(hive)));
    }
    paths.is_empty() || paths.iter().any(|(path, can_checkpoint)| {
        let raw = std::path::Path::new(path);
        let absolute = if raw.is_absolute() {
            Some(raw.to_path_buf())
        } else {
            project.as_ref().map(|root| root.join(raw))
        };
        if is_protected_control_file(raw)
            || absolute.as_deref().is_some_and(is_protected_control_file)
        {
            return true;
        }
        if let Some(target) = absolute.as_ref()
            && own_checkpoint.as_ref() == Some(target)
        {
            return !*can_checkpoint || target.is_dir() || hive_home.as_ref()
                .and_then(|hive| md_core::repo_fs::safe_resolve(hive.to_str()?, target.to_str()?))
                .as_ref() != Some(target);
        }
        if let Some((kit, target)) = brand_kit.as_ref().zip(absolute.as_ref())
            && let Ok(relative) = target.strip_prefix(kit)
        {
            let Some(file) = relative.to_str() else { return true; };
            if md_hive::workspace::validate_brand_kit_writes(&[file.to_owned()]).is_err()
                || kit.canonicalize().ok().as_ref() != Some(kit)
                || !writable_tool_path(kit, file)
                || md_core::repo_fs::safe_resolve(&kit.to_string_lossy(), file).as_ref() != Some(target)
                || target.is_dir()
            {
                return true;
            }
            let ledger = state.hive.lock().tasks();
            return !ledger["tasks"].as_array().into_iter().flatten().any(|task| {
                task["assignee"] == agent && task["status"] == "doing"
                    && md_hive::dag::open_human_qa_count(task) == 0
                    && task["brandKitWrites"].as_array().is_some_and(|files| {
                        files.iter().any(|granted| granted == file)
                    })
            });
        }
        if std::path::Path::new(path).is_absolute() {
            !roots.iter().any(|root| writable_tool_path(root, path))
        } else {
            project.as_ref().is_none_or(|root| !writable_tool_path(root, path))
        }
    })
}

async fn handle_hook(
    Path(agent_id): Path<String>,
    Query(query): Query<HookQuery>,
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(payload): Json<Value>,
) -> Result<Json<Value>, StatusCode> {
    tokio::task::spawn_blocking(move || handle_hook_sync(agent_id, query, state, headers, payload))
        .await
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
}

fn handle_hook_sync(
    agent_id: String,
    query: HookQuery,
    state: AppState,
    headers: HeaderMap,
    mut payload: Value,
) -> Result<Json<Value>, StatusCode> {
    let auth = headers
        .get(axum::http::header::AUTHORIZATION)
        .and_then(|v| v.to_str().ok());
    if !state.hooks.authorizes_agent(auth, &agent_id, payload["agent_id"].as_str()) {
        return Err(StatusCode::UNAUTHORIZED);
    }

    if payload["hook_event_name"] == "OfficeImage" {
        return Ok(Json(crate::routes_hive_orchestration::image_attempt::handle(&state, &agent_id, payload)));
    }
    if payload["hook_event_name"] == "OfficeInboxReceived" {
        let sid = payload["session_id"].as_str().ok_or(StatusCode::BAD_REQUEST)?;
        let queue_id = payload["office_queue_id"].as_str().ok_or(StatusCode::BAD_REQUEST)?;
        let inbox_id = payload["inbox_id"].as_str().ok_or(StatusCode::BAD_REQUEST)?;
        let current_session = state.hooks.session_by_id.lock().get(&agent_id)
            .is_some_and(|current| current == sid);
        let owns_session = current_session
            || state.db.lock().provider_inbox_receipt(&agent_id, queue_id).ok().flatten()
                .is_some_and(|(_, bound)| bound.as_deref() == Some(sid));
        if owns_session && queue_id.starts_with("oq-") && queue_id.len() < 128
            && md_providers::opencode_session::queue_message_id(queue_id) == inbox_id
        {
            crate::delivery_actor::record_provider_consumption(&state, &agent_id, queue_id, sid);
        }
        return Ok(Json(serde_json::json!({ "ok": true })));
    }

    if query.format.as_deref() == Some("opencode")
        && payload["hook_event_name"] == "SkillLoaded"
    {
        let report = serde_json::from_value(payload).map_err(|_| StatusCode::BAD_REQUEST)?;
        crate::routes_skill_history::record_skill_load(&state, &agent_id, report)?;
        return Ok(Json(serde_json::json!({ "ok": true })));
    }

    if query.format.as_deref() == Some("agy") {
        crate::routes_skill_history::record_agy_hook(&state, &agent_id, &payload);
    }

    if query.format.as_deref() == Some("agy") {
        if query.event.as_deref() == Some("Status") {
            crate::agy_context::observe(&state, &agent_id, &payload, now_ms());
            return Ok(Json(serde_json::json!({})));
        }
        crate::agy_context::invocation(&mut payload, query.event.as_deref());
    }
    normalize_hook_payload(&mut payload, query.event.as_deref());
    let eff_agent_id = payload
        .get("agent_id")
        .and_then(|v| v.as_str())
        .filter(|s| !s.is_empty())
        .unwrap_or(&agent_id)
        .to_string();
    if let Some(sid) = payload
        .get("session_id")
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|s| !s.is_empty())
    {
        let foreign_conflict = {
            let sessions = state.hooks.session_by_id.lock();
            let own_sid = sessions.get(&eff_agent_id).cloned();
            let foreign_owner = sessions
                .iter()
                .find(|(aid, s)| *aid != &eff_agent_id && s.as_str() == sid)
                .map(|(aid, _)| aid.clone());
            foreign_owner.is_some_and(|other| {
                own_sid.as_deref().is_some_and(|mine| mine != sid)
                    || state.pty.info(&format!("pty-{other}")).is_some()
            })
        };
        if foreign_conflict {
            return Ok(Json(serde_json::json!({})));
        }
    }
    if payload["hook_event_name"] == "Status"
        && let Some(limit) = state.delivery.native.context_limit(&eff_agent_id, payload["model"].as_str())
        && let Some(window) = payload["context_window"].as_object_mut()
    {
        window.insert("context_window_size".into(), limit.into());
    }
    let event_name = md_hive::hooks::normalize_hook_event(
        payload
            .get("hook_event_name")
            .and_then(|v| v.as_str())
            .unwrap_or("Unknown"),
    );
    if event_name == "PreToolUse" {
        let denial_reason = if eff_agent_id == "god"
            && let Some(tool) = payload["tool_name"].as_str()
            && let Some(provider) = state.resolve_agent_provider(None, &eff_agent_id)
                .as_deref().and_then(md_core::domain::ProviderKind::parse)
            && md_providers::adapter::is_native_delegation_tool(provider, tool)
        {
            Some(crate::hive_commands_md::MANAGED_WORK_GUIDANCE.to_string())
        } else if crate::routes_browser::targets_operator_session(&payload["tool_input"]) {
            Some(format!(
                "The entire tool call was blocked before execution because it references the private operator browser directory. Remove that file access. {}",
                crate::hive_commands_md::DOWNLOAD_RULE
            ))
        } else if project_write_denied(&state, &eff_agent_id, &payload) {
            Some("Write inside your assigned project, use the documented Hive queues, or ask God to authorize the specific Brand Kit file on your card.".to_string())
        } else {
            crate::routes_hive_orchestration::check_brief_tool(&state, &eff_agent_id, &payload)
                .or_else(|| crate::temp_shortcuts::enforce_god_fast_path_guard(&state, &eff_agent_id, &payload))
                .or_else(|| crate::temp_shortcuts::enforce_tool_call_cap(&state, &eff_agent_id, &payload))
        };
        if let Some(reason) = denial_reason {
            let denial = serde_json::json!({
                "hookSpecificOutput": {
                    "hookEventName": "PreToolUse",
                    "permissionDecision": "deny",
                    "permissionDecisionReason": reason
                }
            });
            return Ok(Json(if query.format.as_deref() == Some("agy") {
                crate::provider_bridges::agy_pre_tool_reply(&denial)
            } else {
                denial
            }));
        }
    }
    // OpenCode and Agy hook clients discard stdout/body on SessionStart/UserPromptSubmit;
    // skip the synchronous fleet.json disk read on every prompt turn for those formats.
    let wants_hook_context = matches!(event_name, "SessionStart" | "UserPromptSubmit")
        && !matches!(query.format.as_deref(), Some("opencode" | "agy"));
    let (goal, style, identity, roster_ctx) = if wants_hook_context {
        crate::hive_bootstrap::build_hook_context_for_agent(&state, &eff_agent_id)
    } else {
        (None, None, None, None)
    };

    let (mut reply, mut side) = state.hooks.handle_hook(
        &agent_id,
        &payload,
        goal.as_deref(),
        style.as_deref(),
        identity.as_deref(),
        roster_ctx.as_deref(),
    );

    if event_name == "PreToolUse" {
        crate::routes_tool_approvals::hold_if_asked(&state, &eff_agent_id, &payload, &mut reply);
    }

    let now = now_ms();
    state.switch_clear.lock().note_hook(&HookFacts {
        agent_id: eff_agent_id.clone(),
        event: event_name.to_string(),
        session_id: payload
            .get("session_id")
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        tool: payload
            .get("tool_name")
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        tool_use_id: payload
            .get("tool_use_id")
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        subagent_id: payload
            .get("subagent_id")
            .or_else(|| payload.get("agent_id"))
            .and_then(|v| v.as_str())
            .map(ToString::to_string),
        at_ms: now,
    });

    let source = payload.get("source").and_then(|v| v.as_str());
    let seen_prompts = state
        .hooks
        .proof
        .lock()
        .recent_prompts(&eff_agent_id);
    let to_file = state.wake_filing.lock().note_hook(
        &eff_agent_id,
        event_name,
        source,
        &seen_prompts,
        now,
    );
    if !to_file.is_empty() {
        state.sync_hive_home();
        let _ = state
            .hive
            .lock()
            .file_inbox_messages(&eff_agent_id, &to_file);
    }

    let mut stop_blocked = false;
    if matches!(event_name, "Stop" | "SubagentStop") && reply.get("continue").is_none() {
        state.sync_hive_home();
        let provider = state
            .resolve_agent_provider(None, &eff_agent_id)
            .unwrap_or_default();
        let unread = if md_providers::blocking_stop_supported(&provider) {
            let hive = state.hive.lock();
            let db = state.db.lock();
            hive.inbox(&eff_agent_id).iter().any(|msg| msg["id"].as_str()
                .is_some_and(|id| matches!(db.can_claim_manual_inbox(&eff_agent_id, id), Ok(true))))
        } else {
            false
        };
        if unread {
            stop_blocked = true;
            reply = serde_json::json!({
                "decision": "block",
                "reason": crate::delivery_actor::INBOX_NOTICE
            });
            for (ch, ev) in &mut side.events {
                if ch == "hive:hookEvent"
                    && let Some(obj) = ev.as_object_mut()
                {
                    obj.insert("blocked".to_string(), Value::Bool(true));
                }
            }
        }
    }

    let tool_denied = event_name == "PreToolUse"
        && (reply["hookSpecificOutput"]["permissionDecision"] == "deny" || reply["continue"] == false);
    if !tool_denied {
        let detail_opt = if event_name == "StopFailure" {
            payload
                .get("error")
                .or_else(|| payload.get("reason"))
                .or_else(|| payload.get("message"))
                .and_then(Value::as_str)
        } else {
            payload.get("tool_name").and_then(Value::as_str)
        };
        state.supervisor.lock().note_hook(&eff_agent_id, event_name, detail_opt, stop_blocked, now);
    }

    if event_name == "StopFailure" {
        let err_detail = payload
            .get("error")
            .or_else(|| payload.get("reason"))
            .or_else(|| payload.get("message"))
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or("Provider turn failed")
            .chars()
            .take(500)
            .collect::<String>();
        let blocked_tasks: Vec<(String, String)> = {
            let mut hive = state.hive.lock();
            let ledger = hive.tasks();
            let active: Vec<(String, String)> = ledger["tasks"]
                .as_array()
                .into_iter()
                .flatten()
                .filter(|t| {
                    t["assignee"].as_str() == Some(eff_agent_id.as_str())
                        && t["status"].as_str() == Some("doing")
                })
                .filter_map(|t| {
                    let id = t["id"].as_str()?.to_string();
                    let title = t["title"].as_str().unwrap_or(&id).to_string();
                    Some((id, title))
                })
                .collect();
            let mut patch = serde_json::Map::new();
            patch.insert("status".into(), Value::String("blocked".into()));
            patch.insert(
                "blockedReason".into(),
                Value::String(format!("Provider turn failed: {err_detail}")),
            );
            patch.insert("lastProviderError".into(), Value::String(err_detail.clone()));
            patch.insert("lastProviderErrorAt".into(), Value::from(now));
            for (task_id, _) in &active {
                let _ = hive.patch_task(task_id, &patch);
            }
            active
        };
        if !blocked_tasks.is_empty() {
            let task_list = blocked_tasks
                .iter()
                .map(|(id, title)| format!("{id} ({title})"))
                .collect::<Vec<_>>()
                .join(", ");
            let recipient = if eff_agent_id == "god" { "human" } else { "god" };
            let _ = crate::routes_hive::send_hive_message(
                &state,
                serde_json::json!({
                    "to": recipient,
                    "act": "inform",
                    "subject": format!("Turn failed on {task_list}"),
                    "body": format!(
                        "Agent `{eff_agent_id}` hit a provider failure and could not finish {task_list}.\n\nError: {err_detail}\n\nThe task card has been moved to `blocked` (partial files preserved). Inspect the failure, retry, or switch models."
                    ),
                    "work": blocked_tasks.first().map(|(id, _)| id.as_str()),
                }),
                &eff_agent_id,
            );
            state.emit("hive:tasks", serde_json::json!({ "tasks": state.hive.lock().tasks()["tasks"] }));
        }
    }

    let live_hook_clears_sleep = matches!(
        event_name,
        "SessionStart"
            | "PreToolUse"
            | "PostToolUse"
            | "UserPromptSubmit"
            | "PreCompact"
            | "PostCompact"
            | "Stop"
            | "StopFailure"
            | "PostInvocation"
    );
    let next_reg_status = match event_name {
        "PreToolUse" | "PostToolUse" | "UserPromptSubmit" | "PreCompact" | "PostCompact" => {
            Some("working")
        }
        "Stop" | "StopFailure" | "PostInvocation" if !stop_blocked => Some("idle"),
        _ => None,
    };
    if live_hook_clears_sleep || next_reg_status.is_some() {
        let is_archived = {
            let mut hive = state.hive.lock();
            let archived = hive
                .registry()
                .get("agents")
                .and_then(|a| a.get(&eff_agent_id))
                .and_then(|e| e.get("archived"))
                .and_then(Value::as_bool)
                .unwrap_or(false);
            if !archived {
                if live_hook_clears_sleep {
                    let _ = hive.patch_agent_field(&eff_agent_id, "sleeping", Some(Value::Bool(false)));
                    let _ = hive.patch_agent_field(&eff_agent_id, "stopped", Some(Value::Bool(false)));
                }
                if let Some(st) = next_reg_status {
                    let _ = hive.patch_agent_field(&eff_agent_id, "status", Some(Value::String(st.to_string())));
                }
            }
            archived
        };
        if !is_archived && let Some(st) = next_reg_status {
            let home = state.harness_home();
            let mut store = state.roster.lock();
            if let Some(mut snap) = store.read(home.as_deref()) {
                let mut updated = false;
                for item in &mut snap.agents {
                    if item.get("id").and_then(|v| v.as_str()) == Some(eff_agent_id.as_str())
                        && let Some(obj) = item.as_object_mut()
                    {
                        if obj.get("status").and_then(|v| v.as_str()) != Some(st) {
                            obj.insert("status".to_string(), Value::String(st.to_string()));
                            updated = true;
                        }
                        if st == "idle" {
                            if obj.get("action").and_then(|v| v.as_str()) != Some("idle") {
                                obj.insert("action".to_string(), Value::String("idle".to_string()));
                                updated = true;
                            }
                            if obj.remove("carrying").is_some() {
                                updated = true;
                            }
                        } else if matches!(
                            obj.get("action").and_then(|v| v.as_str()),
                            None | Some("" | "starting up" | "idle" | "quota reached" | "crashed" | "stopped")
                        ) {
                            obj.insert("action".to_string(), Value::String("working".to_string()));
                            updated = true;
                        }
                        break;
                    }
                }
                if updated {
                    let _ = store.write(home.as_deref(), &snap);
                }
            }
        }
    }

    for (ch, ev) in side.events {
        state.emit(&ch, ev);
    }
    if matches!(
        event_name,
        "SessionStart" | "Stop" | "StopFailure" | "PreCompact" | "PostCompact" | "UserPromptSubmit"
    ) {
        state.sync_hive_home();
        let mut entry = serde_json::json!({
            "kind": "hook-seen",
            "event": event_name,
            "agentId": eff_agent_id,
        });
        if event_name == "StopFailure"
            && let Some(err) = payload.get("error").and_then(Value::as_str)
        {
            entry["error"] = Value::String(err.chars().take(500).collect());
        }
        state.hive.lock().append_log(&entry);
    }
    if matches!(
        event_name,
        "SessionStart" | "Stop" | "StopFailure" | "Status" | "PostToolUse" | "PreToolUse" | "UserPromptSubmit"
    ) {
        state.fleet_sync.notify_dirty(&state, true);
    }
    if matches!(event_name, "Stop" | "StopFailure" | "SubagentStop") {
        state.delivery.release_provider_slot(&eff_agent_id);
        state.delivery.notify_all();
    }
    if matches!(
        event_name,
        "SessionStart" | "ToolControlsReady" | "Stop" | "StopFailure" | "SubagentStop" | "PostCompact" | "PostToolUse" | "PostToolUseFailure"
    ) {
        state.delivery.notify(&state, &eff_agent_id);
    }
    if matches!(event_name, "Stop" | "StopFailure" | "PostInvocation" | "PostToolUse" | "SubagentStop")
        && let Some(home) = state.harness_home()
    {
        crate::memory_automation::publish_checkpoint(&state, &home, &eff_agent_id, false);
    }
    if event_name == "PreToolUse" && query.format.as_deref() == Some("agy") {
        reply = crate::provider_bridges::agy_pre_tool_reply(&reply);
    }
    Ok(Json(reply))
}

async fn control_pause(State(state): State<AppState>, Json(req): Json<AgentToggleReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.pause(&req.agent_id, req.on);
        ctl.snapshot(&req.agent_id)
    };
    if !req.on {
        state.delivery.notify(&state, &req.agent_id);
    }
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_auto_delivery(
    State(state): State<AppState>,
    Json(req): Json<AgentToggleReq>,
) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.pause_auto_delivery(&req.agent_id, req.on);
        ctl.snapshot(&req.agent_id)
    };
    let next_cfg = {
        let mut store = state.config.lock();
        let mut map = store
            .read()
            .extra
            .get("autoDeliveryPausedAgents")
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        if req.on {
            map.insert(req.agent_id.clone(), Value::Bool(true));
        } else {
            map.remove(&req.agent_id);
        }
        store
            .update(serde_json::json!({ "autoDeliveryPausedAgents": map }))
            .ok()
    };
    if let Some(cfg) = next_cfg
        && let Ok(val) = serde_json::to_value(&cfg)
    {
        state.emit("config:changed", val);
    }
    if !req.on {
        state.delivery.notify(&state, &req.agent_id);
    }
    state.fleet_sync.notify_dirty(&state, false);
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_resume(State(state): State<AppState>, Json(req): Json<AgentIdReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.resume(&req.agent_id);
        ctl.snapshot(&req.agent_id)
    };
    state.delivery.notify(&state, &req.agent_id);
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_gate_tool(State(state): State<AppState>, Json(req): Json<GateToolReq>) -> Json<Value> {
    let tool = req.tool.trim().to_ascii_lowercase();
    if !md_core::repo_fs::is_safe_id(&req.agent_id) || !md_core::repo_fs::is_safe_id(&tool) {
        return Json(serde_json::json!({ "ok": false, "error": "Invalid agent or tool." }));
    }
    let snap = {
        let mut ctl = state.control.lock();
        if matches!(tool.as_str(), "shell" | "file-edits") && !ctl.snapshot(&req.agent_id).tool_controls_ready {
            return Json(serde_json::json!({
                "ok": false, "error": "Start this agent with the office tool-control hook first."
            }));
        }
        ctl.gate_tool(&req.agent_id, &tool, req.on);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_steer(State(state): State<AppState>, Json(req): Json<SteerReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.steer(&req.agent_id, &req.text);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_halt(State(state): State<AppState>, Json(req): Json<AgentIdReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.halt(&req.agent_id);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_unhalt(State(state): State<AppState>, Json(req): Json<AgentIdReq>) -> Json<Value> {
    let snap = {
        let mut ctl = state.control.lock();
        ctl.unhalt(&req.agent_id);
        ctl.snapshot(&req.agent_id)
    };
    Json(serde_json::json!({ "ok": true, "snapshot": snap }))
}

async fn control_snapshot(
    Path(id): Path<String>,
    State(state): State<AppState>,
) -> impl axum::response::IntoResponse {
    let snap = state.control.lock().snapshot(&id);
    ([(axum::http::header::CACHE_CONTROL, "no-store")], Json(snap))
}

async fn breaker_snapshot(State(state): State<AppState>) -> Json<Vec<BreakerState>> {
    Json(state.breaker.lock().snapshot())
}

async fn breaker_set_state(
    State(state): State<AppState>,
    Json(bs): Json<BreakerState>,
) -> Json<Value> {
    state.breaker.lock().set_state(bs.clone());
    if let Ok(val) = serde_json::to_value(&bs) {
        state.emit("control:breakerState", val);
    }
    Json(serde_json::json!({ "ok": true }))
}

/// Routes handling agent lifecycle hooks, per-agent runtime controls, and circuit breakers.
pub(crate) fn hive_hook_control_router() -> Router<AppState> {
    Router::new()
        .route("/hook/{agent_id}", post(handle_hook))
        .route("/api/v1/agents/{id}/skill-history", get(crate::routes_skill_history::get_skill_history))
        .route("/api/v1/control/pause", post(control_pause))
        .route("/api/v1/control/auto-delivery", post(control_auto_delivery))
        .route("/api/v1/control/resume", post(control_resume))
        .route("/api/v1/control/gate-tool", post(control_gate_tool))
        .route("/api/v1/control/steer", post(control_steer))
        .route("/api/v1/control/halt", post(control_halt))
        .route("/api/v1/control/unhalt", post(control_unhalt))
        .route("/api/v1/control/{id}/snapshot", get(control_snapshot))
        .route("/api/v1/breaker/snapshot", get(breaker_snapshot))
        .route("/api/v1/breaker/state", post(breaker_set_state))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(unix)]
    #[test]
    fn write_scope_rejects_siblings_traversal_and_symlinks() {
        let root = std::env::temp_dir().join(uuid::Uuid::new_v4().to_string());
        let project = root.join("project");
        let sibling = root.join("sibling");
        std::fs::create_dir_all(&project).unwrap();
        std::fs::create_dir(&sibling).unwrap();
        std::os::unix::fs::symlink(&sibling, project.join("escape")).unwrap();
        std::os::unix::fs::symlink(sibling.join("missing"), project.join("dangling")).unwrap();
        let project = project.canonicalize().unwrap();
        assert!(super::writable_tool_path(&project, "new/nested.txt"));
        assert!(!super::writable_tool_path(&project, "../sibling/file.txt"));
        assert!(!super::writable_tool_path(&project, "escape/x.txt"));
        assert!(!super::writable_tool_path(&project, "dangling"));
        assert!(!super::writable_tool_path(&project, sibling.to_str().unwrap()));
        std::fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn isolated_worker_can_write_its_own_searchable_checkpoint() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("worker-checkpoint-write");
        let home = home.canonicalize().unwrap();
        let agent = "worker-canary";
        let project = home.join("worktrees/worker-canary");
        std::fs::create_dir_all(&project).unwrap();
        state.hooks.issue_agent_token(agent, Some(project));
        let own = home.join("hive/agents").join(agent);
        std::fs::create_dir_all(&own).unwrap();
        let checkpoint = own.join("memory.md");

        let denied = |caller, tool, input| project_write_denied(
            &state, caller, &serde_json::json!({"tool_name":tool,"tool_input":input}),
        );
        assert!(!denied(agent, "write", serde_json::json!({"path":checkpoint})));
        assert!(!denied(agent, "apply_patch", serde_json::json!({"patchText":
            format!("*** Update File: {}\n", checkpoint.display())})));
        assert!(denied(agent, "apply_patch", serde_json::json!({"patchText":
            format!("*** Delete File: {}\n", checkpoint.display())})));
        assert!(denied("another-worker", "edit", serde_json::json!({"path":checkpoint})));
        assert!(denied(agent, "write", serde_json::json!({"path":own.join("identity.md")})));
        let tmp = crate::hive_commands_md::agent_scratch_dir(&own).unwrap();
        let file = serde_json::json!({"path":tmp.join("fonts/sample.ttf")});
        assert!(!denied(agent, "write", file.clone()));
        assert!(denied("another-worker", "write", file));
        assert!(denied(agent, "write", serde_json::json!({"path":"/tmp/opencode/fonts/font.ttf"})));
        #[cfg(unix)]
        {
            std::os::unix::fs::symlink(&own, tmp.join("redirect")).unwrap();
            assert!(denied(agent, "write", serde_json::json!({"path":tmp.join("redirect/identity.md")})));
        }

        #[cfg(unix)]
        {
            let foreign = home.join("hive/tasks.json");
            std::fs::write(&foreign, "{}").unwrap();
            std::os::unix::fs::symlink(&foreign, &checkpoint).unwrap();
            assert!(denied(agent, "write", serde_json::json!({"path":checkpoint})));
            std::fs::remove_file(&checkpoint).unwrap();
        }
        state.hive.lock().add_task(serde_json::json!({
            "id":"HAR-14", "status":"doing", "assignee":agent, "tempOwner":agent,
        })).unwrap();
        md_hive::memory::write_agent_memory(&home, agent, "# Canary\n## Milestone\nSaved sources.\n").unwrap();
        let hits = md_hive::memory::search_memory(&home, "HAR-14", 10);
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].snippet, "HAR-14 · ## Milestone");
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn brand_kit_grant_allows_only_the_active_designers_named_files() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("brand-kit-write");
        let root = state.hive.lock().ensure_hive().unwrap().canonicalize().unwrap();
        let kit = md_hive::workspace::brandkit_dir(&root);
        let approved = kit.join("colors/launch-palette.md");
        let outside = home.join("outside.md");
        std::fs::write(&outside, "Existing file").unwrap();
        #[cfg(unix)]
        let alias = {
            let alias = kit.join("colors/alias.md");
            std::os::unix::fs::symlink(&outside, &alias).unwrap();
            alias
        };
        state.hive.lock().add_task(serde_json::json!({
            "id":"HRM-1", "assignee":"designer", "status":"doing",
            "brandKitWrites":["colors/launch-palette.md", "colors/alias.md"]
        })).unwrap();
        let denied = |agent: &str, target: &std::path::Path| project_write_denied(
            &state, agent, &serde_json::json!({"tool_name":"write","tool_input":{"filePath":target}}));

        assert!(!denied("designer", &approved));
        assert!(denied("another-agent", &approved));
        assert!(denied("designer", &kit.join("colors/another.md")));
        assert!(denied("designer", &kit.join("colors/../fonts/blocked.md")));
        assert!(denied("designer", &outside));
        #[cfg(unix)]
        assert!(denied("designer", &alias));

        state.hive.lock().patch_task("HRM-1",
            &serde_json::Map::from_iter([("status".into(), "done".into())])).unwrap();
        assert!(denied("designer", &approved));
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn normalize_hook_payload_handles_grok_and_query_override() {
        let mut grok_payload = serde_json::json!({
            "hookEventName": "pre_tool_use",
            "toolName": "read_file",
            "toolInput": { "path": "a.rs" },
            "sessionId": "grok-sess-1"
        });
        normalize_hook_payload(&mut grok_payload, None);
        assert_eq!(grok_payload["hook_event_name"], "PreToolUse");
        assert_eq!(grok_payload["tool_name"], "read_file");
        assert_eq!(grok_payload["session_id"], "grok-sess-1");

        let mut agy_payload = serde_json::json!({
            "conversationId": "conv-9",
            "toolCall": { "name": "bash", "args": { "cmd": "ls" } }
        });
        normalize_hook_payload(&mut agy_payload, Some("PreToolUse"));
        assert_eq!(agy_payload["hook_event_name"], "PreToolUse");
        assert_eq!(agy_payload["tool_name"], "bash");
        assert_eq!(agy_payload["session_id"], "conv-9");
    }

    #[test]
    fn god_cannot_launch_provider_children_for_managed_work() {
        let (dir, _home, state) = crate::routes_hive::tests::hive_test_state("managed-delegation");
        let mut headers = HeaderMap::new();
        headers.insert(axum::http::header::AUTHORIZATION, "Bearer tok".parse().unwrap());
        for (provider, format, tool) in [
            ("opencode", None, "subagent"),
            ("antigravity", Some("agy"), "invoke_subagent"),
        ] {
            state.config.lock().update(serde_json::json!({"godProvider": provider})).unwrap();
            let call = |agent: &str, tool: &str| {
                handle_hook_sync(
                    agent.into(),
                    HookQuery { event: Some("PreToolUse".into()), format: format.map(str::to_owned) },
                    state.clone(),
                    headers.clone(),
                    serde_json::json!({"toolCall": {"name": tool, "args": {}}}),
                ).unwrap().0
            };
            let blocked = call("god", tool);
            let (decision, reason) = if format.is_some() {
                (&blocked["decision"], &blocked["reason"])
            } else {
                let decision = &blocked["hookSpecificOutput"];
                (&decision["permissionDecision"], &decision["permissionDecisionReason"])
            };
            assert_eq!(decision, "deny", "{provider}");
            assert!(reason.as_str().unwrap().contains("md-hive temp"));
            let shell = call("god", "shell");
            assert_ne!(shell["decision"], "deny");
            assert_ne!(shell["hookSpecificOutput"]["permissionDecision"], "deny");
        }
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn foreign_session_id_hook_is_ignored_without_overwriting_god_session() {
        use axum::{Router, body::Body, http::Request};
        use tower::ServiceExt;

        let (tmp, _home, state) = crate::routes_hive::tests::hive_test_state("hook-iso");
        state.hooks.session_by_id.lock().insert("god".into(), "ses-god-1".into());
        state.hooks.session_by_id.lock().insert("designer".into(), "ses-des-1".into());
        let app: Router = hive_hook_control_router().with_state(state.clone());

        let rt = tokio::runtime::Runtime::new().unwrap();
        rt.block_on(async {
            let resp = app
                .oneshot(
                    Request::builder()
                        .method("POST")
                        .uri("/hook/god?format=opencode")
                        .header("authorization", format!("Bearer {}", state.hooks.http_token))
                        .header("content-type", "application/json")
                        .body(Body::from(
                            serde_json::json!({
                                "hook_event_name": "UserPromptSubmit",
                                "agent_id": "god",
                                "session_id": "ses-des-1",
                                "prompt": "re-homed session bleed"
                            })
                            .to_string(),
                        ))
                        .unwrap(),
                )
                .await
                .unwrap();
            assert_eq!(resp.status(), StatusCode::OK);
        });

        assert_eq!(
            state.hooks.session_by_id.lock().get("god").map(String::as_str),
            Some("ses-god-1"),
            "foreign session hook must not rebind god's session_id"
        );
        assert!(
            state.supervisor.lock().agent_state("god").is_none(),
            "ignored foreign session hook must not mark god Working"
        );
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn stop_failure_blocks_doing_task_and_notifies_god() {
        use axum::{Router, body::Body, http::Request};
        use tower::ServiceExt;

        let (tmp, _home, state) = crate::routes_hive::tests::hive_test_state("hook-stop-failure");
        {
            let mut hive = state.hive.lock();
            hive.add_task(serde_json::json!({
                "id": "HAR-9",
                "title": "Design post",
                "status": "doing",
                "assignee": "designer",
            }))
            .unwrap();
        }
        let app: Router = hive_hook_control_router().with_state(state.clone());
        let rt = tokio::runtime::Runtime::new().unwrap();
        rt.block_on(async {
            let resp = app
                .oneshot(
                    Request::builder()
                        .method("POST")
                        .uri("/hook/designer?format=opencode")
                        .header("authorization", format!("Bearer {}", state.hooks.http_token))
                        .header("content-type", "application/json")
                        .body(Body::from(
                            serde_json::json!({
                                "hook_event_name": "StopFailure",
                                "agent_id": "designer",
                                "session_id": "ses-des-timeout",
                                "error": "Timed out waiting for response data"
                            })
                            .to_string(),
                        ))
                        .unwrap(),
                )
                .await
                .unwrap();
            assert_eq!(resp.status(), StatusCode::OK);
        });

        let tasks = state.hive.lock().tasks();
        let card = tasks["tasks"]
            .as_array()
            .unwrap()
            .iter()
            .find(|t| t["id"] == "HAR-9")
            .unwrap();
        assert_eq!(card["status"], "blocked");
        assert!(
            card["blockedReason"]
                .as_str()
                .unwrap_or("")
                .contains("Timed out waiting for response data")
        );
        let god_inbox = state.hive.lock().inbox("god");
        assert!(
            god_inbox
                .iter()
                .any(|m| m["body"].as_str().unwrap_or("").contains("Timed out waiting for response data")),
            "God must be alerted when a worker hits StopFailure"
        );
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn resources_have_zero_static_claude_or_playwright_poisoning() {
        let res_root = std::path::Path::new(env!("CARGO_MANIFEST_DIR")).join("../../resources");
        assert!(
            !res_root.join("role-skills/playwright").exists(),
            "legacy playwright role-skill must stay removed"
        );
        for entry in std::fs::read_dir(res_root.join("agent-templates")).unwrap() {
            let path = entry.unwrap().path();
            if path.extension().and_then(|s| s.to_str()) != Some("json") {
                continue;
            }
            let doc: Value = serde_json::from_str(&std::fs::read_to_string(&path).unwrap()).unwrap();
            if let Some(profiles) = doc.get("profiles").and_then(Value::as_object) {
                for key in profiles.keys() {
                    assert!(
                        key == "opencode" || key == "antigravity",
                        "unsupported profile '{key}' in {}",
                        path.display()
                    );
                }
                if let Some(agy) = profiles.get("antigravity") {
                    let agy_skills = agy["skills"]["catalog"].as_array().cloned().unwrap_or_default();
                    assert!(
                        !agy_skills.iter().any(|s| s.as_str() == Some("agy-image-production")),
                        "antigravity profile must not invoke nested agy-image-production in {}",
                        path.display()
                    );
                }
            }
            let raw = doc.to_string();
            assert!(
                !raw.contains("\"chrome-devtools\""),
                "chrome-devtools MCP leaked in {}",
                path.display()
            );
        }
        for entry in std::fs::read_dir(res_root.join("skills")).unwrap() {
            let skill_md = entry.unwrap().path().join("SKILL.md");
            if skill_md.is_file() {
                let text = std::fs::read_to_string(&skill_md).unwrap();
                assert!(
                    !text.contains("$AGENT_DIR/.claude/skills/"),
                    "stale .claude/skills path in {}",
                    skill_md.display()
                );
            }
        }
    }

    #[test]
    fn project_write_guard_blocks_hook_tampering_even_inside_workspace() {
        let (tmp, home, state) = crate::routes_hive::tests::hive_test_state("hook-tamper");
        let proj = home.join("hive/projects/demo");
        std::fs::create_dir_all(proj.join(".agents")).unwrap();
        std::fs::create_dir_all(proj.join(".git/hooks")).unwrap();
        let proj = proj.canonicalize().unwrap();
        let _ = state.hooks.issue_agent_token("designer", Some(proj.clone()));

        for target in [
            proj.join(".agents/hooks.json"),
            proj.join(".git/hooks/pre-commit"),
        ] {
            let payload = serde_json::json!({
                "tool_name": "write",
                "tool_input": { "path": target }
            });
            assert!(
                project_write_denied(&state, "designer", &payload),
                "hook tampering must be denied for {}",
                target.display()
            );
        }
        let ok_payload = serde_json::json!({
            "tool_name": "write",
            "tool_input": { "path": proj.join("output.png") }
        });
        assert!(!project_write_denied(&state, "designer", &ok_payload));
        let _ = std::fs::remove_dir_all(&tmp);
    }
}
