//! A read-only view of coordination for the floor, Advance and health probes.
//! No receipt, message body, provider error or recovery action crosses this boundary.
use super::handoffs::REVIEW_ATTEMPTS;
use md_core::domain::FlowHealthLevel;
use serde::Serialize;
use serde_json::Value;

const DETAIL_LIMIT: usize = 20;

#[derive(Serialize)]
struct Delivery<'a> {
    id: &'a str,
    recipient: &'a str,
    kind: &'static str,
    attempts: u64,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(crate) struct Coordination<'a> {
    pub(crate) level: FlowHealthLevel,
    poller: &'static str,
    ledger_available: bool,
    queue_available: bool,
    uncertain: i64,
    stuck: i64,
    pending_assignments: usize,
    pending_reports: usize,
    retrying: usize,
    needs_review: usize,
    attention: Vec<Delivery<'a>>,
    retries: Vec<Delivery<'a>>,
    deferred: usize,
    integration_pending: usize,
}

pub(crate) fn observe(
    ledger: &Value,
    available: bool,
    counts: Option<[i64; 4]>,
) -> Coordination<'_> {
    summarize(
        ledger,
        available,
        counts,
        crate::hive_poller::poller_status(),
    )
}

fn summarize<'a>(
    ledger: &'a Value,
    available: bool,
    counts: Option<[i64; 4]>,
    poller: &'static str,
) -> Coordination<'a> {
    let [_, _, uncertain, stuck] = counts.unwrap_or_default();
    let mut result = Coordination {
        level: FlowHealthLevel::Green,
        poller,
        ledger_available: available,
        queue_available: counts.is_some(),
        uncertain,
        stuck,
        pending_assignments: 0,
        pending_reports: 0,
        retrying: 0,
        needs_review: 0,
        attention: Vec::new(),
        retries: Vec::new(),
        deferred: 0,
        integration_pending: 0,
    };
    if available {
        for task in ledger["tasks"].as_array().into_iter().flatten() {
            result.include(task);
        }
    }
    result.level = if !available
        || counts.is_none()
        || poller == "stalled"
        || uncertain > 0
        || result.needs_review > 0
    {
        FlowHealthLevel::Red
    } else if stuck > 0 || result.retrying > 0 {
        FlowHealthLevel::Yellow
    } else {
        FlowHealthLevel::Green
    };
    result
}

// Keep the pending totals even when a hold or a stale receipt rules out
// recovery. Only expose attempts for the current direction and receipt.
pub(super) fn pending_delivery(task: &Value) -> Option<(&str, &'static str, Option<u64>)> {
    let (receipt, recipient, kind) = match task["status"].as_str() {
        Some("done") => (task["pendingReport"].as_str()?, "god", "report"),
        Some("doing") if task["stopPending"] != true && !md_hive::dag::task_is_stopped(task) => (
            task["pendingHandoff"].as_str()?,
            task["assignee"].as_str().unwrap_or_default(),
            "assignment",
        ),
        _ => return None,
    };
    let current = !receipt.is_empty()
        && (kind == "report"
            || (task["assignmentReceipt"]
                .as_str()
                .is_none_or(|r| r == receipt)
                && md_hive::dag::open_human_qa_count(task) == 0));
    let recovery = &task["handoffRecovery"];
    let attempts = current.then(|| {
        if recovery["receipt"] == receipt {
            recovery["attempts"].as_u64().unwrap_or_default()
        } else {
            0
        }
    });
    Some((recipient, kind, attempts))
}

impl<'a> Coordination<'a> {
    fn include(&mut self, task: &'a Value) {
        if task["integrationPending"] == true {
            self.integration_pending += 1;
        }
        if task["status"] == "todo" && task["awaitingDependencies"] == true {
            self.deferred += 1;
        }
        let Some((recipient, kind, attempts)) = pending_delivery(task) else {
            return;
        };
        if kind == "report" {
            self.pending_reports += 1;
        } else {
            self.pending_assignments += 1;
        }
        let Some(attempts) = attempts else { return };
        let list = if attempts >= REVIEW_ATTEMPTS {
            self.needs_review += 1;
            &mut self.attention
        } else if attempts > 0 {
            self.retrying += 1;
            &mut self.retries
        } else {
            return;
        };
        if list.len() < DETAIL_LIMIT {
            list.push(Delivery {
                id: task["id"].as_str().unwrap_or_default(),
                recipient,
                kind,
                attempts,
            });
        }
    }

    pub(crate) fn reason(&self) -> Option<String> {
        let mut issues = Vec::new();
        if !self.ledger_available {
            issues.push("Could not read the task ledger".to_owned());
        }
        if !self.queue_available {
            issues.push("Could not read the outbound queue".to_owned());
        }
        if self.poller == "stalled" {
            issues.push("Office poller is not ready".to_owned());
        }
        if self.uncertain > 0 {
            issues.push(format!("Unconfirmed submissions · {}", self.uncertain));
        }
        if self.needs_review > 0 {
            issues.push(format!("Handoffs for review · {}", self.needs_review));
        }
        if self.stuck > 0 {
            issues.push(format!("Stuck deliveries · {}", self.stuck));
        }
        if self.retrying > 0 {
            issues.push(format!("Handoffs retrying · {}", self.retrying));
        }
        (!issues.is_empty()).then(|| issues.join(" · "))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn holds_and_stale_receipts_are_not_failed_deliveries() {
        let task = json!({"id":"art","status":"doing","assignee":"designer","pendingHandoff":"r",
            "handoffRecovery":{"receipt":"r","attempts":3}});
        for (field, value) in [
            ("status", json!("blocked")),
            ("status", json!("cancelled")),
            ("stopPending", json!(true)),
            ("assignmentReceipt", json!("new")),
            ("humanQA", json!([{"q":"private"}])),
        ] {
            let mut held = task.clone();
            held[field] = value;
            let ledger = json!({"tasks":[held]});
            assert_eq!(
                summarize(&ledger, true, Some([0; 4]), "ready").level,
                FlowHealthLevel::Green,
                "{field}"
            );
        }
    }

    #[test]
    fn early_retries_are_bounded_and_faults_take_priority() {
        let tasks:Vec<_> = (0..30).map(|i| json!({"id":format!("a{i}"),"status":"doing",
            "assignee":"worker","pendingHandoff":"r","handoffRecovery":{"receipt":"r","attempts":2}})).collect();
        let ledger = json!({"tasks":tasks});
        let early = summarize(&ledger, true, Some([0; 4]), "ready");
        assert_eq!(early.level, FlowHealthLevel::Yellow);
        assert_eq!(early.retrying, 30);
        assert_eq!(early.retries.len(), 20);
        for (available, queue, poller) in [
            (false, Some([0; 4]), "ready"),
            (true, None, "ready"),
            (true, Some([0; 4]), "stalled"),
            (true, Some([0, 0, 1, 0]), "ready"),
        ] {
            let fault = summarize(&ledger, available, queue, poller);
            assert_eq!(fault.level, FlowHealthLevel::Red);
            assert!(fault.reason().is_some());
        }
    }
}
