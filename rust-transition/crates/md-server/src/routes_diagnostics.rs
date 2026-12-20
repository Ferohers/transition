//! Diagnostics & Advance Tab endpoints (`/api/v1/diagnostics/flow`, `prune-logs`, `/api/v1/agents/{id}/recover`).

use axum::{
    Json, Router,
    extract::{Path, Query, State},
    routing::{get, post},
};
use md_core::domain::{
    AgentFsmState, FlowHealthLevel, FlowNodeHealth, FlowTrace,
};
use md_core::repo_fs::is_safe_id;
use md_core::time::now_ms;
use md_hive::supervisor::{
    AgentRuntimeState, DEFAULT_MCP_WARN_MS, PolicyActionRecord,
};
use serde::{Deserialize, Serialize};
use serde_json::{Value, json};
use std::collections::{HashMap, HashSet};
use std::path::PathBuf;

use crate::state::AppState;
use crate::routes_hive_orchestration::coordination_health;

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct FlowHealthSnapshot {
    pub ok: bool,
    pub generated_at_ms: u64,
    pub overall: FlowHealthLevel,
    pub god_healthy: bool,
    pub nodes: Vec<FlowNodeHealth>,
    pub agents: Vec<AgentRuntimeState>,
    pub traces: Vec<FlowTrace>,
    pub policy_actions: Vec<PolicyActionRecord>,
}

fn worse(a: FlowHealthLevel, b: FlowHealthLevel) -> FlowHealthLevel {
    match (a, b) {
        (FlowHealthLevel::Red, _) | (_, FlowHealthLevel::Red) => FlowHealthLevel::Red,
        (FlowHealthLevel::Yellow, _) | (_, FlowHealthLevel::Yellow) => FlowHealthLevel::Yellow,
        _ => FlowHealthLevel::Green,
    }
}

pub(crate) fn collect_configured_mcp_ids(cfg_extra: &serde_json::Map<String, Value>) -> Vec<String> {
    let mut ids = HashSet::new();
    if let Some(defs) = cfg_extra.get("mcpDefaults").and_then(Value::as_object) {
        for (name, v) in defs {
            let enabled = v.as_bool().or_else(|| v.get("enabled").and_then(Value::as_bool));
            if enabled == Some(true) {
                ids.insert(name.clone());
            }
        }
    }
    if let Some(agent_mcp) = cfg_extra.get("agentMcp").and_then(Value::as_object) {
        for (_, per_agent) in agent_mcp {
            if let Some(map) = per_agent.as_object() {
                for (name, v) in map {
                    let enabled = v
                        .as_bool()
                        .or_else(|| v.get("enabled").and_then(Value::as_bool));
                    if enabled == Some(true) {
                        ids.insert(name.clone());
                    }
                }
            }
        }
    }
    let mut out: Vec<String> = ids.into_iter().collect();
    out.sort();
    out
}

/// Builds a full 8-node health + trace snapshot for the Advance Tab and `system:flowHealth` pushes.
pub fn build_flow_health_snapshot(state: &AppState) -> FlowHealthSnapshot {
    let user_home = dirs::home_dir();
    build_flow_health_snapshot_for(state, user_home.as_deref())
}

