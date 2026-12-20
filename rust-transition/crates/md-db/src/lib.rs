//! SQLite persistence store mirroring `PersistStore` (`harness.db`) from Munder Difflin 0.5.10.

mod inbox_delivery;
mod receipt_status;
pub use receipt_status::ReceiptStatus;
mod recovery;
pub use inbox_delivery::ProviderClaim;
pub mod provider_dbs;
pub mod voice_notes;

use rusqlite::{Connection, OptionalExtension, params};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::path::Path;
use std::sync::atomic::{AtomicU64, Ordering};
use thiserror::Error;

pub const COMMAND_HISTORY_LIMIT: usize = 5000;
static ID_SEQ: AtomicU64 = AtomicU64::new(1);

fn next_id(prefix: &str, now_ms: i64) -> String {
    let seq = ID_SEQ.fetch_add(1, Ordering::Relaxed);
    format!("{prefix}-{now_ms}-{seq}")
}

#[derive(Debug, Error)]
pub enum DbError {
    #[error("sqlite error: {0}")]
    Sqlite(#[from] rusqlite::Error),
    #[error("json error: {0}")]
    Json(#[from] serde_json::Error),
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct CommandHistoryEntry {
    pub id: i64,
    pub agent_id: String,
    pub cwd: Option<String>,
    pub text: String,
    pub ts: i64,
}

/// Delivery item category determining default queue ordering.
#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum QueueItemKind {
    Seed,
    Control,
    SwitchClear,
    Compact,
    Human,
    Webhook,
    Slack,
    InboxWake,
}

impl QueueItemKind {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Seed => "seed",
            Self::Control => "control",
            Self::SwitchClear => "switch_clear",
            Self::Compact => "compact",
            Self::Human => "human",
            Self::Webhook => "webhook",
            Self::Slack => "slack",
            Self::InboxWake => "inbox_wake",
        }
    }

    pub fn parse(raw: &str) -> Self {
        match raw {
            "seed" => Self::Seed,
            "control" => Self::Control,
            "switch_clear" => Self::SwitchClear,
            "compact" => Self::Compact,
            "human" => Self::Human,
            "webhook" => Self::Webhook,
            "slack" => Self::Slack,
            _ => Self::InboxWake,
        }
    }

    pub fn default_priority(self) -> i64 {
        match self {
            Self::Seed => 10,
            Self::Control => 20,
            Self::SwitchClear => 30,
            Self::Compact => 40,
            Self::Human => 50,
            Self::Webhook => 60,
            Self::Slack => 70,
            Self::InboxWake => 80,
        }
    }
}

/// Lifecycle state of an `outbound_queue` row.
#[derive(Debug, Clone, Copy, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "snake_case")]
pub enum QueueItemState {
    Queued,
    Delivering,
    Uncertain,
    Stuck,
    Delivered,
    Failed,
}

impl QueueItemState {
    pub fn as_str(self) -> &'static str {
        match self {
            Self::Queued => "queued",
            Self::Delivering => "delivering",
            Self::Uncertain => "uncertain",
            Self::Stuck => "stuck",
            Self::Delivered => "delivered",
            Self::Failed => "failed",
        }
    }

    pub fn parse(raw: &str) -> Self {
        match raw {
            "delivering" => Self::Delivering,
            "uncertain" => Self::Uncertain,
            "stuck" => Self::Stuck,
            "delivered" => Self::Delivered,
            "failed" => Self::Failed,
            _ => Self::Queued,
        }
    }
}

/// Parameters for inserting an item into `outbound_queue`.
#[derive(Debug, Clone)]
pub struct EnqueueRequest {
    pub agent_id: String,
    pub kind: QueueItemKind,
    pub priority: Option<i64>,
    pub text: String,
    pub source: String,
    pub provider_hint: Option<String>,
    pub precondition: Option<String>,
    pub dedupe_key: Option<String>,
    pub meta_json: Option<Value>,
    pub now_ms: i64,
}

/// Durable outbound message row persisted in SQLite.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct OutboundQueueItem {
    pub id: String,
    pub agent_id: String,
    pub kind: QueueItemKind,
    pub priority: i64,
    pub text: String,
    pub source: String,
    pub provider_hint: Option<String>,
    pub precondition: Option<String>,
    pub dedupe_key: Option<String>,
    pub state: QueueItemState,
    pub attempts: i64,
    pub next_attempt_at: i64,
    pub last_error: Option<String>,
    pub meta_json: Option<Value>,
    pub created_at: i64,
    pub updated_at: i64,
}

/// Durable user order linking a prompt to God, child tasks, blockers, and deliverables.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct OrderRecord {
    pub id: String,
    pub prompt: String,
    pub source: String,
    pub status: String,
    pub token_cap: i64,
    pub created_at: i64,
    pub updated_at: i64,
}

/// Delivery receipt recorded when an outbound item is accepted by a PTY.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq, Eq)]
#[serde(rename_all = "camelCase")]
pub struct SentReceipt {
    pub id: String,
    pub agent_id: String,
    pub dedupe_key: Option<String>,
    pub kind: QueueItemKind,
    pub outcome: String,
    pub proof: String,
    pub chars: usize,
    pub created_at: i64,
}

/// Queue state, delivery proof, and delivery outcome, in that order.
pub type OutboundDeliveryStatus = (String, Option<String>, Option<String>);

/// ACP evidence from the session that owns the queue item.
#[derive(Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AcpPromptTiming {
    pub model: Option<String>,
    pub effort: Option<String>,
    pub warm_process_reused: bool,
    pub ready_at: u64,
    pub consumed_at: Option<u64>,
    pub first_text_at: Option<u64>,
}

/// Timing metadata only. Prompt and tool contents are omitted from diagnostics.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OutboundTiming {
    pub queue_id: String,
    pub agent_id: String,
    pub kind: QueueItemKind,
    pub state: QueueItemState,
    pub attempts: i64,
    pub created_at: u64,
    pub input_bytes: u64,
    pub submitted_at: Option<u64>,
    pub submitted_bytes: Option<u64>,
    pub admitted_at: Option<u64>,
    #[serde(skip)]
    pub session_id: Option<String>,
    #[serde(skip)]
    pub dedupe_key: Option<String>,
    #[serde(skip)]
    pub acp_timing: Option<AcpPromptTiming>,
}

pub struct PersistStore {
    conn: Connection,
}

impl PersistStore {
    pub fn open(path: impl AsRef<Path>) -> Result<Self, DbError> {
        if let Some(parent) = path.as_ref().parent() {
            std::fs::create_dir_all(parent).ok();
        }
        let conn = Connection::open(path)?;
        Self::init_conn(conn)
    }

    pub fn open_in_memory() -> Result<Self, DbError> {
        let conn = Connection::open_in_memory()?;
        Self::init_conn(conn)
    }

