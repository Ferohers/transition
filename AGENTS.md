# AGENTS.md — Repository Root Engineering Contract

**STOP AND READ [munder-difflin-rs/AGENTS.md](./munder-difflin-rs/AGENTS.md) BEFORE EDITING ANY FILE.**

Quick non-negotiable summary for agents starting at the repo root:
1. **Only two engines are supported:** **OpenCode V2 (`opencode`)** and **Antigravity (`antigravity`/`agy`)**. All legacy providers (`claude`, `codex`, `gemini`, `qwen`, `grok`, `kimi`, `pi`) are permanently removed — never reintroduce them or fall back to `"claude"`.
2. **Rust (`md-server` + `md-hive`) is the sole orchestrator authority.** Do not duplicate queues, wake/compaction timers, or provider logic in frontend JS or static prompt files.
3. **Zero static poisoning:** Keep skills and MCPs requested-only (`mcpDefaults: {}`), never spoof browser/runtime capabilities, and keep `fleet.json`, `COMMANDS.md`, and `PROTOCOL.md` driven from their single canonical sources.
4. **Never weaken security boundaries:** Preserve the OS-level kernel sandbox (`md-providers/src/sandbox.rs`), indirect-delete shell guard (`md-hive/src/control.rs`), control-file tamper guard (`routes_hive_hooks.rs`), SSRF blocks, KG `safe_resolve`, `<untrusted_*_content>` framing, and PTY ESC/OSC sanitization.
5. **Deployment:**
   - Docker images: **GitHub Actions (`Duman Office image`) ONLY** — never `docker build` locally.
   - Local macOS Office (`127.0.0.1:3110`): runs a staged binary under `/Users/altan/Library/Application Support/Munder Difflin Local Server/releases/`; source edits require building `--release`, staging, reloading `io.munder-difflin.local-office`, and verifying `GET /health`.
6. **Verify after final edit** from `munder-difflin-rs/`:
   - `cargo test --workspace -- --test-threads=4`
   - `cargo clippy --workspace --all-targets -- -D warnings`
   - `cargo build -p md-server`
   - `node --test web/tests/*.test.mjs`
