//! Browser workbench for self-contained code themes built by the installed Codex CLI.

use crate::state::AppState;
use parking_lot::Mutex;
use axum::{
    Extension, Json, Router,
    extract::{DefaultBodyLimit, Path, State},
    http::{StatusCode, header},
    response::{IntoResponse, Response},
    routing::{delete, get, post},
};
use base64::Engine as _;
use serde::Deserialize;
use serde_json::{Value, json};
use std::{
    path::PathBuf,
    process::Stdio,
    sync::Arc,
    time::Duration,
};
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::process::Command;
use uuid::Uuid;

const HTML_LIMIT: u64 = 512 * 1024;
const THEME_ZIP_LIMIT: usize = 600 * 1024;
const THEME_METADATA_LIMIT: u64 = 4096;
const BODY_LIMIT: usize = 112 * 1024 * 1024;
const THEME_CSP: &str = "sandbox; default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none'";

type Workbench = Arc<Mutex<Option<Draft>>>;

#[derive(Deserialize)]
struct Attachment {
    name: String,
    base64: String,
}

#[derive(Deserialize)]
struct WorkbenchInput {
    words: String,
    #[serde(default)]
    attachments: Vec<Attachment>,
}

#[derive(Deserialize)]
struct StartRequest {
    kind: String,
    provider: String,
    model: Option<String>,
    effort: Option<String>,
    #[serde(flatten)]
    input: WorkbenchInput,
}

#[derive(Deserialize)]
struct SaveRequest {
    name: Option<String>,
}

#[derive(Deserialize)]
struct Theme {
    name: String,
    html: String,
}

#[derive(Deserialize)]
struct ThemeImport {
    base64: String,
}

struct Draft {
    id: String,
    epoch: u64,
    revision: u64,
    model: Option<String>,
    effort: Option<String>,
    run: &'static str,
    theme: Option<Theme>,
    lines: Vec<Value>,
    saved_id: Option<String>,
    saved_name: Option<String>,
    task: Option<tokio::task::AbortHandle>,
}

impl Draft {
    fn snapshot(&self) -> Value {
        json!({
            "jobId": self.id, "kind": "code", "provider": "codex",
            "model": self.model, "effort": self.effort, "run": self.run,
            "saveable": self.theme.is_some() && self.task.is_none(),
            "code": { "ok": self.theme.is_some() },
            "savedId": self.saved_id,
            "latestLine": self.lines.last().filter(|line| line["from"] == "agent"),
            "tokens": { "input": 0, "output": 0, "cacheRead": 0 },
        })
    }

    fn line(&mut self, from: &str, text: &str) -> Value {
        let entry = json!({
            "jobId": self.id, "n": self.lines.len(), "from": from,
            "text": text, "at": chrono::Utc::now().timestamp_millis(),
        });
        self.lines.push(entry.clone());
        entry
    }
}

impl Drop for Draft {
    fn drop(&mut self) {
        if let Some(task) = self.task.take() {
            task.abort();
        }
    }
}

fn failure(reason: impl Into<String>) -> Json<Value> {
    Json(json!({ "ok": false, "reason": reason.into() }))
}

fn current<'a>(slot: &'a mut Option<Draft>, state: &AppState) -> Option<&'a mut Draft> {
    if slot
        .as_ref()
        .is_some_and(|job| job.epoch != state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst))
    {
        *slot = None;
    }
    slot.as_mut()
}

fn validate_input(input: &WorkbenchInput) -> Result<(), &'static str> {
    let words = input.words.trim();
    if words.is_empty() || words.chars().count() > 4000 {
        return Err("Enter a description of up to 4,000 characters.");
    }
    if input.attachments.len() > 8
        || input.attachments.iter().any(|file| {
            file.base64.len() > (10 * 1024 * 1024usize).div_ceil(3) * 4
                || image_extension(&file.name).is_none()
        })
    {
        return Err("Attach up to eight PNG, JPEG, or WebP images of 10 MB or less.");
    }
    Ok(())
}

fn image_extension(name: &str) -> Option<&'static str> {
    match name.rsplit_once('.')?.1.to_ascii_lowercase().as_str() {
        "png" => Some("png"),
        "jpg" | "jpeg" => Some("jpg"),
        "webp" => Some("webp"),
        _ => None,
    }
}

