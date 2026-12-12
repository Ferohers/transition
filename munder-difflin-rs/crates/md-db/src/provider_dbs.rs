//! Read-only SQLite helpers for validating backups and inspecting external
//! provider state databases (`opencode.db`, Codex `stage1_outputs`) inside `md-db`.

use crate::DbError;
use rusqlite::{Connection, OpenFlags, params};
use serde_json::{Value, json};
use std::collections::{HashMap, HashSet};
use std::path::Path;

#[derive(Debug, Clone)]
pub struct OpenCodeUsageRows {
    pub session_id: String,
    pub use_v2: bool,
    pub as_of_ms: u64,
    pub v2_model_json: Option<String>,
    pub message_json_rows: Vec<String>,
}

fn open_readonly(path: &Path) -> Result<Connection, DbError> {
    let flags = OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX;
    Ok(Connection::open_with_flags(path, flags)?)
}

fn sqlite_has_table(conn: &Connection, table: &str) -> bool {
    conn.query_row(
        "SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = ?1 LIMIT 1",
        [table],
        |_| Ok(true),
    )
    .unwrap_or(false)
}

fn opencode_turn_boundaries(conn: &Connection, session: &str) -> Option<(u64, u64)> {
    let (busy, idle) = conn.query_row(
        "SELECT coalesce(time_busy, 0), coalesce(time_idle, 0) FROM session_v2 WHERE id = ?1",
        [session],
        |row| Ok((row.get::<_, u64>(0)?, row.get::<_, u64>(1)?)),
    ).ok()?;
    if busy > idle {
        return Some((busy, idle));
    }
    // OpenCode V2 can persist assistant steps after an idle summary without updating time_busy.
    // Use the step's creation time so a late update to an old step cannot reopen a closed turn.
    let step_started = conn.query_row(
        "SELECT time_created FROM session_message
          WHERE session_id = ?1 AND type = 'assistant' ORDER BY seq DESC LIMIT 1",
        [session],
        |row| row.get::<_, u64>(0),
    ).unwrap_or(0);
    Some((if step_started > idle { step_started } else { busy }, idle))
}

/// Reads provider turn boundaries and assistant output, excluding queued inbox items.
pub fn opencode_turn_activity(path: &Path, session: &str) -> Option<(u64, u64, u64)> {
    let conn = open_readonly(path).ok()?;
    let snapshot = conn.unchecked_transaction().ok()?;
    let (busy, idle) = opencode_turn_boundaries(&snapshot, session)?;
    let progress = if busy > idle {
        snapshot.query_row(
            "SELECT coalesce(max(p.time_updated), 0)
               FROM session_part p JOIN session_message m ON m.id = p.message_id
              WHERE p.session_id = ?1 AND m.type = 'assistant' AND p.time_created >= ?2
                AND p.type IN ('text', 'reasoning', 'tool')",
            params![session, busy],
            |row| row.get::<_, u64>(0),
        ).unwrap_or(0)
    } else { 0 };
    Some((busy, idle, progress))
}

/// An interrupted turn stays interrupted until the provider starts another turn.
pub fn opencode_idle_after_interrupt(path: &Path, session: &str) -> bool {
    open_readonly(path)
        .ok()
        .and_then(|conn| {
            conn.query_row(
                "SELECT coalesce(idle_outcome = 'interrupted' AND time_idle > 0
                         AND time_idle >= coalesce(time_busy, 0), 0)
                   FROM session_v2 WHERE id = ?1",
                [session],
                |row| row.get(0),
            ).ok()
        })
        .unwrap_or(false)
}

pub fn opencode_session_has_open_turn(path: &Path, session: &str) -> bool {
    opencode_session_has_open_turn_since(path, session, 0)
}

pub fn opencode_session_has_open_turn_since(path: &Path, session: &str, attached: u64) -> bool {
    open_readonly(path).ok().and_then(|conn| {
        let snapshot = conn.unchecked_transaction().ok()?;
        opencode_turn_boundaries(&snapshot, session)
    }).is_some_and(|(busy, idle)| busy > idle && busy >= attached)
}

