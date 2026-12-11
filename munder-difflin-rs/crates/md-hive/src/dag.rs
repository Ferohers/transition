//! Deterministic DAG (`dependsOn`), MCP preflight (`requiresMcp`),
//! human-question gating (`humanQA`), and non-Git `isolate` folder locks.

use serde_json::Value;
use std::collections::{HashMap, HashSet};

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum DispatchPreflight {
    /// All DAG, MCP, humanQA, and folder isolation invariants passed.
    Ready,
    /// Temporary wait condition (`dependsOn` unfinished or non-Git folder lock held).
    Deferred { reason: String },
    /// Permanent or immediate preflight block (`requiresMcp` missing, cycle, or open `humanQA`).
    Blocked { reason: String },
}

pub fn extract_string_list(val: &Value, keys: &[&str]) -> Vec<String> {
    let mut out = Vec::new();
    for key in keys {
        match val.get(*key) {
            Some(Value::Array(arr)) => {
                for item in arr {
                    if let Some(s) = item.as_str().map(str::trim).filter(|s| !s.is_empty()) {
                        out.push(s.to_string());
                    }
                }
            }
            Some(Value::String(s)) => {
                let s = s.trim();
                if !s.is_empty() {
                    out.push(s.to_string());
                }
            }
            _ => {}
        }
    }
    out
}

/// Returns `true` when a `humanQA` entry is still awaiting a response or dismissal.
pub fn qa_entry_is_open(entry: &Value) -> bool {
    let has_text = |key| {
        entry
            .get(key)
            .and_then(Value::as_str)
            .is_some_and(|value| !value.trim().is_empty())
    };
    has_text("q") && !has_text("a") && !has_text("dismissedAt")
}

pub fn task_accepts_human_qa(task: &Value) -> bool {
    !matches!(
        task.get("status").and_then(Value::as_str),
        Some("done" | "cancelled" | "canceled" | "archived")
    )
}

pub fn open_human_qa_count(task: &Value) -> usize {
    if !task_accepts_human_qa(task) {
        return 0;
    }
    task.get("humanQA")
        .and_then(Value::as_array)
        .map(|arr| arr.iter().filter(|q| qa_entry_is_open(q)).count())
        .unwrap_or(0)
}

/// Standalone ask-mail cards track the question itself. Work cards resume when answered.
pub fn resolved_question_card(task: &Value) -> bool {
    let standalone = task["questionOnly"] == true || task.as_object().is_some_and(|fields| {
        fields.keys().all(|key| matches!(key.as_str(), "id" | "title" | "assignee" | "status" | "humanQA"))
            && task["assignee"].as_str().zip(task["id"].as_str()).is_some_and(|(assignee, id)| {
                id.starts_with(&format!("ask-{assignee}-"))
            })
    });
    standalone && task["humanQA"].as_array().is_some_and(|entries| {
        !entries.is_empty() && entries.iter().all(|entry| {
            ["answeredAt", "dismissedAt"].iter().any(|key| entry[*key].as_str().is_some_and(|s| !s.is_empty()))
                && !qa_entry_is_open(entry)
        })
    })
}

pub fn qa_asker<'a>(task: &'a Value, question: &'a Value) -> Option<&'a str> {
    let valid = |value: &'a Value| {
        value.as_str().map(str::trim)
            .filter(|id| !id.is_empty() && !id.eq_ignore_ascii_case("human"))
    };
    question.get("from").and_then(valid).or_else(|| task.get("assignee").and_then(valid))
}

pub fn has_pending_question(task: &Value, agent_id: &str) -> bool {
    if !task_accepts_human_qa(task) {
        return false;
    }
    let assigned = task.get("assignee").and_then(Value::as_str).map(str::trim) == Some(agent_id);
    task.get("humanQA").and_then(Value::as_array).is_some_and(|entries| {
        entries.iter().any(|entry| {
            qa_entry_is_open(entry) && (assigned || qa_asker(task, entry) == Some(agent_id))
        })
    })
}

pub fn agent_has_open_human_qa(agent_id: &str, all_tasks: &[Value]) -> Option<String> {
    for t in all_tasks {
        let assigned = t.get("assignee").and_then(Value::as_str) == Some(agent_id);
        let status = t.get("status").and_then(Value::as_str).unwrap_or("");
        if assigned && matches!(status, "doing" | "blocked") && open_human_qa_count(t) > 0 {
            let tid = t
                .get("id")
                .and_then(Value::as_str)
                .unwrap_or("unknown");
            return Some(tid.to_string());
        }
    }
    None
}

