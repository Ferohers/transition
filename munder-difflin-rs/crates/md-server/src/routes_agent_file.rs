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

/// Normalize provider aliases (`agy` -> `antigravity`, `claude-code` -> `claude`)
/// via `md_core::domain::ProviderKind` for `.agent.json` profile keys.
pub(crate) fn normalize_profile_provider(raw: &str) -> String {
    md_core::domain::ProviderKind::parse(raw)
        .map(|k| k.as_str().to_string())
        .unwrap_or_else(|| raw.trim().to_ascii_lowercase())
}

fn catalog_ids_disallowed_for_provider(norm_provider: &str) -> HashSet<String> {
    let mut out = HashSet::new();
    let Some(root) = crate::routes_catalog::resources_root() else {
        return out;
    };
    let path = root.join("capabilities").join("catalog.json");
    let Ok(raw) = std::fs::read_to_string(path) else {
        return out;
    };
    let Ok(doc) = serde_json::from_str::<Value>(&raw) else {
        return out;
    };
    let Some(entries) = doc.get("entries").and_then(|v| v.as_array()) else {
        return out;
    };
    for entry in entries {
        let Some(id) = entry.get("id").and_then(|v| v.as_str()) else {
            continue;
        };
        let Some(works_with) = entry.get("worksWith").and_then(|v| v.as_array()) else {
            continue;
        };
        if !works_with.is_empty()
            && !works_with
                .iter()
                .filter_map(|v| v.as_str())
                .any(|p| p == "any" || normalize_profile_provider(p) == norm_provider)
        {
            out.insert(id.to_string());
        }
    }
    out
}

