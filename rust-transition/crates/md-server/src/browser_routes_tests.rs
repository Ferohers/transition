use super::*;

#[test]
fn browser_sessions_are_local_to_the_floor_project_and_agent() {
    let data = Path::new("/state");
    let floor = Path::new("/floor");
    let project = Path::new("/floor/hive/projects/atlas");
    let session = agent_session(data, "writer", floor, project);
    assert_ne!(session, agent_session(data, "reviewer", floor, project));
    assert_ne!(
        session,
        agent_session(
            data,
            "writer",
            floor,
            Path::new("/floor/hive/projects/beta")
        )
    );
    assert_ne!(
        session,
        agent_session(data, "writer", Path::new("/second-floor"), project)
    );
}

#[test]
fn managed_arguments_cannot_override_the_browser_profile() {
    for args in [
        ["snapshot", "--profile=/other-profile"],
        ["open", "file:///private/report"],
        ["open", "http://127.0.0.1:3110/api/v1/config"],
        ["open", "http://localhost:3110/health"],
        ["open", "http://169.254.169.254/latest/meta-data/"],
        ["open", "http://10.0.0.1/admin"],
        ["open", "http://192.168.1.1/"],
    ] {
        assert!(
            validate_args(&args.map(str::to_string)).is_err(),
            "{args:?}"
        );
    }
    assert!(validate_args(&["open".into(), "https://example.com".into()]).is_ok());
    assert!(validate_args(&["open".into(), "about:blank".into()]).is_ok());
}

#[cfg(unix)]
#[test]
fn custom_firefox_override_takes_precedence() {
    use std::os::unix::fs::PermissionsExt;

    let dir = env::temp_dir().join(format!("md-custom-firefox-test-{}", std::process::id()));
    let _ = fs::remove_dir_all(&dir);
    let nested = custom_firefox_dir(&dir).join("firefox");
    fs::create_dir_all(&nested).unwrap();
    let nested_bin = nested.join("firefox");
    fs::write(&nested_bin, "#!/bin/sh\nexit 0\n").unwrap();
    fs::set_permissions(&nested_bin, fs::Permissions::from_mode(0o755)).unwrap();

    assert_eq!(custom_firefox(&dir), Some(nested_bin.clone()));
    assert_eq!(firefox(&dir), Some(nested_bin));
    let _ = fs::remove_dir_all(&dir);
}

#[test]
fn operator_ownership_survives_viewer_loss_but_not_browser_exit() {
    let mut owner = BrowserOwner::default();
    assert!(owner.available_to_worker(true));
    owner.operator = true;
    assert!(!owner.available_to_worker(true));
    assert!(!owner.available_to_worker(true));
    assert!(owner.available_to_worker(false));
    assert!(owner.available_to_worker(true));
}

#[tokio::test]
async fn god_and_workers_cannot_interrupt_the_operator() {
    let (dir, _, state) = crate::routes_hive::tests::hive_test_state("browser-control");
    let op = Operation::default();
    op.lock().await.operator = true;
    let data = &state.data_dir;
    let socket = session_socket(data, &operator_session(data));
    private_dir(&sockets(data)).unwrap();
    fs::write(&socket, []).unwrap();
    for agent in ["god", "designer", "worker-temp"] {
        let token = state.broker.lock().grant_capability(agent, vec![], false);
        let mut headers = HeaderMap::new();
        headers.insert(
            header::AUTHORIZATION,
            format!("Bearer {token}").parse().unwrap(),
        );
        let Json(res) = agent_browse(
            State(state.clone()),
            Extension(op.clone()),
            headers,
            Json(AgentBrowseReq {
                cwd: None,
                args: vec!["close".into()],
            }),
        )
        .await;
        assert_eq!(res["code"], "operator_active");
        assert!(socket.exists());
    }
    fs::remove_file(socket).unwrap();
    fs::remove_dir(sockets(data)).unwrap();
    fs::remove_dir_all(dir).unwrap();
}