    fn init_conn(conn: Connection) -> Result<Self, DbError> {
        conn.pragma_update(None, "journal_mode", "WAL")?;
        conn.pragma_update(None, "synchronous", "NORMAL")?;
        conn.pragma_update(None, "busy_timeout", 5000)?;
        conn.pragma_update(None, "foreign_keys", "ON")?;

        let version: i64 = conn.pragma_query_value(None, "user_version", |r| r.get(0))?;
        if version < 1 {
            conn.execute_batch(
                "
                BEGIN;
                CREATE TABLE IF NOT EXISTS kv (
                    key        TEXT PRIMARY KEY,
                    value      TEXT NOT NULL,
                    updated_at INTEGER NOT NULL
                );
                CREATE TABLE IF NOT EXISTS command_history (
                    id       INTEGER PRIMARY KEY AUTOINCREMENT,
                    agent_id TEXT NOT NULL,
                    cwd      TEXT,
                    text     TEXT NOT NULL,
                    ts       INTEGER NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_ch_agent_ts ON command_history(agent_id, ts DESC);
                PRAGMA user_version = 1;
                COMMIT;
                ",
            )?;
        }
        if version < 2 {
            conn.execute_batch(
                "
                BEGIN;
                CREATE TABLE IF NOT EXISTS outbound_queue (
                    id              TEXT PRIMARY KEY,
                    agent_id        TEXT NOT NULL,
                    kind            TEXT NOT NULL,
                    priority        INTEGER NOT NULL DEFAULT 50,
                    text            TEXT NOT NULL,
                    source          TEXT NOT NULL DEFAULT 'server',
                    provider_hint   TEXT,
                    precondition    TEXT,
                    dedupe_key      TEXT,
                    state           TEXT NOT NULL DEFAULT 'queued',
                    attempts        INTEGER NOT NULL DEFAULT 0,
                    next_attempt_at INTEGER NOT NULL DEFAULT 0,
                    last_error      TEXT,
                    meta_json       TEXT,
                    created_at      INTEGER NOT NULL,
                    updated_at      INTEGER NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_oq_agent_state_prio
                    ON outbound_queue(agent_id, state, priority ASC, next_attempt_at ASC, created_at ASC);
                CREATE INDEX IF NOT EXISTS idx_oq_dedupe
                    ON outbound_queue(agent_id, dedupe_key);

                CREATE TABLE IF NOT EXISTS sent_receipts (
                    id         TEXT PRIMARY KEY,
                    agent_id   TEXT NOT NULL,
                    dedupe_key TEXT,
                    kind       TEXT NOT NULL,
                    outcome    TEXT NOT NULL,
                    proof      TEXT NOT NULL,
                    chars      INTEGER NOT NULL DEFAULT 0,
                    created_at INTEGER NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_sr_agent_created
                    ON sent_receipts(agent_id, created_at DESC);

                CREATE TABLE IF NOT EXISTS agent_ephemeral_state (
                    agent_id   TEXT NOT NULL,
                    key        TEXT NOT NULL,
                    value_json TEXT NOT NULL,
                    updated_at INTEGER NOT NULL,
                    PRIMARY KEY (agent_id, key)
                );
                PRAGMA user_version = 2;
                COMMIT;
                ",
            )?;
        }

        if version < 3 {
            conn.execute_batch(
                "
                BEGIN;
                CREATE TABLE IF NOT EXISTS scheduled_occurrences (
                    id          TEXT PRIMARY KEY,
                    mission_id  TEXT NOT NULL,
                    due_at      INTEGER NOT NULL,
                    target      TEXT NOT NULL,
                    outcome     TEXT NOT NULL,
                    accepted_at INTEGER NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_so_mission ON scheduled_occurrences(mission_id, due_at DESC);
                PRAGMA user_version = 3;
                COMMIT;
                ",
            )?;
        }

        if version < 4 {
            conn.execute_batch(
                "
                BEGIN;
                CREATE TABLE IF NOT EXISTS orders (
                    id          TEXT PRIMARY KEY,
                    prompt      TEXT NOT NULL,
                    source      TEXT NOT NULL DEFAULT 'human',
                    status      TEXT NOT NULL DEFAULT 'queued',
                    token_cap   INTEGER NOT NULL DEFAULT 0,
                    created_at  INTEGER NOT NULL,
                    updated_at  INTEGER NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
                PRAGMA user_version = 4;
                COMMIT;
                ",
            )?;
        }

        if version < 5 {
            Self::migrate_inbox_delivery(&conn)?;
        }

        conn.execute_batch(
            "CREATE TABLE IF NOT EXISTS voice_notes(id TEXT PRIMARY KEY, updated_at INTEGER NOT NULL, document TEXT NOT NULL);
             CREATE INDEX IF NOT EXISTS idx_oq_active ON outbound_queue(priority, created_at)
               WHERE state IN ('queued', 'delivering', 'uncertain', 'stuck');
             CREATE INDEX IF NOT EXISTS idx_oq_recent ON outbound_queue(created_at DESC);",
        )?;
        let store = Self { conn };
        store.scrub_external_services()?;
        store.trim_history()?;
        Ok(store)
    }

    /// Remove any legacy `harnessmd.com` / PostHog / cloud-relay state if an
    /// existing `harness.db` from desktop Munder Difflin is opened locally.
    fn scrub_external_services(&self) -> Result<(), DbError> {
        self.conn.execute(
            "DELETE FROM kv
             WHERE key LIKE 'cloud.%'
                OR key LIKE 'relay.%'
                OR key LIKE 'teams.%'
                OR key LIKE 'license.%'
                OR key LIKE 'licence.%'
                OR key LIKE 'connections.%'
                OR key LIKE 'analytics.%'
                OR key LIKE 'telemetry.%'
                OR key LIKE 'update.%'
                OR lower(value) LIKE '%harnessmd.com%'
                OR lower(value) LIKE '%us.i.posthog.com%'",
            [],
        )?;
        Ok(())
    }

    fn is_disallowed_kv(key: &str, encoded: &str) -> bool {
        let key_lc = key.to_ascii_lowercase();
        let val_lc = encoded.to_ascii_lowercase();
        const PREFIXES: &[&str] = &[
            "cloud.",
            "relay.",
            "teams.",
            "license.",
            "licence.",
            "connections.",
            "analytics.",
            "telemetry.",
            "update.",
        ];
        PREFIXES.iter().any(|p| key_lc.starts_with(p))
            || val_lc.contains("harnessmd.com")
            || val_lc.contains("us.i.posthog.com")
    }

    pub fn get_kv(&self, key: &str) -> Result<Option<serde_json::Value>, DbError> {
        let raw: Option<String> = self
            .conn
            .query_row("SELECT value FROM kv WHERE key = ?", params![key], |r| r.get(0))
            .optional()?;
        Ok(raw.and_then(|s| serde_json::from_str(&s).ok()))
    }

    pub fn set_kv(&self, key: &str, value: &serde_json::Value) -> Result<(), DbError> {
        let encoded = serde_json::to_string(value)?;
        if Self::is_disallowed_kv(key, &encoded) {
            return Ok(());
        }
        let now = chrono_now_ms();
        self.conn.execute(
            "INSERT INTO kv (key, value, updated_at) VALUES (?, ?, ?)
             ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
            params![key, encoded, now],
        )?;
        Ok(())
    }

    pub fn add_history(&self, agent_id: &str, cwd: Option<&str>, text: &str) -> Result<(), DbError> {
        let trimmed = text.trim();
        if trimmed.is_empty() || agent_id.is_empty() {
            return Ok(());
        }
        self.conn.execute(
            "INSERT INTO command_history (agent_id, cwd, text, ts) VALUES (?, ?, ?, ?)",
            params![agent_id, cwd, trimmed, chrono_now_ms()],
        )?;
        self.trim_history()?;
        Ok(())
    }

    pub fn list_history(
        &self,
        agent_id: Option<&str>,
        limit: usize,
    ) -> Result<Vec<CommandHistoryEntry>, DbError> {
        let lim = limit.clamp(1, 500) as i64;
        if let Some(id) = agent_id {
            let mut stmt = self.conn.prepare(
                "SELECT id, agent_id, cwd, text, ts
                 FROM command_history WHERE agent_id = ?
                 ORDER BY id DESC LIMIT ?",
            )?;
            let rows = stmt
                .query_map(params![id, lim], map_history_row)?
                .collect::<Result<Vec<_>, _>>()?;
            Ok(rows)
        } else {
            let mut stmt = self.conn.prepare(
                "SELECT id, agent_id, cwd, text, ts
                 FROM command_history ORDER BY id DESC LIMIT ?",
            )?;
            let rows = stmt
                .query_map(params![lim], map_history_row)?
                .collect::<Result<Vec<_>, _>>()?;
            Ok(rows)
        }
    }

    pub fn search_history(
        &self,
        query: &str,
        limit: usize,
    ) -> Result<Vec<CommandHistoryEntry>, DbError> {
        let lim = limit.clamp(1, 500) as i64;
        let pattern = format!("%{query}%");
        let mut stmt = self.conn.prepare(
            "SELECT id, agent_id, cwd, text, ts
             FROM command_history WHERE text LIKE ?
             ORDER BY id DESC LIMIT ?",
        )?;
        let rows = stmt
            .query_map(params![pattern, lim], map_history_row)?
            .collect::<Result<Vec<_>, _>>()?;
        Ok(rows)
    }

    fn trim_history(&self) -> Result<(), DbError> {
        self.conn.execute(
            "DELETE FROM command_history
             WHERE id <= (SELECT id FROM command_history ORDER BY id DESC LIMIT 1 OFFSET ?)",
            params![COMMAND_HISTORY_LIMIT as i64],
        )?;
        Ok(())
    }

    pub fn outbound_agent(&self, id: &str) -> Result<Option<String>, DbError> {
        Ok(self.conn.query_row(
            "SELECT agent_id FROM outbound_queue WHERE id = ?1", [id], |row| row.get(0),
        ).optional()?)
    }

    /// Looks up a scheduled occurrence ledger row as `(outcome, accepted_at)`.
    pub fn scheduled_occurrence(&self, id: &str) -> Result<Option<(String, i64)>, DbError> {
        Ok(self
            .conn
            .query_row(
                "SELECT outcome, accepted_at FROM scheduled_occurrences WHERE id = ?1",
                [id],
                |r| Ok((r.get(0)?, r.get(1)?)),
            )
            .optional()?)
    }

    /// True while an earlier occurrence of `mission_id` is still queued, being delivered, or stuck.
    pub fn mission_has_active_item(&self, agent_id: &str, mission_id: &str) -> Result<bool, DbError> {
        let pattern = format!("mission-{mission_id}-%");
        Ok(self.conn.query_row(
            "SELECT EXISTS(SELECT 1 FROM outbound_queue
                           WHERE agent_id = ?1 AND dedupe_key LIKE ?2
                             AND state IN ('queued', 'delivering', 'stuck'))",
            params![agent_id, pattern],
            |r| r.get::<_, bool>(0),
        )?)
    }

    pub fn create_order(
        &self,
        id: &str,
        prompt: &str,
        source: &str,
        token_cap: i64,
        now_ms: i64,
    ) -> Result<OrderRecord, DbError> {
        self.conn.execute(
            "INSERT INTO orders (id, prompt, source, status, token_cap, created_at, updated_at)
             VALUES (?1, ?2, ?3, 'queued', ?4, ?5, ?5)",
            params![id, prompt, source, token_cap.max(0), now_ms],
        )?;
        Ok(OrderRecord {
            id: id.to_string(),
            prompt: prompt.to_string(),
            source: source.to_string(),
            status: "queued".to_string(),
            token_cap: token_cap.max(0),
            created_at: now_ms,
            updated_at: now_ms,
        })
    }

    pub fn get_order(&self, id: &str) -> Result<Option<OrderRecord>, DbError> {
        self.conn
            .query_row(
                "SELECT id, prompt, source, status, token_cap, created_at, updated_at
                 FROM orders WHERE id = ?1",
                params![id],
                |row| {
                    Ok(OrderRecord {
                        id: row.get(0)?,
                        prompt: row.get(1)?,
                        source: row.get(2)?,
                        status: row.get(3)?,
                        token_cap: row.get(4)?,
                        created_at: row.get(5)?,
                        updated_at: row.get(6)?,
                    })
                },
            )
            .optional()
            .map_err(Into::into)
    }

    pub fn list_orders(&self, limit: usize) -> Result<Vec<OrderRecord>, DbError> {
        let mut stmt = self.conn.prepare(
            "SELECT id, prompt, source, status, token_cap, created_at, updated_at
             FROM orders ORDER BY created_at DESC LIMIT ?1",
        )?;
        let rows = stmt.query_map(params![limit.clamp(1, 200) as i64], |row| {
            Ok(OrderRecord {
                id: row.get(0)?,
                prompt: row.get(1)?,
                source: row.get(2)?,
                status: row.get(3)?,
                token_cap: row.get(4)?,
                created_at: row.get(5)?,
                updated_at: row.get(6)?,
            })
        })?;
        let mut out = Vec::new();
        for row in rows {
            out.push(row?);
        }
        Ok(out)
    }

    pub fn update_order_status(
        &self,
        id: &str,
        status: &str,
        now_ms: i64,
    ) -> Result<bool, DbError> {
        let changed = self.conn.execute(
            "UPDATE orders SET status = ?2, updated_at = ?3 WHERE id = ?1",
            params![id, status, now_ms],
        )?;
        Ok(changed > 0)
    }

    /// Atomically records a scheduled occurrence as dispatched. When `enqueue` is given the
    /// queue row and the ledger row commit together, so an occurrence is never recorded
    /// without its queue item and never queued twice. Returns `Ok(None)` when the
    /// occurrence was already recorded, otherwise the new queue item (if any).
    #[expect(
        clippy::too_many_arguments,
        reason = "transactional scheduled occurrence ledger + optional outbound queue parameters"
    )]
    pub fn accept_scheduled_occurrence(
        &self,
        id: &str,
        mission_id: &str,
        due_at: i64,
        target: &str,
        outcome: &str,
        enqueue: Option<EnqueueRequest>,
        now_ms: i64,
    ) -> Result<Option<Option<OutboundQueueItem>>, DbError> {
        self.conn.execute_batch("BEGIN IMMEDIATE")?;
        let result = (|| -> Result<Option<Option<OutboundQueueItem>>, DbError> {
            if self.scheduled_occurrence(id)?.is_some() {
                return Ok(None);
            }
            let item = enqueue.map(|req| self.enqueue_outbound(req)).transpose()?;
            self.conn.execute(
                "INSERT INTO scheduled_occurrences (id, mission_id, due_at, target, outcome, accepted_at)
                 VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
                params![id, mission_id, due_at, target, outcome, now_ms],
            )?;
            Ok(Some(item))
        })();
        match &result {
            Ok(_) => self.conn.execute_batch("COMMIT")?,
            Err(_) => {
                let _ = self.conn.execute_batch("ROLLBACK");
            }
        }
        result
    }

    /// Forgets ledger rows older than `before_ms` so the table stays bounded.
    pub fn prune_scheduled_occurrences(&self, before_ms: i64) -> Result<usize, DbError> {
        Ok(self.conn.execute(
            "DELETE FROM scheduled_occurrences WHERE accepted_at < ?1",
            [before_ms],
        )?)
    }

    pub fn schema_version(&self) -> Result<i64, DbError> {
        Ok(self.conn.pragma_query_value(None, "user_version", |r| r.get(0))?)
    }

    /// Inserts a durable outbound delivery item, coalescing active duplicates with matching `dedupe_key`.
    pub fn enqueue_outbound(&self, req: EnqueueRequest) -> Result<OutboundQueueItem, DbError> {
        self.enqueue_with_receipt(req).map(|(item, _)| item)
    }

    /// Report insertion separately from finding an existing pending delivery.
    pub fn enqueue_with_receipt(&self, req: EnqueueRequest) -> Result<(OutboundQueueItem, bool), DbError> {
        let inbox_prefix = format!("inbox:{}:", req.agent_id);
        if let Some(ref dk) = req.dedupe_key
            && !dk.is_empty()
            && let Some(existing) = self
                .conn
                .query_row(
                    "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                            dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                            created_at, updated_at
                     FROM outbound_queue
                     WHERE agent_id = ?1 AND dedupe_key = ?2
                       AND (?4 OR state IN ('queued', 'delivering', 'stuck') OR
                            ((?3 OR kind = 'compact') AND (state = 'uncertain' OR
                             (?3 AND state = 'delivered' AND
                              COALESCE(json_extract(meta_json, '$.deliveryOutcome'), 'submitted') = 'submitted'))))
                     ORDER BY created_at DESC LIMIT 1",
                    params![&req.agent_id, dk, dk.starts_with(&inbox_prefix), dk.starts_with("voice:")],
                    map_outbound_row,
                )
                .optional()?
        {
            return Ok((existing, false));
        }

        let id = next_id("oq", req.now_ms);
        let priority = req.priority.unwrap_or_else(|| req.kind.default_priority());
        let meta_str = req.meta_json.as_ref().map(serde_json::to_string).transpose()?;
        self.conn.execute(
            "INSERT INTO outbound_queue (
                id, agent_id, kind, priority, text, source, provider_hint, precondition,
                dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                created_at, updated_at
             ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, 'queued', 0, ?10, NULL, ?11, ?12, ?12)",
            params![
                &id,
                &req.agent_id,
                req.kind.as_str(),
                priority,
                &req.text,
                &req.source,
                req.provider_hint.as_deref(),
                req.precondition.as_deref(),
                req.dedupe_key.as_deref(),
                req.now_ms,
                meta_str.as_deref(),
                req.now_ms,
            ],
        )?;
        Ok((OutboundQueueItem {
            id,
            agent_id: req.agent_id,
            kind: req.kind,
            priority,
            text: req.text,
            source: req.source,
            provider_hint: req.provider_hint,
            precondition: req.precondition,
            dedupe_key: req.dedupe_key,
            state: QueueItemState::Queued,
            attempts: 0,
            next_attempt_at: req.now_ms,
            last_error: None,
            meta_json: req.meta_json,
            created_at: req.now_ms,
            updated_at: req.now_ms,
        }, true))
    }

    /// Returns the next attempt time, giving pending bootstrap prompts precedence.
    pub fn next_ready_at(&self, agent_id: &str) -> Result<Option<i64>, DbError> {
        let ts = self
            .conn
            .query_row(
                "SELECT COALESCE(MIN(CASE WHEN kind = 'seed' THEN next_attempt_at END),
                                 MIN(next_attempt_at))
                 FROM outbound_queue WHERE agent_id = ?1 AND state = 'queued'",
                [agent_id],
                |r| r.get::<_, Option<i64>>(0),
            )
            .optional()?
            .flatten();
        Ok(ts)
    }