/// Resolve `.agent.json` `profiles[provider]` overrides onto the top-level document and strip
/// Claude-only marketplace catalog entries when targeting non-Claude engines (`codex`, `opencode`,
/// `antigravity`, `gemini`).
pub(crate) fn resolve_agent_file_for_provider(file: &Value, provider: &str) -> Value {
    let norm = normalize_profile_provider(provider);
    let Some(mut out) = file.as_object().cloned() else {
        return file.clone();
    };
    if let Some(prof) = file
        .get("profiles")
        .and_then(|v| v.as_object())
        .and_then(|p| {
            p.get(&norm)
                .or_else(|| (norm == "antigravity").then(|| p.get("agy")).flatten())
        })
        .and_then(|v| v.as_object())
    {
        if let Some(prof_cfg) = prof.get("configs").and_then(|v| v.as_object()) {
            let mut merged = out
                .get("configs")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            for (k, v) in prof_cfg {
                merged.insert(k.clone(), v.clone());
            }
            out.insert("configs".to_string(), Value::Object(merged));
        }
        for key in ["mcpServers", "skills", "catalog"] {
            if let Some(val) = prof.get(key) {
                out.insert(key.to_string(), val.clone());
            }
        }
    }
    if norm != "claude"
        && let Some(cat_arr) = out.get("catalog").and_then(|v| v.as_array()).cloned()
    {
        let disallowed = catalog_ids_disallowed_for_provider(&norm);
        let filtered: Vec<Value> = cat_arr
            .into_iter()
            .filter(|item| {
                let id = item
                    .as_str()
                    .or_else(|| item.get("id").and_then(|v| v.as_str()))
                    .unwrap_or("");
                !disallowed.contains(id)
            })
            .collect();
        out.insert("catalog".to_string(), Value::Array(filtered));
    }
    Value::Object(out)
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

fn file_parts(file: &Value) -> HashSet<String> {
    if let Some(arr) = file.get("parts").and_then(|v| v.as_array()) {
        let set: HashSet<String> = arr
            .iter()
            .filter_map(|v| v.as_str().map(ToString::to_string))
            .collect();
        if !set.is_empty() {
            return set;
        }
    }
    let mut set = HashSet::new();
    for key in [
        "configs",
        "mcpServers",
        "skills",
        "memories",
        "automations",
        "permissions",
        "cardNotes",
        "catalog",
    ] {
        if file.get(key).is_some_and(|v| !v.is_null()) {
            set.insert(key.to_string());
        }
    }
    set
}

fn find_agent_card(state: &AppState, agent_id: &str) -> Option<Map<String, Value>> {
    let home = state.harness_home();
    if let Some(snap) = state.roster.lock().read(home.as_deref()) {
        for a in snap.agents.iter().chain(snap.archived.iter()) {
            if a.get("id").and_then(|v| v.as_str()) == Some(agent_id)
                && let Some(obj) = a.as_object()
            {
                return Some(obj.clone());
            }
        }
    }
    state.sync_hive_home();
    let reg = state.hive.lock().registry();
    reg.get("agents")
        .and_then(|a| a.get(agent_id))
        .and_then(|v| v.as_object())
        .cloned()
}

#[allow(clippy::too_many_arguments)]
fn make_change(
    id: impl Into<String>,
    part: &str,
    label: impl Into<String>,
    before: Option<String>,
    after: Option<String>,
    detail: Option<String>,
    risk: &str,
    default_on: bool,
    next_start: bool,
) -> Value {
    json!({
        "id": id.into(),
        "part": part,
        "label": label.into(),
        "before": before,
        "after": after,
        "detail": detail,
        "risk": risk,
        "defaultOn": default_on,
        "nextStart": next_start,
        "missing": [],
    })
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
            .and_then(|c| c.get("provider").and_then(|v| v.as_str()).map(ToString::to_string))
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

pub(crate) fn plan_agent_file_changes(
    state: &AppState,
    agent_id: Option<&str>,
    file: &Value,
) -> Vec<Value> {
    let parts = file_parts(file);
    let existing = agent_id.and_then(|id| find_agent_card(state, id));
    let cfg = state.config.lock().read();
    let agent_id_str = agent_id.unwrap_or("");

    let mut changes = Vec::new();

    if parts.contains("configs")
        && let Some(c) = file.get("configs").and_then(|v| v.as_object())
    {
        if let Some(name) = file.get("name").and_then(|v| v.as_str()).filter(|s| !s.is_empty()) {
            let cur = existing
                .as_ref()
                .and_then(|a| a.get("name").and_then(|v| v.as_str()).map(ToString::to_string));
            if cur.as_deref() != Some(name) {
                changes.push(make_change(
                    "configs:name",
                    "configs",
                    "Name",
                    cur,
                    Some(name.to_string()),
                    None,
                    "none",
                    true,
                    false,
                ));
            }
        }
        if let Some(role) = c.get("role").and_then(|v| v.as_str()).filter(|s| !s.is_empty()) {
            let cur = existing.as_ref().and_then(|a| {
                a.get("description")
                    .or_else(|| a.get("role"))
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string)
            });
            changes.push(make_change(
                "configs:role",
                "configs",
                "Role",
                cur,
                Some(role.to_string()),
                Some(role.to_string()),
                "none",
                true,
                false,
            ));
        }
        if let Some(goal) = c.get("goal").and_then(|v| v.as_str()).filter(|s| !s.is_empty()) {
            let cur = existing
                .as_ref()
                .and_then(|a| a.get("goal").and_then(|v| v.as_str()).map(ToString::to_string));
            changes.push(make_change(
                "configs:goal",
                "configs",
                "Goal",
                cur,
                Some(goal.to_string()),
                Some(goal.to_string()),
                "none",
                true,
                false,
            ));
        }
        if c.get("provider").is_some() || c.get("model").is_some() {
            let prov = c.get("provider").and_then(|v| v.as_str()).unwrap_or("");
            let model = c.get("model").and_then(|v| v.as_str()).unwrap_or("");
            let after = [prov, model]
                .into_iter()
                .filter(|s| !s.is_empty())
                .collect::<Vec<_>>()
                .join(" · ");
            if !after.is_empty() {
                changes.push(make_change(
                    "configs:engine",
                    "configs",
                    "Engine & model",
                    None,
                    Some(after),
                    None,
                    "review",
                    true,
                    true,
                ));
            }
        }
        if let Some(tl) = c.get("tokenLimit").filter(|v| v.is_object()) {
            changes.push(make_change(
                "configs:tokenLimit",
                "configs",
                "Token limit",
                None,
                Some(tl.to_string()),
                None,
                "review",
                true,
                false,
            ));
        }
    }

    if parts.contains("mcpServers")
        && let Some(mcp) = file.get("mcpServers").and_then(|v| v.as_object())
    {
        let active_mcp = cfg
            .extra
            .get("agentMcp")
            .and_then(|m| m.get(agent_id_str))
            .and_then(|m| m.as_object());
        if let Some(cat) = mcp.get("catalog").and_then(|v| v.as_array()) {
            for item in cat {
                let Some(name) = item.as_str().filter(|s| !s.is_empty()) else {
                    continue;
                };
                let already = active_mcp
                    .and_then(|m| m.get(name))
                    .and_then(|v| {
                        v.as_bool()
                            .or_else(|| v.get("enabled").and_then(|b| b.as_bool()))
                    })
                    .unwrap_or(false);
                changes.push(make_change(
                    format!("mcp:catalog:{name}"),
                    "mcpServers",
                    name,
                    if already { Some("Enabled".to_string()) } else { None },
                    Some("Enable MCP server".to_string()),
                    Some(format!("Catalog MCP server: {name}")),
                    "review",
                    true,
                    false,
                ));
            }
        }
        if let Some(custom) = mcp.get("custom").and_then(|v| v.as_array()) {
            for (idx, item) in custom.iter().enumerate() {
                let name = item
                    .get("name")
                    .and_then(|v| v.as_str())
                    .unwrap_or("custom-mcp");
                changes.push(make_change(
                    format!("mcp:custom:{idx}:{name}"),
                    "mcpServers",
                    name,
                    None,
                    Some("Custom MCP server".to_string()),
                    Some(serde_json::to_string_pretty(item).unwrap_or_default()),
                    "runs-code",
                    false,
                    false,
                ));
            }
        }
    }

    if parts.contains("skills")
        && let Some(sk) = file.get("skills").and_then(|v| v.as_object())
    {
        let off_list: HashSet<String> = cfg
            .extra
            .get("agentSkillsOff")
            .and_then(|m| m.get(agent_id_str))
            .and_then(|v| v.as_array())
            .map(|a| {
                a.iter()
                    .filter_map(|x| x.as_str().map(ToString::to_string))
                    .collect()
            })
            .unwrap_or_default();
        if let Some(cat) = sk.get("catalog").and_then(|v| v.as_array()) {
            for item in cat {
                let Some(name) = item.as_str().filter(|s| !s.is_empty()) else {
                    continue;
                };
                let before = if off_list.contains(name) {
                    Some("Disabled".to_string())
                } else {
                    None
                };
                changes.push(make_change(
                    format!("skill:catalog:{name}"),
                    "skills",
                    name,
                    before,
                    Some("Enable skill".to_string()),
                    Some(format!("Catalog skill: {name}")),
                    "review",
                    true,
                    false,
                ));
            }
        }
        if let Some(custom) = sk.get("custom").and_then(|v| v.as_array()) {
            for (idx, item) in custom.iter().enumerate() {
                let name = item
                    .get("name")
                    .and_then(|v| v.as_str())
                    .unwrap_or("custom-skill");
                let detail = item
                    .get("content")
                    .and_then(|v| v.as_str())
                    .map(ToString::to_string)
                    .or_else(|| serde_json::to_string_pretty(item).ok());
                changes.push(make_change(
                    format!("skill:custom:{idx}:{name}"),
                    "skills",
                    name,
                    None,
                    Some("Custom skill".to_string()),
                    detail,
                    "runs-code",
                    false,
                    false,
                ));
            }
        }
    }

    if parts.contains("memories")
        && let Some(mem_val) = file.get("memories")
    {
        let content = mem_val
            .as_str()
            .or_else(|| mem_val.get("content").and_then(|v| v.as_str()))
            .unwrap_or("")
            .trim();
        if !content.is_empty() {
            let before = if !agent_id_str.is_empty()
                && let Some(home) = state.harness_home()
            {
                memory::read_agent_memory(&home, agent_id_str)
                    .ok()
                    .filter(|s| !s.trim().is_empty())
            } else {
                None
            };
            changes.push(make_change(
                "memories:content",
                "memories",
                "Memory notes",
                before,
                Some(content.to_string()),
                Some(content.to_string()),
                "review",
                true,
                false,
            ));
        }
    }

    if parts.contains("automations")
        && let Some(autos) = file.get("automations").and_then(|v| v.as_array())
    {
        for (idx, item) in autos.iter().enumerate() {
            let label = item
                .get("label")
                .or_else(|| item.get("name"))
                .and_then(|v| v.as_str())
                .unwrap_or("Automation");
            changes.push(make_change(
                format!("auto:{idx}"),
                "automations",
                label,
                None,
                Some("Add scheduled mission".to_string()),
                Some(serde_json::to_string_pretty(item).unwrap_or_default()),
                "review",
                true,
                false,
            ));
        }
    }

    if parts.contains("permissions")
        && let Some(perms) = file.get("permissions").and_then(|v| v.as_object())
        && let Some(flags) = perms.get("flags").and_then(|v| v.as_array())
    {
        let joined: Vec<&str> = flags.iter().filter_map(|v| v.as_str()).collect();
        if !joined.is_empty() {
            changes.push(make_change(
                "permissions:flags",
                "permissions",
                "Permission flags",
                None,
                Some(joined.join(" ")),
                Some(joined.join(" ")),
                "runs-code",
                false,
                true,
            ));
        }
    }

    if parts.contains("cardNotes")
        && let Some(note) = file
            .get("cardNotes")
            .and_then(|v| v.as_str().or_else(|| v.get("note").and_then(|n| n.as_str())))
            .map(str::trim)
            .filter(|s| !s.is_empty())
    {
        let cur = existing
            .as_ref()
            .and_then(|a| a.get("note").and_then(|v| v.as_str()).map(ToString::to_string));
        changes.push(make_change(
            "cardNotes:note",
            "cardNotes",
            "Card note",
            cur,
            Some(note.to_string()),
            Some(note.to_string()),
            "none",
            true,
            false,
        ));
    }

    changes
}

pub(crate) fn collect_template_accept_ids(state: &AppState, file: &Value) -> Vec<String> {
    plan_agent_file_changes(state, None, file)
        .into_iter()
        .filter_map(|c| c.get("id").and_then(|v| v.as_str()).map(ToString::to_string))
        .filter(|id| {
            matches!(
                id.as_str(),
                "configs:role" | "configs:goal" | "cardNotes:note" | "memories:content"
            ) || id.starts_with("mcp:catalog:")
                || id.starts_with("skill:catalog:")
                || id.starts_with("skill:custom:")
        })
        .collect()
}

pub(crate) fn forget_template_temp_rows(state: &AppState, agent_id: &str) {
    let mut cfg_store = state.config.lock();
    let cur = cfg_store.read();
    let mut patch = Map::new();
    for key in ["agentMcp", "agentCustomMcp", "agentSkills", "agentSkillsOff", "tokenLimits"] {
        if let Some(mut map) = cur.extra.get(key).and_then(|v| v.as_object()).cloned()
            && map.remove(agent_id).is_some()
        {
            patch.insert(key.to_string(), Value::Object(map));
        }
    }
    if !patch.is_empty() {
        let _ = cfg_store.update(Value::Object(patch));
    }
}

async fn agent_file_apply(
    State(state): State<AppState>,
    Json(req): Json<AgentFileApplyReq>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if !is_safe_id(&req.agent_id) {
            return Json(json!({ "ok": false, "error": "invalid agentId" }));
        }
        Json(apply_agent_file_sync(&state, &req.agent_id, &req.file, &req.accept))
    })
    .await
}

