use super::*;

impl PersistStore {
    /// A failed restore must never silently accept new writes into a scratch database.
    pub fn offline() -> Result<Self, DbError> {
        let conn = Connection::open_in_memory()?;
        conn.pragma_update(None, "query_only", true)?;
        Ok(Self { conn })
    }

    pub fn ready(&self) -> bool {
        self.conn
            .query_row(
                "SELECT count(*) FROM (SELECT id FROM outbound_queue LIMIT 1)",
                [],
                |_| Ok(()),
            )
            .is_ok()
    }

    pub fn clear_all(&self) -> Result<(), DbError> {
        self.stage_reset(None)?.commit()?;
        Ok(())
    }

    pub fn stage_reset(&self, marker: Option<&str>) -> Result<rusqlite::Transaction<'_>, DbError> {
        let tx = self.conn.unchecked_transaction()?;
        tx.execute_batch(
            "DELETE FROM kv;
             DELETE FROM command_history;
             DELETE FROM outbound_queue;
             DELETE FROM inbox_delivery;
             DELETE FROM sent_receipts;
             DELETE FROM agent_ephemeral_state;
             DELETE FROM scheduled_occurrences;
             DELETE FROM orders;",
        )?;
        if let Some(marker) = marker {
            self.set_kv("office.resetCommit", &serde_json::json!(marker))?;
        }
        Ok(tx)
    }

    pub fn reset_committed(path: &Path, marker: &str) -> Result<bool, DbError> {
        let db = Self {
            conn: Connection::open_with_flags(path, rusqlite::OpenFlags::SQLITE_OPEN_READ_ONLY)?,
        };
        Ok(db
            .get_kv("office.resetCommit")?
            .as_ref()
            .and_then(serde_json::Value::as_str)
            == Some(marker))
    }

    /// SQLite reads a consistent snapshot including committed WAL frames, even
    /// if another connection still holds a read transaction on an older view.
    pub fn snapshot_to(&self, destination: &Path) -> Result<(), DbError> {
        self.conn
            .execute("VACUUM INTO ?1", [destination.to_string_lossy()])?;
        Ok(())
    }
}
