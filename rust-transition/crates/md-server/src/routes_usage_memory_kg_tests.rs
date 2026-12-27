use super::*;

#[test]
fn antigravity_quota_converts_tagged_windows_and_rejects_invalid_data() {
    let result = json!({
        "status": "SUCCESS",
        "command": { "name": "usage", "data": { "groups": [
            { "name": "Gemini Models", "buckets": [
                { "window": "weekly", "remaining_fraction": 0.55, "reset_time": "2026-12-03T11:47:38Z" },
                { "window": "5h", "remaining_fraction": 0.0 },
                { "window": "5h", "remaining_fraction": 1.25 },
                { "window": "credits", "remaining_fraction": 0.2 },
            ] },
            { "name": "Claude and GPT models", "buckets": [
                { "window": "5h", "remaining_fraction": 1.0 },
            ] },
        ] } },
    });
    let windows = antigravity_quota_windows(&result.to_string().into_bytes());
    assert_eq!(windows.len(), 3);
    assert_eq!(windows[0]["group"], "Gemini Models");
    assert_eq!(windows[0]["kind"], "weekly");
    assert!((windows[0]["usedPercent"].as_f64().unwrap() - 45.0).abs() < 0.001);
    assert_eq!(windows[0]["resetsAt"], 1796298458000_i64);
    assert_eq!(windows[1]["usedPercent"], 100.0);
    assert!(windows[1]["resetsAt"].is_null());
    assert_eq!(windows[2]["group"], "Claude and GPT models");
    assert_eq!(windows[2]["usedPercent"], 0.0);
    assert!(antigravity_quota_windows(b"{\"status\":\"SUCCESS\",\"response\":\"response text\"}").is_empty());
}

