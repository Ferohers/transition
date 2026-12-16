use super::*;

pub(super) async fn timeline(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || read(&state, &id))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

pub(super) fn read(state: &AppState, id: &str) -> Result<Json<Value>, ApiError> {
    let _guard = state
        .maintenance
        .try_read()
        .map_err(|_| ApiError::conflict("office_busy", "Office workspace is changing."))?;
    state.sync_hive_home();
    let (root, ledger) = {
        let mut hive = state.hive.lock();
        (
            hive.root()
                .ok_or_else(|| ApiError::bad_request("no_office", "No Office workspace"))?,
            hive.tasks(),
        )
    };
    let tasks = ledger["tasks"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or_default();
    let card = tasks
        .iter()
        .find(|c| c["id"] == id)
        .ok_or_else(|| ApiError::bad_request("unknown_task", "Task unavailable"))?;
    let events = md_hive::task_history::recent(&root, id)
        .map_err(|e| ApiError::internal("history_unavailable", e.to_string()))?;
    let mut deliveries = Map::new();
    for event in events.iter().chain(std::iter::once(card)) {
        for (agent, key) in [
            (event["owner"].as_str(), "receipt"),
            (Some("god"), "report"),
            (event["assignee"].as_str(), "assignmentReceipt"),
        ] {
            if let (Some(agent), Some(receipt)) = (agent, event[key].as_str())
                && !deliveries.contains_key(receipt)
            {
                let status = state
                    .db
                    .lock()
                    .receipt_status(agent, receipt)
                    .map_err(|e| ApiError::internal("delivery_status", e.to_string()))?;
                deliveries.insert(receipt.to_owned(), json!(status));
            }
        }
    }
    Ok(Json(
        json!({"events":events,"projectOutcomes":delegation::outcomes(state,card,tasks),
            "feedback":delegation::feedback_view(card),"waitingForFiles":card["waitingForFiles"],"delivery":deliveries,"recovery":card["handoffRecovery"],"verification":card["artifactVerification"]}),
    ))
}

pub(super) fn missing_dependency(
    state: &AppState,
    task: &Value,
    tasks: &[Value],
) -> Option<String> {
    let deps = md_hive::dag::dependency_ids(task);
    if deps.is_empty() {
        return None;
    }
    let home = state.harness_home();
    tasks
        .iter()
        .find(|row| {
            row["status"] == "done"
                && row["integrationPending"] != true
                // A correction can replace the previous export. The original
                // sign-off is historical unless an explicit approval is required.
                && (task["followsUp"] != row["id"] || md_hive::dag::has_approval_gate(task))
                && deps.iter().any(|d| row["id"] == d.as_str())
                && !invalid_task_artifacts(home.as_deref(), row).is_empty()
        })
        .and_then(|row| row["id"].as_str())
        .map(str::to_owned)
}

/// Compare the inputs to the filesystem check. Saving a report to God's inbox
/// clears pendingReport, which is independent of file identity and validity.
pub(super) fn inputs_changed(deps: &[String], before: &[Value], after: &[Value]) -> bool {
    deps.iter().any(|id| {
        let find = |row: &&Value| row["id"] == id.as_str();
        let (Some(a), Some(b)) = (before.iter().find(find), after.iter().find(find)) else {
            return true;
        };
        [
            "cwd",
            "expectedArtifacts",
            "artifacts",
            "integration",
            "integrationPending",
            "assignmentReceipt",
            "completedAt",
        ]
        .iter()
        .any(|k| a[*k] != b[*k])
    })
}
