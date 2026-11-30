use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, State},
    routing::{delete, post},
};
use serde::Deserialize;
use serde_json::{Map, Value, json};

const AVATAR_LIMIT: usize = 48;
const THEME_LOOK_LIMIT: usize = 16;

#[derive(Deserialize)]
struct AvatarInput {
    id: Option<String>,
    name: Option<String>,
    recipe: Value,
}

fn rgb(value: &Value) -> Option<Value> {
    let channels = value.as_array()?;
    if channels.len() != 3 {
        return None;
    }
    let channels = channels
        .iter()
        .map(|channel| {
            channel
                .as_f64()
                .filter(|n| (0.0..=255.0).contains(n))
                .map(|n| n.round() as u8)
        })
        .collect::<Option<Vec<_>>>()?;
    Some(json!(channels))
}

fn avatar_recipe(input: &Value) -> Option<Value> {
    let mut recipe = Map::new();
    // The required values are the keys used by the bundled avatar painter.
    for (field, choices) in [
        (
            "skin",
            &["pale", "light", "tan", "brown", "dark", "deep"][..],
        ),
        (
            "hair",
            &[
                "styleShort",
                "styleFloppy",
                "styleFrame",
                "styleBun",
                "styleCurly",
                "styleMessy",
                "styleRecede",
                "styleSpiky",
                "styleBald",
                "styleLong",
                "styleAfro",
                "styleBuzz",
                "styleMohawk",
            ][..],
        ),
        (
            "cloth",
            &[
                "suit",
                "dressshirt",
                "polo",
                "blouse",
                "cardigan",
                "sweater",
                "shirt_open",
                "sweater_v",
                "tee",
                "hoodie",
                "vest",
                "blazer_tee",
                "turtleneck",
                "shirt_w",
                "boatneck",
                "dress",
                "wrap",
                "blazer_w",
                "stripe_tee",
                "cami",
            ][..],
        ),
    ] {
        let choice = input[field]
            .as_str()
            .filter(|choice| choices.contains(choice))?;
        recipe.insert(field.into(), json!(choice));
    }
    for field in ["hairc", "c1"] {
        recipe.insert(field.into(), rgb(&input[field])?);
    }
    for field in ["eyec", "mouthc", "c2", "tie", "pants"] {
        if let Some(color) = rgb(&input[field]) {
            recipe.insert(field.into(), color);
        }
    }
    for (field, choices) in [
        (
            "face",
            &["oval", "round", "square", "long", "heart", "heavy"][..],
        ),
        (
            "eyes",
            &["normal", "wide", "dot", "squint", "happy", "lashed"][..],
        ),
        (
            "brow",
            &["flat", "angry", "raised", "soft", "thick", "arched"][..],
        ),
        ("nose", &["small", "normal", "long", "wide"][..]),
        (
            "mouth",
            &["neutral", "smile", "frown", "grin", "open", "smirk"][..],
        ),
        (
            "facial",
            &["mustache", "mustacheSm", "stubble", "goatee"][..],
        ),
    ] {
        if let Some(choice) = input[field]
            .as_str()
            .filter(|choice| choices.contains(choice))
        {
            recipe.insert(field.into(), json!(choice));
        }
    }
    for field in ["blush", "glasses", "heavy", "lashes"] {
        if input[field] == true {
            recipe.insert(field.into(), json!(true));
        }
    }
    let mut hair = Map::new();
    let args = &input["hairargs"];
    if let Some(part @ ("L" | "R")) = args["part"].as_str() {
        hair.insert("part".into(), json!(part));
    }
    for (field, max) in [("recede", None), ("length", Some(31.0)), ("vol", Some(3.0))] {
        if let Some(n) = args[field].as_f64() {
            let value = max.map_or(n, |max| n.round().clamp(0.0, max));
            hair.insert(field.into(), json!(value));
        }
    }
    if !hair.is_empty() {
        recipe.insert("hairargs".into(), Value::Object(hair));
    }
    Some(Value::Object(recipe))
}