fn codex_arguments(model: Option<&str>, effort: Option<&str>) -> Vec<String> {
    let mut args = [
        "exec",
        "--skip-git-repo-check",
        "--ignore-user-config",
        "--ignore-rules",
        "--ephemeral",
        "--sandbox",
        "read-only",
        "--color",
        "never",
    ]
    .into_iter()
    .map(str::to_string)
    .collect::<Vec<_>>();
    if let Some(model) = model {
        args.extend(["--model".to_string(), model.to_string()]);
    }
    if let Some(effort) = effort {
        args.extend([
            "-c".to_string(),
            format!("model_reasoning_effort=\"{effort}\""),
        ]);
    }
    args
}

async fn generate(
    codex: PathBuf,
    model: Option<String>,
    effort: Option<String>,
    old_html: Option<String>,
    input: WorkbenchInput,
) -> anyhow::Result<Theme> {
    let stage = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "theme-build")?;
    let schema = stage.0.join("response.schema.json");
    let reply = stage.0.join("response.json");
    tokio::fs::write(
        &schema,
        serde_json::to_vec(&json!({
            "type": "object", "required": ["name", "html"], "additionalProperties": false,
            "properties": { "name": {"type": "string"}, "html": {"type": "string"} },
        }))?,
    )
    .await?;
    let mut cmd = Command::new(codex);
    cmd.current_dir(&stage.0)
        .args(codex_arguments(model.as_deref(), effort.as_deref()))
        .arg("--output-schema")
        .arg(&schema)
        .arg("--output-last-message")
        .arg(&reply)
        .stdin(Stdio::piped())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .kill_on_drop(true);
    for (index, image) in input.attachments.iter().enumerate() {
        let ext =
            image_extension(&image.name).ok_or_else(|| anyhow::anyhow!("unsupported image"))?;
        let data = base64::engine::general_purpose::STANDARD.decode(&image.base64)?;
        anyhow::ensure!(data.len() <= 10 * 1024 * 1024, "image too large");
        let path = stage.0.join(format!("reference-{index}.{ext}"));
        tokio::fs::write(&path, data).await?;
        cmd.arg("--image").arg(path);
    }
    let mut child = cmd.arg("-").spawn()?;
    let mut stdin = child
        .stdin
        .take()
        .ok_or_else(|| anyhow::anyhow!("Codex stdin unavailable"))?;
    let prompt = format!(
        "Design an original office theme for Munder Difflin. Return a short name and one complete,          responsive HTML document. Draw the scene with HTML, inline CSS and inline SVG. Use no          JavaScript, external resources, links, forms, or copied proprietary art. CSS animation          should respect prefers-reduced-motion. The result will be a decorative backdrop.          Output only the structured response. Do not use tools or read or write files.\n\n         User description or requested revision:\n{}\n\nCurrent draft HTML, if any:\n{}",
        input.words.trim(),
        old_html.as_deref().unwrap_or(""),
    );
    stdin.write_all(prompt.as_bytes()).await?;
    drop(stdin);
    let status = tokio::time::timeout(std::time::Duration::from_secs(180), child.wait())
        .await
        .map_err(|_| anyhow::anyhow!("Theme generator timed out after 180s"))??;
    anyhow::ensure!(status.success(), "Codex exited before returning a theme");
    let mut encoded = Vec::new();
    tokio::fs::File::open(reply)
        .await?
        .take(HTML_LIMIT * 2 + 1)
        .read_to_end(&mut encoded)
        .await?;
    let mut theme: Theme = serde_json::from_slice(&encoded)?;
    theme.name = theme.name.trim().chars().take(60).collect();
    anyhow::ensure!(
        !theme.name.is_empty()
            && theme.html.len() as u64 <= HTML_LIMIT
            && theme.html.to_ascii_lowercase().contains("<html"),
        "invalid theme document"
    );
    Ok(theme)
}

