//! Read-only observations shared by floor status and the Advance agent view.
use super::*;
use crate::terminal_activity::{Phase, phase_and_turn_start, terminal_activity};
use md_core::domain::AgentFsmState as Fsm;
use md_hive::dag;
use std::collections::{HashMap, HashSet};

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(super) struct Live {
    pub id: String,
    pub status: String,
    pub running: bool,
    pub phase: Option<Phase>,
    turn_started_at: Option<u64>,
    temporary: bool,
}

pub(super) fn sample(
    state: &AppState,
    registry: &Value,
    tasks: &[Value],
    starting: &HashSet<String>,
    now: u64,
) -> Vec<Live> {
    let workers = state.workers.lock().clone();
    let by_worker: HashMap<_, _> = workers.iter().map(|w| (w.worker_id.as_str(), w)).collect();
    let terminals: HashSet<_> = state.pty.list().into_iter().map(|p| p.id).collect();
    let acp: HashSet<_> = state.delivery.acp_turns.lock().keys().cloned().collect();
    let mut agents = Vec::new();
    for (id, row) in registry["agents"].as_object().into_iter().flatten() {
        if row["archived"] == true {
            continue;
        }
        let worker = by_worker.get(id.as_str()).copied();
        let pty = format!("pty-{id}");
        let has_terminal = terminals.contains(&pty);
        let running = worker.is_some() || has_terminal || acp.contains(id);
        let status = if starting.contains(id) {
            "starting"
        } else if let Some(worker) = worker {
            crate::worker_lifecycle::worker_activity(state, worker, tasks, now).0
        } else if acp.contains(id) {
            "working"
        } else if has_terminal {
            row["status"]
                .as_str()
                .filter(|s| !matches!(*s, "stopped" | "sleeping"))
                .unwrap_or("running")
        } else if md_hive::roster::is_sleeping(row) {
            "sleeping"
        } else {
            "stopped"
        };
        let (phase, turn_started_at) = if running {
            let lines = state.pty.screen_lines(&pty).unwrap_or_default();
            phase_and_turn_start(state, &pty, terminal_activity(&lines), now)
        } else {
            (None, None)
        };
        // A terminal can still show the previous idle prompt during a headless
        // ACP turn. Keep actual holds, but don't mark that turn idle.
        let phase = phase.filter(|p| !(acp.contains(id) && *p == Phase::Idle));
        let status = if matches!(status, "idle" | "running" | "working") {
            phase.map_or(status, |p| p.status())
        } else {
            status
        };
        agents.push(Live {
            id: id.clone(),
            status: status.into(),
            running,
            phase,
            turn_started_at,
            temporary: worker.is_some() || row["isTemp"] == true,
        });
    }
    agents
}

#[derive(Serialize)]
struct Card<'a> {
    id: &'a str,
    reason: &'static str,
}

impl Card<'_> {
    fn priority(&self) -> u8 {
        match self.reason {
            "question" | "reportReview" | "assignmentReview" => 0,
            "blocked" | "integration" | "stopping" => 1,
            "stopped" | "todo" => 3,
            _ => 2,
        }
    }
}

fn cards_by_owner(tasks: &[Value]) -> HashMap<&str, Vec<Card<'_>>> {
    let mut result = HashMap::<_, Vec<_>>::new();
    for task in tasks {
        let Some(id) = task["id"].as_str() else {
            continue;
        };
        if let Some((recipient, kind, Some(attempts))) = coordination_health::pending_delivery(task)
        {
            let reason = match (kind, attempts) {
                ("report", handoffs::REVIEW_ATTEMPTS..) => "reportReview",
                ("report", 0) => "reportPending",
                ("report", _) => "reportRetry",
                (_, handoffs::REVIEW_ATTEMPTS..) => "assignmentReview",
                (_, 0) => "assignmentPending",
                _ => "assignmentRetry",
            };
            result
                .entry(recipient)
                .or_default()
                .push(Card { id, reason });
            if kind == "assignment" {
                continue;
            }
        }
        let Some(owner) = task["assignee"].as_str() else {
            continue;
        };
        let reason = if task["integrationPending"] == true {
            "integration"
        } else if !dag::task_accepts_human_qa(task) {
            continue;
        } else if task["stopPending"] == true {
            "stopping"
        } else if dag::task_is_stopped(task) {
            "stopped"
        } else if dag::open_human_qa_count(task) > 0 {
            "question"
        } else {
            match task["status"].as_str() {
                Some("blocked") => "blocked",
                Some("doing") => "assigned",
                Some("todo") if task["awaitingDependencies"] == true => "deferred",
                Some("todo") => "todo",
                _ => continue,
            }
        };
        result.entry(owner).or_default().push(Card { id, reason });
    }
    result
}

