//! Hive messaging, outbox delivery, logging, worker registration, and search helpers.

use crate::manager::{HiveManager, HiveSearchHit, ensure_registry_agents_map};
use md_core::CoreError;
use md_core::repo_fs::{atomic_write_json, is_safe_id, read_json_dir};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};
use std::collections::{HashMap, HashSet};
use std::fs;
use std::io::Write;
use std::path::{Path, PathBuf};

#[derive(Debug, Default)]
pub struct OutboxDrain {
    pub messages: Vec<Value>,
    pub temp_reports: Vec<PendingTempReport>,
}

/// A managed task's completion receipt lives in the outbox delivery journal
/// until the worker lifecycle has settled the corresponding card.
#[derive(Debug, Deserialize, Serialize)]
pub struct PendingTempReport {
    pub message_id: String,
    pub worker_id: String,
    pub task_id: String,
    pub body: String,
    #[serde(default)]
    pub instruction_receipt: Option<String>,
    #[serde(default)]
    pub project: Option<TempReportProject>,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct TempReportProject {
    pub repo: PathBuf,
    pub workspace: PathBuf,
}

/// Office assignments and God directives are resolved against the current card.
pub fn instruction_task(message: &Value) -> Option<&str> {
    let work = message["work"].as_str().filter(|id| is_safe_id(id))?;
    match (message["from"].as_str()?, message["act"].as_str()?) {
        ("office", "request") | ("god", "request" | "inform") => Some(work),
        _ => None,
    }
}

const INSTRUCTION_FIELDS: [&str; 3] = [
    "instructionRevision",
    "instructionEpoch",
    "instructionAssignmentReceipt",
];

impl HiveManager {
    pub fn inbox_message(&self, agent: &str, id: &str) -> Option<Value> {
        if !is_safe_id(agent) || !is_safe_id(id) { return None; }
        let root = self.root()?.join("agents").join(agent).join("inbox");
        let file = format!("{id}.json");
        [&root, &root.join(".done")].iter()
            .find_map(|dir| serde_json::from_slice(&fs::read(dir.join(&file)).ok()?).ok())
    }

    pub fn latest_task_directive(&self, agent: &str, task: &Value) -> Option<Value> {
        let root = self.root()?.join("agents").join(agent).join("inbox");
        let work = task["id"].as_str()?;
        let receipt = &task["assignmentReceipt"];
        // Older messages lack an explicit assignment binding. Preserve only
        // revisions provably written after the assignment was published.
        let legacy_issued_at = receipt.as_str()
            .and_then(|id| self.inbox_message(agent, id))
            .and_then(|message| message["ts"].as_u64());
        [&root, &root.join(".done")].into_iter().flat_map(|dir| read_json_dir(dir))
            .filter(|message| message["from"] == "god" && instruction_task(message) == Some(work)
                && message["to"] == agent && message["instructionEpoch"] == task["instructionEpoch"])
            .filter(|message| match message.get("instructionAssignmentReceipt") {
                Some(bound_receipt) => bound_receipt == receipt,
                None if receipt.is_null() => true,
                None => legacy_issued_at.is_some_and(|issued| {
                    message["instructionRevision"].as_u64()
                        .map(|revision| revision / 1_000)
                        .or_else(|| message["ts"].as_u64())
                        .is_some_and(|written| written > issued)
                }),
            })
            .max_by_key(|message| (message["instructionRevision"].as_u64()
                .unwrap_or_else(|| message["ts"].as_u64().unwrap_or_default().saturating_mul(1_000)),
                message["id"].as_str().unwrap_or_default().to_owned()))
    }

    fn stamp_task_directive(&mut self, root: &Path, message: &mut Value) -> Result<(), CoreError> {
        if message["from"] != "god" || message["to"] == "human" || message["to"] == "broadcast" {
            return Ok(());
        }
        let Some(work) = instruction_task(message) else { return Ok(()); };
        let ledger = self.task_ledger_for_update()?;
        let card = ledger["tasks"].as_array().into_iter().flatten()
            .find(|card| card["id"] == work).unwrap_or(&Value::Null);
        let clock = root.join(".instruction-revision.json");
        let last = match fs::read(&clock) {
            Ok(bytes) => serde_json::from_slice::<u64>(&bytes)?,
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => 0,
            Err(error) => return Err(error.into()),
        };
        let revision = last.saturating_add(1).max(md_core::time::now_ms().saturating_mul(1_000));
        atomic_write_json(&clock, &Value::from(revision))?;
        message["instructionRevision"] = revision.into();
        message["instructionEpoch"] = card["instructionEpoch"].clone();
        message["instructionAssignmentReceipt"] = card["assignmentReceipt"].clone();
        Ok(())
    }