fn launch(
    state: &AppState,
    workbench: &Workbench,
    job: &mut Draft,
    codex: PathBuf,
    input: WorkbenchInput,
) {
    job.revision += 1;
    let revision = job.revision;
    job.run = "starting";
    job.line("me", input.words.trim());
    let state = state.clone();
    let workbench = workbench.clone();
    let (id, model, effort, old_html) = (
        job.id.clone(),
        job.model.clone(),
        job.effort.clone(),
        job.theme.as_ref().map(|theme| theme.html.clone()),
    );
    job.task = Some(tokio::spawn(async move {
        let result = tokio::time::timeout(Duration::from_secs(300),
            generate(codex, model, effort, old_html, input)).await;
        let mut slot = workbench.lock();
        let Some(job) = current(&mut slot, &state).filter(|job| {
            job.id == id && job.revision == revision && job.run == "starting"
        })
        else { return };
        job.task = None;
        let line = match result {
            Ok(Ok(theme)) => {
                job.theme = Some(theme);
                job.run = "idle";
                job.line("agent", "The theme is ready to preview.")
            }
            _ => {
                job.run = "ended";
                job.line("agent", "Codex did not return a theme. Check that the CLI is signed in and the selected model is available, then retry.")
            }
        };
        state.emit("themeWorkbench:changed", job.snapshot());
        state.emit("themeWorkbench:reply", line);
    }).abort_handle());
}

async fn start(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Json(req): Json<StartRequest>,
) -> Json<Value> {
    if req.kind != "code" || req.provider != "codex" {
        return failure(
            "This web workbench currently builds code themes with Codex. Choose Codex and Code to continue.",
        );
    }
    if req.model.as_ref().is_some_and(|model| {
        model.is_empty()
            || model.len() > 128
            || model.starts_with('-')
            || !model
                .bytes()
                .all(|byte| byte.is_ascii_alphanumeric() || matches!(byte, b'.' | b'-' | b'_'))
    }) || req.effort.as_ref().is_some_and(|effort| {
        effort.is_empty()
            || effort.len() > 20
            || !effort
                .bytes()
                .all(|byte| byte.is_ascii_lowercase() || byte == b'_')
    }) {
        return failure("Choose a model and reasoning effort from the Codex catalog.");
    }
    if let Err(reason) = validate_input(&req.input) {
        return failure(reason);
    }
    let Some(codex) = md_pty::manager::resolve_command("codex") else {
        return failure("Install the Codex CLI to build a code theme.");
    };
    let mut slot = workbench.lock();
    if current(&mut slot, &state).is_some_and(|job| job.task.is_some()) {
        return failure("A theme is already being built.");
    }
    let mut job = Draft {
        id: Uuid::new_v4().simple().to_string(),
        epoch: state.reset_epoch.load(std::sync::atomic::Ordering::SeqCst),
        revision: 0,
        model: req.model,
        effort: req.effort,
        run: "idle",
        theme: None,
        lines: Vec::new(),
        saved_id: None,
        saved_name: None,
        task: None,
    };
    launch(&state, &workbench, &mut job, codex, req.input);
    let snapshot = job.snapshot();
    *slot = Some(job);
    Json(json!({"ok": true, "state": snapshot}))
}

async fn workbench_state(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
) -> Json<Value> {
    Json(
        current(&mut workbench.lock(), &state)
            .map(|job| job.snapshot())
            .unwrap_or(Value::Null),
    )
}

async fn lines(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
) -> Json<Value> {
    Json(
        current(&mut workbench.lock(), &state)
            .filter(|job| job.id == id)
            .map(|job| json!(job.lines))
            .unwrap_or_else(|| json!([])),
    )
}

async fn followup(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
    Json(input): Json<WorkbenchInput>,
) -> Json<Value> {
    if let Err(reason) = validate_input(&input) {
        return failure(reason);
    }
    let Some(codex) = md_pty::manager::resolve_command("codex") else {
        return failure("Install the Codex CLI to continue building.");
    };
    let mut slot = workbench.lock();
    let Some(job) = current(&mut slot, &state).filter(|job| job.id == id) else {
        return failure("This theme draft is no longer open.");
    };
    if job.task.is_some() {
        return failure("Wait for the current draft to finish or stop it first.");
    }
    launch(&state, &workbench, job, codex, input);
    let snapshot = job.snapshot();
    state.emit("themeWorkbench:changed", snapshot.clone());
    Json(json!({"ok": true, "state": snapshot}))
}

async fn stop(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
) -> Json<Value> {
    let mut slot = workbench.lock();
    let Some(job) = current(&mut slot, &state).filter(|job| job.id == id) else {
        return failure("This theme draft is no longer open.");
    };
    if let Some(task) = job.task.take() {
        task.abort();
    }
    job.run = "stopped";
    let snapshot = job.snapshot();
    state.emit("themeWorkbench:changed", snapshot.clone());
    Json(json!({"ok": true, "state": snapshot}))
}