pub fn dependency_ids(task: &Value) -> Vec<String> {
    extract_string_list(task, &["dependsOn", "blockedBy", "requiresApproved"])
}

pub fn task_is_stopped(task: &Value) -> bool {
    task["stoppedAt"].is_u64()
}

pub fn has_approval_gate(task: &Value) -> bool {
    task["requireApprovedDependencies"] == true
        || !extract_string_list(task, &["requiresApproved"]).is_empty()
}

pub fn has_dependency_cycle(
    task_id: &str,
    direct_deps: &[String],
    all_tasks: &[Value],
) -> bool {
    let mut deps_by_id: HashMap<&str, Vec<String>> = HashMap::new();
    for t in all_tasks {
        if let Some(id) = t.get("id").and_then(Value::as_str) {
            deps_by_id.insert(id, dependency_ids(t));
        }
    }
    let mut stack: Vec<String> = direct_deps.to_vec();
    let mut visited = HashSet::new();
    while let Some(cur) = stack.pop() {
        if cur == task_id {
            return true;
        }
        if !visited.insert(cur.clone()) {
            continue;
        }
        if let Some(nexts) = deps_by_id.get(cur.as_str()) {
            stack.extend(nexts.iter().cloned());
        }
    }
    false
}

fn dependency_wait_reason<'a>(
    task: &'a Value,
    preserved_unmerged_keys: &HashSet<String>,
) -> Option<&'a str> {
    let status = task["status"].as_str().unwrap_or("todo");
    if status != "done" {
        Some(status)
    } else if task["integrationPending"] == true
        || (!(task["integrationPending"] == false && task["integration"]["commit"].is_string())
            && ["id", "assignee"].iter().any(|key| task[*key].as_str()
                .is_some_and(|id| preserved_unmerged_keys.contains(id))))
    {
        Some("unmerged worktree")
    } else {
        None
    }
}

/// Approval covers the completed versions of the producer and the named corrections.
pub fn approval_is_current(task: &Value, all_tasks: &[Value], unmerged: &HashSet<String>) -> bool {
    let Some(approved_at) = task["approvedAt"].as_u64() else { return false; };
    task["completedAt"].as_u64().is_none_or(|completed_at| completed_at <= approved_at)
        && extract_string_list(task, &["approvalAfter"]).iter().all(|id| {
            all_tasks.iter().find(|correction| correction["id"] == id.as_str())
                .is_some_and(|correction| dependency_wait_reason(correction, unmerged).is_none()
                    && correction["completedAt"].as_u64().is_none_or(|completed_at| completed_at <= approved_at))
        })
}

/// Matches explicit requirements against the assignee's declared capabilities.
pub fn missing_dispatch_capabilities(
    request: &Value,
    linked_task: Option<&Value>,
    available: &Value,
) -> Vec<String> {
    let mut required = extract_string_list(request, &["requiresCapabilities"]);
    if let Some(task) = linked_task {
        required.extend(extract_string_list(task, &["requiresCapabilities"]));
    }
    let available = available.as_array().into_iter().flatten().filter_map(Value::as_str);
    let mut seen = HashSet::new();
    required.retain(|name| {
        seen.insert(name.to_ascii_lowercase())
            && !available.clone().any(|value| value.trim().eq_ignore_ascii_case(name))
    });
    required
}

