//! Per-engine defaults for template-based agents and local requirement checks.
use crate::routes_agent_file::{normalize_profile_provider, resolve_agent_file_for_provider};
use crate::state::AppState;
use axum::{
    Json,
    extract::{Path, Query, State},
};
use md_core::repo_fs::is_safe_id;
use serde::Deserialize;
use serde_json::{Value, json};

const SETTINGS: &str = "roleProfileOverrides";

pub(crate) fn with_overrides(mut file: Value, settings: &Value) -> Value {
    let Some(by_provider) = settings.as_object() else {
        return file;
    };
    if !file.is_object() {
        return file;
    }
    if !file["profiles"].is_object() {
        file["profiles"] = json!({});
    }
    for (provider, overrides) in by_provider {
        let resolved = Value::Object(crate::routes_agent_file_plan::overlay_profile(
            &file, provider,
        ));
        if !file["profiles"][provider].is_object() {
            file["profiles"][provider] = if provider == "antigravity" {
                file["profiles"]["agy"]
                    .as_object()
                    .cloned()
                    .map(Value::Object)
                    .unwrap_or_else(|| json!({}))
            } else {
                json!({})
            };
        }
        let mut disabled = resolved["roleDefaultsOff"]
            .as_object()
            .cloned()
            .unwrap_or_default();
        for section in ["skills", "mcpServers"] {
            let Some(flags) = overrides[section].as_object() else {
                continue;
            };
            let mut picks = resolved[section].as_object().cloned().unwrap_or_default();
            let mut catalog = picks
                .get("catalog")
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            let mut excluded = disabled
                .get(section)
                .and_then(Value::as_array)
                .cloned()
                .unwrap_or_default();
            for (id, flag) in flags {
                match flag.as_bool() {
                    Some(true) => {
                        excluded.retain(|item| item != id);
                        if !catalog.iter().any(|item| item == id) {
                            catalog.push(json!(id));
                        }
                    }
                    Some(false) => {
                        catalog.retain(|item| item != id);
                        if !excluded.iter().any(|item| item == id) {
                            excluded.push(json!(id));
                        }
                    }
                    None => {}
                }
            }
            disabled.insert(section.into(), json!(excluded));
            picks.insert("catalog".into(), json!(catalog));
            file["profiles"][provider][section] = json!(picks);
            if let Some(parts) = file.get_mut("parts").and_then(Value::as_array_mut)
                && !parts.iter().any(|part| part == section)
            {
                parts.push(json!(section));
            }
        }
        file["profiles"][provider]["roleDefaultsOff"] = json!(disabled);
    }
    file
}