async fn close(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
) -> Json<Value> {
    let mut slot = workbench.lock();
    if current(&mut slot, &state).is_some_and(|job| job.id == id) {
        *slot = None;
    }
    Json(json!({"ok": true}))
}

fn preview_html(html: Option<String>) -> Response {
    match html {
        Some(html) => (
            [
                (header::CONTENT_TYPE, "text/html; charset=utf-8"),
                (header::CONTENT_SECURITY_POLICY, THEME_CSP),
                (header::CACHE_CONTROL, "no-store"),
            ],
            html,
        )
            .into_response(),
        None => StatusCode::NOT_FOUND.into_response(),
    }
}

async fn preview(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
) -> Response {
    preview_html(
        current(&mut workbench.lock(), &state)
            .filter(|job| job.id == id)
            .and_then(|job| job.theme.as_ref().map(|theme| theme.html.clone())),
    )
}

async fn save(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
    Json(req): Json<SaveRequest>,
) -> Json<Value> {
    let mut slot = workbench.lock();
    let Some(job) = current(&mut slot, &state).filter(|job| job.id == id && job.task.is_none())
    else {
        return failure("Wait for the theme to finish before saving.");
    };
    let Some(theme) = &job.theme else {
        return failure("The theme has no preview to save.");
    };
    let name = req
        .name
        .as_deref()
        .or(job.saved_name.as_deref())
        .unwrap_or(&theme.name)
        .trim();
    if name.is_empty() || name.chars().count() > 60 {
        return failure("Enter a theme name of up to 60 characters.");
    }
    let name = name.to_string();
    let saved = job
        .saved_id
        .clone()
        .unwrap_or_else(|| Uuid::new_v4().simple().to_string());
    let metadata = json!({ "id": saved, "name": name });
    if let Err(err) = write_saved_theme(&state, &saved, &metadata, &theme.html) {
        tracing::warn!(%err, "could not save browser code theme");
        return failure("Could not save the theme.");
    }
    job.saved_id = Some(saved.clone());
    job.saved_name = Some(name);
    Json(json!({"ok": true, "id": format!("code:{saved}"), "state": job.snapshot()}))
}

fn write_saved_theme(
    state: &AppState,
    id: &str,
    metadata: &Value,
    html: &str,
) -> std::io::Result<()> {
    let dir = state.data_dir.join("code-themes");
    crate::hive_bootstrap::atomic_write_string(&dir.join(format!("{id}.html")), html)?;
    crate::hive_bootstrap::atomic_write_string(
        &dir.join(format!("{id}.json")),
        &metadata.to_string(),
    )
}

fn saved_code_id(id: &str) -> bool {
    Uuid::parse_str(id).is_ok() && id.len() == 32
}

async fn saved_preview(State(state): State<AppState>, Path(id): Path<String>) -> Response {
    if !saved_code_id(&id) {
        return StatusCode::NOT_FOUND.into_response();
    }
    let dir = state.data_dir.join("code-themes");
    if !tokio::fs::try_exists(dir.join(format!("{id}.json")))
        .await
        .unwrap_or(false)
    {
        return StatusCode::NOT_FOUND.into_response();
    }
    preview_html(
        tokio::fs::read_to_string(dir.join(format!("{id}.html")))
            .await
            .ok(),
    )
}

// List and read the exact members we support. The archive never extracts paths.
async fn unzip_theme_output(args: &[&str], limit: u64) -> std::io::Result<String> {
    let mut child = Command::new("unzip")
        .args(args)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::null())
        .kill_on_drop(true)
        .spawn()?;
    let stdout = child.stdout.take().expect("piped unzip stdout");
    let mut output = Vec::new();
    stdout.take(limit + 1).read_to_end(&mut output).await?;
    if output.len() as u64 > limit || !child.wait().await?.success() {
        return Err(std::io::Error::other(
            "invalid or oversized theme ZIP member",
        ));
    }
    String::from_utf8(output).map_err(std::io::Error::other)
}

