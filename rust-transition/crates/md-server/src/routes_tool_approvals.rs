//! Operator decisions for a single tool invocation held by the OpenCode hook.

use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, State},
    http::{HeaderMap, StatusCode, header},
    routing::{get, post},
};
use md_core::repo_fs::is_safe_id;
use md_hive::control::ApprovalDecision;
use serde::Deserialize;
use serde_json::{Value, json};
use uuid::Uuid;

fn now() -> u64 {
    chrono::Utc::now().timestamp_millis().max(0) as u64
}

pub fn hold_if_asked(state: &AppState, agent: &str, payload: &Value, reply: &mut Value) {
    if reply.get("continue").and_then(Value::as_bool) == Some(false)
        || reply["hookSpecificOutput"]["permissionDecision"] == "deny"
    {
        return;
    }
    let Some(tool) = payload["tool_name"].as_str() else {
        return;
    };
    if !state.control.lock().asks_for_tool(agent, tool) {
        return;
    }
    // Older plugins ignore the handoff. The OpenCode bridge declares this
    // contract on the same request as the exact tool invocation it is holding.
    if payload["tool_approval_version"].as_u64() != Some(1) {
        *reply = denial("Restart this OpenCode agent to enable tool approvals.");
        return;
    }
    let details = json!({
        "workingDirectory": payload["tool_cwd"],
        "arguments": payload["tool_input"],
    });
    let Ok(detail) = serde_json::to_string_pretty(&details) else {
        *reply = denial("The tool arguments could not be shown for approval.");
        return;
    };
    if detail.len() > 16 * 1024 {
        *reply =
            denial("The tool arguments are too large for approval. Retry with a smaller call.");
        return;
    }
    let detail = state.secrets.lock().redact_text(&detail);
    let approval = {
        let mut control = state.control.lock();
        if control.should_halt(agent) || control.tool_decision(agent, tool).deny {
            *reply = denial("The tool is blocked by the office.");
            return;
        }
        if !control.asks_for_tool(agent, tool) {
            return;
        }
        control.hold_tool(agent, tool, detail, now())
    };
    let Some(approval) = approval else {
        *reply = denial("This agent has too many waiting tool approvals.");
        return;
    };
    reply["officeToolApproval"] = json!({
        "id": approval.id,
        "expiresAt": approval.expires_at,
        "path": format!("/hook/{agent}/tool-approvals/{}", approval.id),
    });
    state.emit(
        "control:toolApprovalPending",
        json!({ "agentId": agent, "tool": tool }),
    );
    crate::blockers::dispatch_ask_me_webhook(state);
}

fn denial(reason: &str) -> Value {
    json!({
        "hookSpecificOutput": {
            "hookEventName": "PreToolUse",
            "permissionDecision": "deny",
            "permissionDecisionReason": reason
        }
    })
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct ToolMode {
    agent_id: String,
    tool: String,
    mode: String,
}

async fn tool_mode(State(state): State<AppState>, Json(input): Json<ToolMode>) -> Json<Value> {
    if !is_safe_id(&input.agent_id)
        || !matches!(input.tool.as_str(), "shell" | "file-edits" | "mcp")
        || !matches!(input.mode.as_str(), "allow" | "ask" | "block")
    {
        return Json(json!({ "ok": false, "error": "Invalid agent or tool setting." }));
    }
    let mut control = state.control.lock();
    if !control.tool_mode(&input.agent_id, &input.tool, &input.mode) {
        return Json(
            json!({ "ok": false, "error": "Restart this OpenCode agent to connect its tool controls." }),
        );
    }
    Json(json!({ "ok": true, "snapshot": control.snapshot(&input.agent_id) }))
}

#[derive(Deserialize)]
struct Decision {
    decision: ApprovalDecision,
}

async fn decide(
    State(state): State<AppState>,
    Path((agent, id)): Path<(String, Uuid)>,
    Json(input): Json<Decision>,
) -> Json<Value> {
    let mut control = state.control.lock();
    match control.decide_tool(&agent, id, input.decision, now()) {
        Ok(()) => Json(json!({ "ok": true, "snapshot": control.snapshot(&agent) })),
        Err(error) => {
            Json(json!({ "ok": false, "error": error, "snapshot": control.snapshot(&agent) }))
        }
    }
}

async fn poll(
    State(state): State<AppState>,
    Path((agent, id)): Path<(String, Uuid)>,
    headers: HeaderMap,
) -> Result<([(header::HeaderName, &'static str); 1], Json<Value>), StatusCode> {
    if !state.hooks.authorizes_agent(
        headers
            .get(header::AUTHORIZATION)
            .and_then(|v| v.to_str().ok()),
        &agent, None,
    ) {
        return Err(StatusCode::UNAUTHORIZED);
    }
    let status = state.control.lock().poll_tool(&agent, id, now());
    Ok((
        [(header::CACHE_CONTROL, "no-store")],
        Json(json!({ "state": status })),
    ))
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/control/tool-mode", post(tool_mode))
        .route("/api/v1/control/{agent}/approvals/{id}", post(decide))
        .route("/hook/{agent}/tool-approvals/{id}", get(poll))
}
