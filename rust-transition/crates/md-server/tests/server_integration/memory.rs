use super::TestOffice;
use axum::http::StatusCode;
use serde_json::json;

#[tokio::test]
async fn memory_batch_and_search_return_the_saved_note() {
    let office = TestOffice::with_home();
    let note = "Always verify with cargo test.";
    let saved = office
        .send("PUT", "/api/v1/memory/michael", json!({"content": note}))
        .await;
    assert_eq!(saved["ok"], true);
    let path = "/api/v1/memory";
    let batch = office
        .send(
            "POST",
            path,
            json!({"agentIds":["michael","missing","michael"]}),
        )
        .await;
    assert_eq!(
        batch,
        json!({"ok": true, "memories":{"michael": note, "missing": ""}})
    );

    for ids in [vec!["../outside"], vec!["michael"; 129]] {
        let request = TestOffice::json_request("POST", path, json!({"agentIds": ids}));
        office.request(request, StatusCode::BAD_REQUEST).await;
    }
    let hits = office.get("/api/v1/memory/search?q=cargo").await;
    assert_eq!(hits[0]["agentId"], "michael");
    assert_eq!(hits[0]["snippet"], note);
    let index = office
        .state
        .harness_home()
        .unwrap()
        .join("hive/memory-index.md");
    assert!(
        std::fs::read_to_string(index)
            .unwrap()
            .contains("michael  michael  active")
    );
}

#[tokio::test]
async fn agent_checkpoint_becomes_visible_to_siblings_and_scoped_search() {
    let office = TestOffice::with_home();
    let hive = office.state.harness_home().unwrap().join("hive");
    let dir = hive.join("agents/artist");
    std::fs::create_dir_all(&dir).unwrap();
    let path = dir.join("memory.md");
    std::fs::write(&path, "# Memory\n").unwrap();
    office.send("POST", "/api/v1/memory/index", json!({})).await;
    let index = hive.join("memory-index.md");
    assert!(
        std::fs::read_to_string(&index)
            .unwrap()
            .contains("artist  artist  empty")
    );
    let mut events = office.state.events_tx.subscribe();
    std::fs::write(&path, "# Memory\n## HAR-8\nUse cobalt for the banner.").unwrap();
    let report = async |format: &str, event: &str| {
        let mut request = TestOffice::json_request(
            "POST",
            &format!("/hook/artist?format={format}"),
            json!({
                "hook_event_name": event, "agent_id": "artist",
            }),
        );
        request
            .headers_mut()
            .insert("authorization", "Bearer test-hook-token".parse().unwrap());
        office.response(request, StatusCode::OK).await;
    };
    report("opencode", "Stop").await;
    let updated = std::fs::read_to_string(index).unwrap();
    assert!(updated.contains("artist  artist  active"), "{updated}");
    assert!(updated.contains(path.to_str().unwrap()));
    assert_eq!(
        super::emitted(&mut events, "hive:memoryChanged")[0]["agentId"],
        "artist"
    );
    let query = "/api/v1/memory/search?q=banner+cobalt&wing=";
    assert_eq!(
        office.get(&format!("{query}artist")).await[0]["snippet"],
        "Use cobalt for the banner."
    );
    assert_eq!(office.get(&format!("{query}other")).await, json!([]));
    report("opencode", "Stop").await;
    assert!(super::emitted(&mut events, "hive:memoryChanged").is_empty());
    std::fs::write(&path, "# Memory\n").unwrap();
    report("agy", "PostToolUse").await;
    assert_eq!(super::emitted(&mut events, "hive:memoryChanged").len(), 1);
    assert!(
        std::fs::read_to_string(hive.join("memory-index.md"))
            .unwrap()
            .contains("artist  artist  empty")
    );
    assert_eq!(office.get(&format!("{query}artist")).await, json!([]));
}

#[tokio::test]
async fn knowledge_search_returns_the_right_ingested_and_uploaded_documents() {
    let office = TestOffice::with_home();
    for (route, document, title, query) in [
        (
            "ingest",
            json!({"title":"Guide", "text":"Floor sizing preserves viewport aspect."}),
            "Guide",
            "viewport",
        ),
        (
            "upload",
            json!({"fileName":"brief.md", "text":"Quantum caching design notes."}),
            "brief.md",
            "caching",
        ),
    ] {
        let saved = office
            .send("POST", &format!("/api/v1/kg/{route}"), document)
            .await;
        assert_eq!(saved["ok"], true);
        let hits = office.get(&format!("/api/v1/kg/search?q={query}")).await;
        assert_eq!(hits[0]["docId"], saved["docId"].as_str().unwrap());
        assert_eq!(hits[0]["title"], title);
        assert!(hits[0]["snippet"].as_str().unwrap().contains(query));
    }
}

