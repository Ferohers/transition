//! Version-aware provider capabilities, CLI probes, isolation plans,
//! log hygiene, and quota error parsing grounded in `docs/providers/PROVIDER_FACTS.md`.

pub mod adapter;
#[cfg(unix)]
pub mod antigravity_account;
pub mod antigravity_acp;
pub mod antigravity_effort;
pub mod antigravity_skills;
pub mod isolation;
pub mod log_hygiene;
pub mod mcp_evidence;
pub mod opencode_config;
pub mod opencode_mcp_auth;
pub mod opencode_settings;
pub mod opencode_session;
pub mod quota;
pub mod runner;

pub use adapter::{
    CliCommandSpec, ProviderCapabilities, ProviderRegistry, ProviderVersion, all_user_skill_dirs,
    apply_auto_mode_flags, blocking_stop_supported, capabilities_for, configured_office_provider,
    default_cli_command, expand_provider_skill_dirs, infer_provider_from_command,
    parse_version_output, resolve_provider_chain,
};

/// Returns whether a CLI is an enabled Munder Difflin agent engine.
/// Old provider adapters remain parseable for stored historical records, but
/// only OpenCode and Agy may be selected for a new office agent.
pub fn is_supported_office_provider(provider: &str) -> bool {
    matches!(
        md_core::domain::ProviderKind::parse(provider),
        Some(md_core::domain::ProviderKind::OpenCode | md_core::domain::ProviderKind::Antigravity)
    )
}
pub use isolation::{
    IsolationPlan, apply_isolation_plan, configure_antigravity_skill_workspace,
    global_opencode_db_path, opencode_log_path_for, plan_antigravity_isolation,
    plan_codex_isolation, plan_opencode_isolation,
};
pub use log_hygiene::{
    DEFAULT_KEEP_CRASH_LOGS, DEFAULT_KEEP_ROTATIONS, DEFAULT_MAX_LOG_BYTES, LogFileReport,
    LogHygieneReport, LogRotationOutcome, collect_log_health, prune_crashes_dir,
    rotate_log_if_needed,
};
pub use quota::{QuotaAlert, credit_exhausted_in_normalized_text, parse_opencode_quota_error_line};
pub use runner::{
    StructuredRunSpec, StructuredStreamEvent, build_structured_command, parse_structured_event_line,
};
