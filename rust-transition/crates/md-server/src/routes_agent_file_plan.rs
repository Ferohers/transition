//! `.agent.json` provider resolution, diff planning, and template temp-row cleanup.

use crate::state::AppState;
use md_hive::memory;
use serde_json::{Map, Value, json};
use std::collections::HashSet;

/// Normalize provider aliases (`agy` -> `antigravity`, `claude-code` -> `claude`)
/// via `md_core::domain::ProviderKind` for `.agent.json` profile keys.
pub(crate) fn normalize_profile_provider(raw: &str) -> String {
    md_core::domain::ProviderKind::parse(raw)
        .map(|k| k.as_str().to_string())
        .unwrap_or_else(|| raw.trim().to_ascii_lowercase())
}

pub(crate) fn catalog_ids_disallowed_for_provider(norm_provider: &str) -> HashSet<String> {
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
    if !file.is_object() { return file.clone(); }
    let mut out = overlay_profile(file, &norm);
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

pub(crate) fn overlay_profile(file: &Value, norm: &str) -> serde_json::Map<String, Value> {
    let Some(mut out) = file.as_object().cloned() else {
        return serde_json::Map::new();
    };
    if let Some(prof) = file
        .get("profiles")
        .and_then(|v| v.as_object())
        .and_then(|p| {
            p.get(norm)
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
        for key in ["mcpServers", "skills", "catalog", "roleDefaultsOff", "toolRequirements"] {
            if let Some(val) = prof.get(key) {
                out.insert(key.to_string(), val.clone());
            }
        }
    }
    out
}

pub(crate) fn file_parts(file: &Value) -> HashSet<String> {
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

pub(crate) fn find_agent_card(state: &AppState, agent_id: &str) -> Option<Map<String, Value>> {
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
    for (section, kind) in [("skills", "skill"), ("mcpServers", "mcp")] {
        for name in file["roleDefaultsOff"][section].as_array().into_iter().flatten().filter_map(Value::as_str) {
            changes.push(make_change(
                format!("{kind}:off:{name}"), section, format!("Remove {name}"), None,
                Some("Disable for this agent".to_string()), None, "review", true, true,
            ));
        }
    }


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
                    true,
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
                    true,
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
                || id.starts_with("skill:off:")
                || id.starts_with("mcp:off:")
        })
        .collect()
}

pub(crate) fn forget_template_temp_rows(state: &AppState, agent_id: &str) {
    let mut cfg_store = state.config.lock();
    let cur = cfg_store.read();
    let mut patch = Map::new();
    for key in ["agentCapabilityOverrides", "agentMcp", "agentCustomMcp", "agentSkills", "agentSkillsOff", "tokenLimits"] {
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
