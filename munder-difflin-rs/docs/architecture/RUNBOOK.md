# Diagnostic Runbook — Symptom → Root Component → Fix

Use this lookup guide when an office agent stalls, queues stack up, MCPs fail, or token/quota errors fire. (Target **Advance Tab** nodes will expose these exact checks live in the UI.)

---

## 1. Agent / Orchestrator Shows `QUEUED` Items Stuck (e.g. `YOU ARE THE ORCHESTRATOR...` + `/compact`)
- **Likely Root Components:** Browser queue guard (`web/src/queue-guard.js`) vs `crates/md-server/src/hive_poller.rs` (`run_context_trigger_tick`) + `crates/md-server/src/routes_hive.rs` (`deliver_or_enqueue`) + `crates/md-pty/src/submitter.rs`.
- **Check:**
  1. Open the **Advance** drawer (top-right pill or `/api/v1/diagnostics/flow`) and inspect `queue_dag`, `runner_pty`, and `hook_bridge` nodes plus recent hop traces.
  2. Look at `/api/v1/control/<agentId>/snapshot` — is `paused`, `halted`, or `autoDeliveryPaused` true?
  3. Look at PTY screen tail (`/api/v1/pty/list` / terminal view) — is Codex showing `"hooks need review"` (`codex_hook_review_in_tail`), OpenCode not at prompt (`ask anything`), or an unsent draft in the prompt box (`terminalAutomationBlock`)?
  4. Check why `god` or worker did not finish its turn: check `hive/agents/<id>/inbox/` and whether `Stop` hook fired (`/hook/:id`).
- **Immediate Recovery:** Clear stale stuck draft / answer prompt / click **Send now** or **Recover Agent** in Advance Tab, or use `/compact` manually if idle; verify no duplicate `initPrompt` vs `seedPrompt` fired at boot.

## 2. "Out of Free Messages / Insufficient Balance / Quota Reached" When Model Actually Has Quota (or Real Quota Block)
- **Likely Root Components:** `crates/md-server/src/hive_poller.rs` (`run_opencode_quota_tick`), `crates/md-providers/src/quota.rs` (`parse_opencode_quota_error_line`, `credit_exhausted_in_normalized_text`), `$XDG_DATA_HOME/opencode/log/opencode.log`, `crates/md-pty/src/submitter.rs` (`credit_exhausted_in_tail`).
- **Check:**
  1. Inspect tail of `$XDG_DATA_HOME/opencode/log/opencode.log` (or `~/.local/share/opencode/log/opencode.log`).
  2. Distinguish background `small=true agent=title` helper errors (e.g. `gpt-5.4-nano` failing cleanly while main model runs — intentionally filtered in `parse_opencode_quota_error_line`) from real session stream errors (`Free usage limit reached` / `Insufficient balance` matching active `session.id`).
  3. Notice once `quota_paused_sessions` fires for `(agent_id, session_id)`, `run_worker_wake_tick` skips waking that session until reset/switch.
- **Recovery:** Use **Switch Model & Recover** in the Advance Tab (or `POST /api/v1/agents/{id}/recover` with a new `model`), or top up provider credits and respawn/restart the session so `session_id` refreshes.

## 3. MCP Unavailable vs Broker Returning `{"integrations":[]}` (e.g. Canva Missing)
- **Likely Root Components:** Disconnected planes — `crates/md-server/src/routes_integrations.rs` (`$MD_BROKER_URL/integrations` = REST secret broker) vs Provider MCP config (`~/.config/opencode/opencode.json`, `$CODEX_HOME/config.toml`, `~/.gemini/config/mcp_config.json`).
- **Check:**
  1. REST broker status: `GET /api/v1/broker/integrations` (requires integration added in Settings -> Integrations).
  2. Provider-native MCP status: run `opencode mcp list`, inspect `codex mcp list` / `$CODEX_HOME/config.toml` `[mcp_servers]`, or check `~/.gemini/config/mcp_config.json` & `<workspace>/.agents/mcp_config.json`.
  3. Verify tool calls aren't timing out or awaiting OAuth (`opencode mcp auth <name>`, `codex mcp login <name>`).
- **Recovery:** Authenticate or enable the MCP server in the active provider config (or add credentials in Settings -> Integrations if REST-backed) **before** dispatching dependent worker cards.