/// Evaluates whether a task or spawn request is safe to dispatch right now.
pub fn evaluate_dispatch_preflight(
    request_or_task: &Value,
    linked_task: Option<&Value>,
    all_tasks: &[Value],
    preserved_unmerged_keys: &HashSet<String>,
    available_mcps: &HashSet<String>,
    non_git_folder_busy_by: Option<&str>,
) -> DispatchPreflight {
    if task_is_stopped(request_or_task) || linked_task.is_some_and(task_is_stopped) {
        return DispatchPreflight::Blocked {
            reason: "Task was stopped. Resume it before dispatching.".into(),
        };
    }
    let mut deps = dependency_ids(request_or_task);
    let requires_approval = request_or_task["requireApprovedDependencies"] == true
        || linked_task.is_some_and(|task| task["requireApprovedDependencies"] == true);
    let mut approved = extract_string_list(request_or_task, &["requiresApproved"]);
    let mut req_mcps = extract_string_list(request_or_task, &["requiresMcp", "requiredMcp"]);
    if let Some(t) = linked_task {
        deps.extend(dependency_ids(t));
        approved.extend(extract_string_list(t, &["requiresApproved"]));
        req_mcps.extend(extract_string_list(t, &["requiresMcp", "requiredMcp"]));
    }

    if let Some(tid) = linked_task.and_then(|t| t.get("id"))
        .or_else(|| request_or_task.get("taskId"))
        .or_else(|| request_or_task.get("id"))
        .and_then(Value::as_str)
        && has_dependency_cycle(tid, &deps, all_tasks)
    {
        return DispatchPreflight::Blocked {
            reason: format!("Circular dependency detected involving task `{tid}`."),
        };
    }

    let mut missing_mcps = Vec::new();
    for m in req_mcps {
        let found = available_mcps.iter().any(|avail| avail.eq_ignore_ascii_case(&m));
        if !found && !missing_mcps.contains(&m) {
            missing_mcps.push(m);
        }
    }
    if !missing_mcps.is_empty() {
        return DispatchPreflight::Blocked {
            reason: format!(
                "Required MCP server(s) are not configured for this agent: {}. Enable them in the agent’s Roles & Skills settings or choose a template that includes them.",
                missing_mcps.join(", ")
            ),
        };
    }

    if let Some(t) = linked_task
        && open_human_qa_count(t) > 0
    {
        let tid = t.get("id").and_then(Value::as_str).unwrap_or("task");
        return DispatchPreflight::Blocked {
            reason: format!("Task `{tid}` is paused waiting on unanswered humanQA."),
        };
    }

    if requires_approval && deps.is_empty() {
        return DispatchPreflight::Blocked {
            reason: "A release review must name the task it reviews in dependsOn.".into(),
        };
    }

    let mut waiting_deps = Vec::new();
    let mut seen_deps = HashSet::new();
    for dep_id in &deps {
        if !seen_deps.insert(dep_id) {
            continue;
        }
        let dep_task = all_tasks
            .iter()
            .find(|t| t.get("id").and_then(Value::as_str) == Some(dep_id.as_str()));
        match dep_task {
            None => waiting_deps.push(format!("{dep_id} (not found)")),
            Some(t) => {
                if let Some(reason) = dependency_wait_reason(t, preserved_unmerged_keys) {
                    waiting_deps.push(format!("{dep_id} ({reason})"));
                } else if (requires_approval || approved.contains(dep_id))
                    && !approval_is_current(t, all_tasks, preserved_unmerged_keys)
                {
                    waiting_deps.push(format!("{dep_id} (awaiting God approval via md-hive approve)"));
                }
            }
        }
    }
    if !waiting_deps.is_empty() {
        return DispatchPreflight::Deferred {
            reason: format!("Waiting for upstream dependencies: {}", waiting_deps.join(", ")),
        };
    }

    if let Some(holder) = non_git_folder_busy_by {
        return DispatchPreflight::Deferred {
            reason: format!(
                "Non-Git folder cannot create a worktree while active worker `{holder}` is using it."
            ),
        };
    }

    DispatchPreflight::Ready
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn blocks_downstream_until_upstream_done_and_worktree_cleared() {
        let tasks = vec![
            json!({ "id": "t-1", "status": "doing", "assignee": "dev-1" }),
            json!({ "id": "t-2", "status": "todo", "dependsOn": ["t-1"] }),
        ];
        let mut unmerged = HashSet::new();
        let avail = HashSet::new();

        let d1 = evaluate_dispatch_preflight(&tasks[1], Some(&tasks[1]), &tasks, &unmerged, &avail, None);
        assert!(matches!(d1, DispatchPreflight::Deferred { .. }));

        let tasks_done = vec![
            json!({ "id": "t-1", "status": "done", "assignee": "dev-1" }),
            json!({ "id": "t-2", "status": "todo", "dependsOn": ["t-1"] }),
        ];
        unmerged.insert("dev-1".to_string());
        let d2 = evaluate_dispatch_preflight(
            &tasks_done[1],
            Some(&tasks_done[1]),
            &tasks_done,
            &unmerged,
            &avail,
            None,
        );
        assert!(matches!(d2, DispatchPreflight::Deferred { .. }));

        unmerged.clear();
        let d3 = evaluate_dispatch_preflight(
            &tasks_done[1],
            Some(&tasks_done[1]),
            &tasks_done,
            &unmerged,
            &avail,
            None,
        );
        assert_eq!(d3, DispatchPreflight::Ready);
    }

    #[test]
    fn blocks_missing_mcp_and_detects_dependency_cycles() {
        let tasks = vec![
            json!({ "id": "a", "status": "todo", "dependsOn": ["b"] }),
            json!({ "id": "b", "status": "todo", "dependsOn": ["a"], "requiresMcp": ["canva"] }),
        ];
        let empty = HashSet::new();

        let cyc = evaluate_dispatch_preflight(&tasks[0], Some(&tasks[0]), &tasks, &empty, &empty, None);
        assert!(matches!(cyc, DispatchPreflight::Blocked { .. }));

        let no_cycle_missing_mcp = json!({ "id": "c", "requiresMcp": ["canva"] });
        let mcp_res = evaluate_dispatch_preflight(
            &no_cycle_missing_mcp,
            None,
            &tasks,
            &empty,
            &empty,
            None,
        );
        assert!(matches!(mcp_res, DispatchPreflight::Blocked { reason } if reason.contains("canva")));
    }

    #[test]
    fn defers_non_git_folder_collision() {
        let req = json!({ "id": "spawn-1" });
        let empty = HashSet::new();
        let res = evaluate_dispatch_preflight(&req, None, &[], &empty, &empty, Some("worker-a"));
        assert!(matches!(res, DispatchPreflight::Deferred { reason } if reason.contains("worker-a")));
    }

    #[test]
    fn atomic_answer_human_qa_unblocks_only_when_last_question_resolved_and_rejects_double_answer() {
        let dir = std::env::temp_dir().join(format!("md-hive-qa-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&dir).unwrap();
        let mut mgr = crate::manager::HiveManager::new(Some(dir.clone()));
        mgr.add_task(json!({
            "id": "T-1",
            "status": "blocked",
            "assignee": "coder",
            "humanQA": [
                { "q": "First question?", "from": "coder" },
                { "q": "Second question?", "from": "coder" }
            ]
        }))
        .unwrap();

        let first = mgr
            .answer_human_qa("T-1", Some(0), "Use PostgreSQL", "muse-ai", 1000)
            .unwrap();
        assert_eq!(first.now_open_qa, 1);
        assert_eq!(
            mgr.tasks()["tasks"][0]["status"],
            "blocked",
            "card must remain blocked while second question is still open"
        );
        assert_eq!(
            mgr.answer_human_qa("T-1", Some(0), "Duplicate", "muse-ai", 1001)
                .unwrap_err(),
            crate::manager::AnswerQaError::NoMatchingOpenQuestion,
            "answering an already-resolved question must return NoMatchingOpenQuestion"
        );

        let second = mgr
            .answer_human_qa("T-1", None, "Port 5432", "muse-ai", 1002)
            .unwrap();
        assert_eq!(second.now_open_qa, 0);
        assert_eq!(
            mgr.tasks()["tasks"][0]["status"],
            "todo",
            "resolving final open question must unblock task to todo"
        );
        assert_eq!(
            mgr.answer_human_qa("T-1", None, "Third", "muse-ai", 1003)
                .unwrap_err(),
            crate::manager::AnswerQaError::NoMatchingOpenQuestion
        );
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn property_topological_dag_never_cycles_and_closing_chain_always_cycles() {
        fn next_u64(state: &mut u64) -> u64 {
            *state = state.wrapping_add(0x9E37_79B9_7F4A_7C15);
            let mut z = *state;
            z = (z ^ (z >> 30)).wrapping_mul(0xBF58_476D_1CE4_E5B9);
            z = (z ^ (z >> 27)).wrapping_mul(0x94D0_49BB_1331_11EB);
            z ^ (z >> 31)
        }
        let mut rng = 0xA11C_E5E5_7788_9900_u64;
        for case in 0..128 {
            let node_count = 3 + (next_u64(&mut rng) as usize % 8);
            let mut tasks = Vec::new();
            for i in 0..node_count {
                let mut deps = Vec::new();
                for j in 0..i {
                    if (next_u64(&mut rng) & 1) == 1 {
                        deps.push(format!("n-{j}"));
                    }
                }
                tasks.push(json!({ "id": format!("n-{i}"), "status": "todo", "dependsOn": deps }));
            }
            for (i, task) in tasks.iter().enumerate() {
                let id = format!("n-{i}");
                let deps = extract_string_list(task, &["dependsOn"]);
                assert!(
                    !has_dependency_cycle(&id, &deps, &tasks),
                    "case {case}: topological DAG falsely reported cycle at {id}"
                );
            }
            assert!(has_dependency_cycle("n-0", &["n-0".to_string()], &tasks));
        }
        let chain = vec![
            json!({ "id": "c-0", "dependsOn": [] }),
            json!({ "id": "c-1", "dependsOn": ["c-0"] }),
            json!({ "id": "c-2", "dependsOn": ["c-1"] }),
        ];
        assert!(has_dependency_cycle("c-0", &["c-2".to_string()], &chain));
    }
}
