use super::*;

/// A second work request for a managed assignment can be queued in a busy
/// provider and run after completion. Match IDs, never a substring of another ID.
pub(crate) fn extra_brief<'a>(message: &Value, tasks: &'a [Value], agent: &str) -> Option<&'a str> {
    if message["from"] != "god" || message["act"] != "request" || matches!(agent, "god" | "human") {
        return None;
    }
    let work = message["work"].as_str().unwrap_or_default().trim();
    let mut mentioned = std::collections::HashSet::new();
    for text in [message["subject"].as_str(), message["body"].as_str()].into_iter().flatten() {
        let mut previous = "";
        for token in text
            .split(|c: char| !c.is_alphanumeric() && c != '-' && c != '_')
            .filter(|s| !s.is_empty())
        {
            if token.contains(['-', '_'])
                || previous.eq_ignore_ascii_case("task")
                || previous.eq_ignore_ascii_case("card")
            {
                mentioned.insert(token);
            }
            previous = token;
        }
    }
    tasks.iter().find_map(|card| {
        let id = card["id"].as_str().filter(|id| !id.is_empty())?;
        if card["assignee"] != agent
            && !card["assignmentOwners"]
                .as_array()
                .is_some_and(|owners| owners.iter().any(|owner| owner == agent))
        {
            return None;
        }
        (work == id || mentioned.contains(id)).then_some(id)
    })
}

pub(crate) fn brief_rejection(task: &str) -> String {
    format!(
        "Office already owns delivery of {task}. No second request was sent. Check status and review the result. For a confirmed change, use a new --follow-up {task} after completion."
    )
}

pub(crate) fn check_brief_tool(state: &AppState, agent: &str, payload: &Value) -> Option<String> {
    if agent != "god"
        || payload["tool_name"] != "hive_send"
        || payload["tool_input"]["act"] != "request"
    {
        return None;
    }
    let mut message = payload["tool_input"].clone();
    message["from"] = json!(agent);
    let ledger = state.hive.lock().tasks();
    extra_brief(
        &message,
        ledger["tasks"].as_array()?,
        message["to"].as_str()?,
    )
    .map(brief_rejection)
}

/// File raw outbox copies for audit and tell the sender. The agent must never
/// receive a second executable turn for the same assignment.
pub(crate) fn filter_outbox_requests(
    hive: &mut md_hive::manager::HiveManager,
    routed: &mut [Value],
) {
    let mut ledger = None;
    for msg in routed {
        if msg["from"] != "god" || msg["act"] != "request" {
            continue;
        }
        let tasks = ledger.get_or_insert_with(|| hive.tasks());
        let Some(to) = msg["to"].as_str() else {
            continue;
        };
        let Some(id) = extra_brief(
            msg,
            tasks["tasks"]
                .as_array()
                .map(Vec::as_slice)
                .unwrap_or_default(),
            to,
        ) else {
            continue;
        };
        if let Some(mail) = msg["id"].as_str() {
            hive.file_inbox_messages(to, &[mail.to_string()]);
        }
        *msg = hive
            .send_message(
                json!({"to":"god","act":"inform","subject":"Assignment already sent",
            "work":id,"body":brief_rejection(id)}),
                "office",
            )
            .unwrap_or_else(|error| {
                tracing::warn!(%error, task = id, "Could not notify God about a duplicate brief");
                Value::Null
            });
    }
}

