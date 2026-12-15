use super::*;

#[tokio::test]
async fn spawn_write_resize_and_exit_work() {
    let mgr = PtyManager::new();
    let mut rx = mgr.subscribe();
    let mut lifecycle = mgr.subscribe_exits();
    let res = mgr.spawn(SpawnOptions {
        id: "test-sh".to_string(),
        cwd: std::env::temp_dir().to_string_lossy().into_owned(),
        command: "/bin/sh".to_string(),
        args: vec!["-c".to_string(), "echo hello_pty && sleep 0.05".to_string()],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: None,
        resume: None,
        hive: None,
    });
    assert!(res.ok, "spawn failed: {:?}", res.error);

    let mut saw_hello = false;
    let mut saw_exit = false;
    let deadline = tokio::time::Instant::now() + std::time::Duration::from_secs(3);
    while tokio::time::Instant::now() < deadline && !(saw_hello && saw_exit) {
        if let Ok(Ok(ev)) =
            tokio::time::timeout(std::time::Duration::from_millis(500), rx.recv()).await
        {
            match ev {
                PtyEvent::Data { id, data, .. } if id == "test-sh" => {
                    if data.contains("hello_pty") {
                        saw_hello = true;
                    }
                }
                PtyEvent::Exit { id, exit_code, .. } if id == "test-sh" => {
                    assert_eq!(exit_code, 0);
                    saw_exit = true;
                }
                _ => {}
            }
        }
    }
    assert!(saw_hello, "did not observe PTY output");
    assert!(saw_exit, "did not observe PTY exit");
    let event = lifecycle.try_recv().unwrap();
    assert!(matches!(&event, PtyEvent::Exit { id, .. } if id == "test-sh"));
    for _ in 0..2048 {
        mgr.events_tx.send(event.clone()).unwrap();
    }
    assert!(matches!(
        rx.try_recv(),
        Err(broadcast::error::TryRecvError::Lagged(_))
    ));
    assert!(lifecycle.try_recv().is_err());
    if let PtyEvent::Exit { generation, .. } = event {
        assert!(!mgr.generation_retired(generation));
        mgr.kill_all();
        assert!(mgr.generation_retired(generation));
    }
}
