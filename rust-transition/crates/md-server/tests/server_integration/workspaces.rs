use super::TestOffice;
use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use serde_json::json;
use std::{fs, path::Path};
use tower::ServiceExt;

#[tokio::test]
async fn workspace_file_policy_is_scoped_and_keeps_application_state_private() {
    let office = TestOffice::configured_in("mount/floor/state", |state, root| {
        let mount = root.join("mount");
        state.mounted_home = Some(mount.canonicalize().unwrap());
        state
            .config
            .lock()
            .update(json!({
                "harnessHome": mount.join("floor"),
                "registeredRepos": [mount.join("registered"), root.join("worktrees/outside")],
            }))
            .unwrap();
    });
    let base = &office.root;
    let mount = base.join("mount");
    let floor = mount.join("floor");
    let sibling = mount.join("other-floor");
    let private = floor.join("state");
    let project = floor.join("hive/projects/design");
    let worktree = floor.join("worktrees/designer");
    let registered = mount.join("registered");
    let outside = base.join("worktrees/outside");
    for path in [
        &private,
        &project,
        &worktree,
        &registered,
        &sibling,
        &outside,
    ] {
        fs::create_dir_all(path).unwrap();
        fs::write(path.join("notes.txt"), "scope-fixture").unwrap();
    }
    #[cfg(unix)]
    std::os::unix::fs::symlink(&outside, floor.join("outside-link")).unwrap();

    let read = |root: &Path, rel: &str| {
        TestOffice::json_request("POST", "/api/v1/fs/read", json!({"root":root,"rel":rel}))
    };
    for root in [&project, &worktree, &registered] {
        let file = office
            .request(read(root, "notes.txt"), StatusCode::OK)
            .await;
        assert_eq!(file["content"], "scope-fixture", "{}", root.display());
    }
    for root in [&private, &outside, &sibling] {
        office
            .response(read(root, "notes.txt"), StatusCode::FORBIDDEN)
            .await;
    }
    for request in [
        read(&floor, "state/notes.txt"),
        read(&floor, "../other-floor/notes.txt"),
        #[cfg(unix)]
        read(&floor, "outside-link/notes.txt"),
        TestOffice::json_request(
            "POST",
            "/api/v1/fs/write",
            json!({"root":floor,"rel":"state/notes.txt","content":"edited"}),
        ),
        TestOffice::json_request(
            "POST",
            "/api/v1/fs/rename",
            json!({"root":floor,"from":"state","to":"moved"}),
        ),
    ] {
        office.response(request, StatusCode::FORBIDDEN).await;
    }
    assert_eq!(
        fs::read_to_string(private.join("notes.txt")).unwrap(),
        "scope-fixture"
    );
    let result = office
        .send(
            "POST",
            "/api/v1/fs/search",
            json!({"root":floor,"query":"scope-fixture"}),
        )
        .await;
    let hits = result["hits"].as_array().unwrap();
    assert!(
        hits.iter()
            .any(|hit| hit["rel"] == "hive/projects/design/notes.txt")
    );
    assert!(
        hits.iter()
            .all(|hit| !hit["rel"].as_str().unwrap().starts_with("state/"))
    );
}

