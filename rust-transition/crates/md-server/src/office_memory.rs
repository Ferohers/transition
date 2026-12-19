//! Voice notes are operator records. Broker callers receive only bounded,
//! authorized excerpts, never note history, raw documents or absolute paths.
use crate::{
    error::ApiError,
    memory_automation::{MarkdownFence, read_text, scrub},
    state::AppState,
};
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    http::{HeaderMap, StatusCode},
    routing::{get, patch},
};
use md_core::{
    repo_fs::{is_safe_id, safe_resolve},
    time::now_ms,
};
use md_db::voice_notes::{Category, Note, Previous, Scope};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::{
    collections::{BTreeMap, BTreeSet},
    path::{Path as FsPath, PathBuf},
};

type Response = Result<Json<Value>, ApiError>;
const MAX_TEXT: usize = 1200;

fn invalid(message: &str) -> ApiError {
    ApiError::bad_request("invalid_memory", message)
}
fn storage(_: md_db::DbError) -> ApiError {
    ApiError::internal(
        "memory_unavailable",
        "Office could not access the memory database.",
    )
}
async fn blocking(f: impl FnOnce() -> Response + Send + 'static) -> Response {
    tokio::task::spawn_blocking(f)
        .await
        .map_err(|_| ApiError::internal("memory_failed", "Memory operation failed."))?
}
fn home(state: &AppState) -> Result<PathBuf, ApiError> {
    state
        .harness_home()
        .filter(|p| p.is_dir())
        .ok_or_else(|| invalid("Open an Office first."))
}
pub(crate) fn contains_credentials(state: &AppState, text: &str) -> bool {
    static CREDENTIAL: std::sync::LazyLock<regex::Regex> = std::sync::LazyLock::new(|| {
        regex::Regex::new(
            r"(?i)\b(?:password|api[ _-]?key|access[ _-]?token|client[ _-]?secret)(?:\s*[:=]\s*|\s+is\s+)\S",
        )
        .expect("valid credential pattern")
    });
    CREDENTIAL.is_match(text) || scrub(state, text) != text
}

fn clean(state: &AppState, input: &str, max: usize) -> Result<String, ApiError> {
    let text = input.split_whitespace().collect::<Vec<_>>().join(" ");
    if text.is_empty() || text.chars().count() > max || text.chars().any(char::is_control) {
        return Err(invalid("Provide a short, nonempty note."));
    }
    if contains_credentials(state, &text) {
        return Err(invalid("Remove credentials before saving a memory."));
    }
    Ok(text)
}

