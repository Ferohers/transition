//! Hook request processor mirroring `HookServer.handle` (`src/main/hookSink.ts`).

use crate::breaker::{BreakerState, CircuitBreaker};
use crate::control::ControlRegistry;
use crate::hook_proof::HookProofRecord;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::HashMap;
use parking_lot::Mutex;
use std::sync::Arc;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ContextSnapshot {
    pub agent_id: String,
    pub tokens: u64,
    pub limit: u64,
    pub ts: u64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct HookSideEffects {
    pub events: Vec<(String, Value)>,
}

pub type DeliveredGoalMap = HashMap<String, (Option<String>, Option<String>)>;

#[derive(Clone)]
pub struct HookEngine {
    pub proof: Arc<Mutex<HookProofRecord>>,
    pub control: Arc<Mutex<ControlRegistry>>,
    pub breaker: Arc<Mutex<CircuitBreaker>>,
    pub context_by_id: Arc<Mutex<HashMap<String, ContextSnapshot>>>,
    pub model_by_id: Arc<Mutex<HashMap<String, String>>>,
    pub session_by_id: Arc<Mutex<HashMap<String, String>>>,
    pub transcript_paths: Arc<Mutex<HashMap<String, String>>>,
    pub last_active_ts_by_id: Arc<Mutex<HashMap<String, u64>>>,
    /// Maps `agent_id -> (session_id, last_delivered_standing_goal)` for SessionStart/UserPromptSubmit dedup.
    pub delivered_goal_by_agent: Arc<Mutex<DeliveredGoalMap>>,
    pub http_token: String,
    agent_tokens: Arc<Mutex<HashMap<String, AgentHookCredential>>>,
}

struct AgentHookCredential {
    token: String,
    project: Option<std::path::PathBuf>,
    memory_project: Option<std::path::PathBuf>,
}

pub fn normalize_hook_event(raw: &str) -> &str {
    match raw {
        "BeforeAgent" | "user_prompt_submit" => "UserPromptSubmit",
        "BeforeTool" | "pre_tool_use" => "PreToolUse",
        "AfterTool" | "post_tool_use" | "PostInvocation" => "PostToolUse",
        "post_tool_use_failure" => "PostToolUseFailure",
        "permission_denied" => "PermissionDenied",
        "AfterAgent" | "stop" => "Stop",
        "stop_failure" => "StopFailure",
        "session_start" | "sessionStart" => "SessionStart",
        "session_end" | "sessionEnd" => "SessionEnd",
        "notification" => "Notification",
        "subagent_start" => "SubagentStart",
        "subagent_stop" => "SubagentStop",
        "PreCompress" | "pre_compact" => "PreCompact",
        "post_compact" => "PostCompact",
        "PreInvocation" => "UserPromptSubmit",
        other => other,
    }
}

impl HookEngine {
    pub fn new(
        control: Arc<Mutex<ControlRegistry>>,
        breaker: Arc<Mutex<CircuitBreaker>>,
        http_token: String,
    ) -> Self {
        Self {
            proof: Arc::new(Mutex::new(HookProofRecord::new())),
            control,
            breaker,
            context_by_id: Arc::new(Mutex::new(HashMap::new())),
            model_by_id: Arc::new(Mutex::new(HashMap::new())),
            session_by_id: Arc::new(Mutex::new(HashMap::new())),
            transcript_paths: Arc::new(Mutex::new(HashMap::new())),
            last_active_ts_by_id: Arc::new(Mutex::new(HashMap::new())),
            delivered_goal_by_agent: Arc::new(Mutex::new(HashMap::new())),
            http_token,
            agent_tokens: Arc::default(),
        }
    }

    pub fn clear_all(&self) {
        *self.proof.lock() = HookProofRecord::new();
        self.agent_tokens.lock().clear();
        self.context_by_id.lock().clear();
        self.model_by_id.lock().clear();
        self.session_by_id.lock().clear();
        self.transcript_paths.lock().clear();
        self.last_active_ts_by_id.lock().clear();
        self.delivered_goal_by_agent.lock().clear();
    }

    pub fn forget_agent(&self, agent_id: &str) {
        self.reset_agent_session(agent_id);
        self.control.lock().forget(agent_id);
        self.breaker.lock().forget(agent_id);
    }

    pub fn reset_agent_session(&self, agent_id: &str) {
        self.agent_tokens.lock().remove(agent_id);
        self.proof.lock().forget(agent_id);
        self.context_by_id.lock().remove(agent_id);
        self.model_by_id.lock().remove(agent_id);
        self.session_by_id.lock().remove(agent_id);
        self.transcript_paths.lock().remove(agent_id);
        self.last_active_ts_by_id.lock().remove(agent_id);
        self.delivered_goal_by_agent.lock().remove(agent_id);
    }

    pub fn issue_agent_token(&self, agent: &str, project: Option<std::path::PathBuf>) -> String {
        let token = uuid::Uuid::new_v4().to_string();
        self.agent_tokens.lock().insert(agent.to_owned(), AgentHookCredential {
            token: token.clone(), memory_project: project.clone(), project,
        });
        token
    }

    pub fn agent_project(&self, agent: &str) -> Option<std::path::PathBuf> {
        self.agent_tokens.lock().get(agent).and_then(|credential| credential.project.clone())
    }

    /// An Office-created temporary checkout keeps its original project's
    /// recall scope, while file writes remain confined to the checkout.
    pub fn bind_memory_project(&self, agent: &str, token: &str, source: &std::path::Path) {
        if let Some(credential) = self.agent_tokens.lock().get_mut(agent)
            && credential.token == token && credential.project.is_some()
        {
            credential.memory_project = Some(source.to_owned());
        }
    }

    pub fn memory_project(&self, agent: &str) -> Option<std::path::PathBuf> {
        self.agent_tokens.lock().get(agent).and_then(|credential| credential.memory_project.clone())
    }

    /// Trusted server calls may relay events. A launched provider may only
    /// publish events and poll approvals for its own agent.
    pub fn authorizes_agent(&self, header: Option<&str>, agent: &str, reported: Option<&str>) -> bool {
        if self.token_valid(header) {
            return true;
        }
        let Some(token) = header.and_then(|h| h.strip_prefix("Bearer ")) else {
            return false;
        };
        reported.is_none_or(|id| id.is_empty() || id == agent)
            && self.agent_tokens.lock().get(agent)
                .is_some_and(|expected| constant_time_eq(token.as_bytes(), expected.token.as_bytes()))
    }

    pub fn token_valid(&self, auth_header: Option<&str>) -> bool {
        let Some(header) = auth_header else {
            return false;
        };
        let expected = format!("Bearer {}", self.http_token);
        constant_time_eq(header.as_bytes(), expected.as_bytes())
    }

    pub fn handle_hook(
        &self,
        url_agent_id: &str,
        payload: &Value,
        standing_goal: Option<&str>,
        response_style: Option<&str>,
        session_identity: Option<&str>,
        roster_context: Option<&str>,
    ) -> (Value, HookSideEffects) {
        let mut side = HookSideEffects { events: Vec::new() };
        let agent_id = payload
            .get("agent_id")
            .and_then(|v| v.as_str())
            .filter(|s| !s.is_empty())
            .unwrap_or(url_agent_id);
        let event = normalize_hook_event(
            payload
                .get("hook_event_name")
                .and_then(|v| v.as_str())
                .unwrap_or("Unknown"),
        );
        if event == "ToolControlsReady" {
            let mut control = self.control.lock();
            control.enable_tool_controls(agent_id);
            if payload["tool_approval_version"].as_u64() == Some(1) {
                control.enable_tool_approvals(agent_id);
            }
            return (serde_json::json!({}), side);
        }
        let prompt = payload.get("prompt").and_then(|v| v.as_str());
        let source = payload.get("source").and_then(|v| v.as_str());
        let notification_type = payload.get("notification_type").and_then(|v| v.as_str());
        let message = payload.get("message").and_then(|v| v.as_str());
        let tool_name = payload.get("tool_name").and_then(|v| v.as_str());
        let tool_input = payload.get("tool_input");
        let now = now_ms();

        {
            let mut proof = self.proof.lock();
            proof.note(Some(agent_id), event, prompt, message, tool_name, now);
            let compact_unavailable = event == "PostCompact"
                && (source == Some("compaction.unavailable")
                    || notification_type == Some("compaction.unavailable")
                    || payload.get("reason").and_then(|v| v.as_str())
                        == Some("compaction.unavailable"));
            if compact_unavailable {
                proof.note_compact_unavailable(agent_id, now);
            }
        }

        if event != "SessionEnd" {
            self.last_active_ts_by_id
                .lock()
                .insert(agent_id.to_string(), now);
        }

        if let Some(tp) = payload.get("transcript_path").and_then(|v| v.as_str())
            && !tp.is_empty()
        {
            self.transcript_paths
                .lock()
                .insert(agent_id.to_string(), tp.to_string());
        }
        if let Some(sid) = payload.get("session_id").and_then(|v| v.as_str())
            && !sid.is_empty()
        {
            self.session_by_id
                .lock()
                .insert(agent_id.to_string(), sid.to_string());
        }

        if let Some(model) = payload.get("model").and_then(|v| v.as_str())
            && !model.is_empty()
        {
            let mut models = self.model_by_id.lock();
            if models.get(agent_id).map(|m| m.as_str()) != Some(model) {
                models.insert(agent_id.to_string(), model.to_string());
                side.events.push((
                    "hive:modelUpdate".to_string(),
                    serde_json::json!({ "agentId": agent_id, "model": model }),
                ));
            }
        }

        if event == "Status" {
            if let Some(cw) = payload.get("context_window")
                && let (Some(tokens), Some(limit)) = (
                    cw.get("total_input_tokens").and_then(|v| v.as_u64()),
                    cw.get("context_window_size").and_then(|v| v.as_u64()),
                )
                && limit > 0
            {
                let snap = ContextSnapshot {
                    agent_id: agent_id.to_string(),
                    tokens,
                    limit,
                    ts: now,
                };
                self.context_by_id
                    .lock()
                    .insert(agent_id.to_string(), snap);
                side.events.push((
                    "hive:contextUpdate".to_string(),
                    serde_json::json!({ "agentId": agent_id, "tokens": tokens, "limit": limit }),
                ));
            }
            return (serde_json::json!({}), side);
        }

        let mut hook_ev = serde_json::json!({
            "agentId": agent_id,
            "event": event,
            "message": message,
            "tool": tool_name,
            "notificationType": notification_type,
            "source": source,
            "ts": now,
        });
        if event == "UserPromptSubmit"
            && let Some(p) = prompt
            && let Some(obj) = hook_ev.as_object_mut()
        {
            obj.insert(
                "promptTail".to_string(),
                Value::String(crate::hook_proof::prompt_tail(p)),
            );
        }
        side.events.push(("hive:hookEvent".to_string(), hook_ev));

        {
            let ctl = self.control.lock();
            if ctl.should_halt(agent_id) {
                return (
                    serde_json::json!({
                        "continue": false,
                        "stopReason": "Halted by the operator from the floor."
                    }),
                    side,
                );
            }
        }

        // Feed CircuitBreaker
        let breaker_update: Option<BreakerState> = {
            let mut br = self.breaker.lock();
            match event {
                "PostToolUse" => {
                    let cleared = br.clear_error_streak(agent_id, now);
                    br.record_tool_use(agent_id, tool_name, tool_input, now)
                        .or(cleared)
                }
                "Stop" => br.clear_error_streak(agent_id, now),
                "StopFailure" => br.record_error(agent_id, now),
                "UserPromptSubmit" => {
                    br.record_user_prompt(agent_id, now);
                    None
                }
                "PreCompact" => {
                    br.record_compact_start(agent_id, now);
                    None
                }
                "PostCompact" | "SessionStart" => {
                    br.record_compact_end(agent_id, now);
                    None
                }
                _ => None,
            }
        };
        if let Some(bs) = breaker_update
            && let Ok(val) = serde_json::to_value(bs)
        {
            side.events.push(("control:breakerState".to_string(), val));
        }

        if event == "PreToolUse" {
            let decision = {
                let ctl = self.control.lock();
                ctl.invocation_decision(agent_id, tool_name.unwrap_or(""), tool_input)
            };
            if decision.deny {
                let reason = decision
                    .reason
                    .unwrap_or_else(|| "Denied by operator.".to_string());
                if let Some((_, event)) = side.events.iter_mut().find(|(ch, _)| ch == "hive:hookEvent") {
                    event["blocked"] = serde_json::Value::Bool(true);
                }
                self.control.lock().record_tool_block(
                    agent_id, tool_name.unwrap_or("Unknown tool"), &reason, now,
                );
                if !(agent_id == "god" && tool_name.is_some_and(crate::control::is_mcp_tool)) {
                    side.events.push((
                        "control:approvalRequest".to_string(),
                        serde_json::json!({
                            "agentId": agent_id,
                            "tool": tool_name,
                            "reason": reason,
                        }),
                    ));
                }
                return (
                    serde_json::json!({
                        "hookSpecificOutput": {
                            "hookEventName": "PreToolUse",
                            "permissionDecision": "deny",
                            "permissionDecisionReason": reason
                        }
                    }),
                    side,
                );
            }
        }

        let steer = if matches!(event, "UserPromptSubmit" | "PostToolUse") {
            let mut ctl = self.control.lock();
            let s = ctl.take_steer(agent_id);
            if let Some(ref txt) = s {
                side.events.push((
                    "hive:steerLanded".to_string(),
                    serde_json::json!({
                        "agentId": agent_id,
                        "event": event,
                        "chars": txt.len(),
                        "tail": crate::hook_proof::prompt_tail(txt),
                    }),
                ));
            }
            s
        } else {
            None
        };

        let session_id_opt = payload
            .get("session_id")
            .and_then(|v| v.as_str())
            .filter(|s| !s.is_empty())
            .map(ToString::to_string)
            .or_else(|| self.session_by_id.lock().get(agent_id).cloned());
        let exact_goal = standing_goal
            .map(str::trim)
            .filter(|s| !s.is_empty());
        let raw_goal = exact_goal.map(|s| {
            s.strip_prefix("<goal>")
                .and_then(|inner| inner.strip_suffix("</goal>"))
                .map(str::trim)
                .unwrap_or(s)
                .to_string()
        });
        let dedup_goal: Option<String> = if matches!(event, "SessionStart" | "UserPromptSubmit") {
            let mut delivered = self.delivered_goal_by_agent.lock();
            let prev = delivered.get(agent_id).cloned();
            let new_session = prev
                .as_ref()
                .is_none_or(|(sid, _)| *sid != session_id_opt);
            let prev_goal = prev.as_ref().and_then(|(_, g)| g.as_deref());
            let changed = prev
                .as_ref()
                .is_some_and(|(sid, g)| *sid == session_id_opt && *g != raw_goal);
            if event == "SessionStart" || new_session || changed {
                delivered.insert(agent_id.to_string(), (session_id_opt, raw_goal.clone()));
                if let Some(raw) = exact_goal {
                    if raw.starts_with("<goal>") && raw.ends_with("</goal>") {
                        Some(raw.to_string())
                    } else {
                        Some(format!("<goal>\n{raw}\n</goal>"))
                    }
                } else if changed && prev_goal.is_some() {
                    Some("<goal>\n[Cleared by the operator. Stop following the previous standing goal.]\n</goal>".to_string())
                } else {
                    None
                }
            } else {
                None
            }
        } else {
            None
        };

        let mut parts: Vec<&str> = Vec::new();
        if matches!(event, "SessionStart" | "UserPromptSubmit") {
            if let Some(st) = response_style.filter(|s| !s.is_empty()) {
                parts.push(st);
            }
            if let Some(id_ctx) = session_identity.filter(|s| !s.is_empty()) {
                parts.push(id_ctx);
            }
            if let Some(rc) = roster_context.filter(|s| !s.is_empty()) {
                parts.push(rc);
            }
            if let Some(ref g) = dedup_goal
                && !g.is_empty()
            {
                parts.push(g.as_str());
            }
        }
        if let Some(ref s) = steer {
            parts.push(s.as_str());
        }

        if !parts.is_empty() {
            return (
                serde_json::json!({
                    "hookSpecificOutput": {
                        "hookEventName": event,
                        "additionalContext": parts.join("\n\n")
                    }
                }),
                side,
            );
        }

        (serde_json::json!({}), side)
    }
}

fn constant_time_eq(a: &[u8], b: &[u8]) -> bool {
    if a.len() != b.len() {
        return false;
    }
    let mut diff = 0u8;
    for (x, y) in a.iter().zip(b.iter()) {
        diff |= x ^ y;
    }
    diff == 0
}

use md_core::time::now_ms;

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn agent_hook_credentials_bind_both_identities_and_expire() {
        let engine = HookEngine::new(Arc::default(), Arc::default(), "server".into());
        let header = format!("Bearer {}", engine.issue_agent_token("qa", None));
        assert!(engine.authorizes_agent(Some(&header), "qa", Some("qa")));
        assert!(!engine.authorizes_agent(Some(&header), "qa", Some("god")));
        assert!(!engine.authorizes_agent(Some(&header), "god", None));
        let next = format!("Bearer {}", engine.issue_agent_token("qa", None));
        assert!(!engine.authorizes_agent(Some(&header), "qa", None));
        engine.forget_agent("qa");
        assert!(!engine.authorizes_agent(Some(&next), "qa", None));
    }

    #[test]
    fn pre_tool_use_denied_when_paused_and_steer_ordered_last() {
        let ctl = Arc::new(Mutex::new(ControlRegistry::new()));
        let br = Arc::new(Mutex::new(CircuitBreaker::new()));
        let eng = HookEngine::new(ctl.clone(), br, "secret-token".to_string());

        assert!(eng.token_valid(Some("Bearer secret-token")));
        assert!(!eng.token_valid(Some("Bearer wrong")));

        ctl.lock().pause("jim", true);
        let (reply, side) = eng.handle_hook(
            "jim",
            &serde_json::json!({ "hook_event_name": "PreToolUse", "tool_name": "Bash" }),
            None,
            None,
            None,
            None,
        );
        assert_eq!(
            reply["hookSpecificOutput"]["permissionDecision"],
            "deny"
        );
        assert!(side
            .events
            .iter()
            .any(|(ch, _)| ch == "control:approvalRequest"));
        let blocked = ctl.lock().snapshot("jim").last_tool_block.unwrap();
        assert_eq!(blocked.tool, "Bash");
        assert!(blocked.at > 0);

        ctl.lock().resume("jim");
        ctl.lock().steer("jim", "use cargo test");
        let (reply2, side2) = eng.handle_hook(
            "jim",
            &serde_json::json!({ "hook_event_name": "UserPromptSubmit", "prompt": "hello world" }),
            Some("<goal>ship</goal>"),
            Some("STYLE"),
            None,
            None,
        );
        let ctx = reply2["hookSpecificOutput"]["additionalContext"]
            .as_str()
            .unwrap();
        assert_eq!(ctx, "STYLE\n\n<goal>ship</goal>\n\nuse cargo test");
        assert!(side2.events.iter().any(|(ch, ev)| ch == "hive:hookEvent" && ev["promptTail"] == "helloworld"));
        assert!(side2.events.iter().any(|(ch, ev)| ch == "hive:steerLanded" && ev["tail"] == "usecargotest"));
    }

    #[test]
    fn delivered_goal_deduplicates_within_session_and_reports_clear() {
        let ctl = Arc::new(Mutex::new(ControlRegistry::new()));
        let br = Arc::new(Mutex::new(CircuitBreaker::new()));
        let eng = HookEngine::new(ctl, br, "tok".into());

        let (r1, _) = eng.handle_hook(
            "a1",
            &serde_json::json!({ "hook_event_name": "SessionStart", "session_id": "s1" }),
            Some("own docs"),
            None,
            None,
            None,
        );
        assert_eq!(r1["hookSpecificOutput"]["additionalContext"], "<goal>\nown docs\n</goal>");

        // Same session + same goal on UserPromptSubmit -> goal omitted
        let (r2, _) = eng.handle_hook(
            "a1",
            &serde_json::json!({ "hook_event_name": "UserPromptSubmit", "session_id": "s1" }),
            Some("own docs"),
            None,
            None,
            None,
        );
        assert!(r2.get("hookSpecificOutput").is_none());

        // Goal changed in same session -> re-injected
        let (r3, _) = eng.handle_hook(
            "a1",
            &serde_json::json!({ "hook_event_name": "UserPromptSubmit", "session_id": "s1" }),
            Some("own API"),
            None,
            None,
            None,
        );
        assert_eq!(r3["hookSpecificOutput"]["additionalContext"], "<goal>\nown API\n</goal>");

        // Goal cleared in same session -> cleared notice emitted once
        let (r4, _) = eng.handle_hook(
            "a1",
            &serde_json::json!({ "hook_event_name": "UserPromptSubmit", "session_id": "s1" }),
            None,
            None,
            None,
            None,
        );
        assert!(
            r4["hookSpecificOutput"]["additionalContext"]
                .as_str()
                .unwrap()
                .contains("[Cleared by the operator.")
        );

        let (r5, _) = eng.handle_hook(
            "a1",
            &serde_json::json!({ "hook_event_name": "UserPromptSubmit", "session_id": "s1" }),
            None,
            None,
            None,
            None,
        );
        assert!(r5.get("hookSpecificOutput").is_none());
    }

    #[test]
    fn post_compact_unavailable_records_backoff_without_tripping_breaker() {
        let ctl = Arc::new(Mutex::new(ControlRegistry::new()));
        let br = Arc::new(Mutex::new(CircuitBreaker::new()));
        let eng = HookEngine::new(ctl, br.clone(), "tok".into());

        eng.handle_hook(
            "dwight",
            &serde_json::json!({ "hook_event_name": "PostCompact", "reason": "compaction.unavailable" }),
            None,
            None,
            None,
            None,
        );
        assert!(eng.proof.lock().compact_unavailable_at("dwight") > 0);
        assert_eq!(
            br.lock().state_for("dwight").level,
            crate::breaker::BreakerLevel::Healthy
        );
    }

    #[test]
    fn stop_and_post_tool_use_recover_error_storm_breaker() {
        let ctl = Arc::new(Mutex::new(ControlRegistry::new()));
        let br = Arc::new(Mutex::new(CircuitBreaker::new()));
        let cfg: md_core::config::HarnessConfig = serde_json::from_value(serde_json::json!({
            "circuitBreaker": { "enabled": true, "errorStormLimit": 2 }
        }))
        .unwrap();
        br.lock().configure_from_harness(&cfg);
        let eng = HookEngine::new(ctl, br.clone(), "tok".into());

        for _ in 0..2 {
            eng.handle_hook(
                "dwight",
                &serde_json::json!({ "hook_event_name": "StopFailure" }),
                None,
                None,
                None,
                None,
            );
        }
        assert_eq!(
            br.lock().state_for("dwight").level,
            crate::breaker::BreakerLevel::Steering
        );

        let (_, side) = eng.handle_hook(
            "dwight",
            &serde_json::json!({ "hook_event_name": "Stop" }),
            None,
            None,
            None,
            None,
        );
        assert_eq!(
            br.lock().state_for("dwight").level,
            crate::breaker::BreakerLevel::Healthy
        );
        assert!(
            side.events
                .iter()
                .any(|(ch, v)| ch == "control:breakerState" && v["level"] == "healthy")
        );

        // Also recovers via PostToolUse after another error storm.
        for _ in 0..2 {
            eng.handle_hook(
                "dwight",
                &serde_json::json!({ "hook_event_name": "StopFailure" }),
                None,
                None,
                None,
                None,
            );
        }
        assert_eq!(
            br.lock().state_for("dwight").level,
            crate::breaker::BreakerLevel::Steering
        );
        let (_, side2) = eng.handle_hook(
            "dwight",
            &serde_json::json!({ "hook_event_name": "PostToolUse", "tool_name": "Read" }),
            None,
            None,
            None,
            None,
        );
        assert_eq!(
            br.lock().state_for("dwight").level,
            crate::breaker::BreakerLevel::Healthy
        );
        assert!(
            side2
                .events
                .iter()
                .any(|(ch, v)| ch == "control:breakerState" && v["level"] == "healthy")
        );
    }
}
