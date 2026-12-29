//! Resident identity for Office, permanent additions and legacy name-only questions.
use crate::state::AppState;
use axum::{
    Json,
    extract::{Query, State},
};
use parking_lot::MutexGuard;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::BTreeMap;

#[derive(Deserialize)]
pub(crate) struct RegistryQuery {
    view: Option<String>,
}

pub(crate) async fn registry(
    State(state): State<AppState>,
    Query(query): Query<RegistryQuery>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        let mut registry = state.hive.lock().registry();
        // Only trim the tab's snapshot. Role sync and resume still consult archived residents.
        if query.view.as_deref() == Some("office")
            && let Some(agents) = registry.get_mut("agents").and_then(Value::as_object_mut)
        {
            for agent in agents.values_mut().filter(|a| a["archived"] == true) {
                if let Some(row) = agent.as_object_mut() {
                    row.retain(|key, _| {
                        matches!(
                            key.as_str(),
                            "id" | "name"
                                | "role"
                                | "archived"
                                | "sessionId"
                                | "onHold"
                                | "status"
                                | "stopped"
                                | "sleeping"
                                | "waking"
                        )
                    });
                }
            }
        }
        Json(registry)
    })
    .await
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct Candidate {
    name: String,
    agent_file: Option<String>,
}

#[derive(Serialize)]
struct Resident {
    id: String,
    name: String,
    model: Option<String>,
}

fn normalized(name: &str) -> String {
    name.split_whitespace()
        .collect::<Vec<_>>()
        .join(" ")
        .to_lowercase()
}

// Older cards may identify the asker by display name. Never choose by registry order.
pub(crate) fn question_recipient(registry: &Value, who: &str) -> String {
    let Some(agents) = registry["agents"].as_object() else {
        return who.to_owned();
    };
    if who == "god" || agents.contains_key(who) {
        return who.to_owned();
    }
    let key = normalized(who);
    let mut ids = agents.keys().filter(|id| id.eq_ignore_ascii_case(who));
    if let Some(id) = ids.next() {
        return if ids.next().is_none() {
            id.clone()
        } else {
            "god".into()
        };
    }
    let mut matches = agents.iter().filter(|(_, agent)| {
        agent["archived"] != true
            && agent["isAssistant"] != true
            && agent["name"]
                .as_str()
                .is_some_and(|name| normalized(name) == key)
    });
    match (matches.next(), matches.next()) {
        (Some((id, _)), None) => id.clone(),
        (Some(_), Some(_)) => "god".into(),
        _ => who.to_owned(),
    }
}

fn template(value: &Value) -> Option<&str> {
    value
        .get("agentFile")?
        .as_str()
        .map(str::trim)
        .filter(|s| !s.is_empty())
}

// The browser saves the roster after the terminal starts. Include the registry immediately,
// even across tabs, and use the roster for cards not yet reflected in the registry.
fn residents(state: &AppState) -> Result<BTreeMap<String, Value>, String> {
    state.sync_hive_home();
    let home = state.harness_home();
    let mut cards = BTreeMap::new();
    let store = state.roster.lock();
    let snapshot = store.read(home.as_deref());
    if snapshot.is_none()
        && home
            .as_ref()
            .is_some_and(|h| md_hive::roster::RosterStore::roster_path(h).exists())
    {
        return Err("Cannot verify the saved roster. Check Office diagnostics.".into());
    }
    let registry = state
        .hive
        .lock()
        .checked_registry()
        .map_err(|e| e.to_string())?;
    drop(store);
    if let Some(snapshot) = snapshot {
        for mut card in snapshot.archived {
            if let Some(id) = card["id"].as_str().map(str::to_owned) {
                card["archived"] = json!(true);
                cards.insert(id, card);
            }
        }
        for card in snapshot.agents {
            if let Some(id) = card["id"].as_str() {
                cards.insert(id.to_owned(), card);
            }
        }
    }
    if let Some(agents) = registry["agents"].as_object() {
        for (id, agent) in agents {
            let entry = cards.entry(id.clone()).or_insert_with(|| json!({}));
            if let (Some(dst), Some(src)) = (entry.as_object_mut(), agent.as_object()) {
                dst.extend(src.clone());
            }
        }
    }
    Ok(cards)
}

fn reserved(id: &str) -> bool {
    id == "god"
        || id.eq_ignore_ascii_case("human")
        || id.starts_with("worker-")
        || id.starts_with("temp-")
}

fn matching(cards: &BTreeMap<String, Value>, name: &str, file: Option<&str>) -> Vec<Resident> {
    let name = normalized(name);
    let file = file.map(str::trim).filter(|s| !s.is_empty());
    cards
        .iter()
        .filter_map(|(id, card)| {
            if reserved(id)
                || card["isAssistant"] == true
                || card["isGod"] == true
                || card["isTemp"] == true
                || card["archived"] == true
            {
                return None;
            }
            let label = card["name"].as_str().unwrap_or(id);
            let same_name = !name.is_empty() && normalized(label) == name;
            let same_file = file.is_some() && template(card) == file;
            (same_name || same_file).then(|| Resident {
                id: id.clone(),
                name: label.to_owned(),
                model: card["model"].as_str().map(str::to_owned),
            })
        })
        .collect()
}

