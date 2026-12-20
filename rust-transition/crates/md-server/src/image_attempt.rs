//! The bundled AGY exporter reserves a requested image before spending quota.
//! The task ledger is shared by concurrent turns and survives provider restarts.
use super::*;
use std::collections::BTreeMap;

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
enum Action {
    Start,
    Retryable,
    Publish,
}

#[derive(Deserialize)]
struct Request {
    output: String,
    action: Action,
    #[serde(default)]
    attempt: String,
}

#[derive(Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
enum Phase {
    Started,
    Retryable,
    Publishing,
}

#[derive(Serialize, Deserialize)]
struct Attempt {
    id: String,
    phase: Phase,
    number: u8,
}

pub(crate) fn handle(state: &AppState, agent: &str, payload: Value) -> Value {
    let Ok(req) = serde_json::from_value(payload) else {
        return json!({"ok":false,"error":"Invalid image request."});
    };
    match transition(state, agent, req) {
        Ok(id) => json!({"ok":true,"attempt":id}),
        Err(reason) => json!({"ok":false,"error":reason}),
    }
}

fn transition(state: &AppState, agent: &str, req: Request) -> Result<String, &'static str> {
    const STALE: &str = "No matching active assignment. Read md-hive status and check the expected output with God.";
    const BUSY: &str = "This image was already requested. Check the existing result and report any issue. Do not generate it again.";
    const STORE: &str = "Cannot verify the image attempt. Check the card before retrying.";
    let control = state.control.lock().snapshot(agent);
    if control.halted || control.paused {
        return Err("Image generation is on hold.");
    }
    let project = state.hooks.agent_project(agent).ok_or(STALE)?;
    let root = project.to_str().ok_or(STALE)?;
    let path = md_core::repo_fs::safe_resolve(root, &req.output).ok_or(STALE)?;
    if !deliverables::is_image(&path)
        || path != FsPath::new(&req.output)
        || path.try_exists().map_err(|_| STORE)?
    {
        return Err(
            "Use a fresh image path inside the assigned project. Never replace an existing deliverable.",
        );
    }
    let relative = path
        .strip_prefix(&project)
        .ok()
        .and_then(FsPath::to_str)
        .ok_or(STALE)?;
    let mut hive = state.hive.lock();
    let (ledger, available) = hive.monitored_tasks();
    if !available {
        return Err(STORE);
    }
    let mut current = None;
    let mut managed = false;
    for card in ledger["tasks"].as_array().ok_or(STORE)? {
        let Some(cwd) = card["cwd"].as_str() else {
            continue;
        };
        if FsPath::new(cwd) != project
            && !FsPath::new(cwd)
                .canonicalize()
                .is_ok_and(|dir| dir == project)
        {
            continue;
        }
        let images = md_hive::dag::extract_string_list(card, &["expectedArtifacts", "artifacts"]);
        let mut declared = images
            .iter()
            .filter(|raw| deliverables::is_image(FsPath::new(raw)));
        let specified = declared.clone().next().is_some();
        let matches =
            declared.any(|raw| md_core::repo_fs::safe_resolve(root, raw).as_ref() == Some(&path));
        let assigned = card["assignee"] == agent;
        let owns = assigned && card["status"] == "doing";
        if !owns && (matches || card["imageAttempts"].get(relative).is_some()) {
            return Err(STALE);
        }
        managed |= owns
            || (assigned && (card["status"] == "blocked" || md_hive::dag::task_is_stopped(card)));
        if !owns || (specified && !matches) {
            continue;
        }
        if md_hive::dag::task_is_stopped(card)
            || md_hive::dag::open_human_qa_count(card) > 0
            || current.is_some()
        {
            return Err(STALE);
        }
        current = Some(card);
    }
    // Standalone, untracked project work has no assignment receipt. The
    // exporter still enforces exclusive creation of a fresh file.
    if !managed && (matches!(req.action, Action::Start) || req.attempt == "standalone") {
        return Ok("standalone".to_owned());
    }
    let card = current.ok_or(STALE)?;
    let task = card["id"].as_str().ok_or(STALE)?;
    let mut attempts: BTreeMap<String, Attempt> = if card["imageAttempts"].is_null() {
        BTreeMap::new()
    } else {
        serde_json::from_value(card["imageAttempts"].clone()).map_err(|_| STORE)?
    };
    let id = match req.action {
        Action::Start => {
            let number = match attempts.get(relative) {
                None => 1,
                Some(prior) if prior.phase == Phase::Retryable && prior.number == 1 => 2,
                _ => return Err(BUSY),
            };
            let id = uuid::Uuid::new_v4().to_string();
            attempts.insert(
                relative.into(),
                Attempt {
                    id: id.clone(),
                    phase: Phase::Started,
                    number,
                },
            );
            id
        }
        action => {
            let existing = attempts
                .get_mut(relative)
                .filter(|a| a.id == req.attempt && a.phase == Phase::Started)
                .ok_or(STALE)?;
            existing.phase = match action {
                Action::Publish => Phase::Publishing,
                Action::Retryable if existing.number == 1 => Phase::Retryable,
                _ => return Err(BUSY),
            };
            req.attempt
        }
    };
    let patch = Map::from_iter([("imageAttempts".into(), json!(attempts))]);
    if !hive
        .patch_task_if_current(task, Some(card), &patch)
        .map_err(|_| STORE)?
    {
        return Err(STALE);
    }
    Ok(id)
}