    /// Lists distinct `agent_id`s that currently have active queued items.
    pub fn pending_outbound_agents(&self) -> Result<Vec<String>, DbError> {
        let mut stmt = self
            .conn
            .prepare("SELECT DISTINCT agent_id FROM outbound_queue WHERE state = 'queued'")?;
        let rows = stmt
            .query_map([], |r| r.get::<_, String>(0))?
            .collect::<Result<Vec<_>, _>>()?;
        Ok(rows)
    }

    /// A pending bootstrap blocks the agent. A delayed voice request only
    /// blocks its own dependent follow-ups, even if another item is promoted.
    pub fn peek_next_outbound(
        &self,
        agent_id: &str,
        now_ms: i64,
    ) -> Result<Option<OutboundQueueItem>, DbError> {
        Ok(self.conn.query_row(
            "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                    dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                    created_at, updated_at
             FROM outbound_queue
             WHERE agent_id = ?1 AND state = 'queued' AND next_attempt_at <= ?2
               AND (dedupe_key IS NULL OR dedupe_key NOT GLOB 'voice:*' OR NOT EXISTS (
                   SELECT 1 FROM outbound_queue AS parent
                   WHERE parent.id = json_extract(outbound_queue.meta_json, '$.voice.previousId')
                     AND parent.state IN ('queued', 'delivering')
               ))
               AND (kind = 'seed' OR NOT EXISTS (
                   SELECT 1 FROM outbound_queue
                   WHERE agent_id = ?1 AND state = 'queued' AND kind = 'seed'
               ))
             ORDER BY priority ASC, created_at ASC, id ASC
             LIMIT 1",
            params![agent_id, now_ms],
            map_outbound_row,
        ).optional()?)
    }

