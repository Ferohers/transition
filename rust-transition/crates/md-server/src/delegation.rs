//! Read-only comparisons before dispatch. The task ledger is the only memory.
//! Never store prompts, answers or inferred operator preferences.
use super::*;
use std::collections::BTreeMap;

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub(super) struct Outcomes {
    completed: usize,
    verified: usize,
    waived: usize,
    approved: usize,
    failed: usize,
    blocked: usize,
    answered: usize,
    matching_capabilities: usize,
    approved_matches: usize,
    failed_matches: usize,
    prefer: usize,
    avoid: usize,
}

fn project(card: &Value) -> Option<&str> {
    card["integration"]["workspace"]
        .as_str()
        .filter(|workspace| {
            card["integration"]["repo"].as_str().is_some_and(|repo| {
                FsPath::new(repo).is_absolute() && FsPath::new(workspace).starts_with(repo)
            })
        })
        .or_else(|| card["cwd"].as_str())
        .filter(|s| FsPath::new(s).is_absolute())
}

pub(super) fn outcomes(
    state: &AppState,
    card: &Value,
    tasks: &[Value],
) -> BTreeMap<String, Outcomes> {
    let mut result = BTreeMap::<String, Outcomes>::new();
    let Some(cwd) = project(card) else {
        return result;
    };
    let unmerged = preserved_unmerged_keys(state);
    // The active ledger wins when a card is also present in the archive.
    let archive = state.hive.lock().tasks_archive();
    let mut seen = std::collections::HashSet::new();
    let required = md_hive::dag::extract_string_list(card, &["requiresCapabilities"]);
    for prior in tasks
        .iter()
        .chain(archive["tasks"].as_array().into_iter().flatten())
    {
        let Some(id) = prior["id"].as_str() else {
            continue;
        };
        if !seen.insert(id) {
            continue;
        }
        if prior["id"] == card["id"]
            || project(prior) != Some(cwd)
            || prior["integrationPending"] == true
            || ["assignee", "id"]
                .iter()
                .any(|key| prior[*key].as_str().is_some_and(|k| unmerged.contains(k)))
        {
            continue;
        }
        let Some(owner) = prior["assignee"].as_str().filter(|id| is_safe_id(id)) else {
            continue;
        };
        let Some(status @ ("done" | "blocked" | "failed")) = prior["status"].as_str() else {
            continue;
        };
        let stats = result.entry(owner.to_string()).or_default();
        if status == "blocked" {
            stats.blocked += 1;
            continue;
        }
        let skills = md_hive::dag::extract_string_list(prior, &["requiresCapabilities"]);
        let matches = !required.is_empty()
            && md_hive::dag::missing_dispatch_capabilities(card, None, &json!(skills)).is_empty();
        if status == "failed" {
            stats.failed += 1;
            stats.failed_matches += usize::from(matches);
            continue;
        }
        stats.completed += 1;
        stats.answered += prior["humanQA"]
            .as_array()
            .into_iter()
            .flatten()
            .filter(|q| q["a"].as_str().is_some_and(|a| !a.trim().is_empty()))
            .count();
        let approved = md_hive::dag::approval_is_current(prior, tasks, &unmerged)
            && !md_hive::dag::task_is_stopped(prior)
            && md_hive::dag::open_human_qa_count(prior) == 0;
        stats.approved += usize::from(approved);
        let proof = &prior["artifactVerification"];
        match proof["result"].as_str() {
            Some("verified") => stats.verified += 1,
            Some("waived") => stats.waived += 1,
            _ => (),
        }
        if !matches {
            continue;
        }
        stats.matching_capabilities += 1;
        if approved
            && proof["result"] == "verified"
            && proof["by"] == owner
            && proof["count"].as_u64().is_some_and(|n| n > 0)
            && prior["completedBy"] == owner
        {
            stats.approved_matches += 1;
        }
        match prior["projectPreference"].as_str() {
            Some("prefer") => stats.prefer += 1,
            Some("avoid") => stats.avoid += 1,
            _ => (),
        }
    }
    result
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(super) struct Query {
    cwd: PathBuf,
    #[serde(default)]
    requires_capabilities: Vec<String>,
    #[serde(default)]
    requires_mcp: Vec<String>,
}

pub(super) async fn candidates(
    State(state): State<AppState>,
    Json(query): Json<Query>,
) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || compare(&state, query))
        .await
        .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

fn unavailable(state: &AppState, id: &str, row: &Value, tasks: &[Value]) -> bool {
    let control = state.control.lock().snapshot(id);
    // Take separate snapshots. Do not hold a control lock while looking at
    // delivery state, the registry or pending reassignments.
    let launching = state.launching_agents.lock().contains(id);
    let held = state.supervisor.lock().blocks_maintenance_or_wake(id);
    let asking = state.hooks.proof.lock().ask_open(id);
    let stopped =
        state.breaker.lock().state_for(id).level == md_hive::breaker::BreakerLevel::Stopped;
    let quota = state
        .quota_paused_sessions
        .lock()
        .iter()
        .any(|(agent, _)| agent == id);
    ["stopped", "onHold", "manualWakeOnly", "sleepLocked"]
        .iter()
        .any(|k| row[*k] == true)
        || matches!(
            row["status"].as_str(),
            Some("stopped" | "working" | "crashed" | "blocked" | "paused" | "starting")
        )
        || control.paused
        || control.halted
        || control.auto_delivery_paused
        || launching
        || held
        || asking
        || stopped
        || quota
        || crate::resident_reassignment::holds_delivery(state, id)
        || md_hive::dag::agent_has_open_human_qa(id, tasks).is_some()
        || tasks.iter().any(|t| {
            t["assignee"] == id
                && (matches!(t["status"].as_str(), Some("doing" | "blocked"))
                    || t["stopPending"] == true
                    || t["pendingHandoff"].is_string()
                    || md_hive::dag::task_is_stopped(t))
        })
}