pub fn build_flow_health_snapshot_for(
    state: &AppState,
    user_home: Option<&std::path::Path>,
) -> FlowHealthSnapshot {
    let now = now_ms();
    let home = state.harness_home();
    let cfg = {
        let mut store = state.config.lock();
        store.read()
    };

    state.sync_hive_home();
    let (reg, (tasks_val, available), unread_total) = {
        let mut hive = state.hive.lock();
        let reg = hive.registry();
        let tasks = hive.monitored_tasks();
        let mut unread = 0usize;
        if let Some(agents) = reg.get("agents").and_then(Value::as_object) {
            for id in agents.keys() {
                unread += hive.inbox(id).len();
            }
        }
        (reg, tasks, unread)
    };

    let tasks = tasks_val["tasks"].as_array().map(Vec::as_slice).unwrap_or_default();
    let mut doing_count = 0usize;
    let mut blocked_count = 0usize;
    let mut stopped_count = 0usize;
    let mut stopping_count = 0usize;
    let mut open_human_qa = 0usize;
    for t in tasks {
        let status = t.get("status").and_then(Value::as_str);
        match status {
            Some("doing") => doing_count += 1,
            Some("blocked") => {
                blocked_count += 1;
                if md_hive::dag::task_is_stopped(t) {
                    if t["stopPending"] == true {
                        stopping_count += 1;
                    } else {
                        stopped_count += 1;
                    }
                }
            }
            _ => {}
        }
        if !matches!(status, Some("done" | "cancelled" | "canceled" | "archived"))
            && let Some(qa) = t.get("humanQA").and_then(Value::as_array)
        {
            open_human_qa += qa
                .iter()
                .filter(|q| q.get("a").is_none() && q.get("dismissedAt").is_none())
                .count();
        }
    }

    let ptys = state.pty.list();
    let is_active = |id: &str| reg["agents"][id]["archived"] != true;
    let (sup_agents, traces, policy_actions, god_degraded, stalled_mcp) = {
        let sup = state.supervisor.lock();
        let mcp_stalls: Vec<(String, String, u64)> = sup
            .active_mcp_stalls(now, DEFAULT_MCP_WARN_MS)
            .into_iter()
            .filter(|(st, _)| is_active(&st.agent_id))
            .filter_map(|(st, elapsed)| {
                st.active_tool
                    .as_ref()
                    .map(|t| (st.agent_id.clone(), t.tool_name.clone(), elapsed))
            })
            .collect();
        (
            sup.agent_states().into_iter().filter(|agent| is_active(&agent.agent_id)).collect::<Vec<_>>(),
            sup.traces(),
            sup.policy_actions(),
            sup.god_degraded_reason().map(ToString::to_string),
            mcp_stalls,
        )
    };

    let broker_enabled: Vec<String> = {
        let broker = state.broker.lock();
        broker
            .list_records()
            .into_iter()
            .filter(|r| r.enabled)
            .map(|r| r.id.clone())
            .collect()
    };
    let mut configured_mcp = collect_configured_mcp_ids(&cfg.extra);
    for id in crate::hive_bootstrap::read_global_opencode_mcp_servers().into_keys() {
        if !configured_mcp.iter().any(|x| x.eq_ignore_ascii_case(&id)) { configured_mcp.push(id); }
    }
    configured_mcp.sort();

    let log_health = md_providers::collect_log_health(
        home.as_deref(),
        user_home,
        md_providers::DEFAULT_MAX_LOG_BYTES,
    );

    // 1. Server & Storage
    let server_node = FlowNodeHealth {
        id: "server_storage".to_string(),
        label: "Server & Storage".to_string(),
        level: if home.is_some() {
            FlowHealthLevel::Green
        } else {
            FlowHealthLevel::Yellow
        },
        reason: if let Some(ref h) = home {
            format!("Office mounted at {}", h.display())
        } else {
            "No office folder selected yet".to_string()
        },
        updated_at_ms: now,
        metrics: Some(json!({ "harnessHome": home })),
    };

    // 2. Provider CLI & Version Probe
    let reg_agents = reg.get("agents").and_then(Value::as_object);
    let office_provider = md_providers::configured_office_provider(&cfg.extra, reg_agents)
        .or_else(|| state.provider_registry.first_installed().map(ToString::to_string));
    let probed = state.provider_registry.all_capabilities();
    let installed_count = probed.iter().filter(|c| c.detected_version.is_some()).count();
    let cli_node = match office_provider.as_deref() {
        Some(p) => {
            let caps = state.provider_registry.capabilities(p);
            if let Some(ref ver) = caps.detected_version {
                FlowNodeHealth {
                    id: "provider_cli".to_string(),
                    label: "Provider CLI".to_string(),
                    level: FlowHealthLevel::Green,
                    reason: format!("{} v{}.{}.{} active", caps.display_name, ver.major, ver.minor, ver.patch),
                    updated_at_ms: now,
                    metrics: Some(json!({ "active": p, "installedCount": installed_count })),
                }
            } else {
                FlowNodeHealth {
                    id: "provider_cli".to_string(),
                    label: "Provider CLI".to_string(),
                    level: FlowHealthLevel::Yellow,
                    reason: format!("Active provider '{p}' did not report --version ({installed_count} other CLIs detected)"),
                    updated_at_ms: now,
                    metrics: Some(json!({ "active": p, "installedCount": installed_count })),
                }
            }
        }
        None => FlowNodeHealth {
            id: "provider_cli".to_string(),
            label: "Provider CLI".to_string(),
            level: if installed_count > 0 {
                FlowHealthLevel::Yellow
            } else {
                FlowHealthLevel::Red
            },
            reason: if installed_count > 0 {
                "godProvider not set in config".to_string()
            } else {
                "No supported agent CLI detected on PATH".to_string()
            },
            updated_at_ms: now,
            metrics: Some(json!({ "installedCount": installed_count })),
        },
    };

    // 3. Queue & Task DAG Router
    let (outbound, queue_issues) = {
        let db = state.db.lock();
        let counts = db.outbound_health(crate::delivery_actor::NATIVE_ADMISSION_PROOF);
        let issues = if counts.as_ref().is_ok_and(|(c, _)| c[2] + c[3] > 0) {
            db.queue_issues().ok()
        } else {
            Some(Vec::new())
        };
        (counts, issues)
    };
    let coordination = coordination_health::observe(&tasks_val, available, outbound.as_ref().ok().map(|v| v.0));
    let ([queued, delivering, uncertain, stuck], last_native_admission) = outbound.unwrap_or_default();
    let queue_node = {
        let waiting = blocked_count - stopped_count - stopping_count;
        let (level, mut reason) = if let Some(reason) = coordination.reason() {
            (coordination.level, reason)
        } else if open_human_qa > 0 {
            (
                FlowHealthLevel::Yellow,
                format!("Waiting on {open_human_qa} humanQA question(s) · {waiting} blocked"),
            )
        } else if stopping_count > 0 {
            (FlowHealthLevel::Yellow, format!("{stopping_count} pending task stop(s)"))
        } else if waiting > 0 {
            (
                FlowHealthLevel::Yellow,
                format!("{waiting} blocked task(s) · {doing_count} doing · {unread_total} unread mail"),
            )
        } else {
            (
                FlowHealthLevel::Green,
                format!("{queued} queued · {delivering} delivering · {doing_count} active task(s)"),
            )
        };
        if stopped_count > 0 {
            reason.push_str(&format!(" · {stopped_count} stopped"));
        }
        FlowNodeHealth {
            id: "queue_dag".to_string(),
            label: "Queue & Task DAG".to_string(),
            level,
            reason,
            updated_at_ms: now,
            metrics: Some(json!({
                "doing": doing_count,
                "blocked": blocked_count,
                "stopped": stopped_count,
                "stopping": stopping_count,
                "openHumanQA": open_human_qa,
                "unreadMail": unread_total,
                "queued": queued,
                "delivering": delivering,
                "stuck": stuck, "uncertain": uncertain,
                "queueIssues": queue_issues,
                "coordination": coordination,
            })),
        }
    };

    // 4. Runner, native session delivery, and PTY
    let crashed_agents: Vec<&str> = sup_agents
        .iter()
        .filter(|a| a.fsm == AgentFsmState::Crashed)
        .map(|a| a.agent_id.as_str())
        .collect();
    let (native_running, native_unavailable) = state.delivery.native.process_health(&state.pty);
    let (runner_level, runner_reason) = if let Some(ref reason) = god_degraded {
        (FlowHealthLevel::Red, format!("Orchestrator degraded: {reason}"))
    } else if native_unavailable > 0 {
        (
            FlowHealthLevel::Yellow,
            format!("{native_unavailable} OpenCode API service(s) unavailable"),
        )
    } else if !crashed_agents.is_empty() {
        (
            FlowHealthLevel::Yellow,
            format!("Crashed agent(s): {}", crashed_agents.join(", ")),
        )
    } else if native_running > 0 {
        (
            FlowHealthLevel::Green,
            format!("{native_running} OpenCode API session(s) · {} live terminals", ptys.len()),
        )
    } else {
        (FlowHealthLevel::Green, format!("{} live PTY session(s)", ptys.len()))
    };
    let runner_node = FlowNodeHealth {
        id: "runner_pty".to_string(),
        label: "Runner & PTY".to_string(),
        level: runner_level,
        reason: runner_reason,
        updated_at_ms: now,
        metrics: Some(json!({
            "livePtys": ptys.len(),
            "nativeOpenCodeSessions": native_running,
            "nativeOpenCodeUnavailable": native_unavailable,
            "lastOpenCodeAdmissionAtMs": last_native_admission,
            "agentSandbox": cfg.extra.get("agentSandbox").and_then(Value::as_bool).unwrap_or(true) && md_providers::sandbox::sandbox_runtime_available(),
            "crashed": crashed_agents,
        })),
    };

    // 5. Hook Bridge
    let recent_hook_age = sup_agents
        .iter()
        .map(|a| a.last_hook_at_ms)
        .max()
        .unwrap_or(0);
    let hook_node = FlowNodeHealth {
        id: "hook_bridge".to_string(),
        label: "Hook Bridge".to_string(),
        level: if recent_hook_age > 0 || ptys.is_empty() {
            FlowHealthLevel::Green
        } else {
            FlowHealthLevel::Yellow
        },
        reason: if recent_hook_age > 0 {
            format!("Last hook event {}s ago", now.saturating_sub(recent_hook_age) / 1000)
        } else if ptys.is_empty() {
            "Ready (no running agents yet)".to_string()
        } else {
            "Agents spawned; waiting for first hook callback".to_string()
        },
        updated_at_ms: now,
        metrics: Some(json!({ "lastHookAtMs": recent_hook_age })),
    };

    // 6. MCP & Integration Broker
    let mcp_node = if !stalled_mcp.is_empty() {
        let any_red = stalled_mcp.iter().any(|(_, _, ms)| *ms >= 120_000);
        let details: Vec<String> = stalled_mcp
            .iter()
            .map(|(aid, tool, ms)| format!("{aid}:{tool} ({}s)", ms / 1000))
            .collect();
        FlowNodeHealth {
            id: "mcp_broker".to_string(),
            label: "MCP & Broker".to_string(),
            level: if any_red {
                FlowHealthLevel::Red
            } else {
                FlowHealthLevel::Yellow
            },
            reason: format!("Stalled MCP call(s): {}", details.join(", ")),
            updated_at_ms: now,
            metrics: Some(json!({
                "brokerEnabled": broker_enabled,
                "configuredMcp": configured_mcp,
                "stalled": stalled_mcp,
            })),
        }
    } else {
        let mut connected_set = std::collections::BTreeSet::new();
        if let Some(agents_obj) = reg_agents {
            for (aid, info) in agents_obj {
                if aid == "god"
                    || info.get("isGod").and_then(Value::as_bool) == Some(true)
                    || info.get("archived").and_then(Value::as_bool) == Some(true)
                {
                    continue;
                }
                let (observations, _) = collect_opencode_observations_map(state, aid);
                for (srv_id, obs) in observations {
                    if obs.get("status").and_then(Value::as_str) == Some("connected") {
                        connected_set.insert(srv_id);
                    }
                }
            }
        }
        let connected_mcp: Vec<String> = connected_set.into_iter().collect();
        let reason = if connected_mcp.is_empty() {
            format!(
                "{} broker integration(s) · {} MCP selection(s) configured · live connections unverified",
                broker_enabled.len(),
                configured_mcp.len()
            )
        } else {
            format!(
                "{} broker integration(s) · {} MCP connected ({} configured)",
                broker_enabled.len(),
                connected_mcp.len(),
                configured_mcp.len()
            )
        };
        FlowNodeHealth {
            id: "mcp_broker".to_string(),
            label: "MCP & Broker".to_string(),
            level: FlowHealthLevel::Green,
            reason,
            updated_at_ms: now,
            metrics: Some(json!({
                "brokerEnabled": broker_enabled,
                "configuredMcp": configured_mcp,
                "connectedMcp": connected_mcp,
            })),
        }
    };

    // 7. LLM Stream & Quota Guard
    let quota_paused: Vec<&AgentRuntimeState> = sup_agents
        .iter()
        .filter(|a| a.fsm == AgentFsmState::QuotaPaused)
        .collect();
    let breaker_halted: Vec<&AgentRuntimeState> = sup_agents
        .iter()
        .filter(|a| a.fsm == AgentFsmState::BreakerHalted)
        .collect();
    let quota_node = if !quota_paused.is_empty() || !breaker_halted.is_empty() {
        let mut reasons = Vec::new();
        for q in &quota_paused {
            reasons.push(format!(
                "{} quota paused ({})",
                q.agent_id,
                q.quota_reason.as_deref().unwrap_or("limit reached")
            ));
        }
        for b in &breaker_halted {
            reasons.push(format!(
                "{} breaker halted ({})",
                b.agent_id,
                b.breaker_reason.as_deref().unwrap_or("cap hit")
            ));
        }
        FlowNodeHealth {
            id: "llm_quota".to_string(),
            label: "LLM Quota & Breaker".to_string(),
            level: FlowHealthLevel::Red,
            reason: reasons.join(" · "),
            updated_at_ms: now,
            metrics: Some(json!({
                "quotaPausedCount": quota_paused.len(),
                "breakerHaltedCount": breaker_halted.len(),
            })),
        }
    } else {
        FlowNodeHealth {
            id: "llm_quota".to_string(),
            label: "LLM Quota & Breaker".to_string(),
            level: FlowHealthLevel::Green,
            reason: "All active sessions within quota & token caps".to_string(),
            updated_at_ms: now,
            metrics: Some(json!({ "quotaPausedCount": 0, "breakerHaltedCount": 0 })),
        }
    };

    // 8. Log Hygiene
    let bloated: Vec<String> = log_health
        .files
        .iter()
        .filter(|f| f.needs_rotation)
        .map(|f| format!("{} ({:.1} MB)", f.name, (f.bytes as f64) / (1024.0 * 1024.0)))
        .collect();
    let log_node = FlowNodeHealth {
        id: "log_hygiene".to_string(),
        label: "Log Hygiene".to_string(),
        level: if bloated.is_empty() {
            FlowHealthLevel::Green
        } else {
            FlowHealthLevel::Yellow
        },
        reason: if bloated.is_empty() {
            format!(
                "Logs bounded ({:.1} MB total · {} crash dump(s))",
                (log_health.total_bytes as f64) / (1024.0 * 1024.0),
                log_health.crash_count
            )
        } else {
            format!("Oversized logs need rotation: {}", bloated.join(", "))
        },
        updated_at_ms: now,
        metrics: serde_json::to_value(&log_health).ok(),
    };

    let nodes = vec![
        server_node,
        cli_node,
        queue_node,
        runner_node,
        hook_node,
        mcp_node,
        quota_node,
        log_node,
    ];
    let overall = nodes
        .iter()
        .fold(FlowHealthLevel::Green, |acc, n| worse(acc, n.level));

    FlowHealthSnapshot {
        ok: true,
        generated_at_ms: now,
        overall,
        god_healthy: god_degraded.is_none(),
        nodes,
        agents: sup_agents,
        traces,
        policy_actions,
    }
}