    /// Atomically claims the highest-priority eligible item for `agent_id`.
    pub fn claim_next_outbound(
        &self,
        agent_id: &str,
        now_ms: i64,
    ) -> Result<Option<OutboundQueueItem>, DbError> {
        self.conn.execute_batch("BEGIN IMMEDIATE;")?;
        let claimed = (|| -> Result<Option<OutboundQueueItem>, DbError> {
            let Some(mut item) = self.peek_next_outbound(agent_id, now_ms)? else {
                return Ok(None);
            };
            self.conn.execute(
                "UPDATE outbound_queue
                 SET state = 'delivering', attempts = attempts + 1, updated_at = ?2
                 WHERE id = ?1",
                params![&item.id, now_ms],
            )?;
            item.state = QueueItemState::Delivering;
            item.attempts += 1;
            item.updated_at = now_ms;
            Ok(Some(item))
        })();
        match claimed {
            Ok(res) => {
                self.conn.execute_batch("COMMIT;")?;
                Ok(res)
            }
            Err(err) => {
                let _ = self.conn.execute_batch("ROLLBACK;");
                Err(err)
            }
        }
    }

    /// New attachments must finish their native bootstrap before assignments are admitted.
    pub fn latest_native_seed(&self, agent: &str, attached_at: i64, proof: &str) -> Result<Option<String>, DbError> {
        Ok(self.conn.query_row(
            "SELECT id FROM outbound_queue WHERE agent_id = ?1 AND kind = 'seed'
             AND state = 'delivered' AND updated_at >= ?2
             AND json_extract(meta_json, '$.deliveryProof') = ?3
             ORDER BY updated_at DESC, id DESC LIMIT 1",
            params![agent, attached_at, proof],
            |row| row.get(0),
        ).optional()?)
    }

    pub fn record_submission_attempt(
        &self,
        id: &str,
        session_id: &str,
        submitted_at: u64,
        submitted_bytes: usize,
    ) -> Result<(), DbError> {
        self.conn.execute(
            "UPDATE outbound_queue
                SET meta_json = json_set(coalesce(meta_json, '{}'),
                    '$.submissionSession', ?2, '$.submittedAt', ?3, '$.submittedBytes', ?4)
              WHERE id = ?1",
            params![id, session_id, submitted_at, submitted_bytes],
        )?;
        Ok(())
    }