/// Validates a staged SQLite file using read-only `PRAGMA quick_check`.
pub fn validate_sqlite_readonly(path: &Path) -> Result<(), String> {
    let db = open_readonly(path).map_err(|e| format!("could not open backed-up SQLite database: {e}"))?;
    let check: String = db
        .query_row("PRAGMA quick_check", [], |row| row.get(0))
        .map_err(|e| format!("could not validate backed-up SQLite database: {e}"))?;
    if check != "ok" {
        return Err(format!("backed-up SQLite database failed validation: {check}"));
    }
    Ok(())
}

/// Reads up to 12 non-empty `stage1_outputs` memory excerpts from a staged Codex SQLite snapshot.
pub fn read_codex_stage1_memories(db_path: &Path) -> Result<Vec<String>, DbError> {
    let conn = Connection::open(db_path)?;
    conn.pragma_update(None, "query_only", true)?;
    if !sqlite_has_table(&conn, "stage1_outputs") {
        return Ok(Vec::new());
    }
    let mut stmt = conn.prepare(
        "SELECT substr(raw_memory, 1, 8192) FROM stage1_outputs WHERE trim(raw_memory) <> '' ORDER BY source_updated_at DESC, thread_id DESC LIMIT 12",
    )?;
    let mut out = Vec::new();
    for text in stmt.query_map([], |row| row.get::<_, String>(0))? {
        out.push(text?);
    }
    Ok(out)
}

/// Resolves the recorded working directory for an OpenCode session ID.
pub fn find_opencode_session_cwd(db_path: &Path, session_id: &str) -> Option<String> {
    if !db_path.is_file() {
        return None;
    }
    let conn = open_readonly(db_path).ok()?;
    for table in ["session_v2", "session"] {
        if !sqlite_has_table(&conn, table) {
            continue;
        }
        let sql = format!("SELECT directory FROM {table} WHERE id = ?1 LIMIT 1");
        if let Ok(mut stmt) = conn.prepare(&sql)
            && let Ok(cwd) = stmt.query_row([session_id], |r| r.get::<_, String>(0))
        {
            return Some(cwd);
        }
    }
    None
}

/// Reads rendered chat message items from the most recent OpenCode v1 or v2 session for `cwd`.
pub fn read_opencode_session_items(db_path: &Path, cwd: &str) -> Option<(String, Vec<Value>)> {
    read_opencode_session_items_for(db_path, cwd, None, true, &HashSet::new())
}

/// Reads rendered chat message items for a specific OpenCode `session_id` or, when
/// `allow_cwd_fallback` is true, the latest unclaimed session matching `cwd`.
pub fn read_opencode_session_items_for(
    db_path: &Path,
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    exclude_sids: &HashSet<String>,
) -> Option<(String, Vec<Value>)> {
    if !db_path.is_file() {
        return None;
    }
    let conn = open_readonly(db_path).ok()?;
    let has_v2 = sqlite_has_table(&conn, "session_v2") && sqlite_has_table(&conn, "session_message");
    let has_v1 = sqlite_has_table(&conn, "session") && sqlite_has_table(&conn, "message");

    if let Some(sid) = session_id.filter(|s| !s.is_empty()) {
        if has_v2
            && conn
                .query_row("SELECT 1 FROM session_v2 WHERE id = ?1 LIMIT 1", [sid], |_| {
                    Ok(())
                })
                .is_ok()
        {
            return read_v2_session_items(&conn, sid.to_string());
        }
        if has_v1
            && conn
                .query_row("SELECT 1 FROM session WHERE id = ?1 LIMIT 1", [sid], |_| {
                    Ok(())
                })
                .is_ok()
        {
            return read_v1_session_items(&conn, sid.to_string());
        }
        return None;
    }

    if !allow_cwd_fallback || cwd.is_empty() {
        return None;
    }

    let v2_ses = query_cwd_session_candidates(
        &conn,
        has_v2,
        "session_v2",
        false,
        cwd,
        None,
        exclude_sids,
    )
    .map(|(id, ts, _)| (id, ts));
    let v1_ses = query_cwd_session_candidates(
        &conn,
        has_v1,
        "session",
        false,
        cwd,
        None,
        exclude_sids,
    )
    .map(|(id, ts, _)| (id, ts));

    let (use_v2, picked_id) = match (v2_ses, v1_ses) {
        (Some((id2, ts2)), Some((id1, ts1))) => {
            if ts2 >= ts1 { (true, id2) } else { (false, id1) }
        }
        (Some((id2, _)), None) => (true, id2),
        (None, Some((id1, _))) => (false, id1),
        (None, None) => return None,
    };

    if use_v2 {
        read_v2_session_items(&conn, picked_id)
    } else {
        read_v1_session_items(&conn, picked_id)
    }
}

