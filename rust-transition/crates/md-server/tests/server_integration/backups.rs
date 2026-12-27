use super::TestOffice;
use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use base64::{Engine as _, engine::general_purpose::STANDARD};
use md_db::PersistStore;
use serde_json::{Value, json};
use std::{fs, path::Path, process::Command, sync::atomic::Ordering};
use tower::ServiceExt;

fn installed_office() -> TestOffice {
    let office = TestOffice::with_home();
    let state = &office.state;
    *state.db.lock() = PersistStore::open(state.data_dir.join("harness.db")).unwrap();
    state
        .config
        .lock()
        .update(json!({"onboardingComplete":true, "godName":"Dwight"}))
        .unwrap();
    office
}

async fn create_backup(office: &TestOffice) -> String {
    let created = office
        .send("POST", "/api/v1/backups/create", json!({"stopFirst": true}))
        .await;
    assert_eq!(created["ok"], true, "{created}");
    created["backup"]["name"].as_str().unwrap().to_owned()
}

// Exercise both the configured home and an explicit destination on a fresh install.
async fn restore_dirty_target(office: &TestOffice, name: &str, target: &Path) {
    let marker = target.join("leftover.txt");
    assert_eq!(fs::read_to_string(&marker).unwrap(), "stale");
    let mut request = json!({"name": name, "cleanDirty": false});
    if office.state.harness_home().is_none() {
        request["targetHome"] = json!(target);
    }
    let epoch = office.state.reset_epoch.load(Ordering::SeqCst);
    let refused = office
        .send("POST", "/api/v1/backups/restore", &request)
        .await;
    assert_eq!(refused["ok"], false, "{refused}");
    assert_eq!(refused["needsClean"], true, "{refused}");
    assert_eq!(fs::read_to_string(&marker).unwrap(), "stale");
    assert_eq!(office.state.reset_epoch.load(Ordering::SeqCst), epoch);

    request["cleanDirty"] = json!(true);
    let restored = office
        .send("POST", "/api/v1/backups/restore", request)
        .await;
    assert_eq!(restored["ok"], true, "{restored}");
    assert!(!marker.exists());
    assert!(office.state.reset_epoch.load(Ordering::SeqCst) > epoch);
}

#[tokio::test]
async fn damaged_backup_keeps_live_workspace_and_database() {
    let office = installed_office();
    let state = &office.state;
    let data = &state.data_dir;
    let home = state.harness_home().unwrap();
    let stage = office.root.join("archive");
    fs::create_dir_all(data.join("backups")).unwrap();
    fs::create_dir_all(stage.join("data")).unwrap();
    fs::create_dir_all(stage.join("home")).unwrap();
    fs::write(home.join("project.txt"), "current project").unwrap();
    fs::write(stage.join("home/project.txt"), "old project").unwrap();
    fs::write(stage.join("data/harness.db"), b"damaged database").unwrap();
    fs::write(
        stage.join("manifest.json"),
        json!({
            "version": 1, "app": "duman-office", "createdAt": "", "createdAtMs": 0,
            "items": ["home/project.txt", "data/harness.db"],
        })
        .to_string(),
    )
    .unwrap();

    let name = "damaged.tar.gz";
    let tar = Command::new("tar")
        .arg("-czf")
        .arg(data.join("backups").join(name))
        .arg("-C")
        .arg(&stage)
        .args(["manifest.json", "data", "home"])
        .status()
        .unwrap();
    assert!(tar.success());

    state.db.lock().set_kv("keep", &json!(true)).unwrap();
    let reply = office
        .send(
            "POST",
            "/api/v1/backups/restore",
            json!({"name": name, "targetHome": home, "cleanDirty": true}),
        )
        .await;
    assert_eq!(reply["ok"], false, "{reply}");
    assert!(
        reply["error"].as_str().unwrap().contains("SQLite"),
        "{reply}"
    );
    assert_eq!(state.reset_epoch.load(Ordering::SeqCst), 0);
    assert_eq!(
        fs::read_to_string(home.join("project.txt")).unwrap(),
        "current project"
    );
    let saved = PersistStore::open(data.join("harness.db")).unwrap();
    assert_eq!(saved.get_kv("keep").unwrap(), Some(json!(true)));
}