pub fn emit_flow_health(state: &AppState) {
    let snap = build_flow_health_snapshot(state);
    if let Ok(val) = serde_json::to_value(&snap) {
        state.emit("system:flowHealth", val);
    }
}

async fn get_flow_diagnostics(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let snap = build_flow_health_snapshot(&state);
        Json(serde_json::to_value(snap).unwrap_or_else(|_| json!({ "ok": false })))
    })
    .await
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct WorkspaceTaskDiagnostic {
    id: String,
    office_workspace: Option<String>,
    artifact_paths: Vec<PathBuf>,
    workspace_mismatch: bool,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct AgentWorkspaceDiagnostic {
    id: String,
    name: String,
    is_god: bool,
    assigned_workspace: Option<String>,
    session_workspace: Option<String>,
    write_workspace: Option<PathBuf>,
    issues: Vec<&'static str>,
    tasks: Vec<WorkspaceTaskDiagnostic>,
}

async fn get_workspace_diagnostics(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        state.sync_hive_home();
        let home = state.harness_home();
        let (registry, ledger) = {
            let mut hive = state.hive.lock();
            (hive.registry(), hive.tasks())
        };
        let mut sessions: HashMap<_, _> = state.pty.list().into_iter()
            .map(|entry| (entry.id, entry.cwd))
            .collect();
        for worker in state.workers.lock().iter().filter(|worker| worker.command.starts_with("structured:") && !worker.releasing) {
            sessions.entry(worker.pty_id.clone()).or_insert_with(|| worker.cwd.clone());
        }
        let mut tasks_by_agent: HashMap<&str, Vec<&Value>> = HashMap::new();
        for task in ledger["tasks"].as_array().into_iter().flatten()
            .filter(|task| md_hive::dag::task_accepts_human_qa(task))
        {
            if let Some(assignee) = task["assignee"].as_str() {
                tasks_by_agent.entry(assignee).or_default().push(task);
            }
        }

        let mut agents = Vec::new();
        for (id, agent) in registry["agents"].as_object().into_iter().flatten() {
            if agent["archived"] == true && !tasks_by_agent.contains_key(id.as_str()) {
                continue;
            }
            let assigned_workspace = agent["cwd"].as_str().filter(|cwd| !cwd.is_empty());
            let session_workspace = sessions.get(&format!("pty-{id}")).cloned();
            let write_workspace = state.hooks.agent_project(id);
            let canonical = |cwd: &str| md_core::config::expand_tilde(cwd).canonicalize().ok();
            let assigned = assigned_workspace.and_then(canonical);
            let session = session_workspace.as_deref().and_then(canonical);
            let mut issues = Vec::new();
            if assigned.is_none() {
                issues.push("Office has no accessible assigned workspace.");
            }
            if session_workspace.is_some() && (session.is_none() || session != assigned) {
                issues.push("The running session opened in a different or unavailable workspace.");
            }
            if session_workspace.is_some() && (write_workspace.is_none() || write_workspace != session) {
                issues.push("The write policy does not match the running session.");
            }

            let tasks = tasks_by_agent.remove(id.as_str()).into_iter().flatten()
                .filter_map(|task| {
                    let task_id = task["id"].as_str()?;
                    let office_workspace = task["cwd"].as_str().filter(|cwd| !cwd.is_empty());
                    let actual = office_workspace.and_then(canonical);
                    let workspace_mismatch = actual.is_none() || actual != assigned
                        || (session_workspace.is_some() && (actual != session || actual != write_workspace));
                    let artifact_paths = md_hive::dag::extract_string_list(task, &["expectedArtifacts"])
                        .iter().map(|path| crate::routes_hive_orchestration::resolve_artifact_path(
                            home.as_deref(), office_workspace, path,
                        ))
                        .collect();
                    Some(WorkspaceTaskDiagnostic {
                        id: task_id.to_owned(),
                        office_workspace: office_workspace.map(str::to_owned),
                        artifact_paths,
                        workspace_mismatch,
                    })
                })
                .collect();
            agents.push(AgentWorkspaceDiagnostic {
                id: id.clone(),
                name: agent["name"].as_str().unwrap_or(id).to_owned(),
                is_god: id == "god",
                assigned_workspace: assigned_workspace.map(str::to_owned),
                session_workspace,
                write_workspace,
                issues,
                tasks,
            });
        }
        agents.sort_by(|a, b| b.is_god.cmp(&a.is_god).then_with(|| a.name.cmp(&b.name)));
        match crate::resident_reassignment::snapshot(&state) {
            Ok(reassignments) => Json(json!({ "ok": true, "agents": agents, "reassignments": reassignments })),
            Err(error) => Json(json!({ "ok": false, "error": error.message })),
        }
    })
    .await
}

