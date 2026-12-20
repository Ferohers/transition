//! Session-local AGY telemetry. Use live usage, never cumulative billing totals.
//! The status callback cannot start a turn, acknowledge delivery or release a hold.
use crate::state::AppState;
use serde_json::{Value, json};

pub(crate) fn install(command: &str, args: &mut Vec<String>) {
    if std::path::Path::new(command)
        .file_name()
        .is_none_or(|s| s != "agy")
        || args
            .iter()
            .any(|s| matches!(s.as_str(), "-p" | "--print" | "--headless" | "--"))
    {
        return;
    }
    let index = args
        .iter()
        .position(|s| s == "--settings" || s.starts_with("--settings="));
    let mut settings = json!({});
    let mut inline = false;
    let slot = if let Some(i) = index {
        inline = args[i].starts_with("--settings=");
        let slot = i + usize::from(!inline);
        let Some(raw) = args.get(slot) else { return };
        let Ok(value) = serde_json::from_str::<Value>(raw.trim_start_matches("--settings=")) else {
            return; // Preserve settings files and operator overrides.
        };
        if !value.is_object() || value.get("statusLine").is_some() {
            return;
        }
        settings = value;
        Some(slot)
    } else {
        None
    };
    settings["statusLine"] = json!({
        "type": "command", "enabled": true, "stack_with_default": true,
        "command": r#"if [ -n "$MD_HOOK_URL" ] && [ -n "$MD_HOOK_TOKEN" ]; then curl --noproxy '*' -fs -m 2 -X POST "${MD_HOOK_URL}?event=Status&format=agy" -H "Authorization: Bearer $MD_HOOK_TOKEN" -H "Content-Type: application/json" --data-binary @- >/dev/null || true; fi"#
    });
    if let Some(slot) = slot {
        args[slot] = if inline {
            format!("--settings={settings}")
        } else {
            settings.to_string()
        };
    } else {
        args.extend(["--settings".into(), settings.to_string()]);
    }
}

fn measurement(payload: &Value) -> Option<(u64, u64)> {
    let window = &payload["context_window"];
    let usage = &window["current_usage"];
    let limit = window["context_window_size"].as_u64()?;
    let mut tokens = usage["input_tokens"].as_u64()?;
    for key in [
        "output_tokens",
        "cache_read_input_tokens",
        "cache_creation_input_tokens",
    ] {
        if let Some(value) = usage.get(key) {
            tokens = tokens.checked_add(value.as_u64()?)?;
        }
    }
    (limit > 0 && tokens <= limit).then_some((tokens, limit))
}

pub(crate) fn observe(state: &AppState, id: &str, payload: &Value, now: u64) {
    let Some(sid) = payload["session_id"]
        .as_str()
        .or_else(|| payload["conversation_id"].as_str())
        .filter(|s| !s.is_empty())
    else {
        return;
    };
    // Only a root invocation can establish the session. Ignore initial, old
    // terminal and subagent samples, including any unrelated account fields.
    let sessions = state.hooks.session_by_id.lock();
    if payload["product"] != "antigravity" || sessions.get(id).is_none_or(|s| s != sid) {
        return;
    }
    let mut proof = state.hooks.proof.lock();
    let mut contexts = state.hooks.context_by_id.lock();
    if contexts.get(id).is_some_and(|s| s.ts > now) {
        return;
    }
    let event = if payload["agent_state"] == "idle" {
        "AgyIdle"
    } else {
        "AgyBusy"
    };
    proof.note(Some(id), event, None, None, None, now);
    let Some((tokens, limit)) = measurement(payload) else {
        if contexts.remove(id).is_some() {
            proof.note(Some(id), "ContextReduced", None, None, None, now);
        }
        return;
    };
    let previous = contexts.get(id);
    let changed = previous.is_none_or(|s| (s.tokens, s.limit) != (tokens, limit));
    // AGY doesn't promise a compact hook. A reduction or window change
    // invalidates the old pressure sample, even for a queued draft hold.
    if previous.is_some_and(|s| tokens < s.tokens || limit != s.limit) {
        proof.note(Some(id), "ContextReduced", None, None, None, now);
    }
    contexts.insert(
        id.into(),
        md_hive::hooks::ContextSnapshot {
            agent_id: id.into(),
            tokens,
            limit,
            ts: now,
        },
    );
    drop(contexts);
    drop(proof);
    drop(sessions);
    if changed {
        state.emit(
            "hive:contextUpdate",
            json!({ "agentId": id, "tokens": tokens, "limit": limit }),
        );
    }
}

