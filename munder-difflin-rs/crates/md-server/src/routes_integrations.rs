//! HTTP routes for Phase 6: write-only secrets, integration broker,
//! generic webhooks, local HTTP file share, and Realtime Michael token mint.

use crate::state::AppState;
use axum::{
    Form, Json, Router,
    body::{Body, Bytes},
    extract::{Path, Query, RawQuery, State},
    http::{HeaderMap, HeaderValue, Method, StatusCode, header},
    response::{Html, IntoResponse, Response},
    routing::{any, delete, get, post},
};
use md_integrations::{
    file_share::{MAX_SHARE_BYTES, ShareCreateReq, SharedUpload},
    secrets::{
        BrokerForwardRequest, IntegrationBroker, IntegrationRecord, is_valid_custom_secret_name,
    },
    voice::{has_openai_key, mint_realtime_token},
    webhooks::{WebhookEndpointInput, WebhookInboundPayload},
};
use serde::Deserialize;
use serde_json::{Value, json};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SetSecretReq {
    key_ref: String,
    #[serde(default = "default_secret_kind")]
    kind: String,
    value: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct CustomSecretSetEntry {
    name: String,
    value: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ApplySecretsReq {
    #[serde(default)]
    set: Vec<CustomSecretSetEntry>,
    #[serde(default)]
    remove: Vec<String>,
}

fn default_secret_kind() -> String {
    "custom".to_string()
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct GrantCapReq {
    worker_id: String,
    #[serde(default)]
    allowed_ids: Vec<String>,
    #[serde(default = "default_true")]
    allow_secrets_read: bool,
}

fn default_true() -> bool {
    true
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct BrokerSecretReadReq {
    #[serde(alias = "name")]
    key_ref: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct WebhookPollQuery {
    token: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct DecideTriggerReq {
    decision: String,
    task_id: Option<String>,
}

#[derive(Debug, Deserialize)]
struct ClearTriggerHistoryReq {
    source: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SharePasswordQuery {
    password: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct MintRealtimeReq {
    model: Option<String>,
}

fn extract_broker_token(headers: &HeaderMap) -> Option<&str> {
    if let Some(v) = headers.get("x-md-broker-token").and_then(|h| h.to_str().ok()) {
        return Some(v.trim());
    }
    headers
        .get(header::AUTHORIZATION)
        .and_then(|h| h.to_str().ok())
        .and_then(|s| s.strip_prefix("Bearer "))
        .map(str::trim)
}

async fn secrets_list(State(state): State<AppState>) -> Json<Value> {
    let list = state.secrets.lock().unwrap().list_metadata();
    Json(serde_json::to_value(list).unwrap_or(Value::Null))
}

async fn secrets_set(State(state): State<AppState>, Json(req): Json<SetSecretReq>) -> Json<Value> {
    match state
        .secrets
        .lock()
        .unwrap()
        .set_secret(&req.key_ref, &req.kind, &req.value)
    {
        Ok(()) => Json(json!({ "ok": true, "keyRef": req.key_ref })),
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

async fn secrets_delete(State(state): State<AppState>, Path(key_ref): Path<String>) -> Json<Value> {
    match state.secrets.lock().unwrap().delete_secret(&key_ref) {
        Ok(removed) => Json(json!({ "ok": removed })),
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

async fn secrets_apply(
    State(state): State<AppState>,
    Json(req): Json<ApplySecretsReq>,
) -> Json<Value> {
    let mut secrets = state.secrets.lock().unwrap();
    for item in req.set {
        if !is_valid_custom_secret_name(&item.name) {
            return Json(json!({
                "ok": false,
                "code": "bad_name",
                "name": item.name,
                "error": "Secret name must be 1-64 characters of A-Z, 0-9, _ and not a reserved environment variable"
            }));
        }
        if let Err(error) = secrets.set_secret(&item.name, "custom", &item.value) {
            return Json(json!({ "ok": false, "code": "bad_value", "name": item.name, "error": error }));
        }
    }
    for name in req.remove {
        if let Err(error) = secrets.delete_secret(&name) {
            return Json(json!({ "ok": false, "code": "bad_value", "name": name, "error": error }));
        }
    }
    Json(json!({ "ok": true }))
}

async fn broker_integrations_list(State(state): State<AppState>) -> Json<Value> {
    let records: Vec<IntegrationRecord> = {
        let broker = state.broker.lock().unwrap();
        broker.list_records().into_iter().cloned().collect()
    };
    let secrets = state.secrets.lock().unwrap();
    let enriched: Vec<Value> = records
        .into_iter()
        .map(|rec| {
            let has_secret = rec
                .secret_ref
                .as_deref()
                .map(|r| secrets.has_secret(r))
                .unwrap_or(false);
            let mut val = serde_json::to_value(&rec).unwrap_or(Value::Null);
            if let Some(obj) = val.as_object_mut() {
                obj.insert("hasSecret".to_string(), Value::Bool(has_secret));
            }
            val
        })
        .collect();
    Json(Value::Array(enriched))
}

async fn broker_integrations_upsert(
    State(state): State<AppState>,
    Json(rec): Json<IntegrationRecord>,
) -> Json<Value> {
    let id = rec.id.clone();
    match state.broker.lock().unwrap().upsert_record(rec) {
        Ok(()) => {
            push_activity(&state, "integration:upsert", &id, json!({ "ok": true }));
            Json(json!({ "ok": true, "id": id }))
        }
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SaveIntegrationReq {
    record: IntegrationRecord,
    secret: Option<String>,
}

async fn broker_integrations_save(
    State(state): State<AppState>,
    Json(req): Json<SaveIntegrationReq>,
) -> Json<Value> {
    let id = req.record.id.clone();
    let secret_ref = req
        .record
        .secret_ref
        .clone()
        .unwrap_or_else(|| format!("int:{id}"));
    if let Err(error) = state.broker.lock().unwrap().upsert_record(req.record) {
        return Json(json!({ "ok": false, "error": error }));
    }
    if let Some(secret) = req.secret.filter(|s| !s.is_empty())
        && let Err(error) = state
            .secrets
            .lock()
            .unwrap()
            .set_secret(&secret_ref, "integration", &secret)
    {
        return Json(json!({ "ok": false, "error": error }));
    }
    push_activity(&state, "integration:save", &id, json!({ "ok": true }));
    Json(json!({ "ok": true, "id": id }))
}

async fn broker_integrations_remove(
    State(state): State<AppState>,
    Path(id): Path<String>,
) -> Json<Value> {
    let (removed, secret_ref) = {
        let mut broker = state.broker.lock().unwrap();
        let sr = broker
            .get_record(&id)
            .and_then(|r| r.secret_ref.clone())
            .unwrap_or_else(|| format!("int:{id}"));
        match broker.remove_record(&id) {
            Ok(r) => (r, sr),
            Err(error) => return Json(json!({ "ok": false, "error": error })),
        }
    };
    let _ = state.secrets.lock().unwrap().delete_secret(&secret_ref);
    if removed {
        push_activity(&state, "integration:remove", &id, json!({ "ok": true }));
    }
    Json(json!({ "ok": removed }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TestIntegrationReq {
    id: Option<String>,
    draft: Option<IntegrationRecord>,
    secret: Option<String>,
}

async fn broker_integrations_test(
    State(state): State<AppState>,
    Json(req): Json<TestIntegrationReq>,
) -> Json<Value> {
    let (record, secret) = if let Some(draft) = req.draft {
        let sec = req.secret.filter(|s| !s.is_empty()).or_else(|| {
            draft
                .secret_ref
                .as_deref()
                .and_then(|r| state.secrets.lock().unwrap().reveal_for_broker(r))
        });
        (draft, sec)
    } else if let Some(id) = req.id {
        let rec = {
            let broker = state.broker.lock().unwrap();
            broker.get_record(&id).cloned()
        };
        let Some(rec) = rec else {
            return Json(json!({ "ok": false, "error": "unknown integration" }));
        };
        if !rec.enabled {
            return Json(json!({ "ok": false, "error": "integration is disabled" }));
        }
        let sec = rec
            .secret_ref
            .as_deref()
            .and_then(|r| state.secrets.lock().unwrap().reveal_for_broker(r));
        (rec, sec)
    } else {
        return Json(json!({ "ok": false, "error": "missing integration id or draft" }));
    };

    let res = md_integrations::secrets::IntegrationBroker::test_connection(
        &record,
        secret.as_deref(),
    )
    .await;
    push_activity(
        &state,
        "integration:test",
        &record.id,
        json!({ "ok": res.get("ok").and_then(|v| v.as_bool()).unwrap_or(false) }),
    );
    Json(res)
}

async fn broker_grant_cap(
    State(state): State<AppState>,
    Json(req): Json<GrantCapReq>,
) -> Json<Value> {
    let tok = state.broker.lock().unwrap().grant_capability(
        &req.worker_id,
        req.allowed_ids,
        req.allow_secrets_read,
    );
    Json(json!({ "ok": true, "token": tok }))
}

async fn broker_secrets_list(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<Value>, StatusCode> {
    let Some(tok) = extract_broker_token(&headers) else {
        return Err(StatusCode::UNAUTHORIZED);
    };
    {
        let broker = state.broker.lock().unwrap();
        if broker.validate_token(tok).is_none() {
            return Err(StatusCode::UNAUTHORIZED);
        }
    }
    let meta = state.secrets.lock().unwrap().list_metadata();
    Ok(Json(serde_json::to_value(meta).unwrap_or(Value::Null)))
}

async fn broker_secrets_read(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<BrokerSecretReadReq>,
) -> Result<Json<Value>, StatusCode> {
    let Some(tok) = extract_broker_token(&headers) else {
        return Err(StatusCode::UNAUTHORIZED);
    };
    {
        let broker = state.broker.lock().unwrap();
        let Some(cap) = broker.validate_token(tok) else {
            return Err(StatusCode::UNAUTHORIZED);
        };
        if !cap.allow_secrets_read {
            return Err(StatusCode::FORBIDDEN);
        }
    }
    let value = state.secrets.lock().unwrap().reveal_for_broker(&req.key_ref);
    Ok(Json(json!({ "ok": value.is_some(), "value": value })))
}

async fn broker_list_ids(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<Value>, StatusCode> {
    let Some(tok) = extract_broker_token(&headers) else {
        return Err(StatusCode::UNAUTHORIZED);
    };
    let broker = state.broker.lock().unwrap();
    let Some(cap) = broker.validate_token(tok).cloned() else {
        return Err(StatusCode::UNAUTHORIZED);
    };
    let mut ids: Vec<String> = cap
        .allowed_ids
        .into_iter()
        .filter(|id| broker.get_record(id).is_some_and(|r| r.enabled))
        .collect();
    ids.sort();
    Ok(Json(json!({ "ids": ids })))
}

async fn broker_list_integrations(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<Json<Value>, StatusCode> {
    let Some(tok) = extract_broker_token(&headers) else {
        return Err(StatusCode::UNAUTHORIZED);
    };
    let broker = state.broker.lock().unwrap();
    let Some(cap) = broker.validate_token(tok).cloned() else {
        return Err(StatusCode::UNAUTHORIZED);
    };
    let mut ids: Vec<String> = cap.allowed_ids.into_iter().collect();
    ids.sort();
    let integrations: Vec<Value> = ids
        .into_iter()
        .filter_map(|id| broker.get_record(&id))
        .filter(|r| r.enabled)
        .map(|r| {
            json!({
                "id": r.id,
                "label": r.label,
                "kind": r.kind,
                "baseUrl": r.base_url,
                "authType": r.auth_type,
                "enabled": r.enabled,
                "probePath": r.probe_path,
            })
        })
        .collect();
    Ok(Json(json!({ "integrations": integrations })))
}

async fn broker_call_root(
    State(state): State<AppState>,
    Path(id): Path<String>,
    RawQuery(raw_query): RawQuery,
    method: Method,
    headers: HeaderMap,
    body: Bytes,
) -> Response {
    broker_call_inner(state, id, String::new(), raw_query, method, headers, body).await
}

async fn broker_call_path(
    State(state): State<AppState>,
    Path((id, path)): Path<(String, String)>,
    RawQuery(raw_query): RawQuery,
    method: Method,
    headers: HeaderMap,
    body: Bytes,
) -> Response {
    broker_call_inner(state, id, path, raw_query, method, headers, body).await
}

async fn broker_call_inner(
    state: AppState,
    id: String,
    path: String,
    raw_query: Option<String>,
    method: Method,
    headers: HeaderMap,
    body: Bytes,
) -> Response {
    let json_err = |status: StatusCode, code: &str, msg: &str| -> Response {
        (status, Json(json!({ "ok": false, "code": code, "error": msg }))).into_response()
    };
    let Some(tok) = extract_broker_token(&headers) else {
        return json_err(StatusCode::UNAUTHORIZED, "unauthorized", "missing broker token");
    };
    let (worker_id, record) = {
        let broker = state.broker.lock().unwrap();
        let Some(cap) = broker.validate_token(tok).cloned() else {
            return json_err(StatusCode::UNAUTHORIZED, "unauthorized", "invalid broker token");
        };
        if !cap.allowed_ids.contains(&id) {
            return json_err(
                StatusCode::FORBIDDEN,
                "forbidden",
                "integration not in this worker capability",
            );
        }
        let Some(rec) = broker.get_record(&id).cloned() else {
            return json_err(StatusCode::NOT_FOUND, "not_found", "unknown integration");
        };
        if !rec.enabled {
            return json_err(StatusCode::FORBIDDEN, "forbidden", "integration is disabled");
        }
        (cap.worker_id, rec)
    };

    let secret = if record.auth_type == "none" {
        None
    } else {
        record
            .secret_ref
            .as_deref()
            .and_then(|r| state.secrets.lock().unwrap().reveal_for_broker(r))
    };

    let fwd_headers = headers
        .iter()
        .filter_map(|(k, v)| {
            v.to_str()
                .ok()
                .map(|vs| (k.as_str().to_string(), vs.to_string()))
        })
        .collect();
    let path_for_log = path.clone();
    let fwd_req = BrokerForwardRequest {
        method: method.as_str().to_string(),
        path,
        query: raw_query,
        headers: fwd_headers,
        body: body.to_vec(),
    };

    match IntegrationBroker::forward_call(&record, secret.as_deref(), fwd_req).await {
        Ok(resp) => {
            push_activity(
                &state,
                "integration:call",
                &id,
                json!({
                    "workerId": worker_id,
                    "method": method.as_str(),
                    "path": path_for_log,
                    "status": resp.status,
                }),
            );
            let status = StatusCode::from_u16(resp.status).unwrap_or(StatusCode::BAD_GATEWAY);
            let mut resp_headers = HeaderMap::new();
            if let Some(ct) = resp.content_type
                && let Ok(val) = HeaderValue::from_str(&ct)
            {
                resp_headers.insert(header::CONTENT_TYPE, val);
            }
            (status, resp_headers, Body::from(resp.body)).into_response()
        }
        Err((code, msg)) => {
            push_activity(
                &state,
                "integration:call",
                &id,
                json!({
                    "workerId": worker_id,
                    "method": method.as_str(),
                    "path": path_for_log,
                    "status": code,
                    "error": msg,
                }),
            );
            let status = StatusCode::from_u16(code).unwrap_or(StatusCode::BAD_GATEWAY);
            json_err(status, "broker_error", &msg)
        }
    }
}

async fn webhooks_list(State(state): State<AppState>) -> Json<Value> {
    let list = state.webhooks.lock().unwrap().list_endpoints();
    Json(serde_json::to_value(list).unwrap_or(Value::Null))
}

async fn webhooks_upsert(
    State(state): State<AppState>,
    Json(req): Json<WebhookEndpointInput>,
) -> Json<Value> {
    match state.webhooks.lock().unwrap().upsert_endpoint(req) {
        Ok(ep) => {
            state.emit("webhooks:changed", json!({ "id": ep.id }));
            Json(json!({ "ok": true, "endpoint": ep }))
        }
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

async fn webhooks_save(
    State(state): State<AppState>,
    Json(list): Json<Vec<WebhookEndpointInput>>,
) -> Json<Value> {
    let saved = state.webhooks.lock().unwrap().replace_endpoints(list);
    state.emit("webhooks:changed", json!({ "count": saved.len() }));
    Json(serde_json::to_value(saved).unwrap_or(Value::Array(Vec::new())))
}

async fn webhooks_status(State(state): State<AppState>) -> Json<Value> {
    let port: u16 = std::env::var("MD_PORT")
        .ok()
        .and_then(|s| s.parse().ok())
        .unwrap_or(3110);
    let base_url = format!("http://127.0.0.1:{port}");
    let list = state.webhooks.lock().unwrap().list_endpoints();
    let endpoints: Vec<Value> = list
        .iter()
        .map(|ep| json!({ "id": ep.id, "url": format!("{base_url}/webhooks/{}", ep.id) }))
        .collect();
    Json(json!({
        "running": true,
        "starting": false,
        "url": base_url,
        "port": port,
        "endpoints": endpoints,
    }))
}

async fn webhooks_generate_secret() -> Json<Value> {
    let s = format!(
        "{}{}",
        uuid::Uuid::new_v4().simple(),
        uuid::Uuid::new_v4().simple()
    );
    Json(json!({ "secret": s }))
}

async fn webhooks_retry() -> Json<Value> {
    Json(json!({ "ok": true }))
}

async fn webhooks_delete(State(state): State<AppState>, Path(id): Path<String>) -> Json<Value> {
    let removed = state.webhooks.lock().unwrap().delete_endpoint(&id);
    if removed {
        state.emit("webhooks:changed", json!({ "id": id, "deleted": true }));
    }
    Json(json!({ "ok": removed }))
}

fn dispatch_webhook_entry(
    state: &AppState,
    entry: &md_integrations::webhooks::TriggerHistoryEntry,
) {
    let target = {
        let wh = state.webhooks.lock().unwrap();
        wh.list_endpoints()
            .into_iter()
            .find(|e| e.id == entry.source_id)
            .and_then(|e| {
                e.extra
                    .get("responder")
                    .or_else(|| e.extra.get("to"))
                    .and_then(|v| v.as_str())
                    .map(str::trim)
                    .filter(|s| !s.is_empty())
                    .map(ToString::to_string)
            })
            .unwrap_or_else(|| "god".to_string())
    };
    let title = entry
        .title
        .as_deref()
        .filter(|s| !s.trim().is_empty())
        .unwrap_or(&entry.source_name);
    let from_label = entry
        .peer
        .as_deref()
        .filter(|s| !s.trim().is_empty())
        .unwrap_or("webhook");
    let body = format!("[WEBHOOK {} from {}] {}\n{}", entry.source_name, from_label, title, entry.body);

    if (target == "temp" || target.starts_with("temp:"))
        && let Some(home) = state.harness_home()
    {
        let sr_dir = home.join("hive").join("spawn-requests");
        let _ = std::fs::create_dir_all(&sr_dir);
        let slug = format!("wh-{}", entry.id);
        let default_cwd = home.join("hive").join("projects").join(&slug);
        let req_doc = json!({
            "name": format!("Webhook: {}", title),
            "objective": body,
            "cwd": default_cwd.to_string_lossy().into_owned(),
            "cloneOf": target.strip_prefix("temp:").filter(|s| !s.is_empty()),
        });
        let _ = std::fs::write(sr_dir.join(format!("{slug}.json")), req_doc.to_string());
        push_activity(
            state,
            "webhook:dispatched",
            &entry.source_id,
            json!({ "entryId": entry.id, "target": target, "spawnRequest": slug }),
        );
        return;
    }

    state.sync_hive_home();
    let msg = json!({
        "to": target,
        "act": "request",
        "subject": format!("Webhook: {title}"),
        "body": body,
    });
    if let Ok(saved) = state.hive.lock().unwrap().send_message(msg, "webhook") {
        state.emit("hive:message", saved);
        crate::routes_hive::deliver_or_enqueue(state, &target, body, None);
        push_activity(
            state,
            "webhook:dispatched",
            &entry.source_id,
            json!({ "entryId": entry.id, "target": target }),
        );
    }
}

async fn webhooks_inbound(
    State(state): State<AppState>,
    Path(id): Path<String>,
    headers: HeaderMap,
    Json(payload): Json<WebhookInboundPayload>,
) -> (StatusCode, Json<Value>) {
    let secret = headers
        .get("x-md-webhook-secret")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    let res = state
        .webhooks
        .lock()
        .unwrap()
        .accept_inbound(&id, secret, payload);
    match res {
        Ok(entry) => {
            let pending = entry.decision == "pending";
            let status = if pending {
                StatusCode::ACCEPTED
            } else {
                StatusCode::OK
            };
            state.emit(
                "triggers:inbound",
                serde_json::to_value(&entry).unwrap_or(Value::Null),
            );
            push_activity(
                &state,
                "webhook:inbound",
                &id,
                json!({ "entryId": entry.id, "status": entry.decision, "pending": pending }),
            );
            if !pending {
                dispatch_webhook_entry(&state, &entry);
            }
            (
                status,
                Json(json!({
                    "ok": true,
                    "pending": pending,
                    "token": entry.token,
                    "entryId": entry.id,
                    "status": entry.decision
                })),
            )
        }
        Err(_) => (StatusCode::UNAUTHORIZED, Json(json!({ "ok": false, "error": "unauthorized" }))),
    }
}

async fn webhooks_poll(
    State(state): State<AppState>,
    Path(id): Path<String>,
    headers: HeaderMap,
    Query(q): Query<WebhookPollQuery>,
) -> (StatusCode, Json<Value>) {
    let tok = headers
        .get("x-md-webhook-token")
        .and_then(|v| v.to_str().ok())
        .or(q.token.as_deref())
        .unwrap_or("");
    let wh = state.webhooks.lock().unwrap();
    match wh.lookup_by_token(&id, tok) {
        Some(entry) => (
            StatusCode::OK,
            Json(json!({
                "ok": true,
                "status": entry.decision,
                "title": entry.title,
                "taskId": entry.task_id
            })),
        ),
        None => (StatusCode::NOT_FOUND, Json(json!({ "ok": false, "error": "not_found" }))),
    }
}

async fn triggers_history(State(state): State<AppState>) -> Json<Value> {
    let wh = state.webhooks.lock().unwrap();
    Json(serde_json::to_value(wh.list_history()).unwrap_or(Value::Null))
}

async fn triggers_clear_history(
    State(state): State<AppState>,
    Json(req): Json<ClearTriggerHistoryReq>,
) -> Result<Json<Value>, StatusCode> {
    if !matches!(req.source.as_str(), "webhook" | "org") {
        return Err(StatusCode::BAD_REQUEST);
    }
    state.webhooks.lock().unwrap().clear_history(&req.source).map_err(|error| {
        tracing::warn!(%error, "could not clear trigger history");
        StatusCode::INTERNAL_SERVER_ERROR
    })?;
    state.emit("triggers:updated", json!({ "source": req.source }));
    Ok(Json(json!({ "ok": true })))
}

async fn triggers_decide(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(req): Json<DecideTriggerReq>,
) -> Json<Value> {
    let updated = state
        .webhooks
        .lock()
        .unwrap()
        .decide(&id, &req.decision, req.task_id);
    match updated {
        Some(entry) => {
            if req.decision == "approved" {
                dispatch_webhook_entry(&state, &entry);
            }
            state.emit("triggers:updated", json!({ "id": entry.id, "decision": entry.decision }));
            Json(json!({ "ok": true, "entry": entry }))
        }
        None => Json(json!({ "ok": false, "error": "not_found" })),
    }
}

fn generate_share_password() -> String {
    // Match the share-code format used by the attachment renderer.
    const ALPHABET: &[u8] = b"23456789ABCDEFGHJKMNPQRSTUVWXYZ";
    let mut bits = uuid::Uuid::new_v4().as_u128() & ((1 << 60) - 1);
    let mut password = String::with_capacity(12);
    for _ in 0..12 {
        password.push(ALPHABET[(bits % ALPHABET.len() as u128) as usize] as char);
        bits /= ALPHABET.len() as u128;
    }
    password
}

fn resolve_allowed_share_file(
    state: &AppState,
    root: &str,
    rel: &str,
) -> Option<std::path::PathBuf> {
    let path = md_core::repo_fs::safe_resolve(root, rel)?;
    let sym = std::fs::symlink_metadata(&path).ok()?;
    if sym.file_type().is_symlink() || !sym.is_file() {
        return None;
    }
    let path_str = path.to_string_lossy();
    let allowed = crate::routes_fs_git::allowed_share_roots(state)
        .into_iter()
        .any(|allowed_root| {
            md_core::repo_fs::safe_resolve(&allowed_root.to_string_lossy(), &path_str).as_ref()
                == Some(&path)
        });
    allowed.then_some(path)
}

async fn share_list(State(state): State<AppState>) -> Json<Value> {
    let list = state.file_share.lock().unwrap().list_shares();
    Json(serde_json::to_value(list).unwrap_or(Value::Null))
}

async fn share_create(
    State(state): State<AppState>,
    Json(req): Json<ShareCreateReq>,
) -> Response {
    let Some(path) = resolve_allowed_share_file(&state, &req.root, &req.rel) else {
        return Json(json!({
            "ok": false,
            "error": "Choose a regular file inside a project folder."
        }))
        .into_response();
    };
    let Ok(meta) = std::fs::metadata(&path) else {
        return Json(json!({ "ok": false, "error": "Could not read file metadata." }))
            .into_response();
    };
    if meta.len() > MAX_SHARE_BYTES {
        return Json(json!({ "ok": false, "error": "file exceeds 100 MiB" })).into_response();
    }
    let file_name = path
        .file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .unwrap_or_else(|| "file".to_string());
    let custom_password = req
        .password
        .as_deref()
        .map(str::trim)
        .filter(|p| !p.is_empty())
        .map(ToOwned::to_owned);
    if let Some(password) = custom_password {
        let req = ShareCreateReq {
            root: path.parent().unwrap().to_string_lossy().into_owned(),
            rel: file_name,
            password: Some(password.clone()),
        };
        return match state.file_share.lock().unwrap().create_share(&req) {
            Ok(entry) => (
                [(header::CACHE_CONTROL, "no-store")],
                Json(json!({ "ok": true, "share": entry, "password": password })),
            )
                .into_response(),
            Err(error) => Json(json!({ "ok": false, "error": error })).into_response(),
        };
    }
    let password = generate_share_password();
    match state
        .file_share
        .lock()
        .unwrap()
        .create_generated_share(path, file_name, meta.len(), &password)
    {
        Ok(entry) => (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({ "ok": true, "share": entry, "password": password })),
        )
            .into_response(),
        Err(error) => Json(json!({ "ok": false, "error": error })).into_response(),
    }
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct ProjectShareReq {
    key: String,
    password: Option<String>,
}

async fn share_project(
    State(state): State<AppState>,
    Json(req): Json<ProjectShareReq>,
) -> Response {
    let lookup = state.clone();
    let key = req.key.clone();
    let Ok(Some(project)) =
        tokio::task::spawn_blocking(move || crate::routes_fs_git::find_managed_project(&lookup, &key))
            .await
    else {
        return (
            StatusCode::NOT_FOUND,
            Json(json!({ "ok": false, "error": "Project is no longer in the list. Refresh and try again." })),
        )
            .into_response();
    };
    let path = std::env::temp_dir().join(format!("md-share-{}.zip", uuid::Uuid::new_v4()));
    let upload = SharedUpload(path.clone());
    let size = match crate::routes_fs_git::create_safe_project_zip(&project, &path).await {
        Ok(size) => size,
        Err(err) => {
            tracing::warn!(%err, project = %project.key, "project share zip failed");
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({ "ok": false, "error": "Could not prepare the project zip for sharing." })),
            )
                .into_response();
        }
    };
    if size > MAX_SHARE_BYTES {
        return (
            StatusCode::PAYLOAD_TOO_LARGE,
            Json(json!({ "ok": false, "error": "Project zip exceeds the 100 MB share limit." })),
        )
            .into_response();
    }
    let safe_name: String = project
        .name
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-') {
                c
            } else {
                '_'
            }
        })
        .collect();
    let zip_name = format!(
        "{}.zip",
        if safe_name.is_empty() {
            "project"
        } else {
            &safe_name
        }
    );
    let password = req
        .password
        .as_deref()
        .map(str::trim)
        .filter(|p| !p.is_empty())
        .map(ToOwned::to_owned)
        .unwrap_or_else(generate_share_password);
    match state
        .file_share
        .lock()
        .unwrap()
        .create_upload(upload, zip_name, size, &password)
    {
        Ok(share) => (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({ "ok": true, "share": share, "password": password })),
        )
            .into_response(),
        Err(error) => Json(json!({ "ok": false, "error": error })).into_response(),
    }
}

#[derive(Deserialize)]
struct UploadName {
    name: String,
}

async fn share_upload(
    State(state): State<AppState>,
    Query(query): Query<UploadName>,
    headers: HeaderMap,
    body: Body,
) -> Response {
    use futures_util::StreamExt;
    use tokio::io::AsyncWriteExt;
    static UPLOADS: tokio::sync::Semaphore = tokio::sync::Semaphore::const_new(3);
    let Ok(_slot) = UPLOADS.try_acquire() else {
        return StatusCode::TOO_MANY_REQUESTS.into_response();
    };
    if headers
        .get(header::CONTENT_TYPE)
        .and_then(|h| h.to_str().ok())
        != Some("application/octet-stream")
    {
        return StatusCode::UNSUPPORTED_MEDIA_TYPE.into_response();
    }
    let name = query.name.trim();
    if name.is_empty()
        || name.len() > 255
        || name == "."
        || name == ".."
        || name
            .chars()
            .any(|ch| ch.is_control() || matches!(ch, '/' | '\\'))
    {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let path = std::env::temp_dir().join(format!("md-share-{}", uuid::Uuid::new_v4()));
    let mut options = tokio::fs::OpenOptions::new();
    options.create_new(true).write(true);
    #[cfg(unix)]
    options.mode(0o600);
    let Ok(mut file) = options.open(&path).await else {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    };
    let upload = SharedUpload(path);
    let receive = async {
        let mut size = 0;
        let mut stream = body.into_data_stream();
        while let Some(chunk) = stream.next().await {
            let chunk = chunk.map_err(|_| StatusCode::BAD_REQUEST)?;
            size += chunk.len() as u64;
            if size > MAX_SHARE_BYTES {
                return Err(StatusCode::PAYLOAD_TOO_LARGE);
            }
            file.write_all(&chunk)
                .await
                .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        }
        file.flush()
            .await
            .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        Ok(size)
    };
    let size = match tokio::time::timeout(std::time::Duration::from_secs(180), receive).await {
        Ok(Ok(size)) => size,
        Ok(Err(status)) => return status.into_response(),
        Err(_) => return StatusCode::REQUEST_TIMEOUT.into_response(),
    };
    drop(file);
    let password = generate_share_password();
    match state
        .file_share
        .lock()
        .unwrap()
        .create_upload(upload, name.to_owned(), size, &password)
    {
        Ok(share) => (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({"ok":true, "share":share, "password":password})),
        )
            .into_response(),
        Err(error) => Json(json!({"ok":false, "error":error})).into_response(),
    }
}

pub fn spawn_share_cleanup(state: AppState) {
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(std::time::Duration::from_secs(60));
        loop {
            interval.tick().await;
            state.file_share.lock().unwrap().prune_expired();
        }
    });
}

async fn share_stop(State(state): State<AppState>, Path(id): Path<String>) -> Json<Value> {
    let stopped = state.file_share.lock().unwrap().stop_share(&id);
    Json(json!({ "ok": stopped }))
}

async fn share_stop_all(State(state): State<AppState>) -> Json<Value> {
    let stopped = state.file_share.lock().unwrap().stop_all();
    Json(json!({ "ok": true, "stopped": stopped }))
}

async fn share_download(
    State(state): State<AppState>,
    Path(id): Path<String>,
    headers: HeaderMap,
    Query(q): Query<SharePasswordQuery>,
) -> Response {
    let pass = headers
        .get("x-md-share-password")
        .and_then(|v| v.to_str().ok())
        .or(q.password.as_deref());
    let html = headers
        .get(header::ACCEPT)
        .and_then(|v| v.to_str().ok())
        .is_some_and(|v| v.contains("text/html"));
    download(&state, &id, pass, html).await
}

async fn share_download_form(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Form(input): Form<SharePasswordQuery>,
) -> Response {
    download(&state, &id, input.password.as_deref(), true).await
}

fn escape_html(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len());
    for ch in raw.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

fn format_share_bytes(bytes: u64) -> String {
    if bytes < 1024 {
        format!("{bytes} B")
    } else if bytes < 1024 * 1024 {
        format!("{:.1} KB", bytes as f64 / 1024.0)
    } else {
        format!("{:.2} MB", bytes as f64 / (1024.0 * 1024.0))
    }
}

fn format_share_remaining(expires_at: i64) -> String {
    let ms = (expires_at - chrono::Utc::now().timestamp_millis()).max(0);
    let mins = ms / 60_000;
    if mins < 60 {
        let m = mins.max(1);
        format!("{m}m left")
    } else {
        let hrs = (mins + 59) / 60;
        format!("{hrs}h left")
    }
}

const SHARE_PAGE_CSS: &str = r#"
:root {
  --cth-cream-50: #F5F4EF;
  --cth-cream-100: #FFFFFF;
  --cth-cream-200: #ECEAE3;
  --cth-paper-100: #FFFFFF;
  --cth-ink-900: #1A1916;
  --cth-ink-700: #44423C;
  --cth-ink-500: #6B685F;
  --cth-ink-300: #DEDBD2;
  --cth-accent: #FFC94F;
  --cth-accent-hover: #FFDC8A;
  --cth-accent-ink: #17150E;
  --cth-status-blocked: #C4408A;
  --cth-status-blocked-tint: #F7E8F0;
  --cth-focus-ring: rgba(255, 201, 79, 0.55);
  --cth-shadow-hard: 0 8px 24px rgba(20, 18, 10, 0.08);
  --cth-font-ui: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
  --cth-font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --cth-cream-50: #131315;
    --cth-cream-100: #1B1B1E;
    --cth-cream-200: #232326;
    --cth-paper-100: #1B1B1E;
    --cth-ink-900: #ECEAE3;
    --cth-ink-700: #C9C6BE;
    --cth-ink-500: #8E8B83;
    --cth-ink-300: #2E2E32;
    --cth-accent: #FFD165;
    --cth-accent-hover: #FFE08F;
    --cth-accent-ink: #17150E;
    --cth-status-blocked: #E88CC4;
    --cth-status-blocked-tint: #3B2431;
    --cth-focus-ring: rgba(255, 209, 101, 0.5);
    --cth-shadow-hard: 0 8px 24px rgba(0, 0, 0, 0.45);
  }
}
* { box-sizing: border-box; }
html, body { height: 100%; margin: 0; }
body {
  display: flex;
  min-height: 100%;
  padding: 24px;
  background: var(--cth-cream-50);
  color: var(--cth-ink-900);
  font-family: var(--cth-font-ui);
  -webkit-font-smoothing: antialiased;
}
.card {
  width: min(460px, 100%);
  margin: auto;
  padding: 28px;
  background: var(--cth-cream-100);
  border: 1px solid var(--cth-ink-300);
  border-radius: 14px;
  box-shadow: var(--cth-shadow-hard);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 600 11px/1 var(--cth-font-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cth-ink-500);
}
.badge {
  display: inline-grid;
  place-items: center;
  height: 22px;
  min-width: 30px;
  padding: 0 7px;
  border-radius: 6px;
  background: var(--cth-accent);
  color: var(--cth-accent-ink);
  font: 700 10px/1 var(--cth-font-mono);
  letter-spacing: 0.04em;
}
.badge-muted {
  background: var(--cth-cream-200);
  color: var(--cth-ink-700);
  border: 1px solid var(--cth-ink-300);
}
h1 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.lead {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--cth-ink-500);
}
.file-tile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--cth-ink-300);
  background: var(--cth-cream-50);
  min-width: 0;
}
.file-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--cth-ink-300);
  background: var(--cth-cream-200);
  color: var(--cth-ink-700);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.file-meta { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }
.file-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--cth-ink-900);
  overflow-wrap: anywhere;
}
.file-sub {
  font-family: var(--cth-font-mono);
  font-size: 11.5px;
  line-height: 1.35;
  color: var(--cth-ink-500);
}
.alert {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--cth-status-blocked);
  background: var(--cth-status-blocked-tint);
  color: var(--cth-status-blocked);
  font-size: 12px;
  line-height: 1.45;
  margin: 0;
}
form { display: flex; flex-direction: column; gap: 12px; margin: 0; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3px;
  line-height: 16px;
  text-transform: uppercase;
  color: var(--cth-ink-500);
}
input[type="password"] {
  width: 100%;
  height: 36px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--cth-ink-300);
  background: var(--cth-paper-100);
  color: var(--cth-ink-900);
  font-family: var(--cth-font-mono);
  font-size: 13px;
  letter-spacing: 0.06em;
  outline: none;
}
input[type="password"]:focus {
  outline: 2px solid var(--cth-focus-ring);
  outline-offset: 2px;
}
.actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 2px; }
button[type="submit"] {
  height: 36px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid var(--cth-accent);
  background: var(--cth-accent);
  color: var(--cth-accent-ink);
  font-family: var(--cth-font-ui);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
button[type="submit"]:hover { background: var(--cth-accent-hover); }
button[type="submit"]:focus-visible {
  outline: 2px solid var(--cth-focus-ring);
  outline-offset: 2px;
}
"#;

async fn download(state: &AppState, id: &str, password: Option<&str>, html: bool) -> Response {
    let meta_preview = {
        let reg = state.file_share.lock().unwrap();
        reg.get_share(id).map(|entry| {
            (
                entry.file_name.clone(),
                entry.bytes,
                entry.expires_at,
            )
        })
    };
    let share = state
        .file_share
        .lock()
        .unwrap()
        .authorize(id, password)
        .cloned();
    let share = match share {
        Ok(share) => share,
        Err("unauthorized") if html => {
            let attempted = password.is_some();
            let error = if attempted {
                "<p class=\"alert\" role=\"alert\">Incorrect share password. Check the code and try again.</p>"
            } else {
                ""
            };
            let (name_html, sub_html) = match meta_preview {
                Some((name, bytes, expires_at)) => (
                    escape_html(&name),
                    format!(
                        "{} &middot; {}",
                        format_share_bytes(bytes),
                        format_share_remaining(expires_at)
                    ),
                ),
                None => ("Shared file".to_string(), "Protected download".to_string()),
            };
            let page = format!(
                r#"<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{name_html} &middot; Shared file</title>
<style>{SHARE_PAGE_CSS}</style></head>
<body><main class="card">
<div class="kicker"><span class="badge" aria-hidden="true">MD</span><span>SHARED FILE</span></div>
<div><h1>Download shared file</h1><p class="lead">Enter the share password provided by the sender to download this file.</p></div>
<div class="file-tile">
  <div class="file-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg></div>
  <div class="file-meta"><div class="file-name">{name_html}</div><div class="file-sub">{sub_html}</div></div>
</div>
{error}
<form method="post">
  <label class="field"><span class="field-label">Share password</span>
  <input name="password" type="password" autocomplete="off" spellcheck="false" required maxlength="256" autofocus placeholder="XXXX-XXXX-XXXX"></label>
  <div class="actions"><button type="submit"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>Download</button></div>
</form>
</main></body></html>"#
            );
            return share_page(
                if attempted {
                    StatusCode::UNAUTHORIZED
                } else {
                    StatusCode::OK
                },
                page,
            );
        }
        Err("unauthorized") => return StatusCode::UNAUTHORIZED.into_response(),
        Err(_) if html => {
            let page = format!(
                r#"<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Shared file unavailable</title>
<style>{SHARE_PAGE_CSS}</style></head>
<body><main class="card">
<div class="kicker"><span class="badge badge-muted" aria-hidden="true">MD</span><span>SHARED FILE</span></div>
<div><h1>Shared file unavailable</h1><p class="lead">This link may have expired, been revoked by the owner, or cleared when the server restarted.</p></div>
</main></body></html>"#
            );
            return share_page(StatusCode::NOT_FOUND, page);
        }
        Err(_) => return StatusCode::NOT_FOUND.into_response(),
    };
    if !share.is_upload() {
        let allowed_roots = crate::routes_fs_git::allowed_share_roots(state);
        let share_str = share.abs_path.to_string_lossy();
        let allowed = allowed_roots.iter().any(|root| {
            md_core::repo_fs::safe_resolve(&root.to_string_lossy(), &share_str).as_ref()
                == Some(&share.abs_path)
        });
        if !allowed {
            return StatusCode::NOT_FOUND.into_response();
        }
    }
    let Ok(file) = md_core::repo_fs::open_nofollow_read(&share.abs_path) else {
        return StatusCode::NOT_FOUND.into_response();
    };
    let Ok(meta) = file.metadata() else {
        return StatusCode::NOT_FOUND.into_response();
    };
    if meta.len() > MAX_SHARE_BYTES {
        return StatusCode::PAYLOAD_TOO_LARGE.into_response();
    }
    let escaped = url::form_urlencoded::byte_serialize(share.file_name.as_bytes())
        .collect::<String>()
        .replace('+', "%20");
    let disposition =
        HeaderValue::from_str(&format!("attachment; filename*=UTF-8''{escaped}")).unwrap();
    let mut resp = Response::new(Body::from_stream(tokio_util::io::ReaderStream::new(
        tokio::fs::File::from_std(file),
    )));
    let headers = resp.headers_mut();
    headers.insert(header::CONTENT_DISPOSITION, disposition);
    headers.insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("application/octet-stream"),
    );
    headers.insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    headers.insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    resp
}

fn share_page(status: StatusCode, page: String) -> Response {
    (
        status,
        [
            (header::CACHE_CONTROL, "no-store"),
            (header::CONTENT_SECURITY_POLICY, "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"),
            (header::REFERRER_POLICY, "no-referrer"),
        ],
        Html(page),
    ).into_response()
}

async fn realtime_has_key(State(state): State<AppState>) -> Json<Value> {
    let has = has_openai_key(&state.secrets.lock().unwrap());
    Json(json!({ "hasKey": has }))
}

async fn realtime_mint_token(
    State(state): State<AppState>,
    Json(req): Json<MintRealtimeReq>,
) -> Json<Value> {
    let key = state
        .secrets
        .lock()
        .unwrap()
        .reveal_for_broker("apikey:openai");
    let res = mint_realtime_token(key, req.model.as_deref()).await;
    Json(serde_json::to_value(res).unwrap_or(Value::Null))
}

fn push_activity(state: &AppState, kind: &str, id: &str, detail: Value) {
    let at = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or(0);
    let entry = json!({
        "id": format!("{}-{at}", uuid::Uuid::new_v4().simple()),
        "kind": kind,
        "targetId": id,
        "at": at,
        "detail": detail,
    });
    {
        let mut act = state.integrations_activity.lock().unwrap();
        act.insert(0, entry.clone());
        if act.len() > 100 {
            act.truncate(100);
        }
    }
    state.emit("integrations:activity", entry);
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ShareInspectReq {
    #[serde(default)]
    paths: Vec<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TelegramSetWebhookReq {
    token: Option<String>,
    webhook_url: Option<String>,
    secret_token: Option<String>,
}

async fn integrations_activity(State(state): State<AppState>) -> Json<Value> {
    let items = state.integrations_activity.lock().unwrap().clone();
    Json(Value::Array(items))
}

async fn share_inspect(Json(req): Json<ShareInspectReq>) -> Json<Value> {
    let out: Vec<Value> = req
        .paths
        .into_iter()
        .map(|p| {
            let expanded = md_core::config::expand_tilde(&p);
            match std::fs::metadata(&expanded) {
                Ok(meta) => {
                    let name = expanded
                        .file_name()
                        .and_then(|n| n.to_str())
                        .unwrap_or("item")
                        .to_string();
                    let kind = if meta.is_dir() { "dir" } else { "file" };
                    json!({
                        "path": p,
                        "ok": true,
                        "name": name,
                        "kind": kind,
                        "size": meta.len(),
                    })
                }
                Err(e) => json!({
                    "path": p,
                    "ok": false,
                    "error": e.to_string(),
                }),
            }
        })
        .collect();
    Json(Value::Array(out))
}

async fn share_status(State(state): State<AppState>) -> Json<Value> {
    let list = state.file_share.lock().unwrap().list_shares();
    let out: Vec<Value> = list
        .into_iter()
        .map(|e| {
            let mut val = serde_json::to_value(&e).unwrap_or(Value::Null);
            if let Some(obj) = val.as_object_mut() {
                obj.insert("url".to_string(), json!(format!("/share/{}", e.id)));
            }
            val
        })
        .collect();
    Json(Value::Array(out))
}

async fn webhooks_telegram_set(
    State(state): State<AppState>,
    Json(req): Json<TelegramSetWebhookReq>,
) -> Json<Value> {
    if let Some(tok) = req.token.as_deref().map(str::trim).filter(|s| !s.is_empty())
        && let Err(e) = state
            .secrets
            .lock()
            .unwrap()
            .set_secret("apikey:telegram", "provider", tok)
    {
        return Json(json!({ "ok": false, "error": e }));
    }
    let Some(url) = req
        .webhook_url
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
    else {
        return Json(json!({ "ok": false, "error": "webhookUrl is required" }));
    };
    push_activity(
        &state,
        "telegram:webhook",
        "telegram",
        json!({ "webhookUrl": url, "hasSecretToken": req.secret_token.is_some() }),
    );
    Json(json!({ "ok": true, "webhookUrl": url }))
}

pub fn integrations_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/secrets", get(secrets_list).post(secrets_set))
        .route("/api/v1/secrets/apply", post(secrets_apply))
        .route("/api/v1/secrets/{keyRef}", delete(secrets_delete))
        .route(
            "/api/v1/integrations",
            get(broker_integrations_list).post(broker_integrations_upsert),
        )
        .route("/api/v1/integrations/save", post(broker_integrations_save))
        .route("/api/v1/integrations/test", post(broker_integrations_test))
        .route("/api/v1/integrations/activity", get(integrations_activity))
        .route("/api/v1/integrations/{id}", delete(broker_integrations_remove))
        .route("/api/v1/broker/capabilities", post(broker_grant_cap))
        .route("/broker/i", get(broker_list_ids))
        .route("/broker/integrations", get(broker_list_integrations))
        .route("/broker/i/{id}", any(broker_call_root))
        .route("/broker/i/{id}/{*path}", any(broker_call_path))
        .route("/broker/secrets", get(broker_secrets_list).post(broker_secrets_list))
        .route("/broker/secrets/read", post(broker_secrets_read))
        .route(
            "/api/v1/webhooks/endpoints",
            get(webhooks_list).post(webhooks_upsert),
        )
        .route("/api/v1/webhooks/save", post(webhooks_save))
        .route("/api/v1/webhooks/status", get(webhooks_status))
        .route("/api/v1/webhooks/generate-secret", post(webhooks_generate_secret))
        .route("/api/v1/webhooks/retry", post(webhooks_retry))
        .route("/api/v1/webhooks/telegram-set", post(webhooks_telegram_set))
        .route("/api/v1/webhooks/endpoints/{id}", delete(webhooks_delete))
        .route("/webhooks/{id}", post(webhooks_inbound).get(webhooks_poll))
        .route("/api/v1/triggers/history", get(triggers_history).delete(triggers_clear_history))
        .route("/api/v1/triggers/history/{id}/decide", post(triggers_decide))
        .route("/api/v1/share", get(share_list).post(share_create))
        .route("/api/v1/share/project", post(share_project))
        .route("/api/v1/share/upload", post(share_upload))
        .route("/api/v1/share/inspect", post(share_inspect))
        .route("/api/v1/share/status", post(share_status).get(share_status))
        .route("/api/v1/share/stop-all", post(share_stop_all))
        .route("/api/v1/share/{id}", delete(share_stop))
        .route("/share/{id}", get(share_download).post(share_download_form))
        .route("/api/v1/realtime/has-key", get(realtime_has_key))
        .route("/api/v1/realtime/mint-token", post(realtime_mint_token))
}
