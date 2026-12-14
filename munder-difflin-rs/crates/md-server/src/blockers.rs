//! Human blockers: everything a job is waiting on a person for, readable without any
//! open tab (`GET /api/v1/diagnostics/blockers`).
//!
//! Also owns the strictly outbound-only "Ask me" webhook (`askMeWebhook`): it pushes a
//! minimal read-only prompt to the user's phone/webhook receiver (e.g. Muse AI) with no
//! inbound callback or internal access.

use crate::{routes_hive::now_ms, state::AppState};
use axum::{
    Json, Router,
    extract::{Query, State},
    http::{HeaderMap, StatusCode, header},
    routing::{get, post},
};
use md_core::domain::AgentFsmState;
use md_hive::manager::{AnswerQaError, QaResolution, QaSelector};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::{
    collections::HashSet,
    sync::atomic::{AtomicU64, Ordering},
    time::Duration,
};
use url::Url;

const NOTIFIED_KEY: &str = "diagnostics.blockersNotified";
const WEBHOOK_SENT_KEY: &str = "diagnostics.blockersWebhookSent";
const WEBHOOK_STATUS_KEY: &str = "diagnostics.askMeWebhookStatus";
const WEBHOOK_RETRY_COOLDOWN_MS: u64 = 60_000;

static LAST_WEBHOOK_ERROR_AT: AtomicU64 = AtomicU64::new(0);

#[derive(Debug, Clone, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub(crate) struct Blocker {
    /// Stable while the same thing is being waited on; changes when it is resolved and recurs.
    pub id: String,
    /// The user-facing cause and its resolution target.
    pub kind: &'static str,
    pub agent_id: Option<String>,
    pub task_id: Option<String>,
    pub title: String,
    pub detail: String,
    pub since_ms: Option<u64>,
    pub resumes_when: String,
    /// Where a client sends the person to resolve it.
    pub resolve: Value,
}

fn from_questions(tasks: &[Value]) -> Vec<Blocker> {
    let mut out = Vec::new();
    for t in tasks {
        if !md_hive::dag::task_accepts_human_qa(t) {
            continue;
        }
        let tid = t.get("id").and_then(Value::as_str).unwrap_or("");
        let title = t.get("title").and_then(Value::as_str).unwrap_or(tid);
        let assignee = t.get("assignee").and_then(Value::as_str);
        let Some(entries) = t.get("humanQA").and_then(Value::as_array) else {
            continue;
        };
        for (idx, e) in entries.iter().enumerate() {
            if !md_hive::dag::qa_entry_is_open(e) {
                continue;
            }
            let asker = e.get("from").and_then(Value::as_str).or(assignee);
            out.push(Blocker {
                id: format!("qa:{tid}:{idx}"),
                kind: "human-question",
                agent_id: asker.map(str::to_owned),
                task_id: Some(tid.to_owned()),
                title: format!("Question on “{title}”"),
                detail: e.get("q").and_then(Value::as_str).unwrap_or("").to_owned(),
                since_ms: e.get("ts").and_then(Value::as_u64),
                resumes_when: "You answer or dismiss the question; the asking agent is woken automatically.".into(),
                resolve: json!({ "type": "task", "taskId": tid }),
            });
        }
    }
    out
}

fn from_agents(states: &[md_hive::supervisor::AgentRuntimeState]) -> Vec<Blocker> {
    states
        .iter()
        .filter_map(|s| {
            let agent = Some(s.agent_id.clone());
            if let Some(reason) = s.sign_in_reason.as_ref().filter(|r| !r.is_empty()) {
                let provider = s.provider.as_deref().unwrap_or("provider");
                return Some(Blocker {
                    id: format!("sign-in:{}", s.agent_id),
                    kind: "provider-sign-in",
                    agent_id: agent,
                    task_id: None,
                    title: format!("Sign in required for {provider}"),
                    detail: reason.clone(),
                    since_ms: Some(s.updated_at_ms),
                    resumes_when: "You sign in to the provider; affected agents resume automatically.".into(),
                    resolve: json!({ "type": "sign-in", "provider": provider, "agentId": s.agent_id }),
                });
            }
            let (kind, title, detail, when): (&'static str, String, String, String) = match s.fsm {
                AgentFsmState::QuotaPaused => (
                    "quota",
                    format!("{} is out of quota", s.agent_id),
                    s.quota_reason.clone().unwrap_or_default(),
                    match &s.quota_reset_at {
                        Some(at) => format!("The quota resets at {at}, or switch to another model."),
                        None => "The quota resets, or you switch to another model.".into(),
                    },
                ),
                AgentFsmState::BreakerHalted => (
                    "breaker",
                    format!("{} was stopped by the circuit breaker", s.agent_id),
                    s.breaker_reason.clone().unwrap_or_default(),
                    "You resume the agent or raise its limit.".into(),
                ),
                AgentFsmState::Crashed => (
                    "agent-down",
                    format!("{} is down", s.agent_id),
                    s.crash_reason.clone().unwrap_or_default(),
                    "You recover the agent. Other agents keep working meanwhile.".into(),
                ),
                _ => return None,
            };
            Some(Blocker {
                id: format!("{kind}:{}", s.agent_id),
                kind,
                agent_id: agent,
                task_id: None,
                title,
                detail,
                since_ms: Some(s.updated_at_ms),
                resumes_when: when,
                resolve: json!({ "type": "agent", "agentId": s.agent_id }),
            })
        })
        .collect()
}

