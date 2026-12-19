//! Host, Origin, and CSRF isolation middleware for `md-server`.
//!
//! Blocks DNS-rebinding (`Host` check) and cross-origin browser requests
//! (`Origin` / `Sec-Fetch-Site` check) with `403 Forbidden`.

use axum::{
    extract::{ConnectInfo, Request, State},
    http::{HeaderMap, HeaderValue, Method, StatusCode, Uri, header},
    middleware::Next,
    response::{IntoResponse, Response},
};
use std::{net::{IpAddr, SocketAddr}, str::FromStr, sync::Arc};

#[derive(Clone, Copy)]
pub(super) struct ShareClientIp(pub IpAddr);

#[derive(Clone)]
pub(super) struct TrustedOrigin {
    authority: Arc<str>,
    origin: Arc<str>,
    pub(super) share_proxy_ip: Option<IpAddr>,
}

impl FromStr for TrustedOrigin {
    type Err = anyhow::Error;

    fn from_str(raw: &str) -> Result<Self, Self::Err> {
        let uri = raw.parse::<Uri>().ok();
        let Some(authority) = uri.as_ref().and_then(Uri::authority) else {
            anyhow::bail!("MD_TRUSTED_ORIGIN must be an HTTPS origin");
        };
        anyhow::ensure!(
            raw.strip_prefix("https://") == Some(authority.as_str())
                && !authority.as_str().contains('@'),
            "MD_TRUSTED_ORIGIN must be an HTTPS origin without credentials, a path or a query"
        );
        Ok(Self {
            authority: authority.as_str().into(),
            origin: raw.into(),
            share_proxy_ip: None,
        })
    }
}

// Treat malformed or repeated security headers separately from absent headers.
// Native Office clients normally send neither Origin nor Fetch Metadata.
fn single_header<'a>(headers: &'a HeaderMap, name: &str) -> Result<Option<&'a str>, ()> {
    let mut values = headers.get_all(name).iter();
    let value = values.next().map(HeaderValue::to_str).transpose().map_err(|_| ())?;
    if values.next().is_some() { return Err(()); }
    Ok(value)
}

fn is_loopback_host(raw: &str) -> bool {
    let (name, port) = match raw.rsplit_once(':') {
        Some((name, port)) if raw != "[::1]" => (name, Some(port)),
        _ => (raw, None),
    };
    (name.eq_ignore_ascii_case("localhost") || matches!(name, "127.0.0.1" | "[::1]"))
        && port.is_none_or(|p| p.bytes().all(|b| b.is_ascii_digit()) && p.parse::<u16>().is_ok())
}

fn request_host(req: &Request) -> Result<Option<&str>, ()> {
    let host = single_header(req.headers(), "host")?;
    let authority = req.uri().authority().map(|a| a.as_str());
    if let (Some(host), Some(authority)) = (host, authority)
        && !host.eq_ignore_ascii_case(authority)
    {
        return Err(());
    }
    let target = host.or(authority);
    // Network requests always have ConnectInfo. Direct router calls can omit Host.
    if target.is_none() && req.extensions().get::<ConnectInfo<SocketAddr>>().is_some() {
        return Err(());
    }
    Ok(target)
}

