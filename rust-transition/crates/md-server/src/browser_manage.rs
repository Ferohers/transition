//! Operator-facing Agent Browser persistence configuration, inspection, and privacy cleanup.
//!
//! Extracted from `routes_browser.rs` to keep both modules small and focused.

use crate::routes_browser::{
    browser_status_snapshot, close_all, close_operator_session, navigate_operator,
    open_operator_url, operator_session_dir, operator_stream_port, runtime_root_dir,
    session_is_running, sessions_root_dir,
};
use crate::state::AppState;
use axum::{
    Extension, Json, Router,
    extract::{
        State,
        ws::{Message as AxumWsMsg, WebSocket, WebSocketUpgrade},
    },
    response::IntoResponse,
    routing::{get, post},
};
use futures_util::{SinkExt, StreamExt};
use md_core::config::HarnessConfig;
use serde::Deserialize;
use serde_json::{Value, json};
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, AtomicUsize, Ordering};
use std::time::Duration;
use tokio_tungstenite::tungstenite::Message as TungMsg;

const LIVE_STREAM_MAX_FPS: u8 = 6;
const MAX_CLIENT_WS_BYTES: usize = 8192;
const LIVE_STREAM_GRACE_SECS: u64 = 15;
static LIVE_STREAM_CLIENTS: AtomicUsize = AtomicUsize::new(0);
static LIVE_STREAM_EPOCH: AtomicU64 = AtomicU64::new(0);

pub const PERSISTENT_CONFIG_KEY: &str = "browserPersistentSession";
pub const EXPIRE_DAYS_CONFIG_KEY: &str = "browserStateExpireDays";

/// Default is `false` only when explicitly disabled; returns `true` when operator enabled
/// persistent shared browser mode (default `true` so logged-in operator sessions work for agents).
pub fn is_persistent_shared(cfg: &HarnessConfig) -> bool {
    cfg.extra
        .get(PERSISTENT_CONFIG_KEY)
        .and_then(Value::as_bool)
        .unwrap_or(true)
}

pub fn state_expire_days(cfg: &HarnessConfig) -> u32 {
    match cfg
        .extra
        .get(EXPIRE_DAYS_CONFIG_KEY)
        .and_then(Value::as_u64)
    {
        Some(0) => 0, // 0 = never expire (pass high value / disable expiry)
        Some(n) => (n as u32).clamp(1, 3650),
        None => 365,
    }
}

fn dir_size_and_files(path: &Path) -> (u64, usize) {
    let Ok(entries) = fs::read_dir(path) else {
        return (0, 0);
    };
    let mut bytes = 0u64;
    let mut files = 0usize;
    for entry in entries.flatten() {
        let p = entry.path();
        let Ok(meta) = fs::symlink_metadata(&p) else {
            continue;
        };
        if meta.is_symlink() {
            continue;
        }
        if meta.is_dir() {
            let (b, f) = dir_size_and_files(&p);
            bytes = bytes.saturating_add(b);
            files = files.saturating_add(f);
        } else if meta.is_file() {
            bytes = bytes.saturating_add(meta.len());
            files = files.saturating_add(1);
        }
    }
    (bytes, files)
}

fn session_state_files(session_dir: &Path) -> Vec<PathBuf> {
    let dir = session_dir.join(".agent-browser").join("sessions");
    let Ok(entries) = fs::read_dir(dir) else {
        return Vec::new();
    };
    entries
        .flatten()
        .map(|e| e.path())
        .filter(|p| p.is_file() && p.extension().is_some_and(|ext| ext == "json"))
        .collect()
}

fn collect_all_session_dirs(data_dir: &Path) -> (PathBuf, Vec<PathBuf>) {
    let op = operator_session_dir(data_dir);
    let mut agent_dirs = Vec::new();
    if let Ok(agents) = fs::read_dir(sessions_root_dir(data_dir)) {
        for entry in agents.flatten() {
            let p = entry.path();
            if p.is_dir() {
                agent_dirs.push(p);
            }
        }
    }
    (op, agent_dirs)
}

fn collect_agent_leaf_sessions(agent_dirs: &[PathBuf]) -> Vec<PathBuf> {
    let mut out = Vec::new();
    for dir in agent_dirs {
        if let Ok(entries) = fs::read_dir(dir) {
            for e in entries.flatten() {
                let p = e.path();
                if p.is_dir() {
                    out.push(p);
                }
            }
        }
    }
    out
}

fn normalize_domain(raw: &str) -> Option<String> {
    let trimmed = raw.trim().trim_start_matches('.').to_ascii_lowercase();
    if trimmed.is_empty() {
        return None;
    }
    if trimmed.contains("://") {
        url::Url::parse(&trimmed)
            .ok()
            .and_then(|u| u.host_str().map(|h| h.trim_start_matches('.').to_ascii_lowercase()))
    } else {
        Some(trimmed)
    }
}