pub(crate) fn collect(state: &AppState) -> (Vec<Blocker>, usize) {
    state.sync_hive_home();
    let (tasks, agent_ids, reg_agents) = {
        let mut hive = state.hive.lock();
        let tasks = hive
            .tasks()
            .get("tasks")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        let reg_agents = hive
            .registry()
            .get("agents")
            .and_then(Value::as_object)
            .cloned()
            .unwrap_or_default();
        let mut ids: Vec<String> = reg_agents.keys().cloned().collect();
        if !ids.iter().any(|i| i == "god") {
            ids.push("god".into());
        }
        (tasks, ids, reg_agents)
    };
    let mut out = from_questions(&tasks);
    {
        let control = state.control.lock();
        for id in &agent_ids {
            for a in control.snapshot(id).tool_approvals {
                out.push(Blocker {
                    id: format!("approval:{id}:{}", a.id),
                    kind: "tool-approval",
                    agent_id: Some(id.clone()),
                    task_id: None,
                    title: format!("{id} wants to use {}", a.tool),
                    detail: a.detail.chars().take(400).collect(),
                    since_ms: None,
                    resumes_when: "You approve or reject the call; the agent continues right away.".into(),
                    resolve: json!({ "type": "approval", "agentId": id, "approvalId": a.id }),
                });
            }
        }
    }
    let ended_ids: HashSet<String> = state.ended_agents.lock().keys().cloned().collect();
    let live_worker_ids: HashSet<String> = state
        .workers
        .lock()
        .iter()
        .map(|w| w.worker_id.clone())
        .collect();
    let live_pty_ids: HashSet<String> = state.pty.list().into_iter().map(|p| p.id).collect();
    let launching = state.launching_agents.lock().clone();
    for task in &tasks {
        if task["status"] != "doing" {
            continue;
        }
        let (Some(id), Some(owner)) = (task["id"].as_str(), task["assignee"].as_str()) else {
            continue;
        };
        let known_temp = reg_agents.get(owner).is_some_and(|info| info["isTemp"] == true);
        let live = live_worker_ids.contains(owner) || live_pty_ids.contains(&format!("pty-{owner}"));
        let inactive_temp = (owner.starts_with("worker-") || known_temp)
            && !live && !launching.contains(owner);
        let restored_at = crate::opencode_delivery::recovery_wait_since(state, id, owner);
        let interrupted = live && restored_at.is_some_and(|restored| {
            !crate::opencode_delivery::worker_turn_activity(state, owner)
                .is_some_and(|(busy, _, progress)| busy > restored || progress > restored)
        });
        if !inactive_temp && !interrupted {
            continue;
        }
        out.push(Blocker {
            id: format!("task-recovery:{id}:{owner}"),
            kind: "task-recovery",
            agent_id: Some(owner.to_owned()),
            task_id: Some(id.to_owned()),
            title: format!("Review interrupted work on {id}"),
            detail: if interrupted {
                format!("{owner} restored the conversation after an interrupted turn. Review its saved output before resending that turn.")
            } else {
                format!("{owner} has no active session. Review its saved output before deciding how to continue.")
            },
            since_ms: restored_at,
            resumes_when: "An operator verifies the completed work or resumes or reassigns the work from the task board.".into(),
            resolve: json!({ "type": "task", "taskId": id }),
        });
    }
    let states: Vec<md_hive::supervisor::AgentRuntimeState> = state
        .supervisor
        .lock()
        .agent_states()
        .into_iter()
        .filter(|s| {
            if ended_ids.contains(&s.agent_id) {
                return false;
            }
            let info = reg_agents.get(&s.agent_id).and_then(Value::as_object);
            let archived = info
                .and_then(|o| o.get("archived"))
                .and_then(Value::as_bool)
                .unwrap_or(false);
            let stopped = info
                .and_then(|o| o.get("stopped"))
                .and_then(Value::as_bool)
                .unwrap_or(false);
            if archived || stopped {
                return false;
            }
            let is_temp = info
                .and_then(|o| o.get("isTemp"))
                .and_then(Value::as_bool)
                .unwrap_or(false)
                || s.agent_id.starts_with("worker-");
            if is_temp
                && matches!(
                    s.fsm,
                    AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted
                )
            {
                let has_live_pty = live_pty_ids.contains(&format!("pty-{}", s.agent_id));
                let is_live_worker = live_worker_ids.contains(&s.agent_id);
                if !has_live_pty && !is_live_worker {
                    return false;
                }
            }
            true
        })
        .collect();
    out.extend(from_agents(&states));
    let blocked: HashSet<&str> = out.iter().filter_map(|b| b.agent_id.as_deref()).collect();
    let independent = states
        .iter()
        .filter(|s| s.fsm == AgentFsmState::Working && !blocked.contains(s.agent_id.as_str()))
        .count();
    (out, independent)
}