fn holds(state: &AppState, id: &str, row: &Value, quota: bool) -> Vec<&'static str> {
    let control = state.control.lock().snapshot(id);
    let (fsm, sign_in) = state
        .supervisor
        .lock()
        .agent_state(id)
        .map(|s| (Some(s.fsm), s.sign_in_reason.is_some()))
        .unwrap_or_default();
    let breaker =
        state.breaker.lock().state_for(id).level == md_hive::breaker::BreakerLevel::Stopped;
    [
        (control.halted, "halted"),
        (
            control.paused || row["onHold"] == true || row["status"] == "paused",
            "paused",
        ),
        (control.auto_delivery_paused, "deliveryPaused"),
        (
            row["manualWakeOnly"] == true || row["sleepLocked"] == true,
            "manualWake",
        ),
        (quota || fsm == Some(Fsm::QuotaPaused), "quota"),
        (breaker || fsm == Some(Fsm::BreakerHalted), "breaker"),
        (
            fsm == Some(Fsm::Crashed) || row["status"] == "crashed",
            "crashed",
        ),
        (sign_in, "signIn"),
        (!control.tool_approvals.is_empty(), "toolApproval"),
        (fsm == Some(Fsm::WaitingMcp), "waitingMcp"),
    ]
    .into_iter()
    .filter_map(|(active, label)| active.then_some(label))
    .collect()
}

pub(super) async fn inspect(State(state): State<AppState>) -> Result<Json<Value>, ApiError> {
    tokio::task::spawn_blocking(move || {
        state.sync_hive_home();
        let (registry, (ledger, available)) = {
            let mut hive = state.hive.lock();
            (
                hive.checked_registry().map_err(|_| {
                    ApiError::internal("registry_unavailable", "Agent registry unavailable")
                })?,
                hive.monitored_tasks(),
            )
        };
        let tasks = ledger["tasks"]
            .as_array()
            .map(Vec::as_slice)
            .unwrap_or_default();
        let mut index = cards_by_owner(if available { tasks } else { &[] });
        let starting = state.launching_agents.lock().clone();
        let quota: HashSet<_> = state
            .quota_paused_sessions
            .lock()
            .iter()
            .map(|(id, _)| id.clone())
            .collect();
        let now = now_ms();
        let mut agents = Vec::new();
        for live in sample(&state, &registry, tasks, &starting, now) {
            let id = &live.id;
            let row = &registry["agents"][id];
            let holds = holds(&state, id, row, quota.contains(id));
            let mut cards = index.remove(id.as_str()).unwrap_or_default();
            cards.sort_by_key(Card::priority);
            let attention = cards.iter().any(|c| c.priority() <= 1)
                || holds.iter().any(|h| {
                    matches!(
                        *h,
                        "quota" | "breaker" | "crashed" | "signIn" | "toolApproval"
                    )
                })
                || matches!(live.phase, Some(Phase::Stalled | Phase::WaitingHuman))
                || matches!(live.status.as_str(), "blocked" | "needs_recovery");
            let count = cards.len();
            cards.truncate(20);
            agents.push(Observation {
                live,
                name: row["name"].as_str().unwrap_or_default(),
                holds,
                cards,
                count,
                attention,
            });
        }
        agents.sort_by_key(|a| !a.attention);
        Ok(Json(
            json!({"agents":agents, "observedAt":now, "ledgerAvailable":available}),
        ))
    })
    .await
    .map_err(|e| ApiError::internal("join_error", e.to_string()))?
}