pub(crate) fn apply_agent_file_sync(
    state: &AppState,
    agent_id: &str,
    file: &Value,
    accept: &[String],
) -> Value {
    let accepted: HashSet<String> = accept.iter().cloned().collect();
    let mut applied = Vec::new();
    let skipped: Vec<String> = Vec::new();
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
        && let Some(note) = file
            .get("cardNotes")
            .and_then(|v| v.as_str().or_else(|| v.get("note").and_then(|n| n.as_str())))
    {
        card.insert("note".to_string(), Value::String(note.to_string()));
        applied.push("cardNotes:note".to_string());
    }

    // Apply MCP servers into config.agentMcp[agentId]
    let mcp_ids: Vec<String> = accepted
        .iter()
        .filter(|id| id.starts_with("mcp:catalog:") || id.starts_with("mcp:custom:"))
        .cloned()
        .collect();
    if !mcp_ids.is_empty() {
        let mut cfg_store = state.config.lock();
        let cur = cfg_store.read();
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
        for id in &mcp_ids {
            if let Some(name) = id.strip_prefix("mcp:catalog:") {
                mine.insert(name.to_string(), Value::Bool(true));
                applied.push(id.clone());
            } else if let Some(rest) = id.strip_prefix("mcp:custom:") {
                let name = rest.split_once(':').map(|(_, n)| n).unwrap_or(rest);
                mine.insert(name.to_string(), Value::Bool(true));
                applied.push(id.clone());
            }
        }
        all_mcp.insert(agent_id.to_string(), Value::Object(mine));
        let _ = cfg_store.update(json!({ "agentMcp": all_mcp }));
    }

    // Apply skills into config.agentSkills[agentId] & clear from agentSkillsOff
    let skill_ids: Vec<String> = accepted
        .iter()
        .filter(|id| id.starts_with("skill:catalog:") || id.starts_with("skill:custom:"))
        .cloned()
        .collect();
    if !skill_ids.is_empty() {
        let mut cfg_store = state.config.lock();
        let cur = cfg_store.read();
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
            let name = id
                .strip_prefix("skill:catalog:")
                .or_else(|| id.strip_prefix("skill:custom:").and_then(|r| r.split_once(':').map(|(_, n)| n)))
                .unwrap_or(id.as_str())
                .to_string();
            if !mine.contains(&name) {
                mine.push(name.clone());
            }
            off_mine.retain(|x| x != &name);
            applied.push(id.clone());
        }
        all_skills.insert(agent_id.to_string(), json!(mine));
        all_off.insert(agent_id.to_string(), json!(off_mine));
        let _ = cfg_store.update(json!({ "agentSkills": all_skills, "agentSkillsOff": all_off }));
    }

    // Apply memories into hive/agents/<id>/memory.md
    if accepted.contains("memories:content")
        && let Some(home) = state.harness_home()
        && let Some(content) = file
            .get("memories")
            .and_then(|v| v.as_str().or_else(|| v.get("content").and_then(|c| c.as_str())))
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
        vec!["configs".to_string(), "mcpServers".to_string(), "skills".to_string()]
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
        for k in ["goal", "character", "accent", "provider", "model", "capabilities", "isolate"] {
            if let Some(v) = agent.get(k) {
                c.insert(k.to_string(), v.clone());
            }
        }
        if let Some(tl) = cfg.extra.get("tokenLimits").and_then(|m| m.get(&req.agent_id)) {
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
        out.insert("mcpServers".to_string(), json!({ "catalog": cat, "custom": [] }));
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
        out.insert("skills".to_string(), json!({ "catalog": cat, "custom": [] }));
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
        let Ok(text) = serde_json::to_string_pretty(&file) else {
            return Json(json!({ "ok": false, "error": "serialization failed" }));
        };
        if let Err(e) = std::fs::write(&path, text) {
            return Json(json!({ "ok": false, "error": e.to_string() }));
        }
        state.emit("agent:templates", json!({ "id": id }));
        Json(json!({ "ok": true, "id": id }))
    })
    .await
}