/// A provider receipt must identify this submission in the intended session.
pub fn has_opencode_queue_message(path: &Path, session: &str, message: &str) -> bool {
    open_readonly(path).ok().is_some_and(|conn| conn.query_row(
        "SELECT EXISTS(SELECT 1 FROM session_message
                        WHERE session_id = ?1 AND id = ?2 AND type IN ('user', 'synthetic'))",
        params![session, message], |row| row.get::<_, bool>(0),
    ).unwrap_or(false))
}

/// Times from OpenCode V2's projected inbox message and its first unambiguous model step.
#[derive(Debug, serde::Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OpenCodeSubmissionTiming {
    pub consumed_at: u64,
    pub model_started_at: Option<u64>,
    pub first_token_at: Option<u64>,
    pub first_text_at: Option<u64>,
    pub first_step_streamed_at: Option<u64>,
    pub first_step_input_tokens: Option<u64>,
    pub first_step_cache_read_tokens: Option<u64>,
}

pub fn opencode_submission_timing(
    path: &Path,
    session: &str,
    message: &str,
) -> Option<OpenCodeSubmissionTiming> {
    let conn = open_readonly(path).ok()?;
    conn.query_row(
        "WITH input AS (
             SELECT seq, time_created FROM session_message
              WHERE session_id = ?1 AND id = ?2 AND type IN ('user', 'synthetic')
         ), next_boundary AS (
             SELECT seq, type, id, time_created, data FROM session_message
              WHERE session_id = ?1 AND seq > (SELECT seq FROM input)
                AND type IN ('assistant', 'user', 'synthetic', 'idle')
              ORDER BY seq LIMIT 1
         )
         SELECT input.time_created, step.time_created,
                json_extract(step.data, '$.time.firstToken'),
                (SELECT min(time_created) FROM session_part
                  WHERE session_id = ?1 AND message_id = step.id AND type = 'text'),
                json_extract(step.data, '$.time.streamed'),
                json_extract(step.data, '$.tokens.input'),
                json_extract(step.data, '$.tokens.cache.read')
           FROM input LEFT JOIN next_boundary step ON step.type = 'assistant'",
        params![session, message],
        |row| Ok(OpenCodeSubmissionTiming {
            consumed_at: row.get(0)?,
            model_started_at: row.get(1)?,
            first_token_at: row.get(2)?,
            first_text_at: row.get(3)?,
            first_step_streamed_at: row.get(4)?,
            first_step_input_tokens: row.get(5)?,
            first_step_cache_read_tokens: row.get(6)?,
        }),
    ).ok()
}