fn domain_matches(candidate: &str, target: &str) -> bool {
    let Some(c) = normalize_domain(candidate) else {
        return false;
    };
    let Some(t) = normalize_domain(target) else {
        return false;
    };
    c == t || c.ends_with(&format!(".{t}")) || t.ends_with(&format!(".{c}"))
}

#[derive(Default)]
struct DomainCounts {
    cookies: usize,
    origins: usize,
}

fn inspect_state_file(path: &Path, domains: &mut BTreeMap<String, DomainCounts>) -> (usize, usize, u64) {
    let size = fs::metadata(path).map(|m| m.len()).unwrap_or(0);
    let Ok(raw) = fs::read_to_string(path) else {
        return (0, 0, size);
    };
    let Ok(doc) = serde_json::from_str::<Value>(&raw) else {
        return (0, 0, size);
    };
    let mut cookies_n = 0usize;
    let mut origins_n = 0usize;
    if let Some(cookies) = doc.get("cookies").and_then(Value::as_array) {
        cookies_n = cookies.len();
        for c in cookies {
            if let Some(dom) = c
                .get("domain")
                .and_then(Value::as_str)
                .and_then(normalize_domain)
            {
                domains.entry(dom).or_default().cookies += 1;
            }
        }
    }
    if let Some(origins) = doc.get("origins").and_then(Value::as_array) {
        origins_n = origins.len();
        for o in origins {
            if let Some(dom) = o
                .get("origin")
                .and_then(Value::as_str)
                .and_then(normalize_domain)
            {
                domains.entry(dom).or_default().origins += 1;
            }
        }
    }
    (cookies_n, origins_n, size)
}

fn history_and_cache_bytes(session_dirs: &[PathBuf]) -> u64 {
    let mut total = 0u64;
    for dir in session_dirs {
        for sub in ["Library", ".cache", ".mozilla", "profile"] {
            let p = dir.join(sub);
            if p.is_dir() {
                total = total.saturating_add(dir_size_and_files(&p).0);
            }
        }
    }
    total
}

fn downloads_stats(session_dirs: &[PathBuf]) -> (u64, usize) {
    let mut bytes = 0u64;
    let mut files = 0usize;
    for dir in session_dirs {
        let dl = dir.join("downloads");
        if dl.is_dir() {
            let (b, f) = dir_size_and_files(&dl);
            bytes = bytes.saturating_add(b);
            files = files.saturating_add(f);
        }
    }
    (bytes, files)
}

pub fn collect_browser_manage_snapshot(data_dir: &Path, cfg: &HarnessConfig) -> Value {
    let status = browser_status_snapshot(data_dir);
    let (op_dir, agent_root_dirs) = collect_all_session_dirs(data_dir);
    let agent_leaf_dirs = collect_agent_leaf_sessions(&agent_root_dirs);
    let mut all_sessions = vec![op_dir.clone()];
    all_sessions.extend(agent_leaf_dirs.iter().cloned());

    let mut domains: BTreeMap<String, DomainCounts> = BTreeMap::new();
    let mut total_cookies = 0usize;
    let mut total_origins = 0usize;
    let mut state_bytes = 0u64;

    // Report sites/cookies from the persistent Office session so old ephemeral temp
    // browsing trackers don't clutter the user's saved-sites list.
    for file in session_state_files(&op_dir) {
        let (c, o, b) = inspect_state_file(&file, &mut domains);
        total_cookies += c;
        total_origins += o;
        state_bytes = state_bytes.saturating_add(b);
    }

    let (download_bytes, download_files) = downloads_stats(&all_sessions);
    let cache_bytes = history_and_cache_bytes(&all_sessions);
    let mut agent_sessions_bytes = 0u64;
    for dir in &agent_root_dirs {
        agent_sessions_bytes = agent_sessions_bytes.saturating_add(dir_size_and_files(dir).0);
    }

    let domain_rows: Vec<Value> = domains
        .into_iter()
        .map(|(domain, counts)| {
            json!({
                "domain": domain,
                "cookies": counts.cookies,
                "origins": counts.origins,
            })
        })
        .collect();

    let op_running = session_is_running(data_dir, &op_dir);
    let mut active_sessions = usize::from(op_running);
    for leaf in &agent_leaf_dirs {
        if session_is_running(data_dir, leaf) {
            active_sessions += 1;
        }
    }

    let has_desktop_display = cfg!(target_os = "macos")
        || std::env::var_os("DISPLAY").is_some()
        || std::env::var_os("WAYLAND_DISPLAY").is_some();

    json!({
        "ok": true,
        "status": status,
        "persistentSession": is_persistent_shared(cfg),
        "stateExpireDays": state_expire_days(cfg),
        "hasDesktopDisplay": has_desktop_display,
        "operatorRunning": op_running,
        "activeSessions": active_sessions,
        "runtimeDir": runtime_root_dir(data_dir).to_string_lossy(),
        "domains": domain_rows,
        "stats": {
            "cookies": total_cookies,
            "origins": total_origins,
            "stateBytes": state_bytes,
            "cacheBytes": cache_bytes,
            "downloadFiles": download_files,
            "downloadBytes": download_bytes,
            "agentSessionFolders": agent_root_dirs.len(),
            "agentSessionBytes": agent_sessions_bytes,
        }
    })
}

