# Duman Office engineering contract

**Read this file before editing.** This is the single engineering contract. It applies to everyone changing the repository, including agents working inside this workspace. The first priority is agreement between Office, `god` and the assigned worker across retries, restarts and changes of owner.

## Before editing

1. Use this contract, the active code and its tests. Keep engineering decisions here. The two supported engines are **OpenCode V2** (`opencode`) and **Antigravity** (`antigravity` or `agy`). Project deliverables, installed skills, operator setup instructions and generated CLI references serve their specific audiences.
2. Inspect `git status` and the relevant diff. Preserve existing work. Identify the component that owns the decision, the rule that failed, and everyone affected. Trace a current request and find the nearest regression test. If a guide conflicts with a live path, check the implementation and tests, preserve the invariants and correct the stale guidance.
3. Reproduce a bug in a focused test first. Change the owner of the behavior in place. Before adding a queue, state file, timer, provider branch or fallback, identify why the existing mechanism cannot express the requirement. Record a deliberate architecture change and its trade-offs in this file. Never work around a safety control.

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

### Resident-first delegation and decision history

1. **Compare before every choice.** God reads `md-hive status` and `md-hive candidates --cwd <absolute-project-dir> --requires-capability <skill> --requires-mcp <id>`. Repeat the flags for each actual requirement and omit unused flags. Match role labels from the live fleet. Reuse those exact requirements at dispatch. Confirm live tool readiness separately. A shortlist is a read-only snapshot. It never moves a resident, starts work, grants access or reserves a slot.
2. **Prefer a resident.** First inspect `candidates` in this project. If none fits, inspect `transferable`. Office checks the destination and active roster, capabilities, configured MCPs, delivery backlog, worker activity, controls, unresolved work and holds. Inspect `excluded` for reasons. Never bypass a human question, quota, breaker, manual hold or project permission to make an agent appear eligible.
3. **Transfer through Office.** For a suitable resident elsewhere use `md-hive assign-project --agent <id> --cwd <project> --when-idle --task <stable-id> --title <title> --body <brief>` with requirements and artifacts. Office waits for idle, holds delivery, checks the handoff, changes the workspace, verifies the terminal and write scope, then dispatches once. Monitor `reassignments` in status. Do not send a second dispatch or a temp while waiting. Keep the resident’s private state and the prior project intact. A plain dispatch with another project's directory must fail. Record the verified owner as transferred even if its startup message is queued. An attached native inbox for the current terminal generation can receive work before the startup hook arrives. Pending delivery, an open turn or a hold still excludes a new assignment.
4. **Use temps deliberately.** Check the existing roster even for a short job. The Rust spawn poller applies the same assessment to managed CLI and raw requests before preparation and again at launch. Include linked task requirements. Without explicit capabilities it uses the template or clone profile for comparison. With no available match Office records that outcome. To pass over an eligible resident specify `--temp-reason` (JSON `tempReason`) with one truthful value from `parallel`, `isolation`, `independent_review` or `skill_gap`. Check the receipt before retrying. Changed intent requires a fresh request ID. Verified replacement and scratch-only shortcut paths keep their own reasons. Explicit scheduled and webhook temp routes request isolation.
5. **Review the choice.** When several residents fit, use `--selection-reason continuity|experience|preference|specialty` on dispatch or the attached handoff. Task history records the actual owner, route, declared reason and a bounded snapshot of alternatives. Use **Tasks → Task history** or `md-hive history --task <id>`. Do not reconstruct old choices from today's roster. Keep explanations categorical. Never store a prompt, private answer, tool payload, credential or project file in history.
6. **Continue the assigned task.** An authenticated resident can release its own unchanged deferred card when the prerequisites and human answers are ready. Keep the original staffing decision. Its own reply, wake and active turn are expected. Still enforce holds, scope, dependencies, other assignments and the atomic card comparison. A different owner or changed brief needs fresh checks. Register test residents on the roster before opening a PTY so roster reconciliation cannot retire them mid-test.
7. **Keep one implementation.** `delegation.rs` owns comparison, `resident_reassignment.rs` owns moves, `routes_hive_orchestration.rs` owns dispatch and `hive_spawn_hire.rs` owns temp admission. The ledger and linked events preserve decisions with the assignment. The UI reads them on demand. A transfer can take longer than a fresh temp, but preserves the employee's identity and avoids creating a second owner. No background staffing loop or automatic project switch.

