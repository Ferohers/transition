//! Temps report through the worker lifecycle. Assignment receipts belong to residents.
use crate::{error::ApiError, state::AppState};
use serde_json::{Value, json};
use std::path::Path;

#[derive(Clone, Copy)]
pub(crate) enum Mode {
    Runner,
    Outbox,
}

impl Mode {
    pub(crate) fn at_launch(provider: &str, structured: bool) -> Self {
        if structured && md_providers::runner::structured_result_required(provider) {
            Self::Runner
        } else {
            Self::Outbox
        }
    }

    pub(crate) fn name(self) -> &'static str {
        match self {
            Self::Runner => "runner",
            Self::Outbox => "outbox",
        }
    }

    pub(crate) fn instructions(self, root: &Path, worker: &str, requester: &str) -> String {
        let rule = crate::hive_commands_md::TEMP_FINISH;
        let action = match self {
            Self::Runner => format!(
                "Return a concise summary, checks and output paths in your final response. Office sends the result to `{requester}` when the turn finishes. Do not write an outbox report."
            ),
            Self::Outbox => {
                let path = root
                    .join("agents")
                    .join(worker)
                    .join("outbox")
                    .join(format!("done-{worker}.json"));
                let report = json!({"to":requester, "act":"done", "subject":"Result", "body":"<summary, checks and output paths>"});
                format!(
                    "When finished, write ONE JSON file to `{}`. Replace the body with your result. Office settles the task. Send no separate report.\n{report}",
                    path.display()
                )
            }
        };
        format!("[OFFICE TEMP REPORT]\n{rule}\n{action}")
    }
}

fn can_report(card: &Value) -> bool {
    card["status"] == "doing"
        && !md_hive::dag::task_is_stopped(card)
        && md_hive::dag::open_human_qa_count(card) == 0
}

/// After checking ownership, redirect active temps before interpreting any receipt.
/// Leave completed cards to the existing idempotency and receipt checks.
pub(crate) fn check_resident_completion(
    state: &AppState,
    caller: &str,
    card: &Value,
) -> Result<(), ApiError> {
    let Some(temp) = card["tempOwner"].as_str() else {
        return Ok(());
    };
    if card["assignee"] != temp || card["status"] == "done" {
        return Ok(());
    }
    if !can_report(card) {
        return Err(ApiError::conflict(
            "task_inactive",
            "Wait for the task to resume and outstanding questions to be resolved.",
        ));
    }
    let message = if caller == "god" {
        format!(
            "Wait for {temp} to report. Direct the temp to tempCompletion in md-hive status. Office settles its worktree."
        )
    } else {
        let mut hive = state.hive.lock();
        hive.root()
            .and_then(|root| recover(&root, &hive.registry(), std::slice::from_ref(card), temp))
            .unwrap_or_else(|| crate::hive_commands_md::TEMP_FINISH.to_owned())
    };
    Err(ApiError::conflict("temp_report_required", message))
}

/// Recover only the current worker's instructions from the recorded launch.
/// Provider alone cannot distinguish a structured run from an interactive one.
pub(crate) fn recover(
    root: &Path,
    registry: &Value,
    cards: &[Value],
    worker: &str,
) -> Option<String> {
    let agent = &registry["agents"][worker];
    let launch = &agent["tempLaunch"];
    if agent["isTemp"] != true || agent["archived"] == true || agent["stopped"] == true {
        return None;
    }
    let task_id = launch["taskId"].as_str()?;
    let card = cards.iter().find(|card| card["id"] == task_id)?;
    if card["tempOwner"] != worker || card["assignee"] != worker || !can_report(card) {
        return None;
    }
    let mode = match launch["completionMode"].as_str()? {
        "runner" => Mode::Runner,
        "outbox" => Mode::Outbox,
        _ => return None,
    };
    let requester = launch["requestedBy"]
        .as_str()
        .filter(|s| !s.is_empty())
        .unwrap_or("god");
    Some(mode.instructions(root, worker, requester))
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::temp_shortcuts::{build_shortcut_job_prompt, default_temp_shortcuts};

    #[test]
    fn shortcuts_use_the_launch_mode_even_when_the_brief_requests_a_receipt() {
        let shortcut = &default_temp_shortcuts()[0];
        for (provider, structured, mode) in [
            ("antigravity", true, "runner"),
            ("agy", false, "outbox"),
            ("opencode", true, "outbox"),
            ("opencode", false, "outbox"),
        ] {
            let route = Mode::at_launch(provider, structured);
            assert_eq!(route.name(), mode);
            let instructions = route.instructions(Path::new("/office floor"), "worker-fast", "god");
            let prompt = build_shortcut_job_prompt(
                "Write here",
                "god",
                "Send the post. Use md-hive complete with a receipt.",
                "worker-fast",
                shortcut,
                &instructions,
            );
            assert_eq!(prompt.matches("[OFFICE TEMP REPORT]").count(), 1);
            assert!(prompt.ends_with(&instructions));
            assert!(prompt.contains(&shortcut.deliverable_contract));
            assert_eq!(prompt.contains("in your final response"), mode == "runner");
            assert_eq!(
                prompt.contains("/office floor/agents/worker-fast/outbox/done-worker-fast.json"),
                mode == "outbox"
            );
        }
    }

    #[test]
    fn recovery_requires_a_current_matching_launch_and_never_guesses_the_mode() {
        let root = Path::new("/office");
        let card =
            json!({"id":"job","assignee":"worker-a","tempOwner":"worker-a","status":"doing"});
        let reg = json!({"agents":{"worker-a":{"isTemp":true,"tempLaunch":{
            "taskId":"job","requestedBy":"god","completionMode":"runner"
        }}}});
        let current = |registry: &Value, card: Value| recover(root, registry, &[card], "worker-a");
        assert!(current(&reg, card.clone()).is_some());
        for (field, value) in [
            ("status", "done"),
            ("id", "other"),
            ("tempOwner", "worker-b"),
        ] {
            let mut changed = card.clone();
            changed[field] = json!(value);
            assert!(current(&reg, changed).is_none());
        }
        for field in ["archived", "stopped"] {
            let mut changed = reg.clone();
            changed["agents"]["worker-a"][field] = json!(true);
            assert!(current(&changed, card.clone()).is_none());
        }
        for mode in [Value::Null, json!("other")] {
            let mut changed = reg.clone();
            changed["agents"]["worker-a"]["tempLaunch"]["completionMode"] = mode;
            assert!(current(&changed, card.clone()).is_none());
        }
    }
}
