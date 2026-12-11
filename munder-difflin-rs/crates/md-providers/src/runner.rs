//! Non-interactive structured CLI runner specs & NDJSON stream event parsers
//! grounded strictly in `docs/providers/PROVIDER_FACTS.md`.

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
    in_git_repo: bool,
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
        ProviderKind::Codex => {
            let mut args = vec![
                "exec".to_string(),
                "--json".to_string(),
                "--sandbox".to_string(),
                "workspace-write".to_string(),
                "--dangerously-bypass-hook-trust".to_string(),
            ];
            if !in_git_repo {
                args.push("--skip-git-repo-check".to_string());
            }
            if let Some(m) = model_clean {
                args.push("-m".to_string());
                args.push(m.to_string());
            }
            args.push("-".to_string());
            Some(StructuredRunSpec {
                provider: "codex".to_string(),
                binary: "codex".to_string(),
                args,
                prompt_on_stdin: true,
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
        ProviderKind::Claude => {
            let mut args = vec![
                "-p".to_string(),
                "--output-format".to_string(),
                "stream-json".to_string(),
                "--verbose".to_string(),
            ];
            if let Some(m) = model_clean {
                args.push("--model".to_string());
                args.push(m.to_string());
            }
            if auto_mode {
                args.push("--dangerously-skip-permissions".to_string());
            }
            Some(StructuredRunSpec {
                provider: "claude".to_string(),
                binary: "claude".to_string(),
                args,
                prompt_on_stdin: false,
            })
        }
        ProviderKind::Gemini
        | ProviderKind::Qwen
        | ProviderKind::Grok
        | ProviderKind::Kimi
        | ProviderKind::Pi => None,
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

    if let Some(quota) = crate::quota::parse_opencode_quota_error_line(trimmed) {
        return StructuredStreamEvent::QuotaError {
            message: "Free usage limit reached".to_string(),
            reset_at: (!quota.reset_at.is_empty()).then_some(quota.reset_at),
        };
    }

    let lower_line = trimmed.to_ascii_lowercase();
    if (lower_line.contains("rate_limit") || lower_line.contains("insufficient_quota") || lower_line.contains("free usage limit"))
        && let Some(msg) = v
            .get("message")
            .or_else(|| v.get("error").and_then(|e| e.get("message")))
            .or_else(|| v.get("error"))
            .and_then(Value::as_str)
    {
        return StructuredStreamEvent::QuotaError {
            message: msg.to_string(),
            reset_at: None,
        };
    }

    let ev_type = v.get("type").and_then(Value::as_str).unwrap_or("");
    let norm = provider.trim().to_ascii_lowercase();

    match norm.as_str() {
        "opencode" => parse_opencode_json_event(ev_type, &v),
        "codex" => parse_codex_json_event(ev_type, &v),
        "antigravity" | "agy" if v.get("event").is_some() => parse_agy_json_event(&v),
        _ => parse_stream_json_event(ev_type, &v),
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
        "error" => {
            let msg = v
                .get("error")
                .and_then(|e| e.get("data").and_then(|d| d.get("message")).or_else(|| e.get("message")))
                .and_then(Value::as_str)
                .unwrap_or("opencode error");
            if msg.to_ascii_lowercase().contains("limit") || msg.to_ascii_lowercase().contains("quota") {
                StructuredStreamEvent::QuotaError {
                    message: msg.to_string(),
                    reset_at: None,
                }
            } else {
                StructuredStreamEvent::Unknown
            }
        }
        _ => StructuredStreamEvent::Unknown,
    }
}

fn parse_codex_json_event(ev_type: &str, v: &Value) -> StructuredStreamEvent {
    match ev_type {
        "thread.started" => {
            if let Some(tid) = v.get("thread_id").and_then(Value::as_str) {
                StructuredStreamEvent::SessionStarted {
                    session_id: tid.to_string(),
                }
            } else {
                StructuredStreamEvent::Unknown
            }
        }
        "item.completed" | "item.started" => {
            let item = v.get("item");
            let item_type = item.and_then(|i| i.get("type")).and_then(Value::as_str);
            match item_type {
                Some("agent_message") if ev_type == "item.completed" => StructuredStreamEvent::TextDelta {
                    text: item
                        .and_then(|i| i.get("text"))
                        .and_then(Value::as_str)
                        .unwrap_or("")
                        .to_string(),
                },
                Some("command_execution" | "mcp_tool_call" | "tool_call") => {
                    let tool = item
                        .and_then(|i| i.get("tool").or_else(|| i.get("name")))
                        .and_then(Value::as_str)
                        .unwrap_or_else(|| item_type.unwrap_or("tool"))
                        .to_string();
                    let call_id = item
                        .and_then(|i| i.get("id"))
                        .and_then(Value::as_str)
                        .map(ToString::to_string);
                    if ev_type == "item.started" {
                        StructuredStreamEvent::ToolCall { tool, call_id }
                    } else {
                        let is_error = item
                            .and_then(|i| i.get("exit_code"))
                            .and_then(Value::as_i64)
                            .is_some_and(|c| c != 0);
                        StructuredStreamEvent::ToolResult {
                            tool,
                            call_id,
                            is_error,
                        }
                    }
                }
                _ => StructuredStreamEvent::Unknown,
            }
        }
        "turn.completed" => {
            let tokens = v.get("usage").map(|u| {
                let inp = u.get("input_tokens").and_then(Value::as_u64).unwrap_or(0);
                let out = u.get("output_tokens").and_then(Value::as_u64).unwrap_or(0);
                inp + out
            });
            StructuredStreamEvent::TurnComplete {
                session_id: None,
                cost_usd: None,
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

fn parse_stream_json_event(ev_type: &str, v: &Value) -> StructuredStreamEvent {
    match ev_type {
        "system" if v.get("subtype").and_then(Value::as_str) == Some("init") => {
            if let Some(sid) = v.get("session_id").and_then(Value::as_str) {
                StructuredStreamEvent::SessionStarted {
                    session_id: sid.to_string(),
                }
            } else {
                StructuredStreamEvent::Unknown
            }
        }
        "assistant" => {
            if let Some(content) = v
                .get("message")
                .and_then(|m| m.get("content"))
                .and_then(Value::as_array)
            {
                for part in content {
                    if part.get("type").and_then(Value::as_str) == Some("text")
                        && let Some(text) = part.get("text").and_then(Value::as_str)
                    {
                        return StructuredStreamEvent::TextDelta {
                            text: text.to_string(),
                        };
                    }
                    if part.get("type").and_then(Value::as_str) == Some("tool_use") {
                        return StructuredStreamEvent::ToolCall {
                            tool: part
                                .get("name")
                                .and_then(Value::as_str)
                                .unwrap_or("tool")
                                .to_string(),
                            call_id: part
                                .get("id")
                                .and_then(Value::as_str)
                                .map(ToString::to_string),
                        };
                    }
                }
            }
            StructuredStreamEvent::Unknown
        }
        "result" => {
            let sid = v
                .get("session_id")
                .and_then(Value::as_str)
                .map(ToString::to_string);
            let cost_usd = v.get("total_cost_usd").and_then(Value::as_f64);
            StructuredStreamEvent::TurnComplete {
                session_id: sid,
                cost_usd,
                tokens: None,
            }
        }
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

        let codex = build_structured_command("codex", None, false, false).unwrap();
        assert_eq!(codex.binary, "codex");
        assert!(codex.args.contains(&"--skip-git-repo-check".to_string()));
        assert!(codex.args.contains(&"--dangerously-bypass-hook-trust".to_string()));
        assert!(codex.prompt_on_stdin);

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
    fn decodes_opencode_codex_and_agy_stream_events() {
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

        let codex_ev = parse_structured_event_line(
            "codex",
            r#"{"type":"thread.started","thread_id":"th_99"}"#,
        );
        assert_eq!(
            codex_ev,
            StructuredStreamEvent::SessionStarted {
                session_id: "th_99".to_string()
            }
        );
        let codex_done = parse_structured_event_line(
            "codex",
            r#"{"type":"turn.completed","usage":{"input_tokens":50,"output_tokens":10}}"#,
        );
        assert_eq!(
            codex_done,
            StructuredStreamEvent::TurnComplete {
                session_id: None,
                cost_usd: None,
                tokens: Some(60),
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
