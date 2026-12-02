# Munder Difflin — Bulletproof Architecture & Engineering Blueprint

**Status:** The foundational Rust phases and Advance diagnostics shipped. The frontend migration remains incremental.
The current office supports **OpenCode V2** and **Agy** (Google Antigravity CLI). The initial audit and progress log below record earlier engine configurations, including compatibility adapters.
**Purpose:** Serve as the single canonical blueprint for both humans and AI agents working on `munder-difflin-rs`. Do not implement independent workarounds that violate the ownership boundaries, contracts, or phases below.

---

## Current roadmap

| Milestone | Current scope |
|---|---|
| One office interface | Pro is the sole office layout. The Advance tab exposes shared skill installation and revision updates. |
| Capability lifecycle | Shared skills use content revisions and explicit updates with backups. Built-in MCP packages have pinned releases. Hosted MCPs need account authorization and may not report versions. Advance shows observed connections and sign-in requirements for active OpenCode agents. Agy connection reporting remains open. |
| Templates and delegation | Template profiles provision bundled skills and configured MCP entries before launch. Dispatch checks office-managed MCP configuration for the target agent or temp, including the selected template. Live office checks verified Time MCP calls from both providers and blocked a missing server before launch. The restarted office preserved the OpenCode temp’s reply before archiving it. Hosted OAuth still needs an authorized account. |
| Deployment | The Duman Office linux/amd64 staging image is 3.14 GB on the Docker host and includes OpenCode 2.4.3 and Agy 1.5.22. Runtime, browser, upgrade, and rollback checks passed. The upgraded app reported the mounted skill's revision. Registry publication and rollout are pending. |
| Frontend | Template profile selection and MCP status presentation now live in a named module. Continue extracting remaining render and state logic from the supplied bundle. |

## 1. Codebase Reality Audit (Why 1 Fix Currently Breaks 2 Things)

Measured directly in `/Users/altan/Documents/transition/munder-difflin-rs` (**41,448 lines of Rust** across 7 crates + compiled frontend bundle):

1. **Extreme Monolith Concentration**
   - `crates/md-server/src/main.rs` (`6,025` lines) + `routes_hive.rs` (`4,754` lines) + `hive_bootstrap.rs` (`2,942` lines) + `crates/md-pty/src/submitter.rs` (`1,934` lines) = **~38% of all Rust code in 4 files**.
   - `web/assets/index--nBMM_aP.js` is a **150,330-line prebuilt Vite bundle** with random content hashes (`--nBMM_aP`, `ChdtDDPz`, `CyUfM8WT`) and no editable frontend source folder in this repo.
2. **Provider Logic (`opencode`, `antigravity`/`agy`, `codex`, `claude`) Scattered Across 12 Rust Files + Frontend JS**
   - `match provider` / provider-specific branches appear independently across:
     - `hive_bootstrap.rs` (31+ `antigravity`/`codex`/`claude` + 44 `opencode`), `routes_hive.rs` (30+36), `main.rs` (28+28), `md-pty/src/submitter.rs` (27+20), `routes_catalog.rs` (26+27), `routes_usage_memory_kg.rs` (18+41), `md-hive/src/switch_clear.rs` (7+2), `routes_workbench.rs` (4), `routes_fs_git.rs` (4), `md-hive/src/manager.rs` (3), `routes_sign_in.rs` (2), `md-hive/src/wake_filing.rs` (2), plus `web/assets/index--nBMM_aP.js`.
   - Changing a CLI flag, hook format, quota message, compaction command, or DB/transcript reader on any of the 4 providers (`opencode`, `agy`, `codex`, `claude`) currently requires hunting across all 13 places.
3. **Split-Brain Ownership (Browser vs Rust Poller)**
   - Both `web/assets/index--nBMM_aP.js` (`useHive`, `messageQueues`, `roster.json` saves) and `crates/md-server/src/routes_hive.rs` (`spawn_hive_poller`, `run_worker_wake_tick`) manage queues, wakeups, `/compact`, and status.
   - Sticky UI state (e.g., `proToast(..., { ms: 0 })` or `QUEUED` items in browser store) can survive server restarts and confuse live status.
4. **Unbounded, Unisolated Logs (100k+ Lines)**
   - `/Users/altan/.local/share/opencode/log/opencode.log` reached **108,231+ lines** because OpenCode's `XDG_DATA_HOME` is shared globally across all sessions with no rotation.
   - `hive/log.jsonl`, crash dumps, and PTY scrollbacks also grow without automated retention/compaction.
5. **No Shared Contract or Canonical Guardrails for AI Agents**
   - Agents (both coding agents editing this repo and runtime `god` agents inside the office) infer rules from prose rather than typed contracts + enforced invariants.

---

## 2. Target System Architecture & Live Flow