pub(crate) async fn preview(
    State(state): State<AppState>,
    Json(input): Json<Candidate>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let cards = match residents(&state) {
            Ok(cards) => cards,
            Err(error) => return Json(json!({"ok":false,"error":error})),
        };
        let matches = matching(&cards, &input.name, input.agent_file.as_deref());
        Json(json!({"ok":true, "matches":matches}))
    })
    .await
}

#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct Confirmation {
    matches: Vec<String>,
    reason: Reason,
}

#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(rename_all = "snake_case")]
enum Reason {
    Parallel,
    Specialty,
    Isolation,
}

fn check(matches: Vec<Resident>, approval: Option<&Value>) -> Result<Option<Confirmation>, String> {
    let ids: Vec<_> = matches.into_iter().map(|r| r.id).collect();
    if ids.is_empty() {
        if approval.is_some_and(|v| !v.as_object().is_some_and(|m| m.is_empty())) {
            return Err("The roster changed. Review it before adding this resident.".into());
        }
        return Ok(None);
    }
    if let Some(mut confirm) =
        approval.and_then(|v| serde_json::from_value::<Confirmation>(v.clone()).ok())
    {
        confirm.matches.sort();
        if confirm.matches == ids {
            return Ok(Some(confirm));
        }
    }
    Err(format!(
        "Existing residents match ({}). Use an existing ID or review all matches and give a reason for an additional resident.",
        ids.join(", ")
    ))
}

pub(crate) fn check_hire(
    state: &AppState,
    request: &Value,
    name: &str,
) -> Result<(String, Value), String> {
    let cards = residents(state)?;
    let matches = matching(&cards, name, template(request));
    let confirmed = check(matches, request.get("additionalResident"))?;
    let mut base = md_hive::manager::project_folder_name(name).replace('.', "-");
    if reserved(&base) {
        base = format!("agent-{base}");
    }
    let mut id = base.clone();
    let mut suffix = 2;
    while cards.contains_key(&id) || state.pty.info(&format!("pty-{id}")).is_some() {
        id = format!("{base}-{suffix}");
        suffix += 1;
    }
    Ok((id, json!(confirmed)))
}

pub(crate) struct Addition<'a> {
    _guard: MutexGuard<'a, ()>,
    source: &'static str,
    confirmation: Value,
    file: Option<String>,
}

pub(crate) fn admit<'a>(
    state: &'a AppState,
    id: &str,
    name: &str,
    meta: &Value,
) -> Result<Option<Addition<'a>>, String> {
    let explicit = meta.get("residentAddition");
    if explicit.is_none()
        && (meta.get("id").is_none() || meta["isTemp"] == true || id.starts_with("worker-"))
    {
        return Ok(None);
    }
    if explicit.is_some()
        && (reserved(id)
            || !md_core::repo_fs::is_safe_id(id)
            || meta["isGod"] == true
            || meta["isTemp"] == true)
    {
        return Err("Choose a valid resident ID outside the reserved agent roles.".into());
    }
    if explicit.is_none() && residents(state)?.contains_key(id) {
        return Ok(None); // Wake, resume or switch an existing resident by stable ID.
    }
    let guard = state
        .resident_creation
        .try_lock()
        .ok_or("Another resident is being added. Retry shortly.")?;
    let cards = residents(state)?;
    if cards
        .get(id)
        .is_some_and(|card| card["additionFailed"] != true)
    {
        return Err("That resident ID already exists. Reopen the resident from the roster.".into());
    }
    let hire = state
        .hire_inflight
        .lock()
        .as_ref()
        .filter(|job| job.agent_id == id)
        .cloned();
    let source = if hire.is_some() {
        "hire_request"
    } else if explicit.is_some() {
        "add_agent"
    } else {
        "terminal"
    };
    let approval = hire
        .as_ref()
        .map(|job| &job.confirmation)
        .filter(|v| !v.is_null())
        .or(explicit);
    let file = template(meta);
    let confirmation = check(matching(&cards, name, file), approval)?;
    Ok(Some(Addition {
        _guard: guard,
        source,
        confirmation: json!(confirmation),
        file: file.map(str::to_owned),
    }))
}

impl Addition<'_> {
    pub(crate) fn finish(self, state: &AppState, id: &str, started: bool) {
        if !started {
            // prepare_agent_spawn registers before PTY launch. A failed new launch must
            // neither appear as a match nor prevent the template sheet retrying its ID.
            if let Err(error) = state.hive.lock().patch_agent(id, |agent| {
                if !agent.contains_key("residentCreation") {
                    agent.insert("archived".into(), json!(true));
                    agent.insert("additionFailed".into(), json!(true));
                }
            }) {
                tracing::warn!(%error, "Could not retire failed resident launch");
            }
            return;
        }
        record(
            state,
            id,
            self.source,
            self.file.as_deref(),
            &self.confirmation,
        );
    }
}