#[tokio::test]
async fn usage_limits_include_one_row_per_current_and_legacy_engine() {
    let office = TestOffice::with_home();
    let limits_json = office.get("/api/v1/usage/limits").await;
    let engines = limits_json["engines"].as_array().unwrap();
    for id in ["opencode", "antigravity", "claude", "codex", "grok"] {
        let mut rows = engines.iter().filter(|engine| engine["engine"] == id);
        let engine = rows.next().unwrap_or_else(|| panic!("missing {id} usage"));
        assert!(engine["windows"].is_array(), "invalid {id} usage windows");
        assert!(rows.next().is_none(), "duplicate {id} usage");
    }
}

#[tokio::test]
async fn memory_and_token_limit_views_reflect_config_changes() {
    let office = TestOffice::with_home();
    office
        .send(
            "PATCH",
            "/api/v1/config",
            json!({
                "semanticMemory": false, "embeddingModel": "embeddinggemma"
            }),
        )
        .await;
    let memory = office.get("/api/v1/memory/status").await;
    assert_eq!(memory["enabled"], false);
    assert_eq!(memory["model"], "embeddinggemma");

    // Legacy numeric limits default to a day alongside explicit periods.
    for (id, limit) in [
        ("michael", json!(500000)),
        ("god", json!({"period":"week", "cap":250000})),
    ] {
        let saved = office
            .send(
                "POST",
                "/api/v1/config/token-limit",
                json!({"agentId":id, "limit":limit}),
            )
            .await;
        assert_eq!(saved["ok"], true);
    }
    let view = office
        .send(
            "POST",
            "/api/v1/token-limits/view",
            json!({"agentIds":["god","michael"]}),
        )
        .await;
    let agents = &view["agents"];
    assert_eq!(agents["god"]["limit"]["cap"], 250000);
    assert_eq!(agents["god"]["period"], "week");
    assert_eq!(agents["michael"]["limit"]["cap"], 500000);
    assert_eq!(agents["michael"]["period"], "day");
}

