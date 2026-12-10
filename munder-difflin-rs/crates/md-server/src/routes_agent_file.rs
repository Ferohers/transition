//! HTTP routes for `.agent.json` planning, applying, exporting, skill choices,
//! and custom user template management.

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, State},
    routing::{delete, get, post},
};
use md_core::repo_fs::is_safe_id;
use md_hive::memory;
use serde::Deserialize;
use serde_json::{Map, Value, json};
use std::collections::HashSet;
use std::path::PathBuf;

pub(crate) use crate::routes_agent_file_plan::{
    collect_template_accept_ids, find_agent_card, forget_template_temp_rows,
    normalize_profile_provider, plan_agent_file_changes, resolve_agent_file_for_provider,
};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentFilePlanReq {
    agent_id: Option<String>,
    file: Value,
    #[serde(default)]
    provider: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentFileApplyReq {
    agent_id: String,
    file: Value,
    #[serde(default)]
    accept: Vec<String>,
    #[serde(default)]
    agent_edits: Vec<String>,
    #[serde(default)]
    #[allow(dead_code)]
    fresh: bool,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ApplyRoleReq {
    agent_id: String,
    template_id: String,
    #[serde(default)]
    provider: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentFileExportReq {
    agent_id: String,
    #[serde(default)]
    parts: Vec<String>,
    #[serde(default)]
    extra_skill_paths: Option<Vec<String>>,
    description: Option<String>,
    author: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TemplateSaveReq {
    name: String,
    description: Option<String>,
    file: Value,
    #[serde(default)]
    accepted: Vec<String>,
    #[serde(default, rename = "createOnly")]
    create_only: bool,
}

fn slugify(raw: &str) -> String {
    let mut out = String::new();
    let mut last_dash = false;
    for ch in raw.trim().to_ascii_lowercase().chars() {
        if ch.is_ascii_alphanumeric() {
            out.push(ch);
            last_dash = false;
        } else if !last_dash && !out.is_empty() {
            out.push('-');
            last_dash = true;
        }
    }
    let trimmed = out.trim_matches('-').to_string();
    if trimmed.is_empty() {
        "custom-agent".to_string()
    } else {
        trimmed
    }
}

async fn agent_file_plan(
    State(state): State<AppState>,
    Json(req): Json<AgentFilePlanReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if !req.file.is_object() {
            return Json(json!({ "ok": false, "error": "invalid agent file" }));
        }
        let resolved;
        let file_ref = if let Some(ref prov) = req.provider {
            resolved = resolve_agent_file_for_provider(&req.file, prov);
            &resolved
        } else if let Some(prov) = req
            .agent_id
            .as_deref()
            .and_then(|id| find_agent_card(&state, id))
            .and_then(|c| {
                c.get("provider")
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string)
            })
        {
            resolved = resolve_agent_file_for_provider(&req.file, &prov);
            &resolved
        } else {
            &req.file
        };
        let changes = plan_agent_file_changes(&state, req.agent_id.as_deref(), file_ref);
        Json(json!({ "ok": true, "changes": changes }))
    })
    .await
}

async fn agent_file_apply(
    State(state): State<AppState>,
    Json(req): Json<AgentFileApplyReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if !is_safe_id(&req.agent_id) {
            return Json(json!({ "ok": false, "error": "invalid agentId" }));
        }
        Json(apply_agent_edits(
            &state,
            &req.agent_id,
            &req.file,
            &req.accept,
            &req.agent_edits,
        ))
    })
    .await
}

pub(crate) fn apply_agent_file_sync(
    state: &AppState,
    agent_id: &str,
    file: &Value,
    accept: &[String],
) -> Value {
    apply_agent_edits(state, agent_id, file, accept, &[])
}