#[test]
fn opencode_usage_respects_min_updated_ms_and_session_id() {
    let dir = std::env::temp_dir().join(format!(
        "md-oc-usage-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    std::fs::create_dir_all(&dir).unwrap();
    let db_path = dir.join("opencode.db");
    let conn = rusqlite::Connection::open(&db_path).unwrap();
    conn.execute_batch(
        "CREATE TABLE session (id TEXT PRIMARY KEY, directory TEXT NOT NULL, time_updated INTEGER NOT NULL);
         CREATE TABLE message (id TEXT PRIMARY KEY, session_id TEXT NOT NULL, time_created INTEGER NOT NULL, data TEXT NOT NULL);",
    )
    .unwrap();
    conn.execute(
        "INSERT INTO session (id, directory, time_updated) VALUES (?1, ?2, ?3)",
        rusqlite::params!["ses-old", "/tmp/acme", 1_000_000i64],
    )
    .unwrap();
    conn.execute(
        "INSERT INTO message (id, session_id, time_created, data) VALUES (?1, ?2, ?3, ?4)",
        rusqlite::params![
            "m-old",
            "ses-old",
            1_000_000i64,
            r#"{"role":"assistant","modelID":"m1","cost":0.1,"finish":"stop","time":{"completed":1000500},"tokens":{"input":120000,"output":500,"cache":{"read":18000,"write":0},"total":138500}}"#
        ],
    )
    .unwrap();

    // Fallback without session_id is blocked when session predates agent launch (`min_updated_ms`).
    assert!(read_opencode_usage_from_db(&db_path, "/tmp/acme", None, true, Some(2_000_000)).is_none());
    // Exact session_id still resolves if explicitly provided.
    let (u_exact, ctx_exact) =
        read_opencode_usage_from_db(&db_path, "/tmp/acme", Some("ses-old"), true, Some(2_000_000))
            .unwrap();
    assert_eq!(u_exact.input_tokens, 120_000);
    assert_eq!(ctx_exact, Some(138_500));

    // New session updated after agent start is picked up normally.
    conn.execute(
        "INSERT INTO session (id, directory, time_updated) VALUES (?1, ?2, ?3)",
        rusqlite::params!["ses-new", "/tmp/acme", 2_005_000i64],
    )
    .unwrap();
    conn.execute(
        "INSERT INTO message (id, session_id, time_created, data) VALUES (?1, ?2, ?3, ?4)",
        rusqlite::params![
            "m-new",
            "ses-new",
            2_005_000i64,
            r#"{"role":"assistant","modelID":"m2","cost":0.01,"finish":"stop","time":{"completed":2005500},"tokens":{"input":400,"output":50,"total":450}}"#
        ],
    )
    .unwrap();
    // Mid-stream incomplete step must not overwrite completed context tokens.
    conn.execute(
        "INSERT INTO message (id, session_id, time_created, data) VALUES (?1, ?2, ?3, ?4)",
        rusqlite::params![
            "m-streaming",
            "ses-new",
            2_006_000i64,
            r#"{"role":"assistant","modelID":"m2","tokens":{"input":12,"output":0,"total":12}}"#
        ],
    )
    .unwrap();
    let (u_new, ctx_new) =
        read_opencode_usage_from_db(&db_path, "/tmp/acme", None, true, Some(2_000_000))
            .unwrap();
    assert_eq!(u_new.input_tokens, 412);
    assert_eq!(ctx_new, Some(450));

    let models_path = dir.join("models.json");
    std::fs::write(
        &models_path,
        serde_json::json!({
            "opencode": {
                "models": {
                    "hy4-flash-free": { "limit": { "context": 1_048_576, "output": 65_536 } },
                    "kimi-k2.5-free": { "limit": { "context": 262_144, "output": 262_144 } }
                }
            }
        })
        .to_string(),
    )
    .unwrap();
    assert_eq!(
        opencode_model_context_limit_from_path(&models_path, Some("opencode"), "hy4-flash-free"),
        1_048_576
    );
    assert_eq!(
        opencode_model_context_limit_from_path(&models_path, None, "kimi-k2.5-free"),
        262_144
    );
    assert_eq!(
        opencode_model_context_limit_from_path(&models_path, None, "unknown-model"),
        200_000
    );

    // OpenCode 2.4.2 session_v2 + session_message support.
    conn.execute_batch(
        "CREATE TABLE session_v2 (id TEXT PRIMARY KEY, directory TEXT NOT NULL, model TEXT, time_updated INTEGER NOT NULL);
         CREATE TABLE session_message (id TEXT PRIMARY KEY, session_id TEXT NOT NULL, type TEXT NOT NULL, seq INTEGER NOT NULL, time_created INTEGER NOT NULL, data TEXT NOT NULL);",
    )
    .unwrap();
    conn.execute(
        "INSERT INTO session_v2 (id, directory, model, time_updated) VALUES (?1, ?2, ?3, ?4)",
        rusqlite::params![
            "ses-v2",
            "/tmp/acme",
            r#"{"id":"hy4-flash-free","providerID":"opencode"}"#,
            2_020_000i64
        ],
    )
    .unwrap();
    conn.execute(
        "INSERT INTO session_message (id, session_id, type, seq, time_created, data) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        rusqlite::params![
            "mv2-1",
            "ses-v2",
            "assistant",
            1i64,
            2_020_000i64,
            r#"{"time":{"created":2020000,"completed":2020500},"model":{"id":"hy4-flash-free","providerID":"opencode"},"finish":"stop","cost":0,"tokens":{"input":1000,"output":200,"reasoning":50,"cache":{"read":50000,"write":0}}}"#
        ],
    )
    .unwrap();
    conn.execute(
        "INSERT INTO session_message (id, session_id, type, seq, time_created, data) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        rusqlite::params![
            "mv2-streaming",
            "ses-v2",
            "assistant",
            2i64,
            2_021_000i64,
            r#"{"time":{"created":2021000},"model":{"id":"hy4-flash-free","providerID":"opencode"},"tokens":{"input":10,"output":0,"reasoning":0,"cache":{"read":0,"write":0}}}"#
        ],
    )
    .unwrap();
    let (u_v2, ctx_v2) =
        read_opencode_usage_from_db(&db_path, "/tmp/acme", None, true, Some(2_000_000))
            .unwrap();
    assert_eq!(u_v2.model.as_deref(), Some("hy4-flash-free"));
    assert_eq!(u_v2.cache_read_tokens, 50_000);
    assert_eq!(ctx_v2, Some(51_250));

    // Claimed sessions must be excluded from cwd fallback for sibling agents.
    let mut excluded = std::collections::HashSet::new();
    excluded.insert("ses-v2".to_string());
    let (picked_id, _, _) = read_opencode_usage_from_db_excluding(
        &db_path,
        "/tmp/acme",
        None,
        true,
        Some(2_000_000),
        &excluded,
    )
    .unwrap();
    assert_eq!(picked_id, "ses-new");

    std::fs::remove_dir_all(&dir).ok();
}

#[test]
fn resolve_opencode_db_path_prefers_opencode_db_then_xdg_then_home() {
    use std::ffi::OsStr;
    use std::path::PathBuf;

    let home = std::path::Path::new("/Users/tester");
    assert_eq!(
        resolve_opencode_db_path_with(
            Some(OsStr::new("/custom/opencode.db")),
            Some(OsStr::new("/xdg/data")),
            Some(home),
        ),
        Some(PathBuf::from("/custom/opencode.db"))
    );
    assert_eq!(
        resolve_opencode_db_path_with(
            Some(OsStr::new("rel/opencode.db")),
            Some(OsStr::new("/xdg/data")),
            Some(home),
        ),
        Some(PathBuf::from("/Users/tester/rel/opencode.db"))
    );
    assert_eq!(
        resolve_opencode_db_path_with(None, Some(OsStr::new("/xdg/data")), Some(home)),
        Some(PathBuf::from("/xdg/data/opencode/opencode.db"))
    );
    assert_eq!(
        resolve_opencode_db_path_with(Some(OsStr::new("")), Some(OsStr::new("")), Some(home)),
        Some(PathBuf::from("/Users/tester/.local/share/opencode/opencode.db"))
    );
}

