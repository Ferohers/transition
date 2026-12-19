//! Non-interactive structured CLI runner specs & NDJSON stream event parsers
//! for the pinned Office providers.

use md_core::domain::ProviderKind;
use serde::{Deserialize, Serialize};
use serde_json::Value;

/// Command specification for executing a single headless worker turn without TUI scraping.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StructuredRunSpec {
    pub provider: String,
    pub binary: String,
    pub args: Vec<String>,
    pub prompt_on_stdin: bool,
}

impl StructuredRunSpec {
    /// Add the brief after the Office has prepared launch flags and capability paths.
    pub fn attach_prompt(&self, args: &mut Vec<String>, prompt: String) -> Option<String> {
        if self.prompt_on_stdin {
            return Some(prompt);
        }
        if ProviderKind::parse(&self.provider) == Some(ProviderKind::Antigravity) {
            args.push(format!("--print={prompt}"));
        } else {
            args.push(prompt);
        }
        None
    }
}

pub fn structured_result_required(provider: &str) -> bool {
    ProviderKind::parse(provider) == Some(ProviderKind::Antigravity)
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "SCREAMING_SNAKE_CASE")]
pub enum AgyRunStatus {
    Success,
    Error,
    Canceled,
    Interrupted,
    Invalid,
    Waiting,
    Running,
    #[default]
    #[serde(other)]
    Unknown,
}

impl AgyRunStatus {
    pub fn failure_description(self) -> Option<&'static str> {
        match self {
            Self::Success => None,
            Self::Error => Some("Agy reported an error"),
            Self::Canceled => Some("Agy canceled the turn"),
            Self::Interrupted => Some("Agy interrupted the turn"),
            Self::Invalid => Some("Agy reported an invalid turn"),
            Self::Waiting => Some("Agy is waiting for input or approval"),
            Self::Running => Some("Agy exited before finishing the turn"),
            Self::Unknown => Some("Agy did not report a recognized result status"),
        }
    }
}

#[derive(Clone, Debug, Default, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct AgyRunUsage {
    pub input_tokens: Option<u64>,
    pub output_tokens: Option<u64>,
    pub thinking_tokens: Option<u64>,
    pub cache_read_tokens: Option<u64>,
    pub total_tokens: Option<u64>,
}

#[derive(Clone, Debug, Default, PartialEq, Serialize, Deserialize)]
#[serde(default)]
pub struct AgyRunResult {
    pub status: AgyRunStatus,
    pub conversation_id: Option<String>,
    pub duration_seconds: Option<f64>,
    pub num_turns: Option<u64>,
    pub usage: AgyRunUsage,
    #[serde(skip_serializing)]
    pub response: Option<String>,
    #[serde(skip_serializing)]
    pub error: Option<String>,
    #[serde(skip_serializing)]
    pub denied_actions: Value,
}

impl AgyRunResult {
    pub fn failure_reason(&self) -> Option<String> {
        if let Some(status) = self.status.failure_description() {
            let error = self.error.as_deref().and_then(|error| error.lines().next())
                .map(str::trim).filter(|error| !error.is_empty());
            return Some(match error {
                Some(error) => format!("{status}. {}", error.chars().take(280).collect::<String>()),
                None => format!("{status}."),
            });
        }
        self.has_denied_actions().then(|| {
            "Agy could not obtain tool approval in headless mode. Review the task's permissions before retrying.".to_owned()
        })
    }

    pub fn has_denied_actions(&self) -> bool {
        match &self.denied_actions {
            Value::Array(actions) => !actions.is_empty(),
            Value::Object(actions) => !actions.is_empty(),
            _ => false,
        }
    }
}