// Save explicit picker choices with their effective settings. Template reapplication
// reads these choices under the same config lock as the assignment it updates.
pub(crate) fn apply_agent_edits(
    state: &AppState,
    agent_id: &str,
    file: &Value,
    accept: &[String],
    agent_edits: &[String],
) -> Value {
    let accepted: HashSet<String> = accept.iter().cloned().collect();
    let mut applied = Vec::new();
    let mut skipped = Vec::new();
    let mut card = Map::new();
    let mut next_start = false;

    if let Some(c) = file.get("configs").and_then(|v| v.as_object()) {
        if accepted.contains("configs:name")
            && let Some(name) = file.get("name").cloned()
        {
            card.insert("name".to_string(), name);
            applied.push("configs:name".to_string());
        }
        if accepted.contains("configs:role")
            && let Some(role) = c.get("role").cloned()
        {
            card.insert("description".to_string(), role);
            if let Some(caps) = c.get("capabilities").cloned() {
                card.insert("capabilities".to_string(), caps);
            }
            applied.push("configs:role".to_string());
        }
        if accepted.contains("configs:goal")
            && let Some(goal) = c.get("goal").cloned()
        {
            card.insert("goal".to_string(), goal);
            applied.push("configs:goal".to_string());
        }
        if accepted.contains("configs:engine") {
            if let Some(p) = c.get("provider").cloned() {
                card.insert("provider".to_string(), p);
            }
            if let Some(m) = c.get("model").cloned() {
                card.insert("model".to_string(), m);
            }
            if let Some(f) = c.get("commandFlags").cloned() {
                card.insert("commandFlags".to_string(), f);
            }
            applied.push("configs:engine".to_string());
            next_start = true;
        }
        if accepted.contains("configs:tokenLimit")
            && let Some(tl) = c.get("tokenLimit").cloned()
        {
            let mut cfg_store = state.config.lock();
            let cur = cfg_store.read();
            let mut limits = cur
                .extra
                .get("tokenLimits")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            limits.insert(agent_id.to_string(), tl);
            let _ = cfg_store.update(json!({ "tokenLimits": limits }));
            applied.push("configs:tokenLimit".to_string());
        }
    }

    if accepted.contains("permissions:flags")
        && let Some(perms) = file.get("permissions").and_then(|v| v.as_object())
    {
        if let Some(flags) = perms.get("flags").cloned() {
            card.insert("permissionFlags".to_string(), flags);
        }
        if let Some(prov) = perms.get("provider").cloned() {
            card.insert("permissionsFor".to_string(), prov);
        }
        applied.push("permissions:flags".to_string());
        next_start = true;
    }

    if accepted.contains("cardNotes:note")
        && let Some(note) = file.get("cardNotes").and_then(|v| {
            v.as_str()
                .or_else(|| v.get("note").and_then(|n| n.as_str()))
        })
    {
        card.insert("note".to_string(), Value::String(note.to_string()));
        applied.push("cardNotes:note".to_string());
    }

    // Apply MCP servers into config.agentMcp[agentId]
    let mcp_ids: Vec<String> = accepted
        .iter()
        .filter(|id| id.starts_with("mcp:catalog:") || id.starts_with("mcp:custom:") || id.starts_with("mcp:off:"))
        .cloned()
        .collect();
    if !mcp_ids.is_empty() {
        let mut cfg_store = state.config.lock();
        let cur = cfg_store.read();
        let mut overrides = cur.extra.get("agentCapabilityOverrides").cloned().unwrap_or_default();
        let mut all_mcp = cur
            .extra
            .get("agentMcp")
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        let mut mine = all_mcp
            .get(agent_id)
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        let builtins = crate::provider_bridges::builtin_mcp_entries();
        for id in &mcp_ids {
            let choice = id.strip_prefix("mcp:catalog:").map(|name| (name, true))
                .or_else(|| id.strip_prefix("mcp:off:").map(|name| (name, false)));
            let explicit = agent_edits.contains(id);
            if let Some((name, enabled)) = choice
                && !explicit && overrides[agent_id]["mcpServers"][name].as_bool().is_some_and(|own| own != enabled)
            {
                skipped.push(json!({"id":id, "reason":"Kept the agent’s individual assignment."}));
                continue;
            }
            if let Some((name, enabled)) = choice
                && builtins.iter().any(|(key, _, _)| key == name)
            {
                mine.insert(name.to_string(), json!(enabled));
                if explicit {
                    overrides[agent_id]["mcpServers"][name] = json!(enabled);
                }
                applied.push(id.clone());
                next_start = true;
            } else {
                skipped.push(json!({
                    "id": id,
                    "reason": "Configure this server directly in the provider before use."
                }));
            }
        }
        all_mcp.insert(agent_id.to_string(), Value::Object(mine));
        if let Err(error) = cfg_store.update(json!({ "agentCapabilityOverrides": overrides, "agentMcp": all_mcp })) {
            return json!({ "ok": false, "error": error.to_string() });
        }
    }

    // Apply skills into config.agentSkills[agentId] & clear from agentSkillsOff
    let skill_ids: Vec<String> = accepted
        .iter()
        .filter(|id| id.starts_with("skill:catalog:") || id.starts_with("skill:custom:") || id.starts_with("skill:off:"))
        .cloned()
        .collect();
    if !skill_ids.is_empty() {
        let mut cfg_store = state.config.lock();
        let cur = cfg_store.read();
        let mut overrides = cur.extra.get("agentCapabilityOverrides").cloned().unwrap_or_default();
        let mut all_skills = cur
            .extra
            .get("agentSkills")
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        let mut all_off = cur
            .extra
            .get("agentSkillsOff")
            .and_then(|v| v.as_object())
            .cloned()
            .unwrap_or_default();
        let mut off_mine: Vec<String> = all_off
            .get(agent_id)
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter_map(|v| v.as_str().map(ToString::to_string))
                    .collect()
            })
            .unwrap_or_default();
        let mut mine: Vec<String> = all_skills
            .get(agent_id)
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter_map(|v| v.as_str().map(ToString::to_string))
                    .collect()
            })
            .unwrap_or_default();
        for id in &skill_ids {
            let choice = id.strip_prefix("skill:catalog:").map(|name| (name, true))
                .or_else(|| id.strip_prefix("skill:off:").map(|name| (name, false)));
            let explicit = agent_edits.contains(id);
            if let Some((name, enabled)) = choice
                && !explicit && overrides[agent_id]["skills"][name].as_bool().is_some_and(|own| own != enabled)
            {
                skipped.push(json!({"id":id, "reason":"Kept the agent’s individual assignment."}));
                continue;
            }
            if let Some(name) = id.strip_prefix("skill:off:") {
                let name = name.strip_prefix("skill:").unwrap_or(name);
                if is_safe_id(name) {
                    mine.retain(|x| x != name);
                    if !off_mine.iter().any(|x| x == name) {
                        off_mine.push(name.to_string());
                    }
                    if explicit {
                        overrides[agent_id]["skills"][name] = json!(false);
                    }
                    applied.push(id.clone());
                    next_start = true;
                }
                continue;
            }
            let name = id
                .strip_prefix("skill:catalog:")
                .or_else(|| {
                    id.strip_prefix("skill:custom:")
                        .and_then(|r| r.split_once(':').map(|(_, n)| n))
                })
                .unwrap_or(id.as_str())
                .to_string();
            let name = name.strip_prefix("skill:").unwrap_or(&name).to_owned();
            let bundled = crate::routes_catalog::resources_root().is_some_and(|root| {
                crate::routes_catalog_capabilities::bundled_skill_source(&root, &name).is_some()
            });
            let shared = is_safe_id(&name) && dirs::home_dir().is_some_and(|home| {
                home.join(".agents/skills").join(&name).join("SKILL.md").is_file()
            });
            if !bundled && !shared {
                skipped.push(json!({
                    "id": id,
                    "reason": "This skill is not bundled. Install it in the provider separately."
                }));
                continue;
            }
            if !mine.contains(&name) {
                mine.push(name.clone());
            }
            off_mine.retain(|x| x != &name);
            if explicit {
                overrides[agent_id]["skills"][&name] = json!(true);
            }
            applied.push(id.clone());
            next_start = true;
        }
        all_skills.insert(agent_id.to_string(), json!(mine));
        all_off.insert(agent_id.to_string(), json!(off_mine));
        if let Err(error) = cfg_store.update(json!({ "agentCapabilityOverrides": overrides, "agentSkills": all_skills, "agentSkillsOff": all_off })) {
            return json!({ "ok": false, "error": error.to_string() });
        }
    }

    // Apply memories into hive/agents/<id>/memory.md
    if accepted.contains("memories:content")
        && let Some(home) = state.harness_home()
        && let Some(content) = file.get("memories").and_then(|v| {
            v.as_str()
                .or_else(|| v.get("content").and_then(|c| c.as_str()))
        })
        && memory::write_agent_memory(&home, agent_id, content).is_ok()
    {
        applied.push("memories:content".to_string());
    }

    // Apply automations into config.missions
    if let Some(autos) = file.get("automations").and_then(|v| v.as_array()) {
        let mut to_add = Vec::new();
        for (idx, item) in autos.iter().enumerate() {
            let id = format!("auto:{idx}");
            if accepted.contains(&id) {
                to_add.push((id, item.clone()));
            }
        }
        if !to_add.is_empty() {
            let mut cfg_store = state.config.lock();
            let cur = cfg_store.read();
            let mut missions = cur
                .extra
                .get("missions")
                .and_then(|v| v.as_array())
                .cloned()
                .unwrap_or_default();
            for (aid, m) in to_add {
                missions.push(m);
                applied.push(aid);
            }
            let _ = cfg_store.update(json!({ "missions": missions }));
            state.emit("missions:updated", json!({ "ok": true }));
        }
    }

    if let Ok(val) = serde_json::to_value(state.config.lock().read()) {
        state.emit("config:changed", val);
    }

    json!({
        "ok": true,
        "applied": applied,
        "skipped": skipped,
        "nextStart": next_start,
        "card": Value::Object(card),
    })
}