```mermaid
flowchart TB
    subgraph CORE["1. Canonical Contracts & Provider Adapter (Single Source of Truth)"]
        PA["ProviderAdapter Registry\n- Probes CLI version (opencode x.y -> z.w)\n- Versioned capabilities (flags, DB schema,\n  hook plugin, ready markers, quota patterns)\n- One place to add/upgrade CLI versions"]
        SCH["Canonical Schemas & Policies\n- AgentFSM state machine\n- Task DAG schema (dependsOn, requiresMcp)\n- Policy rules (stuck, dead, quota, mcp-hang)"]
    end

    subgraph BACKEND["2. Rust Office Supervisor (md-hive + md-server)"]
        SUP["Office Supervisor & Watchdog\n- Single owner of ALL queues & retries\n- Instant anomaly detection (<2-5s):\n  process exit, hook stall, MCP timeout, quota\n- Executes Policy rules deterministically"]
        DAG["Workflow & Preflight Gate\n- Checks MCP/Broker & auth BEFORE dispatch\n- Blocks downstream until upstream + QA pass"]
        RUN["Unified Runner Layer\n- Structured JSON runner (temps)\n- Interactive PTY adapter (god / terminal tab)"]
        OBS["Health & Flow Telemetry Store\n- Per-node green/yellow/red status + reason\n- Per-request hop trace (Composer -> LLM -> MCP -> Outbox)"]
        LOG["Log & Storage Hygiene\n- Per-office isolated XDG_DATA_HOME\n- Rotating bounded opencode.log & log.jsonl"]
    end

    subgraph UI["3. Clean Named Frontend (web/src -> web/assets/<name>.js)"]
        APP["app.js + ws-client.js\n- Pure state viewer & user composer\n- Auto-clears stale toasts on recovery"]
        ADV["advance-flow.js (NEW Advance Tab)\n- Live system node graph (like Memory Graph)\n- Green/Yellow/Red lights + short 'why'\n- Click any request to trace exact stuck hop"]
        ROOMS["office-floor.js + agent-chat.js + terminal-view.js"]
    end

    CORE --> BACKEND
    SUP --> DAG
    SUP --> RUN
    SUP --> OBS
    LOG --> OBS
    OBS <-->|"GET /api/v1/diagnostics/flow + WS"| ADV
    SUP <-->|"Snapshots + user commands"| APP
```

---

## 3. Core Engineering Standards ("Human & AI Manageable")

### A. Universal Version-Aware `ProviderAdapter` (`opencode`, `antigravity`/`agy`, `codex`, `claude`)
Instead of scattering `if provider == ...` branches across 12 Rust files and JS, consolidate all **7 provider-specific axes** into **one** `crates/md-providers` trait implemented cleanly per engine (`OpenCodeAdapter`, `AntigravityAdapter`, `CodexAdapter`, `ClaudeAdapter`):
1. **CLI Launch & Version Probe:** Probed once at startup (`<cli> --version`), selecting versioned profiles dynamically (e.g. `OpenCode v1.19 -> v2.x`, `Codex`, `Claude`, `agy`) for `--model`/`-m`, `--auto`, effort, and sandbox flags.
2. **Isolation & Config Injection:** `XDG_CONFIG_HOME`/`XDG_DATA_HOME` (`opencode`), `CODEX_HOME` + trust/hooks (`codex`), `.claude/settings.json` (`claude`), and `agy` workspace/MCP config.
3. **Hook / Event Bridge:** Generates each provider's native hook/plugin integration and normalizes events into one canonical `HookEvent`.
4. **Submission & Structured Runner:** Per-provider PTY readiness/encoding (`submitter.rs`) OR structured non-interactive runner mode (`--format json`, etc.).
5. **Usage, Context & Compaction Telemetry:** Reads `opencode.db`, Codex rollout JSONL (`codex_size_clear`), Claude transcripts, or Antigravity quota/context windows; maps `/compact` vs `/clear` vs `switch_clear` uniformly.
6. **Quota, Auth & Approval Detectors:** Catches OpenCode `opencode.log` quota errors (filtering `small=true agent=title`), Codex `"hooks need review"` approval prompts, Claude permissions/limits, and Antigravity quota windows in one adapter interface.
7. **Model & MCP Capability Matrix:** Reports available models, context limits, effort tiers, and MCP wiring status dynamically to the UI and DAG preflight.

