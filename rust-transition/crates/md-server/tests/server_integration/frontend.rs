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
