//! Cross-platform PTY manager backed by `portable-pty`, mirroring `PtyManager`
//! from `src/main/pty.ts`.

use crate::tail::{append_tail, drain_valid_utf8};
pub use crate::tail::resolve_command;
use md_core::config::expand_tilde;
use md_core::time::now_ms;
use portable_pty::{ChildKiller, CommandBuilder, MasterPty, PtySize, native_pty_system};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};
use std::io::{self, Read, Write};
#[cfg(unix)]
use std::os::fd::{AsRawFd, BorrowedFd, OwnedFd};
use parking_lot::Mutex;
use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use thiserror::Error;
use tokio::sync::{Mutex as AsyncMutex, broadcast};

const REDRAW_STEP_MS: u64 = 80;

struct PtyIo {
    closed: AtomicBool,
    #[cfg(unix)]
    descriptor: Option<OwnedFd>,
}

impl PtyIo {
    fn new(_master: &dyn MasterPty) -> io::Result<Self> {
        #[cfg(unix)]
        let descriptor = _master
            .as_raw_fd()
            .map(|fd| {
                // The master is borrowed for the duration of the descriptor clone.
                let descriptor = unsafe { BorrowedFd::borrow_raw(fd) }.try_clone_to_owned()?;
                let fd = descriptor.as_raw_fd();
                // Reader and writer clones share the master file status flags.
                let flags = unsafe { libc::fcntl(fd, libc::F_GETFL) };
                if flags == -1
                    || unsafe { libc::fcntl(fd, libc::F_SETFL, flags | libc::O_NONBLOCK) } == -1
                {
                    return Err(io::Error::last_os_error());
                }
                Ok::<_, io::Error>(descriptor)
            })
            .transpose()?;
        Ok(Self {
            closed: AtomicBool::new(false),
            #[cfg(unix)]
            descriptor,
        })
    }

    fn close(&self) {
        self.closed.store(true, Ordering::Relaxed);
    }

    #[cfg(unix)]
    fn wait(&self, descriptor: &OwnedFd, events: libc::c_short) -> io::Result<()> {
        let mut polling = libc::pollfd {
            fd: descriptor.as_raw_fd(),
            events,
            revents: 0,
        };
        // Bound the wait so a stopped session releases its pending I/O.
        let result = unsafe { libc::poll(&mut polling, 1, 100) };
        if result < 0 {
            let error = io::Error::last_os_error();
            if error.kind() != io::ErrorKind::Interrupted {
                return Err(error);
            }
        }
        Ok(())
    }

    fn read(&self, reader: &mut dyn Read, buffer: &mut [u8]) -> io::Result<usize> {
        while !self.closed.load(Ordering::Relaxed) {
            match reader.read(buffer) {
                Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
                #[cfg(unix)]
                Err(error) if error.kind() == io::ErrorKind::WouldBlock => {
                    let Some(descriptor) = &self.descriptor else { return Err(error) };
                    self.wait(descriptor, libc::POLLIN)?;
                }
                result => return result,
            }
        }
        Ok(0)
    }

    fn write(&self, writer: &mut dyn Write, mut data: &[u8]) -> io::Result<()> {
        while !data.is_empty() {
            if self.closed.load(Ordering::Relaxed) {
                return Err(io::Error::new(io::ErrorKind::BrokenPipe, "PTY closed"));
            }
            match writer.write(data) {
                Ok(0) => return Err(io::ErrorKind::WriteZero.into()),
                Ok(written) => data = &data[written..],
                Err(error) if error.kind() == io::ErrorKind::Interrupted => continue,
                #[cfg(unix)]
                Err(error) if error.kind() == io::ErrorKind::WouldBlock => {
                    let Some(descriptor) = &self.descriptor else { return Err(error) };
                    self.wait(descriptor, libc::POLLOUT)?;
                }
                Err(error) => return Err(error),
            }
        }
        writer.flush()
    }
}

