//! Parse OpenCode V2's office log without exporting raw log lines.

#[derive(Debug, Clone, Copy, PartialEq, Eq, serde::Serialize)]
#[serde(rename_all = "snake_case")]
pub enum McpConnectionEvidence {
    Connected,
    Disconnected,
    NeedsAuth,
}

/// Returns connection events from the newest process that watched this exact
/// agent config directory. A workspace can be shared by several agents.
pub fn opencode_mcp_evidence<'a>(
    log: &'a str,
    agent_config_dir: &str,
) -> Vec<(&'a str, &'a str, McpConnectionEvidence)> {
    let field = |line: &'a str, prefix: &str| -> Option<&'a str> {
        let (_, value) = line.split_once(prefix)?;
        if let Some(quoted) = value.strip_prefix('"') {
            Some(quoted.split_once('"')?.0)
        } else {
            value.split_ascii_whitespace().next()
        }
    };
    let run = log.lines().rev().find_map(|line| {
        (line.contains(" message=\"watcher subscribe\" ")
            && field(line, " path=") == Some(agent_config_dir))
            .then(|| field(line, " run="))
            .flatten()
    });
    let Some(run) = run else { return Vec::new(); };
    log.lines().filter_map(|line| {
        if field(line, " run=") != Some(run) {
            return None;
        }
        let status = if line.contains(" message=\"mcp connected\" ") {
            McpConnectionEvidence::Connected
        } else if line.contains(" message=\"mcp disconnected\" ") {
            McpConnectionEvidence::Disconnected
        } else if line.contains(" message=\"mcp connect failed\" ")
            && field(line, " status.status=") == Some("needs_auth")
        {
            McpConnectionEvidence::NeedsAuth
        } else {
            return None;
        };
        let time = field(line, "timestamp=")?;
        let name = field(line, " server=")?;
        md_core::repo_fs::is_safe_id(name).then_some((time, name, status))
    }).collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn isolates_events_by_agent_config_directory_and_run() {
        let log = concat!(
            "timestamp=old run=old message=\"watcher subscribe\" path=\"/office A/agents/test/.opencode\" type=directory\n",
            "timestamp=old run=old message=\"mcp connected\" server=canva tools=1\n",
            "timestamp=new run=new message=\"watcher subscribe\" path=\"/office A/agents/test/.opencode\" type=directory\n",
            "timestamp=new run=other message=\"mcp connected\" server=canva tools=1\n",
            "timestamp=new run=new message=\"mcp connected\" server=time tools=2\n",
            "timestamp=new run=new message=\"mcp http authentication rejected\" status=401 server=transient\n",
            "timestamp=new run=new message=\"mcp connect failed\" server=canva status.status=needs_auth status.error=Unauthorized\n",
            "timestamp=new run=new message=\"mcp connect failed\" server=unavailable status.status=failed\n",
            "timestamp=later run=new message=\"mcp disconnected\" server=time reason=finished\n",
        );
        assert_eq!(
            opencode_mcp_evidence(log, "/office A/agents/test/.opencode"),
            vec![
                ("new", "time", McpConnectionEvidence::Connected),
                ("new", "canva", McpConnectionEvidence::NeedsAuth),
                ("later", "time", McpConnectionEvidence::Disconnected),
            ]
        );
    }
}
