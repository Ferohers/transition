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

pub fn open_human_qa_count(task: &Value) -> usize {
    task.get("humanQA")
        .and_then(Value::as_array)
        .map(|arr| {
            arr.iter()
                .filter(|q| q.get("a").is_none() && q.get("dismissedAt").is_none())
                .count()
        })
        .unwrap_or(0)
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

pub fn has_dependency_cycle(
    task_id: &str,
    direct_deps: &[String],
    all_tasks: &[Value],
) -> bool {
    let mut deps_by_id: HashMap<&str, Vec<String>> = HashMap::new();
    for t in all_tasks {
        if let Some(id) = t.get("id").and_then(Value::as_str) {
            deps_by_id.insert(id, extract_string_list(t, &["dependsOn", "blockedBy"]));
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

/// Evaluates whether a task or spawn request is safe to dispatch right now.
pub fn evaluate_dispatch_preflight(
    request_or_task: &Value,
    linked_task: Option<&Value>,
    all_tasks: &[Value],
    preserved_unmerged_keys: &HashSet<String>,
    available_mcps: &HashSet<String>,
    non_git_folder_busy_by: Option<&str>,
) -> DispatchPreflight {
    let mut deps = extract_string_list(request_or_task, &["dependsOn", "blockedBy"]);
    let mut req_mcps = extract_string_list(request_or_task, &["requiresMcp", "requiredMcp"]);
    if let Some(t) = linked_task {
        deps.extend(extract_string_list(t, &["dependsOn", "blockedBy"]));
        req_mcps.extend(extract_string_list(t, &["requiresMcp", "requiredMcp"]));
    }

    if let Some(tid) = request_or_task
        .get("id")
        .or_else(|| request_or_task.get("taskId"))
        .and_then(Value::as_str)
        && has_dependency_cycle(tid, &deps, all_tasks)
    {
        return DispatchPreflight::Blocked {
            reason: format!("Circular dependency detected involving task `{tid}`."),
        };
    }

    let mut missing_mcps = Vec::new();
    for m in req_mcps {
        let lower = m.to_ascii_lowercase();
        let found = available_mcps.iter().any(|avail| {
            let al = avail.to_ascii_lowercase();
            al == lower || al.ends_with(&format!("_{lower}")) || al.starts_with(&format!("{lower}-"))
        });
        if !found && !missing_mcps.contains(&m) {
            missing_mcps.push(m);
        }
    }
    if !missing_mcps.is_empty() {
        return DispatchPreflight::Blocked {
            reason: format!(
                "Required MCP integration(s) not enabled: {}. Enable them in Settings -> Integrations before dispatching.",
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

    let mut waiting_deps = Vec::new();
    for dep_id in deps {
        let dep_task = all_tasks
            .iter()
            .find(|t| t.get("id").and_then(Value::as_str) == Some(dep_id.as_str()));
        match dep_task {
            None => waiting_deps.push(format!("{dep_id} (not found)")),
            Some(t) => {
                let st = t.get("status").and_then(Value::as_str).unwrap_or("todo");
                if st != "done" {
                    waiting_deps.push(format!("{dep_id} ({st})"));
                } else if preserved_unmerged_keys.contains(&dep_id)
                    || t.get("assignee")
                        .and_then(Value::as_str)
                        .is_some_and(|a| preserved_unmerged_keys.contains(a))
                {
                    waiting_deps.push(format!("{dep_id} (unmerged worktree)"));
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
}
