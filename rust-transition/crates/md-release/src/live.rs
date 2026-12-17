//! Compare an approved rollout on the single remote Office. No corrective actions.
use anyhow::{Context, Result, ensure};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use sha2::{Digest, Sha256};
use std::{collections::BTreeMap, process::Command};

// Keep requests fixed, on the VPS loopback, without redirects, proxy or curlrc.
// Only the summary leaves this process. Never print API bodies on failure.
const READS: &str = r#"
set -eu
read_api() { curl -q --noproxy '*' -fsS --max-time 8 "http://127.0.0.1:3110/$1"; echo; }
read_api health
read_api ready
read_api api/v1/diagnostics/health-metrics
read_api api/v1/hive/status
read_api api/v1/diagnostics/agents
read_api api/v1/pty/list
read_api api/v1/hive/tasks
read_api api/v1/queues
read_api api/v1/browser/manage
sleep 2
read_api api/v1/diagnostics/health-metrics
"#;

#[derive(Serialize, Deserialize, PartialEq, Debug)]
struct Section {
    count: usize,
    digest: String,
}

type Snapshot = BTreeMap<String, Section>;

fn section(rows: &Value, fields: &[&str]) -> Result<Section> {
    let rows = rows.as_array().context("missing inventory")?;
    let mut values = Vec::with_capacity(rows.len());
    for row in rows {
        ensure!(row.is_object(), "invalid inventory row");
        let selected: Vec<_> = fields.iter().map(|key| &row[key]).collect();
        ensure!(
            selected
                .first()
                .and_then(|v| v.as_str())
                .is_some_and(|id| !id.is_empty()),
            "missing identity"
        );
        values.push(serde_json::to_vec(&selected)?);
    }
    // Ordering varies with process startup and filesystem iteration. Keep duplicates.
    values.sort_unstable();
    Ok(Section {
        count: values.len(),
        digest: format!("{:x}", Sha256::digest(serde_json::to_vec(&values)?)),
    })
}

fn tick(metrics: &Value) -> Result<u64> {
    ensure!(
        metrics["ok"] == true && metrics["coordination"]["poller"] == "ready",
        "poller unavailable"
    );
    metrics["poller"]["lastSuccessAt"]
        .as_u64()
        .context("missing poller timestamp")
}

fn capture(bytes: &[u8]) -> Result<Snapshot> {
    let records = serde_json::Deserializer::from_slice(bytes)
        .into_iter::<Value>()
        .collect::<Result<Vec<_>, _>>()
        .context("invalid Office response")?;
    let [
        health,
        ready,
        start,
        floor,
        agents,
        terminals,
        tasks,
        queues,
        browser,
        end,
    ] = records.as_slice()
    else {
        anyhow::bail!("incomplete Office responses");
    };
    ensure!(
        health["ok"] == true && ready["ok"] == true,
        "Office unavailable"
    );
    ensure!(tick(end)? > tick(start)?, "poller did not advance");
    let coordination = &floor["coordination"];
    ensure!(
        coordination["ledgerAvailable"] == true
            && agents["ledgerAvailable"] == true
            && coordination["queueAvailable"] == true
            && queues["ok"] == true,
        "incomplete ledger or queues"
    );
    ensure!(
        floor["starting"].as_array().is_some_and(Vec::is_empty),
        "agent startup in progress"
    );
    ensure!(
        browser["ok"] == true
            && browser["stats"]["cookies"].is_number()
            && browser["stats"]["origins"].is_number(),
        "browser inventory unavailable"
    );
    ensure!(
        agents["agents"].as_array().is_some_and(|rows| rows
            .iter()
            .all(|row| row["holds"].is_array() && row["running"].is_boolean())),
        "incomplete resident controls"
    );
    let mut snapshot = Snapshot::new();
    let mut add = |name: &str, rows: &Value, fields: &[&str]| -> Result<()> {
        snapshot.insert(
            name.into(),
            section(rows, fields).with_context(|| format!("reading {name}"))?,
        );
        Ok(())
    };
    add("roster", &floor["agents"], &["id", "provider", "model"])?;
    add(
        "residents",
        &agents["agents"],
        &["id", "running", "temporary", "holds"],
    )?;
    add("terminals", terminals, &["id"])?;
    add(
        "open work",
        &floor["tasks"],
        &[
            "id",
            "assignee",
            "status",
            "openQuestions",
            "stoppedAt",
            "stopPending",
            "integrationPending",
        ],
    )?;
    add(
        "receipts and questions",
        &tasks["tasks"],
        &[
            "id",
            "assignee",
            "assignmentReceipt",
            "pendingHandoff",
            "pendingReport",
            "humanQA",
        ],
    )?;
    add(
        "spawn requests",
        &floor["queuedSpawns"],
        &["file", "requester"],
    )?;
    add(
        "transfers",
        &floor["reassignments"],
        &["id", "agentId", "taskId", "phase"],
    )?;
    add(
        "queues",
        &queues["items"],
        &["id", "agentId", "dedupeKey", "state"],
    )?;
    add(
        "saved sites",
        &browser["domains"],
        &["domain", "cookies", "origins"],
    )?;
    let stats = &browser["stats"];
    let storage = [
        &stats["cookies"],
        &stats["origins"],
        &stats["stateBytes"],
        &stats["nativeProfile"],
        &stats["agentSessionFolders"],
        &stats["agentSessionBytes"],
    ];
    snapshot.insert(
        "browser storage".into(),
        Section {
            count: 1,
            digest: format!("{:x}", Sha256::digest(serde_json::to_vec(&storage)?)),
        },
    );
    Ok(snapshot)
}

