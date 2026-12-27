//! HTTP routes for Phase 5: local transcript usage, memory manager, and Knowledge Graph.

use crate::state::AppState;
use axum::{
    Extension, Json, Router,
    extract::{Query, State},
    response::{IntoResponse, Response},
    routing::{get, post},
};
use md_core::config::expand_tilde;
use md_hive::usage::{default_projects_root, read_agent_usage_in, read_context_tokens};
use serde::Deserialize;
use serde_json::{Value, json};
use std::collections::HashMap;
use parking_lot::Mutex;
use std::path::{Path as FsPath, PathBuf};
use std::sync::Arc;
use std::time::{Duration, Instant, SystemTime};

type OcLimitsEntry = (PathBuf, Option<SystemTime>, HashMap<String, u64>);

static OC_LIMITS_CACHE: Mutex<Option<OcLimitsEntry>> = Mutex::new(None);

#[derive(Clone, PartialEq, Eq)]
struct OcFileFingerprint {
    db_len: Option<u64>,
    db_mtime: Option<SystemTime>,
    wal_len: Option<u64>,
    wal_mtime: Option<SystemTime>,
}

#[derive(Clone, PartialEq, Eq)]
struct OcUsageCacheKey {
    db_path: PathBuf,
    cwd: String,
    session_id: Option<String>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
    exclude_sids: Vec<String>,
}

struct OcUsageCacheEntry {
    key: OcUsageCacheKey,
    fingerprint: OcFileFingerprint,
    cached_at: Instant,
    value: Option<(String, md_hive::usage::AgentUsage, Option<u64>)>,
}

static OC_USAGE_CACHE: Mutex<Vec<OcUsageCacheEntry>> = Mutex::new(Vec::new());

fn file_meta_pair(path: &FsPath) -> (Option<u64>, Option<SystemTime>) {
    match std::fs::metadata(path) {
        Ok(m) => (Some(m.len()), m.modified().ok()),
        Err(_) => (None, None),
    }
}

fn opencode_db_fingerprint(db_path: &FsPath) -> OcFileFingerprint {
    let (db_len, db_mtime) = file_meta_pair(db_path);
    let wal_path = PathBuf::from(format!("{}-wal", db_path.display()));
    let (wal_len, wal_mtime) = file_meta_pair(&wal_path);
    OcFileFingerprint {
        db_len,
        db_mtime,
        wal_len,
        wal_mtime,
    }
}

fn parse_opencode_models_json(raw: &str) -> HashMap<String, u64> {
    let mut map = HashMap::new();
    let Ok(Value::Object(providers)) = serde_json::from_str::<Value>(raw) else {
        return map;
    };
    for (prov_id, prov_val) in &providers {
        let Some(models) = prov_val.get("models").and_then(|v| v.as_object()) else {
            continue;
        };
        for (model_id, model_val) in models {
            let Some(ctx_limit) = model_val
                .get("limit")
                .and_then(|l| l.get("context"))
                .and_then(|v| v.as_u64())
                .filter(|&n| n > 0)
            else {
                continue;
            };
            map.insert(format!("{prov_id}/{model_id}"), ctx_limit);
            if prov_id == "opencode" || prov_id == "anthropic" || !map.contains_key(model_id) {
                map.insert(model_id.clone(), ctx_limit);
            }
        }
    }
    map
}

pub(crate) fn opencode_model_context_limit_from_path(
    models_path: &std::path::Path,
    provider_id: Option<&str>,
    model_id: &str,
) -> u64 {
    let mtime = std::fs::metadata(models_path).and_then(|m| m.modified()).ok();
    let mut cache = OC_LIMITS_CACHE.lock();
    let stale = match cache.as_ref() {
        Some((p, t, _)) => p != models_path || *t != mtime,
        None => true,
    };
    if stale {
        let parsed = std::fs::read_to_string(models_path)
            .map(|s| parse_opencode_models_json(&s))
            .unwrap_or_default();
        *cache = Some((models_path.to_path_buf(), mtime, parsed));
    }
    let trimmed = model_id.trim();
    if let Some((_, _, ref map)) = *cache {
        if let Some(prov) = provider_id.map(str::trim).filter(|s| !s.is_empty())
            && let Some(&limit) = map.get(&format!("{prov}/{trimmed}"))
        {
            return limit;
        }
        if let Some(&limit) = map.get(trimmed) {
            return limit;
        }
        if let Some((_, short)) = trimmed.split_once('/')
            && let Some(&limit) = map.get(short)
        {
            return limit;
        }
    }
    if trimmed.to_ascii_lowercase().contains("1m") {
        1_000_000
    } else {
        200_000
    }
}

