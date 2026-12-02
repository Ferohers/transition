use std::collections::{HashMap, HashSet};
use std::future::Future;
use std::pin::Pin;
use parking_lot::Mutex;
use std::sync::Arc;
use std::time::{Duration, Instant};

use serde::{Deserialize, Serialize};
use tokio::sync::{Mutex as AsyncMutex, oneshot};
use uuid::Uuid;

use crate::manager::{PtyError, PtyManager};

pub type Result<T> = std::result::Result<T, PtyError>;

pub const PTY_SUBMIT_DELAY_MS: u64 = 240;
pub const PTY_RETRY_AFTER_MS: u64 = 4_000;
pub const PTY_SUBMIT_MAX_PRESSES: u32 = 4;
pub const PTY_FINAL_WAIT_MS: u64 = 4_000;
pub const PTY_PROOF_POLL_MS: u64 = 150;
pub const COMPACT_WAIT_MAX_MS: u64 = 240_000;
pub const CLEAR_SEND_SETTLE_MS: u64 = 600;

pub const PROMPT_TAKEN_EVENTS: &[&str] = &["UserPromptSubmit", "PreInvocation"];

#[derive(Debug, Clone, Copy)]
pub struct SubmitTimings {
    pub submit_delay_ms: u64,
    pub retry_after_ms: u64,
    pub max_presses: u32,
    pub final_wait_ms: u64,
    pub proof_poll_ms: u64,
    pub boot_wait_ms: u64,
    pub boot_min_ms: u64,
    pub ready_poll_ms: u64,
    pub clear_settle_ms: u64,
}

impl Default for SubmitTimings {
    fn default() -> Self {
        Self {
            submit_delay_ms: PTY_SUBMIT_DELAY_MS,
            retry_after_ms: PTY_RETRY_AFTER_MS,
            max_presses: PTY_SUBMIT_MAX_PRESSES,
            final_wait_ms: PTY_FINAL_WAIT_MS,
            proof_poll_ms: PTY_PROOF_POLL_MS,
            boot_wait_ms: 6_000,
            boot_min_ms: 1_800,
            ready_poll_ms: 150,
            clear_settle_ms: CLEAR_SEND_SETTLE_MS,
        }
    }
}