fn rewrite_state_file(path: &Path, clear_cookies: bool, clear_origins: bool, domain_filter: Option<&str>) {
    let Ok(raw) = fs::read_to_string(path) else {
        return;
    };
    let Ok(mut doc) = serde_json::from_str::<Value>(&raw) else {
        return;
    };
    if let Some(obj) = doc.as_object_mut() {
        if clear_cookies
            && let Some(cookies) = obj.get_mut("cookies").and_then(Value::as_array_mut)
        {
            match domain_filter {
                Some(target) => cookies.retain(|c| {
                    !c.get("domain")
                        .and_then(Value::as_str)
                        .is_some_and(|d| domain_matches(d, target))
                }),
                None => cookies.clear(),
            }
        }
        if clear_origins
            && let Some(origins) = obj.get_mut("origins").and_then(Value::as_array_mut)
        {
            match domain_filter {
                Some(target) => origins.retain(|o| {
                    !o.get("origin")
                        .and_then(Value::as_str)
                        .is_some_and(|d| domain_matches(d, target))
                }),
                None => origins.clear(),
            }
        }
    }
    let _ = md_core::repo_fs::atomic_write_json(path, &doc);
}

fn clear_dir_contents(dir: &Path) {
    let Ok(entries) = fs::read_dir(dir) else {
        return;
    };
    for entry in entries.flatten() {
        let p = entry.path();
        if p.is_dir() {
            let _ = fs::remove_dir_all(&p);
        } else {
            let _ = fs::remove_file(&p);
        }
    }
}

pub fn perform_browser_clear(data_dir: &Path, scope: &str, domain: Option<&str>) -> Result<String, String> {
    let (op_dir, agent_root_dirs) = collect_all_session_dirs(data_dir);
    let agent_leaf_dirs = collect_agent_leaf_sessions(&agent_root_dirs);
    let mut all_sessions = vec![op_dir.clone()];
    all_sessions.extend(agent_leaf_dirs);

    match scope {
        "cookies" => {
            for s in &all_sessions {
                for file in session_state_files(s) {
                    rewrite_state_file(&file, true, false, None);
                }
            }
            Ok("Cleared saved cookies and logins.".to_string())
        }
        "storage" => {
            for s in &all_sessions {
                for file in session_state_files(s) {
                    rewrite_state_file(&file, false, true, None);
                }
            }
            Ok("Cleared site storage (localStorage).".to_string())
        }
        "domain" => {
            let target = domain
                .and_then(normalize_domain)
                .ok_or_else(|| "Provide a valid domain to sign out.".to_string())?;
            for s in &all_sessions {
                for file in session_state_files(s) {
                    rewrite_state_file(&file, true, true, Some(&target));
                }
            }
            Ok(format!("Cleared cookies and site data for {target}."))
        }
        "history" => {
            for s in &all_sessions {
                for sub in ["Library", ".cache", ".mozilla", "profile"] {
                    let p = s.join(sub);
                    if p.is_dir() {
                        let _ = fs::remove_dir_all(&p);
                    }
                }
            }
            Ok("Cleared browsing history, crash logs, and cache.".to_string())
        }
        "downloads" => {
            for s in &all_sessions {
                clear_dir_contents(&s.join("downloads"));
            }
            Ok("Cleared browser downloads.".to_string())
        }
        "agent_sessions" => {
            for dir in &agent_root_dirs {
                let _ = fs::remove_dir_all(dir);
            }
            Ok(format!("Cleaned {} old agent browser session(s).", agent_root_dirs.len()))
        }
        "all" => {
            for s in &all_sessions {
                for file in session_state_files(s) {
                    rewrite_state_file(&file, true, true, None);
                }
                for sub in ["Library", ".cache", ".mozilla", "profile"] {
                    let p = s.join(sub);
                    if p.is_dir() {
                        let _ = fs::remove_dir_all(&p);
                    }
                }
                clear_dir_contents(&s.join("downloads"));
            }
            for dir in &agent_root_dirs {
                let _ = fs::remove_dir_all(dir);
            }
            Ok("Cleared all browser cookies, site data, history, downloads, and old sessions.".to_string())
        }
        other => Err(format!("Unknown clear scope '{other}'.")),
    }
}

const MAX_IMPORT_BYTES: usize = 2 * 1024 * 1024;

fn normalize_same_site(raw: Option<&str>) -> &'static str {
    match raw.unwrap_or("").trim().to_ascii_lowercase().as_str() {
        "strict" => "Strict",
        "none" | "no_restriction" => "None",
        _ => "Lax",
    }
}

