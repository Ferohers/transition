use super::*;

#[test]
fn finish_worker_normalizes_worktree_status_and_preserves_peak_tokens() {
    assert_eq!(normalize_history_worktree(None), None);
    assert_eq!(normalize_history_worktree(Some("")), None);
    assert_eq!(normalize_history_worktree(Some("none")), None);
    assert_eq!(
        normalize_history_worktree(Some("preserved")),
        Some("preserved")
    );
    assert_eq!(normalize_history_worktree(Some("removed")), Some("removed"));
    assert_eq!(
        normalize_history_worktree(Some("/home/office/HarnessAgents/worktrees/worker-foo")),
        Some("removed")
    );

    let (tmp, home_dir, state) =
        crate::routes_hive::tests::hive_test_state("worktree-and-peak-tokens");
    let wt_dir = home_dir.join("worktrees/worker-peak-test");
    std::fs::create_dir_all(&wt_dir).unwrap();
    let now = now_ms();
    // Simulate post-compaction drop: peak_tokens was 156_945, current ctx dropped to 36_000.
    state.hooks.context_by_id.lock().insert(
        "worker-peak-test".to_string(),
        md_hive::hooks::ContextSnapshot {
            agent_id: "worker-peak-test".to_string(),
            tokens: 36_000,
            limit: 200_000,
            ts: now,
        },
    );
    let rec = temp_record(&wt_dir, now);
    let mut events = state.events_tx.subscribe();
    state
        .hive
        .lock()
        .add_task(serde_json::json!({
            "id":"research", "title":"Research", "assignee":rec.worker_id, "status":"doing"
        }))
        .unwrap();
    finish_worker_record(&state, rec, "done", false, Some("Completed"));
    let notice = std::iter::from_fn(|| events.try_recv().ok())
        .find(|event| event.channel == "hive:agentArchived")
        .unwrap();
    assert_eq!(
        notice.payload,
        serde_json::json!({
            "id": "worker-peak-test", "completed":true, "taskId":"research"
        })
    );
    let hist = state.workers_history.lock();
    assert_eq!(hist.len(), 1);
    assert_eq!(
        hist[0]["worktree"], "removed",
        "history worktree must be normalized enum, never raw path"
    );
    assert_eq!(
        hist[0]["tokensUsed"], 156_945,
        "history tokensUsed must retain peak_tokens across compaction"
    );

    std::fs::remove_dir_all(&tmp).ok();
}

fn temp_record(wt_dir: &std::path::Path, now: u64) -> crate::state::WorkerRecord {
    crate::state::WorkerRecord {
        worker_id: "worker-peak-test".to_string(),
        req_id: "peak-test".to_string(),
        pty_id: "pty-worker-peak-test".to_string(),
        name: "Peak Test".to_string(),
        job: "Research".to_string(),
        cwd: wt_dir.to_string_lossy().into_owned(),
        base_branch: "main".to_string(),
        provider: "opencode".to_string(),
        model: Some("free-mimo/mimo-v2.6-flash:free".to_string()),
        command: "opencode --auto".to_string(),
        started_at: now,
        token_cap: None,
        has_slack: false,
        releasing: false,
        worktree: Some(wt_dir.to_string_lossy().into_owned()),
        effort: None,
        requested_by: "god".to_string(),
        clone_of: None,
        template_applied: false,
        peak_tokens: 156_945,
        shortcut_id: None,
        max_tool_calls: None,
        tool_calls_used: 0,
    }
}

#[test]
fn archive_does_not_announce_stops_or_unverified_output() {
    for result in ["stopped", "crashed", "done"] {
        let (tmp, home, state) = crate::routes_hive::tests::hive_test_state("no-false-farewell");
        let mut rec = temp_record(&home, now_ms());
        rec.worktree = None;
        let mut events = state.events_tx.subscribe();
        state
            .hive
            .lock()
            .add_task(serde_json::json!({
                "id":"research", "assignee":rec.worker_id, "status":"doing",
                "expectedArtifacts":["missing.pdf"]
            }))
            .unwrap();
        finish_worker_record(&state, rec, result, false, None);
        let notice = std::iter::from_fn(|| events.try_recv().ok())
            .find(|event| event.channel == "hive:agentArchived")
            .unwrap();
        assert_eq!(notice.payload, serde_json::json!({"id":"worker-peak-test"}));
        std::fs::remove_dir_all(&tmp).ok();
    }
}
