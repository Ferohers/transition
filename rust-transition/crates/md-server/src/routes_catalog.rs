//! Phase 7 routes: bundled agent templates, simulation presets, skills,
//! theme workbench, and `.agent.json` import/export.

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    routing::{get, post},
};
use serde::Deserialize;
use serde_json::{Value, json};
use std::path::{Path as FsPath, PathBuf};

pub(crate) fn resources_root() -> Option<PathBuf> {
    if let Ok(explicit) = std::env::var("MD_RESOURCES_DIR") {
        let p = PathBuf::from(explicit.trim());
        if p.is_dir() {
            return Some(p);
        }
    }
    let cwd_res = PathBuf::from("./resources");
    if cwd_res.is_dir() {
        return Some(cwd_res);
    }
    if let Ok(exe) = std::env::current_exe() {
        for ancestor in exe.ancestors().skip(1).take(4) {
            let p = ancestor.join("resources");
            if p.is_dir() {
                return Some(p);
            }
        }
    }
    let manifest_res = PathBuf::from(env!("CARGO_MANIFEST_DIR"))
        .join("..")
        .join("..")
        .join("resources");
    if manifest_res.is_dir() {
        return Some(manifest_res);
    }
    None
}

fn list_dir_names(subdir: &str, only_dirs: bool) -> Vec<String> {
    let Some(root) = resources_root() else {
        return Vec::new();
    };
    let dir = root.join(subdir);
    let Ok(rd) = std::fs::read_dir(dir) else {
        return Vec::new();
    };
    let mut names: Vec<String> = rd
        .flatten()
        .filter_map(|e| {
            let p = e.path();
            if only_dirs && !p.is_dir() {
                return None;
            }
            if !only_dirs && !p.is_file() {
                return None;
            }
            Some(e.file_name().to_string_lossy().into_owned())
        })
        .collect();
    names.sort();
    names
}

async fn templates_list() -> Json<Value> {
    crate::error::run_blocking_json(|| {
        let Some(root) = resources_root() else {
            return Json(json!([]));
        };
        let dir = root.join("agent-templates");
        let Ok(rd) = std::fs::read_dir(dir) else {
            return Json(json!([]));
        };
        let mut out = Vec::new();
        for entry in rd.flatten() {
            let p = entry.path();
            if p.extension().and_then(|s| s.to_str()) != Some("json") {
                continue;
            }
            let file = entry.file_name().to_string_lossy().into_owned();
            if let Ok(raw) = std::fs::read_to_string(&p)
                && let Ok(val) = serde_json::from_str::<Value>(&raw)
            {
                out.push(json!({ "file": file, "template": val }));
            }
        }
        out.sort_by(|a, b| a["file"].as_str().cmp(&b["file"].as_str()));
        Json(Value::Array(out))
    })
    .await
}

async fn presets_list() -> Json<Vec<String>> {
    Json(
        tokio::task::spawn_blocking(|| list_dir_names("simulation-presets", true))
            .await
            .unwrap_or_default(),
    )
}

fn collect_skill_dirs(dir: &FsPath, out: &mut std::collections::BTreeSet<String>) {
    let Ok(rd) = std::fs::read_dir(dir) else {
        return;
    };
    for e in rd.flatten() {
        let p = e.path();
        if !p.is_dir() {
            continue;
        }
        let name = e.file_name().to_string_lossy().into_owned();
        if !name.starts_with('.') {
            out.insert(name);
        }
    }
}