fn avatar_id(id: &str) -> bool {
    (4..=40).contains(&id.len())
        && id
            .bytes()
            .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit())
}

fn update_avatars(
    state: &AppState,
    update: impl FnOnce(&mut Vec<Value>) -> Result<Option<String>, &'static str>,
) -> Result<Value, String> {
    let mut store = state.config.lock().unwrap();
    let cfg = store.read();
    let mut avatars = cfg
        .extra
        .get("avatars")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();
    let saved_id = update(&mut avatars)?;
    let cfg = store
        .update(json!({ "avatars": avatars }))
        .map_err(|err| err.to_string())?;
    let mut response = json!(cfg);
    state.emit("config:changed", response.clone());
    if let Some(id) = saved_id {
        response["savedAvatarId"] = json!(id);
    }
    Ok(response)
}

async fn save_avatar(State(state): State<AppState>, Json(input): Json<AvatarInput>) -> Json<Value> {
    let Some(recipe) = avatar_recipe(&input.recipe) else {
        return Json(json!({ "error": "Invalid avatar recipe" }));
    };
    let name = input
        .name
        .unwrap_or_default()
        .split_whitespace()
        .collect::<Vec<_>>()
        .join(" ");
    let name: String = name.chars().take(24).collect();
    let name = if name.is_empty() {
        "Avatar"
    } else {
        name.trim_end()
    };
    Json(update_avatars(&state, |avatars| {
        let now = chrono::Utc::now().to_rfc3339();
        let id = if let Some(id) = input.id {
            let slot = avatars.iter_mut().find(|avatar| avatar_id(&id) && avatar["id"] == id).ok_or("Avatar not found")?;
            let created_at = slot["createdAt"].as_str().unwrap_or(&now);
            *slot = json!({ "id": id, "name": name, "recipe": recipe, "createdAt": created_at, "updatedAt": now });
            id
        } else {
            if avatars.len() >= AVATAR_LIMIT {
                return Err("The custom avatar limit has been reached");
            }
            let id = uuid::Uuid::new_v4().simple().to_string();
            avatars.push(json!({ "id": id, "name": name, "recipe": recipe, "createdAt": now, "updatedAt": now }));
            id
        };
        Ok(Some(id))
    }).unwrap_or_else(|error| json!({ "error": error })))
}

async fn delete_avatar(State(state): State<AppState>, Path(id): Path<String>) -> Json<Value> {
    if !avatar_id(&id) {
        return Json(json!({ "error": "Invalid avatar ID" }));
    }
    Json(
        update_avatars(&state, |avatars| {
            avatars.retain(|avatar| avatar["id"] != id);
            Ok(None)
        })
        .unwrap_or_else(|error| json!({ "error": error })),
    )
}

#[derive(Deserialize)]
struct LookInput {
    id: String,
    look: Value,
}

fn look_id(id: &str) -> bool {
    !id.is_empty()
        && id.len() <= 80
        && !id
            .split(':')
            .any(|part| part.is_empty() || !part.as_bytes()[0].is_ascii_alphanumeric())
        && id
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b':' | b'.' | b'_' | b'-'))
}

fn agent_look(look: &Value) -> Option<Map<String, Value>> {
    let mut fields = Map::new();
    for key in ["character", "accent"] {
        if let Some(value) = look.get(key) {
            let value = value.as_str().filter(|s| look_id(s))?;
            fields.insert(key.into(), json!(value));
        }
    }
    if let Some(themes) = look.get("appearanceByTheme") {
        let themes = themes.as_object()?;
        if themes.len() > THEME_LOOK_LIMIT {
            return None;
        }
        let mut looks = Map::new();
        for (id, look) in themes {
            if !look_id(id) {
                return None;
            }
            let body = look["bodyId"].as_str().filter(|s| look_id(s))?;
            let mut colors = Map::new();
            for part in ["skin", "shirt", "hair"] {
                if let Some(color) = look["colors"].get(part) {
                    let color = color.as_str()?;
                    let valid = color.is_empty()
                        || color.strip_prefix('#').is_some_and(|hex| {
                            (3..=8).contains(&hex.len())
                                && hex.bytes().all(|b| b.is_ascii_hexdigit())
                        });
                    if !valid {
                        return None;
                    }
                    colors.insert(part.into(), json!(color));
                }
            }
            let source = look["source"]
                .as_str()
                .filter(|s| matches!(*s, "preset" | "custom" | "captain-default"))
                .unwrap_or("custom");
            let mut normalized =
                json!({ "bodyId": body, "colors": colors, "source": source, "version": 1 });
            if let Some(preset) = look.get("presetId") {
                normalized["presetId"] = json!(preset.as_str().filter(|s| look_id(s))?);
            }
            looks.insert(id.clone(), normalized);
        }
        if !looks.is_empty() {
            fields.insert("appearanceByTheme".into(), Value::Object(looks));
        }
    }
    (!fields.is_empty()).then_some(fields)
}