    pub fn record_submission_admitted(&self, id: &str, admitted_at: u64) -> Result<(), DbError> {
        self.conn.execute(
            "UPDATE outbound_queue
                SET meta_json = json_set(coalesce(meta_json, '{}'), '$.admittedAt', ?2)
              WHERE id = ?1",
            params![id, admitted_at],
        )?;
        Ok(())
    }

    pub fn record_acp_timing(&self, id: &str, timing: &AcpPromptTiming) -> Result<(), DbError> {
        self.conn.execute(
            "UPDATE outbound_queue
                SET meta_json = json_set(coalesce(meta_json, '{}'), '$.acpTiming', json(?2))
              WHERE id = ?1 AND state = 'delivering'",
            params![id, serde_json::to_string(timing)?],
        )?;
        Ok(())
    }

    pub fn recent_outbound_timings(
        &self,
        agent: Option<&str>,
        limit: u32,
    ) -> Result<Vec<OutboundTiming>, DbError> {
        let mut stmt = self.conn.prepare(
            "SELECT id, agent_id, kind, state, attempts, created_at, length(CAST(text AS BLOB)),
                    json_extract(meta_json, '$.submittedAt'),
                    json_extract(meta_json, '$.submittedBytes'),
                    json_extract(meta_json, '$.admittedAt'),
                    json_extract(meta_json, '$.submissionSession'), dedupe_key,
                    json_extract(meta_json, '$.acpTiming')
               FROM outbound_queue
              WHERE ?1 IS NULL OR agent_id = ?1
              ORDER BY created_at DESC, id DESC LIMIT ?2",
        )?;
        Ok(stmt.query_map(params![agent, limit], |row| {
            Ok(OutboundTiming {
                queue_id: row.get(0)?,
                agent_id: row.get(1)?,
                kind: QueueItemKind::parse(&row.get::<_, String>(2)?),
                state: QueueItemState::parse(&row.get::<_, String>(3)?),
                attempts: row.get(4)?,
                created_at: row.get(5)?,
                input_bytes: row.get(6)?,
                submitted_at: row.get(7)?,
                submitted_bytes: row.get(8)?,
                admitted_at: row.get(9)?,
                session_id: row.get(10)?,
                dedupe_key: row.get(11)?,
                acp_timing: row.get::<_, Option<String>>(12)?
                    .and_then(|json| serde_json::from_str(&json).ok()),
            })
        })?.collect::<Result<_, _>>()?)
    }

