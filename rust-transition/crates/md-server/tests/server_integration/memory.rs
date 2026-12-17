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