fn read_v2_session_items(conn: &Connection, session_id: String) -> Option<(String, Vec<Value>)> {
    let mut msg_stmt = conn
        .prepare("SELECT id, type, time_created, data FROM session_message WHERE session_id = ?1 ORDER BY seq ASC, time_created ASC, id ASC")
        .ok()?;
    let mut part_stmt = conn
        .prepare("SELECT message_id, type, data FROM session_part WHERE session_id = ?1 ORDER BY ordinal ASC, time_created ASC")
        .ok()?;
    let mut texts_by_msg: HashMap<String, Vec<String>> = HashMap::new();
    let part_rows = part_stmt
        .query_map([&session_id], |r| {
            Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?, r.get::<_, String>(2)?))
        })
        .ok()?;
    for row in part_rows.flatten() {
        if row.1 == "text"
            && let Ok(v) = serde_json::from_str::<Value>(&row.2)
            && let Some(txt) = v.get("text").and_then(|t| t.as_str())
            && !txt.trim().is_empty()
        {
            texts_by_msg.entry(row.0).or_default().push(txt.to_string());
        }
    }
    let mut items = Vec::new();
    let msg_rows = msg_stmt
        .query_map([&session_id], |r| {
            Ok((
                r.get::<_, String>(0)?,
                r.get::<_, String>(1)?,
                r.get::<_, i64>(2)?,
                r.get::<_, String>(3)?,
            ))
        })
        .ok()?;
    for (msg_id, msg_type, ts, raw_data) in msg_rows.flatten() {
        let kind = if msg_type == "user" { "user" } else { "assistant" };
        let text = if let Some(parts) = texts_by_msg.get(&msg_id) {
            parts.join("\n\n")
        } else if msg_type == "user" {
            serde_json::from_str::<Value>(&raw_data)
                .ok()
                .and_then(|v| v.get("text").and_then(|t| t.as_str()).map(ToString::to_string))
                .unwrap_or_default()
        } else {
            String::new()
        };
        if text.trim().is_empty() {
            continue;
        }
        items.push(json!({
            "id": msg_id,
            "kind": kind,
            "at": ts,
            "text": text,
            "truncated": false,
        }));
    }
    Some((session_id, items))
}

fn read_v1_session_items(conn: &Connection, session_id: String) -> Option<(String, Vec<Value>)> {
    let mut msg_stmt = conn
        .prepare("SELECT id, time_created, data FROM message WHERE session_id = ?1 ORDER BY time_created ASC, id ASC")
        .ok()?;
    let mut part_stmt = conn
        .prepare("SELECT message_id, data FROM part WHERE session_id = ?1 ORDER BY time_created ASC, id ASC")
        .ok()?;
    let mut texts_by_msg: HashMap<String, Vec<String>> = HashMap::new();
    let part_rows = part_stmt
        .query_map([&session_id], |r| Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?)))
        .ok()?;
    for row in part_rows.flatten() {
        if let Ok(v) = serde_json::from_str::<Value>(&row.1)
            && v.get("type").and_then(|t| t.as_str()) == Some("text")
            && let Some(txt) = v.get("text").and_then(|t| t.as_str())
            && !txt.trim().is_empty()
        {
            texts_by_msg.entry(row.0).or_default().push(txt.to_string());
        }
    }
    let mut items = Vec::new();
    let msg_rows = msg_stmt
        .query_map([&session_id], |r| {
            Ok((r.get::<_, String>(0)?, r.get::<_, i64>(1)?, r.get::<_, String>(2)?))
        })
        .ok()?;
    for (msg_id, ts, raw_data) in msg_rows.flatten() {
        let role = serde_json::from_str::<Value>(&raw_data)
            .ok()
            .and_then(|v| v.get("role").and_then(|r| r.as_str()).map(ToString::to_string))
            .unwrap_or_else(|| "assistant".to_string());
        let kind = if role == "user" { "user" } else { "assistant" };
        let Some(parts) = texts_by_msg.get(&msg_id) else {
            continue;
        };
        let text = parts.join("\n\n");
        if text.trim().is_empty() {
            continue;
        }
        items.push(json!({
            "id": msg_id,
            "kind": kind,
            "at": ts,
            "text": text,
            "truncated": false,
        }));
    }
    Some((session_id, items))
}

