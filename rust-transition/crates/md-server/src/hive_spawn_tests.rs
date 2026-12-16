use super::*;
use serde_json::json;

#[tokio::test]
async fn rejected_temp_attempts_preserve_recovery_details_and_retry_without_a_card() {
    let (dir, home, mut state) =
        crate::routes_hive::tests::hive_test_state("temp-launch-recovery");
    state.config.lock().update(json!({
        "godProvider": "opencode", "orchestratorMaySpawn": true,
    })).unwrap();
    state.temp_launch_commands.push("/bin/cat".into());
    let project = home.join("hive/projects/research");
    let requests = home.join("hive/spawn-requests");
    std::fs::create_dir_all(&project).unwrap();
    std::fs::create_dir_all(&requests).unwrap();
    let valid = json!({
        "provider": "opencode", "objective": "Find sources and write research.md",
        "agentFile": "research-analyst", "cwd": project, "command": "/bin/cat",
        "isolate": false, "requiresCapabilities": ["research"], "requiresMcp": ["fetch"],
    });
    let submit = |name: &str, request: &Value| {
        let path = requests.join(format!("{name}.json"));
        std::fs::write(&path, request.to_string()).unwrap();
        process_spawn_requests(&state);
        assert!(!path.exists(), "request should have a receipt");
    };
    let mut missing_card = valid.clone();
    missing_card["taskId"] = json!("uncreated-research");
    submit("missing-card", &missing_card);
    let receipt = requests.join(".failed/missing-card.json");
    let original = std::fs::read_to_string(&receipt).unwrap();
    assert!(original.contains("omit taskId"));
    assert!(original.contains("uncreated-research"));

    submit("missing-card", &valid);
    assert_eq!(std::fs::read_to_string(&receipt).unwrap(), original);
    assert!(state.workers.lock().is_empty());
    assert!(state.hive.lock().tasks()["tasks"].as_array().unwrap().is_empty());

    let mut wrong_fields = valid.clone();
    wrong_fields["requiresCapabilities"] = json!(["research", "fetch", "web archiving"]);
    submit("wrong-fields", &wrong_fields);
    let rejected: Value = serde_json::from_str(
        &std::fs::read_to_string(requests.join(".failed/wrong-fields.json")).unwrap(),
    ).unwrap();
    let error = rejected["error"].as_str().unwrap();
    assert!(error.contains("Declared capabilities: research"));
    assert!(error.contains("deliverables in objective"));
    assert!(error.contains("requiresMcp for configured MCP IDs such as fetch"));

    submit("corrected", &valid);
    let accepted: Value = serde_json::from_str(
        &std::fs::read_to_string(requests.join(".done/corrected.json")).unwrap(),
    ).unwrap();
    let id = accepted["taskId"].as_str().unwrap();
    assert_eq!(accepted["workerId"], "worker-corrected");
    let ledger = state.hive.lock().tasks();
    let cards = ledger["tasks"].as_array().unwrap();
    assert_eq!(cards.len(), 1);
    assert_eq!(cards[0]["id"], id);
    assert_eq!(cards[0]["assignee"], "worker-corrected");
    assert_eq!(cards[0]["requiresCapabilities"], json!(["research"]));
    assert_eq!(cards[0]["requiresMcp"], json!(["fetch"]));
    state.pty.kill_all();
    std::fs::remove_dir_all(dir).ok();
}