pub(super) fn deliver_handoff(state: &AppState, card: &Value) -> Result<(), ApiError> {
    let (Some(id), Some(receipt), Some(to)) = (
        card["id"].as_str(),
        card["pendingHandoff"].as_str(),
        card["assignee"].as_str(),
    ) else {
        return Ok(());
    };
    let title = card["title"].as_str().unwrap_or(id);
    let deps = md_hive::dag::dependency_ids(card);
    let artifacts = md_hive::dag::extract_string_list(card, &["expectedArtifacts"]);
    let description = card["description"].as_str().unwrap_or(title);
    let mut body = card["cwd"].as_str().map_or_else(
        || description.to_owned(),
        |cwd| format!("{}\n{description}", workspace_write_guidance(cwd)),
    );
    body.push_str(&crate::hive_commands_md::image_guidance(card));
    if let Some(parent) = card["followsUp"].as_str() {
        body.push_str(&format!("\nThis follow-up has its own task ID. Keep the completion and QA record on {parent}. Report changes and verification on {id}."));
    }
    if !deps.is_empty() {
        body.push_str(&format!(
            "\nRead completed reports on cards: {}",
            deps.join(", ")
        ));
    }
    if !artifacts.is_empty() {
        body.push_str(&format!("\nExpected artifacts: {}", artifacts.join(", ")));
    }
    if let Some(home) = state.harness_home() {
        let files = md_hive::dag::extract_string_list(card, &["brandKitWrites"]);
        body.push_str(&brand_kit_write_guidance(&home.join("hive"), &files));
    }
    let flag = if card.get("receiptRequired").is_some()
        && receipt
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-')
    {
        format!(" --receipt {receipt}")
    } else {
        String::new()
    };
    body.push_str(&format!(
        "\nWhen finished, run `md-hive complete --task {id} --summary \"...\"{flag}`."
    ));
    body.push_str(" Include each deliverable file with a separate --artifact flag.");
    publish_card_receipt(
        state,
        card,
        "pendingHandoff",
        "office",
        json!({"id":receipt,"to":to,"act":"request","work":id,"subject":format!("[{id}] {title}"),"body":body}),
    )
}

fn publish_card_receipt(
    state: &AppState,
    card: &Value,
    field: &str,
    from: &str,
    message: Value,
) -> Result<(), ApiError> {
    let Some(id) = card["id"].as_str() else {
        return Ok(());
    };
    let (saved, delivered) = {
        let mut hive = state.hive.lock();
        if !hive.tasks()["tasks"]
            .as_array()
            .is_some_and(|tasks| tasks.contains(card))
        {
            return Ok(());
        }
        let delivery = hive.save_message(message, from)?;
        let mut patch = Map::from_iter([(field.into(), Value::Null)]);
        if card["handoffRecovery"].is_object() {
            patch.insert("handoffRecovery".into(), Value::Null);
        }
        hive.patch_task(id, &patch)?;
        delivery
    };
    if delivered {
        crate::routes_hive::publish_saved_message(state, &saved, from);
    }
    if card["handoffRecovery"].is_object() {
        crate::routes_hive::emit_tasks_changed(state);
    }
    Ok(())
}

pub(crate) fn reconcile_handoffs(
    state: &AppState,
    completed: Option<&str>,
) -> Result<Vec<String>, ApiError> {
    let ledger = if completed.is_some() {
        std::sync::Arc::new(state.hive.lock().tasks())
    } else {
        state.hive.lock().task_snapshot()
    };
    let Some(tasks) = ledger["tasks"].as_array() else {
        return Ok(Vec::new());
    };
    let mut dispatched = Vec::new();
    let mut integration_changed = false;
    // Build once, lazily. A prerequisite still in progress cannot release
    // its dependents. Only the fresh under-lock preflight can admit work.
    let mut complete_ids = None;
    for task in tasks {
        if task["status"] != "todo"
            && !task["pendingReport"].is_string()
            && !task["pendingHandoff"].is_string()
            && task["integrationPending"] != true
        {
            continue;
        }
        if task["status"] == "todo" && task["integrationPending"] != true {
            if task["awaitingDependencies"] != true && completed.is_none() {
                continue;
            }
            let deps = md_hive::dag::dependency_ids(task);
            if deps.is_empty() || completed.is_some_and(|id| !deps.iter().any(|d| d == id)) {
                continue;
            }
            let ready = complete_ids.get_or_insert_with(|| {
                tasks
                    .iter()
                    .filter(|t| t["status"] == "done" && t["integrationPending"] != true)
                    .filter_map(|t| t["id"].as_str())
                    .collect::<std::collections::HashSet<_>>()
            });
            if deps.iter().any(|id| !ready.contains(id.as_str())) {
                continue;
            }
        }
        let recovery = &task["handoffRecovery"];
        let pending = task["pendingReport"]
            .as_str()
            .or_else(|| task["pendingHandoff"].as_str());
        if pending.is_some()
            && pending == recovery["receipt"].as_str()
            && (recovery["attempts"].as_u64().unwrap_or(0) >= REVIEW_ATTEMPTS
                || recovery["nextAt"].as_u64().unwrap_or(0) > now_ms())
        {
            continue;
        }
        if let Err(error) = reconcile_card(
            state,
            task,
            tasks,
            completed,
            &mut dispatched,
            &mut integration_changed,
        ) {
            tracing::warn!(task_id=?task["id"], ?error, "Office could not reconcile card");
            if let Some(receipt) = pending {
                record_failure(state, task, receipt);
            }
        }
    }
    if integration_changed || !dispatched.is_empty() {
        crate::routes_hive::emit_tasks_changed(state);
    }
    Ok(dispatched)
}