    pub fn queue_metrics(&self) -> Result<([i64; 4], Option<i64>), DbError> {
        Ok(self.conn.query_row(
            "SELECT count(CASE WHEN state = 'queued' THEN 1 END),
                    count(CASE WHEN state = 'delivering' THEN 1 END),
                    count(CASE WHEN state = 'uncertain' THEN 1 END),
                    count(CASE WHEN state = 'stuck' THEN 1 END),
                    min(CASE WHEN state = 'queued' THEN created_at END)
             FROM outbound_queue WHERE state IN ('queued', 'delivering', 'uncertain', 'stuck')",
            [], |row| Ok(([row.get(0)?, row.get(1)?, row.get(2)?, row.get(3)?], row.get(4)?)),
        )?)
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
            |row| Ok(([row.get(0)?, row.get(1)?, row.get(2)?, row.get(3)?], row.get(4)?)),
        )?)
    }

    /// Lists outbound queue items globally or filtered to a single agent.
    pub fn list_outbound(
        &self,
        agent_id: Option<&str>,
        include_terminal: bool,
    ) -> Result<Vec<OutboundQueueItem>, DbError> {
        let state_clause = if include_terminal {
            ""
        } else {
            "state IN ('queued', 'delivering', 'uncertain', 'stuck')"
        };
        let sql = match (agent_id, include_terminal) {
            (Some(_), true) => {
                "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                        dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                        created_at, updated_at
                 FROM outbound_queue WHERE agent_id = ?1
                 ORDER BY priority ASC, created_at ASC"
            }
            (Some(_), false) => {
                "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                        dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                        created_at, updated_at
                 FROM outbound_queue
                 WHERE agent_id = ?1 AND state IN ('queued', 'delivering', 'uncertain', 'stuck')
                 ORDER BY priority ASC, created_at ASC"
            }
            (None, _) if !state_clause.is_empty() => {
                "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                        dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                        created_at, updated_at
                 FROM outbound_queue
                 WHERE state IN ('queued', 'delivering', 'uncertain', 'stuck')
                 ORDER BY priority ASC, created_at ASC"
            }
            (None, _) => {
                "SELECT id, agent_id, kind, priority, text, source, provider_hint, precondition,
                        dedupe_key, state, attempts, next_attempt_at, last_error, meta_json,
                        created_at, updated_at
                 FROM outbound_queue
                 ORDER BY created_at DESC LIMIT 500"
            }
        };
        let mut stmt = self.conn.prepare(sql)?;
        let rows = if let Some(aid) = agent_id {
            stmt.query_map([aid], map_outbound_row)?
                .collect::<Result<Vec<_>, _>>()?
        } else {
            stmt.query_map([], map_outbound_row)?
                .collect::<Result<Vec<_>, _>>()?
        };
        Ok(rows)
    }

    /// Mail already assigned to a durable outbound item, including confirmed delivery.
    pub fn inbox_has_delivery(
        &self, agent: &str, message: &str, exclude_queue_id: Option<&str>,
    ) -> Result<bool, DbError> {
        let key = format!("inbox:{agent}:{message}");
        Ok(self.conn.query_row(
            "SELECT EXISTS (
                SELECT 1 FROM outbound_queue
                WHERE agent_id = ?1 AND dedupe_key = ?2 AND id IS NOT ?4
                  AND (state IN ('queued', 'delivering', 'stuck', 'uncertain') OR
                       (state = 'delivered' AND
                        COALESCE(json_extract(meta_json, '$.deliveryOutcome'), 'submitted') = 'submitted'
                        AND COALESCE(json_extract(meta_json, '$.deliveryProof'), '') != 'inbox-notification'))
                  AND (?4 IS NULL OR state IN ('uncertain', 'delivered'))
             ) OR EXISTS (
                SELECT 1 FROM outbound_queue AS q, json_each(q.meta_json, '$.inboxMessageIds') AS m
                WHERE q.agent_id = ?1 AND q.source = 'nudge' AND m.value = ?3
                  AND (q.state = 'uncertain' OR (q.state = 'delivered'
                       AND json_extract(q.meta_json, '$.deliveryOutcome') = 'submitted'))
             )",
            params![agent, key, message, exclude_queue_id],
            |row| row.get(0),
        )?)
    }

    pub fn outbound_delivery_status(
        &self,
        agent: &str,
        id: &str,
    ) -> Result<Option<OutboundDeliveryStatus>, DbError> {
        Ok(self.conn.query_row(
            "SELECT state, json_extract(meta_json, '$.deliveryProof'),
                    json_extract(meta_json, '$.deliveryOutcome')
             FROM outbound_queue WHERE agent_id = ?1 AND id = ?2",
            params![agent, id],
            |row| Ok((row.get(0)?, row.get(1)?, row.get(2)?)),
        ).optional()?)
    }

    pub fn mark_outbound_delivered(
        &self,
        id: &str,
        outcome: &str,
        proof: &str,
        now_ms: i64,
    ) -> Result<bool, DbError> {
        self.record_outbound_delivery(id, QueueItemState::Delivering, outcome, proof, now_ms)
    }

    fn record_outbound_delivery(
        &self,
        id: &str,
        claimed_state: QueueItemState,
        outcome: &str,
        proof: &str,
        now_ms: i64,
    ) -> Result<bool, DbError> {
        let transaction = self.conn.unchecked_transaction()?;
        let changed = transaction.execute(
            "UPDATE outbound_queue SET state = 'delivered', last_error = NULL, updated_at = ?2,
                 meta_json = json_set(COALESCE(meta_json, '{}'), '$.deliveryProof', ?3, '$.deliveryOutcome', ?4)
             WHERE id = ?1 AND state = ?5",
            params![id, now_ms, proof, outcome, claimed_state.as_str()],
        )?;
        if changed == 0 {
            return Ok(false);
        }
        let text: String = transaction.query_row(
            "SELECT text FROM outbound_queue WHERE id = ?1",
            [id],
            |row| row.get(0),
        )?;
        let receipt_id = next_id("rcpt", now_ms);
        transaction.execute(
            "INSERT INTO sent_receipts (id, agent_id, dedupe_key, kind, outcome, proof, chars, created_at)
             SELECT ?2, agent_id, dedupe_key, kind, ?3, ?4, ?5, ?6
             FROM outbound_queue WHERE id = ?1",
            params![id, receipt_id, outcome, proof, text.chars().count() as i64, now_ms],
        )?;
        transaction.commit()?;
        Ok(true)
    }

    pub fn reschedule_outbound(
        &self,
        id: &str,
        next_attempt_at: i64,
        reason: Option<&str>,
        stuck: bool,
        now_ms: i64,
    ) -> Result<(), DbError> {
        let state = if stuck { "stuck" } else { "queued" };
        self.conn.execute(
            "UPDATE outbound_queue
             SET state = ?2, next_attempt_at = ?3, last_error = ?4, updated_at = ?5,
                 attempts = CASE WHEN ?4 = 'draft-in-box' OR
                     (kind = 'compact' AND ?4 IN ('turn-open','ask-open','compacting','workspace-trust','terminal-not-ready','prompt-on-screen'))
                     THEN max(0, attempts - 1) ELSE attempts END
             WHERE id = ?1 AND state = 'delivering'",
            params![id, state, next_attempt_at, reason, now_ms],
        )?;
        Ok(())
    }

    /// Keeps the manual inbox closed while a provider admission is retried with the same ID.
    pub fn note_uncertain_admission(&self, id: &str) -> Result<bool, DbError> {
        let changed = self.conn.execute(
            "UPDATE outbound_queue
             SET meta_json = json_set(COALESCE(meta_json, '{}'), '$.admissionUncertain', 1)
             WHERE id = ?1 AND state = 'delivering'",
            [id],
        )?;
        Ok(changed > 0)
    }

    /// Hold an attempted delivery whose provider does not support exact replay.
    pub fn hold_outbound_uncertain(&self, id: &str, reason: &str, now_ms: i64) -> Result<bool, DbError> {
        Ok(self.conn.execute(
            "UPDATE outbound_queue
             SET state = 'uncertain', last_error = ?2, updated_at = ?3
             WHERE id = ?1 AND state = 'delivering'",
            params![id, reason, now_ms],
        )? > 0)
    }

    pub fn fail_outbound(
        &self,
        id: &str,
        reason: Option<&str>,
        now_ms: i64,
    ) -> Result<(), DbError> {
        self.conn.execute(
            "UPDATE outbound_queue SET state = 'failed', last_error = ?2, updated_at = ?3 WHERE id = ?1",
            params![id, reason, now_ms],
        )?;
        Ok(())
    }

    pub fn update_outbound_text(
        &self,
        id: &str,
        new_text: &str,
        now_ms: i64,
    ) -> Result<bool, DbError> {
        let changed = self.conn.execute(
            "UPDATE outbound_queue
             SET text = ?2, state = 'queued', next_attempt_at = ?3, last_error = NULL, updated_at = ?3
             WHERE id = ?1 AND state IN ('queued', 'stuck', 'uncertain')
               AND NOT (precondition IS 'inbox-nonempty' AND
                   (source IN ('nudge', 'hive-wake') OR
                    COALESCE(substr(dedupe_key, 1, length(agent_id) + 7), '') = 'inbox:' || agent_id || ':'))
               AND NOT EXISTS (SELECT 1 FROM inbox_delivery WHERE queue_id = ?1)",
            params![id, new_text, now_ms],
        )?;
        Ok(changed > 0)
    }

    pub fn promote_outbound_now(&self, id: &str, now_ms: i64) -> Result<bool, DbError> {
        let changed = self.conn.execute(
            "UPDATE outbound_queue
             SET priority = 0, state = 'queued', next_attempt_at = ?2, last_error = NULL, updated_at = ?2
             WHERE id = ?1 AND state IN ('queued', 'stuck', 'uncertain')",
            params![id, now_ms],
        )?;
        Ok(changed > 0)
    }

    /// Marks an `'uncertain'` item as `'delivered'` after provider-side reconciliation confirms acceptance.
    pub fn mark_uncertain_delivered(
        &self,
        id: &str,
        proof: &str,
        now_ms: i64,
    ) -> Result<bool, DbError> {
        self.record_outbound_delivery(id, QueueItemState::Uncertain, "submitted", proof, now_ms)
    }

    /// Transitions interrupted `'delivering'` rows to `'uncertain'` (never silently double-sending)
    /// and restores transient `'stuck'` waits back to `'queued'`.
    pub fn recover_inflight_outbound(&self, now_ms: i64) -> Result<usize, DbError> {
        let restartable = self.conn.execute(
            "UPDATE outbound_queue
             SET state = 'queued', next_attempt_at = ?1, updated_at = ?1
             WHERE state = 'delivering' AND precondition = 'inbox-nonempty'
               AND substr(dedupe_key, 1, length(agent_id) + 7) = 'inbox:' || agent_id || ':'
               AND NOT EXISTS (SELECT 1 FROM inbox_delivery
                               WHERE queue_id = outbound_queue.id AND state = 'legacy')",
            [now_ms],
        )?;
        let uncertain = self.conn.execute(
            "UPDATE outbound_queue
             SET state = 'uncertain', last_error = 'delivery-uncertain', updated_at = ?1
             WHERE state = 'delivering'",
            [now_ms],
        )?;
        let requeued = self.conn.execute(
            "UPDATE outbound_queue
             SET state = 'queued', next_attempt_at = ?1, updated_at = ?1,
                 attempts = CASE WHEN last_error = 'draft-in-box' THEN 0 ELSE attempts END
             WHERE state = 'stuck'
               AND last_error IN ('turn-open', 'compacting', 'ask-open', 'workspace-trust', 'terminal-not-ready', 'draft-in-box')",
            [now_ms],
        )?;
        Ok(restartable + uncertain + requeued)
    }

    /// Re-queues transient `'stuck'` items for `agent_id` when the turn/terminal recovers.
    pub fn recover_stuck_for_agent(&self, agent_id: &str, now_ms: i64) -> Result<usize, DbError> {
        let changed = self.conn.execute(
            "UPDATE outbound_queue
             SET state = 'queued', next_attempt_at = ?2, updated_at = ?2,
                 attempts = CASE WHEN last_error = 'draft-in-box' THEN 0 ELSE attempts END
             WHERE agent_id = ?1
               AND state = 'stuck'
               AND last_error IN ('turn-open', 'compacting', 'ask-open', 'workspace-trust', 'terminal-not-ready', 'draft-in-box')",
            params![agent_id, now_ms],
        )?;
        Ok(changed)
    }

    /// Deletes all queued/stuck items for `agent_id` once a temp/agent finishes and archives.
    pub fn cancel_agent_outbound(&self, agent_id: &str) -> Result<usize, DbError> {
        let changed = self.conn.execute(
            "DELETE FROM outbound_queue WHERE agent_id = ?1 AND state IN ('queued', 'stuck')
             AND NOT EXISTS (SELECT 1 FROM inbox_delivery WHERE queue_id = outbound_queue.id)",
            [agent_id],
        )?;
        Ok(changed)
    }

    pub fn list_sent_receipts(
        &self,
        agent_id: &str,
        limit: usize,
    ) -> Result<Vec<SentReceipt>, DbError> {
        let lim = limit.clamp(1, 500) as i64;
        let mut stmt = self.conn.prepare(
            "SELECT id, agent_id, dedupe_key, kind, outcome, proof, chars, created_at
             FROM sent_receipts WHERE agent_id = ?1
             ORDER BY created_at DESC LIMIT ?2",
        )?;
        let rows = stmt
            .query_map(params![agent_id, lim], |r| {
                Ok(SentReceipt {
                    id: r.get(0)?,
                    agent_id: r.get(1)?,
                    dedupe_key: r.get(2)?,
                    kind: QueueItemKind::parse(&r.get::<_, String>(3)?),
                    outcome: r.get(4)?,
                    proof: r.get(5)?,
                    chars: r.get::<_, i64>(6)?.max(0) as usize,
                    created_at: r.get(7)?,
                })
            })?
            .collect::<Result<Vec<_>, _>>()?;
        Ok(rows)
    }

    pub fn set_agent_ephemeral(
        &self,
        agent_id: &str,
        key: &str,
        val: &Value,
    ) -> Result<(), DbError> {
        let encoded = serde_json::to_string(val)?;
        let now = chrono_now_ms();
        self.conn.execute(
            "INSERT INTO agent_ephemeral_state (agent_id, key, value_json, updated_at)
             VALUES (?1, ?2, ?3, ?4)
             ON CONFLICT(agent_id, key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at",
            params![agent_id, key, encoded, now],
        )?;
        Ok(())
    }

    pub fn get_agent_ephemeral(
        &self,
        agent_id: &str,
        key: &str,
    ) -> Result<Option<Value>, DbError> {
        let raw: Option<String> = self
            .conn
            .query_row(
                "SELECT value_json FROM agent_ephemeral_state WHERE agent_id = ?1 AND key = ?2",
                params![agent_id, key],
                |r| r.get(0),
            )
            .optional()?;
        match raw {
            Some(s) => Ok(Some(serde_json::from_str(&s)?)),
            None => Ok(None),
        }
    }

    pub fn delete_agent_ephemeral(&self, agent_id: &str, key: &str) -> Result<(), DbError> {
        self.conn.execute(
            "DELETE FROM agent_ephemeral_state WHERE agent_id = ?1 AND key = ?2",
            params![agent_id, key],
        )?;
        Ok(())
    }
}

