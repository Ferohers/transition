//! Operator-configured direct execution shortcuts for temp workers ("Settings → Temp Management").
//!
//! Shortcuts bypass ceremonial multi-stage temp steps (milestone `memory.md` checkpoints,
//! contradictory role-template calendar prose, starter brand-kit scans, and unnecessary Git
//! worktree preservation cycles) while preserving every security boundary (kernel sandbox,
//! `ControlRegistry`, protected control files, Brand Kit write lock, and broker token scoping).

use crate::state::AppState;
use md_core::config::HarnessConfig;
use md_core::repo_fs::is_safe_id;
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::path::Path;

pub const CONFIG_KEY: &str = "tempShortcuts";
const MAX_SHORTCUTS: usize = 32;
const MAX_TOOL_CALLS_CAP: u32 = 200;
const MAX_TOKEN_CAP: u64 = 2_000_000;

fn default_true() -> bool {
    true
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
#[serde(rename_all = "kebab-case")]
pub enum ShortcutOutputMode {
    /// API/text actions (e.g. LinkedIn post, quick research/slogan):
    /// runs in an ephemeral scratch dir without Git worktree ceremony and reports in `done`.
    #[default]
    Summary,
    /// Deliverable file actions (e.g. single-pass AGY image):
    /// writes directly to the target project workspace and verifies requested `--artifact` paths.
    File,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TempShortcut {
    pub id: String,
    pub label: String,
    #[serde(default = "default_true")]
    pub enabled: bool,
    #[serde(default)]
    pub built_in: bool,
    pub when_to_use: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub provider: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub agent_file: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub requires_integration: Option<String>,
    #[serde(default)]
    pub output_mode: ShortcutOutputMode,
    pub deliverable_contract: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub max_tool_calls: Option<u32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub token_cap: Option<u64>,
}

pub fn default_temp_shortcuts() -> Vec<TempShortcut> {
    vec![
        TempShortcut {
            id: "integration-post".to_string(),
            label: "Post via Integration".to_string(),
            enabled: true,
            built_in: true,
            when_to_use: "One-shot post or send through a configured Office broker integration (e.g. LinkedIn), with optional 1–2 quick web lookups if asked.".to_string(),
            provider: Some("opencode".to_string()),
            agent_file: Some("social-media-manager".to_string()),
            requires_integration: None,
            output_mode: ShortcutOutputMode::Summary,
            deliverable_contract: "Send once via $MD_BROKER_URL/i/<id> and return the exact posted text plus HTTP status/response body in your done summary. Do not create evidence folders, extra probe loops, or receipt files.".to_string(),
            max_tool_calls: Some(12),
            token_cap: Some(60_000),
        },
        TempShortcut {
            id: "agy-image".to_string(),
            label: "Create Image with AGY".to_string(),
            enabled: true,
            built_in: true,
            when_to_use: "Generate a standalone image, poster, banner, or social visual in one pass with Antigravity (AGY).".to_string(),
            provider: Some("antigravity".to_string()),
            agent_file: Some("graphic-designer".to_string()),
            requires_integration: None,
            output_mode: ShortcutOutputMode::File,
            deliverable_contract: "Render the finished artwork (including typography/wordmark) in one AGY pass to the requested output file path and return that path. Never run Python/Pillow crop or zoom scripts.".to_string(),
            max_tool_calls: Some(8),
            token_cap: Some(60_000),
        },
        TempShortcut {
            id: "quick-research".to_string(),
            label: "Quick Research, Slogan & Copy".to_string(),
            enabled: true,
            built_in: true,
            when_to_use: "Fast lookup, slogan, headline, or short copy (1–3 focused searches max) that does not need a multi-stage report.".to_string(),
            provider: None,
            agent_file: Some("research-analyst".to_string()),
            requires_integration: None,
            output_mode: ShortcutOutputMode::Summary,
            deliverable_contract: "Run at most 1–3 focused searches if needed, then return the concise answer, options, or sourced facts directly in your done summary.".to_string(),
            max_tool_calls: Some(10),
            token_cap: Some(50_000),
        },
    ]
}

fn clean_opt_id(raw: Option<String>) -> Option<String> {
    raw.map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty() && is_safe_id(s))
}

fn clean_opt_provider(raw: Option<String>) -> Option<String> {
    raw.as_deref()
        .and_then(md_core::domain::ProviderKind::parse)
        .filter(|kind| {
            matches!(
                kind,
                md_core::domain::ProviderKind::OpenCode | md_core::domain::ProviderKind::Antigravity
            )
        })
        .map(|kind| kind.as_str().to_string())
}

fn sanitize_shortcut(mut item: TempShortcut) -> Option<TempShortcut> {
    item.id = item.id.trim().to_ascii_lowercase();
    if item.id.is_empty() || item.id.len() > 48 || !is_safe_id(&item.id) {
        return None;
    }
    item.label = item.label.trim().chars().take(80).collect();
    if item.label.is_empty() {
        item.label = item.id.clone();
    }
    item.when_to_use = item.when_to_use.trim().chars().take(400).collect();
    item.deliverable_contract = item.deliverable_contract.trim().chars().take(500).collect();
    if item.deliverable_contract.is_empty() {
        item.deliverable_contract =
            "Complete the requested action directly and return a concise done summary.".to_string();
    }
    item.provider = clean_opt_provider(item.provider);
    item.agent_file = clean_opt_id(item.agent_file);
    item.requires_integration = clean_opt_id(item.requires_integration);
    item.max_tool_calls = item
        .max_tool_calls
        .filter(|&n| n > 0)
        .map(|n| n.min(MAX_TOOL_CALLS_CAP));
    item.token_cap = item
        .token_cap
        .filter(|&n| n > 0)
        .map(|n| n.min(MAX_TOKEN_CAP));
    Some(item)
}

/// Read the effective shortcut list from `config.extra["tempShortcuts"]`, falling back to the
/// 3 ON-by-default built-ins when unset. Preserves explicit operator toggles/edits.
pub fn resolve_shortcuts_from_config(cfg: &HarnessConfig) -> Vec<TempShortcut> {
    let Some(raw) = cfg.extra.get(CONFIG_KEY).and_then(Value::as_array) else {
        return default_temp_shortcuts();
    };
    let mut seen = std::collections::HashSet::new();
    let mut out = Vec::new();
    for entry in raw {
        if out.len() >= MAX_SHORTCUTS {
            break;
        }
        let Ok(parsed) = serde_json::from_value::<TempShortcut>(entry.clone()) else {
            continue;
        };
        if let Some(clean) = sanitize_shortcut(parsed)
            && seen.insert(clean.id.clone())
        {
            out.push(clean);
        }
    }
    out
}

/// Compact representation exposed in `fleet.json` -> `officeCapabilities.tempShortcuts`.
/// Only enabled shortcuts are exposed so God and Office stay strictly aligned.
pub fn fleet_shortcuts_summary(cfg: &HarnessConfig) -> Vec<Value> {
    resolve_shortcuts_from_config(cfg)
        .into_iter()
        .filter(|s| s.enabled)
        .map(|s| {
            json!({
                "id": s.id,
                "label": s.label,
                "whenToUse": s.when_to_use,
                "provider": s.provider,
                "agentFile": s.agent_file,
                "requiresIntegration": s.requires_integration,
                "outputMode": s.output_mode,
                "deliverableContract": s.deliverable_contract,
                "maxToolCalls": s.max_tool_calls,
                "tokenCap": s.token_cap,
            })
        })
        .collect()
}

/// Resolve and validate an explicit shortcut request from God/CLI.
/// Rejects unknown or disabled shortcuts rather than silently falling back.
pub fn resolve_enabled_shortcut(
    cfg: &HarnessConfig,
    shortcut_id: &str,
) -> Result<TempShortcut, String> {
    let id = shortcut_id.trim().to_ascii_lowercase();
    if id.is_empty() || !is_safe_id(&id) {
        return Err("Invalid temp shortcut ID.".to_string());
    }
    let all = resolve_shortcuts_from_config(cfg);
    let Some(found) = all.into_iter().find(|s| s.id == id) else {
        return Err(format!(
            "Unknown temp shortcut '{id}'. Check officeCapabilities.tempShortcuts in fleet.json."
        ));
    };
    if !found.enabled {
        return Err(format!(
            "Temp shortcut '{id}' is disabled in Settings → Temp Management. Run a normal temp or ask the operator to enable it."
        ));
    }
    Ok(found)
}

/// Validate that a shortcut's optional `requiresIntegration` is currently enabled in Office.
pub fn validate_shortcut_integration(state: &AppState, shortcut: &TempShortcut) -> Result<(), String> {
    let Some(ref req_id) = shortcut.requires_integration else {
        return Ok(());
    };
    let enabled = state
        .broker
        .lock()
        .list_records()
        .into_iter()
        .any(|r| r.enabled && r.id.eq_ignore_ascii_case(req_id));
    if enabled {
        Ok(())
    } else {
        Err(format!(
            "Temp shortcut '{}' requires enabled integration '{req_id}'. Enable it in Settings → Integrations first.",
            shortcut.id
        ))
    }
}

/// Validate and apply shortcut defaults during `md-hive temp` intake.
pub fn apply_managed_temp_shortcut(
    state: &AppState,
    cfg: &HarnessConfig,
    shortcut_id: Option<&str>,
    agent_file: &mut String,
    cwd: &str,
) -> Result<Option<TempShortcut>, crate::error::ApiError> {
    use crate::error::ApiError;
    let Some(raw) = shortcut_id.map(str::trim).filter(|s| !s.is_empty()) else {
        return Ok(None);
    };
    let shortcut = resolve_enabled_shortcut(cfg, raw)
        .map_err(|msg| ApiError::bad_request("shortcut_unavailable", msg))?;
    validate_shortcut_integration(state, &shortcut)
        .map_err(|msg| ApiError::conflict("shortcut_integration_disabled", msg))?;
    if agent_file.trim().is_empty()
        && let Some(ref tpl) = shortcut.agent_file
    {
        *agent_file = tpl.clone();
    }
    if shortcut.output_mode == ShortcutOutputMode::File && cwd.trim().is_empty() {
        return Err(ApiError::bad_request(
            "incomplete_temp_request",
            "Provide --cwd <project> for a file-output shortcut.",
        ));
    }
    Ok(Some(shortcut))
}

/// Resolve an optional `shortcut` field from a spawn request JSON, verifying enabled status
/// and any required integration in one place so `hive_spawn_hire.rs` stays lean.
pub fn resolve_spawn_shortcut(
    state: &AppState,
    cfg: &HarnessConfig,
    req: &Value,
) -> Result<Option<TempShortcut>, String> {
    let Some(raw) = req
        .get("shortcut")
        .and_then(Value::as_str)
        .map(str::trim)
        .filter(|s| !s.is_empty())
    else {
        return Ok(None);
    };
    let shortcut = resolve_enabled_shortcut(cfg, raw)?;
    validate_shortcut_integration(state, &shortcut)?;
    Ok(Some(shortcut))
}

/// Allocate an ephemeral scratch directory (`hive/agents/<worker_id>/scratch`) for summary-mode
/// shortcuts so they never create Git worktrees or trigger `[worker worktree preserved]` noise.
pub fn prepare_shortcut_scratch(
    hive_root: &Path,
    worker_id: &str,
) -> Result<std::path::PathBuf, String> {
    if !is_safe_id(worker_id) {
        return Err("Invalid worker ID for shortcut scratch workspace.".to_string());
    }
    let dir = hive_root.join("agents").join(worker_id).join("scratch");
    std::fs::create_dir_all(&dir)
        .map_err(|e| format!("Could not create shortcut scratch folder: {e}"))?;
    Ok(dir)
}

/// Lean bootstrap seed prompt for shortcut temps (no milestone/memory.md ceremony).
pub fn build_shortcut_seed_prompt(
    agent_id: &str,
    name: &str,
    cwd: &str,
    shortcut: &TempShortcut,
) -> String {
    let budget_line = match shortcut.max_tool_calls {
        Some(n) => format!("- Tool budget: at most {n} tool calls. Stay direct and finish cleanly.\n"),
        None => String::new(),
    };
    format!(
        "[DIRECT TEMP SHORTCUT: {label} (`{sid}`)]\n\
         Your AGENT_ID is `{agent_id}` (name: {name}). Workspace: `{cwd}`.\n\
         - Execute ONLY the job below directly. Do NOT inspect brandkit, prior receipts, COMMANDS.md, or write memory.md milestone checkpoints unless the brief explicitly asks.\n\
         - Do NOT create extra evidence folders, probe loops, or unrequested files.\n\
         {budget_line}\
         - Done contract: {contract}",
        label = shortcut.label,
        sid = shortcut.id,
        contract = shortcut.deliverable_contract,
    )
}

/// Lean job prompt for shortcut temps (skips contradictory Role/Goal boilerplate and unrelated skill dumps).
pub fn build_shortcut_job_prompt(
    write_guidance: &str,
    requester: &str,
    worker_objective: &str,
    worker_id: &str,
    shortcut: &TempShortcut,
    completion: &str,
) -> String {
    let integration_hint = shortcut
        .requires_integration
        .as_deref()
        .map(|id| {
            format!(
                "\nIntegration: `{id}` via `$MD_BROKER_URL/i/{id}` with `Authorization: Bearer $MD_BROKER_TOKEN` (check `GET $MD_BROKER_URL/integrations` only if unsure of exact fields)."
            )
        })
        .unwrap_or_default();
    let budget_note = shortcut
        .max_tool_calls
        .map(|n| format!(" Keep under {n} tool calls."))
        .unwrap_or_default();
    format!(
        "{write_guidance}\n[DIRECT SHORTCUT `{sid}` from {requester}] {worker_objective}{integration_hint}\n\
         Your AGENT_ID is `{worker_id}`.{budget_note}\n\
         Done contract: {contract}\n\
         Skip milestone checkpoints, brand-kit scans, and unrequested files.\n\
         {completion}",
        sid = shortcut.id,
        contract = shortcut.deliverable_contract,
    )
}

/// True when a PreToolUse invocation is writing the worker's own completion outbox message
/// (always permitted even after hitting `max_tool_calls` so the worker can finish cleanly).
fn is_worker_done_write(agent_id: &str, payload: &Value) -> bool {
    let tool = payload["tool_name"]
        .as_str()
        .unwrap_or("")
        .to_ascii_lowercase();
    if tool == "hive_send" {
        return true;
    }
    let input = &payload["tool_input"];
    let raw_path = ["filePath", "file_path", "path"]
        .iter()
        .find_map(|k| input[*k].as_str())
        .or_else(|| input["command"].as_str())
        .unwrap_or("");
    let marker = format!("agents/{agent_id}/outbox/");
    raw_path.contains(&marker) && raw_path.contains("done-")
}

/// Enforce the per-shortcut `maxToolCalls` hard cap on `PreToolUse`.
/// Returns `Some(reason)` to deny further exploratory tool calls once the cap is exceeded.
pub fn enforce_tool_call_cap(
    state: &AppState,
    agent_id: &str,
    payload: &Value,
) -> Option<String> {
    if is_worker_done_write(agent_id, payload) {
        return None;
    }
    let mut workers = state.workers.lock();
    let worker = workers.iter_mut().find(|w| w.worker_id == agent_id)?;
    let limit = worker.max_tool_calls.filter(|&n| n > 0)?;
    if worker.tool_calls_used >= limit {
        let sid = worker.shortcut_id.as_deref().unwrap_or("direct");
        return Some(format!(
            "Shortcut '{sid}' reached its {limit}-tool-call limit. Stop exploring and finish now by writing your concise done summary."
        ));
    }
    worker.tool_calls_used = worker.tool_calls_used.saturating_add(1);
    None
}

/// Clean up an ephemeral shortcut scratch directory (`hive/agents/<id>/scratch`) after exit.
pub fn cleanup_shortcut_scratch(hive_root: &Path, worker_id: &str, cwd: &str) {
    if !is_safe_id(worker_id) {
        return;
    }
    let expected = hive_root.join("agents").join(worker_id).join("scratch");
    if Path::new(cwd) == expected && expected.is_dir() {
        let _ = std::fs::remove_dir_all(&expected);
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn defaults_are_on_and_exposed_in_fleet_summary() {
        let cfg = HarnessConfig::default();
        let list = resolve_shortcuts_from_config(&cfg);
        assert_eq!(list.len(), 3);
        assert!(list.iter().all(|s| s.enabled));
        let summary = fleet_shortcuts_summary(&cfg);
        assert_eq!(summary.len(), 3);
        assert_eq!(summary[0]["id"], "integration-post");
        assert_eq!(summary[1]["id"], "agy-image");
        assert_eq!(summary[2]["id"], "quick-research");
    }

    #[test]
    fn disabled_or_unknown_shortcut_is_rejected() {
        let mut cfg = HarnessConfig::default();
        let mut list = default_temp_shortcuts();
        list[0].enabled = false;
        cfg.extra
            .insert(CONFIG_KEY.to_string(), serde_json::to_value(&list).unwrap());

        assert!(resolve_enabled_shortcut(&cfg, "integration-post").is_err());
        assert!(resolve_enabled_shortcut(&cfg, "nonexistent").is_err());
        assert!(resolve_enabled_shortcut(&cfg, "agy-image").is_ok());
        assert_eq!(fleet_shortcuts_summary(&cfg).len(), 2);
    }

    #[test]
    fn sanitize_strips_legacy_providers_and_clamps_caps() {
        let mut cfg = HarnessConfig::default();
        cfg.extra.insert(
            CONFIG_KEY.to_string(),
            json!([
                {
                    "id": "custom-post",
                    "label": "Custom Post",
                    "enabled": true,
                    "whenToUse": "Post update",
                    "provider": "claude",
                    "deliverableContract": "Return status",
                    "maxToolCalls": 9999,
                    "tokenCap": 99999999
                }
            ]),
        );
        let list = resolve_shortcuts_from_config(&cfg);
        assert_eq!(list.len(), 1);
        assert_eq!(list[0].provider, None);
        assert_eq!(list[0].max_tool_calls, Some(MAX_TOOL_CALLS_CAP));
        assert_eq!(list[0].token_cap, Some(MAX_TOKEN_CAP));
    }

    #[test]
    fn shortcut_prompts_omit_milestone_and_brandkit_bloat() {
        let shortcut = &default_temp_shortcuts()[0];
        let seed = build_shortcut_seed_prompt("worker-x", "Temp", "/tmp/scratch", shortcut);
        assert!(seed.contains("DIRECT TEMP SHORTCUT"));
        assert!(seed.contains("Do NOT inspect brandkit"));
        assert!(seed.contains("at most 12 tool calls"));
        assert!(!seed.contains("after each meaningful milestone"));
    }

    #[test]
    fn done_outbox_write_is_exempt_from_tool_call_cap() {
        let payload = json!({
            "tool_name": "write",
            "tool_input": {
                "filePath": "/Users/test/hive/agents/worker-fast/outbox/done-worker-fast.json"
            }
        });
        assert!(is_worker_done_write("worker-fast", &payload));
        let other = json!({
            "tool_name": "bash",
            "tool_input": { "command": "ls -la /Users/test/hive/projects/brandkit" }
        });
        assert!(!is_worker_done_write("worker-fast", &other));
    }

    #[test]
    fn enforce_tool_call_cap_blocks_after_limit_but_allows_done_outbox() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("shortcut-tool-cap");
        state.workers.lock().push(crate::state::WorkerRecord {
            worker_id: "worker-fast".into(),
            req_id: "fast".into(),
            pty_id: "pty-worker-fast".into(),
            name: "Fast Temp".into(),
            job: "Post update".into(),
            cwd: home.to_string_lossy().into_owned(),
            base_branch: "main".into(),
            provider: "opencode".into(),
            model: None,
            command: "opencode".into(),
            started_at: 1,
            token_cap: Some(60_000),
            has_slack: false,
            releasing: false,
            worktree: None,
            effort: None,
            requested_by: "god".into(),
            clone_of: None,
            template_applied: false,
            peak_tokens: 0,
            shortcut_id: Some("integration-post".into()),
            max_tool_calls: Some(2),
            tool_calls_used: 0,
        });
        let probe = json!({"tool_name": "bash", "tool_input": {"command": "echo hi"}});
        assert!(enforce_tool_call_cap(&state, "worker-fast", &probe).is_none());
        assert!(enforce_tool_call_cap(&state, "worker-fast", &probe).is_none());
        let denied = enforce_tool_call_cap(&state, "worker-fast", &probe);
        assert!(denied.is_some(), "3rd tool call must be blocked by max_tool_calls=2");
        let done_write = json!({
            "tool_name": "write",
            "tool_input": {"filePath": format!("{}/hive/agents/worker-fast/outbox/done-worker-fast.json", home.display())}
        });
        assert!(
            enforce_tool_call_cap(&state, "worker-fast", &done_write).is_none(),
            "final done outbox write must remain allowed after tool cap"
        );
        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn apply_managed_temp_shortcut_enforces_mode_and_fills_template() {
        let (dir, _home, state) = crate::routes_hive::tests::hive_test_state("shortcut-intake");
        let cfg = state.config.lock().read();

        let mut agent_file = String::new();
        let sc = apply_managed_temp_shortcut(&state, &cfg, Some("integration-post"), &mut agent_file, "")
            .expect("summary shortcut allows empty cwd")
            .expect("shortcut resolved");
        assert_eq!(sc.id, "integration-post");
        assert_eq!(agent_file, "social-media-manager");

        let mut img_tpl = String::new();
        let err = apply_managed_temp_shortcut(&state, &cfg, Some("agy-image"), &mut img_tpl, "");
        assert!(err.is_err(), "file shortcut must require cwd");

        let ok_img = apply_managed_temp_shortcut(&state, &cfg, Some("agy-image"), &mut img_tpl, "/tmp/proj");
        assert!(ok_img.is_ok());
        assert_eq!(img_tpl, "graphic-designer");

        std::fs::remove_dir_all(dir).ok();
    }

    #[test]
    fn scratch_dir_lifecycle_is_scoped_to_worker() {
        let root = std::env::temp_dir().join(format!("md-shortcut-scratch-{}", uuid::Uuid::new_v4()));
        let scratch = prepare_shortcut_scratch(&root, "worker-clean").unwrap();
        assert!(scratch.is_dir());
        std::fs::write(scratch.join("tmp.txt"), "ok").unwrap();
        cleanup_shortcut_scratch(&root, "worker-clean", &scratch.to_string_lossy());
        assert!(!scratch.exists());
        std::fs::remove_dir_all(root).ok();
    }
}
