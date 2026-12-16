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

// Also called under the ledger lock at the commit point. Never acquire
// another lock here, and never use an older snapshot for the final check.
pub(super) fn owner_occupied(tasks: &[Value], id: &str, current: Option<&str>) -> bool {
    md_hive::dag::agent_has_open_human_qa(id, tasks).is_some()
        || tasks.iter().any(|t| {
            t["assignee"] == id
                && t["id"].as_str() != current
                && (matches!(t["status"].as_str(), Some("doing" | "blocked"))
                    || t["stopPending"] == true
                    || t["pendingHandoff"].is_string()
                    || md_hive::dag::task_is_stopped(t))
        })
}

fn unavailable(
    state: &AppState,
    id: &str,
    row: &Value,
    tasks: &[Value],
    current: Option<&str>,
    moving: bool,
    continuing: bool,
) -> bool {
    let control = state.control.lock().snapshot(id);
    // Take separate snapshots. Do not hold a control lock while looking at
    // delivery state, the registry or pending reassignments.
    let launching = state.launching_agents.lock().contains(id);
    // Attached OpenCode sessions can accept mail without a SessionStart hook.
    // Never treat a stale Booting label alone as proof of an active turn.
    let pty = format!("pty-{id}");
    let attached = state
        .pty
        .active_generation(&pty)
        .is_some_and(|generation| state.delivery.native.inbox(&pty, generation).is_some());
    let held = {
        use md_core::domain::AgentFsmState as Fsm;
        let sup = state.supervisor.lock();
        sup.blocks_maintenance_or_wake(id)
            || sup.agent_state(id).is_some_and(|agent| {
                matches!(agent.fsm, Fsm::WaitingMcp | Fsm::Compacting)
                    || (!continuing
                        && (agent.fsm == Fsm::Working || (agent.fsm == Fsm::Booting && !attached)))
            })
    };
    let mail = !continuing && {
        let inbox = state.hive.lock().inbox(id);
        !crate::hive_poller_wake::pending_inbox_wake(state, id, &inbox).is_empty()
    };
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
            Some("stopped" | "crashed" | "blocked" | "paused" | "starting")
        )
        || (!continuing && row["status"] == "working")
        || control.paused
        || control.halted
        || control.auto_delivery_paused
        || launching
        || held
        || asking
        || stopped
        || quota
        || mail
        || !control.tool_approvals.is_empty()
        || (!continuing
            && crate::opencode_delivery::worker_turn_activity(state, id)
                .is_some_and(|(busy, idle, _)| busy > idle))
        || (!moving && crate::resident_reassignment::holds_delivery(state, id))
        || owner_occupied(tasks, id, current)
}

pub(super) fn can_release(
    state: &AppState,
    task: &Value,
    to: &str,
    tasks: &[Value],
) -> Result<bool, ApiError> {
    let registry = state.hive.lock().registry();
    let row = &registry["agents"][to];
    if row["archived"] == true
        || unavailable(state, to, row, tasks, task["id"].as_str(), false, false)
    {
        return Ok(false);
    }
    if let Some(cwd) = task["cwd"].as_str()
        && let Some(workspace) = resident_workspace(state, to, Some(row))
        && md_core::config::expand_tilde(cwd)
            .canonicalize()
            .ok()
            .as_ref()
            != Some(&workspace)
    {
        return Ok(false);
    }
    let pending = state
        .db
        .lock()
        .pending_outbound_agents()
        .map_err(|error| ApiError::internal("queue_unavailable", error.to_string()))?;
    Ok(!pending.iter().any(|id| id == to))
}

// Recompute at admission. A shortlist never reserves an agent or grants access.
type Assessment = BTreeMap<String, &'static str>;

