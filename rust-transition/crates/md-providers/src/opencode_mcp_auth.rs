//! OpenCode remote MCP sign-in process and callback handling.

use parking_lot::Mutex;
use reqwest::Url;
use serde::Serialize;
use std::path::{Path, PathBuf};
use std::process::Stdio;
use std::sync::Arc;
use std::time::Duration;
use tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader};
use tokio::sync::mpsc;
use uuid::Uuid;

const MCP_AUTH_TTL: Duration = Duration::from_secs(300);

pub fn valid_mcp_name(name: &str) -> bool {
    name != "servers" && crate::opencode_settings::valid_provider_id(name)
}

#[derive(Clone, Default)]
pub struct McpAuthStore(Arc<Mutex<Option<McpAuthAttempt>>>);

struct McpAuthAttempt {
    id: Uuid,
    status: McpAuthStatus,
    callback_port: Option<u16>,
    callback_path: Option<String>,
    expected_state: Option<String>,
    commands: mpsc::Sender<McpAuthCmd>,
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct McpAuthStatus {
    ok: bool,
    id: String,
    mcp_name: String,
    phase: &'static str,
    approval_url: Option<String>,
    error: Option<String>,
}

impl McpAuthStatus {
    fn new(id: Uuid, mcp_name: String, phase: &'static str) -> Self {
        Self {
            ok: true,
            id: id.to_string(),
            mcp_name,
            phase,
            approval_url: None,
            error: None,
        }
    }
}

enum McpAuthCmd {
    Callback(String),
    Cancel,
}

impl McpAuthStore {
    fn update(&self, id: Uuid, f: impl FnOnce(&mut McpAuthAttempt)) {
        if let Some(attempt) = self.0.lock().as_mut().filter(|a| a.id == id) {
            f(attempt);
        }
    }
}

fn extract_mcp_approval_url(line: &str) -> Option<(String, u16, String, Option<String>)> {
    let cleaned = md_core::terminal::strip_ansi(line);
    for token in cleaned.split_whitespace() {
        let trimmed = token.trim_matches(|c: char| matches!(c, '"' | '\'' | '<' | '>' | '(' | ')'));
        if !trimmed.starts_with("https://") {
            continue;
        }
        let Ok(url) = Url::parse(trimmed) else {
            continue;
        };
        let redirect_raw = url
            .query_pairs()
            .find(|(k, _)| k == "redirect_uri")
            .map(|(_, v)| v.into_owned())?;
        let Ok(redirect) = Url::parse(&redirect_raw) else {
            continue;
        };
        if redirect.scheme() != "http"
            || !matches!(redirect.host_str(), Some("127.0.0.1" | "localhost"))
        {
            continue;
        }
        let port = redirect.port()?;
        let path = redirect.path().to_string();
        if !path.starts_with('/') {
            continue;
        }
        let state = url
            .query_pairs()
            .find(|(k, _)| k == "state")
            .map(|(_, v)| v.into_owned());
        return Some((trimmed.to_string(), port, path, state));
    }
    None
}

fn validate_mcp_callback(
    raw: &str,
    expected_port: u16,
    expected_path: &str,
    expected_state: Option<&str>,
) -> Result<String, String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() || trimmed.len() > 8192 || trimmed.chars().any(char::is_whitespace) {
        return Err("Paste the complete callback URL on one line.".into());
    }
    let parsed = Url::parse(trimmed).map_err(|_| {
        "Paste the complete callback URL (http://127.0.0.1:.../callback?...).".to_string()
    })?;
    if parsed.scheme() != "http"
        || !matches!(parsed.host_str(), Some("127.0.0.1" | "localhost"))
        || parsed.port() != Some(expected_port)
        || parsed.path() != expected_path
    {
        return Err("Callback URL does not match the active MCP sign-in.".into());
    }
    let query = parsed
        .query()
        .filter(|q| !q.is_empty())
        .ok_or_else(|| "Callback URL is missing OAuth parameters.".to_string())?;
    let has_code_or_error = parsed
        .query_pairs()
        .any(|(k, v)| (k == "code" || k == "error") && !v.is_empty());
    if !has_code_or_error {
        return Err("Callback URL does not contain an authorization code.".into());
    }
    if let Some(expected) = expected_state {
        let got = parsed
            .query_pairs()
            .find(|(k, _)| k == "state")
            .map(|(_, v)| v.into_owned());
        if got.as_deref() != Some(expected) {
            return Err("Callback state does not match the active sign-in.".into());
        }
    }
    Ok(format!("{expected_path}?{query}"))
}