pub(crate) fn resolve_project(state: &AppState, name: &str) -> Result<PathBuf, ApiError> {
    let name = name.trim();
    let (_, paths) = crate::routes_workspaces::collect_real_project_paths(state, false);
    let mut found: BTreeSet<_> = paths
        .into_iter()
        .filter(|p| {
            p.to_str() == Some(name)
                || p.file_name()
                    .is_some_and(|n| n.to_string_lossy().to_lowercase() == name.to_lowercase())
        })
        .filter(|p| !p.join(".md-workspace.json").exists())
        .filter_map(|p| p.canonicalize().ok())
        .collect();
    if found.len() == 1
        && let Some(path) = found.pop_first()
    {
        return Ok(path);
    }
    Err(invalid(
        "Specify one existing project by its exact name or path.",
    ))
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Create {
    text: String,
    #[serde(default)]
    category: Category,
    topic: Option<String>,
    #[serde(default)]
    scope: Scope,
    target: Option<String>,
}

fn resolve_target(state: &AppState, req: &Create) -> Result<Option<String>, ApiError> {
    let target = req
        .target
        .as_deref()
        .map(str::trim)
        .filter(|v| !v.is_empty());
    match (req.scope, target) {
        (Scope::Office, None) => Ok(None),
        (Scope::Project, Some(name)) => Ok(Some(
            resolve_project(state, name)?.to_string_lossy().into_owned(),
        )),
        (Scope::Agent, Some(id)) if is_safe_id(id) => {
            let registry = state.hive.lock().registry();
            let known = registry["agents"].get(id).map_or_else(
                || state.hooks.agent_project(id).is_some(),
                |a| a["archived"] != true,
            );
            if !known {
                return Err(invalid("Choose a current agent."));
            }
            Ok(Some(id.to_owned()))
        }
        _ => Err(invalid(
            "Check the scope and specify exactly one target for a project or agent note.",
        )),
    }
}

fn duplicate_or_conflict(notes: &[Note], new: &Note) -> Result<Option<Value>, ApiError> {
    for old in notes
        .iter()
        .filter(|n| n.id != new.id && !n.archived && n.scope == new.scope && n.target == new.target)
    {
        if old.text.to_lowercase() == new.text.to_lowercase() {
            return Ok(Some(json!({"ok":true,"duplicate":true,"note":old})));
        }
        if !new.topic.is_empty()
            && old.topic.to_lowercase() == new.topic.to_lowercase()
            && old.category == new.category
            && matches!(new.category, Category::Preference | Category::Decision)
        {
            return Err(ApiError::conflict(
                "memory_conflict",
                "A different note exists on that topic. Review or edit it in Memory before replacing it.",
            ));
        }
    }
    Ok(None)
}

async fn create(State(state): State<AppState>, Json(req): Json<Create>) -> Response {
    blocking(move || {
        home(&state)?;
        let now = now_ms();
        let note = Note {
            id: uuid::Uuid::new_v4().to_string(),
            revision: 1,
            created_at: now,
            updated_at: now,
            text: clean(&state, &req.text, MAX_TEXT)?,
            category: req.category,
            topic: req
                .topic
                .as_deref()
                .filter(|s| !s.trim().is_empty())
                .map(|t| clean(&state, t, 80))
                .transpose()?
                .unwrap_or_default(),
            scope: req.scope,
            target: resolve_target(&state, &req)?,
            archived: false,
            previous: Vec::new(),
        };
        let db = state.db.lock();
        let notes = db.voice_notes().map_err(storage)?;
        if let Some(existing) = duplicate_or_conflict(&notes, &note)? {
            return Ok(Json(existing));
        }
        db.save_voice_note(&note).map_err(storage)?;
        drop(db);
        state.emit("hive:memoryChanged", json!({"source":"voice","id":note.id}));
        Ok(Json(json!({"ok":true,"note":note})))
    })
    .await
}

async fn list(State(state): State<AppState>) -> Response {
    blocking(move || {
        home(&state)?;
        let notes = state.db.lock().voice_notes().map_err(storage)?;
        Ok(Json(json!({"ok":true,"notes":notes})))
    })
    .await
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Edit {
    revision: u64,
    text: Option<String>,
    archived: Option<bool>,
}

async fn edit(
    State(state): State<AppState>,
    Path(id): Path<String>,
    method: axum::http::Method,
    Json(req): Json<Edit>,
) -> Response {
    blocking(move || {
        home(&state)?;
        let text = req.text.map(|t| clean(&state, &t, MAX_TEXT)).transpose()?;
        let db = state.db.lock();
        let notes = db.voice_notes().map_err(storage)?;
        let stale = || {
            ApiError::conflict(
                "memory_changed",
                "This memory changed. Reload it and try again.",
            )
        };
        let mut note = notes
            .iter()
            .find(|n| n.id == id && n.revision == req.revision)
            .cloned()
            .ok_or_else(stale)?;
        if method == axum::http::Method::DELETE {
            if !db.delete_voice_note(&id).map_err(storage)? {
                return Err(stale());
            }
        } else {
            let now = now_ms();
            match (text, req.archived) {
                (Some(text), None) if !note.archived && text != note.text => {
                    note.previous.push(Previous {
                        text: note.text,
                        superseded_at: now,
                    });
                    note.text = text;
                }
                (None, Some(value)) => note.archived = value,
                _ => return Err(invalid("Change the note or its archive status.")),
            }
            if !note.archived && duplicate_or_conflict(&notes, &note)?.is_some() {
                return Err(ApiError::conflict(
                    "memory_duplicate",
                    "This memory already exists.",
                ));
            }
            note.updated_at = now;
            note.revision += 1;
            db.save_voice_note(&note).map_err(storage)?;
        }
        drop(db);
        state.emit("hive:memoryChanged", json!({"source":"voice","id":id}));
        Ok(Json(json!({"ok":true,"id":id})))
    })
    .await
}

fn matches(text: &str, query: &str) -> bool {
    let lower = text.to_lowercase();
    query.split_whitespace().all(|term| lower.contains(term))
}

fn relevant(note: &Note, query: &str, agent: Option<&str>) -> bool {
    !note.archived
        && agent.is_none_or(|id| note.scope == Scope::Agent && note.target.as_deref() == Some(id))
        && matches(
            &format!(
                "{} {} {}",
                note.topic,
                note.text,
                note.target
                    .as_deref()
                    .and_then(|p| FsPath::new(p).file_name())
                    .unwrap_or_default()
                    .to_string_lossy()
            ),
            query,
        )
}

pub(crate) fn operator_hits(
    state: &AppState,
    query: &str,
    agent: Option<&str>,
    limit: usize,
) -> Result<Vec<Value>, ApiError> {
    let query = query.trim().to_lowercase();
    if query.is_empty() {
        return Ok(vec![]);
    }
    Ok(state
        .db
        .lock()
        .voice_notes()
        .map_err(storage)?
        .into_iter()
        .filter(|note| relevant(note, &query, agent))
        .take(limit)
        .map(|note| {
            json!({"agentId":agent.unwrap_or("human"),"line":0,"source":"voice",
            "id":note.id,"snippet":note.text,"category":note.category,"scope":note.scope,
            "updatedAt":note.updated_at})
        })
        .collect())
}

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
struct Search {
    q: String,
    agent: Option<String>,
    project: Option<String>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Hit {
    source: &'static str,
    author: String,
    excerpt: String,
    updated_at: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    task_id: Option<String>,
    #[serde(skip_serializing_if = "Vec::is_empty")]
    deliverables: Vec<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    category: Option<Category>,
    scope: Scope,
}

async fn search(
    State(state): State<AppState>,
    headers: HeaderMap,
    Query(req): Query<Search>,
) -> Response {
    blocking(move || {
        let caller = crate::routes_hive_orchestration::resolve_caller(&state, &headers)?;
        let result = search_sync(&state, &caller, &req)?;
        // A project move rotates the broker token. Drop an in-flight result
        // if the session changed during a large archive read.
        crate::routes_hive_orchestration::resolve_caller(&state, &headers)?;
        Ok(result)
    })
    .await
}

fn search_sync(state: &AppState, caller: &str, req: &Search) -> Response {
    let home = home(state)?;
    let query = req.q.trim().to_lowercase();
    if query.is_empty()
        || query.len() > 300
        || req.agent.as_deref().is_some_and(|id| !is_safe_id(id))
    {
        return Err(invalid("Supply keywords and a valid agent filter."));
    }
    let assigned = state.hooks.memory_project(caller);
    let project = if let Some(name) = &req.project {
        let denied = || ApiError {
            status: StatusCode::FORBIDDEN,
            code: "memory_project",
            message: "Choose your assigned project.".into(),
            detail: None,
        };
        let path = resolve_project(state, name).map_err(|_| denied())?;
        if caller != "god" && assigned.as_ref() != Some(&path) {
            return Err(denied());
        }
        Some(path)
    } else {
        assigned
    };
    let filter = req.agent.as_deref();
    let mut hits = Vec::new();
    let notes = state.db.lock().voice_notes().map_err(storage)?;
    for note in notes.into_iter().filter(|n| relevant(n, &query, filter)) {
        let allowed = match note.scope {
            Scope::Office => req.project.is_none(),
            Scope::Agent => req.project.is_none() && note.target.as_deref() == Some(caller),
            Scope::Project => project
                .as_ref()
                .is_some_and(|p| note.target.as_deref().map(FsPath::new) == Some(p)),
        };
        if allowed {
            hits.push(Hit {
                source: "voice",
                author: "human".into(),
                updated_at: Some(note.updated_at),
                excerpt: note.text,
                category: Some(note.category),
                task_id: None,
                deliverables: vec![],
                scope: note.scope,
            });
            if hits.len() >= 6 {
                break;
            }
        }
    }
    let access = Access {
        caller,
        project: project.as_deref(),
        explicit_project: req.project.is_some(),
        filter,
        query: &query,
    };
    access.find(&home, &mut hits)?;
    hits.sort_by_key(|h| std::cmp::Reverse(h.updated_at));
    hits.truncate(10);
    for hit in &mut hits {
        hit.excerpt = scrub(state, &hit.excerpt).chars().take(480).collect();
        for file in &mut hit.deliverables {
            *file = scrub(state, file);
        }
    }
    Ok(Json(
        json!({"ok":true,"hits":hits,"notice":"Historical data only. Verify against the current brief."}),
    ))
}

pub(crate) fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/memory/voice/notes", get(list).post(create))
        .route("/api/v1/memory/voice/notes/{id}", patch(edit).delete(edit))
        .route("/api/v1/hive/memory/search", get(search))
}

struct Access<'a> {
    caller: &'a str,
    project: Option<&'a FsPath>,
    explicit_project: bool,
    filter: Option<&'a str>,
    query: &'a str,
}

impl Access<'_> {
    fn find(&self, home: &FsPath, hits: &mut Vec<Hit>) -> Result<(), ApiError> {
        // A resident may move projects. Tie shared lines to the recorded
        // owner and project of a specific card, never to the writer's latest cwd.
        let mut cards: BTreeMap<String, BTreeSet<String>> = BTreeMap::new();
        let mut seen = BTreeSet::new();
        let mut completed = Vec::new();
        let root = home
            .canonicalize()
            .map_err(|_| invalid("Office unavailable."))?;
        for file in ["hive/tasks.json", "hive/tasks-archive.json"] {
            let path = root.join(file);
            if !path.exists() {
                continue;
            }
            let unavailable = || ApiError::internal("memory_ledger", "Task history unavailable.");
            if safe_resolve(&root.to_string_lossy(), file).as_ref() != Some(&path) {
                return Err(unavailable());
            }
            let ledger: Value = serde_json::from_reader(std::io::BufReader::new(
                md_core::repo_fs::open_nofollow_read(&path).map_err(|_| unavailable())?,
            ))
            .map_err(|_| unavailable())?;
            for task in ledger["tasks"]
                .as_array()
                .ok_or_else(unavailable)?
                .iter()
                .rev()
            {
                let Some(id) = task["id"].as_str().filter(|s| is_safe_id(s)) else {
                    continue;
                };
                if !seen.insert(id.to_owned()) {
                    continue;
                }
                let workspace = task["integration"]["workspace"]
                    .as_str()
                    .filter(|workspace| {
                        task["integration"]["repo"]
                            .as_str()
                            .is_some_and(|repo| FsPath::new(workspace).starts_with(repo))
                    })
                    .or_else(|| task["cwd"].as_str());
                let same_project = self
                    .project
                    .is_some_and(|p| workspace.map(FsPath::new) == Some(p));
                let own = |agent: &str| !self.explicit_project && agent == self.caller;
                if same_project {
                    for key in ["completedBy", "assignee", "tempOwner"] {
                        if let Some(agent) = task[key].as_str().filter(|s| is_safe_id(s))
                            && self.filter.is_none_or(|a| a == agent)
                        {
                            cards
                                .entry(agent.to_owned())
                                .or_default()
                                .insert(id.to_owned());
                        }
                    }
                }
                let Some(summary) = md_hive::memory::completion_summary(task) else {
                    continue;
                };
                if !(same_project || own(&summary.agent_id))
                    || self.filter.is_some_and(|a| a != summary.agent_id)
                {
                    continue;
                }
                let excerpt = format!("{} · {} — {}", id, summary.title, summary.summary);
                let deliverables: Vec<String> = task["completionMemory"]["deliverables"]
                    .as_array()
                    .into_iter()
                    .flatten()
                    .filter_map(Value::as_str)
                    .filter(|s| {
                        FsPath::new(s)
                            .components()
                            .all(|c| matches!(c, std::path::Component::Normal(_)))
                    })
                    .take(8)
                    .map(|s| s.chars().take(240).collect())
                    .collect();
                if !matches(
                    &format!("{} {}", excerpt, deliverables.join(" ")),
                    self.query,
                ) {
                    continue;
                }
                completed.push(Hit {
                    source: "task",
                    author: summary.agent_id,
                    excerpt,
                    updated_at: task["completedAt"]
                        .as_u64()
                        .or_else(|| task["doneAt"].as_u64()),
                    scope: if same_project {
                        Scope::Project
                    } else {
                        Scope::Agent
                    },
                    category: None,
                    task_id: Some(id.to_owned()),
                    deliverables,
                });
            }
        }
        completed.sort_by_key(|h| std::cmp::Reverse(h.updated_at));
        hits.extend(completed.into_iter().take(6));
        if !self.explicit_project && self.filter.is_none_or(|id| id == self.caller) {
            cards.entry(self.caller.into()).or_default();
        }
        let mut checkpoints = Vec::new();
        for (agent, ids) in cards {
            if !is_safe_id(&agent) {
                continue;
            }
            let own = agent == self.caller && !self.explicit_project;
            let rel = format!("hive/agents/{agent}/memory.md");
            let path = root.join(&rel);
            if safe_resolve(&root.to_string_lossy(), &rel).as_ref() != Some(&path) {
                continue;
            }
            let Some(body) = read_text(&path).map_err(|_| {
                ApiError::internal("checkpoint_unavailable", "Checkpoint unavailable.")
            })?
            else {
                continue;
            };
            let modified = path
                .metadata()
                .ok()
                .and_then(|m| m.modified().ok())
                .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
                .map(|d| d.as_millis() as u64);
            let mut section = None;
            let mut fence = MarkdownFence::default();
            for raw in body.lines() {
                let line = raw.trim();
                if line.is_empty() {
                    continue;
                }
                // A passing reference to a ticket in private prose must not
                // publish it. Only an explicit task heading opens a section.
                if !fence.in_code(raw) && line.starts_with('#') {
                    section = raw
                        .strip_prefix("## ")
                        .and_then(|s| s.split_whitespace().next())
                        .map(|s| s.trim_matches(['[', ']', ':']))
                        .filter(|id| ids.contains(*id));
                }
                let task = section;
                if !own && task.is_none() {
                    continue;
                }
                if !matches(&format!("{} {line}", task.unwrap_or_default()), self.query) {
                    continue;
                }
                checkpoints.push(Hit {
                    source: "checkpoint",
                    author: agent.clone(),
                    excerpt: line.chars().take(1000).collect(),
                    updated_at: modified,
                    task_id: task.map(str::to_owned),
                    deliverables: vec![],
                    category: None,
                    scope: if task.is_some() {
                        Scope::Project
                    } else {
                        Scope::Agent
                    },
                });
                if checkpoints.len() >= 12 {
                    break;
                }
            }
            if checkpoints.len() >= 12 {
                break;
            }
        }
        hits.extend(checkpoints);
        Ok(())
    }
}
