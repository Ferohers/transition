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

## Phase 1 — Add a Real Build Pipeline Beside the Existing Assets (Scaffolded)
**Goal:** Compile real `.tsx` / `.ts` modules into `web/dist/` with Vite + React + TypeScript, while keeping the legacy PixiJS floor (`OfficeFloor-*.js`) untouched as a self-contained chunk.

- [x] Added `web/package.json`, `web/vite.config.ts`, and `web/tsconfig.json` (Vite 6 + React 19 + TypeScript strict mode).
- [x] Verified `npm run typecheck`, `npm run build` (`dist/md-ui.js` in ~70ms), and `npm test` (35/35 passing).
- [x] Added typed API client (`web/src/api/client.ts`) covering `diagnostics/blockers`, `diagnostics/ask-me-webhook`, and `workspaces/managed`.
- [ ] Update `Dockerfile` (via GitHub Actions `Duman Office image` workflow) when we switch `web/index.html` to consume `web/dist/`.

---

## Phase 2 — Extract Shared UI Primitives & Design Tokens (Done)
**Goal:** Stop importing UI components from `web/assets/ui-CyUfM8WT.js`.

- [x] Extracted design tokens into `web/src/styles/tokens.css`.
- [x] Built shared React/TS UI primitives in `web/src/ui/primitives.tsx` (`Bar`, `Btn`, `Chip`, `FilterChip`, `Kv`, `SearchBox`, `SectionH`, `Seg`, `SelectBox`) and `web/src/ui/ToastHost.tsx` (`ToastHost`, `showToast` with `dedupeKey`).

---

## Phase 3 — Migrate Active Screens (Done)
Migrate in order of how often we edit them and how self-contained their APIs are:

1. [x] **Advance (`web/src/screens/AdvanceScreen.tsx` + `web/src/components/AgentFoldersCleanup.tsx`)** — Pipeline, Traces, Blockers, Inspector, Log Hygiene, Agent Recovery, and Folder Cleanup in strict TypeScript/React.
2. [x] **Muse AI (`web/src/screens/MuseAskMePane.tsx`)** — Outbound-only Ask me webhook pane in strict TypeScript/React.
3. [x] **Home Wall Quota & Add-Agent Sheet (`web/src/components/HomeUsageBoard.tsx`, `web/src/components/AddAgentSheet.tsx`)** — Pinned OC/AG sticky notes + OpenCode/Agy `@auto` private-folder creation sheet in strict TypeScript/React.
4. [x] **Inbox (`web/src/screens/InboxScreen.tsx` + `web/src/screens/AskMeScreen.tsx`)** — Full thread list (`Ask me`, orchestrator, `All routed messages`, per-agent threads) + unified `humanQA` answering/dismissal, tool approvals (`Allow once` / `Reject`), provider sign-in, and agent recovery in strict TypeScript/React.
5. [x] **Tasks & Automations (`web/src/screens/TasksScreen.tsx`, `web/src/screens/AutomationsScreen.tsx`)** — Shared task board + idempotent mission scheduler UI in strict TypeScript/React.
6. [x] **Memory (`web/src/screens/MemoryScreen.tsx`)** — Shared `hive/board.md` and per-agent `memory.md` viewer.
7. [x] **Integrations (`web/src/screens/IntegrationsScreen.tsx`)** — Webhooks & apps hub wrapping `MuseAskMePane` (strictly read-only GET feed + revocable Bearer token + native `MuseIcon`).
8. [x] **Agent Room / Terminal (`web/src/screens/TeammateScreen.tsx`)** — Live PTY screen view, message queue composer, and Recover/Stop controls.
9. [x] **Capabilities & Sign-in (`web/src/screens/CapabilitiesScreen.tsx`)** — OpenCode V2 & Antigravity engine status + guided Google OAuth sign-in flow.
10. [x] **Settings (`web/src/screens/SettingsScreen.tsx`)** — Runtime switches (`Auto Mode`, `Browser Notifications`), workspace & `brandkit` paths, safe folder cleanup, and backup triggers.
11. [x] **App Shell (`web/src/AppShell.tsx`)** — Unified 9-item sidebar (`Home`, `Tasks`, `Inbox`, `Automations`, `Memory`, `Capabilities`, `Integrations`, `Advance`, `Settings`), live `/ws/events` sync (`useOfficeEvents`), team list, modal host, and single-line `ToastHost` tying all screens together.

---

## Phase 4 — Side-by-Side Preview (`/next/`) & Final Cutover (Ready for Verification)
1. [x] Added standalone Vite preview build (`web/next.html`, `web/src/next-entry.tsx`, `web/vite.next.config.ts`) mounted at both `/next` and `/next/` in `crates/md-server/src/lib.rs` so the new React/TS `AppShell` can be tested live against the running office without touching `/`.
2. [x] Embedded the PixiJS floor canvas inside `HomeFloorOverview` (`Team` | `Pixel Floor` toggle via `/?embed=floor`) with 100% sidebar parity across all 9 screens.
3. [ ] Verify all screens visually on `/next/`, then switch `/` (`web/index.html`) to the Vite build, delete `web/assets/index--nBMM_aP.js` + `web/assets/ui-CyUfM8WT.js`, and remove legacy `/assets-2026*` `ServeDir` aliases from `crates/md-server/src/lib.rs`.
4. [x] Enforced CI checks in `.github/workflows/ci.yml`: `npm run typecheck`, `npm run build`, `npm test`, `cargo test --workspace`, and `cargo build -p md-server`.

---

## Suggested Next Step
When ready to start Phase 1, scaffold `web/package.json` + `web/vite.config.ts` + `web/src/ui/` and migrate **Advance** first as the vertical slice—it has the smallest blast radius and already has clean Rust endpoints.