async fn deliver_local_callback(port: u16, path_and_query: &str) -> Result<u16, String> {
    let mut stream = tokio::time::timeout(
        Duration::from_secs(5),
        tokio::net::TcpStream::connect(("127.0.0.1", port)),
    )
    .await
    .map_err(|_| "Timed out connecting to OpenCode callback listener.".to_string())?
    .map_err(|e| format!("Could not reach OpenCode callback listener: {e}"))?;

    let req = format!(
        "GET {path_and_query} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\nConnection: close\r\n\r\n"
    );
    stream
        .write_all(req.as_bytes())
        .await
        .map_err(|e| format!("Failed sending callback: {e}"))?;
    let _ = stream.flush().await;

    let mut buf = [0u8; 256];
    let n = tokio::time::timeout(Duration::from_secs(10), stream.read(&mut buf))
        .await
        .map_err(|_| "Timed out waiting for OpenCode callback response.".to_string())?
        .map_err(|e| format!("Failed reading callback response: {e}"))?;
    let header = String::from_utf8_lossy(&buf[..n]);
    let status = header
        .lines()
        .next()
        .and_then(|line| line.split_whitespace().nth(1))
        .and_then(|code| code.parse::<u16>().ok())
        .unwrap_or(200);
    Ok(status)
}

async fn run_mcp_auth_task(
    opencode_bin: PathBuf,
    mcp_name: String,
    store: McpAuthStore,
    id: Uuid,
    mut rx: mpsc::Receiver<McpAuthCmd>,
) {
    let mut cmd = tokio::process::Command::new(opencode_bin);
    cmd.args(["mcp", "auth", &mcp_name, "--standalone"])
        .env("NO_COLOR", "1")
        .env("TERM", "dumb")
        .env("BROWSER", "/bin/false")
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .kill_on_drop(true);

    let mut child = match cmd.spawn() {
        Ok(c) => c,
        Err(e) => {
            store.update(id, |a| {
                a.status.phase = "failed";
                a.status.error = Some(format!("Could not start `opencode mcp auth`: {e}"));
            });
            return;
        }
    };

    let (line_tx, mut line_rx) = mpsc::channel::<String>(64);
    if let Some(stdout) = child.stdout.take() {
        let tx = line_tx.clone();
        tokio::spawn(async move {
            let mut lines = BufReader::new(stdout).lines();
            while let Ok(Some(line)) = lines.next_line().await {
                if tx.send(line).await.is_err() {
                    break;
                }
            }
        });
    }
    if let Some(stderr) = child.stderr.take() {
        let tx = line_tx.clone();
        tokio::spawn(async move {
            let mut lines = BufReader::new(stderr).lines();
            while let Ok(Some(line)) = lines.next_line().await {
                if tx.send(line).await.is_err() {
                    break;
                }
            }
        });
    }
    drop(line_tx);

    let deadline = tokio::time::Instant::now() + MCP_AUTH_TTL;
    let mut callback_port: Option<u16> = None;
    let mut last_detail = String::new();
    let mut reading_output = true;

    loop {
        tokio::select! {
            _ = tokio::time::sleep_until(deadline) => {
                let _ = child.kill().await;
                store.update(id, |a| {
                    a.status.phase = "expired";
                    a.status.error = Some("Sign-in timed out after 5 minutes.".into());
                });
                return;
            }
            maybe_line = line_rx.recv(), if reading_output => {
                if let Some(line) = maybe_line {
                    let clean = md_core::terminal::strip_ansi(&line).trim().to_string();
                    if !clean.is_empty() && !clean.starts_with('┌') && !clean.starts_with('│') && !clean.starts_with('└') {
                        last_detail = clean.clone();
                    }
                    if callback_port.is_none()
                        && let Some((url, port, path, state)) = extract_mcp_approval_url(&line)
                    {
                        callback_port = Some(port);
                        store.update(id, |a| {
                            a.status.phase = "approval";
                            a.status.approval_url = Some(url);
                            a.callback_port = Some(port);
                            a.callback_path = Some(path);
                            a.expected_state = state;
                        });
                    }
                } else {
                    // The child can close both pipes without exiting. Keep
                    // listening for cancellation, callbacks, and the deadline.
                    reading_output = false;
                }
            }
            maybe_cmd = rx.recv() => {
                match maybe_cmd {
                    Some(McpAuthCmd::Cancel) | None => {
                        let _ = child.kill().await;
                        store.update(id, |a| {
                            a.status.phase = "cancelled";
                        });
                        return;
                    }
                    Some(McpAuthCmd::Callback(path_and_query)) => {
                        let Some(port) = callback_port else {
                            continue;
                        };
                        store.update(id, |a| {
                            a.status.phase = "verifying";
                            a.status.error = None;
                        });
                        if let Err(err) = deliver_local_callback(port, &path_and_query).await {
                            store.update(id, |a| {
                                a.status.phase = "approval";
                                a.status.error = Some(err);
                            });
                            continue;
                        }
                        match tokio::time::timeout(Duration::from_secs(20), child.wait()).await {
                            Ok(Ok(exit)) if exit.success() => {
                                store.update(id, |a| {
                                    a.status.phase = "connected";
                                    a.status.error = None;
                                });
                            }
                            Ok(Ok(_)) => {
                                store.update(id, |a| {
                                    a.status.phase = "failed";
                                    // Output captured before the callback is often just
                                    // "Waiting for authorization" or the approval URL.
                                    a.status.error = Some(
                                        "OpenCode could not verify the callback. Start a new sign-in and use the new callback URL.".into(),
                                    );
                                });
                            }
                            _ => {
                                let _ = child.kill().await;
                                store.update(id, |a| {
                                    a.status.phase = "failed";
                                    a.status.error = Some("Timed out finalizing MCP OAuth.".into());
                                });
                            }
                        }
                        return;
                    }
                }
            }
            exit = child.wait() => {
                match exit {
                    Ok(status) if status.success() => {
                        store.update(id, |a| {
                            a.status.phase = "connected";
                            a.status.error = None;
                        });
                    }
                    _ => {
                        store.update(id, |a| {
                            a.status.phase = "failed";
                            a.status.error = Some(if last_detail.is_empty() {
                                "MCP sign-in exited before completing.".into()
                            } else {
                                last_detail.clone()
                            });
                        });
                    }
                }
                return;
            }
        }
    }
}