## 4. Worker Hung Mid-Run (Working Forever, No Tool Progress)
- **Likely Root Components:** `PtyManager` (`md-pty/src/manager.rs`), `HookEngine` (`md-hive/src/hooks.rs`), or hung MCP tool call / shell child.
- **Check:**
  1. Check last PTY output timestamp (`ptys.last_output_at`), last hook event timestamp (`/api/v1/hive/log`), and active child processes under the worker PID.
  2. For Codex: verify `--dangerously-bypass-hook-trust` or hook trust state wasn't dropped, causing an interactive trust modal in PTY.
  3. For Antigravity (`agy`): confirm hooks were written to `~/.gemini/config/hooks.json` or `.agents/hooks.json` (not `~/.gemini/antigravity-cli/settings.json`).
- **Recovery:** Halt/kill stuck temp, preserve or inspect partial workspace/worktree, and re-dispatch cleanly.

## 5. Bloated `opencode.log` (100k+ lines) or Huge Provider DB (`>500 MB`)
- **Likely Root Components:** Global unisolated `XDG_DATA_HOME` (`~/.local/share/opencode/log/opencode.log` + `opencode.db`), Codex `~/.codex/logs_2.sqlite`, Antigravity `~/.gemini/antigravity-cli/conversation_summaries.db`.
- **Check:**
  ```bash
  wc -l ~/.local/share/opencode/log/opencode.log
  ls -lh ~/.local/share/opencode/opencode.db ~/.codex/logs_2.sqlite ~/.gemini/antigravity-cli/conversation_summaries.db
  ```
- **Recovery:** Truncate/rotate oversized `.log` files safely (keep last N lines) and run provider compaction/cleanup (`agy conversations clean`) — automated by Phase 1 Log Hygiene + Advance Tab **Prune Logs**.

## 6. Work Missing After Temp Worker Reports `done`
- **Likely Root Components:** `crates/md-server/src/worker_lifecycle.rs` (`finalize_worker_worktree`, `gc_preserved_worktrees`), `crates/md-server/src/hive_poller.rs` (`process_outboxes_tick`), and `md-hive/src/manager.rs` (`drain_outboxes`).
- **Check:**
  1. Check `hive/agents/god/inbox/` for `[worker worktree preserved]` notice (meaning unmerged commits exist on branch in worker worktree).
  2. Inspect `/api/v1/worktrees/list` and git branches (`git branch --list`, `git status`).
- **Recovery:** Integrate/merge the preserved branch into the base branch; `gc_preserved_worktrees` reclaims the worktree once merged.

## A job is waiting and nobody is online
1. `GET /api/v1/diagnostics/blockers`: each entry names the agent/task, what it waits for (`resumesWhen`), and `resolve` (task, approval, or agent). `independentWorking` counts agents that are still running unaffected.
2. Resolve it (answer the question, `POST /api/v1/control/{agent}/approvals/{id}`, switch model after a quota pause, or recover the agent). The affected agent is woken by the server; other tasks never paused.

## A scheduled mission fired twice, or not at all
Check the `scheduled_occurrences` ledger row `mission-<id>-<dueAt>` and the queue item with the same `dedupe_key`. A `coalesced` outcome means the agent still had the previous run queued. Never hand-edit `lastFiredAt` to force a run; delete the ledger row instead.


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

God can dispatch work using `md-hive dispatch`. When supplying an explicit directory, use a folder inside the assignee's current project. For project cleanup, God can list available actions and submit the project key and action with its broker token. The same checks apply to requests from the UI. The built-in provider write tools check the assigned directory. Shell processes, native MCP servers, and other programs still have the permissions of the Office OS account.

### A task stays in progress before the agent replies

Open the task's Delivery section or query `/api/v1/diagnostics/delivery-timings?agentId=<agent-id>&limit=12`. Compare `createdAt`, `submittedAt`, `admittedAt`, and `provider.consumedAt` to locate the queue wait. The first model step reports its start, first token, first visible text when present, and input and cache-read tokens. The task's artifact completion remains a separate ledger timestamp. Older queue entries and providers without a readable OpenCode V2 projection may lack model timing. The optional `providerInboxCreatedAt` comes from OpenCode's verified inbox response. On a first attempt, compare it with `submittedAt` to measure time before the provider recorded the inbox entry, then with `admittedAt` to see how long the receipt took to return. Retried requests may return an inbox timestamp from an earlier attempt. Use the attempt count and the ordering of the timestamps when reading a trace.