pub(super) async fn origin_guard(
    State(trusted_origin): State<Option<TrustedOrigin>>,
    mut req: Request,
    next: Next,
) -> Response {
    let path = req.uri().path();
    // External webhook/share endpoints use their own secret/password auth.
    let is_share = path.starts_with("/share/");
    let skip_origin = path.starts_with("/webhooks/")
        || path == "/api/v1/ask-me/feed"
        || path == "/api/v1/ask-me/feed/answer"
        || is_share;

    let api = path.starts_with("/api/");
    let Ok(host) = request_host(&req) else {
        return (StatusCode::FORBIDDEN, "invalid host").into_response();
    };
    let trusted_origin = trusted_origin
        .as_ref()
        .filter(|origin| host.is_some_and(|host| host.eq_ignore_ascii_case(&origin.authority)));
    if host.is_some_and(|host| !is_loopback_host(host)) && trusted_origin.is_none() {
        return (StatusCode::FORBIDDEN, "forbidden host").into_response();
    }

    if !skip_origin {
        let origin_ok = match single_header(req.headers(), "origin") {
            Ok(None) => true,
            Ok(Some(value)) => match trusted_origin {
                Some(origin) => value.eq_ignore_ascii_case(&origin.origin),
                // The local listener serves HTTP. TLS terminates at the configured proxy.
                None => value.strip_prefix("http://").zip(host)
                    .is_some_and(|(source, target)| source.eq_ignore_ascii_case(target)),
            },
            Err(()) => false,
        };
        if !origin_ok {
            return (StatusCode::FORBIDDEN, "forbidden cross-origin request").into_response();
        }

        let is_mutating = !matches!(*req.method(), Method::GET | Method::HEAD | Method::OPTIONS);
        if is_mutating && !matches!(
            single_header(req.headers(), "sec-fetch-site"),
            Ok(None | Some("same-origin" | "none"))
        ) {
            return (StatusCode::FORBIDDEN, "forbidden cross-site mutation").into_response();
        }
    }

    if is_share && let Some(ConnectInfo(peer)) = req.extensions().get::<ConnectInfo<SocketAddr>>() {
        let peer = peer.ip().to_canonical();
        let client = if trusted_origin.and_then(|origin| origin.share_proxy_ip) == Some(peer) {
            let mut forwarded = req.headers().get_all("cf-connecting-ip").iter();
            forwarded.next()
                .filter(|_| forwarded.next().is_none())
                .and_then(|header| header.to_str().ok())
                .and_then(|value| value.parse::<IpAddr>().ok())
                .map(|ip| ip.to_canonical())
                .unwrap_or(peer)
        } else {
            peer
        };
        req.extensions_mut().insert(ShareClientIp(client));
    }

    let mut res = next.run(req).await;
    if api {
        // Keep explicit cache policies such as the revalidated capability catalog.
        res.headers_mut().entry(header::CACHE_CONTROL)
            .or_insert(HeaderValue::from_static("no-store"));
    }
    res.headers_mut().insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    res
}

/// An agent credential can only use the agent API surface. With an operator
/// password configured, dropping the credential cannot grant operator access.
pub(super) async fn office_access(
    State((state, operator)): State<(crate::state::AppState, Option<Arc<str>>)>,
    req: Request,
    next: Next,
) -> Response {
    let path = req.uri().path();
    if path.starts_with("/hook/") || path.starts_with("/broker/") {
        // These handlers authenticate their own credentials.
        return next.run(req).await;
    }

    if matches!(path, "/health" | "/ready" | "/browser/start" | "/api/v1/ask-me/feed" | "/api/v1/ask-me/feed/answer")
        || path.starts_with("/webhooks/") || path.starts_with("/share/")
    {
        return next.run(req).await;
    }

    if let Some(token) = crate::routes_integrations::extract_broker_token(req.headers()) {
        let caller = state.broker.lock().validate_token(token).map(|cap| cap.worker_id.clone());
        return match caller {
            Some(caller) if agent_api(req.method(), path, &caller) => next.run(req).await,
            Some(_) => (StatusCode::FORBIDDEN, "This API requires an operator.").into_response(),
            None => (StatusCode::UNAUTHORIZED, "Invalid agent credential.").into_response(),
        };
    }

    let Some(operator) = operator else {
        if req.method() == Method::POST
            && path.strip_prefix("/api/v1/skills/proposals/").is_some_and(|path| path.ends_with("/approve"))
        {
            return (
                StatusCode::FORBIDDEN,
                axum::Json(serde_json::json!({
                    "error": "Configure the Office operator password before approving external skills."
                })),
            ).into_response();
        }
        return next.run(req).await;
    };
    use sha2::{Digest, Sha256};
    let supplied = req.headers().get(header::AUTHORIZATION).and_then(|v| v.to_str().ok());
    if supplied.is_some_and(|value| md_integrations::secrets::constant_time_eq(&Sha256::digest(value), &Sha256::digest(operator.as_bytes()))) {
        return next.run(req).await;
    }
    (
        StatusCode::UNAUTHORIZED,
        [(header::WWW_AUTHENTICATE, "Basic realm=\"Office\", charset=\"UTF-8\"")],
        "Sign in with the Office operator password.",
    ).into_response()
}

