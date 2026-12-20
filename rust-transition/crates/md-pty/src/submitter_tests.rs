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
async fn antigravity_workspace_trust_keeps_queued_text_out_of_the_terminal() {
    let mgr = PtyManager::new();
    let pty_id = "pty-agy-trust";
    mgr.spawn(SpawnOptions {
        id: pty_id.into(),
        command: "/bin/sh".into(),
        args: vec![
            "-c".into(),
            "printf '%s\\n' 'Do you trust the contents of this project?' '> Yes, I trust this folder' '  No, exit'; IFS= read -r line; printf 'unexpected input: %s' \"$line\"; sleep 5".into(),
        ],
        cwd: "/tmp".into(),
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        provider: Some("antigravity".into()),
        resume: None,
        shell_script: None,
        hive: None,
    });
    let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
    let result = submitter
        .submit_with_context(
            PtySubmitRequest {
                stream_id: None,
                pty_id: pty_id.into(),
                agent_id: None,
                provider: "antigravity".into(),
                text: "must stay queued".into(),
                source: "human".into(),
                settle_ms: None,
                press_only: false,
                idle: Some(true),
                ref_id: None,
            },
            None,
            &MockHooks::new(),
            |_| panic!("trust screen must not receive input"),
        )
        .await
        .unwrap();
    assert_eq!(result.reason.as_deref(), Some("workspace-trust"));
    assert_eq!(result.presses, 0);
    assert!(!mgr.tail(pty_id).contains("must stay queued"));
    let _ = mgr.kill(pty_id);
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
        provider: Some("opencode".into()),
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
                stream_id: None,
                pty_id: "pty-a1".into(),
                agent_id: Some("a1".into()),
                provider: "opencode".into(),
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
                stream_id: None,
                pty_id: "pty-a1".into(),
                agent_id: Some("a1".into()),
                provider: "opencode".into(),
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
        provider: Some("opencode".into()),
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
                stream_id: None,
                pty_id: "pty-a2".into(),
                agent_id: Some("a2".into()),
                provider: "opencode".into(),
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
                stream_id: None,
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
                stream_id: None,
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
                stream_id: None,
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
                stream_id: None,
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
                stream_id: None,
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

#[tokio::test]
async fn opencode_does_not_stall_boot_wait_when_hooks_or_prior_submit_confirm_ready() {
    let mgr = PtyManager::new();
    mgr.spawn(SpawnOptions {
        id: "pty-oc-ready".into(),
        cwd: std::env::temp_dir().to_string_lossy().into_owned(),
        command: "/bin/sh".into(),
        args: vec!["-c".into(), "echo ready; sleep 10".into()],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".into()),
        resume: None,
        hive: None,
    });
    tokio::time::sleep(Duration::from_millis(60)).await;

    let timings = SubmitTimings {
        boot_wait_ms: 1_500,
        boot_min_ms: 0,
        ready_poll_ms: 20,
        ..SubmitTimings::fast_for_test()
    };
    let submitter = PtySubmitter::with_timings(mgr.clone(), timings);
    let hooks = MockHooks::new();
    *hooks.activity_at.lock() = u64::MAX;
    hooks
        .prompts
        .lock()
        .push((u64::MAX, prompt_tail("first task")));

    let first = tokio::time::timeout(
        Duration::from_secs(2),
        submitter.submit_with_context(
            PtySubmitRequest {
                stream_id: None,
                pty_id: "pty-oc-ready".into(),
                agent_id: Some("oc-ready".into()),
                provider: "opencode".into(),
                text: "first task".into(),
                source: "queue".into(),
                settle_ms: None,
                press_only: false,
                idle: Some(true),
                ref_id: None,
            },
            None,
            &hooks,
            |_| {},
        ),
    )
    .await
    .expect("opencode submit stalled in boot_wait despite hook activity")
    .unwrap();
    assert_eq!(first.outcome, "submitted");
    assert!(first.ms < 1_000, "unexpected boot stall: {}ms", first.ms);

    // Even if hook activity timestamp is no longer used, prior successful submit on this PTY
    // proves OpenCode already booted so follow-up submits must not wait 15s again.
    *hooks.activity_at.lock() = 0;
    hooks
        .prompts
        .lock()
        .push((u64::MAX, prompt_tail("second task")));
    let second = tokio::time::timeout(
        Duration::from_secs(2),
        submitter.submit_with_context(
            PtySubmitRequest {
                stream_id: None,
                pty_id: "pty-oc-ready".into(),
                agent_id: Some("oc-ready".into()),
                provider: "opencode".into(),
                text: "second task".into(),
                source: "queue".into(),
                settle_ms: None,
                press_only: false,
                idle: Some(true),
                ref_id: None,
            },
            None,
            &hooks,
            |_| {},
        ),
    )
    .await
    .expect("opencode follow-up submit stalled in boot_wait")
    .unwrap();
    assert_eq!(second.outcome, "submitted");
    assert!(second.ms < 1_000, "unexpected follow-up stall: {}ms", second.ms);
    let _ = mgr.kill("pty-oc-ready");
}

#[tokio::test]
async fn submits_large_multikb_prompt_via_chunked_writes() {
    let tmp = std::env::temp_dir().join(format!("md-huge-prompt-{}", uuid::Uuid::new_v4()));
    let _ = std::fs::create_dir_all(&tmp);
    let cap_file = tmp.join("captured.txt");
    let mgr = PtyManager::new();
    mgr.spawn(SpawnOptions {
        id: "pty-huge".into(),
        cwd: tmp.to_string_lossy().into_owned(),
        command: "/bin/sh".into(),
        args: vec![
            "-c".into(),
            format!("stty raw -echo; cat > \"{}\"", cap_file.to_string_lossy()),
        ],
        cols: Some(80),
        rows: Some(24),
        env: HashMap::new(),
        shell_script: None,
        provider: Some("opencode".into()),
        resume: None,
        hive: None,
    });
    tokio::time::sleep(Duration::from_millis(40)).await;

    let huge = format!("BEGIN-{}\nEND-MARKER", "x".repeat(12_000));
    let hooks = MockHooks::new();
    hooks.prompts.lock().push((u64::MAX, prompt_tail(&huge)));
    let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
    let res = submitter
        .submit_with_context(
            PtySubmitRequest {
                stream_id: None,
                pty_id: "pty-huge".into(),
                agent_id: Some("huge".into()),
                provider: "opencode".into(),
                text: huge.clone(),
                source: "queue".into(),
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
    assert_eq!(res.outcome, "submitted");
    assert_eq!(res.chars, huge.chars().count());

    tokio::time::timeout(Duration::from_secs(2), async {
        loop {
            if let Ok(bytes) = std::fs::read(&cap_file)
                && String::from_utf8_lossy(&bytes).contains("END-MARKER")
            {
                break;
            }
            tokio::time::sleep(Duration::from_millis(20)).await;
        }
    })
    .await
    .expect("chunked write must deliver entire 12KB payload including END-MARKER");

    let _ = mgr.kill("pty-huge");
    let _ = std::fs::remove_dir_all(&tmp);
}

#[tokio::test]
async fn background_compact_only_types_in_an_identified_empty_prompt() {
    let mgr = PtyManager::new();
    let id = "pty-fallback-compact";
    assert!(mgr.spawn(SpawnOptions {
        id: id.into(), cwd: "/tmp".into(), command: "/bin/sh".into(),
        args: vec!["-c".into(), "echo ready; cat".into()],
        cols: Some(80), rows: Some(24), env: HashMap::new(),
        provider: Some("opencode".into()), resume: None, shell_script: None, hive: None,
    }).ok);
    let submitter = PtySubmitter::with_timings(mgr.clone(), SubmitTimings::fast_for_test());
    let hooks = MockHooks::new();
    let began = AtomicUsize::new(0);
    for (input, expected) in [
        (None, Some("terminal-not-ready")),
        (Some("save my draft"), Some("draft-in-box")),
        (Some("[Pasted ~8 lines]"), Some("draft-in-box")),
        (Some(""), None),
    ] {
        let mut lines = vec!["├──────┼────────┤".into(), "│ data │ output │".into(), "├──────┼────────┤".into()];
        if let Some(text) = input {
            lines.extend(["┃".into(), format!("┃ {text}"), "┃".into(), "┃ Build · test".into(), "╹▀▀▀▀▀▀▀▀▀▀▀▀▀".into()]);
        }
        let probe = ScriptedProbe::new(vec![TerminalProbeReply {
            id: "screen".into(), safe: !box_has_unsent_draft(&lines), lines: Some(lines), pooled: false,
        }]);
        let result = submitter.submit_with_context(PtySubmitRequest {
            stream_id: None, pty_id: id.into(), agent_id: Some("fallback-compact".into()),
            provider: "opencode".into(), text: "/compact".into(), source: "server-compact".into(),
            settle_ms: None, press_only: false, idle: Some(true), ref_id: None,
        }, Some(&probe), &hooks, |_| { began.fetch_add(1, Ordering::SeqCst); }).await.unwrap();
        assert_eq!(result.reason.as_deref(), expected);
        assert_eq!(result.presses, u32::from(expected.is_none()));
    }
    assert_eq!(began.load(Ordering::SeqCst), 1);
    let _ = mgr.kill(id);
}
