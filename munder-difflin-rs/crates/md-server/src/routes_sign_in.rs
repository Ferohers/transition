//! Browser-guided authentication using Antigravity's native terminal login.

use crate::{routes_usage_memory_kg::AntigravityLimitsCache, state::AppState};
use axum::{
    Extension, Json, Router,
    extract::{Path, State},
    http::{HeaderValue, header},
    middleware,
    response::Response,
    routing::{get, post},
};
use md_providers::antigravity_effort::{
    AntigravityEffortSupport, EffectiveAntigravityModel, model_probe_args, parse_effort_probe,
    parse_model_probe,
};
use parking_lot::Mutex;
use serde::{Deserialize, Serialize};
use std::{
    path::{Path as FsPath, PathBuf},
    process::Stdio,
    sync::Arc,
    time::Duration,
};
use tokio::{
    io::{AsyncBufReadExt, AsyncWriteExt, BufReader},
    sync::mpsc,
};
use url::Url;
use uuid::Uuid;

const TTL: Duration = Duration::from_secs(300);

#[derive(Clone, Default)]
struct SignIn(Arc<Mutex<Option<Attempt>>>);

struct Attempt {
    id: Uuid,
    status: Status,
    commands: mpsc::Sender<Command>,
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct Status {
    phase: &'static str,
    approval_url: Option<String>,
}

impl Status {
    fn new(phase: &'static str) -> Self {
        Self {
            phase,
            approval_url: None,
        }
    }
}

enum Command {
    Code(String),
    Cancel,
}

impl SignIn {
    fn update(&self, id: Uuid, status: Status) {
        if let Some(attempt) = self.0.lock().as_mut().filter(|a| a.id == id) {
            attempt.status = status;
        }
    }
}

fn approval_url(line: &str) -> Option<String> {
    let line = md_pty::submitter::strip_ansi(line);
    let token = line
        .split_whitespace()
        .find(|token| token.starts_with("https://"))?;
    let url = Url::parse(token).ok()?;
    let has_challenge = url
        .query_pairs()
        .any(|(k, v)| k == "code_challenge" && !v.is_empty());
    (url.host_str() == Some("accounts.google.com")
        && url.port().is_none()
        && url.username().is_empty()
        && url.password().is_none()
        && matches!(url.path(), "/o/oauth2/auth" | "/o/oauth2/v2/auth")
        && has_challenge)
        .then(|| token.to_owned())
}

fn valid_code(value: &str) -> bool {
    !value.is_empty() && value.len() <= 4096 && value.bytes().all(|b| b.is_ascii_graphic())
}

fn agy(exe: &FsPath, cwd: &FsPath) -> tokio::process::Command {
    let mut command = tokio::process::Command::new(exe);
    command
        .current_dir(cwd)
        .kill_on_drop(true)
        .env("AGY_CLI_DISABLE_AUTO_UPDATE", "true")
        .env("BROWSER", "/usr/bin/true")
        .env("NO_BROWSER", "1")
        .env_remove("GEMINI_API_KEY")
        .env_remove("GOOGLE_API_KEY");
    command
}

async fn run_login(
    exe: PathBuf,
    cwd: PathBuf,
    sign_in: SignIn,
    id: Uuid,
    mut commands: mpsc::Receiver<Command>,
) -> &'static str {
    let Ok(mut child) = agy(&exe, &cwd)
        .args(["acp", "--login", "--log-file", "/dev/null"])
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .spawn()
    else {
        return "failedToStart";
    };
    let (Some(mut stdin), Some(stdout_io), Some(stderr_io)) =
        (child.stdin.take(), child.stdout.take(), child.stderr.take())
    else {
        return "failedToStart";
    };
    let mut stdout = BufReader::new(stdout_io).lines();
    let mut stderr = BufReader::new(stderr_io).lines();
    let mut stdout_open = true;
    let mut stderr_open = true;
    let mut ready = false;
    let mut submitted = false;
    while stdout_open || stderr_open {
        let line = tokio::select! {
            line = stdout.next_line(), if stdout_open => {
                stdout_open = matches!(&line, Ok(Some(_)));
                line
            }
            line = stderr.next_line(), if stderr_open => {
                stderr_open = matches!(&line, Ok(Some(_)));
                line
            }
            command = commands.recv() => match command {
                Some(Command::Code(code)) if ready && !submitted => {
                    submitted = true;
                    if stdin.write_all(code.as_bytes()).await.is_err() || stdin.write_all(b"\n").await.is_err() {
                        return "failed";
                    }
                    continue;
                }
                Some(Command::Code(_)) => continue,
                _ => return "cancelled",
            }
        };
        if !ready
            && let Ok(Some(line)) = line
            && let Some(url) = approval_url(&line)
        {
            ready = true;
            sign_in.update(
                id,
                Status {
                    phase: "approval",
                    approval_url: Some(url),
                },
            );
        }
    }
    if !child.wait().await.is_ok_and(|status| status.success()) {
        return if submitted { "failed" } else { "failedToStart" };
    }
    sign_in.update(id, Status::new("verifying"));
    let verified = tokio::select! {
        _ = commands.recv() => return "cancelled",
        result = tokio::time::timeout(Duration::from_secs(20), agy(&exe, &cwd)
            .arg("models").stdin(Stdio::null()).stdout(Stdio::null()).stderr(Stdio::null()).status()) =>
            matches!(result, Ok(Ok(status)) if status.success()),
    };
    if verified { "connected" } else { "unverified" }
}

