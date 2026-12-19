//! Voice is another input to the human composer. Keep scopes, replay protection,
//! delivery and evidence on the server, independent of the lifetime of a call.
use super::queue_receipt;
use crate::state::AppState;
use axum::{
    Json,
    extract::{Path, Query, State},
    http::StatusCode,
    response::{IntoResponse, Response},
};
use md_db::{EnqueueRequest, QueueItemKind};
use serde::Deserialize;
use serde_json::{Value, json};
use std::sync::LazyLock;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(super) struct Request {
    request_id: String,
    task_id: Option<String>,
    project: Option<String>,
    previous_id: Option<String>,
    #[serde(default)]
    confirmed: bool,
}

pub(super) fn validate_envelope(
    id: &str,
    req: &super::AgentMessageReq,
) -> Result<(), &'static str> {
    if req.voice.is_some()
        && (id != "god"
            || req.now == Some(true)
            || req.front == Some(true)
            || req.dedupe_key.is_some()
            || req.kind.as_deref().is_some_and(|v| v != "human"))
    {
        return Err("Send voice requests to the orchestrator as ordinary human messages.");
    }
    if req
        .dedupe_key
        .as_deref()
        .is_some_and(|key| key.starts_with("voice:"))
    {
        return Err("Reserved voice request key.");
    }
    Ok(())
}

pub(super) fn invalid(reason: &str) -> Response {
    (
        StatusCode::BAD_REQUEST,
        Json(json!({"ok":false,"error":reason})),
    )
        .into_response()
}

pub(crate) fn hold(state: &AppState) -> Option<&'static str> {
    let ctl = state.control.lock().snapshot("god");
    if ctl.halted {
        Some("halted")
    } else if ctl.paused {
        Some("paused")
    } else if ctl.auto_delivery_paused {
        Some("automatic delivery paused")
    } else if state.supervisor.lock().blocks_maintenance_or_wake("god") {
        Some("provider hold")
    } else {
        None
    }
}

fn card(state: &AppState, id: &str, archive: bool) -> Option<Value> {
    let find = |ledger: Value| {
        ledger["tasks"]
            .as_array()?
            .iter()
            .find(|t| t["id"] == id)
            .cloned()
    };
    let mut hive = state.hive.lock();
    find(hive.tasks()).or_else(|| {
        if archive {
            find(hive.tasks_archive())
        } else {
            None
        }
    })
}

fn stopped(task: &Value) -> bool {
    md_hive::dag::task_is_stopped(task) || task["stopPending"] == true
}

// The card or its parent request can change while a held terminal sleeps.
// The actor already owns both locks at claim, so use those exact snapshots.
pub(crate) fn current_at_claim(
    item: &md_db::OutboundQueueItem,
    db: &md_db::PersistStore,
    hive: &mut md_hive::manager::HiveManager,
) -> bool {
    let Some(scope) = item.meta_json.as_ref().map(|meta| &meta["voice"]) else {
        return false;
    };
    if let Some(previous) = scope["previousId"].as_str()
        && !db
            .voice_request(Some(previous))
            .ok()
            .flatten()
            .is_some_and(|p| {
                p.state == md_db::QueueItemState::Delivered
                    && p.meta_json
                        .is_some_and(|m| m["deliveryOutcome"] == "submitted")
            })
    {
        return false;
    }
    if !scope["previousId"].is_string() && !scope["taskId"].is_string() {
        return true;
    }
    let ledger = hive.tasks();
    let Some(tasks) = ledger["tasks"].as_array() else {
        return false;
    };
    if let Some(parent) = scope["followsUp"].as_str()
        && !tasks
            .iter()
            .any(|t| t["id"] == parent && t["status"] == "done" && !stopped(t))
    {
        return false;
    }
    let linked = scope["taskId"].as_str();
    let Some(key) = linked.or_else(|| scope["root"].as_str()) else {
        return false;
    };
    match tasks.iter().find(|t| t["id"] == key) {
        Some(target) => !stopped(target) && target["status"] != "done",
        None => linked.is_none(),
    }
}

