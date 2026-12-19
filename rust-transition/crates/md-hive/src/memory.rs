//! Local agent memory management (`agents/<id>/memory.md`), atomic
//! `memory-index.md` generation, and local keyword memory search.

use md_core::repo_fs::{atomic_write_string, is_safe_id};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};
use std::fs;
use std::path::{Path, PathBuf};

pub const MEMORY_INDEX_FILE: &str = "memory-index.md";

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MemoryStatus {
    pub available: bool,
    pub enabled: bool,
    pub active: bool,
    pub initialized: bool,
    pub palace_path: Option<String>,
    pub model: String,
    pub agent_files: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MemoryIndexRow {
    pub id: String,
    pub name: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub role: Option<String>,
    pub path: String,
    pub bytes: u64,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub updated_at: Option<String>,
    pub empty: bool,
    pub archived: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct MemorySearchHit {
    pub agent_id: String,
    pub line: usize,
    pub snippet: String,
    pub path: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub completion: Option<CompletionMemory>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CompletionMemory {
    pub task_id: String,
    pub title: String,
    pub summary: String,
    pub agent_id: String,
    pub deliverables: Vec<PathBuf>,
}

pub fn completion_summary(task: &serde_json::Value) -> Option<CompletionMemory> {
    if task["status"] != "done" { return None; }
    let id = task["id"].as_str().filter(|id| !id.trim().is_empty())?;
    let text = |key: &str| task[key].as_str().unwrap_or("").trim();
    let agent_id = [text("completedBy"), text("assignee")]
        .into_iter()
        .find(|agent| is_safe_id(agent))
        .unwrap_or("god");
    Some(CompletionMemory {
        task_id: id.to_owned(),
        title: task["title"].as_str().unwrap_or(id).chars().take(160).collect(),
        summary: text("summary").split_whitespace().collect::<Vec<_>>().join(" ").chars().take(600).collect(),
        agent_id: agent_id.to_owned(),
        deliverables: Vec::new(),
    })
}

/// Save the Office-owned note with the task, independently of any agent-authored notes.
pub(crate) fn record_completion_memory(home: &Path, task: &mut serde_json::Value) {
    let Some(mut memory) = completion_summary(task) else {
        if let Some(card) = task.as_object_mut() {
            card.remove("completionMemory");
        }
        return;
    };
    let deliverables = &mut memory.deliverables;
    if task["integrationPending"] != true {
        let cwd = task["cwd"].as_str().map(md_core::config::expand_tilde);
        let repo = task["integration"]["repo"].as_str().map(Path::new).filter(|path| path.is_absolute());
        let mut declared = crate::dag::extract_string_list(task, &["artifacts", "expectedArtifacts"]);
        let workspace = if declared.is_empty() {
            declared = crate::dag::extract_string_list(&task["integration"], &["files"]);
            repo
        } else {
            task["integration"]["workspace"].as_str().map(Path::new)
                .filter(|workspace| repo.is_some_and(|repo| workspace.starts_with(repo)))
                .or(repo)
        };
        if let Ok(root) = home.canonicalize() {
            for raw in declared {
                let path = Path::new(&raw);
                let candidates = if path.is_absolute() {
                    let integrated = workspace.zip(cwd.as_deref())
                        .and_then(|(repo, cwd)| path.strip_prefix(cwd).ok().map(|rel| repo.join(rel)));
                    [integrated, Some(path.to_path_buf())]
                } else {
                    [workspace.or(cwd.as_deref()).map(|dir| dir.join(path)), Some(root.join(path))]
                };
                let Some(path) = candidates.into_iter().flatten().find_map(|candidate| {
                    candidate.canonicalize().ok().filter(|path| path.starts_with(&root) && path.is_file())
                        .and_then(|path| path.strip_prefix(&root).ok().map(Path::to_path_buf))
                }) else { continue };
                if !deliverables.contains(&path) {
                    deliverables.push(path);
                    if deliverables.len() == 8 { break; }
                }
            }
        }
    }
    if let Ok(value) = serde_json::to_value(memory) {
        task["completionMemory"] = value;
    }
}

fn agent_memory_path(home: &Path, agent_id: &str) -> Result<PathBuf, String> {
    if !is_safe_id(agent_id) {
        return Err("invalid agent id".to_string());
    }
    Ok(home.join("hive").join("agents").join(agent_id).join("memory.md"))
}

pub fn read_agent_memory(home: &Path, agent_id: &str) -> Result<String, String> {
    let path = agent_memory_path(home, agent_id)?;
    if !path.is_file() {
        return Ok(String::new());
    }
    fs::read_to_string(&path).map_err(|e| e.to_string())
}

pub fn write_agent_memory(home: &Path, agent_id: &str, content: &str) -> Result<String, String> {
    let path = agent_memory_path(home, agent_id)?;
    atomic_write_string(&path, content).map_err(|e| e.to_string())?;
    Ok(path.to_string_lossy().into_owned())
}

pub fn list_memory_rows(home: &Path) -> Vec<MemoryIndexRow> {
    let agents_dir = home.join("hive").join("agents");
    let Ok(rd) = fs::read_dir(&agents_dir) else {
        return Vec::new();
    };
    let mut rows = Vec::new();
    for entry in rd.flatten() {
        let dir = entry.path();
        if !dir.is_dir() {
            continue;
        }
        let id = entry.file_name().to_string_lossy().into_owned();
        if !is_safe_id(&id) {
            continue;
        }
        let mem_path = dir.join("memory.md");
        let (bytes, empty, updated_at) = match fs::metadata(&mem_path) {
            Ok(meta) => {
                let b = meta.len();
                let body = fs::read_to_string(&mem_path).unwrap_or_default();
                let non_header = body
                    .lines()
                    .any(|l| !l.trim().is_empty() && !l.trim_start().starts_with('#'));
                let ts = meta.modified().ok().map(|t| {
                    let dt: chrono::DateTime<chrono::Utc> = t.into();
                    dt.to_rfc3339()
                });
                (b, !non_header, ts)
            }
            Err(_) => (0, true, None),
        };
        rows.push(MemoryIndexRow {
            name: id.clone(),
            id,
            role: None,
            path: mem_path.to_string_lossy().into_owned(),
            bytes,
            updated_at,
            empty,
            archived: false,
        });
    }
    rows.sort_by(|a, b| a.empty.cmp(&b.empty).then_with(|| a.id.cmp(&b.id)));
    rows
}

pub fn write_memory_index(home: &Path) -> Result<String, String> {
    let root = home.join("hive");
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    let rows = list_memory_rows(home);
    let with_notes = rows.iter().filter(|r| !r.empty).count();
    let mut lines = vec![
        "# Memory index".to_string(),
        String::new(),
        format!(
            "{} agent{} registered on this floor, {} with notes.",
            rows.len(),
            if rows.len() == 1 { "" } else { "s" },
            with_notes
        ),
        String::new(),
    ];
    for r in &rows {
        let state = if r.empty { "empty" } else { "active" };
        lines.push(format!("{}  {}  {}  {} B", r.id, r.name, state, r.bytes));
        lines.push(format!("  {}", r.path));
        lines.push(String::new());
    }
    let idx_path = root.join(MEMORY_INDEX_FILE);
    atomic_write_string(&idx_path, &lines.join("\n")).map_err(|e| e.to_string())?;
    Ok(idx_path.to_string_lossy().into_owned())
}

pub fn search_memory(home: &Path, query: &str, limit: usize) -> Vec<MemorySearchHit> {
    search_memory_scoped(home, query, limit, None)
}

pub fn search_memory_scoped(home: &Path, query: &str, limit: usize, wing: Option<&str>) -> Vec<MemorySearchHit> {
    let q = query.trim().to_lowercase();
    if q.is_empty() {
        return Vec::new();
    }
    let cap = limit.clamp(1, 200);
    let mut hits = Vec::new();
    let mut seen_tasks = HashSet::new();
    let mut temp_worker_tasks = HashMap::new();
    for file in ["tasks.json", "tasks-archive.json"] {
        let path = home.join("hive").join(file);
        let Ok(raw) = fs::read(&path) else { continue };
        let Ok(ledger) = serde_json::from_slice::<serde_json::Value>(&raw) else { continue };
        for task in ledger["tasks"].as_array().into_iter().flatten().rev() {
            // The current card shadows its archived copy even after a reopen,
            // reassignment or edit that makes it stop matching this search.
            let Some(id) = task["id"].as_str() else { continue };
            if !seen_tasks.insert(id.to_owned()) { continue; }
            // A temp worker's notes can inherit a task ID only when its file belongs to one card.
            if let Some(worker) = task["tempOwner"].as_str() {
                let owner_task = temp_worker_tasks.entry(worker.to_owned())
                    .or_insert_with(|| Some(id.to_owned()));
                if owner_task.as_deref() != Some(id) {
                    *owner_task = None;
                }
            }
            if task["status"] != "done" { continue; }
            // Older auto-numbered cards can lack a saved note. Recover text
            // from the ledger without rewriting history or guessing files.
            let Some(note) = task.get("completionMemory")
                .and_then(|note| serde_json::from_value::<CompletionMemory>(note.clone()).ok())
                .filter(|note| task["id"] == note.task_id)
                .or_else(|| completion_summary(task)) else { continue };
            if wing.is_some_and(|id| id != note.agent_id) { continue; }
            let mut searchable = format!("{} {} {}", note.task_id, note.title, note.summary);
            for file in &note.deliverables {
                searchable.push(' ');
                searchable.push_str(&file.to_string_lossy());
            }
            let searchable = searchable.to_lowercase();
            let matches = q.split_whitespace().all(|word| searchable.contains(word));
            if matches {
                hits.push(MemorySearchHit {
                    agent_id: note.agent_id.clone(),
                    line: 1,
                    snippet: format!("{} · {} — {}", note.task_id, note.title, note.summary),
                    path: path.to_string_lossy().into_owned(),
                    completion: Some(note),
                });
                if hits.len() >= cap { return hits; }
            }
        }
    }
    for row in list_memory_rows(home) {
        if wing.is_some_and(|id| id != row.id) {
            continue;
        }
        let Ok(body) = fs::read_to_string(&row.path) else {
            continue;
        };
        let task_id = temp_worker_tasks.get(&row.id).and_then(Option::as_deref)
            .filter(|id| id.eq_ignore_ascii_case(&q));
        let unsectioned_note = task_id.and_then(|_| {
            if body.lines().any(|line| line.starts_with("## ")) {
                return None;
            }
            body.lines().position(|line| {
                let line = line.trim();
                !line.is_empty() && !line.starts_with('#')
            })
        });
        for (idx, line) in body.lines().enumerate() {
            // A spoken query often reorders words. Keep each match on one line,
            // using the same all-terms rule as the completion records above.
            let lower = line.to_lowercase();
            let snippet = if q.split_whitespace().all(|word| lower.contains(word)) {
                line.chars().take(240).collect()
            } else if let Some(id) = task_id
                && (line.starts_with("## ") || unsectioned_note == Some(idx))
            {
                format!("{id} · {}", line.trim()).chars().take(240).collect()
            } else {
                continue;
            };
            hits.push(MemorySearchHit {
                agent_id: row.id.clone(),
                line: idx + 1,
                snippet,
                path: row.path.clone(),
                completion: None,
            });
            if hits.len() >= cap {
                return hits;
            }
        }
    }
    hits
}

pub fn memory_status(home: Option<&Path>, enabled: bool, model: Option<&str>) -> MemoryStatus {
    let palace_path = home.map(|h| h.join("palace").to_string_lossy().into_owned());
    let initialized = home.map(|h| h.join("palace").is_dir()).unwrap_or(false);
    let agent_files = home
        .map(|h| list_memory_rows(h).into_iter().filter(|r| !r.empty).count())
        .unwrap_or(0);
    MemoryStatus {
        available: true,
        enabled,
        active: enabled && home.is_some(),
        initialized,
        palace_path,
        model: model.unwrap_or("local-keyword").to_string(),
        agent_files,
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::manager::HiveManager;
    use serde_json::json;

    #[test]
    fn older_done_cards_without_a_completion_note_are_searchable_without_rewriting_history() {
        let home = std::env::temp_dir().join(format!("md-old-memory-{}", uuid::Uuid::new_v4()));
        fs::create_dir_all(home.join("hive")).unwrap();
        let archive = home.join("hive/tasks-archive.json");
        let original = json!({"tasks":[
            {"id":"HAR-1", "status":"done", "assignee":"artist", "title":"Old receipt", "summary":"Signed by Robin"},
            {"id":"HAR-2", "status":"doing", "assignee":"artist", "title":"New receipt"}
        ]}).to_string();
        fs::write(&archive, &original).unwrap();
        let hits = search_memory_scoped(&home, "receipt", 10, Some("artist"));
        assert_eq!(hits.len(), 1);
        assert!(hits[0].snippet.contains("HAR-1 · Old receipt — Signed by Robin"));
        assert_eq!(fs::read_to_string(archive).unwrap(), original);
        fs::remove_dir_all(home).unwrap();
    }

    #[test]
    fn auto_numbered_completions_are_searchable_until_reopened() {
        let home = std::env::temp_dir().join(format!("md-auto-memory-{}", uuid::Uuid::new_v4()));
        let mut hive = HiveManager::new(Some(home.clone()));
        hive.add_task(json!({"title":"Receipt", "status":"done", "assignee":"artist",
            "summary":"Signed by Robin"})).unwrap();
        let task = &hive.tasks()["tasks"][0];
        let id = task["id"].as_str().unwrap();
        assert!(!id.is_empty());
        assert_eq!(task["completionMemory"]["taskId"], id);
        let hits = search_memory_scoped(&home, "Robin receipt", 10, Some("artist"));
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].completion.as_ref().unwrap().task_id, id);
        fs::copy(home.join("hive/tasks.json"), home.join("hive/tasks-archive.json")).unwrap();
        hive.patch_task(id, &serde_json::Map::from_iter([("status".into(), json!("doing"))])).unwrap();
        assert!(search_memory(&home, "Robin receipt", 10).is_empty());
        fs::remove_dir_all(home).unwrap();
    }

    #[test]
    fn scoped_notes_match_reordered_keywords_in_one_line() {
        let home = std::env::temp_dir().join(format!("md-scoped-memory-{}", uuid::Uuid::new_v4()));
        write_agent_memory(&home, "current", "The final color for the front door is emerald green.\nColor palette.\nFront door.").unwrap();
        write_agent_memory(&home, "archived", "Front door color was purple.").unwrap();
        let hits = search_memory_scoped(&home, "front door COLOR", 10, Some("current"));
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].agent_id, "current");
        assert!(hits[0].snippet.contains("emerald green"));
        assert!(search_memory(&home, "front door material", 10).is_empty());
        fs::remove_dir_all(&home).unwrap();
    }

    #[test]
    fn checkpoint_survives_a_stop_and_completion_links_move_to_the_integrated_project() {
        let home = std::env::temp_dir().join(format!("md-completion-memory-{}", uuid::Uuid::new_v4()));
        let repo = home.join("hive/projects/kuku");
        fs::create_dir_all(repo.join("research")).unwrap();
        fs::write(repo.join("research/cpu-market.md"), "Research evidence").unwrap();
        let worker = "worker-research";
        let checkpoint = "# Milestone, HAR-2\nChecked CPU market evidence; next compare sources.\n";
        write_agent_memory(&home, worker, checkpoint).unwrap();
        let mut hive = HiveManager::new(Some(home.clone()));
        let task_id = "HAR-2";
        hive.add_task(json!({"id":task_id,"title":"Kuku research","status":"doing","assignee":worker})).unwrap();
        hive.patch_task(task_id, &serde_json::Map::from_iter([
            ("status".into(), json!("blocked")),
            ("lastError".into(), json!("Token limit")),
        ])).unwrap();
        assert_eq!(read_agent_memory(&home, worker).unwrap(), checkpoint);
        assert!(search_memory(&home, "Checked CPU", 10)[0].completion.is_none());
        assert!(search_memory(&home, "Kuku", 10).is_empty());

        let old_path = home.join("worktrees/worker-research");
        hive.patch_task(task_id, &serde_json::Map::from_iter([
            ("status".into(), json!("done")),
            ("summary".into(), json!("Compared independent CPU market sources.")),
            ("cwd".into(), json!(old_path)),
            ("integrationPending".into(), json!(true)),
            ("integration".into(), json!({"repo":repo,"files":["research/cpu-market.md"]})),
        ])).unwrap();
        let pending = search_memory(&home, "Kuku", 10);
        assert!(pending[0].completion.as_ref().unwrap().deliverables.is_empty());
        let integrated = serde_json::Map::from_iter([("integrationPending".into(), json!(false))]);
        assert!(hive.patch_task(task_id, &integrated).unwrap());
        assert!(hive.patch_task(task_id, &integrated).unwrap());
        let hits = search_memory_scoped(&home, "cpu-market", 10, Some(worker));
        assert_eq!(hits.len(), 1);
        assert_eq!(
            hits[0].completion.as_ref().unwrap().deliverables,
            [PathBuf::from("hive/projects/kuku/research/cpu-market.md")]
        );
        assert_eq!(read_agent_memory(&home, worker).unwrap(), checkpoint);
        fs::remove_dir_all(&home).unwrap();
    }

    #[test]
    fn task_search_finds_untagged_temp_worker_milestones_and_one_completion() {
        let home = std::env::temp_dir().join(format!("md-task-memory-{}", uuid::Uuid::new_v4()));
        let worker = "worker-radikal-research";
        let task_id = "HAR-13";
        let notes = "# Research\n\n## Verified findings\nChecked ownership.\n\n## Checkpoint 2\nCompared archive copies.\n";
        write_agent_memory(&home, worker, notes).unwrap();
        write_agent_memory(&home, "editor", "# Research\n## Checkpoint\nOther work.\n").unwrap();
        let mut hive = HiveManager::new(Some(home.clone()));
        hive.add_task(json!({
            "id": task_id, "title": "Radikal research", "status": "doing",
            "assignee": worker, "tempOwner": worker,
        })).unwrap();

        let milestones = search_memory(&home, "har-13", 10);
        assert_eq!(
            milestones.iter().map(|hit| (hit.agent_id.as_str(), hit.line, hit.snippet.as_str())).collect::<Vec<_>>(),
            [(worker, 3, "HAR-13 · ## Verified findings"), (worker, 6, "HAR-13 · ## Checkpoint 2")],
        );

        hive.patch_task(task_id, &serde_json::Map::from_iter([
            ("status".into(), json!("done")),
            ("summary".into(), json!("Completed research")),
        ])).unwrap();
        fs::copy(home.join("hive/tasks.json"), home.join("hive/tasks-archive.json")).unwrap();
        let hits = search_memory_scoped(&home, task_id, 10, Some(worker));
        assert_eq!(hits.iter().filter(|hit| hit.completion.is_some()).count(), 1);
        assert_eq!(hits.iter().filter(|hit| hit.completion.is_none()).count(), 2);
        assert_eq!(read_agent_memory(&home, worker).unwrap(), notes);

        hive.add_task(json!({
            "id": "HAR-14", "status": "doing", "assignee": worker, "tempOwner": worker,
        })).unwrap();
        let hits = search_memory(&home, task_id, 10);
        assert_eq!(hits.len(), 1, "A shared worker file cannot be attributed to one task");

        fs::remove_dir_all(&home).unwrap();
    }

    #[test]
    fn writes_indexes_and_searches_agent_memory() {
        let dir = std::env::temp_dir().join(format!(
            "md-mem-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        write_agent_memory(&dir, "michael", "# Notes\nPro view uses compact density.\n").unwrap();
        assert!(read_agent_memory(&dir, "michael").unwrap().contains("compact density"));
        let idx = write_memory_index(&dir).unwrap();
        assert!(Path::new(&idx).is_file());
        let hits = search_memory(&dir, "compact", 10);
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].agent_id, "michael");
        fs::remove_dir_all(&dir).ok();
    }
}
