use super::TestOffice;
use axum::{
    body::Body,
    http::{Request, StatusCode},
};
use serde_json::json;

#[tokio::test]
async fn office_and_ide_assets_are_served_with_uncached_entry_modules() {
    let office = TestOffice::new();
    for uri in [
        "/health",
        "/ide",
        "/",
        "/cth-web.js",
        "/ide.html",
        "/static/styles.css",
        "/static/app.js",
        "/favicon.ico",
        "/favicon-16x16.png",
        "/favicon-32x32.png",
        "/apple-touch-icon.png",
        "/android-chrome-192x192.png",
        "/android-chrome-512x512.png",
        "/site.webmanifest",
    ] {
        office
            .response(
                Request::get(uri).body(Body::empty()).unwrap(),
                StatusCode::OK,
            )
            .await;
    }
    for uri in ["/src/app.js", "/src-20261202-1/app.js"] {
        let response = office
            .response(
                Request::get(uri).body(Body::empty()).unwrap(),
                StatusCode::OK,
            )
            .await;
        assert_eq!(
            response.headers()[axum::http::header::CACHE_CONTROL],
            "no-store",
            "{uri}"
        );
    }
}

#[tokio::test]
async fn compatibility_endpoints_accept_browser_requests() {
    let office = TestOffice::new();
    for uri in [
        "/api/v1/presets",
        "/api/v1/themes/workbench",
        "/api/v1/cloud/list",
        "/api/v1/connections/list",
        "/api/v1/update/status",
        "/api/v1/license/status",
    ] {
        office.get(uri).await;
    }
    office
        .response(
            TestOffice::json_request("POST", "/api/v1/analytics/funnel", json!({})),
            StatusCode::OK,
        )
        .await;
}

#[tokio::test]
async fn cross_origin_tasks_and_rebound_config_requests_are_rejected() {
    let office = TestOffice::new();
    let config = json!({"harnessHome": office.root.join("office"), "onboardingComplete":true});
    office.send("PATCH", "/api/v1/config", config).await;
    assert_eq!(
        office.get("/api/v1/config").await["onboardingComplete"],
        true
    );
    let task = || {
        TestOffice::json_request(
            "POST",
            "/api/v1/hive/tasks",
            json!({"id":"MD-10","title":"Review"}),
        )
    };
    let mut cross_origin = task();
    cross_origin
        .headers_mut()
        .insert("origin", "https://evil.example".parse().unwrap());
    office.response(cross_origin, StatusCode::FORBIDDEN).await;
    office.response(task(), StatusCode::OK).await;
    let rebound = Request::get("/api/v1/config")
        .header("host", "evil.example:3110")
        .body(Body::empty())
        .unwrap();
    office.response(rebound, StatusCode::FORBIDDEN).await;
}

#[tokio::test]
async fn task_revision_skips_unchanged_ledgers_and_refuses_damage() {
    let office = TestOffice::with_home();
    let path = office
        .state
        .hive
        .lock()
        .ensure_hive()
        .unwrap()
        .join("tasks.json");
    let mut cards: Vec<_> = (0..10000)
        .map(|i| {
            serde_json::json!({
                "id": format!("card-{i}"), "title":"Report", "status":"done", "assignee":"editor",
            })
        })
        .collect();
    let write = |cards: &[serde_json::Value]| {
        std::fs::write(
            &path,
            serde_json::json!({"tasks":cards,"_history":{"private":true}}).to_string(),
        )
        .unwrap();
    };
    write(&cards);
    let first = office.get("/api/v1/hive/tasks?since=").await;
    assert_eq!(first["tasks"].as_array().unwrap().len(), cards.len());
    assert!(first.get("_history").is_none());
    let stamp = first["stamp"].as_str().unwrap();
    let since = format!("/api/v1/hive/tasks?since={stamp}");
    let (a, b) = tokio::join!(office.get(&since), office.get(&since));
    assert_eq!(a, serde_json::json!({"stamp":stamp}));
    assert_eq!(b, a);
    assert!(a.to_string().len() < 64);
    cards[0]["assignee"] = serde_json::json!("writer");
    cards[1]["status"] = serde_json::json!("todo");
    write(&cards);
    let changed = office.get(&since).await;
    assert_ne!(changed["stamp"], first["stamp"]);
    assert_eq!(changed["tasks"][0], cards[0]);
    assert_eq!(changed["tasks"][1], cards[1]);
    std::fs::write(&path, "{").unwrap();
    for url in [since.as_str(), "/api/v1/hive/tasks"] {
        let result = office
            .request(
                axum::http::Request::get(url)
                    .body(axum::body::Body::empty())
                    .unwrap(),
                axum::http::StatusCode::INTERNAL_SERVER_ERROR,
            )
            .await;
        assert!(result.get("tasks").is_none());
    }
    write(&cards);
    assert_eq!(office.get(&since).await["stamp"], changed["stamp"]);
}
