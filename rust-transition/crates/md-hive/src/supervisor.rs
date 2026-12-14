//! Pure Rust Supervisor FSM, stuck/dead/MCP watchdog, quota recovery,
//! and request flow trace buffer for `/api/v1/diagnostics/flow`.

use md_core::domain::{AgentFsmState, FlowHop, FlowHopStatus, FlowTrace};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet, VecDeque};

pub const MAX_FLOW_TRACES: usize = 50;
pub const MAX_POLICY_ACTIONS: usize = 50;
pub const DEFAULT_MCP_WARN_MS: u64 = 45_000;
pub const DEFAULT_MCP_HANG_MS: u64 = 120_000;
pub const DEFAULT_TOOL_WARN_MS: u64 = 90_000;

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ActiveToolSpan {
    pub tool_name: String,
    pub is_mcp: bool,
    pub started_at_ms: u64,
    #[serde(default)]
    pub warned: bool,
    #[serde(default)]
    pub alerted: bool,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AgentRuntimeState {
    pub agent_id: String,
    pub fsm: AgentFsmState,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub provider: Option<String>,
    pub last_hook_at_ms: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub last_hook_event: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub active_tool: Option<ActiveToolSpan>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub quota_reason: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub quota_reset_at: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub breaker_reason: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub crash_reason: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sign_in_reason: Option<String>,
    pub updated_at_ms: u64,
}

impl AgentRuntimeState {
    fn has_unrelated_hold(&self) -> bool {
        matches!(
            self.fsm,
            AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted
                | AgentFsmState::Crashed | AgentFsmState::Archived
        ) || self.sign_in_reason.is_some()
            || self.quota_reason.is_some()
            || self.breaker_reason.is_some()
            || self.crash_reason.is_some()
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PolicyActionRecord {
    pub at_ms: u64,
    pub agent_id: String,
    pub kind: String,
    pub detail: String,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum WatchdogAlertKind {
    McpStalled,
    ToolStalled,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct WatchdogAlert {
    pub agent_id: String,
    pub kind: WatchdogAlertKind,
    pub tool_name: String,
    pub elapsed_ms: u64,
}

#[derive(Debug, Default)]
pub struct AgentSupervisor {
    agents: HashMap<String, AgentRuntimeState>,
    traces: VecDeque<FlowTrace>,
    active_trace_by_agent: HashMap<String, String>,
    policy_actions: VecDeque<PolicyActionRecord>,
    god_degraded_reason: Option<String>,
}

impl AgentSupervisor {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn god_degraded_reason(&self) -> Option<&str> {
        self.god_degraded_reason.as_deref()
    }

    pub fn is_dispatch_paused_by_god(&self) -> bool {
        self.god_degraded_reason.is_some()
    }

    pub fn agent_states(&self) -> Vec<AgentRuntimeState> {
        let mut out: Vec<_> = self.agents.values().cloned().collect();
        out.sort_by(|a, b| a.agent_id.cmp(&b.agent_id));
        out
    }

    pub fn agent_state(&self, agent_id: &str) -> Option<&AgentRuntimeState> {
        self.agents.get(agent_id)
    }

    pub fn traces(&self) -> Vec<FlowTrace> {
        self.traces.iter().cloned().collect()
    }

    pub fn policy_actions(&self) -> Vec<PolicyActionRecord> {
        self.policy_actions.iter().cloned().collect()
    }

    fn ensure_agent(&mut self, agent_id: &str, now_ms: u64) -> &mut AgentRuntimeState {
        self.agents
            .entry(agent_id.to_string())
            .or_insert_with(|| AgentRuntimeState {
                agent_id: agent_id.to_string(),
                fsm: AgentFsmState::Ready,
                provider: None,
                last_hook_at_ms: 0,
                last_hook_event: None,
                active_tool: None,
                quota_reason: None,
                quota_reset_at: None,
                breaker_reason: None,
                crash_reason: None,
                sign_in_reason: None,
                updated_at_ms: now_ms,
            })
    }

    fn push_policy(&mut self, agent_id: &str, kind: &str, detail: impl Into<String>, now_ms: u64) {
        self.policy_actions.push_back(PolicyActionRecord {
            at_ms: now_ms,
            agent_id: agent_id.to_string(),
            kind: kind.to_string(),
            detail: detail.into(),
        });
        while self.policy_actions.len() > MAX_POLICY_ACTIONS {
            self.policy_actions.pop_front();
        }
    }

    pub fn note_spawn(&mut self, agent_id: &str, provider: Option<&str>, now_ms: u64) {
        if agent_id == "god" {
            self.god_degraded_reason = None;
        }
        let st = self.ensure_agent(agent_id, now_ms);
        st.fsm = AgentFsmState::Booting;
        if let Some(p) = provider.filter(|s| !s.is_empty()) {
            st.provider = Some(p.to_string());
        }
        st.active_tool = None;
        st.quota_reason = None;
        st.quota_reset_at = None;
        st.breaker_reason = None;
        st.crash_reason = None;
        st.sign_in_reason = None;
        st.updated_at_ms = now_ms;
    }

    pub fn note_hook(
        &mut self,
        agent_id: &str,
        event: &str,
        tool: Option<&str>,
        stop_blocked: bool,
        now_ms: u64,
    ) {
        let mut trace_stage: Option<(&str, FlowHopStatus, Option<String>)> = None;
        {
            let st = self.ensure_agent(agent_id, now_ms);
            st.last_hook_at_ms = now_ms;
            st.last_hook_event = Some(event.to_string());
            st.updated_at_ms = now_ms;

            match event {
                "SessionStart" => {
                    if !matches!(
                        st.fsm,
                        AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted
                    ) {
                        st.fsm = AgentFsmState::Ready;
                    }
                    st.active_tool = None;
                    st.crash_reason = None;
                    if agent_id == "god" {
                        self.god_degraded_reason = None;
                    }
                }
                "UserPromptSubmit" | "PreInvocation" => {
                    if !matches!(
                        st.fsm,
                        AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted
                    ) {
                        st.fsm = AgentFsmState::Working;
                    }
                    trace_stage = Some(("LLM Turn", FlowHopStatus::Running, None));
                }
                "PreToolUse" => {
                    let tname = tool.unwrap_or("tool").to_string();
                    let mcp = crate::control::is_mcp_tool(&tname);
                    st.quota_reason = None;
                    st.quota_reset_at = None;
                    st.sign_in_reason = None;
                    st.fsm = if mcp {
                        AgentFsmState::WaitingMcp
                    } else {
                        AgentFsmState::Working
                    };
                    st.active_tool = Some(ActiveToolSpan {
                        tool_name: tname.clone(),
                        is_mcp: mcp,
                        started_at_ms: now_ms,
                        warned: false,
                        alerted: false,
                    });
                    trace_stage = Some((
                        if mcp { "Tool / MCP Call" } else { "Tool Call" },
                        FlowHopStatus::Running,
                        Some(tname),
                    ));
                }
                "PostToolUse" => {
                    let completed_name = st
                        .active_tool
                        .take()
                        .map(|t| t.tool_name)
                        .or_else(|| tool.map(ToString::to_string));
                    st.quota_reason = None;
                    st.quota_reset_at = None;
                    st.sign_in_reason = None;
                    if st.fsm != AgentFsmState::BreakerHalted {
                        st.fsm = AgentFsmState::Working;
                    }
                    trace_stage = Some(("LLM Turn", FlowHopStatus::Running, completed_name));
                }
                "PreCompact" => {
                    st.fsm = AgentFsmState::Compacting;
                }
                "PostCompact" => {
                    if !matches!(
                        st.fsm,
                        AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted
                    ) {
                        st.fsm = AgentFsmState::Working;
                    }
                }
                "Stop" | "PostInvocation" | "SubagentStop" => {
                    st.active_tool = None;
                    if !matches!(
                        st.fsm,
                        AgentFsmState::QuotaPaused
                            | AgentFsmState::BreakerHalted
                            | AgentFsmState::Crashed
                            | AgentFsmState::WaitingHuman
                    ) {
                        st.fsm = if stop_blocked {
                            AgentFsmState::Working
                        } else {
                            AgentFsmState::Ready
                        };
                    }
                    if !stop_blocked {
                        trace_stage = Some(("Turn Complete", FlowHopStatus::Ok, None));
                    }
                }
                "StopFailure" => {
                    st.active_tool = None;
                    let detail = tool
                        .filter(|s| !s.trim().is_empty())
                        .unwrap_or("Provider turn failed")
                        .to_string();
                    if !matches!(
                        st.fsm,
                        AgentFsmState::QuotaPaused
                            | AgentFsmState::BreakerHalted
                            | AgentFsmState::Crashed
                            | AgentFsmState::WaitingHuman
                    ) {
                        st.fsm = AgentFsmState::Ready;
                    }
                    trace_stage = Some(("Turn Failed", FlowHopStatus::Failed, Some(detail.clone())));
                    self.push_policy(
                        agent_id,
                        "provider_turn_failed",
                        format!("Provider turn failed: {}", detail.chars().take(160).collect::<String>()),
                        now_ms,
                    );
                }
                _ => {}
            }
        }

        if let Some((stage, status, detail)) = trace_stage
            && let Some(trace_id) = self.active_trace_by_agent.get(agent_id).cloned()
        {
            self.advance_trace(&trace_id, stage, status, detail, now_ms);
        }
    }

    pub fn note_waiting_human(&mut self, agent_id: &str, question: &str, now_ms: u64) {
        {
            let st = self.ensure_agent(agent_id, now_ms);
            if st.has_unrelated_hold() {
                return;
            }
            st.fsm = AgentFsmState::WaitingHuman;
            st.updated_at_ms = now_ms;
        }
        if let Some(tid) = self.active_trace_by_agent.get(agent_id).cloned() {
            self.advance_trace(
                &tid,
                "Human QA",
                FlowHopStatus::Waiting,
                Some(question.chars().take(120).collect()),
                now_ms,
            );
        }
        self.push_policy(
            agent_id,
            "human_qa_wait",
            format!("Paused waiting for human answer: {}", question.chars().take(80).collect::<String>()),
            now_ms,
        );
    }

    pub fn task_question_may_wake(&self, agent_id: &str) -> bool {
        self.agent_state(agent_id).is_none_or(|state| !state.has_unrelated_hold())
    }

    pub fn clear_task_question_wait(&mut self, agent_id: &str, now_ms: u64) -> bool {
        let Some(agent) = self.agents.get_mut(agent_id) else {
            return false;
        };
        if agent.fsm != AgentFsmState::WaitingHuman || agent.has_unrelated_hold() {
            return false;
        }
        agent.fsm = AgentFsmState::Ready;
        agent.updated_at_ms = now_ms;
        self.push_policy(agent_id, "human_qa_resolved", "Human question wait cleared", now_ms);
        true
    }

    pub fn note_sign_in_required(
        &mut self,
        agent_id: &str,
        provider: Option<&str>,
        reason: &str,
        now_ms: u64,
    ) {
        {
            let st = self.ensure_agent(agent_id, now_ms);
            st.fsm = AgentFsmState::WaitingHuman;
            if let Some(p) = provider.filter(|s| !s.is_empty()) {
                st.provider = Some(p.to_string());
            }
            st.sign_in_reason = Some(reason.to_string());
            st.active_tool = None;
            st.updated_at_ms = now_ms;
        }
        if let Some(tid) = self.active_trace_by_agent.get(agent_id).cloned() {
            self.advance_trace(
                &tid,
                "Provider Sign-in",
                FlowHopStatus::Waiting,
                Some(reason.to_string()),
                now_ms,
            );
        }
        self.push_policy(agent_id, "sign_in_required", reason.to_string(), now_ms);
    }

    pub fn clear_sign_in_for_provider(&mut self, provider: &str, now_ms: u64) -> Vec<String> {
        let mut resumed = Vec::new();
        for (id, st) in self.agents.iter_mut() {
            if st.sign_in_reason.is_some()
                && st.provider.as_deref().is_none_or(|p| p.eq_ignore_ascii_case(provider))
            {
                st.sign_in_reason = None;
                if st.fsm == AgentFsmState::WaitingHuman {
                    st.fsm = AgentFsmState::Ready;
                }
                st.updated_at_ms = now_ms;
                resumed.push(id.clone());
            }
        }
        for id in &resumed {
            self.push_policy(id, "sign_in_resolved", format!("{provider} signed in"), now_ms);
        }
        resumed
    }

    pub fn clear_quota_pause(&mut self, agent_id: &str, now_ms: u64) {
        if let Some(st) = self.agents.get_mut(agent_id) {
            st.quota_reason = None;
            st.quota_reset_at = None;
            if st.fsm == AgentFsmState::QuotaPaused {
                st.fsm = AgentFsmState::Ready;
            }
            st.updated_at_ms = now_ms;
        }
    }

    pub fn note_quota_exhausted(
        &mut self,
        agent_id: &str,
        reason: &str,
        reset_at: Option<&str>,
        now_ms: u64,
    ) {
        {
            let st = self.ensure_agent(agent_id, now_ms);
            st.fsm = AgentFsmState::QuotaPaused;
            st.quota_reason = Some(reason.to_string());
            st.quota_reset_at = reset_at.filter(|s| !s.is_empty()).map(ToString::to_string);
            st.active_tool = None;
            st.updated_at_ms = now_ms;
        }
        if let Some(tid) = self.active_trace_by_agent.get(agent_id).cloned() {
            self.advance_trace(
                &tid,
                "LLM Quota",
                FlowHopStatus::Failed,
                Some(reason.to_string()),
                now_ms,
            );
        }
        self.push_policy(agent_id, "quota_paused", reason.to_string(), now_ms);
    }

    pub fn note_breaker_stop(&mut self, agent_id: &str, reason: &str, now_ms: u64) {
        {
            let st = self.ensure_agent(agent_id, now_ms);
            st.fsm = AgentFsmState::BreakerHalted;
            st.breaker_reason = Some(reason.to_string());
            st.active_tool = None;
            st.updated_at_ms = now_ms;
        }
        if let Some(tid) = self.active_trace_by_agent.get(agent_id).cloned() {
            self.advance_trace(
                &tid,
                "Breaker Stop",
                FlowHopStatus::Blocked,
                Some(reason.to_string()),
                now_ms,
            );
        }
        self.push_policy(agent_id, "breaker_halted", reason.to_string(), now_ms);
    }

    pub fn note_exit(&mut self, agent_id: &str, crashed: bool, detail: &str, now_ms: u64) {
        {
            let st = self.ensure_agent(agent_id, now_ms);
            st.active_tool = None;
            st.updated_at_ms = now_ms;
            if crashed {
                st.fsm = AgentFsmState::Crashed;
                st.crash_reason = Some(detail.to_string());
            } else if !matches!(
                st.fsm,
                AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted | AgentFsmState::Archived
            ) {
                st.fsm = AgentFsmState::Sleeping;
            }
        }
        if crashed {
            if agent_id == "god" {
                self.god_degraded_reason = Some(detail.to_string());
            }
            if let Some(tid) = self.active_trace_by_agent.get(agent_id).cloned() {
                self.advance_trace(
                    &tid,
                    "Process Exited",
                    FlowHopStatus::Failed,
                    Some(detail.to_string()),
                    now_ms,
                );
            }
            self.push_policy(agent_id, "agent_crashed", detail.to_string(), now_ms);
        } else if let Some(tid) = self.active_trace_by_agent.get(agent_id).cloned()
            && self
                .traces
                .iter()
                .find(|t| t.trace_id == tid)
                .is_some_and(|t| t.hops.last().is_some_and(|h| h.status == FlowHopStatus::Running))
        {
            self.advance_trace(
                &tid,
                "Process Exited",
                FlowHopStatus::Ok,
                Some(detail.to_string()),
                now_ms,
            );
        }
    }

    pub fn recover_agent(&mut self, agent_id: &str, note: &str, now_ms: u64) {
        if agent_id == "god" {
            self.god_degraded_reason = None;
        }
        let st = self.ensure_agent(agent_id, now_ms);
        st.fsm = AgentFsmState::Ready;
        st.quota_reason = None;
        st.quota_reset_at = None;
        st.breaker_reason = None;
        st.crash_reason = None;
        st.sign_in_reason = None;
        st.active_tool = None;
        st.updated_at_ms = now_ms;
        self.push_policy(agent_id, "recovered", note.to_string(), now_ms);
    }

    #[allow(clippy::too_many_arguments)]
    pub fn begin_trace(
        &mut self,
        trace_id: &str,
        subject: &str,
        agent_id: Option<&str>,
        task_id: Option<&str>,
        initial_stage: &str,
        detail: Option<String>,
        now_ms: u64,
    ) {
        let trace = FlowTrace {
            trace_id: trace_id.to_string(),
            subject: subject.to_string(),
            agent_id: agent_id.map(ToString::to_string),
            task_id: task_id.map(ToString::to_string),
            hops: vec![FlowHop {
                stage: initial_stage.to_string(),
                status: FlowHopStatus::Running,
                started_at_ms: now_ms,
                duration_ms: None,
                detail,
            }],
            created_at_ms: now_ms,
            updated_at_ms: now_ms,
        };
        if let Some(aid) = agent_id {
            self.active_trace_by_agent
                .insert(aid.to_string(), trace_id.to_string());
        }
        self.traces.push_back(trace);
        while self.traces.len() > MAX_FLOW_TRACES {
            self.traces.pop_front();
        }
    }

    pub fn advance_trace(
        &mut self,
        trace_id: &str,
        stage: &str,
        status: FlowHopStatus,
        detail: Option<String>,
        now_ms: u64,
    ) {
        let Some(trace) = self.traces.iter_mut().find(|t| t.trace_id == trace_id) else {
            return;
        };
        if let Some(prev) = trace.hops.last_mut()
            && prev.status == FlowHopStatus::Running
        {
            prev.status = FlowHopStatus::Ok;
            prev.duration_ms = Some(now_ms.saturating_sub(prev.started_at_ms));
        }
        trace.hops.push(FlowHop {
            stage: stage.to_string(),
            status,
            started_at_ms: now_ms,
            duration_ms: (status != FlowHopStatus::Running).then_some(0),
            detail,
        });
        trace.updated_at_ms = now_ms;
    }

    /// Scans open `PreToolUse` spans for stalled MCP or command calls and emits deduplicated alerts.
    pub fn evaluate_watchdog(
        &mut self,
        now_ms: u64,
        mcp_warn_ms: u64,
        mcp_hang_ms: u64,
        tool_warn_ms: u64,
    ) -> Vec<WatchdogAlert> {
        let mut alerts = Vec::new();
        let mut pending_policies = Vec::new();
        let mut trace_updates = Vec::new();

        for st in self.agents.values_mut() {
            let Some(ref mut span) = st.active_tool else {
                continue;
            };
            let elapsed = now_ms.saturating_sub(span.started_at_ms);
            if span.is_mcp {
                if elapsed >= mcp_warn_ms && !span.warned {
                    span.warned = true;
                    if let Some(tid) = self.active_trace_by_agent.get(&st.agent_id) {
                        trace_updates.push((
                            tid.clone(),
                            format!("MCP '{}' open for {}s", span.tool_name, elapsed / 1000),
                        ));
                    }
                }
                if elapsed >= mcp_hang_ms && !span.alerted {
                    span.alerted = true;
                    alerts.push(WatchdogAlert {
                        agent_id: st.agent_id.clone(),
                        kind: WatchdogAlertKind::McpStalled,
                        tool_name: span.tool_name.clone(),
                        elapsed_ms: elapsed,
                    });
                    pending_policies.push((
                        st.agent_id.clone(),
                        "mcp_stalled",
                        format!(
                            "MCP call '{}' has been open {}s with no PostToolUse",
                            span.tool_name,
                            elapsed / 1000
                        ),
                    ));
                }
            } else {
                let effective_warn_ms = if matches!(
                    span.tool_name.to_ascii_lowercase().as_str(),
                    "bash" | "sh" | "exec" | "shell"
                ) {
                    tool_warn_ms.max(300_000)
                } else {
                    tool_warn_ms
                };
                if elapsed >= effective_warn_ms && !span.alerted {
                    span.alerted = true;
                    alerts.push(WatchdogAlert {
                        agent_id: st.agent_id.clone(),
                        kind: WatchdogAlertKind::ToolStalled,
                        tool_name: span.tool_name.clone(),
                        elapsed_ms: elapsed,
                    });
                    pending_policies.push((
                        st.agent_id.clone(),
                        "tool_stalled",
                        format!(
                            "Tool '{}' has been open {}s without completion",
                            span.tool_name,
                            elapsed / 1000
                        ),
                    ));
                }
            }
        }

        for (tid, msg) in trace_updates {
            self.advance_trace(&tid, "MCP Wait", FlowHopStatus::Waiting, Some(msg), now_ms);
        }
        for (aid, kind, detail) in pending_policies {
            self.push_policy(&aid, kind, detail, now_ms);
        }
        alerts
    }

    pub fn active_mcp_stalls(&self, now_ms: u64, warn_ms: u64) -> Vec<(&AgentRuntimeState, u64)> {
        self.agents
            .values()
            .filter_map(|st| {
                let span = st.active_tool.as_ref()?;
                if !span.is_mcp {
                    return None;
                }
                let elapsed = now_ms.saturating_sub(span.started_at_ms);
                (elapsed >= warn_ms).then_some((st, elapsed))
            })
            .collect()
    }

    /// Returns true if an agent is actively booting, executing a turn, waiting on MCP, or compacting.
    pub fn is_turn_active(&self, agent_id: &str) -> bool {
        self.agents.get(agent_id).is_some_and(|st| {
            matches!(
                st.fsm,
                AgentFsmState::Booting
                    | AgentFsmState::Working
                    | AgentFsmState::WaitingMcp
                    | AgentFsmState::Compacting
            )
        })
    }

    /// Returns true if an agent is in a state that should block auto-compaction/auto-wake.
    pub fn blocks_maintenance_or_wake(&self, agent_id: &str) -> bool {
        self.blocks_non_human_wake(agent_id, false)
    }

    /// Returns true when wakes/maintenance must wait (`WaitingHuman` only blocks non-human wakes).
    pub fn blocks_non_human_wake(&self, agent_id: &str, from_human: bool) -> bool {
        self.agents.get(agent_id).is_some_and(|st| {
            matches!(
                st.fsm,
                AgentFsmState::QuotaPaused
                    | AgentFsmState::BreakerHalted
                    | AgentFsmState::Crashed
                    | AgentFsmState::Archived
            ) || (!from_human && st.fsm == AgentFsmState::WaitingHuman)
        })
    }

    /// Returns true when automatic background compaction must hold off for `agent_id`.
    ///
    /// Always blocks when maintenance is halted or sleeping. When `force` is false, also defers
    /// while the agent is actively mid-turn so `/compact` fires only at turn boundaries.
    pub fn blocks_background_compact(&self, agent_id: &str, force: bool) -> bool {
        self.blocks_maintenance_or_wake(agent_id)
            || self
                .agents
                .get(agent_id)
                .is_some_and(|st| st.fsm == AgentFsmState::Sleeping)
            || (!force && self.is_turn_active(agent_id))
    }

    pub fn quota_or_breaker_paused_ids(&self) -> HashSet<String> {
        self.agents
            .iter()
            .filter_map(|(id, st)| {
                matches!(
                    st.fsm,
                    AgentFsmState::QuotaPaused | AgentFsmState::BreakerHalted
                )
                .then_some(id.clone())
            })
            .collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn watchdog_flags_stalled_mcp_and_recovers_cleanly() {
        let mut sup = AgentSupervisor::new();
        sup.note_spawn("designer", Some("opencode"), 1_000);
        sup.begin_trace(
            "t-1",
            "Create Canva banner",
            Some("designer"),
            Some("card-1"),
            "Dispatch",
            None,
            1_000,
        );
        sup.note_hook("designer", "PreToolUse", Some("mcp__canva_create"), false, 2_000);
        assert_eq!(sup.agent_state("designer").unwrap().fsm, AgentFsmState::WaitingMcp);

        let early = sup.evaluate_watchdog(10_000, 45_000, 120_000, 90_000);
        assert!(early.is_empty());

        let stalled = sup.evaluate_watchdog(130_000, 45_000, 120_000, 90_000);
        assert_eq!(stalled.len(), 1);
        assert_eq!(stalled[0].kind, WatchdogAlertKind::McpStalled);
        assert_eq!(stalled[0].tool_name, "mcp__canva_create");

        // Deduplicated on subsequent tick while same call stays open.
        assert!(sup.evaluate_watchdog(140_000, 45_000, 120_000, 90_000).is_empty());

        // Quota pause blocks wakes, and recovery clears everything back to Ready.
        sup.note_quota_exhausted("designer", "Free usage limit reached", Some("3:45 AM"), 150_000);
        assert!(sup.blocks_maintenance_or_wake("designer"));
        sup.recover_agent("designer", "Switched model to deepseek", 160_000);
        assert!(!sup.blocks_maintenance_or_wake("designer"));
        assert_eq!(sup.agent_state("designer").unwrap().fsm, AgentFsmState::Ready);
    }

    #[test]
    fn god_crash_sets_degraded_flag_until_recovered() {
        let mut sup = AgentSupervisor::new();
        sup.note_spawn("god", Some("opencode"), 1_000);
        sup.note_exit("god", true, "SIGKILL", 5_000);
        assert!(sup.is_dispatch_paused_by_god());
        assert_eq!(sup.agent_state("god").unwrap().fsm, AgentFsmState::Crashed);

        sup.recover_agent("god", "Respawned Altan", 8_000);
        assert!(!sup.is_dispatch_paused_by_god());
        assert_eq!(sup.agent_state("god").unwrap().fsm, AgentFsmState::Ready);
    }

    #[test]
    fn shell_tools_allow_longer_runs_before_stall_alert() {
        let mut sup = AgentSupervisor::new();
        sup.note_spawn("god", Some("opencode"), 1_000);
        sup.note_hook("god", "PreToolUse", Some("bash"), false, 2_000);
        // 100s in bash must not spam a stall warning (threshold >= 300s).
        assert!(sup.evaluate_watchdog(102_000, 45_000, 120_000, 90_000).is_empty());
        // Beyond 300s it still surfaces a stall alert.
        let stalled = sup.evaluate_watchdog(310_000, 45_000, 120_000, 90_000);
        assert_eq!(stalled.len(), 1);
        assert_eq!(stalled[0].kind, WatchdogAlertKind::ToolStalled);
        assert_eq!(stalled[0].tool_name, "bash");
    }

    #[test]
    fn background_compact_defers_mid_turn_until_stop_unless_forced() {
        let mut sup = AgentSupervisor::new();
        sup.note_spawn("god", Some("opencode"), 1_000);
        assert!(sup.is_turn_active("god"));
        assert!(sup.blocks_background_compact("god", false));
        assert!(!sup.blocks_background_compact("god", true));

        sup.note_hook("god", "SessionStart", None, false, 1_500);
        assert!(!sup.blocks_background_compact("god", false));

        sup.note_hook("god", "UserPromptSubmit", None, false, 2_000);
        assert!(sup.blocks_background_compact("god", false));

        sup.note_hook("god", "PreToolUse", Some("mcp__canva_export"), false, 2_500);
        assert!(sup.blocks_background_compact("god", false));
        assert!(!sup.blocks_background_compact("god", true));

        sup.note_hook("god", "PreCompact", None, false, 3_000);
        assert!(sup.blocks_background_compact("god", false));

        // stop_blocked leaves agent in Working, so compaction stays deferred.
        sup.note_hook("god", "Stop", None, true, 3_500);
        assert!(sup.blocks_background_compact("god", false));

        // Clean Stop reaches Ready -> compact may run at the turn boundary.
        sup.note_hook("god", "Stop", None, false, 4_000);
        assert!(!sup.is_turn_active("god"));
        assert!(!sup.blocks_background_compact("god", false));

        // Halted or sleeping states block even forced background compaction.
        sup.note_waiting_human("god", "Need confirmation", 4_500);
        assert!(sup.blocks_background_compact("god", true));
        sup.recover_agent("god", "Answered", 5_000);
        sup.note_exit("god", false, "sleeping", 5_500);
        assert!(sup.blocks_background_compact("god", true));
    }

    #[test]
    fn working_tool_hooks_clear_quota_paused_state() {
        let mut sup = AgentSupervisor::new();
        sup.note_spawn("god", Some("opencode"), 1_000);
        sup.note_quota_exhausted("god", "Free usage limit reached", None, 2_000);
        assert_eq!(sup.agent_state("god").unwrap().fsm, AgentFsmState::QuotaPaused);

        // User switches model in TUI and a turn runs a tool -> PreToolUse & PostToolUse clear quota pause.
        sup.note_hook("god", "PreToolUse", Some("bash"), false, 3_000);
        let st = sup.agent_state("god").unwrap();
        assert_eq!(st.fsm, AgentFsmState::Working);
        assert!(st.quota_reason.is_none());

        sup.note_quota_exhausted("god", "Free usage limit reached", None, 4_000);
        sup.note_hook("god", "PostToolUse", Some("bash"), false, 5_000);
        let st2 = sup.agent_state("god").unwrap();
        assert_eq!(st2.fsm, AgentFsmState::Working);
        assert!(st2.quota_reason.is_none());
    }
}