    pub fn append_log(&self, entry: &Value) {
        self.append_log_with_cap(entry, 10 * 1024 * 1024);
    }

    pub(crate) fn append_log_with_cap(&self, entry: &Value, max_bytes: u64) {
        let Ok(root) = self.ensure_hive() else {
            return;
        };
        let path = root.join("log.jsonl");
        if max_bytes > 0
            && let Ok(meta) = fs::metadata(&path)
            && meta.len() >= max_bytes
        {
            let backup = root.join("log.jsonl.1");
            let _ = fs::remove_file(&backup);
            let _ = fs::rename(&path, &backup);
        }
        let mut obj = entry.as_object().cloned().unwrap_or_default();
        if !obj.contains_key("ts") {
            obj.insert("ts".to_string(), Value::from(chrono::Utc::now().to_rfc3339()));
        }
        if let Ok(line) = serde_json::to_string(&Value::Object(obj))
            && let Ok(mut file) = fs::OpenOptions::new().create(true).append(true).open(path)
        {
            let _ = writeln!(file, "{line}");
        }
    }

    pub fn log_tail(&self, limit: usize) -> Vec<Value> {
        let Some(root) = self.root() else {
            return Vec::new();
        };
        let Ok(raw) = fs::read_to_string(root.join("log.jsonl")) else {
            return Vec::new();
        };
        let lines: Vec<&str> = raw.lines().filter(|l| !l.trim().is_empty()).collect();
        let start = lines.len().saturating_sub(limit.clamp(1, 1000));
        lines[start..]
            .iter()
            .filter_map(|l| serde_json::from_str::<Value>(l).ok())
            .collect()
    }

    pub fn inbox(&self, agent_id: &str) -> Vec<Value> {
        let Some(root) = self.root() else {
            return Vec::new();
        };
        if !is_safe_id(agent_id) {
            return Vec::new();
        }
        read_json_dir(&root.join("agents").join(agent_id).join("inbox"))
    }

    /// Move handled inbox files (`<id>.json`) to `agents/<agent_id>/inbox/.done/`.
    pub fn file_inbox_messages(&self, agent_id: &str, ids: &[String]) -> usize {
        let Some(root) = self.root() else {
            return 0;
        };
        if !is_safe_id(agent_id) || ids.is_empty() {
            return 0;
        }
        let inbox_dir = root.join("agents").join(agent_id).join("inbox");
        let done_dir = inbox_dir.join(".done");
        let _ = fs::create_dir_all(&done_dir);
        let wanted: HashSet<&str> = ids.iter().map(String::as_str).collect();
        let Ok(entries) = fs::read_dir(&inbox_dir) else {
            return 0;
        };
        let mut moved = 0usize;
        for entry in entries.flatten() {
            let path = entry.path();
            if !path.is_file() || path.extension().and_then(|s| s.to_str()) != Some("json") {
                continue;
            }
            let stem = path
                .file_stem()
                .and_then(|s| s.to_str())
                .unwrap_or("");
            let matches_id = wanted.contains(stem)
                || fs::read_to_string(&path)
                    .ok()
                    .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
                    .and_then(|v| v.get("id").and_then(|x| x.as_str()).map(|s| wanted.contains(s)))
                    .unwrap_or(false);
            if matches_id
                && let Some(fname) = path.file_name()
                && fs::rename(&path, done_dir.join(fname)).is_ok()
            {
                moved += 1;
            }
        }
        moved
    }

    pub fn send_message(&mut self, msg: Value, from: &str) -> Result<Value, CoreError> {
        self.save_message(msg, from).map(|(message, _)| message)
    }