async fn template_remove(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Json<Value> {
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
) -> Value {
    let existing = find_agent_card(state, agent_id);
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
            if wr.ok {
                let _ = hive.sync_roster(&snap.agents, &snap.archived);
                state.emit("roster:updated", json!({ "count": snap.entry_count() }));
            }
        } else {
            let _ = hive.patch_agent(agent_id, apply_fields);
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
        let mut out = apply_role_to_agent_sync(&state, &req.agent_id, &tpl, req.provider.as_deref());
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
    use std::collections::HashMap;

    #[test]
    fn all_36_predefined_roles_have_valid_opencode_codex_agy_profiles() {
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
        assert_eq!(files.len(), 36, "expected all 36 role templates");

        for path in files {
            let fname = path.file_name().unwrap().to_string_lossy().to_string();
            let raw = std::fs::read_to_string(&path).unwrap();
            let doc: Value = serde_json::from_str(&raw).unwrap();
            let profiles = doc
                .get("profiles")
                .and_then(|v| v.as_object())
                .unwrap_or_else(|| panic!("{fname}: missing profiles object"));

            for engine in ["opencode", "codex", "antigravity", "claude"] {
                assert!(profiles.contains_key(engine), "{fname}: missing profile '{engine}'");
            }

            for engine in ["opencode", "codex", "antigravity"] {
                let resolved = resolve_agent_file_for_provider(&doc, engine);
                let mcps = resolved["mcpServers"]["catalog"]
                    .as_array()
                    .unwrap_or_else(|| panic!("{fname}/{engine}: missing mcpServers.catalog"));
                assert!(!mcps.is_empty(), "{fname}/{engine}: empty mcpServers.catalog");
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
        let control =
            std::sync::Arc::new(parking_lot::Mutex::new(md_hive::control::ControlRegistry::new()));
        let breaker =
            std::sync::Arc::new(parking_lot::Mutex::new(md_hive::breaker::CircuitBreaker::new()));
        let hooks =
            md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
        let (events_tx, _) = tokio::sync::broadcast::channel(16);
        let state = AppState {
            opencode_ui_flag: None,
            provider_registry: std::sync::Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: None,
            port: 3110,
            data_dir: data_dir.clone(),
            config: std::sync::Arc::new(parking_lot::Mutex::new(config)),
            db: std::sync::Arc::new(parking_lot::Mutex::new(db)),
            roster: std::sync::Arc::new(parking_lot::Mutex::new(md_hive::roster::RosterStore::new())),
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
            codex_waiting: Default::default(),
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
            maintenance: std::sync::Arc::new(tokio::sync::RwLock::new(())),
            events_tx,
        };

        let snap = md_hive::roster::RosterSnapshot {
            version: 1,
            saved_at: None,
            selected_id: None,
            agents: vec![json!({
                "id": "codex-designer",
                "name": "Brand Designer",
                "provider": "codex",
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
        let tpl: Value =
            serde_json::from_str(&std::fs::read_to_string(tpl_path).unwrap()).unwrap();

        let res = apply_role_to_agent_sync(&state, "codex-designer", &tpl, None);
        assert_eq!(res["ok"], true);
        assert_eq!(res["provider"], "codex");
        assert_eq!(res["nextStart"], true);

        let cfg = state.config.lock().read();
        assert_eq!(cfg.extra["agentMcp"]["codex-designer"]["canva"], true);
        assert_eq!(cfg.extra["agentMcp"]["codex-designer"]["figma"], true);
        let skills = cfg.extra["agentSkills"]["codex-designer"]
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
