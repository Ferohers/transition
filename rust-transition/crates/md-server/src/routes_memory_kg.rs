//! HTTP routes for Semantic Memory and Knowledge Graph management,
//! extracted from `routes_usage_memory_kg.rs`.

use crate::error::{ApiError, run_blocking_json};
use crate::state::AppState;
use axum::{
    Json, Router,
    extract::{Path, Query, State},
    routing::{get, post},
};
use base64::Engine;
use md_core::{
    config::{default_data_dir, expand_tilde},
    repo_fs::is_safe_id,
};
use md_hive::{
    kg::{self, KgIngestInput},
    memory,
};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{collections::BTreeMap, path::PathBuf};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct MemoryWriteReq {
    content: String,
}

const MAX_MEMORY_BATCH: usize = 128;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct MemoryBatchReq {
    agent_ids: Vec<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SearchQuery {
    q: String,
    limit: Option<usize>,
    wing: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct KgUploadReq {
    file_name: String,
    text_base64: Option<String>,
    text: Option<String>,
    title: Option<String>,
    #[serde(default)]
    tags: Vec<String>,
}

fn resolve_kg_root(state: &AppState) -> (PathBuf, bool) {
    let cfg = {
        let mut cfg_store = state.config.lock();
        cfg_store.read()
    };
    let kg_obj = cfg.extra.get("knowledgeGraph").and_then(|v| v.as_object());
    let enabled = kg_obj
        .and_then(|o| o.get("enabled"))
        .and_then(|v| v.as_bool())
        .unwrap_or(true);
    let root = kg_obj
        .and_then(|o| o.get("rootPath"))
        .and_then(|v| v.as_str())
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(expand_tilde)
        .unwrap_or_else(|| {
            cfg.harness_home
                .as_deref()
                .map(|h| PathBuf::from(h).join("knowledge"))
                .unwrap_or_else(|| default_data_dir().join("knowledge"))
        });
    (root, enabled)
}

async fn memory_status(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let home = state.harness_home();
        let cfg = state.config.lock().read();
        let enabled = cfg
            .extra
            .get("semanticMemory")
            .or_else(|| cfg.extra.get("memoryEnabled"))
            .and_then(|v| v.as_bool())
            .unwrap_or(true);
        let model = cfg
            .extra
            .get("embeddingModel")
            .or_else(|| cfg.extra.get("memoryModel"))
            .and_then(|v| v.as_str());
        let mut st = memory::memory_status(home.as_deref(), enabled, model);
        st.available = md_pty::manager::resolve_command("mempalace").is_some();
        st.initialized = home
            .as_ref()
            .is_some_and(|home| home.join("palace/chroma.sqlite3").is_file());
        st.active = st.available && st.enabled && st.initialized;
        if st.active && model.is_none() {
            st.model = "minilm".into();
        }
        Json(serde_json::to_value(st).unwrap_or(Value::Null))
    })
    .await
}

async fn memory_search(State(state): State<AppState>, Query(q): Query<SearchQuery>) -> Json<Value> {
    run_blocking_json(move || {
        let Some(home) = state.harness_home() else {
            return Json(json!([]));
        };
        let cap = q.limit.unwrap_or(20).clamp(1, 200);
        let Ok(mut hits) = crate::office_memory::operator_hits(&state, &q.q, q.wing.as_deref(), cap) else {
            return Json(json!({"ok":false,"error":"Memory unavailable."}));
        };
        if hits.len() < cap {
            let notes = memory::search_memory_scoped(&home, &q.q, cap - hits.len(), q.wing.as_deref());
            hits.extend(notes.into_iter().filter_map(|hit| serde_json::to_value(hit).ok()));
        }
        Json(Value::Array(hits))
    })
    .await
}

async fn memory_build_index(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let Some(home) = state.harness_home() else {
            return Json(json!({ "ok": false, "error": "harnessHome is not set" }));
        };
        match crate::memory_automation::rebuild_index(&state, &home) {
            Ok(path) => Json(json!({ "ok": true, "path": path })),
            Err(error) => Json(json!({ "ok": false, "error": error })),
        }
    })
    .await
}

