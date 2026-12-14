# AGENTS.md — Canonical Engineering Contract for Munder Difflin (`rust-transition`)

**STOP AND READ THIS ENTIRE FILE BEFORE EDITING ANY CODE.**

This repository runs **Duman Office / Munder Difflin** with **exactly two supported AI engines**: **OpenCode V2 (`opencode`)** and **Antigravity (`antigravity` / `agy`)**. All legacy providers (`claude`, `codex`, `gemini`, `qwen`, `grok`, `kimi`, `pi`) and their legacy hooks/tests have been **permanently removed** — never reintroduce them.

Past ad-hoc "patch around the symptom" changes accumulated thousands of lines of conflicting state, static poisoning, and regressions. Every human and AI agent modifying this repo MUST follow the system model, boundaries, and verification gates below.

---

## 1. System Architecture at a Glance (How Office, `god`, and Workers Actually Coordinate)

- **Rust (`md-server` + `md-hive`) is the single authority** for queues, wake eligibility, task DAG gating (`dependsOn`, `requiresMcp`, `humanQA`), turn-boundary compaction, circuit breakers, tool approvals, and workspace isolation. Never duplicate orchestration timers, queue retries, or provider logic in frontend JS or static prompt files.
- **Crate boundaries** (see [docs/architecture/SYSTEM_MAP.md](./docs/architecture/SYSTEM_MAP.md)):
  - `md-core` — shared primitives (`AppConfig`, `now_ms`, `is_safe_id`, `atomic_write_*`, `ProviderKind`, `AgentFsmState`, `TaskStatus`). No HTTP, no PTY, no CLI flags.
  - `md-db` — SQLite persistence (`harness.db`, provider DB readers with 2s `busy_timeout`).
  - `md-git` — Git inspection and strict worktree lifecycle.
  - `md-hive` — pure multi-agent domain logic (registry, inbox/outbox, task DAG, supervisor FSM, hooks, circuit breaker, shell/tool `ControlRegistry`, KG ingestion with `safe_resolve`).
  - `md-providers` — **single home** for OpenCode V2 + Antigravity CLI flags, isolation, log hygiene, quota parsing, structured runners, AGY effort probe cache (`antigravity_effort.rs`), and OS-level kernel sandbox (`sandbox.rs`).
  - `md-pty` — cross-platform PTY lifecycle, output tailing, prompt submission, and ESC/C0 sanitization on programmatic PTY inputs (`screen.rs`).
  - `md-integrations` — write-only secrets, REST broker, webhooks, file share, Realtime voice. (**Broker REST integrations != Provider MCP servers.**)
  - `md-server` — thin Axum HTTP/WS shell, hook/bridge wiring, spawn/hire validation, pollers, diagnostics, and worker lifecycle.
  - `web/` — browser UI over `cth-web.js` + modular ES modules (`web/src/*.js`) + Node tests (`web/tests/*.test.mjs`).

### Mandatory Pre-Edit Reading
1. **[docs/architecture/SYSTEM_MAP.md](./docs/architecture/SYSTEM_MAP.md)** — Crate/module ownership and "Do Not Duplicate" boundaries.
2. **[docs/architecture/INVARIANTS.md](./docs/architecture/INVARIANTS.md)** — Hard invariants that must never be violated.
3. **[docs/architecture/RUNBOOK.md](./docs/architecture/RUNBOOK.md)** — Symptom → root component → diagnostic & fix guide.
4. **[docs/providers/PROVIDER_FACTS.md](./docs/providers/PROVIDER_FACTS.md)** — Verified CLI flags, env vars, hook schemas, MCP schemas, and storage paths (**zero guessing**).
5. **[docs/architecture/DESIGN_LANGUAGE.md](./docs/architecture/DESIGN_LANGUAGE.md)** — Warm-paper UI palette, native controls, single-line toast rule.
6. **[ARCHITECTURE_ROADMAP.md](./ARCHITECTURE_ROADMAP.md)** — Overall architectural history and roadmap.

---

## 2. Supported Providers & Verified Engine Contracts

Only **`opencode`** (OpenCode V2) and **`antigravity`** (alias `agy`) are supported.

1. **No Provider Logic Outside `md-providers` / Canonical Bridges:** Never scatter `if provider == ...` branches or hardcoded CLI flags across `routes_*.rs`, `hive_bootstrap.rs`, or frontend JS.
2. **Zero Legacy Fallbacks:** Never fall back to `"claude"`, `"codex"`, or other removed engines (`.unwrap_or("claude")` is strictly forbidden). Resolve from active config/agent metadata or return a typed error.
3. **Never Guess OpenCode V2 Flags or Schema** (verified against `opencode v2.4.3` in `PROVIDER_FACTS.md`):
   - Interactive `opencode` and `opencode serve` do **NOT** accept `-m` / `--model` (only `opencode run` does). Pass `"model"` **and** `"small_model"` via config / `OPENCODE_CONFIG_CONTENT` so OpenCode never silently drops to its free tier.
   - MCP servers live at **`mcp.servers.<name>`** (not flat `mcp.<name>`). Preserve existing `"mcp"` entries when updating `.opencode/opencode.json`.
   - `opencode mcp` supports `list | add | auth | logout` (no `remove` subcommand; deletion edits `mcp.servers.<name>`).
