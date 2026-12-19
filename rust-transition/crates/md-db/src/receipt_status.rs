//! Narrow, indexed lookup for Office task history and the existing wake poller.
use crate::{DbError, OutboundQueueItem, PersistStore, QueueItemKind, map_outbound_row};
use rusqlite::{OptionalExtension, params};

#[derive(serde::Serialize, Debug)]
#[serde(rename_all = "camelCase")]
pub struct ReceiptStatus {
    pub state: String,
    pub attempts: i64,
    pub updated_at: i64,
    pub due: i64,
    pub submitted: bool,
    pub ownership: Option<String>,
}

impl OutboundQueueItem {
    pub fn is_voice_request(&self) -> bool {
        self.agent_id == "god" && self.kind == QueueItemKind::Human
            && self.dedupe_key.as_deref().is_some_and(|k| k.starts_with("voice:"))
    }
}

impl PersistStore {
    // Keep only the receipt for a withdrawn voice order. Dropping the key
    // here would allow an old request to run again after a restart.
    pub fn cancel_outbound(&self, id: &str) -> Result<bool, DbError> {
        let withdrawn = self.conn.execute(
            "UPDATE outbound_queue
             SET text = '', meta_json = NULL, state = 'failed', updated_at = ?2,
                 last_error = CASE WHEN state = 'uncertain' OR json_extract(meta_json,'$.admissionUncertain') = 1
                     THEN 'voice-withdrawn-uncertain' ELSE 'voice-cancelled' END
             WHERE id = ?1 AND agent_id = 'god' AND kind = 'human' AND dedupe_key GLOB 'voice:*'
               AND state IN ('queued', 'stuck', 'uncertain')
               AND NOT EXISTS (SELECT 1 FROM inbox_delivery WHERE queue_id = ?1)",
            params![id, crate::chrono_now_ms()],
        )?;
        if withdrawn > 0 {
            return Ok(true);
        }
        let changed = self
            .conn
            .execute("DELETE FROM outbound_queue WHERE id = ?1 AND state IN ('queued', 'stuck', 'uncertain')
             AND NOT EXISTS (SELECT 1 FROM inbox_delivery WHERE queue_id = ?1)", [id])?;
        Ok(changed > 0)
    }

    // Voice follow-ups use the same floor-local queue after a reconnect.
    pub fn voice_request(&self, id: Option<&str>) -> Result<Option<OutboundQueueItem>, DbError> {
        Ok(self.conn.query_row(
            "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                    dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                    created_at, updated_at
             FROM outbound_queue WHERE agent_id = 'god' AND kind = 'human'
                 AND dedupe_key GLOB 'voice:*' AND (?1 IS NULL OR id = ?1)
             ORDER BY rowid DESC LIMIT 1",
            [id], map_outbound_row,
        ).optional()?)
    }

    pub fn receipt_status(
        &self,
        agent: &str,
        receipt: &str,
    ) -> Result<Option<ReceiptStatus>, DbError> {
        Ok(self.conn.query_row(
            "SELECT coalesce(q.state,'inbox'), coalesce(q.attempts,0), coalesce(q.updated_at,0), coalesce(q.next_attempt_at,0),
                (json_extract(q.meta_json,'$.submittedAt') IS NOT NULL OR coalesce(json_extract(q.meta_json,'$.admissionUncertain'),0)=1),
                d.state
            FROM (SELECT 1) AS seed
            LEFT JOIN inbox_delivery d ON d.agent_id=?1 AND d.message_id=?2
            LEFT JOIN outbound_queue q ON q.agent_id=?1 AND q.dedupe_key=?3
            WHERE d.state IS NOT NULL OR q.state IS NOT NULL
            ORDER BY q.updated_at DESC, q.id DESC LIMIT 1",
            params![agent,receipt,format!("inbox:{agent}:{receipt}")],
            |row|Ok(ReceiptStatus{state:row.get(0)?,attempts:row.get(1)?,updated_at:row.get(2)?,due:row.get(3)?,submitted:row.get(4)?,ownership:row.get(5)?})
        ).optional()?)
    }
}