async fn import_theme(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Json(req): Json<ThemeImport>,
) -> Json<Value> {
    let fail = |why| Json(json!({ "ok": false, "why": why }));
    let Ok(bytes) = base64::engine::general_purpose::STANDARD.decode(req.base64) else {
        return fail("not-zip");
    };
    if !bytes.starts_with(b"PK\x03\x04") {
        return fail("not-zip");
    }
    if bytes.len() > THEME_ZIP_LIMIT {
        return fail("big");
    }
    let Ok(stage) = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "theme-import")
    else {
        return fail("broken");
    };
    let zip = stage.0.join("theme.zip");
    if tokio::fs::write(&zip, bytes).await.is_err() {
        return fail("broken");
    }
    let Some(zip) = zip.to_str() else {
        return fail("broken");
    };
    let parsed = tokio::time::timeout(Duration::from_secs(10), async {
        let listing = unzip_theme_output(&["-Z", "-1", zip], THEME_METADATA_LIMIT)
            .await
            .map_err(|_| "broken")?;
        let mut members: Vec<_> = listing.lines().collect();
        members.sort_unstable();
        if members != ["index.html", "theme.json"] {
            return Err("unsupported-web-bundle");
        }
        let metadata = unzip_theme_output(&["-p", zip, "theme.json"], THEME_METADATA_LIMIT)
            .await
            .map_err(|_| "no-manifest")?;
        let metadata: Value = serde_json::from_str(&metadata).map_err(|_| "no-manifest")?;
        if metadata["kind"] != "code" {
            return Err("not-code");
        }
        let name = metadata["name"]
            .as_str()
            .map(str::trim)
            .filter(|name| !name.is_empty() && name.chars().count() <= 60)
            .ok_or("no-manifest")?;
        let html = unzip_theme_output(&["-p", zip, "index.html"], HTML_LIMIT)
            .await
            .map_err(|_| "broken")?;
        if !html.to_ascii_lowercase().contains("<html") {
            return Err("no-index");
        }
        Ok(Theme {
            name: name.to_string(),
            html,
        })
    })
    .await;
    let theme = match parsed {
        Ok(Ok(theme)) => theme,
        Ok(Err(why)) => return fail(why),
        Err(_) => return fail("broken"),
    };
    let id = Uuid::new_v4().simple().to_string();
    let metadata = json!({ "id": id, "name": theme.name, "fromFile": true });
    let _slot = workbench.lock();
    if let Err(err) = write_saved_theme(&state, &id, &metadata, &theme.html) {
        tracing::warn!(%err, "could not import browser theme");
        let _ = std::fs::remove_file(
            state
                .data_dir
                .join("code-themes")
                .join(format!("{id}.html")),
        );
        return fail("broken");
    }
    Json(json!({ "ok": true, "theme": metadata, "files": 2, "bytes": theme.html.len() }))
}

async fn remove_theme(
    State(state): State<AppState>,
    Extension(workbench): Extension<Workbench>,
    Path(id): Path<String>,
) -> Json<Value> {
    let fail = |why| Json(json!({ "ok": false, "why": why }));
    if !saved_code_id(&id) {
        return fail("missing");
    }
    let mut slot = workbench.lock();
    // Unpublish before removing the preview. Restore the manifest if config cannot be saved.
    let dir = state.data_dir.join("code-themes");
    let manifest = dir.join(format!("{id}.json"));
    let removed = dir.join(format!("{id}.removed"));
    if let Err(err) = std::fs::rename(&manifest, &removed)
        && err.kind() != std::io::ErrorKind::NotFound
    {
        return fail("broken");
    }
    let theme = format!("code:{id}");
    let mut config = state.config.lock();
    let current_config = config.read();
    let mut patch = json!({});
    if current_config.office_theme.as_deref() == Some(&theme) {
        patch["officeTheme"] = json!("office");
    }
    if let Some(mut by_floor) = current_config
        .extra
        .get("officeThemeByHive")
        .and_then(Value::as_object)
        .cloned()
        && by_floor.values().any(|value| value == &theme)
    {
        for value in by_floor.values_mut().filter(|value| **value == theme) {
            *value = json!("office");
        }
        patch["officeThemeByHive"] = json!(by_floor);
    }
    if patch.as_object().is_some_and(|patch| !patch.is_empty()) {
        match config.update(patch) {
            Ok(config) => state.emit(
                "config:changed",
                json!(crate::with_merged_context_trigger(config)),
            ),
            Err(err) => {
                tracing::warn!(%err, "could not reset the deleted code theme selection");
                let _ = std::fs::rename(&removed, &manifest);
                return fail("broken");
            }
        }
    }
    if let Some(draft) = current(&mut slot, &state)
        && draft.saved_id.as_deref() == Some(&id)
    {
        draft.saved_id = None;
        draft.saved_name = None;
    }
    for path in [dir.join(format!("{id}.html")), removed] {
        if let Err(err) = std::fs::remove_file(path)
            && err.kind() != std::io::ErrorKind::NotFound
        {
            tracing::warn!(%err, "could not clean up deleted code theme file");
        }
    }
    Json(json!({ "ok": true }))
}

