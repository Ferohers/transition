use super::*;
use serde_json::json;

#[tokio::test]
async fn validate_archives_before_any_live_change_and_accept_legacy_snapshots() {
    for case in [
        "legacy",
        "sidecar",
        "missing",
        "empty",
        "unrelated",
        "ledger",
        "duplicate",
        "version",
        "changed",
        "removed",
        "schema",
    ] {
        let (root, home, state) = crate::routes_hive::tests::hive_test_state("backup-check");
        let _cleanup = ScratchDir(root.clone(), false);
        state.db.lock().set_kv("live", &json!("keep")).unwrap();
        fs::write(home.join("current.txt"), "keep").unwrap();
        let source = root.join("source");
        fs::create_dir_all(source.join("home/hive")).unwrap();
        fs::create_dir_all(source.join("data")).unwrap();
        let db = source.join("data/harness.db");
        let mut items = vec!["home/hive/"];
        if case != "missing" {
            items.push("data/harness.db");
            match case {
                "empty" => fs::write(&db, []).unwrap(),
                "unrelated" => rusqlite::Connection::open(&db)
                    .unwrap()
                    .execute_batch("CREATE TABLE unrelated(id TEXT)")
                    .unwrap(),
                "schema" => {
                    state.db.lock().snapshot_to(&db).unwrap();
                    rusqlite::Connection::open(&db)
                        .unwrap()
                        .execute_batch("DROP TABLE inbox_delivery")
                        .unwrap();
                }
                _ => state.db.lock().snapshot_to(&db).unwrap(),
            }
        }
        if case == "sidecar" {
            fs::write(source.join("data/harness.db-wal"), "stale").unwrap();
        }
        let tasks = match case {
            "ledger" => json!({"tasks":"damaged"}),
            "duplicate" => json!({"tasks":[{"id":"a"},{"id":"a"}]}),
            _ => json!({"tasks":[]}),
        };
        fs::write(source.join("home/hive/tasks.json"), tasks.to_string()).unwrap();
        let mut manifest = json!({
            "version": if case == "version" {99} else {1}, "app":"duman-office",
            "createdAt":"", "createdAtMs":0, "items":items, "harnessHome":home,
        });
        if matches!(case, "changed" | "removed") {
            manifest["coreSha256"] = json!(validation::core_hashes(&source).unwrap());
            let path = source.join("home/hive/tasks.json");
            if case == "removed" {
                fs::remove_file(path).unwrap();
            } else {
                fs::write(path, r#"{"tasks":[{"id":"different"}]}"#).unwrap();
            }
        }
        fs::write(source.join("manifest.json"), manifest.to_string()).unwrap();
        let name = "sample.tar.gz".to_string();
        let dir = backups_dir(&state);
        fs::create_dir_all(&dir).unwrap();
        assert!(
            Command::new(tar_bin())
                .arg("-czf")
                .arg(dir.join(&name))
                .arg("-C")
                .arg(&source)
                .arg(".")
                .status()
                .unwrap()
                .success()
        );
        if case == "changed" {
            use base64::Engine;
            let result = crate::routes_backup::backup_import_inner(
                &state,
                crate::routes_backup::ImportBackupReq {
                    name: Some("changed.tar.gz".into()),
                    data_base64: base64::engine::general_purpose::STANDARD
                        .encode(fs::read(dir.join(&name)).unwrap()),
                },
            )
            .0;
            assert_eq!(result["ok"], false);
            assert!(!dir.join("changed.tar.gz").exists());
        }
        let inspection = backup_inspect_inner(
            &state,
            InspectBackupReq {
                name: name.clone(),
                target_home: None,
            },
        )
        .0;
        let restored = backup_restore(
            State(state.clone()),
            Json(RestoreBackupReq {
                name,
                target_home: None,
                clean_dirty: case != "legacy",
            }),
        )
        .await
        .0;
        assert_eq!(restored["ok"], false, "{case}: {restored}");
        assert_eq!(inspection["ok"], case == "legacy", "{case}: {inspection}");
        if case == "legacy" {
            assert_eq!(restored["needsClean"], true, "{restored}");
        }
        if matches!(case, "changed" | "removed") {
            for result in [&inspection, &restored] {
                assert!(
                    result["error"].as_str().unwrap().contains("integrity"),
                    "{result}"
                );
            }
        }
        assert_eq!(
            state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst),
            0
        );
        assert_eq!(state.db.lock().get_kv("live").unwrap(), Some(json!("keep")));
        assert_eq!(
            fs::read_to_string(home.join("current.txt")).unwrap(),
            "keep"
        );
        assert!(!recovery_pending(&state.data_dir));
    }
}

#[test]
fn relocating_work_preserves_receipts_and_human_content() {
    let stage = ScratchDir::new(&std::env::temp_dir(), "relocate-tasks").unwrap();
    fs::create_dir_all(stage.0.join("hive")).unwrap();
    let path = stage.0.join("hive/tasks.json");
    let card = json!({"id":"design", "status":"blocked", "assignee":"d", "cwd":"/old/project",
        "assignmentReceipt":"original", "humanQA":[{"q":"/old/project"}],
        "artifacts":["/old/project/file", "relative", "/older/other"],
        "integration":{"repo":"/old/project","workspace":"/old/worktrees/d"}});
    fs::write(&path, json!({"tasks":[card]}).to_string()).unwrap();
    prepare_restored_workspace(&stage.0, Path::new("/new"), Some("/old")).unwrap();
    let doc = optional_json(&path).unwrap().unwrap();
    let row = &doc["tasks"][0];
    assert_eq!(row["cwd"], "/new/project");
    assert_eq!(row["integration"]["repo"], "/new/project");
    assert_eq!(
        row["artifacts"],
        json!(["/new/project/file", "relative", "/older/other"])
    );
    for key in ["assignee", "assignmentReceipt", "humanQA", "status"] {
        assert_eq!(row[key], card[key]);
    }
}

#[test]
fn interrupted_swap_keeps_journal_until_original_is_available() {
    let root = ScratchDir::new(&std::env::temp_dir(), "partial-recovery").unwrap();
    let stage = root.0.join("stage");
    fs::create_dir(&stage).unwrap();
    let live = root.0.join("config.json");
    let saved = stage.join("previous");
    let incoming = stage.join("next");
    fs::write(&live, "original").unwrap();
    fs::write(&incoming, "replacement").unwrap();
    let journal = RestoreJournal {
        reset: None,
        data_stage: stage.clone(),
        home_stage: None,
        swaps: vec![RestoreSwap::new(live.clone(), saved.clone(), incoming).unwrap()],
    };
    journal.write(&root.0).unwrap();
    journal.swaps[0].install().unwrap();
    let unavailable = root.0.join("offline");
    fs::rename(&saved, &unavailable).unwrap();
    assert!(recover_pending_restore(&root.0).is_err());
    assert!(recovery_pending(&root.0));
    assert!(stage.is_dir());
    fs::rename(unavailable, saved).unwrap();
    recover_pending_restore(&root.0).unwrap();
    recover_pending_restore(&root.0).unwrap();
    assert_eq!(fs::read_to_string(live).unwrap(), "original");
    assert!(!recovery_pending(&root.0));
}