fn reconcile_card(
    state: &AppState,
    task: &Value,
    tasks: &[Value],
    completed: Option<&str>,
    dispatched: &mut Vec<String>,
    integration_changed: &mut bool,
) -> Result<(), ApiError> {
    if task["status"] == "done"
        && let (Some(receipt), Some(id), Some(author)) = (
            task["pendingReport"].as_str(),
            task["id"].as_str(),
            task["completedBy"].as_str(),
        )
    {
        let summary = task["summary"].as_str().unwrap_or("Task complete.");
        let artifacts = md_hive::dag::extract_string_list(task, &["artifacts"]);
        let mut body = summary.to_owned();
        if !artifacts.is_empty() {
            body.push_str(&format!("\nArtifacts: {}", artifacts.join(", ")));
        }
        publish_card_receipt(
            state,
            task,
            "pendingReport",
            author,
            json!({"id":receipt,
                "to":"god","act":"done","work":id,"subject":format!("[done] {id}"),"body":body}),
        )?;
    }
    if task["integrationPending"] == true && completed.is_none() {
        let proof = &task["integration"];
        if let (Some(id), Some(repo), Some(base), Some(commit)) = (
            task["id"].as_str(),
            proof["repo"].as_str(),
            proof["base"].as_str(),
            proof["commit"].as_str(),
        ) && md_git::contains_commit_sync(FsPath::new(repo), base, commit)
        {
            let mut integrated = task.clone();
            integrated["integrationPending"] = false.into();
            let home = state.harness_home();
            if invalid_task_artifacts(home.as_deref(), &integrated).is_empty() {
                *integration_changed |= state.hive.lock().patch_task_if_current(
                    id,
                    Some(task),
                    &Map::from_iter([("integrationPending".into(), false.into())]),
                )?;
            }
        }
    }
    if task["status"] == "doing" && task["pendingHandoff"].is_string() {
        if !blocked(state, task) {
            deliver_handoff(state, task)?;
        }
        return Ok(());
    }
    if task["status"] != "todo"
        || md_hive::dag::task_is_stopped(task)
        || task["stopPending"] == true
    {
        return Ok(());
    }
    let deps = md_hive::dag::dependency_ids(task);
    let needs_check = completed.map_or(task["awaitingDependencies"] == true, |id| {
        deps.iter().any(|dep| dep == id)
    });
    if deps.is_empty() || !needs_check {
        return Ok(());
    }
    let (Some(id), Some(to)) = (
        task["id"].as_str(),
        task["assignee"].as_str().filter(|a| is_routable_agent(a)),
    ) else {
        return Ok(());
    };
    if md_hive::dag::open_human_qa_count(task) > 0
        || !delegation::can_release(state, task, to, tasks)?
    {
        return Ok(());
    }
    if check_dispatch_capabilities(state, task, to).is_err() {
        return Ok(());
    }
    if let Some(missing) = super::task_activity::missing_dependency(state, task, tasks) {
        if task["waitingForFiles"] != missing
            && state.hive.lock().patch_task_if_current(
                id,
                Some(task),
                &Map::from_iter([("waitingForFiles".into(), json!(missing))]),
            )?
        {
            *integration_changed = true;
        }
        return Ok(());
    }
    let mcps = dispatch_mcp_ids(state, to, &[]);
    let unmerged = preserved_unmerged_keys(state);
    let mut claimed = task.clone();
    claimed["status"] = json!("doing");
    claimed["awaitingDependencies"] = json!(false);
    claimed["pendingHandoff"] = new_handoff();
    bind_assignment(&mut claimed, Some(task));
    {
        let mut hive = state.hive.lock();
        let current = hive.tasks();
        let Some(rows) = current["tasks"].as_array() else {
            return Ok(());
        };
        if super::task_activity::inputs_changed(&deps, tasks, rows) {
            return Ok(());
        }
        if delegation::owner_occupied(rows, to, Some(id)) {
            return Ok(());
        }
        if md_hive::dag::evaluate_dispatch_preflight(task, Some(task), rows, &unmerged, &mcps, None)
            != md_hive::dag::DispatchPreflight::Ready
        {
            return Ok(());
        }
        if !hive.patch_task_if_current(
            id,
            Some(task),
            claimed
                .as_object()
                .ok_or_else(|| ApiError::bad_request("invalid_card", "Invalid task card"))?,
        )? {
            return Ok(());
        }
    }
    deliver_handoff(state, &claimed)?;
    dispatched.push(id.to_string());
    Ok(())
}

