# System Map — Crate & Module Ownership

> **Rule:** Every concern has **one** home. Before creating a helper or modifying behavior, check who owns it below so we never duplicate timers, queues, provider rules, or state files across crates or frontend JS.

---

## Workspace Crates (`Cargo.toml`)

| Crate / Path | Single Responsibility | Owned Primitives / Data | "Do Not Duplicate Here" Boundaries |
|---|---|---|---|
| `crates/md-core` | Pure workspace primitives & shared domain types (`config`, `repo_fs`, `floor_box`, `damaged`, `time`, `domain`) | `CoreError`, `AppConfig`, `now_ms()`, `is_safe_id()`, `atomic_write_*()`, `read_json_dir()`, `ProviderKind`, `AgentFsmState`, `TaskStatus`, `FlowNodeHealth`, `FlowTrace` | No HTTP/Axum handlers, no PTY process spawning, no CLI-specific flags |
| `crates/md-db` | SQLite persistence for `harness.db` (and target home for provider DB readers) | `PersistStore`, `DbError`, `CommandHistoryEntry` | Do not scatter raw `rusqlite::Connection` calls in `md-server` HTTP handlers |
| `crates/md-git` | Async/sync Git repo inspection, status, commits, branch comparison, worktree creation & strict cleanup | `GitBranchInfo`, `GitStatus`, `add_worktree_sync`, `try_remove_worktree_strict_sync` | Do not shell out to `git` ad-hoc from unrelated modules |
| `crates/md-hive` | Multi-agent domain logic: private agent workspaces & brand kit (`workspace.rs`), registry, inbox/outbox routing, task DAG (`dag.rs`), supervisor FSM & watchdog (`supervisor.rs`), hooks (`hooks.rs`), circuit breaker, switch/clear, wake filing, agent control, memory & KG | `HiveManager`, `HookEngine`, `AgentSupervisor`, `evaluate_dispatch_preflight`, `CircuitBreaker`, `AgentControlState`, `WakeFiling`, `SwitchClear`, `AskedCompact` | No direct PTY byte injection or HTTP routes; keep pure "Functional Core" |
| `crates/md-providers` | Single source of truth for OpenCode V2 + Antigravity CLI versions, isolation, capabilities, skill root/subpath discovery, log hygiene, quota parsing, AGY effort probe caching (`antigravity_effort.rs`), OS-level kernel sandboxing (`sandbox.rs`), and structured NDJSON runners (`adapter.rs`, `isolation.rs`, `log_hygiene.rs`, `quota.rs`, `runner.rs`) | `ProviderRegistry`, `ProviderCapabilities`, `SandboxPolicy`, `policy_for_agent`, `wrap_command`, `expand_provider_skill_dirs`, `all_user_skill_dirs`, `plan_*_isolation`, `rotate_log_if_needed`, `collect_log_health`, `build_structured_command`, `parse_structured_event_line` | All CLI flag, hook schema, skill path, MCP format, sandbox policy, and quota wording differences belong here |
| `crates/md-integrations` | Write-only secrets store, REST integration broker, webhooks, local file share, Realtime Michael voice (`voice.rs`) | `SecretStore`, `IntegrationBroker`, webhook/file-share managers | Note: **Broker REST integrations (`state.broker`) != Provider MCP servers** (`opencode.json` / `mcp_config.json`) |
| `crates/md-pty` | Cross-platform PTY lifecycle, output tailing, prompt box/screen probing, safe prompt submission (`manager.rs`, `screen.rs`, `submitter.rs`) | `PtyManager`, `PtySubmitter`, `SubmitTimings`, screen/encoding helpers | Provider specifics delegate through `md-providers`; uses non-poisoning `parking_lot::Mutex` |
| `crates/md-server` | HTTP (`axum`) API (`src/lib.rs`, `routes_core.rs`, tiny 4-line `src/main.rs`, `src/error.rs`), `/ws/events` & `/ws/pty/*` (`routes_pty.rs`), hive routes (`routes_hive.rs`, `routes_hive_hooks.rs`, `routes_hive_delivery.rs`), projects/workspaces/files (`routes_fs_git.rs`, `routes_projects.rs`, `routes_workspaces.rs`, `routes_agent_workspaces.rs`), backups & restore (`routes_backup.rs`, `routes_backup_restore.rs`), catalog/models/capabilities (`routes_catalog.rs`, `routes_catalog_models.rs`, `routes_catalog_capabilities.rs`), agent file (`routes_agent_file.rs`, `routes_agent_file_plan.rs`), integrations/share (`routes_integrations.rs`, `routes_share.rs`), spawn/hire queues & background pollers (`hive_spawn_hire.rs`, `hive_hire.rs`, `hive_poller.rs`, `hive_poller_maintenance.rs`, `hive_poller_wake.rs`, `mission_schedule.rs`), diagnostics & human blockers (`routes_diagnostics.rs`, `blockers.rs`), worker lifecycle & structured runner (`worker_lifecycle.rs`, `worker_runner.rs`), office bootstrap (`hive_bootstrap.rs`, `hive_commands_md.rs`), Agy and OpenCode hook/MCP/skill bridges (`provider_bridges.rs`, `provider_bridges_opencode.rs`), integration tests (`tests/server_integration.rs`) | `AppState` (`parking_lot::Mutex`), `ApiError`, `spawn_hive_poller`, `/api/v1/diagnostics/*`, `/api/v1/providers`, `/api/v1/agents/{id}/recover`, `/hook/:id` | Keep business logic in `md-hive` / `md-providers` / `md-core` / `md-db`; route files stay thin shells |
| `web/` | Browser UI, `window.cth` bridge (`cth-web.js` + `ws-client.js`), modular named ES modules (`web/src/{api-client,diagnostics-store,queue-guard,advance-flow,provider-capabilities,provider-registry,provider-commands,receiver-routing,hive-policy,capability-catalog,ws-client,terminal-policy,standing-context,context-trigger,task-board,settings-integrations,pro-screens,notifications,file-dialog,folder-picker,app}.js`), and Node test suite (`web/tests/*.mjs`) | Native sidebar `Advance` tab (`AdvanceScreen` + `AdvanceGraphStage` 8-node flow canvas, Hop traces, `Roles & Skills` config, agent recovery, `proToast` feedback), backend-driven `ProviderCapabilities`, provider registry without silent `"claude"` defaults, catalog risk/search/install prompts, WebSocket/PTY stream client, unified `queue-guard`, PixiJS office floor (`assets/*`) | Must NOT independently schedule wakes, queue `/compact` behind user prompts, or hardcode provider feature lists (`["claude"]`) |
| `/Users/altan/Documents/transition/Munder Difflin.app` | Historical Electron binary (`0.5.10`) containing `app.asar` (`9,431` compiled files, `0` `.ts`/`.map` sources) | Reference resources/sprites only | Do not treat as source repo; UI contract lives in `web/cth-web.js` |