fn compare(before: &Snapshot, after: &Snapshot) -> Result<()> {
    ensure!(before.keys().eq(after.keys()), "snapshot sections differ");
    let changed: Vec<_> = after
        .iter()
        .filter_map(|(name, value)| (before[name] != *value).then_some(name.as_str()))
        .collect();
    ensure!(
        changed.is_empty(),
        "review changes in {}",
        changed.join(", ")
    );
    Ok(())
}

pub(super) fn check(prior: Option<&[u8]>) -> Result<()> {
    let previous: Option<Snapshot> = prior.map(serde_json::from_slice).transpose()?;
    let bytes = super::checked(Command::new("ssh").args([
        "-T",
        "-o",
        "BatchMode=yes",
        "-o",
        "ConnectTimeout=8",
        "tr.iz.ci",
        READS,
    ]))?;
    let current = capture(&bytes)?;
    if let Some(before) = previous {
        compare(&before, &current)?;
        println!(
            "Office ready, poller advancing, all {} sections unchanged.",
            current.len()
        );
    } else {
        println!("{}", serde_json::to_string_pretty(&current)?);
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn fixture() -> Vec<Value> {
        vec![
            json!({"ok":true}),
            json!({"ok":true}),
            json!({"ok":true,"coordination":{"poller":"ready"},"poller":{"lastSuccessAt":1}}),
            json!({"coordination":{"ledgerAvailable":true,"queueAvailable":true},
                "agents":[{"id":"god"},{"id":"designer"}],"starting":[],
                "tasks":[{"id":"card","assignee":"designer","openQuestions":1}],
                "queuedSpawns":[],"reassignments":[]}),
            json!({"ledgerAvailable":true,"agents":[{"id":"designer","holds":["manual"],"running":false},
                {"id":"god","holds":[],"running":true}]}),
            json!([{"id":"god","pid":1}]),
            json!({"tasks":[{"id":"card","assignmentReceipt":"private-receipt","humanQA":[{"question":"private-question"}]}]}),
            json!({"ok":true,"items":[{"id":"delivery","agentId":"designer","text":"private-message"}]}),
            json!({"ok":true,"stats":{"cookies":1,"origins":1},"domains":[{"domain":"private-site","cookies":1}]}),
            json!({"ok":true,"coordination":{"poller":"ready"},"poller":{"lastSuccessAt":2}}),
        ]
    }

    fn read(rows: &[Value]) -> Result<Snapshot> {
        capture(
            rows.iter()
                .map(Value::to_string)
                .collect::<Vec<_>>()
                .join("\n")
                .as_bytes(),
        )
    }

    #[test]
    fn compares_by_identity_and_never_reports_private_values() {
        let mut rows = fixture();
        let before = read(&rows).unwrap();
        assert!(!serde_json::to_string(&before).unwrap().contains("private"));
        rows[3]["agents"].as_array_mut().unwrap().reverse();
        rows[5][0]["pid"] = json!(42);
        compare(&before, &read(&rows).unwrap()).unwrap();
        for (index, field, change, expected) in [
            (3, "/tasks/0/assignee", json!("god"), "open work"),
            (4, "/agents/0/holds", json!([]), "residents"),
            (4, "/agents/0/running", json!(true), "residents"),
            (5, "/0/id", json!("designer"), "terminals"),
            (
                6,
                "/tasks/0/assignmentReceipt",
                json!("private-other"),
                "receipts and questions",
            ),
            (6, "/tasks/0/humanQA", json!([]), "receipts and questions"),
            (7, "/items/0/agentId", json!("god"), "queues"),
            (
                8,
                "/domains/0/domain",
                json!("private-other"),
                "saved sites",
            ),
            (8, "/stats/cookies", json!(0), "browser storage"),
        ] {
            let mut changed = rows.clone();
            *changed[index].pointer_mut(field).unwrap() = change;
            let error = compare(&before, &read(&changed).unwrap()).unwrap_err();
            assert_eq!(error.to_string(), format!("review changes in {expected}"));
        }
    }

    #[test]
    fn missing_data_and_stopped_poller_cannot_confirm_a_rollout() {
        let rows = fixture();
        assert!(read(&rows[..9]).is_err());
        for (index, field) in [
            (1, "/ok"),
            (3, "/coordination/ledgerAvailable"),
            (4, "/agents/0/holds"),
            (6, "/tasks"),
            (7, "/ok"),
            (8, "/stats"),
            (9, "/poller/lastSuccessAt"),
        ] {
            let mut bad = rows.clone();
            *bad[index].pointer_mut(field).unwrap() = Value::Null;
            assert!(read(&bad).is_err(), "{field}");
        }
        let mut stalled = rows;
        stalled[9] = stalled[2].clone();
        assert!(read(&stalled).is_err());
    }
}
