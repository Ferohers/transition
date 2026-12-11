//! Git worktree finalization and garbage collection for temp workers,
//! extracted from `worker_lifecycle.rs`.

use crate::state::AppState;
use crate::worker_lifecycle::send_worker_inform;

pub(crate) enum WorktreeFinalizeOutcome {
    NotGit,
    Removed {
        branch: Option<String>,
        ahead: Option<usize>,
        branch_deleted: bool,
    },
    Preserved {
        branch: String,
        detail: String,
        reason: String,
        refused: bool,
    },
}

pub(crate) fn finalize_worker_worktree(
    wt_path: &std::path::Path,
    base_branch: &str,
    worker_id: &str,
    result: &str,
) -> WorktreeFinalizeOutcome {
    if !md_git::is_repo_sync(wt_path) {
        return WorktreeFinalizeOutcome::NotGit;
    }
    let branch = md_git::branch_sync(wt_path).unwrap_or_else(|| "(detached)".to_string());
    let detached = branch == "(detached)";
    let own_branch = !detached && branch != base_branch;
    let expected_branch = format!("temp/{worker_id}");
    if result == "stopped" {
        return WorktreeFinalizeOutcome::Preserved {
            branch,
            detail: "The assignment was stopped.".into(),
            reason: "Partial work is available for review.".into(),
            refused: false,
        };
    }
    if let Err(reason) = md_git::check_worker_integration_sync(wt_path, base_branch) {
        return WorktreeFinalizeOutcome::Preserved {
            branch,
            detail: "Integration requires a review.".into(),
            reason,
            refused: true,
        };
    }
    let dirty_res = md_git::worker_deliverables_dirty_sync(wt_path);
    let dirty = dirty_res.as_ref().copied().unwrap_or(true);
    let ahead = md_git::commits_ahead_sync(wt_path, base_branch);
    let ahead_str = ahead
        .map(|n| n.to_string())
        .unwrap_or_else(|| "unknown".to_string());
    let detail = format!("dirty={dirty}, commitsAheadOf({base_branch})={ahead_str}");

    if dirty {
        if dirty_res.is_err() || !own_branch || branch != expected_branch {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: "it holds uncommitted files and is on no branch of its own to commit them to"
                    .to_string(),
                refused: false,
            };
        }
        if let Err(err) =
            md_git::commit_worker_changes_sync(wt_path, base_branch, &format!("Temp {worker_id} ({result})"))
        {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: format!("the commit of what it left failed: {err}"),
                refused: false,
            };
        }
    } else if detached && ahead != Some(0) {
        return WorktreeFinalizeOutcome::Preserved {
            branch,
            detail,
            reason: "its commits are on no branch".to_string(),
            refused: false,
        };
    }

    match md_git::nested_repos_sync(wt_path) {
        Err(err) => {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: format!("its tree could not be read for a nested repository: {err}"),
                refused: false,
            };
        }
        Ok(paths) if !paths.is_empty() => {
            return WorktreeFinalizeOutcome::Preserved {
                branch,
                detail,
                reason: format!(
                    "a nested repository is in its tree at {}; its files are in the folder alone",
                    paths[0]
                ),
                refused: false,
            };
        }
        Ok(_) => {}
    }

    let Some(main_repo) = md_git::main_repo_sync(wt_path).filter(|r| r != wt_path) else {
        return WorktreeFinalizeOutcome::NotGit;
    };
    if md_git::commits_ahead_sync(wt_path, base_branch) != Some(0) {
        return WorktreeFinalizeOutcome::Preserved {
            branch, detail, reason: format!("integration into {base_branch} is pending"), refused: false,
        };
    }
    if let Err((err, refused)) = md_git::try_remove_worktree_strict_sync(&main_repo, wt_path) {
        return WorktreeFinalizeOutcome::Preserved {
            branch,
            detail,
            reason: format!("the folder could not be removed: {err}"),
            refused,
        };
    }
    let post_ahead = md_git::commits_ahead_sync(&main_repo, base_branch).or(ahead);
    let branch_deleted = if own_branch {
        md_git::delete_branch_if_merged_sync(&main_repo, &branch, base_branch).unwrap_or(false)
    } else {
        false
    };
    WorktreeFinalizeOutcome::Removed {
        branch: own_branch.then_some(branch),
        ahead: post_ahead,
        branch_deleted,
    }
}

pub(crate) fn gc_preserved_worktrees(state: &AppState) {
    let entries: Vec<(String, crate::state::PreservedWorktree)> = state
        .preserved_worktrees
        .lock()
        .iter()
        .map(|(k, v)| (k.clone(), v.clone()))
        .collect();
    if entries.is_empty() {
        return;
    }
    let live_ids: std::collections::HashSet<String> = state
        .workers
        .lock()
        .iter()
        .map(|w| w.worker_id.clone())
        .collect();

    for (key, entry) in entries {
        if live_ids.contains(&entry.worker_id) {
            continue;
        }
        let wt = std::path::Path::new(&entry.wt_path);
        if !wt.exists() {
            state.preserved_worktrees.lock().remove(&key);
            continue;
        }
        if entry.refused {
            continue;
        }
        let dirty = md_git::status_dirty_sync(wt).unwrap_or(true);
        if dirty {
            continue;
        }
        let ahead_zero = md_git::commits_ahead_sync(wt, &entry.base_branch) == Some(0);
        let identical = md_git::diff_quiet_sync(wt, &entry.base_branch) == Some(true);
        if !ahead_zero && !identical {
            continue;
        }
        let Some(main_repo) = md_git::main_repo_sync(wt).filter(|r| r != wt) else {
            continue;
        };
        if let Err((err, refused)) = md_git::try_remove_worktree_strict_sync(&main_repo, wt) {
            if refused && let Some(rec) = state.preserved_worktrees.lock().get_mut(&key) {
                rec.refused = true;
                rec.reason = err;
            }
            continue;
        }
        let _ = md_git::delete_branch_if_merged_sync(&main_repo, &entry.branch, &entry.base_branch);
        state.preserved_worktrees.lock().remove(&key);
        {
            let mut hive = state.hive.lock();
            let ledger = hive.tasks();
            for card in ledger["tasks"].as_array().into_iter().flatten() {
                if card["integrationPending"] == true && card["assignee"] == entry.worker_id
                    && let Some(id) = card["id"].as_str()
                {
                    let _ = hive.patch_task(id, &serde_json::Map::from_iter([("integrationPending".into(), false.into())]));
                }
            }
        }
        crate::routes_hive::emit_tasks_changed(state);
        let recip = if entry.requested_by.is_empty() {
            "god"
        } else {
            entry.requested_by.as_str()
        };
        send_worker_inform(
            state,
            recip,
            &format!("[worker worktree reclaimed] {}", entry.worker_id),
            &format!(
                "Preserved worktree {} for {} had no unintegrated changes left relative to {} and was cleaned up.",
                entry.wt_path, entry.worker_id, entry.base_branch
            ),
        );
    }
}