pub(super) fn operator_authorization(password: &str) -> Arc<str> {
    use base64::{Engine, engine::general_purpose::STANDARD};
    format!("Basic {}", STANDARD.encode(format!("operator:{password}"))).into()
}

fn agent_api(method: &Method, path: &str, caller: &str) -> bool {
    match *method {
        Method::GET => matches!(path,
            "/api/v1/hive/status" | "/api/v1/hive/memory/search" | "/api/v1/models" | "/api/v1/catalog/models"
            | "/api/v1/usage/limits" | "/api/v1/mcp/servers" | "/api/v1/catalog/mcp-builtins"
            | "/api/v1/skills/catalog" | "/api/v1/skills/local" | "/api/v1/skills/discover"
            | "/api/v1/skills/available"
        ) || caller == "god" && (matches!(path,
            "/api/v1/projects/manage" | "/api/v1/diagnostics/mcp" | "/api/v1/skills/proposals"
        ) || path.strip_prefix("/api/v1/hive/tasks/").and_then(|s| s.strip_suffix("/timeline")).is_some_and(md_core::repo_fs::is_safe_id)
            || path.strip_prefix("/api/v1/diagnostics/mcp/")
            .or_else(|| path.strip_prefix("/api/v1/hive/temp/"))
            .is_some_and(md_core::repo_fs::is_safe_id)),
        Method::POST => matches!(path,
            "/api/v1/hive/ask" | "/api/v1/hive/complete" | "/api/v1/hive/inbox/drain"
            | "/api/v1/hive/dispatch" | "/api/v1/skills/proposals" | "/api/v1/browser/agent"
        ) || caller == "god" && (matches!(path, "/api/v1/projects/manage/remove" | "/api/v1/hive/candidates" | "/api/v1/hive/assign-project" | "/api/v1/hive/approve" | "/api/v1/hive/task-control" | "/api/v1/hive/temp")
            || path.strip_prefix("/api/v1/hive/tasks/").and_then(|s| s.strip_suffix("/retry")).is_some_and(md_core::repo_fs::is_safe_id)
            || path.strip_prefix("/api/v1/skills/proposals/").is_some_and(|suffix| {
                suffix.split_once('/').is_some_and(|(id, action)| !id.is_empty() && action == "triage")
            })),
        _ => false,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Extension, Router, body::Body, middleware, routing::{get, post}};
    use tower::ServiceExt;

    #[tokio::test]
    async fn agent_cannot_use_operator_apis_or_drop_identity_in_protected_mode() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("office-access");
        let god = state.broker.lock().grant_capability("god", vec![], false);
        let worker = state.broker.lock().grant_capability("qa", vec![], false);
        let password = operator_authorization("test-only");
        let app = Router::new()
            .fallback(|| async { StatusCode::OK })
            .layer(middleware::from_fn_with_state((state.clone(), Some(password.clone())), office_access));
        let worker = format!("Bearer {worker}");
        let god = format!("Bearer {god}");
        for (method, path, auth, status) in [
            (Method::POST, "/api/v1/hive/complete", Some(worker.as_str()), StatusCode::OK),
            (Method::GET, "/api/v1/memory/search?q=receipt", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/hive/memory/search?q=receipt", Some(worker.as_str()), StatusCode::OK),
            (Method::GET, "/api/v1/memory/voice/notes", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/memory/voice/notes", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/memory/search?q=receipt", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/memory/search?q=receipt", Some(password.as_ref()), StatusCode::OK),
            (Method::PUT, "/api/v1/memory/another", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/hive/tasks/card/timeline", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/hive/tasks/card/retry", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/hive/tasks/card/timeline", Some(god.as_str()), StatusCode::OK),
            (Method::POST, "/api/v1/hive/tasks/card/retry", Some(god.as_str()), StatusCode::OK),
            (Method::POST, "/api/v1/hive/tasks/card/other/retry", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/projects/manage/remove", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/projects/manage/remove", Some(god.as_str()), StatusCode::OK),
            (Method::POST, "/api/v1/agents/god/messages", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/voice/delegation", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/voice/capabilities", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/voice/resident", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/voice/resident", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::PATCH, "/api/v1/config", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/diagnostics/agents", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/backups/a.tar.gz/download", Some(worker.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/backups/restore", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::GET, "/api/v1/diagnostics/agents", Some(password.as_ref()), StatusCode::OK),
            (Method::PATCH, "/api/v1/config", None, StatusCode::UNAUTHORIZED),
            (Method::PATCH, "/api/v1/config", Some(password.as_ref()), StatusCode::OK),
            (Method::POST, "/api/v1/skills/proposals/skill-test/approve", Some(god.as_str()), StatusCode::FORBIDDEN),
            (Method::POST, "/api/v1/skills/proposals/skill-test/approve", Some(password.as_ref()), StatusCode::OK),
        ] {
            let mut req = Request::builder().method(method).uri(path);
            if let Some(auth) = auth { req = req.header(header::AUTHORIZATION, auth); }
            let res = app.clone().oneshot(req.body(Body::empty()).unwrap()).await.unwrap();
            assert_eq!(res.status(), status, "{path}");
        }
        let unprotected = Router::new().fallback(|| async { StatusCode::OK })
            .layer(middleware::from_fn_with_state((state, None::<Arc<str>>), office_access));
        let response = unprotected.oneshot(Request::builder().method(Method::POST)
            .uri("/api/v1/skills/proposals/skill-test/approve")
            .header("sec-fetch-site", "same-origin")
            .body(Body::empty()).unwrap()).await.unwrap();
        assert_eq!(response.status(), StatusCode::FORBIDDEN);
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[tokio::test]
    async fn share_forwarded_address_requires_the_exact_trusted_peer_and_host() {
        let mut origin = "https://office.example.com".parse::<TrustedOrigin>().unwrap();
        origin.share_proxy_ip = Some("192.0.2.13".parse().unwrap());
        let app = Router::new()
            .route("/share/example", get(|Extension(client): Extension<ShareClientIp>| async move { client.0.to_string() }))
            .layer(middleware::from_fn_with_state(Some(origin), origin_guard));
        for (peer, host, duplicate_header, expected) in [
            ("192.0.2.13:1234", "office.example.com", false, "198.51.100.20"),
            ("192.0.2.14:1234", "office.example.com", false, "192.0.2.14"),
            ("192.0.2.13:1234", "localhost:3110", false, "192.0.2.13"),
            ("192.0.2.13:1234", "office.example.com", true, "192.0.2.13"),
        ] {
            let mut request = Request::get("/share/example")
                .extension(ConnectInfo(peer.parse::<SocketAddr>().unwrap()))
                .header(header::HOST, host)
                .header("cf-connecting-ip", "198.51.100.20");
            if duplicate_header {
                request = request.header("cf-connecting-ip", "198.51.100.21");
            }
            let response = app.clone().oneshot(request.body(Body::empty()).unwrap()).await.unwrap();
            let content = axum::body::to_bytes(response.into_body(), 1024).await.unwrap();
            assert_eq!(content.as_ref(), expected.as_bytes());
        }
    }

    #[tokio::test]
    async fn local_browser_requests_match_one_office_authority() {
        let app = Router::new()
            .fallback(|| async { StatusCode::OK })
            .layer(middleware::from_fn_with_state(None::<TrustedOrigin>, origin_guard));
        let local = "localhost:3110";
        for (host, origin, allowed) in [
            (local, "http://localhost:3110", true),
            ("127.0.0.1:13110", "http://127.0.0.1:13110", true),
            ("[::1]:3110", "http://[::1]:3110", true),
            (local, "http://localhost:3111", false),
            (local, "http://127.0.0.1:3110", false),
            (local, "https://localhost:3110", false),
            (local, "http://localhost:3110/path", false),
            (local, "null", false),
        ] {
            for method in [Method::GET, Method::POST] {
                let req = Request::builder().method(method.clone()).uri("/")
                    .header(header::HOST, host).header(header::ORIGIN, origin);
                let res = app.clone().oneshot(req.body(Body::empty()).unwrap()).await.unwrap();
                assert_eq!(res.status(), if allowed { StatusCode::OK } else { StatusCode::FORBIDDEN },
                    "{method} {host} {origin}");
            }
        }
        let request = || Request::post("/").header(header::HOST, local);
        for req in [
            request().header(header::HOST, local),
            request().header(header::ORIGIN, "http://localhost:3110").header(header::ORIGIN, "null"),
            request().header(header::ORIGIN, HeaderValue::from_bytes(&[0xff]).unwrap()),
            request().header("sec-fetch-site", "same-site"),
            Request::get("/").extension(ConnectInfo("127.0.0.1:1234".parse::<SocketAddr>().unwrap())),
        ] {
            let result = app.clone().oneshot(req.body(Body::empty()).unwrap()).await.unwrap();
            assert_eq!(result.status(), StatusCode::FORBIDDEN);
        }
        // Local CLI clients don't send browser headers.
        let result = app.oneshot(request().body(Body::empty()).unwrap()).await.unwrap();
        assert_eq!(result.status(), StatusCode::OK);
    }

    #[tokio::test]
    async fn allows_only_matching_trusted_https_origin() {
        let origin = "https://office.example.com";
        let app = Router::new()
            .route("/", post(|| async { StatusCode::OK }))
            .layer(middleware::from_fn_with_state(
                Some(origin.parse::<TrustedOrigin>().unwrap()),
                origin_guard,
            ));
        for (host, origin, fetch_site, expected) in [
            ("office.example.com", origin, "same-origin", StatusCode::OK),
            (
                "127.0.0.1:3110",
                "http://127.0.0.1:3110",
                "same-origin",
                StatusCode::OK,
            ),
            (
                "office.example.com:8443",
                origin,
                "same-origin",
                StatusCode::FORBIDDEN,
            ),
            (
                "other.example.com",
                origin,
                "same-origin",
                StatusCode::FORBIDDEN,
            ),
            (
                "office.example.com",
                "http://127.0.0.1:3110",
                "same-origin",
                StatusCode::FORBIDDEN,
            ),
            (
                "127.0.0.1:3110",
                origin,
                "same-origin",
                StatusCode::FORBIDDEN,
            ),
            (
                "office.example.com",
                origin,
                "cross-site",
                StatusCode::FORBIDDEN,
            ),
        ] {
            let res = app
                .clone()
                .oneshot(
                    Request::builder()
                        .method(Method::POST)
                        .header(header::HOST, host)
                        .header(header::ORIGIN, origin)
                        .header("sec-fetch-site", fetch_site)
                        .body(Body::empty())
                        .unwrap(),
                )
                .await
                .unwrap();
            assert_eq!(res.status(), expected, "{host}, {origin}, {fetch_site}");
        }
        for invalid in [
            "http://office.example.com",
            "https://office.example.com/path",
            "https://user@office.example.com",
        ] {
            assert!(invalid.parse::<TrustedOrigin>().is_err(), "{invalid}");
        }
    }
}
