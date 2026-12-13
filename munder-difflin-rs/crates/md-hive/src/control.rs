//! Operator control over running agents (`src/main/control.ts`).

use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet, VecDeque};
use uuid::Uuid;

const TOOL_APPROVAL_TTL_MS: u64 = 120_000;
const MAX_TOOL_APPROVALS: usize = 8;

const MAX_PENDING_STEERS: usize = 20;
const MAX_STEER_CHARS: usize = 10_000;

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct AgentControlSnapshot {
    pub paused: bool,
    pub halted: bool,
    pub auto_delivery_paused: bool,
    pub gated_tools: Vec<String>,
    pub pending_steers: usize,
    pub tool_controls_ready: bool,
    pub last_tool_block: Option<ToolBlock>,
    pub tool_approvals_ready: bool,
    pub asked_tools: Vec<String>,
    pub tool_approvals: Vec<ToolApproval>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct ToolBlock {
    pub tool: String,
    pub reason: String,
    pub at: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct ToolDecision {
    pub deny: bool,
    pub reason: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct ToolApproval {
    pub id: Uuid,
    pub tool: String,
    pub detail: String,
    pub expires_at: u64,
}

#[derive(Clone, Copy, Debug, Deserialize, PartialEq, Eq, Serialize)]
#[serde(rename_all = "lowercase")]
pub enum ApprovalDecision {
    Once,
    Reject,
}

struct HeldTool {
    approval: ToolApproval,
    decision: Option<ApprovalDecision>,
}

pub(crate) fn is_mcp_tool(tool: &str) -> bool {
    let name = tool.trim().to_ascii_lowercase();
    name.starts_with("mcp_") || matches!(
        name.as_str(),
        "call_mcp_tool" | "list_mcp_resources" | "read_mcp_resource"
            | "opencode_list_mcp_resources" | "opencode_read_mcp_resource"
    )
}

fn strip_shell_quotes(token: &str) -> String {
    token
        .chars()
        .filter(|c| !matches!(c, '"' | '\'' | '\\'))
        .collect()
}

fn is_read_only_search_cmd(prog: &str) -> bool {
    matches!(prog, "grep" | "egrep" | "fgrep" | "rg" | "ag" | "ack" | "echo" | "printf")
}

fn command_triggers_bulk_delete(command: &str) -> bool {
    let full_lower = command.to_ascii_lowercase();
    let first_prog = command
        .split_whitespace()
        .next()
        .map(strip_shell_quotes)
        .unwrap_or_default();
    let first_base = std::path::Path::new(&first_prog)
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or(&first_prog)
        .to_ascii_lowercase();
    if !is_read_only_search_cmd(&first_base)
        && (full_lower.contains("shutil.rmtree")
            || full_lower.contains("fs.rmsync")
            || full_lower.contains("fs.rmdirsync")
            || full_lower.contains("fs.rm(")
            || full_lower.contains("file::path")
            || full_lower.contains("remove_tree")
            || full_lower.contains("--remove-files")
            || (full_lower.contains("rglob") && (full_lower.contains(".unlink(") || full_lower.contains("os.remove")))
            || (full_lower.contains("base64")
                && (full_lower.contains("| sh")
                    || full_lower.contains("| bash")
                    || full_lower.contains("| zsh")
                    || full_lower.contains("| /bin/sh")
                    || full_lower.contains("| /bin/bash"))))
    {
        return true;
    }

    for segment in command.split([';', '|', '&', '\n']) {
        let raw_tokens: Vec<&str> = segment.split_whitespace().collect();
        if raw_tokens.is_empty() {
            continue;
        }
        // Skip leading env assignments (FOO=1) and command wrappers (env, command, sudo, nice, nohup, time, exec).
        let mut idx = 0;
        while idx < raw_tokens.len() {
            let tok = strip_shell_quotes(raw_tokens[idx]);
            let base = std::path::Path::new(&tok)
                .file_name()
                .and_then(|n| n.to_str())
                .unwrap_or(&tok);
            let is_env_assign = tok.contains('=') && !tok.starts_with('-');
            if is_env_assign
                || matches!(base, "env" | "command" | "sudo" | "nice" | "nohup" | "time" | "exec")
            {
                idx += 1;
                continue;
            }
            break;
        }
        if idx >= raw_tokens.len() {
            continue;
        }
        let prog_clean = strip_shell_quotes(raw_tokens[idx]);
        let prog = std::path::Path::new(&prog_clean)
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or(&prog_clean)
            .to_ascii_lowercase();

        // Allow read-only search commands mentioning deletion strings as search patterns.
        if is_read_only_search_cmd(&prog) {
            continue;
        }

        let rest: Vec<String> = raw_tokens[idx + 1..]
            .iter()
            .map(|t| strip_shell_quotes(t))
            .collect();
        let joined_lower = segment.to_ascii_lowercase();

        // 1. Direct recursive rm (including quoted/escaped/wrapped forms)
        if prog == "rm"
            && rest.iter().take_while(|w| w.as_str() != "--").any(|word| {
                word == "--recursive"
                    || (word.starts_with('-') && !word.starts_with("--") && word.contains(['r', 'R']))
            })
        {
            return true;
        }

        // 2. find -delete or find ... -exec rm / -execdir rm
        if prog == "find"
            && (rest.iter().any(|w| w == "-delete")
                || rest.windows(2).any(|pair| {
                    matches!(pair[0].as_str(), "-exec" | "-execdir")
                        && std::path::Path::new(&pair[1])
                            .file_name()
                            .and_then(|n| n.to_str())
                            .is_some_and(|b| matches!(b, "rm" | "rmdir" | "unlink"))
                }))
        {
            return true;
        }

        // 3. xargs rm / rmdir / unlink
        if prog == "xargs"
            && rest.iter().any(|w| {
                !w.starts_with('-')
                    && std::path::Path::new(w)
                        .file_name()
                        .and_then(|n| n.to_str())
                        .is_some_and(|b| matches!(b, "rm" | "rmdir" | "unlink"))
            })
        {
            return true;
        }

        // 4. git clean with force/directory flags
        if prog == "git"
            && rest.first().map(String::as_str) == Some("clean")
            && rest[1..].iter().any(|w| {
                w == "--force" || (w.starts_with('-') && !w.starts_with("--") && w.contains(['f', 'd']))
            })
        {
            return true;
        }

        // 5. rsync --delete*
        if prog == "rsync" && rest.iter().any(|w| w.starts_with("--delete")) {
            return true;
        }

        // 6. Scripting-language bulk tree deletion (python shutil.rmtree, node fs.rmSync/rm, perl rmtree)
        if matches!(prog.as_str(), "python" | "python3" | "node" | "perl" | "ruby" | "sh" | "bash" | "zsh")
            && (joined_lower.contains("rmtree")
                || joined_lower.contains("rmsync")
                || joined_lower.contains("fs.rm(")
                || joined_lower.contains("fs.rmdirsync")
                || joined_lower.contains("rm -rf")
                || joined_lower.contains("rm -fr")
                || joined_lower.contains("rm --recursive"))
        {
            return true;
        }
    }
    false
}

fn tool_group(tool: &str) -> Option<&'static str> {
    match tool {
        "bash" | "shell" | "run_command" | "execute_command" | "run_shell_command" => Some("shell"),
        "edit" | "write" | "write_file" | "edit_file" | "multiedit" | "patch" | "apply_patch" => Some("file-edits"),
        _ if is_mcp_tool(tool) => Some("mcp"),
        _ => None,
    }
}

#[derive(Default)]
struct AgentControl {
    paused: bool,
    halted: bool,
    auto_delivery_paused: bool,
    gated_tools: HashSet<String>,
    tool_controls_ready: bool,
    tool_approvals_ready: bool,
    asked_tools: HashSet<String>,
    held_tools: Vec<HeldTool>,
    last_tool_block: Option<ToolBlock>,
    steer_queue: VecDeque<String>,
}

#[derive(Default)]
pub struct ControlRegistry {
    map: HashMap<String, AgentControl>,
}

impl ControlRegistry {
    pub fn new() -> Self {
        Self::default()
    }

    fn ensure(&mut self, id: &str) -> &mut AgentControl {
        self.map.entry(id.to_string()).or_default()
    }

    pub fn pause(&mut self, id: &str, on: bool) {
        self.ensure(id).paused = on;
    }

    pub fn pause_auto_delivery(&mut self, id: &str, on: bool) {
        self.ensure(id).auto_delivery_paused = on;
    }

    pub fn replace_auto_delivery_pauses(&mut self, paused_ids: &[String]) {
        for c in self.map.values_mut() {
            c.auto_delivery_paused = false;
        }
        for id in paused_ids {
            self.ensure(id).auto_delivery_paused = true;
        }
    }

    pub fn gate_tool(&mut self, id: &str, tool: &str, on: bool) {
        let c = self.ensure(id);
        if on {
            c.gated_tools.insert(tool.to_ascii_lowercase());
        } else {
            c.gated_tools.remove(&tool.to_ascii_lowercase());
        }
    }

    pub fn enable_tool_controls(&mut self, id: &str) {
        self.ensure(id).tool_controls_ready = true;
    }

    pub fn enable_tool_approvals(&mut self, id: &str) {
        self.ensure(id).tool_approvals_ready = true;
    }

    pub fn tool_mode(&mut self, id: &str, group: &str, mode: &str) -> bool {
        let c = self.ensure(id);
        if !c.tool_controls_ready || (mode == "ask" && !c.tool_approvals_ready) {
            return false;
        }
        c.gated_tools.remove(group);
        c.asked_tools.remove(group);
        match mode {
            "block" => {
                c.gated_tools.insert(group.to_owned());
            }
            "ask" => {
                c.asked_tools.insert(group.to_owned());
            }
            _ => {}
        }
        true
    }

    pub fn asks_for_tool(&self, id: &str, tool: &str) -> bool {
        let group = tool_group(&tool.to_ascii_lowercase());
        self.map
            .get(id)
            .is_some_and(|c| group.is_some_and(|group| c.asked_tools.contains(group)))
    }

    pub fn hold_tool(
        &mut self,
        id: &str,
        tool: &str,
        detail: String,
        now: u64,
    ) -> Option<ToolApproval> {
        let held = &mut self.ensure(id).held_tools;
        held.retain(|item| item.approval.expires_at > now);
        if held.len() >= MAX_TOOL_APPROVALS {
            return None;
        }
        let approval = ToolApproval {
            id: Uuid::new_v4(),
            tool: tool.to_owned(),
            detail,
            expires_at: now.saturating_add(TOOL_APPROVAL_TTL_MS),
        };
        held.push(HeldTool {
            approval: approval.clone(),
            decision: None,
        });
        Some(approval)
    }

    pub fn decide_tool(
        &mut self,
        agent: &str,
        id: Uuid,
        decision: ApprovalDecision,
        now: u64,
    ) -> Result<(), &'static str> {
        let tool = self
            .map
            .get(agent)
            .and_then(|c| c.held_tools.iter().find(|item| item.approval.id == id))
            .filter(|item| item.approval.expires_at > now && item.decision.is_none())
            .ok_or("This approval request has already closed.")?;
        if decision == ApprovalDecision::Once
            && (self.should_halt(agent) || self.tool_decision(agent, &tool.approval.tool).deny)
        {
            return Err("This tool is currently blocked or the agent is paused.");
        }
        if let Some(item) = self
            .map
            .get_mut(agent)
            .and_then(|c| c.held_tools.iter_mut().find(|item| item.approval.id == id))
        {
            item.decision = Some(decision);
        }
        Ok(())
    }

    // The hook consumes the decision for exactly this waiting invocation.
    pub fn poll_tool(&mut self, agent: &str, id: Uuid, now: u64) -> &'static str {
        let Some((index, item)) = self.map.get(agent).and_then(|c| {
            c.held_tools
                .iter()
                .enumerate()
                .find(|(_, item)| item.approval.id == id)
        }) else {
            return "closed";
        };
        let result = if item.approval.expires_at <= now {
            "closed"
        } else if self.should_halt(agent) || self.tool_decision(agent, &item.approval.tool).deny {
            "reject"
        } else {
            match item.decision {
                Some(ApprovalDecision::Once) => "once",
                Some(ApprovalDecision::Reject) => "reject",
                None => return "pending",
            }
        };
        if let Some(entry) = self.map.get_mut(agent) {
            entry.held_tools.remove(index);
        }
        result
    }

    pub fn record_tool_block(&mut self, id: &str, tool: &str, reason: &str, at: u64) {
        self.ensure(id).last_tool_block = Some(ToolBlock {
            tool: tool.chars().take(128).collect(),
            reason: reason.to_owned(),
            at,
        });
    }

    pub fn steer(&mut self, id: &str, text: &str) {
        let trimmed = text.trim();
        if trimmed.is_empty() {
            return;
        }
        let q = &mut self.ensure(id).steer_queue;
        if q.len() >= MAX_PENDING_STEERS {
            q.pop_front();
        }
        let capped: String = trimmed.chars().take(MAX_STEER_CHARS).collect();
        q.push_back(capped);
    }

    pub fn halt(&mut self, id: &str) {
        self.ensure(id).halted = true;
    }

    pub fn unhalt(&mut self, id: &str) {
        if let Some(c) = self.map.get_mut(id) {
            c.halted = false;
        }
    }

    pub fn clear_steers(&mut self, id: &str) {
        if let Some(c) = self.map.get_mut(id) {
            c.steer_queue.clear();
        }
    }

    pub fn clear_all(&mut self) {
        self.map.clear();
    }

    pub fn forget(&mut self, id: &str) {
        self.map.remove(id);
    }

    pub fn resume(&mut self, id: &str) {
        let c = self.ensure(id);
        c.paused = false;
        c.halted = false;
    }

    pub fn should_halt(&self, id: &str) -> bool {
        self.map.get(id).is_some_and(|c| c.halted)
    }

    pub fn is_auto_delivery_paused(&self, id: &str) -> bool {
        self.map.get(id).is_some_and(|c| c.auto_delivery_paused)
    }

    /// Catch accidental or circumvented bulk/recursive deletions at the tool boundary
    /// (`rm -rf`, `find -delete`, `find -exec rm`, `xargs rm`, `git clean -fdx`,
    /// `rsync --delete`, `shutil.rmtree`, `fs.rmSync`, wrappers/quoting), while
    /// allowing read-only searches (`grep`, `rg`) and targeted single-file `rm`.
    pub fn invocation_decision(&self, id: &str, tool: &str, input: Option<&serde_json::Value>) -> ToolDecision {
        let decision = self.tool_decision(id, tool);
        if decision.deny || tool_group(&tool.to_ascii_lowercase()) != Some("shell") {
            return decision;
        }
        let command = input
            .and_then(|args| {
                args.get("command")
                    .or_else(|| args.get("CommandLine"))
                    .or_else(|| args.get("cmd"))
            })
            .and_then(serde_json::Value::as_str)
            .unwrap_or("");
        if command_triggers_bulk_delete(command) {
            return ToolDecision {
                deny: true,
                reason: Some("Bulk or recursive deletion is blocked. For project cleanup, use Project Management as described in COMMANDS.md. For individual files, inspect and remove only the intended file.".into()),
            };
        }
        decision
    }

    pub fn tool_decision(&self, id: &str, tool: &str) -> ToolDecision {
        if id == "god" && is_mcp_tool(tool) {
            return ToolDecision {
                deny: true,
                reason: Some("Delegate MCP work to a specialist or temp with the required server.".into()),
            };
        }
        let Some(c) = self.map.get(id) else {
            return ToolDecision {
                deny: false,
                reason: None,
            };
        };
        if c.paused {
            return ToolDecision {
                deny: true,
                reason: Some("Paused by operator — resume from the floor to continue.".to_string()),
            };
        }
        let key = tool.to_ascii_lowercase();
        let group = tool_group(&key);
        if !key.is_empty()
            && (c.gated_tools.contains(&key)
                || group.is_some_and(|group| c.gated_tools.contains(group)))
        {
            return ToolDecision {
                deny: true,
                reason: Some(format!(
                    "Tool {} is blocked by the operator.",
                    tool.chars().take(128).collect::<String>()
                )),
            };
        }
        ToolDecision {
            deny: false,
            reason: None,
        }
    }

    pub fn return_steer(&mut self, id: &str, text: String) {
        self.ensure(id).steer_queue.push_front(text);
    }

    pub fn take_steer(&mut self, id: &str) -> Option<String> {
        self.map.get_mut(id).and_then(|c| c.steer_queue.pop_front())
    }

    pub fn snapshot(&self, id: &str) -> AgentControlSnapshot {
        match self.map.get(id) {
            Some(c) => {
                let mut gated: Vec<String> = c.gated_tools.iter().cloned().collect();
                gated.sort();
                let mut asked: Vec<String> = c.asked_tools.iter().cloned().collect();
                asked.sort();
                let now = chrono::Utc::now().timestamp_millis().max(0) as u64;
                AgentControlSnapshot {
                    paused: c.paused,
                    halted: c.halted,
                    auto_delivery_paused: c.auto_delivery_paused,
                    gated_tools: gated,
                    pending_steers: c.steer_queue.len(),
                    tool_controls_ready: c.tool_controls_ready,
                    last_tool_block: c.last_tool_block.clone(),
                    tool_approvals_ready: c.tool_approvals_ready,
                    asked_tools: asked,
                    tool_approvals: c
                        .held_tools
                        .iter()
                        .filter(|item| item.decision.is_none() && item.approval.expires_at > now)
                        .map(|item| item.approval.clone())
                        .collect(),
                }
            }
            None => AgentControlSnapshot {
                paused: false,
                halted: false,
                auto_delivery_paused: false,
                gated_tools: Vec::new(),
                pending_steers: 0,
                tool_controls_ready: false,
                last_tool_block: None,
                tool_approvals_ready: false,
                asked_tools: Vec::new(),
                tool_approvals: Vec::new(),
            },
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn both_office_shell_tools_guard_recursive_and_bulk_removal_while_allowing_searches() {
        let registry = ControlRegistry::new();
        for (tool, key) in [
            ("shell", "command"),
            ("run_command", "CommandLine"),
            ("bash", "cmd"),
            ("execute_command", "command"),
        ] {
            let decide = |command| registry.invocation_decision("writer", tool,
                Some(&serde_json::json!({(key):command}))).deny;
            assert!(decide("cd build && /bin/rm -rf output"), "{tool}");
            assert!(decide("rm --recursive output"), "{tool}");
            assert!(decide("env FOO=1 rm -rf output"), "{tool}");
            assert!(decide(r#"command "rm" -rf output"#), "{tool}");
            assert!(decide("find .pw/browsers -type f -exec rm -f {} +"), "{tool}");
            assert!(decide("find .pw/browsers -delete"), "{tool}");
            assert!(decide("find . -name '*.tmp' | xargs rm -f"), "{tool}");
            assert!(decide("git clean -fdx"), "{tool}");
            assert!(decide("rsync -a --delete empty/ target/"), "{tool}");
            assert!(decide("python3 -c 'import shutil; shutil.rmtree(\"dir\")'"), "{tool}");
            assert!(decide("node -e 'require(\"fs\").rmSync(\"dir\", {recursive:true})'"), "{tool}");
            // Safe operations & read-only searches mentioning rm -rf stay allowed:
            assert!(!decide("rm -- obsolete.txt"), "{tool}");
            assert!(!decide("cargo build"), "{tool}");
            assert!(!decide("grep -rn \"rm -rf\" crates/"), "{tool}");
            assert!(!decide("rg 'find .* -delete' docs/"), "{tool}");
        }
    }

    #[test]
    fn expiration_cannot_release_a_previously_approved_call() {
        let mut control = ControlRegistry::new();
        let start = 123;
        let item = control
            .hold_tool("god", "bash", "date".into(), start)
            .unwrap();
        assert!(
            control
                .decide_tool("god", item.id, ApprovalDecision::Once, start + 1)
                .is_ok()
        );
        assert_eq!(control.poll_tool("god", item.id, item.expires_at), "closed");
        assert!(
            control
                .decide_tool("god", item.id, ApprovalDecision::Once, item.expires_at)
                .is_err()
        );
    }

    #[test]
    fn pause_gate_steer_and_halt_work() {
        let mut reg = ControlRegistry::new();
        reg.gate_tool("dwight", "Bash", true);
        assert!(reg.tool_decision("dwight", "Bash").deny);
        assert!(!reg.tool_decision("dwight", "Read").deny);
        reg.gate_tool("dwight", "shell", true);
        reg.gate_tool("dwight", "file-edits", true);
        assert!(reg.tool_decision("dwight", "shell").deny);
        for name in ["Edit", "write", "patch", "apply_patch"] {
            assert!(reg.tool_decision("dwight", name).deny);
            assert!(!reg.tool_decision("pam", name).deny);
        }
        reg.gate_tool("dwight", "file-edits", false);
        assert!(!reg.tool_decision("dwight", "write").deny);

        reg.pause("dwight", true);
        assert!(reg.tool_decision("dwight", "Read").deny);

        reg.halt("dwight");
        assert!(reg.should_halt("dwight"));
        reg.unhalt("dwight");
        assert!(!reg.should_halt("dwight"));
        assert!(reg.tool_decision("dwight", "Read").deny);

        reg.resume("dwight");
        assert!(!reg.tool_decision("dwight", "Read").deny);

        reg.steer("dwight", "stay focused");
        assert_eq!(reg.take_steer("dwight").as_deref(), Some("stay focused"));
    }
}
