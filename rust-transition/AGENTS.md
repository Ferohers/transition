# Duman Office engineering contract

**Read this file and the references below before editing.** It applies to everyone changing the repository, including agents working inside this workspace. The first priority is agreement between Office, `god` and the assigned worker across retries, restarts and changes of owner.

## Before editing

1. Read the [system map](docs/architecture/SYSTEM_MAP.md), [invariants](docs/architecture/INVARIANTS.md), [runbook](docs/architecture/RUNBOOK.md), [provider facts](docs/providers/PROVIDER_FACTS.md), [design language](docs/architecture/DESIGN_LANGUAGE.md) and [roadmap](ARCHITECTURE_ROADMAP.md). Older engine comparisons and proposed migrations are historical. The supported engines are **OpenCode V2** (`opencode`) and **Antigravity** (`antigravity` or `agy`).
2. Inspect `git status` and the relevant diff. Preserve existing work. Identify the component that owns the decision, the rule that failed, and everyone affected. Trace a current request and find the nearest regression test. If a guide conflicts with a live path, check the implementation and tests, preserve the invariants and correct the stale guidance.
3. Reproduce a bug in a focused test first. Change the owner of the behavior in place. Before adding a queue, state file, timer, provider branch or fallback, identify why the existing mechanism cannot express the requirement. Record a deliberate architecture change and its trade-offs in the roadmap. Never work around a safety control.

## How a card moves through Office

| Participant | Responsibility | Limit |
|---|---|---|
| Human operator | Specifies the outcome, grants access, answers blockers and can stop work or send a direct ticket. | A missing decision remains open until resolved. |
| `god` | Checks the floor, selects a qualified specialist, sets scope and dependencies, reviews integrated output and signs off. | Delegate specialist execution through Office. A quiet worker may still be working. |
| Office | Validates requests, persists cards and mail, controls admission, wakes, holds, retries, worktrees and recovery. | Only Rust changes orchestration state. A delivery receipt alone never proves completion or quality. |
| Resident | Handles the current assignment in the assigned project and reports evidence through its completion command. | One owner per active card. Refer conflicting or additional work to `god`. |
| Temp | Executes one scoped brief in the workspace supplied by Office. | Follow the brief's completion path exactly once. Structured results and outbox reports are separate paths. |
| Browser | Presents server state, sends explicit actions and refreshes after reconnects. | No independent dispatch, retry, wake or compaction policy. Office must work with zero tabs open. |

### Assignment and delivery

1. **Plan.** Use current roster, project, capabilities and tool grants. Reuse an eligible resident. For a workspace move use the existing reassignment path, which holds delivery while the project changes. For scoped temporary work use a stable request ID. Provider subagents cannot own Office work.
2. **Dispatch.** A stable task ID identifies the card. The assignment receipt identifies this particular turn. Repeat an identical request with the same ID. A change of owner or scope goes through dispatch and preflight. Compare the card with the snapshot used for the decision before committing. A stale completion must fail even when a card returns to its former owner.
3. **Deliver.** Persist the pending handoff before publishing mail. Reconciliation reuses the saved receipt. Manual claims and provider submission share durable ownership per recipient and message. Acknowledge only handled manual claims. An inline assignment already reached the agent. A queue entry, provider admission, consumption and task completion are different facts.
4. **Execute or wait.** Respect the assigned directory, current receipt, stop and pause controls, human questions, approvals, quota, breaker state and capability checks. A question belongs on the card through `md-hive ask`. Wait for its resolution. A resume releases the hold and preserves partial work for review.
5. **Complete.** For resident work, copy the completion command from the latest handoff, including its receipt when supplied. Declare every output file. Office checks nonempty files. A waiver by `god` is recorded separately. A direct operator ticket does not need a second report to `god`. The Agy ACP pilot accepts only its validated provider result. Keep temp reporting and worktree settlement in the worker lifecycle.
6. **Release dependent work.** Check actual prerequisites again before dispatch. Preserve unmerged work and wait for integration and required files. Approval gates also require current sign-off. Use a new linked follow-up for a change after sign-off. Keep the original result and its review intact.