async fn agent_file_export(
    State(state): State<AppState>,
    Json(req): Json<AgentFileExportReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || agent_file_export_inner(&state, req)).await
}

fn agent_file_export_inner(state: &AppState, req: AgentFileExportReq) -> Json<Value> {
    let Some(agent) = find_agent_card(state, &req.agent_id) else {
        return Json(json!({ "ok": false, "error": "agent not found" }));
    };
    let name = agent
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or(&req.agent_id)
        .to_string();
    let cfg = state.config.lock().read();
    let parts: Vec<String> = if req.parts.is_empty() {
        vec![
            "configs".to_string(),
            "mcpServers".to_string(),
            "skills".to_string(),
        ]
    } else {
        req.parts.clone()
    };

    let mut out = Map::new();
    out.insert("spec".to_string(), json!("munder-difflin/agent@2"));
    out.insert("name".to_string(), json!(name));
    if let Some(desc) = req
        .description
        .as_deref()
        .filter(|s| !s.trim().is_empty())
        .or_else(|| agent.get("description").and_then(|v| v.as_str()))
    {
        out.insert("description".to_string(), json!(desc));
    }
    if let Some(author) = req.author.as_deref().filter(|s| !s.trim().is_empty()) {
        out.insert("author".to_string(), json!(author));
    }
    out.insert("parts".to_string(), json!(parts));

    if parts.iter().any(|p| p == "configs") {
        let mut c = Map::new();
        if let Some(r) = agent.get("description").or_else(|| agent.get("role")) {
            c.insert("role".to_string(), r.clone());
        }
        for k in [
            "goal",
            "character",
            "accent",
            "provider",
            "model",
            "capabilities",
            "isolate",
        ] {
            if let Some(v) = agent.get(k) {
                c.insert(k.to_string(), v.clone());
            }
        }
        if let Some(tl) = cfg
            .extra
            .get("tokenLimits")
            .and_then(|m| m.get(&req.agent_id))
        {
            c.insert("tokenLimit".to_string(), tl.clone());
        }
        out.insert("configs".to_string(), Value::Object(c));
    }
    if parts.iter().any(|p| p == "mcpServers") {
        let cat: Vec<String> = cfg
            .extra
            .get("agentMcp")
            .and_then(|m| m.get(&req.agent_id))
            .and_then(|m| m.as_object())
            .map(|o| {
                o.iter()
                    .filter(|(_, v)| v.as_bool() == Some(true))
                    .map(|(k, _)| k.clone())
                    .collect()
            })
            .unwrap_or_default();
        out.insert(
            "mcpServers".to_string(),
            json!({ "catalog": cat, "custom": [] }),
        );
    }
    if parts.iter().any(|p| p == "skills") {
        let mut cat: Vec<String> = cfg
            .extra
            .get("agentSkills")
            .and_then(|m| m.get(&req.agent_id))
            .and_then(|v| v.as_array())
            .map(|a| {
                a.iter()
                    .filter_map(|x| x.as_str().map(ToString::to_string))
                    .collect()
            })
            .unwrap_or_default();
        if let Some(extra) = req.extra_skill_paths {
            for s in extra {
                if !cat.contains(&s) {
                    cat.push(s);
                }
            }
        }
        out.insert(
            "skills".to_string(),
            json!({ "catalog": cat, "custom": [] }),
        );
    }
    if parts.iter().any(|p| p == "memories")
        && let Some(home) = state.harness_home()
        && let Ok(mem) = memory::read_agent_memory(&home, &req.agent_id)
        && !mem.trim().is_empty()
    {
        out.insert("memories".to_string(), json!({ "content": mem }));
    }
    if parts.iter().any(|p| p == "cardNotes")
        && let Some(note) = agent.get("note")
    {
        out.insert("cardNotes".to_string(), note.clone());
    }

    let file_val = Value::Object(out);
    let json_str = serde_json::to_string_pretty(&file_val).unwrap_or_else(|_| "{}".to_string());
    let file_name = format!("{}.agent.json", slugify(&name));
    let bytes = json_str.len();
    Json(json!({
        "ok": true,
        "file": file_val,
        "json": json_str,
        "fileName": file_name,
        "bytes": bytes,
        "leftOut": [],
    }))
}