#[derive(Deserialize, Default)]
#[serde(rename_all = "camelCase")]
struct BlockersQuery {
    /// Marks the returned blockers as notified (call once when a person logs in).
    mark_seen: Option<bool>,
}

fn respond(state: &AppState, mark_seen: bool) -> Value {
    let (blockers, independent_working) = collect(state);
    let known: HashSet<String> = state
        .db
        .lock()
        .get_kv(NOTIFIED_KEY)
        .ok()
        .flatten()
        .and_then(|v| serde_json::from_value(v).ok())
        .unwrap_or_default();
    let items: Vec<Value> = blockers
        .iter()
        .map(|b| {
            let mut v = serde_json::to_value(b).unwrap_or(Value::Null);
            v["isNew"] = json!(!known.contains(&b.id));
            v
        })
        .collect();
    if mark_seen {
        let ids: Vec<&String> = blockers.iter().map(|b| &b.id).collect();
        let _ = state.db.lock().set_kv(NOTIFIED_KEY, &json!(ids));
    }
    json!({
        "ok": true,
        "checkedAt": now_ms(),
        "count": items.len(),
        "independentWorking": independent_working,
        "blockers": items,
    })
}

async fn get_blockers(State(state): State<AppState>, Query(q): Query<BlockersQuery>) -> Json<Value> {
    let mark = q.mark_seen.unwrap_or(false);
    Json(
        tokio::task::spawn_blocking(move || respond(&state, mark))
            .await
            .unwrap_or_else(|_| json!({ "ok": false, "error": "Could not read blockers." })),
    )
}

// ---------------------------------------------------------------------------
// Outbound-only "Ask me" webhook (strictly one-way: pushes simple Ask-me cards)
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, Default)]
struct AskMeWebhookConfig {
    enabled: bool,
    url: String,
    secret: String,
}

fn read_webhook_config(state: &AppState) -> AskMeWebhookConfig {
    let mut store = state.config.lock();
    let cfg = store.read();
    let Some(obj) = cfg.extra.get("askMeWebhook").and_then(Value::as_object) else {
        return AskMeWebhookConfig::default();
    };
    AskMeWebhookConfig {
        enabled: obj.get("enabled").and_then(Value::as_bool).unwrap_or(false),
        url: obj.get("url").and_then(Value::as_str).unwrap_or("").trim().to_string(),
        secret: obj.get("secret").and_then(Value::as_str).unwrap_or("").to_string(),
    }
}

fn validate_webhook_url(raw: &str) -> Result<String, &'static str> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return Ok(String::new());
    }
    let parsed = Url::parse(trimmed).map_err(|_| "Enter a valid http:// or https:// URL.")?;
    if !matches!(parsed.scheme(), "http" | "https") || parsed.host().is_none() {
        return Err("Only http:// or https:// webhook URLs are supported.");
    }
    if let Some(host) = parsed.host() {
        let forbidden = match host {
            url::Host::Domain(d) => d.eq_ignore_ascii_case("metadata.google.internal"),
            url::Host::Ipv4(ip) => ip.is_link_local() || ip.is_unspecified() || ip.is_broadcast(),
            url::Host::Ipv6(ip) => {
                ip.is_unspecified() || (ip.segments()[0] & 0xffc0) == 0xfe80
            }
        };
        if forbidden {
            return Err("Webhook URL cannot target cloud metadata or link-local addresses.");
        }
    }
    Ok(trimmed.to_string())
}