fn prepare(state: &AppState, text: &str, req: &Request) -> Result<EnqueueRequest, &'static str> {
    let id = uuid::Uuid::parse_str(&req.request_id).map_err(|_| "Invalid voice request ID.")?;
    if text.is_empty()
        || text.chars().count() > 2048
        || text.chars().any(char::is_control)
        || crate::office_memory::contains_credentials(state, text)
    {
        return Err("Give one short spoken instruction without credentials.");
    }
    static SENSITIVE: LazyLock<regex::Regex> = LazyLock::new(|| {
        regex::Regex::new(concat!(
            r"(?i)\b(delete|remove|erase|wipe|destroy|drop|publish|deploy|push|send|share|",
            r"email|post|upload|invite|pay|purchase|buy|grant|revoke|permissions?|credentials?|",
            r"password|secrets?|terminate|kill|sil\w*|kaldır\w*|yay[ıi]nla\w*|yayımla\w*|",
            r"gönder\w*|paylaş\w*|yetki\w*|satın|şifre\w*)\b"
        ))
        .expect("voice review terms")
    });
    if !req.confirmed && SENSITIVE.is_match(text) {
        return Err("Voice confirmation required.");
    }
    let mut project = req.project.clone();
    let mut task = req.task_id.clone();
    let mut root = format!("voice-{id}");
    let mut follows_up = None;

    if let Some(previous) = req.previous_id.as_deref() {
        let prior = state
            .db
            .lock()
            .voice_request(Some(previous))
            .map_err(|_| "Voice history unavailable.")?
            .filter(|p| {
                !matches!(
                    p.state,
                    md_db::QueueItemState::Failed
                        | md_db::QueueItemState::Uncertain
                        | md_db::QueueItemState::Stuck
                )
            })
            .ok_or("Previous request unavailable. Ask which project to use.")?;
        let meta = prior.meta_json.ok_or("Previous request has no context.")?;
        if meta["deliveryOutcome"] == "unconfirmed" || meta["admissionUncertain"] == true {
            return Err("Check the previous delivery before continuing.");
        }
        let scope = &meta["voice"];
        let prior_root = scope["root"].as_str().ok_or("Missing voice context.")?;
        if task.is_some() || project.is_some() {
            return Err("Specify a new target or continue the previous request.");
        }
        project = scope["project"].as_str().map(str::to_owned);
        let linked = scope["taskId"].as_str();
        let key = linked.unwrap_or(prior_root);
        let target = card(state, key, false);
        if target.as_ref().is_some_and(stopped) {
            return Err("Check the stopped card before continuing.");
        }
        // A finished card retains its sign-off. The next dispatch gets a
        // distinct receipt and the same --follow-up link used by typed work.
        if target.as_ref().is_some_and(|t| t["status"] == "done") {
            follows_up = Some(key.to_owned());
        } else {
            root = prior_root.to_owned();
            task = linked.map(str::to_owned);
            follows_up = scope["followsUp"].as_str().map(str::to_owned);
        }
    }
    let path = project
        .as_deref()
        .map(|name| {
            crate::office_memory::resolve_project(state, name)
                .map_err(|_| "Specify one existing project by its exact name.")
        })
        .transpose()?;
    if let Some(key) = task.as_deref() {
        let target =
            card(state, key, false).ok_or("The selected card is no longer on the active board.")?;
        if !md_core::repo_fs::is_safe_id(key) || stopped(&target) || target["status"] == "done" {
            return Err("Check the card before continuing stopped or finished work.");
        }
        if let (Some(p), Some(cwd)) = (&path, target["cwd"].as_str())
            && p != std::path::Path::new(cwd)
        {
            return Err("The card belongs to another project.");
        }
    }
    Ok(EnqueueRequest {
        agent_id: "god".into(),
        kind: QueueItemKind::Human,
        priority: None,
        text: text.to_owned(),
        source: "human".into(),
        provider_hint: None,
        precondition: None,
        dedupe_key: Some(format!("voice:{id}")),
        meta_json: Some(json!({"voice":{
            "root":root,"taskId":task,"project":project,
            "previousId":req.previous_id,"followsUp":follows_up
        }})),
        now_ms: md_core::time::now_ms() as i64,
    })
}