For a terminal temp, `tempLaunch.requestFiledAt` is the spawn request file's write time, `spawnStartedAt` is the start of the successful launch attempt, and `registeredAt` is when the Office registered the temp. Compare these with the outbound queue's `createdAt` to see the wait before launch, worktree and terminal setup, and the gap before delivery. The task sheet includes time before queueing when showing a temp's first reply. Older temp records may lack a task-linked timing row.

Run `cargo build -p md-server` and `node web/tests/delivery.bench.mjs` to check the native transport against the installed OpenCode using a local model fixture. The benchmark uses an isolated Office and checks one model-visible assignment per retried ticket. For model-speed or output-quality comparisons, repeat the same brief with the same provider route, model, effort, tools, and output checks. Compare warm and cold traces separately.

When an OpenCode temp's prompt is admitted quickly and pickup takes about two seconds, check the temp's MCP connection status. OpenCode briefly waits for tools that are still starting before the first model request. The Linux Office image packages the default Time, Fetch, Sequential Thinking, and Context7 tools so the agent can launch their pinned executables directly. Other builds use the catalog's pinned package-manager commands.

For an Agy temp, open its Flow trace and look for the `structured-turn-finished` event in the Hive log. It records workspace preparation, CLI startup, first visible text, provider duration, turns, and usage separately. If the task is blocked on headless approval, the task card gives the reason. Agy 1.5.15 can report `SUCCESS` and exit zero while also returning denied tool actions. Office checks the denial record and the expected artifacts before releasing dependent work. An `agy-effort-fallback` log entry records when a launch used a different effort or the CLI default.

### Agy resident ACP pilot

Run `cargo build -p md-server` and `node web/tests/agy-acp.smoke.mjs` to check text replies, approved native reads, Stop, and restart recovery through the Office queue. The smoke starts its own Office, uses the installed Agy's cached sign-in, and sends synthetic prompts and files only.

The pilot confirms the resident's configured model and effort with Agy before submitting. An advertised model variant takes precedence over the Office effort setting. If Agy cannot confirm the requested configuration, Office blocks the ticket before submission. The delivery diagnostics and task sheet show the time to the first visible reply. The diagnostics also record when ACP became ready, the first evidence of prompt pickup, and whether the process was reused.

To try the pilot in an isolated Office, set `MD_AGY_ACP_PILOT_AGENT` to one idle Agy resident's ID and send a direct ticket with `"transport": "agy-acp"`. Close its regular terminal before dispatch. Each ticket opens a fresh ACP session in its own scratch workspace. Office can keep the Agy process warm for up to 30 seconds after a successful reply and an acknowledged session close. Cancellation and rejected tool requests discard the process. The Hive log records cold and warm startup under `agy-acp-turn`. If a connection or restart leaves an earlier prompt unconfirmed, Office holds the original receipt and blocks the card for review.

The operator can include `"projectFiles": ["docs/brief.md"]` in `POST /api/v1/hive/direct-dispatch`. Select up to four regular UTF-8 files, totaling up to 32 KiB, with paths relative to the resident's assigned project. Office records the approved file hashes with the assignment receipt and checks the files again at pickup. The default `"projectFileAccess": "embedded"` sends the approved contents as prompt resources. When an approved file changes, create a new direct ticket to approve the current version.

On a Unix host, `"projectFileAccess": "native-read"` stages read-only copies in a private scratch workspace. The Office `PreToolUse` hook allows only `read_file` on the exact approved copy paths. Office requires an ACP completion with a matching hook receipt. A tool outside the policy cancels the turn. Office deletes the copies after the ticket and clears interrupted staging directories before recovering the queue after restart. Use the regular resident path for artifact writes, additional tools, dependencies, connected tools, and approvals.

If Agy times out after Stop and Office confirms the local process exited, the task remains stopped and the pending indicator clears. Office retains the uncertain delivery receipt for review and prevents automatic replay.

Run `cargo test -p md-providers live_scratch_tool_guard -- --ignored` with a signed-in Agy CLI to check the deny policy on the installed version. It compares a permitted synthetic read with denied reads and an edit across fresh sessions in one warm process, including a failing hook command.

Agy can return its quota notice as visible ACP text. Office blocks that ticket and pauses the resident, with the provider notice on the card. Recover the resident through Advance after choosing a model with capacity or after quota resets.
