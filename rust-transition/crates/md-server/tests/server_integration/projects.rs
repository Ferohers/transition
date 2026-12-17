use super::TestOffice;
use axum::{
    body::{Body, to_bytes},
    http::{Request, StatusCode},
};
use serde_json::json;
use std::{
    fs,
    path::{Path, PathBuf},
    process::Command,
};

struct Projects {
    office: TestOffice,
    managed: PathBuf,
    external: PathBuf,
    key: String,
    outside_key: String,
}

impl Projects {
    async fn new() -> Self {
        let office = TestOffice::with_home();
        let managed = office
            .state
            .harness_home()
            .unwrap()
            .join("hive/projects/example");
        let external = office.root.join("external");
        fs::create_dir_all(&managed).unwrap();
        fs::create_dir(&external).unwrap();
        fs::write(managed.join("source.txt"), "project source").unwrap();
        fs::write(external.join("notes.md"), "# External Note").unwrap();
        office
            .state
            .config
            .lock()
            .update(json!({"registeredRepos":[external, office.root]}))
            .unwrap();

        let list = office.get("/api/v1/projects/manage").await;
        let rows = list["projects"].as_array().unwrap();
        assert_eq!(rows.len(), 2, "{list}");
        let project_key = |name: &str, action: &str| {
            let row = rows.iter().find(|p| p["name"] == name).unwrap();
            assert_eq!(row["action"], action);
            row["key"].as_str().unwrap().to_owned()
        };
        Self {
            office,
            managed,
            external,
            key: project_key("example", "trash"),
            outside_key: project_key("external", "remove"),
        }
    }

    #[cfg(unix)]
    fn link_private_file(&self, link: &Path) {
        let secret = self.office.state.data_dir.join("secret.txt");
        fs::write(&secret, "top secret").unwrap();
        std::os::unix::fs::symlink(secret, link).unwrap();
    }
}

fn encode(value: &str) -> String {
    url::form_urlencoded::byte_serialize(value.as_bytes()).collect()
}

#[tokio::test]
async fn project_removal_rechecks_ownership_and_assignments() {
    let projects = Projects::new().await;
    let office = &projects.office;
    let remove = |key: &str, action: &str| {
        office.send(
            "POST",
            "/api/v1/projects/manage/remove",
            json!({ "key":key, "action":action }),
        )
    };
    assert_eq!(remove(&projects.outside_key, "trash").await["ok"], false);
    assert_eq!(remove(&projects.outside_key, "remove").await["ok"], true);
    assert_eq!(
        fs::read_to_string(projects.external.join("notes.md")).unwrap(),
        "# External Note"
    );
    let list = office.get("/api/v1/projects/manage").await;
    let remaining = list["projects"].as_array().unwrap();
    assert_eq!(remaining.len(), 1);
    assert_eq!(remaining[0]["key"], projects.key);

    // Another UI assigned the project after the list was read.
    assert!(
        office
            .put_roster(&json!({"agents":[{"id":"agent-1","cwd":projects.managed}],"archived":[],"restorable":[]}))
            .await
    );
    assert_eq!(remove(&projects.key, "trash").await["ok"], false);
    assert!(projects.managed.is_dir());
}

fn check_zip(path: &Path, bytes: &[u8]) {
    fs::write(path, bytes).unwrap();
    let listing = Command::new("unzip")
        .args(["-Z", "-1"])
        .arg(path)
        .output()
        .unwrap();
    assert!(listing.status.success());
    let entries = String::from_utf8_lossy(&listing.stdout);
    assert!(!entries.contains("escape-link.txt"), "{entries}");
    let file = Command::new("unzip")
        .arg("-p")
        .arg(path)
        .arg("example/source.txt")
        .output()
        .unwrap();
    assert!(file.status.success(), "{entries}");
    assert_eq!(file.stdout, b"project source");
}