**Example.** A designer delivers a file and a reviewer needs approved artwork. Give each a separate card. The reviewer waits for the designer's integrated file and explicit approval. If the file disappears, restore it and let Office check the dependency again. If a revision is requested after sign-off, create a follow-up and review that revision. Replaying the original assignment could overwrite approved work.

### Selecting a resident and reviewing outputs

1. Before a new assignment, God checks `md-hive status` and runs `md-hive candidates --cwd <absolute-project-dir> --requires-capability <skill> --requires-mcp <id>`. Omit unnecessary flags and repeat each real requirement. Use the same requirements for dispatch. The shortlist checks the resident’s current project, capability declarations, configured MCPs, pending work and holds. Check live MCP readiness separately. A different project requires the normal resident move. A temp follows the existing template and worktree flow.
2. Read the per-resident counts. `approvedMatches` counts completed work in this project with all requested skills, verified files reported by that owner and current approval. A waiver, a stale approval, an unanswered question and an unmerged branch cannot earn that credit. A blocked task may need a human decision. Treat it separately from a failure. Without a skill requirement, use project totals for context only.
3. Only the operator sets or clears a preference under **Task history** on an eligible completed resident card. Preferences apply to similar work in that project. A negative signal sorts last. Within each group, positive signals, matching approvals, fewer matching failures and agent ID determine order. A preference grants no permission. The list is a snapshot. God selects the owner and Office rechecks actual dispatch. Never create work to collect evidence.
4. Residents and temps open their outputs and check the brief before reporting. Office checks nonempty regular files. Inside the project it also checks common media headers, JSON syntax and nonblank UTF-8 text for supported files. These checks are limited as described in the [runbook](docs/architecture/RUNBOOK.md#review-a-project-delivery). God examines the integrated result for accuracy, dimensions, content and the operator’s requirements. For revisions, wait for correction cards and include their IDs with `--after`. Use independent QA for high-impact work.

### Turn status and context maintenance

- Rust resolves the display phase for `/pty/list` and `/hive/status` in `terminal_activity.rs`. Prefer the attached OpenCode turn and supervisor holds. A screen redraw is only a hint. Never infer completion from elapsed time, send a duplicate command, release a worker or change an assignment because the badge says **Possibly stalled**.
- An automatic compact needs a real prompt or invocation since startup and the previous attempt, plus a measured context from that work meeting the configured threshold. The timer, a Stop hook, a refreshed snapshot and the compact command itself cannot rearm it. Use the existing maintenance gate and one queue receipt for requests, cadence and pressure. Preserve explicit requests and human holds.
- The operator’s Full screen control resizes the existing Firefox session. Keep resize input bounded, preserve the profile and map pointer events through the displayed frame. Never restart a session to change its aspect ratio.

### Failure and recovery

- Inspect the card, assignment, delivery evidence and blockers before retrying. [Trace a handoff](docs/architecture/RUNBOOK.md#trace-a-handoff-before-retrying-it) describes the operator and `god` paths. Leave uncertain submissions for review. Do not copy prompts into another terminal or submit another job to test whether a worker is alive.
- Retrying a failed inbox write, waking an existing queue, restarting a process and reassigning a task have different effects. Use the existing operation for the failure. Keep attempts bounded, preserve the receipt and escalate to `god` or the human. One broken recipient must leave unrelated cards free to progress.
- Persist history through `HiveManager`. Its ledger update commits the card and the history link together. Keep receipt evidence separate from content. No prompts, human answers, secrets or file contents in timeline metadata. Project outcomes are scoped evidence on request. They never grant permissions or choose an owner.

## Where instructions belong

| Change | Edit here |
|---|---|
| How to change this repository | This file. Keep the [root entry point](../AGENTS.md) short. |
| A rule shared by live roles or the Office CLI reference | [hive_commands_md.rs](crates/md-server/src/hive_commands_md.rs) generates `$HIVE_ROOT/PROTOCOL.md` and `COMMANDS.md`. Reuse its shared guidance in role prompts. Runtime workspaces can be outside this repository. |
| Agent identity, startup prompts or live capabilities | [hive_bootstrap.rs](crates/md-server/src/hive_bootstrap.rs) and the existing provider bridges. Keep startup text short. Read `fleet.json` for the active floor. |
| What a specific worker receives | [handoffs.rs](crates/md-server/src/handoffs.rs) for residents, [hive_spawn_hire.rs](crates/md-server/src/hive_spawn_hire.rs) for temps, [temp_shortcuts.rs](crates/md-server/src/temp_shortcuts.rs) for direct shortcuts. Respect the supplied result format. |
| Enforcing a rule | The Rust decision point and its tests. Instructions explain the rule. They cannot enforce ownership, grant access or replace validation. |

Never patch generated Office files or copy this engineering contract into every project. Keep project conventions in the assigned project, durable findings in the authorized memory path and task state in Office. Do not introduce a second protocol in a role template or skill.

## Implementation ownership

Paths below are relative to `crates/<crate>/src/` unless shown otherwise. Use the [system map](docs/architecture/SYSTEM_MAP.md) for the full inventory.

| Concern | Existing owner and entry points |
|---|---|
| Shared types, safe paths and time | `md-core` provides `domain`, `time::now_ms` and `repo_fs::{is_safe_id, atomic_write_string, atomic_write_json, read_json_dir}`. Reuse these primitives. |
| Card mutations, DAGs, mail and history | `md-hive` owns `manager.rs`, `manager_messaging.rs`, `dag.rs` and `task_history.rs`. `md-server` handles `routes_hive_orchestration.rs`, `handoffs.rs`, `task_stop.rs`, `resident_reassignment.rs` and `task_activity.rs`. |
| Queue ownership, receipts and recovery | `md-db` owns `harness.db`, `inbox_delivery.rs`, `receipt_status.rs` and provider DB readers. `md-server` uses `delivery_actor.rs`, `hive_poller*.rs` and `worker_recovery.rs`. Preserve per-office isolation and bounded logs. |
| Worker execution and integration | `md-server` owns `worker_runner.rs`, `worker_lifecycle.rs` and `worker_worktree.rs`. `md-git` owns Git operations. Keep resident state private even when sharing a project. Serialize conflicting non-Git work. |
| Providers, terminals and external services | `md-providers` owns provider contracts. `md-pty` owns terminal lifecycle and safe submission. `md-integrations` owns brokered REST access, secrets, webhooks, sharing and voice. |
| Browser | Extend `web/cth-web.js` and named modules under `web/src/`. Follow `task-activity.js` for on-demand views. Keep changes in the shipped bundle small. Guard stale responses, dispose listeners and keep remote cards separate from local requests. |

Use typed `serde` data and `Result` propagation in production. Avoid new `unwrap()` or `expect()` paths. Keep Rust modules around 1,000 lines or less, split focused tests and respect the existing size limits in [architecture_fitness.rs](crates/md-server/tests/architecture_fitness.rs).

## Provider and capability rules

- Resolve the active engine from configuration or agent metadata. Return a clear error for unsupported values. Never revive `claude`, `codex`, `gemini`, `qwen`, `grok`, `kimi` or `pi` as engines, fallback values, hooks or provider tests. Keep flags, schemas and provider differences in `md-providers` and the canonical bridges.
- For OpenCode V2, pin `model` and `small_model` through configuration or `OPENCODE_CONFIG_CONTENT`. Only `opencode run` takes the model flag here. Interactive and server launches use configuration. Preserve existing MCP entries and edit `mcp.servers.<name>` for removal. The supported `opencode mcp` commands are `list`, `add`, `auth` and `logout`.
- Map `session.execution.failed`, `session.execution.aborted`, `session.error` and assistant `info.error` to `StopFailure`. Suppress trailing idle, block affected active cards with the exact error, notify `god` or the human and release the provider slot. Normal `Stop` preserves `WaitingHuman`.
- Preserve the shared Agy effort cache in `antigravity_effort.rs` and its 600-second TTL. Agy has native image generation. Keep `agy-image-production` off Agy templates. Its non-Agy helper makes one consolidated request and supports output under `hive/projects/` and `worktrees/`.
- Keep `mcpDefaults: {}` and built-in MCP defaults disabled. Scope skills and MCPs to private and explicitly selected profiles or requests. Never mount every role skill, inherit unrelated global configuration or hardcode browser availability. Use live paths. Keep removed browser MCPs and old skill roots out of templates.
- Distinguish brokered REST services, configured native MCPs and successful tool use. Reject unknown spawn keys and invalid artifact declarations, including directories. Check actual readiness before claiming success.

## Safety boundaries

1. Preserve `md-providers/src/sandbox.rs` and `worker_runner.rs` wiring for `agentSandbox` and `protectedPaths`. Keep protected denials last in macOS Seatbelt and Linux `bwrap` policy. Protect Brand Kit, Hive state, hooks, configuration and operator paths even within writable projects.
2. Preserve `md-hive/src/control.rs` and `routes_tool_approvals.rs` checks for shell, file edits and MCPs. Block indirect recursive deletion through wrappers, quoting, find, xargs, scripts, Git cleanup and sync tools while allowing read-only searches.
3. Preserve `is_protected_control_file` in `routes_hive_hooks.rs` for `.agents/hooks.json`, `.opencode/opencode.json[c]`, Git hooks and `hive-plugin/`. Keep non-`god` OpenCode external directories scoped to the agent directory, assigned workspace and Brand Kit. Grant exact Brand Kit files only on active cards.
4. Keep broker and operator permissions distinct in `security.rs`. Keep browser and webhook SSRF protections in `routes_browser.rs` and `blockers.rs`, including metadata and link-local blocks and the local webhook receiver exception. Preserve `<untrusted_web_content>` and `<untrusted_webhook_content>` framing, KG `safe_resolve`, PTY ESC/C0 filtering and OSC/CSI filtering on replay.

## Verification and delivery

Run these four commands from `rust-transition/` after the final edit. Report exact results, warnings, failures and ignored checks. Only claim a clean pass after the commands finish with zero failures and zero warnings.

```sh
cargo test --workspace -- --test-threads=4
cargo clippy --workspace --all-targets -- -D warnings
cargo build -p md-server
node --test web/tests/*.test.mjs
```

For coordination changes, start with `cargo test -p md-server --lib routes_hive_orchestration`. Exercise duplicates, stale owners, delays, human holds, independent progress and restart recovery. After building, `python3 scripts/coordination_soak.py --cycles 1` runs isolated fixtures. A short drill does not establish long-term reliability. Test generated instructions with `cargo test -p md-server --lib coordination_guidance_matches`. Use the [runbook](docs/architecture/RUNBOOK.md) for additional provider and browser checks.

### Publishing

When pushing, update **both** GitHub `origin/main` and Azure Repos `azure/main`. Check both remote heads, preserve Azure's separate lineage, and verify identical tree hashes after publishing. From the reviewed `main` commit use the following sequence. Replace the placeholder with the commit message and preserve braces in zsh.

```sh
git push origin main
NEW_AZURE_SHA=$(git commit-tree HEAD^{tree} -p "$(git rev-parse azure/main)" -m "<commit message>")
git push azure "${NEW_AZURE_SHA}:refs/heads/main"
```

Build, tag, promote and publish Office images **only** through [Duman Office image](../.github/workflows/remote-ai-image.yml) in GitHub Actions. Never run, suggest or offer local or VPS image builds, including compose and buildx. Servers including `tr.iz.ci` only pull `ghcr.io/ferohers/duman-office:latest`. Check health and keep the previous working `:sha-*` for rollback.

### Local macOS Office

The LaunchAgent `~/Library/LaunchAgents/io.munder-difflin.local-office.plist` runs a staged release. For runtime source changes, build `cargo build --release -p md-server`, stage `md-server`, `web/` and `resources/` together under `~/Library/Application Support/Munder Difflin Local Server/releases/<release-id>/` and preserve `previous-agent.plist`. Record current owners, holds, active terminals and queued work before reloading. A reload interrupts live terminals.

Update the plist, reload `io.munder-difflin.local-office` with `launchctl` and verify `/health` and `/ready` at `http://127.0.0.1:3110`. Confirm that the poller advances, the expected agents return and task ownership, unanswered questions and holds survive. Restore the previous release if startup fails.