pub(crate) fn opencode_model_context_limit(provider_id: Option<&str>, model_id: &str) -> u64 {
    let cache_base = std::env::var_os("XDG_CACHE_HOME")
        .filter(|v| !v.is_empty())
        .map(PathBuf::from)
        .or_else(|| dirs::home_dir().map(|h| h.join(".cache")));
    let Some(base) = cache_base else {
        return if model_id.to_ascii_lowercase().contains("1m") {
            1_000_000
        } else {
            200_000
        };
    };
    opencode_model_context_limit_from_path(
        &base.join("opencode").join("models.json"),
        provider_id,
        model_id,
    )
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct UsageQuery {
    cwd: String,
    session_id: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ContextQuery {
    path: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TokenLimitReq {
    agent_id: String,
    limit: Option<Value>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct TokenLimitsViewReq {
    #[serde(default)]
    agent_ids: Vec<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct HistoryPageQuery {
    agent_id: Option<String>,
    limit: Option<usize>,
    after: Option<usize>,
    before: Option<usize>,
}

fn resolve_opencode_db_path_with(
    opencode_db: Option<&std::ffi::OsStr>,
    xdg_data_home: Option<&std::ffi::OsStr>,
    user_home: Option<&std::path::Path>,
) -> Option<PathBuf> {
    if let Some(p) = opencode_db.filter(|v| !v.is_empty()) {
        let path = PathBuf::from(p);
        if path.is_absolute() {
            return Some(path);
        }
        if let Some(home) = user_home {
            return Some(home.join(path));
        }
        return Some(path);
    }
    if let Some(xdg) = xdg_data_home.filter(|v| !v.is_empty()) {
        return Some(PathBuf::from(xdg).join("opencode").join("opencode.db"));
    }
    user_home.map(|h| {
        h.join(".local")
            .join("share")
            .join("opencode")
            .join("opencode.db")
    })
}

pub(crate) fn resolve_opencode_db_path() -> Option<PathBuf> {
    resolve_opencode_db_path_with(
        std::env::var_os("OPENCODE_DB").as_deref(),
        std::env::var_os("XDG_DATA_HOME").as_deref(),
        dirs::home_dir().as_deref(),
    )
}

pub(crate) fn resolve_office_opencode_db_path(home: Option<&std::path::Path>) -> Option<PathBuf> {
    let user_db = resolve_opencode_db_path();
    user_db.filter(|path| path.is_file()).or_else(|| {
        home.map(|home| home.join(".runtime/opencode/data/opencode/opencode.db"))
            .filter(|path| path.is_file())
    })
}

use crate::error::run_blocking_json;

async fn history_page(
    State(state): State<AppState>,
    Query(q): Query<HistoryPageQuery>,
) -> Json<Value> {
    run_blocking_json(move || history_page_inner(&state, &q)).await
}

fn history_page_inner(state: &AppState, q: &HistoryPageQuery) -> Json<Value> {
    let agent_id = q.agent_id.as_deref().unwrap_or("");
    let limit = q.limit.unwrap_or(150).clamp(1, 500);
    let home = state.harness_home();
    let hook_sessions = state.hooks.session_by_id.lock().clone();

    let (cwd, provider, eff_sid, sleeping, exclude_sids) = {
        let mut found_cwd = None;
        let mut found_prov = None;
        let mut found_sid = None;
        let mut found_sleeping = false;
        let mut claimed: std::collections::HashSet<String> = hook_sessions
            .iter()
            .filter(|(k, v)| k.as_str() != agent_id && !v.is_empty())
            .map(|(_, v)| v.clone())
            .collect();
        if let Some(snap) = state.roster.lock().read(home.as_deref()) {
            for a in snap.agents.iter().chain(snap.archived.iter()) {
                let id = a.get("id").and_then(|v| v.as_str()).unwrap_or("");
                let a_sid = a
                    .get("sessionId")
                    .and_then(|v| v.as_str())
                    .filter(|s| !s.is_empty());
                if id == agent_id && !agent_id.is_empty() {
                    if found_cwd.is_none() {
                        found_cwd = a
                            .get("cwd")
                            .and_then(|v| v.as_str())
                            .filter(|s| !s.is_empty())
                            .map(|s| expand_tilde(s).to_string_lossy().into_owned());
                        found_prov = a
                            .get("provider")
                            .and_then(|v| v.as_str())
                            .map(ToString::to_string);
                        found_sid = a_sid.map(ToString::to_string);
                        found_sleeping = a
                            .get("sleeping")
                            .and_then(|v| v.as_bool())
                            .unwrap_or(false);
                    }
                } else if let Some(sid) = a_sid {
                    claimed.insert(sid.to_string());
                }
            }
        }
        let hook_sid = (!agent_id.is_empty())
            .then(|| hook_sessions.get(agent_id).cloned())
            .flatten()
            .filter(|s| !s.is_empty());
        let pty_id = format!("pty-{agent_id}");
        let native_sid = state
            .pty
            .active_generation(&pty_id)
            .and_then(|generation| state.delivery.native.inbox(&pty_id, generation))
            .map(|inbox| inbox.session_id().to_owned());
        let eff_sid = native_sid.or(found_sid).or(hook_sid);
        if let Some(ref own) = eff_sid {
            claimed.remove(own);
        }
        (
            found_cwd.or_else(|| home.as_ref().map(|h| h.to_string_lossy().into_owned())),
            found_prov.unwrap_or_default(),
            eff_sid,
            found_sleeping,
            claimed,
        )
    };

    let (file_id, prov_name, all_items) = if (provider == "opencode" || provider.is_empty())
        && (eff_sid.is_some() || cwd.is_some())
        && let Some(db_path) = resolve_office_opencode_db_path(home.as_deref())
        && let Some((sid, items)) = md_db::provider_dbs::read_opencode_session_items_for(
            &db_path,
            cwd.as_deref().unwrap_or(""),
            eff_sid.as_deref(),
            !sleeping,
            &exclude_sids,
        )
    {
        (sid, "opencode".to_string(), items)
    } else {
        let rows = state
            .db
            .lock()
            .list_history(
                if agent_id.is_empty() { None } else { Some(agent_id) },
                md_db::COMMAND_HISTORY_LIMIT,
            )
            .unwrap_or_default();
        let items: Vec<Value> = rows
            .into_iter()
            .rev()
            .map(|r| {
                json!({
                    "id": r.id.to_string(),
                    "kind": "user",
                    "at": r.ts,
                    "text": r.text,
                    "truncated": false,
                })
            })
            .collect();
        (format!("db-{agent_id}"), "history".to_string(), items)
    };

    let total = all_items.len();
    let (start, end, slice) = if let Some(after) = q.after {
        let s = after.min(total);
        (s, total, all_items[s..].to_vec())
    } else if let Some(before) = q.before {
        let e = before.min(total);
        let s = e.saturating_sub(limit);
        (s, e, all_items[s..e].to_vec())
    } else {
        let s = total.saturating_sub(limit);
        (s, total, all_items[s..].to_vec())
    };
    let pty_live = !agent_id.is_empty() && state.pty.info(&format!("pty-{agent_id}")).is_some();

    Json(json!({
        "ok": true,
        "fileId": file_id,
        "provider": prov_name,
        "fileName": file_id,
        "start": start,
        "end": end,
        "atStart": start == 0,
        "live": pty_live,
        "items": slice,
        "hasMore": start > 0,
    }))
}

pub(crate) fn read_opencode_usage_for_since(
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
) -> Option<(md_hive::usage::AgentUsage, Option<u64>)> {
    let empty = std::collections::HashSet::new();
    read_opencode_usage_for_since_excluding(cwd, session_id, allow_cwd_fallback, min_updated_ms, &empty)
        .map(|(_, u, ctx)| (u, ctx))
}

pub(crate) fn read_opencode_usage_for_since_excluding(
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
    exclude_sids: &std::collections::HashSet<String>,
) -> Option<(String, md_hive::usage::AgentUsage, Option<u64>)> {
    let db_path = resolve_opencode_db_path()?;
    read_opencode_usage_from_db_excluding(
        &db_path,
        cwd,
        session_id,
        allow_cwd_fallback,
        min_updated_ms,
        exclude_sids,
    )
}

#[cfg(test)]
fn read_opencode_usage_from_db(
    db_path: &std::path::Path,
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
) -> Option<(md_hive::usage::AgentUsage, Option<u64>)> {
    let empty = std::collections::HashSet::new();
    read_opencode_usage_from_db_excluding(
        db_path,
        cwd,
        session_id,
        allow_cwd_fallback,
        min_updated_ms,
        &empty,
    )
    .map(|(_, u, ctx)| (u, ctx))
}

fn read_opencode_usage_from_db_excluding(
    db_path: &std::path::Path,
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
    exclude_sids: &std::collections::HashSet<String>,
) -> Option<(String, md_hive::usage::AgentUsage, Option<u64>)> {
    let mut sorted_exclude: Vec<String> = exclude_sids.iter().cloned().collect();
    sorted_exclude.sort();
    let key = OcUsageCacheKey {
        db_path: db_path.to_path_buf(),
        cwd: cwd.to_string(),
        session_id: session_id.map(ToString::to_string),
        allow_cwd_fallback,
        min_updated_ms,
        exclude_sids: sorted_exclude,
    };
    let fingerprint = opencode_db_fingerprint(db_path);
    let now = Instant::now();
    {
        let cache = OC_USAGE_CACHE.lock();
        if let Some(hit) = cache.iter().find(|entry| {
            entry.key == key
                && entry.fingerprint == fingerprint
                && now.saturating_duration_since(entry.cached_at) <= Duration::from_millis(500)
        }) {
            return hit.value.clone();
        }
    }

    let computed = compute_opencode_usage_from_db_excluding(
        db_path,
        cwd,
        session_id,
        allow_cwd_fallback,
        min_updated_ms,
        exclude_sids,
    );

    let mut cache = OC_USAGE_CACHE.lock();
    if let Some(slot) = cache.iter_mut().find(|entry| entry.key == key) {
        slot.fingerprint = fingerprint;
        slot.cached_at = now;
        slot.value = computed.clone();
    } else {
        if cache.len() >= 64 {
            cache.remove(0);
        }
        cache.push(OcUsageCacheEntry {
            key,
            fingerprint,
            cached_at: now,
            value: computed.clone(),
        });
    }
    computed
}

fn compute_opencode_usage_from_db_excluding(
    db_path: &std::path::Path,
    cwd: &str,
    session_id: Option<&str>,
    allow_cwd_fallback: bool,
    min_updated_ms: Option<u64>,
    exclude_sids: &std::collections::HashSet<String>,
) -> Option<(String, md_hive::usage::AgentUsage, Option<u64>)> {
    let db_rows = md_db::provider_dbs::read_opencode_usage_rows(
        db_path,
        cwd,
        session_id,
        allow_cwd_fallback,
        min_updated_ms,
        exclude_sids,
    )?;
    let mut usage = md_hive::usage::AgentUsage {
        as_of: db_rows.as_of_ms,
        ..Default::default()
    };
    if let Some(m_json) = db_rows.v2_model_json.as_deref()
        && let Ok(mv) = serde_json::from_str::<Value>(m_json)
        && let Some(mid) = mv.get("id").and_then(|x| x.as_str())
    {
        usage.model = Some(mid.to_string());
    }

    let mut latest_context: Option<u64> = None;
    for raw in db_rows.message_json_rows {
        let Ok(v) = serde_json::from_str::<Value>(&raw) else {
            continue;
        };
        if !db_rows.use_v2 && v.get("role").and_then(|x| x.as_str()) != Some("assistant") {
            continue;
        }
        if let Some(m) = v
            .get("modelID")
            .and_then(|x| x.as_str())
            .or_else(|| v.get("model").and_then(|m| m.get("id")).and_then(|x| x.as_str()))
        {
            usage.model = Some(m.to_string());
        }
        if let Some(c) = v.get("cost").and_then(|x| x.as_f64()) {
            usage.estimated_cost_usd += c;
        }
        if let Some(t) = v.get("tokens") {
            let inp = t.get("input").and_then(|x| x.as_u64()).unwrap_or(0);
            let out = t.get("output").and_then(|x| x.as_u64()).unwrap_or(0);
            let reas = t.get("reasoning").and_then(|x| x.as_u64()).unwrap_or(0);
            let cw = t
                .get("cache")
                .and_then(|c| c.get("write"))
                .and_then(|x| x.as_u64())
                .unwrap_or(0);
            let cr = t
                .get("cache")
                .and_then(|c| c.get("read"))
                .and_then(|x| x.as_u64())
                .unwrap_or(0);
            usage.input_tokens = usage.input_tokens.saturating_add(inp);
            usage.output_tokens = usage.output_tokens.saturating_add(out);
            usage.cache_write_tokens = usage.cache_write_tokens.saturating_add(cw);
            usage.cache_read_tokens = usage.cache_read_tokens.saturating_add(cr);
            let step_done = v
                .get("time")
                .and_then(|tm| tm.get("completed"))
                .is_some_and(|x| !x.is_null())
                || v.get("finish").and_then(|x| x.as_str()).is_some_and(|s| !s.is_empty());
            if step_done {
                if let Some(total) = t.get("total").and_then(|x| x.as_u64()).filter(|&n| n > 0) {
                    latest_context = Some(total);
                } else {
                    let sum = inp
                        .saturating_add(cr)
                        .saturating_add(out)
                        .saturating_add(reas)
                        .saturating_add(cw);
                    if sum > 0 {
                        latest_context = Some(sum);
                    }
                }
            }
        }
    }
    Some((db_rows.session_id, usage, latest_context))
}

async fn usage_agent(State(state): State<AppState>, Query(q): Query<UsageQuery>) -> Json<Value> {
    run_blocking_json(move || usage_agent_inner(&state, &q)).await
}

fn usage_agent_inner(state: &AppState, q: &UsageQuery) -> Json<Value> {
    let root = default_projects_root();
    let expanded_cwd = expand_tilde(&q.cwd).to_string_lossy().into_owned();
    let (hook_sid, started_at): (Option<String>, Option<u64>) = {
        let reg = state.hive.lock().registry();
        let sessions = state.hooks.session_by_id.lock().clone();
        let mut matched = (None, None);
        if let Some(agents) = reg.get("agents").and_then(|v| v.as_object()) {
            for (aid, info) in agents {
                if info.get("archived").and_then(|v| v.as_bool()).unwrap_or(false) {
                    continue;
                }
                let acwd = info
                    .get("cwd")
                    .and_then(|v| v.as_str())
                    .map(expand_tilde)
                    .map(|p| p.to_string_lossy().into_owned())
                    .unwrap_or_default();
                if acwd == expanded_cwd {
                    matched = (
                        sessions.get(aid).cloned(),
                        info.get("startedAt").and_then(|v| v.as_u64()),
                    );
                    if aid == "god" {
                        break;
                    }
                }
            }
        }
        matched
    };
    let eff_sid = q.session_id.as_deref().or(hook_sid.as_deref());
    let res = read_agent_usage_in(&root, &q.cwd, eff_sid);
    let total = res.input_tokens + res.output_tokens + res.cache_read_tokens + res.cache_write_tokens;
    if total == 0
        && let Some((oc, _)) =
            read_opencode_usage_for_since(&expanded_cwd, eff_sid, true, started_at)
    {
        return Json(serde_json::to_value(oc).unwrap_or(Value::Null));
    }
    Json(serde_json::to_value(res).unwrap_or(Value::Null))
}

pub(crate) fn collect_agent_usage_rows(
    state: &AppState,
) -> Vec<(String, md_hive::usage::AgentUsage)> {
    collect_agent_usage_and_context_rows(state, None)
        .into_iter()
        .map(|(id, usage, _)| (id, usage))
        .collect()
}

pub(crate) fn collect_agent_usage_and_context_rows(
    state: &AppState,
    fleet_registry: Option<&Value>,
) -> Vec<(String, md_hive::usage::AgentUsage, Option<u64>)> {
    let oc_db = resolve_office_opencode_db_path(state.harness_home().as_deref());
    collect_agent_usage_and_context_rows_with_opencode_db(state, oc_db.as_deref(), fleet_registry)
}

fn collect_agent_usage_and_context_rows_with_opencode_db(
    state: &AppState,
    opencode_db: Option<&std::path::Path>,
    fleet_registry: Option<&Value>,
) -> Vec<(String, md_hive::usage::AgentUsage, Option<u64>)> {
    let home = state.harness_home();
    let root = default_projects_root();
    let snap = state.roster.lock().read(home.as_deref());
    let reg = fleet_registry.map(std::borrow::Cow::Borrowed)
        .unwrap_or_else(|| std::borrow::Cow::Owned(state.hive.lock().registry()));
    let hook_sessions = state.hooks.session_by_id.lock().clone();
    let mut rows = Vec::new();
    let mut seen = std::collections::HashSet::new();
    let mut claimed_sids: std::collections::HashSet<String> = hook_sessions
        .values()
        .filter(|s| !s.is_empty())
        .cloned()
        .collect();
    if let Some(ref s) = snap {
        for a in s.agents.iter().chain(s.archived.iter()) {
            if let Some(sid) = a.get("sessionId").and_then(|v| v.as_str()).filter(|x| !x.is_empty()) {
                claimed_sids.insert(sid.to_string());
            }
        }
    }
    if let Some(s) = snap {
        for a in s.agents.iter().chain(s.archived.iter()) {
            let Some(id) = a.get("id").and_then(|v| v.as_str()) else {
                continue;
            };
            // Keep archived session IDs reserved above, but only read their usage for history.
            if fleet_registry.is_some() && reg["agents"][id]["archived"] == true {
                continue;
            }
            if !seen.insert(id.to_string()) {
                continue;
            }
            let cwd = a
                .get("cwd")
                .and_then(|v| v.as_str())
                .map(expand_tilde)
                .map(|p| p.to_string_lossy().into_owned())
                .unwrap_or_default();
            if cwd.is_empty() {
                continue;
            }
            let provider = a.get("provider").and_then(|v| v.as_str()).unwrap_or("");
            let sid = a.get("sessionId").and_then(|v| v.as_str());
            let sleeping = a.get("sleeping").and_then(|v| v.as_bool()).unwrap_or(false);
            let hook_sid = hook_sessions.get(id).cloned();
            let started_at = reg
                .get("agents")
                .and_then(|m| m.get(id))
                .and_then(|info| info.get("startedAt"))
                .and_then(|v| v.as_u64());
            let eff_sid = sid.or(hook_sid.as_deref());
            let (u, oc_ctx) = if provider == "opencode" {
                let mut exclude = claimed_sids.clone();
                if let Some(own) = eff_sid {
                    exclude.remove(own);
                }
                if let Some(db_path) = opencode_db
                    && let Some((picked_sid, oc, latest)) = read_opencode_usage_from_db_excluding(
                        db_path,
                        &cwd,
                        eff_sid,
                        !sleeping,
                        started_at,
                        &exclude,
                    )
                {
                    claimed_sids.insert(picked_sid);
                    (oc, latest)
                } else {
                    (md_hive::usage::AgentUsage::default(), None)
                }
            } else {
                (read_agent_usage_in(&root, &cwd, eff_sid), None)
            };
            rows.push((id.to_string(), u, oc_ctx));
        }
    }
    rows
}

fn collect_usage_samples(state: &AppState) -> (Vec<Value>, HashMap<String, Value>) {
    let mut usage_rows = Vec::new();
    let mut usage_map = HashMap::new();
    for (id, u) in collect_agent_usage_rows(state) {
        let row = json!({
            "agentId": id,
            "input": u.input_tokens,
            "output": u.output_tokens,
            "cacheWrite": u.cache_write_tokens,
            "cacheCreation": u.cache_write_tokens,
            "cacheRead": u.cache_read_tokens,
            "usd": u.estimated_cost_usd,
            "model": u.model,
            "ts": u.as_of,
        });
        usage_rows.push(row.clone());
        usage_map.insert(id, row);
    }
    (usage_rows, usage_map)
}

async fn telemetry_snapshot(State(state): State<AppState>) -> Json<Value> {
    run_blocking_json(move || {
        let (usage, _) = collect_usage_samples(&state);
        Json(json!({
            "usage": usage,
            "spans": {},
        }))
    })
    .await
}

async fn telemetry_usage(
    State(state): State<AppState>,
    Query(q): Query<std::collections::HashMap<String, String>>,
) -> Json<Value> {
    run_blocking_json(move || {
        let (_, map) = collect_usage_samples(&state);
        if let Some(id) = q.get("agentId") {
            return Json(map.get(id).cloned().unwrap_or(Value::Null));
        }
        Json(serde_json::to_value(map).unwrap_or_else(|_| json!({})))
    })
    .await
}

async fn telemetry_spans() -> Json<Value> {
    Json(json!([]))
}

async fn usage_context(Query(q): Query<ContextQuery>) -> Json<Value> {
    run_blocking_json(move || {
        let tokens = read_context_tokens(std::path::Path::new(&q.path));
        Json(json!({ "tokens": tokens }))
    })
    .await
}

async fn config_set_token_limit(
    State(state): State<AppState>,
    Json(req): Json<TokenLimitReq>,
) -> Json<Value> {
    let mut cfg_store = state.config.lock();
    let current = cfg_store.read();
    let mut limits = current
        .extra
        .get("tokenLimits")
        .and_then(|v| v.as_object())
        .cloned()
        .unwrap_or_default();
    match req.limit {
        Some(lim) if !lim.is_null() => {
            limits.insert(req.agent_id, lim);
        }
        _ => {
            limits.remove(&req.agent_id);
        }
    }
    match cfg_store.update(json!({ "tokenLimits": limits })) {
        Ok(next) => {
            if let Ok(val) = serde_json::to_value(&next) {
                state.emit("config:changed", val);
            }
            Json(json!({ "ok": true, "tokenLimits": next.extra.get("tokenLimits") }))
        }
        Err(e) => Json(json!({ "ok": false, "error": e.to_string() })),
    }
}

fn normalize_limit_entry(raw: Option<&Value>) -> Option<Value> {
    let v = raw?;
    if v.is_null() {
        return None;
    }
    if let Some(cap) = v.as_u64() {
        return Some(json!({ "period": "day", "cap": cap }));
    }
    if v.is_object() {
        return Some(v.clone());
    }
    None
}

async fn token_limits_view(
    State(state): State<AppState>,
    Json(req): Json<TokenLimitsViewReq>,
) -> Json<Value> {
    run_blocking_json(move || token_limits_view_inner(&state, &req)).await
}

fn token_limits_view_inner(state: &AppState, req: &TokenLimitsViewReq) -> Json<Value> {
    let cfg = state.config.lock().read();
    let limits_map = cfg
        .extra
        .get("tokenLimits")
        .and_then(|v| v.as_object())
        .cloned()
        .unwrap_or_default();
    let contexts = state.hooks.context_by_id.lock().clone();
    let usage_totals: HashMap<String, u64> = collect_agent_usage_rows(state)
        .into_iter()
        .map(|(id, u)| {
            (
                id,
                u.input_tokens
                    .saturating_add(u.output_tokens)
                    .saturating_add(u.cache_write_tokens)
                    .saturating_add(u.cache_read_tokens),
            )
        })
        .collect();
    let now = md_core::time::now_ms();
    let resets_at = now + 24 * 3600 * 1000;

    let mut agents_out = serde_json::Map::new();
    let mut office_used = 0u64;
    for id in &req.agent_ids {
        if id.trim().is_empty() {
            continue;
        }
        let lim = normalize_limit_entry(limits_map.get(id));
        let period = lim
            .as_ref()
            .and_then(|l| l.get("period"))
            .and_then(|p| p.as_str())
            .unwrap_or("day")
            .to_string();
        let used = contexts
            .get(id)
            .map(|c| c.tokens)
            .or_else(|| usage_totals.get(id).copied())
            .unwrap_or(0);
        office_used = office_used.saturating_add(used);
        agents_out.insert(
            id.clone(),
            json!({
                "limit": lim,
                "period": period,
                "used": used,
                "resetsAt": resets_at,
            }),
        );
    }

    let office_lim = normalize_limit_entry(limits_map.get("office"));
    let office_period = office_lim
        .as_ref()
        .and_then(|l| l.get("period"))
        .and_then(|p| p.as_str())
        .unwrap_or("day")
        .to_string();

    Json(json!({
        "office": {
            "limit": office_lim,
            "period": office_period,
            "used": office_used,
            "resetsAt": resets_at,
        },
        "agents": agents_out,
    }))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ResolveSessionQuery {
    session_id: String,
}

fn find_claude_session_cwd(session_id: &str) -> Option<String> {
    let root = default_projects_root();
    let rd = std::fs::read_dir(&root).ok()?;
    let target = format!("{session_id}.jsonl");
    for entry in rd.flatten() {
        let candidate = entry.path().join(&target);
        if !candidate.is_file() {
            continue;
        }
        let Ok(raw) = std::fs::read_to_string(&candidate) else {
            continue;
        };
        for line in raw.lines().take(20) {
            if let Ok(v) = serde_json::from_str::<Value>(line)
                && let Some(cwd) = v.get("cwd").and_then(|c| c.as_str())
                && !cwd.is_empty()
            {
                return Some(cwd.to_string());
            }
        }
    }
    None
}

fn find_opencode_session_cwd(session_id: &str) -> Option<String> {
    let db_path = resolve_opencode_db_path()?;
    md_db::provider_dbs::find_opencode_session_cwd(&db_path, session_id)
}

async fn usage_resolve_session(Query(q): Query<ResolveSessionQuery>) -> Json<Value> {
    run_blocking_json(move || {
        let sid = q.session_id.trim();
        if sid.is_empty() {
            return Json(Value::Null);
        }
        let cwd = find_claude_session_cwd(sid).or_else(|| find_opencode_session_cwd(sid));
        match cwd {
            Some(c) => Json(json!({ "cwd": c, "sessionId": sid })),
            None => Json(Value::Null),
        }
    })
    .await
}

#[derive(Clone, Default)]
pub(crate) struct AntigravityLimitsCache(Arc<tokio::sync::Mutex<Option<AntigravityLimits>>>);

impl AntigravityLimitsCache {
    pub(crate) async fn clear(&self) {
        *self.0.lock().await = None;
    }
}

struct AntigravityLimits {
    executable: PathBuf,
    read_at: Instant,
    as_of: Option<i64>,
    windows: Vec<Value>,
}

fn antigravity_quota_windows(stdout: &[u8]) -> Vec<Value> {
    let Ok(result) = serde_json::from_slice::<Value>(stdout) else {
        return Vec::new();
    };
    if result["status"] != "SUCCESS" || result["command"]["name"] != "usage" {
        return Vec::new();
    }
    let mut windows = Vec::new();
    let Some(groups) = result["command"]["data"]["groups"].as_array() else {
        return windows;
    };
    for group in groups {
        let (Some(name), Some(buckets)) = (group["name"].as_str(), group["buckets"].as_array()) else {
            continue;
        };
        for bucket in buckets {
            let (Some(kind @ ("weekly" | "5h")), Some(remaining)) = (
                bucket["window"].as_str(),
                bucket["remaining_fraction"]
                    .as_f64()
                    .filter(|n| (0.0..=1.0).contains(n)),
            ) else {
                continue;
            };
            let resets_at = bucket["reset_time"]
                .as_str()
                .and_then(|time| chrono::DateTime::parse_from_rfc3339(time).ok())
                .map(|time| time.timestamp_millis());
            windows.push(json!({
                "kind": kind,
                "group": name,
                "usedPercent": (1.0 - remaining) * 100.0,
                "resetsAt": resets_at,
            }));
        }
    }
    windows
}

async fn read_antigravity_limits(exe: &FsPath, cwd: &FsPath) -> Option<Vec<Value>> {
    let mut command = tokio::process::Command::new(exe);
    command
        .current_dir(cwd)
        .env("AGY_CLI_DISABLE_AUTO_UPDATE", "true")
        .env("BROWSER", "/usr/bin/true")
        .env("NO_BROWSER", "1")
        .stdin(std::process::Stdio::null())
        .kill_on_drop(true);
    let version = command.arg("--version").output().await.ok()?;
    if !version.status.success() {
        return None;
    }
    let version = std::str::from_utf8(&version.stdout)
        .ok()?
        .trim()
        .trim_start_matches('v');
    let mut parts = version.split('.');
    let version = (
        parts.next()?.parse::<u32>().ok()?,
        parts.next()?.parse::<u32>().ok()?,
        parts.next()?.parse::<u32>().ok()?,
    );
    // Use a version known to handle /usage as a command without starting a model turn.
    if version < (1, 5, 20) {
        return None;
    }
    let output = tokio::process::Command::new(exe)
        .current_dir(cwd)
        .env("AGY_CLI_DISABLE_AUTO_UPDATE", "true")
        .env("BROWSER", "/usr/bin/true")
        .env("NO_BROWSER", "1")
        .stdin(std::process::Stdio::null())
        .kill_on_drop(true)
        .args([
            "-p", "/usage", "--output-format", "json", "--settings", r#"{"useG1Credits":false}"#,
        ])
        .output()
        .await
        .ok()?;
    output.status.success().then(|| antigravity_quota_windows(&output.stdout))
}

#[derive(Debug, Default, Deserialize)]
struct UsageLimitsQuery {
    format: Option<String>,
}

fn format_limits_text(engines: &[Value]) -> String {
    let mut lines = vec![
        "Usage limits on this computer. Each engine's own numbers as last seen here; nothing is guessed.".to_string(),
    ];
    for e in engines {
        let name = e.get("name").and_then(|v| v.as_str()).unwrap_or("unknown");
        let st = e.get("state").and_then(|v| v.as_str()).unwrap_or("not-available");
        if st != "ok" {
            let reason = match st {
                "not-installed" => "not installed here",
                "no-reading" => "no reading yet (Claude Code reports after an agent's reply)",
                _ => "not available (reports no limits)",
            };
            lines.push(format!("{name}: {reason}"));
            continue;
        }
        lines.push(format!("{name}:"));
        if let Some(windows) = e.get("windows").and_then(|v| v.as_array()) {
            for w in windows {
                let label = w.get("name").and_then(|v| v.as_str()).unwrap_or("quota");
                let used = w
                    .get("usedPercent")
                    .and_then(|v| v.as_f64())
                    .map(|p| format!("{}% used", p.round() as u64))
                    .unwrap_or_else(|| "unknown".to_string());
                lines.push(format!("  {label}  {used}"));
            }
        }
    }
    lines.push("At 80% or more a window is near its limit: give new work to an agent on another engine, or wait for the reset.".to_string());
    lines.join("\n")
}

async fn usage_limits(
    State(state): State<AppState>,
    Extension(antigravity_cache): Extension<AntigravityLimitsCache>,
    Query(q): Query<UsageLimitsQuery>,
) -> Response {
    let contexts = state.hooks.context_by_id.lock().clone();
    let home = state.harness_home();
    let mut used = std::collections::HashMap::<String, u64>::new();
    if let Some(snap) = state.roster.lock().read(home.as_deref()) {
        for a in snap.agents {
            let Some(id) = a.get("id").and_then(|v| v.as_str()) else {
                continue;
            };
            let tokens = contexts.get(id).map(|c| c.tokens).unwrap_or(0);
            let provider = a
                .get("provider")
                .and_then(Value::as_str)
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .or_else(|| {
                    a.get("command")
                        .and_then(Value::as_str)
                        .and_then(md_providers::infer_provider_from_command)
                })
                .unwrap_or("unknown");
            let total = used.entry(provider.to_owned()).or_default();
            *total = total.saturating_add(tokens);
        }
    }
    let agy = md_pty::manager::resolve_command("agy");
    let (as_of, agy_windows) = if let (Some(exe), Some(cwd)) = (&agy, &home) {
        let mut cache = antigravity_cache.0.lock().await;
        if !cache.as_ref().is_some_and(|entry| {
            let validity = if entry.windows.is_empty() { 900 } else { 300 };
            entry.executable == *exe && entry.read_at.elapsed() < Duration::from_secs(validity)
        }) {
            let windows = tokio::time::timeout(Duration::from_secs(5), read_antigravity_limits(exe, cwd))
                .await
                .ok()
                .flatten()
                .unwrap_or_default();
            let as_of = (!windows.is_empty()).then(|| chrono::Utc::now().timestamp_millis());
            *cache = Some(AntigravityLimits {
                executable: exe.clone(),
                read_at: Instant::now(),
                as_of,
                windows,
            });
        }
        cache.as_ref().map(|entry| (entry.as_of, entry.windows.clone())).unwrap_or_default()
    } else {
        (None, Vec::new())
    };
    let engines: Vec<Value> = [
        ("claude", "claude", "Claude Code"),
        ("codex", "codex", "Codex"),
        ("antigravity", "agy", "Antigravity"),
        ("grok", "grok", "Grok Build"),
        ("opencode", "opencode", "OpenCode"),
    ]
    .into_iter()
    .map(|(engine, command, name)| {
        let is_agy = engine == "antigravity";
        let installed = if is_agy {
            agy.is_some()
        } else {
            md_pty::manager::resolve_command(command).is_some()
        };
        let has_quota = is_agy && !agy_windows.is_empty();
        json!({
            "engine": engine,
            "id": engine,
            "name": name,
            "state": if has_quota { "ok" } else if installed { "not-available" } else { "not-installed" },
            "plan": Value::Null,
            "failed": false,
            "asOf": if has_quota { as_of } else { None },
            "source": if has_quota { "agy-usage" } else { "local" },
            "used": used.get(engine).copied().unwrap_or_default(),
            "limit": Value::Null,
            "windows": if has_quota { agy_windows.as_slice() } else { &[] },
        })
    })
    .collect();
    if q.format.as_deref() == Some("text") {
        let txt = format!("{}\n", format_limits_text(&engines));
        return txt.into_response();
    }
    Json(json!({ "engines": engines })).into_response()
}

pub fn usage_memory_kg_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/history/page", get(history_page))
        .route("/api/v1/usage/agent", get(usage_agent))
        .route("/api/v1/usage/context", get(usage_context))
        .route("/api/v1/usage/resolve-session", get(usage_resolve_session))
        .route(
            "/api/v1/usage/limits",
            get(usage_limits),
        )
        .route("/api/v1/telemetry/snapshot", get(telemetry_snapshot))
        .route("/api/v1/telemetry/usage", get(telemetry_usage))
        .route("/api/v1/telemetry/spans", get(telemetry_spans))
        .route("/api/v1/config/token-limit", post(config_set_token_limit))
        .route("/api/v1/token-limits/view", post(token_limits_view))
        .merge(crate::routes_memory_kg::memory_kg_router())
}

#[cfg(test)]
#[path = "routes_usage_memory_kg_tests.rs"]
mod tests;