#[tokio::test]
async fn brand_kit_is_managed_separately_and_keeps_file_changes() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    let kit = home.join("hive/projects/brandkit");
    let project = home.join("hive/projects/website");
    fs::create_dir_all(kit.join("logo")).unwrap();
    fs::create_dir_all(&project).unwrap();
    fs::write(kit.join("logo.svg"), b"legacy logo").unwrap();
    fs::write(project.join("keep.txt"), b"project contents").unwrap();
    state
        .config
        .lock()
        .update(json!({"registeredRepos":[kit.join("logo")]}))
        .unwrap();
    let listed = office.get("/api/v1/brand-kit").await;

    assert_eq!(listed["ok"], true, "{listed}");
    let root = listed["root"].as_str().unwrap();
    assert_eq!(std::path::Path::new(root), kit.canonicalize().unwrap());
    let files = listed["files"].as_array().unwrap();
    assert!(files.contains(&json!("logo.svg")));
    assert!(files.contains(&json!("guidelines/voice-and-tone.md")));
    assert!(!files.contains(&json!(".md-brandkit-initialized")));
    for endpoint in [
        "/api/v1/projects/list",
        "/api/v1/projects/manage",
        "/api/v1/workspaces/list",
    ] {
        let projects = office.get(endpoint).await.to_string();
        assert!(projects.contains("website"), "{projects}");
        assert!(!projects.contains("brandkit"), "{projects}");
    }
    assert_eq!(
        office
            .send(
                "POST",
                "/api/v1/workspaces/ensure",
                json!({
                    "path": kit.join("another-folder")
                })
            )
            .await["ok"],
        false
    );
    assert_eq!(
        office
            .send(
                "POST",
                "/api/v1/projects/manage/remove",
                json!({
                    "key": root, "action": "trash"
                })
            )
            .await["ok"],
        false
    );

    let upload = async |root: &str, path: &str, content: &'static [u8]| {
        let query = url::form_urlencoded::Serializer::new(String::new())
            .append_pair("root", root)
            .append_pair("path", path)
            .finish();
        let request = Request::post(format!("/api/v1/brand-kit/upload?{query}"))
            .header("content-type", "application/octet-stream")
            .body(Body::from(content))
            .unwrap();
        office
            .app
            .clone()
            .oneshot(request)
            .await
            .unwrap()
            .status()
            .as_u16()
    };
    let delete = async |path: &str, expected: StatusCode| {
        let request = TestOffice::json_request(
            "POST",
            "/api/v1/brand-kit/delete",
            json!({"root":root,"path":path}),
        );
        office.response(request, expected).await;
    };
    let font = "fonts/Display Regular.woff2";
    let (first, second) =
        tokio::join!(upload(root, font, b"font A"), upload(root, font, b"font B"));
    let mut codes = [first, second];
    codes.sort_unstable();
    assert_eq!(codes, [200, 409]);
    let expected: &[u8] = if first == 200 { b"font A" } else { b"font B" };
    assert_eq!(fs::read(kit.join(font)).unwrap(), expected);

    assert_eq!(
        upload(root, "logo/../../website/keep.txt", b"outside").await,
        400
    );
    assert_eq!(upload(root, "fonts/.hidden", b"hidden").await, 400);
    assert_eq!(
        upload(project.to_str().unwrap(), font, b"wrong Office").await,
        409
    );
    delete("logo", StatusCode::BAD_REQUEST).await;
    #[cfg(unix)]
    {
        std::os::unix::fs::symlink(kit.join(font), kit.join("assets/alias.woff2")).unwrap();
        delete("assets/alias.woff2", StatusCode::BAD_REQUEST).await;
        assert_eq!(upload(root, "assets/alias.woff2", b"alias").await, 400);
        assert!(
            !office.get("/api/v1/brand-kit").await["files"]
                .as_array()
                .unwrap()
                .contains(&json!("assets/alias.woff2"))
        );
    }
    assert_eq!(
        fs::read(project.join("keep.txt")).unwrap(),
        b"project contents"
    );

    let palette = "colors/palette.md";
    assert_eq!(
        office
            .send(
                "POST",
                "/api/v1/fs/write",
                json!({
                    "root": root, "rel": palette, "content": "# Approved palette"
                })
            )
            .await["ok"],
        true
    );
    assert_eq!(
        fs::read_to_string(kit.join(palette)).unwrap(),
        "# Approved palette"
    );
    office
        .send("POST", "/api/v1/ide/dirty", json!({ "unsaved": 1 }))
        .await;
    delete(palette, StatusCode::CONFLICT).await;
    assert!(kit.join(palette).is_file());
    office
        .send("POST", "/api/v1/ide/dirty", json!({ "unsaved": 0 }))
        .await;
    delete(palette, StatusCode::OK).await;
    state.hive.lock().ensure_hive().unwrap();
    assert!(
        !office.get("/api/v1/brand-kit").await["files"]
            .as_array()
            .unwrap()
            .contains(&json!(palette))
    );
    assert!(!kit.join(palette).exists());
}

#[tokio::test]
async fn unsupported_engine_never_spawns_and_cleanup_only_archives_automatic_folders() {
    let office = TestOffice::with_home();
    let state = &office.state;
    let home = state.harness_home().unwrap();
    state.hive.lock().ensure_hive().unwrap();
    // The brand kit exists before any agent does, with its sub-folders.
    let kit = home.join("hive/projects/brandkit");
    assert!(kit.join("logo").is_dir() && kit.join("guidelines").is_dir());
    fs::write(kit.join("logo/mark.svg"), "<svg/>").unwrap();

    // Unsupported engines must never spawn, whether using an explicit or automatic folder.
    // Automatic folders allocated before rejection must be safe to clean up.
    for (id, cwd) in [
        ("pty-codex", home.to_str().unwrap()),
        ("pty-auto-pam", "@auto"),
        ("pty-auto-jim", "@auto"),
    ] {
        let res = office
            .send(
                "POST",
                "/api/v1/pty/spawn",
                json!({
                    "id":id,"cwd":cwd,"provider":"codex","command":"codex","args":[]
                }),
            )
            .await;
        assert_eq!(res["ok"], false);
        assert!(
            res["error"]
                .as_str()
                .unwrap()
                .contains("Choose OpenCode or Agy")
        );
        assert!(state.pty.info(id).is_none());
    }
    let listed = office.get("/api/v1/workspaces/managed").await;
    let mut names: Vec<&str> = listed["workspaces"]
        .as_array()
        .unwrap()
        .iter()
        .map(|w| w["name"].as_str().unwrap())
        .collect();
    names.sort();
    assert_eq!(names, ["auto-jim", "auto-pam"]);
    assert!(
        listed["workspaces"]
            .as_array()
            .unwrap()
            .iter()
            .all(|w| w["inUse"] == false)
    );

    // Cleanup archives the unused folders, never the brand kit or user projects.
    fs::create_dir_all(home.join("hive/projects/my-repo")).unwrap();
    let cleaned = office
        .send("POST", "/api/v1/workspaces/managed/cleanup", json!({}))
        .await;
    assert_eq!(cleaned["archived"].as_array().unwrap().len(), 2);
    assert_eq!(cleaned["trashCount"], 2);
    assert!(kit.join("logo/mark.svg").is_file());
    assert!(home.join("hive/projects/my-repo").is_dir());
    for name in names {
        assert!(!home.join("hive/projects").join(name).exists());
    }

    let purged = office
        .send("POST", "/api/v1/workspaces/managed/purge-trash", json!({}))
        .await;
    assert_eq!(purged["purged"], 2);
    assert_eq!(
        fs::read_dir(home.join("hive/.trash/projects"))
            .unwrap()
            .count(),
        0
    );
}
