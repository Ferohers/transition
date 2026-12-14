//! HTTP file-sharing endpoints, streaming uploads, and password-gated download pages.

use crate::{security::ShareClientIp, state::AppState};
use axum::{
    Extension, Form, Json, Router,
    body::Body,
    extract::{Path, Query, State},
    http::{HeaderMap, HeaderValue, StatusCode, header},
    response::{Html, IntoResponse, Response},
    routing::{delete, get, post},
};
use md_integrations::file_share::{MAX_SHARE_BYTES, ShareAccessError, ShareCreateReq, SharedUpload};
use serde::Deserialize;
use serde_json::{Value, json};
use std::{net::IpAddr, time::Duration};

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct SharePasswordQuery {
    password: Option<String>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct ProjectShareReq {
    key: String,
    password: Option<String>,
}

#[derive(Deserialize)]
struct UploadName {
    name: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct ShareInspectReq {
    #[serde(default)]
    paths: Vec<String>,
}

fn generate_share_password() -> String {
    // Match the share-code format used by the attachment renderer.
    const ALPHABET: &[u8] = b"23456789ABCDEFGHJKMNPQRSTUVWXYZ";
    let mut bits = uuid::Uuid::new_v4().as_u128() & ((1 << 60) - 1);
    let mut password = String::with_capacity(12);
    for _ in 0..12 {
        password.push(ALPHABET[(bits % ALPHABET.len() as u128) as usize] as char);
        bits /= ALPHABET.len() as u128;
    }
    password
}

fn resolve_allowed_share_file(
    state: &AppState,
    root: &str,
    rel: &str,
) -> Option<std::path::PathBuf> {
    let path = md_core::repo_fs::safe_resolve(root, rel)?;
    let sym = std::fs::symlink_metadata(&path).ok()?;
    if sym.file_type().is_symlink() || !sym.is_file() {
        return None;
    }
    let path_str = path.to_string_lossy();
    let allowed = crate::routes_fs_git::allowed_share_roots(state)
        .into_iter()
        .any(|allowed_root| {
            md_core::repo_fs::safe_resolve(&allowed_root.to_string_lossy(), &path_str).as_ref()
                == Some(&path)
        });
    allowed.then_some(path)
}

async fn share_list(State(state): State<AppState>) -> Json<Value> {
    let list = state.file_share.lock().list_shares();
    Json(serde_json::to_value(list).unwrap_or(Value::Null))
}

async fn share_for_path(State(state): State<AppState>, Json(req): Json<ShareCreateReq>) -> Json<Value> {
    let share = resolve_allowed_share_file(&state, &req.root, &req.rel)
        .and_then(|path| state.file_share.lock().active_for_path(&path));
    Json(json!({ "ok": true, "share": share }))
}

async fn share_create(
    State(state): State<AppState>,
    Json(req): Json<ShareCreateReq>,
) -> Response {
    let Some(path) = resolve_allowed_share_file(&state, &req.root, &req.rel) else {
        return Json(json!({
            "ok": false,
            "error": "Choose a regular file inside a project folder."
        }))
        .into_response();
    };
    let Ok(meta) = std::fs::metadata(&path) else {
        return Json(json!({ "ok": false, "error": "Could not read file metadata." }))
            .into_response();
    };
    if meta.len() > MAX_SHARE_BYTES {
        return Json(json!({ "ok": false, "error": "file exceeds 100 MiB" })).into_response();
    }
    let file_name = path
        .file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .unwrap_or_else(|| "file".to_string());
    let custom_password = req
        .password
        .as_deref()
        .map(str::trim)
        .filter(|p| !p.is_empty())
        .map(ToOwned::to_owned);
    let mut shares = state.file_share.lock();
    if let Some(entry) = shares.active_for_path(&path) {
        return (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({ "ok": true, "share": entry, "alreadyShared": true })),
        ).into_response();
    }
    if let Some(password) = custom_password {
        let Some(parent) = path.parent() else {
            return Json(json!({ "ok": false, "error": "invalid file path" })).into_response();
        };
        let req = ShareCreateReq {
            root: parent.to_string_lossy().into_owned(),
            rel: file_name,
            password: Some(password.clone()),
        };
        return match shares.create_share(&req) {
            Ok(entry) => (
                [(header::CACHE_CONTROL, "no-store")],
                Json(json!({ "ok": true, "share": entry, "password": password })),
            )
                .into_response(),
            Err(error) => Json(json!({ "ok": false, "error": error })).into_response(),
        };
    }
    let password = generate_share_password();
    match shares.create_generated_share(path, file_name, meta.len(), &password)
    {
        Ok(entry) => (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({ "ok": true, "share": entry, "password": password })),
        )
            .into_response(),
        Err(error) => Json(json!({ "ok": false, "error": error })).into_response(),
    }
}