4. **Fail-Loud OpenCode Lifecycle (`StopFailure` vs `Stop`):**
   - `session.execution.failed`, `session.execution.aborted`, `session.error`, and assistant `info.error` MUST map to **`StopFailure`** (never `Stop`), suppress any trailing `session.idle`, block active `doing` tasks with the exact error text, notify `god`/`human`, and release the provider slot.
   - Normal `Stop` MUST preserve `WaitingHuman` status.
5. **Antigravity (`agy`) Workflow & Effort Caching:**
   - Effort probe results are cached across worktrees (`antigravity_effort.rs`, `PROBE_TTL = 600s`, `.agy-effort-cache.json`). Do not bypass this cache or spawn per-worktree probe storms.
   - Antigravity profiles already have native image generation (Nano Banana); do **NOT** attach `agy-image-production` to `antigravity` agent templates. `resources/skills/agy-image-production/scripts/generate-image.py` is for non-AGY workers calling AGY once with a single consolidated prompt, and permits `--output` inside both `hive/projects/` and `worktrees/`.

---

## 3. Single Source of Truth & Anti-Static-Poisoning Rules

Past incidents came from stale static files overriding live runtime config (e.g. browser engine hardcoded to Chromium after operator switched to Firefox, or 51 role-skills + unrelated global MCPs injected into every worker).

1. **Requested-Only Skills & MCPs:**
   - **Never** unconditionally mount all `resources/role-skills/` or merge unrelated global host MCP configs into workers.
   - `mcpDefaults` is `{}` and `BUILTIN_MCP_CATALOG` defaults are `false`. Workers receive ONLY their private skills + explicitly requested scoped skills and explicitly requested MCPs.
   - All bundled skills and templates must reference live runtime paths — never `$AGENT_DIR/.claude/skills/` or deleted providers/MCPs (`playwright`, `chrome-devtools`).
2. **Never Spoof Runtime Capabilities:**
   - Never fabricate capability flags (e.g. `chromiumAvailable: true` when another browser is configured). Report real runtime state.
   - `fleet.json` is the live runtime snapshot and exposes each template's `capabilities` inside `roleTemplates`.
   - Keep `COMMANDS.md` and `PROTOCOL.md` generated from the same canonical source (`hive_commands_md.rs`) so `god` and workers never disagree on paths, statuses, or commands.
3. **Strict Spawn & Hire Validation (`hive_spawn_hire.rs`):**
   - Reject misspelled JSON keys (`requiresMcps`, `expectedArtifact`, `dependOn`, etc.) and directory entries (`assets/logo/`, `.`, `..`) in `expectedArtifacts` at dispatch time rather than failing silently 10 minutes later.

---

## 4. Security, Sandboxing & Prompt-Injection Boundaries (Never Weaken)

Every guard below protects against real failure/escape modes verified in tests:

1. **OS-Level Kernel Sandbox (`md-providers/src/sandbox.rs`, wired in `worker_runner.rs`):**
   - macOS uses `sandbox-exec` (Seatbelt); Linux uses `bwrap` (`bubblewrap`, installed in `Dockerfile`).
   - Configured via `agentSandbox` and `protectedPaths`. Protected paths (`brandkit/`, hive state files, hook/config files, operator `protectedPaths`) are denied LAST in the policy so kernel enforcement blocks `rm -rf`, `find -exec rm`, and `python3 shutil.rmtree` even inside writable workspaces.
2. **Shell & Tool Control Guard (`md-hive/src/control.rs`, `routes_tool_approvals.rs`):**
   - `ControlRegistry::invocation_decision` blocks indirect recursive deletion (`find -exec rm`, `find -delete`, `xargs rm`, `python3 shutil.rmtree`, `node fs.rmSync`, `git clean -fdx`, `rsync --delete`, wrappers/quoting) while allowing read-only searches (`grep`/`rg`).
   - Controllable tool groups are `"shell"`, `"file-edits"`, and `"mcp"`.
3. **Control-File Tamper Guard & External-Dir Scoping (`routes_hive_hooks.rs`, `hive_bootstrap.rs`):**
   - `is_protected_control_file` blocks writes to `.agents/hooks.json`, `.opencode/opencode.json[c]`, `.git/hooks/*`, and `hive-plugin/*` even inside an agent's own workspace.
   - OpenCode `allowed_external_dirs` for non-`god` workers is strictly scoped to `[agent_dir, cwd, brandkit_dir]`.
