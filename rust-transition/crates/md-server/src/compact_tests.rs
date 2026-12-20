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

fn agy_status(state: &AppState, tokens: u64, phase: &str, at: u64) {
    crate::agy_context::observe(
        state,
        "god",
        &serde_json::json!({
            "product":"antigravity", "session_id":"conv", "agent_state":phase,
            "context_window":{"total_input_tokens":500_000, "context_window_size":1000,
                "current_usage":{"input_tokens":tokens}}
        }),
        at,
    );
}

#[tokio::test]
async fn agy_compact_uses_one_return_across_manual_pressure_and_asked_requests() {
    check_agy_terminal("accepted", "delivered").await;
    check_agy_terminal("changed-input", "uncertain").await;
    check_agy_terminal("draft", "failed").await;
    check_agy_terminal("replaced", "failed").await;
}

async fn compact_from_ui(state: &AppState, path: &str) -> serde_json::Value {
    use axum::{
        body::{Body, to_bytes},
        http::Request,
    };
    use tower::ServiceExt;
    let app = crate::routes_hive_delivery::hive_delivery_router()
        .merge(crate::routes_pty::pty_router())
        .with_state(state.clone());
    let body = if path.ends_with("/submit") {
        serde_json::json!({"agentId":"god","ptyId":"pty-god","provider":"antigravity","text":"/compact","source":"queue"})
    } else {
        serde_json::json!({"text":" /compact ", "kind":"compact"})
    };
    let response = app
        .oneshot(
            Request::post(path)
                .header("content-type", "application/json")
                .body(Body::from(body.to_string()))
                .unwrap(),
        )
        .await
        .unwrap();
    serde_json::from_slice(&to_bytes(response.into_body(), 16384).await.unwrap()).unwrap()
}

