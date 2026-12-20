use super::*;

#[test]
fn snapshot_includes_commits_past_a_pinned_reader() {
    let root = std::env::temp_dir().join(format!("md-wal-{}", std::process::id()));
    std::fs::create_dir_all(&root).unwrap();
    let path = root.join("live.db");
    let store = PersistStore::open(&path).unwrap();
    let reader = Connection::open(path).unwrap();
    reader.execute_batch("BEGIN; SELECT * FROM kv;").unwrap();
    store.set_kv("god", &serde_json::json!("new")).unwrap();
    let copy = root.join("backup.db");
    store.snapshot_to(&copy).unwrap();
    let restored = PersistStore::open(copy).unwrap();
    assert_eq!(restored.get_kv("god").unwrap().unwrap(), "new");
    drop((reader, store, restored));
    std::fs::remove_dir_all(root).unwrap();
}

#[test]
fn queue_owner_survives_the_history_window_and_offline_rejects_writes() {
    let offline = PersistStore::offline().unwrap();
    assert!(!offline.ready());
    assert!(offline.set_kv("key", &serde_json::json!(true)).is_err());
    let db = PersistStore::open_in_memory().unwrap();
    db.conn.execute_batch("WITH RECURSIVE series(i) AS (VALUES(1) UNION ALL SELECT i+1 FROM series WHERE i<502)
        INSERT INTO outbound_queue(id,agent_id,kind,text,state,created_at,updated_at)
        SELECT i,'god','human','test',CASE WHEN i=1 THEN 'queued' ELSE 'delivered' END,i,i FROM series;").unwrap();
    assert!(db.ready());
    assert_eq!(db.outbound_agent("1").unwrap().as_deref(), Some("god"));
    assert_eq!(db.queue_metrics().unwrap(), ([1, 0, 0, 0], Some(1)));
}

#[test]
fn clear_is_atomic_on_late_failure() {
    let store = PersistStore::open_in_memory().unwrap();
    store.set_kv("proof", &serde_json::json!("god")).unwrap();
    store.conn.execute_batch("DROP TABLE orders").unwrap();
    assert!(store.clear_all().is_err());
    assert!(store.get_kv("proof").unwrap().is_some());
}

#[test]
fn busy_reset_preserves_committed_state() {
    let root = std::env::temp_dir().join(format!("md-busy-{}", std::process::id()));
    std::fs::create_dir_all(&root).unwrap();
    let path = root.join("harness.db");
    let db = PersistStore::open(&path).unwrap();
    db.conn
        .busy_timeout(std::time::Duration::from_millis(25))
        .unwrap();
    db.set_kv("worker", &serde_json::json!("active")).unwrap();
    let writer = Connection::open(path).unwrap();
    writer.execute_batch("BEGIN IMMEDIATE").unwrap();
    assert!(db.stage_reset(Some("attempt")).is_err());
    writer.execute_batch("ROLLBACK").unwrap();
    assert_eq!(db.get_kv("worker").unwrap().unwrap(), "active");
    drop((writer, db));
    std::fs::remove_dir_all(root).unwrap();
}

#[test]
fn compact_draft_waits_do_not_spend_retries_or_replay_uncertain_work() {
    let db = PersistStore::open_in_memory().unwrap();
    db.conn.execute_batch("INSERT INTO outbound_queue(id,agent_id,kind,text,state,last_error,attempts,created_at,updated_at)
        VALUES ('old','editor','compact','/compact','stuck','draft-in-box',8,1,1),
               ('unknown','editor','compact','/compact','uncertain','delivery-uncertain',2,2,2),
               ('typed','editor','compact','/compact','stuck','still-in-box',8,3,3)").unwrap();
    assert_eq!(db.recover_inflight_outbound(10).unwrap(), 1);
    for now in 10..22 {
        let item = db.claim_next_outbound("editor", now).unwrap().unwrap();
        assert_eq!(item.id, "old");
        assert_eq!(item.attempts, 1);
        db.reschedule_outbound(&item.id, now + 1, Some("draft-in-box"), false, now).unwrap();
    }
    db.conn.execute_batch("UPDATE outbound_queue SET state='stuck',attempts=8 WHERE id='old'").unwrap();
    assert_eq!(db.recover_stuck_for_agent("editor", 100).unwrap(), 1);
    let item = db.claim_next_outbound("editor", 100).unwrap().unwrap();
    assert_eq!(item.id, "old");
    assert_eq!(item.attempts, 1);
    assert!(db.peek_next_outbound("editor", 101).unwrap().is_none());
}