#[derive(Serialize)]
struct Observation<'a> {
    #[serde(flatten)]
    live: Live,
    name: &'a str,
    holds: Vec<&'static str>,
    cards: Vec<Card<'a>>,
    count: usize,
    attention: bool,
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn shows_owner_holds_and_card_evidence_without_private_content_or_mutations() {
        let (dir, _, state) = crate::routes_hive::tests::hive_test_state("agent-observation");
        state
            .hive
            .lock()
            .sync_roster(
                &[
                    json!({"id":"god","name":"Office","isGod":true}),
                    json!({"id":"design","name":"Artist","sleeping":true,"manualWakeOnly":true}),
                    json!({"id":"other","name":"Artist"}),
                ],
                &[json!({"id":"former"})],
            )
            .unwrap();
        state.control.lock().pause("design", true);
        state
            .quota_paused_sessions
            .lock()
            .insert(("design".into(), "private-session".into()));
        let (stop, _rx) = tokio::sync::watch::channel(false);
        state.delivery.acp_turns.lock().insert("other".into(), stop);
        for card in [
            json!({"id":"ask","status":"blocked","assignee":"design","title":"private title",
                "humanQA":[{"q":"private prompt"}],"lastError":"private error"}),
            json!({"id":"later","status":"todo","assignee":"design","awaitingDependencies":true,"dependsOn":["ask"]}),
            json!({"id":"done","status":"done","assignee":"design","pendingReport":"private-r",
                "handoffRecovery":{"receipt":"private-r","attempts":3}}),
            json!({"id":"stale","status":"doing","assignee":"other","pendingHandoff":"private-old",
                "assignmentReceipt":"new","handoffRecovery":{"receipt":"private-old","attempts":4}}),
        ] {
            state.hive.lock().add_task(card).unwrap();
        }
        let before = state.hive.lock().tasks();
        let result = inspect(State(state.clone())).await.unwrap().0;
        assert!(!result.to_string().contains("private"));
        let rows = result["agents"].as_array().unwrap();
        assert_eq!(rows.len(), 3);
        let find = |id: &str| rows.iter().find(|r| r["id"] == id).unwrap();
        let designer = find("design");
        assert_eq!(designer["status"], "sleeping");
        for reason in ["manualWake", "paused", "quota"] {
            assert!(
                designer["holds"]
                    .as_array()
                    .unwrap()
                    .contains(&json!(reason))
            );
        }
        assert_eq!(
            designer["cards"][0],
            json!({"id":"ask","reason":"question"})
        );
        assert_eq!(designer["cards"][1]["reason"], "deferred");
        assert_eq!(
            find("god")["cards"][0],
            json!({"id":"done","reason":"reportReview"})
        );
        assert_eq!(find("other")["status"], "working");
        assert_eq!(find("other")["cards"][0]["reason"], "assigned");
        let floor = floor_status(State(state.clone()), HeaderMap::new()).await.unwrap().0;
        for agent in floor["agents"].as_array().unwrap() {
            let view = find(agent["id"].as_str().unwrap());
            for field in ["running", "phase", "status"] {
                assert_eq!(view[field], agent[field]);
            }
        }
        assert_eq!(before, state.hive.lock().tasks());
        assert!(state.control.lock().snapshot("design").paused);
        std::fs::remove_dir_all(dir).ok();
    }

    #[tokio::test]
    async fn limits_detail_after_prioritizing_questions_and_distinguishes_storage_failure() {
        let (dir, home, state) = crate::routes_hive::tests::hive_test_state("agent-card-limit");
        state
            .hive
            .lock()
            .sync_roster(&[json!({"id":"artist"})], &[])
            .unwrap();
        for i in 0..21 {
            state
                .hive
                .lock()
                .add_task(json!({"id":format!("card-{i}"), "assignee":"artist","status":"todo"}))
                .unwrap();
        }
        state.hive.lock().add_task(json!({"id":"review","assignee":"artist","status":"doing",
            "pendingHandoff":"r","humanQA":[{"q":"private"}],"handoffRecovery":{"receipt":"r","attempts":3}})).unwrap();
        let result = inspect(State(state.clone())).await.unwrap().0;
        let row = &result["agents"][0];
        assert_eq!(row["count"], 22);
        assert_eq!(row["cards"].as_array().unwrap().len(), 20);
        assert_eq!(row["cards"][0]["reason"], "question");
        assert_eq!(row["attention"], true);
        std::fs::write(home.join("hive/tasks.json"), "{").unwrap();
        let offline = inspect(State(state)).await.unwrap().0;
        assert_eq!(offline["ledgerAvailable"], false);
        assert_eq!(offline["agents"][0]["cards"], json!([]));
        std::fs::remove_dir_all(dir).ok();
    }
}
