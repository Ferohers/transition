use super::*;

#[tokio::test]
async fn context_pressure_and_asked_compact_defer_mid_turn_until_stop() {
    let (tmp, home_dir, state) = hive_test_state("compact-defer");
    let now = now_ms();
    let mut rx = state.events_tx.subscribe();

    let snap = md_hive::roster::RosterSnapshot {
        version: 1,
        saved_at: None,
        agents: vec![serde_json::json!({
            "id": "god",
            "isGod": true,
            "name": "Altan",
            "provider": "opencode",
            "status": "working",
            "cwd": home_dir
        })],
        archived: vec![],
        restorable: vec![],
        queues: HashMap::new(),
        selected_id: None,
    };
    assert!(state.roster.lock().write(Some(&home_dir), &snap).ok);
    state.hive.lock().ensure_hive().unwrap();
    state
        .hive
        .lock()
        .sync_roster(&snap.agents, &snap.archived)
        .unwrap();

    let spawn_res = state.pty.spawn(md_pty::manager::SpawnOptions {
        id: "pty-god".to_string(),
        cwd: home_dir.to_string_lossy().into_owned(),
        command: "/bin/sleep".to_string(),
        args: vec!["5".to_string()],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".to_string()),
        resume: None,
        hive: None,
    });
    assert!(spawn_res.ok, "spawn failed: {:?}", spawn_res.error);

    state.hooks.context_by_id.lock().insert(
        "god".to_string(),
        md_hive::hooks::ContextSnapshot {
            agent_id: "god".to_string(),
            tokens: 148_300,
            limit: 200_000,
            ts: now,
        },
    );
    state.asked_compact.lock().ask("god", now);

    {
        let mut sup = state.supervisor.lock();
        sup.note_spawn("god", Some("opencode"), now);
        sup.note_hook("god", "UserPromptSubmit", None, false, now + 10);
    }

    let mut last_cadence: HashMap<&'static str, u64> = HashMap::new();
    let mut last_pressure: HashMap<String, crate::hive_poller::PressureCompactRecord> =
        HashMap::new();

    crate::hive_poller::run_compact_and_clear_requests(&state);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(
        last_pressure.is_empty(),
        "pressure compact must not record cooldown while mid-turn"
    );
    assert_eq!(
        state.asked_compact.lock().waiting(),
        vec!["god".to_string()]
    );

    // Still deferred while waiting on an MCP tool call.
    state.supervisor.lock().note_hook(
        "god",
        "PreToolUse",
        Some("mcp__canva_create"),
        false,
        now + 20,
    );
    crate::hive_poller::run_compact_and_clear_requests(&state);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(last_pressure.is_empty());
    while let Ok(ev) = rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:compactStatus",
            "must not emit compactStatus while mid-turn"
        );
    }

    state.hooks.proof.lock().note(
        Some("god"),
        "UserPromptSubmit",
        Some("work"),
        None,
        None,
        now - 1,
    );
    state
        .supervisor
        .lock()
        .note_hook("god", "Stop", None, false, now + 30);
    crate::hive_poller::run_compact_and_clear_requests(&state);
    last_cadence.insert("compact", 1);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    let mut notices = 0;
    while let Ok(ev) = rx.try_recv() {
        if ev.channel == "hive:compactStatus" && ev.payload["agentId"] == "god" {
            notices += 1;
        }
    }
    assert_eq!(
        notices, 1,
        "ask, cadence and pressure must share one attempt"
    );
    assert_eq!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .len(),
        1
    );
    state.db.lock().clear_all().unwrap();
    let at = now_ms();
    {
        let mut proof = state.hooks.proof.lock();
        proof.note(
            Some("god"),
            "UserPromptSubmit",
            Some("/compact"),
            None,
            None,
            at,
        );
        proof.note(Some("god"), "PreCompact", None, None, None, at + 1);
        proof.note(Some("god"), "Stop", None, None, None, at + 2);
    }
    state.hooks.context_by_id.lock().clear();
    let cadence = || {
        crate::hive_poller_maintenance::execute_context_trigger(
            &state,
            "compact",
            &serde_json::json!({}),
            None,
            at + 2_400_000,
        )
    };
    cadence();
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .is_empty()
    );
    state.hooks.context_by_id.lock().insert(
        "god".into(),
        md_hive::hooks::ContextSnapshot {
            agent_id: "god".into(),
            tokens: 148_300,
            limit: 200_000,
            ts: at + 3,
        },
    );
    cadence();
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .is_empty()
    );
    state.hooks.proof.lock().note(
        Some("god"),
        "UserPromptSubmit",
        Some("next"),
        None,
        None,
        at + 4,
    );
    cadence();
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .is_empty()
    );
    state.hooks.context_by_id.lock().get_mut("god").unwrap().ts = at + 5;
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(last_pressure.contains_key("god"));
    while rx.try_recv().is_ok() {}

    // Re-running on the exact same ContextSnapshot (even after cooldown / PostCompact) must not
    // re-submit `/compact` and cause "Nothing to compact yet" loops.
    last_pressure.get_mut("god").unwrap().attempted_at = 0;
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    while let Ok(ev) = rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:compactStatus",
            "must not re-trigger pressure compact for the same unchanged context snapshot"
        );
    }

    // Even if a tiny turn updates snap.ts, a recent compaction.unavailable backs off unless tokens grow >= 10%.
    let avail_now = crate::routes_hive::now_ms();
    state
        .hooks
        .proof
        .lock()
        .note_compact_unavailable("god", avail_now);
    state.hooks.context_by_id.lock().insert(
        "god".to_string(),
        md_hive::hooks::ContextSnapshot {
            agent_id: "god".to_string(),
            tokens: 150_000,
            limit: 200_000,
            ts: avail_now + 10,
        },
    );
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    while let Ok(ev) = rx.try_recv() {
        assert_ne!(
            ev.channel, "hive:compactStatus",
            "must back off after compaction.unavailable when tokens have not grown meaningfully"
        );
    }

    // Cadence ticks must NOT compact already-compacted or freshly booted idle sessions ("Nothing to compact yet").
    let _ = state.db.lock().clear_all();
    last_cadence.insert("compact", 1u64);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .is_empty(),
        "cadence must honor unavailable backoff"
    );
    state.hooks.context_by_id.lock().clear();
    *state.hooks.proof.lock() = md_hive::hook_proof::HookProofRecord::new();
    last_cadence.insert("compact", 1u64);
    crate::hive_poller::run_context_trigger_tick(&state, &mut last_cadence, &mut last_pressure);
    assert!(
        state
            .db
            .lock()
            .list_outbound(Some("god"), false)
            .unwrap()
            .is_empty(),
        "cadence must skip idle sessions with zero turns"
    );

    state.pty.kill_all();
    std::fs::remove_dir_all(&tmp).ok();
}