async fn agent_file_skill_choices(
    Path(_agent_id): Path<String>,
    State(state): State<AppState>,
) -> Json<Value> {
    let mut out = Vec::new();
    let cfg = state.config.lock().read();
    if let Some(custom) = cfg.extra.get("installedSkills").and_then(|v| v.as_array()) {
        for s in custom {
            if let Some(name) = s.get("name").and_then(|v| v.as_str()) {
                out.push(json!({ "name": name, "path": s.get("path").cloned().unwrap_or_else(|| json!(name)) }));
            }
        }
    }
    Json(Value::Array(out))
}

pub fn user_templates_dir(state: &AppState) -> PathBuf {
    state.data_dir.join("agent-templates")
}

async fn template_save(
    State(state): State<AppState>,
    Json(req): Json<TemplateSaveReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let name = req.name.trim();
        if name.is_empty() {
            return Json(json!({ "ok": false, "error": "template name is required" }));
        }
        let dir = user_templates_dir(&state);
        if let Err(e) = std::fs::create_dir_all(&dir) {
            return Json(json!({ "ok": false, "error": e.to_string() }));
        }
        let mut file = req.file;
        if let Some(obj) = file.as_object_mut() {
            obj.insert("name".to_string(), Value::String(name.to_string()));
            if let Some(desc) = req.description.as_deref().filter(|s| !s.trim().is_empty()) {
                obj.insert("description".to_string(), Value::String(desc.to_string()));
            }
            let _ = req.accepted;
        }
        let id = slugify(name);
        let path = dir.join(format!("{id}.agent.json"));
        if req.create_only && crate::routes_catalog::read_base_template_file(&state, &id).is_some() {
            return Json(json!({ "ok": false, "error": "A role with this name already exists." }));
        }
        let Ok(text) = serde_json::to_string_pretty(&file) else {
            return Json(json!({ "ok": false, "error": "serialization failed" }));
        };
        let result = if req.create_only {
            use std::io::Write;
            std::fs::OpenOptions::new().write(true).create_new(true).open(&path)
                .and_then(|mut file| file.write_all(text.as_bytes()))
        } else {
            md_core::repo_fs::atomic_write_string(&path, &text)
        };
        if let Err(e) = result {
            return Json(json!({ "ok": false, "error": e.to_string() }));
        }
        state.fleet_sync.notify_dirty(&state, false);
        state.emit("agent:templates", json!({ "id": id }));
        Json(json!({ "ok": true, "id": id }))
    })
    .await
}