/// Reads active remote MCP OAuth credential labels from OpenCode v2's `opencode.db`.
pub fn opencode_authenticated_mcp_labels(db_path: &Path) -> Vec<String> {
    let mut out = Vec::new();
    if !db_path.is_file() {
        return out;
    }
    let Ok(conn) = Connection::open_with_flags(
        db_path,
        OpenFlags::SQLITE_OPEN_READ_ONLY | OpenFlags::SQLITE_OPEN_NO_MUTEX,
    ) else {
        return out;
    };
    let Ok(mut stmt) = conn.prepare(
        "SELECT label FROM credential WHERE active = 1 AND integration_id LIKE 'mcp_%' AND label IS NOT NULL",
    ) else {
        return out;
    };
    let Ok(rows) = stmt.query_map([], |row| row.get::<_, String>(0)) else {
        return out;
    };
    for label in rows.flatten() {
        let trimmed = label.trim();
        if !trimmed.is_empty() {
            out.push(trimmed.to_string());
        }
    }
    out
}

fn query_cwd_session_candidates(
    conn: &Connection,
    has_table: bool,
    table: &str,
    select_model: bool,
    cwd: &str,
    cutoff: Option<i64>,
    exclude_sids: &HashSet<String>,
) -> Option<(String, i64, Option<String>)> {
    if !has_table {
        return None;
    }
    let cols = if select_model { "id, time_updated, model" } else { "id, time_updated" };
    let mut candidates: Vec<(String, i64, Option<String>)> = Vec::new();
    if let Some(c) = cutoff {
        let sql = format!(
            "SELECT {cols} FROM {table} WHERE directory = ?1 AND time_updated >= ?2 ORDER BY time_updated DESC LIMIT 20"
        );
        if let Ok(mut stmt) = conn.prepare(&sql)
            && let Ok(rows) = stmt.query_map(params![cwd, c], |r| {
                Ok((
                    r.get(0)?,
                    r.get(1)?,
                    if select_model { r.get(2)? } else { None },
                ))
            })
        {
            candidates.extend(rows.flatten());
        }
    } else {
        let sql = format!(
            "SELECT {cols} FROM {table} WHERE directory = ?1 ORDER BY time_updated DESC LIMIT 20"
        );
        if let Ok(mut stmt) = conn.prepare(&sql)
            && let Ok(rows) = stmt.query_map([cwd], |r| {
                Ok((
                    r.get(0)?,
                    r.get(1)?,
                    if select_model { r.get(2)? } else { None },
                ))
            })
        {
            candidates.extend(rows.flatten());
        }
    }
    candidates.into_iter().find(|(id, _, _)| !exclude_sids.contains(id))
}