pub fn prune_logs_for(state: &AppState, user_home: Option<&std::path::Path>) -> Value {
    let home = state.harness_home();
    let oc_log = md_providers::opencode_log_path_for(home.as_deref(), user_home);
    let oc_rotated = md_providers::rotate_log_if_needed(
        &oc_log,
        md_providers::DEFAULT_MAX_LOG_BYTES,
        md_providers::DEFAULT_KEEP_ROTATIONS,
    )
    .ok();

    let global_oc_rotated = user_home.and_then(|u| {
        let global_path = u.join(".local/share/opencode/log/opencode.log");
        if global_path == oc_log {
            return None;
        }
        md_providers::rotate_log_if_needed(
            &global_path,
            md_providers::DEFAULT_MAX_LOG_BYTES,
            md_providers::DEFAULT_KEEP_ROTATIONS,
        )
        .ok()
    });

    let (hive_rotated, crashes_removed) = if let Some(ref h) = home {
        let hive_rot = md_providers::rotate_log_if_needed(
            &h.join("hive/log.jsonl"),
            md_providers::DEFAULT_MAX_LOG_BYTES,
            md_providers::DEFAULT_KEEP_ROTATIONS,
        )
        .ok();
        let pruned = md_providers::prune_crashes_dir(
            &h.join("hive/crashes"),
            md_providers::DEFAULT_KEEP_CRASH_LOGS,
        );
        (hive_rot, pruned)
    } else {
        (None, 0)
    };

    emit_flow_health(state);
    json!({
        "ok": true,
        "opencodeLog": oc_rotated,
        "globalOpencodeLog": global_oc_rotated,
        "hiveLog": hive_rotated,
        "crashesPruned": crashes_removed,
    })
}

async fn post_prune_logs(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let user_home = dirs::home_dir();
        Json(prune_logs_for(&state, user_home.as_deref()))
    })
    .await
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct RecoverAgentReq {
    #[serde(default)]
    model: Option<String>,
    #[serde(default)]
    note: Option<String>,
}

async fn post_recover_agent(
    Path(agent_id): Path<String>,
    State(state): State<AppState>,
    payload: Option<Json<RecoverAgentReq>>,
) -> Json<Value> {
    if !is_safe_id(&agent_id) {
        return Json(json!({ "ok": false, "error": "Invalid agent ID." }));
    }
    let req = payload.map(|Json(v)| v).unwrap_or(RecoverAgentReq {
        model: None,
        note: None,
    });
    let new_model = req
        .model
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(ToString::to_string);
    let note = req.note.unwrap_or_else(|| {
        if let Some(ref m) = new_model {
            format!("Recovered agent with switched model `{m}`")
        } else {
            "Cleared pause/quota latches and resumed agent".to_string()
        }
    });

    // Clear quota & wake latches for this agent so polling/wakes resume cleanly.
    state
        .quota_paused_sessions
        .lock()
        .retain(|(aid, _)| aid != &agent_id);
    state.wake_failures.lock().remove(&agent_id);
    {
        let mut ctl = state.control.lock();
        ctl.unhalt(&agent_id);
        ctl.pause(&agent_id, false);
    }
    state
        .supervisor
        .lock()
        .recover_agent(&agent_id, &note, now_ms());

    // Update model in registry/roster/config if switched, and unblock any tasks blocked by quota/breaker.
    state.sync_hive_home();
    let home = state.harness_home();
    if let Some(ref m) = new_model {
        if let Some(ref h) = home {
            crate::opencode_delivery::clear_saved_opencode_sessions(
                &h.join("hive/agents").join(&agent_id),
            );
        }
        if agent_id == "god" {
            let updated_cfg = {
                let mut store = state.config.lock();
                store.update(json!({ "godModel": m }))
            };
            if let Ok(cfg) = updated_cfg
                && let Ok(val) = serde_json::to_value(&cfg)
            {
                state.emit("config:changed", val);
            }
        }
    }
    {
        let mut hive = state.hive.lock();
        if let Some(ref m) = new_model {
            let _ = hive.patch_agent_field(&agent_id, "model", Some(Value::String(m.clone())));
        }
        let _ = hive.patch_agent_field(&agent_id, "status", Some(Value::String("idle".to_string())));
        let _ = hive.patch_agent_field(&agent_id, "stopped", Some(Value::Bool(false)));

        let tasks_val = hive.tasks();
        let todo_patch: serde_json::Map<String, Value> =
            [("status".to_string(), Value::String("todo".to_string()))]
                .into_iter()
                .collect();
        if let Some(arr) = tasks_val.get("tasks").and_then(Value::as_array) {
            for t in arr {
                let assigned = t.get("assignee").and_then(Value::as_str) == Some(agent_id.as_str());
                let is_blocked = t.get("status").and_then(Value::as_str) == Some("blocked");
                let has_open_qa = t
                    .get("humanQA")
                    .and_then(Value::as_array)
                    .is_some_and(|qa| {
                        qa.iter()
                            .any(|q| q.get("a").is_none() && q.get("dismissedAt").is_none())
                    });
                if assigned
                    && is_blocked
                    && !has_open_qa
                    && let Some(tid) = t.get("id").and_then(Value::as_str)
                {
                    let _ = hive.patch_task(tid, &todo_patch);
                }
            }
        }
        hive.append_log(&json!({
            "kind": "agent-recovered",
            "agentId": agent_id,
            "model": new_model,
            "note": note,
        }));
    }

    if let Some(ref m) = new_model {
        for w in state.workers.lock().iter_mut() {
            if w.worker_id == agent_id {
                w.model = Some(m.clone());
            }
        }
    }

    if let Some(ref h) = home {
        let mut store = state.roster.lock();
        if let Some(mut snap) = store.read(Some(h)) {
            let mut changed = false;
            for item in &mut snap.agents {
                if item.get("id").and_then(Value::as_str) == Some(agent_id.as_str())
                    && let Some(obj) = item.as_object_mut()
                {
                    obj.insert("status".to_string(), Value::String("idle".to_string()));
                    obj.insert("action".to_string(), Value::String("recovered".to_string()));
                    if let Some(ref m) = new_model {
                        obj.insert("model".to_string(), Value::String(m.clone()));
                    }
                    changed = true;
                }
            }
            if changed {
                let _ = store.write(Some(h), &snap);
            }
        }
    }

    // If the model was switched while a live PTY is still running the old model,
    // restart the PTY so the CLI actually relaunches with the new `-m <model>`.
    if new_model.is_some() {
        let pty_id = format!("pty-{agent_id}");
        if state.pty.info(&pty_id).is_some() {
            state.delivery.native.remove(&pty_id);
            let _ = state.pty.kill(&pty_id);
            state.pty.forget_pty(&pty_id);
            state.submitter.forget_pty(&pty_id);
            let reg_entry = state
                .hive
                .lock()
                .registry()
                .get("agents")
                .and_then(|a| a.get(&agent_id))
                .and_then(Value::as_object)
                .cloned();
            if let Some(info) = reg_entry {
                let _ = crate::routes_hive_delivery::wake_agent_pty(&state, &agent_id, &info);
            }
        }
    }

    crate::hive_bootstrap::sync_fleet_json(&state);
    state.fleet_sync.notify_dirty(&state, true);
    emit_flow_health(&state);
    state.delivery.notify(&state, &agent_id);
    Json(json!({
        "ok": true,
        "agentId": agent_id,
        "model": new_model,
        "note": note,
    }))
}