async fn share_project(
    State(state): State<AppState>,
    Json(req): Json<ProjectShareReq>,
) -> Response {
    let lookup = state.clone();
    let key = req.key.clone();
    let Ok(Some(project)) =
        tokio::task::spawn_blocking(move || crate::routes_fs_git::find_managed_project(&lookup, &key))
            .await
    else {
        return (
            StatusCode::NOT_FOUND,
            Json(json!({ "ok": false, "error": "Project is no longer in the list. Refresh and try again." })),
        )
            .into_response();
    };
    let path = std::env::temp_dir().join(format!("md-share-{}.zip", uuid::Uuid::new_v4()));
    let upload = SharedUpload(path.clone());
    let size = match crate::routes_fs_git::create_safe_project_zip(&project, &path).await {
        Ok(size) => size,
        Err(err) => {
            tracing::warn!(%err, project = %project.key, "project share zip failed");
            return (
                StatusCode::INTERNAL_SERVER_ERROR,
                Json(json!({ "ok": false, "error": "Could not prepare the project zip for sharing." })),
            )
                .into_response();
        }
    };
    if size > MAX_SHARE_BYTES {
        return (
            StatusCode::PAYLOAD_TOO_LARGE,
            Json(json!({ "ok": false, "error": "Project zip exceeds the 100 MB share limit." })),
        )
            .into_response();
    }
    let safe_name: String = project
        .name
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-') {
                c
            } else {
                '_'
            }
        })
        .collect();
    let zip_name = format!(
        "{}.zip",
        if safe_name.is_empty() {
            "project"
        } else {
            &safe_name
        }
    );
    let password = req
        .password
        .as_deref()
        .map(str::trim)
        .filter(|p| !p.is_empty())
        .map(ToOwned::to_owned)
        .unwrap_or_else(generate_share_password);
    match state
        .file_share
        .lock()
        .create_upload(upload, zip_name, size, &password)
    {
        Ok(share) => (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({ "ok": true, "share": share, "password": password })),
        )
            .into_response(),
        Err(error) => Json(json!({ "ok": false, "error": error })).into_response(),
    }
}

async fn share_upload(
    State(state): State<AppState>,
    Query(query): Query<UploadName>,
    headers: HeaderMap,
    body: Body,
) -> Response {
    use futures_util::StreamExt;
    use tokio::io::AsyncWriteExt;
    static UPLOADS: tokio::sync::Semaphore = tokio::sync::Semaphore::const_new(3);
    let Ok(_slot) = UPLOADS.try_acquire() else {
        return StatusCode::TOO_MANY_REQUESTS.into_response();
    };
    if headers
        .get(header::CONTENT_TYPE)
        .and_then(|h| h.to_str().ok())
        != Some("application/octet-stream")
    {
        return StatusCode::UNSUPPORTED_MEDIA_TYPE.into_response();
    }
    let name = query.name.trim();
    if name.is_empty()
        || name.len() > 255
        || name == "."
        || name == ".."
        || name
            .chars()
            .any(|ch| ch.is_control() || matches!(ch, '/' | '\\'))
    {
        return StatusCode::BAD_REQUEST.into_response();
    }
    let path = std::env::temp_dir().join(format!("md-share-{}", uuid::Uuid::new_v4()));
    let mut options = tokio::fs::OpenOptions::new();
    options.create_new(true).write(true);
    #[cfg(unix)]
    options.mode(0o600);
    let Ok(mut file) = options.open(&path).await else {
        return StatusCode::INTERNAL_SERVER_ERROR.into_response();
    };
    let upload = SharedUpload(path);
    let receive = async {
        let mut size = 0;
        let mut stream = body.into_data_stream();
        while let Some(chunk) = stream.next().await {
            let chunk = chunk.map_err(|_| StatusCode::BAD_REQUEST)?;
            size += chunk.len() as u64;
            if size > MAX_SHARE_BYTES {
                return Err(StatusCode::PAYLOAD_TOO_LARGE);
            }
            file.write_all(&chunk)
                .await
                .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        }
        file.flush()
            .await
            .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        Ok(size)
    };
    let size = match tokio::time::timeout(std::time::Duration::from_secs(180), receive).await {
        Ok(Ok(size)) => size,
        Ok(Err(status)) => return status.into_response(),
        Err(_) => return StatusCode::REQUEST_TIMEOUT.into_response(),
    };
    drop(file);
    let password = generate_share_password();
    match state
        .file_share
        .lock()
        .create_upload(upload, name.to_owned(), size, &password)
    {
        Ok(share) => (
            [(header::CACHE_CONTROL, "no-store")],
            Json(json!({"ok":true, "share":share, "password":password})),
        )
            .into_response(),
        Err(error) => Json(json!({"ok":false, "error":error})).into_response(),
    }
}