#[tokio::test]
async fn project_downloads_serve_registered_archives_and_reject_unknown_folders() {
    let projects = Projects::new().await;
    let office = &projects.office;
    let unknown = office.root.join("unknown");
    fs::create_dir(&unknown).unwrap();
    let download = |key: &str, suffix: &str| {
        Request::get(format!(
            "/api/v1/projects/manage/download?key={}{}",
            encode(key),
            suffix
        ))
        .body(Body::empty())
        .unwrap()
    };
    office
        .response(
            download(unknown.to_str().unwrap(), ""),
            StatusCode::NOT_FOUND,
        )
        .await;

    let archive = office
        .response(download(&projects.key, ""), StatusCode::OK)
        .await;
    assert!(
        archive.headers()["content-disposition"]
            .to_str()
            .unwrap()
            .contains("example.tar.gz")
    );
    let package = office.root.join("download.tar.gz");
    fs::write(
        &package,
        to_bytes(archive.into_body(), 128 * 1024).await.unwrap(),
    )
    .unwrap();
    let stored = Command::new("tar")
        .arg("-xOzf")
        .arg(&package)
        .arg("example/source.txt")
        .output()
        .unwrap();
    assert!(stored.status.success());
    assert_eq!(stored.stdout, b"project source");

    #[cfg(unix)]
    projects.link_private_file(&projects.managed.join("escape-link.txt"));
    let zip = office
        .response(download(&projects.key, "&format=zip"), StatusCode::OK)
        .await;
    assert_eq!(zip.headers()["content-type"], "application/zip");
    assert!(
        zip.headers()["content-disposition"]
            .to_str()
            .unwrap()
            .contains("example.zip")
    );
    check_zip(
        &office.root.join("download.zip"),
        &to_bytes(zip.into_body(), 256 * 1024).await.unwrap(),
    );
}

#[tokio::test]
async fn project_share_accepts_grouped_password_and_excludes_symlinks() {
    let projects = Projects::new().await;
    #[cfg(unix)]
    projects.link_private_file(&projects.managed.join("escape-link.txt"));
    let office = &projects.office;
    let created = office
        .send(
            "POST",
            "/api/v1/share/project",
            json!({"key": projects.key}),
        )
        .await;
    assert_eq!(created["ok"], true);
    assert_eq!(created["share"]["fileName"], "example.zip");
    let id = created["share"]["id"].as_str().unwrap();
    let url = format!("/share/{id}");
    let prompt = office
        .response(
            Request::get(&url)
                .header("accept", "text/html")
                .body(Body::empty())
                .unwrap(),
            StatusCode::OK,
        )
        .await;
    let html = to_bytes(prompt.into_body(), 128 * 1024).await.unwrap();
    let password = created["password"].as_str().unwrap();
    let html = std::str::from_utf8(&html).unwrap();
    assert!(html.contains("example.zip"));
    assert!(!html.contains(password));

    let submit = |code: &str| {
        Request::post(&url)
            .header("content-type", "application/x-www-form-urlencoded")
            .body(Body::from(format!("password={code}")))
            .unwrap()
    };
    office
        .response(submit("WRONG"), StatusCode::UNAUTHORIZED)
        .await;
    assert_eq!(password.len(), 12);
    let grouped =
        format!("{}-{}-{}", &password[..4], &password[4..8], &password[8..]).to_lowercase();
    let download = office.response(submit(&grouped), StatusCode::OK).await;
    check_zip(
        &office.root.join("shared.zip"),
        &to_bytes(download.into_body(), 256 * 1024).await.unwrap(),
    );
    assert_eq!(
        office
            .send("DELETE", &format!("/api/v1/share/{id}"), json!({}))
            .await["ok"],
        true
    );
}

#[tokio::test]
async fn ide_shares_registered_files_and_rejects_symlink_escapes() {
    let projects = Projects::new().await;
    let office = &projects.office;
    let share = |rel: &str| {
        office.send(
            "POST",
            "/api/v1/share",
            json!({"root":projects.external, "rel":rel}),
        )
    };
    let created = share("notes.md").await;
    assert_eq!(created["ok"], true);
    let id = created["share"]["id"].as_str().unwrap();
    let request = Request::get(format!("/share/{id}"))
        .header("x-md-share-password", created["password"].as_str().unwrap())
        .body(Body::empty())
        .unwrap();
    let file = office.response(request, StatusCode::OK).await;
    assert_eq!(
        to_bytes(file.into_body(), 128 * 1024)
            .await
            .unwrap()
            .as_ref(),
        b"# External Note"
    );
    #[cfg(unix)]
    {
        projects.link_private_file(&projects.external.join("escape-file.txt"));
        assert_eq!(share("escape-file.txt").await["ok"], false);
    }
}