async fn export(State(state): State<AppState>, Path(id): Path<String>) -> Response {
    if !saved_code_id(&id) {
        return StatusCode::NOT_FOUND.into_response();
    }
    let theme_dir = state.data_dir.join("code-themes");
    let bundle = async {
        let stage = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "theme-export")?;
        let meta = tokio::fs::read(theme_dir.join(format!("{id}.json"))).await?;
        let meta: Value = serde_json::from_slice(&meta).map_err(std::io::Error::other)?;
        tokio::fs::write(
            stage.0.join("theme.json"),
            json!({ "kind": "code", "name": meta["name"] }).to_string(),
        )
        .await?;
        tokio::fs::copy(
            theme_dir.join(format!("{id}.html")),
            stage.0.join("index.html"),
        )
        .await?;
        let zip = stage.0.join("theme.zip");
        let status = Command::new("zip")
            .current_dir(&stage.0)
            .arg("-q")
            .arg(&zip)
            .args(["theme.json", "index.html"])
            .kill_on_drop(true)
            .status()
            .await?;
        if !status.success() {
            return Err(std::io::Error::other("could not export theme"));
        }
        tokio::fs::read(zip).await
    }
    .await;
    match bundle {
        Ok(bytes) => (
            [
                (header::CONTENT_TYPE, "application/zip"),
                (
                    header::CONTENT_DISPOSITION,
                    "attachment; filename=\"theme.zip\"",
                ),
            ],
            bytes,
        )
            .into_response(),
        Err(err) => {
            tracing::warn!(%err, "could not export browser theme");
            (
                StatusCode::INTERNAL_SERVER_ERROR,
                "Could not export the theme.",
            )
                .into_response()
        }
    }
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route(
            "/api/v1/themes/workbench/jobs",
            get(workbench_state)
                .post(start)
                .layer(DefaultBodyLimit::max(BODY_LIMIT)),
        )
        .route("/api/v1/themes/workbench/jobs/{id}/lines", get(lines))
        .route(
            "/api/v1/themes/workbench/jobs/{id}/send",
            post(followup).layer(DefaultBodyLimit::max(BODY_LIMIT)),
        )
        .route("/api/v1/themes/workbench/jobs/{id}/stop", post(stop))
        .route("/api/v1/themes/workbench/jobs/{id}/close", post(close))
        .route("/api/v1/themes/workbench/jobs/{id}/save", post(save))
        .route("/api/v1/themes/workbench/jobs/{id}/preview", get(preview))
        .route("/api/v1/themes/code/{id}/preview", get(saved_preview))
        .route("/api/v1/themes/code/{id}/export", get(export))
        .route("/api/v1/themes/code/{id}", delete(remove_theme))
        .route("/api/v1/themes/code/import", post(import_theme).layer(DefaultBodyLimit::max(THEME_ZIP_LIMIT.div_ceil(3) * 4 + 128)))
        .layer(Extension(Workbench::default()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn selected_model_and_effort_reach_codex_without_bypassing_its_sandbox() {
        let args = codex_arguments(Some("gpt-6.2-astra"), Some("xhigh"));
        assert!(
            args.windows(2)
                .any(|pair| pair == ["--model", "gpt-6.2-astra"])
        );
        assert!(
            args.windows(2)
                .any(|pair| pair == ["--sandbox", "read-only"])
        );
        assert!(
            args.iter()
                .any(|arg| arg == "model_reasoning_effort=\"xhigh\"")
        );
        assert!(
            !codex_arguments(None, None)
                .iter()
                .any(|arg| arg == "--model")
        );
    }
}