#[derive(Serialize)]
struct Match {
    id: String,
    evidence: Outcomes,
}

fn compare(state: &AppState, query: Query) -> Result<Json<Value>, ApiError> {
    let _guard = state
        .maintenance
        .try_read()
        .map_err(|_| ApiError::conflict("office_busy", "Workspace is changing."))?;
    if !query.cwd.is_absolute()
        || !query.cwd.is_dir()
        || query
            .requires_capabilities
            .iter()
            .chain(&query.requires_mcp)
            .any(|name| name.trim().is_empty())
    {
        return Err(ApiError::bad_request(
            "invalid_criteria",
            "Use an existing absolute project directory and nonempty requirements.",
        ));
    }
    let cwd = query
        .cwd
        .canonicalize()
        .map_err(|_| ApiError::bad_request("unknown_project", "Project unavailable."))?;
    state.sync_hive_home();
    let (registry, ledger) = {
        let mut hive = state.hive.lock();
        (hive.registry(), hive.tasks())
    };
    let tasks = ledger["tasks"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or_default();
    let criteria = json!({"cwd":cwd,"requiresCapabilities":query.requires_capabilities,"requiresMcp":query.requires_mcp});
    let mut history = outcomes(state, &criteria, tasks);
    let pending = state
        .db
        .lock()
        .pending_outbound_agents()
        .map_err(|error| ApiError::internal("queue_unavailable", error.to_string()))?;
    let mut matches = Vec::new();
    let mut excluded = BTreeMap::new();
    for (id, row) in registry["agents"].as_object().into_iter().flatten() {
        if !is_routable_agent(id)
            || id == "god"
            || row["isGod"] == true
            || row["archived"] == true
            || row["isTemp"] == true
            || id.starts_with("worker-")
            || id.starts_with("temp-")
        {
            continue;
        }
        let missing =
            md_hive::dag::missing_dispatch_capabilities(&criteria, None, &row["capabilities"]);
        let workspace = resident_workspace(state, id, Some(row));
        let reason = if !missing.is_empty() {
            "capability"
        } else if pending.contains(id) || unavailable(state, id, row, tasks) {
            "busy_or_held"
        } else if workspace.as_ref() != Some(&cwd) {
            "different_project"
        } else if !query.requires_mcp.is_empty()
            && md_hive::dag::evaluate_dispatch_preflight(
                &criteria,
                None,
                &[],
                &Default::default(),
                &dispatch_mcp_ids(state, id, &[]),
                None,
            ) != md_hive::dag::DispatchPreflight::Ready
        {
            "mcp"
        } else {
            matches.push(Match {
                id: id.clone(),
                evidence: history.remove(id).unwrap_or_default(),
            });
            continue;
        };
        excluded.insert(id, reason);
    }
    // Explicit negative feedback comes last. Within each preference group
    // compare reviewed matches, then failures. Stable ties keep ID order.
    matches.sort_by(|a, b| a.id.cmp(&b.id));
    matches.sort_by_key(|m| {
        let e = &m.evidence;
        (
            e.avoid > 0,
            std::cmp::Reverse(e.prefer),
            std::cmp::Reverse(e.approved_matches),
            e.failed_matches,
        )
    });
    Ok(Json(
        json!({"advisory":true,"candidates":matches,"excluded":excluded}),
    ))
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
enum Preference {
    Prefer,
    Avoid,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub(super) struct Feedback {
    receipt: String,
    completed_at: u64,
    preference: Option<Preference>,
    previous: Option<Preference>,
}

pub(super) fn feedback_view(card: &Value) -> Option<Value> {
    if card["status"] != "done"
        || card["assignee"]
            .as_str()
            .is_none_or(|id| !is_routable_agent(id))
        || card["integrationPending"] == true
        || project(card).is_none()
        || card["assignee"] == "god"
        || card["assignee"] != card["completedBy"]
        || !card["assignmentReceipt"].is_string()
        || !card["completedAt"].is_u64()
        || md_hive::dag::extract_string_list(card, &["requiresCapabilities"]).is_empty()
    {
        return None;
    }
    Some(
        json!({"receipt":card["assignmentReceipt"],"completedAt":card["completedAt"],"previous":card["projectPreference"]}),
    )
}

pub(super) async fn preference(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(req): Json<Feedback>,
) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || {
        let _guard = state
            .maintenance
            .try_read()
            .map_err(|_| ApiError::conflict("office_busy", "Workspace is changing."))?;
        state.sync_hive_home();
        let mut hive = state.hive.lock();
        let ledger = hive.tasks();
        let stale = || {
            ApiError::conflict(
                "stale_feedback",
                "Refresh the task before changing your preference.",
            )
        };
        let card = ledger["tasks"]
            .as_array()
            .into_iter()
            .flatten()
            .find(|t| t["id"] == id)
            .ok_or_else(stale)?;
        let expected =
            json!({"receipt":req.receipt,"completedAt":req.completed_at,"previous":req.previous});
        if feedback_view(card).as_ref() != Some(&expected) {
            return Err(stale());
        }
        let patch = Map::from_iter([("projectPreference".into(), json!(req.preference))]);
        if !hive.patch_task_if_current(&id, Some(card), &patch)? {
            return Err(stale());
        }
        drop(hive);
        crate::routes_hive::emit_tasks_changed(&state);
        Ok(Json(json!({"ok":true})))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}
