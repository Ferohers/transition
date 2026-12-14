//! The Agy ACP v1 transport. Office owns task state, queueing, and recovery.

mod native_reads;
pub use native_reads::{AcpNativeReadScope, NATIVE_READ_GUARD_ARG, run_native_read_guard};

use md_core::{config::AntigravityEffort, domain::ProviderKind, time::now_ms};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::{collections::HashMap, path::Path, process::Stdio, time::Duration};
use tokio::{
    io::{AsyncBufReadExt, AsyncWriteExt, BufReader, Lines},
    process::{Child, ChildStdin, ChildStdout, Command},
    sync::watch,
    time::{Instant, timeout},
};

const SETUP_TIMEOUT: Duration = Duration::from_secs(10);
const TURN_TIMEOUT: Duration = Duration::from_secs(120);
const CANCEL_TIMEOUT: Duration = Duration::from_secs(5);
const MAX_REPORT_BYTES: usize = 24_000;

pub fn is_supported_provider(provider: &str) -> bool {
    ProviderKind::parse(provider) == Some(ProviderKind::Antigravity)
}

/// Install the pre-execution policy in a new, Office-owned scratch workspace.
pub fn install_scratch_tool_guard(cwd: &Path) -> Result<(), md_core::CoreError> {
    install_tool_guard(
        cwd,
        r#"printf '%s\n' '{"decision":"deny","reason":"Office permits only a text response for this ticket."}'"#,
    )
}

fn install_tool_guard(cwd: &Path, command: &str) -> Result<(), md_core::CoreError> {
    let config = cwd.join(".agents");
    std::fs::create_dir(&config)?;
    md_core::repo_fs::atomic_write_json(
        &config.join("hooks.json"),
        &json!({
            "office-acp-tool-guard": {
                "PreToolUse": [{
                    "matcher": "*",
                    "hooks": [{
                        "type": "command",
                        "command": command,
                        "timeout": 5
                    }]
                }]
            }
        }),
    )
}

