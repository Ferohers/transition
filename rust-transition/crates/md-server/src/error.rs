//! Canonical HTTP error envelope preserving `{ "ok": false, "error": ... }`
//! across `md-server` handlers via Axum's `IntoResponse`.

use axum::{
    Json,
    http::StatusCode,
    response::{IntoResponse, Response},
};
use md_core::{CoreError, domain::ApiErrorBody};

#[derive(Debug, Clone)]
pub struct ApiError {
    pub status: StatusCode,
    pub code: &'static str,
    pub message: String,
    pub detail: Option<String>,
}

impl ApiError {
    #[allow(dead_code)]
    pub fn bad_request(code: &'static str, msg: impl Into<String>) -> Self {
        Self {
            status: StatusCode::BAD_REQUEST,
            code,
            message: msg.into(),
            detail: None,
        }
    }

    pub fn conflict(code: &'static str, msg: impl Into<String>) -> Self {
        Self {
            status: StatusCode::CONFLICT,
            code,
            message: msg.into(),
            detail: None,
        }
    }

    pub fn unprocessable(code: &'static str, msg: impl Into<String>) -> Self {
        Self {
            status: StatusCode::UNPROCESSABLE_ENTITY,
            code,
            message: msg.into(),
            detail: None,
        }
    }

    pub fn internal(code: &'static str, msg: impl Into<String>) -> Self {
        Self {
            status: StatusCode::INTERNAL_SERVER_ERROR,
            code,
            message: msg.into(),
            detail: None,
        }
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        let mut body = ApiErrorBody::new(self.code, self.message);
        if let Some(d) = self.detail {
            body = body.with_detail(d);
        }
        (self.status, Json(body)).into_response()
    }
}

impl From<CoreError> for ApiError {
    fn from(err: CoreError) -> Self {
        Self::conflict("core_error", err.to_string())
    }
}

impl From<anyhow::Error> for ApiError {
    fn from(err: anyhow::Error) -> Self {
        Self::internal("internal_error", err.to_string())
    }
}

/// Runs a synchronous handler closure on Tokio's blocking pool and converts
/// task join failures into the canonical `{ "ok": false, "error": ... }` envelope.
pub(crate) async fn run_blocking_json<F>(f: F) -> Json<serde_json::Value>
where
    F: FnOnce() -> Json<serde_json::Value> + Send + 'static,
{
    match tokio::task::spawn_blocking(f).await {
        Ok(reply) => reply,
        Err(err) => Json(serde_json::json!({ "ok": false, "error": err.to_string() })),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::to_bytes;

    #[tokio::test]
    async fn api_error_serializes_canonical_envelope() {
        let resp = ApiError::conflict("dag_blocked", "Upstream task not done").into_response();
        assert_eq!(resp.status(), StatusCode::CONFLICT);
        let bytes = to_bytes(resp.into_body(), 4096).await.unwrap();
        let val: serde_json::Value = serde_json::from_slice(&bytes).unwrap();
        assert_eq!(val["ok"], false);
        assert_eq!(val["code"], "dag_blocked");
        assert_eq!(val["error"], "Upstream task not done");
    }
}
