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

#[tokio::test]
async fn invalid_deliverables_hold_review_until_repaired() {
    let (dir, home, state) = hive_test_state("quality");
    let req = || serde_json::from_value(json!({"taskId":"data","summary":"report"})).unwrap();
    state
        .hive
        .lock()
        .add_task(
            json!({"id":"data","status":"doing","cwd":home,"assignee":"analyst",
        "expectedArtifacts":["report.json","report.md"]}),
        )
        .unwrap();
    std::fs::write(home.join("report.json"), "{broken").unwrap();
    std::fs::write(home.join("report.md"), "  \n").unwrap();
    let error = complete_sync(&state, "analyst", req()).unwrap_err();
    assert!(error.message.contains("report.json") && error.message.contains("report.md"));
    assert!(state.hive.lock().inbox("god").is_empty());
    std::fs::write(home.join("report.json"), r#"{"count":1}"#).unwrap();
    std::fs::write(home.join("report.md"), "One delivery").unwrap();
    let _ = complete_sync(&state, "analyst", req()).unwrap();
    let _ = dispatch_sync(
        &state,
        "god",
        serde_json::from_value(json!({
            "taskId":"publish","title":"Publish","to":"editor","requiresApproved":["data"]
        }))
        .unwrap(),
    )
    .unwrap();
    let approve = || ApproveReq {
        task_id: "data".into(),
        after: vec![],
    };
    std::fs::write(home.join("report.json"), "bad").unwrap();
    assert_eq!(
        approve_sync(&state, approve()).unwrap_err().code,
        "approval_artifacts_invalid"
    );
    assert!(state.hive.lock().inbox("editor").is_empty());
    std::fs::write(home.join("report.json"), "[]").unwrap();
    for _ in 0..2 {
        let _ = approve_sync(&state, approve()).unwrap();
    }
    assert_eq!(state.hive.lock().inbox("editor").len(), 1);
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn candidates_use_current_evidence_only_and_never_assign_or_grant() {
    use axum::{
        body::{Body, to_bytes},
        http::Request,
    };
    use tower::ServiceExt;
    let (dir, home, state) = hive_test_state("choices");
    let home = home.canonicalize().unwrap();
    let god = state.broker.lock().grant_capability("god", vec![], false);
    let worker = state
        .broker
        .lock()
        .grant_capability("author", vec![], false);
    let app = crate::build_router(state.clone());
    let query = json!({"cwd":home,"requiresCapabilities":["Writing"]});
    let post = |path: &str, payload: Value, token: Option<&str>| {
        let mut r = Request::builder()
            .method("POST")
            .uri(path)
            .header("content-type", "application/json");
        if let Some(t) = token {
            r = r.header("authorization", format!("Bearer {t}"));
        }
        let app = app.clone();
        async move {
            let res = app
                .oneshot(r.body(Body::from(payload.to_string())).unwrap())
                .await
                .unwrap();
            let status = res.status();
            let body = to_bytes(res.into_body(), 100000).await.unwrap();
            (
                status,
                serde_json::from_slice::<Value>(&body).unwrap_or(Value::Null),
            )
        }
    };
    let path = "/api/v1/hive/candidates";
    let pref = "/api/v1/hive/tasks/first/preference";
    {
        let mut hive = state.hive.lock();
        let mut agents: Vec<_> = [
            "god",
            "author",
            "zeta",
            "busy",
            "held",
            "other",
            "junior",
            "worker-temp",
        ]
        .into_iter()
        .map(|id| json!({"id":id,"cwd":home,"capabilities":["writing"],"provider":"opencode"}))
        .collect();
        agents[4]["onHold"] = true.into();
        agents[5]["cwd"] = json!(dir);
        agents[6]["capabilities"] = json!(["math"]);
        hive.sync_roster(
            &agents,
            &[json!({"id":"retired","cwd":home,"capabilities":["writing"]})],
        )
        .unwrap();
        let done = json!({"id":"first","cwd":home,"assignee":"zeta","completedBy":"zeta","status":"done",
            "requiresCapabilities":["writing"],"completedAt":11,"approvedAt":12,"assignmentReceipt":"original",
            "humanQA":[{"q":"private question","a":"private response"}],
            "artifactVerification":{"result":"verified","by":"zeta","count":1}});
        for id in [
            "first",
            "waived",
            "stale",
            "elsewhere",
            "pending",
            "other-work",
        ] {
            let mut card = done.clone();
            card["id"] = json!(id);
            match id {
                "waived" => card["artifactVerification"]["result"] = json!("waived"),
                "stale" => card["approvalAfter"] = json!(["missing"]),
                "elsewhere" => card["cwd"] = json!(dir),
                "pending" => card["integrationPending"] = true.into(),
                "other-work" => card["requiresCapabilities"] = json!(["math"]),
                _ => (),
            }
            hive.add_task(card).unwrap();
        }
        hive.add_task(json!({"id":"open","assignee":"busy","status":"doing","cwd":home}))
            .unwrap();
    }
    let before = state.hive.lock().tasks();
    let archived = json!({"tasks":[before["tasks"][0].clone(),
        json!({"id":"past","cwd":home,"assignee":"zeta","status":"failed","requiresCapabilities":["writing"]})]});
    std::fs::write(home.join("hive/tasks-archive.json"), archived.to_string()).unwrap();
    let (status, choices) = post(path, query.clone(), Some(&god)).await;
    assert_eq!(status, StatusCode::OK, "{choices}");
    assert_eq!(choices["candidates"].as_array().unwrap().len(), 2);
    let best = &choices["candidates"][0];
    assert_eq!(best["id"], "zeta");
    assert_eq!(best["evidence"]["approvedMatches"], 1);
    assert_eq!(best["evidence"]["answered"], 4);
    assert_eq!(best["evidence"]["failedMatches"], 1);
    assert_eq!(best["evidence"]["completed"], 4);
    assert_eq!(best["evidence"]["approved"], 3);
    assert_eq!(best["evidence"]["waived"], 1);
    assert!(!choices.to_string().contains("private"));
    assert_eq!(
        post(path, query.clone(), Some(&worker)).await.0,
        StatusCode::FORBIDDEN
    );
    let mcp = post(
        path,
        json!({"cwd":home,"requiresMcp":["unavailable"]}),
        Some(&god),
    )
    .await
    .1;
    assert_eq!(mcp["candidates"], json!([]));
    assert_eq!(state.hive.lock().tasks(), before);
    assert!(state.hive.lock().inbox("zeta").is_empty());
    let feedback =
        json!({"receipt":"original","completedAt":11,"preference":"avoid","previous":null});
    for token in [&worker, &god] {
        assert_eq!(
            post(pref, feedback.clone(), Some(token)).await.0,
            StatusCode::FORBIDDEN
        );
    }
    let mut stale = feedback.clone();
    stale["receipt"] = json!("old");
    assert_eq!(post(pref, stale, None).await.0, StatusCode::CONFLICT);
    assert_eq!(post(pref, feedback.clone(), None).await.0, StatusCode::OK);
    *state.hive.lock() = md_hive::manager::HiveManager::new(Some(home.clone()));
    let choices = post(path, query.clone(), Some(&god)).await.1;
    assert_eq!(choices["candidates"][0]["id"], "author");
    assert_eq!(choices["candidates"][1]["evidence"]["avoid"], 1);
    let mut clear = feedback;
    clear["preference"] = Value::Null;
    assert_eq!(
        post(pref, clear.clone(), None).await.0,
        StatusCode::CONFLICT
    );
    clear["previous"] = json!("avoid");
    assert_eq!(post(pref, clear, None).await.0, StatusCode::OK);
    assert_eq!(
        post(path, query, Some(&god)).await.1["candidates"][0]["id"],
        "zeta"
    );
    assert!(
        check_managed_fields(
            &Map::from_iter([("projectPreference".into(), json!("prefer"))]),
            None
        )
        .is_err()
    );
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn deferred_release_honors_holds_and_serializes_one_owners_ready_cards() {
    let (dir, home, state) = hive_test_state("deferred-holds");
    {
        let mut hive = state.hive.lock();
        hive.add_task(json!({"id":"source","status":"done"}))
            .unwrap();
        for (id, owner) in [
            ("first", "editor"),
            ("second", "editor"),
            ("other", "designer"),
        ] {
            hive.add_task(
                json!({"id":id,"status":"todo","assignee":owner,"awaitingDependencies":true,
                "dependsOn":["source"]}),
            )
            .unwrap();
        }
    }
    state.control.lock().pause("editor", true);
    assert_eq!(
        reconcile_handoffs(&state, Some("source")).unwrap(),
        ["other"]
    );
    assert!(state.hive.lock().inbox("editor").is_empty());
    state.control.lock().pause("editor", false);
    assert_eq!(reconcile_handoffs(&state, None).unwrap(), ["first"]);
    *state.hive.lock() = md_hive::manager::HiveManager::new(Some(home));
    assert!(reconcile_handoffs(&state, None).unwrap().is_empty());
    assert_eq!(state.hive.lock().inbox("editor").len(), 1);
    assert_eq!(state.hive.lock().inbox("designer").len(), 1);
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn floor_records_delivery_failure_for_completed_card_without_private_payload() {
    let (dir, _, state) = hive_test_state("handoff-summary");
    {
        let mut hive = state.hive.lock();
        hive.add_task(
            json!({"id":"done-review","status":"done","assignee":"editor","completedBy":"editor",
        "summary":"private result","pendingReport":"private-receipt",
        "handoffRecovery":{"receipt":"private-receipt","attempts":3}}),
        )
        .unwrap();
    }
    let status = floor_status(State(state), HeaderMap::new()).await.unwrap().0;
    let delivery = &status["coordination"];
    assert_eq!(delivery["needsReview"], 1);
    assert_eq!(delivery["attention"][0]["id"], "done-review");
    assert_eq!(delivery["attention"][0]["recipient"], "god");
    assert!(!delivery.to_string().contains("private"));
    std::fs::remove_dir_all(dir).unwrap();
}

#[test]
fn delivery_summary_counts_only_current_recoveries_and_caps_attention() {
    let mut tasks: Vec<Value> = (0..25)
        .map(|i| {
            json!({
                "id":format!("card-{i}"), "assignee":"owner", "status":"doing",
                "pendingHandoff":"current","handoffRecovery":{"receipt":"current","attempts":3}
            })
        })
        .collect();
    tasks[0]["handoffRecovery"]["receipt"] = json!("stale");
    tasks[1]["handoffRecovery"]["attempts"] = json!(1);
    let summary = json!(coordination_health::observe(&json!({"tasks":tasks}), true, Some([0; 4])));
    assert_eq!(summary["pendingAssignments"], 25);
    assert_eq!(summary["retrying"], 1);
    assert_eq!(summary["needsReview"], 23);
    assert_eq!(summary["attention"].as_array().unwrap().len(), 20);
    assert_eq!(summary["attention"][0]["id"], "card-2");
}

fn queue_health(state: &AppState) -> md_core::domain::FlowNodeHealth {
    crate::routes_diagnostics::build_flow_health_snapshot(state)
        .nodes.into_iter().find(|n| n.id == "queue_dag").unwrap()
}

#[tokio::test]
async fn coordination_health_surfaces_failed_reports_in_advance_and_clears_on_delivery() {
    use md_core::domain::FlowHealthLevel;
    let (dir, _, state) = hive_test_state("health-report");
    state.hive.lock().add_task(json!({"id":"review","status":"done","assignee":"designer",
        "completedBy":"designer","summary":"private result","pendingReport":"private-token",
        "handoffRecovery":{"receipt":"private-token","attempts":3}})).unwrap();
    let before = state.hive.lock().tasks();
    let queue = queue_health(&state);
    assert_eq!(queue.level, FlowHealthLevel::Red);
    let status = floor_status(State(state.clone()), HeaderMap::new()).await.unwrap().0;
    let metrics = queue.metrics.unwrap();
    assert_eq!(metrics["coordination"], status["coordination"]);
    assert_eq!(metrics["coordination"]["attention"][0]["recipient"], "god");
    assert!(!metrics.to_string().contains("private"));
    assert_eq!(before, state.hive.lock().tasks());
    state.hive.lock().patch_task("review", &Map::from_iter([
        ("pendingReport".into(), Value::Null)
    ])).unwrap();
    assert_eq!(queue_health(&state).level, FlowHealthLevel::Green);
    std::fs::remove_dir_all(dir).ok();
}

#[tokio::test]
async fn coordination_health_never_replays_an_uncertain_provider_submission() {
    use md_core::domain::FlowHealthLevel;
    let (dir, _, state) = hive_test_state("health-uncertain");
    let item = {
        let db = state.db.lock();
        let row = db.enqueue_outbound(md_db::EnqueueRequest {
            agent_id:"designer".into(),kind:md_db::QueueItemKind::Human,priority:None,
            text:"private prompt".into(),source:"human".into(),provider_hint:None,
            precondition:None,dedupe_key:None,meta_json:None,now_ms:1000,
        }).unwrap();
        db.claim_next_outbound("designer",1100).unwrap().unwrap();
        db.hold_outbound_uncertain(&row.id, "private error",1200).unwrap();
        row
    };
    for _ in 0..2 {
        let queue = queue_health(&state);
        assert_eq!(queue.level, FlowHealthLevel::Red);
        let metrics = queue.metrics.unwrap();
        assert_eq!(metrics["coordination"]["uncertain"], 1);
        assert!(!metrics.to_string().contains("private"));
        assert!(state.db.lock().claim_next_outbound("designer",1300).unwrap().is_none());
    }
    assert!(state.db.lock().mark_uncertain_delivered(&item.id,"evidence",1400).unwrap());
    assert_eq!(queue_health(&state).level, FlowHealthLevel::Green);
    std::fs::remove_dir_all(dir).ok();
}

#[tokio::test]
async fn coordination_health_distinguishes_corruption_from_an_empty_or_repaired_floor() {
    use md_core::domain::FlowHealthLevel;
    let (tmp, home, state) = hive_test_state("health-corruption");
    let path = state.hive.lock().ensure_hive().unwrap().join("tasks.json");
    assert_eq!(queue_health(&state).level, FlowHealthLevel::Green);
    assert!(path.starts_with(home));
    std::fs::write(&path,b"{").unwrap();
    let broken = queue_health(&state);
    assert_eq!(broken.level,FlowHealthLevel::Red);
    assert_eq!(broken.metrics.unwrap()["coordination"]["ledgerAvailable"],false);
    assert_eq!(std::fs::read(&path).unwrap(),b"{");
    std::fs::write(&path,br#"{"tasks":[]}"#).unwrap();
    assert_eq!(queue_health(&state).level,FlowHealthLevel::Green);
    std::fs::remove_dir_all(tmp).ok();
}

#[tokio::test]
async fn temp_completion_rejects_message_receipts_and_recovers_the_launch_protocol() {
    let (dir, home, state) = hive_test_state("temp-receipt");
    for (worker, mode, recipient) in [
        ("worker-report", "outbox", "god"),
        ("worker-agent", "outbox", "editor"),
        ("worker-final", "runner", "god"),
    ] {
        {
            let mut hive = state.hive.lock();
            hive.register_worker(
                worker,
                Map::from_iter([
                    ("isTemp".into(), json!(true)),
                    (
                        "tempLaunch".into(),
                        json!({"taskId":worker,"completionMode":mode,"requestedBy":recipient}),
                    ),
                ]),
            )
            .unwrap();
            hive.add_task(json!({"id":worker,"assignee":worker,"tempOwner":worker,"status":"doing","receiptRequired":true})).unwrap();
        }
        let report = |caller: &str, receipt: Option<&str>| {
            complete_sync(
                &state,
                caller,
                serde_json::from_value(json!({
                    "taskId":worker, "summary":"tested", "assignmentReceipt":receipt
                }))
                .unwrap(),
            )
            .unwrap_err()
        };
        assert_eq!(report("former-owner", None).code, "assignment_changed");
        let god = report("god", None);
        assert_eq!(god.code, "temp_report_required");
        assert!(!god.message.contains("outbox/"));
        let error = report(worker, Some("msg-1b2f"));
        assert_eq!(error.code, "temp_report_required");
        assert_eq!(report(worker, None).message, error.message);
        assert!(error.message.contains("No task receipt"));
        assert!(error.message.contains(recipient));
        if mode == "runner" {
            assert!(error.message.contains("final response"));
            assert!(!error.message.contains("done-"));
        } else {
            let path = home.join(format!("hive/agents/{worker}/outbox/done-{worker}.json"));
            assert!(error.message.contains(path.to_str().unwrap()));
            let body: Value = serde_json::from_str(error.message.lines().last().unwrap()).unwrap();
            assert_eq!(body["to"], recipient);
            assert_eq!(body["act"], "done");
        }
        assert_eq!(
            state.hive.lock().tasks()["tasks"]
                .as_array()
                .unwrap()
                .last()
                .unwrap()["status"],
            "doing"
        );
        let mut headers = HeaderMap::new();
        let token = state.broker.lock().grant_capability(worker, vec![], false);
        headers.insert("authorization", format!("Bearer {token}").parse().unwrap());
        let status = async || {
            floor_status(State(state.clone()), headers.clone())
                .await
                .unwrap()
                .0
        };
        assert_eq!(status().await["tempCompletion"], error.message);
        for patch in [
            json!({"humanQA":[{"q":"Need approval"}]}),
            json!({"humanQA":[],"stoppedAt":123}),
            json!({"stoppedAt":null,"status":"blocked"}),
        ] {
            state
                .hive
                .lock()
                .patch_task(worker, patch.as_object().unwrap())
                .unwrap();
            assert_eq!(report(worker, Some("msg-1b2f")).code, "task_inactive");
            assert!(status().await.get("tempCompletion").is_none());
        }
        state
            .hive
            .lock()
            .patch_task(
                worker,
                json!({"status":"doing","assignee":"replacement"})
                    .as_object()
                    .unwrap(),
            )
            .unwrap();
        assert!(status().await.get("tempCompletion").is_none());
        assert_eq!(report(worker, None).code, "assignment_changed");
    }
    std::fs::remove_dir_all(dir).unwrap();
}

#[tokio::test]
async fn one_image_handoff_and_one_artifact_across_retry_and_late_mail() {
    let (dir, home, state) = hive_test_state("image-handoff");
    let project = home.join("hive/projects/magazine");
    std::fs::create_dir_all(&project).unwrap();
    let path = project.join("cover.png");
    state
        .hive
        .lock()
        .sync_roster(
            &[json!({"id":"designer","name":"Designer","provider":"opencode","cwd":project})],
            &[],
        )
        .unwrap();
    let request = |id: &str, file: &str| {
        serde_json::from_value(json!({
        "taskId":id,"to":"designer","title":"Draw cover","body":"Full visual brief","expectedArtifacts":[file]
    })).unwrap()
    };
    let first = dispatch_sync(&state, "god", request("cover-1", "cover.png"))
        .unwrap()
        .0;
    let repeat = dispatch_sync(&state, "god", request("cover-1", "cover.png"))
        .unwrap()
        .0;
    assert_eq!(
        first["task"]["assignmentReceipt"],
        repeat["task"]["assignmentReceipt"]
    );
    assert_eq!(state.hive.lock().inbox("designer").len(), 1);
    std::fs::write(&path, deliverables::PNG_HEADER).unwrap();
    let finish = || {
        serde_json::from_value(json!({
            "taskId":"cover-1","assignmentReceipt":first["task"]["assignmentReceipt"],
            "summary":"Verified","artifacts":[path,"./cover.png","cover.png"]
        }))
        .unwrap()
    };
    let done = complete_sync(&state, "designer", finish()).unwrap().0;
    assert_eq!(done["verification"]["count"], 1);
    assert_eq!(done["verifiedArtifacts"], json!(["cover.png"]));
    assert_eq!(
        complete_sync(&state, "designer", finish()).unwrap().0["alreadyDone"],
        true
    );
    let reports = state.hive.lock().inbox("god");
    assert_eq!(reports.len(), 1);
    assert_eq!(
        reports[0]["body"]
            .as_str()
            .unwrap()
            .matches("cover.png")
            .count(),
        1
    );
    let again =
        dispatch_sync(&state, "god", request("cover-fix", path.to_str().unwrap())).unwrap_err();
    assert_eq!(again.code, "image_output_in_use");
    let mut revision: DispatchReq = request("revision", "new-cover.png");
    // A second available resident can take an explicit revision even while the first is wrapping up.
    revision.to = "editor".into();
    state
        .hive
        .lock()
        .register_worker("editor", Map::from_iter([("cwd".into(), json!(project))]))
        .unwrap();
    revision.follows_up = Some("cover-1".into());
    assert_eq!(
        dispatch_sync(&state, "god", revision).unwrap().0["task"]["status"],
        "doing"
    );
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).ok();
}

#[tokio::test]
async fn supplemental_task_request_cannot_replay_the_assignment() {
    let (dir, home, state) = hive_test_state("brief-replay");
    let root = home.join("hive");
    let outbox = root.join("agents/god/outbox");
    std::fs::create_dir_all(&outbox).unwrap();
    state.hive.lock().add_task(json!({"id":"aktuel-ig-post","assignee":"designer","status":"doing","assignmentReceipt":"assignment-first"})).unwrap();
    let mail = json!({"from":"god","to":"designer","act":"request","subject":"Full brief for task aktuel-ig-post — Aktüel","body":"Replace the previous brief"});
    let mut other = mail.clone();
    other["subject"] = json!("Full brief for task aktuel-ig-post-2");
    let mut info = mail.clone();
    info["act"] = json!("inform");
    let mut linked = other.clone();
    linked["work"] = json!("aktuel-ig-post");
    for (name, msg) in [
        ("extra", &mail),
        ("linked", &linked),
        ("info", &info),
        ("other", &other),
    ] {
        std::fs::write(outbox.join(format!("{name}.json")), msg.to_string()).unwrap();
    }
    crate::hive_poller_wake::process_outboxes_tick(&state);
    let inbox = state.hive.lock().inbox("designer");
    assert_eq!(
        inbox.len(),
        2,
        "only unrelated mail and genuine information should arrive"
    );
    assert!(inbox.iter().any(|m| m["act"] == "inform"));
    assert!(inbox.iter().any(|m| m["subject"] == other["subject"]));
    for status in ["doing", "done", "blocked"] {
        let tasks = [
            json!({"id":"aktuel-ig-post","assignee":"designer","status":status,"assignmentReceipt":"assignment-first"}),
        ];
        assert!(stale_assignment(&mail, &tasks, "designer"));
        assert!(stale_assignment(&linked, &tasks, "designer"));
        assert!(!stale_assignment(&info, &tasks, "designer"));
        assert!(!stale_assignment(&other, &tasks, "designer"));
    }
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).ok();
}
