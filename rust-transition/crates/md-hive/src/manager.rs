//! Hive filesystem manager (`registry.json`, `tasks.json`, `board.md`,
//! `log.jsonl`, `agents/<id>/inbox`) mirroring `src/main/hive.ts`.

use md_core::CoreError;
use md_core::damaged::{DamagedFiles, IntegrityIssue, JsonShape, ReadOutcome};
use md_core::repo_fs::{atomic_write_json, is_safe_id};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct HiveSearchHit {
    pub file: String,
    pub line: usize,
    pub snippet: String,
}

#[path = "task_snapshot.rs"]
mod task_snapshot;

#[derive(Debug, Default)]
pub struct HiveManager {
    home: Option<PathBuf>,
    damage: DamagedFiles,
    snapshot: Option<task_snapshot::Snapshot>,
    pub(crate) mail_cache: std::sync::Arc<crate::manager_messaging::MailCache>,
}

impl HiveManager {
    pub fn new(home: Option<PathBuf>) -> Self {
        Self {
            home,
            damage: DamagedFiles::new(),
            snapshot: None,
            mail_cache: Default::default(),
        }
    }

    pub fn set_home(&mut self, home: Option<PathBuf>) {
        if self.home != home {
            self.snapshot = None;
            self.home = home;
        }
    }

    pub fn mail_reader(&self) -> Self {
        Self { home: self.home.clone(), mail_cache: self.mail_cache.clone(), ..Self::default() }
    }

    pub fn root(&self) -> Option<PathBuf> {
        self.home.as_ref().map(|h| h.join("hive"))
    }

    pub fn ensure_hive(&self) -> Result<PathBuf, CoreError> {
        let root = self
            .root()
            .ok_or_else(|| CoreError::InvalidPath("no harnessHome configured".to_string()))?;
        fs::create_dir_all(root.join("agents"))?;
        fs::create_dir_all(root.join("projects"))?;
        crate::workspace::ensure_brandkit(&root)?;
        fs::create_dir_all(root.join("bin"))?;
        let board = root.join("board.md");
        if !board.exists() {
            fs::write(
                board,
                "# Hive board\n\n_Shared plans live here. The god agent is the scribe._\n",
            )?;
        }
        let tasks = root.join("tasks.json");
        if !tasks.exists() {
            fs::write(tasks, "{\n  \"tasks\": []\n}\n")?;
        }
        ensure_hive_gitignore(&root);
        Ok(root)
    }

    pub fn integrity_issues(&mut self) -> Vec<IntegrityIssue> {
        if let Some(root) = self.root() {
            let _ = self.damage.read(&root.join("registry.json"), JsonShape::Registry);
            let _ = self.damage.read(&root.join("tasks.json"), JsonShape::Tasks);
        }
        self.damage.list()
    }

    pub fn registry(&mut self) -> Value {
        self.checked_registry().unwrap_or_else(|_| serde_json::json!({ "agents": {} }))
    }

    /// Creation must distinguish a new Office from a registry that cannot be read.
    pub fn checked_registry(&mut self) -> Result<Value, CoreError> {
        let Some(root) = self.root() else {
            return Ok(serde_json::json!({ "agents": {} }));
        };
        match self.damage.read(&root.join("registry.json"), JsonShape::Registry) {
            ReadOutcome::Ok(v) => Ok(v),
            ReadOutcome::Missing => Ok(serde_json::json!({ "agents": {} })),
            ReadOutcome::Damaged | ReadOutcome::Unreadable => Err(CoreError::InvalidPath(
                "Cannot verify the resident registry.".to_string(),
            )),
        }
    }

    pub(crate) fn write_registry(&mut self, reg: &Value) -> Result<(), CoreError> {
        let root = self.ensure_hive()?;
        let path = root.join("registry.json");
        if self.damage.is_damaged(&path, JsonShape::Registry) {
            return Err(CoreError::InvalidPath(
                "registry.json is damaged; refusing to overwrite".to_string(),
            ));
        }
        atomic_write_json(&path, reg)?;
        self.damage.mark_wrote(&path);
        Ok(())
    }

