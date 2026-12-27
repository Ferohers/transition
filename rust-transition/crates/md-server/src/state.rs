use md_core::config::ConfigStore;
use md_db::PersistStore;
use md_hive::{
    breaker::CircuitBreaker,
    control::ControlRegistry,
    hooks::HookEngine,
    manager::HiveManager,
    roster::RosterStore,
    switch_clear::{AskedCompact, SwitchClear},
    wake_filing::WakeFiling,
};
use md_integrations::{
    file_share::FileShareRegistry,
    secrets::{IntegrationBroker, SecretStore},
    webhooks::WebhookRegistry,
};
use md_pty::{
    manager::PtyManager,
    submitter::{PtySubmitter, TerminalProbes},
};
use serde::Serialize;
use std::collections::{HashMap, HashSet};
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicBool, AtomicU64, Ordering};
use parking_lot::Mutex;
use std::sync::Arc;
use tokio::sync::broadcast;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct PreservedWorktree {
    pub worker_id: String,
    pub wt_path: String,
    pub orig_cwd: String,
    pub base_branch: String,
    pub branch: String,
    pub detail: String,
    pub reason: String,
    pub refused: bool,
    pub requested_by: String,
    pub clone_of: Option<String>,
    pub preserved_at: u64,
}

#[derive(Debug, Clone)]
pub struct HireInflight {
    pub confirmation: serde_json::Value,
    pub req_id: String,
    pub file_path: PathBuf,
    pub agent_id: String,
    pub name: String,
    pub started_at: u64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct EndedAgentRecord {
    pub agent_id: String,
    pub exit_code: u32,
    pub signal: Option<String>,
    pub print_mode: bool,
    pub at: u64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ServerEvent {
    pub channel: String,
    pub payload: serde_json::Value,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct IdeState {
    pub unsaved_count: usize,
    pub open_files: Vec<String>,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct WorkerRecord {
    pub worker_id: String,
    pub req_id: String,
    pub pty_id: String,
    pub name: String,
    pub job: String,
    pub cwd: String,
    pub base_branch: String,
    pub provider: String,
    pub model: Option<String>,
    pub command: String,
    pub started_at: u64,
    pub token_cap: Option<u64>,
    pub has_slack: bool,
    pub releasing: bool,
    pub worktree: Option<String>,
    pub effort: Option<String>,
    pub requested_by: String,
    pub clone_of: Option<String>,
    pub template_applied: bool,
    pub peak_tokens: u64,
    pub shortcut_id: Option<String>,
    pub max_tool_calls: Option<u32>,
    pub tool_calls_used: u32,
}

#[derive(Clone)]
pub struct AppState {
    pub opencode_ui_flag: Option<&'static str>,
    pub provider_registry: Arc<md_providers::ProviderRegistry>,
    pub mounted_home: Option<PathBuf>,
    pub port: u16,
    pub data_dir: PathBuf,
    pub config: Arc<Mutex<ConfigStore>>,
    pub db: Arc<Mutex<PersistStore>>,
    pub roster: Arc<Mutex<RosterStore>>,
    pub hive: Arc<Mutex<HiveManager>>,
    pub control: Arc<Mutex<ControlRegistry>>,
    pub breaker: Arc<Mutex<CircuitBreaker>>,
    pub wake_filing: Arc<Mutex<WakeFiling>>,
    pub switch_clear: Arc<Mutex<SwitchClear>>,
    pub asked_compact: Arc<Mutex<AskedCompact>>,
    pub supervisor: Arc<Mutex<md_hive::supervisor::AgentSupervisor>>,
    pub quota_paused_sessions: Arc<Mutex<HashSet<(String, String)>>>,
    pub wake_failures: Arc<Mutex<HashMap<String, (u64, u32)>>>,
    pub hooks: HookEngine,
    pub pty: PtyManager,
    pub submitter: PtySubmitter,
    pub probes: TerminalProbes,
    pub ide: Arc<Mutex<IdeState>>,
    pub secrets: Arc<Mutex<SecretStore>>,
    pub broker: Arc<Mutex<IntegrationBroker>>,
    pub webhooks: Arc<Mutex<WebhookRegistry>>,
    pub file_share: Arc<Mutex<FileShareRegistry>>,
    pub workers: Arc<Mutex<Vec<WorkerRecord>>>,
    pub workers_history: Arc<Mutex<Vec<serde_json::Value>>>,
    pub preserved_worktrees: Arc<Mutex<HashMap<String, PreservedWorktree>>>,
    pub waiting_spawn_notices: Arc<Mutex<HashSet<String>>>,
    pub ended_agents: Arc<Mutex<HashMap<String, EndedAgentRecord>>>,
    pub integrations_activity: Arc<Mutex<Vec<serde_json::Value>>>,
    pub hire_runner_ready: Arc<AtomicBool>,
    pub hire_inflight: Arc<Mutex<Option<HireInflight>>>,
    pub reset_epoch: Arc<AtomicU64>,
    pub maintenance: Arc<tokio::sync::RwLock<()>>,
    /// Retain exclusive maintenance only when storage rollback itself failed.
    /// The startup journal must be recovered before any dispatch is safe.
    pub recovery_lock: Arc<Mutex<Option<tokio::sync::OwnedRwLockWriteGuard<()>>>>,
    pub delivery: crate::delivery_actor::DeliveryCoordinator,
    pub resident_creation: Arc<Mutex<()>>,
    pub launching_agents: Arc<Mutex<HashSet<String>>>,
    pub temp_launch_commands: Vec<String>,
    pub fleet_sync: crate::fleet_sync::FleetSyncCoordinator,
    pub memory: crate::memory_automation::Automation,
    pub events_tx: broadcast::Sender<ServerEvent>,
}

pub(crate) struct LaunchReservation<'a> {
    state: &'a AppState,
    agent: String,
}

impl Drop for LaunchReservation<'_> {
    fn drop(&mut self) {
        self.state.launching_agents.lock().remove(&self.agent);
    }
}

pub(crate) const RESET_EPOCH_FILE: &str = "reset-epoch";

pub(crate) fn load_reset_epoch(data_dir: &Path) -> u64 {
    std::fs::read_to_string(data_dir.join(RESET_EPOCH_FILE))
        .ok()
        .and_then(|value| value.trim().parse().ok())
        .unwrap_or_default()
}

impl AppState {
    /// Called while holding the workspace maintenance write lock.
    pub(crate) fn advance_reset_epoch(&self) -> u64 {
        let epoch = self.reset_epoch.fetch_add(1, Ordering::SeqCst) + 1;
        if let Err(error) = md_core::repo_fs::atomic_write_string(
            &self.data_dir.join(RESET_EPOCH_FILE),
            &epoch.to_string(),
        ) {
            tracing::warn!(%error, "Could not persist the Office reset epoch");
        }
        epoch
    }

    pub(crate) fn reserve_launch(&self, agent: &str) -> Option<LaunchReservation<'_>> {
        self.reserve_agent_transition(agent, false)
    }

    pub(crate) fn reserve_project_assignment(&self, agent: &str) -> Option<LaunchReservation<'_>> {
        self.reserve_agent_transition(agent, true)
    }