async fn start(
    State(state): State<AppState>,
    Extension(sign_in): Extension<SignIn>,
    Extension(limits): Extension<AntigravityLimitsCache>,
) -> Json<serde_json::Value> {
    let Some(exe) = md_pty::manager::resolve_command("agy") else {
        return Json(
            serde_json::json!({"error":"Install Antigravity CLI from Capabilities first."}),
        );
    };
    let Some(cwd) = state.harness_home().filter(|p| p.is_dir()) else {
        return Json(serde_json::json!({"error":"Set up the office workspace first."}));
    };
    let mut active = sign_in.0.lock();
    if active.as_ref().is_some_and(|a| !a.commands.is_closed()) {
        return Json(
            serde_json::json!({"error":"Another Antigravity sign-in is running. Finish it or wait for it to expire."}),
        );
    }
    let id = Uuid::new_v4();
    let (tx, rx) = mpsc::channel(2);
    *active = Some(Attempt {
        id,
        status: Status::new("starting"),
        commands: tx,
    });
    drop(active);
    tokio::spawn(async move {
        let phase = tokio::time::timeout(TTL, run_login(exe, cwd, sign_in.clone(), id, rx))
            .await
            .unwrap_or("expired");
        if matches!(phase, "connected" | "unverified") {
            limits.clear().await;
            let resumed = state
                .supervisor
                .lock()
                .clear_sign_in_for_provider("antigravity", md_core::time::now_ms());
            for agent_id in resumed {
                state.delivery.notify(&state, &agent_id);
            }
            if phase == "connected" {
                crate::routes_diagnostics::emit_flow_health(&state);
            }
        }
        sign_in.update(id, Status::new(phase));
    });
    Json(serde_json::json!({"id":id, "phase":"starting"}))
}

async fn status(Extension(sign_in): Extension<SignIn>, Path(id): Path<Uuid>) -> Json<Status> {
    let active = sign_in.0.lock();
    Json(
        active
            .as_ref()
            .filter(|a| a.id == id)
            .map(|a| a.status.clone())
            .unwrap_or_else(|| Status::new("expired")),
    )
}

#[derive(Deserialize)]
struct Code {
    code: String,
}

async fn submit(
    Extension(sign_in): Extension<SignIn>,
    Path(id): Path<Uuid>,
    Json(input): Json<Code>,
) -> Json<Status> {
    let mut active = sign_in.0.lock();
    let Some(attempt) = active.as_mut().filter(|a| a.id == id) else {
        return Json(Status::new("expired"));
    };
    if attempt.status.phase != "approval" {
        return Json(attempt.status.clone());
    }
    let code = input.code.trim();
    if !valid_code(code) {
        return Json(Status::new("invalidCode"));
    }
    if attempt
        .commands
        .try_send(Command::Code(code.to_owned()))
        .is_ok()
    {
        attempt.status = Status::new("verifying");
    }
    Json(attempt.status.clone())
}

async fn cancel(Extension(sign_in): Extension<SignIn>, Path(id): Path<Uuid>) -> Json<Status> {
    let mut active = sign_in.0.lock();
    let Some(attempt) = active.as_mut().filter(|a| a.id == id) else {
        return Json(Status::new("expired"));
    };
    if attempt.commands.try_send(Command::Cancel).is_ok() {
        attempt.status = Status::new("cancelling");
    }
    Json(attempt.status.clone())
}