    pub fn sync_roster(&mut self, agents: &[Value], archived: &[Value]) -> Result<(), CoreError> {
        if self.root().is_none() {
            return Ok(());
        }
        let mut reg = self.registry();
        let agents_map = ensure_registry_agents_map(&mut reg);

        let mut changed = false;
        let mut present: HashSet<String> = HashSet::new();
        for (list, is_archived) in [(agents, false), (archived, true)] {
            for item in list {
                let Some(obj) = item.as_object() else { continue };
                let Some(id) = obj.get("id").and_then(|v| v.as_str()).filter(|s| is_safe_id(s)) else {
                    continue;
                };
                present.insert(id.to_string());
                let is_god = obj.get("isGod").and_then(|v| v.as_bool()).unwrap_or(false)
                    || id == "god";
                if let Some(existing) = agents_map.get_mut(id) {
                    if crate::roster::temp_has_finished(existing) {
                        if existing["archived"] != true || existing["sleeping"] != false {
                            existing["archived"] = Value::Bool(true);
                            existing["sleeping"] = Value::Bool(false);
                            changed = true;
                        }
                        continue;
                    }
                    let Some(existing) = existing.as_object_mut() else { continue; };
                    // A temporary roster omission archives the row. Undo only the
                    // stop that reconciliation itself set when the resident returns.
                    if !is_archived && existing.remove("stoppedByRemoval") == Some(Value::Bool(true))
                        && !crate::roster::is_stopped(obj)
                    {
                        existing.insert("stopped".into(), Value::Bool(false));
                        changed = true;
                    }
                    let prev_provider = existing
                        .get("provider")
                        .and_then(|v| v.as_str())
                        .map(str::to_string);
                    // Preserve backend hook-driven `status` once present so lagged UI roster saves
                    // cannot clobber `Stop` -> `idle` transitions back to `working`.
                    for k in [
                        "name",
                        "provider",
                        "cwd",
                        "isGod",
                        "sleeping",
                        "onHold",
                        "manualWakeOnly",
                        "sleepLocked",
                        "autoStart",
                        "character",
                        "accent",
                        "appearanceByTheme",
                        "agentFile",
                        "capabilities",
                    ] {
                        if let Some(v) = obj.get(k).cloned()
                            && !(k == "sleeping" && crate::roster::is_stopped(existing))
                            && existing.get(k) != Some(&v)
                        {
                            existing.insert(k.to_string(), v);
                            changed = true;
                        }
                    }
                    if crate::roster::is_stopped(existing)
                        && existing.get("sleeping") == Some(&Value::Bool(true))
                    {
                        existing.insert("sleeping".into(), Value::Bool(false));
                        changed = true;
                    }
                    let next_provider = obj
                        .get("provider")
                        .and_then(|v| v.as_str())
                        .map(str::to_string);
                    let next_model = obj
                        .get("model")
                        .and_then(|v| v.as_str())
                        .map(str::trim)
                        .filter(|s| !s.is_empty());
                    if let Some(m) = next_model {
                        let m_val = Value::String(m.to_string());
                        if existing.get("model") != Some(&m_val) {
                            existing.insert("model".to_string(), m_val);
                            changed = true;
                        }
                    } else if (obj.contains_key("model") || prev_provider != next_provider)
                        && existing.remove("model").is_some()
                    {
                        changed = true;
                    }
                    if !existing.contains_key("status")
                        && let Some(v) = obj.get("status").cloned()
                    {
                        existing.insert("status".to_string(), v);
                        changed = true;
                    }
                    if is_god {
                        let desc = obj.get("description").and_then(|v| v.as_str());
                        let existing_role = existing.get("role").and_then(|v| v.as_str());
                        if existing_role.is_none_or(|s| s.trim().is_empty() || Some(s) == desc) {
                            existing.insert(
                                "role".to_string(),
                                Value::String("orchestrator (god)".to_string()),
                            );
                            changed = true;
                        }
                    }
                    if existing.get("archived").and_then(|v| v.as_bool()) != Some(is_archived) {
                        existing.insert("archived".to_string(), Value::Bool(is_archived));
                        changed = true;
                    }
                    continue;
                }
                let mut entry = Map::new();
                entry.insert("id".to_string(), Value::String(id.to_string()));
                if let Some(name) = obj.get("name").cloned() {
                    entry.insert("name".to_string(), name);
                }
                if is_god {
                    let role_val = obj
                        .get("role")
                        .filter(|v| v.as_str().is_some_and(|s| !s.trim().is_empty()))
                        .cloned()
                        .unwrap_or_else(|| Value::String("orchestrator (god)".to_string()));
                    entry.insert("role".to_string(), role_val);
                } else if let Some(role) = obj.get("role").or_else(|| obj.get("description")).cloned()
                {
                    entry.insert("role".to_string(), role);
                }
                for k in [
                    "provider",
                    "model",
                    "cwd",
                    "isGod",
                    "stopped",
                    "sleeping",
                    "onHold",
                    "manualWakeOnly",
                    "sleepLocked",
                    "autoStart",
                    "status",
                    "character",
                    "accent",
                    "appearanceByTheme",
                    "agentFile",
                    "capabilities",
                ] {
                    if let Some(v) = obj.get(k).cloned() {
                        entry.insert(k.to_string(), v);
                    }
                }
                if crate::roster::is_stopped(&entry) {
                    entry.insert("sleeping".into(), Value::Bool(false));
                }
                entry.insert("archived".to_string(), Value::Bool(is_archived));
                agents_map.insert(id.to_string(), Value::Object(entry));
                if !is_archived && let Some(root) = self.root() {
                    let adir = root.join("agents").join(id);
                    for sub in ["inbox", "inbox/.done", "outbox", "outbox/.sent", "spawn-requests"] {
                        let _ = fs::create_dir_all(adir.join(sub));
                    }
                }
                changed = true;
            }
        }
        // Mark removed non-temp agents as archived & stopped so registry/fleet stay accurate.
        for (id, val) in agents_map.iter_mut() {
            if present.contains(id) {
                continue;
            }
            let Some(obj) = val.as_object_mut() else {
                continue;
            };
            let is_temp = obj.get("isTemp").and_then(|v| v.as_bool()).unwrap_or(false)
                || id.starts_with("worker-");
            let is_god = obj.get("isGod").and_then(|v| v.as_bool()).unwrap_or(false)
                || id == "god";
            if is_temp || is_god {
                continue;
            }
            if obj.get("archived").and_then(|v| v.as_bool()) != Some(true)
                || obj.get("status").and_then(|v| v.as_str()) == Some("working")
            {
                if !crate::roster::is_stopped(obj) {
                    obj.insert("stoppedByRemoval".into(), Value::Bool(true));
                }
                obj.insert("archived".to_string(), Value::Bool(true));
                obj.insert("stopped".to_string(), Value::Bool(true));
                obj.insert("status".to_string(), Value::String("idle".to_string()));
                changed = true;
            }
        }
        if changed {
            self.write_registry(&reg)?;
        }
        Ok(())
    }

    pub fn patch_agent_field(
        &mut self,
        id: &str,
        key: &str,
        value: Option<Value>,
    ) -> Result<bool, CoreError> {
        self.patch_agent(id, |agent| {
            if key == "stopped" {
                agent.remove("stoppedByRemoval");
                if value == Some(Value::Bool(true)) {
                    agent.insert("sleeping".into(), Value::Bool(false));
                }
            }
            if let Some(v) = value {
                agent.insert(key.to_string(), v);
            } else {
                agent.remove(key);
            }
        })
    }

    pub fn patch_agent(
        &mut self,
        id: &str,
        patch: impl FnOnce(&mut Map<String, Value>),
    ) -> Result<bool, CoreError> {
        let mut reg = self.registry();
        let Some(agents) = reg.get_mut("agents").and_then(|v| v.as_object_mut()) else {
            return Ok(false);
        };
        let Some(agent) = agents.get_mut(id).and_then(|v| v.as_object_mut()) else {
            return Ok(false);
        };
        patch(agent);
        self.write_registry(&reg)?;
        Ok(true)
    }