fn assess(
    state: &AppState,
    criteria: &Value,
    current: Option<&str>,
    moving: Option<&str>,
) -> Result<Assessment, ApiError> {
    let (registry, ledger) = {
        let mut hive = state.hive.lock();
        (hive.registry(), hive.tasks())
    };
    let tasks = ledger["tasks"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or_default();
    let cwd = criteria["cwd"].as_str().unwrap_or_default();
    let target = FsPath::new(cwd);
    let movable = crate::routes_agent_workspaces::validate_reassignment_target(state, cwd)
        .ok()
        .and_then(|(home, _)| state.roster.lock().read(Some(&home)));
    let pending = state
        .db
        .lock()
        .pending_outbound_agents()
        .map_err(|error| ApiError::internal("queue_unavailable", error.to_string()))?;
    let needs_mcp =
        !md_hive::dag::extract_string_list(criteria, &["requiresMcp", "requiredMcp"]).is_empty();
    let mut result = Assessment::new();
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
        let workspace = resident_workspace(state, id, Some(row));
        let in_place =
            workspace.as_deref() == Some(target) || (cwd.is_empty() && workspace.is_none());
        let reason =
            if !md_hive::dag::missing_dispatch_capabilities(criteria, None, &row["capabilities"])
                .is_empty()
            {
                "capability"
            } else if pending.contains(id)
                || unavailable(state, id, row, tasks, current, moving == Some(id), false)
            {
                "busy_or_held"
            } else if needs_mcp
                && md_hive::dag::evaluate_dispatch_preflight(
                    criteria,
                    None,
                    &[],
                    &Default::default(),
                    &dispatch_mcp_ids(state, id, &[]),
                    None,
                ) != md_hive::dag::DispatchPreflight::Ready
            {
                "mcp"
            } else if in_place {
                "ready"
            } else if workspace.is_none()
                || !movable.as_ref().is_some_and(|roster| {
                    roster.agents.iter().any(|a| {
                        a["id"] == *id
                            && ![
                                "archived",
                                "isTemp",
                                "isGod",
                                "onHold",
                                "manualWakeOnly",
                                "sleepLocked",
                                "stopped",
                            ]
                            .iter()
                            .any(|k| a[*k] == true)
                    })
                })
            {
                "different_project"
            } else if tasks.iter().any(|t| {
                t["assignee"] == *id
                    && md_hive::dag::task_accepts_human_qa(t)
                    && t["id"].as_str() != current
            }) {
                "busy_or_held"
            } else {
                "transferable"
            };
        result.insert(id.clone(), reason);
    }
    Ok(result)
}

fn decision(reason: &str, residents: Assessment) -> Value {
    // Bound the event well below task_history's 64 KiB limit.
    let count = residents.len();
    let residents: Assessment = residents
        .into_iter()
        .filter(|(id, _)| id.len() <= 128)
        .take(100)
        .collect();
    json!({"reason":reason,"omitted":count-residents.len(),"residents":residents})
}

pub(crate) fn temp_decision(
    state: &AppState,
    req: &Value,
    linked: Option<&Value>,
    cwd: &FsPath,
    capabilities: &Value,
) -> Result<Value, String> {
    let required = |keys: &[&str]| {
        let mut names = md_hive::dag::extract_string_list(req, keys);
        if let Some(task) = linked {
            names.extend(md_hive::dag::extract_string_list(task, keys));
        }
        names
    };
    let mut skills = required(&["requiresCapabilities"]);
    if skills.is_empty() {
        skills.extend(
            capabilities
                .as_array()
                .into_iter()
                .flatten()
                .filter_map(Value::as_str)
                .map(str::to_owned),
        );
    }
    let criteria = json!({"cwd":cwd,"requiresCapabilities":skills,"requiresMcp":required(&["requiresMcp","requiredMcp"])});
    let residents = assess(
        state,
        &criteria,
        linked.and_then(|t| t["id"].as_str()),
        None,
    )
    .map_err(|e| e.message)?;
    let reason = match req.get("tempReason") {
        Some(value) => match value.as_str() {
            Some(r @ ("isolation" | "parallel" | "independent_review" | "skill_gap")) => r,
            _ => {
                return Err(
                    "Use tempReason isolation, parallel, independent_review or skill_gap.".into(),
                );
            }
        },
        None if req["replaceWorkerId"].is_string() => "replacement",

        None if req["shortcut"]
            .as_str()
            .is_some_and(|s| !s.trim().is_empty())
            && req["cwd"].as_str().is_none_or(|s| s.trim().is_empty())
            && !req["cloneOf"].is_string() =>
        {
            "shortcut"
        }
        None => {
            for (kind, action) in [
                ("ready", "dispatch"),
                ("transferable", "assign-project --when-idle"),
            ] {
                if let Some((id, _)) = residents.iter().find(|(_, status)| **status == kind) {
                    return Err(format!(
                        "Resident {id} is {kind}. Check md-hive candidates and use md-hive {action} with the task. For necessary exceptions use a new request ID and --temp-reason isolation, parallel, independent_review or skill_gap (JSON tempReason)."
                    ));
                }
            }
            "no_available_resident"
        }
    };
    Ok(decision(reason, residents))
}