/// Normalized event decoded from stdout NDJSON (`opencode run --format json`,
/// `codex exec --json`, `agy -p --output-format stream-json`, `claude -p --output-format stream-json`).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub enum StructuredStreamEvent {
    SessionStarted {
        session_id: String,
    },
    TextDelta {
        text: String,
    },
    ToolCall {
        tool: String,
        #[serde(skip_serializing_if = "Option::is_none")]
        call_id: Option<String>,
    },
    ToolResult {
        tool: String,
        #[serde(skip_serializing_if = "Option::is_none")]
        call_id: Option<String>,
        is_error: bool,
    },
    TurnComplete {
        #[serde(skip_serializing_if = "Option::is_none")]
        session_id: Option<String>,
        #[serde(skip_serializing_if = "Option::is_none")]
        cost_usd: Option<f64>,
        #[serde(skip_serializing_if = "Option::is_none")]
        tokens: Option<u64>,
    },
    AgyResult {
        result: AgyRunResult,
    },
    Failure { message: String },
    QuotaError {
        message: String,
        #[serde(skip_serializing_if = "Option::is_none")]
        reset_at: Option<String>,
    },
    Unknown,
}

/// Builds exact verified non-interactive CLI invocation arguments for a provider.
///
/// OpenCode and Agy flags verified against local `opencode 2.4.3` and `agy 1.5.22`:
/// - `opencode`: `opencode run --standalone --format json [-m <model>] [--auto] <prompt>`
/// - `codex`: `codex exec --json --sandbox workspace-write --dangerously-bypass-hook-trust [--skip-git-repo-check] [-m <model>] -` (prompt via stdin)
/// - `antigravity`/`agy`: `agy -p --output-format stream-json [--model <model>] [--dangerously-skip-permissions] <prompt>`
/// - `claude`: `claude -p --output-format stream-json --verbose [--model <model>] [--dangerously-skip-permissions] <prompt>`
pub fn build_structured_command(
    provider: &str,
    model: Option<&str>,
    auto_mode: bool,
    _in_git_repo: bool,
) -> Option<StructuredRunSpec> {
    let kind = ProviderKind::parse(provider)?;
    let model_clean = model.map(str::trim).filter(|s| !s.is_empty());

    match kind {
        ProviderKind::OpenCode => {
            let mut args = vec![
                "run".to_string(),
                "--standalone".to_string(),
                "--format".to_string(),
                "json".to_string(),
            ];
            if let Some(m) = model_clean {
                args.push("-m".to_string());
                args.push(m.to_string());
            }
            if auto_mode {
                args.push("--auto".to_string());
            }
            Some(StructuredRunSpec {
                provider: "opencode".to_string(),
                binary: "opencode".to_string(),
                args,
                prompt_on_stdin: false,
            })
        }
        ProviderKind::Antigravity => {
            let mut args = vec![
                "--output-format".to_string(),
                "stream-json".to_string(),
            ];
            if let Some(m) = model_clean
                .filter(|s| !s.starts_with("opencode/") && !s.starts_with("opencode-go/"))
            {
                args.push("--model".to_string());
                args.push(m.to_string());
            }
            if auto_mode {
                args.push("--dangerously-skip-permissions".to_string());
                args.push("--settings".to_string());
                args.push(r#"{"toolPermission":"always-proceed"}"#.to_string());
            }
            Some(StructuredRunSpec {
                provider: "antigravity".to_string(),
                binary: "agy".to_string(),
                args,
                prompt_on_stdin: false,
            })
        }
    }
}

/// Decodes a single stdout JSONL/NDJSON line from any structured runner into a `StructuredStreamEvent`.
pub fn parse_structured_event_line(provider: &str, line: &str) -> StructuredStreamEvent {
    let trimmed = line.trim();
    if trimmed.is_empty() || !trimmed.starts_with('{') {
        return StructuredStreamEvent::Unknown;
    }
    let Ok(v) = serde_json::from_str::<Value>(trimmed) else {
        return StructuredStreamEvent::Unknown;
    };

    let ev_type = v["type"].as_str().or_else(|| v["event"].as_str()).unwrap_or("");
    if ev_type == "error" || (ev_type.is_empty() && !v["error"].is_null()) {
        let error = &v["error"];
        let msg = [&error["data"]["message"], &error["message"], error, &v["message"]]
            .into_iter().find_map(Value::as_str).unwrap_or("provider error");
        let coded = [&error["code"], &error["type"], &error["data"]["code"], &v["code"]]
            .into_iter().filter_map(Value::as_str)
            .any(|s| matches!(s, "insufficient_quota" | "rate_limit" | "rate_limit_exceeded"));
        let lower = msg.to_ascii_lowercase();
        if coded || ["free usage limit reached", "rate limit", "rate_limit", "insufficient_quota",
            "quota exceeded", "exceeded your current quota", "quota reached", "quota exhausted",
            "out of free messages", "resource_exhausted",
            "insufficient balance", "credit balance", "too many requests"]
            .iter().any(|s| lower.contains(s))
        {
            return StructuredStreamEvent::QuotaError {
                message: msg.chars().take(2048).collect(),
                reset_at: None,
            };
        }
        return StructuredStreamEvent::Failure {
            message: msg.chars().take(2048).collect(),
        };
    }

    let norm = provider.trim().to_ascii_lowercase();

    match norm.as_str() {
        "opencode" => parse_opencode_json_event(ev_type, &v),
        "antigravity" | "agy" if v.get("event").is_some() => parse_agy_json_event(&v),
        _ => StructuredStreamEvent::Unknown,
    }
}

fn parse_opencode_json_event(ev_type: &str, v: &Value) -> StructuredStreamEvent {
    match ev_type {
        "step_start" => {
            if let Some(sid) = v.get("sessionID").and_then(Value::as_str) {
                StructuredStreamEvent::SessionStarted {
                    session_id: sid.to_string(),
                }
            } else {
                StructuredStreamEvent::Unknown
            }
        }
        "text" => {
            let text = v
                .get("part")
                .and_then(|p| p.get("text"))
                .and_then(Value::as_str)
                .unwrap_or("");
            StructuredStreamEvent::TextDelta {
                text: text.to_string(),
            }
        }
        "tool_use" | "tool_call" => {
            let tool = v
                .get("part")
                .and_then(|p| p.get("tool"))
                .or_else(|| v.get("tool"))
                .and_then(Value::as_str)
                .unwrap_or("tool")
                .to_string();
            let call_id = v
                .get("part")
                .and_then(|p| p.get("callID"))
                .and_then(Value::as_str)
                .map(ToString::to_string);
            StructuredStreamEvent::ToolCall { tool, call_id }
        }
        "step_finish" if matches!(v["part"]["reason"].as_str(), Some("tool-calls" | "tool_calls")) => {
            StructuredStreamEvent::Unknown
        }
        "step_finish" if matches!(v["part"]["reason"].as_str(), Some("length" | "error" | "content-filter")) => {
            StructuredStreamEvent::Failure { message: format!("OpenCode stopped: {}", v["part"]["reason"]) }
        }
        "step_finish" => {
            let sid = v
                .get("sessionID")
                .and_then(Value::as_str)
                .map(ToString::to_string);
            let cost_usd = v
                .get("part")
                .and_then(|p| p.get("cost"))
                .and_then(Value::as_f64);
            let tokens = v
                .get("part")
                .and_then(|p| p.get("tokens"))
                .and_then(|t| t.get("total"))
                .and_then(Value::as_u64);
            StructuredStreamEvent::TurnComplete {
                session_id: sid,
                cost_usd,
                tokens,
            }
        }
        _ => StructuredStreamEvent::Unknown,
    }
}

fn parse_agy_json_event(v: &Value) -> StructuredStreamEvent {
    let ev = v.get("event").and_then(Value::as_str).unwrap_or("");
    match ev {
        "init" => {
            if let Some(cid) = v.get("conversation_id").and_then(Value::as_str) {
                StructuredStreamEvent::SessionStarted {
                    session_id: cid.to_string(),
                }
            } else {
                StructuredStreamEvent::Unknown
            }
        }
        "step_update" => {
            let su = v.get("step_update");
            let step_type = su.and_then(|s| s.get("step_type")).and_then(Value::as_str);
            let state = su.and_then(|s| s.get("state")).and_then(Value::as_str);
            if step_type == Some("agent_response")
                && let Some(delta) = su.and_then(|s| s.get("text_delta")).and_then(Value::as_str)
            {
                return StructuredStreamEvent::TextDelta {
                    text: delta.to_string(),
                };
            }
            if step_type.is_some_and(|st| st.contains("tool")) {
                let tool = su
                    .and_then(|s| s.get("tool_name").or_else(|| s.get("name")))
                    .and_then(Value::as_str)
                    .unwrap_or("tool")
                    .to_string();
                let call_id = su
                    .and_then(|s| s.get("call_id").or_else(|| s.get("id")))
                    .and_then(Value::as_str)
                    .map(ToString::to_string);
                let is_error = state == Some("ERROR") || su.is_some_and(|step|
                    ["/error", "/tool_info/error"].into_iter().any(|path|
                        step.pointer(path).is_some_and(|error|
                            !error.is_null() && error.as_str() != Some(""))));
                if state == Some("DONE") || is_error {
                    return StructuredStreamEvent::ToolResult {
                        tool,
                        call_id,
                        is_error,
                    };
                }
                return StructuredStreamEvent::ToolCall { tool, call_id };
            }
            StructuredStreamEvent::Unknown
        }
        "result" => v.get("result")
            .and_then(|result| AgyRunResult::deserialize(result).ok())
            .map_or(StructuredStreamEvent::Unknown, |result| StructuredStreamEvent::AgyResult { result }),
        _ => StructuredStreamEvent::Unknown,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn builds_verified_non_interactive_commands_per_provider() {
        let oc = build_structured_command("opencode", Some("openai/gpt-5"), true, true).unwrap();
        let mut oc_args = oc.args.clone();
        assert_eq!(oc.attach_prompt(&mut oc_args, "hi".into()), None);
        assert_eq!(oc.binary, "opencode");
        assert_eq!(
            oc_args,
            vec!["run", "--standalone", "--format", "json", "-m", "openai/gpt-5", "--auto", "hi"]
        );
        assert!(!oc.prompt_on_stdin);

        assert!(build_structured_command("codex", None, false, false).is_none());
        assert!(build_structured_command("claude", None, false, false).is_none());

        let agy = build_structured_command("antigravity", Some("gemini-3-pro"), false, true).unwrap();
        let mut agy_args = agy.args.clone();
        agy_args.push("--log-file=/tmp/agy-fixture.log".into());
        assert_eq!(agy.attach_prompt(&mut agy_args, "hi".into()), None);
        assert_eq!(agy.binary, "agy");
        assert_eq!(
            agy_args,
            vec!["--output-format", "stream-json", "--model", "gemini-3-pro", "--log-file=/tmp/agy-fixture.log", "--print=hi"]
        );
    }

    #[test]
    fn quota_requires_an_error_event() {
        for line in [
            r#"{"type":"text","message":"free usage limit reached","part":{"text":"discussing a warning"}}"#,
            r#"{"type":"tool_call","message":"lookup","part":{"tool":"search","input":"rate_limit"}}"#,
            r#"{"type":"error","error":{"data":{"message":"file size limit exceeded"}}}"#,
            r#"{"type":"text","message":"level=ERROR session.id=foo stream error Free usage limit reached"}"#,
        ] {
            assert!(!matches!(parse_structured_event_line("opencode", line),
                StructuredStreamEvent::QuotaError { .. }), "{line}");
        }
        for line in [
            r#"{"type":"error","error":{"data":{"message":"Free usage limit reached."}}}"#,
            r#"{"type":"error","error":{"code":"insufficient_quota","message":"upgrade"}}"#,
            r#"{"error":{"code":"rate_limit","message":"retry later"}}"#,
        ] {
            assert!(matches!(parse_structured_event_line("opencode", line),
                StructuredStreamEvent::QuotaError { .. }), "{line}");
        }
    }

    #[test]
    fn decodes_opencode_and_agy_stream_events() {
        let oc_start = parse_structured_event_line(
            "opencode",
            r#"{"type":"step_start","sessionID":"ses_abc","part":{"type":"step-start"}}"#,
        );
        assert_eq!(
            oc_start,
            StructuredStreamEvent::SessionStarted {
                session_id: "ses_abc".to_string()
            }
        );
        let oc_finish = parse_structured_event_line(
            "opencode",
            r#"{"type":"step_finish","sessionID":"ses_abc","part":{"cost":0.02,"tokens":{"total":120}}}"#,
        );
        assert_eq!(
            oc_finish,
            StructuredStreamEvent::TurnComplete {
                session_id: Some("ses_abc".to_string()),
                cost_usd: Some(0.02),
                tokens: Some(120),
            }
        );

        let agy_init = parse_structured_event_line(
            "antigravity",
            r#"{"event":"init","conversation_id":"7ee87fae-7060-425f-af4c-ee8c0444142b"}"#,
        );
        assert_eq!(
            agy_init,
            StructuredStreamEvent::SessionStarted {
                session_id: "7ee87fae-7060-425f-af4c-ee8c0444142b".to_string(),
            }
        );

        let agy_delta = parse_structured_event_line(
            "antigravity",
            r#"{"event":"step_update","step_update":{"step_index":1,"state":"ACTIVE","step_type":"agent_response","text_delta":"OK"}}"#,
        );
        assert_eq!(
            agy_delta,
            StructuredStreamEvent::TextDelta {
                text: "OK".to_string(),
            }
        );

        let agy_res = parse_structured_event_line(
            "antigravity",
            r#"{"event":"result","result":{"conversation_id":"7ee87fae-7060-425f-af4c-ee8c0444142b","status":"SUCCESS","response":"OK\n","usage":{"total_tokens":25138}}}"#,
        );
        assert_eq!(
            agy_res,
            StructuredStreamEvent::AgyResult {
                result: AgyRunResult {
                    conversation_id: Some("7ee87fae-7060-425f-af4c-ee8c0444142b".to_string()),
                    status: AgyRunStatus::Success,
                    response: Some("OK\n".into()),
                    usage: AgyRunUsage { total_tokens: Some(25138), ..Default::default() },
                    ..Default::default()
                },
            }
        );
    }

    #[test]
    fn agy_retains_tool_denial_even_when_the_terminal_status_says_success() {
        let event = parse_structured_event_line("agy", r#"{"event":"step_update","step_update":{"state":"ERROR","step_type":"tool","tool_name":"read_file","tool_info":{"name":"read_file","error":{"type":"TOOL_ERROR","message":"permission check failed"}}}}"#);
        assert!(matches!(event, StructuredStreamEvent::ToolResult { is_error: true, .. }));
        let event = parse_structured_event_line("agy", r#"{"event":"result","result":{"status":"SUCCESS","response":"Approval needed","denied_actions":[{"name":"read_file"}],"num_turns":2,"usage":{"input_tokens":42}}}"#);
        let StructuredStreamEvent::AgyResult { result } = event else { panic!("expected result") };
        assert_eq!(result.num_turns, Some(2));
        assert_eq!(result.usage.input_tokens, Some(42));
        assert!(result.failure_reason().unwrap().contains("could not obtain tool approval"));
        assert!(serde_json::to_value(result).unwrap().get("denied_actions").is_none());
    }
}
