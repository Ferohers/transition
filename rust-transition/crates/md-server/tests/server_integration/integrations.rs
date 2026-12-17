use super::TestOffice;
use axum::{
    body::{Body, to_bytes},
    http::{Request, StatusCode},
};
use md_integrations::webhooks::WebhookRegistry;
use serde_json::json;
use tower::ServiceExt;

#[tokio::test]
async fn realtime_reports_key_availability_without_returning_the_key() {
    let office = TestOffice::with_home();
    let path = "/api/v1/realtime/has-key";
    assert_eq!(office.get(path).await["hasKey"], false);
    let saved = office
        .send(
            "POST",
            "/api/v1/secrets",
            json!({
                "keyRef":"apikey:openai", "kind":"provider", "value":"fixture-voice-key"
            }),
        )
        .await;
    assert_eq!(saved["ok"], true);
    let status = office.get(path).await;
    assert_eq!(status["hasKey"], true);
    assert_eq!(status["hasOpenAiKey"], true);
    assert_eq!(status["provider"], "openai");
    assert!(!status.to_string().contains("fixture-voice-key"));
}

#[tokio::test]
async fn webhook_batch_save_exposes_the_endpoint_without_its_secret() {
    let office = TestOffice::with_home();
    let saved = office.send("POST", "/api/v1/webhooks/save", json!([{
        "id": "wh-1", "name": "CI", "secret": "sec-1", "mode": "auto-dispatch", "enabled": true
    }])).await;
    assert_eq!(saved[0]["id"], "wh-1");
    assert!(saved[0].get("secret").is_none());
    let status = office.get("/api/v1/webhooks/status").await;
    assert_eq!(status["running"], true);
    assert_eq!(status["endpoints"][0]["id"], "wh-1");
    assert!(status["endpoints"][0].get("secret").is_none());
}

#[tokio::test]
async fn inbound_webhook_history_persists_until_cleared() {
    let office = TestOffice::with_home();
    let data = &office.state.data_dir;
    *office.state.webhooks.lock() = WebhookRegistry::open(Some(data));
    let endpoint = office
        .send(
            "POST",
            "/api/v1/webhooks/endpoints",
            json!({
                "id":"gh", "name":"GitHub", "secret":"wh-sec", "mode":"awaiting-approval"
            }),
        )
        .await;
    assert_eq!(endpoint["ok"], true);
    let mut incoming =
        TestOffice::json_request("POST", "/webhooks/gh", json!({"message":"build passed"}));
    incoming
        .headers_mut()
        .insert("x-md-webhook-secret", "wh-sec".parse().unwrap());
    let receipt = office.request(incoming, StatusCode::ACCEPTED).await;
    assert_eq!(receipt["pending"], true);
    assert_eq!(WebhookRegistry::open(Some(data)).list_history().len(), 1);
    let clear = office
        .send(
            "DELETE",
            "/api/v1/triggers/history",
            json!({"source":"webhook"}),
        )
        .await;
    assert_eq!(clear["ok"], true);
    assert!(WebhookRegistry::open(Some(data)).list_history().is_empty());
}

#[tokio::test]
async fn repeated_workspace_shares_reuse_the_link_without_revealing_the_password() {
    let office = TestOffice::with_home();
    let home = office.state.harness_home().unwrap();
    let rel = "hive/projects/report.txt";
    std::fs::create_dir_all(home.join("hive/projects")).unwrap();
    std::fs::write(home.join(rel), "hello-share").unwrap();
    let file = json!({"root": home, "rel": rel});
    let created = office.send("POST", "/api/v1/share", &file).await;
    let id = created["share"]["id"].as_str().unwrap();
    let password = created["password"].as_str().unwrap();
    assert!(!password.is_empty());
    for path in ["/api/v1/share/for-path", "/api/v1/share"] {
        let existing = office.send("POST", path, &file).await;
        assert_eq!(existing["share"]["id"], id);
        assert!(existing.get("password").is_none());
        assert!(!existing.to_string().contains(password));
    }
    let form = Request::post(format!("/share/{id}"))
        .header("content-type", "application/x-www-form-urlencoded")
        .body(Body::from("password=incorrect"))
        .unwrap();
    let denied = office.app.clone().oneshot(form).await.unwrap();
    assert_eq!(denied.status(), StatusCode::UNAUTHORIZED);
    let body = to_bytes(denied.into_body(), 64 * 1024).await.unwrap();
    assert!(String::from_utf8_lossy(&body).contains("Incorrect share password"));
}

#[tokio::test]
async fn deleting_integration_removes_its_custom_secret() {
    let office = TestOffice::with_home();
    let saved = office
        .send(
            "POST",
            "/api/v1/integrations/save",
            json!({
                "record": {
                    "id": "stripe", "label": "Stripe", "kind":"custom-rest",
                    "baseUrl":"https://api.stripe.com/v1", "authType":"bearer",
                    "secretRef":"custom:stripe-ref", "templateId":"stripe",
                    "enabled":true, "createdAt":1, "updatedAt":1
                },
                "secret": "fixture-value"
            }),
        )
        .await;
    assert_eq!(saved["ok"], true);
    assert!(office.state.secrets.lock().has_secret("custom:stripe-ref"));
    let activity = office.get("/api/v1/integrations/activity").await;
    assert!(
        activity
            .as_array()
            .unwrap()
            .iter()
            .any(|entry| entry["kind"] == "integration:save" && entry["targetId"] == "stripe")
    );
    assert!(!activity.to_string().contains("fixture-value"));
    let records = office.get("/api/v1/integrations").await;
    assert_eq!(records[0]["id"], "stripe");
    assert_eq!(records[0]["hasSecret"], true);
    assert!(!records.to_string().contains("fixture-value"));
    let delete = Request::delete("/api/v1/integrations/stripe")
        .body(Body::empty())
        .unwrap();
    assert_eq!(office.request(delete, StatusCode::OK).await["ok"], true);
    assert!(!office.state.secrets.lock().has_secret("custom:stripe-ref"));
    assert_eq!(office.get("/api/v1/integrations").await, json!([]));
}

