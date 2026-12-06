# AGENTS.md — Canonical Engineering Contract for Munder Difflin (`munder-difflin-rs`)

**STOP AND READ BEFORE EDITING ANY FILE.**

This repository currently supports only two office engines: OpenCode V2 (`opencode`) and Agy (`antigravity`/`agy`). Legacy Codex and Claude adapters remain in source for historical compatibility but must not appear in current runtime choices or deployments. Past ad-hoc patches across independent files caused recurring regressions ("fix 1 thing, break 2 others"). Every human and AI agent modifying this repo MUST follow the shared canonical rules below.

---

## Docker Images — GitHub Actions Only

- **Build, tag, promote, and publish Office Docker images only through the `Duman Office image` GitHub Actions workflow.** Never use `docker build`, `docker compose build`, `docker buildx`, or registry tag/push commands on a workstation or VPS for this project.
- Check GitHub Actions first. If the newest successful release is already published, skip the build and pull the existing image. If an image needs building or promotion, use GitHub Actions.
- On the VPS, pull and run the newest successful published Office image when asked to deploy. `docker compose pull` alone only downloads it. Verify the running container's image and health after deployment. Keep the previous working image on the VPS for rollback.

---

## Mandatory Pre-Edit Reading
1. **[ARCHITECTURE_ROADMAP.md](./ARCHITECTURE_ROADMAP.md)** — Overall system architecture, orchestrator safeguards, Rust quality rules, and current phase status.
2. **[docs/architecture/SYSTEM_MAP.md](./docs/architecture/SYSTEM_MAP.md)** — Exact crate/module ownership and "Do Not Duplicate" boundaries.
3. **[docs/architecture/INVARIANTS.md](./docs/architecture/INVARIANTS.md)** — Hard invariants that must never be violated.
4. **[docs/architecture/RUNBOOK.md](./docs/architecture/RUNBOOK.md)** — Symptom → root component → diagnostic & fix guide.
5. **[docs/providers/PROVIDER_FACTS.md](./docs/providers/PROVIDER_FACTS.md)** — Verified CLI flags, env vars, hook schemas, MCP schemas, and storage paths (**zero guessing** about CLIs).
6. **[docs/architecture/DESIGN_LANGUAGE.md](./docs/architecture/DESIGN_LANGUAGE.md)** — Canonical warm-paper UI palette, native controls (`PaneFrame`, `Switch`, `Btn`, `Chip`), single-line toast rule, and floor overlay proportions.

---

## Non-Negotiable Coding Rules
1. **No Provider Logic Outside the Adapter Layer:** Never add new `if provider == ...` or hardcoded CLI flag / hook / MCP / DB branches in random `routes_*.rs`, `hive_bootstrap.rs`, or frontend JS files. Consolidate provider differences in the canonical provider layer (`md-core::domain` + Phase 1 `ProviderAdapter`).
2. **Never Guess OpenCode V2 Flags or Config Schema:** Agents repeatedly regress onto OpenCode V1 flags/schemas. Before touching OpenCode spawn args, MCP handling, or `opencode.json` writers, verify against `opencode --help` / `docs/providers/PROVIDER_FACTS.md` (`v2.4.3` verified):
   - Interactive `opencode` and `opencode serve` do **NOT** accept `-m` / `--model` (only `opencode run` does). Pass `"model"` **and** `"small_model"` via config / `OPENCODE_CONFIG_CONTENT` so OpenCode does not silently fall back to its built-in free tier.
   - MCP servers use **`mcp.servers.<name>`** (not flat `mcp.<name>`). Without `--global`, `opencode mcp add` writes to agent/project `.opencode/opencode.json` — never overwrite `.opencode/opencode.json` without preserving its existing `"mcp"` block.
   - `opencode mcp` has `list | add | auth | logout` (no `remove` subcommand; deletion edits `mcp.servers.<name>` in `opencode.json`).
3. **Never Silently Fall Back to `"claude"`:** Always resolve provider from active config/agent metadata or fail explicitly with a typed error.
4. **Reuse Shared Primitives in `md-core`:**
   - Time: `md_core::time::now_ms()`
   - Atomic FS & Safe IDs: `md_core::repo_fs::{is_safe_id, atomic_write_string, atomic_write_json, read_json_dir}`
   - Domain enums: `md_core::domain::{ProviderKind, AgentFsmState, TaskStatus, FlowHealthLevel, FlowNodeHealth, FlowTrace}`
   - Do **not** define local copies of `now_ms()`, `is_safe_id()`, or `atomic_write_*()`.
5. **Preserve Single Queue & Orchestrator Authority:** Rust owns queues, turn-boundary compaction/clear control, `humanQA` blocking, and task DAG gates. Never re-implement wake/compaction timers inside frontend JS.
6. **Typed Structs & Error Handling:** Prefer `serde::{Serialize, Deserialize}` structs over giant untyped `serde_json::json!()` blobs and avoid adding `.unwrap()` / `.expect()` in production paths.
7. **Every Bug Fix Requires:** Naming the **Root Component**, the **Broken Invariant**, checking **Blast Radius** via `SYSTEM_MAP.md`, and adding a **Regression Test**.

---

## Baseline Build & Test Commands
Run from `/Users/altan/Documents/transition/munder-difflin-rs`:
```bash
cargo test --workspace
cargo build -p md-server
```
Never report checks as passing unless you ran them after your final edit and observed zero failures.