**Example.** An idle designer assigned to a private folder can appear under `transferable` for a poster in a shared project. Attach the poster card, brief and outputs to one scheduled move. If the designer is busy, wait or use a justified parallel temp. If approved artwork needs revision, create a linked follow-up.

### Reviewing outputs and project evidence

1. Read the per-resident counts. `approvedMatches` counts completed work in this project with all requested skills, verified files reported by that owner and current approval. A waiver, a stale approval, an unanswered question and an unmerged branch cannot earn that credit. A blocked task may need a human decision. Treat it separately from a failure. Without a skill requirement, use project totals for context only.
2. Only the operator sets or clears a preference under **Task history** on an eligible completed resident card. Preferences apply to similar work in that project. A negative signal sorts last. Within each group, positive signals, matching approvals, fewer matching failures and agent ID determine order. A preference grants no permission. The list is a snapshot. God selects the owner and Office rechecks actual dispatch. Never create work to collect evidence.
3. Residents and temps open their outputs and check the brief before reporting. Office checks nonempty regular files. Inside the project it also checks common media headers, JSON syntax and nonblank UTF-8 text for supported files. These bounded checks cannot establish quality or factual accuracy. God examines the integrated result for accuracy, dimensions, content and the operator’s requirements. For revisions, wait for correction cards and include their IDs with `--after`. Use independent QA for high-impact work.

### Turn status and context maintenance

- Rust resolves the display phase for `/pty/list` and `/hive/status` in `terminal_activity.rs`. Prefer the attached OpenCode turn and supervisor holds. A screen redraw is only a hint. Never infer completion from elapsed time, send a duplicate command, release a worker or change an assignment because the badge says **Possibly stalled**.
- An automatic compact needs a real prompt or invocation since startup and the previous attempt, plus a measured context from that work meeting the configured threshold. The timer, a Stop hook, a refreshed snapshot and the compact command itself cannot rearm it. Use the existing maintenance gate and one queue receipt for requests, cadence and pressure. Preserve explicit requests and human holds.
- The operator’s Full screen control resizes the existing Firefox session. Keep resize input bounded, preserve the profile and map pointer events through the displayed frame. Never restart a session to change its aspect ratio.

### Deferred work, recovery and performance (P2)

- **Stop and delivery are separate.** An Antigravity ACP turn can run without a terminal. Keep Resume blocked during cancellation. A confirmed session close or child exit lets Office clear `stopPending` while the card stays stopped. If the provider never acknowledged the submitted turn, retain its original receipt as uncertain for review. Never treat process exit as proof of delivery or retry it on restart.
- **One owner at a time.** For automatic dependency release, `handoffs.rs` asks `delegation.rs` to recheck the resident's availability, delivery backlog, active workspace and holds. A ready prerequisite does not authorize waking a paused worker. Check other assignments again under the ledger lock before claiming the card, including after a restart. A second ready card for that owner waits. Other eligible agents continue. The explicit continuation of an unchanged card by its authenticated owner remains separate.
- **One source of recovery state.** `md-hive status` and `GET /api/v1/hive/status` expose `coordination` from the same ledger snapshot as the open cards. Pending assignments go to their owners. Pending reports go to God, even after the producing card is done. Retry counts overlap those pending totals. `needsReview` counts exhausted retries for current receipts. `attention` lists up to 20 affected card IDs, recipients and directions. Inspect history for the current receipt and resolve the cause before retrying. Never create replacement work based on a counter.
- **Skip work safely.** Within one reconciliation pass, index completed and integrated IDs once if needed. Skip expensive file, tool and graph checks for dependencies known to be unfinished. This index can only postpone work. Recheck the inputs and full preflight against the current ledger before committing. Do not cache eligibility between polls. Match terminals and workers by ID per floor snapshot.
- **Live browser recovery.** A viewer owns only its display connection. Closing a WebSocket must leave Firefox and shared agent work alone. The driver handles idle expiry. Use Save & close for an explicit checkpoint. Office serializes stream lookup with browser operations, probes the local connection with a timeout and sends heartbeats. The web view waits for the first frame, discards previous callbacks and reattaches the display with bounded backoff. Never repeat navigation, typing, clicks, or a submitted form on reconnect. An expired session needs a fresh operator open. Correct a bad address in the live address bar. A stream error cannot change the worker lifecycle.
- **Verify the boundaries.** Use a disposable Office with a loopback fixture page on port 38081 for `web/tests/browser-reconnect.bench.mjs`, with the same environment as the terminal test below. Supply matching identity metadata to the roster and PTY. Test loss of the view for longer than 15 seconds, another viewer, explicit close, and a stale reconnect. Use the cross-owner and restart tests in `coordination_tests.rs` for automatic release and completed-report visibility.