// A queued move can outlive the original shortlist. Validate the task and
// requested skills before closing the old session, as well as at dispatch.
pub(crate) fn verify_move(state: &AppState, handoff: &DispatchReq) -> Result<(), ApiError> {
    let ledger = state.hive.lock().tasks();
    let linked = ledger["tasks"]
        .as_array()
        .into_iter()
        .flatten()
        .find(|card| card["id"].as_str() == handoff.task_id.as_deref());
    if linked.is_some_and(|t| {
        t["status"] != "todo"
            || md_hive::dag::task_is_stopped(t)
            || md_hive::dag::open_human_qa_count(t) > 0
            || t["assignee"]
                .as_str()
                .is_some_and(|id| !id.is_empty() && id != handoff.to)
    }) {
        return Err(ApiError::conflict(
            "handoff_task_unavailable",
            "Check the current owner, task state and questions before moving this resident.",
        ));
    }
    let mut skills = handoff.requires_capabilities.clone();
    let mut tools = handoff.requires_mcp.clone();
    if let Some(t) = linked {
        skills.extend(md_hive::dag::extract_string_list(
            t,
            &["requiresCapabilities"],
        ));
        tools.extend(md_hive::dag::extract_string_list(
            t,
            &["requiresMcp", "requiredMcp"],
        ));
    }
    let criteria = json!({"requiresCapabilities":skills,"requiresMcp":tools});
    check_dispatch_capabilities(state, &criteria, &handoff.to)?;
    if !tools.is_empty()
        && md_hive::dag::evaluate_dispatch_preflight(
            &criteria,
            None,
            &[],
            &Default::default(),
            &dispatch_mcp_ids(state, &handoff.to, &[]),
            None,
        ) != md_hive::dag::DispatchPreflight::Ready
    {
        return Err(ApiError::conflict(
            "mcp_unavailable",
            "Check the required MCPs before moving this resident.",
        ));
    }
    Ok(())
}

// The owner may already be processing the answer that unblocked this exact card.
// Its inbox, terminal and outbound wake are not evidence of another assignment.
pub(super) fn continuing_deferred(
    state: &AppState,
    caller: &str,
    old: &Value,
    candidate: &Value,
    tasks: &[Value],
) -> Result<bool, ApiError> {
    if old["assignee"] != caller
        || old["status"] != "todo"
        || old["awaitingDependencies"] != true
        || old["staffing"]["reason"] != "deferred"
        || candidate["status"] != "doing"
    {
        return Ok(false);
    }
    let mut resumed = old.clone();
    resumed["status"] = json!("doing");
    if &resumed != candidate {
        return Ok(false);
    }
    let registry = state.hive.lock().registry();
    let row = &registry["agents"][caller];
    if row["archived"] == true
        || unavailable(state, caller, row, tasks, old["id"].as_str(), false, true)
    {
        return Err(ApiError::conflict(
            "resident_unavailable",
            "Resolve the resident's hold before continuing this assignment.",
        ));
    }
    Ok(true)
}

pub(super) fn resident_decision(
    state: &AppState,
    card: &Value,
    mode: &str,
) -> Result<Value, ApiError> {
    let id = card["assignee"].as_str().unwrap_or_default();
    let criteria = json!({"cwd":card["cwd"],"requiresMcp":card["requiresMcp"],"requiresCapabilities":card["requiresCapabilities"]});
    let mut residents = assess(
        state,
        &criteria,
        card["id"].as_str(),
        (mode == "transfer").then_some(id),
    )?;
    if mode == "resident"
        && let Some(status) = residents.get(id)
        && *status != "ready"
    {
        return Err(ApiError::conflict(
            "resident_unavailable",
            format!("{id} is {status}. Check md-hive candidates again before dispatch."),
        ));
    }
    // The move has already verified the project and terminal. Its own seed
    // can be queued now. The selected owner is no longer an alternative.
    if mode == "transfer" {
        residents.insert(id.to_owned(), "transferred");
    }
    Ok(decision(mode, residents))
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
    let ledger = state.hive.lock().tasks();
    let tasks = ledger["tasks"]
        .as_array()
        .map(Vec::as_slice)
        .unwrap_or_default();
    let criteria = json!({"cwd":cwd,"requiresCapabilities":query.requires_capabilities,"requiresMcp":query.requires_mcp});
    let mut history = outcomes(state, &criteria, tasks);
    let mut matches = Vec::new();
    let mut transferable = Vec::new();
    let mut excluded = BTreeMap::new();
    for (id, status) in assess(state, &criteria, None, None)? {
        let list = match status {
            "ready" => &mut matches,
            "transferable" => &mut transferable,
            _ => {
                excluded.insert(id, status);
                continue;
            }
        };
        list.push(Match {
            evidence: history.remove(&id).unwrap_or_default(),
            id,
        });
    }
    for matches in [&mut matches, &mut transferable] {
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
    }
    Ok(Json(
        json!({"advisory":true,"transferable":transferable,"candidates":matches,"excluded":excluded}),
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

#[cfg(test)]
#[path = "resident_first_tests.rs"]
mod resident_first_tests;