- **Blast-Radius Rule:** No other crate or frontend file may inspect raw CLI flags, `.opencode/`/`CODEX_HOME`/`.claude/` internal files, or `opencode.db`/rollout formats directly. Adding Claude later or upgrading OpenCode/Codex/`agy` between versions touches **only one adapter module** + golden fixture tests.
- **Verified Provider Reference:** Every provider adapter must implement only facts documented in [docs/providers/PROVIDER_FACTS.md](file:///Users/altan/Documents/transition/munder-difflin-rs/docs/providers/PROVIDER_FACTS.md) (`opencode 1.19.6`, `codex-cli 0.172.0`, `agy 1.5.20`, and `claude` docs).

### E. Critical Orchestrator (`god`) Flow Safeguards (Gaps Found in Current Runtime)
Auditing `routes_hive.rs`, `switch_clear.rs`, `hive_bootstrap.rs`, and `index--nBMM_aP.js` surfaced **6 vital orchestrator edge cases** that Phases 2–3 must close explicitly:
1. **`humanQA` & `dependsOn` / `requiresMcp` Must Be Enforced in Rust, Not Prose Only:**
   - Currently `requiresMcp` and `dependsOn` do not exist in Rust (`0` matches across `crates/`), and `humanQA` is only browser UI + prompt prose. When `god` blocks a card with `humanQA`, nothing stops new queued spawns, wakes, or `/compact` from firing ahead of the human's answer, and answering in the UI only drops an inbox message instead of atomically unblocking the Supervisor state machine.
   - **Rule:** Blocked `humanQA` holds downstream `spawn-requests/` on that task tree; answering or dismissing `humanQA` updates `tasks.json` and emits an immediate wake into `god`'s Supervisor queue.
2. **Eliminate Compaction vs Prompt Queue Collisions:**
   - Currently `routes_hive.rs` (`2772-2785, 2994-3001`) emits `hive:compactAsked` to the browser when `receiver_count() > 0`, letting `useHive` (`index--nBMM_aP.js:15147`) enqueue `/compact` into the same browser `messageQueues` that hold user prompts, wakes, and boot prompts — causing `YOU ARE THE ORCHESTRATOR...` and `/compact` to pile up together. Additionally, `antigravity` has `compact: None` in `switch_clear.rs:122`, and `routes_hive.rs` falls back `.unwrap_or("claude")` (`2780, 2985, 3385`).
   - **Rule:** Single Rust Supervisor owns turn-boundary maintenance (`/compact`, `/clear`, `switch_clear`) as a separate pre-turn control lane — never interleaved into user/inbox prompt queues.
3. **Move `hire-requests/` Execution Out of the Browser Into Rust (`routes_hive.rs:4228-4233`):**
   - Today `process_hire_requests` refuses to run unless `hire_runner_ready && events_tx.receiver_count() > 0`, and a stuck `hire_inflight` blocks all hires for `300s`.
   - **Rule:** Rust Supervisor handles lasting agent hires deterministically (even headless/without a connected window) and notifies UI panels via `hire:completed` / `agent:added`.
4. **`isolate` Worktree Conflict & Merge-Back Gate (`routes_hive.rs:1332-1406, 2191-2207`):**
   - For Git repos, `finalize_worker_worktree` preserves unmerged branches in `preserved_worktrees`, but downstream tasks aren't gated until merge-back completes. For non-Git project folders (`hive/projects/<short-name>`), `isolate: true` falls back silently to shared `base_cwd` with zero write-lock protection.
   - **Rule:** Gate downstream `dependsOn` cards until upstream preserved worktrees are integrated or resolved, and serialize/warn when two active workers share a non-Git `cwd`.
5. **Quota / Breaker Recovery Loop (Currently One-Way `quota_notified` Latch):**
   - `opencode_quota_notified` (`routes_hive.rs:3350-3354, 3587`) stops `run_worker_wake_tick` forever for `(agent_id, sid)` once free quota hits, and `BreakerAction::Stop` (`2614-2616`) kills the PTY silently without updating `tasks.json`.
   - **Rule:** Quota exhaustion and breaker halts must transition the task card to `blocked`, surface one-click **Switch Model / Resume** recovery in Inbox & Advance Tab, and clear the pause latch on model switch or retry.
6. **`god` Self-Health & Crash Notification (`routes_hive.rs:1643`):**
   - `handle_agent_pty_exit` explicitly skips notifying when `agent_id == "god"` (`if agent_id != "god"`), leaving headless stalls or crashes unreported to `human` while temps sit waiting.
   - **Rule:** If `god` exits non-zero, stalls past watchdog SLA, or trips a breaker, Supervisor pauses pending dispatches, writes a `to: "human"` diagnostic alert, and offers one-click Respawn/Resume.

### B. Canonical Documentation & AI Coding Guardrails (`AGENTS.md` + `docs/architecture/`)
Every human and AI agent working on this repository must follow a shared, version-controlled contract:
- `docs/providers/PROVIDER_FACTS.md`: Verified CLI flags, config paths, isolation env vars, hook payload/output schemas, MCP schemas, and storage paths for OpenCode, Codex, Antigravity, and Claude.
- `docs/architecture/SYSTEM_MAP.md`: Every crate/module's single responsibility, owned files, and "Do Not Touch / Do Not Duplicate" boundaries.
- `docs/architecture/INVARIANTS.md`: Hard rules, e.g.:
  1. Rust owns queues, FSM transitions, task DAG gates, and model inheritance — never duplicate queue/wake timers in frontend JS.
  2. Never parse provider internals outside `ProviderAdapter`.
  3. Every state transition emits one structured `FlowEvent` so the **Advance Tab** and logs never drift.
  4. Every bug fix requires identifying: **Root Component**, **Broken Invariant**, **Blast Radius**, and a **Regression Test**.
- `docs/architecture/RUNBOOK.md`: Exact symptom → component → diagnostic check mapping (e.g., `"stuck working"` → check Watchdog node + Hook Bridge + LLM Stream).
- Root `AGENTS.md`: Points every AI coding session directly to `ARCHITECTURE_ROADMAP.md` and `docs/architecture/*` as mandatory pre-edit context.

### C. Log & State Hygiene (Prevent 100k+ Line Bloat)
- **Per-Office Isolation:** Set `XDG_DATA_HOME` / `XDG_STATE_HOME` / `XDG_CACHE_HOME` inside `<harnessHome>/.runtime/<provider>/` (sharing only credentials/auth where required) so external runs never pollute office telemetry.
- **Size-Bounded Rotation & Retention:**
  - Rotate `opencode.log` / `hive/log.jsonl` when exceeding configurable caps (e.g. `5 MB` or `10,000` lines, keeping `N` compressed/archived chunks) in `md-server`'s housekeeping tick.
  - Bound per-PTY tail buffers and archive old `crashes/` / `roster-backups/` automatically.
  - Surface current log sizes & disk usage directly in the **Advance Tab** with a one-click **"Prune / Archive Old Logs"** action.

### D. Remove Leftover Claude-First Bias (Dynamic Capabilities Instead of Static Fallbacks)
Measured leftover Claude-first assumptions that break or confuse `opencode`, `antigravity` (`agy`), and `codex`:
1. **`15+` hardcoded `unwrap_or("claude")` fallbacks** (`routes_hive.rs` ×12, `hive_bootstrap.rs`, `routes_catalog.rs` ×2, `routes_usage_memory_kg.rs`, `main.rs`), plus UI defaults (`godProvider ?? "claude"`, `engineProvider = "claude"`, `★` on Claude).
   - **Rule:** Never fall back silently to `"claude"`. Always resolve from `config.godProvider` / `defaultProvider`, or fail explicitly with a typed error if unset.
2. **Static skill/plugin probing (`~/.claude/skills`, `installed_plugins.json`, `fromFile.queuePicks`):**
   - `hive_bootstrap.rs` (`532, 565`) and `routes_catalog.rs` (`299, 312, 365`) mirror `.claude/skills` and Claude plugin metadata even when spawning OpenCode/`agy`/Codex, while `index--nBMM_aP.js` (`132395`) fires static skill-install prompts (`queuePicks`).
   - **Rule:** Skill/MCP/plugin paths and prompts must come dynamically from each `ProviderAdapter`'s declared `ProviderCapabilities` (e.g. OpenCode `~/.config/opencode/` & `.agents/skills/`, Antigravity `~/.gemini/...` & `.agents/skills/`, Codex `$CODEX_HOME`, Claude `~/.claude/`) — only prompting or installing for tools that belong to the **active** provider.
3. **Static feature arrays in JS (`MID_TURN_INPUT_PROVIDERS = ["claude"]`, `FORCE_COMPACT_PROVIDERS = ["claude"]`):**
   - Replace hardcoded provider-name arrays in frontend JS with backend-served `capabilities` from `ProviderAdapter` (`supportsMidTurnInput`, `supportsForceCompact`, `compactionCommand`, `supportsHooks`, `supportsStructuredRun`).

---

## 4. The New **"Advance" Tab** (Live System Graph & Request Flow Inspector)

Modeled visually after the existing **Memory Graph** (`MemoryTab` in `PRO_SCREENS`), the **Advance Tab** gives both humans and debugging agents instant x-ray vision into the whole system.

### Panel 1: Live Subsystem Node Graph (Green / Yellow / Red + Short Reason)
Each core component renders as an interactive node wired in execution order:
1. **Server & Storage** (`md-server`, `SQLite harness.db`, `ConfigStore`, `RosterStore`)
2. **Provider CLI & Version Probe** (`opencode`, `antigravity`/`agy`, `codex`, `claude` — probed version, auth, model/MCP capabilities)
3. **Queue & Task DAG Router** (`md-hive`: pending queues, blocked `dependsOn`, `humanQA`)
4. **Runner / PTY Submitter** (`pty-god`, `pty-worker-*`: boot state, `"held"`/`"stuck"` state, Codex trust/hook dialogs)
5. **Hook Bridge** (`hive-plugin` / `.claude` / Codex / `agy` hooks -> `/hook/:id`: `ToolControlsReady`, `SessionStart`, last heartbeat age)
6. **MCP & Integration Broker** (`$MD_BROKER_URL`, provider MCP servers e.g. `canva`, `context7`, `fetch`)
7. **LLM Stream & Quota Guard** (`opencode.db`/`opencode.log`, Antigravity quota windows, Codex rollout/limits, Claude transcripts — token/context %, quota errors)
8. **Log Hygiene** (`opencode.log` line count/MB, `hive/log.jsonl` size, rotation status)

**Traffic-Light Rules:**
- **Green (`ok`):** Verified healthy + concise note (e.g., `"OpenCode v1.19.6 ready · last Stop 4s ago · 0 errors"`).
- **Yellow (`warn/waiting`):** Expected pause/backpressure + exact reason (e.g., `"Waiting for humanQA answer on kuku-1"` or `"Tool call in progress: canva_create_design (18s)"`).
- **Red (`error/blocked`):** Actionable failure + exact root component & fix hint (e.g., `"Canva MCP missing from office config (broker integrations: [])"` or `"Quota exhausted: big-pickle hit Free usage limit at 14:42:59Z"` or `"Worker stalled: no hook or stream activity for 45s"`).

### Panel 2: Live Request Trace ("Follow a Prompt / Job End-to-End")
Select any recent user message or worker task to highlight its exact hop-by-hop path:
`UI Composer` → `Supervisor Queue` → `DAG Preflight (MCP/Specs)` → `Runner/PTY Submit` → `LLM Turn` → `Tool / MCP Call` → `Outbox` → `Downstream Worker / Human Reply`
- Shows millisecond timing per hop and immediately highlights **which hop stalled** (e.g., `"Paused at Hop 6: MCP tool 'canva_export' open for 62s"` or `"Failed at Hop 5: Free usage limit reached"`).
- Includes live **Recent Policy Actions** feed (e.g., `"Auto-paused kuku-2 at 14:43:00Z after quota error; notified god"`).

### Backend Endpoint & Data Model (`routes_diagnostics.rs`)
- `GET /api/v1/diagnostics/flow` + real-time WS channel `system:flowHealth` aggregating in-memory `AgentFSM`, `HookEngine`, `PtyManager`, `Broker` / MCP config check, `LogHygiene` stats, and bounded ring buffer of the last `50` `FlowTrace` spans.

---

## 5. Best-Case Rust Adaptation (More Stability, Less Code, Shared Primitives)

Direct metrics measured across all `32,862` production Rust lines (`41,448` total):
- **`489` production `.unwrap()` calls** (`408` are `.lock().unwrap()` on `std::sync::Mutex` — e.g. `136` in `routes_hive.rs`, `44` in `main.rs`, `41` in `routes_integrations.rs`, `29` in `routes_backup.rs`).
- **`872` untyped `serde_json::json!()` calls** (`184` in `routes_hive.rs`, `126` in `routes_fs_git.rs`, `104` in `main.rs`) instead of typed `#[derive(Serialize, Deserialize)]` structs.
- **`37` `Command::new` call sites** (`md-server` + `md-git`) and `21` direct `rusqlite` calls inside `md-server` instead of `md-db` / `md-providers`.
- **Clean role-model modules already in repo:** `md-hive/src/{switch_clear.rs, wake_filing.rs, breaker.rs, kg.rs}`, `md-core/src/repo_fs.rs`, `md-integrations/src/secrets.rs`, and `md-git/src/lib.rs` have **0 `.unwrap()` calls** — pure **Functional Core, Imperative Shell**.

### Concrete Rust Refactoring Rules
1. **Shared Primitives in `md-core` (Delete Duplicates):**
   - Consolidate `now_ms()` (currently duplicated 5× across `routes_hive.rs`, `routes_backup.rs`, `md-pty/manager.rs`, `md-hive/hooks.rs`, `md-hive/usage.rs`), `atomic_write_string`/`atomic_write_json`/`read_json_dir`, and `is_safe_id` into `md_core::fs` and `md_core::time`.
2. **Typed Domain Models & One `ApiError` (`IntoResponse`):**
   - Replace `serde_json::Value` hand-drilling with typed structs/enums (`AgentRecord`, `TaskCard`, `TaskStatus`, `HiveMessage`, `FlowNodeStatus`) shared across `md-core` / `md-hive` / `md-server`.
   - Add one `ApiError` (`thiserror` + `impl IntoResponse`) preserving the `{ "ok": false, "error": ... }` envelope and eliminating repetitive error JSON handlers.
3. **Eliminate Mutex Poisoning & Async Thread Stalls:**
   - Replace `std::sync::Mutex` + `.lock().unwrap()` with **`parking_lot::Mutex` / `RwLock`** (non-poisoning) and move stateful coordinators (`AgentSupervisor`, `PtyManager`) toward **`tokio::sync` actors/channels** (`mpsc` commands + `watch` snapshots) so lock-ordering deadlocks become structurally impossible.
   - Ensure blocking `Command::new` / disk I/O / SQLite never run directly on Tokio async worker threads (use `tokio::process::Command` or `spawn_blocking`).
4. **Functional Core, Imperative Shell Across `md-server` & `md-pty`:**
   - Split `main.rs` (`6,025` LOC -> extract `4,665` LOC of tests into `crates/md-server/tests/*.rs`), split `routes_hive.rs` (`4,754` LOC -> thin route handlers + domain logic in `md-hive`), and extract `ProviderAdapter` (`crates/md-providers`) out of `hive_bootstrap.rs`, `routes_catalog.rs`, `routes_usage_memory_kg.rs`, and `submitter.rs`.
   - Move `opencode.db` / `harness.db` SQLite queries out of `md-server` into `md-db` / `md-providers`.

---

## 6. Phased Implementation Plan (Incremental & Non-Breaking)

| Phase | Deliverables | Key Files / Crates | Verification Gate |
|---|---|---|---|
| **Phase 0: Canonical Docs & Refactor Prep** | Create `AGENTS.md` + `docs/architecture/{SYSTEM_MAP,INVARIANTS,RUNBOOK}.md`; define shared error & state enums | `AGENTS.md`, `docs/architecture/*` | Review boundaries before touching runtime code |
| **Phase 1: Dynamic `ProviderAdapter` + Log Hygiene** | Extract scattered `opencode`/`claude`/`codex` logic into `ProviderAdapter` with semver probe; isolate `XDG_DATA_HOME`; add log size cap/rotation | New `crates/md-providers` (or `md-pty/src/providers/`), `hive_bootstrap.rs`, `routes_catalog.rs`, `routes_usage_memory_kg.rs` | Provider version-matrix unit tests + zero direct CLI flag checks outside adapter |
| **Phase 2: Single-Owner Supervisor, Watchdog & Telemetry** | Move queue/wake/compact ownership from `index--nBMM_aP.js` into Rust; add `AgentFSM` + instant dead/stuck/quota Policy Engine; emit `FlowTrace` spans + `/api/v1/diagnostics/flow`; auto-clear sticky UI toasts on recovery | `md-hive` (`supervisor.rs`, `fsm.rs`), `md-server` (`routes_hive.rs`, new `routes_diagnostics.rs`) | Simulated hang/crash/quota/MCP-hang integration tests |
| **Phase 3: Deterministic DAG & Structured Worker Runner** | Enforce `dependsOn` + `requiresMcp` preflight in `tasks.json`; replace bash polling in `god` with event wakeups; add structured JSON runner per `ProviderAdapter` (`opencode run --format json`, `claude -p`, `codex exec`, `agy`) keeping PTY for Terminal view | `md-hive/src/manager.rs`, `md-pty` (`Runner` trait), `md-providers` | Sequential DAG E2E test (no parallel race, fail-fast on missing MCP) |
| **Phase 4: Clean Semantic Frontend + "Advance" Tab** | Replace hashed `index--nBMM_aP.js` monolith with clean named JS modules (`app.js`, `ws-client.js`, `office-floor.js`, `agent-chat.js`, `task-board.js`, `terminal-view.js`, `advance-flow.js`, `settings-integrations.js`) and ship the **Advance Tab** | `web/src/` -> `web/assets/*.js`, `web/index.html`, `web/cth-web.js` | Build emits deterministic named JS files; Advance Tab shows live green/yellow/red graph & request trace |

---

## 7. End-to-End Verification Gate (Must Pass Before Declaring Complete)

Unit tests alone (`cargo test`) are **not sufficient** — every phase only clears when its automated harness + live scenario checks pass end-to-end:

1. **Tier 1 — Automated Rust Contract & Chaos Suite (`cargo test` across all crates):**
   - `ProviderAdapter` golden fixture tests for `opencode 1.19.6`, `codex 0.172.0`, `agy 1.5.20`, and `claude` covering flag generation, hook schemas, MCP serialization, quota error parsing, and DB/transcript readers.
   - `AgentSupervisor` fault-injection tests: killed PTY mid-turn, hung hook (`>N`s), hung MCP call, `opencode.log` quota exhaustion + model-switch recovery, `humanQA` pause + answer resume, `dependsOn` + `requiresMcp` DAG blocking, `isolate` non-Git lock, and `god` crash -> `human` alert.
   - Zero-warning build (`cargo clippy --workspace --all-targets`) + log rotation unit test (`>5 MB` caps).
2. **Tier 2 — Live Multi-Provider CLI Integration Smoke (Real Installed Binaries):**
   - Spawn isolated mini-office against each installed CLI (`opencode`, `codex`, `agy`) using disposable runtime dirs (`XDG_DATA_HOME`, `CODEX_HOME`, `--settings` + `--log-file`) and verify:
     - Hook round-trip reaches `/hook/:id` and updates `AgentFSM` (`SessionStart` -> `PreToolUse` -> `PostToolUse` -> `Stop`).
     - Headless structured run (`opencode run --format json`, `codex exec --json --dangerously-bypass-hook-trust`, `agy -p --output-format stream-json`) captures token usage + final output cleanly without interactive hangs.
3. **Tier 3 — Full Office Orchestrator + Browser E2E (`Advance Tab` & Real User Flow):**
   - Start `md-server`, open UI in Chrome/Playwright:
     - Submit a multi-step prompt requiring `MCP preflight -> Temp 1 -> humanQA -> Temp 2`.
     - Verify `QUEUED` stays clean (no leaked `YOU ARE THE ORCHESTRATOR...`, `/compact`, or `Temp objective`), `tasks.json` enforces `dependsOn` and blocks missing MCP immediately (red node in **Advance Tab** with exact reason), answering `humanQA` wakes `god`, and completed work integrates cleanly.
     - Verify simulated hung/dead worker turns the corresponding node **Red**, Supervisor applies recovery policy without burning tokens, and Advance Tab returns **Green** once recovered.
     - Verify zero shared `~/.local/share/opencode/opencode.log` growth when isolated, and confirm clean frontend asset names (`app.js`, `advance-flow.js`, etc.) load with zero console errors.

---

## 8. Progress Log
- **2026-12-01:** Completed baseline stabilization fixes (boot queue, duplicate `Temp objective` wake, Chrome `notranslate`, OpenCode `opencode.log` quota detector ignoring `small=true agent=title`, sequential prompt guidance) — `86/86` unit tests passing (`md-hive`: 22, `md-pty`: 13, `md-server`: 51).
- **2026-12-01:** Audited entire codebase (`41,448` Rust LOC, `12`-file multi-provider coupling across `opencode`/`antigravity`/`codex`/`claude`, `108k+` line shared `opencode.log`, `150k`-line hashed JS bundle, `489` prod `.unwrap()`, `408` `.lock().unwrap()`, `872` `json!()`, `5× now_ms()`) and finalized [ARCHITECTURE_ROADMAP.md](file:///Users/altan/Documents/transition/munder-difflin-rs/ARCHITECTURE_ROADMAP.md). **Implementation not started yet.**
- **2026-12-01:** Gathered and verified exact CLI, hook, MCP, isolation, and streaming protocol documentation from installed binaries (`opencode 1.19.6`, `codex-cli 0.172.0`, `agy 1.5.20`) and official docs (`opencode.ai/docs`, `developers.openai.com/codex`, `antigravity.google/docs`, `code.claude.com/docs`) into [docs/providers/PROVIDER_FACTS.md](file:///Users/altan/Documents/transition/munder-difflin-rs/docs/providers/PROVIDER_FACTS.md). Still in research/documentation phase — **code changes not started yet.**
- **2026-12-01:** Audited live orchestrator (`god`) runtime paths (`routes_hive.rs`, `switch_clear.rs`, `index--nBMM_aP.js`); added Section 3E (**6 verified orchestrator flow gaps**: `humanQA`/DAG enforcement, `/compact` queue split-brain, headless `hire-requests/`, `isolate` worktree/cwd locking, quota/breaker recovery, `god` crash alert) and Section 7 (**3-Tier End-to-End Verification Gate**). **Still waiting for go-ahead before editing application code.**
- **2026-12-01:** Completed Phases 0–4 and Section 5 Rust module refactors (`parking_lot::Mutex`, `ApiError`, `lib.rs` / `main.rs` / `tests/server_integration.rs` split, `hive_poller.rs` extraction, `finish_structured_turn` structured-worker trace & slot cleanup, and removal of silent `"claude"` defaults across providers/server/static fallback). Verified via `cargo test --workspace` (**121/121 passing**: 6 `md-core`, 1 `md-db`, 2 `md-git`, 27 `md-hive`, 4 `md-integrations`, 10 `md-providers`, 13 `md-pty`, 34 `md-server` unit + 24 `server_integration`), `cargo clippy --workspace --all-targets -- -D warnings` (0 warnings), `node --check` across all modular JS files, and headless Chrome CDP E2E tests (`/api/v1/providers`, Advance Tab 8-node graph + Hop trace + `Prune Logs` recovery, `dependsOn` 409 gate, `humanQA` unblock, and zero global `opencode.log` growth).
- **2026-12-02:** Added per-engine profiles (`opencode`, `codex`, `antigravity`, `claude`) + hosted remote MCPs (`canva`, `figma`, `atlassian`, `exa`, `cloudflare`, `fireflies`) across all 36 predefined role templates, bundled all 62 role skills inside `resources/role-skills/` for Docker portability (zero host `/Users/` dependencies), added `POST /api/v1/agents/apply-role` + Advance Tab **Predefined Role Profile** controls, updated `Dockerfile` with `node:22` + `@openai/codex@0.172.0`, fixed Advance drawer boolean-child crash + `<select>` chevron spacing, moved remaining production SQLite readers out of `md-server` into `md-db::provider_dbs`, moved `apply_auto_mode_flags`, OpenCode terminal quota wording (`credit_exhausted_in_normalized_text`), and skill directory/subpath discovery (`expand_provider_skill_dirs`, `all_user_skill_dirs`) into `crates/md-providers`, delegated `wake_filing::wake_options_for_provider` to `md_providers::capabilities_for`, delegated `routes_agent_file::normalize_profile_provider` to `ProviderKind::parse`, extracted `provider_bridges.rs`, `worker_lifecycle.rs`, and `hive_spawn_hire.rs`, moved blocking poller ticks, backup, FS/project, memory/KG, usage/history, share inspect, agent-file, diagnostics, and catalog/theme routes onto a shared `error::run_blocking_json` / `spawn_blocking` path, consolidated remaining `now_ms()` calls onto `md_core::time::now_ms()`, added Tier 2 live multi-provider CLI smoke coverage (`tier2_live_provider_cli_isolation_and_mcp_smoke`), verified Tier 3 live UI in Chromium with zero console/page/HTTP errors, and eliminated all non-test `.unwrap()` calls across all crates.
- **2026-12-02 (cont.):** Hardened `routes_catalog::capabilities_installed_inner` (scanning `$CODEX_HOME/config.toml`, `$XDG_CONFIG_HOME/opencode/opencode.json` + v2 `mcp.servers.<name>`, canonical Antigravity `~/.gemini/config/mcp_config.json` + legacy `~/.gemini/antigravity/mcp_config.json` with `(engine, name)` dedup) and completed Waves 1–4 of incremental frontend modularization across [cth-web.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/cth-web.js), [ui-CyUfM8WT.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/ui-CyUfM8WT.js), and [index--nBMM_aP.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/index--nBMM_aP.js) into clean native ES modules under `web/src/`: `provider-capabilities.js` (+ `defaultProvider`/`resolveProvider`), `provider-registry.js` (eliminating silent `"claude"` defaults on empty binaries, `bridgeOf`, `configuredCommandServes`, `modelLabel`, and `providerOf`), `provider-commands.js`, `receiver-routing.js`, `hive-policy.js`, `ws-client.js`, `terminal-policy.js`, `context-trigger.js`, `task-board.js`, `settings-integrations.js`, `pro-screens.js`, and unified `queue-guard.js`, covered by `12/12` tests in `node --test web/tests/modules.test.mjs`, `cargo test --workspace --locked` (`136` passed, `0` failed, `1` ignored), `cargo clippy --workspace --all-targets --locked -- -D warnings` (`0` warnings), Chromium verification across `/` + `/ide.html` (`0` page/network errors), and `Dockerfile` `--locked` release/path contract validation (no local container daemon installed on macOS host).
- **2026-12-02 (Wave 5 & `routes_hive` split):** Extracted [capability-catalog.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/capability-catalog.js) (`203` LOC) and `quiesceIdleLimitMs` in [hive-policy.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/hive-policy.js) (`248` LOC), wired [index--nBMM_aP.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/index--nBMM_aP.js) (`HIRE_PROVIDERS`, `PROVIDERS$1`, and `PERMISSION_FLAGS` updated for `opencode` and dynamic `entry.name`/`entry.id` prompts), and split [routes_hive.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_hive.rs) (`2,111` -> `1,024` LOC) into [routes_hive_hooks.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_hive_hooks.rs) (`483` LOC) and [routes_hive_delivery.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_hive_delivery.rs) (`641` LOC). Verified via `13/13` tests in `node --test web/tests/modules.test.mjs`, `node --check`, `cargo test --workspace --locked` (`136` passed, `0` failed, `1` ignored), `cargo clippy --workspace --all-targets --locked -- -D warnings` (`0` warnings), zero non-test `.unwrap()` calls across crates, and live Chromium smoke across `/` + `/ide.html` (`0` JS/page errors).
- **2026-12-02 (Silent `"claude"` fallback cleanup & `md-server` module splits):** Routed remaining silent `"claude"` runtime fallbacks in [routes_agent_file.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_agent_file.rs) (`apply_role_to_agent_sync`) and [index--nBMM_aP.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/index--nBMM_aP.js) (`skillsOffSupported`, `providerOf`, `restartAgentKeepingWork`, `engineName$1`, `SkillAgentsPicker`, `RunInLive`, `EngineBadge`) through explicit agent/registry defaults (`state.resolve_agent_provider`, `resolveProvider`, `defaultProvider`), and split the six largest remaining `md-server` modules into seven focused submodules: [provider_bridges.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/provider_bridges.rs) (`1,923` -> `969` LOC) -> [provider_bridges_opencode.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/provider_bridges_opencode.rs) (`588` LOC) + [provider_bridges_codex.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/provider_bridges_codex.rs) (`395` LOC); [routes_integrations.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_integrations.rs) (`1,652` -> `904` LOC) -> [routes_share.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_share.rs) (`768` LOC); [routes_backup.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_backup.rs) (`1,795` -> `966` LOC) -> [routes_backup_restore.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_backup_restore.rs) (`847` LOC); [routes_catalog.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_catalog.rs) (`1,766` -> `1,343` LOC) -> [routes_catalog_models.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_catalog_models.rs) (`467` LOC); [lib.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/lib.rs) (`1,639` -> `1,109` LOC) -> [routes_pty.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_pty.rs) (`562` LOC); [routes_fs_git.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_fs_git.rs) (`1,848` -> `880` LOC) -> [routes_projects.rs](file:///Users/altan/Documents/transition/munder-difflin-rs/crates/md-server/src/routes_projects.rs) (`1,025` LOC). Verified via `cargo test --workspace --locked` (`136` passed, `0` failed, `1` ignored), `cargo clippy --workspace --all-targets --locked -- -D warnings` (`0` warnings), `node --check` + `13/13` `node --test`, zero non-test `.unwrap()` calls, and rebuilt live Chromium checks on `/` + `/ide.html` (`0` JS/page errors).
- **2026-12-02 (Stapler Purge & Native Memory-Style Advance Tab):** Completed purging remaining Stapler (`puck`) i18n/hotkey/dictation-ring helpers (`AnyAppLines`, `useMeetingFacts`, `MeetingLines`, `CaptureLines`, `ChordBox`, `meetingHotkeyLine`, `captureHotkeyLine`, `chordLine`) from [index-ChdtDDPz.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/index-ChdtDDPz.js) and [index--nBMM_aP.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/index--nBMM_aP.js) (keeping Talk `VoiceButton` and Groq/vocabulary dictation intact), removed the floating `#md-advance-launcher` drawer from [app.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/app.js), and replaced Stapler's sidebar slot (`PRO_SCREENS` `'advance'` in [pro-screens.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/pro-screens.js) using Stapler's desk-tray `ProIcon` path in [ui-CyUfM8WT.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/ui-CyUfM8WT.js)) with a native `AdvanceScreen` + `AdvanceGraphStage` in [index--nBMM_aP.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/assets/index--nBMM_aP.js) backed by pure layout/canvas/filter helpers in [advance-flow.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/advance-flow.js). Mirrors `MemoryScreen`'s design language (`Bar$1` + `SearchBox` + `Seg$1` `[Pipeline | Traces | Roles & Skills]`, radial-gradient interactive `<canvas>` mapping the 8 `/api/v1/diagnostics/flow` node IDs `server_storage`..`log_hygiene`, resizable `Splitter`, right inspector `<aside>` with `Subsystems`, `Active Trace`, and `Agent Recovery`, and auto-disappearing dark `proToast` feedback). Verified via `14/14` `node --test web/tests/modules.test.mjs`, `cargo test --workspace --locked`, `cargo clippy --workspace --all-targets --locked -- -D warnings`, and headless Chrome verification on `/` (clicking `Advance`, `Traces`, `Roles & Skills`, `Pipeline`) + `/ide.html` with `0` console/page/HTTP errors.
- **2026-12-02 (Final Module Splits, Frontend Standing-Context/Terminal Extraction & Linux Smoke Fix):** Split the remaining Rust production modules >1,000 LOC into focused submodules (`md-pty`: `submitter.rs` -> `screen.rs`; `md-hive`: `manager.rs` -> `manager_messaging.rs`; `md-server`: `hive_poller.rs` -> `hive_poller_maintenance.rs` + `hive_poller_wake.rs`, `hive_spawn_hire.rs` -> `hive_hire.rs`, `routes_catalog.rs` -> `routes_catalog_capabilities.rs`, `hive_bootstrap.rs` -> `hive_commands_md.rs`, `routes_agent_file.rs` -> `routes_agent_file_plan.rs`, `lib.rs` -> `routes_core.rs`, `routes_projects.rs` -> `routes_workspaces.rs`), extracted [standing-context.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/standing-context.js) and resize/OSC52/path helpers in [terminal-policy.js](file:///Users/altan/Documents/transition/munder-difflin-rs/web/src/terminal-policy.js), updated [SYSTEM_MAP.md](file:///Users/altan/Documents/transition/munder-difflin-rs/docs/architecture/SYSTEM_MAP.md) to reflect Realtime Michael (`voice.rs`) and new submodules, and fixed the `Incorrect share password` text check in [smoke.sh](file:///Users/altan/Documents/transition/munder-difflin-rs/deployment/smoke.sh) (+ regression test in `server_integration.rs`). Verified `tier2_live_provider_cli_isolation_and_mcp_smoke`, `16/16` `node --test web/tests/modules.test.mjs`, `cargo clippy --workspace --all-targets --locked -- -D warnings`, and `cargo test --workspace --locked`.

## Follow-Up Pass (Module Splits, Share Branding, Tier 3 E2E)
- Completed Rust module size reduction under 1,000 lines across all files in `crates/md-*/src/` via `routes_memory_kg.rs`, `worker_worktree.rs`, `md-pty/src/tail.rs`, `submitter_tests.rs`, `routes_hive_tests.rs`, and `routes_usage_memory_kg_tests.rs`.
- Extracted `web/src/office-agent-policy.js` and `isTerminalReport` (`web/src/terminal-policy.js`) with unit coverage in `web/tests/modules.test.mjs`, leaving standalone Pro view intact without license/cloud gate extraction.
- Fixed `/share/{id}` monogram badge (`MD` -> `AD` in `routes_share.rs`) with integration and live Chrome CDP verification.
- Added and passed `tier3_multi_step_dag_mcp_humanqa_quota_recovery_e2e` (`requiresMcp` fail-fast -> `dependsOn` gate -> `humanQA` block/answer/wake -> isolated OpenCode quota block & `/api/v1/agents/god/recover` -> Advance diagnostics) plus headless Chrome verification of `/`, Advance (`Pipeline`, `Traces`, `Roles & Skills`), `/ide.html`, `/share/{id}`, `/site.webmanifest`, and `/favicon.ico`.
