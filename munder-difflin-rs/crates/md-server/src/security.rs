//! Host, Origin, and CSRF isolation middleware for `md-server`.
//!
//! Blocks DNS-rebinding (`Host` check) and cross-origin browser requests
//! (`Origin` / `Sec-Fetch-Site` check) with `403 Forbidden`.

use axum::{
    extract::{ConnectInfo, Request, State},
    http::{HeaderValue, Method, StatusCode, Uri, header},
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

fn is_loopback_host(raw: &str) -> bool {
    let host_only = raw
        .trim()
        .strip_prefix('[')
        .and_then(|s| s.split(']').next())
        .or_else(|| raw.trim().split(':').next())
        .unwrap_or("")
        .to_ascii_lowercase();
    matches!(host_only.as_str(), "127.0.0.1" | "localhost" | "::1")
}

fn is_loopback_origin(raw: &str) -> bool {
    let lower = raw.trim().to_ascii_lowercase();
    if lower == "null" {
        return false;
    }
    let Some(rest) = lower
        .strip_prefix("http://")
        .or_else(|| lower.strip_prefix("https://"))
    else {
        return false;
    };
    let authority = rest.split('/').next().unwrap_or("");
    is_loopback_host(authority)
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

    let host = req
        .headers()
        .get(header::HOST)
        .and_then(|v| v.to_str().ok());
    let trusted_origin = trusted_origin
        .as_ref()
        .filter(|origin| host.is_some_and(|host| host.eq_ignore_ascii_case(&origin.authority)));
    if host.is_some_and(|host| !is_loopback_host(host)) && trusted_origin.is_none() {
        return (StatusCode::FORBIDDEN, "forbidden host").into_response();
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

    if !skip_origin {
        if let Some(origin_val) = req
            .headers()
            .get(header::ORIGIN)
            .and_then(|v| v.to_str().ok())
            && !trusted_origin.map_or_else(
                || is_loopback_origin(origin_val),
                |origin| origin_val.eq_ignore_ascii_case(&origin.origin),
            )
        {
            return (StatusCode::FORBIDDEN, "forbidden cross-origin request").into_response();
        }

        let is_mutating = matches!(
            *req.method(),
            Method::POST | Method::PUT | Method::PATCH | Method::DELETE
        );
        if is_mutating
            && let Some(fetch_site) = req
                .headers()
                .get("sec-fetch-site")
                .and_then(|v| v.to_str().ok())
            && fetch_site.eq_ignore_ascii_case("cross-site")
        {
            return (StatusCode::FORBIDDEN, "forbidden cross-site mutation").into_response();
        }
    }

    let mut res = next.run(req).await;
    res.headers_mut().insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    res
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Extension, Router, body::Body, middleware, routing::{get, post}};
    use tower::ServiceExt;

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