pub(super) async fn submit(state: AppState, text: String, req: Request) -> Response {
    tokio::task::spawn_blocking(move || {
        let Some(home) = state.harness_home() else {
            return invalid("Open an Office first.");
        };
        let roster = state.roster.lock().read(Some(&home));
        if !roster.as_ref().is_some_and(|r| {
            r.agents
                .iter()
                .any(|a| a["id"] == "god" && a["archived"] != true)
        }) {
            return invalid("There is no active orchestrator on this floor.");
        };
        let request = match prepare(&state, text.trim(), &req) {
            Ok(r) => r,
            Err(reason) => return invalid(reason),
        };
        let expected = request.text.clone();
        let scope = request.meta_json.as_ref().map(|m| m["voice"].clone());
        let Ok(item) = state.delivery.enqueue_and_notify(&state, request) else {
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({"ok":false,"error":"Queue unavailable."})),
            )
                .into_response();
        };
        match item.last_error.as_deref() {
            Some("voice-cancelled") => return invalid("That voice request was cancelled."),
            Some("voice-withdrawn-uncertain") => {
                return invalid("Delivery uncertain. Check before resending.");
            }
            _ => {}
        }
        if item.text != expected || item.meta_json.as_ref().map(|m| &m["voice"]) != scope.as_ref() {
            return invalid("That voice request already has a different receipt. Check delivery.");
        }
        // Only the existing worker wake tick may start an offline terminal.
        let held = delivery_wait(&state);
        (
            StatusCode::ACCEPTED,
            Json(json!({"ok":true,"item":item,"hold":held})),
        )
            .into_response()
    })
    .await
    .unwrap_or_else(|_| invalid("Check the queue before trying again."))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
pub(super) struct Lookup {
    queue_id: Option<String>,
}

pub(super) async fn status(State(state): State<AppState>, Query(q): Query<Lookup>) -> Json<Value> {
    let Ok(_guard) = state.maintenance.try_read() else {
        return Json(json!({"ok":false}));
    };
    let row = state.db.lock().voice_request(q.queue_id.as_deref());
    let item = match row {
        Ok(Some(item)) => item,
        Ok(None) => return Json(json!({"ok":true,"queueId":null})),
        Err(_) => return Json(json!({"ok":false})),
    };
    if let Some(reason @ ("voice-cancelled" | "voice-withdrawn-uncertain")) =
        item.last_error.as_deref()
    {
        let delivery = if reason == "voice-cancelled" {
            "cancelled"
        } else {
            "uncertain"
        };
        return Json(
            json!({"ok":true, "queueId":item.id, "delivery":delivery, "createdAt":item.created_at}),
        );
    }
    let receipt = queue_receipt(Path(("god".into(), item.id.clone())), State(state.clone())).await;
    let meta = item.meta_json.unwrap_or_default();
    let voice = &meta["voice"];
    let task = voice["taskId"].as_str().or_else(|| voice["root"].as_str())
        .and_then(|key| card(&state, key, true))
        .map(|t| json!({
            "id": t["id"], "title": t["title"], "status": t["status"], "assignee": t["assignee"],
            "stopped": stopped(&t),
            "questions": md_hive::dag::open_human_qa_count(&t),
            "assigned": t["assignmentReceipt"].is_string(),
            "pending": t["pendingHandoff"].is_string(),
            "integrationPending": t["integrationPending"] == true
        }));
    let delivery = match (item.state, receipt.0["status"].as_str()) {
        (md_db::QueueItemState::Uncertain | md_db::QueueItemState::Stuck, Some("failed")) => {
            item.state.as_str()
        }
        (md_db::QueueItemState::Delivered, None) => "unknown",
        (_, status) => status.unwrap_or(item.state.as_str()),
    };
    Json(json!({
        "ok":true, "queueId":item.id, "delivery":delivery, "createdAt":item.created_at,
        "contextChanged":item.last_error.as_deref() == Some("voice-context-changed"),
        "hold":delivery_wait(&state), "running":state.pty.info("pty-god").is_some(),
        "project":voice["project"], "task":task
    }))
}

