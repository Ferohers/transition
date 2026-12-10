# System Invariants — Rules That Must Never Break

Every invariant below protects against a failure class already observed in this codebase. Breaking any invariant requires an explicit ADR update in `ARCHITECTURE_ROADMAP.md`.

1. **Single Provider Truth (`No Scattered Match Branches`):**
   - CLI flags, hook file generation, hook payload parsing, MCP config schemas, PTY readiness markers, compaction commands, and quota log parsers belong exclusively in the canonical `ProviderAdapter` contract defined from [docs/providers/PROVIDER_FACTS.md](../providers/PROVIDER_FACTS.md).
2. **No Silent `"claude"` Fallback:**
   - Resolving an agent or office provider must never silently default `.unwrap_or("claude")`. Always use `config.godProvider` / agent record / registry default, or return an explicit error/warning.
3. **Single Queue & Compaction Authority:**
   - Rust owns inbox routing, wake eligibility, and context compaction/clear scheduling. Pre-turn maintenance (`/compact`, `/clear`) runs on a control lane and must **never** stack inside the same UI `QUEUED` list behind boot prompts (`YOU ARE THE ORCHESTRATOR...`) or human messages.
   - Inbox handoffs share one durable ownership record per recipient and message ID. A manual claim stays readable with the same receipt until acknowledged. OpenCode claims store the queue ID and target session before submission. Queue controls preserve that ownership until consumption is known. Fallback wakes only notify the recipient to claim mail.
4. **Respect `humanQA` & Sequential Stage Gates (`dependsOn` / `requiresMcp`):**
   - When a card is blocked waiting on `humanQA` or missing a required MCP/integration, downstream dependent work MUST NOT launch. Answering or dismissing `humanQA` updates `tasks.json` and immediately wakes the owning orchestrator/agent.
5. **Per-Office Isolation & Bounded Log Growth:**
   - Providers supporting data/config isolation (`XDG_DATA_HOME` / `OPENCODE_DB`, `CODEX_HOME` / `CODEX_SQLITE_HOME`, `agy --settings` + `--log-file`, `CLAUDE_CONFIG_DIR`) must keep logs and session DBs isolated per office, with rotation/size caps so global logs (`opencode.log`, `hive/log.jsonl`) never grow past 100k lines unchecked.
6. **Fail-Safe Worktree & CWD Concurrency (`isolate`):**
   - When `isolate: true` targets a non-Git workspace directory, concurrent active workers must be serialized or explicitly warned on conflicting `cwd`; for Git repos, downstream dependent tasks wait until unmerged worktree branches integrate or resolve.
7. **Quota & Circuit-Breaker Recovery Is Two-Way:**
   - Hitting provider quota (`Free usage limit reached`) or a token breaker (`BreakerAction::Stop`) must block affected tasks cleanly, notify `god`/`human` with actionable options, and clear its pause latch once the user/orchestrator switches model or retries—never remain a silent permanent dead-end.
8. **`god` Self-Health Is Never Ignored:**
   - Abnormal exit, hang, or quota halt on `god` must pause new downstream temp dispatches and surface a direct alert in the `human` Inbox + Advance Tab.
9. **No Duplicated Core Utilities or `.unwrap()` Sprawl in New Code:**
   - Use `md_core::time::now_ms()`, `md_core::repo_fs::{is_safe_id, atomic_write_string, atomic_write_json, read_json_dir}`, and typed `Result` error propagation (`thiserror` / `IntoResponse`) in all new/refactored modules.
10. **Facts Before Code, Verification Before Done:**
    - Never assume CLI flags or hook formats; verify against [PROVIDER_FACTS.md](../providers/PROVIDER_FACTS.md) and pass all relevant Tier 1–3 checks in [ARCHITECTURE_ROADMAP.md](../../ARCHITECTURE_ROADMAP.md) Section 7.
11. **One Private, Safe Folder Per Agent; Brand Kit Is Pre-Created:**
    - Agents never share a working folder by default. An empty or `@auto` `cwd` (manual add-agent, hire without `cwd`) resolves via `md_hive::workspace::ensure_agent_workspace` to `<harness_home>/hive/projects/<agent>` (the single directory Docker bind-mounts). Shared folders hold shared provider config (`.agents/`, MCP list, hooks) and transcripts, so assignment and any shared-folder warning are logged in the Advance tab (`routes_agent_workspaces::log_workspace_event`).
    - Cleanup is separate and recoverable: `/api/v1/workspaces/managed/cleanup` moves only marker-tagged (`.md-workspace.json`), unused folders to `hive/.trash/projects`; `/purge-trash` is the only permanent delete. User projects, `brandkit`, and anything unmarked are never touched.
    - `hive/projects/brandkit/{logo,colors,fonts,guidelines,assets}` is provisioned by `HiveManager::ensure_hive`. Agent prompts and `COMMANDS.md` use that path. Project discovery excludes it, and operators manage its files through **Settings → Brand Kit**. Starter documents are seeded once so an operator's deletion survives reprovisioning.
12. **Scheduled Work Is Idempotent (`mission_schedule.rs`):**
    - Each run is an occurrence `mission-<id>-<dueAt>`. Interval schedules derive it from persisted `lastFiredAt`. Weekly schedules also use a persisted start time and the selected weekdays, time, and time zone. The occurrence ID is the queue dedupe key and the key of the `scheduled_occurrences` ledger, committed in one SQLite transaction with the queue row (`accept_scheduled_occurrence`). The server records `lastFiredAt` afterwards against the current config. A failed write retries the same occurrence. A restart preserves that identity. A failed dispatch records nothing.
    - Temp-worker missions use a stable spawn-request filename; an existing, `.done`, or `.failed` request counts as accepted.
    - While an earlier occurrence of a mission is still queued for an agent, the next one is recorded as `coalesced` instead of piling up behind a slow or down agent. Compaction occurrences are at-most-once.
13. **Human Blockers Are Readable Without a Tab:** `GET /api/v1/diagnostics/blockers` lists open humanQA questions, held tool approvals, provider sign-in prompts, quota pauses, breaker halts, and down agents, each with what resumes it. `?markSeen=true` is called once on login so the client announces only new blockers. For Muse AI / phone pull access, `GET /api/v1/ask-me/feed` is disabled by default, strictly `GET`-only/read-only, gated by a revocable Bearer token (`Authorization: Bearer <token>`), and returns only minimal `ask_me` cards with zero write surface.