/// Fetches assistant usage message JSON payloads for the matching OpenCode v1 or v2 session.
pub fn read_opencode_usage_rows(
    db_path: &Path,
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
    exclude_sids: &HashSet<String>,
) -> Option<OpenCodeUsageRows> {
    if !db_path.is_file() {
        return None;
    }
    let conn = open_readonly(db_path).ok()?;
    let has_v2 = sqlite_has_table(&conn, "session_v2") && sqlite_has_table(&conn, "session_message");
    let has_v1 = sqlite_has_table(&conn, "session") && sqlite_has_table(&conn, "message");

    let mut v2_pick: Option<(String, i64, Option<String>)> = None;
    let mut v1_pick: Option<(String, i64)> = None;

    if let Some(sid) = session_id.filter(|s| !s.is_empty()) {
        if has_v2 {
            v2_pick = conn
                .query_row(
                    "SELECT id, time_updated, model FROM session_v2 WHERE id = ?1 LIMIT 1",
                    [sid],
                    |r| Ok((r.get(0)?, r.get(1)?, r.get(2)?)),
                )
                .ok();
        }
        if v2_pick.is_none() && has_v1 {
            v1_pick = conn
                .query_row(
                    "SELECT id, time_updated FROM session WHERE id = ?1 LIMIT 1",
                    [sid],
                    |r| Ok((r.get(0)?, r.get(1)?)),
                )
                .ok();
        }
    } else if allow_cwd_fallback && !cwd.is_empty() {
        let cutoff = min_updated_ms.map(|m| i64::try_from(m.saturating_sub(5_000)).unwrap_or(i64::MAX));
        v2_pick = query_cwd_session_candidates(
            &conn,
            has_v2,
            "session_v2",
            true,
            cwd,
            cutoff,
            exclude_sids,
        );
        v1_pick = query_cwd_session_candidates(
            &conn,
            has_v1,
            "session",
            false,
            cwd,
            cutoff,
            exclude_sids,
        )
        .map(|(id, ts, _)| (id, ts));
    } else {
        return None;
    }

    let (use_v2, ses_id, ses_updated, v2_model_json) = match (v2_pick, v1_pick) {
        (Some((id2, ts2, m2)), Some((id1, ts1))) => {
            if ts2 >= ts1 { (true, id2, ts2, m2) } else { (false, id1, ts1, None) }
        }
        (Some((id2, ts2, m2)), None) => (true, id2, ts2, m2),
        (None, Some((id1, ts1))) => (false, id1, ts1, None),
        (None, None) => return None,
    };

    let sql = if use_v2 {
        "SELECT data FROM session_message WHERE session_id = ?1 AND type = 'assistant' ORDER BY seq ASC, time_created ASC"
    } else {
        "SELECT data FROM message WHERE session_id = ?1 ORDER BY time_created ASC"
    };
    let mut msg_stmt = conn.prepare(sql).ok()?;
    let rows = msg_stmt.query_map([ses_id.as_str()], |r| r.get::<_, String>(0)).ok()?;
    let message_json_rows: Vec<String> = rows.flatten().collect();

    Some(OpenCodeUsageRows {
        session_id: ses_id,
        use_v2,
        as_of_ms: u64::try_from(ses_updated.max(0)).unwrap_or(0),
        v2_model_json,
        message_json_rows,
    })
}

#[cfg(test)]
mod tests {
    #[test]
    fn submission_timing_separates_consumption_from_model_start_and_token() {
        let path = std::env::temp_dir().join(format!("md-submission-timing-{}.db", std::process::id()));
        let _ = std::fs::remove_file(&path);
        let conn = Connection::open(&path).unwrap();
        conn.execute_batch(
            r#"CREATE TABLE session_message (id TEXT, session_id TEXT, type TEXT, seq INTEGER, time_created INTEGER, data TEXT);
               CREATE TABLE session_part (session_id TEXT, message_id TEXT, type TEXT, time_created INTEGER);
               INSERT INTO session_message VALUES
                ('prior','qa','assistant',1,40,'{}'),
                ('first','qa','user',2,100,'{}'),
                ('next','qa','synthetic',3,120,'{}'),
                ('model','qa','assistant',4,130,'{"time":{"firstToken":135,"streamed":170},"tokens":{"input":8,"cache":{"read":20}}}'),
                ('model','other','assistant',4,120,'{}');
               INSERT INTO session_part VALUES
                ('other','model','text',125), ('qa','model','reasoning',135), ('qa','model','text',151);"#,
        ).unwrap();
        let first = opencode_submission_timing(&path, "qa", "first").unwrap();
        assert_eq!(first.consumed_at, 100);
        assert_eq!(first.model_started_at, None);
        let next = opencode_submission_timing(&path, "qa", "next").unwrap();
        assert_eq!(next.consumed_at, 120);
        assert_eq!(next.model_started_at, Some(130));
        assert_eq!(next.first_token_at, Some(135));
        assert_eq!(next.first_text_at, Some(151));
        assert_eq!(next.first_step_input_tokens, Some(8));
        assert!(opencode_submission_timing(&path, "qa", "still-pending").is_none());
        drop(conn);
        std::fs::remove_file(path).unwrap();
    }