    /// Returns the saved message and whether it was newly delivered.
    pub fn save_message(&mut self, mut msg: Value, from: &str) -> Result<(Value, bool), CoreError> {
        let root = self.ensure_hive()?;
        let Some(obj) = msg.as_object_mut() else {
            return Err(CoreError::InvalidPath("message must be a JSON object".to_string()));
        };
        for field in INSTRUCTION_FIELDS {
            obj.remove(field);
        }
        let to = obj
            .get("to")
            .and_then(|v| v.as_str())
            .filter(|s| is_safe_id(s))
            .ok_or_else(|| CoreError::InvalidPath("invalid or missing recipient 'to'".to_string()))?
            .to_string();
        let id = obj
            .get("id")
            .and_then(|v| v.as_str())
            .filter(|s| is_safe_id(s))
            .map(ToString::to_string)
            .unwrap_or_else(|| format!("msg-{}", uuid::Uuid::new_v4().simple()));
        let supplied_ts = obj.get("ts").and_then(Value::as_i64);
        let ts = supplied_ts.unwrap_or_else(|| chrono::Utc::now().timestamp_millis());
        let conversation = obj
            .get("conversation")
            .and_then(|v| v.as_str())
            .map(ToString::to_string)
            .unwrap_or_else(|| id.clone());
        let act = obj
            .get("act")
            .and_then(|v| v.as_str())
            .unwrap_or("inform")
            .to_string();
        let subject = obj
            .get("subject")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .to_string();

        obj.insert("id".to_string(), Value::String(id.clone()));
        obj.insert("from".to_string(), Value::String(from.to_string()));
        obj.insert("to".to_string(), Value::String(to.clone()));
        obj.insert("ts".to_string(), Value::from(ts));
        obj.insert("conversation".to_string(), Value::String(conversation));
        obj.insert("act".to_string(), Value::String(act.clone()));
        obj.insert(
            "targets".to_string(),
            Value::Array(vec![Value::String(to.clone())]),
        );

        let inbox_dir = root.join("agents").join(&to).join("inbox");
        let filename = format!("{id}.json");
        let path = inbox_dir.join(&filename);
        for existing in [&path, &inbox_dir.join(".done").join(&filename)] {
            match fs::read(existing) {
                Ok(raw) => {
                    let saved: Value = serde_json::from_slice(&raw)?;
                    if supplied_ts.is_none()
                        && let Some(ts) = saved.get("ts")
                    {
                        obj.insert("ts".to_string(), ts.clone());
                    }
                    for field in INSTRUCTION_FIELDS {
                        if let Some(value) = saved.get(field) {
                            obj.insert(field.into(), value.clone());
                        }
                    }
                    if saved.as_object() == Some(obj) {
                        return Ok((saved, false));
                    }
                    return Err(CoreError::InvalidPath(format!(
                        "message ID {id} already exists"
                    )));
                }
                Err(err) if err.kind() == std::io::ErrorKind::NotFound => {}
                Err(err) => return Err(err.into()),
            }
        }
        self.stamp_task_directive(&root, &mut msg)?;
        atomic_write_json(&path, &msg)?;

        self.append_log(&serde_json::json!({
            "kind": "message",
            "id": id,
            "from": from,
            "to": to,
            "act": act,
            "subject": subject,
            "ts": ts,
        }));
        Ok((msg, true))
    }

    /// Drain all `agents/<id>/outbox/*.json` files into recipient inboxes and
    /// return the delivered message objects (plus `targets` array for broadcast).
    pub fn drain_outboxes(&mut self) -> Vec<Value> {
        self.drain_outboxes_with_temp_reports().messages
    }

