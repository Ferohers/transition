//! Bounded, per-agent history of skill loads observed by the provider bridge.

use crate::state::AppState;
use axum::{
    Json,
    extract::{Path, State},
    http::StatusCode,
};
use md_core::repo_fs::{atomic_write_string, is_safe_id, safe_resolve};
use serde::{Deserialize, Serialize};
use std::{
    fs, io,
    path::{Path as FsPath, PathBuf},
};

const HISTORY_LIMIT: usize = 20;

#[derive(Deserialize)]
pub(crate) struct SkillLoadReport {
    skill_id: String,
    session_id: String,
    tool_use_id: String,
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct SkillLoad {
    skill_id: String,
    session_id: String,
    tool_use_id: String,
    at_ms: u64,
}

fn history_path(state: &AppState, agent_id: &str) -> Option<PathBuf> {
    let root = state.harness_home()?.join("hive/agents");
    let path = safe_resolve(root.to_str()?, &format!("{agent_id}/skill-history.json"))?;
    path.parent()?.is_dir().then_some(path)
}

fn read_history(path: &FsPath) -> io::Result<Vec<SkillLoad>> {
    match fs::read(path) {
        Ok(bytes) => Ok(serde_json::from_slice(&bytes)?),
        Err(error) if error.kind() == io::ErrorKind::NotFound => Ok(Vec::new()),
        Err(error) => Err(error),
    }
}

pub(crate) fn record_agy_hook(state: &AppState, agent_id: &str, payload: &serde_json::Value) {
    if !is_safe_id(agent_id)
        || !matches!(payload["hookEventName"].as_str(), Some("Stop" | "PostToolUse"))
    {
        return;
    }
    let Some(home) = state.harness_home() else {
        return;
    };
    let root = home.join("hive/agents");
    let Some(agent_dir) = root.to_str().and_then(|root| safe_resolve(root, agent_id)) else {
        return;
    };
    let Some(load) = md_providers::antigravity_skills::observed_skill_load(
        payload,
        &agent_dir,
        dirs::home_dir().as_deref(),
    ) else {
        return;
    };
    // History is observational. A write failure must not change a provider's hook decision.
    let report = SkillLoadReport {
        skill_id: load.skill_id,
        session_id: load.session_id,
        tool_use_id: load.tool_use_id,
    };
    if let Err(status) = record_skill_load(state, agent_id, report) {
        tracing::warn!(agent_id, %status, "could not record Agy skill history");
    }
}

pub(crate) fn record_skill_load(
    state: &AppState,
    agent_id: &str,
    report: SkillLoadReport,
) -> Result<(), StatusCode> {
    if ![agent_id, &report.skill_id, &report.session_id, &report.tool_use_id]
        .into_iter()
        .all(is_safe_id)
    {
        return Err(StatusCode::BAD_REQUEST);
    }
    let path = history_path(state, agent_id).ok_or(StatusCode::NOT_FOUND)?;
    {
        let _guard = state.hive.lock();
        let mut history = read_history(&path).map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        if history.iter().any(|load| {
            load.session_id == report.session_id && load.tool_use_id == report.tool_use_id
        }) {
            return Ok(());
        }
        history.insert(
            0,
            SkillLoad {
                skill_id: report.skill_id,
                session_id: report.session_id,
                tool_use_id: report.tool_use_id,
                at_ms: md_core::time::now_ms(),
            },
        );
        history.truncate(HISTORY_LIMIT);
        let json = serde_json::to_string(&history).map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
        atomic_write_string(&path, &json).map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;
    }
    state.emit("agent:skillHistoryChanged", serde_json::json!({ "agentId": agent_id }));
    Ok(())
}

pub(crate) async fn get_skill_history(
    State(state): State<AppState>,
    Path(agent_id): Path<String>,
) -> Result<Json<Vec<SkillLoad>>, StatusCode> {
    if !is_safe_id(&agent_id) {
        return Err(StatusCode::BAD_REQUEST);
    }
    let path = history_path(&state, &agent_id).ok_or(StatusCode::NOT_FOUND)?;
    read_history(&path)
        .map(Json)
        .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)
}
