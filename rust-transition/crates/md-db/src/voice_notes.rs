//! Operator-owned notes in the active floor's SQLite store. Agent checkpoint
//! files can be rewritten by providers and are never the authority for these.
use crate::{DbError, PersistStore};
use rusqlite::params;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Default, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Scope {
    #[default]
    Office,
    Project,
    Agent,
}

#[derive(Clone, Copy, Default, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Category {
    #[default]
    Fact,
    Preference,
    Decision,
    Lesson,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Previous {
    pub text: String,
    pub superseded_at: u64,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Note {
    pub id: String,
    pub revision: u64,
    pub text: String,
    pub category: Category,
    pub topic: String,
    pub scope: Scope,
    pub target: Option<String>,
    pub created_at: u64,
    pub updated_at: u64,
    pub archived: bool,
    pub previous: Vec<Previous>,
}

impl PersistStore {
    pub fn voice_notes(&self) -> Result<Vec<Note>, DbError> {
        let mut stmt = self
            .conn
            .prepare("SELECT document FROM voice_notes ORDER BY updated_at DESC, rowid DESC")?;
        let rows = stmt.query_map([], |row| row.get::<_, String>(0))?;
        rows.map(|row| Ok(serde_json::from_str(&row?)?)).collect()
    }

    pub fn save_voice_note(&self, note: &Note) -> Result<(), DbError> {
        self.conn.execute(
            "INSERT INTO voice_notes(id,updated_at,document) VALUES (?1,?2,?3)
             ON CONFLICT(id) DO UPDATE SET updated_at=excluded.updated_at, document=excluded.document",
            params![note.id, note.updated_at, serde_json::to_string(note)?],
        )?;
        Ok(())
    }

    pub fn delete_voice_note(&self, id: &str) -> Result<bool, DbError> {
        Ok(self
            .conn
            .execute("DELETE FROM voice_notes WHERE id=?1", [id])?
            == 1)
    }
}
