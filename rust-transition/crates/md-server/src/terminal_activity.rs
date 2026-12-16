//! Presentation facts derived from the live terminal screen. Hooks and the
//! supervisor remain authoritative for agent execution and delivery.

use serde::Serialize;

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub(crate) enum TerminalActivity {
    Quiet,
    Working { tool: Option<&'static str> },
    Waiting,
}

pub(crate) fn terminal_activity(lines: &[String]) -> TerminalActivity {
    if md_pty::screen::prompt_on_screen(lines) {
        return TerminalActivity::Waiting;
    }
    let recent = lines
        .iter()
        .rev()
        .map(|line| line.trim())
        .filter(|line| !line.is_empty())
        .take(12);
    let mut running = false;
    let mut tool = None;
    for line in recent {
        let footer = line.to_ascii_lowercase();
        running |= footer.contains("esc to interrupt") || footer.contains("esc interrupt");
        if tool.is_none() {
            tool = line
                .strip_prefix('●')
                .and_then(|line| line.split_whitespace().next())
                .and_then(|name| TOOLS.iter().copied().find(|tool| *tool == name));
        }
    }
    if running || tool.is_some() {
        TerminalActivity::Working { tool }
    } else {
        TerminalActivity::Quiet
    }
}

const TOOLS: &[&str] = &[
    "Read",
    "Edit",
    "Write",
    "MultiEdit",
    "Grep",
    "Glob",
    "Bash",
    "BashOutput",
    "WebFetch",
    "WebSearch",
    "TodoWrite",
    "TaskCreate",
    "TaskUpdate",
];

use md_core::domain::AgentFsmState as Fsm;
use md_db::provider_dbs::TurnSample;
use md_hive::supervisor::AgentRuntimeState;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) enum Phase {
    Thinking,
    WritingCommand,
    Executing,
    WaitingAgent,
    WaitingHuman,
    Stalled,
    Compacting,
    Idle,
    Held,
}

impl Phase {
    pub(crate) fn status(self) -> &'static str {
        match self {
            Self::Idle => "idle",
            Self::WaitingAgent | Self::WaitingHuman => "waiting",
            Self::Compacting => "compacting",
            Self::Held => "blocked",
            _ => "working",
        }
    }
}

/// The phase is display-only. Silence never authorizes retries or releases a card.
pub(crate) fn phase_and_turn_start(
    state: &crate::state::AppState,
    id: &str,
    screen: TerminalActivity,
    now: u64,
) -> (Option<Phase>, Option<u64>) {
    let Some(agent) = id.strip_prefix("pty-") else {
        return (None, None);
    };
    let sample = crate::opencode_delivery::turn_sample(state, agent);
    let runtime = state.supervisor.lock().agent_state(agent).cloned();
    let waiting = state.hooks.proof.lock().ask_open(agent);
    let delegated = state
        .workers
        .lock()
        .iter()
        .any(|w| w.requested_by == agent && !w.releasing);
    let phase = resolve(runtime.as_ref(), sample, screen, waiting, delegated, now);
    let started = sample
        .filter(|turn| turn.busy > turn.idle && turn.busy <= now)
        .map(|turn| turn.busy)
        .or_else(|| {
            runtime
                .as_ref()?
                .active_tool
                .as_ref()
                .map(|span| span.started_at_ms)
        });
    (
        phase,
        started.filter(|_| {
            matches!(
                phase,
                Some(Phase::Thinking | Phase::WritingCommand | Phase::Executing | Phase::Stalled)
            )
        }),
    )
}