#[derive(Deserialize)]
pub(crate) struct ProfileQuery {
    provider: String,
    #[serde(default)]
    check: bool,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct ProfileChange {
    provider: String,
    #[serde(flatten)]
    edit: ProfileEdits,
}

#[derive(Deserialize)]
#[serde(untagged)]
enum ProfileEdits {
    Batch { changes: Vec<DependencyEdit> },
    Single(DependencyEdit),
}

#[derive(Deserialize)]
struct DependencyEdit {
    section: String,
    dependency: String,
    enabled: Option<bool>,
}

fn template_report(state: &AppState, id: &str, provider: &str, check: bool) -> Value {
    let Some(raw) = crate::routes_catalog::read_base_template_file(state, id) else {
        return json!({ "ok": false, "error": "Role template not found." });
    };
    let cfg = state.config.lock().read();
    let settings = cfg
        .extra
        .get(SETTINGS)
        .and_then(|roles| roles.get(id))
        .cloned()
        .unwrap_or_default();
    let baseline = resolve_agent_file_for_provider(&raw, provider);
    let effective = resolve_agent_file_for_provider(&with_overrides(raw, &settings), provider);
    let mut requirements = effective["toolRequirements"]
        .as_array()
        .cloned()
        .unwrap_or_default();
    let catalog = crate::routes_catalog_capabilities::read_capabilities_catalog();
    for reference in effective["catalog"].as_array().into_iter().flatten() {
        let Some(id) = reference.as_str().or_else(|| reference["id"].as_str()) else {
            continue;
        };
        if requirements.iter().any(|item| item["id"] == id) {
            continue;
        }
        let Some(entry) = catalog["entries"]
            .as_array()
            .into_iter()
            .flatten()
            .find(|entry| entry["id"] == id && entry["commands"].is_array())
        else {
            continue;
        };
        requirements.push(json!({
            "id": id, "label": entry["name"], "why": reference["why"].as_str().unwrap_or("Optional command for this role."),
            "commands": entry["commands"], "required": false,
        }));
    }
    let tools = requirements
        .iter()
        .map(|item| {
            let commands: Vec<_> = item["commands"]
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(Value::as_str)
                .filter(|cmd| is_safe_id(cmd))
                .collect();
            let found = check
                .then(|| {
                    commands
                        .iter()
                        .copied()
                        .find(|cmd| md_pty::manager::resolve_command(cmd).is_some())
                })
                .flatten();
            json!({
                "id": item["id"], "label": item["label"], "why": item["why"],
                "required": item["required"], "commands": commands, "found": found,
            })
        })
        .collect::<Vec<_>>();
    let signed_in = if check && provider == "opencode" {
        crate::hive_bootstrap::read_authenticated_opencode_mcp_names()
    } else {
        Default::default()
    };
    json!({
        "ok": true, "role": id, "provider": provider, "baseline": baseline, "file": effective,
        "overrides": settings[provider], "tools": tools, "openCodeSignInEvidence": signed_in,
        "engineDetected": check.then(|| state.provider_registry.version(provider).is_some()),
        "checkedAtMs": check.then(md_core::time::now_ms),
    })
}

pub(crate) async fn get_profile(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Query(query): Query<ProfileQuery>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let provider = normalize_profile_provider(&query.provider);
        if !md_providers::is_supported_office_provider(&provider) {
            return Json(json!({ "ok": false, "error": "Choose OpenCode or Agy." }));
        }
        Json(template_report(&state, &id, &provider, query.check))
    })
    .await
}