async fn probe(exe: &FsPath, cwd: &FsPath, args: &[String]) -> Option<Vec<u8>> {
    let output = tokio::time::timeout(
        Duration::from_secs(8),
        agy(exe, cwd)
            .args(args)
            .stdin(Stdio::null())
            .output(),
    )
    .await;
    output.ok().and_then(Result::ok)
        .filter(|output| output.status.success())
        .map(|output| output.stdout)
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
struct AntigravityRuntime {
    model: Option<EffectiveAntigravityModel>,
    effort_support: Option<AntigravityEffortSupport>,
}

async fn effective_model(State(state): State<AppState>) -> Json<AntigravityRuntime> {
    let exe = md_pty::manager::resolve_command("agy");
    let cwd = state.harness_home().filter(|path| path.is_dir());
    let (Some(exe), Some(cwd)) = (exe, cwd) else {
        return Json(AntigravityRuntime::default());
    };
    let effort = state.config.lock().read().antigravity_effort;
    let effort_support = probe(&exe, &cwd, &["--output-format=json".into(), "--print=/effort".into()])
        .await
        .as_deref()
        .and_then(parse_effort_probe);
    let applied = effort_support.as_ref().and_then(|support| support.resolve(effort));
    let model = probe(&exe, &cwd, &model_probe_args(applied)).await.as_deref().and_then(parse_model_probe);
    Json(AntigravityRuntime { model, effort_support })
}

#[derive(Default, Serialize)]
struct AntigravityAccount {
    email: Option<String>,
}

async fn account(State(state): State<AppState>) -> Json<AntigravityAccount> {
    #[cfg(unix)]
    if state.harness_home().is_some_and(|path| path.is_dir())
        && let Some(exe) = md_pty::manager::resolve_command("agy")
    {
        let email = tokio::task::spawn_blocking(move || {
            md_providers::antigravity_account::signed_in_email(&exe)
        })
        .await
        .ok()
        .flatten();
        return Json(AntigravityAccount { email });
    }
    #[cfg(not(unix))]
    let _ = state;
    Json(AntigravityAccount::default())
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
enum AntigravityImageOutcome {
    Exported,
    Limited,
    GenerationFailed,
    ExportFailed,
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
struct AntigravityImageStatus {
    outcome: AntigravityImageOutcome,
    observed_at: u64,
}

async fn image_status(State(state): State<AppState>) -> Json<Option<AntigravityImageStatus>> {
    let status = state.harness_home()
        .and_then(|home| std::fs::read(home.join("hive/.agy-image-status.json")).ok())
        .and_then(|bytes| serde_json::from_slice(&bytes).ok());
    Json(status)
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/antigravity/effective-model", get(effective_model))
        .route("/api/v1/antigravity/account", get(account))
        .route("/api/v1/antigravity/image-status", get(image_status))
        .route("/api/v1/sign-in/antigravity", post(start))
        .route(
            "/api/v1/sign-in/antigravity/{id}",
            get(status).post(submit).delete(cancel),
        )
        .layer(middleware::map_response(
            |mut response: Response| async move {
                response
                    .headers_mut()
                    .insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
                response
            },
        ))
        .layer(Extension(SignIn::default()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_accepts_google_oauth_links_and_single_line_codes() {
        let url = "https://accounts.google.com/o/oauth2/auth?code_challenge=abc&state=xyz";
        assert_eq!(approval_url(&format!("  {url}")).as_deref(), Some(url));
        assert!(
            approval_url(&url.replace("accounts.google.com", "accounts.google.com.example.org"))
                .is_none()
        );
        assert!(approval_url(&url.replace("/o/oauth2/auth", "/accounts")).is_none());
        assert!(valid_code("4/example-code"));
        assert!(!valid_code("one\ntwo"));
    }

    #[tokio::test]
    async fn login_sends_code_only_to_private_stdin_and_verifies() {
        let dir = std::env::temp_dir().join(format!("md-login-test-{}", Uuid::new_v4()));
        std::fs::create_dir(&dir).unwrap();
        let script = dir.join("agy");
        std::fs::write(
            &script,
            concat!(
                "#!/bin/sh\n",
                "if [ \"$1\" = models ]; then test -f verified; exit; fi\n",
                "echo ' https://accounts.google.com/o/oauth2/auth?state=x&code_challenge=y' >&2\n",
                "read -r code\n",
                "test \"$code\" = '4/example-code' && touch verified\n",
            ),
        )
        .unwrap();
        use std::os::unix::fs::PermissionsExt;
        std::fs::set_permissions(&script, std::fs::Permissions::from_mode(0o700)).unwrap();
        let sign_in = SignIn::default();
        let id = Uuid::new_v4();
        let (tx, rx) = mpsc::channel(2);
        *sign_in.0.lock() = Some(Attempt {
            id,
            status: Status::new("starting"),
            commands: tx.clone(),
        });
        let task = tokio::spawn(run_login(script, dir.clone(), sign_in.clone(), id, rx));
        tokio::time::timeout(Duration::from_secs(3), async {
            loop {
                if sign_in.0.lock().as_ref().unwrap().status.phase == "approval" {
                    break;
                }
                tokio::time::sleep(Duration::from_millis(10)).await;
            }
            tx.send(Command::Code("4/example-code".into()))
                .await
                .unwrap();
            assert_eq!(task.await.unwrap(), "connected");
        })
        .await
        .unwrap();
        std::fs::remove_dir_all(dir).unwrap();
    }
}