    pub fn drain_outboxes_with_temp_reports(&mut self) -> OutboxDrain {
        let mut drained = OutboxDrain::default();
        let Some(root) = self.root() else {
            return drained;
        };
        let agents_dir = root.join("agents");
        let Ok(agent_dirs) = fs::read_dir(&agents_dir) else {
            return drained;
        };

        let registry = self.registry();
        let mut active_ids: Vec<String> = Vec::new();
        let mut runner_completions = std::collections::HashSet::new();
        if let Some(map) = registry["agents"].as_object() {
            for (aid, info) in map {
                if info["tempLaunch"]["completionMode"] == "runner" {
                    runner_completions.insert(aid.clone());
                }
                let archived = info.get("archived").and_then(|v| v.as_bool()).unwrap_or(false);
                if !archived && is_safe_id(aid) {
                    active_ids.push(aid.clone());
                }
            }
        }

        for dir_entry in agent_dirs.flatten() {
            let from_id = dir_entry.file_name().to_string_lossy().into_owned();
            if !is_safe_id(&from_id) {
                continue;
            }
            let launch = &registry["agents"][&from_id]["tempLaunch"];
            let task_id = (launch["completionMode"] == "outbox" && from_id.starts_with("worker-"))
                .then(|| launch["taskId"].as_str())
                .flatten();
            let outbox = dir_entry.path().join("outbox");
            let Ok(files) = fs::read_dir(&outbox) else {
                continue;
            };
            let sent_dir = outbox.join(".sent");
            let pending_dir = outbox.join(".pending");
            let mut json_files: Vec<PathBuf> = files
                .flatten()
                .map(|e| e.path())
                .filter(|p| p.is_file() && p.extension().and_then(|s| s.to_str()) == Some("json"))
                .collect();
            json_files.sort_by_cached_key(|path| (path.metadata().and_then(|meta| meta.modified()).ok(), path.clone()));

            for path in json_files {
                let Ok(raw) = fs::read_to_string(&path) else {
                    continue;
                };
                let Some(fname) = path.file_name() else {
                    continue;
                };
                let Ok(mut val) = serde_json::from_str::<Value>(&raw) else {
                    let _ = fs::create_dir_all(&sent_dir);
                    let _ = fs::rename(
                        &path,
                        sent_dir.join(format!("bad-{}", fname.to_string_lossy())),
                    );
                    continue;
                };
                let Some(obj) = val.as_object_mut() else {
                    let _ = fs::create_dir_all(&sent_dir);
                    let _ = fs::rename(
                        &path,
                        sent_dir.join(format!("bad-{}", fname.to_string_lossy())),
                    );
                    continue;
                };
                for field in INSTRUCTION_FIELDS {
                    obj.remove(field);
                }
                if runner_completions.contains(&from_id)
                    && obj.get("act").and_then(Value::as_str) == Some("done")
                {
                    // Retain the agent's report for audit. The runner publishes the verified result.
                    if fs::create_dir_all(&sent_dir).is_ok() {
                        let _ = fs::rename(&path, sent_dir.join(fname));
                    }
                    continue;
                }
                let to = obj
                    .get("to")
                    .and_then(Value::as_str)
                    .unwrap_or("")
                    .trim()
                    .to_string();
                let targets: Vec<String> = match to.as_str() {
                    "broadcast" => active_ids
                        .iter()
                        .filter(|id| **id != from_id)
                        .cloned()
                        .collect(),
                    "human" => {
                        obj.entry("needsHuman").or_insert(Value::Bool(true));
                        if from_id == "god" {
                            Vec::new()
                        } else {
                            vec!["god".to_string()]
                        }
                    }
                    id if is_safe_id(id) && id != from_id => vec![to.clone()],
                    _ => {
                        let _ = fs::create_dir_all(&sent_dir);
                        let _ = fs::rename(
                            &path,
                            sent_dir.join(format!("bad-{}", fname.to_string_lossy())),
                        );
                        continue;
                    }
                };
                let id = format!("out-{}", uuid::Uuid::new_v4().simple());
                let conversation = obj
                    .get("conversation")
                    .and_then(Value::as_str)
                    .unwrap_or(&id)
                    .to_string();
                let act = obj
                    .get("act")
                    .and_then(Value::as_str)
                    .unwrap_or("inform")
                    .to_string();
                obj.insert("id".to_string(), Value::String(id.clone()));
                obj.insert("from".to_string(), Value::String(from_id.clone()));
                obj.insert("to".to_string(), Value::String(to));
                obj.insert("ts".to_string(), serde_json::json!(chrono::Utc::now().timestamp_millis()));
                obj.insert("act".to_string(), Value::String(act));
                obj.insert("conversation".to_string(), Value::String(conversation));
                obj.insert("targets".to_string(), serde_json::json!(targets));

                // Persist a stable delivery plan before claiming the source file. A
                // plan without a claimed source has never been eligible for delivery.
                let job = pending_dir.join(&id);
                let claim = (|| -> Result<(), CoreError> {
                    self.stamp_task_directive(&root, &mut val)?;
                    fs::create_dir_all(job.join("source"))?;
                    atomic_write_json(&job.join("delivery.json"), &val)?;
                    fs::rename(&path, job.join("source").join(fname))?;
                    Ok(())
                })();
                if let Err(err) = claim {
                    let _ = fs::remove_dir_all(&job);
                    eprintln!("Could not queue hive message {id}: {err}");
                }
            }

            let Ok(jobs) = fs::read_dir(&pending_dir) else {
                continue;
            };
            for job in jobs.flatten() {
                let job = job.path();
                if fs::symlink_metadata(&job).is_ok_and(|meta| !meta.is_dir()) {
                    quarantine_stray_pending(&job, &sent_dir);
                    continue;
                }
                match finish_outbox_delivery(&job, &sent_dir, &agents_dir, &from_id, task_id) {
                    Ok((message, report)) => {
                        drained.temp_reports.extend(report);
                        let Some(val) = message else { continue; };
                        self.append_log(&serde_json::json!({
                            "kind": "message",
                            "id": val["id"],
                            "from": val["from"],
                            "to": val["to"],
                            "targets": val["targets"],
                            "act": val["act"],
                            "subject": val.get("subject").and_then(Value::as_str).unwrap_or(""),
                            "ts": val["ts"],
                        }));
                        drained.messages.push(val);
                    }
                    Err(err) => eprintln!("Hive delivery pending at {}: {err}", job.display()),
                }
            }
        }
        drained
    }