// A worker can have two turns for the same card in its transcript. Keep the
// owner set through deferred dispatches so an A -> B -> A cycle is fenced too.
pub(super) fn bind_assignment(card: &mut Value, old: Option<&Value>) {
    let mut owners = md_hive::dag::extract_string_list(card, &["assignmentOwners"]);
    if let Some(prev) = old
        && prev["assignmentReceipt"].is_string()
        && let Some(owner) = prev["assignee"].as_str()
        && !owners.iter().any(|x| x == owner)
    {
        owners.push(owner.to_owned());
    }
    card["receiptRequired"] = json!(owners.iter().any(|x| card["assignee"] == x.as_str()));
    card["assignmentOwners"] = json!(owners);
    card["assignmentReceipt"] = card["pendingHandoff"].clone();
    if card.get("imageAttempts").is_some() {
        card["imageAttempts"] = Value::Null;
    }
    card["handoffRecovery"] = Value::Null;
    card["waitingForFiles"] = Value::Null;
}

pub(crate) fn check_managed_fields(
    fields: &Map<String, Value>,
    old: Option<&Value>,
) -> Result<(), ApiError> {
    for field in [
        "assignmentReceipt",
        "receiptRequired",
        "assignmentOwners",
        "imageAttempts",
        "staffing",
        "pendingHandoff",
        "pendingReport",
        "handoffRecovery",
        "artifactVerification",
        "projectPreference",
        "waitingForFiles",
        "approvedAt",
        "approvalAfter",
    ] {
        if let Some(value) = fields.get(field)
            && old.and_then(|c| c.get(field)) != Some(value)
        {
            return Err(ApiError::bad_request(
                "managed_field",
                "Office manages assignment and verification records.",
            ));
        }
    }
    if let Some(task) = old
        && task["assignmentReceipt"].is_string()
        && fields
            .get("assignee")
            .is_some_and(|v| v != &task["assignee"])
    {
        return Err(ApiError::conflict(
            "dispatch_required",
            "Change the owner through dispatch.",
        ));
    }
    Ok(())
}

pub(super) const REVIEW_ATTEMPTS: u64 = 3;

