use super::*;

pub(crate) enum Maintenance<'a> {
    Compact,
    Clear,
    VoiceClear(&'a str),
}

/// All UI entry points for a bare command share the maintenance receipt.
pub(crate) fn request_compact(
    state: &AppState,
    id: &str,
) -> anyhow::Result<md_db::OutboundQueueItem> {
    let provider = state
        .resolve_agent_provider(None, id)
        .ok_or_else(|| anyhow::anyhow!("Unknown provider"))?;
    let command = compaction_command_for_provider(&provider, "")
        .ok_or_else(|| anyhow::anyhow!("Compaction unavailable"))?;
    if state.pty.info(&format!("pty-{id}")).is_none() {
        anyhow::bail!("No active terminal for compaction");
    }
    let item = enqueue_maintenance_command(
        state,
        id,
        &provider,
        command,
        Maintenance::Compact,
        false,
        now_ms(),
    )?;
    if matches!(
        item.state,
        md_db::QueueItemState::Uncertain | md_db::QueueItemState::Stuck
    ) {
        anyhow::bail!("Check the existing compaction in the agent queue before continuing");
    }
    Ok(item)
}

pub(crate) fn enqueue_maintenance_command(
    state: &AppState,
    agent_id: &str,
    provider: &str,
    command: String,
    action: Maintenance<'_>,
    front: bool,
    now: u64,
) -> Result<md_db::OutboundQueueItem, md_db::DbError> {
    let (kind, tag, source, stream) = match action {
        Maintenance::Compact => (QueueItemKind::Compact, "compact", "server-compact", None),
        Maintenance::Clear => (QueueItemKind::SwitchClear, "clear", "server-clear", None),
        Maintenance::VoiceClear(stream) => (
            QueueItemKind::SwitchClear,
            "clear",
            "server-clear",
            Some(stream),
        ),
    };
    let agy = kind == QueueItemKind::Compact && matches!(provider, "agy" | "antigravity");
    let terminal = (kind == QueueItemKind::Compact)
        .then(|| state.pty.info(&format!("pty-{agent_id}")))
        .flatten();
    if kind == QueueItemKind::Compact && terminal.is_none() {
        return Err(md_db::DbError::MissingTerminal);
    }
    let meta = terminal.as_ref().map(|pty| {
        let session = agy.then(|| state.hooks.session_by_id.lock().get(agent_id).cloned()).flatten();
        let work = state.hooks.proof.lock().compact_work_at(agent_id);
        serde_json::json!({"agyConversation":session, "compactWorkAt":work, "compactStream":pty.stream_id})
    });
    state.delivery.enqueue_and_notify(
        state,
        EnqueueRequest {
            agent_id: agent_id.to_string(),
            kind,
            priority: if front && !agy { Some(1) } else { None },
            text: command,
            source: source.to_string(),
            provider_hint: Some(if agy { "antigravity" } else { provider }.to_owned()),
            precondition: stream
                .or_else(|| {
                    terminal
                        .as_ref()
                        .filter(|_| agy)
                        .map(|p| p.stream_id.as_str())
                })
                .map(|id| format!("pty-stream:{id}")),
            dedupe_key: Some(match stream {
                Some(id) => format!("{tag}:{agent_id}:{id}"),
                None => format!("{tag}:{agent_id}"),
            }),
            meta_json: meta,
            now_ms: now as i64,
        },
    )
}
