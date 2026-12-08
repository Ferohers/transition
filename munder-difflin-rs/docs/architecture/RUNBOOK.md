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
