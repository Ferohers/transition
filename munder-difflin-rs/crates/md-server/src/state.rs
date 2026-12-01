use md_core::config::ConfigStore;
use md_db::PersistStore;
use md_hive::{
    breaker::CircuitBreaker,
    control::ControlRegistry,
    hooks::HookEngine,
    manager::HiveManager,
    roster::RosterStore,
    switch_clear::{AskedCompact, CodexSizeClear, SwitchClear},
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
use std::sync::atomic::{AtomicBool, AtomicU64};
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
    pub codex_size: Arc<Mutex<CodexSizeClear>>,
    pub codex_waiting: Arc<Mutex<HashMap<String, crate::codex_folders::WaitingFolder>>>,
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
    pub memory: crate::memory_automation::Automation,
    pub events_tx: broadcast::Sender<ServerEvent>,
}

impl AppState {
    pub fn emit(&self, channel: &str, payload: serde_json::Value) {
        let _ = self.events_tx.send(ServerEvent {
            channel: channel.to_string(),
            payload,
        });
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
        md_providers::resolve_provider_chain(explicit_hint, agent_id, reg_agents, Some(&cfg_extra))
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
}