fn collect_opencode_observations_map(
    state: &AppState,
    agent_id: &str,
) -> (serde_json::Map<String, Value>, Option<&'static str>) {
    use std::io::{Read, Seek, SeekFrom};
    let provider = state.resolve_agent_provider(None, agent_id);
    if provider.as_deref() != Some("opencode") {
        let Some(prov) = provider.filter(|p| state.provider_registry.version(p).is_some()) else {
            return (serde_json::Map::new(), Some("provider_unavailable"));
        };
        let configured = crate::routes_hive::dispatch_mcp_ids(state, agent_id, &[]);
        let mut observations = serde_json::Map::new();
        for id in configured {
            observations.insert(id, json!({ "status": "configured", "provider": prov }));
        }
        return (observations, Some("configured_only"));
    }
    let started_at = state
        .pty
        .info(&format!("pty-{agent_id}"))
        .map(|pty| pty.started_at)
        .or_else(|| {
            state
                .workers
                .lock()
                .iter()
                .find(|worker| worker.worker_id == agent_id)
                .map(|worker| worker.started_at)
        });
    let (Some(home), Some(started_at)) = (state.harness_home(), started_at) else {
        return (serde_json::Map::new(), Some("inactive"));
    };
    let path = md_providers::opencode_log_path_for(Some(&home), None);
    let Ok(mut file) = std::fs::File::open(path) else {
        return (serde_json::Map::new(), Some("missing_log"));
    };
    let Ok(len) = file.seek(SeekFrom::End(0)) else {
        return (serde_json::Map::new(), Some("missing_log"));
    };
    const LIMIT: u64 = 512 * 1024;
    if file.seek(SeekFrom::Start(len.saturating_sub(LIMIT))).is_err() {
        return (serde_json::Map::new(), Some("missing_log"));
    }
    let mut buf = Vec::new();
    if file.take(LIMIT).read_to_end(&mut buf).is_err() {
        return (serde_json::Map::new(), Some("missing_log"));
    }
    let config = home.join("hive").join("agents").join(agent_id).join(".opencode");
    let raw = String::from_utf8_lossy(&buf);
    let mut observations = serde_json::Map::new();
    for (time, id, status) in
        md_providers::mcp_evidence::opencode_mcp_evidence(&raw, &config.to_string_lossy())
    {
        let Ok(time) = chrono::DateTime::parse_from_rfc3339(time) else {
            continue;
        };
        let Ok(at_ms) = u64::try_from(time.timestamp_millis()) else {
            continue;
        };
        if at_ms >= started_at {
            observations.insert(id.to_owned(), json!({ "status": status, "atMs": at_ms }));
        }
    }
    (observations, None)
}

fn agent_configured_mcp_ids(state: &AppState, agent_id: &str, provider: Option<&str>) -> Vec<String> {
    let mut configured: Vec<String> = crate::routes_hive::dispatch_mcp_ids(state, agent_id, &[])
        .into_iter()
        .collect();
    if provider == Some("opencode") {
        for name in crate::hive_bootstrap::read_global_opencode_mcp_servers().into_keys() {
            if !configured.iter().any(|x| x.eq_ignore_ascii_case(&name)) {
                configured.push(name);
            }
        }
    }
    configured.sort();
    configured
}

/// Builds a read-only floor-wide inventory of configured and live-observed MCP servers per non-god agent.
pub(crate) fn collect_floor_mcp_summary(state: &AppState) -> Value {
    let extra = state.config.lock().read().extra;
    let defaults = collect_configured_mcp_ids(&extra);
    let broker_enabled: Vec<String> = {
        let broker = state.broker.lock();
        let mut ids: Vec<String> = broker
            .list_records()
            .into_iter()
            .filter(|r| r.enabled)
            .map(|r| r.id.clone())
            .collect();
        ids.sort();
        ids
    };
    let reg = state.hive.lock().registry();
    let mut agents = serde_json::Map::new();
    if let Some(reg_agents) = reg.get("agents").and_then(Value::as_object) {
        let mut keys: Vec<&String> = reg_agents.keys().collect();
        keys.sort();
        for id in keys {
            if id == "god" || reg_agents[id].get("isGod").and_then(Value::as_bool) == Some(true) {
                continue;
            }
            if reg_agents[id].get("archived").and_then(Value::as_bool) == Some(true) {
                continue;
            }
            let provider = reg_agents[id].get("provider").and_then(Value::as_str);
            let configured = agent_configured_mcp_ids(state, id, provider);
            let (observations, reason) = collect_opencode_observations_map(state, id);
            let mut connected: Vec<String> = observations
                .iter()
                .filter(|(_, v)| v.get("status").and_then(Value::as_str) == Some("connected"))
                .map(|(k, _)| k.clone())
                .collect();
            connected.sort();
            let mut row = json!({
                "name": reg_agents[id].get("name").and_then(Value::as_str).unwrap_or(id),
                "status": reg_agents[id].get("status").and_then(Value::as_str).unwrap_or("idle"),
                "provider": reg_agents[id].get("provider").and_then(Value::as_str).unwrap_or("unknown"),
                "configured": configured,
                "connected": connected,
                "observations": Value::Object(observations),
            });
            if let Some(r) = reason
                && let Some(obj) = row.as_object_mut()
            {
                obj.insert("reason".to_string(), Value::String(r.to_string()));
            }
            agents.insert(id.clone(), row);
        }
    }
    json!({
        "defaults": defaults,
        "broker": broker_enabled,
        "agents": Value::Object(agents),
    })
}

/// Returns MCP server IDs (lowercased) that are currently observed as needing auth
/// across live floor agents and are not observed as `connected` on any agent.
pub(crate) fn observed_needs_auth_mcps(state: &AppState) -> std::collections::HashMap<String, String> {
    let summary = collect_floor_mcp_summary(state);
    let mut connected = std::collections::HashSet::<String>::new();
    let mut needs_auth = std::collections::HashMap::<String, String>::new();
    if let Some(agents) = summary.get("agents").and_then(Value::as_object) {
        for row in agents.values() {
            let Some(obs) = row.get("observations").and_then(Value::as_object) else {
                continue;
            };
            for (mcp_id, entry) in obs {
                let key = mcp_id.trim().to_ascii_lowercase();
                if key.is_empty() {
                    continue;
                }
                let status = entry
                    .get("status")
                    .and_then(Value::as_str)
                    .unwrap_or("")
                    .trim()
                    .to_ascii_lowercase();
                if status == "connected" {
                    connected.insert(key);
                } else if matches!(status.as_str(), "needs_auth" | "needs-auth" | "auth_required" | "unauthorized") {
                    needs_auth.entry(key).or_insert(status);
                }
            }
        }
    }
    needs_auth.retain(|k, _| !connected.contains(k));
    needs_auth
}

async fn get_floor_mcp_summary(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || Json(collect_floor_mcp_summary(&state))).await
}

async fn get_mcp_evidence(
    Path(agent_id): Path<String>,
    State(state): State<AppState>,
) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        if !is_safe_id(&agent_id) {
            return Json(json!({ "observations": {}, "reason": "invalid_agent" }));
        }
        if agent_id == "god" {
            let floor = collect_floor_mcp_summary(&state);
            return Json(json!({
                "observations": {},
                "reason": "delegates",
                "defaults": floor["defaults"],
                "broker": floor["broker"],
                "floorAgents": floor["agents"],
            }));
        }
        let provider = state.resolve_agent_provider(None, &agent_id);
        let configured = agent_configured_mcp_ids(&state, &agent_id, provider.as_deref());
        let (observations, reason) = collect_opencode_observations_map(&state, &agent_id);
        Json(json!({ "configured": configured, "observations": observations, "reason": reason }))
    })
    .await
}