#[test]
fn collect_agent_usage_and_context_rows_returns_single_pass_usage_and_context() {
    let dir = std::env::temp_dir().join(format!(
        "md-usage-single-pass-{}",
        std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos()
    ));
    let ws = dir.join("acme");
    std::fs::create_dir_all(&ws).unwrap();
    let db_path = dir.join("opencode.db");
    let conn = rusqlite::Connection::open(&db_path).unwrap();
    conn.execute_batch(
        "CREATE TABLE session_v2 (id TEXT PRIMARY KEY, directory TEXT, model TEXT, time_updated INTEGER);
         CREATE TABLE session_message (id TEXT PRIMARY KEY, session_id TEXT, type TEXT, seq INTEGER, time_created INTEGER, data TEXT);",
    )
    .unwrap();
    conn.execute(
        "INSERT INTO session_v2 (id, directory, model, time_updated) VALUES (?1, ?2, ?3, ?4)",
        rusqlite::params![
            "ses-single",
            ws.to_string_lossy().into_owned(),
            r#"{"id":"hy4-flash-free","providerID":"opencode"}"#,
            2_020_000i64
        ],
    )
    .unwrap();
    conn.execute(
        "INSERT INTO session_message (id, session_id, type, seq, time_created, data) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        rusqlite::params![
            "msg-1",
            "ses-single",
            "assistant",
            1i64,
            2_020_000i64,
            r#"{"time":{"created":2020000,"completed":2020500},"model":{"id":"hy4-flash-free","providerID":"opencode"},"finish":"stop","cost":0.12,"tokens":{"input":800,"output":150,"reasoning":0,"cache":{"read":12000,"write":0}}}"#
        ],
    )
    .unwrap();
    drop(conn);

    let state = AppState::test_in(&dir);
    state
        .config
        .lock()
        .update(serde_json::json!({ "harnessHome": dir }))
        .unwrap();
    state.sync_hive_home();
    let snap = md_hive::roster::RosterSnapshot {
        version: 1,
        saved_at: None,
        agents: vec![serde_json::json!({
            "id": "writer",
            "name": "Writer",
            "provider": "opencode",
            "cwd": ws.to_string_lossy().into_owned(),
            "sessionId": "ses-single",
            "sleeping": false
        })],
        archived: Vec::new(),
        restorable: Vec::new(),
        queues: std::collections::HashMap::new(),
        selected_id: None,
    };
    state.roster.lock().write(Some(&dir), &snap);

    let rows = collect_agent_usage_and_context_rows_with_opencode_db(&state, Some(&db_path), None);
    assert_eq!(rows.len(), 1);
    assert_eq!(rows[0].0, "writer");
    assert_eq!(rows[0].1.input_tokens, 800);
    assert_eq!(rows[0].1.output_tokens, 150);
    assert_eq!(rows[0].1.cache_read_tokens, 12_000);
    assert_eq!(rows[0].2, Some(12_950));

    // Mutate DB with a second message; fingerprint change must invalidate cache immediately.
    let conn2 = rusqlite::Connection::open(&db_path).unwrap();
    conn2
        .execute(
            "INSERT INTO session_message (id, session_id, type, seq, time_created, data) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
            rusqlite::params![
                "msg-2",
                "ses-single",
                "assistant",
                2i64,
                2_025_000i64,
                r#"{"time":{"created":2025000,"completed":2025500},"model":{"id":"hy4-flash-free","providerID":"opencode"},"finish":"stop","cost":0.05,"tokens":{"input":400,"output":50,"reasoning":0,"cache":{"read":1000,"write":0}}}"#
            ],
        )
        .unwrap();
    drop(conn2);

    let rows2 = collect_agent_usage_and_context_rows_with_opencode_db(&state, Some(&db_path), None);
    assert_eq!(rows2[0].1.input_tokens, 1200);
    assert_eq!(rows2[0].1.output_tokens, 200);
    assert_eq!(rows2[0].2, Some(1_450));

    // A new resident sharing the directory must never inherit the archived session.
    let mut moved = snap;
    moved.archived.push(moved.agents.pop().unwrap());
    moved.agents.push(json!({"id":"new", "provider":"opencode", "cwd":ws}));
    assert!(state.roster.lock().write(Some(&dir), &moved).ok);
    let reg = json!({"agents":{"writer":{"archived":true},"new":{}}});
    let fleet = collect_agent_usage_and_context_rows_with_opencode_db(&state, Some(&db_path), Some(&reg));
    assert_eq!(fleet.len(), 1);
    assert_eq!(fleet[0].0, "new");
    assert_eq!(fleet[0].1.input_tokens, 0);
    let history = collect_agent_usage_and_context_rows_with_opencode_db(&state, Some(&db_path), None);
    assert_eq!(history.len(), 2);
    assert_eq!(history[1].1.input_tokens, 1200);

    std::fs::remove_dir_all(&dir).ok();
}