fn normalize_cookie_obj(obj: &serde_json::Map<String, Value>, fallback_domain: Option<&str>) -> Option<Value> {
    let name = obj.get("name").and_then(Value::as_str)?.trim();
    if name.is_empty() {
        return None;
    }
    let value = obj.get("value").and_then(Value::as_str).unwrap_or("");
    let raw_domain = obj
        .get("domain")
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .or(fallback_domain)?;
    let dom_clean = normalize_domain(raw_domain)?;
    let is_host_prefix = name.starts_with("__Host-");
    let domain = if raw_domain.starts_with('.') && !is_host_prefix {
        format!(".{dom_clean}")
    } else {
        dom_clean
    };
    let path = if is_host_prefix {
        "/"
    } else {
        obj.get("path")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| s.starts_with('/'))
            .unwrap_or("/")
    };
    let expires = obj
        .get("expires")
        .or_else(|| obj.get("expirationDate"))
        .and_then(Value::as_f64)
        .unwrap_or(-1.0);
    let http_only = obj.get("httpOnly").and_then(Value::as_bool).unwrap_or(false);
    let secure = is_host_prefix
        || name.starts_with("__Secure-")
        || obj.get("secure").and_then(Value::as_bool).unwrap_or(true);
    let mut same_site = normalize_same_site(obj.get("sameSite").and_then(Value::as_str));
    // Firefox WebDriver BiDi rejects SameSite=None without Secure=true and aborts the entire restore.
    if same_site == "None" && !secure {
        same_site = "Lax";
    }
    Some(json!({
        "name": name,
        "value": value,
        "domain": domain,
        "path": path,
        "expires": expires,
        "size": name.len() + value.len(),
        "httpOnly": http_only,
        "secure": secure,
        "session": expires < 0.0,
        "sameSite": same_site,
    }))
}

pub fn parse_cookie_import(
    raw: &str,
    default_domain: Option<&str>,
) -> Result<(Vec<Value>, Vec<Value>), String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() {
        return Err("Paste exported cookies JSON or a Cookie header string first.".to_string());
    }
    if trimmed.len() > MAX_IMPORT_BYTES {
        return Err("Cookie import payload exceeds the 2 MB limit.".to_string());
    }
    let fallback_dom = default_domain.and_then(normalize_domain);

    if trimmed.starts_with('{') || trimmed.starts_with('[') {
        let parsed: Value = serde_json::from_str(trimmed)
            .map_err(|e| format!("Invalid JSON format: {e}"))?;
        let mut cookies = Vec::new();
        let mut origins = Vec::new();
        match parsed {
            Value::Array(arr) => {
                for item in &arr {
                    if let Some(obj) = item.as_object()
                        && let Some(c) = normalize_cookie_obj(obj, fallback_dom.as_deref())
                    {
                        cookies.push(c);
                    }
                }
            }
            Value::Object(map) => {
                if let Some(arr) = map.get("cookies").and_then(Value::as_array) {
                    for item in arr {
                        if let Some(obj) = item.as_object()
                            && let Some(c) = normalize_cookie_obj(obj, fallback_dom.as_deref())
                        {
                            cookies.push(c);
                        }
                    }
                }
                if let Some(arr) = map.get("origins").and_then(Value::as_array) {
                    for item in arr {
                        if item.get("origin").and_then(Value::as_str).is_some() {
                            origins.push(item.clone());
                        }
                    }
                }
            }
            _ => return Err("Expected a JSON object ({ cookies, origins }) or cookie array.".to_string()),
        }
        if cookies.is_empty() && origins.is_empty() {
            return Err("No valid cookies or site origins were found in the JSON.".to_string());
        }
        return Ok((cookies, origins));
    }

    // Raw Cookie header format: "Cookie: a=1; b=2" or "a=1; b=2"
    let base_dom = fallback_dom.ok_or_else(|| {
        "Enter a target domain (e.g. linkedin.com) when importing a raw Cookie header string.".to_string()
    })?;
    let header_body = trimmed
        .strip_prefix("Cookie:")
        .or_else(|| trimmed.strip_prefix("cookie:"))
        .unwrap_or(trimmed);
    let expires = (md_core::time::now_ms() / 1000 + 365 * 86400) as f64;
    let mut cookies = Vec::new();
    for pair in header_body.split(';') {
        let Some((k, v)) = pair.split_once('=') else {
            continue;
        };
        let name = k.trim();
        let value = v.trim();
        if !name.is_empty() {
            let domain = if name.starts_with("__Host-") { base_dom.clone() } else { format!(".{base_dom}") };
            cookies.push(json!({
                "name": name,
                "value": value,
                "domain": domain,
                "path": "/",
                "expires": expires,
                "size": name.len() + value.len(),
                "httpOnly": false,
                "secure": true,
                "session": false,
                "sameSite": "Lax",
            }));
        }
    }
    if cookies.is_empty() {
        return Err("No key=value cookie pairs found. Paste JSON or `name=value; name2=value2`.".to_string());
    }
    Ok((cookies, Vec::new()))
}

