# Diagnostic Runbook — Symptom → Root Component → Fix

## Investigate an apparently idle agent

Check `GET /api/v1/hive/status` and `GET /api/v1/pty/list` for the same agent. A streaming tool call is **Writing command**. **Executing** means execution has started. **Possibly stalled** indicates five minutes without recorded progress, including long buffered output. Verify the card, holds and provider state before acting. When God has finished a turn and still has a live delegated worker, expect **Waiting for agent**.

For repeated compaction notices compare timestamps in the provider session with the outbound compact receipts. Restored history can show old failures. Test the shared gate with `cargo test -p md-server --lib compact_tests`. Explicit compaction remains available when an automatic measurement is missing.

## Trace a handoff before retrying it

1. Read the current owner, stops and open questions in `md-hive status`. Check Advance or `GET /api/v1/diagnostics/blockers` for provider pauses, tool approvals and sign-in requirements. Resolve the actual blocker first.
2. Open **Tasks → card → Task history**. God can request `md-hive history --task <id>`. The operator and God can read `GET /api/v1/hive/tasks/{id}/timeline`. The latest 64 events show recorded transitions. Older cards can have no history yet. `delivery` is current evidence keyed by receipt. Missing evidence is inconclusive.
3. Identify which step stopped. An inbox write, a successful manual claim, provider admission, a completed card and approval each establish different facts.

| Observation | Existing recovery path |
|---|---|
| A pending inbox write failed | Office retries that receipt with backoff. After three failed reconciliation attempts, check the target inbox and storage. Once repaired, use **Retry delivery** or have God run `md-hive retry-handoff --task <id> --receipt <recovery.receipt>` using the current history response. |
| A manual claim lost its response | Repeat `md-hive inbox --claim`, handle the item once and acknowledge its returned receipt. Never claim an inline delivery again. |
| A queued assignment has no progress | Inspect the delivery timing, quota, pause state, turn and terminal. The wake poller can wake the existing actor for eligible overdue work. Never paste the same prompt into a terminal as a second delivery. |
| Submission is uncertain or the worker is quiet | Check provider evidence and the worker's saved output. Escalate unresolved ambiguity to God or the operator. A missing reply alone does not authorize reassignment. |
| A completion is stale | Stop using the old handoff. Confirm the current assignment and owner. Never apply old work to a new receipt just to clear the error. |
| A card is done but its dependent is waiting | Inspect `waitingForFiles`, integration, approval and correction cards. Restore missing inputs or complete the required review. Do not mark the dependent ready by hand. |