async fn get_health_metrics(State(state): State<AppState>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        let now = md_core::time::now_ms() as i64;
        let ([queued, delivering, uncertain, stuck], oldest) = match state.db.lock().queue_metrics() {
            Ok(metrics) => metrics,
            Err(error) => return Json(json!({"ok":false, "error":error.to_string()})),
        };
        let oldest_queued_age_ms = oldest.map(|created| (now - created).max(0));
        state.sync_hive_home();
        let (ledger, available) = state.hive.lock().monitored_tasks();
        let coordination = coordination_health::observe(&ledger, available, Some([queued, delivering, uncertain, stuck]));
        Json(json!({
            "ok": true,
            "generatedAtMs": now,
            "poller": crate::hive_poller::poller_metrics_snapshot(),
            "coordination": coordination,
            "delivery": {
                "activeActors": state.delivery.active_actor_count(),
                "queued": queued,
                "delivering": delivering,
                "uncertain": uncertain,
                "stuck": stuck,
                "oldestQueuedAgeMs": oldest_queued_age_ms,
            }
        }))
    })
    .await
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct DeliveryTimingQuery {
    agent_id: Option<String>,
    limit: Option<u32>,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct DeliveryTiming {
    #[serde(flatten)]
    queue: md_db::OutboundTiming,
    task_id: Option<String>,
    task_completed_at: Option<u64>,
    provider: Option<DeliveryProviderTiming>,
}

#[derive(Serialize)]
#[serde(untagged)]
enum DeliveryProviderTiming {
    OpenCode(md_db::provider_dbs::OpenCodeSubmissionTiming),
    Acp(md_db::AcpPromptTiming),
}

async fn get_delivery_timings(
    State(state): State<AppState>,
    Query(query): Query<DeliveryTimingQuery>,
) -> Result<Json<Vec<DeliveryTiming>>, crate::error::ApiError> {
    use crate::error::ApiError;
    tokio::task::spawn_blocking(move || {
        let limit = query.limit.unwrap_or(25).clamp(1, 100);
        let submissions = state.db.lock().recent_outbound_timings(query.agent_id.as_deref(), limit)
            .map_err(|error| ApiError::internal("delivery_timings", error.to_string()))?;
        let ledger = state.hive.lock().tasks();
        let tasks: HashMap<_, _> = ledger["tasks"].as_array().into_iter().flatten().filter_map(|row| {
            let receipt = row["assignmentReceipt"].as_str()?;
            let agent = row["assignee"].as_str()?;
            Some((format!("inbox:{agent}:{receipt}"), (row["id"].as_str()?.to_owned(), row["completedAt"].as_u64())))
        }).collect();
        let timings = submissions.into_iter().map(|mut queue| {
            let provider = queue.acp_timing.take().map(DeliveryProviderTiming::Acp).or_else(|| {
                let sid = queue.session_id.as_deref()?;
                let path = crate::opencode_delivery::inbox_db(&state, &queue.agent_id, sid)?;
                let message = md_providers::opencode_session::queue_message_id(&queue.queue_id);
                md_db::provider_dbs::opencode_submission_timing(&path, sid, &message)
                    .map(DeliveryProviderTiming::OpenCode)
            });
            let task = queue.dedupe_key.as_ref().and_then(|key| tasks.get(key));
            DeliveryTiming {
                queue,
                task_id: task.map(|(id, _)| id.clone()),
                task_completed_at: task.and_then(|(_, completed)| *completed),
                provider,
            }
        }).collect();
        Ok(Json(timings))
    }).await.map_err(|error| ApiError::internal("join_error", error.to_string()))?
}

pub fn router() -> Router<AppState> {
    Router::new()
        .route("/api/v1/diagnostics/flow", get(get_flow_diagnostics))
        .route("/api/v1/diagnostics/workspaces", get(get_workspace_diagnostics))
        .route("/api/v1/diagnostics/health-metrics", get(get_health_metrics))
        .route("/api/v1/diagnostics/delivery-timings", get(get_delivery_timings))
        .route("/api/v1/diagnostics/mcp", get(get_floor_mcp_summary))
        .route("/api/v1/mcp/servers", get(get_floor_mcp_summary))
        .route("/api/v1/diagnostics/mcp/{id}", get(get_mcp_evidence))
        .route("/api/v1/diagnostics/prune-logs", post(post_prune_logs))
        .route("/api/v1/agents/{id}/recover", post(post_recover_agent))
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::body::Body;
    use axum::http::Request;
    use std::collections::{HashMap, HashSet};
    use parking_lot::Mutex;
    use std::sync::Arc;
    use tokio::sync::broadcast;
    use tower::ServiceExt;

    #[cfg(unix)]
    #[tokio::test]
    async fn workspace_check_reports_task_session_and_write_scope_independently() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("workspace-check");
        let project = home.join("hive/projects/research");
        let worktree = home.join("worktrees/worker-research/notes");
        for workspace in [&project, &worktree] {
            std::fs::create_dir_all(workspace).unwrap();
        }
        let home = home.canonicalize().unwrap();
        let project = project.canonicalize().unwrap();
        let worktree = worktree.canonicalize().unwrap();
        {
            let mut hive = state.hive.lock();
            hive.sync_roster(&[
                json!({"id":"god", "name":"God", "isGod":true, "cwd":home}),
                json!({"id":"worker-research", "name":"Researcher", "cwd":worktree}),
            ], &[]).unwrap();
            hive.add_task(json!({
                "id":"HAR-17", "status":"doing", "assignee":"worker-research",
                "cwd":project, "expectedArtifacts":["brief.md"],
            })).unwrap();
        }
        let spawned = state.pty.spawn(md_pty::manager::SpawnOptions {
            id: "pty-worker-research".into(),
            cwd: worktree.to_string_lossy().into_owned(),
            command: "/bin/cat".into(),
            args: vec![],
            cols: None,
            rows: None,
            env: HashMap::new(),
            shell_script: None,
            provider: None,
            resume: None,
            hive: None,
        });
        assert!(spawned.ok, "{:?}", spawned.error);
        state.hooks.issue_agent_token("worker-research", Some(worktree.clone()));
        let app = router().with_state(state.clone());
        async fn check(app: Router) -> Value {
            let response = app.oneshot(Request::get("/api/v1/diagnostics/workspaces")
                .body(Body::empty()).unwrap()).await.unwrap();
            assert_eq!(response.status(), axum::http::StatusCode::OK);
            let bytes = axum::body::to_bytes(response.into_body(), 16384).await.unwrap();
            serde_json::from_slice(&bytes).unwrap()
        }
        let report = check(app.clone()).await;
        assert_eq!(report["agents"][0]["id"], "god");
        assert!(report["agents"][0]["sessionWorkspace"].is_null());
        let researcher = &report["agents"][1];
        assert_eq!(researcher["assignedWorkspace"], json!(worktree));
        assert_eq!(researcher["sessionWorkspace"], json!(worktree));
        assert_eq!(researcher["writeWorkspace"], json!(worktree));
        assert_eq!(researcher["issues"], json!([]));
        assert_eq!(researcher["tasks"][0]["workspaceMismatch"], true);
        assert_eq!(researcher["tasks"][0]["artifactPaths"], json!([project.join("brief.md")]));

        state.hive.lock().patch_task("HAR-17", &serde_json::Map::from_iter([
            ("cwd".into(), json!(worktree)),
        ])).unwrap();
        let report = check(app.clone()).await;
        assert_eq!(report["agents"][1]["tasks"][0]["workspaceMismatch"], false);
        assert_eq!(report["agents"][1]["tasks"][0]["artifactPaths"], json!([worktree.join("brief.md")]));
        assert!(!worktree.join("brief.md").exists());

        state.hooks.issue_agent_token("worker-research", Some(project));
        let report = check(app).await;
        assert_eq!(report["agents"][1]["issues"].as_array().unwrap().len(), 1);
        assert_eq!(report["agents"][1]["tasks"][0]["workspaceMismatch"], true);
        state.pty.kill_all();
        std::fs::remove_dir_all(dir).ok();
    }

    fn temp_home(tag: &str) -> std::path::PathBuf {
        let dir = std::env::temp_dir().join(format!(
            "md-diag-{tag}-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&dir).unwrap();
        dir
    }

    fn diag_test_state(home: &std::path::Path) -> AppState {
        let data_dir = home.join(".data");
        std::fs::create_dir_all(&data_dir).unwrap();
        let pty = md_pty::manager::PtyManager::new();
        let submitter = md_pty::submitter::PtySubmitter::with_timings(
            pty.clone(),
            md_pty::submitter::SubmitTimings::fast_for_test(),
        );
        let control = Arc::new(Mutex::new(md_hive::control::ControlRegistry::new()));
        let breaker = Arc::new(Mutex::new(md_hive::breaker::CircuitBreaker::new()));
        let hooks = md_hive::hooks::HookEngine::new(control.clone(), breaker.clone(), "tok".into());
        let (events_tx, _) = broadcast::channel(32);
        let mut cfg = md_core::config::ConfigStore::new(&data_dir);
        cfg.update(json!({
            "harnessHome": home.to_string_lossy(),
            "onboardingComplete": true,
        }))
        .unwrap();

        AppState {
            opencode_ui_flag: None,
            provider_registry: Arc::new(md_providers::ProviderRegistry::default()),
            mounted_home: Some(home.to_path_buf()),
            port: 3110,
            data_dir: data_dir.clone(),
            config: Arc::new(Mutex::new(cfg)),
            db: Arc::new(Mutex::new(md_db::PersistStore::open(data_dir.join("harness.db")).unwrap())),
            roster: Arc::new(Mutex::new(md_hive::roster::RosterStore::new())),
            hive: Arc::new(Mutex::new(md_hive::manager::HiveManager::new(Some(
                home.to_path_buf(),
            )))),
            control,
            breaker,
            wake_filing: Arc::new(Mutex::new(md_hive::wake_filing::WakeFiling::new())),
            switch_clear: Arc::new(Mutex::new(md_hive::switch_clear::SwitchClear::new())),
            asked_compact: Arc::new(Mutex::new(md_hive::switch_clear::AskedCompact::new())),
            supervisor: Arc::new(Mutex::new(md_hive::supervisor::AgentSupervisor::new())),
            quota_paused_sessions: Arc::new(Mutex::new(HashSet::new())),
            wake_failures: Arc::new(Mutex::new(HashMap::new())),
            hooks,
            pty,
            submitter,
            probes: md_pty::submitter::TerminalProbes::new(),
            ide: Arc::new(Mutex::new(crate::state::IdeState {
                unsaved_count: 0,
                open_files: Vec::new(),
            })),
            secrets: Arc::new(Mutex::new(md_integrations::secrets::SecretStore::open(&data_dir).unwrap())),
            broker: Arc::new(Mutex::new(md_integrations::secrets::IntegrationBroker::open(&data_dir))),
            webhooks: Arc::new(Mutex::new(md_integrations::webhooks::WebhookRegistry::open(Some(&data_dir)))),
            file_share: Arc::new(Mutex::new(md_integrations::file_share::FileShareRegistry::new())),
            workers: Arc::new(Mutex::new(Vec::new())),
            workers_history: Arc::new(Mutex::new(Vec::new())),
            preserved_worktrees: Arc::new(Mutex::new(HashMap::new())),
            waiting_spawn_notices: Arc::new(Mutex::new(HashSet::new())),
            ended_agents: Arc::new(Mutex::new(HashMap::new())),
            integrations_activity: Arc::new(Mutex::new(Vec::new())),
            hire_runner_ready: Arc::new(std::sync::atomic::AtomicBool::new(false)),
            hire_inflight: Arc::new(Mutex::new(None)),
            reset_epoch: Arc::new(std::sync::atomic::AtomicU64::new(0)),
            memory: crate::memory_automation::Automation::default(),
            delivery: crate::delivery_actor::DeliveryCoordinator::new(),
            launching_agents: Default::default(),
            resident_creation: Default::default(),
            temp_launch_commands: Vec::new(),
            fleet_sync: crate::fleet_sync::FleetSyncCoordinator::new(),
            maintenance: Arc::new(tokio::sync::RwLock::new(())),
            recovery_lock: Default::default(),
            events_tx,
        }
    }

    #[tokio::test]
    async fn hung_mcp_turns_red_and_recover_clears_blocked_tasks_to_green() {
        let tmp = temp_home("mcp");
        let state = diag_test_state(&tmp);
        {
            let mut hive = state.hive.lock();
            hive.ensure_hive().unwrap();
            hive.add_task(json!({
                "id": "card-1",
                "title": "Export poster",
                "status": "blocked",
                "assignee": "designer"
            }))
            .unwrap();
        }
        let now = now_ms();
        {
            let mut sup = state.supervisor.lock();
            sup.note_spawn("designer", Some("opencode"), now.saturating_sub(140_000));
            sup.note_hook(
                "designer",
                "PreToolUse",
                Some("mcp__canva_export"),
                false,
                now.saturating_sub(130_000),
            );
            let alerts = sup.evaluate_watchdog(
                now,
                md_hive::supervisor::DEFAULT_MCP_WARN_MS,
                md_hive::supervisor::DEFAULT_MCP_HANG_MS,
                md_hive::supervisor::DEFAULT_TOOL_WARN_MS,
            );
            assert_eq!(alerts.len(), 1);
        }

        let snap = build_flow_health_snapshot(&state);
        let mcp_node = snap.nodes.iter().find(|n| n.id == "mcp_broker").unwrap();
        assert_eq!(mcp_node.level, FlowHealthLevel::Red);

        let app = router().with_state(state.clone());
        let resp = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agents/designer/recover")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"model":"gpt-5.4"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(resp.status(), axum::http::StatusCode::OK);

        let snap_after = build_flow_health_snapshot(&state);
        let mcp_after = snap_after.nodes.iter().find(|n| n.id == "mcp_broker").unwrap();
        assert_eq!(mcp_after.level, FlowHealthLevel::Green);
        let tasks = state.hive.lock().tasks();
        assert_eq!(tasks["tasks"][0]["status"], "todo");
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn archived_agents_are_absent_from_live_diagnostics() {
        let tmp = temp_home("archive-hidden");
        let state = diag_test_state(&tmp);
        state.hive.lock().sync_roster(
            &[json!({"id":"designer","name":"Designer"})],
            &[json!({"id":"fixture","name":"Test resident"})],
        ).unwrap();
        let now = now_ms();
        {
            let mut supervisor = state.supervisor.lock();
            supervisor.note_spawn("designer", Some("opencode"), now);
            supervisor.note_spawn("fixture", Some("opencode"), now);
        }

        let report = build_flow_health_snapshot(&state);
        let agents: Vec<_> = report.agents.iter().map(|agent| agent.agent_id.as_str()).collect();
        assert_eq!(agents, ["designer"]);
        assert!(state.supervisor.lock().agent_state("fixture").is_some());
        std::fs::remove_dir_all(tmp).ok();
    }

    #[test]
    fn advance_separates_confirmed_task_holds_from_pending_stops() {
        let tmp = temp_home("task-stop-health");
        let state = diag_test_state(&tmp);
        state.hive.lock().add_task(json!({
            "id": "research", "status": "blocked", "stoppedAt": 1, "stopPending": true,
        })).unwrap();
        let queue = || build_flow_health_snapshot(&state).nodes.into_iter()
            .find(|node| node.id == "queue_dag").unwrap();
        let pending = queue();
        assert_eq!(pending.level, FlowHealthLevel::Yellow);
        assert_eq!(pending.metrics.unwrap()["stopping"], 1);

        state.hive.lock().patch_task("research", &serde_json::Map::from_iter([
            ("stopPending".into(), false.into()),
        ])).unwrap();
        let held = queue();
        assert_eq!(held.level, FlowHealthLevel::Green);
        assert!(held.reason.contains("1 stopped"));
        let metrics = held.metrics.unwrap();
        assert_eq!(metrics["blocked"], 1);
        assert_eq!(metrics["stopped"], 1);
        assert_eq!(metrics["stopping"], 0);
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[test]
    fn advance_surfaces_stuck_transport_even_when_task_dag_is_clear() {
        let tmp = temp_home("stuck-transport");
        let state = diag_test_state(&tmp);
        let now = now_ms() as i64;
        let db = state.db.lock();
        let item = db.enqueue_outbound(md_db::EnqueueRequest {
            agent_id: "god".into(),
            kind: md_db::QueueItemKind::Human,
            priority: None,
            text: "fixture".into(),
            source: "test".into(),
            provider_hint: Some("opencode".into()),
            precondition: None,
            dedupe_key: None,
            meta_json: None,
            now_ms: now,
        }).unwrap();
        db.claim_next_outbound("god", now).unwrap();
        db.reschedule_outbound(&item.id, now, Some("fixture failure"), true, now).unwrap();
        drop(db);

        let snap = build_flow_health_snapshot(&state);
        let queue = snap.nodes.iter().find(|node| node.id == "queue_dag").unwrap();
        assert_eq!(queue.level, FlowHealthLevel::Yellow);
        let metrics = queue.metrics.as_ref().unwrap();
        assert_eq!(metrics["stuck"], 1);
        let issues = &metrics["queueIssues"];
        assert_eq!(issues[0]["agentId"], "god");
        assert_eq!(issues[0]["state"], "stuck");
        assert_eq!(issues[0]["kind"], "human");
        assert_eq!(issues[0]["reason"], "unknown");
        assert_eq!(issues[0]["attempts"], 1);
        assert_eq!(issues[0]["updatedAt"], now);
        assert!(!issues.to_string().contains("fixture"));
        assert!(!issues.to_string().contains(&item.id));
        assert_eq!(metrics["blocked"], 0);
        let _ = std::fs::remove_dir_all(tmp);
    }

    #[tokio::test]
    async fn god_crash_alerts_human_pauses_dispatch_and_recover_restores_health() {
        let tmp = temp_home("god");
        let state = diag_test_state(&tmp);
        state.hive.lock().ensure_hive().unwrap();

        crate::worker_lifecycle::handle_agent_pty_exit(&state, "god", 1, None, "fatal runtime error");
        assert!(state.supervisor.lock().is_dispatch_paused_by_god());
        assert_eq!(state.hive.lock().inbox("human").len(), 1);

        let snap = build_flow_health_snapshot(&state);
        assert!(!snap.god_healthy);
        let runner = snap.nodes.iter().find(|n| n.id == "runner_pty").unwrap();
        assert_eq!(runner.level, FlowHealthLevel::Red);

        let app = router().with_state(state.clone());
        let resp = app
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agents/god/recover")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(resp.status(), axum::http::StatusCode::OK);

        let snap_after = build_flow_health_snapshot(&state);
        assert!(snap_after.god_healthy);
        assert!(!state.supervisor.lock().is_dispatch_paused_by_god());

        // Switching god's model via recover updates config.godModel and clears saved OpenCode session pin.
        let god_dir = tmp.join("hive/agents/god");
        std::fs::create_dir_all(&god_dir).unwrap();
        let ses_file = god_dir.join("opencode-session-deadbeef");
        std::fs::write(&ses_file, "ses_old").unwrap();
        let app2 = router().with_state(state.clone());
        let resp2 = app2
            .oneshot(
                Request::builder()
                    .method("POST")
                    .uri("/api/v1/agents/god/recover")
                    .header("content-type", "application/json")
                    .body(Body::from(r#"{"model":"evren/glm-5.3"}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(resp2.status(), axum::http::StatusCode::OK);
        assert!(!ses_file.exists());
        assert_eq!(
            state.config.lock().read().extra.get("godModel").and_then(|v| v.as_str()),
            Some("evren/glm-5.3")
        );
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[tokio::test]
    async fn oversized_isolated_log_reports_yellow_then_prune_restores_green() {
        let tmp = temp_home("logs");
        let fake_user_home = tmp.join("fake-user");
        std::fs::create_dir_all(&fake_user_home).unwrap();
        let state = diag_test_state(&tmp);
        let oc_dir = tmp.join(".runtime/opencode/data/opencode/log");
        std::fs::create_dir_all(&oc_dir).unwrap();
        let oc_log = oc_dir.join("opencode.log");
        std::fs::write(&oc_log, vec![b'x'; 6 * 1024 * 1024]).unwrap();

        let snap = build_flow_health_snapshot_for(&state, Some(&fake_user_home));
        let log_node = snap.nodes.iter().find(|n| n.id == "log_hygiene").unwrap();
        assert_eq!(log_node.level, FlowHealthLevel::Yellow);

        let outcome = prune_logs_for(&state, Some(&fake_user_home));
        assert_eq!(outcome["opencodeLog"]["rotated"], true);

        let snap_after = build_flow_health_snapshot_for(&state, Some(&fake_user_home));
        let log_after = snap_after.nodes.iter().find(|n| n.id == "log_hygiene").unwrap();
        assert_eq!(log_after.level, FlowHealthLevel::Green);
        assert_eq!(std::fs::metadata(&oc_log).unwrap().len(), 0);
        let _ = std::fs::remove_dir_all(&tmp);
    }

    #[tokio::test]
    async fn floor_mcp_summary_and_fleet_json_expose_non_god_mcps() {
        let tmp = temp_home("floor-mcp");
        let state = diag_test_state(&tmp);
        state.hive.lock().ensure_hive().unwrap();
        state
            .config
            .lock()
            .update(json!({
                "mcpDefaults": { "fetch": true },
                "agentMcp": { "darrell": { "canva": true } }
            }))
            .unwrap();
        let agents = vec![
            json!({ "id": "god", "isGod": true, "name": "Altan", "provider": "opencode", "cwd": tmp }),
            json!({ "id": "darrell", "name": "Darrell", "provider": "opencode", "cwd": tmp }),
        ];
        state.hive.lock().sync_roster(&agents, &[]).unwrap();
        for id in ["god", "darrell"] {
            assert!(
                state
                    .pty
                    .spawn(md_pty::manager::SpawnOptions {
                        id: format!("pty-{id}"),
                        cwd: tmp.to_string_lossy().into_owned(),
                        command: "/bin/sh".to_string(),
                        args: vec!["-c".to_string(), "exec sleep 15".to_string()],
                        cols: None,
                        rows: None,
                        env: Default::default(),
                        shell_script: None,
                        provider: Some("opencode".to_string()),
                        resume: None,
                        hive: None,
                    })
                    .ok
            );
        }

        crate::hive_bootstrap::sync_fleet_json(&state);
        let fleet: Value = serde_json::from_str(
            &std::fs::read_to_string(tmp.join("hive/fleet.json")).unwrap(),
        )
        .unwrap();
        let fleet_agents = fleet["agents"].as_array().unwrap();
        let darrell_row = fleet_agents.iter().find(|a| a["id"] == "darrell").unwrap();
        assert!(darrell_row["mcpServers"].as_array().unwrap().iter().any(|v| v == "canva"));
        assert!(darrell_row["mcpServers"].as_array().unwrap().iter().any(|v| v == "fetch"));
        let god_row = fleet_agents.iter().find(|a| a["id"] == "god").unwrap();
        assert_eq!(god_row["mcpAccess"], "delegates");
        assert!(god_row["mcpServers"].as_array().unwrap().is_empty());

        let app = router().with_state(state.clone());
        let resp = app
            .clone()
            .oneshot(
                Request::builder()
                    .uri("/api/v1/mcp/servers")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(resp.status(), axum::http::StatusCode::OK);
        let body = axum::body::to_bytes(resp.into_body(), usize::MAX).await.unwrap();
        let floor: Value = serde_json::from_slice(&body).unwrap();
        assert!(floor["agents"]["darrell"]["configured"]
            .as_array()
            .unwrap()
            .iter()
            .any(|v| v == "canva"));

        let resp_god = app
            .oneshot(
                Request::builder()
                    .uri("/api/v1/diagnostics/mcp/god")
                    .body(Body::empty())
                    .unwrap(),
            )
            .await
            .unwrap();
        let god_body = axum::body::to_bytes(resp_god.into_body(), usize::MAX).await.unwrap();
        let god_mcp: Value = serde_json::from_slice(&god_body).unwrap();
        assert_eq!(god_mcp["reason"], "delegates");
        assert!(god_mcp["floorAgents"]["darrell"]["configured"]
            .as_array()
            .unwrap()
            .iter()
            .any(|v| v == "canva"));

        state.pty.kill_all();
        let _ = std::fs::remove_dir_all(&tmp);
    }
}
