//! Durable ownership of an inbox message, independent of queue retries.

use crate::{DbError, PersistStore, QueueItemState};
use rusqlite::{OptionalExtension, params};

#[derive(Debug, PartialEq, Eq)]
pub enum ProviderClaim {
    Send,
    AlreadyAccepted,
    Unavailable,
}

impl PersistStore {
    pub(super) fn migrate_inbox_delivery(conn: &rusqlite::Connection) -> Result<(), DbError> {
        conn.execute_batch(
            "BEGIN;
             CREATE TABLE inbox_delivery (
                agent_id TEXT NOT NULL,
                message_id TEXT NOT NULL,
                state TEXT NOT NULL CHECK (state IN ('manual', 'sending', 'admitted', 'consumed', 'legacy')),
                queue_id TEXT UNIQUE,
                session_id TEXT,
                PRIMARY KEY (agent_id, message_id)
             );
             INSERT OR IGNORE INTO inbox_delivery(agent_id, message_id, state, queue_id)
             SELECT agent_id, substr(dedupe_key, length(agent_id) + 8), 'legacy', id
             FROM outbound_queue
             WHERE precondition = 'inbox-nonempty'
               AND substr(dedupe_key, 1, length(agent_id) + 7) = 'inbox:' || agent_id || ':'
               AND (state IN ('delivering', 'delivered', 'uncertain')
                    OR json_extract(meta_json, '$.admissionUncertain') = 1)
             ORDER BY updated_at DESC;
             PRAGMA user_version = 5;
             COMMIT;",
        )?;
        Ok(())
    }

    /// Claims the inbox receipt and returns the IDs of any redundant queued wakes.
    /// None means the message already belongs to the provider or was acknowledged.
    pub fn claim_manual_inbox(&self, agent: &str, message: &str) -> Result<Option<Vec<String>>, DbError> {
        let transaction = self.conn.unchecked_transaction()?;
        let claimed = transaction.execute(
            "INSERT INTO inbox_delivery(agent_id, message_id, state) VALUES (?1, ?2, 'manual')
             ON CONFLICT(agent_id, message_id) DO UPDATE SET state = 'manual'
             WHERE state = 'manual'",
            params![agent, message],
        )?;
        if claimed == 0 {
            return Ok(None);
        }
        let cancelled = {
            let key = format!("inbox:{agent}:{message}");
            let mut stmt = transaction.prepare(
                "DELETE FROM outbound_queue
                 WHERE agent_id = ?1 AND dedupe_key = ?2
                   AND kind = 'inbox_wake' AND precondition = 'inbox-nonempty'
                   AND state = 'queued'
                   AND NOT EXISTS (SELECT 1 FROM inbox_delivery WHERE queue_id = outbound_queue.id)
                 RETURNING id",
            )?;
            stmt.query_map(params![agent, key], |row| row.get(0))?
                .collect::<Result<Vec<_>, _>>()?
        };
        transaction.commit()?;
        Ok(Some(cancelled))
    }