impl McpAuthStore {
    pub fn start(&self, opencode_bin: PathBuf, name: String) -> McpAuthStatus {
        let id = Uuid::new_v4();
        let (tx, rx) = mpsc::channel(4);
        let status = McpAuthStatus::new(id, name.clone(), "starting");
        let previous = self.0.lock().replace(McpAuthAttempt {
            id,
            status: status.clone(),
            callback_port: None,
            callback_path: None,
            expected_state: None,
            commands: tx,
        });
        if let Some(old) = previous {
            let _ = old.commands.try_send(McpAuthCmd::Cancel);
        }
        tokio::spawn(run_mcp_auth_task(opencode_bin, name, self.clone(), id, rx));
        status
    }

    pub fn status(&self, id: Uuid) -> Result<McpAuthStatus, String> {
        self.0
            .lock()
            .as_ref()
            .filter(|attempt| attempt.id == id)
            .map(|attempt| attempt.status.clone())
            .ok_or_else(|| "Sign-in attempt not found or expired.".into())
    }

    pub async fn submit_callback(
        &self,
        id: Uuid,
        callback_url: &str,
    ) -> Result<McpAuthStatus, String> {
        let (commands, path_and_query, mut status) = {
            let guard = self.0.lock();
            let attempt = guard
                .as_ref()
                .filter(|attempt| attempt.id == id)
                .ok_or_else(|| "Sign-in attempt not found or expired.".to_string())?;
            let (Some(port), Some(path)) =
                (attempt.callback_port, attempt.callback_path.as_deref())
            else {
                return Err("Authorization URL is not ready yet.".into());
            };
            let path_and_query =
                validate_mcp_callback(callback_url, port, path, attempt.expected_state.as_deref())?;
            (
                attempt.commands.clone(),
                path_and_query,
                attempt.status.clone(),
            )
        };
        commands
            .send(McpAuthCmd::Callback(path_and_query))
            .await
            .map_err(|_| "Sign-in process is no longer active.".to_string())?;
        status.phase = "verifying";
        status.error = None;
        Ok(status)
    }

    pub async fn cancel(&self, id: Uuid) {
        let tx = self
            .0
            .lock()
            .as_ref()
            .filter(|attempt| attempt.id == id)
            .map(|attempt| attempt.commands.clone());
        if let Some(tx) = tx {
            let _ = tx.send(McpAuthCmd::Cancel).await;
        }
    }
}