#[tokio::test]
async fn projects_and_workspaces_distinguish_repositories_from_private_office_folders() {
    let office = TestOffice::new();
    let root = &office.root;
    let data = &office.state.data_dir;
    let home = root.join("HarnessAgents2");
    let other_floor = root.join("HarnessAgents");
    let registered = root.join("my-real-app");
    let assigned = root.join("agent-real-repo");
    for folder in [
        "hive/agents/god",
        "worktrees/wt-1",
        "hive/projects/temp-proj",
    ] {
        fs::create_dir_all(home.join(folder)).unwrap();
    }
    fs::create_dir_all(other_floor.join("hive")).unwrap();
    fs::write(other_floor.join("roster.json"), r#"{"agents":[]}"#).unwrap();
    fs::write(other_floor.join("hive/registry.json"), r#"{"agents":{}}"#).unwrap();
    for repo in [&registered, &assigned] {
        fs::create_dir(repo).unwrap();
        assert!(md_git::init_repo_sync(repo, Some("init")));
    }
    office.state.config.lock().update(json!({
        "harnessHome":home,
        "registeredRepos":[home,home.join("hive"),home.join("worktrees/wt-1"),other_floor,data,registered]
    })).unwrap();
    office.state.sync_hive_home();
    fs::write(home.join("roster.json"),json!({
        "agents":[{"id":"god","name":"Altan","cwd":home},{"id":"dev-1","name":"Ada","cwd":assigned}],
        "archived":[], "restorable":[]
    }).to_string()).unwrap();

    let list = office.get("/api/v1/projects/list").await;
    let managed = list["projects"]
        .as_array()
        .unwrap()
        .iter()
        .find(|p| p["name"] == "temp-proj")
        .unwrap();
    assert!(managed["local"]["path"].is_string());
    let mut names: Vec<_> = list["projects"]
        .as_array()
        .unwrap()
        .iter()
        .map(|p| p["name"].as_str().unwrap())
        .collect();
    names.sort_unstable();
    assert_eq!(names, ["agent-real-repo", "my-real-app", "temp-proj"]);

    let workspaces = office.get("/api/v1/workspaces/list").await;
    let folders = workspaces["folders"].as_array().unwrap();
    assert!(!folders.contains(&json!(home)));
    assert!(
        folders
            .iter()
            .any(|f| f.as_str().unwrap().ends_with("my-real-app"))
    );

    let browse = office
        .get(&format!(
            "/api/v1/workspaces/browse?path={}",
            encode(root.to_str().unwrap())
        ))
        .await;
    let dirs: Vec<_> = browse["dirs"]
        .as_array()
        .unwrap()
        .iter()
        .map(|d| d["name"].as_str().unwrap())
        .collect();
    for name in ["HarnessAgents2", "HarnessAgents"] {
        assert!(!dirs.contains(&name), "{dirs:?}");
    }
    for name in ["my-real-app", "agent-real-repo"] {
        assert!(dirs.contains(&name), "{dirs:?}");
    }
}

#[tokio::test]
async fn mounted_project_creation_stays_in_hive_projects() {
    let office = TestOffice::configured(|state, root| {
        let mounted = root.canonicalize().unwrap().join("office");
        let home = mounted.join("workspace");
        fs::create_dir_all(home.join("hive/projects")).unwrap();
        state.mounted_home = Some(mounted);
        state
            .config
            .lock()
            .update(json!({"harnessHome":home}))
            .unwrap();
    });
    let home = office.state.harness_home().unwrap();
    let projects = home.join("hive/projects");
    let elsewhere = home.parent().unwrap().join("elsewhere");
    fs::create_dir(&elsewhere).unwrap();
    #[cfg(unix)]
    std::os::unix::fs::symlink(&elsewhere, projects.join("escape")).unwrap();
    let ensure =
        |path: &str| office.send("POST", "/api/v1/workspaces/ensure", json!({"path":path}));
    let created = ensure("demo/nested").await;
    assert_eq!(created["path"], json!(projects.join("demo/nested")));
    assert!(projects.join("demo/nested").is_dir());
    for path in [
        "../outside",
        elsewhere.to_str().unwrap(),
        #[cfg(unix)]
        "escape/child",
    ] {
        let rejected = ensure(path).await;
        assert_eq!(rejected["ok"], false, "{path}: {rejected}");
    }
    assert!(!elsewhere.join("child").exists());
    assert!(!home.join("hive/outside").exists());
}

#[tokio::test]
async fn workspace_creation_initializes_a_git_repository() {
    let office = TestOffice::with_home();
    let path = office
        .state
        .harness_home()
        .unwrap()
        .join("hive/projects/launcher-proj");
    office
        .send("POST", "/api/v1/workspaces/ensure", json!({"path":path}))
        .await;
    assert!(md_git::is_repo_sync(&path));
    let git_uri = format!("/api/v1/git/is-repo?cwd={}", encode(path.to_str().unwrap()));
    assert_eq!(office.get(&git_uri).await, true);
}

#[tokio::test]
async fn workspace_file_edits_and_ide_dirty_state_round_trip() {
    let office = TestOffice::with_home();
    let floor = office.state.harness_home().unwrap();
    let file = json!({ "root": floor, "rel": "hello.txt" });
    assert_eq!(
        office.send("POST", "/api/v1/fs/create", &file).await["ok"],
        true
    );
    let mut write = file.clone();
    write["content"] = json!("phase-4-ok");
    assert_eq!(
        office.send("POST", "/api/v1/fs/write", write).await["ok"],
        true
    );
    assert_eq!(
        office.send("POST", "/api/v1/fs/read", file).await["content"],
        "phase-4-ok"
    );

    // Verify the populated state first. An ignored dirty report would otherwise
    // also look like a successful clear.
    for (unsaved, files) in [(2, vec!["hello.txt"]), (0, vec![])] {
        let dirty = json!({ "unsaved": unsaved, "openFiles": files });
        assert_eq!(
            office.send("POST", "/api/v1/ide/dirty", dirty).await["ok"],
            true
        );
        let state = office.get("/api/v1/ide/state").await;
        assert_eq!(state["unsavedCount"], unsaved);
        assert_eq!(state["openFiles"], json!(files));
    }
}

#[tokio::test]
async fn uploaded_file_can_be_downloaded_and_inspected_but_outside_files_cannot_be_read() {
    let office = TestOffice::with_home();
    let upload = office
        .send(
            "POST",
            "/api/v1/fs/upload",
            json!({"name":"note.txt","base64":"SGVsbG8gd29ybGQ="}),
        )
        .await;
    assert_eq!(upload["ok"], true);
    let path = upload["path"].as_str().unwrap();
    let raw = |path: &str| {
        Request::get(format!("/api/v1/fs/raw?path={}", encode(path)))
            .body(Body::empty())
            .unwrap()
    };
    let response = office.response(raw(path), StatusCode::OK).await;
    assert_eq!(
        to_bytes(response.into_body(), 1024).await.unwrap().as_ref(),
        b"Hello world"
    );
    let inspected = office
        .send("POST", "/api/v1/share/inspect", json!({"paths":[path]}))
        .await;
    assert_eq!(inspected[0]["ok"], true);
    assert_eq!(inspected[0]["size"], 11);
    let outside = office.root.join("outside.txt");
    fs::write(&outside, "private").unwrap();
    office
        .response(raw(outside.to_str().unwrap()), StatusCode::FORBIDDEN)
        .await;
}

#[tokio::test]
async fn attachment_upload_accepts_more_than_axums_default_body_limit() {
    use base64::{Engine, engine::general_purpose::STANDARD};
    let office = TestOffice::with_home();
    let bytes = vec![0xABu8; 2_500_000];
    let upload = office
        .send(
            "POST",
            "/api/v1/fs/upload",
            json!({
                "name":"photo.jpg","base64":STANDARD.encode(&bytes),"scope":"attachments"
            }),
        )
        .await;
    assert_eq!(upload["ok"], true);
    assert_eq!(upload["bytes"], bytes.len());
    assert!(fs::read(upload["path"].as_str().unwrap()).unwrap() == bytes);
}