pub(crate) async fn update_profile(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(change): Json<ProfileChange>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let provider = normalize_profile_provider(&change.provider);
        let edits = match change.edit {
            ProfileEdits::Single(edit) => vec![edit],
            ProfileEdits::Batch { changes } => changes,
        };
        if !md_providers::is_supported_office_provider(&provider) || edits.iter().any(|edit| {
            !matches!(edit.section.as_str(), "skills" | "mcpServers") ||
            !is_safe_id(edit.dependency.strip_prefix("skill:").unwrap_or(&edit.dependency))
        })
        {
            return Json(json!({ "ok": false, "error": "Invalid role dependency." }));
        }
        if crate::routes_catalog::read_base_template_file(&state, &id).is_none() {
            return Json(json!({ "ok": false, "error": "Role template not found." }));
        }
        {
            let mut config = state.config.lock();
            let mut all = config
                .read()
                .extra
                .get(SETTINGS)
                .cloned()
                .filter(Value::is_object)
                .unwrap_or_default();
            for edit in edits {
                let flags = &mut all[&id][&provider][&edit.section];
                if let Some(enabled) = edit.enabled {
                    flags[&edit.dependency] = json!(enabled);
                } else if let Some(map) = flags.as_object_mut() {
                    map.remove(&edit.dependency);
                }
            }
            if let Err(err) = config.update(json!({ (SETTINGS): all })) {
                return Json(json!({ "ok": false, "error": err.to_string() }));
            }
        }
        state.emit("agent:templates", json!({ "id": id }));
        state.fleet_sync.notify_dirty(&state, false);
        Json(template_report(&state, &id, &provider, false))
    })
    .await
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Router, body::Body, http::Request, routing::get};
    use tower::ServiceExt;

    #[test]
    fn role_updates_preserve_agent_additions_for_both_engines() {
        let scratch = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "role-extras").unwrap();
        let state = AppState::test_in(&scratch.0);
        for provider in ["opencode", "antigravity"] {
            let home = scratch.0.join(provider);
            std::fs::create_dir_all(&home).unwrap();
            state.config.lock().update(json!({"harnessHome": home})).unwrap();
            let roster = md_hive::roster::RosterSnapshot {
                agents: [provider, "another-designer"].iter().map(|id| json!({"id":id, "name":id, "provider":provider})).collect(),
                version: 1, saved_at: None, selected_id: None, archived: vec![], restorable: vec![], queues: Default::default()
            };
            assert!(state.roster.lock().write(Some(&home), &roster).ok);
            let file = crate::routes_catalog::read_template_file(&state, "graphic-designer").unwrap();
            let mut role = resolve_agent_file_for_provider(&file, provider);
            role["roleDefaultsOff"] = json!({"skills":["md-audit"],"mcpServers":["context7"]});
            let extras = json!({"skills":{"catalog":["md-audit"]},"mcpServers":{"catalog":["context7"]}});
            let choices = ["skill:catalog:md-audit".into(), "mcp:catalog:context7".into()];
            let added = crate::routes_agent_file::apply_agent_edits(&state, provider, &extras, &choices, &choices);
            assert_eq!(added["applied"].as_array().unwrap().len(), 2);
            for agent in [provider, "another-designer"] {
                let applied = crate::routes_agent_file::apply_role_to_agent_sync(&state, agent, &role, Some(provider), Some("graphic-designer"));
                assert_eq!(applied["ok"], true);
                let cfg = state.config.lock().read();
                assert_eq!(cfg.extra["agentSkills"][agent].as_array().unwrap().contains(&json!("md-audit")), agent == provider);
                assert_eq!(cfg.extra["agentMcp"][agent]["context7"] == true, agent == provider);
            }
        }
    }

    #[tokio::test]
    async fn role_edits_are_engine_scoped_and_used_by_provisioning() {
        let scratch =
            crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "role-profile").unwrap();
        let state = AppState::test_in(&scratch.0);
        let id = "brand-and-graphic-designer";
        let app = Router::new()
            .route("/roles/{id}", get(get_profile).patch(update_profile))
            .with_state(state.clone());

        for (section, dependency) in [("skills", "image"), ("mcpServers", "canva")] {
            let res = app.clone().oneshot(
                Request::patch(format!("/roles/{id}"))
                    .header("content-type", "application/json")
                    .body(Body::from(json!({
                        "provider": "opencode", "section": section, "dependency": dependency, "enabled": false
                    }).to_string()))
                    .unwrap()
            ).await.unwrap();
            let bytes = axum::body::to_bytes(res.into_body(), 128 * 1024)
                .await
                .unwrap();
            let report: Value = serde_json::from_slice(&bytes).unwrap();
            assert_eq!(report["ok"], true);
            assert_eq!(report["overrides"][section][dependency], false);
            assert_eq!(
                report["file"]["roleDefaultsOff"][section],
                json!([dependency])
            );
        }

        let file = crate::routes_catalog::read_template_file(&state, id).unwrap();
        let opencode = resolve_agent_file_for_provider(&file, "opencode");
        let agy = resolve_agent_file_for_provider(&file, "antigravity");
        assert!(
            agy["mcpServers"]["catalog"]
                .as_array()
                .unwrap()
                .contains(&json!("canva"))
        );
        assert!(
            !opencode["mcpServers"]["catalog"]
                .as_array()
                .unwrap()
                .contains(&json!("canva"))
        );
        let accepted = crate::routes_agent_file::collect_template_accept_ids(&state, &opencode);
        let applied = crate::routes_agent_file::apply_agent_file_sync(
            &state, "designer", &opencode, &accepted,
        );
        assert_eq!(applied["ok"], true);
        let cfg = state.config.lock().read();
        assert_eq!(cfg.extra["agentMcp"]["designer"]["canva"], false);
        assert!(
            cfg.extra["agentSkillsOff"]["designer"]
                .as_array()
                .unwrap()
                .contains(&json!("image"))
        );
        let report = template_report(&state, id, "opencode", true);
        assert!(report["checkedAtMs"].is_u64());
        assert_eq!(report["tools"][0]["id"], "svg-to-png");
    }
}