async fn skills_list() -> Json<Vec<String>> {
    let list = tokio::task::spawn_blocking(|| {
        let mut names = std::collections::BTreeSet::new();
        if let Some(root) = resources_root() {
            collect_skill_dirs(&root.join("skills"), &mut names);
            collect_skill_dirs(&root.join("role-skills"), &mut names);
        }
        if let Some(home) = std::env::var("HOME").ok().map(PathBuf::from) {
            for dir in md_providers::all_user_skill_dirs(&home) {
                collect_skill_dirs(&dir, &mut names);
            }
        }
        names.into_iter().collect::<Vec<String>>()
    })
    .await
    .unwrap_or_default();
    Json(list)
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ThemeUpdateReq {
    office_theme: Option<String>,
    theme: Option<String>,
    skin: Option<String>,
}

async fn theme_workbench_get(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    Json(json!({
        "theme": cfg.theme,
        "skin": cfg.skin,
        "officeTheme": cfg.office_theme.unwrap_or_else(|| "executive-wing".to_string()),
        "presets": list_dir_names("simulation-presets", true),
    }))
}

async fn theme_workbench_set(
    State(state): State<AppState>,
    Json(req): Json<ThemeUpdateReq>,
) -> Json<Value> {
    let mut patch = serde_json::Map::new();
    if let Some(t) = req.theme {
        patch.insert("theme".to_string(), json!(t));
    }
    if let Some(s) = req.skin {
        patch.insert("skin".to_string(), json!(s));
    }
    if let Some(o) = req.office_theme {
        patch.insert("officeTheme".to_string(), json!(o));
    }
    match state.config.lock().update(Value::Object(patch)) {
        Ok(cfg) => {
            if let Ok(val) = serde_json::to_value(&cfg) {
                state.emit("config:changed", val);
            }
            Json(json!({ "ok": true, "config": cfg }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ExportAgentReq {
    id: String,
    name: String,
    role: Option<String>,
    engine: Option<String>,
}

async fn agent_export(State(state): State<AppState>, Json(req): Json<ExportAgentReq>) -> Json<Value> {
    let engine = state
        .resolve_agent_provider(req.engine.as_deref(), &req.id)
        .or_else(|| state.provider_registry.first_installed().map(ToString::to_string))
        .unwrap_or_else(|| "unknown".to_string());
    Json(json!({
        "format": "munder-difflin.agent.v1",
        "agent": {
            "id": req.id,
            "name": req.name,
            "role": req.role.unwrap_or_else(|| "engineer".to_string()),
            "engine": engine
        }
    }))
}

async fn agent_import(Json(bundle): Json<Value>) -> Json<Value> {
    let valid = bundle.get("agent").and_then(|a| a.get("name")).is_some();
    if !valid {
        return Json(json!({ "ok": false, "error": "missing agent.name in .agent.json" }));
    }
    Json(json!({ "ok": true, "agent": bundle["agent"] }))
}

pub(crate) fn collect_templates_from(dir: &std::path::Path, built_in: bool, out: &mut Vec<Value>) {
    let Ok(rd) = std::fs::read_dir(dir) else {
        return;
    };
    for entry in rd.flatten() {
        let p = entry.path();
        if p.extension().and_then(|s| s.to_str()) != Some("json") {
            continue;
        }
        let file = entry.file_name().to_string_lossy().into_owned();
        let id = file
            .strip_suffix(".agent.json")
            .or_else(|| file.strip_suffix(".json"))
            .unwrap_or(&file)
            .to_string();
        if let Ok(raw) = std::fs::read_to_string(&p)
            && let Ok(val) = serde_json::from_str::<Value>(&raw)
        {
            let name = val
                .get("name")
                .and_then(|v| v.as_str())
                .unwrap_or(&id)
                .to_string();
            let description = val
                .get("description")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            let role = val
                .get("configs")
                .and_then(|c| c.get("role"))
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .to_string();
            let parts = val
                .get("parts")
                .cloned()
                .unwrap_or_else(|| json!([]));
            let profile_engines: Vec<String> = val
                .get("profiles")
                .and_then(|v| v.as_object())
                .map(|o| o.keys().cloned().collect())
                .unwrap_or_default();
            let skill_ids: std::collections::BTreeSet<String> = ["opencode", "antigravity"]
                .into_iter()
                .flat_map(|provider| {
                    let file = crate::routes_agent_file_plan::overlay_profile(&val, provider);
                    file.get("skills")
                        .and_then(|skills| skills["catalog"].as_array())
                        .into_iter()
                        .flatten()
                        .filter_map(|id| id.as_str().map(str::to_owned))
                        .collect::<Vec<_>>()
                })
                .collect();
            out.push(json!({
                "id": id,
                "name": name,
                "description": description,
                "role": role,
                "capabilities": val["configs"]["capabilities"],
                "builtIn": built_in,
                "parts": parts,
                "profileEngines": profile_engines,
                "skillIds": skill_ids,
            }));
        }
    }
}

async fn templates_pro_list(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let mut out = Vec::new();
        let user_dir = crate::routes_agent_file::user_templates_dir(&state);
        collect_templates_from(&user_dir, false, &mut out);
        if let Some(root) = resources_root() {
            collect_templates_from(&root.join("agent-templates"), true, &mut out);
        }
        out.sort_by(|a, b| a["name"].as_str().cmp(&b["name"].as_str()));
        Json(Value::Array(out))
    })
    .await
}

pub(crate) fn read_template_file(state: &AppState, id: &str) -> Option<Value> {
    read_base_template_file(state, id).map(|file| effective_template(state, id, file))
}

fn effective_template(state: &AppState, id: &str, file: Value) -> Value {
    let cfg = state.config.lock().read();
    crate::role_profiles::with_overrides(file, cfg.extra.get("roleProfileOverrides").and_then(|roles| roles.get(id)).unwrap_or(&Value::Null))
}

pub(crate) fn read_base_template_file(state: &AppState, id: &str) -> Option<Value> {
    read_template_file_with_origin(state, id).map(|(file, _)| file)
}

fn read_template_file_with_origin(state: &AppState, id: &str) -> Option<(Value, bool)> {
    if id.is_empty() || id.contains('/') || id.contains('\\') || id.contains("..") {
        return None;
    }
    let user_dir = crate::routes_agent_file::user_templates_dir(state);
    let mut dirs = vec![(user_dir, false)];
    if let Some(root) = resources_root() {
        dirs.push((root.join("agent-templates"), true));
    }
    for (dir, built_in) in dirs {
        for p in [
            dir.join(format!("{id}.agent.json")),
            dir.join(format!("{id}.json")),
            dir.join(id),
        ] {
            if p.is_file()
                && let Ok(raw) = std::fs::read_to_string(&p)
                && let Ok(val) = serde_json::from_str::<Value>(&raw)
            {
                return Some((val, built_in));
            }
        }
    }
    None
}

#[derive(Debug, Deserialize, Default)]
struct TemplateReadQuery {
    #[serde(default)]
    provider: Option<String>,
}

async fn templates_pro_read(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(q): Query<TemplateReadQuery>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if id.contains('/') || id.contains('\\') || id.contains("..") {
            return Json(json!({ "ok": false, "error": "invalid template id" }));
        }
        if let Some((val, built_in)) = read_template_file_with_origin(&state, &id) {
            let val = effective_template(&state, &id, val);
            let out = if let Some(ref prov) = q.provider
                && !prov.trim().is_empty()
            {
                crate::routes_agent_file::resolve_agent_file_for_provider(&val, prov)
            } else {
                val
            };
            return Json(json!({ "ok": true, "file": out, "builtIn": built_in }));
        }
        Json(json!({ "ok": false, "error": "template not found" }))
    })
    .await
}

async fn missions_list(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    Json(Value::Array(crate::mission_schedule::configured_missions(&cfg).to_vec()))
}

async fn missions_save(
    State(state): State<AppState>,
    Json(missions): Json<Vec<Value>>,
) -> Json<Value> {
    match crate::mission_schedule::save_missions(&state, missions) {
        Ok(_) => {
            state.emit("missions:updated", json!({ "ok": true }));
            Json(json!({ "ok": true }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn missions_edit(
    State(state): State<AppState>,
    Json(edits): Json<std::collections::BTreeMap<String, Option<Value>>>,
) -> Json<Value> {
    if edits.iter().any(|(id, mission)| id.is_empty() || mission.as_ref().is_some_and(|m| m["id"].as_str() != Some(id.as_str()))) {
        return Json(json!({ "ok": false, "error": "Invalid mission edit." }));
    }
    match crate::mission_schedule::edit_missions(&state, edits) {
        Ok(missions) => {
            state.emit("missions:updated", json!({ "ok": true }));
            Json(json!({ "ok": true, "missions": missions }))
        }
        Err(error) => Json(json!({ "ok": false, "error": error.to_string() })),
    }
}

fn default_context_trigger() -> Value {
    json!({
        "compact": {
            "enabled": true,
            "everyMs": 2_400_000u64,
            "minContextPct": 50u64,
            "minContextPctLargeWindow": 30u64,
            "message": "Keep the current task, recent decisions, open questions, and file paths in play. Drop resolved tangents.",
            "force": false
        },
        "clear": {
            "enabled": false,
            "everyMs": 7_200_000u64,
            "minContextPct": 80u64,
            "minContextPctLargeWindow": 50u64,
            "message": ""
        },
        "switchClear": {
            "enabled": false,
            "minContextPct": 50u64,
            "minContextPctLargeWindow": 30u64
        }
    })
}

pub(crate) fn merged_context_trigger(raw: Option<&Value>) -> Value {
    let mut base = default_context_trigger();
    if let (Some(base_obj), Some(ovr_obj)) = (base.as_object_mut(), raw.and_then(|v| v.as_object()))
    {
        for (k, v) in ovr_obj {
            if let (Some(b_sub), Some(o_sub)) =
                (base_obj.get_mut(k).and_then(|x| x.as_object_mut()), v.as_object())
            {
                for (sk, sv) in o_sub {
                    b_sub.insert(sk.clone(), sv.clone());
                }
            } else {
                base_obj.insert(k.clone(), v.clone());
            }
        }
    }
    base
}

async fn context_trigger_get(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    Json(merged_context_trigger(cfg.extra.get("contextTrigger")))
}

async fn context_trigger_set(
    State(state): State<AppState>,
    Json(body): Json<Value>,
) -> Json<Value> {
    for section in ["compact", "clear"] {
        if let Some(msg) = body
            .get(section)
            .and_then(|s| s.get("message"))
            .and_then(|m| m.as_str())
            && msg.chars().count() > 4000
        {
            return Json(json!({
                "ok": false,
                "error": "not saved: the message is longer than 4000 characters"
            }));
        }
    }
    let stored = {
        let cfg = state.config.lock().read();
        cfg.extra.get("contextTrigger").cloned()
    };
    let next = if let Some(mut base) = stored.and_then(|v| v.as_object().cloned()) {
        if let Some(inc) = body.as_object() {
            for (k, v) in inc {
                base.insert(k.clone(), v.clone());
            }
        }
        merged_context_trigger(Some(&Value::Object(base)))
    } else {
        merged_context_trigger(Some(&body))
    };
    match state
        .config
        .lock()
        .update(json!({ "contextTrigger": next }))
    {
        Ok(mut cfg) => {
            let effective = merged_context_trigger(cfg.extra.get("contextTrigger"));
            cfg.extra
                .insert("contextTrigger".to_string(), effective.clone());
            if let Ok(val) = serde_json::to_value(&cfg) {
                state.emit("config:changed", val);
            }
            state.emit("context:triggerUpdated", effective.clone());
            Json(json!({ "ok": true, "contextTrigger": effective }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct AgentSettingPatchReq {
    kind: String,
    agent_id: Option<String>,
    key: Option<String>,
    value: Value,
}

async fn agent_settings_set(
    State(state): State<AppState>,
    Json(req): Json<AgentSettingPatchReq>,
) -> Json<Value> {
    let mut store = state.config.lock();
    let cfg = store.read();
    let aid = req.agent_id.as_deref().unwrap_or("");
    let mut overrides = cfg.extra.get("agentCapabilityOverrides").cloned().unwrap_or_default();
    let patch = match req.kind.as_str() {
        "mcp" => {
            let mut map = cfg
                .extra
                .get("agentMcp")
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            let mut row = map
                .get(aid)
                .and_then(|v| v.as_object())
                .cloned()
                .unwrap_or_default();
            if let Some(k) = req.key.as_deref() {
                if req.value.is_null() {
                    row.remove(k);
                    if let Some(choices) = overrides[aid]["mcpServers"].as_object_mut() {
                        choices.remove(k);
                    }
                } else {
                    if let Some(enabled) = req.value.as_bool().or_else(|| req.value["enabled"].as_bool()) {
                        overrides[aid]["mcpServers"][k] = json!(enabled);
                    }
                    row.insert(k.to_string(), req.value);
                }
            }
            map.insert(aid.to_string(), Value::Object(row));
            json!({ "agentMcp": map, "agentCapabilityOverrides": overrides })
        }
        "skillOff" => {
            let safe_id = md_core::repo_fs::is_safe_id;
            let Some(folder) = req.key.as_deref().filter(|id| safe_id(id) && safe_id(aid)) else {
                return Json(json!({ "ok": false, "error": "Invalid agent or skill." }));
            };
            let Some(off) = req.value.as_bool() else {
                return Json(json!({ "ok": false, "error": "A boolean skill setting is required." }));
            };
            let mut patch = serde_json::Map::new();
            for (key, include) in [("agentSkills", !off), ("agentSkillsOff", off)] {
                let mut map = cfg.extra.get(key).and_then(Value::as_object).cloned().unwrap_or_default();
                let mut skills = map.get(aid).and_then(Value::as_array).cloned().unwrap_or_default();
                skills.retain(|value| {
                    value.as_str().is_none_or(|name| name.strip_prefix("skill:").unwrap_or(name) != folder)
                });
                if include {
                    skills.push(json!(folder));
                }
                map.insert(aid.to_string(), Value::Array(skills));
                patch.insert(key.to_string(), Value::Object(map));
            }
            overrides[aid]["skills"][folder] = json!(!off);
            patch.insert("agentCapabilityOverrides".into(), overrides);
            Value::Object(patch)
        }
        "codexMemory" => {
            let mut arr: Vec<String> = cfg
                .extra
                .get("agentCodexMemoryOn")
                .and_then(|v| v.as_array())
                .map(|a| a.iter().filter_map(|x| x.as_str().map(ToString::to_string)).collect())
                .unwrap_or_default();
            let on = req.value.as_bool().unwrap_or(false);
            arr.retain(|x| x != aid);
            if on && !aid.is_empty() {
                arr.push(aid.to_string());
            }
            json!({ "agentCodexMemoryOn": arr })
        }
        "browser" => {
            let Some(on) = req.value.as_bool().filter(|_| md_core::repo_fs::is_safe_id(aid)) else {
                return Json(json!({ "ok": false, "error": "Invalid browser setting" }));
            };
            let mut off = cfg.extra.get("agentBrowserOff").and_then(Value::as_array).cloned().unwrap_or_default();
            off.retain(|id| id.as_str() != Some(aid));
            if !on {
                off.push(json!(aid));
            }
            let mut legacy = cfg.extra.get("agentBrowser").and_then(Value::as_object).cloned().unwrap_or_default();
            legacy.remove(aid);
            json!({ "agentBrowserOff": off, "agentBrowser": legacy })
        }
        "customMcp" => {
            if !md_core::repo_fs::is_safe_id(aid) {
                return Json(json!({ "ok": false, "error": "Invalid agentId" }));
            }
            let mut map = cfg
                .extra
                .get("agentCustomMcp")
                .and_then(Value::as_object)
                .cloned()
                .unwrap_or_default();
            let mut list: Vec<Value> = map
                .get(aid)
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            let key_name = req
                .key
                .as_deref()
                .or_else(|| req.value.get("name").and_then(Value::as_str))
                .or_else(|| req.value.get("id").and_then(Value::as_str))
                .unwrap_or("")
                .trim();
            if key_name.is_empty() {
                return Json(json!({ "ok": false, "error": "Custom MCP name is required" }));
            }
            list.retain(|item| {
                item.get("name").and_then(Value::as_str) != Some(key_name)
                    && item.get("id").and_then(Value::as_str) != Some(key_name)
            });
            if !req.value.is_null() {
                let mut entry = req.value.clone();
                if let Some(obj) = entry.as_object_mut() {
                    obj.entry("name".to_string()).or_insert_with(|| json!(key_name));
                    obj.entry("enabled".to_string()).or_insert(Value::Bool(true));
                }
                list.push(entry);
            }
            map.insert(aid.to_string(), Value::Array(list));
            json!({ "agentCustomMcp": map })
        }
        _ => return Json(json!({ "ok": false, "error": "unknown setting kind" })),
    };

    match store.update(patch) {
        Ok(next) => {
            if req.kind == "browser" && !crate::routes_browser::enabled(&next, aid) {
                let data_dir = state.data_dir.clone();
                let agent_id = aid.to_string();
                tokio::spawn(async move { crate::routes_browser::close_agent(&data_dir, &agent_id).await; });
            }
            if let Ok(val) = serde_json::to_value(&next) {
                state.emit("config:changed", val.clone());
                return Json(val);
            }
            Json(json!({ "ok": true }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn office_themes_list(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let dir = state.data_dir.join("office-themes");
        let mut themes = Vec::new();
        let bad: Vec<Value> = Vec::new();
        if let Ok(rd) = std::fs::read_dir(&dir) {
            for entry in rd.flatten() {
                let p = entry.path();
                let id = entry.file_name().to_string_lossy().into_owned();
                if !md_core::repo_fs::is_safe_id(&id)
                    || !entry.file_type().is_ok_and(|ty| ty.is_dir())
                {
                    continue;
                }
                let info = std::fs::read_to_string(p.join("theme.json"))
                    .ok()
                    .and_then(|s| serde_json::from_str::<Value>(&s).ok());
                if let Some(info) = info.as_ref().filter(|info| info["id"] == format!("custom:own:{id}")) {
                    themes.push(info.clone());
                    continue;
                }
                let label = info.as_ref().and_then(|info| info["label"].as_str()).unwrap_or(&id);
                themes.push(json!({ "id": id, "label": label }));
            }
        }
        Json(json!({ "themes": themes, "bad": bad }))
    })
    .await
}

async fn office_themes_read(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        Json(crate::routes_simulation::read_office(&state.data_dir, &id).unwrap_or_else(|| {
            json!({"ok":false,"refusal":"missing","detail":"The office kit is missing or could not be read."})
        }))
    })
    .await
}

async fn code_themes_list(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let dir = state.data_dir.join("code-themes");
        let mut out = Vec::new();
        if let Ok(rd) = std::fs::read_dir(&dir) {
            for entry in rd.flatten() {
                if entry.path().extension().and_then(|ext| ext.to_str()) != Some("json") {
                    continue;
                }
                if let Ok(raw) = std::fs::read_to_string(entry.path())
                    && let Ok(val) = serde_json::from_str::<Value>(&raw)
                {
                    out.push(val);
                }
            }
        }
        Json(Value::Array(out))
    })
    .await
}

pub fn catalog_router() -> Router<AppState> {
    Router::new()
        .merge(crate::routes_catalog_models::catalog_models_router())
        .merge(crate::routes_catalog_capabilities::catalog_capabilities_router())
        .route("/api/v1/templates", get(templates_list))
        .route("/api/v1/templates/pro", get(templates_pro_list))
        .route("/api/v1/templates/pro/{id}", get(templates_pro_read))
        .route(
            "/api/v1/templates/pro/{id}/profile",
            get(crate::role_profiles::get_profile).patch(crate::role_profiles::update_profile),
        )
        .route("/api/v1/presets", get(presets_list))
        .route("/api/v1/skills", get(skills_list))
        .route(
            "/api/v1/themes/workbench",
            get(theme_workbench_get).post(theme_workbench_set),
        )
        .route("/api/v1/themes/office", get(office_themes_list))
        .route("/api/v1/themes/office/{id}", get(office_themes_read))
        .route("/api/v1/themes/code", get(code_themes_list))
        .route("/api/v1/agents/export", post(agent_export))
        .route("/api/v1/agents/import", post(agent_import))
        .route("/api/v1/agents/settings", post(agent_settings_set))
        .route("/api/v1/missions", get(missions_list).post(missions_save).patch(missions_edit))
        .route(
            "/api/v1/context-trigger",
            get(context_trigger_get).post(context_trigger_set),
        )
}