    pub fn tasks(&mut self) -> Value {
        self.root()
            .and_then(|root| self.validated_tasks(&root))
            .map(|(ledger, _)| ledger)
            .unwrap_or_else(|| serde_json::json!({ "tasks": [] }))
    }

    fn validated_tasks(&mut self, root: &Path) -> Option<(Value, bool)> {
        let path = root.join("tasks.json");
        let ReadOutcome::Ok(mut ledger) = self.damage.read(&path, JsonShape::Tasks) else {
            return None;
        };
        let migrated = self.auto_key_tasks(root, &mut ledger) > 0;
        if migrated && atomic_write_json(&path, &ledger).is_ok() {
            self.damage.mark_wrote(&path);
        }
        if let Some(fields) = ledger.as_object_mut() {
            fields.remove("_history");
        }
        Some((ledger, migrated))
    }

    pub fn tasks_archive(&self) -> Value {
        let Some(root) = self.root() else {
            return serde_json::json!({ "tasks": [] });
        };
        let path = root.join("tasks-archive.json");
        fs::read_to_string(path)
            .ok()
            .and_then(|s| serde_json::from_str(&s).ok())
            .unwrap_or_else(|| serde_json::json!({ "tasks": [] }))
    }

    pub fn add_task(&mut self, mut task: Value) -> Result<bool, CoreError> {
        let root = self.ensure_hive()?;
        let path = root.join("tasks.json");
        let mut ledger = self.read_tasks_for_write(&path)?;
        let list = ensure_tasks_array(&mut ledger);
        if let Some(id) = task.get("id").and_then(|v| v.as_str())
            && list
                .iter()
                .any(|existing| existing.get("id").and_then(|v| v.as_str()) == Some(id))
        {
            return Ok(false);
        }
        if task["status"] == "done" && task["completedAt"].is_null() && task["doneAt"].is_null() {
            task["completedAt"] = Value::from(md_core::time::now_ms());
        }
        let index = list.len();
        list.push(task);
        if ledger["tasks"][index]["id"].as_str().is_none_or(|id| id.trim().is_empty()) {
            self.auto_key_tasks(&root, &mut ledger);
        }
        if let Some(home) = &self.home {
            crate::memory::record_completion_memory(home, &mut ledger["tasks"][index]);
        }
        let event = crate::task_history::change(None, &ledger["tasks"][index]);
        crate::task_history::record(&root, &mut ledger, event)?;
        atomic_write_json(&path, &ledger)?;
        self.damage.mark_wrote(&path);
        self.render_board_md(&root, &ledger);
        Ok(true)
    }

    pub fn patch_task(&mut self, id: &str, patch: &Map<String, Value>) -> Result<bool, CoreError> {
        self.patch_task_if_current(id, None, patch)
    }

    /// Compare the card read during preflight with the card being updated.
    pub fn patch_task_if_current(&mut self, id: &str, expected: Option<&Value>, patch: &Map<String, Value>) -> Result<bool, CoreError> {
        let root = self.ensure_hive()?;
        let path = root.join("tasks.json");
        let mut ledger = self.read_tasks_for_write(&path)?;
        let list = ensure_tasks_array(&mut ledger);
        let Some(card) = list
            .iter_mut()
            .find(|c| c.get("id").and_then(|v| v.as_str()) == Some(id))
            .filter(|card| expected.is_none_or(|old| *card == old))
        else {
            return Ok(false);
        };
        let before = card.clone();
        if let Some(fields) = card.as_object_mut() {
            for (k, v) in patch {
                if k != "id" && k != "completionMemory" {
                    fields.insert(k.clone(), v.clone());
                }
            }
        }
        if before["status"] != "done" && card["status"] == "done"
            && card["completedAt"].is_null() && card["doneAt"].is_null()
        {
            card["completedAt"] = Value::from(md_core::time::now_ms());
        } else if before["status"] == "done" && card["status"] != "done"
            && let Some(fields) = card.as_object_mut()
        {
            fields.remove("completedAt");
            fields.remove("doneAt");
        }
        if let Some(home) = &self.home {
            crate::memory::record_completion_memory(home, card);
        }
        let event = crate::task_history::change(Some(&before), card);
        crate::task_history::record(&root, &mut ledger, event)?;
        atomic_write_json(&path, &ledger)?;
        self.damage.mark_wrote(&path);
        self.render_board_md(&root, &ledger);
        Ok(true)
    }

    pub fn delete_task(&mut self, id: &str) -> Result<bool, CoreError> {
        let root = self.ensure_hive()?;
        let path = root.join("tasks.json");
        let mut ledger = self.read_tasks_for_write(&path)?;
        let list = ensure_tasks_array(&mut ledger);
        let before = list.len();
        list.retain(|c| c.get("id").and_then(|v| v.as_str()) != Some(id));
        if list.len() == before {
            return Ok(false);
        }
        if let Some(history) = ledger.get_mut("_history").and_then(Value::as_object_mut) { history.remove(id); }
        atomic_write_json(&path, &ledger)?;
        self.damage.mark_wrote(&path);
        self.render_board_md(&root, &ledger);
        Ok(true)
    }

    pub fn answer_human_qa(
        &mut self,
        id: &str,
        question_index: Option<usize>,
        answer: &str,
        answered_by: &str,
        answered_at_ms: u64,
    ) -> Result<AnsweredQaOutcome, AnswerQaError> {
        self.resolve_human_qa(
            id,
            QaSelector::Index(question_index),
            QaResolution::Answer {
                text: answer,
                chosen: &[],
            },
            answered_by,
            answered_at_ms,
        )
    }