impl SubmitTimings {
    pub fn fast_for_test() -> Self {
        Self {
            submit_delay_ms: 15,
            retry_after_ms: 40,
            max_presses: PTY_SUBMIT_MAX_PRESSES,
            final_wait_ms: 40,
            proof_poll_ms: 10,
            boot_wait_ms: 120,
            boot_min_ms: 20,
            ready_poll_ms: 10,
            clear_settle_ms: 20,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PtySubmitRequest {
    pub pty_id: String,
    pub agent_id: Option<String>,
    pub provider: String,
    pub text: String,
    #[serde(default)]
    pub source: String,
    pub settle_ms: Option<u64>,
    #[serde(default)]
    pub press_only: bool,
    #[serde(default)]
    pub idle: Option<bool>,
    #[serde(rename = "ref")]
    pub ref_id: Option<String>,
}

fn is_false(b: &bool) -> bool {
    !*b
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct SubmitResult {
    pub ok: bool,
    pub outcome: String,
    pub proof: String,
    pub presses: u32,
    pub ms: u64,
    pub reason: Option<String>,
    pub chars: usize,
    #[serde(default, skip_serializing_if = "is_false")]
    pub behind: bool,
    #[serde(default, skip_serializing_if = "is_false")]
    pub moved: bool,
    #[serde(default, skip_serializing_if = "is_false")]
    pub left: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TerminalProbeRequest {
    pub id: String,
    pub pty_id: String,
    pub cols: u16,
    pub rows: u16,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TerminalProbeReply {
    pub id: String,
    pub lines: Option<Vec<String>>,
    #[serde(default)]
    pub safe: bool,
    #[serde(default = "default_true")]
    pub pooled: bool,
}

fn default_true() -> bool {
    true
}

#[derive(Clone, Default)]
pub struct TerminalProbes {
    pending: Arc<Mutex<HashMap<String, oneshot::Sender<TerminalProbeReply>>>>,
}

impl TerminalProbes {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn register(
        &self,
        pty_id: &str,
        cols: u16,
        rows: u16,
    ) -> (TerminalProbeRequest, oneshot::Receiver<TerminalProbeReply>) {
        let id = Uuid::new_v4().to_string();
        let (tx, rx) = oneshot::channel();
        self.pending.lock().insert(id.clone(), tx);
        let req = TerminalProbeRequest {
            id,
            pty_id: pty_id.to_string(),
            cols,
            rows,
        };
        (req, rx)
    }

    pub fn resolve(&self, reply: TerminalProbeReply) -> bool {
        if let Some(tx) = self.pending.lock().remove(&reply.id) {
            tx.send(reply).is_ok()
        } else {
            false
        }
    }

    pub async fn wait_with_timeout(
        &self,
        id: &str,
        rx: oneshot::Receiver<TerminalProbeReply>,
    ) -> Option<TerminalProbeReply> {
        match tokio::time::timeout(Duration::from_millis(300), rx).await {
            Ok(Ok(reply)) => Some(reply),
            _ => {
                self.pending.lock().remove(id);
                None
            }
        }
    }
}

pub trait SubmitHooks: Send + Sync {
    fn prompt_seen(&self, agent_id: &str, since_ms: u64, tail: &str) -> bool;
    fn activity_seen(&self, agent_id: &str, since_ms: u64) -> bool;
    fn event_seen(&self, agent_id: &str, since_ms: u64, events: &[&str]) -> bool;
    fn ask_open(&self, agent_id: &str) -> bool;
    fn compact_running_since(&self, agent_id: &str, since_ms: u64, max_ms: u64, now_ms: u64)
    -> u64;
    fn turn_open(&self, _agent_id: &str, _now_ms: u64) -> bool {
        false
    }
}

pub struct NoopSubmitHooks;

impl SubmitHooks for NoopSubmitHooks {
    fn prompt_seen(&self, _agent_id: &str, _since_ms: u64, _tail: &str) -> bool {
        false
    }
    fn activity_seen(&self, _agent_id: &str, _since_ms: u64) -> bool {
        false
    }
    fn event_seen(&self, _agent_id: &str, _since_ms: u64, _events: &[&str]) -> bool {
        false
    }
    fn ask_open(&self, _agent_id: &str) -> bool {
        false
    }
    fn compact_running_since(
        &self,
        _agent_id: &str,
        _since_ms: u64,
        _max_ms: u64,
        _now_ms: u64,
    ) -> u64 {
        0
    }
}

pub trait ScreenProbe: Send + Sync {
    fn probe<'a>(
        &'a self,
        pty_id: &'a str,
    ) -> Pin<Box<dyn Future<Output = Option<TerminalProbeReply>> + Send + 'a>>;
}

pub use crate::screen::*;

use md_core::time::now_ms as unix_now_ms;

const DUPLICATE_SUBMIT_WINDOW_MS: u64 = 10_000;
const MAX_WITHDRAWN_REFS: usize = 1024;

#[derive(Debug, Clone)]
struct UnprovedSend {
    tail: String,
    at_ms: u64,
}

#[derive(Debug, Clone)]
struct RecentSubmit {
    tail: String,
    chars: usize,
    at_ms: u64,
}

#[derive(Clone)]
pub struct PtySubmitter {
    pty: PtyManager,
    timings: SubmitTimings,
    active_refs: Arc<Mutex<HashSet<String>>>,
    withdrawn_refs: Arc<Mutex<HashSet<String>>>,
    pty_locks: Arc<Mutex<HashMap<String, Arc<AsyncMutex<()>>>>>,
    unproved: Arc<Mutex<HashMap<String, UnprovedSend>>>,
    recent_submits: Arc<Mutex<HashMap<String, RecentSubmit>>>,
}

impl PtySubmitter {
    pub fn new(pty: PtyManager) -> Self {
        Self::with_timings(pty, SubmitTimings::default())
    }

    pub fn with_timings(pty: PtyManager, timings: SubmitTimings) -> Self {
        Self {
            pty,
            timings,
            active_refs: Arc::new(Mutex::new(HashSet::new())),
            withdrawn_refs: Arc::new(Mutex::new(HashSet::new())),
            pty_locks: Arc::new(Mutex::new(HashMap::new())),
            unproved: Arc::new(Mutex::new(HashMap::new())),
            recent_submits: Arc::new(Mutex::new(HashMap::new())),
        }
    }

    pub fn forget_pty(&self, pty_id: &str) {
        self.pty_locks.lock().remove(pty_id);
        self.unproved.lock().remove(pty_id);
        self.recent_submits.lock().remove(pty_id);
    }

    fn pty_lock(&self, pty_id: &str) -> Arc<AsyncMutex<()>> {
        let mut map = self.pty_locks.lock();
        map.entry(pty_id.to_string())
            .or_insert_with(|| Arc::new(AsyncMutex::new(())))
            .clone()
    }

    fn is_withdrawn(&self, ref_id: Option<&str>) -> bool {
        ref_id.is_some_and(|r| self.withdrawn_refs.lock().contains(r))
    }

    pub fn withdraw(&self, ref_id: &str) -> bool {
        if ref_id.is_empty() {
            return false;
        }
        let active = self.active_refs.lock().contains(ref_id);
        let mut withdrawn = self.withdrawn_refs.lock();
        if withdrawn.len() >= MAX_WITHDRAWN_REFS {
            withdrawn.clear();
        }
        withdrawn.insert(ref_id.to_string());
        active
    }

    pub async fn submit<F>(&self, req: PtySubmitRequest, on_began: F) -> Result<SubmitResult>
    where
        F: Fn(&PtySubmitRequest) + Send + Sync,
    {
        self.submit_with_context(req, None, &NoopSubmitHooks, on_began)
            .await
    }

    pub async fn submit_with_context<F>(
        &self,
        req: PtySubmitRequest,
        probe: Option<&dyn ScreenProbe>,
        hooks: &dyn SubmitHooks,
        on_began: F,
    ) -> Result<SubmitResult>
    where
        F: Fn(&PtySubmitRequest) + Send + Sync,
    {
        let chars = req.text.chars().count();
        let ref_id = req.ref_id.clone();
        if let Some(ref r) = ref_id {
            if self.withdrawn_refs.lock().contains(r) {
                return Ok(SubmitResult {
                    ok: false,
                    outcome: "held".into(),
                    proof: "none".into(),
                    presses: 0,
                    ms: 0,
                    reason: Some("withdrawn".into()),
                    chars,
                    behind: false,
                    moved: false,
                    left: false,
                });
            }
            self.active_refs.lock().insert(r.clone());
        }

        let pty_lock = self.pty_lock(&req.pty_id);
        let _guard = pty_lock.lock().await;

        let res = self
            .run_submit_locked(&req, probe, hooks, &on_began)
            .await;

        if let Ok(ref r) = res
            && r.ok
            && !req.press_only
            && !submit_encoding_for(&req.provider, &req.text).slash
        {
            let tail = prompt_tail(&req.text);
            if !tail.is_empty() {
                self.recent_submits.lock().insert(
                    req.pty_id.clone(),
                    RecentSubmit {
                        tail,
                        chars,
                        at_ms: unix_now_ms(),
                    },
                );
            }
        }

        if let Some(ref r) = ref_id {
            self.active_refs.lock().remove(r);
            self.withdrawn_refs.lock().remove(r);
        }
        res
    }

    async fn run_submit_locked<F>(
        &self,
        req: &PtySubmitRequest,
        probe: Option<&dyn ScreenProbe>,
        hooks: &dyn SubmitHooks,
        on_began: &F,
    ) -> Result<SubmitResult>
    where
        F: Fn(&PtySubmitRequest) + Send + Sync,
    {
        let start = Instant::now();
        let chars = req.text.chars().count();
        let eff_agent = req
            .agent_id
            .as_deref()
            .filter(|s| !s.is_empty())
            .or_else(|| req.pty_id.strip_prefix("pty-"));
        let make_res = |outcome: &str,
                        proof: &str,
                        presses: u32,
                        reason: Option<&str>,
                        behind: bool,
                        moved: bool,
                        left: bool|
         -> SubmitResult {
            let ok = matches!(outcome, "submitted" | "unconfirmed");
            SubmitResult {
                ok,
                outcome: outcome.to_string(),
                proof: proof.to_string(),
                presses,
                ms: start.elapsed().as_millis() as u64,
                reason: reason.map(ToString::to_string),
                chars,
                behind,
                moved,
                left,
            }
        };

        let Some(init_info) = self.pty.info(&req.pty_id) else {
            return Ok(make_res(
                "gone",
                "none",
                0,
                Some("no-pty"),
                false,
                false,
                false,
            ));
        };
        let pty_started_at = init_info.started_at;

        if req.source != "human" && codex_hook_review_in_tail(&self.pty.tail(&req.pty_id)) {
            let still_waiting = match probe {
                Some(probe) => probe
                    .probe(&req.pty_id)
                    .await
                    .and_then(|reply| reply.lines)
                    .is_none_or(|lines| codex_hook_review_on_screen(&lines.join("\n"))),
                None => true,
            };
            if still_waiting {
                return Ok(make_res(
                    "held",
                    "none",
                    0,
                    Some("hook-review"),
                    true,
                    false,
                    false,
                ));
            }
        }

        // Wait for PTY boot settle, active compaction, or open approval prompt.
        let effective_boot_wait_ms = if self.timings.boot_wait_ms >= 1_000 {
            match req.provider.as_str() {
                "codex" => self.timings.boot_wait_ms.max(12_000),
                "opencode" => self.timings.boot_wait_ms.max(15_000),
                _ => self.timings.boot_wait_ms,
            }
        } else {
            self.timings.boot_wait_ms
        };
        let effective_boot_min_ms = if self.timings.boot_min_ms >= 1_000 {
            match req.provider.as_str() {
                "codex" => self.timings.boot_min_ms.max(4_500),
                "opencode" => self.timings.boot_min_ms.max(2_500),
                _ => self.timings.boot_min_ms,
            }
        } else {
            self.timings.boot_min_ms
        };
        let ready_deadline = Instant::now() + Duration::from_millis(effective_boot_wait_ms);
        loop {
            let Some(info) = self.pty.info(&req.pty_id) else {
                return Ok(make_res(
                    "gone",
                    "none",
                    0,
                    Some("pty-exited"),
                    false,
                    false,
                    false,
                ));
            };
            if self.is_withdrawn(req.ref_id.as_deref()) {
                return Ok(make_res(
                    "held",
                    "none",
                    0,
                    Some("withdrawn"),
                    false,
                    false,
                    false,
                ));
            }
            let now = unix_now_ms();
            let elapsed_boot = now.saturating_sub(info.started_at);
            let mut booted = info.has_output && elapsed_boot >= effective_boot_min_ms;
            if booted
                && req.provider == "codex"
                && !req.press_only
                && let Some(p) = probe
                && let Some(reply) = p.probe(&req.pty_id).await
                && let Some(ref lines) = reply.lines
                && codex_screen_still_loading(lines)
            {
                booted = false;
            }
            if booted
                && req.provider == "opencode"
                && !req.press_only
                && self.timings.boot_wait_ms >= 1_000
                && !opencode_screen_ready_in_tail(&self.pty.tail(&req.pty_id))
            {
                booted = false;
            }
            let compacting = !req.press_only
                && eff_agent.is_some_and(|a| {
                    hooks.compact_running_since(a, pty_started_at, COMPACT_WAIT_MAX_MS, now) > 0
                });
            let asking = !req.press_only && eff_agent.is_some_and(|a| hooks.ask_open(a));
            if booted && !compacting && !asking {
                break;
            }
            if Instant::now() >= ready_deadline {
                if asking {
                    return Ok(make_res(
                        "held",
                        "none",
                        0,
                        Some("ask-open"),
                        true,
                        false,
                        false,
                    ));
                }
                if compacting {
                    return Ok(make_res(
                        "held",
                        "none",
                        0,
                        Some("compacting"),
                        true,
                        false,
                        false,
                    ));
                }
                break;
            }
            tokio::time::sleep(Duration::from_millis(self.timings.ready_poll_ms)).await;
        }

        let encoding = submit_encoding_for(&req.provider, &req.text);

        if !req.press_only && !encoding.slash {
            let now_check = unix_now_ms();
            let tail_check = prompt_tail(&req.text);
            if req.source != "human" && !tail_check.is_empty() {
                let duplicate = self.recent_submits.lock().get(&req.pty_id).is_some_and(
                    |prev| {
                        prev.chars == chars
                            && prev.tail == tail_check
                            && now_check.saturating_sub(prev.at_ms) < DUPLICATE_SUBMIT_WINDOW_MS
                    },
                );
                if duplicate {
                    return Ok(make_res(
                        "held",
                        "none",
                        0,
                        Some("duplicate-recent"),
                        true,
                        false,
                        false,
                    ));
                }
            }
            if req.idle == Some(true) && eff_agent.is_some_and(|a| hooks.turn_open(a, now_check)) {
                return Ok(make_res(
                    "held",
                    "none",
                    0,
                    Some("turn-open"),
                    true,
                    false,
                    false,
                ));
            }
        }

        // Check earlier unproved send on this PTY before typing new content.
        if !req.press_only {
            let prev_unproved = self.unproved.lock().get(&req.pty_id).cloned();
            if let Some(prev) = prev_unproved {
                let proved_since = eff_agent.is_some_and(|a| {
                    hooks.prompt_seen(a, prev.at_ms, &prev.tail)
                        || hooks.activity_seen(a, prev.at_ms)
                });
                if proved_since {
                    self.unproved.lock().remove(&req.pty_id);
                } else if let Some(p) = probe
                    && let Some(reply) = p.probe(&req.pty_id).await
                    && let Some(ref lines) = reply.lines
                    && submit_still_pending(lines, &prev.tail) == Some(true)
                {
                    let _ = self.pty.write(&req.pty_id, encoding.key).await;
                    tokio::time::sleep(Duration::from_millis(self.timings.clear_settle_ms)).await;
                    if let Some(reply2) = p.probe(&req.pty_id).await
                        && let Some(ref lines2) = reply2.lines
                        && submit_still_pending(lines2, &prev.tail) == Some(true)
                    {
                        return Ok(make_res(
                            "held",
                            "none",
                            0,
                            Some("earlier-unproved"),
                            false,
                            false,
                            false,
                        ));
                    }
                    self.unproved.lock().remove(&req.pty_id);
                } else {
                    self.unproved.lock().remove(&req.pty_id);
                }
            }
        }

        // Pre-type screen safety probe (menu / approval prompt / live draft in box).
        if !req.press_only
            && let Some(p) = probe
            && let Some(reply) = p.probe(&req.pty_id).await
            && let Some(ref lines) = reply.lines
        {
            if req.source != "human" && prompt_on_screen(lines) {
                return Ok(make_res(
                    "held",
                    "none",
                    0,
                    Some(if codex_hook_review_on_screen(&lines.join("\n")) {
                        "hook-review"
                    } else {
                        "prompt-on-screen"
                    }),
                    true,
                    false,
                    false,
                ));
            }
            if req.source != "queue" && !reply.safe && box_has_unsent_draft(lines) {
                return Ok(make_res(
                    "held",
                    "none",
                    0,
                    Some("draft-in-box"),
                    false,
                    false,
                    false,
                ));
            }
        }

        let began_ms = unix_now_ms();
        on_began(req);

        if !req.press_only && !encoding.payload.is_empty() {
            self.pty.write(&req.pty_id, &encoding.payload).await?;
            tokio::time::sleep(Duration::from_millis(self.timings.submit_delay_ms)).await;
        }

        if self.is_withdrawn(req.ref_id.as_deref()) {
            return Ok(make_res(
                "held",
                "none",
                0,
                Some("withdrawn"),
                false,
                false,
                false,
            ));
        }

        let tail = prompt_tail(&req.text);
        let slash = !req.press_only && encoding.slash;
        let cmd_events = if slash {
            command_proof_events(&req.text)
        } else {
            &[]
        };
        let idle = req.idle.unwrap_or(false);
        let is_wake = req.source == "nudge" || req.source == "queue";

        let mut presses: u32 = 0;
        let mut seen = req.press_only;
        let mut last_pending: Option<bool> = None;
        let mut gone_reads: u32 = 0;
        let mut gone_unpressed = false;
        let mut elsewhere = false;

        if self.press_safe(req, encoding.key, probe).await? {
            presses += 1;
        }

        let hook_channel = eff_agent.is_some_and(|a| hooks.activity_seen(a, pty_started_at));
        let max_attempts = if slash { 1 } else { self.timings.max_presses };
        let mut attempts = 1u32;
        let mut gap = self.timings.retry_after_ms;
        let mut next_at = Instant::now() + Duration::from_millis(gap);
        let mut final_at: Option<Instant> = if slash {
            Some(Instant::now() + Duration::from_millis(self.timings.final_wait_ms))
        } else {
            None
        };

        loop {
            if self.pty.info(&req.pty_id).is_none() {
                return Ok(make_res(
                    "gone",
                    "none",
                    presses,
                    Some("pty-exited"),
                    false,
                    false,
                    false,
                ));
            }
            if self.is_withdrawn(req.ref_id.as_deref()) {
                return Ok(make_res(
                    "held",
                    "none",
                    presses,
                    Some("withdrawn"),
                    false,
                    false,
                    false,
                ));
            }

            if let Some(aid) = eff_agent {
                if !tail.is_empty() && hooks.prompt_seen(aid, began_ms, &tail) {
                    return Ok(make_res("submitted", "hook", presses, None, false, false, false));
                }
                if !cmd_events.is_empty() && hooks.event_seen(aid, began_ms, cmd_events) {
                    return Ok(make_res("submitted", "hook", presses, None, false, false, false));
                }
                if idle && presses > 0 && hooks.event_seen(aid, began_ms, PROMPT_TAKEN_EVENTS) {
                    return Ok(make_res(
                        "submitted",
                        "activity",
                        presses,
                        None,
                        false,
                        false,
                        false,
                    ));
                }
            }

            if let Some(p) = probe
                && let Some(reply) = p.probe(&req.pty_id).await
                && let Some(ref lines) = reply.lines
            {
                let pending = submit_still_pending(lines, &req.text);
                last_pending = pending;
                if pending == Some(true) {
                    seen = true;
                    gone_reads = 0;
                } else if pending == Some(false) && seen {
                    gone_reads += 1;
                    if gone_reads >= 2 {
                        if presses == 0 {
                            gone_unpressed = true;
                        } else {
                            return Ok(make_res(
                                "submitted",
                                "screen",
                                presses,
                                None,
                                false,
                                false,
                                false,
                            ));
                        }
                    }
                } else {
                    gone_reads = 0;
                }
            }

            if gone_unpressed {
                return Ok(make_res(
                    if is_wake { "gone" } else { "unconfirmed" },
                    "none",
                    presses,
                    Some("left-box-unpressed"),
                    false,
                    false,
                    true,
                ));
            }

            let now_inst = Instant::now();
            if let Some(deadline) = final_at
                && now_inst >= deadline
            {
                break;
            }

            if !slash
                && !elsewhere
                && idle
                && presses > 0
                && let Some(aid) = eff_agent
                && hooks.activity_seen(aid, began_ms)
                && !hooks.event_seen(aid, began_ms, PROMPT_TAKEN_EVENTS)
            {
                elsewhere = true;
                if final_at.is_none() {
                    final_at = Some(now_inst + Duration::from_millis(self.timings.final_wait_ms));
                }
            }

            if !elsewhere && now_inst >= next_at && attempts < max_attempts {
                if last_pending != Some(true) && !hook_channel {
                    break;
                }
                if last_pending != Some(false) && self.press_safe(req, encoding.key, probe).await? {
                    presses += 1;
                }
                attempts += 1;
                gap = gap.saturating_mul(2);
                next_at = Instant::now() + Duration::from_millis(gap);
                if attempts >= max_attempts {
                    final_at = Some(Instant::now() + Duration::from_millis(self.timings.final_wait_ms));
                }
            }

            tokio::time::sleep(Duration::from_millis(self.timings.proof_poll_ms)).await;
        }

        if presses == 0 {
            return Ok(make_res(
                "stuck",
                "none",
                presses,
                Some("presses-refused"),
                false,
                false,
                false,
            ));
        }
        if elsewhere {
            return Ok(make_res(
                "unconfirmed",
                "none",
                presses,
                None,
                false,
                true,
                false,
            ));
        }
        if slash {
            return Ok(make_res("unconfirmed", "none", presses, None, false, false, false));
        }

        if last_pending != Some(true)
            && let Some(p) = probe
            && let Some(reply) = p.probe(&req.pty_id).await
            && let Some(ref lines) = reply.lines
            && submit_still_pending(lines, &req.text) == Some(true)
        {
            last_pending = Some(true);
            if self.press_safe(req, encoding.key, probe).await? {
                presses += 1;
            }
            let until = Instant::now() + Duration::from_millis(self.timings.final_wait_ms);
            while Instant::now() < until {
                tokio::time::sleep(Duration::from_millis(self.timings.proof_poll_ms)).await;
                if let Some(aid) = eff_agent
                    && !tail.is_empty()
                    && hooks.prompt_seen(aid, began_ms, &tail)
                {
                    return Ok(make_res(
                        "submitted",
                        "hook",
                        presses,
                        None,
                        false,
                        false,
                        false,
                    ));
                }
                if let Some(reply2) = p.probe(&req.pty_id).await
                    && let Some(ref lines2) = reply2.lines
                    && submit_still_pending(lines2, &req.text) == Some(false)
                {
                    return Ok(make_res(
                        "submitted",
                        "screen",
                        presses,
                        None,
                        false,
                        false,
                        false,
                    ));
                }
            }
        }

        if last_pending == Some(true) || (last_pending.is_none() && hook_channel) {
            return Ok(make_res(
                "stuck",
                "none",
                presses,
                Some(if last_pending == Some(true) {
                    "still-in-box"
                } else {
                    "no-hook-proof"
                }),
                false,
                false,
                false,
            ));
        }

        if !tail.is_empty() && !req.press_only {
            self.unproved.lock().insert(
                req.pty_id.clone(),
                UnprovedSend {
                    tail,
                    at_ms: began_ms,
                },
            );
        }

        if let Some(extra_settle) = req.settle_ms.filter(|&ms| ms > 0 && ms <= 10_000) {
            // Preserve short caller settle hint if not already covered.
            let _ = extra_settle;
        }

        Ok(make_res("unconfirmed", "none", presses, None, false, false, false))
    }

    async fn press_safe(
        &self,
        req: &PtySubmitRequest,
        submit_key: &str,
        probe: Option<&dyn ScreenProbe>,
    ) -> Result<bool> {
        if self.is_withdrawn(req.ref_id.as_deref()) {
            return Ok(false);
        }
        if let Some(p) = probe
            && let Some(reply) = p.probe(&req.pty_id).await
            && let Some(ref lines) = reply.lines
            && req.source != "human"
            && prompt_on_screen(lines)
        {
            return Ok(false);
        }
        self.pty.write(&req.pty_id, submit_key).await?;
        Ok(true)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::manager::SpawnOptions;
    use std::sync::atomic::{AtomicUsize, Ordering};

    struct MockHooks {
        prompts: Mutex<Vec<(u64, String)>>,
        activity_at: Mutex<u64>,
        ask: Mutex<bool>,
        turn_open_flag: Mutex<bool>,
        compacting_since: Mutex<u64>,
    }

    impl MockHooks {
        fn new() -> Self {
            Self {
                prompts: Mutex::new(Vec::new()),
                activity_at: Mutex::new(0),
                ask: Mutex::new(false),
                turn_open_flag: Mutex::new(false),
                compacting_since: Mutex::new(0),
            }
        }
    }

    impl SubmitHooks for MockHooks {
        fn prompt_seen(&self, _agent_id: &str, since_ms: u64, tail: &str) -> bool {
            self.prompts
                .lock()
                .iter()
                .any(|(at, t)| *at >= since_ms && tail_matches(t, tail))
        }
        fn activity_seen(&self, _agent_id: &str, since_ms: u64) -> bool {
            let at = *self.activity_at.lock();
            at > 0 && at >= since_ms
        }
        fn event_seen(&self, _agent_id: &str, since_ms: u64, events: &[&str]) -> bool {
            if events.contains(&"UserPromptSubmit") {
                self.prompts.lock().iter().any(|(at, _)| *at >= since_ms)
            } else {
                false
            }
        }
        fn ask_open(&self, _agent_id: &str) -> bool {
            *self.ask.lock()
        }
        fn compact_running_since(&self, _: &str, _: u64, _: u64, _: u64) -> u64 {
            *self.compacting_since.lock()
        }
        fn turn_open(&self, _agent_id: &str, _now_ms: u64) -> bool {
            *self.turn_open_flag.lock()
        }
    }

    struct ScriptedProbe {
        replies: Mutex<Vec<TerminalProbeReply>>,
        calls: AtomicUsize,
    }

    impl ScriptedProbe {
        fn new(replies: Vec<TerminalProbeReply>) -> Self {
            Self {
                replies: Mutex::new(replies),
                calls: AtomicUsize::new(0),
            }
        }
    }

    impl ScreenProbe for ScriptedProbe {
        fn probe<'a>(
            &'a self,
            _pty_id: &'a str,
        ) -> Pin<Box<dyn Future<Output = Option<TerminalProbeReply>> + Send + 'a>> {
            Box::pin(async move {
                let idx = self.calls.fetch_add(1, Ordering::SeqCst);
                let guard = self.replies.lock();
                if guard.is_empty() {
                    None
                } else {
                    Some(guard[idx.min(guard.len() - 1)].clone())
                }
            })
        }
    }

    #[tokio::test]
    async fn submit_verifies_via_hook_proof_and_screen_proof() {
        let mgr = PtyManager::new();
        mgr.spawn(SpawnOptions {
            id: "pty-a1".into(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "echo ready; sleep 5".into()],
            cwd: "/tmp".into(),
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            provider: Some("claude".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
        let hooks = Arc::new(MockHooks::new());
        let hooks_clone = hooks.clone();
        let res = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a1".into(),
                    agent_id: Some("a1".into()),
                    provider: "claude".into(),
                    text: "run cargo test now".into(),
                    source: "queue".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(true),
                    ref_id: Some("ref-1".into()),
                },
                None,
                hooks.as_ref(),
                move |_| {
                    let at = unix_now_ms() + 1;
                    hooks_clone
                        .prompts
                        .lock()
                        .push((at, prompt_tail("run cargo test now")));
                    *hooks_clone.activity_at.lock() = at;
                },
            )
            .await
            .unwrap();
        assert_eq!(res.outcome, "submitted");
        assert_eq!(res.proof, "hook");

        // Screen proof: seen in box, then cleared twice.
        let hooks_clean = MockHooks::new();
        let boxed = TerminalProbeReply {
            id: "p1".into(),
            lines: Some(vec![
                "────────────────────────────".into(),
                "❯ second prompt here".into(),
                "────────────────────────────".into(),
            ]),
            safe: true,
            pooled: false,
        };
        let cleared = TerminalProbeReply {
            id: "p2".into(),
            lines: Some(vec![
                "────────────────────────────".into(),
                "❯ ".into(),
                "────────────────────────────".into(),
            ]),
            safe: true,
            pooled: false,
        };
        let probe = ScriptedProbe::new(vec![
            cleared.clone(),
            boxed.clone(),
            boxed,
            cleared.clone(),
            cleared,
        ]);
        let res2 = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a1".into(),
                    agent_id: Some("a1".into()),
                    provider: "claude".into(),
                    text: "second prompt here".into(),
                    source: "queue".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(false),
                    ref_id: None,
                },
                Some(&probe),
                &hooks_clean,
                |_| {},
            )
            .await
            .unwrap();
        assert_eq!(res2.outcome, "submitted");
        assert_eq!(res2.proof, "screen");
        let _ = mgr.kill("pty-a1");
    }

    #[tokio::test]
    async fn submit_holds_when_prompt_on_screen() {
        let mgr = PtyManager::new();
        mgr.spawn(SpawnOptions {
            id: "pty-a2".into(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "echo ready; sleep 5".into()],
            cwd: "/tmp".into(),
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            provider: Some("codex".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
        let hooks = MockHooks::new();
        let ask_screen = TerminalProbeReply {
            id: "p1".into(),
            lines: Some(vec![
                "────────────────────────────".into(),
                "Would you like to run rm -rf?".into(),
                "Press enter to confirm or esc to cancel".into(),
            ]),
            safe: false,
            pooled: false,
        };
        let probe = ScriptedProbe::new(vec![ask_screen]);
        let res = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a2".into(),
                    agent_id: Some("a2".into()),
                    provider: "codex".into(),
                    text: "hello".into(),
                    source: "nudge".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(true),
                    ref_id: None,
                },
                Some(&probe),
                &hooks,
                |_| {},
            )
            .await
            .unwrap();
        assert_eq!(res.outcome, "held");
        assert!(res.behind);
        let _ = mgr.kill("pty-a2");
    }

    #[tokio::test]
    async fn slash_compact_with_activity_never_flags_moved() {
        let mgr = PtyManager::new();
        let _ = mgr.spawn(SpawnOptions {
            id: "pty-a3".into(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "sleep 2".into()],
            cwd: "/tmp".into(),
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            provider: Some("opencode".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
        let hooks = MockHooks::new();
        *hooks.activity_at.lock() = u64::MAX;
        let res = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a3".into(),
                    agent_id: Some("a3".into()),
                    provider: "opencode".into(),
                    text: "/compact".into(),
                    source: "user".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(true),
                    ref_id: None,
                },
                None,
                &hooks,
                |_| {},
            )
            .await
            .unwrap();
        assert!(!res.moved, "slash command must not be flagged as moved/not-confirmed: {res:?}");
        assert_ne!(res.outcome, "held");
        let _ = mgr.kill("pty-a3");
    }

    #[tokio::test]
    async fn submit_holds_duplicate_recent_and_open_turn_and_forgets_pty() {
        let mgr = PtyManager::new();
        mgr.spawn(SpawnOptions {
            id: "pty-a4".into(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "echo ready; sleep 5".into()],
            cwd: "/tmp".into(),
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            provider: Some("opencode".into()),
            resume: None,
            shell_script: None,
            hive: None,
        });
        let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
        let hooks = MockHooks::new();
        let probe = ScriptedProbe::new(vec![TerminalProbeReply {
            id: "p1".into(),
            lines: Some(vec!["❯".into()]),
            safe: true,
            pooled: false,
        }]);
        hooks
            .prompts
            .lock()
            .push((u64::MAX, prompt_tail("do work")));
        let first = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a4".into(),
                    agent_id: Some("a4".into()),
                    provider: "opencode".into(),
                    text: "do work".into(),
                    source: "queue".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(true),
                    ref_id: None,
                },
                Some(&probe),
                &hooks,
                |_| {},
            )
            .await
            .unwrap();
        assert_eq!(first.outcome, "submitted");

        let dup = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a4".into(),
                    agent_id: Some("a4".into()),
                    provider: "opencode".into(),
                    text: "do work".into(),
                    source: "queue".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(true),
                    ref_id: None,
                },
                Some(&probe),
                &hooks,
                |_| {},
            )
            .await
            .unwrap();
        assert_eq!(dup.outcome, "held");
        assert_eq!(dup.reason.as_deref(), Some("duplicate-recent"));

        *hooks.turn_open_flag.lock() = true;
        let open_turn = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-a4".into(),
                    agent_id: Some("a4".into()),
                    provider: "opencode".into(),
                    text: "second distinct task".into(),
                    source: "queue".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: Some(true),
                    ref_id: None,
                },
                Some(&probe),
                &hooks,
                |_| {},
            )
            .await
            .unwrap();
        assert_eq!(open_turn.outcome, "held");
        assert!(open_turn.behind);
        assert_eq!(open_turn.reason.as_deref(), Some("turn-open"));