    #[test]
    fn open_turn_is_scoped_to_the_attachment_and_only_assistant_parts_count_as_progress() {
        let temp = std::env::temp_dir().join(format!("md-turn-{}.db", std::process::id()));
        let _ = std::fs::remove_file(&temp);
        let conn = Connection::open(&temp).unwrap();
        conn.execute_batch(
            "CREATE TABLE session_v2 (id TEXT PRIMARY KEY, time_busy INTEGER, time_idle INTEGER, idle_outcome TEXT);
             CREATE TABLE session_message (id TEXT PRIMARY KEY, session_id TEXT, type TEXT, seq INTEGER, time_created INTEGER);
             CREATE TABLE session_part (session_id TEXT, message_id TEXT, type TEXT, time_created INTEGER, time_updated INTEGER);
             INSERT INTO session_v2 VALUES ('qa', 100, 50, 'succeeded');
             INSERT INTO session_message VALUES
                ('old', 'qa', 'assistant', 1, 40), ('new', 'qa', 'assistant', 2, 124),
                ('queued', 'qa', 'user', 3, 160), ('sibling', 'other', 'assistant', 1, 180);
             INSERT INTO session_part VALUES ('qa', 'old', 'text', 40, 60),
                ('qa', 'new', 'tool', 125, 150), ('qa', 'queued', 'text', 160, 170);"
        ).unwrap();
        assert!(opencode_session_has_open_turn_since(&temp, "qa", 90));
        assert!(!opencode_idle_after_interrupt(&temp, "qa"));
        assert!(!opencode_session_has_open_turn_since(&temp, "qa", 110));
        assert_eq!(opencode_turn_activity(&temp, "qa"), Some((100, 50, 150)));

        // A stale failure summary pre-dates an assistant step doing real work.
        conn.execute("UPDATE session_v2 SET time_idle = 110, idle_outcome = 'failed' WHERE id = 'qa'", []).unwrap();
        assert!(opencode_session_has_open_turn_since(&temp, "qa", 110));
        assert!(!opencode_session_has_open_turn_since(&temp, "qa", 130));
        assert_eq!(opencode_turn_activity(&temp, "qa"), Some((124, 110, 150)));

        // A new idle wins even if a completed step is updated after it.
        conn.execute("UPDATE session_part SET time_updated = 190 WHERE message_id = 'new'", []).unwrap();
        conn.execute("UPDATE session_v2 SET time_idle = 175 WHERE id = 'qa'", []).unwrap();
        assert!(!opencode_session_has_open_turn_since(&temp, "qa", 90));
        assert_eq!(opencode_turn_activity(&temp, "qa"), Some((100, 175, 0)));
        drop(conn);
        std::fs::remove_file(temp).unwrap();
    }

    use super::*;

