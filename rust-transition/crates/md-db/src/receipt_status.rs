//! Narrow, indexed lookup for Office task history and the existing wake poller.
use crate::{DbError, PersistStore};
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

impl PersistStore {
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
