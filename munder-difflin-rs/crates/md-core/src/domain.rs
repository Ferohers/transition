//! Canonical shared domain types for providers, supervisor FSM, tasks, and Advance Tab diagnostics.

use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fmt;

/// Canonical identifier for supported agent CLI engines.
/// Never falls back silently to any specific provider on parse failure.
#[derive(Debug, Clone, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum ProviderKind {
    OpenCode,
    Codex,
    Antigravity,
    Claude,
    Gemini,
    Qwen,
    Grok,
    Kimi,
    Pi,
}

impl ProviderKind {
    /// Parses a provider slug explicitly without defaulting to any fallback provider.
    pub fn parse(raw: &str) -> Option<Self> {
        match raw.trim().to_ascii_lowercase().as_str() {
            "opencode" => Some(Self::OpenCode),
            "codex" => Some(Self::Codex),
            "antigravity" | "agy" => Some(Self::Antigravity),
            "claude" => Some(Self::Claude),
            "gemini" => Some(Self::Gemini),
            "qwen" => Some(Self::Qwen),
            "grok" => Some(Self::Grok),
            "kimi" => Some(Self::Kimi),
            "pi" => Some(Self::Pi),
            _ => None,
        }
    }

    pub fn as_str(&self) -> &'static str {
        match self {
            Self::OpenCode => "opencode",
            Self::Codex => "codex",
            Self::Antigravity => "antigravity",
            Self::Claude => "claude",
            Self::Gemini => "gemini",
            Self::Qwen => "qwen",
            Self::Grok => "grok",
            Self::Kimi => "kimi",
            Self::Pi => "pi",
        }
    }
}

impl fmt::Display for ProviderKind {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

/// Canonical Kanban/DAG status values in `hive/tasks.json`.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum TaskStatus {
    Todo,
    Doing,
    Done,
    Blocked,
}

/// Deterministic supervisor lifecycle state for a managed agent.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum AgentFsmState {
    Booting,
    Ready,
    Working,
    WaitingHuman,
    WaitingMcp,
    QuotaPaused,
    BreakerHalted,
    Compacting,
    Sleeping,
    Crashed,
    Archived,
}

/// Traffic-light health state displayed by the Advance Tab node graph.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum FlowHealthLevel {
    Green,
    Yellow,
    Red,
}

/// Snapshot of a single subsystem node in `/api/v1/diagnostics/flow`.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct FlowNodeHealth {
    pub id: String,
    pub label: String,
    pub level: FlowHealthLevel,
    pub reason: String,
    pub updated_at_ms: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub metrics: Option<Value>,
}

/// Execution state for one hop along an end-to-end request/job trace.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum FlowHopStatus {
    Ok,
    Running,
    Waiting,
    Blocked,
    Failed,
}

/// One measured step in a request flow trace (Composer -> Preflight -> Runner -> MCP -> Outbox).
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct FlowHop {
    pub stage: String,
    pub status: FlowHopStatus,
    pub started_at_ms: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub duration_ms: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub detail: Option<String>,
}

/// Trace record for one user prompt or delegated temp job.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct FlowTrace {
    pub trace_id: String,
    pub subject: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub agent_id: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub task_id: Option<String>,
    pub hops: Vec<FlowHop>,
    pub created_at_ms: u64,
    pub updated_at_ms: u64,
}

/// Standard HTTP JSON error envelope matching existing server routes.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct ApiErrorBody {
    pub ok: bool,
    pub code: String,
    pub error: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub detail: Option<String>,
}

impl ApiErrorBody {
    pub fn new(code: impl Into<String>, error: impl Into<String>) -> Self {
        Self {
            ok: false,
            code: code.into(),
            error: error.into(),
            detail: None,
        }
    }

    pub fn with_detail(mut self, detail: impl Into<String>) -> Self {
        self.detail = Some(detail.into());
        self
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn provider_kind_parse_is_explicit_with_no_silent_fallback() {
        assert_eq!(ProviderKind::parse("opencode"), Some(ProviderKind::OpenCode));
        assert_eq!(ProviderKind::parse("codex"), Some(ProviderKind::Codex));
        assert_eq!(ProviderKind::parse("agy"), Some(ProviderKind::Antigravity));
        assert_eq!(ProviderKind::parse("antigravity"), Some(ProviderKind::Antigravity));
        assert_eq!(ProviderKind::parse("claude"), Some(ProviderKind::Claude));
        assert_eq!(ProviderKind::parse(""), None);
        assert_eq!(ProviderKind::parse("unknown-engine"), None);
    }

    #[test]
    fn flow_health_and_error_serialize_camel_case() {
        let node = FlowNodeHealth {
            id: "mcp".to_string(),
            label: "MCP & Broker".to_string(),
            level: FlowHealthLevel::Red,
            reason: "Canva MCP not configured".to_string(),
            updated_at_ms: 1_700_000_000_000,
            metrics: None,
        };
        let v = serde_json::to_value(&node).unwrap();
        assert_eq!(v["level"], "red");
        assert_eq!(v["updatedAtMs"], 1_700_000_000_000u64);

        let err = ApiErrorBody::new("missing_mcp", "Canva unavailable");
        let ev = serde_json::to_value(&err).unwrap();
        assert_eq!(ev["ok"], false);
        assert_eq!(ev["code"], "missing_mcp");
    }
}