    pub fn inbox_claimed_manually(&self, agent: &str, message: &str) -> Result<bool, DbError> {
        Ok(self.conn.query_row(
            "SELECT EXISTS (SELECT 1 FROM inbox_delivery
             WHERE agent_id = ?1 AND message_id = ?2 AND queue_id IS NULL)",
            params![agent, message],
            |row| row.get(0),
        )?)
    }

    pub fn can_claim_manual_inbox(&self, agent: &str, message: &str) -> Result<bool, DbError> {
        Ok(self.conn.query_row(
            "SELECT NOT EXISTS (SELECT 1 FROM inbox_delivery
             WHERE agent_id = ?1 AND message_id = ?2 AND state != 'manual')",
            params![agent, message],
            |row| row.get(0),
        )?)
    }

    /// Retain the receipt so a lost acknowledgement response can be retried.
    pub fn acknowledge_manual_inbox(&self, agent: &str, message: &str) -> Result<bool, DbError> {
        Ok(self.conn.execute(
            "UPDATE inbox_delivery SET state = 'consumed'
             WHERE agent_id = ?1 AND message_id = ?2 AND queue_id IS NULL
               AND state IN ('manual', 'consumed')",
            params![agent, message],
        )? > 0)
    }

    pub fn provider_owns_outbound(&self, queue: &str) -> Result<bool, DbError> {
        Ok(self.conn.query_row(
            "SELECT EXISTS (SELECT 1 FROM inbox_delivery WHERE queue_id = ?1)",
            [queue],
            |row| row.get(0),
        )?)
    }

    /// Persist the attempted session before any request can submit text.
    pub fn claim_provider_inbox(
        &self,
        agent: &str,
        message: &str,
        queue: &str,
        session: &str,
    ) -> Result<ProviderClaim, DbError> {
        let inserted = self.conn.execute(
            "INSERT OR IGNORE INTO inbox_delivery(agent_id, message_id, state, queue_id, session_id)
             VALUES (?1, ?2, 'sending', ?3, ?4)",
            params![agent, message, queue, session],
        )?;
        if inserted > 0 {
            return Ok(ProviderClaim::Send);
        }
        let state: Option<String> = self
            .conn
            .query_row(
                "SELECT state FROM inbox_delivery
             WHERE agent_id = ?1 AND message_id = ?2 AND queue_id = ?3 AND session_id = ?4",
                params![agent, message, queue, session],
                |row| row.get(0),
            )
            .optional()?;
        Ok(match state.as_deref() {
            Some("sending") => ProviderClaim::Send,
            Some("admitted" | "consumed") => ProviderClaim::AlreadyAccepted,
            _ => ProviderClaim::Unavailable,
        })
    }

    pub fn admit_provider_inbox(&self, queue: &str) -> Result<(), DbError> {
        self.conn.execute(
            "UPDATE inbox_delivery SET state = 'admitted' WHERE queue_id = ?1 AND state = 'sending'",
            [queue],
        )?;
        Ok(())
    }

    pub fn consume_provider_inbox(
        &self,
        agent: &str,
        queue: &str,
        session: &str,
    ) -> Result<Option<String>, DbError> {
        Ok(self
            .conn
            .query_row(
                "UPDATE inbox_delivery SET state = 'consumed', session_id = ?3
             WHERE agent_id = ?1 AND queue_id = ?2
               AND (session_id = ?3 OR state = 'legacy')
             RETURNING message_id",
                params![agent, queue, session],
                |row| row.get(0),
            )
            .optional()?)
    }

    pub fn settle_consumed_queue(&self, agent: &str, queue: &str, now: i64) -> Result<(), DbError> {
        let Some((state, _, _)) = self.outbound_delivery_status(agent, queue)? else {
            return Ok(());
        };
        let claimed = QueueItemState::parse(&state);
        if matches!(
            claimed,
            QueueItemState::Queued
                | QueueItemState::Delivering
                | QueueItemState::Stuck
                | QueueItemState::Uncertain
        ) {
            self.record_outbound_delivery(
                queue,
                claimed,
                "submitted",
                "opencode-inbox-consumed",
                now,
            )?;
        }
        Ok(())
    }

    pub fn provider_inbox_receipt(
        &self,
        agent: &str,
        queue: &str,
    ) -> Result<Option<(bool, Option<String>)>, DbError> {
        Ok(self
            .conn
            .query_row(
                "SELECT state = 'consumed', session_id FROM inbox_delivery
             WHERE agent_id = ?1 AND queue_id = ?2",
                params![agent, queue],
                |row| Ok((row.get(0)?, row.get(1)?)),
            )
            .optional()?)
    }

    pub fn pending_provider_inbox(&self) -> Result<Vec<(String, String, String)>, DbError> {
        let mut stmt = self.conn.prepare(
            "SELECT agent_id, queue_id, session_id FROM inbox_delivery
             WHERE state IN ('sending', 'admitted')",
        )?;
        Ok(stmt
            .query_map([], |row| Ok((row.get(0)?, row.get(1)?, row.get(2)?)))?
            .collect::<Result<Vec<_>, _>>()?)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::{EnqueueRequest, QueueItemKind};

    #[test]
    fn migrating_uncertain_handoffs_keeps_ownership() {
        let db = PersistStore::open_in_memory().unwrap();
        let row = db
            .enqueue_outbound(EnqueueRequest {
                agent_id: "designer".into(),
                kind: QueueItemKind::InboxWake,
                priority: None,
                text: "Review the proof".into(),
                source: "server-enqueue".into(),
                provider_hint: Some("opencode".into()),
                precondition: Some("inbox-nonempty".into()),
                dedupe_key: Some("inbox:designer:proof-1".into()),
                meta_json: None,
                now_ms: 10,
            })
            .unwrap();
        db.claim_next_outbound("designer", 10).unwrap().unwrap();
        db.note_uncertain_admission(&row.id).unwrap();
        db.reschedule_outbound(&row.id, 20, None, false, 10)
            .unwrap();

        db.conn
            .execute_batch("DROP TABLE inbox_delivery; PRAGMA user_version = 4;")
            .unwrap();
        PersistStore::migrate_inbox_delivery(&db.conn).unwrap();
        assert!(db.claim_manual_inbox("designer", "proof-1").unwrap().is_none());
        assert!(!db.cancel_outbound(&row.id).unwrap());
        assert_eq!(
            db.consume_provider_inbox("designer", &row.id, "ses_original")
                .unwrap()
                .as_deref(),
            Some("proof-1"),
        );
        assert_eq!(
            db.provider_inbox_receipt("designer", &row.id).unwrap(),
            Some((true, Some("ses_original".into())))
        );
    }
}