    fn temp_report_job(&self, report: &PendingTempReport) -> Result<PathBuf, CoreError> {
        let root = self.root().filter(|_| is_safe_id(&report.worker_id) && is_safe_id(&report.message_id))
            .ok_or_else(|| CoreError::InvalidPath("invalid temp report receipt".into()))?;
        Ok(root.join("agents").join(&report.worker_id).join("outbox/.pending").join(&report.message_id))
    }

    pub fn save_temp_report(&self, report: &PendingTempReport) -> Result<(), CoreError> {
        let job = self.temp_report_job(report)?;
        atomic_write_json(&job.join("temp-report.json"), &serde_json::to_value(report)?)
    }

    pub fn acknowledge_temp_report(&self, report: &PendingTempReport) -> Result<(), CoreError> {
        match fs::remove_dir_all(self.temp_report_job(report)?) {
            Err(error) if error.kind() != std::io::ErrorKind::NotFound => Err(error.into()),
            _ => Ok(()),
        }
    }

    pub fn register_worker(&mut self, id: &str, entry: Map<String, Value>) -> Result<(), CoreError> {
        let root = self.ensure_hive()?;
        if is_safe_id(id) {
            let adir = root.join("agents").join(id);
            for sub in ["inbox", "inbox/.done", "outbox", "outbox/.sent", "spawn-requests"] {
                let _ = fs::create_dir_all(adir.join(sub));
            }
        }
        let mut reg = self.registry();
        let agents_map = ensure_registry_agents_map(&mut reg);
        if let Some(existing) = agents_map.get_mut(id).and_then(|v| v.as_object_mut()) {
            for (k, v) in entry {
                existing.insert(k, v);
            }
        } else {
            agents_map.insert(id.to_string(), Value::Object(entry));
        }
        self.write_registry(&reg)
    }

    pub fn messages(&self, agent_id: Option<&str>, limit: usize) -> Vec<Value> {
        let mut messages = self.collect_messages(agent_id);
        messages.truncate(limit.clamp(1, 200));
        messages
    }

    fn collect_messages(&self, agent_id: Option<&str>) -> Vec<Value> {
        let Some(root) = self.root() else {
            return Vec::new();
        };
        let agents_dir = root.join("agents");
        let Ok(dirs) = fs::read_dir(&agents_dir) else {
            return Vec::new();
        };
        let mut seen = HashSet::new();
        let mut out = Vec::new();
        for entry in dirs.flatten() {
            let name = entry.file_name().to_string_lossy().into_owned();
            if let Some(target) = agent_id
                && name != target
            {
                continue;
            }
            for sub in ["inbox", "inbox/.done", "outbox", "outbox/.sent"] {
                for msg in read_json_dir(&entry.path().join(sub)) {
                    let id = msg
                        .get("id")
                        .and_then(|v| v.as_str())
                        .map(ToString::to_string)
                        .unwrap_or_else(|| format!("{name}:{sub}:{}", out.len()));
                    if seen.insert(id) {
                        out.push(msg);
                    }
                }
            }
        }
        out
    }