/// Builds a minimal, read-only "Ask me" JSON card. Never includes credentials,
/// internal file paths, or any inbound command token.
pub(crate) fn ask_me_payload(b: &Blocker, open_url: Option<&str>, sent_at: u64) -> Value {
    json!({
        "event": "ask_me",
        "id": b.id,
        "kind": b.kind,
        "title": b.title,
        "question": b.detail,
        "agent": b.agent_id,
        "taskId": b.task_id,
        "resumesWhen": b.resumes_when,
        "openUrl": open_url,
        "sentAt": sent_at,
    })
}

async fn post_ask_me(cfg: &AskMeWebhookConfig, payload: &Value) -> Result<u16, String> {
    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(8))
        .redirect(reqwest::redirect::Policy::none())
        .build()
        .map_err(|e| e.to_string())?;
    let mut req = client.post(&cfg.url).json(payload);
    if !cfg.secret.is_empty() {
        req = req.header("x-md-webhook-secret", &cfg.secret);
    }
    let res = req.send().await.map_err(|e| e.to_string())?;
    let status = res.status().as_u16();
    if res.status().is_success() {
        Ok(status)
    } else {
        Err(format!("Webhook returned HTTP {status}"))
    }
}

/// Non-blocking: pushes any unsent human blockers to the configured outbound
/// "Ask me" webhook, at most once per blocker ID.
pub(crate) fn dispatch_ask_me_webhook(state: &AppState) {
    let cfg = read_webhook_config(state);
    if !cfg.enabled || cfg.url.is_empty() {
        return;
    }
    let now = now_ms();
    let last_err = LAST_WEBHOOK_ERROR_AT.load(Ordering::Relaxed);
    if last_err > 0 && now.saturating_sub(last_err) < WEBHOOK_RETRY_COOLDOWN_MS {
        return;
    }
    let (blockers, _) = collect(state);
    let sent: HashSet<String> = state
        .db
        .lock()
        .get_kv(WEBHOOK_SENT_KEY)
        .ok()
        .flatten()
        .and_then(|v| serde_json::from_value(v).ok())
        .unwrap_or_default();
    let pending: Vec<Blocker> = blockers.into_iter().filter(|b| !sent.contains(&b.id)).collect();
    if pending.is_empty() {
        // Prune resolved IDs so a recurring blocker on the same agent can notify again later.
        if !sent.is_empty() {
            let _ = state.db.lock().set_kv(WEBHOOK_SENT_KEY, &json!([]));
        }
        return;
    }
    let Ok(handle) = tokio::runtime::Handle::try_current() else {
        return;
    };
    let state = state.clone();
    let open_url = std::env::var("MD_TRUSTED_ORIGIN")
        .ok()
        .map(|s| s.trim().trim_end_matches('/').to_string())
        .filter(|s| !s.is_empty());
    handle.spawn(async move {
        let mut updated_sent = sent;
        for b in pending {
            let payload = ask_me_payload(&b, open_url.as_deref(), now_ms());
            match post_ask_me(&cfg, &payload).await {
                Ok(status) => {
                    updated_sent.insert(b.id.clone());
                    let ids: Vec<&String> = updated_sent.iter().collect();
                    let db = state.db.lock();
                    let _ = db.set_kv(WEBHOOK_SENT_KEY, &json!(ids));
                    let _ = db.set_kv(
                        WEBHOOK_STATUS_KEY,
                        &json!({ "lastSentAt": now_ms(), "lastStatus": status, "lastError": Value::Null }),
                    );
                    LAST_WEBHOOK_ERROR_AT.store(0, Ordering::Relaxed);
                }
                Err(err) => {
                    LAST_WEBHOOK_ERROR_AT.store(now_ms(), Ordering::Relaxed);
                    let _ = state.db.lock().set_kv(
                        WEBHOOK_STATUS_KEY,
                        &json!({ "lastErrorAt": now_ms(), "lastError": err }),
                    );
                    break;
                }
            }
        }
    });
}