pub(crate) fn spawn_share_cleanup_until(
    state: AppState,
    mut shutdown: tokio::sync::watch::Receiver<bool>,
) {
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(std::time::Duration::from_secs(60));
        loop {
            tokio::select! {
                _ = interval.tick() => {}
                Ok(()) = shutdown.changed() => {
                    if *shutdown.borrow() {
                        break;
                    }
                }
            }
            if *shutdown.borrow() {
                break;
            }
            state.file_share.lock().prune_expired();
        }
    });
}

async fn share_stop(State(state): State<AppState>, Path(id): Path<String>) -> Json<Value> {
    let stopped = state.file_share.lock().stop_share(&id);
    Json(json!({ "ok": stopped }))
}

async fn share_stop_all(State(state): State<AppState>) -> Json<Value> {
    let stopped = state.file_share.lock().stop_all();
    Json(json!({ "ok": true, "stopped": stopped }))
}

async fn share_download(
    State(state): State<AppState>,
    Path(id): Path<String>,
    client: Option<Extension<ShareClientIp>>,
    headers: HeaderMap,
    Query(q): Query<SharePasswordQuery>,
) -> Response {
    let pass = headers
        .get("x-md-share-password")
        .and_then(|v| v.to_str().ok())
        .or(q.password.as_deref());
    let html = headers
        .get(header::ACCEPT)
        .and_then(|v| v.to_str().ok())
        .is_some_and(|v| v.contains("text/html"));
    download(&state, &id, pass, html, client.map(|Extension(client)| client.0)).await
}

async fn share_download_form(
    State(state): State<AppState>,
    Path(id): Path<String>,
    client: Option<Extension<ShareClientIp>>,
    Form(input): Form<SharePasswordQuery>,
) -> Response {
    download(&state, &id, input.password.as_deref(), true, client.map(|Extension(client)| client.0)).await
}

fn escape_html(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len());
    for ch in raw.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

fn format_share_bytes(bytes: u64) -> String {
    if bytes < 1024 {
        format!("{bytes} B")
    } else if bytes < 1024 * 1024 {
        format!("{:.1} KB", bytes as f64 / 1024.0)
    } else {
        format!("{:.2} MB", bytes as f64 / (1024.0 * 1024.0))
    }
}

fn format_share_remaining(expires_at: i64) -> String {
    let ms = (expires_at - chrono::Utc::now().timestamp_millis()).max(0);
    let mins = ms / 60_000;
    if mins < 60 {
        let m = mins.max(1);
        format!("{m}m left")
    } else {
        let hrs = (mins + 59) / 60;
        format!("{hrs}h left")
    }
}