    pub fn text_search(&self, query: &str) -> Vec<HiveSearchHit> {
        let Some(root) = self.root() else {
            return Vec::new();
        };
        let q = query.trim().to_lowercase();
        if q.is_empty() {
            return Vec::new();
        }
        let mut hits = Vec::new();
        for name in ["board.md", "tasks.json", "registry.json"] {
            let path = root.join(name);
            if let Ok(raw) = fs::read_to_string(&path) {
                // Skip auto-generated board.md projections to avoid duplicating hits already in tasks.json.
                if name == "board.md"
                    && (raw.contains("_Auto-synced from tasks.json._")
                        || raw.contains("<!-- auto-generated by Duman Office"))
                {
                    continue;
                }
                let mut completion_indent = None;
                for (idx, line) in raw.lines().enumerate() {
                    if name == "tasks.json" {
                        let text = line.trim_start();
                        let indent = line.len() - text.len();
                        if let Some(start) = completion_indent {
                            if indent <= start { completion_indent = None; }
                            if indent >= start { continue; }
                        }
                        if text == "\"completionMemory\": {" {
                            // Memory search shows this projection. Keep task hit line numbers intact.
                            completion_indent = Some(indent);
                            continue;
                        }
                    }
                    if line.to_lowercase().contains(&q) {
                        hits.push(HiveSearchHit {
                            file: name.to_string(),
                            line: idx + 1,
                            snippet: line.chars().take(200).collect(),
                        });
                        if hits.len() >= 100 {
                            return hits;
                        }
                    }
                }
            }
        }
        hits
    }

    pub fn agent_context_map(&self) -> HashMap<String, Value> {
        HashMap::new()
    }

