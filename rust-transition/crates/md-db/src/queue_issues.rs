use super::*;

/// Read-only, bounded diagnostics. Never select message text, receipts, metadata
/// or raw errors (which may contain private provider output).
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct QueueIssue {
    agent_id: String,
    state: String,
    kind: String,
    attempts: i64,
    updated_at: i64,
    reason: String,
}

impl PersistStore {
    pub fn queue_issues(&self) -> Result<Vec<QueueIssue>, DbError> {
        let mut query = self.conn.prepare(
            "SELECT agent_id, state, kind, attempts, updated_at,
                    CASE WHEN last_error = 'delivery-uncertain' THEN 'interrupted'
                    WHEN last_error IN ('draft-in-box','still-in-box','terminal-not-ready',
                        'workspace-trust','ask-open','prompt-on-screen','turn-open','compacting',
                        'compact-unconfirmed','presses-refused','interrupted')
                    THEN last_error ELSE 'unknown' END
             FROM outbound_queue WHERE state IN ('stuck','uncertain')
             ORDER BY state = 'uncertain' DESC, updated_at DESC, id LIMIT 20",
        )?;
        let rows = query.query_map([], |row| {
            Ok(QueueIssue {
                agent_id: row.get(0)?,
                state: row.get(1)?,
                kind: QueueItemKind::parse(&row.get::<_, String>(2)?)
                    .as_str()
                    .into(),
                attempts: row.get(3)?,
                updated_at: row.get(4)?,
                reason: row.get(5)?,
            })
        })?;
        Ok(rows.collect::<Result<_, _>>()?)
    }

    /// Counts active queue states and reads the latest receipt for a transport.
    pub fn outbound_health(&self, proof: &str) -> Result<([i64; 4], Option<i64>), DbError> {
        Ok(self.conn.query_row(
            "SELECT count(CASE WHEN state = 'queued' THEN 1 END),
                    count(CASE WHEN state = 'delivering' THEN 1 END),
                    count(CASE WHEN state = 'uncertain' THEN 1 END),
                    count(CASE WHEN state = 'stuck' THEN 1 END),
                    (SELECT max(created_at) FROM sent_receipts WHERE proof = ?1)
             FROM outbound_queue WHERE state IN ('queued', 'delivering', 'uncertain', 'stuck')",
            [proof],
            |row| {
                Ok((
                    [row.get(0)?, row.get(1)?, row.get(2)?, row.get(3)?],
                    row.get(4)?,
                ))
            },
        )?)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn queue_issues_limit_prioritizes_uncertain_and_keeps_secrets_out() {
        let db = PersistStore::open_in_memory().unwrap();
        for n in 0..23 {
            let id = format!("agent-{n}");
            let item = db
                .enqueue_outbound(EnqueueRequest {
                    agent_id: id.clone(),
                    kind: QueueItemKind::Compact,
                    text: "private text".into(),
                    source: "server-compact".into(),
                    provider_hint: None,
                    precondition: None,
                    priority: None,
                    dedupe_key: None,
                    meta_json: Some(serde_json::json!({"secret":"private"})),
                    now_ms: n,
                })
                .unwrap();
            db.claim_next_outbound(&id, n).unwrap();
            if n == 0 {
                db.hold_outbound_uncertain(&item.id, "compact-unconfirmed", n)
                    .unwrap();
                assert!(!db.promote_outbound_now(&item.id, n).unwrap());
                assert!(!db.update_outbound_text(&item.id, "/compact", n).unwrap());
            } else {
                let reason = if n == 22 {
                    "draft-in-box"
                } else {
                    "private provider output"
                };
                db.reschedule_outbound(&item.id, n, Some(reason), true, n)
                    .unwrap();
            }
        }
        let rows = db.queue_issues().unwrap();
        assert_eq!(rows.len(), 20);
        assert_eq!(rows[0].agent_id, "agent-0");
        assert_eq!(rows[0].reason, "compact-unconfirmed");
        assert_eq!(rows[1].reason, "draft-in-box");
        assert_eq!(rows[2].reason, "unknown");
        assert!(!serde_json::to_string(&rows).unwrap().contains("private"));
    }
}