pub async fn logout(opencode_bin: &Path, name: &str) -> Result<(), String> {
    let mut cmd = tokio::process::Command::new(opencode_bin);
    cmd.args(["mcp", "logout", name, "--standalone"])
        .env("NO_COLOR", "1")
        .stdin(Stdio::null())
        .kill_on_drop(true);
    match tokio::time::timeout(Duration::from_secs(15), cmd.output()).await {
        Ok(Ok(out)) if out.status.success() => Ok(()),
        Ok(Ok(out)) => {
            let msg = String::from_utf8_lossy(&out.stderr).trim().to_string();
            Err(if msg.is_empty() {
                "Could not disconnect MCP credentials.".into()
            } else {
                msg
            })
        }
        _ => Err("Timed out disconnecting MCP credentials.".into()),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(unix)]
    #[tokio::test]
    async fn sign_in_remains_cancellable_after_its_output_pipes_close() {
        use std::{fs, os::unix::fs::PermissionsExt};

        let dir = std::env::temp_dir().join(format!("md-mcp-signin-{}", Uuid::new_v4()));
        fs::create_dir(&dir).unwrap();
        let binary = dir.join("mock-opencode");
        fs::write(
            &binary,
            "#!/bin/sh\nexec 1>&- 2>&-\n: > \"$0.ready\"\nexec /bin/sleep 30\n",
        )
        .unwrap();
        fs::set_permissions(&binary, fs::Permissions::from_mode(0o700)).unwrap();
        let store = McpAuthStore::default();
        let id = Uuid::parse_str(&store.start(binary, "fixture".into()).id).unwrap();
        tokio::time::timeout(Duration::from_secs(2), async {
            while !dir.join("mock-opencode.ready").exists() {
                tokio::time::sleep(Duration::from_millis(10)).await;
            }
        })
        .await
        .expect("fixture closed its output pipes");
        tokio::time::sleep(Duration::from_millis(50)).await;
        store.cancel(id).await;
        let cancelled = tokio::time::timeout(Duration::from_secs(2), async {
            while store.status(id).unwrap().phase != "cancelled" {
                tokio::time::sleep(Duration::from_millis(10)).await;
            }
        })
        .await;
        fs::remove_dir_all(dir).unwrap();
        cancelled.expect("cancellation stopped the child");
    }

    #[test]
    fn localhost_oauth_requires_matching_port_path_and_state() {
        let line = "https://example.org/authorize?redirect_uri=http%3A%2F%2Flocalhost%3A8787%2Fcallback&state=sample";
        let (_, port, path, state) = extract_mcp_approval_url(line).unwrap();
        assert_eq!(port, 8787);
        assert_eq!(path, "/callback");
        let validate = |s| validate_mcp_callback(s, port, &path, state.as_deref());
        assert_eq!(
            validate("http://localhost:8787/callback?code=ok&state=sample").unwrap(),
            "/callback?code=ok&state=sample"
        );
        for wrong in [
            "http://localhost:8788/callback?code=ok&state=sample",
            "http://localhost:8787/wrong?code=ok&state=sample",
            "http://localhost:8787/callback?code=ok&state=stale",
            "http://localhost:8787/callback?code=ok",
        ] {
            assert!(validate(wrong).is_err());
        }
    }

    #[test]
    fn oauth_callback_must_match_the_active_loopback_listener() {
        let line = "●  https://mcp.canva.com/authorize?response_type=code&redirect_uri=http%3A%2F%2F127.0.0.1%3A37997%2Fcallback&state=abc123";
        let (url, port, path, state) = extract_mcp_approval_url(line).expect("extracted");
        assert!(url.starts_with("https://mcp.canva.com/authorize"));
        assert_eq!(port, 37997);
        assert_eq!(path, "/callback");
        assert_eq!(state.as_deref(), Some("abc123"));

        let ok = validate_mcp_callback(
            "http://127.0.0.1:37997/callback?code=xyz&state=abc123",
            37997,
            "/callback",
            Some("abc123"),
        )
        .unwrap();
        assert_eq!(ok, "/callback?code=xyz&state=abc123");
        assert!(
            validate_mcp_callback(
                "https://evil.test/callback?code=xyz&state=abc123",
                37997,
                "/callback",
                Some("abc123")
            )
            .is_err()
        );
        assert!(
            validate_mcp_callback(
                "http://127.0.0.1:9999/callback?code=xyz&state=abc123",
                37997,
                "/callback",
                Some("abc123")
            )
            .is_err()
        );
        assert!(
            validate_mcp_callback(
                "http://127.0.0.1:37997/callback?code=xyz&state=wrong",
                37997,
                "/callback",
                Some("abc123")
            )
            .is_err()
        );
    }
}