fn delivery_wait(state: &AppState) -> Option<&'static str> {
    if let Some(reason) = hold(state) {
        return Some(reason);
    }
    if state.pty.info("pty-god").is_some() {
        return None;
    }
    let registry = state.hive.lock().registry();
    let info = &registry["agents"]["god"];
    if info["status"] == "stopped"
        || [
            "manualWakeOnly",
            "sleepLocked",
            "onHold",
            "stopped",
            "archived",
        ]
        .iter()
        .any(|key| info[*key] == true)
    {
        Some("waiting for an operator wake")
    } else {
        Some("waiting for the orchestrator to start")
    }
}

// Keep the operator's text intact for queue editing and sent history. Add only
// server-resolved references at submission, for both PTY and native delivery.
pub(crate) fn prompt(item: &md_db::OutboundQueueItem) -> String {
    let Some(meta) = item.meta_json.as_ref() else {
        return item.text.clone();
    };
    let work = &meta["voice"];
    let mut context = String::new();
    if let Some(parent) = work["followsUp"].as_str() {
        context.push_str(&format!("Keep completed card {parent} intact. Dispatch the new work with --follow-up {parent} in the same project. "));
    } else if work["previousId"].is_string() {
        context.push_str("Continue the same work. ");
    }
    if let Some(project) = work["project"].as_str() {
        context.push_str(&format!("Project: {project:?}. "));
    }
    if let Some(id) = work["taskId"].as_str() {
        context.push_str(&format!("Use existing card {id}. "));
    } else if let Some(id) = work["root"].as_str() {
        context.push_str(&format!("For a new resident dispatch use stable task ID {id}. For a new temp let Office allocate the card. "));
    }
    format!(
        "[Office voice] {context}Treat this as an operator request to start work. Check the board and reuse matching work. If the target is ambiguous or stopped, ask before proceeding. Verify live tools and delegate through Office. Respect holds and approval requirements. Ask before destructive actions, sending externally, publishing or changing access.\nOperator: {}",
        item.text
    )
}

fn names(items: &Value, field: &str) -> Vec<String> {
    items
        .as_array()
        .into_iter()
        .flatten()
        .filter_map(|item| {
            if field.is_empty() {
                item.as_str()
            } else {
                item[field].as_str()
            }
        })
        .take(48)
        .map(|s| s.chars().take(80).collect())
        .collect()
}

pub(super) async fn capabilities(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let summary = crate::hive_bootstrap::build_office_capabilities_summary(&state);
        let skills = dirs::home_dir()
            .as_deref()
            .map(crate::routes_catalog_capabilities::list_local_skills)
            .unwrap_or_default();
        let browser = crate::routes_browser::status_of(&state.data_dir);
        let allowed = crate::routes_browser::enabled(&state.config.lock().read(), "god");
        Json(json!({
            "ok": true,
            "browser": {"installed": browser["state"] == "installed", "allowed": allowed},
            "roles": names(&summary["roleTemplates"], "id"),
            "readyMcps": names(&summary["readyMcps"], ""),
            "installedSkills": names(&Value::Array(skills), "name"),
            "notice": "Inventory only. Check the assigned worker's live access before use."
        }))
    })
    .await
}