fn record_failure(state: &AppState, task: &Value, receipt: &str) {
    let Some(id) = task["id"].as_str() else {
        return;
    };
    let attempts = if task["handoffRecovery"]["receipt"] == receipt {
        task["handoffRecovery"]["attempts"]
            .as_u64()
            .unwrap_or(0)
            .min(REVIEW_ATTEMPTS - 1)
            + 1
    } else {
        1
    };
    let next = match attempts {
        1 => Some(now_ms() + 3000),
        2 => Some(now_ms() + 15000),
        _ => None,
    };
    let patch = Map::from_iter([(
        "handoffRecovery".into(),
        json!({"receipt":receipt,"attempts":attempts,"nextAt":next}),
    )]);
    if !matches!(
        state
            .hive
            .lock()
            .patch_task_if_current(id, Some(task), &patch),
        Ok(true)
    ) {
        return;
    }
    crate::routes_hive::emit_tasks_changed(state);
    if attempts == REVIEW_ATTEMPTS {
        let to = if task["pendingReport"].is_string() || task["assignee"] == "god" {
            "human"
        } else {
            "god"
        };
        let mut alert = json!({"id":format!("recovery-{receipt}"),"act":"inform","to":to,"work":id,
            "subject":format!("Office delivery blocked for {id}"),
            "body":"Three attempts failed. Check the inbox and storage, then retry this handoff. The original card and receipt are preserved."});
        if crate::routes_hive::send_hive_message(state, alert.clone(), "office").is_err()
            && to != "human"
        {
            alert["to"] = json!("human");
            let _ = crate::routes_hive::send_hive_message(state, alert, "office");
        }
    }
}

#[derive(Deserialize)]
pub(super) struct Retry {
    receipt: String,
}

pub(super) async fn retry(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(req): Json<Retry>,
) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || retry_pending(&state, &id, &req.receipt))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

pub(super) fn retry_pending(
    state: &AppState,
    id: &str,
    receipt: &str,
) -> Result<Json<Value>, ApiError> {
    let _guard = state
        .maintenance
        .try_read()
        .map_err(|_| ApiError::conflict("office_busy", "Office workspace is changing."))?;
    state.sync_hive_home();
    let ledger = state.hive.lock().tasks();
    let cards = ledger["tasks"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or_default();
    let mut card = cards
        .iter()
        .find(|t| {
            t["id"] == id
                && t["handoffRecovery"]["receipt"] == receipt
                && ((t["pendingReport"] == receipt && t["status"] == "done")
                    || (t["pendingHandoff"] == receipt && t["status"] == "doing"))
        })
        .cloned()
        .ok_or_else(|| {
            ApiError::conflict("assignment_changed", "Check the latest pending receipt.")
        })?;
    if blocked(state, &card) {
        return Err(ApiError::conflict(
            "task_inactive",
            "Resolve the hold before retrying.",
        ));
    }
    let patch = Map::from_iter([("handoffRecovery".into(), Value::Null)]);
    if !state
        .hive
        .lock()
        .patch_task_if_current(id, Some(&card), &patch)?
    {
        return Err(ApiError::conflict(
            "assignment_changed",
            "Check the latest pending receipt.",
        ));
    }
    card["handoffRecovery"] = Value::Null;
    if let Err(error) = reconcile_card(state, &card, cards, Some(id), &mut Vec::new(), &mut false) {
        record_failure(state, &card, receipt);
        return Err(error);
    }
    let ledger = state.hive.lock().tasks();
    let acknowledged = ledger["tasks"].as_array().into_iter().flatten().any(|row| {
        row["id"] == id
            && row["assignmentReceipt"] == card["assignmentReceipt"]
            && row["pendingHandoff"] != receipt
            && row["pendingReport"] != receipt
    });
    if !acknowledged {
        return Err(ApiError::conflict(
            "assignment_changed",
            "Refresh the card to check delivery.",
        ));
    }
    crate::routes_hive::emit_tasks_changed(state);
    Ok(Json(json!({"ok":true})))
}

fn blocked(state: &AppState, card: &Value) -> bool {
    if card["pendingReport"].is_string() {
        return false;
    }
    md_hive::dag::task_is_stopped(card)
        || card["stopPending"] == true
        || md_hive::dag::open_human_qa_count(card) > 0
        || card["assignee"]
            .as_str()
            .is_some_and(|to| crate::resident_reassignment::holds_delivery(state, to))
}