    pub fn resolve_human_qa(
        &mut self,
        id: &str,
        selector: QaSelector<'_>,
        resolution: QaResolution<'_>,
        resolved_by: &str,
        resolved_at_ms: u64,
    ) -> Result<AnsweredQaOutcome, AnswerQaError> {
        let root = self
            .ensure_hive()
            .map_err(|e| AnswerQaError::Storage(e.to_string()))?;
        let path = root.join("tasks.json");
        let mut ledger = self
            .read_tasks_for_write(&path)
            .map_err(|e| AnswerQaError::Storage(e.to_string()))?;
        let list = ensure_tasks_array(&mut ledger);
        let matches = |card: &Value, key| card.get(key).and_then(Value::as_str) == Some(id);
        let card_index = list
            .iter()
            .position(|card| matches(card, "id"))
            .or_else(|| list.iter().position(|card| matches(card, "alias")))
            .ok_or(AnswerQaError::TaskNotFound)?;
        let card = &mut list[card_index];
        let before = card.clone();
        if !crate::dag::task_accepts_human_qa(card) {
            return Err(AnswerQaError::NoMatchingOpenQuestion);
        }
        let card = card.as_object_mut().ok_or(AnswerQaError::TaskNotFound)?;
        let task_id = card
            .get("id")
            .and_then(Value::as_str)
            .ok_or(AnswerQaError::TaskNotFound)?
            .to_owned();
        let assignee = card
            .get("assignee")
            .and_then(Value::as_str)
            .map(str::to_owned);
        let qa = card
            .get_mut("humanQA")
            .and_then(Value::as_array_mut)
            .ok_or(AnswerQaError::NoMatchingOpenQuestion)?;
        let target = match selector {
            QaSelector::Index(Some(i)) => qa.get_mut(i),
            QaSelector::Index(None) => qa
                .iter_mut()
                .rfind(|entry| crate::dag::qa_entry_is_open(entry)),
            QaSelector::Matching {
                question,
                asked_at,
                nth,
            } => qa
                .iter_mut()
                .filter(|entry| {
                    entry.get("q").and_then(Value::as_str) == Some(question)
                        && entry.get("askedAt").and_then(Value::as_str) == asked_at
                })
                .nth(nth),
        };
        let entry = target
            .filter(|entry| crate::dag::qa_entry_is_open(entry))
            .ok_or(AnswerQaError::NoMatchingOpenQuestion)?;
        let timestamp = i64::try_from(resolved_at_ms)
            .ok()
            .and_then(chrono::DateTime::from_timestamp_millis)
            .ok_or_else(|| AnswerQaError::Storage("invalid resolution timestamp".into()))?
            .to_rfc3339();
        let fields = entry
            .as_object_mut()
            .ok_or(AnswerQaError::NoMatchingOpenQuestion)?;
        match resolution {
            QaResolution::Answer { text, chosen } => {
                fields.insert("a".into(), Value::String(text.to_owned()));
                fields.insert("answeredAt".into(), Value::String(timestamp));
                fields.insert("answeredBy".into(), Value::String(resolved_by.to_owned()));
                if !chosen.is_empty() {
                    fields.insert("chosen".into(), serde_json::json!(chosen));
                }
            }
            QaResolution::Dismiss { reason } => {
                fields.insert("dismissedAt".into(), Value::String(timestamp));
                if let Some(reason) = reason {
                    fields.insert("dismissReason".into(), Value::String(reason.to_owned()));
                }
            }
        }
        let answered_entry = entry.clone();
        let now_open_qa = qa
            .iter()
            .filter(|e| crate::dag::qa_entry_is_open(e))
            .count();
        if now_open_qa == 0 && card["status"] == "blocked"
            && !crate::dag::task_is_stopped(&list[card_index])
        {
            let status = if crate::dag::resolved_question_card(&list[card_index]) { "done" } else { "todo" };
            list[card_index]["status"] = Value::String(status.into());
        }
        if let Some(home) = &self.home {
            crate::memory::record_completion_memory(home, &mut list[card_index]);
        }
        let event = crate::task_history::change(Some(&before), &list[card_index]);
        crate::task_history::record(&root, &mut ledger, event).map_err(|e| AnswerQaError::Storage(e.to_string()))?;
        atomic_write_json(&path, &ledger).map_err(|e| AnswerQaError::Storage(e.to_string()))?;
        self.damage.mark_wrote(&path);
        self.render_board_md(&root, &ledger);
        Ok(AnsweredQaOutcome {
            task_id,
            answered_entry,
            assignee,
            now_open_qa,
        })
    }

    /// Allocates the next ticket ID (e.g. `MD-4`) without colliding with existing tasks.
    pub fn next_task_id(&mut self) -> Result<String, CoreError> {
        let root = self.ensure_hive()?;
        let path = root.join("tasks.json");
        let mut ledger = self.read_tasks_for_write(&path)?;
        let fallback_prefix = self.default_ticket_prefix(&root);
        let existing: HashSet<String> = ledger
            .get("tasks")
            .and_then(Value::as_array)
            .into_iter()
            .flatten()
            .filter_map(|t| t.get("id").and_then(Value::as_str).map(ToString::to_string))
            .collect();
        let prefix = ledger
            .get("ticket")
            .and_then(|t| t.get("prefix"))
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or(&fallback_prefix)
            .to_string();
        let mut next_num = ledger
            .get("ticket")
            .and_then(|t| t.get("next"))
            .and_then(Value::as_u64)
            .filter(|&n| n >= 1)
            .unwrap_or(1);
        let mut candidate = format!("{prefix}-{next_num}");
        while existing.contains(&candidate) {
            next_num += 1;
            candidate = format!("{prefix}-{next_num}");
        }
        if let Some(obj) = ledger.as_object_mut() {
            let ticket = obj
                .entry("ticket".to_string())
                .or_insert_with(|| serde_json::json!({}));
            if let Some(t_obj) = ticket.as_object_mut() {
                t_obj.insert("prefix".to_string(), Value::String(prefix));
                t_obj.insert("next".to_string(), Value::Number((next_num + 1).into()));
            }
            let _ = atomic_write_json(&path, &ledger);
            self.damage.mark_wrote(&path);
        }
        Ok(candidate)
    }