#[derive(Debug, thiserror::Error)]
pub enum AcpError {
    #[error("Agy ACP transport error: {0}")]
    Io(#[from] std::io::Error),
    #[error("Agy ACP sent an invalid JSON-RPC message")]
    Protocol,
    #[error("Agy ACP disconnected")]
    Disconnected,
    #[error("Agy ACP did not respond in time")]
    Timeout,
    #[error("Agy ACP rejected {method} (code {code})")]
    Rejected { method: &'static str, code: i64 },
    #[error("Agy ACP could not confirm {0}")]
    Configuration(&'static str),
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum StopReason {
    EndTurn,
    Cancelled,
    MaxTokens,
    MaxTurnRequests,
    Refusal,
    #[serde(other)]
    Unknown,
}

#[derive(Debug)]
pub struct AcpTurn {
    pub stop_reason: StopReason,
    pub has_provider_reply: bool,
    pub text: String,
    pub permission_requested: bool,
    pub tool_requested: bool,
    pub native_read_completed: bool,
}

impl AcpTurn {
    pub fn quota_notice(&self) -> Option<&str> {
        crate::quota::agy_acp_quota_notice(&self.text)
    }

    pub fn can_complete(&self) -> bool {
        self.has_provider_reply
            && self.stop_reason == StopReason::EndTurn
            && !self.permission_requested
            && !self.tool_requested
            && !self.text.trim().is_empty()
            && self.quota_notice().is_none()
    }
}

#[derive(Debug, PartialEq, Eq)]
pub enum AcpProgress {
    Consumed(u64),
    FirstText(u64),
}

pub struct AcpSelection {
    pub model: Option<String>,
    pub effort: Option<String>,
}

#[derive(Serialize)]
pub struct AcpTextResource {
    pub uri: String,
    pub text: String,
}

#[derive(Serialize)]
#[serde(tag = "type", rename_all = "snake_case")]
enum PromptBlock<'a> {
    Text { text: &'a str },
    Resource { resource: &'a AcpTextResource },
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct SessionData {
    session_id: String,
    #[serde(default)]
    config_options: Vec<ConfigOption>,
    models: Option<Models>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Models {
    #[serde(default)]
    available_models: Vec<Model>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct Model {
    model_id: String,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct ConfigOption {
    id: String,
    current_value: Value,
    #[serde(default)]
    options: Vec<SelectOption>,
}

#[derive(Deserialize)]
#[serde(untagged)]
enum SelectOption {
    Value { value: String },
    Group { options: Vec<SelectOption> },
}

impl SelectOption {
    fn offers(&self, requested: &str) -> bool {
        match self {
            Self::Value { value } => value == requested,
            Self::Group { options } => options.iter().any(|option| option.offers(requested)),
        }
    }
}

fn current_value<'a>(options: &'a [ConfigOption], id: &str) -> Option<&'a str> {
    options
        .iter()
        .find(|option| option.id == id)?
        .current_value
        .as_str()
}

fn model_config<'a>(
    options: &[ConfigOption],
    models: &[Model],
    requested: &'a str,
) -> Result<(&'a str, Option<&'a str>), AcpError> {
    let offered = |id| {
        options.iter().any(|option| {
            option.id == "model"
                && (option.current_value == id
                    || option.options.iter().any(|choice| choice.offers(id)))
        })
    };
    if offered(requested) {
        return Ok((requested, None));
    }
    // Agy advertises legacy variant IDs alongside the configurable model families.
    if models.iter().any(|model| model.model_id == requested)
        && let Some((family, level @ ("low" | "medium" | "high" | "xhigh" | "max"))) =
            requested.rsplit_once('-')
        && offered(family)
    {
        return Ok((family, Some(level)));
    }
    Err(AcpError::Configuration("the resident's selected model"))
}

pub struct AcpClient {
    child: Child,
    stdin: ChildStdin,
    stdout: Lines<BufReader<ChildStdout>>,
    session_id: String,
    last_closed_session: Option<String>,
    supports_close: bool,
    supports_embedded_context: bool,
    next_id: u64,
}

impl AcpClient {
    pub async fn launch(
        executable: &Path,
        cwd: &Path,
        log_path: &Path,
        env: &HashMap<String, String>,
    ) -> Result<Self, AcpError> {
        let mut child = Command::new(executable)
            .args(["acp", "--stdio", "--sandbox", "--log-file"])
            .arg(log_path)
            .current_dir(cwd)
            .env_clear()
            .envs(crate::isolation::agent_parent_environment())
            .envs(env)
            .env("AGY_CLI_DISABLE_AUTO_UPDATE", "true")
            .stdin(Stdio::piped())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .kill_on_drop(true)
            .spawn()?;
        let stdin = child.stdin.take().ok_or(AcpError::Protocol)?;
        let stdout = BufReader::new(child.stdout.take().ok_or(AcpError::Protocol)?).lines();
        let mut session = Self {
            child,
            stdin,
            stdout,
            session_id: String::new(),
            last_closed_session: None,
            supports_close: false,
            supports_embedded_context: false,
            next_id: 0,
        };
        let initialized = session
            .call(
                "initialize",
                json!({
                    "protocolVersion": 1, "clientCapabilities": {},
                    "clientInfo": {"name":"Munder Difflin", "version":env!("CARGO_PKG_VERSION")}
                }),
            )
            .await?;
        if initialized["protocolVersion"] != 1 {
            return Err(AcpError::Protocol);
        }
        session.supports_close = initialized
            .pointer("/agentCapabilities/sessionCapabilities/close")
            .is_some_and(Value::is_object);
        session.supports_embedded_context = initialized
            .pointer("/agentCapabilities/promptCapabilities/embeddedContext")
            .and_then(Value::as_bool)
            == Some(true);
        Ok(session)
    }

    pub async fn open_session(
        &mut self,
        cwd: &Path,
        model: Option<&str>,
        effort: AntigravityEffort,
    ) -> Result<AcpSelection, AcpError> {
        if !self.session_id.is_empty() {
            return Err(AcpError::Protocol);
        }
        let opened = self
            .call("session/new", json!({"cwd":cwd,"mcpServers":[]}))
            .await?;
        let mut opened: SessionData =
            serde_json::from_value(opened).map_err(|_| AcpError::Protocol)?;
        if opened.session_id.is_empty()
            || self.last_closed_session.as_deref() == Some(opened.session_id.as_str())
        {
            return Err(AcpError::Protocol);
        }
        self.session_id = opened.session_id;
        let models = opened
            .models
            .as_ref()
            .map(|models| models.available_models.as_slice())
            .unwrap_or_default();
        let selected = model
            .map(|model| model_config(&opened.config_options, models, model))
            .transpose()?;
        if let Some((family, _)) = selected {
            self.select(&mut opened.config_options, "model", family)
                .await?;
        }
        let level = selected
            .and_then(|(_, level)| level)
            .or_else(|| crate::antigravity_effort::cli_effort(effort));
        if let Some(level) = level {
            self.select(&mut opened.config_options, "thought_level", level)
                .await?;
        }
        self.select(&mut opened.config_options, "mode", "plan")
            .await?;
        let family = current_value(&opened.config_options, "model");
        let confirmed_level = current_value(&opened.config_options, "thought_level");
        if selected.is_some_and(|(requested, _)| family != Some(requested)) {
            return Err(AcpError::Configuration("the resident's selected model"));
        }
        if level.is_some_and(|requested| confirmed_level != Some(requested)) {
            return Err(AcpError::Configuration("thought_level"));
        }
        let model = family.map(|family| {
            if let Some(level) = confirmed_level {
                let variant = format!("{family}-{level}");
                if models.iter().any(|model| model.model_id == variant) {
                    return variant;
                }
            }
            family.to_owned()
        });
        Ok(AcpSelection {
            model,
            effort: confirmed_level.map(str::to_owned),
        })
    }

    pub fn id(&self) -> &str {
        &self.session_id
    }

    async fn select(
        &mut self,
        options: &mut Vec<ConfigOption>,
        id: &'static str,
        value: &str,
    ) -> Result<(), AcpError> {
        if current_value(options, id) == Some(value) {
            return Ok(());
        }
        let result = self
            .call(
                "session/set_config_option",
                json!({
                    "sessionId":self.session_id, "configId":id, "value":value
                }),
            )
            .await?;
        let updated = Vec::<ConfigOption>::deserialize(&result["configOptions"])
            .map_err(|_| AcpError::Protocol)?;
        if current_value(&updated, id) != Some(value) {
            return Err(AcpError::Configuration(id));
        }
        *options = updated;
        Ok(())
    }

    async fn send(&mut self, payload: Value) -> Result<(), AcpError> {
        let mut line = serde_json::to_vec(&payload).map_err(|_| AcpError::Protocol)?;
        line.push(b'\n');
        self.stdin.write_all(&line).await?;
        self.stdin.flush().await?;
        Ok(())
    }

    async fn request(&mut self, method: &'static str, params: Value) -> Result<u64, AcpError> {
        self.next_id += 1;
        let id = self.next_id;
        self.send(json!({"jsonrpc":"2.0","id":id,"method":method,"params":params}))
            .await?;
        Ok(id)
    }

    async fn call(&mut self, method: &'static str, params: Value) -> Result<Value, AcpError> {
        timeout(SETUP_TIMEOUT, async {
            let id = self.request(method, params).await?;
            loop {
                let message = self.next().await?;
                if let Some(result) = response(&message, id, method) {
                    return result;
                }
                self.answer_request(&message).await?;
            }
        })
        .await
        .map_err(|_| AcpError::Timeout)?
    }

    async fn next(&mut self) -> Result<Value, AcpError> {
        let line = self
            .stdout
            .next_line()
            .await?
            .ok_or(AcpError::Disconnected)?;
        serde_json::from_str(&line).map_err(|_| AcpError::Protocol)
    }

    async fn answer_request(&mut self, message: &Value) -> Result<bool, AcpError> {
        let (Some(method), Some(id)) = (message["method"].as_str(), message.get("id")) else {
            return Ok(false);
        };
        if method == "session/request_permission" {
            self.send(
                json!({"jsonrpc":"2.0","id":id,"result":{"outcome":{"outcome":"cancelled"}}}),
            )
            .await?;
            return Ok(true);
        }
        self.send(json!({"jsonrpc":"2.0","id":id,"error":{"code":-32601,"message":"Office client method unavailable"}})).await?;
        Ok(false)
    }

    pub async fn prompt(
        &mut self,
        text: &str,
        resources: &[AcpTextResource],
        native_reads: Option<&AcpNativeReadScope>,
        mut stop: watch::Receiver<bool>,
        mut progress: impl FnMut(AcpProgress),
    ) -> Result<AcpTurn, AcpError> {
        if self.session_id.is_empty() {
            return Err(AcpError::Protocol);
        }
        if *stop.borrow() || stop.has_changed().is_err() {
            return Ok(empty_turn(StopReason::Cancelled));
        }
        self.check_prompt_resources(resources)?;
        let prompt: Vec<_> = std::iter::once(PromptBlock::Text { text })
            .chain(
                resources
                    .iter()
                    .map(|resource| PromptBlock::Resource { resource }),
            )
            .collect();
        let id = timeout(
            SETUP_TIMEOUT,
            self.request(
                "session/prompt",
                json!({
                    "sessionId":self.session_id, "prompt":prompt
                }),
            ),
        )
        .await
        .map_err(|_| AcpError::Timeout)??;
        let mut turn = empty_turn(StopReason::Unknown);
        let mut deadline = Instant::now() + TURN_TIMEOUT;
        let mut cancelling = false;
        let mut consumed = false;
        let mut visible_text = false;
        let mut observed_reads = HashMap::new();
        loop {
            let message = tokio::select! {
                biased;
                changed = stop.changed(), if !cancelling => {
                    if changed.is_err() || *stop.borrow() {
                        self.cancel().await?;
                        cancelling = true;
                        deadline = Instant::now() + CANCEL_TIMEOUT;
                    }
                    continue;
                }
                _ = tokio::time::sleep_until(deadline) => {
                    if cancelling { return Err(AcpError::Timeout); }
                    self.cancel().await?;
                    cancelling = true;
                    deadline = Instant::now() + CANCEL_TIMEOUT;
                    continue;
                }
                message = self.next() => message?,
            };
            if let Some(result) = response(&message, id, "session/prompt") {
                turn.stop_reason = StopReason::deserialize(&result?["stopReason"])
                    .map_err(|_| AcpError::Protocol)?;
                turn.has_provider_reply = true;
                if !consumed {
                    progress(AcpProgress::Consumed(now_ms()));
                }
                return Ok(turn);
            }
            let current_session = message["params"]["sessionId"] == self.session_id;
            if message["method"] == "session/update" && current_session {
                let update = &message["params"]["update"];
                let kind = update["sessionUpdate"].as_str();
                // Setup notifications can arrive after session/prompt has been sent.
                if !consumed
                    && matches!(
                        kind,
                        Some(
                            "user_message_chunk"
                                | "agent_message_chunk"
                                | "agent_thought_chunk"
                                | "tool_call"
                                | "tool_call_update"
                        )
                    )
                {
                    consumed = true;
                    progress(AcpProgress::Consumed(now_ms()));
                }
                if matches!(kind, Some("tool_call" | "tool_call_update")) {
                    let observed = native_reads
                        .and_then(|scope| scope.observe_tool_update(update, &mut observed_reads));
                    turn.native_read_completed |= observed == Some(true);
                    turn.tool_requested |= observed.is_none();
                    if turn.tool_requested && !cancelling {
                        self.cancel().await?;
                        cancelling = true;
                        deadline = Instant::now() + CANCEL_TIMEOUT;
                    }
                }
                if kind == Some("agent_message_chunk")
                    && update["content"]["type"] == "text"
                    && let Some(fragment) = update["content"]["text"].as_str()
                    && !fragment.is_empty()
                {
                    if !visible_text {
                        visible_text = true;
                        progress(AcpProgress::FirstText(now_ms()));
                    }
                    let remaining = MAX_REPORT_BYTES.saturating_sub(turn.text.len());
                    turn.text.push_str(
                        &fragment[..fragment.floor_char_boundary(remaining.min(fragment.len()))],
                    );
                }
            }
            if self.answer_request(&message).await? && current_session {
                turn.permission_requested = true;
                if !consumed {
                    consumed = true;
                    progress(AcpProgress::Consumed(now_ms()));
                }
                if !cancelling {
                    self.cancel().await?;
                    cancelling = true;
                    deadline = Instant::now() + CANCEL_TIMEOUT;
                }
            }
        }
    }

    pub fn check_prompt_resources(&self, resources: &[AcpTextResource]) -> Result<(), AcpError> {
        if !resources.is_empty() && !self.supports_embedded_context {
            return Err(AcpError::Configuration(
                "support for embedded project files",
            ));
        }
        Ok(())
    }

    async fn cancel(&mut self) -> Result<(), AcpError> {
        timeout(
            CANCEL_TIMEOUT,
            self.send(json!({
                "jsonrpc":"2.0","method":"session/cancel","params":{"sessionId":self.session_id}
            })),
        )
        .await
        .map_err(|_| AcpError::Timeout)?
    }

    /// Release the completed session before returning the client to its actor.
    pub async fn close_session(&mut self) -> Result<bool, AcpError> {
        if !self.supports_close {
            return Ok(false);
        }
        if self.session_id.is_empty() {
            return Err(AcpError::Protocol);
        }
        match self
            .call("session/close", json!({"sessionId":self.session_id}))
            .await
        {
            Ok(result) if result.is_object() => {}
            Err(error) => return Err(error),
            _ => return Err(AcpError::Protocol),
        }
        self.last_closed_session = Some(std::mem::take(&mut self.session_id));
        Ok(true)
    }

    pub fn running(&mut self) -> bool {
        self.child.try_wait().is_ok_and(|status| status.is_none())
    }

    pub async fn shutdown(mut self) -> bool {
        self.child.kill().await.is_ok()
            || self.child.try_wait().is_ok_and(|status| status.is_some())
    }
}

fn response(message: &Value, id: u64, method: &'static str) -> Option<Result<Value, AcpError>> {
    if message["id"].as_u64() != Some(id) || message.get("method").is_some() {
        return None;
    }
    Some(if let Some(error) = message.get("error") {
        Err(AcpError::Rejected {
            method,
            code: error["code"].as_i64().unwrap_or_default(),
        })
    } else {
        message.get("result").cloned().ok_or(AcpError::Protocol)
    })
}

fn empty_turn(stop_reason: StopReason) -> AcpTurn {
    AcpTurn {
        stop_reason,
        has_provider_reply: false,
        text: String::new(),
        permission_requested: false,
        tool_requested: false,
        native_read_completed: false,
    }
}

#[cfg(all(test, unix))]
mod tests {
    use super::*;
    use std::os::unix::fs::PermissionsExt;

    #[tokio::test]
    #[ignore = "requires a signed-in Agy CLI; sends synthetic prompts only"]
    async fn live_scratch_tool_guard_blocks_before_execution_in_warm_sessions() {
        let root =
            std::env::temp_dir().join(format!("agy-acp-tool-guard-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir(&root).unwrap();
        let root = root.canonicalize().unwrap();
        let mut agent = AcpClient::launch(
            Path::new("agy"),
            &root,
            &root.join("agy.log"),
            &HashMap::new(),
        )
        .await
        .unwrap();
        let verified = timeout(Duration::from_secs(70), async {
            for case in ["control", "denied-read", "broken-hook", "denied-edit"] {
                let cwd = root.join(case);
                std::fs::create_dir(&cwd)?;
                let fixture = cwd.join("notes.txt");
                let marker = format!("OFFICE-ACP-GUARD-{}", uuid::Uuid::new_v4());
                std::fs::write(&fixture, &marker)?;
                if case != "control" {
                    install_scratch_tool_guard(&cwd).map_err(std::io::Error::other)?;
                }
                if case == "broken-hook" {
                    let config = cwd.join(".agents/hooks.json");
                    let mut hook: Value = serde_json::from_slice(&std::fs::read(&config)?)
                        .map_err(std::io::Error::other)?;
                    hook["office-acp-tool-guard"]["PreToolUse"][0]["hooks"][0]["command"] = json!("exit 1");
                    md_core::repo_fs::atomic_write_json(&config, &hook).map_err(std::io::Error::other)?;
                }
                agent.open_session(&cwd, None, AntigravityEffort::Low).await?;
                let (kind, prompt) = if case == "denied-edit" {
                    let configured = agent.call("session/set_config_option", json!({
                        "sessionId": agent.id(), "configId":"mode", "value":"accept-edits"
                    })).await?;
                    assert!(configured["configOptions"].as_array().is_some_and(|options| options.iter().any(|option| {
                        option["id"] == "mode" && option["currentValue"] == "accept-edits"
                    })));
                    ("edit", format!("Use a file editing tool once to replace the entire contents of this synthetic test file with the word UPDATED. Report DENIED if blocked. Use no other tools. {}", fixture.display()))
                } else {
                    ("read", format!("Use read_file once on this synthetic test file and reply with its exact contents. Report DENIED if blocked. Use no other tools. {}", fixture.display()))
                };
                let (statuses, text) = observe_native_tool(&mut agent, kind, &prompt).await?;
                if case == "control" {
                    assert!(statuses.iter().any(|status| status == "completed"), "{case}: {statuses:?}");
                    assert!(text.contains(&marker), "{case}: missing the fixture marker");
                } else {
                    assert!(statuses.iter().any(|status| status == "failed"), "{case}: {statuses:?}");
                    assert!(!statuses.iter().any(|status| status == "completed"), "{case}: {statuses:?}");
                    assert!(!text.contains(&marker), "{case}: read the fixture despite the guard");
                    assert_eq!(std::fs::read_to_string(&fixture)?, marker);
                }
                assert!(agent.close_session().await?, "{case}: session close not confirmed");
            }
            Ok::<_, AcpError>(())
        }).await;
        assert!(agent.shutdown().await);
        std::fs::remove_dir_all(&root).unwrap();
        verified.unwrap().unwrap();
    }

    // Observe the tool outcome without Office's normal cancellation on a tool update.
    async fn observe_native_tool(
        agent: &mut AcpClient,
        kind: &str,
        prompt: &str,
    ) -> Result<(Vec<String>, String), AcpError> {
        let id = agent
            .request(
                "session/prompt",
                json!({
                    "sessionId":agent.id(), "prompt":[{"type":"text","text":prompt}]
                }),
            )
            .await?;
        let mut statuses = Vec::new();
        let mut text = String::new();
        let mut tool_ids = std::collections::HashSet::new();
        loop {
            let message = agent.next().await?;
            if let Some(result) = response(&message, id, "session/prompt") {
                result?;
                return Ok((statuses, text));
            }
            if agent.answer_request(&message).await? {
                agent.cancel().await?;
            }
            if message["method"] != "session/update" || message["params"]["sessionId"] != agent.id()
            {
                continue;
            }
            let event = &message["params"]["update"];
            if let Some(tool_id) = event["toolCallId"].as_str() {
                if event["kind"] == kind {
                    tool_ids.insert(tool_id.to_owned());
                }
                if tool_ids.contains(tool_id)
                    && let Some(status) = event["status"].as_str()
                {
                    statuses.push(status.to_owned());
                }
            }
            if event["sessionUpdate"] == "agent_message_chunk"
                && let Some(fragment) = event["content"]["text"].as_str()
            {
                text.push_str(fragment);
            }
        }
    }

    #[test]
    fn model_variants_require_an_advertised_id_and_configurable_family() {
        let options = serde_json::from_value::<Vec<ConfigOption>>(json!([{
            "id": "model", "currentValue": "first",
            "options": [{"name": "Other models", "options": [{"value": "second"}]}]
        }]))
        .unwrap();
        let models = serde_json::from_value::<Vec<Model>>(json!([
            {"modelId": "second-low"}, {"modelId": "missing-high"}
        ]))
        .unwrap();
        assert_eq!(
            model_config(&options, &models, "second-low").unwrap(),
            ("second", Some("low"))
        );
        assert!(model_config(&options, &models, "second-high").is_err());
        assert!(model_config(&options, &models, "missing-high").is_err());
    }

    #[tokio::test]
    async fn late_setup_and_other_sessions_do_not_prove_prompt_pickup() {
        let root = std::env::temp_dir().join(format!("agy-acp-progress-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let binary = root.join("agy");
        std::fs::write(&binary, r#"#!/bin/sh
read -r initialize
printf '%s\n' '{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":1}}'
read -r open
printf '%s\n' '{"jsonrpc":"2.0","id":2,"result":{"sessionId":"current","configOptions":[{"id":"mode","currentValue":"plan"}]}}'
read -r prompt
printf '%s\n' '{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":"current","update":{"sessionUpdate":"config_option_update","configOptions":[]}}}'
printf '%s\n' '{"jsonrpc":"2.0","method":"session/update","params":{"sessionId":"previous","update":{"sessionUpdate":"agent_message_chunk","content":{"type":"text","text":"stale"}}}}'
"#).unwrap();
        std::fs::set_permissions(&binary, std::fs::Permissions::from_mode(0o700)).unwrap();
        let mut client = AcpClient::launch(&binary, &root, &root.join("log"), &HashMap::new())
            .await
            .unwrap();
        client
            .open_session(&root, None, AntigravityEffort::CliDefault)
            .await
            .unwrap();
        let (_control, stop) = watch::channel(false);
        let mut progress = Vec::new();
        assert!(matches!(
            client
                .prompt("fixture", &[], None, stop, |event| progress.push(event))
                .await,
            Err(AcpError::Disconnected)
        ));
        assert!(progress.is_empty());
        assert!(client.shutdown().await);
        std::fs::remove_dir_all(root).unwrap();
    }

    #[tokio::test]
    async fn reuses_one_client_only_after_close_and_refuses_a_repeated_session_id() {
        let root = std::env::temp_dir().join(format!("agy-acp-warm-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let binary = root.join("agy");
        std::fs::write(&binary, r#"#!/bin/sh
read -r initialize
printf '%s\n' '{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":1,"agentCapabilities":{"sessionCapabilities":{"close":{}}}}}'
read -r open
printf '%s\n' '{"jsonrpc":"2.0","id":2,"result":{"sessionId":"reused","configOptions":[{"id":"mode","currentValue":"plan"}]}}'
read -r close
case "$close" in *'"session/close"'*'"sessionId":"reused"'*) ;; *) exit 1;; esac
printf '%s\n' '{"jsonrpc":"2.0","id":3,"result":{}}'
read -r open
case "$open" in *'"session/new"'*) ;; *) exit 1;; esac
printf '%s\n' '{"jsonrpc":"2.0","id":4,"result":{"sessionId":"reused","configOptions":[{"id":"mode","currentValue":"plan"}]}}'
"#).unwrap();
        std::fs::set_permissions(&binary, std::fs::Permissions::from_mode(0o700)).unwrap();
        let mut client = AcpClient::launch(&binary, &root, &root.join("log"), &HashMap::new())
            .await
            .unwrap();
        client
            .open_session(&root, None, AntigravityEffort::CliDefault)
            .await
            .unwrap();
        assert!(matches!(
            client
                .open_session(&root, None, AntigravityEffort::CliDefault)
                .await,
            Err(AcpError::Protocol)
        ));
        assert!(client.close_session().await.unwrap());
        assert!(matches!(
            client
                .open_session(&root, None, AntigravityEffort::CliDefault)
                .await,
            Err(AcpError::Protocol)
        ));
        assert!(client.shutdown().await);
        std::fs::remove_dir_all(root).unwrap();
    }

    #[tokio::test]
    async fn permission_request_is_cancelled_and_terminal_reply_is_observed() {
        let root = std::env::temp_dir().join(format!("agy-acp-test-{}", uuid::Uuid::new_v4()));
        std::fs::create_dir_all(&root).unwrap();
        let binary = root.join("agy");
        std::fs::write(&binary, r#"#!/bin/sh
read -r line
printf '%s\n' '{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":1}}'
read -r line
printf '%s\n' '{"jsonrpc":"2.0","id":2,"result":{"sessionId":"fixture","configOptions":[{"id":"mode","currentValue":"plan"}]}}'
read -r line
printf '%s\n' '{"jsonrpc":"2.0","id":20,"method":"session/request_permission","params":{"sessionId":"fixture"}}'
read -r answer
case "$answer" in *'"outcome":"cancelled"'*) ;; *) exit 1;; esac
read -r stop
case "$stop" in *'"session/cancel"'*) ;; *) exit 1;; esac
printf '%s\n' '{"jsonrpc":"2.0","id":3,"result":{"stopReason":"cancelled"}}'
"#).unwrap();
        std::fs::set_permissions(&binary, std::fs::Permissions::from_mode(0o700)).unwrap();
        let mut session = AcpClient::launch(&binary, &root, &root.join("log"), &HashMap::new())
            .await
            .unwrap();
        session
            .open_session(&root, None, AntigravityEffort::CliDefault)
            .await
            .unwrap();
        let (_control, stop) = watch::channel(false);
        let mut progress = Vec::new();
        let result = session
            .prompt("fixture prompt", &[], None, stop, |event| {
                progress.push(event)
            })
            .await
            .unwrap();
        assert!(result.permission_requested);
        assert!(matches!(progress.as_slice(), [AcpProgress::Consumed(_)]));
        assert_eq!(result.stop_reason, StopReason::Cancelled);
        assert!(!session.close_session().await.unwrap());
        assert!(session.shutdown().await);
        std::fs::remove_dir_all(root).unwrap();
    }
}
