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

#[cfg(unix)]
#[test]
fn explicit_removal_reaches_lifecycle_only_once_even_on_id_reuse_and_reset() {
    let mgr = PtyManager::new();
    let mut lifecycle = mgr.subscribe_exits();
    let mut display = mgr.subscribe();
    for reset in [false, true, false] {
        let id = "pty-reused";
        let res = mgr.spawn(sleeper(id));
        assert!(res.ok);
        let generation = mgr.active_generation(id).unwrap();
        if reset {
            mgr.kill_all();
        } else {
            mgr.kill(id).unwrap();
        }
        assert!(mgr.kill(id).is_err());
        let removed = lifecycle.try_recv().expect("missing generation retirement");
        assert!(matches!(removed, PtyEvent::Retired { id: key, generation: g }
            if key == id && g == generation));
        assert!(lifecycle.try_recv().is_err());
        assert!(display.try_recv().is_err());
        assert_eq!(mgr.generation_retired(generation), reset);
    }
}

#[cfg(unix)]
fn sleeper(id: &str) -> SpawnOptions {
    SpawnOptions {
        id: id.into(),
        cwd: std::env::temp_dir().to_string_lossy().into_owned(),
        command: "/bin/sleep".into(),
        args: vec!["30".into()],
        cols: None,
        rows: None,
        env: Default::default(),
        shell_script: None,
        provider: None,
        resume: None,
        hive: None,
    }
}

#[cfg(unix)]
#[test]
fn failed_start_reaps_unregistered_child_and_preserves_newer_session() {
    for reset in [false, true] {
        let mgr = PtyManager::new();
        let id = "pty-pending";
        let mut pending = None;
        let result = mgr.spawn_with(sleeper(id), |pid| {
            pending = pid;
            if reset {
                mgr.kill_all();
            } else {
                assert!(mgr.spawn(sleeper(id)).ok);
            }
        });
        let pid = pending.unwrap() as libc::pid_t;
        let active = mgr.info(id).is_some();
        mgr.kill_all();
        // A failed start must have synchronously reaped even a child that
        // already died from SIGHUP when its master was closed.
        let status = unsafe { libc::waitpid(pid, std::ptr::null_mut(), libc::WNOHANG) };
        let err = std::io::Error::last_os_error();
        if status == 0 {
            unsafe {
                libc::kill(pid, libc::SIGKILL);
                libc::waitpid(pid, std::ptr::null_mut(), 0);
            }
        }
        assert!(!result.ok);
        assert_eq!(active, !reset);
        assert_eq!(status, -1);
        assert_eq!(err.raw_os_error(), Some(libc::ECHILD));
        assert!(mgr.spawn(sleeper(id)).ok);
        mgr.kill(id).unwrap();
    }
}

#[test]
fn output_fanout_shares_chunk_storage_and_preserves_wire_format() {
    let mgr = PtyManager::new();
    let mut readers: Vec<_> = (0..16).map(|_| mgr.subscribe()).collect();
    let data = "\x1b[32mİstanbul\x1b[0m".repeat(200);
    let event = PtyEvent::Data {
        id: "pty-1".into(),
        stream_id: "stream".into(),
        generation: 3,
        data: data.clone().into(),
        offset: data.len() as u64,
    };
    let encoded = serde_json::to_value(&event).unwrap();
    assert_eq!(
        encoded,
        serde_json::json!({"kind":"data","id":"pty-1","streamId":"stream","data":data,"offset":data.len()})
    );
    mgr.events_tx.send(event).unwrap();
    let PtyEvent::Data { data: first, .. } = readers[0].try_recv().unwrap() else {
        panic!()
    };
    for reader in &mut readers[1..] {
        let PtyEvent::Data { data, .. } = reader.try_recv().unwrap() else {
            panic!()
        };
        assert_eq!(data.as_ptr(), first.as_ptr());
    }
}

#[test]
fn stalled_exit_consumer_keeps_every_generation_without_copying_tails() {
    let mgr = PtyManager::new();
    let mut lifecycle = mgr.subscribe_exits();
    let mut display = mgr.subscribe();
    // Hold the lifecycle reader back as during a backup. The display may lag.
    let mut tails = Vec::new();
    for generation in 1..=64 {
        let tail = "x".repeat(262144);
        tails.push(tail.as_ptr());
        let event = PtyEvent::Exit {
            id: "pty-reused".into(),
            generation,
            started_at: generation,
            exit_code: 0,
            signal: None,
            stream_id: generation.to_string(),
            offset: tail.len() as u64,
            tail: tail.into(),
        };
        mgr.exits
            .lock()
            .as_ref()
            .unwrap()
            .send(event.clone())
            .unwrap();
        mgr.events_tx.send(event).unwrap();
    }
    for generation in 1..=1024 {
        mgr.events_tx
            .send(PtyEvent::Retired {
                id: "pty-other".into(),
                generation,
            })
            .unwrap();
    }
    assert!(matches!(
        display.try_recv(),
        Err(broadcast::error::TryRecvError::Lagged(64))
    ));
    for (i, expected) in tails.into_iter().enumerate() {
        let PtyEvent::Exit {
            generation, tail, ..
        } = lifecycle.try_recv().unwrap()
        else {
            panic!()
        };
        assert_eq!(generation, i as u64 + 1);
        assert_eq!(tail.as_ptr(), expected);
    }
    assert!(lifecycle.try_recv().is_err());
}