async fn check_agy_terminal(case: &str, expected: &str) {
    use crate::hive_poller_maintenance::{execute_context_trigger, request_compact};
    use std::time::Duration;
    let (tmp, home, mut state) = hive_test_state("agy-compact");
    state.hive.lock().ensure_hive().unwrap();
    state.hive.lock().sync_roster(&[serde_json::json!({
        "id":"god","name":"Altan","isGod":true,"provider":"antigravity","cwd":home,"sleeping":false
    })], &[]).unwrap();
    state
        .config
        .lock()
        .update(serde_json::json!({"godProvider":"antigravity",
        "contextTrigger":{"compact":{"enabled":true,"minContextPct":40,"force":true}}}))
        .unwrap();
    let timings = md_pty::submitter::SubmitTimings {
        submit_delay_ms: 150,
        final_wait_ms: 400,
        boot_wait_ms: 600,
        ..md_pty::submitter::SubmitTimings::fast_for_test()
    };
    state.submitter = md_pty::submitter::PtySubmitter::with_timings(state.pty.clone(), timings);
    let script = r#"
import os, sys, tty
tty.setraw(0)
mode = sys.argv[1]
def draw(text):
    print('\x1b[2J\x1b[H' + '─'*48 + '\r\n> ' + text + '\r\n' + '─'*48 + ' ctx 80%\r\n? for shortcuts', end='', flush=True)
draw('my unsent draft' if mode == 'draft' else '')
with open('received', 'wb', buffering=0) as out:
    while True:
        data = os.read(0, 1024)
        out.write(data)
        if b'\r' in data:
            draw('')
        elif b' ' in data:
            draw('/compact extra' if mode == 'changed-input' else '/compact ')
"#;
    let pty = "pty-god";
    assert!(
        state
            .pty
            .spawn(md_pty::manager::SpawnOptions {
                id: pty.into(),
                cwd: home.to_string_lossy().into_owned(),
                command: "python3".into(),
                args: vec!["-c".into(), script.into(), case.into()],
                env: Default::default(),
                cols: Some(80),
                rows: Some(24),
                shell_script: None,
                provider: Some("antigravity".into()),
                resume: None,
                hive: None,
            })
            .ok
    );
    tokio::time::timeout(Duration::from_secs(4), async {
        while !state.pty.tail(pty).contains("shortcuts") {
            tokio::time::sleep(Duration::from_millis(10)).await;
        }
    })
    .await
    .unwrap();
    let now = now_ms();
    state
        .hooks
        .session_by_id
        .lock()
        .insert("god".into(), "conv".into());
    state.hooks.proof.lock().note(
        Some("god"),
        "UserPromptSubmit",
        Some("work"),
        None,
        None,
        now - 10,
    );
    let tick = || {
        execute_context_trigger(
            &state,
            "compact",
            &serde_json::json!({"force":true}),
            None,
            now_ms(),
        )
    };
    agy_status(&state, 810, "working", now - 5);
    tick();
    assert!(
        state
            .db
            .lock()
            .list_outbound(None, true)
            .unwrap()
            .is_empty()
    );
    state
        .hooks
        .proof
        .lock()
        .note(Some("god"), "Stop", None, None, None, now - 2);
    agy_status(&state, 820, "idle", now - 1);
    state.control.lock().pause("god", true);
    tick();
    state.asked_compact.lock().ask("god", now);
    crate::hive_poller::run_compact_and_clear_requests(&state);
    assert!(state.asked_compact.lock().waiting().is_empty());
    let item = request_compact(&state, "god").unwrap();
    assert_eq!(item.text, "/compact");
    assert_eq!(item.source, "server-compact");
    assert_ne!(item.priority, 1);
    let stream = state.pty.info(pty).unwrap().stream_id;
    assert_eq!(item.precondition, Some(format!("pty-stream:{stream}")));
    let (messages, terminal) = tokio::join!(
        compact_from_ui(&state, "/api/v1/agents/god/messages"),
        compact_from_ui(&state, "/api/v1/pty/submit")
    );
    assert_eq!(messages["item"]["id"], item.id);
    assert_eq!(terminal["item"]["id"], item.id);
    assert_eq!(terminal["sent"], false);
    crate::hive_poller::run_context_trigger_tick(
        &state,
        &mut Default::default(),
        &mut Default::default(),
    );
    assert_eq!(state.db.lock().list_outbound(None, true).unwrap().len(), 1);
    if case == "replaced" {
        state
            .hooks
            .session_by_id
            .lock()
            .insert("god".into(), "new".into());
    }
    state.control.lock().pause("god", false);
    state.delivery.notify(&state, "god");
    let mut saw_draft = false;
    let result = tokio::time::timeout(Duration::from_secs(8), async {
        loop {
            let row = state.db.lock().list_outbound(None, true).unwrap().remove(0);
            if case == "draft" && !saw_draft && row.last_error.as_deref() == Some("draft-in-box") {
                saw_draft = true;
                assert_eq!(row.attempts, 0);
                // AGY compacted independently while Office was holding a draft.
                state.asked_compact.lock().ask("god", now_ms());
                agy_status(&state, 510, "idle", now_ms());
                crate::hive_poller::run_compact_and_clear_requests(&state);
                assert!(state.asked_compact.lock().waiting().is_empty());
                state.delivery.notify(&state, "god");
            }
            if row.state.as_str() == expected {
                break;
            }
            tokio::time::sleep(Duration::from_millis(25)).await;
        }
    })
    .await;
    if result.is_ok() && case == "accepted" {
        assert_eq!(request_compact(&state, "god").unwrap().id, item.id);
        agy_status(&state, 820, "idle", now_ms());
        tick();
    }
    if case == "changed-input" {
        state.delivery.recover_and_notify_all(&state);
        assert!(request_compact(&state, "god").is_err());
        let again = compact_from_ui(&state, "/api/v1/agents/god/messages").await;
        assert_eq!(again["ok"], false);
    }
    let rows = state.db.lock().list_outbound(None, true).unwrap();
    if case == "accepted" {
        state.control.lock().pause("god", true);
        let at = now_ms() + 1;
        state.hooks.proof.lock().note(
            Some("god"),
            "UserPromptSubmit",
            Some("new work"),
            None,
            None,
            at,
        );
        tick();
        assert_eq!(state.db.lock().list_outbound(None, true).unwrap().len(), 1);
        state
            .hooks
            .proof
            .lock()
            .note(Some("god"), "Stop", None, None, None, at + 1);
        agy_status(&state, 930, "idle", at + 2);
        tick();
        tick();
        assert_eq!(state.db.lock().list_outbound(None, true).unwrap().len(), 2);
    }
    let received = std::fs::read(home.join("received")).unwrap();
    let tail = state.pty.tail(pty);
    state.delivery.clear_all();
    state.pty.kill_all();
    std::fs::remove_dir_all(tmp).ok();
    assert!(result.is_ok(), "{case}: {rows:?} {tail:?}");
    assert_eq!(rows.len(), 1);
    assert_eq!(saw_draft, case == "draft");
    let wanted = match case {
        "accepted" => "/compact \r",
        "changed-input" => "/compact ",
        _ => "",
    };
    assert_eq!(received, wanted.as_bytes(), "{case}");
}