    #[test]
    fn provider_dbs_validates_and_queries_opencode_and_codex_snapshots() {
        let tmp = std::env::temp_dir().join(format!("md-db-prov-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&tmp);
        std::fs::create_dir_all(&tmp).unwrap();

        let oc_db = tmp.join("opencode.db");
        let conn = Connection::open(&oc_db).unwrap();
        conn.execute_batch(
            "CREATE TABLE session_v2 (id TEXT PRIMARY KEY, directory TEXT, time_updated INTEGER, model TEXT);
             CREATE TABLE session_message (id TEXT, session_id TEXT, type TEXT, seq INTEGER, time_created INTEGER, data TEXT);
             INSERT INTO session_v2 VALUES ('ses-1', '/tmp/proj', 2000, '{\"id\":\"m1\"}');
             INSERT INTO session_message VALUES ('m1', 'ses-1', 'assistant', 1, 2000, '{\"cost\":0.1}');",
        )
        .unwrap();
        drop(conn);

        assert!(validate_sqlite_readonly(&oc_db).is_ok());
        assert_eq!(find_opencode_session_cwd(&oc_db, "ses-1").as_deref(), Some("/tmp/proj"));
        let rows = read_opencode_usage_rows(&oc_db, "/tmp/proj", None, true, None, &HashSet::new()).unwrap();
        assert_eq!(rows.session_id, "ses-1");
        assert!(rows.use_v2);
        assert_eq!(rows.message_json_rows.len(), 1);

        let cx_db = tmp.join("codex.sqlite");
        let conn = Connection::open(&cx_db).unwrap();
        conn.execute_batch(
            "CREATE TABLE stage1_outputs (thread_id TEXT, source_updated_at INTEGER, raw_memory TEXT);
             INSERT INTO stage1_outputs VALUES ('t1', 100, 'brand palette note');",
        )
        .unwrap();
        drop(conn);
        let mems = read_codex_stage1_memories(&cx_db).unwrap();
        assert_eq!(mems, vec!["brand palette note".to_string()]);

        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn opencode_session_items_for_respects_sleeping_and_excluded_sibling_sessions() {
        let tmp = std::env::temp_dir().join(format!("md-db-ses-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&tmp);
        std::fs::create_dir_all(&tmp).unwrap();

        let oc_db = tmp.join("opencode.db");
        let conn = Connection::open(&oc_db).unwrap();
        conn.execute_batch(
            "CREATE TABLE session_v2 (id TEXT PRIMARY KEY, directory TEXT, time_updated INTEGER, model TEXT);
             CREATE TABLE session_message (id TEXT, session_id TEXT, type TEXT, seq INTEGER, time_created INTEGER, data TEXT);
             CREATE TABLE session_part (id TEXT, session_id TEXT, message_id TEXT, type TEXT, ordinal INTEGER, time_created INTEGER, data TEXT);
             INSERT INTO session_v2 VALUES ('ses-dwight', '/tmp/shared', 3000, '{\"id\":\"m1\"}');
             INSERT INTO session_v2 VALUES ('ses-designer', '/tmp/shared', 2000, '{\"id\":\"m1\"}');
             INSERT INTO session_message VALUES ('m-dw', 'ses-dwight', 'user', 1, 3000, '{\"text\":\"dwight prompt\"}');
             INSERT INTO session_message VALUES ('m-ds', 'ses-designer', 'user', 1, 2000, '{\"text\":\"designer prompt\"}');
             INSERT INTO session_message VALUES ('m-hive', 'ses-designer', 'synthetic', 2, 2100, '{}');",
        )
        .unwrap();
        drop(conn);

        assert!(has_opencode_queue_message(&oc_db, "ses-designer", "m-ds"));
        assert!(has_opencode_queue_message(&oc_db, "ses-designer", "m-hive"));
        assert!(!has_opencode_queue_message(&oc_db, "ses-designer", "m-dw"));
        assert!(!has_opencode_queue_message(&oc_db, "ses-designer", "designer prompt"));

        let mut exclude = HashSet::new();
        exclude.insert("ses-dwight".to_string());

        // Sleeping agent without own session_id must NOT fall back to sibling's shared CWD session.
        assert!(read_opencode_session_items_for(&oc_db, "/tmp/shared", None, false, &exclude).is_none());

        // Sleeping agent WITH own session_id gets its own session.
        let (ds_id, ds_items) =
            read_opencode_session_items_for(&oc_db, "/tmp/shared", Some("ses-designer"), false, &exclude)
                .unwrap();
        assert_eq!(ds_id, "ses-designer");
        assert_eq!(ds_items[0]["text"], "designer prompt");

        // Awake agent without session_id excludes sibling-claimed sessions during CWD fallback.
        let (picked_id, _) =
            read_opencode_session_items_for(&oc_db, "/tmp/shared", None, true, &exclude).unwrap();
        assert_eq!(picked_id, "ses-designer");

        // Unknown explicit session_id must NOT leak sibling CWD session even if fallback enabled.
        assert!(
            read_opencode_session_items_for(&oc_db, "/tmp/shared", Some("ses-missing"), true, &exclude)
                .is_none()
        );

        let _ = std::fs::remove_dir_all(&tmp);
    }
}
