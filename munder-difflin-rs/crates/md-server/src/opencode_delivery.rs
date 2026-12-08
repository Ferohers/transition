//! A private OpenCode V2 service and terminal attached to the same session.

use crate::state::AppState;
use md_providers::opencode_session::SessionInbox;
use md_pty::manager::{SpawnOptions, SpawnResult, resolve_command};
use parking_lot::Mutex;
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::io::{BufRead, BufReader};
use std::path::Path;
use std::process::{Child, Command, Stdio};
use std::sync::{Arc, mpsc};
use std::time::Duration;

#[derive(Clone, Default)]
pub(crate) struct NativeDelivery {
    services: Arc<Mutex<HashMap<String, Service>>>,
}

struct Service {
    process: Child,
    generation: u64,
    inbox: SessionInbox,
}

struct StartingService(Option<Child>);

impl Drop for StartingService {
    fn drop(&mut self) {
        if let Some(process) = &mut self.0 {
            stop(process);
        }
    }
}

impl Drop for Service {
    fn drop(&mut self) {
        stop(&mut self.process);
    }
}

fn stop(process: &mut Child) {
    let _ = process.kill();
    let _ = process.wait();
}

impl NativeDelivery {
    pub(crate) fn inbox(&self, pty_id: &str, generation: u64) -> Option<SessionInbox> {
        self.services
            .lock()
            .get(pty_id)
            .filter(|service| service.generation == generation)
            .map(|service| service.inbox.clone())
    }

    pub(crate) fn end(&self, pty_id: &str, generation: u64) {
        let mut services = self.services.lock();
        if services
            .get(pty_id)
            .is_some_and(|service| service.generation == generation)
        {
            let service = services.remove(pty_id);
            drop(services);
            drop(service);
        }
    }

    /// Counts currently attached native services, including services that exited
    /// while their terminal was still attached.
    pub(crate) fn process_health(&self, ptys: &md_pty::manager::PtyManager) -> (usize, usize) {
        let mut services = self.services.lock();
        let mut running = 0;
        let mut unavailable = 0;
        for (id, service) in services.iter_mut() {
            if ptys.active_generation(id) != Some(service.generation) {
                continue;
            }
            if matches!(service.process.try_wait(), Ok(None)) {
                running += 1;
            } else {
                unavailable += 1;
            }
        }
        (running, unavailable)
    }

    pub(crate) fn remove(&self, pty_id: &str) {
        let service = self.services.lock().remove(pty_id);
        drop(service);
    }

    pub(crate) fn clear(&self) {
        let services = std::mem::take(&mut *self.services.lock());
        drop(services);
    }
}

pub(crate) fn spawn_terminal(state: &AppState, opts: SpawnOptions) -> SpawnResult {
    if !pilot_enabled(state, &opts) {
        return state.pty.spawn(opts);
    }
    match start_attached_terminal(state, opts) {
        Ok(result) => result,
        Err(error) => SpawnResult {
            ok: false,
            cwd: None,
            cli_missing: None,
            error: Some(error.to_string()),
            seed_prompt: None,
            resumed: None,
            resume_not_found: None,
        },
    }
}

fn pilot_enabled(state: &AppState, opts: &SpawnOptions) -> bool {
    std::env::var("MD_OPENCODE_NATIVE_DELIVERY").as_deref() != Ok("0")
        && opts.provider.as_deref() == Some("opencode")
        && state
            .provider_registry
            .version("opencode")
            .is_some_and(|version| version.major == 2)
        && Path::new(&opts.command)
            .file_name()
            .is_some_and(|name| name == "opencode")
        && opts.shell_script.is_none()
        && opts
            .args
            .iter()
            .all(|arg| matches!(arg.as_str(), "--auto" | "--standalone"))
        && opts.env.contains_key("HIVE_ROOT")
}