---

## Coordination ownership

Use the [card lifecycle](../../AGENTS.md#how-a-card-moves-through-office) when tracing a change. `routes_hive_orchestration.rs` validates the caller and dispatch. `handoffs.rs` persists and reconciles each delivery. `md-db` records mail ownership in `inbox_delivery.rs`. `delivery_actor.rs` owns submission. `worker_recovery.rs` runs inside the existing wake poller. `task_activity.rs` joins the ledger history with `receipt_status.rs` for read-only inspection. The web module `web/src/task-activity.js` displays those results.

## Core runtime files

Paths here are relative to the harness home. `$HIVE_ROOT` already includes `hive/`.

- `hive/registry.json` — Durable roster metadata for all agents (`id`, `name`, `role`, `provider`, `cwd`, `archived`, `stopped`).
- `hive/fleet.json` — Live operational snapshot (status, breaker level, tokens, context, inbox count).
- `hive/tasks.json` — Structured Kanban/DAG task ledger (`id`, `title`, `status`, `assignee`, `humanQA`, target `dependsOn` / `requiresMcp`).
- `hive/board.md` is a read-only view generated by `HiveManager` from `tasks.json`.
- `hive/.task-history/` holds linked events. The ledger commits the history head together with the card. Do not edit either file directly.
- `hive/PROTOCOL.md` and `hive/COMMANDS.md` come from `md-server/src/hive_commands_md.rs`. Startup prompts and identities come from `hive_bootstrap.rs`.
- `hive/agents/<id>/{inbox, inbox/.done, outbox, outbox/.sent, spawn-requests, memory.md}` — File-backed inter-agent messaging.
- `hive/spawn-requests/` & `hive/hire-requests/` — Ephemeral worker & persistent specialist request queues.
- `hive/log.jsonl` & `hive/crashes/` — Structured hive audit events & abnormal exit dumps (subject to rotation/retention).

### Agent State vs. Project Workspace

- Every persistent agent has a private state/config directory at
  `hive/agents/<id>`; archived IDs remain reserved, and a later hire receives a
  collision-safe new ID and directory.
- Persistent agents work in the project `cwd` selected for their assignment.
  Do not clone a new project directory for each specialist by default; that
  would split edits into copies that do not share later changes.
- Temporary workers already receive distinct Git worktrees when the project is
  a Git repository. Non-Git workspace collisions are serialized by dispatch
  preflight.
- OpenCode keeps generated MCP configuration and selected skills in its
  per-agent config. Agy reads `.agents/mcp_config.json` and `.agents/hooks.json`
  from the workspace, so Agy workers sharing a project also share that
  workspace-level MCP configuration. Keep this scope visible when enabling MCPs.

---

## Original refactoring targets
1. **Phase 1:** Introduce `ProviderAdapter` (new `crates/md-providers` or `md-core`+`md-pty` adapter module) to remove provider scatter across the 12 current Rust files + JS.
2. **Phase 2:** Move queue/wake/compaction control out of `web/assets/index--nBMM_aP.js` into a single Rust Supervisor (`md-hive`) + expose `/api/v1/diagnostics/flow` & `system:flowHealth` WS events.
3. **Phase 3:** Add Rust-enforced `dependsOn` / `requiresMcp` / `humanQA` blocking, headless `hire-requests/`, `isolate` worktree/cwd locking, and structured JSON runners (`opencode run --format json`, `agy --output-format stream-json`).
4. **Phase 4:** Replace hashed `web/assets/index--nBMM_aP.js` monolith with clean named JS modules (`app.js`, `advance-flow.js`, etc.) built over `web/cth-web.js`.

### Recent Submodule & Frontend Extractions
- `crates/md-server/src/routes_memory_kg.rs` — Semantic Memory & Knowledge Graph HTTP routes (`memory_kg_router`) extracted from `routes_usage_memory_kg.rs`.
- `crates/md-server/src/worker_worktree.rs` — Git worktree finalization and preserved-worktree GC (`finalize_worker_worktree`, `gc_preserved_worktrees`) extracted from `worker_lifecycle.rs`.
- `crates/md-pty/src/tail.rs` — UTF-8/ANSI tail-ring trimming and executable resolution (`resolve_command`, `append_tail`, `drain_valid_utf8`) extracted from `manager.rs`.
- `crates/md-pty/src/submitter_tests.rs`, `crates/md-server/src/routes_hive_tests.rs`, `crates/md-server/src/routes_usage_memory_kg_tests.rs` — Inline unit test modules split out via `#[path = "..."]` so every Rust file in `crates/md-*/src/` stays under 1,000 lines.
- `web/src/office-agent-policy.js` & `web/src/terminal-policy.js` (`isTerminalReport`) — Pro-view office agent row, engine allowlist, auto-open, model selection, and terminal report helpers extracted from `web/assets/index--nBMM_aP.js`.
- `crates/md-server/src/routes_share.rs` — `/share/{id}` password/download page monogram aligned to `AD` (`Duman Office`).