        submitter.forget_pty("pty-a4");
        assert!(submitter.recent_submits.lock().is_empty());
        let _ = mgr.kill("pty-a4");
    }

    #[tokio::test]
    async fn holds_submission_while_compacting_past_ready_deadline() {
        let mgr = PtyManager::new();
        mgr.spawn(SpawnOptions {
            id: "pty-compact".into(),
            cwd: std::env::temp_dir().to_string_lossy().into_owned(),
            command: "/bin/sh".into(),
            args: vec!["-c".into(), "echo ready; sleep 5".into()],
            cols: Some(80),
            rows: Some(24),
            env: HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        tokio::time::sleep(Duration::from_millis(60)).await;

        let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
        let hooks = MockHooks::new();
        *hooks.compacting_since.lock() = 1;

        let res = submitter
            .submit_with_context(
                PtySubmitRequest {
                    pty_id: "pty-compact".into(),
                    agent_id: Some("compact-agent".into()),
                    provider: "opencode".into(),
                    text: "continue research".into(),
                    source: "queue".into(),
                    settle_ms: None,
                    press_only: false,
                    idle: None,
                    ref_id: None,
                },
                None,
                &hooks,
                |_| {},
            )
            .await
            .unwrap();

        assert_eq!(res.outcome, "held");
        assert!(res.behind);
        assert_eq!(res.reason.as_deref(), Some("compacting"));
        let _ = mgr.kill("pty-compact");
    }
}