#[tokio::test]
async fn github_save_keeps_rejected_tokens_out_of_the_broker() {
    let office = TestOffice::new();
    let state = &office.state;
    let record = json!({
        "id": "github",
        "kind": "github",
        "baseUrl": "https://api.github.com",
        "authType": "github",
    });

    for existing in [false, true] {
        if existing {
            state
                .broker
                .lock()
                .upsert_record(serde_json::from_value(record.clone()).unwrap())
                .unwrap();
            state
                .secrets
                .lock()
                .set_secret("int:github", "integration", "previous-token")
                .unwrap();
        }
        // An invalid HTTP header value fails before the request can reach GitHub.
        let result = office
            .send(
                "POST",
                "/api/v1/integrations/save",
                json!({
                    "record":record,"secret":"invalid\ntoken"
                }),
            )
            .await;
        assert_eq!(result["ok"], false);
        assert_eq!(state.broker.lock().get_record("github").is_some(), existing);
        assert_eq!(
            state
                .secrets
                .lock()
                .reveal_for_broker("int:github")
                .as_deref(),
            existing.then_some("previous-token"),
        );
    }
}

#[tokio::test]
async fn broker_reuses_a_connection_without_reusing_credentials() {
    use axum::extract::ConnectInfo;
    use axum::http::{HeaderMap, header};
    use md_integrations::secrets::{BrokerForwardRequest, IntegrationBroker, IntegrationRecord};
    use std::net::SocketAddr;

    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let address = listener.local_addr().unwrap();
    let upstream = axum::Router::new().route(
        "/record",
        axum::routing::get(
            |ConnectInfo(remote): ConnectInfo<SocketAddr>, headers: HeaderMap| async move {
                format!(
                    "{} {}",
                    remote.port(),
                    headers[header::AUTHORIZATION].to_str().unwrap()
                )
            },
        ),
    );
    let server = tokio::spawn(async move {
        axum::serve(
            listener,
            upstream.into_make_service_with_connect_info::<SocketAddr>(),
        )
        .await
        .unwrap();
    });
    let record: IntegrationRecord = serde_json::from_value(json!({
        "id": "pool-fixture", "baseUrl": format!("http://{address}"), "authType": "bearer",
    }))
    .unwrap();
    let mut ports = Vec::new();
    for secret in ["test-token-one", "test-token-two"] {
        let response = IntegrationBroker::forward_call(
            &record,
            Some(secret),
            BrokerForwardRequest {
                method: "GET".into(),
                path: "record".into(),
                query: None,
                headers: vec![("authorization".into(), "untrusted request header".into())],
                body: Vec::new(),
            },
        )
        .await
        .unwrap();
        assert_eq!(response.status, 200);
        let body = String::from_utf8(response.body).unwrap();
        let (port, value) = body.split_once(' ').unwrap();
        assert_eq!(value, format!("Bearer {secret}"));
        ports.push(port.to_owned());
    }
    assert_eq!(ports[0], ports[1]);
    server.abort();
}

#[tokio::test]
async fn share_form_and_raw_download_share_a_password_attempt_limit() {
    use axum::{extract::ConnectInfo, http::header};
    use md_integrations::file_share::SharedUpload;
    use std::net::SocketAddr;

    let office = TestOffice::new();
    let path = office.root.join("fixture.txt");
    std::fs::write(&path, "fixture").unwrap();
    let state = &office.state;
    let id = state
        .file_share
        .lock()
        .create_upload(SharedUpload(path), "fixture.txt".into(), 7, "VALID")
        .unwrap()
        .id;
    let request = |peer: &str| {
        Request::builder()
            .uri(format!("/share/{id}"))
            .header(header::HOST, "localhost:3110")
            .extension(ConnectInfo(peer.parse::<SocketAddr>().unwrap()))
    };
    let source = "192.0.2.21:1234";

    // Prompt views consume no attempts. Failed downloads count against form submissions.
    for _ in 0..6 {
        office
            .response(
                request(source)
                    .header(header::ACCEPT, "text/html")
                    .body(Body::empty())
                    .unwrap(),
                StatusCode::OK,
            )
            .await;
    }
    for _ in 0..5 {
        office
            .response(
                request(source)
                    .header("x-md-share-password", "wrong")
                    .body(Body::empty())
                    .unwrap(),
                StatusCode::UNAUTHORIZED,
            )
            .await;
    }
    let blocked = office
        .response(
            request(source)
                .method("POST")
                .header(header::CONTENT_TYPE, "application/x-www-form-urlencoded")
                .body(Body::from("password=VALID"))
                .unwrap(),
            StatusCode::TOO_MANY_REQUESTS,
        )
        .await;
    assert_eq!(blocked.headers()[header::CACHE_CONTROL], "no-store");
    let wait = blocked.headers()[header::RETRY_AFTER]
        .to_str()
        .unwrap()
        .parse::<u8>()
        .unwrap();
    assert!((1..=30).contains(&wait));
    let body = to_bytes(blocked.into_body(), 32 * 1024).await.unwrap();
    assert!(String::from_utf8_lossy(&body).contains("Too many password attempts"));

    let different_source = office
        .response(
            request("192.0.2.22:1234")
                .header("x-md-share-password", "VALID")
                .body(Body::empty())
                .unwrap(),
            StatusCode::OK,
        )
        .await;
    let body = to_bytes(different_source.into_body(), 1024).await.unwrap();
    assert_eq!(body.as_ref(), b"fixture");
}