### Ordinary browser sign-in and session recovery

- **Control.** Office owns Firefox. The operator opens or attaches to the shared session through the existing browser operation lock. During operator control, God, residents and temps receive `operator_active` for shared commands, including Close. Wait for Save & close or actual driver exit. Reconnecting the display cannot release the hold. Shared access needs the broker. With sharing disabled, keep private sessions scoped by agent, floor and project. A browser hold does not reassign work or pause unrelated agents.
- **Saved data and sign-in.** Use normal sign-in in the live browser. Antigravity account status, stored cookies and site authorization are three separate observations. The browser settings screen can confirm saved data and control. Only the site can confirm access. Respect network blocks and sign-in challenges. Never ask for credentials, cookies or verification codes in chat. The pinned Firefox driver rejects a persistent profile flag. Keep its private HOME and stable restore key. Do not assume IndexedDB or a complete device profile survives.
- **Import.** In `browser_import.rs`, validate the entire export, including host scope and expiry. Reject unsupported partitioned state, ambiguous duplicates and malformed entries. A raw header has no original cookie attributes and is restricted to its exact host. Never close an active session to import. In `browser_restore.rs`, test the combined cookies in an isolated Firefox session on a blank page with no imported origins. Check for stale writes before atomic replacement. Imported site storage is validated structurally. Cookie verification makes no claim about a website accepting the session.
- **Cold start.** Before first navigation compare Firefox's restored cookies with the unexpired saved set. A private, temporary undo file covers the interval when the driver might auto-save a partial restore. Recover interrupted verification before the next start, import or clear. Remove the undo file before navigating. After that, preserve sign-outs and rotations. Never merge cookies from an old snapshot to increase a count. `browser_checkpoint.rs` verifies the staged save, waits for socket closure and checks the final file. Keep secrets out of diagnostic messages.
- **Regression tests.** Run `cargo test -p md-server --lib browser`. Run `web/tests/browser-session.bench.mjs` only inside disposable, network-isolated Office containers with a fresh test home, loopback Office on port 3110 and `alpha.example.test` mapped to 127.0.0.1. Set `OFFICE_BROWSER_FIXTURE` to `fresh`, `restart`, then `signed-out`, replacing the container each time while retaining the same disposable home. This checks fresh import, rejection, concurrent operator control, ordinary sign-in, session persistence, sign-out and cleanup. Also exercise failed writes and the live-stream drills above. Never run these fixtures against a user's account or browser home.

### Failure and recovery

