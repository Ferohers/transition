use super::*;
use serde_json::json;

#[tokio::test]
async fn resident_first_checks_raw_spawns_and_transfers_without_changing_scope() {
    let (dir, home, mut state) = crate::routes_hive::tests::hive_test_state("resident-first");
    state
        .config
        .lock()
        .update(json!({"godProvider":"opencode","orchestratorMaySpawn":true}))
        .unwrap();
    state.temp_launch_commands.push("/bin/cat".into());
    let old = home.join("hive/projects/agents/designer");
    let project = home.join("hive/projects/post");
    let requests = home.join("hive/spawn-requests");
    for folder in [&old, &project, &requests] {
        std::fs::create_dir_all(folder).unwrap();
    }
    let roster: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
        "agents":[{"id":"designer","cwd":old,"provider":"opencode","capabilities":["social graphics","graphics","layout"]}],
        "archived":[],"restorable":[]
    })).unwrap();
    assert!(state.roster.lock().write(Some(&home), &roster).ok);
    state.hive.lock().sync_roster(&roster.agents, &[]).unwrap();
    let query = |cwd: &std::path::Path, mcp: &[&str]| {
        let query = serde_json::from_value(
            json!({"cwd":cwd,"requiresCapabilities":["graphics"],"requiresMcp":mcp}),
        )
        .unwrap();
        compare(&state, query).unwrap().0
    };
    assert_eq!(query(&project, &[])["transferable"][0]["id"], "designer");
    assert_eq!(query(&old, &[])["candidates"][0]["id"], "designer");
    // An omitted row can come back asleep during restoration. The synthetic
    // archive stop must not disqualify it from delegation or transfer.
    state.hive.lock().sync_roster(&[], &[]).unwrap();
    let mut restored = roster.agents.clone();
    restored[0]["sleeping"] = json!(true);
    state.hive.lock().sync_roster(&restored, &[]).unwrap();
    assert_eq!(query(&project, &[])["transferable"][0]["id"], "designer");
    assert_eq!(query(&old, &[])["candidates"][0]["id"], "designer");
    assert_eq!(
        query(&project, &["missing-tool"])["excluded"]["designer"],
        "mcp"
    );
    assert_eq!(query(&home, &[])["transferable"], json!([]));
    let dispatch:DispatchReq=serde_json::from_value(json!({"taskId":"poster","to":"designer","title":"Check skills","requiresCapabilities":["video"]})).unwrap();
    assert_eq!(
        verify_move(&state, &dispatch).unwrap_err().code,
        "capability_mismatch"
    );
    state.control.lock().pause("designer", true);
    assert_eq!(query(&project, &[])["excluded"]["designer"], "busy_or_held");
    let task = serde_json::from_value(
        json!({"taskId":"poster","to":"designer","title":"Create poster","cwd":old}),
    )
    .unwrap();
    assert_eq!(
        dispatch_sync(&state, "god", task).unwrap_err().code,
        "resident_unavailable"
    );
    state.control.lock().pause("designer", false);
    let mut req = json!({"agentFile":"graphic-designer","objective":"Make a poster","command":"/bin/cat","provider":"opencode",
        "cwd":project,"isolate":false,"requiresCapabilities":["graphics"]});
    let submit = |name: &str, req: &Value| {
        std::fs::write(requests.join(format!("{name}.json")), req.to_string()).unwrap();
        crate::hive_spawn_hire::process_spawn_requests(&state);
    };
    submit("duplicate", &req);
    let failed = std::fs::read_to_string(requests.join(".failed/duplicate.json")).unwrap();
    assert!(
        failed.contains("designer") && failed.contains("assign-project"),
        "{failed}"
    );
    assert!(state.workers.lock().is_empty());
    assert_eq!(
        state.hive.lock().registry()["agents"]["designer"]["cwd"],
        json!(old)
    );
    let mut managed = req.clone();
    let fields = managed.as_object_mut().unwrap();
    for key in ["provider", "command", "isolate"] {
        fields.remove(key);
    }
    managed["requestId"] = json!("managed");
    let enqueue = |doc: &Value| {
        crate::hive_spawn_hire::enqueue_managed_temp(
            &state,
            serde_json::from_value(doc.clone()).unwrap(),
        )
    };
    enqueue(&managed).unwrap();
    crate::hive_spawn_hire::process_spawn_requests(&state);
    assert_eq!(
        crate::hive_spawn_hire::lookup_managed_temp(&state, "managed").unwrap()["state"],
        "rejected"
    );
    managed["tempReason"] = json!("parallel");
    assert_eq!(
        enqueue(&managed).unwrap_err().code,
        "temp_request_id_in_use"
    );
    req["tempReason"] = json!("anything");
    submit("unrecognized", &req);
    assert!(requests.join(".failed/unrecognized.json").exists());
    req["tempReason"] = json!("parallel");
    submit("separate", &req);
    let ledger = state.hive.lock().tasks();
    let card = &ledger["tasks"][0];
    assert_eq!(card["staffing"]["reason"], "parallel", "{ledger}");
    assert_eq!(card["staffing"]["residents"]["designer"], "transferable");
    assert_eq!(card["assignee"], "worker-separate");
    let events =
        md_hive::task_history::recent(&home.join("hive"), card["id"].as_str().unwrap()).unwrap();
    assert_eq!(events[0]["staffing"], card["staffing"]);
    assert!(!events[0].to_string().contains("Make a poster"));
    assert!(
        check_managed_fields(
            json!({"staffing":{"reason":"parallel"}})
                .as_object()
                .unwrap(),
            None
        )
        .is_err()
    );
    state.pty.kill_all();
    std::fs::remove_dir_all(dir).ok();
}