fn resolve(
    runtime: Option<&AgentRuntimeState>,
    sample: Option<TurnSample>,
    screen: TerminalActivity,
    waiting: bool,
    delegated: bool,
    now: u64,
) -> Option<Phase> {
    let fsm = runtime.map(|r| r.fsm);
    if matches!(
        fsm,
        Some(Fsm::QuotaPaused | Fsm::BreakerHalted | Fsm::Crashed | Fsm::Archived | Fsm::Sleeping)
    ) {
        return Some(Phase::Held);
    }
    if waiting || fsm == Some(Fsm::WaitingHuman) || screen == TerminalActivity::Waiting {
        return Some(Phase::WaitingHuman);
    }
    if fsm == Some(Fsm::Compacting) {
        return Some(Phase::Compacting);
    }
    let hook_at = runtime.map_or(0, |r| r.last_hook_at_ms);
    let open = sample.is_some_and(|s| s.busy > s.idle);
    let finished = sample.is_some_and(|s| s.idle >= s.busy && s.idle >= hook_at);
    if open || (!finished && matches!(fsm, Some(Fsm::Working | Fsm::WaitingMcp))) {
        let turn = sample.unwrap_or_default();
        let last = hook_at.max(turn.progress).max(turn.busy);
        if last > 0 && now.saturating_sub(last) >= 300_000 {
            return Some(Phase::Stalled);
        }
        if turn.writing {
            return Some(Phase::WritingCommand);
        }
        if turn.executing || runtime.is_some_and(|r| r.active_tool.is_some()) {
            return Some(Phase::Executing);
        }
        return Some(Phase::Thinking);
    }
    if delegated {
        return Some(Phase::WaitingAgent);
    }
    if finished
        || runtime.is_some_and(|r| {
            r.fsm == Fsm::Ready
                && matches!(
                    r.last_hook_event.as_deref(),
                    Some("Stop" | "PostInvocation")
                )
        })
    {
        return Some(Phase::Idle);
    }
    None
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn quiet_turns_and_stalls_never_signal_idle_or_override_holds() {
        let quiet = TerminalActivity::Quiet;
        let mut supervisor = md_hive::supervisor::AgentSupervisor::default();
        for id in ["god", "resident", "worker-1"] {
            supervisor.note_hook(id, "UserPromptSubmit", None, false, 1);
            let runtime = supervisor.agent_state(id);
            let turn = TurnSample {
                busy: 10,
                progress: 112_000,
                writing: true,
                ..Default::default()
            };
            assert_eq!(
                resolve(runtime, None, quiet, false, false, 61_000),
                Some(Phase::Thinking)
            );
            assert_eq!(
                resolve(runtime, Some(turn), quiet, false, true, 303_000),
                Some(Phase::WritingCommand)
            );
            assert_eq!(
                resolve(runtime, Some(turn), quiet, false, true, 412_001),
                Some(Phase::Stalled)
            );
            assert_eq!(
                resolve(runtime, Some(turn), quiet, true, false, 412_001),
                Some(Phase::WaitingHuman)
            );
            let done = TurnSample {
                idle: 413_000,
                ..turn
            };
            assert_eq!(
                resolve(runtime, Some(done), quiet, false, true, 413_000),
                Some(Phase::WaitingAgent)
            );
            assert_eq!(
                resolve(runtime, Some(done), quiet, false, false, 413_000),
                Some(Phase::Idle)
            );
        }
    }

    #[test]
    fn opencode_writing_command_is_active() {
        let lines = vec!["⠋ Writing command…".into(), "••• esc interrupt".into()];
        assert!(matches!(
            terminal_activity(&lines),
            TerminalActivity::Working { .. }
        ));
    }

    #[test]
    fn reports_terminal_activity_without_exporting_tool_arguments() {
        let lines = vec!["● Read private.txt".into(), "esc to interrupt".into()];
        let status = terminal_activity(&lines);
        assert_eq!(status, TerminalActivity::Working { tool: Some("Read") });
        let payload = serde_json::to_string(&status).expect("activity serializes");
        assert!(!payload.contains("private.txt"));
    }

    #[test]
    fn approval_takes_precedence_over_working_and_clears_with_the_screen() {
        assert_eq!(
            terminal_activity(&["esc to interrupt".into(), "Do you want to proceed?".into()]),
            TerminalActivity::Waiting,
        );
        assert_eq!(
            terminal_activity(&["ready".into()]),
            TerminalActivity::Quiet
        );
    }
}