#[tokio::test]
async fn backup_stops_live_terminals_excludes_secrets_and_invalidates_stale_writes() {
    let office = installed_office();
    let state = &office.state;
    let dir = &state.data_dir;
    let home_dir = state.harness_home().unwrap();
    fs::create_dir_all(home_dir.join("hive/projects/demo")).unwrap();
    fs::create_dir_all(home_dir.join("worktrees/temp-wt")).unwrap();
    fs::write(
        home_dir.join("hive/projects/demo/note.txt"),
        "important project",
    )
    .unwrap();
    fs::write(home_dir.join("hive/board.md"), "# Board\nSaved plan\n").unwrap();
    fs::write(home_dir.join("hive/log.jsonl"), "{\"kind\":\"noise\"}\n").unwrap();

    state.db.lock().set_kv("k1", &json!("v1")).unwrap();
    fs::write(dir.join("broker-master.key"), "secret-key").unwrap();
    fs::write(
        dir.join("integration-secrets.json"),
        "{\"openai\":\"sk-secret\"}",
    )
    .unwrap();
    office.start_god_terminal();
    let refused = office
        .send("POST", "/api/v1/backups/create", json!({"stopFirst":false}))
        .await;
    assert_eq!(refused["ok"], false);
    assert_eq!(refused["needsStop"], true);
    assert!(!state.pty.list().is_empty());
    let bname = create_backup(&office).await;
    assert!(state.pty.list().is_empty());
    // Verify tar excludes secrets, worktrees, and log.jsonl.
    let archive_path = dir.join("backups").join(&bname);
    let tar_ls = Command::new("tar")
        .arg("-tzf")
        .arg(&archive_path)
        .output()
        .unwrap();
    assert!(tar_ls.status.success());
    let listing = String::from_utf8_lossy(&tar_ls.stdout);
    assert!(!listing.contains("broker-master.key"));
    assert!(!listing.contains("integration-secrets.json"));
    assert!(!listing.contains("worktrees"));
    assert!(!listing.contains("log.jsonl"));
    assert!(listing.contains("home/hive/projects/demo/note.txt"));

    fs::write(home_dir.join("hive/board.md"), "corrupted").unwrap();
    fs::remove_file(home_dir.join("hive/projects/demo/note.txt")).unwrap();
    state.db.lock().clear_all().unwrap();
    fs::write(home_dir.join("leftover.txt"), "stale").unwrap();
    restore_dirty_target(&office, &bname, &home_dir).await;
    assert_eq!(
        fs::read_to_string(home_dir.join("hive/projects/demo/note.txt")).unwrap(),
        "important project"
    );
    assert_eq!(
        fs::read_to_string(home_dir.join("hive/board.md")).unwrap(),
        "# Board\nSaved plan\n"
    );
    assert_eq!(
        fs::read_to_string(dir.join("broker-master.key")).unwrap(),
        "secret-key"
    );
    assert_eq!(state.db.lock().get_kv("k1").unwrap(), Some(json!("v1")));

    // Stale x-md-epoch header on PUT /api/v1/roster is rejected with 409 Conflict.
    let stale_put = office
        .app
        .clone()
        .oneshot(
            Request::builder()
                .method("PUT")
                .uri("/api/v1/roster")
                .header("content-type", "application/json")
                .header("x-md-epoch", "0")
                .body(Body::from(r#"{"agents":[],"archived":[],"restorable":[]}"#))
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(stale_put.status(), StatusCode::CONFLICT);
}

#[tokio::test]
async fn backup_directory_rejects_files_and_creates_writable_folders() {
    let office = installed_office();
    let file = office.root.join("not-a-dir.txt");
    fs::write(&file, "x").unwrap();
    let folder = office.root.join("custom-backups");
    for (path, accepted) in [(&file, false), (&folder, true)] {
        let reply = office
            .send("POST", "/api/v1/backups/set-dir", json!({"path":path}))
            .await;
        assert_eq!(reply["ok"], accepted, "{reply}");
        assert_eq!(reply["dirCheck"]["writable"], accepted, "{reply}");
    }
    let name = create_backup(&office).await;
    assert!(folder.join(name).is_file());
}

#[tokio::test]
async fn floor_switch_rejects_nesting_and_recovers_after_the_active_floor_is_deleted() {
    let office = installed_office();
    let state = &office.state;
    let home_dir = state.harness_home().unwrap();
    let nested_floor = home_dir.join("nested-floor");
    let switch =
        |path: &Path| office.send("POST", "/api/v1/floor/switch", json!({"harnessHome":path}));
    let nested_json = switch(&nested_floor).await;
    assert_eq!(nested_json["ok"], false);
    assert_eq!(nested_json["refusal"], "nested-floor");
    assert!(!nested_floor.exists());

    // Switching to a second sibling floor creates the folder, records recentHives, and bumps resetEpoch.
    state
        .db
        .lock()
        .set_kv("floor-proof", &json!("first"))
        .unwrap();

    let epoch = state.reset_epoch.load(Ordering::SeqCst);
    let floor2 = office.root.join("floor-two");
    let switch_json = switch(&floor2).await;
    assert_eq!(switch_json["ok"], true);
    assert!(floor2.is_dir());
    assert!(state.reset_epoch.load(Ordering::SeqCst) > epoch);
    assert_eq!(state.db.lock().get_kv("floor-proof").unwrap(), None);
    state
        .db
        .lock()
        .set_kv("floor-proof", &json!("second"))
        .unwrap();
    let cfg_after_switch = state.config.lock().read();
    assert_eq!(
        cfg_after_switch.harness_home.as_deref(),
        Some(floor2.to_string_lossy().as_ref())
    );
    assert!(
        cfg_after_switch
            .recent_hives
            .contains(&home_dir.to_string_lossy().to_string())
    );

    // Deleting active floor2 on disk still allows switching cleanly back to home_dir.
    fs::remove_dir_all(&floor2).unwrap();

    let recover_json = switch(&home_dir).await;
    assert_eq!(recover_json["ok"], true);
    assert_eq!(
        state.db.lock().get_kv("floor-proof").unwrap().unwrap(),
        "first"
    );
    assert_eq!(
        state.config.lock().read().harness_home.as_deref(),
        Some(home_dir.to_string_lossy().as_ref())
    );
}

#[tokio::test]
async fn fresh_install_backup_import_inspect_and_restore_boots_cleanly() {
    let src = installed_office();
    let src_home = src.state.harness_home().unwrap();
    let src_backups = src.root.join("src-backups");
    let fresh = TestOffice::new();
    let fresh_data = &fresh.state.data_dir;
    let fresh_target = fresh.root.join("fresh-target");
    fs::create_dir_all(src_home.join("hive/agents")).unwrap();
    fs::create_dir_all(src_home.join("agent1/.crush")).unwrap();
    fs::write(src_home.join("agent1/.crush/state.txt"), "kept").unwrap();
    fs::create_dir_all(&src_backups).unwrap();
    fs::create_dir_all(&fresh_target).unwrap();
    fs::write(
        src_home.join("roster.json"),
        json!({
            "agents": [{
                "id": "god",
                "name": "Dwight",
                "provider": "claude",
                "cwd": src_home.to_string_lossy(),
                "isGod": true
            }, {
                "id": "account-exec",
                "name": "Account executive",
                "provider": "opencode",
                "cwd": src_home.join("agent1").to_string_lossy(),
                "isGod": false
            }, {
                "id": "worker-temp-1",
                "name": "Temp worker",
                "description": "temp",
                "provider": "opencode",
                "cwd": src_home.join("worktrees/worker-temp-1").to_string_lossy(),
                "isGod": false
            }],
            "archived": []
        })
        .to_string(),
    )
    .unwrap();
    fs::write(src_home.join("hive/agents/altan.md"), "# Altan\n").unwrap();
    let card = json!({
        "id": "task-restore", "status": "blocked", "assignee": "agent1",
        "cwd": src_home.join("agent1"), "assignmentReceipt": "original-receipt",
        "humanQA": [{"q":"Review this?"}]
    });
    fs::write(
        src_home.join("hive/tasks.json"),
        json!({"tasks": [card]}).to_string(),
    )
    .unwrap();

    src.state
        .config
        .lock()
        .update(json!({"backupDir":src_backups}))
        .unwrap();
    src.state
        .db
        .lock()
        .set_kv("proof", &json!("restored"))
        .unwrap();
    let archive_name = create_backup(&src).await;
    let archive_bytes = fs::read(src_backups.join(&archive_name)).unwrap();
    drop(src);

    let uploaded = fresh
        .request(
            Request::post("/api/v1/backups/upload/roundtrip.tar.gz")
                .header("content-type", "application/gzip")
                .body(Body::from(archive_bytes.clone()))
                .unwrap(),
            StatusCode::OK,
        )
        .await;
    assert_eq!(uploaded["ok"], true, "{uploaded}");
    let download = fresh
        .app
        .clone()
        .oneshot(
            Request::builder()
                .uri(format!(
                    "/api/v1/backups/{}/download",
                    uploaded["backup"]["name"].as_str().unwrap()
                ))
                .body(Body::empty())
                .unwrap(),
        )
        .await
        .unwrap();
    assert_eq!(
        download.headers()[axum::http::header::CACHE_CONTROL],
        "no-store"
    );
    assert_eq!(
        axum::body::to_bytes(download.into_body(), archive_bytes.len())
            .await
            .unwrap(),
        archive_bytes
    );

    let import_json = fresh
        .send(
            "POST",
            "/api/v1/backups/import",
            json!({
                "name":archive_name, "dataBase64":STANDARD.encode(&archive_bytes)
            }),
        )
        .await;
    assert_eq!(import_json["ok"], true, "{import_json}");
    let imported_name = import_json["backup"]["name"].as_str().unwrap();
    let inspect = |path: &Path| {
        fresh.send(
            "POST",
            "/api/v1/backups/inspect",
            json!({"name": imported_name, "targetHome":path}),
        )
    };
    fs::write(fresh_target.join("leftover.txt"), "stale").unwrap();
    let inspect_json = inspect(&fresh_target).await;
    assert_eq!(inspect_json["ok"], true);
    assert_eq!(inspect_json["targetDirty"]["dirty"], true);
    assert_eq!(inspect_json["manifest"]["godName"], "Dwight");
    for name in ["data/harness.db", "home/hive/tasks.json"] {
        let digest = &inspect_json["manifest"]["coreSha256"][name];
        assert_eq!(digest.as_str().unwrap().len(), 64);
        assert_eq!(
            digest,
            &import_json["backup"]["manifest"]["coreSha256"][name]
        );
    }

    for bad_target in [
        Path::new("/"),
        Path::new("/tmp/../escape"),
        &fresh_data.join("backups"),
    ] {
        let bad = inspect(bad_target).await;
        assert_eq!(
            bad["ok"], false,
            "expected unsafe rejection for {bad_target:?}"
        );
    }
    restore_dirty_target(&fresh, imported_name, &fresh_target).await;
    assert!(fresh_target.join("roster.json").is_file());
    assert!(fresh_target.join("hive/agents/altan.md").is_file());
    assert!(fresh_target.join("agent1/.crush/state.txt").is_file());
    let ledger: Value =
        serde_json::from_slice(&fs::read(fresh_target.join("hive/tasks.json")).unwrap()).unwrap();
    let mut expected = card;
    expected["cwd"] = json!(fresh_target.join("agent1"));
    assert_eq!(ledger["tasks"][0], expected);
    let relocated_roster: Value =
        serde_json::from_str(&fs::read_to_string(fresh_target.join("roster.json")).unwrap())
            .unwrap();
    assert_eq!(
        relocated_roster["agents"][0]["cwd"],
        fresh_target.to_string_lossy().as_ref()
    );
    assert_eq!(relocated_roster["agents"].as_array().unwrap().len(), 2);
    assert_eq!(
        relocated_roster["agents"][1]["cwd"],
        fresh_target.join("agent1").to_string_lossy().as_ref()
    );

    let cfg_json = fresh.get("/api/v1/config").await;
    assert_eq!(cfg_json["onboardingComplete"], true);
    assert_eq!(cfg_json["godName"], "Dwight");
    assert_eq!(
        cfg_json["harnessHome"],
        fresh_target.to_string_lossy().as_ref()
    );
    assert!(cfg_json["backupDir"].is_null());

    assert!(fresh.get("/api/v1/hive/registry").await.is_object());
    let reopened = PersistStore::open(fresh_data.join("harness.db")).unwrap();
    assert_eq!(reopened.get_kv("proof").unwrap(), Some(json!("restored")));
}

#[tokio::test]
async fn reset_all_kills_ptys_and_clears_state() {
    let office = installed_office();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    let data = &state.data_dir;
    assert!(
        office
            .put_roster(&json!({
                "agents":[{"id":"god","name":"Michael","ptyId":"pty-god","status":"idle"}],
                "archived":[], "restorable":[]
            }))
            .await
    );
    state.hooks.handle_hook(
        "god",
        &json!({ "hook_event_name": "SessionStart", "session_id": "sess-1", "model": "opus" }),
        None,
        None,
        None,
        None,
    );
    state.asked_compact.lock().ask("god", 100);
    state.hire_runner_ready.store(true, Ordering::Relaxed);

    state
        .db
        .lock()
        .create_order("ord-stale", "Old prompt", "human", 0, 100)
        .unwrap();
    fs::create_dir_all(home.join("hive/agents/god/inbox")).unwrap();
    for (path, content) in [
        (home.join("hive/agents/god/memory.md"), "stale memory"),
        (
            home.join("hive/tasks.json"),
            r#"{"tasks":[{"id":"OLD-1"}]}"#,
        ),
        (home.join("palace/chroma.sqlite3"), "stale palace"),
        (home.join("hive/projects/brandkit/logo.svg"), "<svg/>"),
        (data.join("browser-runtime/keep.txt"), "browser"),
        (data.join("model-catalog/keep.txt"), "models"),
    ] {
        fs::create_dir_all(path.parent().unwrap()).unwrap();
        fs::write(path, content).unwrap();
    }
    assert!(home.join("roster.json").is_file());
    assert_eq!(
        office.get("/api/v1/config").await["onboardingComplete"],
        true
    );
    assert!(!state.hooks.session_by_id.lock().is_empty());
    assert!(!state.hooks.model_by_id.lock().is_empty());
    assert!(!state.asked_compact.lock().waiting().is_empty());
    assert_eq!(state.db.lock().list_orders(10).unwrap().len(), 1);

    // Spawn directly so no unacknowledged seed can hold the maintenance lock.
    let mut lifecycle = state.pty.subscribe_exits();
    office.start_god_terminal();
    let generation = state.pty.active_generation("pty-god").unwrap();
    office
        .response(
            Request::post("/api/v1/reset").body(Body::empty()).unwrap(),
            StatusCode::OK,
        )
        .await;
    // An expired fixture would also leave an empty list. Require an intentional kill.
    assert!(matches!(lifecycle.try_recv(), Ok(md_pty::manager::PtyEvent::Retired {
        id, generation: g
    }) if id == "pty-god" && g == generation));
    assert_eq!(office.get("/api/v1/pty/list").await, json!([]));
    let config = office.get("/api/v1/config").await;
    assert_eq!(config["onboardingComplete"], false);
    assert!(config["harnessHome"].is_null());
    assert!(office.get("/api/v1/roster").await.is_null());
    assert!(state.db.lock().list_orders(10).unwrap().is_empty());
    for path in [
        "roster.json",
        "hive/tasks.json",
        "hive/agents/god/memory.md",
        "palace",
    ] {
        assert!(!home.join(path).exists(), "reset left {path}");
    }
    assert_eq!(
        fs::read_to_string(home.join("hive/projects/brandkit/logo.svg")).unwrap(),
        "<svg/>"
    );
    assert_eq!(
        fs::read_to_string(data.join("browser-runtime/keep.txt")).unwrap(),
        "browser"
    );
    assert_eq!(
        fs::read_to_string(data.join("model-catalog/keep.txt")).unwrap(),
        "models"
    );
    assert!(state.hooks.session_by_id.lock().is_empty());
    assert!(state.hooks.model_by_id.lock().is_empty());
    assert!(state.asked_compact.lock().waiting().is_empty());
    assert!(!state.hire_runner_ready.load(Ordering::Relaxed));

    let respawned = office.send("POST","/api/v1/pty/spawn",json!({
        "id":"pty-god","cwd":home,"command":"/bin/sh","args":["-c","exec sleep 30"],"provider":"opencode"
    })).await;
    assert_eq!(respawned["ok"], true);
    assert_ne!(state.pty.active_generation("pty-god").unwrap(), generation);
}