    pub fn human_mail_since(&self, since_by_agent: &HashMap<String, i64>) -> Value {
        let mut by_agent: HashMap<String, (usize, String, Vec<Value>)> = HashMap::new();
        let mut messages = self.collect_messages(None);
        messages.sort_by_key(|msg| std::cmp::Reverse(msg["ts"].as_i64().unwrap_or(0)));
        for msg in messages {
            let to = msg.get("to").and_then(|v| v.as_str()).unwrap_or("");
            let needs_human = msg
                .get("needsHuman")
                .and_then(|v| v.as_bool())
                .unwrap_or(false);
            if to != "human" && !needs_human {
                continue;
            }
            let from = msg
                .get("from")
                .and_then(|v| v.as_str())
                .unwrap_or("god")
                .to_string();
            let ts = msg.get("ts").and_then(|v| v.as_i64()).unwrap_or(0);
            let since = since_by_agent.get(&from).copied().unwrap_or(0);
            if ts <= since {
                continue;
            }
            let subject = msg
                .get("subject")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .trim();
            let body = msg
                .get("body")
                .and_then(|v| v.as_str())
                .unwrap_or("")
                .trim();
            if subject.is_empty() && body.is_empty() {
                continue;
            }
            let preview = if !subject.is_empty() && !body.is_empty() {
                format!("{subject}: {body}")
            } else if !body.is_empty() {
                body.to_string()
            } else {
                subject.to_string()
            };
            let entry = by_agent
                .entry(from)
                .or_insert_with(|| (0, String::new(), Vec::new()));
            entry.0 += 1;
            if entry.0 == 1 {
                entry.1 = preview.clone();
            }
            if entry.2.len() < 10 {
                entry.2.push(serde_json::json!({
                    "id": msg["id"],
                    "subject": subject,
                    "body": body,
                    "at": chrono::DateTime::from_timestamp_millis(ts).map(|at| at.to_rfc3339()),
                }));
            }
        }
        let mut out = Map::new();
        for (agent_id, (count, latest, texts)) in by_agent {
            out.insert(
                agent_id,
                serde_json::json!({
                    "count": count,
                    "latest": latest,
                    "texts": texts,
                }),
            );
        }
        Value::Object(out)
    }
}

fn quarantine_stray_pending(job: &Path, sent_dir: &Path) {
    let fname = job
        .file_name()
        .map(|s| s.to_string_lossy().into_owned())
        .unwrap_or_else(|| "unknown".to_string());
    let moved = (|| -> std::io::Result<()> {
        fs::create_dir_all(sent_dir)?;
        let mut dest = sent_dir.join(format!("stray-{fname}"));
        if dest.exists() {
            dest = sent_dir.join(format!("stray-{}-{fname}", uuid::Uuid::new_v4().simple()));
        }
        fs::rename(job, dest)
    })();
    if let Err(err) = moved
        && fs::remove_file(job).is_err()
    {
        eprintln!("Could not quarantine stray pending file {}: {err}", job.display());
        return;
    }
    eprintln!("Quarantined stray non-directory entry in outbox/.pending: {}", job.display());
}

fn finish_outbox_delivery(
    job: &Path,
    sent_dir: &Path,
    agents_dir: &Path,
    worker_id: &str,
    task_id: Option<&str>,
) -> Result<(Option<Value>, Option<PendingTempReport>), CoreError> {
    let report_path = job.join("temp-report.json");
    let report = match fs::read(&report_path) {
        Ok(raw) => {
            let report: PendingTempReport = serde_json::from_slice(&raw)?;
            if report.worker_id != worker_id || job.file_name().and_then(|name| name.to_str()) != Some(&report.message_id) {
                return Err(CoreError::InvalidPath("temp report does not match its delivery journal".into()));
            }
            Some(report)
        }
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => None,
        Err(error) => return Err(error.into()),
    };
    let source_dir = job.join("source");
    let source = match fs::read_dir(&source_dir) {
        Ok(mut entries) => match entries.next().transpose()? {
            Some(entry) => entry,
            None => {
                // The archived mail is complete. Its task receipt still needs settlement.
                if report.is_none() {
                    fs::remove_dir_all(job)?;
                }
                return Ok((None, report));
            }
        },
        Err(err) if err.kind() == std::io::ErrorKind::NotFound => {
            if report.is_none() {
                fs::remove_dir_all(job)?;
            }
            return Ok((None, report));
        }
        Err(err) => return Err(err.into()),
    };
    let val: Value = serde_json::from_slice(&fs::read(job.join("delivery.json"))?)?;
    let id = val["id"]
        .as_str()
        .filter(|id| is_safe_id(id))
        .ok_or_else(|| CoreError::InvalidPath("invalid pending message ID".into()))?;
    let targets = val["targets"]
        .as_array()
        .ok_or_else(|| CoreError::InvalidPath("invalid pending recipients".into()))?;
    let filename = format!("{id}.json");
    let receipts = job.join("receipts");
    fs::create_dir_all(&receipts)?;
    for target in targets {
        let target = target
            .as_str()
            .filter(|id| is_safe_id(id))
            .ok_or_else(|| CoreError::InvalidPath("invalid pending recipient".into()))?;
        let receipt = receipts.join(target);
        if receipt.is_file() {
            continue;
        }
        let inbox = agents_dir.join(target).join("inbox");
        let path = inbox.join(&filename);
        // A recipient may have read and filed the message before another
        // recipient succeeded. Both locations prove delivery on retry.
        if !path.is_file() && !inbox.join(".done").join(&filename).is_file() {
            atomic_write_json(&path, &val)?;
        }
        fs::File::create(receipt)?;
    }
    fs::create_dir_all(sent_dir)?;
    let mut archive = sent_dir.join(source.file_name());
    if archive.exists() {
        archive = sent_dir.join(filename);
    }
    let report = match (report, task_id) {
        (None, Some(task_id)) if val["act"] == "done" => {
            let report = PendingTempReport {
                message_id: id.to_owned(),
                worker_id: worker_id.to_owned(),
                task_id: task_id.to_owned(),
                body: val["body"].as_str().unwrap_or("").to_owned(),
                instruction_receipt: val["instructionReceipt"].as_str().map(str::to_owned),
                project: None,
            };
            atomic_write_json(&report_path, &serde_json::to_value(&report)?)?;
            Some(report)
        }
        (report, _) => report,
    };
    // The sender's conversation reads this archive, so both sides need the
    // same message ID, sender, and timestamp assigned during delivery.
    atomic_write_json(&source.path(), &val)?;
    fs::rename(source.path(), archive)?;
    if report.is_none() {
        let _ = fs::remove_dir_all(job);
    }
    Ok((Some(val), report))
}