fn map_outbound_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<OutboundQueueItem> {
    let kind_str: String = row.get(2)?;
    let state_str: String = row.get(9)?;
    let meta_str: Option<String> = row.get(13)?;
    let meta_json = meta_str.and_then(|s| serde_json::from_str(&s).ok());
    Ok(OutboundQueueItem {
        id: row.get(0)?,
        agent_id: row.get(1)?,
        kind: QueueItemKind::parse(&kind_str),
        priority: row.get(3)?,
        text: row.get(4)?,
        source: row.get(5)?,
        provider_hint: row.get(6)?,
        precondition: row.get(7)?,
        dedupe_key: row.get(8)?,
        state: QueueItemState::parse(&state_str),
        attempts: row.get(10)?,
        next_attempt_at: row.get(11)?,
        last_error: row.get(12)?,
        meta_json,
        created_at: row.get(14)?,
        updated_at: row.get(15)?,
    })
}

fn map_history_row(row: &rusqlite::Row<'_>) -> rusqlite::Result<CommandHistoryEntry> {
    Ok(CommandHistoryEntry {
        id: row.get(0)?,
        agent_id: row.get(1)?,
        cwd: row.get(2)?,
        text: row.get(3)?,
        ts: row.get(4)?,
    })
}

fn chrono_now_ms() -> i64 {
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_millis() as i64)
        .unwrap_or(0)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn kv_and_history_roundtrip() {
        let store = PersistStore::open_in_memory().unwrap();
        store.set_kv("theme", &serde_json::json!("dark")).unwrap();
        assert_eq!(
            store.get_kv("theme").unwrap(),
            Some(serde_json::json!("dark"))
        );

        store.add_history("michael", Some("/tmp"), "build roadmap").unwrap();
        let list = store.list_history(Some("michael"), 10).unwrap();
        assert_eq!(list.len(), 1);
        assert_eq!(list[0].text, "build roadmap");
        let found = store.search_history("roadmap", 10).unwrap();
        assert_eq!(found.len(), 1);

        // External harnessmd.com / cloud keys are silenced from DB persistence.
        store
            .set_kv("cloud.selectedOffice", &serde_json::json!("https://relay.harnessmd.com"))
            .unwrap();
        assert_eq!(store.get_kv("cloud.selectedOffice").unwrap(), None);
        store
            .set_kv("custom.endpoint", &serde_json::json!("https://app.harnessmd.com/api"))
            .unwrap();
        assert_eq!(store.get_kv("custom.endpoint").unwrap(), None);
    }

    #[test]
    fn provider_acceptance_reconciles_uncertain_delivery_and_records_one_receipt() {
        let store = PersistStore::open_in_memory().unwrap();
        let item = store.enqueue_outbound(EnqueueRequest {
            agent_id: "designer".into(),
            kind: QueueItemKind::Human,
            priority: None,
            text: "Review the draft".into(),
            source: "human".into(),
            provider_hint: Some("opencode".into()),
            precondition: None,
            dedupe_key: Some("review-draft".into()),
            meta_json: None,
            now_ms: 1000,
        }).unwrap();
        store.claim_next_outbound("designer", 1100).unwrap().unwrap();
        store.recover_inflight_outbound(1200).unwrap();

        let proof = "reconciled-from-opencode-db";
        assert!(store.mark_uncertain_delivered(&item.id, proof, 1250).unwrap());
        assert!(!store.mark_uncertain_delivered(&item.id, proof, 1300).unwrap());
        assert_eq!(
            store.outbound_delivery_status("designer", &item.id).unwrap(),
            Some(("delivered".into(), Some(proof.into()), Some("submitted".into())))
        );
        let receipts = store.list_sent_receipts("designer", 10).unwrap();
        assert_eq!(receipts.len(), 1);
        assert_eq!(receipts[0].dedupe_key.as_deref(), Some("review-draft"));
        assert_eq!(receipts[0].kind, QueueItemKind::Human);
        assert_eq!(receipts[0].proof, proof);
        assert_eq!(receipts[0].chars, "Review the draft".chars().count());
    }

    #[test]
    fn queue_v2_migration_enqueue_claim_dedupe_edit_cancel_and_ephemeral() {
        let store = PersistStore::open_in_memory().unwrap();
        assert_eq!(store.schema_version().unwrap(), 5);
        let ord = store
            .create_order("ord-1", "Ship homepage", "human", 250_000, 900)
            .unwrap();
        assert_eq!(ord.status, "queued");
        assert!(store.update_order_status("ord-1", "done", 950).unwrap());
        assert_eq!(store.get_order("ord-1").unwrap().unwrap().status, "done");

        // Priority ordering + dedupe_key deduplication.
        let low_prio = store
            .enqueue_outbound(EnqueueRequest {
                agent_id: "designer".into(),
                kind: QueueItemKind::InboxWake,
                priority: None,
                text: "Check inbox".into(),
                source: "poller".into(),
                provider_hint: Some("opencode".into()),
                precondition: Some("inbox-nonempty".into()),
                dedupe_key: Some("inbox:designer".into()),
                meta_json: None,
                now_ms: 1000,
            })
            .unwrap();
        let dup_wake = store
            .enqueue_outbound(EnqueueRequest {
                agent_id: "designer".into(),
                kind: QueueItemKind::InboxWake,
                priority: None,
                text: "Check inbox again".into(),
                source: "poller".into(),
                provider_hint: Some("opencode".into()),
                precondition: Some("inbox-nonempty".into()),
                dedupe_key: Some("inbox:designer".into()),
                meta_json: None,
                now_ms: 1100,
            })
            .unwrap();
        assert_eq!(dup_wake.id, low_prio.id, "duplicate active dedupe_key must coalesce");

        let seed = store
            .enqueue_outbound(EnqueueRequest {
                agent_id: "designer".into(),
                kind: QueueItemKind::Seed,
                priority: Some(1),
                text: "[HIVE BOOTSTRAP]".into(),
                source: "wake-seed".into(),
                provider_hint: Some("opencode".into()),
                precondition: None,
                dedupe_key: None,
                meta_json: None,
                now_ms: 1200,
            })
            .unwrap();

        // Even the front of the ordinary queue cannot pass the bootstrap.
        assert!(store.promote_outbound_now(&low_prio.id, 1250).unwrap());
        let first_claim = store.claim_next_outbound("designer", 1300).unwrap().unwrap();
        assert_eq!(first_claim.id, seed.id);
        assert_eq!(first_claim.state, QueueItemState::Delivering);
        assert_eq!(first_claim.attempts, 1);

        // Simulate crash recovery while `delivering`: marks `uncertain` so we never silently
        // double-send a prompt that the provider may have already accepted.
        assert_eq!(store.recover_inflight_outbound(1350).unwrap(), 1);
        let after_crash = store.list_outbound(Some("designer"), false).unwrap();
        let seed_after = after_crash.iter().find(|i| i.id == seed.id).unwrap();
        assert_eq!(seed_after.state, QueueItemState::Uncertain);
        assert_eq!(seed_after.last_error.as_deref(), Some("delivery-uncertain"));
        // Explicit retry via `promote_outbound_now` moves it back to `queued`.
        assert!(store.promote_outbound_now(&seed.id, 1380).unwrap());
        let reclaimed = store.claim_next_outbound("designer", 1400).unwrap().unwrap();
        assert_eq!(reclaimed.id, seed.id);
        assert_eq!(reclaimed.attempts, 2);
        store
            .reschedule_outbound(&seed.id, 1450, Some("turn-open"), true, 1400)
            .unwrap();
        assert_eq!(store.recover_inflight_outbound(1450).unwrap(), 1);
        assert_eq!(store.next_ready_at("designer").unwrap(), Some(1450));
        assert!(store.claim_next_outbound("designer", 1420).unwrap().is_none());
        let reclaimed = store.claim_next_outbound("designer", 1450).unwrap().unwrap();
        assert_eq!(reclaimed.id, seed.id);

        store
            .mark_outbound_delivered(&reclaimed.id, "submitted", "hook", 1500)
            .unwrap();
        assert!(!store.mark_outbound_delivered(&reclaimed.id, "submitted", "hook", 1501).unwrap());
        assert!(!store.cancel_outbound(&reclaimed.id).unwrap());
        let receipts = store.list_sent_receipts("designer", 10).unwrap();
        assert_eq!(receipts.len(), 1);
        assert_eq!(receipts[0].outcome, "submitted");
        assert_eq!(
            store.outbound_delivery_status("designer", &reclaimed.id).unwrap(),
            Some(("delivered".into(), Some("hook".into()), Some("submitted".into())))
        );
        assert_eq!(store.outbound_delivery_status("other", &reclaimed.id).unwrap(), None);


        // A real stuck input survives recovery and remains editable/cancellable.
        let second = store.claim_next_outbound("designer", 1600).unwrap().unwrap();
        store
            .reschedule_outbound(&second.id, 9999, Some("still-in-box"), true, 1650)
            .unwrap();
        assert_eq!(store.recover_inflight_outbound(1700).unwrap(), 0);
        assert!(store.claim_next_outbound("designer", 1700).unwrap().is_none());
        assert!(store.update_outbound_text(&second.id, "Updated check inbox", 1750).unwrap());
        assert!(store.promote_outbound_now(&second.id, 1800).unwrap());
        let active = store.list_outbound(Some("designer"), false).unwrap();
        assert_eq!(active.len(), 1);
        assert_eq!(active[0].text, "Updated check inbox");
        assert_eq!(active[0].state, QueueItemState::Queued);
        assert!(store.cancel_outbound(&second.id).unwrap());
        assert!(store.list_outbound(Some("designer"), false).unwrap().is_empty());

        // Agent ephemeral state round-trip.
        store
            .set_agent_ephemeral("designer", "compact_typed_at", &serde_json::json!(12345))
            .unwrap();
        assert_eq!(
            store.get_agent_ephemeral("designer", "compact_typed_at").unwrap(),
            Some(serde_json::json!(12345))
        );
    }

    #[test]
    fn scheduled_occurrence_is_recorded_with_its_queue_item_exactly_once() {
        let store = PersistStore::open_in_memory().unwrap();
        let req = |text: &str| EnqueueRequest {
            agent_id: "god".into(),
            kind: QueueItemKind::InboxWake,
            priority: Some(1),
            text: text.into(),
            source: "scheduler".into(),
            provider_hint: None,
            precondition: Some("inbox-nonempty".into()),
            dedupe_key: Some("mission-daily-100".into()),
            meta_json: None,
            now_ms: 5,
        };
        let first = store
            .accept_scheduled_occurrence("mission-daily-100", "daily", 100, "god", "queued", Some(req("a")), 5)
            .unwrap();
        assert!(matches!(first, Some(Some(_))));
        assert!(store.mission_has_active_item("god", "daily").unwrap());
        // A retry (restart, failed follow-up write) neither re-queues nor errors.
        let again = store
            .accept_scheduled_occurrence("mission-daily-100", "daily", 100, "god", "queued", Some(req("a")), 9)
            .unwrap();
        assert!(again.is_none());
        assert_eq!(store.scheduled_occurrence("mission-daily-100").unwrap(), Some(("queued".into(), 5)));
        assert_eq!(store.prune_scheduled_occurrences(6).unwrap(), 1);
    }

    #[test]
    fn clear_all_wipes_orders_table() {
        let store = PersistStore::open_in_memory().unwrap();
        store
            .create_order("ord-1", "Build mockup", "human", 0, 100)
            .unwrap();
        assert_eq!(store.list_orders(10).unwrap().len(), 1);
        store.clear_all().unwrap();
        assert!(
            store.list_orders(10).unwrap().is_empty(),
            "clear_all must delete orders so prior-office orders do not leak after reset"
        );
    }
}

#[cfg(test)]
mod recovery_tests;