async fn memory_get_batch(
    State(state): State<AppState>,
    Json(req): Json<MemoryBatchReq>,
) -> Result<Json<Value>, ApiError> {
    if req.agent_ids.len() > MAX_MEMORY_BATCH || req.agent_ids.iter().any(|id| !is_safe_id(id)) {
        return Err(ApiError::bad_request(
            "invalid_memory_batch",
            "Provide up to 128 valid agent IDs.",
        ));
    }

    Ok(run_blocking_json(move || {
        let Some(home) = state.harness_home() else {
            return Json(json!({ "ok": false, "error": "harnessHome is not set" }));
        };
        let mut memories = BTreeMap::new();
        for id in &req.agent_ids {
            memories
                .entry(id.as_str())
                .or_insert_with(|| memory::read_agent_memory(&home, id).unwrap_or_default());
        }
        Json(json!({ "ok": true, "memories": memories }))
    })
    .await)
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct MemoryRead {
    #[serde(default)]
    include_voice: bool,
}

async fn memory_get_agent(
    State(state): State<AppState>,
    Path(agent_id): Path<String>,
    Query(options): Query<MemoryRead>,
) -> Json<Value> {
    run_blocking_json(move || {
        let Some(home) = state.harness_home() else {
            return Json(json!({ "ok": false, "error": "harnessHome is not set" }));
        };
        match memory::read_agent_memory(&home, &agent_id) {
            Ok(content) => {
                let mut result = json!({ "ok": true, "agentId": agent_id, "content": content });
                if options.include_voice {
                    // Keep the writable Markdown document separate from the
                    // human's notes, including when the document is empty.
                    let Ok(notes) = state.db.lock().voice_notes() else {
                        return Json(json!({"ok": false, "error": "Voice notes unavailable."}));
                    };
                    result["voiceNotes"] = Value::Array(notes.into_iter()
                        .filter(|note| !note.archived && note.scope == md_db::voice_notes::Scope::Agent
                            && note.target.as_deref() == Some(&agent_id))
                        .take(8).map(|note| Value::String(note.text)).collect());
                }
                Json(result)
            }
            Err(error) => Json(json!({ "ok": false, "error": error })),
        }
    })
    .await
}

async fn memory_put_agent(
    State(state): State<AppState>,
    Path(agent_id): Path<String>,
    Json(req): Json<MemoryWriteReq>,
) -> Json<Value> {
    run_blocking_json(move || {
        let Some(home) = state.harness_home() else {
            return Json(json!({ "ok": false, "error": "harnessHome is not set" }));
        };
        match crate::memory_automation::save_note(&state, &home, &agent_id, &req.content) {
            Ok(path) => Json(json!({ "ok": true, "path": path })),
            Err(error) => Json(json!({ "ok": false, "error": error })),
        }
    })
    .await
}

async fn kg_status(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let (root, enabled) = resolve_kg_root(&state);
        Json(serde_json::to_value(kg::status(&root, enabled)).unwrap_or(Value::Null))
    })
    .await
}

async fn kg_list(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let (root, _) = resolve_kg_root(&state);
        Json(serde_json::to_value(kg::list(&root)).unwrap_or(Value::Null))
    })
    .await
}

async fn kg_search(State(state): State<AppState>, Query(q): Query<SearchQuery>) -> Json<Value> {
    run_blocking_json(move || {
        let (root, _) = resolve_kg_root(&state);
        Json(serde_json::to_value(kg::search(&root, &q.q, q.limit.unwrap_or(8))).unwrap_or(Value::Null))
    })
    .await
}

async fn kg_ingest(State(state): State<AppState>, Json(req): Json<KgIngestInput>) -> Json<Value> {
    run_blocking_json(move || {
        let (root, _) = resolve_kg_root(&state);
        match kg::ingest(&root, req) {
            Ok(meta) => Json(json!({ "ok": true, "docId": meta.id, "meta": meta })),
            Err(error) => Json(json!({ "ok": false, "error": error })),
        }
    })
    .await
}