async fn template_remove(State(state): State<AppState>, Path(id): Path<String>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if !is_safe_id(&id) {
            return Json(json!({ "ok": false, "error": "invalid template id" }));
        }
        let dir = user_templates_dir(&state);
        for cand in [
            dir.join(format!("{id}.agent.json")),
            dir.join(format!("{id}.json")),
        ] {
            if cand.is_file() {
                return match std::fs::remove_file(&cand) {
                    Ok(()) => {
                        state.fleet_sync.notify_dirty(&state, false);
                        state.emit("agent:templates", json!({ "id": id, "removed": true }));
                        Json(json!({ "ok": true }))
                    }
                    Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
                };
            }
        }
        Json(json!({ "ok": false, "error": "template not found or built-in" }))
    })
    .await
}

/// Resolve a predefined role template for `agent_id`'s engine (`opencode`, `codex`, `antigravity`,
/// or `claude`), apply its role, goal, MCPs, and skills, and persist card metadata onto the roster.
pub(crate) fn apply_role_to_agent_sync(
    state: &AppState,
    agent_id: &str,
    tpl: &Value,
    provider_override: Option<&str>,
    template_id: Option<&str>,
) -> Value {
    let existing = find_agent_card(state, agent_id);
    if agent_id == "god" || existing.as_ref().is_some_and(|agent| agent.get("isGod") == Some(&Value::Bool(true))) {
        return json!({ "ok": false, "error": "The orchestrator delegates role work to agents." });
    }
    if existing.is_none() {
        return json!({ "ok": false, "error": "Agent not found." });
    }
    if let (Some(actual), Some(requested)) = (existing.as_ref().and_then(|a| a.get("provider")).and_then(Value::as_str), provider_override)
        && normalize_profile_provider(actual) != normalize_profile_provider(requested)
    {
        return json!({ "ok": false, "error": "The agent engine changed. Refresh the agent and apply again." });
    }
    let default_provider = state
        .config
        .lock()
        .read()
        .extra
        .get("defaultProvider")
        .and_then(|v| v.as_str())
        .map(ToString::to_string);
    let provider = provider_override
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string)
        .or_else(|| {
            existing
                .as_ref()
                .and_then(|c| c.get("provider").and_then(|v| v.as_str()))
                .map(ToString::to_string)
        })
        .or(default_provider)
        .or_else(|| state.resolve_agent_provider(None, agent_id))
        .or_else(|| {
            tpl.get("configs")
                .and_then(|c| c.get("provider"))
                .and_then(|v| v.as_str())
                .map(ToString::to_string)
        })
        .unwrap_or_else(|| "opencode".to_string());
    let norm_provider = normalize_profile_provider(&provider);
    let resolved = resolve_agent_file_for_provider(tpl, &norm_provider);
    let accept = collect_template_accept_ids(state, &resolved);
    let mut res = apply_agent_file_sync(state, agent_id, &resolved, &accept);
    if res["ok"] == true
        && let Some(id) = template_id
        && let Some(card) = res.get_mut("card").and_then(Value::as_object_mut)
    {
        card.insert("agentFile".into(), json!(id));
    }

    if let Some(card_updates) = res.get("card").and_then(|v| v.as_object()).cloned()
        && !card_updates.is_empty()
    {
        let home = state.harness_home();
        let mut roster = state.roster.lock();
        let mut hive = state.hive.lock();
        hive.set_home(home.clone());
        let apply_fields = |obj: &mut Map<String, Value>| {
            for (k, v) in &card_updates {
                obj.insert(k.clone(), v.clone());
            }
        };
        if let Some(mut snap) = roster.read(home.as_deref())
            && let Some(agent_obj) = snap
                .agents
                .iter_mut()
                .chain(&mut snap.archived)
                .chain(&mut snap.restorable)
                .find(|a| a.get("id").and_then(|v| v.as_str()) == Some(agent_id))
                .and_then(Value::as_object_mut)
        {
            apply_fields(agent_obj);
            let wr = roster.write(home.as_deref(), &snap);
            if !wr.ok {
                return json!({ "ok": false, "error": wr.error.or(wr.skipped).unwrap_or_else(|| "Roster write failed".into()) });
            }
            if let Err(err) = hive.sync_roster(&snap.agents, &snap.archived) {
                return json!({ "ok": false, "error": err.to_string() });
            }
            state.emit("roster:updated", json!({ "count": snap.entry_count() }));
        }
        match hive.patch_agent(agent_id, |agent| {
            apply_fields(agent);
            if let Some(role) = card_updates.get("description") {
                agent.insert("role".into(), role.clone());
            }
        }) {
            Ok(true) => {}
            Ok(false) => return json!({ "ok": false, "error": "Agent missing from registry" }),
            Err(err) => return json!({ "ok": false, "error": err.to_string() }),
        }
    }

    if let Some(obj) = res.as_object_mut() {
        obj.insert("provider".to_string(), json!(norm_provider));
        obj.insert("nextStart".to_string(), json!(true));
    }
    res
}