fn apply_look(agent: &mut Map<String, Value>, fields: &Map<String, Value>) {
    for (key, value) in fields {
        if key == "appearanceByTheme" {
            let mut looks = value.as_object().cloned().unwrap_or_default();
            if let Some(existing) = agent.get(key).and_then(Value::as_object) {
                for (id, appearance) in existing {
                    if looks.len() == THEME_LOOK_LIMIT {
                        break;
                    }
                    looks
                        .entry(id.clone())
                        .or_insert_with(|| appearance.clone());
                }
            }
            agent.insert(key.clone(), Value::Object(looks));
        } else {
            agent.insert(key.clone(), value.clone());
        }
    }
}

async fn patch_look(State(state): State<AppState>, Json(req): Json<LookInput>) -> Json<Value> {
    let Some(fields) = agent_look(&req.look) else {
        return Json(json!({ "ok": false, "error": "invalid look" }));
    };
    let home = state.harness_home();
    let mut roster = state.roster.lock().unwrap();
    let mut hive = state.hive.lock().unwrap();
    hive.set_home(home.clone());
    if let Some(mut snapshot) = roster.read(home.as_deref())
        && let Some(agent) = snapshot
            .agents
            .iter_mut()
            .chain(&mut snapshot.archived)
            .chain(&mut snapshot.restorable)
            .find(|agent| agent["id"] == req.id)
            .and_then(Value::as_object_mut)
    {
        apply_look(agent, &fields);
        let result = roster.write(home.as_deref(), &snapshot);
        if !result.ok {
            return Json(json!(result));
        }
        if let Err(error) = hive.sync_roster(&snapshot.agents, &snapshot.archived) {
            tracing::warn!(%error, "could not mirror the saved agent look to the hive registry");
        }
        state.emit("roster:updated", json!({ "count": snapshot.entry_count() }));
        return Json(json!({ "ok": true }));
    }
    let result = hive.patch_agent(&req.id, |agent| apply_look(agent, &fields));
    Json(match result {
        Ok(true) => json!({ "ok": true }),
        Ok(false) => json!({ "ok": false, "error": "unknown agent" }),
        Err(error) => json!({ "ok": false, "error": error.to_string() }),
    })
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/avatars", post(save_avatar))
        .route("/api/v1/avatars/{id}", delete(delete_avatar))
        .route("/api/v1/hive/agent/look", post(patch_look))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn avatar_recipe_keeps_legacy_fields_and_validates_painter_keys() {
        let mut input = json!({
            "skin": "tan", "hair": "styleBuzz", "hairc": [30, 22.8, 10],
            "cloth": "hoodie", "c1": [45, 75, 125], "lashes": true,
            "eyes": "future-style", "c2": [999, 0, 0],
        });
        let recipe = avatar_recipe(&input).unwrap();
        assert_eq!(recipe["hairc"], json!([30, 23, 10]));
        assert_eq!(recipe["lashes"], true);
        assert!(recipe.get("eyes").is_none());
        assert!(recipe.get("c2").is_none());
        input["hair"] = json!("not-a-painter-key");
        assert!(avatar_recipe(&input).is_none());
    }
}
