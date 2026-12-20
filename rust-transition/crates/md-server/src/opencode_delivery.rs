//! A private OpenCode V2 service and terminal attached to the same session.

use crate::state::AppState;
use md_providers::opencode_session::{InboxError, SessionInbox};
use md_pty::manager::{SpawnOptions, SpawnResult, resolve_command};
use parking_lot::Mutex;
use sha2::{Digest, Sha256};
use std::collections::HashMap;
use std::io::{BufRead, BufReader};
use std::path::{Path, PathBuf};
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
    db_path: Option<PathBuf>,
    attached_at: u64,
    context_limits: HashMap<String, u64>,
    configured_model: Option<String>,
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
    pub(crate) fn context_limit(&self, agent_id: &str, model: Option<&str>) -> Option<u64> {
        let services = self.services.lock();
        let service = services.get(&format!("pty-{agent_id}"))?;
        let model = match (model, service.configured_model.as_deref()) {
            (Some(reported), Some(configured))
                if configured.split_once('/').is_some_and(|(_, id)| id == reported) => configured,
            (Some(reported), _) => reported,
            (None, configured) => configured?,
        };
        service.context_limits.get(model).copied()
    }

    pub(crate) fn inbox(&self, pty_id: &str, generation: u64) -> Option<SessionInbox> {
        self.services
            .lock()
            .get(pty_id)
            .filter(|service| service.generation == generation)
            .map(|service| service.inbox.clone())
    }

    pub(crate) fn open_turn_agents(&self) -> Vec<String> {
        let sessions: Vec<_> = self.services.lock().iter().filter_map(|(pty_id, service)| {
            Some((pty_id.strip_prefix("pty-")?.to_owned(), service.inbox.session_id().to_owned(),
                service.db_path.clone()?, service.attached_at))
        }).collect();
        sessions.into_iter().filter_map(|(agent, session, db, attached)| {
            md_db::provider_dbs::opencode_session_has_open_turn_since(&db, &session, attached).then_some(agent)
        }).collect()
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

pub(crate) fn spawn_terminal(state: &AppState, mut opts: SpawnOptions) -> SpawnResult {
    if !pilot_enabled(state, &opts) {
        if opts.hive.is_some()
            && let Some(resolved) = resolve_command(&opts.command)
        {
            let cwd = md_core::config::expand_tilde(&opts.cwd);
            let agent_dir = opts.env.get("AGENT_DIR").map(PathBuf::from);
            let (program, args) = crate::worker_runner::sandbox_wrap_for_state(
                state,
                &cwd,
                agent_dir.as_deref(),
                &resolved.to_string_lossy(),
                &opts.args,
            );
            opts.command = program;
            opts.args = args;
        }
        return state.pty.spawn(opts);
    }
    let result = match start_attached_terminal(state, opts.clone()) {
        Err(error) if matches!(error.downcast_ref::<InboxError>(), Some(InboxError::SavedSessionMissing)) => {
            let mut fresh = opts;
            fresh.resume = Some(false);
            start_attached_terminal(state, fresh).map(|mut result| {
                result.resume_not_found = Some(result.ok);
                result
            })
        }
        result => result,
    };
    match result {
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

fn matching_saved_session(
    path: &Path,
    resume: Option<bool>,
    saved_model: Option<&str>,
    current_model: Option<&str>,
) -> std::io::Result<Option<String>> {
    if resume == Some(false) || saved_model != current_model {
        return Ok(None);
    }
    match std::fs::read_to_string(path) {
        Ok(value) => {
            let id = value.trim();
            Ok(id.strip_prefix("ses_")
                .filter(|suffix| uuid::Uuid::parse_str(suffix).is_ok())
                .map(|_| id.to_owned()))
        }
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(error) => Err(error),
    }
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
    let previous = matching_saved_session(
        &session_path, opts.resume, saved_model.as_deref(), current_model.as_deref(),
    )?;
    let db_path = opts.env.get("OPENCODE_DB").map(PathBuf::from).or_else(|| {
        md_providers::isolation::opencode_user_db(None, opts.env.get("XDG_DATA_HOME").map(Path::new))
    });
    let interrupted = previous.as_ref().is_some_and(|session| {
        db_path.as_deref().is_some_and(|db| md_db::provider_dbs::opencode_session_has_open_turn(db, session))
    });
    let new_session_id = || format!("ses_{}", uuid::Uuid::new_v4().simple());
    let requested_id = previous.clone().unwrap_or_else(new_session_id);

    let password = uuid::Uuid::new_v4().simple().to_string();
    let serve_args = vec![
        "serve".to_string(),
        "--hostname".to_string(),
        "127.0.0.1".to_string(),
        "--port".to_string(),
        "0".to_string(),
    ];
    let (serve_program, serve_wrapped_args) = crate::worker_runner::sandbox_wrap_for_state(
        state,
        &cwd,
        Some(&agent_dir),
        &binary.to_string_lossy(),
        &serve_args,
    );
    let mut starting = StartingService(Some(
        Command::new(&serve_program)
            .args(&serve_wrapped_args)
            .current_dir(&cwd)
            .env_clear()
            .envs(md_providers::isolation::agent_parent_environment())
            .envs(&opts.env)
            .env("OPENCODE_PASSWORD", &password)
            .env("MD_OPENCODE_HIVE_SESSION", &requested_id)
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
    let (inbox, resumed) = std::thread::scope(|scope| {
        scope.spawn(|| -> anyhow::Result<_> {
            let rt = tokio::runtime::Builder::new_current_thread().enable_all().build()?;
            rt.block_on(async {
                let inbox = SessionInbox::new(&endpoint, password.clone(), requested_id.clone(), current_model.as_deref())?;
                let resumed = if previous.is_some() {
                    if !inbox.saved_session_exists().await? {
                        return Err(InboxError::SavedSessionMissing.into());
                    }
                    true
                } else {
                    inbox.ensure_session().await?;
                    false
                };
                Ok((inbox, resumed))
            })
        }).join().map_err(|_| anyhow::anyhow!("OpenCode session readiness check stopped"))?
    })?;
    let session_id = inbox.session_id().to_owned();

    opts.command = binary.to_string_lossy().into_owned();
    opts.args.retain(|arg| arg != "--standalone");
    opts.args.splice(
        0..0,
        ["--server".into(), endpoint, "--session".into(), session_id.clone()],
    );
    opts.env.insert("OPENCODE_PASSWORD".into(), password);
    let pty_id = opts.id.clone();
    let mut services = state.delivery.native.services.lock();
    let mut result = state.pty.spawn(opts);
    if result.ok {
        let generation = state
            .pty
            .active_generation(&pty_id)
            .ok_or_else(|| anyhow::anyhow!("OpenCode terminal exited during attach"))?;
        if let Err(error) = md_core::repo_fs::atomic_write_string(&session_path, &session_id) {
            tracing::warn!(%error, %pty_id, "Could not save attached OpenCode session");
        }
        if let Some(ref model) = current_model {
            let _ = md_core::repo_fs::atomic_write_string(&model_path, model);
        } else {
            let _ = std::fs::remove_file(&model_path);
        }
        result.resumed = Some(resumed);
        if let Some(agent_id) = pty_id.strip_prefix("pty-")
            && md_core::repo_fs::is_safe_id(agent_id)
        {
            state
                .hooks
                .session_by_id
                .lock()
                .insert(agent_id.to_string(), session_id.clone());
            if resumed && interrupted {
                let tasks = state.hive.lock().tasks();
                let db = state.db.lock();
                for task in tasks["tasks"].as_array().into_iter().flatten() {
                    if task["status"] == "doing" && task["assignee"] == agent_id
                        && let Some(task_id) = task["id"].as_str()
                    {
                        let _ = db.set_kv(&format!("opencode.interrupted:{task_id}:{agent_id}"), &serde_json::json!({
                            "session": session_id,
                            "restoredAtMs": md_core::time::now_ms()
                        }));
                    }
                }
            }
        }
        let process = starting
            .0
            .take()
            .ok_or_else(|| anyhow::anyhow!("OpenCode process unavailable"))?;
        let replaced = services.insert(
            pty_id.clone(),
            Service {
                process,
                generation,
                inbox,
                db_path,
                attached_at: md_core::time::now_ms(),
                context_limits: HashMap::new(),
                configured_model: current_model,
            },
        );
        drop(services);
        drop(replaced);
        if let Ok(runtime) = tokio::runtime::Handle::try_current() {
            runtime.spawn(refresh_context_limits(state.clone(), pty_id, generation));
        }
    }
    Ok(result)
}

async fn refresh_context_limits(state: AppState, pty_id: String, generation: u64) {
    let native = &state.delivery.native;
    for delay in [250, 500, 1_000, 2_000, 4_000] {
        tokio::time::sleep(Duration::from_millis(delay)).await;
        let Some(inbox) = native.inbox(&pty_id, generation) else { return; };
        // OpenCode may return an empty catalog until the terminal has connected.
        let Ok(Ok(limits)) = tokio::time::timeout(Duration::from_secs(2), inbox.context_limits()).await
            else { continue; };
        {
            let mut services = native.services.lock();
            let Some(service) = services.get_mut(&pty_id).filter(|service| service.generation == generation)
                else { return; };
            if limits.is_empty() || service.configured_model.as_ref().is_some_and(|model| !limits.contains_key(model)) {
                continue;
            }
            service.context_limits = limits;
        }
        if let Some(agent) = pty_id.strip_prefix("pty-") {
            let model = state.hooks.model_by_id.lock().get(agent).cloned();
            if let Some(limit) = native.context_limit(agent, model.as_deref()) {
                let pending = {
                    let mut contexts = state.hooks.context_by_id.lock();
                    contexts.get_mut(agent).filter(|context| context.limit != limit).map(|context| {
                        context.limit = limit;
                        context.tokens
                    })
                };
                if let Some(tokens) = pending {
                    state.emit("hive:contextUpdate", serde_json::json!({"agentId":agent,"tokens":tokens,"limit":limit}));
                    state.fleet_sync.notify_dirty(&state, false);
                }
            }
        }
        return;
    }
}

pub(crate) fn assignment_turn_pending(state: &AppState, agent: &str, generation: u64) -> bool {
    let attachment = state.delivery.native.services.lock().get(&format!("pty-{agent}"))
        .filter(|service| service.generation == generation)
        .map(|service| (service.inbox.session_id().to_owned(), service.attached_at, service.db_path.clone()));
    let Some((session, attached_at, db_path)) = attachment else { return false; };
    let hooks_open = state.hooks.proof.lock().open_turn_agents(md_core::time::now_ms(), 180_000)
        .iter().any(|active| active == agent);
    if hooks_open {
        return true;
    }
    let Some(db_path) = db_path else { return false; };
    if md_db::provider_dbs::opencode_session_has_open_turn_since(&db_path, &session, attached_at) {
        return true;
    }
    let seed = state.db.lock().latest_native_seed(agent, attached_at as i64,
        crate::delivery_actor::NATIVE_ADMISSION_PROOF).ok().flatten();
    seed.is_some_and(|seed| {
        let message = md_providers::opencode_session::queue_message_id(&seed);
        !md_db::provider_dbs::has_opencode_queue_message(&db_path, &session, &message)
    })
}

pub(crate) fn inbox_db(state: &AppState, agent: &str, session: &str) -> Option<PathBuf> {
    let db = state.delivery.native.services.lock().get(&format!("pty-{agent}"))
        .filter(|service| service.inbox.session_id() == session)
        .and_then(|service| service.db_path.clone());
    db.or_else(|| crate::routes_usage_memory_kg::resolve_office_opencode_db_path(
        state.harness_home().as_deref(),
    ))
}

fn attached_session_db(state: &AppState, agent: &str) -> Option<(String, PathBuf)> {
    let services = state.delivery.native.services.lock();
    let service = services.get(&format!("pty-{agent}"))?;
    Some((service.inbox.session_id().to_owned(), service.db_path.clone()?))
}

fn attachment(state: &AppState, agent: &str) -> Option<(String, PathBuf, u64)> {
    let id = format!("pty-{agent}");
    let generation = state.pty.active_generation(&id)?;
    let services = state.delivery.native.services.lock();
    let svc = services.get(&id).filter(|s| s.generation == generation)?;
    Some((svc.inbox.session_id().to_owned(), svc.db_path.clone()?, svc.attached_at))
}

pub(crate) fn native_turn_open(state: &AppState, agent: &str) -> bool {
    attachment(state, agent).is_some_and(|(session, db, attached)| {
        md_db::provider_dbs::opencode_session_has_open_turn_since(&db, &session, attached)
    })
}

pub(crate) fn turn_sample(state: &AppState, agent: &str) -> Option<md_db::provider_dbs::TurnSample> {
    let (session, db, attached) = attachment(state, agent)?;
    md_db::provider_dbs::opencode_turn_sample(&db, &session, attached)
}

pub(crate) fn worker_turn_activity(state: &AppState, agent: &str) -> Option<(u64, u64, u64)> {
    let (session, db) = attached_session_db(state, agent)?;
    md_db::provider_dbs::opencode_turn_activity(&db, &session)
}

pub(crate) fn idle_after_interrupt(state: &AppState, agent: &str) -> bool {
    attached_session_db(state, agent)
        .is_some_and(|(session, db)| md_db::provider_dbs::opencode_idle_after_interrupt(&db, &session))
}

pub(crate) fn recovery_wait_since(state: &AppState, task: &str, owner: &str) -> Option<u64> {
    let record = state.db.lock().get_kv(&format!("opencode.interrupted:{task}:{owner}")).ok()??;
    let restored = record["restoredAtMs"].as_u64()?;
    let session = state.hooks.session_by_id.lock().get(owner).cloned();
    if session.as_deref().is_some_and(|id| record["session"] != id) {
        return None;
    }
    let hook = state.hooks.proof.lock();
    let resumed = hook.last_event_at(owner, "UserPromptSubmit").max(hook.last_event_at(owner, "Stop"));
    drop(hook);
    (resumed <= restored).then_some(restored)
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{Json, Router, http::{HeaderMap, StatusCode}, routing::{get, post}};
    use serde_json::{Value, json};

    #[cfg(unix)]
    #[tokio::test]
    async fn resident_interrupt_waits_for_provider_idle_and_never_replays_the_rpc() {
        use crate::resident_reassignment::{Action, request, snapshot, tick};
        use std::sync::{Arc, atomic::{AtomicUsize, Ordering}};

        let (scratch, home, state) = crate::routes_hive::tests::hive_test_state("resident-interrupt");
        let old = home.join("hive/projects/agents/editor");
        let target = home.join("hive/projects/radikal");
        for folder in [&old, &target] {
            std::fs::create_dir_all(folder).unwrap();
        }
        let roster: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
            "agents": [{"id":"editor", "cwd":old, "provider":"opencode"}],
            "archived": [], "restorable": [],
        })).unwrap();
        assert!(state.roster.lock().write(Some(&home), &roster).ok);
        state.hive.lock().sync_roster(&roster.agents, &[]).unwrap();
        let pty_id = "pty-editor";
        assert!(state.pty.spawn(SpawnOptions {
            id: pty_id.into(), cwd: old.to_string_lossy().into_owned(), command: "/bin/cat".into(),
            args: vec![], env: Default::default(), cols: None, rows: None,
            shell_script: None, provider: None, resume: None, hive: None,
        }).ok);
        let db_path = scratch.join("provider.db");
        let db = rusqlite::Connection::open(&db_path).unwrap();
        db.execute_batch(
            "CREATE TABLE session_v2 (id TEXT PRIMARY KEY, time_busy INTEGER, time_idle INTEGER, idle_outcome TEXT);
             INSERT INTO session_v2 VALUES ('ses_editor', 20, 10, 'succeeded');",
        ).unwrap();
        let calls = Arc::new(AtomicUsize::new(0));
        let expected = calls.clone();
        let provider = Router::new().route("/api/session/ses_editor/interrupt", post(move |uri: axum::http::Uri| {
            let expected = expected.clone();
            async move {
                assert_eq!(uri.query(), Some("resume=false"));
                expected.fetch_add(1, Ordering::Relaxed);
                Json(json!({"interrupted":true}))
            }
        }));
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
        let endpoint = format!("http://{}", listener.local_addr().unwrap());
        let mock = tokio::spawn(async move { axum::serve(listener, provider).await.unwrap(); });
        let generation = state.pty.active_generation(pty_id).unwrap();
        state.delivery.native.services.lock().insert(pty_id.into(), Service {
            process: Command::new("/bin/sleep").arg("30").spawn().unwrap(),
            generation,
            inbox: SessionInbox::new(&endpoint, "fixture".into(), "ses_editor".into(), None).unwrap(),
            db_path: Some(db_path),
            attached_at: 0,
            context_limits: HashMap::new(),
            configured_model: None,
        });

        request(&state, "editor", Action::Schedule, target.to_str(), None).unwrap();
        request(&state, "editor", Action::Interrupt, None, None).unwrap();
        tick(&state).await;
        assert_eq!(snapshot(&state).unwrap()[0]["phase"], "interruptRequested");
        request(&state, "editor", Action::Interrupt, None, None).unwrap();
        tick(&state).await;
        assert_eq!(calls.load(Ordering::Relaxed), 1);
        assert_eq!(snapshot(&state).unwrap()[0]["phase"], "interruptRequested");
        assert_eq!(state.pty.active_generation(pty_id), Some(generation));
        assert_eq!(state.hive.lock().registry()["agents"]["editor"]["cwd"], json!(old));

        db.execute("UPDATE session_v2 SET time_idle=21, idle_outcome='interrupted'", []).unwrap();
        tick(&state).await;
        assert_eq!(snapshot(&state).unwrap()[0]["phase"], "waiting");
        assert!(snapshot(&state).unwrap()[0]["detail"].as_str().unwrap().contains("Provider confirmed"));
        assert_eq!(calls.load(Ordering::Relaxed), 1);
        state.pty.kill_all();
        state.delivery.native.remove(pty_id);
        mock.abort();
        std::fs::remove_dir_all(scratch).ok();
    }

    #[tokio::test]
    async fn wrapup_does_not_resume_an_interrupted_opencode_temp() {
        use crate::hive_poller_maintenance::{TEMP_WRAPUP_SOURCE, run_temp_wrapup_nudge_tick};

        let scratch = crate::routes_backup::ScratchDir::new(
            &std::env::temp_dir(), "md-interrupted-wrapup",
        ).unwrap();
        let root = &scratch.0;
        let state = AppState::test_in(root);
        state.config.lock().update(json!({"harnessHome": root})).unwrap();
        state.sync_hive_home();
        let agent = "worker-wrapup";
        state.hive.lock().register_worker(agent, serde_json::Map::from_iter([
            ("isTemp".into(), json!(true)),
            ("tempLaunch".into(), json!({"taskId":"task","completionMode":"outbox","requestedBy":"editor"})),
        ])).unwrap();
        state.hive.lock().add_task(json!({"id":"task","status":"doing","assignee":agent,"tempOwner":agent})).unwrap();
        let pty_id = format!("pty-{agent}");
        let now = md_core::time::now_ms();
        let started_at = now - 25 * 60 * 1_000;
        let db_path = root.join("opencode.db");
        let db = rusqlite::Connection::open(&db_path).unwrap();
        db.execute_batch(
            "CREATE TABLE session_v2 (
                id TEXT PRIMARY KEY, time_busy INTEGER, time_idle INTEGER, idle_outcome TEXT
             );",
        ).unwrap();
        db.execute(
            "INSERT INTO session_v2 VALUES ('ses_wrapup', ?1, ?2, 'interrupted')",
            rusqlite::params![started_at, now - 1_000],
        ).unwrap();
        let cwd = root.to_string_lossy().into_owned();
        assert!(state.pty.spawn(SpawnOptions {
            id: pty_id.clone(),
            cwd: cwd.clone(),
            command: "/bin/sleep".into(),
            args: vec!["30".into()],
            cols: None,
            rows: None,
            env: HashMap::new(),
            provider: Some("opencode".into()),
            resume: None,
            shell_script: None,
            hive: None,
        }).ok);
        state.delivery.native.services.lock().insert(pty_id.clone(), Service {
            process: Command::new("/bin/sleep").arg("30").spawn().unwrap(),
            generation: state.pty.active_generation(&pty_id).unwrap(),
            inbox: SessionInbox::new(
                "http://127.0.0.1:1", "fixture".into(), "ses_wrapup".into(), None,
            ).unwrap(),
            db_path: Some(db_path),
            attached_at: started_at,
            context_limits: HashMap::new(),
            configured_model: None,
        });
        state.workers.lock().push(crate::state::WorkerRecord {
            worker_id: agent.into(), req_id: "test".into(), pty_id: pty_id.clone(),
            name: "Wrap-up test".into(), job: "Verify cancellation".into(), cwd,
            base_branch: "main".into(), provider: "opencode".into(), model: None,
            command: "/bin/sleep".into(), started_at, token_cap: None, has_slack: false,
            releasing: false, worktree: None, effort: None, requested_by: "god".into(),
            clone_of: None, template_applied: false, peak_tokens: 0,
            shortcut_id: None, max_tool_calls: None, tool_calls_used: 0,
        });
        state.control.lock().pause(agent, true);
        run_temp_wrapup_nudge_tick(&state);
        let active_rows = || state.db.lock().list_outbound(Some(agent), false).unwrap();
        assert!(active_rows().is_empty(), "an interrupted temp must not get a new nudge");

        state.delivery.enqueue_and_notify(&state, md_db::EnqueueRequest {
            agent_id: agent.into(),
            kind: md_db::QueueItemKind::InboxWake,
            priority: Some(2),
            text: "Previously queued wrap-up".into(),
            source: TEMP_WRAPUP_SOURCE.into(),
            provider_hint: Some("opencode".into()),
            precondition: None,
            dedupe_key: None,
            meta_json: None,
            now_ms: now as i64,
        }).unwrap();
        tokio::time::timeout(Duration::from_secs(2), async {
            while !active_rows().is_empty() {
                tokio::time::sleep(Duration::from_millis(10)).await;
            }
        }).await.unwrap();

        db.execute(
            "UPDATE session_v2 SET time_busy = ?1, time_idle = ?2",
            rusqlite::params![now - 500, now - 750],
        ).unwrap();
        assert!(!idle_after_interrupt(&state, agent), "a newer turn supersedes the interrupt");
        db.execute(
            "UPDATE session_v2 SET time_idle = ?1, idle_outcome = 'completed'", [now],
        ).unwrap();
        run_temp_wrapup_nudge_tick(&state);
        let rows = active_rows();
        assert_eq!(rows.len(), 1, "normal completed turns still allow one wrap-up");
        assert_eq!(rows[0].source, TEMP_WRAPUP_SOURCE);
        assert!(rows[0].text.contains("done-worker-wrapup.json"));
        assert!(rows[0].text.contains(r#""to":"editor""#));
        assert!(!rows[0].text.contains("mark your task complete"));

        state.delivery.native.remove(&pty_id);
        state.pty.kill(&pty_id).unwrap();
    }

    #[tokio::test]
    async fn native_inbox_reuses_message_identity_and_checks_provider_receipts() {
        let submissions = Arc::new(Mutex::new(Vec::<Value>::new()));
        let captured = submissions.clone();
        let app = Router::new()
            .route("/api/model", get(|headers: HeaderMap| async move {
                assert_eq!(headers["authorization"], "Basic b3BlbmNvZGU6Zml4dHVyZQ==");
                Json(json!({"data":[
                    {"providerID":"local","id":"google/gemma","limit":{"context":1000000}},
                    {"providerID":"another","id":"google/gemma","limit":{"context":64000}},
                    {"providerID":"local","id":"unavailable","limit":{"context":0}},
                ]}))
            }))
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
                "/api/session/ses_unavailable",
                get(|| async { StatusCode::SERVICE_UNAVAILABLE }),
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
        assert!(inbox.saved_session_exists().await.unwrap());
        let context_limits = inbox.context_limits().await.unwrap();
        assert_eq!(context_limits["local/google/gemma"], 1_000_000);
        assert_eq!(context_limits["another/google/gemma"], 64_000);
        assert!(!context_limits.contains_key("local/unavailable"));
        let missing = SessionInbox::new(&format!("http://{address}"), "fixture".into(), "ses_missing".into(), None).unwrap();
        assert!(!missing.saved_session_exists().await.unwrap());
        let unavailable = SessionInbox::new(&format!("http://{address}"), "fixture".into(), "ses_unavailable".into(), None).unwrap();
        assert!(matches!(unavailable.saved_session_exists().await, Err(InboxError::Request(error))
            if error.status() == Some(StatusCode::SERVICE_UNAVAILABLE)));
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
            Err(InboxError::AdmissionUncertain(reason)) if reason == "unexpected receipt"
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
    #[ignore = "requires the installed OpenCode v2 executable"]
    fn live_native_terminal_reopens_canonical_session_without_a_prompt() {
        let scratch = crate::routes_backup::ScratchDir::new(&std::env::temp_dir(), "md-opencode-resume").unwrap();
        let dir = &scratch.0;
        let state = AppState::test_in(dir);
        state.config.lock().update(json!({"harnessHome":dir})).unwrap();
        let options = SpawnOptions {
            id: "pty-resume".into(),
            cwd: dir.to_string_lossy().into_owned(),
            command: "opencode".into(),
            args: vec![],
            cols: Some(100),
            rows: Some(30),
            env: ["XDG_CONFIG_HOME", "XDG_DATA_HOME", "XDG_STATE_HOME", "XDG_CACHE_HOME"]
                .into_iter().map(|key| (key.into(), dir.join(key).to_string_lossy().into_owned())).collect(),
            provider: Some("opencode".into()),
            resume: None,
            hive: None,
            shell_script: None,
        };
        let first = start_attached_terminal(&state, options.clone()).unwrap();
        assert!(first.ok);
        let id = saved_session(dir, "resume", &options.cwd).unwrap();
        state.pty.kill("pty-resume").unwrap();
        state.delivery.native.remove("pty-resume");
        // Seed a saved user message in the disposable provider database.
        // This exercises the real terminal without calling a model.
        let database = dir.join("XDG_DATA_HOME/opencode/opencode.db");
        let db = rusqlite::Connection::open(&database).unwrap();
        let marker = "Office saved transcript fixture";
        let now = md_core::time::now_ms();
        db.execute(
            "INSERT INTO session_message (id, session_id, type, seq, time_created, time_updated, data)
             VALUES (?1, ?2, 'user', 1, ?3, ?3, ?4)",
            rusqlite::params!["msg_office_fixture", id, now, json!({"time":{"created":now},"text":marker,"files":[],"agents":[]}).to_string()],
        ).unwrap();
        drop(db);
        let state = AppState::test_in(dir);
        let restored = start_attached_terminal(&state, options.clone()).unwrap();
        assert!(restored.ok);
        assert_eq!(restored.resumed, Some(true));
        assert_eq!(saved_session(dir, "resume", &options.cwd).as_deref(), Some(id.as_str()));
        let deadline = std::time::Instant::now() + Duration::from_secs(6);
        loop {
            if state.pty.screen_lines("pty-resume").is_some_and(|lines| {
                lines.iter().any(|line| line.contains(marker))
            }) {
                break;
            }
            assert!(std::time::Instant::now() < deadline, "The terminal did not render the saved message: {:?}", state.pty.screen_lines("pty-resume"));
            std::thread::sleep(Duration::from_millis(50));
        }
        state.pty.kill("pty-resume").unwrap();
        state.delivery.native.remove("pty-resume");
        let missing = format!("ses_{}", uuid::Uuid::new_v4().simple());
        let pointer = dir.join("hive/agents/resume").join(format!("opencode-session-{}", workspace_hash(&dir.canonicalize().unwrap())));
        md_core::repo_fs::atomic_write_string(&pointer, &missing).unwrap();
        let missing_error = start_attached_terminal(&state, options.clone()).unwrap_err();
        assert!(matches!(missing_error.downcast_ref::<InboxError>(), Some(InboxError::SavedSessionMissing)));
        assert_eq!(std::fs::read_to_string(pointer).unwrap(), missing);
        let mut fresh = options;
        fresh.resume = Some(false);
        assert!(start_attached_terminal(&state, fresh.clone()).unwrap().ok);
        assert_ne!(saved_session(dir, "resume", &fresh.cwd).as_deref(), Some(id.as_str()));
        state.pty.kill("pty-resume").unwrap();
        state.delivery.native.remove("pty-resume");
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
        let session = format!("ses_{}", uuid::Uuid::new_v4().simple());
        std::fs::write(&ses, &session).unwrap();
        assert_eq!(
            matching_saved_session(&ses, None, Some("local/gemma"), Some("local/gemma")).unwrap(),
            Some(session.clone()),
        );
        assert!(matching_saved_session(&ses, None, Some("local/gemma"), Some("evren/deepseek")).unwrap().is_none());
        assert!(matching_saved_session(&ses, Some(false), Some("local/gemma"), Some("local/gemma")).unwrap().is_none());
        assert_eq!(std::fs::read_to_string(&ses).unwrap(), session);

        clear_saved_opencode_sessions(&dir);
        assert!(!ses.exists());
        assert!(!mdl.exists());
        assert!(keep.exists());
        let _ = std::fs::remove_dir_all(&dir);
    }
}

#[cfg(all(test, unix))]
#[path = "opencode_compact_tests.rs"]
mod compact_tests;