4. **SSRF, Path Confinement, Untrusted Framing & Terminal Injection:**
   - `routes_browser.rs` blocks SSRF and wraps external page content in `<untrusted_web_content>`.
   - `routes_integrations.rs` wraps inbound webhooks in `<untrusted_webhook_content>`.
   - `blockers.rs` (`validate_webhook_url`) blocks cloud-metadata / link-local SSRF (`169.254.0.0/16`, `metadata.google.internal`, `fe80::`, `0.0.0.0`) while allowing `127.0.0.1` for local receivers.
   - `md-hive/src/kg.rs` confines `kg::ingest` `src_path` with `safe_resolve`.
   - `md-pty/src/screen.rs` strips ESC/C0 controls on programmatic PTY inputs; `routes_pty.rs` strips OSC/CSI terminal queries from WebSocket replay.

---

## 5. Non-Negotiable Engineering Discipline (Preventing 6k-LOC Patch Spirals)

1. **Root Cause Over Workarounds:** Before writing code, identify the **Root Component**, the **Broken Invariant**, and the **Blast Radius** via `SYSTEM_MAP.md`. Prefer deleting conflicting/stale code over adding fallback layers.
2. **Reuse Shared Primitives in `md-core`:** Use `md_core::time::now_ms()`, `md_core::repo_fs::{is_safe_id, atomic_write_string, atomic_write_json, read_json_dir}`, and `md_core::domain::*`. Never duplicate them locally.
3. **Typed Structs, Zero `.unwrap()` Sprawl, Small Files:** Prefer typed `serde` structs and `Result` propagation over untyped `json!()` blobs and `.unwrap()`/`.expect()` in production paths. Keep Rust source files under ~1,000 lines (split focused submodules / `*_tests.rs`).
4. **Regression Test Every Fix:** No bug fix is complete without a targeted test that fails before the fix and passes after.

---

## 6. Git Remotes & Deployment Rules (Dual Push, Azure-Only Builds, Local macOS LaunchAgent)

### Git Remotes — Always Push to Both GitHub (`origin`) & Azure Repos (`azure`) Together
- Every push MUST update **both** `origin` (GitHub) and `azure` (Azure Repos) together so their `main` trees always match:
  1. Push normal history to GitHub: `git push origin main`.
  2. Push the matching tree onto Azure Repos' clean lineage (`azure/main`):
     ```bash
     NEW_AZURE_SHA=$(git commit-tree HEAD^{tree} -p "$(git rev-parse azure/main)" -m "<commit message>")
     git push azure "${NEW_AZURE_SHA}:refs/heads/main"
     ```
     (Always keep braces `${NEW_AZURE_SHA}` in zsh.)

### CI & Docker Images — Azure Pipelines Only (NEVER GitHub Builds, Local, or VPS Builds)
- **All CI checks and Docker image builds/tags/pushes run EXCLUSIVELY on Azure Pipelines** (`azure-pipelines.yml` and `.azure/duman-office-image.yml` → `altanduman.azurecr.io`).
- **NEVER trigger or re-enable auto-push GitHub Actions builds** (`.github/workflows/ci.yml` and `.github/workflows/remote-ai-image.yml` remain manual-only / unused for builds).
- **NEVER run, suggest, or offer `docker build`, `docker compose build`, `docker buildx`, or local/VPS image creation** — not on macOS and not on any remote VPS (`tr.iz.ci`).
- On any VPS, ONLY pull and run the newest Azure-published image from `altanduman.azurecr.io`, verify health, and keep the previous working image for rollback.

### Local macOS Office (`io.munder-difflin.local-office`, `http://127.0.0.1:3110`)
- The local macOS LaunchAgent (`/Users/altan/Library/LaunchAgents/io.munder-difflin.local-office.plist`) executes a staged release directory under `/Users/altan/Library/Application Support/Munder Difflin Local Server/releases/<release-id>/` containing `md-server`, `web/`, `resources/`, and a rollback copy `previous-agent.plist`.
- **Editing source in this repo does NOT update the running local server** until you:
  1. Build `cargo build --release -p md-server`.
  2. Stage `md-server`, `web/`, and `resources/` into a new release directory (preserving `previous-agent.plist`).
  3. Update the plist target path, reload `io.munder-difflin.local-office` via `launchctl`, and verify `curl -sf http://127.0.0.1:3110/health`.

---

## 7. Mandatory Verification Gate

Run from `/Users/altan/Documents/transition/rust-transition` after your final edit and report exact observed results:
```bash
cargo test --workspace -- --test-threads=4
cargo clippy --workspace --all-targets -- -D warnings
cargo build -p md-server
node --test web/tests/*.test.mjs
```
Never report checks as passing unless you ran them after your final edit with zero failures and zero warnings.
