//! The atomic tasks.json replacement commits both the card and its history head.
//! A failed replacement can leave an unreachable file, never a phantom event.
//! No prompt bodies, answers, file paths or provider output are copied here.
use md_core::{
    CoreError,
    repo_fs::{atomic_write_json, open_nofollow_read},
};
use serde_json::{Value, json};
use std::{
    fs,
    io::Read,
    path::{Path, PathBuf},
};

pub(crate) fn change(before: Option<&Value>, card: &Value) -> Option<Value> {
    let id = card["id"].as_str()?;
    let old = before.unwrap_or(&Value::Null);
    let mut changes = Vec::new();
    if before.is_none() {
        changes.push("created");
    }
    if card["assignmentReceipt"].is_string()
        && card["assignmentReceipt"] != old["assignmentReceipt"]
    {
        changes.push("assigned");
    } else if old["assignee"] != card["assignee"] && before.is_some() {
        changes.push("ownerChanged");
    }
    if card["awaitingDependencies"] == true && old["awaitingDependencies"] != true {
        changes.push("waiting");
    }
    if crate::dag::task_is_stopped(old) != crate::dag::task_is_stopped(card) {
        changes.push(if crate::dag::task_is_stopped(card) {
            "stopped"
        } else {
            "resumed"
        });
    }
    let questions = crate::dag::open_human_qa_count(card);
    let prior = crate::dag::open_human_qa_count(old);
    if questions != prior {
        changes.push(if questions > prior {
            "question"
        } else {
            "resolved"
        });
    }
    if card["projectPreference"] != old["projectPreference"] {
        changes.push("preference");
    }
    if card["approvedAt"] != old["approvedAt"] && !card["approvedAt"].is_null() {
        changes.push("approved");
    }
    if card["handoffRecovery"].is_object() && card["handoffRecovery"] != old["handoffRecovery"] {
        changes.push(if card["handoffRecovery"]["attempts"] == 3 {
            "escalated"
        } else {
            "retry"
        });
    }
    for (field, kind) in [("pendingHandoff", "inbox"), ("pendingReport", "reported")] {
        if old[field].is_string()
            && card[field].is_null()
            && old["assignmentReceipt"] == card["assignmentReceipt"]
            && old["status"] == card["status"]
        {
            changes.push(kind);
        }
    }
    if card["waitingForFiles"].is_string() && old["waitingForFiles"] != card["waitingForFiles"] {
        changes.push("missingFiles");
    }
    if old["integrationPending"] == true && card["integrationPending"] == false {
        changes.push("integrated");
    }
    if card["artifactVerification"] != old["artifactVerification"] {
        match card["artifactVerification"]["result"].as_str() {
            Some("verified") => changes.push("verified"),
            Some("waived") => changes.push("waived"),
            _ => (),
        }
    }
    if before.is_some() && old["status"] != card["status"] {
        changes.push(if card["status"] == "done" {
            "completed"
        } else {
            "status"
        });
    }
    let staffing = card["staffing"].is_object()
        && (card["staffing"] != old["staffing"]
            || changes.contains(&"assigned")
            || changes.contains(&"ownerChanged"));
    if staffing {
        changes.push("staffing");
    }
    if changes.is_empty() {
        return None;
    }
    let mut event = json!({"task":id,"at":md_core::time::now_ms(),"changes":changes,
        "owner":card["assignee"].as_str(),"status":card["status"].as_str(),
        "receipt":card["assignmentReceipt"].as_str(),"report":card["pendingReport"].as_str().or(old["pendingReport"].as_str())});
    if staffing {
        event["staffing"] = card["staffing"].clone();
    }
    Some(event)
}

fn directory(root: &Path) -> Result<PathBuf, CoreError> {
    let dir = root.join(".task-history");
    match fs::create_dir(&dir) {
        Ok(()) => (),
        Err(e) if e.kind() == std::io::ErrorKind::AlreadyExists => (),
        Err(e) => return Err(e.into()),
    }
    if !dir.symlink_metadata()?.is_dir() {
        return Err(CoreError::InvalidPath("Invalid history directory".into()));
    }
    Ok(dir)
}

pub(crate) fn record(
    root: &Path,
    ledger: &mut Value,
    event: Option<Value>,
) -> Result<(), CoreError> {
    let Some(mut event) = event else {
        return Ok(());
    };
    let Some(id) = event["task"].as_str().map(str::to_owned) else {
        return Ok(());
    };
    let name = uuid::Uuid::new_v4().simple().to_string();
    let head = &mut ledger["_history"];
    if head.is_null() {
        *head = json!({});
    }
    if !head.is_object() {
        return Err(CoreError::InvalidPath("Invalid task history index".into()));
    }
    event["previous"] = json!(head[&id].as_str());
    atomic_write_json(&directory(root)?.join(format!("{name}.json")), &event)?;
    head[id] = json!(name);
    Ok(())
}

/// Read only the current card's linked events. Never accept a file path from a client.
pub fn recent(root: &Path, id: &str) -> Result<Vec<Value>, CoreError> {
    let ledger: Value = serde_json::from_reader(
        open_nofollow_read(&root.join("tasks.json")).map_err(CoreError::InvalidPath)?,
    )?;
    let mut events = Vec::new();
    let Some(mut key) = ledger["_history"][id].as_str().map(str::to_owned) else {
        return Ok(events);
    };
    let dir = directory(root)?;
    for _ in 0..64 {
        if key.len() != 32 || !key.bytes().all(|c| c.is_ascii_hexdigit()) {
            return Err(CoreError::InvalidPath("Invalid task history link".into()));
        }
        let file =
            open_nofollow_read(&dir.join(format!("{key}.json"))).map_err(CoreError::InvalidPath)?;
        let mut event: Value = serde_json::from_reader(file.take(64 * 1024))?;
        if event["task"] != id {
            return Err(CoreError::InvalidPath("Task history mismatch".into()));
        }
        let previous = event.as_object_mut().and_then(|o| o.remove("previous"));
        events.push(event);
        let Some(Value::String(prev)) = previous else {
            break;
        };
        key = prev;
    }
    Ok(events)
}