    fn reserve_agent_transition(&self, agent: &str, replace_terminal: bool) -> Option<LaunchReservation<'_>> {
        let mut pending = self.launching_agents.lock();
        if pending.contains(agent) || (!replace_terminal && self.pty.info(&format!("pty-{agent}")).is_some())
            || self.workers.lock().iter().any(|w| w.worker_id == agent && w.command.starts_with("structured:"))
        {
            return None;
        }
        pending.insert(agent.to_owned());
        Some(LaunchReservation { state: self, agent: agent.to_owned() })
    }

    pub fn emit(&self, channel: &str, payload: serde_json::Value) {
        let _ = self.events_tx.send(ServerEvent {
            channel: channel.to_string(),
            payload,
        });
    }

    pub(crate) fn note_provider_quota_pause(
        &self,
        agent_id: &str,
        reason: &str,
        reset_at: Option<&str>,
    ) {
        let mut supervisor = self.supervisor.lock();
        let was_paused = supervisor.agent_state(agent_id)
            .is_some_and(|agent| agent.fsm == md_core::domain::AgentFsmState::QuotaPaused);
        supervisor.note_quota_exhausted(agent_id, reason, reset_at, md_core::time::now_ms());
        if !was_paused {
            tracing::warn!(
                event = "agent_quota_paused",
                %agent_id,
                reset_known = reset_at.is_some(),
                reason = "provider_quota",
                "Office agent paused",
            );
        }
    }

    pub fn harness_home(&self) -> Option<PathBuf> {
        let mut store = self.config.lock();
        store.read().harness_home.map(PathBuf::from)
    }

    pub fn mounted_floor_path(&self, path: &Path) -> Result<PathBuf, String> {
        let Some(root) = &self.mounted_home else {
            return Ok(path.to_path_buf());
        };
        let resolved = md_core::repo_fs::safe_resolve(&root.to_string_lossy(), &path.to_string_lossy())
            .filter(|path| {
                path.strip_prefix(root)
                    .ok()
                    .and_then(|rel| rel.components().next())
                    .is_some_and(|part| !part.as_os_str().to_string_lossy().starts_with('.'))
            })
            .filter(|path| !path.starts_with(&self.data_dir));
        resolved.ok_or_else(|| format!("Choose a workspace folder inside {}.", root.display()))
    }

    pub fn mounted_projects_root(&self) -> Option<PathBuf> {
        self.mounted_home.as_ref()?;
        Some(self.harness_home()?.join("hive/projects"))
    }

    pub fn mounted_project_path(&self, root: &Path, path: &Path) -> Result<PathBuf, String> {
        let error = || format!("Choose a project folder inside {}.", root.display());
        if self.mounted_floor_path(root).ok().as_deref() != Some(root) {
            return Err(error());
        }
        self.mounted_floor_path(path)
            .ok()
            .filter(|path| path != root && path.starts_with(root))
            .ok_or_else(error)
    }

    pub fn sync_hive_home(&self) {
        let home = self.harness_home();
        self.hive.lock().set_home(home);
    }

    /// Resolves an agent's active provider via explicit metadata chain without
    /// silently defaulting to `"claude"` unless `"claude"` is what is configured/installed.
    pub fn resolve_agent_provider(&self, explicit_hint: Option<&str>, agent_id: &str) -> Option<String> {
        let reg = self.hive.lock().registry();
        let reg_agents = reg.get("agents").and_then(|v| v.as_object());
        let cfg_extra = {
            let mut store = self.config.lock();
            store.read().extra
        };
        self.provider_from_snapshot(explicit_hint, agent_id, reg_agents, &cfg_extra)
    }

    pub(crate) fn provider_from_snapshot(
        &self,
        explicit_hint: Option<&str>,
        agent_id: &str,
        reg_agents: Option<&serde_json::Map<String, serde_json::Value>>,
        cfg_extra: &serde_json::Map<String, serde_json::Value>,
    ) -> Option<String> {
        md_providers::resolve_provider_chain(explicit_hint, agent_id, reg_agents, Some(cfg_extra))
            .or_else(|| self.provider_registry.first_installed().map(ToString::to_string))
    }

    pub fn sync_config_runtime(&self, cfg: &md_core::config::HarnessConfig) {
        self.breaker.lock().configure_from_harness(cfg);
        let paused_ids: Vec<String> = match cfg.extra.get("autoDeliveryPausedAgents") {
            Some(serde_json::Value::Object(map)) => map
                .iter()
                .filter_map(|(k, v)| v.as_bool().filter(|&b| b).map(|_| k.clone()))
                .collect(),
            Some(serde_json::Value::Array(arr)) => arr
                .iter()
                .filter_map(|v| v.as_str().map(ToString::to_string))
                .collect(),
            _ => Vec::new(),
        };
        self.control
            .lock()
            .replace_auto_delivery_pauses(&paused_ids);
    }

    pub fn clear_quota_pause_for(&self, agent_id: &str) {
        self.quota_paused_sessions
            .lock()
            .retain(|(aid, _)| aid != agent_id);
        self.supervisor
            .lock()
            .clear_quota_pause(agent_id, md_core::time::now_ms());
        let home = self.harness_home();
        let mut store = self.roster.lock();
        if let Some(mut snap) = store.read(home.as_deref()) {
            let mut changed = false;
            for item in &mut snap.agents {
                if item.get("id").and_then(|v| v.as_str()) == Some(agent_id)
                    && let Some(obj) = item.as_object_mut()
                    && obj.get("action").and_then(|v| v.as_str()) == Some("quota reached")
                {
                    obj.insert("action".to_string(), serde_json::json!("idle"));
                    changed = true;
                }
            }
            if changed {
                let _ = store.write(home.as_deref(), &snap);
            }
        }
    }

    #[cfg(test)]
    pub(crate) fn test_in(dir: &Path) -> Self {
        let pty = PtyManager::new();
        let submitter = PtySubmitter::with_timings(
            pty.clone(),
            md_pty::submitter::SubmitTimings::fast_for_test(),
        );
        let control = Arc::new(Mutex::new(ControlRegistry::new()));
        let breaker = Arc::new(Mutex::new(CircuitBreaker::new()));
        let hooks = HookEngine::new(control.clone(), breaker.clone(), "test-hook-token".into());
        let (events_tx, _) = broadcast::channel(512);
        Self {
            opencode_ui_flag: Some("--mini"),
            provider_registry: Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: None,
            port: 3110,
            data_dir: dir.to_path_buf(),
            config: Arc::new(Mutex::new(ConfigStore::new(dir))),
            db: Arc::new(Mutex::new(PersistStore::open_in_memory().unwrap())),
            roster: Arc::new(Mutex::new(RosterStore::new())),
            hive: Arc::new(Mutex::new(HiveManager::new(None))),
            control,
            breaker,
            wake_filing: Arc::new(Mutex::new(WakeFiling::new())),
            switch_clear: Arc::new(Mutex::new(SwitchClear::new())),
            asked_compact: Arc::new(Mutex::new(AskedCompact::new())),
            hooks,
            pty,
            submitter,
            probes: TerminalProbes::new(),
            ide: Arc::new(Mutex::new(IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: Arc::new(Mutex::new(md_integrations::secrets::SecretStore::open_in_memory())),
            broker: Arc::new(Mutex::new(md_integrations::secrets::IntegrationBroker::new())),
            webhooks: Arc::new(Mutex::new(md_integrations::webhooks::WebhookRegistry::open(None))),
            file_share: Arc::new(Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
            workers: Arc::new(Mutex::new(Vec::new())),
            workers_history: Arc::new(Mutex::new(Vec::new())),
            preserved_worktrees: Arc::new(Mutex::new(HashMap::new())),
            waiting_spawn_notices: Arc::new(Mutex::new(std::collections::HashSet::new())),
            ended_agents: Arc::new(Mutex::new(HashMap::new())),
            integrations_activity: Arc::new(Mutex::new(Vec::new())),
            hire_runner_ready: Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: Arc::new(Mutex::new(None)),
            reset_epoch: Arc::new(AtomicU64::new(load_reset_epoch(dir))),
            supervisor: Arc::new(Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
            quota_paused_sessions: Arc::new(Mutex::new(std::collections::HashSet::new())),
            wake_failures: Arc::new(Mutex::new(HashMap::new())),
            maintenance: Arc::new(tokio::sync::RwLock::new(())),
            recovery_lock: Default::default(),
            delivery: crate::delivery_actor::DeliveryCoordinator::new(),
            launching_agents: Default::default(),
            resident_creation: Default::default(),
            temp_launch_commands: Vec::new(),
            fleet_sync: crate::fleet_sync::FleetSyncCoordinator::new(),
            memory: crate::memory_automation::Automation::default(),
            events_tx,
        }
    }
}