fn configured_opencode_model(opts: &SpawnOptions) -> Option<String> {
    opts.env
        .get("OPENCODE_CONFIG_CONTENT")
        .and_then(|raw| serde_json::from_str::<serde_json::Value>(raw).ok())
        .and_then(|val| {
            val.get("model")
                .and_then(|m| m.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
        })
        .or_else(|| {
            opts.hive
                .as_ref()
                .and_then(|h| h.get("model"))
                .and_then(|m| m.as_str())
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(ToString::to_string)
        })
}

pub(crate) fn clear_saved_opencode_sessions(agent_dir: &Path) {
    let Ok(entries) = std::fs::read_dir(agent_dir) else {
        return;
    };
    for entry in entries.flatten() {
        let name = entry.file_name();
        let lossy = name.to_string_lossy();
        if lossy.starts_with("opencode-session-") || lossy.starts_with("opencode-model-") {
            let _ = std::fs::remove_file(entry.path());
        }
    }
}

fn workspace_hash(cwd: &Path) -> String {
    format!("{:x}", Sha256::digest(cwd.as_os_str().as_encoded_bytes()))
}

pub(crate) fn saved_session(home: &Path, agent: &str, cwd: &str) -> Option<String> {
    if !md_core::repo_fs::is_safe_id(agent) { return None; }
    let cwd = md_core::config::expand_tilde(cwd).canonicalize().ok()?;
    let name = format!("opencode-session-{}", workspace_hash(&cwd));
    std::fs::read_to_string(home.join("hive/agents").join(agent).join(name)).ok()
}

fn start_attached_terminal(
    state: &AppState,
    mut opts: SpawnOptions,
) -> anyhow::Result<SpawnResult> {
    let binary = resolve_command(&opts.command)
        .ok_or_else(|| anyhow::anyhow!("OpenCode CLI unavailable"))?;
    let cwd = md_core::config::expand_tilde(&opts.cwd).canonicalize()?;
    let agent_dir = state
        .harness_home()
        .ok_or_else(|| anyhow::anyhow!("Office folder unavailable"))?
        .join("hive/agents")
        .join(
            opts.id
                .strip_prefix("pty-")
                .filter(|id| md_core::repo_fs::is_safe_id(id))
                .ok_or_else(|| anyhow::anyhow!("Invalid Office agent ID"))?,
        );
    let location_hash = workspace_hash(&cwd);
    let session_path = agent_dir.join(format!("opencode-session-{location_hash}"));
    let model_path = agent_dir.join(format!("opencode-model-{location_hash}"));
    let current_model = configured_opencode_model(&opts);
    let saved_model = std::fs::read_to_string(&model_path)
        .ok()
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty());
    let should_rotate = opts.resume == Some(false) || saved_model != current_model;
    let session_id = if should_rotate {
        let id = format!("ses_{}", uuid::Uuid::new_v4().simple());
        md_core::repo_fs::atomic_write_string(&session_path, &id)?;
        id
    } else {
        match std::fs::read_to_string(&session_path) {
            Ok(previous) => {
                let trimmed = previous.trim();
                if trimmed
                    .strip_prefix("ses_")
                    .is_some_and(|id| uuid::Uuid::parse_str(id).is_ok())
                {
                    trimmed.to_string()
                } else {
                    let id = format!("ses_{}", uuid::Uuid::new_v4().simple());
                    md_core::repo_fs::atomic_write_string(&session_path, &id)?;
                    id
                }
            }
            Err(error) if error.kind() == std::io::ErrorKind::NotFound => {
                let id = format!("ses_{}", uuid::Uuid::new_v4().simple());
                md_core::repo_fs::atomic_write_string(&session_path, &id)?;
                id
            }
            Err(error) => return Err(error.into()),
        }
    };
    if let Some(ref model) = current_model {
        let _ = md_core::repo_fs::atomic_write_string(&model_path, model);
    } else {
        let _ = std::fs::remove_file(&model_path);
    }

    let password = uuid::Uuid::new_v4().simple().to_string();
    let mut starting = StartingService(Some(
        Command::new(&binary)
            .args(["serve", "--hostname", "127.0.0.1", "--port", "0"])
            .current_dir(&cwd)
            .env_clear()
            .envs(md_providers::isolation::agent_parent_environment())
            .envs(&opts.env)
            .env("OPENCODE_PASSWORD", &password)
            .env("MD_OPENCODE_HIVE_SESSION", &session_id)
            .stdin(Stdio::null())
            .stdout(Stdio::piped())
            .stderr(Stdio::null())
            .spawn()?,
    ));
    let stdout = starting
        .0
        .as_mut()
        .and_then(|p| p.stdout.take())
        .ok_or_else(|| anyhow::anyhow!("OpenCode service output unavailable"))?;
    let (send, receive) = mpsc::sync_channel(1);
    std::thread::Builder::new()
        .name("opencode-service-output".into())
        .spawn(move || {
            let mut ready = Some(send);
            for line in BufReader::new(stdout).lines().map_while(Result::ok) {
                if let Some(url) = line.strip_prefix("server listening on ")
                    && let Some(send) = ready.take()
                {
                    let _ = send.send(url.trim().to_owned());
                }
            }
        })?;
    let endpoint = receive
        .recv_timeout(Duration::from_secs(8))
        .map_err(|_| anyhow::anyhow!("OpenCode service did not report a loopback listener"))?;
    let inbox = SessionInbox::new(&endpoint, password.clone(), session_id.clone(), current_model.as_deref())?;

    opts.command = binary.to_string_lossy().into_owned();
    opts.args.retain(|arg| arg != "--standalone");
    opts.args.splice(
        0..0,
        ["--server".into(), endpoint, "--session".into(), session_id.clone()],
    );
    opts.env.insert("OPENCODE_PASSWORD".into(), password);
    let pty_id = opts.id.clone();
    let mut services = state.delivery.native.services.lock();
    let result = state.pty.spawn(opts);
    if result.ok {
        let generation = state
            .pty
            .active_generation(&pty_id)
            .ok_or_else(|| anyhow::anyhow!("OpenCode terminal exited during attach"))?;
        if let Some(agent_id) = pty_id.strip_prefix("pty-")
            && md_core::repo_fs::is_safe_id(agent_id)
        {
            state
                .hooks
                .session_by_id
                .lock()
                .insert(agent_id.to_string(), session_id);
        }
        let process = starting
            .0
            .take()
            .ok_or_else(|| anyhow::anyhow!("OpenCode process unavailable"))?;
        let replaced = services.insert(
            pty_id,
            Service {
                process,
                generation,
                inbox,
            },
        );
        drop(services);
        drop(replaced);
    }
    Ok(result)
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Json, Router, http::{HeaderMap, StatusCode}, routing::{get, post}};
    use serde_json::{Value, json};

    #[tokio::test]
    async fn native_inbox_reuses_message_identity_and_checks_provider_receipts() {
        let submissions = Arc::new(Mutex::new(Vec::<Value>::new()));
        let captured = submissions.clone();
        let app = Router::new()
            .route(
                "/api/session",
                post(|Json(body): Json<Value>| async move {
                    assert_eq!(body["model"], json!({ "providerID": "local", "id": "google/gemma" }));
                    Json(json!({ "data": { "id": body["id"], "model": null } }))
                }),
            )
            .route(
                "/api/session/ses_fixture/model",
                post(|Json(body): Json<Value>| async move {
                    assert_eq!(body, json!({ "model": { "providerID": "local", "id": "google/gemma" } }));
                    StatusCode::NO_CONTENT
                }),
            )
            .route(
                "/api/session/ses_fixture",
                get(|| async { Json(json!({ "data": { "id": "ses_fixture",
                    "model": { "providerID": "local", "id": "google/gemma", "variant": "default" }
                } })) }),
            )
            .route(
                "/api/session/ses_fixture/synthetic",
                post(move |headers: HeaderMap, Json(body): Json<Value>| {
                    let captured = captured.clone();
                    async move {
                        assert_eq!(headers["authorization"], "Basic b3BlbmNvZGU6Zml4dHVyZQ==");
                        captured.lock().push(body.clone());
                        let id = if body["text"] == "wrong receipt" {
                            json!("msg_wrong")
                        } else {
                            body["id"].clone()
                        };
                        Json(json!({ "data": { "sessionID": "ses_fixture", "id": id } }))
                    }
                }),
            );
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let address = listener.local_addr().unwrap();
        let server = tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
        let inbox = SessionInbox::new(
            &format!("http://{address}"),
            "fixture".into(),
            "ses_fixture".into(),
            Some("local/google/gemma"),
        )
        .unwrap();

        inbox.ensure_session().await.unwrap();
        for _ in 0..2 {
            inbox
                .submit("oq-example", "hive-wake", "Review the task", true)
                .await
                .unwrap();
        }
        assert!(matches!(
            inbox
                .submit("oq-other", "hive-wake", "wrong receipt", true)
                .await,
            Err(md_providers::opencode_session::InboxError::Receipt)
        ));

        let submissions = submissions.lock();
        assert_eq!(submissions.len(), 3);
        assert_eq!(submissions[0], submissions[1]);
        assert_ne!(submissions[0]["id"], submissions[2]["id"]);
        assert_eq!(submissions[0]["metadata"]["officeQueueId"], "oq-example");
        assert_eq!(submissions[0]["delivery"], "queue");
        server.abort();
    }

    #[test]
    fn opencode_session_helpers_extract_model_and_clear_saved_files() {
        let mut opts = SpawnOptions {
            id: "pty-god".into(),
            cwd: "/tmp".into(),
            command: "opencode".into(),
            args: vec!["--auto".into()],
            cols: None,
            rows: None,
            env: HashMap::new(),
            shell_script: None,
            provider: Some("opencode".into()),
            resume: None,
            hive: Some(json!({ "model": "opencode/big-pickle" })),
        };
        assert_eq!(
            configured_opencode_model(&opts).as_deref(),
            Some("opencode/big-pickle")
        );
        opts.env.insert(
            "OPENCODE_CONFIG_CONTENT".into(),
            r#"{"model":"evren/glm-5.3"}"#.into(),
        );
        assert_eq!(
            configured_opencode_model(&opts).as_deref(),
            Some("evren/glm-5.3")
        );

        let dir = std::env::temp_dir().join(format!("md-oc-ses-{}", uuid::Uuid::new_v4().simple()));
        std::fs::create_dir_all(&dir).unwrap();
        let ses = dir.join("opencode-session-abc");
        let mdl = dir.join("opencode-model-abc");
        let keep = dir.join("identity.md");
        std::fs::write(&ses, "ses_123").unwrap();
        std::fs::write(&mdl, "opencode/hy4-flash-free").unwrap();
        std::fs::write(&keep, "keep").unwrap();

        clear_saved_opencode_sessions(&dir);
        assert!(!ses.exists());
        assert!(!mdl.exists());
        assert!(keep.exists());
        let _ = std::fs::remove_dir_all(&dir);
    }
}