- Inspect the card, assignment, delivery evidence and blockers before retrying. Use the [operational checks](#operational-checks) below. Leave uncertain submissions for review. Do not copy prompts into another terminal or submit another job to test whether a worker is alive.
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

Paths below are relative to `crates/<crate>/src/` unless shown otherwise.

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

## Operational checks

- **One Office, one ledger.** Under the harness home, `hive/registry.json` holds roster metadata, `fleet.json` presents capabilities, `tasks.json` links to `.task-history/` and `board.md` is generated. A resident's private `hive/agents/<id>` survives project moves. Never reuse an archived ID. Keep projects and private state separate. Managed cleanup moves only unused marked folders to recoverable trash. Keep Brand Kit and user projects out of cleanup.
- **Handoffs.** Compare `md-hive status`, `md-hive history --task <id>`, `/api/v1/diagnostics/blockers` and `/api/v1/diagnostics/delivery-timings`. Lost manual claim responses reuse `inbox --claim` and the same acknowledgement receipt. Retry a failed handoff only with the current recovery receipt. Inspect a preserved worktree and integrate it before releasing downstream work. Never replay uncertain provider submissions. An abnormal God exit must pause new dependent work and surface the problem to the operator.
- **Timing.** Compare `/api/v1/pty/list` and `/api/v1/hive/status`. The session bar shows the current phase and elapsed time when Office has a start timestamp. Preserve normal scrollback through reattachment, resize and replay. Listen for both native scrolling and xterm events. In the alternate screen the provider owns navigation. Use its Jump to latest control. Never inject commands to navigate. Repaint the visible buffer after fitting and dispose subscriptions on hide. A display clock cannot change delivery or execution state.
- **Schedules.** Persist the occurrence ID with its queue row before updating last-fired time. Coalesce overlapping pending runs. Keep failed and completed spawn receipts. Respect time zones and the compaction lane.
- **Providers.** Verify flags against the pinned image and adapter tests. OpenCode V2 uses isolated XDG paths, stable queue IDs and the saved session on ordinary restarts. Distinguish native admission from consumption. Agy uses per-session settings and logs, workspace `.agents/hooks.json` and `.agents/mcp_config.json`. Keep MCP and integration access per agent. Verify a model change clears only the resolved quota hold. Check `agentApiAccess` and restart affected sessions after grant changes. Never copy credentials into fixtures.
- **Managed Firefox.** Use the private operator session and its existing restore key in `routes_browser.rs`. Keep the project-scoped sessions separate when sharing is disabled. On explicit Save & close, `browser_checkpoint.rs` checks the driver's state file and commits it before closing. Keep the live view available on write failure. A saved state cannot guarantee that an external site will accept a session. Never merge old cookies back after a sign-out. Verify persistence with synthetic origins, a second site, a simulated write failure and a restart. Never include user login data in diagnostics or tests.
- **Interface.** Use the existing warm paper, cream, ink and status tokens. Use the app's Switch, Btn, Chip and PaneFrame components. Keep toast messages to one line with a stable deduplication key and a direct action. Preserve keyboard navigation, localized labels and compact layouts. Maintain proportional wall overlays. Keep voice and terminal logic in named web modules.
- **Isolated verification.** For review and handoffs run `OFFICE_PROJECT_REVIEW=1 node web/tests/delivery.bench.mjs` against the test binary. For terminal replay, run `node web/tests/terminal-visibility.bench.mjs` with a disposable server, loopback `OFFICE_SMOKE_URL`, `OFFICE_SMOKE_WORKSPACE` and `OFFICE_SMOKE_ENGINE` set to `chromium` or `webkit`. These fixtures replace the test roster. Never point them at a shared home. Check the Agy resident pilot separately with `node web/tests/agy-acp.smoke.mjs`. The [deployment guide](deployment/README.md) covers host setup and isolated image checks.

## Verification and delivery

Run these four commands from `rust-transition/` after the final edit. Report exact results, warnings, failures and ignored checks. Only claim a clean pass after the commands finish with zero failures and zero warnings.

```sh
cargo test --workspace -- --test-threads=4
cargo clippy --workspace --all-targets -- -D warnings
cargo build -p md-server
node --test web/tests/*.test.mjs
```

For coordination changes, start with `cargo test -p md-server --lib routes_hive_orchestration`. Exercise duplicates, stale owners, delays, human holds, independent progress and restart recovery. After building, `python3 scripts/coordination_soak.py --cycles 1` runs isolated fixtures. A short drill does not establish long-term reliability. Test generated instructions with `cargo test -p md-server --lib coordination_guidance_matches`.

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
