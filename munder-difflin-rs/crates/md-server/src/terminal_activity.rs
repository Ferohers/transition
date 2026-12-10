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
        running |= line.to_ascii_lowercase().contains("esc to interrupt");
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

#[cfg(test)]
mod tests {
    use super::*;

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