async fn get_ask_me_webhook(State(state): State<AppState>) -> Json<Value> {
    let cfg = read_webhook_config(&state);
    let status = state
        .db
        .lock()
        .get_kv(WEBHOOK_STATUS_KEY)
        .ok()
        .flatten()
        .unwrap_or_else(|| json!({}));
    Json(json!({
        "ok": true,
        "enabled": cfg.enabled,
        "url": cfg.url,
        "hasSecret": !cfg.secret.is_empty(),
        "status": status,
    }))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct SaveAskMeWebhookReq {
    enabled: bool,
    url: String,
    secret: Option<String>,
    #[serde(default)]
    clear_secret: bool,
}

async fn save_ask_me_webhook(
    State(state): State<AppState>,
    Json(req): Json<SaveAskMeWebhookReq>,
) -> Json<Value> {
    let url = match validate_webhook_url(&req.url) {
        Ok(u) => u,
        Err(msg) => return Json(json!({ "ok": false, "error": msg })),
    };
    if req.enabled && url.is_empty() {
        return Json(json!({ "ok": false, "error": "Enter a webhook URL before enabling." }));
    }
    let prev = read_webhook_config(&state);
    let secret = if req.clear_secret {
        String::new()
    } else if let Some(s) = req.secret {
        if s.is_empty() { prev.secret } else { s }
    } else {
        prev.secret
    };
    let updated = state.config.lock().update(json!({
        "askMeWebhook": {
            "enabled": req.enabled,
            "url": url,
            "secret": secret,
        }
    }));
    match updated {
        Ok(_) => {
            LAST_WEBHOOK_ERROR_AT.store(0, Ordering::Relaxed);
            Json(json!({
                "ok": true,
                "enabled": req.enabled,
                "url": url,
                "hasSecret": !secret.is_empty(),
            }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

async fn test_ask_me_webhook(State(state): State<AppState>) -> Json<Value> {
    let cfg = read_webhook_config(&state);
    if cfg.url.is_empty() {
        return Json(json!({ "ok": false, "error": "Save a webhook URL first." }));
    }
    let sample = Blocker {
        id: format!("test:{}", now_ms()),
        kind: "human-question",
        agent_id: Some("god".into()),
        task_id: None,
        title: "Test Ask-me notification".into(),
        detail: "This is a test from Munder Difflin. Replies are entered inside the app.".into(),
        since_ms: Some(now_ms()),
        resumes_when: "No action needed — this is only a connection test.".into(),
        resolve: json!({ "type": "advance" }),
    };
    let open_url = std::env::var("MD_TRUSTED_ORIGIN")
        .ok()
        .map(|s| s.trim().trim_end_matches('/').to_string())
        .filter(|s| !s.is_empty());
    let payload = ask_me_payload(&sample, open_url.as_deref(), now_ms());
    match post_ask_me(&cfg, &payload).await {
        Ok(status) => Json(json!({ "ok": true, "status": status })),
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

// ---------------------------------------------------------------------------
// Strictly read-only pull feed for Muse AI (`GET /api/v1/ask-me/feed`)
// Muse calls this endpoint with a dedicated Bearer token; zero write surface.
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, Default)]
struct AskMeFeedConfig {
    enabled: bool,
    allow_answers: bool,
    token: String,
}

fn read_feed_config(state: &AppState) -> AskMeFeedConfig {
    let mut store = state.config.lock();
    let cfg = store.read();
    let Some(obj) = cfg.extra.get("askMeFeed").and_then(Value::as_object) else {
        return AskMeFeedConfig::default();
    };
    AskMeFeedConfig {
        enabled: obj.get("enabled").and_then(Value::as_bool).unwrap_or(false),
        allow_answers: obj.get("allowAnswers").and_then(Value::as_bool).unwrap_or(false),
        token: obj.get("token").and_then(Value::as_str).unwrap_or("").to_string(),
    }
}

fn ct_eq(a: &str, b: &str) -> bool {
    let ab = a.as_bytes();
    let bb = b.as_bytes();
    if ab.len() != bb.len() || ab.is_empty() {
        return false;
    }
    let mut diff = 0u8;
    for (x, y) in ab.iter().zip(bb.iter()) {
        diff |= x ^ y;
    }
    diff == 0
}

fn extract_feed_token(headers: &HeaderMap) -> Option<&str> {
    if let Some(auth) = headers.get(header::AUTHORIZATION).and_then(|v| v.to_str().ok())
        && let Some(tok) = auth.strip_prefix("Bearer ").or_else(|| auth.strip_prefix("bearer "))
    {
        return Some(tok.trim());
    }
    headers
        .get("x-md-askme-token")
        .and_then(|v| v.to_str().ok())
        .map(str::trim)
}

fn new_feed_token() -> String {
    format!(
        "md_askme_{}{}",
        uuid::Uuid::new_v4().simple(),
        uuid::Uuid::new_v4().simple()
    )
}

async fn get_ask_me_feed_public(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> Result<([(header::HeaderName, &'static str); 1], Json<Value>), StatusCode> {
    let cfg = read_feed_config(&state);
    if !cfg.enabled || cfg.token.is_empty() {
        return Err(StatusCode::NOT_FOUND);
    }
    let provided = extract_feed_token(&headers).unwrap_or("");
    if !ct_eq(provided, &cfg.token) {
        return Err(StatusCode::UNAUTHORIZED);
    }
    let body = tokio::task::spawn_blocking(move || {
        let (blockers, independent) = collect(&state);
        let open_url = std::env::var("MD_TRUSTED_ORIGIN")
            .ok()
            .map(|s| s.trim().trim_end_matches('/').to_string())
            .filter(|s| !s.is_empty());
        let ts = now_ms();
        let items: Vec<Value> = blockers
            .iter()
            .map(|b| ask_me_payload(b, open_url.as_deref(), ts))
            .collect();
        json!({
            "ok": true,
            "readOnly": !cfg.allow_answers,
            "allowAnswers": cfg.allow_answers,
            "answerPath": if cfg.allow_answers { Value::String("/api/v1/ask-me/feed/answer".into()) } else { Value::Null },
            "checkedAt": ts,
            "count": items.len(),
            "independentWorking": independent,
            "items": items,
        })
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    Ok(([(header::CACHE_CONTROL, "no-store")], Json(body)))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct MuseAnswerReq {
    task_id: String,
    answer: String,
    #[serde(default)]
    question_index: Option<usize>,
}

/// Opt-in Muse AI answer-back endpoint (`POST /api/v1/ask-me/feed/answer`).
/// Strictly scoped to answering an existing open `humanQA` question on a task
/// so the waiting agent wakes up and continues — zero arbitrary command surface.
async fn post_ask_me_feed_answer(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(req): Json<MuseAnswerReq>,
) -> Result<([(header::HeaderName, &'static str); 1], Json<Value>), StatusCode> {
    let cfg = read_feed_config(&state);
    if !cfg.enabled || cfg.token.is_empty() {
        return Err(StatusCode::NOT_FOUND);
    }
    if !cfg.allow_answers {
        return Err(StatusCode::FORBIDDEN);
    }
    let provided = extract_feed_token(&headers).unwrap_or("");
    if !ct_eq(provided, &cfg.token) {
        return Err(StatusCode::UNAUTHORIZED);
    }
    let task_id = req.task_id.trim().to_string();
    let answer = req.answer.trim().to_string();
    if task_id.is_empty() || answer.is_empty() || answer.len() > 8000 {
        return Err(StatusCode::BAD_REQUEST);
    }

    let tid = task_id.clone();
    let resumed = tokio::task::spawn_blocking(move || {
        crate::routes_hive::resolve_task_question(
            &state,
            &tid,
            QaSelector::Index(req.question_index),
            QaResolution::Answer {
                text: &answer,
                chosen: &[],
            },
            "muse-ai",
        )
        .map(|(_, resumed)| resumed)
        .map_err(|err| match err {
            AnswerQaError::TaskNotFound => StatusCode::NOT_FOUND,
            AnswerQaError::NoMatchingOpenQuestion => StatusCode::CONFLICT,
            AnswerQaError::Storage(_) => StatusCode::INTERNAL_SERVER_ERROR,
        })
    })
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)??;

    Ok((
        [(header::CACHE_CONTROL, "no-store")],
        Json(json!({
            "ok": true,
            "taskId": task_id,
            "resumed": resumed,
        })),
    ))
}

async fn get_ask_me_feed_settings(State(state): State<AppState>) -> Json<Value> {
    let cfg = read_feed_config(&state);
    let origin = std::env::var("MD_TRUSTED_ORIGIN")
        .ok()
        .map(|s| s.trim().trim_end_matches('/').to_string())
        .filter(|s| !s.is_empty());
    Json(json!({
        "ok": true,
        "enabled": cfg.enabled,
        "allowAnswers": cfg.allow_answers,
        "hasToken": !cfg.token.is_empty(),
        "feedPath": "/api/v1/ask-me/feed",
        "answerPath": "/api/v1/ask-me/feed/answer",
        "origin": origin,
    }))
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct SaveAskMeFeedReq {
    enabled: bool,
    #[serde(default)]
    allow_answers: Option<bool>,
    #[serde(default)]
    regenerate: bool,
}

async fn save_ask_me_feed_settings(
    State(state): State<AppState>,
    Json(req): Json<SaveAskMeFeedReq>,
) -> Json<Value> {
    let prev = read_feed_config(&state);
    let allow_answers = req.allow_answers.unwrap_or(prev.allow_answers);
    let generated = req.regenerate || (req.enabled && prev.token.is_empty());
    let token = if generated { new_feed_token() } else { prev.token };
    match state.config.lock().update(json!({
        "askMeFeed": {
            "enabled": req.enabled,
            "allowAnswers": allow_answers,
            "token": token,
        }
    })) {
        Ok(_) => Json(json!({
            "ok": true,
            "enabled": req.enabled,
            "allowAnswers": allow_answers,
            "hasToken": !token.is_empty(),
            "feedPath": "/api/v1/ask-me/feed",
            "answerPath": "/api/v1/ask-me/feed/answer",
            "token": if generated { Value::String(token) } else { Value::Null },
        })),
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/diagnostics/blockers", get(get_blockers))
        .route("/api/v1/ask-me/feed", get(get_ask_me_feed_public))
        .route("/api/v1/ask-me/feed/answer", post(post_ask_me_feed_answer))
        .route(
            "/api/v1/diagnostics/ask-me-feed",
            get(get_ask_me_feed_settings).post(save_ask_me_feed_settings),
        )
        .route(
            "/api/v1/diagnostics/ask-me-webhook",
            get(get_ask_me_webhook).post(save_ask_me_webhook),
        )
        .route("/api/v1/diagnostics/ask-me-webhook/test", post(test_ask_me_webhook))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_open_questions_block_and_name_their_task() {
        let tasks = vec![json!({
            "id": "t1", "title": "Ship", "assignee": "dev",
            "humanQA": [ { "q": "Which logo?", "from": "pam" }, { "q": "old", "a": "done" } ]
        })];
        let b = from_questions(&tasks);
        assert_eq!(b.len(), 1);
        assert_eq!(b[0].id, "qa:t1:0");
        assert_eq!(b[0].agent_id.as_deref(), Some("pam"));
        assert_eq!(b[0].resolve["taskId"], "t1");
    }

    #[test]
    fn provider_sign_in_blocker_surfaces_and_payload_is_minimal() {
        let st = md_hive::supervisor::AgentRuntimeState {
            agent_id: "pam".into(),
            fsm: AgentFsmState::WaitingHuman,
            provider: Some("antigravity".into()),
            last_hook_at_ms: 0,
            last_hook_event: None,
            active_tool: None,
            quota_reason: None,
            quota_reset_at: None,
            breaker_reason: None,
            crash_reason: None,
            sign_in_reason: Some("Antigravity session expired. Sign in to continue.".into()),
            updated_at_ms: 42,
        };
        let list = from_agents(&[st]);
        assert_eq!(list.len(), 1);
        assert_eq!(list[0].kind, "provider-sign-in");
        assert_eq!(list[0].resolve["type"], "sign-in");
        let payload = ask_me_payload(&list[0], Some("https://office.example.com"), 99);
        assert_eq!(payload["event"], "ask_me");
        assert_eq!(payload["kind"], "provider-sign-in");
        assert_eq!(payload["openUrl"], "https://office.example.com");
        assert!(payload.get("secret").is_none());
    }

    #[test]
    fn webhook_url_rejects_non_http_schemes() {
        assert!(validate_webhook_url("https://muse.example/hook").is_ok());
        assert!(validate_webhook_url("http://127.0.0.1:9999/hook").is_ok());
        assert!(validate_webhook_url("http://169.254.169.254/latest/meta-data/").is_err());
        assert!(validate_webhook_url("http://metadata.google.internal/").is_err());
        assert!(validate_webhook_url("file:///etc/passwd").is_err());
        assert!(validate_webhook_url("javascript:alert(1)").is_err());
    }

    #[tokio::test]
    async fn muse_ai_answer_endpoint_enforces_gates_and_wakes_blocked_task_once() {
        use axum::body::Body;
        use axum::http::Request;
        use tower::ServiceExt;

        let root = std::env::temp_dir().join(format!("md-muse-answer-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let state = AppState::test_in(&root);
        state
            .config
            .lock()
            .update(json!({ "harnessHome": root }))
            .unwrap();
        state.sync_hive_home();
        state
            .hive
            .lock()
            .add_task(json!({
                "id": "MD-7",
                "status": "blocked",
                "assignee": "coder",
                "humanQA": [{ "q": "Ship dark mode?", "from": "coder" }]
            }))
            .unwrap();

        let app = router().with_state(state.clone());
        let mk_req = |token: &str| {
            Request::builder()
                .method("POST")
                .uri("/api/v1/ask-me/feed/answer")
                .header("content-type", "application/json")
                .header("authorization", format!("Bearer {token}"))
                .body(Body::from(r#"{"taskId":"MD-7","answer":"Yes, ship it"}"#))
                .unwrap()
        };

        // 1. Feed disabled -> 404
        assert_eq!(app.clone().oneshot(mk_req("tok-1")).await.unwrap().status(), StatusCode::NOT_FOUND);

        // 2. Feed enabled, allowAnswers false -> 403
        state
            .config
            .lock()
            .update(json!({ "askMeFeed": { "enabled": true, "allowAnswers": false, "token": "secret-tok" } }))
            .unwrap();
        assert_eq!(app.clone().oneshot(mk_req("secret-tok")).await.unwrap().status(), StatusCode::FORBIDDEN);

        // 3. allowAnswers true, bad token -> 401
        state
            .config
            .lock()
            .update(json!({ "askMeFeed": { "enabled": true, "allowAnswers": true, "token": "secret-tok" } }))
            .unwrap();
        assert_eq!(app.clone().oneshot(mk_req("wrong-tok")).await.unwrap().status(), StatusCode::UNAUTHORIZED);

        // 4. Valid answer -> 200, task unblocked to todo, agent wake queued
        let ok_res = app.clone().oneshot(mk_req("secret-tok")).await.unwrap();
        assert_eq!(ok_res.status(), StatusCode::OK);
        let task = &state.hive.lock().tasks()["tasks"][0];
        assert_eq!(task["status"], "todo");
        assert_eq!(task["humanQA"][0]["a"], "Yes, ship it");
        assert_eq!(task["humanQA"][0]["answeredBy"], "muse-ai");
        assert!(
            !state.db.lock().list_outbound(Some("coder"), false).unwrap().is_empty(),
            "answering via Muse AI must enqueue a wake item for the waiting agent"
        );

        // 5. Replaying answer on already-answered question -> 409 Conflict
        assert_eq!(app.oneshot(mk_req("secret-tok")).await.unwrap().status(), StatusCode::CONFLICT);
        let _ = std::fs::remove_dir_all(&root);
    }

    #[test]
    fn done_or_cancelled_tasks_do_not_surface_open_human_qa_blockers() {
        let tasks = vec![
            json!({
                "id": "HAR-1",
                "title": "Brand kit",
                "status": "done",
                "assignee": "god",
                "humanQA": [{ "from": "god", "q": "Drop brand kit?" }]
            }),
            json!({
                "id": "HAR-2",
                "title": "Cancelled item",
                "status": "cancelled",
                "assignee": "god",
                "humanQA": [{ "from": "god", "q": "Still needed?" }]
            }),
            json!({
                "id": "HAR-3",
                "title": "Active question",
                "status": "blocked",
                "assignee": "phyllis",
                "humanQA": [{ "from": "phyllis", "q": "Which colour?" }]
            }),
        ];
        let blockers = from_questions(&tasks);
        assert_eq!(blockers.len(), 1);
        assert_eq!(blockers[0].id, "qa:HAR-3:0");
        assert_eq!(blockers[0].task_id.as_deref(), Some("HAR-3"));
    }

    #[test]
    fn inactive_preserved_temp_does_not_emit_ghost_quota_blocker() {
        let (tmp, _home, state) =
            crate::routes_hive::tests::hive_test_state("inactive-temp-quota-blocker");
        state.hive.lock().ensure_hive().unwrap();
        let mut entry = serde_json::Map::new();
        entry.insert("id".into(), json!("worker-stale-research"));
        entry.insert("name".into(), json!("Stale research temp"));
        entry.insert("isTemp".into(), json!(true));
        entry.insert("status".into(), json!("idle"));
        state
            .hive
            .lock()
            .register_worker("worker-stale-research", entry)
            .unwrap();
        // Mark worker-stale-research as QuotaPaused in supervisor, with NO live PTY and NO state.workers entry.
        state.supervisor.lock().note_quota_exhausted(
            "worker-stale-research",
            "Free usage limit reached",
            None,
            now_ms(),
        );
        let (blockers, _) = collect(&state);
        assert!(
            !blockers
                .iter()
                .any(|b| b.id == "quota:worker-stale-research"),
            "inactive/preserved temp without a live PTY or worker record must not emit a ghost quota blocker"
        );
        // Once registered as a live worker, the quota blocker SHOULD surface.
        state.workers.lock().push(crate::state::WorkerRecord {
            worker_id: "worker-stale-research".into(),
            req_id: "req-1".into(),
            pty_id: "pty-worker-stale-research".into(),
            name: "Stale research temp".into(),
            job: "temp".into(),
            cwd: tmp.to_string_lossy().into_owned(),
            base_branch: "main".into(),
            provider: "opencode".into(),
            model: None,
            command: "opencode --auto".into(),
            started_at: now_ms(),
            token_cap: None,
            has_slack: false,
            releasing: false,
            worktree: None,
            effort: None,
            requested_by: "god".into(),
            clone_of: None,
            template_applied: false,
            peak_tokens: 0,
            shortcut_id: None,
            max_tool_calls: None,
            tool_calls_used: 0,
        });
        let (blockers_live, _) = collect(&state);
        assert!(
            blockers_live
                .iter()
                .any(|b| b.id == "quota:worker-stale-research"),
            "active temp with QuotaPaused must surface its quota blocker"
        );
        let _ = std::fs::remove_dir_all(&tmp);
    }
}
