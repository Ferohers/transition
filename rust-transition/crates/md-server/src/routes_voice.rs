//! Operator voice actions use the same hire poller, roster and delivery queue as the floor.
use crate::state::AppState;
use axum::{Json, Router, extract::State, routing::post};
use serde::Deserialize;
use serde_json::{Value, json};

pub(crate) fn router() -> Router<AppState> {
    Router::new().route("/api/v1/voice/resident", post(resident))
}

#[derive(Deserialize)]
#[serde(tag = "action", rename_all = "snake_case", deny_unknown_fields)]
enum Command {
    Spawn {
        name: String,
        provider: String,
        role: Option<String>,
        cwd: Option<String>,
    },
    Archive(Target),
    Restore(Target),
    Kill(Target),
    Clear(Target),
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
struct Target {
    agent_id: String,
    name: String,
    provider: String,
    pid: Option<u32>,
    stream_id: Option<String>,
}

async fn resident(State(state): State<AppState>, Json(command): Json<Command>) -> Json<Value> {
    crate::error::run_blocking_json(move || {
        Json(apply(&state, command).unwrap_or_else(|error| json!({"ok":false,"error":error})))
    })
    .await
}

fn apply(state: &AppState, command: Command) -> Result<Value, String> {
    let _maintenance = state
        .maintenance
        .try_read()
        .map_err(|_| "Office is changing workspaces.")?;
    let home = state.harness_home().ok_or("Office is not configured.")?;
    state.sync_hive_home();
    let _creation = state
        .resident_creation
        .try_lock()
        .ok_or("Resident list is changing. Try again.")?;
    if let Command::Spawn {
        name,
        provider,
        role,
        cwd,
    } = command
    {
        let name = name.trim();
        if name.is_empty()
            || name.chars().any(char::is_control)
            || name.len() > 160
            || !matches!(provider.as_str(), "opencode" | "antigravity")
        {
            return Err("Use a resident name and a supported engine.".into());
        }
        let cfg = state.config.lock().read();
        if cfg
            .extra
            .get("orchestratorMayAddLasting")
            .and_then(Value::as_bool)
            == Some(false)
        {
            return Err("Adding residents is disabled.".into());
        }
        let mut request = json!({"spec":"munder-difflin/hire@1","name":name,
            "provider":provider,"description":role});
        if let Some(folder) = cwd {
            if !cfg.registered_repos.contains(&folder) {
                return Err("Choose a registered project folder.".into());
            }
            request["cwd"] = json!(folder);
        }
        crate::resident_identity::check_hire(state, &request, name)?;
        let dir = home.join("hive/hire-requests");
        let id = uuid::Uuid::new_v4();
        std::fs::create_dir_all(&dir).map_err(|_| "Cannot open the hire queue.")?;
        md_core::repo_fs::atomic_write_json(&dir.join(format!("{id}.json")), &request)
            .map_err(|_| "Could not queue the hire.")?;
        return Ok(json!({"ok":true,"requestId":id.to_string()}));
    }
    let clear = matches!(command, Command::Clear(_));
    let restore = matches!(command, Command::Restore(_));
    let sleeping = restore || matches!(command, Command::Archive(_));
    let (Command::Kill(target)
    | Command::Clear(target)
    | Command::Archive(target)
    | Command::Restore(target)) = command
    else {
        unreachable!()
    };
    let id = target.agent_id.as_str();
    // Serialize the confirmed terminal check with wake, reassignment and stop.
    let _reservation = state
        .reserve_project_assignment(id)
        .ok_or("Resident is changing sessions. Try again.")?;
    if state.delivery.acp_turns.lock().contains_key(id) {
        return Err("This resident has an active ACP turn. Wait for it to finish.".into());
    }
    let pty = format!("pty-{id}");
    let mut store = state.roster.lock();
    let mut snap = store.read(Some(&home)).ok_or("No resident roster.")?;
    let residents = if restore {
        &snap.archived
    } else {
        &snap.agents
    };
    let index = residents
        .iter()
        .position(|a| a["id"] == id)
        .ok_or("Resident is no longer in the requested roster.")?;
    let agent = &residents[index];
    let reg = state.hive.lock().registry();
    let live = &reg["agents"][id];
    if !md_core::repo_fs::is_safe_id(id)
        || id == "god"
        || id.starts_with("worker-")
        || reg["godId"] == id
        || [agent, live]
            .iter()
            .any(|a| a["isGod"] == true || a["isTemp"] == true)
    {
        return Err("This agent is protected from voice resets and termination.".into());
    }
    if !live.is_object()
        || (live["archived"] == true) != restore
        || [agent, live].iter().any(|a| {
            (!restore && a["archived"] == true)
                || a["name"] != target.name
                || a["provider"] != target.provider
        })
    {
        return Err("The resident changed. Check the roster and make a new request.".into());
    }
    let session = state.pty.info(&pty);
    let unchanged = if sleeping {
        session.is_none() && target.pid.is_none() && target.stream_id.is_none()
    } else {
        session.is_some_and(|p| {
            p.pid.is_some()
                && p.pid == target.pid
                && target.stream_id.as_ref() == Some(&p.stream_id)
        })
    };
    if !unchanged {
        return Err("The terminal changed. Nothing was done. A new request and confirmation are needed for the current session.".into());
    }
    if clear {
        let command = md_hive::switch_clear::clear_command_for_provider(&target.provider)
            .ok_or("This engine does not support context clearing.")?;
        let item = crate::hive_poller_maintenance::enqueue_maintenance_command(
            state,
            id,
            &target.provider,
            command.to_owned(),
            crate::hive_poller_maintenance::Maintenance::VoiceClear(
                target
                    .stream_id
                    .as_deref()
                    .ok_or("Missing terminal identity.")?,
            ),
            false,
            crate::routes_hive::now_ms(),
        )
        .map_err(|_| "Could not queue a context clear.")?;
        return Ok(json!({"ok":true,"receipt":item.id}));
    }
    let previous = snap.clone();
    if restore {
        let mut agent = snap.archived.remove(index);
        agent["archived"] = json!(false);
        agent["manualWakeOnly"] = json!(true);
        agent["sleeping"] = json!(true);
        snap.agents.push(agent);
    } else {
        snap.archived.push(snap.agents.remove(index));
    }
    if !restore && snap.selected_id.as_deref() == Some(id) {
        snap.selected_id = snap
            .agents
            .iter()
            .find(|a| a["isGod"] == true)
            .and_then(|a| a["id"].as_str())
            .map(str::to_owned);
    }
    if !store.write(Some(&home), &snap).ok {
        return Err("Could not save the archive.".into());
    }
    if state
        .hive
        .lock()
        .sync_roster(&snap.agents, &snap.archived)
        .is_err()
    {
        let _ = store.write(Some(&home), &previous);
        return Err("Could not synchronize the archive.".into());
    }
    let stopped = sleeping || crate::worker_lifecycle::stop_archived_agent_terminal(state, id);
    drop(store);
    state.fleet_sync.notify_dirty(state, false);
    state.emit(
        "roster:updated",
        json!({"count":snap.entry_count(), "agentId":id}),
    );
    if restore {
        state.emit("hive:registryChanged", Value::Null);
        return Ok(json!({"ok":true,"restored":id}));
    }
    state.emit("hive:agentArchived", json!({"id":id}));
    if !stopped || state.pty.info(&pty).is_some() {
        return Err("Archived, but terminal shutdown could not be verified.".into());
    }
    Ok(json!({"ok":true,"archived":id}))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::routes_hive::tests::hive_test_state;

    #[test]
    fn hire_goes_to_the_existing_inbox_only_for_supported_allowed_residents() {
        let (tmp, home, state) = hive_test_state("voice-hire");
        let hire = |provider: &str| {
            apply(
                &state,
                Command::Spawn {
                    name: "Robin".into(),
                    provider: provider.into(),
                    role: Some("Designer".into()),
                    cwd: None,
                },
            )
        };
        assert!(hire("unsupported").is_err());
        let reply = hire("antigravity").unwrap();
        let dir = home.join("hive/hire-requests");
        let file = dir.join(format!("{}.json", reply["requestId"].as_str().unwrap()));
        let request: Value = serde_json::from_slice(&std::fs::read(file).unwrap()).unwrap();
        assert_eq!(request["description"], "Designer");
        assert_eq!(request["provider"], "antigravity");
        state
            .config
            .lock()
            .update(json!({"orchestratorMayAddLasting":false}))
            .unwrap();
        assert!(hire("opencode").is_err());
        assert_eq!(std::fs::read_dir(dir).unwrap().count(), 1);
        std::fs::remove_dir_all(tmp).unwrap();
    }

    #[cfg(unix)]
    #[tokio::test]
    async fn stale_targets_are_harmless_clear_respects_holds_and_kill_preserves_history() {
        let (tmp, home, mut state) = hive_test_state("voice-resident");
        state.submitter = md_pty::submitter::PtySubmitter::with_timings(
            state.pty.clone(),
            md_pty::submitter::SubmitTimings::fast_for_test(),
        );
        let snap: md_hive::roster::RosterSnapshot = serde_json::from_value(json!({
            "agents":[{"id":"god","isGod":true,"name":"Alex","provider":"opencode"},
                {"id":"editor","name":"Ada","provider":"opencode","role":"editor"}],
            "archived":[],"restorable":[],"selectedId":"editor"
        }))
        .unwrap();
        assert!(state.roster.lock().write(Some(&home), &snap).ok);
        state
            .hive
            .lock()
            .sync_roster(&snap.agents, &snap.archived)
            .unwrap();
        state.control.lock().pause("editor", true);
        let spawn = || {
            let result = state.pty.spawn(serde_json::from_value(json!({
                "id":"pty-editor","cwd":home,"command":"/bin/sh","args":["-c","echo ready; exec /bin/cat"],"provider":"opencode"
            })).unwrap());
            assert!(result.ok, "{:?}", result.error);
        };
        spawn();
        let pid = state.pty.info("pty-editor").unwrap().pid.unwrap();
        let run = |action: &str, pid: u32, stream: &str| {
            let request = json!({
                "action":action,"agentId":"editor","name":"Ada","pid":pid,
                "provider":"opencode","streamId":stream
            });
            apply(&state, serde_json::from_value(request).unwrap())
        };
        let stream = state.pty.info("pty-editor").unwrap().stream_id;
        let reservation = state.reserve_project_assignment("editor").unwrap();
        assert!(run("kill", pid, &stream).is_err());
        drop(reservation);
        assert!(run("clear", pid + 1, &stream).is_err());
        assert!(run("kill", pid + 1, &stream).is_err());
        let receipt = run("clear", pid, &stream).unwrap();
        assert_eq!(receipt, run("clear", pid, &stream).unwrap());
        let queued = state
            .db
            .lock()
            .list_outbound(Some("editor"), false)
            .unwrap();
        assert_eq!(queued.len(), 1);
        assert_eq!(queued[0].text, "/new");
        assert_eq!(receipt["receipt"], queued[0].id);
        // A hold can outlive a terminal. Reusing the agent and PTY IDs
        // must never deliver the old clear to a new conversation.
        state.pty.kill("pty-editor").unwrap();
        spawn();
        state.control.lock().pause("editor", false);
        state.delivery.notify(&state, "editor");
        tokio::time::timeout(std::time::Duration::from_secs(8), async {
            loop {
                assert!(
                    !state.pty.tail("pty-editor").contains("/new"),
                    "the stale clear reached a new terminal"
                );
                if state
                    .db
                    .lock()
                    .list_outbound(Some("editor"), false)
                    .unwrap()
                    .is_empty()
                {
                    break;
                }
                tokio::time::sleep(std::time::Duration::from_millis(20)).await;
            }
        })
        .await
        .expect("stale clear should leave the active queue");
        let old = state.db.lock().list_outbound(Some("editor"), true).unwrap();
        assert_eq!(old[0].state, md_db::QueueItemState::Failed);
        assert_eq!(old[0].last_error.as_deref(), Some("terminal-changed"));
        let pid = state.pty.info("pty-editor").unwrap().pid.unwrap();
        for verb in ["kill", "clear"] {
            let error = run(verb, pid, &stream).unwrap_err();
            assert!(error.contains("terminal changed"), "{error}");
            assert!(!error.contains("protected"), "{error}");
        }
        let stream = state.pty.info("pty-editor").unwrap().stream_id;
        let fresh = run("clear", pid, &stream).unwrap();
        assert_ne!(fresh["receipt"], receipt["receipt"]);
        tokio::time::timeout(std::time::Duration::from_secs(5), async {
            while !state.pty.tail("pty-editor").contains("/new") {
                tokio::time::sleep(std::time::Duration::from_millis(20)).await;
            }
        })
        .await
        .expect("fresh confirmation should clear the replacement session");
        assert_eq!(run("kill", pid, &stream).unwrap()["archived"], "editor");
        assert!(state.pty.info("pty-editor").is_none());
        let saved = state.roster.lock().read(Some(&home)).unwrap();
        assert_eq!(saved.archived[0]["role"], "editor");
        assert_eq!(saved.selected_id.as_deref(), Some("god"));
        assert!(run("kill", pid, &stream).is_err());
        let sleeping = |action: &str, name: &str| {
            let cmd = serde_json::from_value(json!({"action":action,"agentId":"editor",
                "name":name,"provider":"opencode"}))
            .unwrap();
            apply(&state, cmd)
        };
        assert!(sleeping("restore", "wrong").is_err());
        assert_eq!(sleeping("restore", "Ada").unwrap()["restored"], "editor");
        let saved = state.roster.lock().read(Some(&home)).unwrap();
        assert!(saved.archived.is_empty());
        assert_eq!(saved.agents[1]["role"], "editor");
        assert_ne!(
            state.hive.lock().registry()["agents"]["editor"]["archived"],
            true
        );
        assert!(sleeping("restore", "Ada").is_err());
        let (stop, _rx) = tokio::sync::watch::channel(false);
        state
            .delivery
            .acp_turns
            .lock()
            .insert("editor".into(), stop);
        assert!(sleeping("archive", "Ada").is_err());
        state.delivery.acp_turns.lock().remove("editor");
        assert_eq!(sleeping("archive", "Ada").unwrap()["archived"], "editor");
        assert_eq!(
            state
                .roster
                .lock()
                .read(Some(&home))
                .unwrap()
                .archived
                .len(),
            1
        );
        std::fs::remove_dir_all(tmp).unwrap();
    }
}