#[derive(Debug, Error)]
pub enum PtyError {
    #[error("pty already exists for id {0}")]
    AlreadyExists(String),
    #[error("no pty: {0}")]
    NotFound(String),
    #[error("cwd does not exist: {0}")]
    MissingCwd(String),
    #[error("bad grid: {0}x{1}")]
    BadGrid(u16, u16),
    #[error("pty error: {0}")]
    Pty(String),
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SpawnOptions {
    pub id: String,
    pub cwd: String,
    pub command: String,
    #[serde(default)]
    pub args: Vec<String>,
    pub cols: Option<u16>,
    pub rows: Option<u16>,
    #[serde(default)]
    pub env: HashMap<String, String>,
    pub shell_script: Option<String>,
    #[serde(default)]
    pub provider: Option<String>,
    #[serde(default)]
    pub resume: Option<bool>,
    #[serde(default)]
    pub hive: Option<serde_json::Value>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SpawnResult {
    pub ok: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub cwd: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub cli_missing: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub error: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub seed_prompt: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub resumed: Option<bool>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub resume_not_found: Option<bool>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PtyListEntry {
    pub stream_id: String,
    pub id: String,
    pub cwd: String,
    pub command: String,
    pub pid: Option<u32>,
    pub last_output_at: u64,
    pub has_output: bool,
    pub cols: u16,
    pub rows: u16,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PtyInfo {
    pub stream_id: String,
    pub pid: Option<u32>,
    pub cols: u16,
    pub rows: u16,
    pub has_output: bool,
    pub started_at: u64,
    pub command: String,
}

#[derive(Debug, Clone, Serialize)]
#[serde(tag = "kind", rename_all = "camelCase")]
pub enum PtyEvent {
    Data {
        id: String,
        data: String,
        #[serde(rename = "streamId")]
        stream_id: String,
        offset: u64,
        #[serde(skip)]
        generation: u64,
    },
    Exit {
        id: String,
        #[serde(rename = "exitCode")]
        exit_code: u32,
        signal: Option<String>,
        tail: String,
        #[serde(rename = "startedAt")]
        started_at: u64,
        #[serde(rename = "streamId")]
        stream_id: String,
        offset: u64,
        #[serde(skip)]
        generation: u64,
    },
}

#[derive(Debug, Clone)]
pub struct PtyViewportReplay {
    pub cols: u16,
    pub rows: u16,
    pub data: String,
}

#[derive(Debug, Clone)]
pub struct PtyStreamSnapshot {
    pub generation: u64,
    pub stream_id: String,
    pub offset: u64,
    pub tail: String,
    pub mouse_replay_prefix: String,
    pub viewport: Option<PtyViewportReplay>,
    pub exit: Option<PtyEvent>,
}

struct PtySession {
    generation: u64,
    id: String,
    cwd: String,
    command: String,
    pid: Option<u32>,
    cols: u16,
    rows: u16,
    started_at: u64,
    last_output_at: u64,
    has_output: bool,
    tail: String,
    needs_viewport_replay: bool,
    screen: crate::vt_screen::VtScreen,
    stream_id: String,
    offset: u64,
    master: Box<dyn MasterPty + Send>,
    writer: Arc<AsyncMutex<Box<dyn Write + Send>>>,
    io: Arc<PtyIo>,
    killer: Box<dyn ChildKiller + Send + Sync>,
}

#[derive(Default)]
struct Inner {
    next_gen: u64,
    retired_through: u64,
    sessions: HashMap<String, PtySession>,
    exited: HashMap<String, PtyStreamSnapshot>,
    wanted: HashMap<String, (u16, u16)>,
    intentional_kills: HashSet<(String, u64)>,
}

#[derive(Clone)]
pub struct PtyManager {
    inner: Arc<Mutex<Inner>>,
    events_tx: broadcast::Sender<PtyEvent>,
    exits: Arc<Mutex<Option<tokio::sync::mpsc::UnboundedSender<PtyEvent>>>>,
}

impl PtyManager {
    pub fn new() -> Self {
        let (events_tx, _) = broadcast::channel(1024);
        Self {
            inner: Arc::new(Mutex::new(Inner::default())),
            events_tx,
            exits: Default::default(),
        }
    }

    /// Single lifecycle consumer. Terminal data remains on the lossy broadcast.
    pub fn subscribe_exits(&self) -> tokio::sync::mpsc::UnboundedReceiver<PtyEvent> {
        let (tx, rx) = tokio::sync::mpsc::unbounded_channel();
        *self.exits.lock() = Some(tx);
        rx
    }

    pub fn subscribe(&self) -> broadcast::Receiver<PtyEvent> {
        self.events_tx.subscribe()
    }

    pub fn spawn(&self, opts: SpawnOptions) -> SpawnResult {
        let cwd_path = expand_tilde(&opts.cwd);
        if !cwd_path.is_dir() {
            return SpawnResult {
                ok: false,
                cwd: None,
                cli_missing: None,
                error: Some(format!("cwd does not exist: {}", cwd_path.display())),
                seed_prompt: None,
                resumed: None,
                resume_not_found: None,
            };
        }

        let resolved_cmd = if opts.shell_script.is_some() {
            opts.command.clone()
        } else {
            match resolve_command(&opts.command) {
                Some(p) => p.to_string_lossy().into_owned(),
                None => {
                    return SpawnResult {
                        ok: false,
                        cwd: Some(cwd_path.to_string_lossy().into_owned()),
                        cli_missing: Some(true),
                        error: Some(format!("command not found: {}", opts.command)),
                        seed_prompt: None,
                        resumed: None,
                        resume_not_found: None,
                    };
                }
            }
        };

        let (cols, rows) = {
            let guard = self.inner.lock();
            if guard.sessions.contains_key(&opts.id) {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(format!("pty already exists for id {}", opts.id)),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
            guard.wanted.get(&opts.id).copied().unwrap_or((
                opts.cols.filter(|&c| c > 0).unwrap_or(100),
                opts.rows.filter(|&r| r > 0).unwrap_or(30),
            ))
        };

        let pty_system = native_pty_system();
        let pair = match pty_system.openpty(PtySize {
            rows,
            cols,
            pixel_width: 0,
            pixel_height: 0,
        }) {
            Ok(p) => p,
            Err(e) => {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(e.to_string()),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
        };
        let io = match PtyIo::new(pair.master.as_ref()) {
            Ok(io) => Arc::new(io),
            Err(error) => {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(error.to_string()),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
        };

        let mut cmd = if let Some(ref script) = opts.shell_script {
            let shell = std::env::var("SHELL").unwrap_or_else(|_| "/bin/sh".to_string());
            let mut b = CommandBuilder::new(shell);
            b.args(["-lc", script]);
            b
        } else {
            let mut b = CommandBuilder::new(&resolved_cmd);
            b.args(&opts.args);
            b
        };
        cmd.cwd(&cwd_path);
        // Strip parent session/package-manager markers that break nested agent CLIs
        // (matching upstream `src/main/ptyEnv.ts`).
        if opts.env.contains_key("AGENT_ID") || opts.provider.is_some() {
            cmd.env_clear();
            for (name, value) in md_providers::isolation::agent_parent_environment() {
                cmd.env(name, value);
            }
        }
        for (k, _) in std::env::vars_os() {
            let ks = k.to_string_lossy();
            if ks.starts_with("CLAUDE") || ks.starts_with("npm_") {
                cmd.env_remove(&k);
            }
        }
        cmd.env("TERM", "xterm-256color");
        cmd.env("COLORTERM", "truecolor");
        cmd.env("FORCE_COLOR", "1");
        #[cfg(not(windows))]
        {
            let lang = std::env::var("LANG").unwrap_or_default();
            if lang.is_empty() || lang == "C" || lang == "POSIX" {
                cmd.env("LANG", "en_US.UTF-8");
            }
            let lc = std::env::var("LC_CTYPE").unwrap_or_default();
            if lc.is_empty() || !lc.to_ascii_lowercase().contains("utf") {
                cmd.env("LC_CTYPE", "en_US.UTF-8");
            }
        }
        for (k, v) in &opts.env {
            cmd.env(k, v);
        }

        let mut child = match pair.slave.spawn_command(cmd) {
            Ok(c) => c,
            Err(e) => {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(e.to_string()),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
        };
        drop(pair.slave);

        let pid = child.process_id();
        let killer = child.clone_killer();
        let reader = match pair.master.try_clone_reader() {
            Ok(r) => r,
            Err(e) => {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(e.to_string()),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
        };
        let writer = match pair.master.take_writer() {
            Ok(w) => w,
            Err(e) => {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(e.to_string()),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
        };

        let now = now_ms();
        let cwd_str = cwd_path.to_string_lossy().into_owned();
        let generation = {
            let mut guard = self.inner.lock();
            if guard.sessions.contains_key(&opts.id) {
                return SpawnResult {
                    ok: false,
                    cwd: None,
                    cli_missing: None,
                    error: Some(format!("pty already exists for id {}", opts.id)),
                    seed_prompt: None,
                    resumed: None,
                    resume_not_found: None,
                };
            }
            guard.next_gen += 1;
            let gen_id = guard.next_gen;
            guard.exited.remove(&opts.id);
            guard.sessions.insert(
                opts.id.clone(),
                PtySession {
                    generation: gen_id,
                    id: opts.id.clone(),
                    cwd: cwd_str.clone(),
                    command: resolved_cmd,
                    pid,
                    cols,
                    rows,
                    started_at: now,
                    last_output_at: now,
                    has_output: false,
                    tail: String::new(),
                    needs_viewport_replay: false,
                    screen: crate::vt_screen::VtScreen::new(cols, rows),
                    stream_id: uuid::Uuid::new_v4().simple().to_string(),
                    offset: 0,
                    master: pair.master,
                    writer: Arc::new(AsyncMutex::new(writer)),
                    io: Arc::clone(&io),
                    killer,
                },
            );
            gen_id
        };

        // Blocking reader thread for PTY stdout/stderr stream.
        let id_reader = opts.id.clone();
        let inner_reader = Arc::clone(&self.inner);
        let tx_reader = self.events_tx.clone();
        std::thread::spawn(move || {
            let mut reader = reader;
            let mut buf = [0u8; 4096];
            let mut pending: Vec<u8> = Vec::new();
            loop {
                match io.read(reader.as_mut(), &mut buf) {
                    Ok(0) | Err(_) => break,
                    Ok(n) => {
                        pending.extend_from_slice(&buf[..n]);
                        let chunk = drain_valid_utf8(&mut pending);
                        if chunk.is_empty() {
                            continue;
                        }
                        {
                            let mut guard = inner_reader.lock();
                            let Some(sess) = guard.sessions.get_mut(&id_reader) else {
                                break;
                            };
                            if sess.generation != generation {
                                break;
                            }
                            sess.has_output = true;
                            sess.last_output_at = now_ms();
                            sess.offset += chunk.len() as u64;
                            sess.needs_viewport_replay |= append_tail(&mut sess.tail, &chunk);
                            sess.screen.feed(&chunk);
                            let _ = tx_reader.send(PtyEvent::Data {
                                id: id_reader.clone(),
                                data: chunk,
                                stream_id: sess.stream_id.clone(),
                                offset: sess.offset,
                                generation,
                            });
                        }
                    }
                }
            }
        });

        // Waiter thread for natural child exit.
        let id_waiter = opts.id;
        let inner_waiter = Arc::clone(&self.inner);
        let tx_waiter = self.events_tx.clone();
        let exits = self.exits.clone();
        std::thread::spawn(move || {
            let status = child.wait();
            let (exit_code, signal) = match status {
                Ok(st) => (
                    st.exit_code(),
                    st.signal().map(ToString::to_string),
                ),
                Err(_) => (1, None),
            };
            let mut guard = inner_waiter.lock();
            if guard
                .sessions
                .get(&id_waiter)
                .is_some_and(|s| s.generation == generation)
                && let Some(sess) = guard.sessions.remove(&id_waiter)
            {
                sess.io.close();
                let event = PtyEvent::Exit {
                    id: id_waiter.clone(),
                    exit_code,
                    signal,
                    tail: sess.tail.clone(),
                    started_at: sess.started_at,
                    stream_id: sess.stream_id.clone(),
                    offset: sess.offset,
                    generation,
                };
                guard.exited.insert(
                    id_waiter,
                    PtyStreamSnapshot {
                        generation,
                        stream_id: sess.stream_id,
                        offset: sess.offset,
                        // The exit event already carries this buffer.
                        tail: String::new(),
                        mouse_replay_prefix: String::new(),
                        viewport: None,
                        exit: Some(event.clone()),
                    },
                );
                if guard.exited.len() > 32
                    && let Some(oldest) = guard
                        .exited
                        .iter()
                        .min_by_key(|(_, snapshot)| match snapshot.exit {
                            Some(PtyEvent::Exit { started_at, .. }) => started_at,
                            _ => 0,
                        })
                        .map(|(id, _)| id.clone())
                {
                    guard.exited.remove(&oldest);
                }
                if let Some(tx) = exits.lock().as_ref() {
                    let _ = tx.send(event.clone());
                }
                let _ = tx_waiter.send(event);
            }
        });

        SpawnResult {
            ok: true,
            cwd: Some(cwd_str),
            cli_missing: None,
            error: None,
            seed_prompt: None,
            resumed: None,
            resume_not_found: None,
        }
    }

    pub async fn write(&self, id: &str, data: &str) -> Result<(), PtyError> {
        self.write_for_stream(id, None, data).await
    }

    /// Check the conversation and capture its writer under the same lock.
    /// A replacement PTY can reuse the agent ID and even the process ID.
    pub(crate) async fn write_for_stream(
        &self, id: &str, stream: Option<&str>, data: &str,
    ) -> Result<(), PtyError> {
        let (writer, io) = self
            .inner
            .lock()
            .sessions
            .get(id)
            .filter(|session| stream.is_none_or(|expected| expected == session.stream_id))
            .map(|session| (Arc::clone(&session.writer), Arc::clone(&session.io)))
            .ok_or_else(|| PtyError::NotFound(id.to_string()))?;
        // A child that stops reading can block writes to its terminal. Keep
        // that I/O off the async runtime and out of the session registry lock.
        let mut writer = writer.lock_owned().await;
        let data = data.as_bytes().to_vec();
        tokio::task::spawn_blocking(move || {
            io.write(writer.as_mut(), &data)
                .map_err(|error| PtyError::Pty(error.to_string()))
        })
        .await
        .map_err(|error| PtyError::Pty(error.to_string()))?
    }

    /// Returns the live rendered in-memory VT viewport rows for `id`.
    pub fn screen_lines(&self, id: &str) -> Option<Vec<String>> {
        self.inner
            .lock()
            .sessions
            .get(id)
            .map(|sess| sess.screen.lines())
    }

    pub fn resize(&self, id: &str, cols: u16, rows: u16) -> Result<bool, PtyError> {
        if cols == 0 || rows == 0 {
            return Err(PtyError::BadGrid(cols, rows));
        }
        let mut guard = self.inner.lock();
        guard.wanted.insert(id.to_string(), (cols, rows));
        let Some(sess) = guard.sessions.get_mut(id) else {
            return Ok(true); // pending until spawn
        };
        if sess.cols == cols && sess.rows == rows {
            return Ok(false);
        }
        sess.master
            .resize(PtySize {
                rows,
                cols,
                pixel_width: 0,
                pixel_height: 0,
            })
            .map_err(|e| PtyError::Pty(e.to_string()))?;
        sess.cols = cols;
        sess.rows = rows;
        sess.needs_viewport_replay |= sess.has_output;
        sess.screen.resize(cols, rows);
        Ok(false)
    }

    pub async fn redraw(&self, id: &str) -> Result<(), PtyError> {
        let (cols, rows, gen_id) = {
            let mut guard = self.inner.lock();
            let sess = guard
                .sessions
                .get_mut(id)
                .ok_or_else(|| PtyError::NotFound(id.to_string()))?;
            let cols = sess.cols;
            let rows = sess.rows;
            let step = if rows > 1 { rows - 1 } else { rows + 1 };
            sess.master
                .resize(PtySize {
                    rows: step,
                    cols,
                    pixel_width: 0,
                    pixel_height: 0,
                })
                .map_err(|e| PtyError::Pty(e.to_string()))?;
            sess.rows = step;
            (cols, rows, sess.generation)
        };

        tokio::time::sleep(std::time::Duration::from_millis(REDRAW_STEP_MS)).await;

        let mut guard = self.inner.lock();
        let Some(sess) = guard.sessions.get_mut(id) else {
            return Err(PtyError::NotFound(id.to_string()));
        };
        if sess.generation != gen_id {
            return Err(PtyError::Pty(format!("pty replaced during redraw: {id}")));
        }
        let step = if rows > 1 { rows - 1 } else { rows + 1 };
        if sess.cols != cols || sess.rows != step {
            return Ok(());
        }
        sess.master
            .resize(PtySize {
                rows,
                cols,
                pixel_width: 0,
                pixel_height: 0,
            })
            .map_err(|e| PtyError::Pty(e.to_string()))?;
        sess.rows = rows;
        Ok(())
    }

    pub fn kill(&self, id: &str) -> Result<(), PtyError> {
        let removed = {
            let mut guard = self.inner.lock();
            let removed = guard
                .sessions
                .remove(id)
                .ok_or_else(|| PtyError::NotFound(id.to_string()))?;
            guard
                .intentional_kills
                .insert((id.to_string(), removed.generation));
            removed
        };
        kill_session_tree(removed)
    }

    pub fn kill_all(&self) {
        let sessions: Vec<_> = {
            let mut guard = self.inner.lock();
            guard.retired_through = guard.next_gen;
            guard.wanted.clear();
            guard.exited.clear();
            let drained: Vec<_> = guard.sessions.drain().collect();
            for (id, s) in &drained {
                guard.intentional_kills.insert((id.clone(), s.generation));
            }
            drained.into_iter().map(|(_, s)| s).collect()
        };
        for session in sessions {
            let _ = kill_session_tree(session);
        }
    }

    pub fn take_intentional_kill(&self, id: &str, generation: u64) -> bool {
        self.inner
            .lock()
            .intentional_kills
            .remove(&(id.to_string(), generation))
    }

    pub fn forget_pty(&self, id: &str) {
        self.inner.lock().wanted.remove(id);
    }

    pub fn list(&self) -> Vec<PtyListEntry> {
        let guard = self.inner.lock();
        guard
            .sessions
            .values()
            .map(|s| PtyListEntry {
                stream_id: s.stream_id.clone(),
                id: s.id.clone(),
                cwd: s.cwd.clone(),
                command: s.command.clone(),
                pid: s.pid,
                last_output_at: s.last_output_at,
                has_output: s.has_output,
                cols: s.cols,
                rows: s.rows,
            })
            .collect()
    }

    pub fn info(&self, id: &str) -> Option<PtyInfo> {
        let guard = self.inner.lock();
        guard.sessions.get(id).map(|s| PtyInfo {
            stream_id: s.stream_id.clone(),
            pid: s.pid,
            cols: s.cols,
            rows: s.rows,
            has_output: s.has_output,
            started_at: s.started_at,
            command: s.command.clone(),
        })
    }

    pub fn generation_retired(&self, generation: u64) -> bool {
        generation <= self.inner.lock().retired_through
    }

    pub fn active_generation(&self, id: &str) -> Option<u64> {
        self.inner.lock().sessions.get(id).map(|session| session.generation)
    }

    pub fn stream_snapshot(&self, id: &str, include_exit: bool) -> Option<PtyStreamSnapshot> {
        let guard = self.inner.lock();
        if let Some(session) = guard.sessions.get(id) {
            Some(PtyStreamSnapshot {
                generation: session.generation,
                stream_id: session.stream_id.clone(),
                offset: session.offset,
                tail: session.tail.clone(),
                mouse_replay_prefix: session.screen.mouse_replay_prefix(),
                viewport: session.needs_viewport_replay.then(|| session.screen.alternate_replay()).flatten()
                    .map(|(cols, rows, data)| PtyViewportReplay { cols, rows, data }),
                exit: None,
            })
        } else if include_exit {
            guard.exited.get(id).cloned()
        } else {
            None
        }
    }

    pub fn tail(&self, id: &str) -> String {
        let guard = self.inner.lock();
        guard
            .sessions
            .get(id)
            .map(|s| s.tail.clone())
            .unwrap_or_default()
    }
}

impl Default for PtyManager {
    fn default() -> Self {
        Self::new()
    }
}

fn kill_session_tree(mut session: PtySession) -> Result<(), PtyError> {
    session.io.close();
    let res = session
        .killer
        .kill()
        .map_err(|e| PtyError::Pty(e.to_string()));
    #[cfg(unix)]
    if let Some(group) = session.pid.and_then(|pid| libc::pid_t::try_from(pid).ok())
        && group > 1
    {
        // portable-pty starts each Unix child in its own session. Signal that
        // group directly and guard the server's own group.
        unsafe {
            if group != libc::getpgrp() {
                libc::killpg(group, libc::SIGKILL);
            }
        }
    }
    res
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(unix)]
    #[tokio::test]
    async fn replacing_a_terminal_between_text_and_enter_rejects_the_old_keypress() {
        let mgr = PtyManager::new();
        let id = "pty-reused";
        let spawn = || {
            let result = mgr.spawn(serde_json::from_value(serde_json::json!({
                "id": id, "cwd": std::env::temp_dir(), "command": "/bin/cat"
            })).unwrap());
            assert!(result.ok, "{:?}", result.error);
            mgr.list()[0].stream_id.clone()
        };
        let original = spawn();
        mgr.write_for_stream(id, Some(&original), "/new").await.unwrap();
        mgr.kill(id).unwrap();
        let replacement = spawn();
        assert_ne!(original, replacement);
        assert!(mgr.write_for_stream(id, Some(&original), "\r").await.is_err());
        mgr.write_for_stream(id, Some(&replacement), "hello\r").await.unwrap();
        mgr.kill(id).unwrap();
    }

    #[tokio::test]
    async fn blocked_write_leaves_terminal_registry_accessible() {
        struct PausedWriter {
            started: Option<tokio::sync::oneshot::Sender<()>>,
            release: std::sync::mpsc::Receiver<()>,
        }

        impl Write for PausedWriter {
            fn write(&mut self, bytes: &[u8]) -> std::io::Result<usize> {
                if let Some(started) = self.started.take() {
                    let _ = started.send(());
                }
                self.release
                    .recv_timeout(std::time::Duration::from_secs(3))
                    .map_err(std::io::Error::other)?;
                Ok(bytes.len())
            }

            fn flush(&mut self) -> std::io::Result<()> {
                Ok(())
            }
        }

        let manager = PtyManager::new();
        let process = manager.spawn(SpawnOptions {
            id: "blocked-writer".into(),
            cwd: std::env::temp_dir().to_string_lossy().into_owned(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "sleep 4".into()],
            cols: None,
            rows: None,
            env: HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        assert!(process.ok, "spawn failed: {:?}", process.error);
        let (started, writing) = tokio::sync::oneshot::channel();
        let (release, resume) = std::sync::mpsc::channel();
        manager.inner.lock().sessions.get_mut("blocked-writer").unwrap().writer =
            Arc::new(AsyncMutex::new(Box::new(PausedWriter {
                started: Some(started),
                release: resume,
            })));
        let writing_manager = manager.clone();
        let write = tokio::spawn(async move { writing_manager.write("blocked-writer", "input").await });
        tokio::time::timeout(std::time::Duration::from_secs(3), writing)
            .await
            .unwrap()
            .unwrap();
        assert_eq!(manager.list()[0].id, "blocked-writer");
        assert!(!write.is_finished());
        release.send(()).unwrap();
        write.await.unwrap().unwrap();
        manager.kill("blocked-writer").unwrap();
    }

    #[tokio::test]
    async fn screen_lines_tracks_rendered_vt_grid_from_live_pty() {
        let mgr = PtyManager::new();
        let res = mgr.spawn(SpawnOptions {
            id: "pty-vt".into(),
            cwd: std::env::temp_dir().to_string_lossy().into_owned(),
            command: "/bin/sh".into(),
            args: vec![
                "-c".into(),
                "printf '\\033[?1049h\\033[2;1H╭──────────╮\\033[3;1H│ ❯ hi vt  │\\033[4;1H╰──────────╯'; sleep 2".into(),
            ],
            cols: Some(40),
            rows: Some(8),
            env: HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        assert!(res.ok);

        tokio::time::timeout(std::time::Duration::from_secs(2), async {
            loop {
                if let Some(lines) = mgr.screen_lines("pty-vt")
                    && lines.get(2).is_some_and(|l| l.contains("hi vt"))
                {
                    assert_eq!(lines[1], "╭──────────╮");
                    assert_eq!(lines[3], "╰──────────╯");
                    break;
                }
                tokio::time::sleep(std::time::Duration::from_millis(20)).await;
            }
        })
        .await
        .expect("screen_lines should reflect rendered ANSI output");
        let _ = mgr.kill("pty-vt");
    }

    #[tokio::test]
    async fn take_intentional_kill_tracks_killed_generation_only() {
        let mgr = PtyManager::new();
        let mut rx = mgr.subscribe();
        let res = mgr.spawn(SpawnOptions {
            id: "test-kill".to_string(),
            cwd: std::env::temp_dir().to_string_lossy().into_owned(),
            command: "/bin/sh".to_string(),
            args: vec!["-c".to_string(), "sleep 30".to_string()],
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        assert!(res.ok, "spawn failed: {:?}", res.error);
        let snap = mgr.stream_snapshot("test-kill", false).expect("active snapshot");
        mgr.kill("test-kill").expect("kill should succeed");
        assert!(mgr.info("test-kill").is_none());
        assert!(mgr.take_intentional_kill("test-kill", snap.generation));
        assert!(!mgr.take_intentional_kill("test-kill", snap.generation));
        // `kill` removes the session synchronously so no asynchronous Crash/Exit event fires.
        if let Ok(Ok(PtyEvent::Exit { id, .. })) =
            tokio::time::timeout(std::time::Duration::from_millis(250), rx.recv()).await
        {
            assert_ne!(id, "test-kill", "killed PTY should not emit spurious Exit event");
        }

        // A natural exit must not be flagged intentional.
        let res2 = mgr.spawn(SpawnOptions {
            id: "test-natural".to_string(),
            cwd: std::env::temp_dir().to_string_lossy().into_owned(),
            command: "/bin/sh".to_string(),
            args: vec!["-c".to_string(), "exit 1".to_string()],
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        assert!(res2.ok);
        let deadline2 = tokio::time::Instant::now() + std::time::Duration::from_secs(3);
        let mut natural_gen = None;
        while tokio::time::Instant::now() < deadline2 && natural_gen.is_none() {
            if let Ok(Ok(PtyEvent::Exit { id, generation, .. })) =
                tokio::time::timeout(std::time::Duration::from_millis(500), rx.recv()).await
                && id == "test-natural"
            {
                natural_gen = Some(generation);
            }
        }
        let ngen = natural_gen.expect("expected natural Exit event");
        assert!(!mgr.take_intentional_kill("test-natural", ngen));
    }
}

#[cfg(test)]
#[path = "lifecycle_tests.rs"]
mod lifecycle_tests;