const SHARE_PAGE_CSS: &str = r#"
:root {
  --cth-cream-50: #F5F4EF;
  --cth-cream-100: #FFFFFF;
  --cth-cream-200: #ECEAE3;
  --cth-paper-100: #FFFFFF;
  --cth-ink-900: #1A1916;
  --cth-ink-700: #44423C;
  --cth-ink-500: #6B685F;
  --cth-ink-300: #DEDBD2;
  --cth-accent: #FFC94F;
  --cth-accent-hover: #FFDC8A;
  --cth-accent-ink: #17150E;
  --cth-status-blocked: #C4408A;
  --cth-status-blocked-tint: #F7E8F0;
  --cth-focus-ring: rgba(255, 201, 79, 0.55);
  --cth-shadow-hard: 0 8px 24px rgba(20, 18, 10, 0.08);
  --cth-font-ui: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
  --cth-font-mono: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace;
}
@media (prefers-color-scheme: dark) {
  :root {
    --cth-cream-50: #131315;
    --cth-cream-100: #1B1B1E;
    --cth-cream-200: #232326;
    --cth-paper-100: #1B1B1E;
    --cth-ink-900: #ECEAE3;
    --cth-ink-700: #C9C6BE;
    --cth-ink-500: #8E8B83;
    --cth-ink-300: #2E2E32;
    --cth-accent: #FFD165;
    --cth-accent-hover: #FFE08F;
    --cth-accent-ink: #17150E;
    --cth-status-blocked: #E88CC4;
    --cth-status-blocked-tint: #3B2431;
    --cth-focus-ring: rgba(255, 209, 101, 0.5);
    --cth-shadow-hard: 0 8px 24px rgba(0, 0, 0, 0.45);
  }
}
* { box-sizing: border-box; }
html, body { height: 100%; margin: 0; }
body {
  display: flex;
  min-height: 100%;
  padding: 24px;
  background: var(--cth-cream-50);
  color: var(--cth-ink-900);
  font-family: var(--cth-font-ui);
  -webkit-font-smoothing: antialiased;
}
.card {
  width: min(460px, 100%);
  margin: auto;
  padding: 28px;
  background: var(--cth-cream-100);
  border: 1px solid var(--cth-ink-300);
  border-radius: 14px;
  box-shadow: var(--cth-shadow-hard);
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 600 11px/1 var(--cth-font-mono);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--cth-ink-500);
}
.badge {
  display: inline-grid;
  place-items: center;
  height: 22px;
  min-width: 30px;
  padding: 0 7px;
  border-radius: 6px;
  background: var(--cth-accent);
  color: var(--cth-accent-ink);
  font: 700 10px/1 var(--cth-font-mono);
  letter-spacing: 0.04em;
}
.badge-muted {
  background: var(--cth-cream-200);
  color: var(--cth-ink-700);
  border: 1px solid var(--cth-ink-300);
}
h1 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.lead {
  margin: 4px 0 0;
  font-size: 13px;
  line-height: 1.5;
  color: var(--cth-ink-500);
}
.file-tile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid var(--cth-ink-300);
  background: var(--cth-cream-50);
  min-width: 0;
}
.file-icon {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid var(--cth-ink-300);
  background: var(--cth-cream-200);
  color: var(--cth-ink-700);
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.file-meta { min-width: 0; flex: 1; display: flex; flex-direction: column; gap: 3px; }
.file-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.35;
  color: var(--cth-ink-900);
  overflow-wrap: anywhere;
}
.file-sub {
  font-family: var(--cth-font-mono);
  font-size: 11.5px;
  line-height: 1.35;
  color: var(--cth-ink-500);
}
.alert {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--cth-status-blocked);
  background: var(--cth-status-blocked-tint);
  color: var(--cth-status-blocked);
  font-size: 12px;
  line-height: 1.45;
  margin: 0;
}
form { display: flex; flex-direction: column; gap: 12px; margin: 0; }
.field { display: flex; flex-direction: column; gap: 6px; }
.field-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3px;
  line-height: 16px;
  text-transform: uppercase;
  color: var(--cth-ink-500);
}
input[type="password"] {
  width: 100%;
  height: 36px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--cth-ink-300);
  background: var(--cth-paper-100);
  color: var(--cth-ink-900);
  font-family: var(--cth-font-mono);
  font-size: 13px;
  letter-spacing: 0.06em;
  outline: none;
}
input[type="password"]:focus {
  outline: 2px solid var(--cth-focus-ring);
  outline-offset: 2px;
}
.actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 2px; }
button[type="submit"] {
  height: 36px;
  padding: 0 16px;
  border-radius: 8px;
  border: 1px solid var(--cth-accent);
  background: var(--cth-accent);
  color: var(--cth-accent-ink);
  font-family: var(--cth-font-ui);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
button[type="submit"]:hover { background: var(--cth-accent-hover); }
button[type="submit"]:focus-visible {
  outline: 2px solid var(--cth-focus-ring);
  outline-offset: 2px;
}
"#;

async fn download(state: &AppState, id: &str, password: Option<&str>, html: bool, client: Option<IpAddr>) -> Response {
    let (share, meta_preview) = {
        let mut reg = state.file_share.lock();
        let share = reg.authorize(id, password, client);
        let preview = (html && share.is_err()).then(|| reg.get_share(id)).flatten()
            .map(|entry| (entry.file_name.clone(), entry.bytes, entry.expires_at));
        (share, preview)
    };
    let share = match share {
        Ok(share) => share,
        Err(access @ (ShareAccessError::Unauthorized | ShareAccessError::RetryAfter(_))) if html => {
            let attempted = password.is_some();
            let (status, error) = match access {
                ShareAccessError::RetryAfter(_) => (StatusCode::TOO_MANY_REQUESTS,
                    "<p class=\"alert\" role=\"alert\">Too many password attempts. Wait a moment and try again.</p>"),
                _ if attempted => (StatusCode::UNAUTHORIZED,
                    "<p class=\"alert\" role=\"alert\">Incorrect share password. Check the code and try again.</p>"),
                _ => (StatusCode::OK, ""),
            };
            let (name_html, sub_html) = match meta_preview {
                Some((name, bytes, expires_at)) => (
                    escape_html(&name),
                    format!(
                        "{} &middot; {}",
                        format_share_bytes(bytes),
                        format_share_remaining(expires_at)
                    ),
                ),
                None => ("Shared file".to_string(), "Protected download".to_string()),
            };
            let page = format!(
                r#"<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{name_html} &middot; Shared file</title>
<style>{SHARE_PAGE_CSS}</style></head>
<body><main class="card">
<div class="kicker"><span class="badge" aria-hidden="true">AD</span><span>SHARED FILE</span></div>
<div><h1>Download shared file</h1><p class="lead">Enter the share password provided by the sender to download this file.</p></div>
<div class="file-tile">
  <div class="file-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg></div>
  <div class="file-meta"><div class="file-name">{name_html}</div><div class="file-sub">{sub_html}</div></div>
</div>
{error}
<form method="post">
  <label class="field"><span class="field-label">Share password</span>
  <input name="password" type="password" autocomplete="off" spellcheck="false" required maxlength="256" autofocus placeholder="XXXX-XXXX-XXXX"></label>
  <div class="actions"><button type="submit"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>Download</button></div>
</form>
</main></body></html>"#
            );
            let response = share_page(status, page);
            return match access {
                ShareAccessError::RetryAfter(wait) => with_retry_after(response, wait),
                _ => response,
            };
        }
        Err(ShareAccessError::Unauthorized) => return StatusCode::UNAUTHORIZED.into_response(),
        Err(ShareAccessError::RetryAfter(wait)) => {
            return with_retry_after(StatusCode::TOO_MANY_REQUESTS.into_response(), wait);
        }
        Err(_) if html => {
            let page = format!(
                r#"<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Shared file unavailable</title>
<style>{SHARE_PAGE_CSS}</style></head>
<body><main class="card">
<div class="kicker"><span class="badge badge-muted" aria-hidden="true">AD</span><span>SHARED FILE</span></div>
<div><h1>Shared file unavailable</h1><p class="lead">This link may have expired, been revoked by the owner, or cleared when the server restarted.</p></div>
</main></body></html>"#
            );
            return share_page(StatusCode::NOT_FOUND, page);
        }
        Err(_) => return StatusCode::NOT_FOUND.into_response(),
    };
    if !share.is_upload() {
        let allowed_roots = crate::routes_fs_git::allowed_share_roots(state);
        let share_str = share.abs_path.to_string_lossy();
        let allowed = allowed_roots.iter().any(|root| {
            md_core::repo_fs::safe_resolve(&root.to_string_lossy(), &share_str).as_ref()
                == Some(&share.abs_path)
        });
        if !allowed {
            return StatusCode::NOT_FOUND.into_response();
        }
    }
    let Ok(file) = md_core::repo_fs::open_nofollow_read(&share.abs_path) else {
        return StatusCode::NOT_FOUND.into_response();
    };
    let Ok(meta) = file.metadata() else {
        return StatusCode::NOT_FOUND.into_response();
    };
    if meta.len() > MAX_SHARE_BYTES {
        return StatusCode::PAYLOAD_TOO_LARGE.into_response();
    }
    let escaped = url::form_urlencoded::byte_serialize(share.file_name.as_bytes())
        .collect::<String>()
        .replace('+', "%20");
    let disposition = HeaderValue::from_str(&format!("attachment; filename*=UTF-8''{escaped}"))
        .unwrap_or_else(|_| HeaderValue::from_static("attachment"));
    let mut resp = Response::new(Body::from_stream(tokio_util::io::ReaderStream::new(
        tokio::fs::File::from_std(file),
    )));
    let headers = resp.headers_mut();
    headers.insert(header::CONTENT_DISPOSITION, disposition);
    headers.insert(
        header::CONTENT_TYPE,
        HeaderValue::from_static("application/octet-stream"),
    );
    headers.insert(
        header::X_CONTENT_TYPE_OPTIONS,
        HeaderValue::from_static("nosniff"),
    );
    headers.insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
    resp
}

fn with_retry_after(mut response: Response, wait: Duration) -> Response {
    let seconds = wait.as_millis().div_ceil(1000).max(1);
    if let Ok(value) = HeaderValue::from_str(&seconds.to_string()) {
        response.headers_mut().insert(header::RETRY_AFTER, value);
    }
    response
}

fn share_page(status: StatusCode, page: String) -> Response {
    (
        status,
        [
            (header::CACHE_CONTROL, "no-store"),
            (header::CONTENT_SECURITY_POLICY, "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'"),
            (header::REFERRER_POLICY, "no-referrer"),
        ],
        Html(page),
    )
    .into_response()
}

async fn share_inspect(Json(req): Json<ShareInspectReq>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let out: Vec<Value> = req
            .paths
            .into_iter()
            .map(|p| {
                let expanded = md_core::config::expand_tilde(&p);
                match std::fs::metadata(&expanded) {
                    Ok(meta) => {
                        let name = expanded
                            .file_name()
                            .and_then(|n| n.to_str())
                            .unwrap_or("item")
                            .to_string();
                        let kind = if meta.is_dir() { "dir" } else { "file" };
                        json!({
                            "path": p,
                            "ok": true,
                            "name": name,
                            "kind": kind,
                            "size": meta.len(),
                        })
                    }
                    Err(e) => json!({
                        "path": p,
                        "ok": false,
                        "error": e.to_string(),
                    }),
                }
            })
            .collect();
        Json(Value::Array(out))
    })
    .await
}

async fn share_status(State(state): State<AppState>) -> Json<Value> {
    let list = state.file_share.lock().list_shares();
    let out: Vec<Value> = list
        .into_iter()
        .map(|e| {
            let mut val = serde_json::to_value(&e).unwrap_or(Value::Null);
            if let Some(obj) = val.as_object_mut() {
                obj.insert("url".to_string(), json!(format!("/share/{}", e.id)));
            }
            val
        })
        .collect();
    Json(Value::Array(out))
}

pub(crate) fn share_router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/share", get(share_list).post(share_create))
        .route("/api/v1/share/for-path", post(share_for_path))
        .route("/api/v1/share/project", post(share_project))
        .route("/api/v1/share/upload", post(share_upload))
        .route("/api/v1/share/inspect", post(share_inspect))
        .route("/api/v1/share/status", post(share_status).get(share_status))
        .route("/api/v1/share/stop-all", post(share_stop_all))
        .route("/api/v1/share/{id}", delete(share_stop))
        .route("/share/{id}", get(share_download).post(share_download_form)
            .layer(axum::middleware::from_fn(crate::no_store_response)))
}
