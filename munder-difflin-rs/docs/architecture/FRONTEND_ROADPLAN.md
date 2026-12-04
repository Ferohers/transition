# Frontend Rebuild Roadplan (`web/`)

## Why
The shipped UI currently runs by patching compiled ES bundles directly:
- `web/assets/index--nBMM_aP.js` (~148k lines)
- `web/assets/ui-CyUfM8WT.js` (~7.8k lines)
- `web/assets/index-ChdtDDPz.js` (i18n dictionaries)

Only small policy/transport helpers live as clean source under `web/src/*.js` (~25 modules). Editing compiled bundles works for quick patches, but makes refactors fragile, blocks TypeScript/JSX checks, and splits UI state across `cth-web.js` and the bundle.

This roadplan migrates the frontend to a real source + build pipeline **incrementally**—without freezing features or breaking the running app at any step.

---

## Core Design Principles
1. **Rust stays the single source of truth** for orchestration, queues, schedules, blockers, and agent lifecycles. The frontend is a thin reactive viewer/controller over `/api/v1/*` and `/ws/events`.
2. **Strangler-fig migration (no big-bang rewrite):** Move one surface at a time out of `web/assets/index--nBMM_aP.js` into `web/src/` (or `web-app/src/`), while `md-server` keeps serving `web/` cleanly.
3. **Preserve the design language:** Extract the existing CSS tokens (`--cth-*`) and primitives (`Bar`, `Btn`, `Chip`, `Kv`, `ProToastHost`, `SelectBox`) first so every migrated screen looks 100% native.
4. **No new Electron IPC shims:** New screens call typed `fetch('/api/v1/...')` clients directly instead of adding methods to `window.cth`.

---

## Phase 0 — Transport & Shim Cleanup (Done / In Progress)
- [x] Extract browser notifications (`web/src/notifications.js`), file pickers (`web/src/file-dialog.js`), and folder picker (`web/src/folder-picker.js`) out of `web/cth-web.js`.
- [x] Unify in-app alerts on `proToast` with `dedupeKey` support so `cth-web.js` never renders competing custom DOM banners.
- [ ] Replace remaining `syncGetJson` (`XMLHttpRequest`) boot fetches in `cth-web.js` with a single async `GET /api/v1/startup` bootstrap.

---

## Phase 1 — Add a Real Build Pipeline Beside the Existing Assets
**Goal:** Compile real `.tsx` / `.ts` modules into `web/dist/` (or `web/assets/`) with Vite + React + TypeScript, while keeping the legacy PixiJS floor (`OfficeFloor-*.js`) untouched as a self-contained chunk.

1. Add `web/package.json`, `web/vite.config.ts`, and `web/tsconfig.json` (Vite 6 + React 19 + TypeScript strict mode).
2. Keep `node --test web/tests/*.mjs` working alongside Vitest/TSC.
3. Add a typed API client (`web/src/api/`) covering:
   - `config`, `roster`, `tasks`, `inbox`
   - `diagnostics/flow`, `diagnostics/blockers`, `diagnostics/ask-me-webhook`
   - `workspaces/managed` (`list`, `cleanup`, `purge-trash`)
4. Update `Dockerfile` (via GitHub Actions `Duman Office image` workflow) with a `node_tools` build stage that runs `npm ci && npm run build` and copies `web/dist` into the image.

---

## Phase 2 — Extract Shared UI Primitives & Design Tokens
**Goal:** Stop importing UI components from `web/assets/ui-CyUfM8WT.js`.

1. Extract design tokens (`--cth-cream-*`, `--cth-ink-*`, `--cth-paper-*`, `--cth-status-*`, `--cth-font-*`) into `web/src/styles/tokens.css`.
2. Recreate the small set of shared primitives in `web/src/ui/`:
   - `Bar`, `Btn`, `Chip`, `FilterChip`, `SelectBox`, `SearchBox`, `SectionH`, `Kv`, `ProToastHost` (`proToast` with `dedupeKey`).
3. Verify visual parity against the existing screens before migrating any full page.

---

## Phase 3 — Migrate Active Screens (Highest-Churn First)
Migrate in order of how often we edit them and how self-contained their APIs are:

1. **Advance (`AdvanceScreen`)** — already backed by `web/src/advance-flow.js` + `web/src/diagnostics-store.js` + `/api/v1/diagnostics/*` + `/api/v1/workspaces/managed/*`. Cleanest first screen!
2. **Integrations & Muse AI (`IntegrationsScreen` + `MuseAskMePane`)** — already backed by `web/src/settings-integrations.js` + `/api/v1/diagnostics/ask-me-webhook`.
3. **Home Wall & Chat Dock (`HomeUsageBoard`, floor overlay, add-agent sheet)** — keep the PixiJS canvas component wrapped cleanly, move the React overlay (sticky notes, chat dock, add-agent dialog with `@auto` folders) to `.tsx`.
4. **Inbox & Ask me (`InboxScreen`, `AskMeThread`)** — unify `humanQA`, tool approvals, and blocker cards in one screen.
5. **Tasks & Automations (`TasksScreen`, `AutomationsScreen`)** — backed by `/api/v1/hive/tasks` and the new idempotent mission scheduler.
6. **Agent Room / Terminal (`TeammateScreen`)** — backed by `web/src/terminal-policy.js` and `/ws/pty/*`.

---

## Phase 4 — Retire `index--nBMM_aP.js` and `cth-web.js`
1. Once all screens live in `web/src/`, delete `web/assets/index--nBMM_aP.js`, `web/assets/ui-CyUfM8WT.js`, and the legacy Electron `window.cth` shim in `web/cth-web.js`.
2. Remove the old versioned `/assets-2026*` `ServeDir` aliases from `crates/md-server/src/lib.rs` (keep `web_release.rs` content-addressed snapshots).
3. Enforce CI checks: `tsc --noEmit`, `npm test`, `cargo test --workspace`.

---

## Suggested Next Step
When ready to start Phase 1, scaffold `web/package.json` + `web/vite.config.ts` + `web/src/ui/` and migrate **Advance** first as the vertical slice—it has the smallest blast radius and already has clean Rust endpoints.