#[tokio::test]
async fn answered_deferred_card_keeps_its_owner_without_reselecting_busy_worker() {
    let (dir, home, state) = crate::routes_hive::tests::hive_test_state("deferred-owner");
    state
        .hive
        .lock()
        .sync_roster(
            &[json!({"id":"editor","provider":"opencode","cwd":home})],
            &[],
        )
        .unwrap();
    let request = DispatchReq {
        task_id: Some("review".into()),
        title: "Review".into(),
        to: "editor".into(),
        depends_on: vec!["draft".into()],
        ..Default::default()
    };
    let initial = dispatch_sync(&state, "editor", request.clone()).unwrap().0;
    assert_eq!(initial["deferred"], true);
    {
        let mut hive = state.hive.lock();
        hive.send_message(
            json!({"to":"editor","act":"inform","subject":"Answer: Review","body":"Proceed"}),
            "human",
        )
        .unwrap();
        hive.add_task(json!({"id":"draft","title":"Draft","status":"done"}))
            .unwrap();
    }
    let mut changed = request.clone();
    changed.title = "Different job".into();
    assert_eq!(
        dispatch_sync(&state, "editor", changed).unwrap_err().code,
        "resident_unavailable"
    );
    state.control.lock().pause("editor", true);
    assert!(dispatch_sync(&state, "editor", request.clone()).is_err());
    state.control.lock().pause("editor", false);
    let resumed = dispatch_sync(&state, "editor", request.clone()).unwrap().0;
    assert_eq!(resumed["task"]["staffing"], initial["task"]["staffing"]);
    let retry = dispatch_sync(&state, "editor", request).unwrap().0;
    assert_eq!(
        retry["task"]["assignmentReceipt"],
        resumed["task"]["assignmentReceipt"]
    );
    assert_eq!(
        state
            .hive
            .lock()
            .inbox("editor")
            .iter()
            .filter(|m| m["work"] == "review")
            .count(),
        1
    );
    state.delivery.clear_all();
    std::fs::remove_dir_all(dir).unwrap();
}
