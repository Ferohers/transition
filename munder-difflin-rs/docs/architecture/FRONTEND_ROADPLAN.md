# Frontend Roadmap

The Office serves the app shell and PixiJS floor from `web/assets`. Feature code can live in named ES modules under `web/src` and be imported by the existing shell. The voice feature uses this approach.

## Current source boundaries

- `web/src/voice-session.js` owns voice modes, microphone selection, and connection cleanup. `gemini-live.js` owns the Gemini WebSocket and audio graph. `voice-controls.js` uses the existing Settings and composer primitives. Office tools and the OpenAI SDK are supplied by the shell.
- `web/cth-web.js` uses the shared `/api/v1/startup` snapshot, then routes browser commands and events to Rust. Rust owns queues, scheduling, blockers, and agent lifecycles.
- English ships with the app's internationalization runtime. The other language dictionaries load from `web/assets/locales` on initial selection or a language change. Locale imports resolve within the same asset release as the requesting module.

## Verification

Use the Node version in `web/.node-version`. From `web/`, run `npm ci` and `npm run check` for syntax checks, TypeScript checking of the voice modules, and the Node tests.

For a local Office server, install the Chromium headless shell with `npx playwright install --only-shell chromium`, then run `npm run smoke`. The smoke test defaults to `http://127.0.0.1:3110`. Set `OFFICE_SMOKE_URL` for a different local port. CI and image builds share the web check. The image workflow also renders the Office home in Chromium with voice controls enabled before publishing.

## Next surfaces

Extract one feature at a time, starting with frequently edited Settings sections and composer actions. Keep the existing design tokens and components as each surface moves. Add named imports that can be tested directly, and keep large screens and language assets out of the initial request graph when the home page does not use them.

## Performance roadmap

### Baseline measured on December 10, 2026

The audit used the local debug server and an isolated Office with a small roster. The figures below are local measurements. Record a separate release-build baseline before setting CI thresholds.

| Area | Observed result |
| --- | --- |
| Skill inventory | Median of three direct calls was 535 ms for `GET /api/v1/skills/catalog` and 592 ms for `GET /api/v1/skills/local`. The server used 530 ms and 590 ms of CPU respectively. Both handlers recompute skill revisions. |
| Capabilities, Installed, and Advance | These views requested skill inventory on entry. In the targeted Chrome run, server CPU averaged 30–43% of one core during short loading windows. The Installed scan itself took 81 ms and 10 ms of server CPU in a direct benchmark. |
| Marketplace catalog | `GET /api/v1/catalog/capabilities` returned about 1.6 MB and took a median of 121 ms locally. |
| Startup and Home | Chrome reached usable Home in 2.1–3.2 seconds with roughly 11.2 MB of decoded JavaScript loaded by that point. The idle floor used 7–9% of one Chrome renderer main thread. |
| Background requests | Tasks made 21 API requests during a 16-second idle sample after leaving other views. |
| Terminal | Chrome received 1,000 synthetic lines in five seconds. The renderer main thread averaged 9.8% utilization and the server averaged 3.8% of one core in that window. |

Chrome passed the workflow smoke suite. Playwright WebKit passed on a rerun that reopened Settings through the visible sidebar after reload. Safari desktop automation was unavailable. Production-scale datasets and live provider sessions were outside this baseline.

### Phase 0 · Make the audit repeatable

- Create a local profiling command that seeds an isolated Office and uses the same workspace, viewport, build profile, and browser version for before-and-after runs. Use a small fixture for everyday comparisons and a larger fixture for list, graph, and event-stream tests.
- Record cold and warm startup, decoded and transferred bytes, click-to-feedback time, content-ready time, browser main-thread time, server CPU time, memory, and requests by endpoint. Report median and p95 from at least 20 samples for short endpoint or interaction benchmarks. Sample idle views for at least 30 seconds so periodic polling is captured.
- Run the existing Chrome and WebKit smoke suites. Open Settings through its sidebar control after reload and verify the saved value against the server response. Record Safari desktop results when that browser can be tested directly.

### Phase 1 · Stop repeated skill inventory work

- Measure discovery and revision hashing separately in [the skill catalog routes](../../crates/md-server/src/routes_catalog_capabilities.rs). Reuse the bundled inventory for the active resource version and coalesce concurrent reads. For local inventory, reuse unchanged revisions and invalidate after install, update, rollback, or uninstall. Cover edits made directly on disk.
- Preserve content-derived revision checks in install and update operations. Verify that a change made outside Office appears on refresh and that a failed write leaves the previous revision readable.
- In [the Office shell](../../web/assets/index--nBMM_aP.js), load inventory when a view needs it and reuse a fresh result across Capabilities, Installed, Diagnostics, and Advance. Check that entering Installed after Capabilities has loaded does not repeat both skill requests within the freshness window. Keep explicit Refresh functional.
- **Proposed exit target:** Each warm skill endpoint has a median response below 100 ms and uses at least 80% less server CPU than its matched baseline. Cover concurrent requests and all inventory mutations with regression checks.

### Phase 2 · Reduce the cost of opening Office

- Inventory the initial asset requests and identify the largest modules required before Home becomes usable. Defer feature-owned code until its entry point opens, using named modules for screens such as Marketplace, Settings, Advance, and the IDE where imports allow it. Separate Marketplace’s data payload from the Home startup path.
- Profile the PixiJS floor while visible, hidden, and after navigation. Check that animations and rendering resume correctly on return. Retain or pause work based on measured cost and whether the view can still be seen.
- **Proposed exit target:** On the same machine and fixture, reduce decoded startup JavaScript by at least 30% and median cold time to usable Home by at least 25%. Measure Home floor CPU separately, including the hidden-tab sample. Verify locale switching, the first visit to deferred screens, and the existing Home smoke workflow.

### Phase 3 · Cut idle traffic and keep live updates reliable

- Attribute recurring PTY, inbox, tasks, project, integrity, and simulation requests to their owners. Share snapshots and in-flight requests across screens where they serve the same data. Use existing server events for invalidation and retain fallback refreshes for reconnects or missing events.
- Scope view-specific work to the visible screen. Verify that terminal data, unread counts, Ask me, task updates, and Advance health recover after a disconnect without duplicate actions. Keep queue and scheduling authority in Rust.
- **Proposed exit target:** Reduce steady-state API requests by at least 50% against a matched 30-second idle baseline for Tasks. Verify all live-update flows before accepting the reduction. Repeat the terminal burst test and check one sustained stream and several concurrent streams.

### Phase 4 · Validate real workloads and browser behavior

- Run the workflow matrix in Chrome and WebKit and spot-check Safari desktop when available. At narrow and wide widths, cover all Capabilities tabs, Settings, the task board, terminal, and graph controls. With delayed and failed requests, verify that controls stay usable, failures are visible, and retries recover.
- With a representative large Office, exercise large task and memory sets, Marketplace filtering, project file operations, scheduled work, and concurrent terminal output. Check that navigation leaves no unused subscriptions, memory settles after repeated switches, and displayed results match backend state after reload.
- Exercise integration authorization, provider sign-in, voice devices, and backup and restore in a dedicated test Office. Record which paths used live dependencies and which used fixtures.
- Compare results with Phase 0 using the same build and fixtures. Promote only stable, repeatable limits into CI and retain the detailed local profile for diagnosis.
