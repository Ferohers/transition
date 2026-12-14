//! Operator-facing Agent Browser persistence configuration, inspection, and privacy cleanup.
//!
//! Extracted from `routes_browser.rs` to keep both modules small and focused.

use crate::routes_browser::{
    browser_status_snapshot, close_all, close_operator_session, open_operator_url,
    operator_session_dir, runtime_root_dir, session_is_running, sessions_root_dir,
};
use crate::state::AppState;
use axum::{
    Extension, Json, Router,
    extract::State,
    routing::{get, post},
};
use md_core::config::HarnessConfig;
use serde::Deserialize;
use serde_json::{Value, json};
use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};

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

    json!({
        "ok": true,
        "status": status,
        "persistentSession": is_persistent_shared(cfg),
        "stateExpireDays": state_expire_days(cfg),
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

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct OpenManageReq {
    #[serde(default)]
    url: Option<String>,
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

async fn manage_open(
    State(state): State<AppState>,
    Extension(operation): Extension<crate::routes_browser::BrowserOperation>,
    Json(req): Json<OpenManageReq>,
) -> Json<Value> {
    let _guard = operation.lock().await;
    let target_url = req
        .url
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty());
    if let Some(u) = target_url
        && !u.starts_with("https://")
        && !u.starts_with("http://")
    {
        return Json(json!({ "ok": false, "error": "Enter a full https:// or http:// URL." }));
    }
    match open_operator_url(&state, target_url).await {
        Ok(()) => {
            let cfg = state.config.lock().read();
            let mut snap = collect_browser_manage_snapshot(&state.data_dir, &cfg);
            snap["message"] = json!("Browser opened. Sign in, then click Save & close browser.");
            Json(snap)
        }
        Err(err) => Json(json!({ "ok": false, "error": err.to_string() })),
    }
}

async fn manage_close(
    State(state): State<AppState>,
    Extension(operation): Extension<crate::routes_browser::BrowserOperation>,
) -> Json<Value> {
    let _guard = operation.lock().await;
    close_operator_session(&state.data_dir).await;
    let cfg = state.config.lock().read();
    let mut snap = collect_browser_manage_snapshot(&state.data_dir, &cfg);
    snap["message"] = json!("Browser closed and session state saved.");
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
        .route("/api/v1/browser/manage/close", post(manage_close))
        .route("/api/v1/browser/manage/clear", post(manage_clear))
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
}