    /// Reads unread inbox `.json` messages for `agent_id` and, when `ack` is true,
    /// atomically moves each processed file into `inbox/.done/`.
    pub fn drain_inbox(
        &mut self,
        agent_id: &str,
        ack: bool,
        mut available: impl FnMut(&Value) -> bool,
    ) -> Result<Vec<Value>, CoreError> {
        if !is_safe_id(agent_id) {
            return Err(CoreError::InvalidPath(format!("invalid agent id: {agent_id}")));
        }
        let root = self.ensure_hive()?;
        let inbox_dir = root.join("agents").join(agent_id).join("inbox");
        let done_dir = inbox_dir.join(".done");
        let Ok(entries) = fs::read_dir(&inbox_dir) else {
            return Ok(Vec::new());
        };
        let mut files: Vec<PathBuf> = entries
            .flatten()
            .map(|e| e.path())
            .filter(|p| p.is_file() && p.extension().and_then(|s| s.to_str()) == Some("json"))
            .collect();
        files.sort();
        if ack && !files.is_empty() {
            let _ = fs::create_dir_all(&done_dir);
        }
        let mut messages = Vec::new();
        for file in files {
            let Ok(raw) = fs::read_to_string(&file) else {
                continue;
            };
            let Ok(val) = serde_json::from_str::<Value>(&raw) else {
                continue;
            };
            if !available(&val) {
                continue;
            }
            if ack && let Some(fname) = file.file_name() {
                let mut dst = done_dir.join(fname);
                if dst.exists() {
                    dst = done_dir.join(format!(
                        "{}-{}",
                        uuid::Uuid::new_v4().simple(),
                        fname.to_string_lossy()
                    ));
                }
                if fs::rename(&file, dst).is_err() {
                    continue;
                }
            }
            messages.push(val);
        }
        Ok(messages)
    }

    /// Auto-generates `board.md` as a clean, always-up-to-date projection of `tasks.json`.
    pub fn render_board_md(&self, root: &Path, ledger: &Value) {
        let tasks = ledger
            .get("tasks")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();
        let mut blocked = Vec::new();
        let mut doing = Vec::new();
        let mut todo = Vec::new();
        let mut done = Vec::new();
        for t in &tasks {
            match t.get("status").and_then(Value::as_str).unwrap_or("todo") {
                "blocked" => blocked.push(t),
                "doing" => doing.push(t),
                "done" => done.push(t),
                _ => todo.push(t),
            }
        }
        let fmt_row = |t: &Value| -> String {
            let id = t.get("id").and_then(Value::as_str).unwrap_or("?");
            let title = t.get("title").and_then(Value::as_str).unwrap_or("(untitled)");
            let assignee = t.get("assignee").and_then(Value::as_str).unwrap_or("unassigned");
            let order = t
                .get("orderId")
                .and_then(Value::as_str)
                .map(|o| format!(" · order `{o}`"))
                .unwrap_or_default();
            let deps = crate::dag::dependency_ids(t);
            let deps_str = if deps.is_empty() {
                String::new()
            } else {
                format!(" · depends on {}", deps.join(", "))
            };
            let open_qa = crate::dag::open_human_qa_count(t);
            let qa_str = if open_qa > 0 {
                format!(" · **needs human ({open_qa})**")
            } else {
                String::new()
            };
            format!("- `{id}` **{title}** (`{assignee}`{order}{deps_str}{qa_str})")
        };

        let mut out = String::from(
            "# Hive Board\n\n_Auto-synced from tasks.json._\n\n",
        );
        for (heading, group) in [
            ("## Blocked / Needs Human", &blocked),
            ("## In Progress", &doing),
            ("## To Do", &todo),
        ] {
            out.push_str(heading);
            out.push('\n');
            if group.is_empty() {
                out.push_str("_None_\n");
            } else {
                for t in group {
                    out.push_str(&fmt_row(t));
                    out.push('\n');
                }
            }
            out.push('\n');
        }
        out.push_str("## Done (Recent)\n");
        if done.is_empty() {
            out.push_str("_None_\n");
        } else {
            for t in done.iter().rev().take(20) {
                out.push_str(&fmt_row(t));
                out.push('\n');
            }
        }
        let _ = md_core::repo_fs::atomic_write_string(&root.join("board.md"), &out);
    }

    fn read_tasks_for_write(&mut self, path: &Path) -> Result<Value, CoreError> {
        match self.damage.read(path, JsonShape::Tasks) {
            ReadOutcome::Ok(v) => Ok(v),
            ReadOutcome::Missing => Ok(serde_json::json!({ "tasks": [] })),
            ReadOutcome::Damaged | ReadOutcome::Unreadable => Err(CoreError::InvalidPath(
                "tasks.json is unreadable or damaged; refusing to overwrite".to_string(),
            )),
        }
    }