async fn agent_apply_role(
    State(state): State<AppState>,
    Json(req): Json<ApplyRoleReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if !is_safe_id(&req.agent_id) {
            return Json(json!({ "ok": false, "error": "invalid agentId" }));
        }
        let tid = req.template_id.trim();
        if tid.is_empty() || tid.contains('/') || tid.contains('\\') || tid.contains("..") {
            return Json(json!({ "ok": false, "error": "invalid templateId" }));
        }
        let Some(tpl) = crate::routes_catalog::read_template_file(&state, tid) else {
            return Json(json!({ "ok": false, "error": "template not found" }));
        };
        let mut out =
            apply_role_to_agent_sync(&state, &req.agent_id, &tpl, req.provider.as_deref(), Some(tid));
        if let Some(obj) = out.as_object_mut() {
            obj.insert("templateId".to_string(), json!(tid));
        }
        Json(out)
    })
    .await
}

pub fn agent_file_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/agent-file/plan", post(agent_file_plan))
        .route("/api/v1/agent-file/apply", post(agent_file_apply))
        .route("/api/v1/agent-file/export", post(agent_file_export))
        .route("/api/v1/agents/apply-role", post(agent_apply_role))
        .route(
            "/api/v1/agent-file/skill-choices/{id}",
            get(agent_file_skill_choices),
        )
        .route("/api/v1/templates/pro/save", post(template_save))
        .route("/api/v1/templates/pro/{id}", delete(template_remove))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::routes_agent_file_plan::catalog_ids_disallowed_for_provider;
    use std::collections::HashMap;

    #[test]
    fn predefined_roles_have_valid_opencode_and_agy_profiles() {
        let root = crate::routes_catalog::resources_root().expect("resources root");
        let tpl_dir = root.join("agent-templates");
        let builtin_ids: HashSet<String> = crate::provider_bridges::builtin_mcp_entries()
            .into_iter()
            .map(|(id, _, _)| id)
            .collect();

        let mut files: Vec<_> = std::fs::read_dir(&tpl_dir)
            .unwrap()
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.extension().and_then(|s| s.to_str()) == Some("json"))
            .collect();
        files.sort();
        assert_eq!(files.len(), 37, "expected all 37 role templates");

        for path in files {
            let fname = path.file_name().unwrap().to_string_lossy().to_string();
            let raw = std::fs::read_to_string(&path).unwrap();
            let doc: Value = serde_json::from_str(&raw).unwrap();
            let profiles = doc
                .get("profiles")
                .and_then(|v| v.as_object())
                .unwrap_or_else(|| panic!("{fname}: missing profiles object"));

            for engine in ["opencode", "antigravity"] {
                assert!(
                    profiles.contains_key(engine),
                    "{fname}: missing profile '{engine}'"
                );
            }
            assert!(
                !profiles.contains_key("codex"),
                "{fname}: Codex profile is still available"
            );
            assert!(
                !profiles.contains_key("claude"),
                "{fname}: Claude profile is still available"
            );

            for engine in ["opencode", "antigravity"] {
                let resolved = resolve_agent_file_for_provider(&doc, engine);
                let mcps = resolved["mcpServers"]["catalog"]
                    .as_array()
                    .unwrap_or_else(|| panic!("{fname}/{engine}: missing mcpServers.catalog"));
                assert!(
                    !mcps.is_empty(),
                    "{fname}/{engine}: empty mcpServers.catalog"
                );
                for m in mcps {
                    let mid = m.as_str().unwrap();
                    assert!(
                        builtin_ids.contains(mid),
                        "{fname}/{engine}: unknown builtin MCP '{mid}'"
                    );
                }

                let skills = resolved["skills"]["catalog"]
                    .as_array()
                    .unwrap_or_else(|| panic!("{fname}/{engine}: missing skills.catalog"));
                assert!(!skills.is_empty(), "{fname}/{engine}: empty skills.catalog");
                for s in skills {
                    let sid = s.as_str().unwrap();
                    assert!(
                        !sid.starts_with("skill:"),
                        "{fname}/{engine}: Claude-only skill '{sid}' leaked into non-Claude profile"
                    );
                    let bundled_ok = root.join("skills").join(sid).is_dir()
                        || root.join("role-skills").join(sid).is_dir();
                    assert!(
                        bundled_ok,
                        "{fname}/{engine}: skill '{sid}' is missing from bundled resources/skills or resources/role-skills (required for Docker)"
                    );
                }

                let disallowed = catalog_ids_disallowed_for_provider(engine);
                if let Some(cat) = resolved["catalog"].as_array() {
                    for item in cat {
                        let cid = item
                            .as_str()
                            .or_else(|| item.get("id").and_then(|v| v.as_str()))
                            .unwrap_or("");
                        assert!(
                            !disallowed.contains(cid),
                            "{fname}/{engine}: incompatible catalog entry '{cid}'"
                        );
                    }
                }
            }
        }
    }

    #[test]
    fn apply_role_resolves_profile_by_agent_provider() {
        let tmp = std::env::temp_dir().join(format!("md-apply-role-{}", uuid::Uuid::new_v4()));
        let data_dir = tmp.join("data");
        let home_dir = tmp.join("home");
        std::fs::create_dir_all(&data_dir).unwrap();
        std::fs::create_dir_all(&home_dir).unwrap();

        let mut config = md_core::config::ConfigStore::new(&data_dir);
        config
            .update(json!({
                "harnessHome": home_dir.to_string_lossy(),
                "onboardingComplete": true,
            }))
            .unwrap();
        let db = md_db::PersistStore::open(data_dir.join("harness.db")).unwrap();
        let pty = md_pty::manager::PtyManager::new();
        let submitter = md_pty::submitter::PtySubmitter::new(pty.clone());
        let control = std::sync::Arc::new(parking_lot::Mutex::new(
            md_hive::control::ControlRegistry::new(),
        ));
        let breaker = std::sync::Arc::new(parking_lot::Mutex::new(
            md_hive::breaker::CircuitBreaker::new(),
        ));
        let hooks = md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
        let (events_tx, _) = tokio::sync::broadcast::channel(16);
        let state = AppState {
            opencode_ui_flag: None,
            provider_registry: std::sync::Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: None,
            port: 3110,
            data_dir: data_dir.clone(),
            config: std::sync::Arc::new(parking_lot::Mutex::new(config)),
            db: std::sync::Arc::new(parking_lot::Mutex::new(db)),
            roster: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::roster::RosterStore::new(),
            )),
            hive: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::manager::HiveManager::new(
                Some(home_dir.clone()),
            ))),
            control,
            breaker,
            wake_filing: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::wake_filing::WakeFiling::new(),
            )),
            switch_clear: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::switch_clear::SwitchClear::new(),
            )),
            codex_size: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::switch_clear::CodexSizeClear::new(),
            )),
            asked_compact: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::switch_clear::AskedCompact::new(),
            )),
            hooks,
            pty,
            submitter,
            probes: md_pty::submitter::TerminalProbes::new(),
            ide: std::sync::Arc::new(parking_lot::Mutex::new(crate::state::IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::secrets::SecretStore::open(&data_dir).unwrap(),
            )),
            broker: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::secrets::IntegrationBroker::open(&data_dir),
            )),
            webhooks: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir)),
            )),
            file_share: std::sync::Arc::new(parking_lot::Mutex::new(
                md_integrations::file_share::FileShareRegistry::new(),
            )),
            workers: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            workers_history: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            preserved_worktrees: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            waiting_spawn_notices: std::sync::Arc::new(parking_lot::Mutex::new(HashSet::new())),
            ended_agents: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            integrations_activity: std::sync::Arc::new(parking_lot::Mutex::new(Vec::new())),
            hire_runner_ready: std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: std::sync::Arc::new(parking_lot::Mutex::new(None)),
            reset_epoch: std::sync::Arc::new(std::sync::atomic::AtomicU64::new(0)),
            supervisor: std::sync::Arc::new(parking_lot::Mutex::new(
                md_hive::supervisor::AgentSupervisor::new(),
            )),
            quota_paused_sessions: std::sync::Arc::new(parking_lot::Mutex::new(HashSet::new())),
            wake_failures: std::sync::Arc::new(parking_lot::Mutex::new(HashMap::new())),
            memory: crate::memory_automation::Automation::default(),
            delivery: crate::delivery_actor::DeliveryCoordinator::new(),
            launching_agents: Default::default(),
            temp_launch_commands: Vec::new(),
            fleet_sync: crate::fleet_sync::FleetSyncCoordinator::new(),
            maintenance: std::sync::Arc::new(tokio::sync::RwLock::new(())),
            events_tx,
        };

        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            selected_id: None,
            agents: vec![json!({
                "id": "opencode-designer",
                "name": "Brand Designer",
                "provider": "opencode",
                "cwd": home_dir,
            })],
            archived: vec![],
            restorable: vec![],
            queues: HashMap::new(),
        };
        assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);

        let tpl_path = crate::routes_catalog::resources_root()
            .unwrap()
            .join("agent-templates/brand-and-graphic-designer.agent.json");
        let tpl: Value = serde_json::from_str(&std::fs::read_to_string(tpl_path).unwrap()).unwrap();

        let res = apply_role_to_agent_sync(&state, "opencode-designer", &tpl, None, None);
        assert_eq!(res["ok"], true);
        assert_eq!(res["provider"], "opencode");
        assert_eq!(res["nextStart"], true);

        let cfg = state.config.lock().read();
        assert_eq!(cfg.extra["agentMcp"]["opencode-designer"]["canva"], true);
        assert_eq!(cfg.extra["agentMcp"]["opencode-designer"]["figma"], true);
        let skills = cfg.extra["agentSkills"]["opencode-designer"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(|v| v.as_str())
            .collect::<Vec<_>>();
        assert!(skills.contains(&"hallmark"));
        assert!(skills.contains(&"image"));
        assert!(!skills.contains(&"skill:canvas-design"));

        let updated = state.roster.lock().read(Some(&home_dir)).unwrap();
        assert!(
            updated.agents[0]["description"]
                .as_str()
                .unwrap()
                .contains("brand kit")
        );

        let _ = std::fs::remove_dir_all(&tmp);
    }
}