For a regression use `cargo test -p md-server --lib coordination_tests` and the [isolated drill](../../deployment/README.md#isolated-coordination-drill). Never run a fault injection or reset against an operator workspace.

## 2. "Out of Free Messages / Insufficient Balance / Quota Reached" When Model Actually Has Quota (or Real Quota Block)
- **Likely Root Components:** `crates/md-server/src/hive_poller.rs` (`run_opencode_quota_tick`), `crates/md-providers/src/quota.rs` (`parse_opencode_quota_error_line`, `credit_exhausted_in_normalized_text`), `$XDG_DATA_HOME/opencode/log/opencode.log`, `crates/md-pty/src/submitter.rs` (`credit_exhausted_in_tail`).
- **Check:**
  1. Inspect tail of `$XDG_DATA_HOME/opencode/log/opencode.log` (or `~/.local/share/opencode/log/opencode.log`).
  2. Distinguish background `small=true agent=title` helper errors (e.g. `gpt-5.4-nano` failing cleanly while main model runs — intentionally filtered in `parse_opencode_quota_error_line`) from real session stream errors (`Free usage limit reached` / `Insufficient balance` matching active `session.id`).
  3. Notice once `quota_paused_sessions` fires for `(agent_id, session_id)`, `run_worker_wake_tick` skips waking that session until reset/switch.
- **Recovery:** Use **Switch Model & Recover** in the Advance Tab (or `POST /api/v1/agents/{id}/recover` with a new `model`), or top up provider credits and respawn/restart the session so `session_id` refreshes.

## 3. MCP Unavailable vs Broker Returning `{"integrations":[]}` (e.g. Canva Missing)
Check the REST broker separately from the native provider MCP configuration. Inspect `fleet.json` and the assigned agent's diagnostics. For OpenCode V2 check `mcp.servers` in the effective configuration. For Agy inspect the assigned workspace's `.agents/mcp_config.json`. Verify the relevant tool permission and sign-in. An empty broker list says nothing about native MCP availability.

## 4. Worker Hung Mid-Run (Working Forever, No Tool Progress)
- **Likely Root Components:** `PtyManager` (`md-pty/src/manager.rs`), `HookEngine` (`md-hive/src/hooks.rs`), or hung MCP tool call / shell child.
- **Check:**
  1. Check last PTY output timestamp (`ptys.last_output_at`), last hook event timestamp (`/api/v1/hive/log`), and active child processes under the worker PID.
  2. For Codex: verify `--dangerously-bypass-hook-trust` or hook trust state wasn't dropped, causing an interactive trust modal in PTY.
  3. For Antigravity (`agy`): confirm hooks were written to `~/.gemini/config/hooks.json` or `.agents/hooks.json` (not `~/.gemini/antigravity-cli/settings.json`).
- **Recovery:** Halt/kill stuck temp, preserve or inspect partial workspace/worktree, and re-dispatch cleanly.

## 5. Bloated `opencode.log` (100k+ lines) or Huge Provider DB (`>500 MB`)
Inspect the current Office's configured provider paths and rotation state. Use the existing log hygiene functions and Advance controls. Never truncate a live session database to repair a logger.

## 6. Work Missing After Temp Worker Reports `done`
- **Likely Root Components:** `crates/md-server/src/worker_worktree.rs` (`finalize_worker_worktree`, `gc_preserved_worktrees`), `crates/md-server/src/hive_poller.rs` (`process_outboxes_tick`), and `md-hive/src/manager.rs` (`drain_outboxes`).
- **Check:**
  1. Check `hive/agents/god/inbox/` for `[worker worktree preserved]` notice (meaning unmerged commits exist on branch in worker worktree).
  2. Inspect `/api/v1/worktrees/list` and git branches (`git branch --list`, `git status`).
- **Recovery:** Integrate/merge the preserved branch into the base branch; `gc_preserved_worktrees` reclaims the worktree once merged.

## A job is waiting and nobody is online
1. `GET /api/v1/diagnostics/blockers`: each entry names the agent/task, what it waits for (`resumesWhen`), and `resolve` (task, approval, or agent). `independentWorking` counts agents that are still running unaffected.
2. Resolve it (answer the question, `POST /api/v1/control/{agent}/approvals/{id}`, switch model after a quota pause, or recover the agent). The affected agent is woken by the server; other tasks never paused.

## A scheduled mission fired twice, or not at all
Check the `scheduled_occurrences` ledger row `mission-<id>-<dueAt>` and the queue item with the same `dedupe_key`. A `coalesced` outcome means the agent still had the previous run queued. Preserve both the occurrence row and `lastFiredAt`. Use the scheduler controls for intentional new work.


### A provider credential or custom endpoint is missing after launch

Managed provider processes inherit the host's path, locale, proxy, certificate and local model endpoint settings. Assign provider credentials through Office configuration. For a provider configured through host environment variables, set `MD_AGENT_INHERIT_ENV` on the Office server to a comma-separated list of the exact variable names it should pass to managed agents. Every managed agent receives those selected values. Relaunch the agent to apply a change.


### Restrict agent API access

Set `MD_OPERATOR_PASSWORD` in the Office server environment and restart it. For the web UI, open the Office URL and sign in as `operator` with that password. Keep this password out of provider configuration, agent environment assignments, and project files. Use HTTPS when accessing the Office beyond localhost. With the password configured, requests without an agent identity or an operator login can reach health checks and the independently authenticated public endpoints.

Office configuration grants integrations and custom environment secrets per agent ID. Set `agentApiAccess` using the operator configuration API. For example:

```json
{
  "agentApiAccess": {
    "researcher": { "integrations": ["research-api"] },
    "designer": { "customEnv": ["DESIGN_TOKEN"] }
  }
}
```

Use the integration record ID and the custom secret name shown in Office. Relaunch the affected agents to apply changes. Unlisted agents receive no broker integrations or custom secret variables. Broker calls use the integration credentials inside Office. Custom environment secrets are available in plaintext to the assigned process.

God can dispatch work using `md-hive dispatch`. Use the assignee's exact workspace for an explicit directory and include subfolders in the artifact paths. For project cleanup, God can list available actions and submit the project key and action with its broker token. The same checks apply to requests from the UI. The built-in provider write tools check the assigned directory. Shell processes, native MCP servers, and other programs still have the permissions of the Office OS account.

### A task stays in progress before the agent replies

Open the task's Delivery section or query `/api/v1/diagnostics/delivery-timings?agentId=<agent-id>&limit=12`. Compare `createdAt`, `submittedAt`, `admittedAt`, and `provider.consumedAt` to locate the queue wait. The first model step reports its start, first token, first visible text when present, and input and cache-read tokens. The task's artifact completion remains a separate ledger timestamp. Older queue entries and providers without a readable OpenCode V2 projection may lack model timing.

Run `cargo build -p md-server` and `node web/tests/delivery.bench.mjs` to check the native transport against the installed OpenCode using a local model fixture. The benchmark uses an isolated Office and checks one model-visible assignment per retried ticket. For model-speed or output-quality comparisons, repeat the same brief with the same provider route, model, effort, tools, and output checks. Compare warm and cold traces separately.

For an Agy temp, open its Flow trace and look for the `structured-turn-finished` event in the Hive log. It records workspace preparation, CLI startup, first visible text, provider duration, turns, and usage separately. If the task is blocked on headless approval, the task card gives the reason. Agy 1.5.15 can report `SUCCESS` and exit zero while also returning denied tool actions. Office checks the denial record and the expected artifacts before releasing dependent work. An `agy-effort-fallback` log entry records when a launch used a different effort or the CLI default.

### Agy resident ACP pilot

Run `cargo build -p md-server` and `node web/tests/agy-acp.smoke.mjs` to check text replies, approved native reads, Stop, and restart recovery through the Office queue. The smoke starts its own Office, uses the installed Agy's cached sign-in, and sends synthetic prompts and files only.

The pilot confirms the resident's configured model and effort with Agy before submitting. An advertised model variant takes precedence over the Office effort setting. If Agy cannot confirm the requested configuration, Office blocks the ticket before submission. The delivery diagnostics and task sheet show the time to the first visible reply. The diagnostics also record when ACP became ready, the first evidence of prompt pickup, and whether the process was reused.

To try the pilot in an isolated Office, set `MD_AGY_ACP_PILOT_AGENT` to one idle Agy resident's ID and send a direct ticket with `"transport": "agy-acp"`. Close its regular terminal before dispatch. Each ticket opens a fresh ACP session in its own scratch workspace. Office can keep the Agy process warm for up to 30 seconds after a successful reply and an acknowledged session close. Cancellation and rejected tool requests discard the process. The Hive log records cold and warm startup under `agy-acp-turn`. If a connection or restart leaves an earlier prompt unconfirmed, Office holds the original receipt and blocks the card for review.

The operator can include `"projectFiles": ["docs/brief.md"]` in `POST /api/v1/hive/direct-dispatch`. Select up to four regular UTF-8 files, totaling up to 32 KiB, with paths relative to the resident's assigned project. Office records the approved file hashes with the assignment receipt and checks the files again at pickup. The default `"projectFileAccess": "embedded"` sends the approved contents as prompt resources. When an approved file changes, create a new direct ticket to approve the current version.

On a Unix host, `"projectFileAccess": "native-read"` stages read-only copies in a private scratch workspace. The Office `PreToolUse` hook allows only `read_file` on the exact approved copy paths. Office requires an ACP completion with a matching hook receipt. A tool outside the policy cancels the turn. Office deletes the copies after the ticket and clears interrupted staging directories before recovering the queue after restart. Use the regular resident path for artifact writes, additional tools, dependencies, connected tools, and approvals.

Run `cargo test -p md-providers live_scratch_tool_guard -- --ignored` with a signed-in Agy CLI to check the deny policy on the installed version. It compares a permitted synthetic read with denied reads and an edit across fresh sessions in one warm process, including a failing hook command.

Agy can return its quota notice as visible ACP text. Office blocks that ticket and pauses the resident, with the provider notice on the card. Recover the resident through Advance after choosing a model with capacity or after quota resets.

## Review a project delivery

Use the same capability flags when comparing candidates and dispatching. For example, God can run the following commands in order, waiting for the assigned worker to report before viewing the finished card.

```sh
md-hive candidates --cwd "$PROJECT" --requires-capability writing
md-hive dispatch --task draft --cwd "$PROJECT" --requires-capability writing --to "$AUTHOR" --title "Write the brief" --artifact brief.md
md-hive history --task draft
```

Inspect the integrated file and compare it with the brief. Approve with `md-hive approve --task draft` only when satisfied. If corrections were needed, add `--after <correction-id>` for each. A downstream card can wait on `--requires-approved draft`. Never bypass a failed check to unblock dependent work.

Office rejects missing files, directories, symlink files and empty files. For project files it checks PNG dimensions and signature, JPEG, WebP and PDF headers, and up to 1 MiB per JSON, Markdown, CSV or TXT file. Smaller JSON files must parse. Smaller text exports must contain non-whitespace UTF-8 text without NUL bytes. Larger text files, files outside the project and other formats get the regular nonempty file check. Media headers cannot prove the entire file decodes. Open the result. Operator preferences are per completed resident card with a receipt and declared skills. Use **Task history** to set or clear a preference. A stale edit requires a refresh.

For an isolated regression with the installed OpenCode and a loopback model, run `OFFICE_PROJECT_REVIEW=1 node web/tests/delivery.bench.mjs` after building md-server. The test supplies the files and decisions, uses three broker identities and exercises the real CLI. Do not point it at a live Office.