    pub fn board(&self) -> String {
        let Some(root) = self.root() else {
            return String::new();
        };
        fs::read_to_string(root.join("board.md")).unwrap_or_default()
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum AnswerQaError {
    TaskNotFound,
    NoMatchingOpenQuestion,
    Storage(String),
}

pub enum QaSelector<'a> {
    Index(Option<usize>),
    Matching {
        question: &'a str,
        asked_at: Option<&'a str>,
        nth: usize,
    },
}

pub enum QaResolution<'a> {
    Answer { text: &'a str, chosen: &'a [usize] },
    Dismiss { reason: Option<&'a str> },
}

#[derive(Debug, Clone)]
pub struct AnsweredQaOutcome {
    pub task_id: String,
    pub answered_entry: Value,
    pub assignee: Option<String>,
    pub now_open_qa: usize,
}

pub(crate) fn ensure_registry_agents_map(reg: &mut Value) -> &mut Map<String, Value> {
    if !reg.is_object() {
        *reg = Value::Object(Map::new());
    }
    let reg_obj = match reg {
        Value::Object(obj) => obj,
        _ => unreachable!(),
    };
    if !matches!(reg_obj.get("agents"), Some(Value::Object(_))) {
        reg_obj.insert("agents".to_string(), Value::Object(Map::new()));
    }
    match reg_obj.get_mut("agents") {
        Some(Value::Object(map)) => map,
        _ => unreachable!(),
    }
}

fn ensure_tasks_array(ledger: &mut Value) -> &mut Vec<Value> {
    if !ledger.is_object() {
        *ledger = Value::Object(Map::new());
    }
    let obj = match ledger {
        Value::Object(map) => map,
        _ => unreachable!(),
    };
    if !matches!(obj.get("tasks"), Some(Value::Array(_))) {
        obj.insert("tasks".to_string(), Value::Array(Vec::new()));
    }
    match obj.get_mut("tasks") {
        Some(Value::Array(arr)) => arr,
        _ => unreachable!(),
    }
}

pub const HIVE_IGNORE_LINES: &[&str] = &[
    "fleet.json",
    "/projects/",
    "/skill-proposals/",
    "runs.json",
    "hooks.sock",
    ".floor-lock",
    "cost-ledger.jsonl",
    "log.jsonl",
    ".DS_Store",
    "crashes/",
    "node_modules/",
    ".npm-cache/",
    ".yarn/cache/",
    ".pnpm-store/",
    ".venv/",
    "__pycache__/",
    ".pytest_cache/",
    ".turbo/",
    ".next/",
    ".gradle/",
    ".remotion/",
    "/agents/*/memory.md",
    "/agents/*/memory-archive.md",
    "/agents/*/memory-archive-raw*.md",
    "/agents/*/memory-archive-laptop.md",
    "/agents/*/memory-archive-cloud.md",
    "/agents/*/**/.sync-*.tmp",
    "/sync.git/",
    "/agents/*/handoff.md",
    "/agents/*/codex-memory.md",
    "/backups/",
    "/bin/runtime/md-hook-*.cmd",
    "facts.db-shm",
    "facts.db-wal",
    "/mtime-test-*/",
    "/.palace-stage/",
    "/token-usage.json",
];

pub fn ensure_hive_gitignore(hive_root: &Path) {
    let path = hive_root.join(".gitignore");
    let existing = fs::read_to_string(&path).unwrap_or_default();
    let have: HashSet<&str> = existing.lines().map(str::trim).collect();
    let missing: Vec<&str> = HIVE_IGNORE_LINES
        .iter()
        .copied()
        .filter(|line| !have.contains(line))
        .collect();
    if missing.is_empty() {
        return;
    }
    let mut next = existing;
    if !next.is_empty() && !next.ends_with('\n') {
        next.push('\n');
    }
    for line in missing {
        next.push_str(line);
        next.push('\n');
    }
    let _ = fs::write(&path, next);
}

fn real_with_tail(p: &Path) -> Option<PathBuf> {
    if !p.is_absolute() {
        return None;
    }
    let mut probe = md_core::repo_fs::normalize_lexical(p);
    let mut rest = Vec::new();
    loop {
        if let Ok(mut out) = fs::canonicalize(&probe) {
            for comp in rest.into_iter().rev() {
                out.push(comp);
            }
            return Some(out);
        }
        if fs::symlink_metadata(&probe).is_ok_and(|m| m.file_type().is_symlink()) {
            return None;
        }
        let name = probe.file_name()?.to_os_string();
        rest.push(name);
        probe = probe.parent()?.to_path_buf();
    }
}

/// Returns true iff `folder` is an absolute path strictly inside `<hive_root>/projects`
/// (with symlink traversal checks, matching `src/core/hiveProjects.ts`).
pub fn in_hive_projects(hive_root: &Path, folder: &Path) -> bool {
    let Some(base) = real_with_tail(&hive_root.join("projects")) else {
        return false;
    };
    let Some(real) = real_with_tail(folder) else {
        return false;
    };
    real != base && real.starts_with(&base)
}

/// Top-level project directory (`<hive_root>/projects/<first_component>`) for `folder`.
pub fn hive_project_top_of(hive_root: &Path, folder: &Path) -> Option<PathBuf> {
    let base = real_with_tail(&hive_root.join("projects"))?;
    let real = real_with_tail(folder)?;
    let rel = real.strip_prefix(&base).ok()?;
    let mut comps = rel.components();
    let first = comps.next()?;
    if first.as_os_str() == crate::workspace::AGENTS_PROJECTS_DIR
        && let Some(second) = comps.next()
    {
        return Some(base.join(first).join(second));
    }
    Some(base.join(first))
}

/// Sanitizes an agent id or name into a lowercase project folder slug (`<= 64` chars).
pub fn project_folder_name(name: &str) -> String {
    let mapped: String = name
        .to_ascii_lowercase()
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-') {
                c
            } else {
                '-'
            }
        })
        .collect();
    let trimmed = mapped.trim_matches(['-', '.']);
    let capped: String = trimmed.chars().take(64).collect();
    let clean = capped.trim_end_matches(['-', '.']);
    if clean.is_empty() {
        "project".to_string()
    } else {
        clean.to_string()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn archive_is_newest_first_and_updates_after_filing() {
        let root = std::env::temp_dir().join(uuid::Uuid::new_v4().to_string());
        let mut hive = HiveManager::new(Some(root.clone()));
        for (id, ts) in [("a", 1), ("b", 3), ("c", 2)] {
            hive.send_message(serde_json::json!({"to":"god","id":id,"ts":ts}), "human").unwrap();
            hive.file_inbox_messages("god", &[id.to_string()]);
            assert!(!hive.messages(None, 1).is_empty());
        }
        assert_eq!(hive.messages(None, 1)[0]["id"], "b");
        assert_eq!(hive.messages(Some("human"), 1)[0]["id"], "b");
        assert!(hive.messages_matching(Some("other"), Some("a"), 1).is_empty());
        assert_eq!(hive.messages_matching(None, Some("a"), 1)[0]["ts"], 1);
        assert!(hive.messages_matching(None, Some("missing"), 1).is_empty());
        fs::remove_dir_all(root).unwrap();
    }

    #[test]
    fn rapid_mail_and_explicit_id_retries_keep_each_message() {
        let dir = std::env::temp_dir().join(format!("md-hive-unique-{}", uuid::Uuid::new_v4()));
        let mut hive = HiveManager::new(Some(dir.clone()));
        let inbox = dir.join("hive/agents/god/inbox");
        for n in 0..100 {
            hive.send_message(serde_json::json!({ "to": "god", "body": n }), "human")
                .unwrap();
        }
        assert_eq!(std::fs::read_dir(&inbox).unwrap().count(), 100);
        let msg = serde_json::json!({ "to": "god", "id": "retry-1", "body": "once" });
        let first = hive.send_message(msg.clone(), "human").unwrap();
        assert_eq!(hive.file_inbox_messages("god", &["retry-1".into()]), 1);
        assert_eq!(hive.send_message(msg, "human").unwrap(), first);
        assert!(!inbox.join("retry-1.json").exists());
        assert!(
            hive.send_message(
                serde_json::json!({
                    "to": "god", "id": "retry-1", "body": "different",
                }),
                "human"
            )
            .is_err()
        );
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn idle_outboxes_skip_roster_but_new_broadcast_sees_current_agents() {
        let dir = std::env::temp_dir().join(format!("md-idle-{}", uuid::Uuid::new_v4()));
        let mut hive = HiveManager::new(Some(dir.clone()));
        let root = hive.ensure_hive().unwrap();
        let outbox = root.join("agents/god/outbox");
        fs::create_dir_all(&outbox).unwrap();
        fs::write(root.join("registry.json"), "{").unwrap();
        assert!(hive.drain_outboxes().is_empty());
        assert!(hive.damage.list().is_empty(), "idle drain read the registry");
        atomic_write_json(&root.join("registry.json"), &serde_json::json!({
            "agents": {"god":{}, "designer":{}, "former":{"archived":true}}
        })).unwrap();
        fs::write(outbox.join("request.json"), r#"{"to":"broadcast","body":"review"}"#).unwrap();
        let routed = hive.drain_outboxes();
        assert_eq!(routed[0]["targets"], serde_json::json!(["designer"]));
        assert!(hive.drain_outboxes().is_empty());
        assert_eq!(hive.inbox("designer").len(), 1);
        fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn outbox_retries_partial_broadcast_after_restart_without_redelivery() {
        let dir = std::env::temp_dir().join(format!("md-hive-retry-{}", uuid::Uuid::new_v4()));
        let mut hive = HiveManager::new(Some(dir.clone()));
        hive.ensure_hive().unwrap();
        hive.write_registry(&serde_json::json!({
            "agents": { "first": {}, "second": {} },
        }))
        .unwrap();
        let agents = dir.join("hive/agents");
        let outbox = agents.join("sender/outbox");
        let blocked = agents.join("second/inbox");
        std::fs::create_dir_all(blocked.parent().unwrap()).unwrap();
        std::fs::create_dir_all(&outbox).unwrap();
        std::fs::write(&blocked, "block inbox creation").unwrap();
        std::fs::write(
            outbox.join("work.json"),
            r#"{"to":"broadcast","body":"hello"}"#,
        )
        .unwrap();
        assert!(hive.drain_outboxes().is_empty());
        assert!(!outbox.join(".sent/work.json").exists());
        let first = hive.inbox("first");
        assert_eq!(first.len(), 1);
        let id = first[0]["id"].as_str().unwrap().to_string();
        assert_eq!(
            hive.file_inbox_messages("first", std::slice::from_ref(&id)),
            1
        );

        std::fs::remove_file(blocked).unwrap();
        let mut hive = HiveManager::new(Some(dir.clone()));
        let delivered = hive.drain_outboxes();
        assert_eq!(delivered.len(), 1);
        assert_eq!(delivered[0]["id"], id);
        assert_eq!(hive.inbox("second").len(), 1);
        assert!(hive.inbox("first").is_empty());
        assert!(outbox.join(".sent/work.json").is_file());
        assert!(hive.drain_outboxes().is_empty());
        std::fs::remove_dir_all(dir).unwrap();
    }

    #[test]
    fn tasks_add_patch_delete_and_search_work() {
        let dir = std::env::temp_dir().join(format!(
            "md-hive-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let mut mgr = HiveManager::new(Some(dir.clone()));
        assert!(mgr
            .add_task(serde_json::json!({
                "id": "MD-1",
                "title": "Port HookServer to Axum",
                "status": "todo"
            }))
            .unwrap());
        assert!(!mgr
            .add_task(serde_json::json!({ "id": "MD-1", "title": "dup" }))
            .unwrap());

        let mut patch = Map::new();
        patch.insert("status".to_string(), Value::String("done".to_string()));
        assert!(mgr.patch_task("MD-1", &patch).unwrap());

        let completed = mgr.tasks()["tasks"][0]["completedAt"].as_u64().unwrap();
        assert!(mgr.patch_task("MD-1", &patch).unwrap());
        assert_eq!(mgr.tasks()["tasks"][0]["completedAt"], completed);
        patch.insert("status".into(), serde_json::json!("todo"));
        assert!(mgr.patch_task("MD-1", &patch).unwrap());
        assert!(mgr.tasks()["tasks"][0]["completedAt"].is_null());
        let hits = mgr.text_search("HookServer");
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].file, "tasks.json");

        assert!(mgr.delete_task("MD-1").unwrap());

        let active = vec![
            serde_json::json!({
                "id": "god",
                "name": "Michael",
                "isGod": true,
                "description": "Runs the office, sorts requests.",
                "provider": "opencode"
            }),
            serde_json::json!({
                "id": "eng-1",
                "name": "Engineer",
                "description": "Writes Rust",
                "provider": "claude"
            }),
        ];
        mgr.sync_roster(&active, &[]).unwrap();
        assert_eq!(mgr.registry()["agents"]["god"]["role"], "orchestrator (god)");
        assert!(mgr
            .patch_agent_field("god", "startedAt", Some(Value::Number(12345.into())))
            .unwrap());
        mgr.sync_roster(&active, &[]).unwrap();
        assert_eq!(mgr.registry()["agents"]["god"]["role"], "orchestrator (god)");
        assert_eq!(mgr.registry()["agents"]["god"]["startedAt"], 12345);
        assert!(mgr
            .patch_agent_field("eng-1", "role", Some(Value::String("Builder".to_string())))
            .unwrap());
        let reg = mgr.registry();
        assert_eq!(reg["agents"]["eng-1"]["role"], "Builder");

        // Outbox -> Inbox routing test
        let outbox_dir = dir.join("hive/agents/god/outbox");
        fs::create_dir_all(&outbox_dir).unwrap();
        fs::write(
            outbox_dir.join("order.json"),
            r#"{"to":"eng-1","act":"request","subject":"Do X","body":"Please run checks"}"#,
        )
        .unwrap();
        let routed = mgr.drain_outboxes();
        assert_eq!(routed.len(), 1);
        assert_eq!(mgr.inbox("eng-1").len(), 1);
        assert!(!outbox_dir.join("order.json").exists());
        assert!(outbox_dir.join(".sent/order.json").exists());
        assert_eq!(mgr.messages(Some("god"), 10), routed);
        assert_eq!(mgr.messages(Some("eng-1"), 10), routed);

        // god -> human must NOT loop back into god/inbox; worker -> human routes to god
        fs::write(
            outbox_dir.join("ask-human.json"),
            r#"{"to":"human","act":"ask","subject":"Status?","body":"What next?"}"#,
        )
        .unwrap();
        let worker_outbox = dir.join("hive/agents/eng-1/outbox");
        fs::create_dir_all(&worker_outbox).unwrap();
        fs::write(
            worker_outbox.join("worker-human.json"),
            r#"{"to":"human","act":"inform","subject":"Review","body":"Ready"}"#,
        )
        .unwrap();
        let routed_human = mgr.drain_outboxes();
        assert_eq!(routed_human.len(), 2);
        let god_inbox = mgr.inbox("god");
        assert_eq!(god_inbox.len(), 1);
        assert_eq!(god_inbox[0]["from"], "eng-1");
        assert!(outbox_dir.join(".sent/ask-human.json").exists());

        // Removing a non-temp agent from roster archives it in registry.json
        mgr.sync_roster(&[], &[]).unwrap();
        let reg2 = mgr.registry();
        assert_eq!(reg2["agents"]["eng-1"]["archived"], true);

        let gi = fs::read_to_string(dir.join("hive/.gitignore")).unwrap();
        assert!(gi.contains("/projects/"));
        assert!(gi.contains("fleet.json"));
        assert!(in_hive_projects(&dir.join("hive"), &dir.join("hive/projects/anvil-gtm")));
        assert!(!in_hive_projects(&dir.join("hive"), &dir.join("hive/projects")));
        assert!(!in_hive_projects(&dir.join("hive"), &dir.join("hive/agents")));
        assert_eq!(project_folder_name("Worker ACME 1!"), "worker-acme-1");

        // Unkeyed tasks written directly to tasks.json are auto-keyed from home initials.
        let tasks_path = dir.join("hive/tasks.json");
        fs::write(
            &tasks_path,
            serde_json::json!({
                "tasks": [
                    { "title": "First card", "status": "todo" },
                    { "id": "CUSTOM-9", "title": "Pre-keyed", "status": "doing" },
                    { "title": "Third card", "status": "blocked" }
                ]
            })
            .to_string(),
        )
        .unwrap();
        let keyed = mgr.tasks();
        let arr = keyed["tasks"].as_array().unwrap();
        assert_eq!(arr[0]["id"].as_str().unwrap(), &format!("{}-1", mgr.default_ticket_prefix(&dir.join("hive"))));
        assert_eq!(arr[1]["id"], "CUSTOM-9");
        assert_eq!(arr[2]["id"].as_str().unwrap(), &format!("{}-2", mgr.default_ticket_prefix(&dir.join("hive"))));

        mgr.append_log_with_cap(&serde_json::json!({ "kind": "rot-1", "msg": "aaaa" }), 20);
        mgr.append_log_with_cap(&serde_json::json!({ "kind": "rot-2", "msg": "bbbb" }), 20);
        assert!(dir.join("hive/log.jsonl.1").exists());
        assert!(dir.join("hive/log.jsonl").exists());

        // Regression: lagged UI roster sync must not clobber hook-driven status.
        mgr.patch_agent_field("god", "status", Some(Value::String("idle".to_string())))
            .unwrap();
        let stale_roster = vec![serde_json::json!({
            "id": "god",
            "name": "Michael",
            "isGod": true,
            "provider": "antigravity",
            "status": "working",
            "character": "custom:abcd",
            "accent": "lilac",
            "appearanceByTheme": { "classic": { "bodyId": "captain" } }
        })];
        mgr.patch_agent_field("god", "model", Some(Value::String("opencode/flint-40b-free".into()))).unwrap();
        mgr.sync_roster(&stale_roster, &[]).unwrap();
        let updated = mgr.registry();
        let god = &updated["agents"]["god"];
        assert_eq!(god["status"], "idle");
        assert_eq!(god["provider"], "antigravity");
        assert!(god.get("model").is_none(), "provider change without model must clear stale model");
        assert_eq!(god["character"], "custom:abcd");
        assert_eq!(god["accent"], "lilac");
        assert_eq!(god["appearanceByTheme"]["classic"]["bodyId"], "captain");

        fs::remove_dir_all(&dir).ok();
    }

    #[test]
    fn drain_outboxes_quarantines_stray_pending_files_and_missing_source_dirs() {
        let dir = std::env::temp_dir().join(format!("md-hive-pending-{}", uuid::Uuid::new_v4()));
        let mut mgr = HiveManager::new(Some(dir.clone()));
        mgr.ensure_hive().unwrap();

        let outbox = dir.join("hive/agents/god/outbox");
        let pending = outbox.join(".pending");
        fs::create_dir_all(&pending).unwrap();

        // Stray regular file written directly into .pending/
        fs::write(pending.join("orphan-reply.json"), r#"{"to":"human"}"#).unwrap();
        // Abandoned pending directory with no source/ subdir
        fs::create_dir_all(pending.join("abandoned-job")).unwrap();

        assert!(mgr.drain_outboxes().is_empty());
        assert!(!pending.join("orphan-reply.json").exists());
        assert!(!pending.join("abandoned-job").exists());
        assert!(outbox.join(".sent/stray-orphan-reply.json").is_file());

        fs::remove_dir_all(&dir).ok();
    }
}