pub(crate) fn invocation(payload: &mut Value, event: Option<&str>) {
    if event == Some("PreInvocation")
        && payload["rootConversationId"]
            .as_str()
            .is_none_or(|root| root.is_empty() || payload["conversationId"] == root)
        && payload["invocationNum"].as_u64().unwrap_or(0) == 0
        && let Some(input) = payload["lastUserInput"].as_str()
    {
        payload["prompt"] = Value::String(input.to_owned());
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn agy_context_preserves_overrides_and_installs_once() {
        for mut args in [
            vec![],
            vec![
                "--settings".into(),
                r#"{"toolPermission":"always-proceed"}"#.into(),
            ],
            vec![r#"--settings={"model":"example"}"#.into()],
        ] {
            let old = args.clone();
            install("/usr/local/bin/agy", &mut args);
            let first = args.clone();
            install("agy", &mut args);
            assert_eq!(args, first);
            let value: Value =
                serde_json::from_str(args.last().unwrap().trim_start_matches("--settings="))
                    .unwrap();
            assert_eq!(value["statusLine"]["stack_with_default"], true);
            assert!(
                value["statusLine"]["command"]
                    .as_str()
                    .unwrap()
                    .contains("event=Status&format=agy")
            );
            if old.len() == 2 {
                assert_eq!(value["toolPermission"], "always-proceed");
            }
            if old.len() == 1 {
                assert_eq!(value["model"], "example");
            }
        }
        for raw in [
            "settings.json",
            r#"{"statusLine":{"command":"custom"}}"#,
            "false",
        ] {
            let mut args = vec!["--settings".into(), raw.to_string()];
            install("agy", &mut args);
            assert_eq!(args, ["--settings", raw]);
        }
    }

    #[test]
    fn agy_context_only_uses_checked_current_usage() {
        let mut p = json!({"context_window":{"context_window_size":1000,"total_input_tokens":800000,
            "current_usage":{"input_tokens":120,"output_tokens":20,"cache_creation_input_tokens":10,"cache_read_input_tokens":350}}});
        assert_eq!(measurement(&p), Some((500, 1000)));
        for value in [
            json!(null),
            json!({"input_tokens":1001}),
            json!({"input_tokens":-2}),
            json!({"input_tokens":u64::MAX,"output_tokens":1}),
        ] {
            p["context_window"]["current_usage"] = value;
            assert_eq!(measurement(&p), None);
        }
    }
}

#[cfg(test)]
mod bridge_tests {
    use super::*;
    use axum::{
        body::Body,
        http::{Request, StatusCode},
    };
    use tower::ServiceExt;

    async fn send(state: &AppState, event: &str, body: Value, token: &str) -> StatusCode {
        crate::routes_hive_hooks::hive_hook_control_router()
            .with_state(state.clone())
            .oneshot(
                Request::post(format!("/hook/god?event={event}&format=agy"))
                    .header("authorization", format!("Bearer {token}"))
                    .header("content-type", "application/json")
                    .body(Body::from(body.to_string()))
                    .unwrap(),
            )
            .await
            .unwrap()
            .status()
    }

    #[tokio::test]
    async fn agy_context_requires_authenticated_current_measurement_and_new_root_work() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("agy-status");
        let token = state.hooks.issue_agent_token("god", None);
        let status = |id: &str, used: u64| {
            json!({"session_id":id, "product":"antigravity","agent_state":"idle",
            "context_window":{"context_window_size":1000,"current_usage":{"input_tokens":used}}})
        };
        let prompt = |input: &str, n: u64| {
            json!({"conversationId":"conv","rootConversationId":"conv",
            "lastUserInput":input,"invocationNum":n})
        };
        let fresh = || {
            state
                .hooks
                .proof
                .lock()
                .has_fresh_compact_work("god", u64::MAX)
        };
        assert_eq!(
            send(&state, "Status", status("conv", 880), "wrong").await,
            StatusCode::UNAUTHORIZED
        );
        assert_eq!(
            send(&state, "Status", status("conv", 880), &token).await,
            StatusCode::OK
        );
        assert!(state.hooks.context_by_id.lock().is_empty());
        assert_eq!(
            send(&state, "PreInvocation", prompt("real work", 0), &token).await,
            StatusCode::OK
        );
        assert!(fresh());
        send(&state, "Status", status("different", 820), &token).await;
        assert!(state.hooks.context_by_id.lock().is_empty());
        send(&state, "Status", status("conv", 820), &token).await;
        assert_eq!(state.hooks.context_by_id.lock()["god"].tokens, 820);
        send(&state, "Status", status("conv", 610), &token).await;
        assert!(
            !fresh(),
            "a native reduction must consume the old work even above threshold"
        );
        tokio::time::sleep(std::time::Duration::from_millis(3)).await;
        send(&state, "PreInvocation", prompt("real work", 1), &token).await;
        send(&state, "Status", status("conv", 630), &token).await;
        assert!(!fresh(), "tool continuations cannot rearm maintenance");
        send(&state, "PreInvocation", prompt("/compact", 0), &token).await;
        assert!(!fresh());
        tokio::time::sleep(std::time::Duration::from_millis(3)).await;
        send(&state, "PreInvocation", prompt("new turn", 0), &token).await;
        assert!(fresh());
        assert!(
            !state
                .hooks
                .proof
                .lock()
                .has_fresh_compact_work("god", state.hooks.context_by_id.lock()["god"].ts)
        );
        send(&state, "Status", status("conv", 700), &token).await;
        assert!(
            state
                .hooks
                .proof
                .lock()
                .has_fresh_compact_work("god", state.hooks.context_by_id.lock()["god"].ts)
        );
        state.hooks.reset_agent_session("god");
        assert_eq!(
            send(&state, "Status", status("conv", 999), &token).await,
            StatusCode::UNAUTHORIZED
        );
        assert!(!fresh());
        std::fs::remove_dir_all(dir).ok();
    }
}