pub(crate) fn record(
    state: &AppState,
    id: &str,
    source: &str,
    file: Option<&str>,
    confirmation: &Value,
) {
    let mut creation =
        json!({"source":source, "at":md_core::time::now_ms(), "reason":"new_resident"});
    if !confirmation.is_null() {
        creation["reason"] = confirmation["reason"].clone();
        creation["matches"] = confirmation["matches"].clone();
    }
    let mut hive = state.hive.lock();
    let mut added = false;
    let result = hive.patch_agent(id, |agent| {
        if !agent.contains_key("residentCreation") {
            agent.remove("additionFailed");
            agent.insert("residentCreation".into(), creation.clone());
            if let Some(file) = file {
                agent.insert("agentFile".into(), json!(file));
            }
            added = true;
        }
    });
    if !matches!(result, Ok(true)) {
        tracing::warn!(agent_id = id, "Unable to save resident creation history");
    } else if added {
        hive.append_log(&json!({"kind":"resident-created", "agentId":id, "creation":creation}));
    }
}

#[cfg(test)]
mod resident_creation_tests {
    use super::*;
    use crate::routes_hive::tests::hive_test_state;

    #[test]
    fn duplicate_checks_require_the_exact_live_set_and_a_known_reason() {
        let cards = BTreeMap::from([
            (
                "a".into(),
                json!({"name":"Graphic  Designer","onHold":true}),
            ),
            (
                "b".into(),
                json!({"name":"Other","agentFile":"design","sleeping":true}),
            ),
            (
                "c".into(),
                json!({"name":"Graphic Designer","archived":true}),
            ),
            ("god".into(), json!({"agentFile":"design"})),
            ("temp".into(), json!({"isTemp":true,"agentFile":"design"})),
            ("worker-x".into(), json!({"agentFile":"design"})),
            ("temp-x".into(), json!({"agentFile":"design"})),
        ]);
        let check_ids = |ids: Value, reason: &str| {
            check(
                matching(&cards, " graphic DESIGNER ", Some("design")),
                Some(&json!({"matches":ids,"reason":reason})),
            )
        };
        assert!(check_ids(json!(["a"]), "parallel").is_err());
        assert!(check_ids(json!(["a", "b"]), "override").is_err());
        assert!(check_ids(json!(["a", "b", "b"]), "isolation").is_err());
        assert!(check_ids(json!(["b", "a"]), "specialty").unwrap().is_some());
        assert!(check(vec![], Some(&json!({"matches":["a"],"reason":"parallel"}))).is_err());
    }

    #[tokio::test]
    async fn hires_preserve_reserved_ids_and_fail_closed_on_unreadable_identity_data() {
        let (tmp, home, state) = hive_test_state("resident-storage");
        let root = state.hive.lock().ensure_hive().unwrap();
        for name in ["God", "Human", "worker-test", "temp-test", "Dr. Ada"] {
            let (id, _) = check_hire(&state, &json!({}), name).unwrap();
            assert!(!reserved(&id) && md_core::repo_fs::is_safe_id(&id));
        }
        let roster = md_hive::roster::RosterStore::roster_path(&home);
        std::fs::write(&roster, b"{").unwrap();
        assert!(check_hire(&state, &json!({}), "Editor").is_err());
        std::fs::remove_file(roster).unwrap();
        std::fs::write(root.join("registry.json"), b"{").unwrap();
        assert!(check_hire(&state, &json!({}), "Editor").is_err());
        std::fs::remove_dir_all(tmp).ok();
    }

    #[tokio::test]
    async fn additions_serialize_without_blocking_wakes_or_changing_provenance() {
        let (tmp, _, state) = hive_test_state("resident-admission");
        let meta = json!({"id":"second","residentAddition":{},"agentFile":"artist"});
        let mut hive = state.hive.lock();
        hive.ensure_hive().unwrap();
        hive.sync_roster(&[json!({"id":"first","name":"Developer"})], &[])
            .unwrap();
        drop(hive);
        let first = admit(&state, "second", "Designer", &meta).unwrap().unwrap();
        assert!(admit(&state, "third", "Designer", &meta).is_err());
        assert!(
            admit(&state, "first", "Developer", &json!({"id":"first"}))
                .unwrap()
                .is_none()
        );
        state
            .hive
            .lock()
            .register_worker("second", serde_json::Map::new())
            .unwrap();
        first.finish(&state, "second", false);
        let retry = admit(&state, "second", "Designer", &meta).unwrap().unwrap();
        state
            .hive
            .lock()
            .register_worker(
                "second",
                serde_json::Map::from_iter([("archived".into(), json!(false))]),
            )
            .unwrap();
        retry.finish(&state, "second", true);
        assert!(admit(&state, "third", "Another", &meta).is_err());
        record(&state, "second", "hire_request", None, &Value::Null);
        state
            .hive
            .lock()
            .sync_roster(
                &[json!({"id":"second","name":"Renamed","residentCreation":{"source":"fake"}})],
                &[],
            )
            .unwrap();
        let reg = state.hive.lock().registry();
        assert_eq!(
            reg["agents"]["second"]["residentCreation"]["source"],
            "add_agent"
        );
        assert_eq!(reg["agents"]["second"]["agentFile"], "artist");
        std::fs::remove_dir_all(tmp).ok();
    }
}