#[tokio::test]
async fn voice_memory_survives_restart_and_respects_the_agent_project() {
    let office = TestOffice::with_home();
    let home = office.state.harness_home().unwrap();
    let path = office.root.join("notes.db");
    *office.state.db.lock() = md_db::PersistStore::open(&path).unwrap();
    let mut agents = Vec::new();
    for (id, project) in [
        ("artist", "website"),
        ("writer", "website"),
        ("other", "finance"),
    ] {
        let cwd = home.join("hive/projects").join(project);
        std::fs::create_dir_all(&cwd).unwrap();
        office
            .state
            .hooks
            .issue_agent_token(id, Some(cwd.canonicalize().unwrap()));
        let token = office
            .state
            .broker
            .lock()
            .grant_capability(id, vec![], false);
        agents.push(token);
    }
    let notes = "/api/v1/memory/voice/notes";
    let save = async |body| office.send("POST", notes, body).await;
    let body =
        json!({"text":"Cobalt is our accent", "category":"preference", "topic":"Accent color"});
    let created = save(body.clone()).await;
    assert_eq!(created["ok"], true);
    assert_eq!(save(body).await["duplicate"], true);
    let specific =
        save(json!({"text":"Cobalt banner", "scope":"project","target":"website"})).await;
    assert_eq!(specific["note"]["scope"], "project");
    let private = save(json!({"text":"Cobalt signature", "scope":"agent","target":"artist"})).await;
    assert_eq!(private["note"]["target"], "artist");
    let voice_view = office.get("/api/v1/memory/artist?includeVoice=true").await;
    assert_eq!(voice_view["voiceNotes"], json!(["Cobalt signature"]));
    assert_eq!(office.get("/api/v1/memory/artist").await["content"], "");
    assert_eq!(
        office.get("/api/v1/memory/writer?includeVoice=true").await["voiceNotes"],
        json!([])
    );
    *office.state.db.lock() = md_db::PersistStore::open(&path).unwrap();
    assert_eq!(
        office.get(notes).await["notes"].as_array().unwrap().len(),
        3
    );
    let search = async |idx: usize, query: &str, status| {
        let req = axum::http::Request::get(format!("/api/v1/hive/memory/search?q=cobalt{query}"))
            .header("authorization", format!("Bearer {}", agents[idx]))
            .body(axum::body::Body::empty())
            .unwrap();
        office.request(req, status).await
    };
    for (idx, count) in [(0, 3), (1, 2), (2, 1)] {
        let result = search(idx, "", StatusCode::OK).await;
        assert_eq!(result["hits"].as_array().unwrap().len(), count, "{result}");
        assert!(!result.to_string().contains(home.to_str().unwrap()));
    }
    search(2, "&project=website", StatusCode::FORBIDDEN).await;
    let worktree = home.join("worktrees/review");
    let session = office
        .state
        .hooks
        .issue_agent_token("writer", Some(worktree.clone()));
    assert_eq!(
        search(1, "", StatusCode::OK).await["hits"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    let project = home.join("hive/projects/website").canonicalize().unwrap();
    office
        .state
        .hooks
        .bind_memory_project("writer", &session, &project);
    assert_eq!(office.state.hooks.agent_project("writer"), Some(worktree));
    assert_eq!(
        search(1, "", StatusCode::OK).await["hits"]
            .as_array()
            .unwrap()
            .len(),
        2
    );
    office
        .state
        .hooks
        .issue_agent_token("writer", Some(home.join("hive/projects/finance")));
    office
        .state
        .hooks
        .bind_memory_project("writer", &session, &project);
    search(1, "&project=website", StatusCode::FORBIDDEN).await;
    assert_eq!(
        search(1, "&agent=artist", StatusCode::OK).await["hits"],
        json!([])
    );
    assert_eq!(
        office
            .get("/api/v1/memory/search?q=cobalt")
            .await
            .as_array()
            .unwrap()
            .len(),
        3
    );
    let url = format!("{notes}/{}", created["note"]["id"].as_str().unwrap());
    let update = json!({"revision":1,"text":"Emerald is our accent"});
    office.send("PATCH", &url, &update).await;
    office
        .request(
            TestOffice::json_request("PATCH", &url, update),
            StatusCode::CONFLICT,
        )
        .await;
    assert_eq!(search(2, "", StatusCode::OK).await["hits"], json!([]));
    office
        .send("PATCH", &url, json!({"revision":2,"archived":true}))
        .await;
    assert_eq!(
        office.get("/api/v1/memory/search?q=emerald").await,
        json!([])
    );
    office
        .send("PATCH", &url, json!({"revision":3,"archived":false}))
        .await;
    assert_eq!(
        office
            .get("/api/v1/memory/search?q=emerald")
            .await
            .as_array()
            .unwrap()
            .len(),
        1
    );
    office.send("DELETE", &url, json!({"revision":4})).await;
    assert_eq!(
        office.get("/api/v1/memory/search?q=emerald").await,
        json!([])
    );
    assert_eq!(
        office.get(notes).await["notes"].as_array().unwrap().len(),
        2
    );
}

#[tokio::test]
async fn agent_cli_uses_both_provider_bootstraps_and_only_returns_authorized_excerpts() {
    use std::fs;
    let office = TestOffice::with_home();
    let home = office.state.harness_home().unwrap().canonicalize().unwrap();
    let project = home.join("hive/projects/website");
    fs::create_dir_all(&project).unwrap();
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let url = format!("http://{}", listener.local_addr().unwrap());
    let app = office.app.clone();
    let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    let mut tokens = Vec::new();
    for (agent, provider) in [("designer", "agy"), ("reviewer", "opencode")] {
        let mut opts = md_pty::manager::SpawnOptions {
            id: agent.into(),
            cwd: project.to_string_lossy().into_owned(),
            command: provider.into(),
            args: vec![],
            cols: None,
            rows: None,
            env: Default::default(),
            shell_script: None,
            provider: Some(provider.into()),
            resume: None,
            hive: None,
        };
        md_server::hive_bootstrap::prepare_agent_spawn(
            &office.state,
            &mut opts,
            agent,
            agent,
            provider,
            false,
            None,
        )
        .unwrap();
        assert!(
            md_server::hive_bootstrap::build_seed_prompt(
                &home.join("hive"),
                agent,
                agent,
                false,
                None,
                &opts.cwd
            )
            .contains("md-hive memory search")
        );
        tokens.push(opts.env["MD_BROKER_TOKEN"].clone());
    }
    let run = async |idx: usize, args: &[&str]| {
        let out = tokio::process::Command::new(home.join("hive/bin/md-hive"))
            .env_clear()
            .env("PATH", "/usr/bin:/bin")
            .env("HOME", &home)
            .env("MD_SERVER_URL", &url)
            .env("MD_BROKER_TOKEN", &tokens[idx])
            .env("MD_BROWSER_CLI", env!("CARGO_BIN_EXE_md-server"))
            .args(["memory", "search"])
            .args(args)
            .output()
            .await
            .unwrap();
        assert!(
            out.status.success(),
            "{} {}",
            String::from_utf8_lossy(&out.stdout),
            String::from_utf8_lossy(&out.stderr)
        );
        serde_json::from_slice::<serde_json::Value>(&out.stdout).unwrap()
    };
    let note = office
        .send(
            "POST",
            "/api/v1/memory/voice/notes",
            json!({"text":"Cobalt #24 & ivory","category":"preference"}),
        )
        .await;
    office
        .state
        .hive
        .lock()
        .add_task(json!({"id":"HAR-12","assignee":"designer","cwd":project,
        "title":"Cobalt banner","status":"done","summary":"Approved by Robin"}))
        .unwrap();
    fs::write(home.join("hive/agents/designer/memory.md"),
        "# Memory\nPrivate cobalt draft referencing HAR-12
```md
## HAR-12 Example
Cobalt private example
```
Cobalt private prose
~~~~
## HAR-12 Example
~~~
Cobalt private example
~~~~
    ## HAR-12 Indented code
Cobalt private example
## HAR-12 Design
Cobalt outline
## HAR-123 Unrelated
Cobalt private work\n").unwrap();
    for idx in 0..2 {
        let response = run(idx, &["cobalt #24 &"]).await;
        assert_eq!(response["hits"][0]["excerpt"], note["note"]["text"]);
        assert_eq!(response["hits"][0]["author"], "human");
    }
    let result = run(
        1,
        &["cobalt", "--agent", "designer", "--project", "website"],
    )
    .await;
    let hits = result["hits"].as_array().unwrap();
    assert_eq!(hits.len(), 2, "{result}");
    assert!(
        hits.iter()
            .any(|h| h["source"] == "checkpoint" && h["excerpt"] == "Cobalt outline")
    );
    assert!(
        hits.iter()
            .any(|h| h["source"] == "task" && h["taskId"] == "HAR-12")
    );
    assert!(!result.to_string().to_lowercase().contains("private"));
    assert_eq!(
        run(0, &["private draft"]).await["hits"]
            .as_array()
            .unwrap()
            .len(),
        1
    );
    server.abort();
}

#[tokio::test]
async fn concurrent_voice_edits_preserve_one_revision_and_reject_the_loser() {
    use tower::ServiceExt;
    let office = TestOffice::with_home();
    let notes = "/api/v1/memory/voice/notes";
    let original = office.send("POST", notes, json!({"text":"Original draft"})).await;
    let url = format!("{notes}/{}", original["note"]["id"].as_str().unwrap());
    let edit = |text: &str| office.app.clone().oneshot(TestOffice::json_request(
        "PATCH", &url, json!({"revision":1, "text":text}),
    ));
    let (first, second) = tokio::join!(edit("Amber"), edit("Indigo"));
    let statuses = (first.unwrap().status(), second.unwrap().status());
    let winner = match statuses {
        (StatusCode::OK, StatusCode::CONFLICT) => "Amber",
        (StatusCode::CONFLICT, StatusCode::OK) => "Indigo",
        _ => panic!("expected exactly one successful edit, got {statuses:?}"),
    };
    let saved = &office.get(notes).await["notes"][0];
    assert_eq!(saved["revision"], 2);
    assert_eq!(saved["text"], winner);
    assert_eq!(saved["previous"].as_array().unwrap().len(), 1);
    assert_eq!(saved["previous"][0]["text"], "Original draft");
    assert_eq!(office.get("/api/v1/memory/search?q=original").await, json!([]));
}

#[tokio::test]
async fn voice_memory_rejects_invalid_scopes_conflicts_secrets_and_agent_writes() {
    let office = TestOffice::with_home();
    let url = "/api/v1/memory/voice/notes";
    for body in [
        json!({"text":"  "}),
        json!({"text":"x".repeat(1201)}),
        json!({"text":"keep this","scope":"project","target":"missing"}),
        json!({"text":"keep this","scope":"agent","target":"missing"}),
        json!({"text":"keep this","scope":"office","target":"designer"}),
        json!({"text":"password=example-not-real"}),
        json!({"text":"My password is synthetic"}),
        json!({"text":"API key: test"}),
        json!({"text":"A reminder", "topic":"My access token is synthetic"}),
    ] {
        office
            .response(
                TestOffice::json_request("POST", url, body),
                StatusCode::BAD_REQUEST,
            )
            .await;
    }
    let mut req = TestOffice::json_request("POST", url, json!({"text":"private"}));
    let token = office
        .state
        .broker
        .lock()
        .grant_capability("designer", vec![], false);
    req.headers_mut()
        .insert("authorization", format!("Bearer {token}").parse().unwrap());
    office.response(req, StatusCode::FORBIDDEN).await;
    let input = json!({"text":"I prefer blue","category":"preference","topic":"Accent"});
    let (a, b) = tokio::join!(
        office.send("POST", url, &input),
        office.send("POST", url, &input)
    );
    assert_eq!(a["note"]["id"], b["note"]["id"]);
    office
        .response(
            TestOffice::json_request(
                "POST",
                url,
                json!({
                    "text":"I prefer red","category":"preference","topic":"accent"
                }),
            ),
            StatusCode::CONFLICT,
        )
        .await;
    assert_eq!(office.get(url).await["notes"].as_array().unwrap().len(), 1);
}