pub fn import_cookies_into_operator(
    data_dir: &Path,
    raw: &str,
    default_domain: Option<&str>,
) -> Result<(usize, usize), String> {
    let (new_cookies, new_origins) = parse_cookie_import(raw, default_domain)?;
    let op_dir = operator_session_dir(data_dir);
    let sess_dir = op_dir.join(".agent-browser").join("sessions");
    fs::create_dir_all(&sess_dir).map_err(|e| format!("Could not prepare browser session folder: {e}"))?;
    let state_file = sess_dir.join("operator-operator.json");
    let mut doc = fs::read_to_string(&state_file)
        .ok()
        .and_then(|s| serde_json::from_str::<Value>(&s).ok())
        .filter(|v| v.is_object())
        .unwrap_or_else(|| json!({ "cookies": [], "origins": [] }));

    let obj = doc.as_object_mut().ok_or_else(|| "Invalid session file".to_string())?;
    let cookies_arr = obj
        .entry("cookies")
        .or_insert_with(|| json!([]))
        .as_array_mut()
        .ok_or_else(|| "Invalid cookies array".to_string())?;
    for c in &new_cookies {
        let key = (
            c["name"].as_str().unwrap_or(""),
            c["domain"].as_str().unwrap_or(""),
            c["path"].as_str().unwrap_or("/"),
        );
        cookies_arr.retain(|existing| {
            (
                existing["name"].as_str().unwrap_or(""),
                existing["domain"].as_str().unwrap_or(""),
                existing["path"].as_str().unwrap_or("/"),
            ) != key
        });
        cookies_arr.push(c.clone());
    }

    let origins_arr = obj
        .entry("origins")
        .or_insert_with(|| json!([]))
        .as_array_mut()
        .ok_or_else(|| "Invalid origins array".to_string())?;
    for o in &new_origins {
        let key = o["origin"].as_str().unwrap_or("");
        origins_arr.retain(|existing| existing["origin"].as_str().unwrap_or("") != key);
        origins_arr.push(o.clone());
    }

    md_core::repo_fs::atomic_write_json(&state_file, &doc)
        .map_err(|e| format!("Could not save imported browser state: {e}"))?;
    Ok((new_cookies.len(), new_origins.len()))
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct OpenManageReq {
    #[serde(default)]
    url: Option<String>,
    #[serde(default)]
    mode: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct NavigateManageReq {
    action: String,
    width: Option<u16>,
    height: Option<u16>,
    #[serde(default)]
    url: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ImportManageReq {
    payload: String,
    #[serde(default)]
    default_domain: Option<String>,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ClearManageReq {
    scope: String,
    #[serde(default)]
    domain: Option<String>,
}

async fn manage_status(State(state): State<AppState>) -> Json<Value> {
    let cfg = state.config.lock().read();
    Json(collect_browser_manage_snapshot(&state.data_dir, &cfg))
}

async fn manage_open(State(state): State<AppState>, Extension(operation): Extension<crate::routes_browser::BrowserOperation>, Json(req): Json<OpenManageReq>) -> Json<Value> {
    let _guard = operation.lock().await;
    let target_url = req.url.as_deref().map(str::trim).filter(|s| !s.is_empty());
    if let Some(u) = target_url && !u.starts_with("https://") && !u.starts_with("http://") {
        return Json(json!({ "ok": false, "error": "Enter a full https:// or http:// URL." }));
    }
    let force_headless = req.mode.as_deref() == Some("live");
    match open_operator_url(&state, target_url, force_headless).await {
        Ok(()) => {
            let cfg = state.config.lock().read();
            let mut snap = collect_browser_manage_snapshot(&state.data_dir, &cfg);
            snap["message"] = json!("Browser opened. Sign in, then click Save & close.");
            Json(snap)
        }
        Err(err) => Json(json!({ "ok": false, "error": err.to_string() })),
    }
}

async fn manage_navigate(State(state): State<AppState>, Extension(operation): Extension<crate::routes_browser::BrowserOperation>, Json(req): Json<NavigateManageReq>) -> Json<Value> {
    let _guard = operation.lock().await;
    let url = req.url.as_deref().map(str::trim).filter(|s| !s.is_empty());
    if req.action == "open" {
        let Some(u) = url else { return Json(json!({ "ok": false, "error": "Enter a URL to navigate to." })); };
        if !u.starts_with("https://") && !u.starts_with("http://") {
            return Json(json!({ "ok": false, "error": "Enter a full https:// or http:// URL." }));
        }
    }
    let result = if req.action == "resize" {
        crate::routes_browser::resize_operator(&state, req.width.unwrap_or(0), req.height.unwrap_or(0)).await
    } else {
        navigate_operator(&state, req.action.trim(), url).await
    };
    match result {
        Ok(()) => Json(json!({ "ok": true })),
        Err(err) => Json(json!({ "ok": false, "error": err.to_string() })),
    }
}

async fn manage_import(State(state): State<AppState>, Extension(operation): Extension<crate::routes_browser::BrowserOperation>, Json(req): Json<ImportManageReq>) -> Json<Value> {
    let _guard = operation.lock().await;
    close_operator_session(&state.data_dir).await;
    match import_cookies_into_operator(&state.data_dir, &req.payload, req.default_domain.as_deref()) {
        Ok((cookies_n, origins_n)) => {
            let cfg = state.config.lock().read();
            let mut snap = collect_browser_manage_snapshot(&state.data_dir, &cfg);
            snap["message"] = json!(format!(
                "Imported {cookies_n} cookie(s){} into the persistent browser session.",
                if origins_n > 0 { format!(" and {origins_n} site origin(s)") } else { String::new() }
            ));
            Json(snap)
        }
        Err(err) => Json(json!({ "ok": false, "error": err })),
    }
}

struct LiveStreamGuard {
    data_dir: PathBuf,
    operation: crate::routes_browser::BrowserOperation,
}

impl LiveStreamGuard {
    fn enter(data_dir: PathBuf, operation: crate::routes_browser::BrowserOperation) -> Self {
        LIVE_STREAM_CLIENTS.fetch_add(1, Ordering::SeqCst);
        LIVE_STREAM_EPOCH.fetch_add(1, Ordering::SeqCst);
        Self { data_dir, operation }
    }
}

impl Drop for LiveStreamGuard {
    fn drop(&mut self) {
        let prev = LIVE_STREAM_CLIENTS.fetch_sub(1, Ordering::SeqCst);
        let epoch = LIVE_STREAM_EPOCH.fetch_add(1, Ordering::SeqCst) + 1;
        if prev <= 1 {
            let data_dir = self.data_dir.clone();
            let op = self.operation.clone();
            tokio::spawn(async move {
                tokio::time::sleep(Duration::from_secs(LIVE_STREAM_GRACE_SECS)).await;
                if LIVE_STREAM_CLIENTS.load(Ordering::SeqCst) == 0 && LIVE_STREAM_EPOCH.load(Ordering::SeqCst) == epoch {
                    let _guard = op.lock().await;
                    if LIVE_STREAM_CLIENTS.load(Ordering::SeqCst) == 0 {
                        close_operator_session(&data_dir).await;
                    }
                }
            });
        }
    }
}

async fn ws_browser_stream(
    ws: WebSocketUpgrade,
    State(state): State<AppState>,
    Extension(operation): Extension<crate::routes_browser::BrowserOperation>,
) -> impl IntoResponse {
    ws.on_upgrade(move |socket| proxy_browser_stream(socket, state, operation))
}

async fn proxy_browser_stream(
    mut client_ws: WebSocket,
    state: AppState,
    operation: crate::routes_browser::BrowserOperation,
) {
    let port = match operator_stream_port(&state).await {
        Ok(p) => p,
        Err(err) => {
            let _ = client_ws
                .send(AxumWsMsg::Text(json!({ "type": "error", "error": err.to_string() }).to_string().into()))
                .await;
            return;
        }
    };
    let upstream_url = format!("ws://127.0.0.1:{port}/?pacing=ack&maxFps={LIVE_STREAM_MAX_FPS}");
    let Ok((upstream_ws, _)) = tokio_tungstenite::connect_async(&upstream_url).await else {
        let _ = client_ws
            .send(AxumWsMsg::Text(json!({ "type": "error", "error": "Could not connect to local browser stream." }).to_string().into()))
            .await;
        return;
    };
    let _live_guard = LiveStreamGuard::enter(state.data_dir.clone(), operation);
    let (mut up_sink, mut up_stream) = upstream_ws.split();
    loop {
        tokio::select! {
            incoming = client_ws.recv() => {
                match incoming {
                    Some(Ok(AxumWsMsg::Text(txt))) if txt.len() <= MAX_CLIENT_WS_BYTES => {
                        if up_sink.send(TungMsg::Text(txt.to_string().into())).await.is_err() { break; }
                    }
                    Some(Ok(AxumWsMsg::Binary(bin))) if bin.len() <= MAX_CLIENT_WS_BYTES => {
                        if up_sink.send(TungMsg::Binary(bin.to_vec().into())).await.is_err() { break; }
                    }
                    Some(Ok(AxumWsMsg::Ping(p))) if p.len() <= 125 => {
                        if up_sink.send(TungMsg::Ping(p.to_vec().into())).await.is_err() { break; }
                    }
                    Some(Ok(AxumWsMsg::Close(_))) | None | Some(Err(_)) => break,
                    _ => {}
                }
            }
            outgoing = up_stream.next() => {
                match outgoing {
                    Some(Ok(TungMsg::Text(txt))) => {
                        if client_ws.send(AxumWsMsg::Text(txt.to_string().into())).await.is_err() { break; }
                    }
                    Some(Ok(TungMsg::Binary(bin))) => {
                        if client_ws.send(AxumWsMsg::Binary(bin.to_vec().into())).await.is_err() { break; }
                    }
                    Some(Ok(TungMsg::Ping(p))) => {
                        if client_ws.send(AxumWsMsg::Ping(p.to_vec().into())).await.is_err() { break; }
                    }
                    Some(Ok(TungMsg::Close(_))) | None | Some(Err(_)) => break,
                    _ => {}
                }
            }
        }
    }
    let _ = up_sink.send(TungMsg::Close(None)).await;
}

async fn manage_close(
    State(state): State<AppState>,
    Extension(operation): Extension<crate::routes_browser::BrowserOperation>,
) -> Json<Value> {
    let _guard = operation.lock().await;
    let Ok(saved) = crate::routes_browser::checkpoint::save_and_close(&state.data_dir).await else {
        return Json(json!({"ok":false,"error":"Could not verify the browser save and close. Check storage and retry."}));
    };
    let cfg = state.config.lock().read();
    let mut snap = collect_browser_manage_snapshot(&state.data_dir, &cfg);
    snap["saved"] = json!(saved);
    snap["message"] = json!(if saved { "Browser state saved and closed." } else { "Browser was already closed. No new state saved." });
    Json(snap)
}

async fn manage_clear(
    State(state): State<AppState>,
    Extension(operation): Extension<crate::routes_browser::BrowserOperation>,
    Json(req): Json<ClearManageReq>,
) -> Json<Value> {
    let _guard = operation.lock().await;
    // Close active browser sessions first so live daemons do not overwrite cleared files.
    close_all(&state.data_dir).await;
    match perform_browser_clear(&state.data_dir, req.scope.trim(), req.domain.as_deref()) {
        Ok(msg) => {
            let cfg = state.config.lock().read();
            let mut snap = collect_browser_manage_snapshot(&state.data_dir, &cfg);
            snap["message"] = json!(msg);
            Json(snap)
        }
        Err(err) => Json(json!({ "ok": false, "error": err })),
    }
}

pub fn manage_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/browser/manage", get(manage_status))
        .route("/api/v1/browser/manage/open", post(manage_open))
        .route("/api/v1/browser/manage/navigate", post(manage_navigate))
        .route("/api/v1/browser/manage/import", post(manage_import))
        .route("/api/v1/browser/manage/close", post(manage_close))
        .route("/api/v1/browser/manage/clear", post(manage_clear))
        .route("/ws/browser/stream", get(ws_browser_stream))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn seed_browser_runtime(root: &Path) {
        let op = operator_session_dir(root);
        let sess_dir = op.join(".agent-browser/sessions");
        fs::create_dir_all(&sess_dir).unwrap();
        fs::write(
            sess_dir.join("operator-operator.json"),
            serde_json::to_string_pretty(&json!({
                "cookies": [
                    {"name": "li_at", "value": "secret-token", "domain": ".linkedin.com"},
                    {"name": "auth", "value": "secret-x", "domain": ".x.com"}
                ],
                "origins": [
                    {"origin": "https://www.linkedin.com", "localStorage": [{"name": "k", "value": "v"}]},
                    {"origin": "https://x.com", "localStorage": []}
                ]
            }))
            .unwrap(),
        )
        .unwrap();
        fs::create_dir_all(op.join("downloads")).unwrap();
        fs::write(op.join("downloads/report.pdf"), "pdf-bytes").unwrap();
        fs::create_dir_all(op.join("Library/Cache")).unwrap();
        fs::write(op.join("Library/Cache/blob"), "cache-bytes").unwrap();

        let agent_sess = sessions_root_dir(root).join("agent-worker-old/abc123");
        fs::create_dir_all(&agent_sess).unwrap();
        fs::write(agent_sess.join("config.json"), "{}").unwrap();

        // Installed custom-firefox & driver must NEVER be deleted by clear.
        let custom_ff = runtime_root_dir(root).join("custom-firefox");
        fs::create_dir_all(&custom_ff).unwrap();
        fs::write(custom_ff.join("firefox"), "bin").unwrap();
    }

    #[test]
    fn snapshot_hides_cookie_values_and_counts_domains() {
        let dir = std::env::temp_dir().join(format!("md-browser-mgr-{}", uuid::Uuid::new_v4()));
        seed_browser_runtime(&dir);
        let cfg = HarnessConfig::default();
        let snap = collect_browser_manage_snapshot(&dir, &cfg);
        let text = snap.to_string();
        assert!(!text.contains("secret-token"), "must never leak cookie values");
        assert!(!text.contains("secret-x"), "must never leak cookie values");
        assert_eq!(snap["persistentSession"], true);
        assert_eq!(snap["stats"]["cookies"], 2);
        assert_eq!(snap["stats"]["origins"], 2);
        assert_eq!(snap["stats"]["downloadFiles"], 1);
        assert_eq!(snap["stats"]["agentSessionFolders"], 1);
        fs::remove_dir_all(&dir).ok();
    }

    #[test]
    fn granular_clear_scopes_and_all_preserve_binaries() {
        let dir = std::env::temp_dir().join(format!("md-browser-clr-{}", uuid::Uuid::new_v4()));
        seed_browser_runtime(&dir);
        let cfg = HarnessConfig::default();

        // Sign out only linkedin.com -> x.com stays!
        perform_browser_clear(&dir, "domain", Some("linkedin.com")).unwrap();
        let after_domain = collect_browser_manage_snapshot(&dir, &cfg);
        assert_eq!(after_domain["stats"]["cookies"], 1);
        assert_eq!(after_domain["stats"]["origins"], 1);
        assert_eq!(after_domain["domains"][0]["domain"], "x.com");

        // Clear downloads only
        perform_browser_clear(&dir, "downloads", None).unwrap();
        let after_dl = collect_browser_manage_snapshot(&dir, &cfg);
        assert_eq!(after_dl["stats"]["downloadFiles"], 0);
        assert_eq!(after_dl["stats"]["cookies"], 1);

        // Clear all -> everything cleared, custom-firefox untouched
        perform_browser_clear(&dir, "all", None).unwrap();
        let after_all = collect_browser_manage_snapshot(&dir, &cfg);
        assert_eq!(after_all["stats"]["cookies"], 0);
        assert_eq!(after_all["stats"]["origins"], 0);
        assert_eq!(after_all["stats"]["cacheBytes"], 0);
        assert_eq!(after_all["stats"]["agentSessionFolders"], 0);
        assert!(runtime_root_dir(&dir).join("custom-firefox/firefox").is_file());

        fs::remove_dir_all(&dir).ok();
    }

    #[test]
    fn cookie_import_supports_extension_json_state_json_and_raw_header() {
        let dir = std::env::temp_dir().join(format!("md-browser-imp-{}", uuid::Uuid::new_v4()));
        // 1. Cookie-Editor array JSON (including Firefox BiDi SameSite=None+secure=false & __Host- invariants)
        let ext_json = r#"[{"name":"li_at","value":"tok1","domain":".linkedin.com","path":"/","expirationDate":1900000000,"httpOnly":true,"secure":true,"sameSite":"no_restriction"},{"name":"SID","value":"g1","domain":".google.com","path":"/","secure":false,"sameSite":"no_restriction"},{"name":"__Host-GAPS","value":"g2","domain":".accounts.google.com","path":"/login","secure":false}]"#;
        let (c1, o1) = import_cookies_into_operator(&dir, ext_json, None).unwrap();
        assert_eq!((c1, o1), (3, 0));
        let saved: Value = serde_json::from_str(&fs::read_to_string(operator_session_dir(&dir).join(".agent-browser/sessions/operator-operator.json")).unwrap()).unwrap();
        let sid = saved["cookies"].as_array().unwrap().iter().find(|c| c["name"] == "SID").unwrap();
        assert_eq!(sid["sameSite"], "Lax", "SameSite=None without Secure must downgrade to Lax for Firefox BiDi");
        let gaps = saved["cookies"].as_array().unwrap().iter().find(|c| c["name"] == "__Host-GAPS").unwrap();
        assert_eq!((gaps["domain"].as_str(), gaps["path"].as_str(), gaps["secure"].as_bool()), (Some("accounts.google.com"), Some("/"), Some(true)));

        // 2. Raw Cookie header with fallback domain
        let (c2, o2) = import_cookies_into_operator(&dir, "Cookie: auth_token=abc; ct0=xyz", Some("x.com")).unwrap();
        assert_eq!((c2, o2), (2, 0));

        // 3. Playwright/agent-browser state JSON merges without wiping existing domains
        let state_json = r#"{"cookies":[{"name":"li_at","value":"tok2","domain":".linkedin.com","path":"/"}],"origins":[{"origin":"https://www.linkedin.com","localStorage":[]}]}"#;
        let (c3, o3) = import_cookies_into_operator(&dir, state_json, None).unwrap();
        assert_eq!((c3, o3), (1, 1));

        let snap = collect_browser_manage_snapshot(&dir, &HarnessConfig::default());
        assert_eq!(snap["stats"]["cookies"], 5); // li_at deduplicated + SID + __Host-GAPS + auth_token + ct0
        assert_eq!(snap["stats"]["origins"], 1);
        assert!(!snap.to_string().contains("tok2"));
        fs::remove_dir_all(&dir).ok();
    }
}
