use super::*;
use crate::routes_hive::tests::hive_test_state;

#[tokio::test]
async fn broken_recipient_does_not_hold_the_rest_of_the_floor() {
    let (dir, home, state) = hive_test_state("coordination-bad-inbox");
    let bad = home.join("hive/agents/unavailable");
    std::fs::create_dir_all(&bad).unwrap();
    std::fs::write(bad.join("inbox"), b"read-only fixture").unwrap();
    for agent in ["unavailable", "editor"] {
        let receipt = new_handoff();
        state
            .hive
            .lock()
            .add_task(json!({"id":agent, "assignee":agent, "status":"doing",
            "assignmentReceipt":receipt, "pendingHandoff":receipt}))
            .unwrap();
    }
    let _ = reconcile_handoffs(&state, None);
    assert_eq!(state.hive.lock().inbox("editor").len(), 1);
    assert!(state.hive.lock().tasks()["tasks"][0]["pendingHandoff"].is_string());
    let receipt = state.hive.lock().tasks()["tasks"][0]["pendingHandoff"].clone();
    for expected in [1, 2, 3, 3] {
        reconcile_handoffs(&state, None).unwrap();
        let recovery = state.hive.lock().tasks()["tasks"][0]["handoffRecovery"].clone();
        assert_eq!(recovery["attempts"], expected);
        let mut due = recovery;
        due["nextAt"] = json!(0);
        state
            .hive
            .lock()
            .patch_task(
                "unavailable",
                &Map::from_iter([("handoffRecovery".into(), due)]),
            )
            .unwrap();
    }
    assert_eq!(state.hive.lock().inbox("god").len(), 1);
    std::fs::remove_file(bad.join("inbox")).unwrap();
    assert!(handoffs::retry_pending(&state, "unavailable", "old").is_err());
    let _ = handoffs::retry_pending(&state, "unavailable", receipt.as_str().unwrap()).unwrap();
    assert!(handoffs::retry_pending(&state, "unavailable", receipt.as_str().unwrap()).is_err());
    assert_eq!(state.hive.lock().inbox("unavailable").len(), 1);
    assert_eq!(state.hive.lock().inbox("editor").len(), 1);
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn same_agent_cannot_finish_a_new_assignment_with_an_old_receipt() {
    let (dir, _, state) = hive_test_state("coordination-receipt");
    let assign = |title: &str| {
        dispatch_sync(
            &state,
            "god",
            serde_json::from_value(json!({
                "taskId":"report","to":"editor","title":title,"force":true
            }))
            .unwrap(),
        )
        .unwrap()
        .0["task"]["assignmentReceipt"]
            .clone()
    };
    let old = assign("first");
    let new = assign("second");
    assert_ne!(new, old);
    let finish = |receipt: Value| {
        complete_sync(
            &state,
            "editor",
            serde_json::from_value(json!({
                "taskId":"report","summary":"complete","assignmentReceipt":receipt
            }))
            .unwrap(),
        )
    };
    assert!(finish(old).is_err());
    assert!(finish(Value::Null).is_err());
    assert_eq!(state.hive.lock().tasks()["tasks"][0]["status"], "doing");
    assert!(finish(new.clone()).is_ok());
    assert_eq!(finish(new).unwrap().0["alreadyDone"], true);
    assert_eq!(state.hive.lock().inbox("god").len(), 1);
    let history = task_activity::read(&state, "report").unwrap().0;
    let events = history["events"].as_array().unwrap();
    assert_eq!(events[0]["changes"], json!(["reported"]));
    assert_eq!(
        events
            .iter()
            .filter(|e| e["changes"]
                .as_array()
                .unwrap()
                .contains(&json!("assigned")))
            .count(),
        2
    );
    assert!(!history.to_string().contains("second"));
    assert!(state.hive.lock().tasks().get("_history").is_none());
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn concurrent_assignments_reopen_and_report_once() {
    let (dir, home, state) = hive_test_state("reopen");
    let clock = std::time::Instant::now();
    let roster = ["editor", "designer", "reviewer"];
    std::thread::scope(|scope| {
        for agent in roster {
            let shared = &state;
            scope.spawn(move || {
                let assign = || {
                    dispatch_sync(
                        shared,
                        "god",
                        serde_json::from_value(json!({
                            "to":agent,"title":"fixture","taskId":agent
                        }))
                        .unwrap(),
                    )
                    .unwrap()
                };
                let _ = assign();
                let _ = assign();
            });
        }
    });
    *state.hive.lock() = md_hive::manager::HiveManager::new(Some(home.clone()));
    reconcile_handoffs(&state, None).unwrap();
    for agent in roster {
        let mails = state.hive.lock().inbox(agent);
        assert_eq!(mails.len(), 1);
        let receipt = mails[0]["id"].as_str().unwrap();
        assert!(
            state
                .db
                .lock()
                .claim_manual_inbox(agent, receipt)
                .unwrap()
                .is_some()
        );
        assert!(
            state
                .db
                .lock()
                .acknowledge_manual_inbox(agent, receipt)
                .unwrap()
        );
        assert!(
            state
                .db
                .lock()
                .claim_manual_inbox(agent, receipt)
                .unwrap()
                .is_none()
        );
        let finish = || {
            complete_sync(
                &state,
                agent,
                serde_json::from_value(json!({
                    "taskId":agent,"summary":"private summary","assignmentReceipt":receipt
                }))
                .unwrap(),
            )
            .unwrap()
        };
        let _ = finish();
        assert_eq!(finish().0["alreadyDone"], true);
        let timeline = task_activity::read(&state, agent).unwrap().0;
        assert_eq!(timeline["delivery"][receipt]["ownership"], "consumed");
        assert!(!timeline.to_string().contains("private summary"));
    }
    assert_eq!(state.hive.lock().inbox("god").len(), roster.len());
    println!(
        "fixture tasks={} duplicates=0 lost=0 elapsed_ms={}",
        roster.len(),
        clock.elapsed().as_millis()
    );
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn failed_history_commit_does_not_advance_card_or_emit_phantom_events() {
    let (dir, home, state) = hive_test_state("commit-history");
    let mut hive = state.hive.lock();
    hive.add_task(json!({"id":"id","status":"todo"})).unwrap();
    let root = home.join("hive");
    let history = root.join(".task-history");
    let saved = root.join("saved");
    std::fs::rename(&history, &saved).unwrap();
    std::fs::write(&history, "blocked").unwrap();
    assert!(
        hive.patch_task("id", &Map::from_iter([("status".into(), json!("doing"))]))
            .is_err()
    );
    std::fs::remove_file(&history).unwrap();
    std::fs::rename(saved, &history).unwrap();
    assert_eq!(hive.tasks()["tasks"][0]["status"], "todo");
    assert_eq!(md_hive::task_history::recent(&root, "id").unwrap().len(), 1);
    hive.delete_task("id").unwrap();
    hive.add_task(json!({"id":"id","status":"doing"})).unwrap();
    assert_eq!(md_hive::task_history::recent(&root, "id").unwrap().len(), 1);
    drop(hive);
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn waived_artifacts_are_never_reported_as_verified() {
    let (dir, _, state) = hive_test_state("waiver");
    state.hive.lock().add_task(json!({"id":"draft","status":"doing","assignee":"editor","expectedArtifacts":["missing.txt"]})).unwrap();
    let finish = |caller| {
        complete_sync(
            &state,
            caller,
            serde_json::from_value(
                json!({"taskId":"draft","summary":"exception","skipVerify":true}),
            )
            .unwrap(),
        )
    };
    assert!(finish("editor").is_err());
    for _ in 0..2 {
        let result = finish("god").unwrap().0;
        assert_eq!(result["verifiedArtifacts"], json!([]));
        assert_eq!(result["verification"]["result"], "waived");
    }
    assert_eq!(
        task_activity::read(&state, "draft").unwrap().0["verification"]["by"],
        "god"
    );
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn missing_dependency_waits_for_restoration_and_history_is_project_scoped() {
    let (dir, home, state) = hive_test_state("missing-dep");
    let other = dir.join("other");
    for card in [
        json!({"id":"draft","cwd":home,"assignee":"editor","status":"done","artifactVerification":{"result":"verified"},"artifacts":["file.md"]}),
        json!({"id":"private","cwd":other,"assignee":"designer","status":"done"}),
        json!({"id":"review","cwd":home,"assignee":"reviewer","status":"todo","awaitingDependencies":true,"dependsOn":["draft"]}),
    ] {
        state.hive.lock().add_task(card).unwrap();
    }
    assert!(reconcile_handoffs(&state, None).unwrap().is_empty());
    let response = task_activity::read(&state, "review").unwrap().0;
    assert_eq!(response["waitingForFiles"], "draft");
    assert_eq!(response["projectOutcomes"]["editor"]["verified"], 1);
    assert!(response["projectOutcomes"].get("designer").is_none());
    assert_eq!(state.hive.lock().inbox("reviewer").len(), 0);
    std::fs::write(home.join("file.md"), "ready").unwrap();
    assert_eq!(reconcile_handoffs(&state, None).unwrap(), vec!["review"]);
    assert!(reconcile_handoffs(&state, None).unwrap().is_empty());
    assert_eq!(state.hive.lock().inbox("reviewer").len(), 1);
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}