async fn kg_get_doc(State(state): State<AppState>, Path(doc_id): Path<String>) -> Json<Value> {
    run_blocking_json(move || {
        let (root, _) = resolve_kg_root(&state);
        match kg::get_doc(&root, &doc_id) {
            Some((meta, text)) => Json(json!({ "ok": true, "meta": meta, "text": text })),
            None => Json(json!({ "ok": false, "error": "not found" })),
        }
    })
    .await
}

async fn kg_delete_doc(State(state): State<AppState>, Path(doc_id): Path<String>) -> Json<Value> {
    run_blocking_json(move || {
        let (root, _) = resolve_kg_root(&state);
        let removed = kg::remove_doc(&root, &doc_id);
        Json(json!({ "ok": removed }))
    })
    .await
}

async fn kg_upload(State(state): State<AppState>, Json(req): Json<KgUploadReq>) -> Json<Value> {
    run_blocking_json(move || kg_upload_inner(&state, req)).await
}

fn kg_upload_inner(state: &AppState, req: KgUploadReq) -> Json<Value> {
    let (root, _) = resolve_kg_root(state);
    let safe_name: String = PathBuf::from(&req.file_name)
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("upload.txt")
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || matches!(c, '.' | '-' | '_') {
                c
            } else {
                '_'
            }
        })
        .collect();
    let title = req
        .title
        .filter(|t| !t.trim().is_empty())
        .unwrap_or_else(|| safe_name.clone());

    let input = if let Some(text) = req.text {
        KgIngestInput {
            text: Some(text),
            title: Some(title),
            source: Some(safe_name),
            tags: req.tags,
            ..Default::default()
        }
    } else if let Some(b64) = req.text_base64 {
        let raw_b64 = b64
            .split_once(";base64,")
            .map(|(_, rest)| rest)
            .unwrap_or(b64.as_str())
            .trim();
        let Ok(bytes) = base64::engine::general_purpose::STANDARD.decode(raw_b64) else {
            return Json(json!({ "ok": false, "error": "invalid base64 payload" }));
        };
        let upload_dir = root.join("uploads");
        if let Err(e) = std::fs::create_dir_all(&upload_dir) {
            return Json(json!({ "ok": false, "error": e.to_string() }));
        }
        let dest = upload_dir.join(format!("{}-{safe_name}", uuid::Uuid::new_v4().simple()));
        if let Err(e) = std::fs::write(&dest, &bytes) {
            return Json(json!({ "ok": false, "error": e.to_string() }));
        }
        let text_fallback = String::from_utf8(bytes).ok();
        KgIngestInput {
            src_path: if text_fallback.is_none() {
                Some(dest.to_string_lossy().into_owned())
            } else {
                None
            },
            text: text_fallback,
            title: Some(title),
            source: Some(safe_name),
            tags: req.tags,
            ..Default::default()
        }
    } else {
        return Json(json!({ "ok": false, "error": "missing text or textBase64" }));
    };

    match kg::ingest(&root, input) {
        Ok(meta) => Json(json!({ "ok": true, "docId": meta.id, "meta": meta })),
        Err(error) => Json(json!({ "ok": false, "error": error })),
    }
}

pub(crate) fn memory_kg_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/memory", post(memory_get_batch))
        .route("/api/v1/memory/status", get(memory_status))
        .route("/api/v1/memory/search", get(memory_search))
        .route("/api/v1/memory/index", post(memory_build_index))
        .route(
            "/api/v1/memory/{agentId}",
            get(memory_get_agent).put(memory_put_agent),
        )
        .route("/api/v1/kg/status", get(kg_status))
        .route("/api/v1/kg/list", get(kg_list))
        .route("/api/v1/kg/search", get(kg_search))
        .route("/api/v1/kg/ingest", post(kg_ingest))
        .route("/api/v1/kg/upload", post(kg_upload))
        .route(
            "/api/v1/kg/docs/{id}",
            get(kg_get_doc).delete(kg_delete_doc),
        )
}
