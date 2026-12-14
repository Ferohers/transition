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
| Skill inventory | Median of three direct calls was 535 ms for `GET /api/v1/skills/catalog` and 592 ms for `GET /api/v1/skills/local`. The server used 530 ms and 590 ms of CPU respectively. Both handlers recomputed skill revisions on each read. |
| Capabilities, Installed, and Advance | These views requested skill inventory on entry. In the targeted Chrome run, server CPU averaged 30–43% of one core during short loading windows. The Installed scan itself took 81 ms and 10 ms of server CPU in a direct benchmark. |
| Marketplace catalog | `GET /api/v1/catalog/capabilities` returned about 1.6 MB and took a median of 121 ms locally. |
| Startup and Home | Chrome reached usable Home in 2.1–3.2 seconds with roughly 11.2 MB of decoded JavaScript loaded by that point. The idle floor used 7–9% of one Chrome renderer main thread. |
| Background requests | Tasks made 21 API requests during a 16-second idle sample after leaving other views. |
| Terminal | Chrome received 1,000 synthetic lines in five seconds. The renderer main thread averaged 9.8% utilization and the server averaged 3.8% of one core in that window. |

Chrome passed the workflow smoke suite. Playwright WebKit passed on a rerun that reopened Settings through the visible sidebar after reload. Safari desktop automation was unavailable. Production-scale datasets and live provider sessions were outside this baseline.

### Phase 0 · Make the audit repeatable

Run the skill inventory benchmark from the repository root:

```sh
cargo test --release -p md-server --lib --locked skill_inventory_benchmark -- --ignored --nocapture --test-threads=1
```

The benchmark creates two temporary inventories with 64 skills and 12 MiB of reference content each. It reports the first read and warm p50 and p95 over 30 reads per inventory. It exercises the same inventory builders as the routes and excludes HTTP transport and JSON encoding.

On the local macOS release build, revision reuse reduced bundled inventory warm p50 from 50.35 ms to 5.03 ms and local inventory from 50.80 ms to 5.44 ms. Bundled and local first reads rose from 52.27 ms and 51.68 ms to 61.20 ms and 61.44 ms while the cache was populated.

- Create a local profiling command that seeds an isolated Office and uses the same workspace, viewport, build profile, and browser version for before-and-after runs. Use a small fixture for everyday comparisons and a larger fixture for list, graph, and event-stream tests.
- Record cold and warm startup, decoded and transferred bytes, click-to-feedback time, content-ready time, browser main-thread time, server CPU time, memory, and requests by endpoint. Report median and p95 from at least 20 samples for short endpoint or interaction benchmarks. Sample idle views for at least 30 seconds so periodic polling is captured.
- Run the existing Chrome and WebKit smoke suites. Open Settings through its sidebar control after reload and verify the saved value against the server response. Record Safari desktop results when that browser can be tested directly.

### Phase 1 · Stop repeated skill inventory work

- Measure discovery and revision hashing separately in [the skill catalog routes](../../crates/md-server/src/routes_catalog_capabilities.rs). Reuse the bundled inventory for the active resource version and coalesce concurrent reads. For local inventory, reuse unchanged revisions and invalidate after install, update, rollback, or uninstall. Cover edits made directly on disk.
- Preserve content-derived revision checks in install and update operations. Verify that a change made outside Office appears on refresh and that a failed write leaves the previous revision readable.
- In [the Office shell](../../web/assets/index--nBMM_aP.js), load inventory when a view needs it and reuse a fresh result across Capabilities, Installed, Diagnostics, and Advance. Check that entering Installed after Capabilities has loaded does not repeat both skill requests within the freshness window. Keep explicit Refresh functional.
- Skill inventory now shares one pending read per endpoint and reuses results for up to 30 seconds in each browser tab. Skill details, the Skills manager, nested confirmations, and role and agent skill pickers use the same inventory. Successful changes invalidate the local list. Explicit Refresh rereads both inventories where the screen displays both.
- **Proposed exit target:** Each warm skill endpoint has a median response below 100 ms and uses at least 80% less server CPU than its matched baseline. Cover concurrent requests and all inventory mutations with regression checks.

### Phase 2 · Reduce the cost of opening Office

Run the startup benchmark from `web/` against the same onboarded, isolated Office fixture for each revision:

```sh
OFFICE_SMOKE_URL=http://127.0.0.1:3110 OFFICE_SMOKE_ENGINE=chromium node tests/startup.bench.mjs
OFFICE_SMOKE_URL=http://127.0.0.1:3110 OFFICE_SMOKE_ENGINE=webkit node tests/startup.bench.mjs
```

The benchmark uses 10 fresh browser contexts per engine at 1440 × 900. It records decoded script bytes and time from navigation until the Home composer control can be clicked. It also lists script URLs that transferred more than once in a sample. The fixture exposes the voice control with voice turned off. Set `OFFICE_STARTUP_SAMPLES` to change the sample count.

| Browser | Decoded JavaScript, baseline → current | Median time to usable Home, baseline → previous → current | p95 time to usable Home, baseline → previous → current |
| --- | --- | --- | --- |
| Chrome | 11.15 MB → 7.79 MB (−30.1%) | 2.08 s → 0.63 s → 0.65 s (−68.6%) | 2.61 s → 0.66 s → 0.69 s |
| WebKit | 10.79 MB → 7.79 MB (−27.8%) | 2.20 s → 0.66 s → 0.68 s (−69.0%) | 2.30 s → 0.69 s → 0.71 s |

- Startup tracing found the orchestrator check completing after the floor had rendered. The shell now opens while the orchestrator starts, after roster reconciliation, board, offices, screen readiness, and reconnect recovery settle. The smoke suite holds a launch request open and uses Home and Tasks during that wait.
- Deferring the Markdown renderer and IDE panel removed 0.64 MB from startup in the previous pass. Both engines rendered Markdown inside a task popup and saved a real IDE edit in the isolated workspace after testing the unsaved changes dialog.
- Capabilities, Integrations, and Settings load on first visit. Capabilities preserves Agent templates navigation while its code loads. Chrome and WebKit exercised the template details, provider selection, cancel, Escape, and a real template copy verified through the API. The floor's preload list also dropped the running Office entry, which WebKit had downloaded a second time. The final benchmark recorded no repeated script downloads in either browser.
- Navigation keeps the current pane visible until Home draws a frame, Capabilities settles its initial view, Integrations reads its connection list and templates, or Settings renders its requested section. Onboarding keeps Workspace visible until the theme covers decode or show an explicit unavailable state. The workbench keeps its preview loading view until the iframe loads. The browser smoke suite delays these assets and checks the handoffs.
- The webhook JSON editor now loads when its field opens. The realtime SDK loads when voice starts. Chrome and WebKit smoke coverage includes a deliberately delayed editor load, preset and custom webhook forms, schema validation, an isolated save checked through the backend, Automations edits and discard, and voice startup with a fixture provider response.
- Inventory the initial asset requests and identify the largest modules required before Home becomes usable. Defer feature-owned code until its entry point opens, using named modules for screens such as Marketplace, Settings, Advance, and the IDE where imports allow it. Separate Marketplace’s data payload from the Home startup path.
- In one Chrome profile with five-second samples, the renderer main thread used 4.8% on Home, 1.5% after a simulated hidden-tab visibility event, 4.5% after resuming, and 0.2% on Tasks. The floor drew again after returning to Home. The existing visibility pause handled the simulated event.
- **Proposed exit target:** On the same machine and fixture, reduce decoded startup JavaScript by at least 30% and median cold time to usable Home by at least 25%. Measure Home floor CPU separately, including the hidden-tab sample. Verify locale switching, the first visit to deferred screens, and the existing Home smoke workflow.

### Phase 3 · Cut idle traffic and keep live updates reliable

Run `node tests/idle.bench.mjs` from `web/` against an isolated, onboarded Office. Use the same `OFFICE_SMOKE_URL` and browser settings as the startup benchmark. The script visits Capabilities, Integrations, Home, and Tasks, lets requests settle for five seconds, then counts browser HTTP API requests on Tasks for 30 seconds.

| Browser | Idle API requests before → after | Reduction |
| --- | ---: | ---: |
| Chrome | 47 → 20 | 57.4% |
| WebKit | 42 → 15 | 64.3% |

In each browser, agent inbox reads fell from seven to zero. The Rust poller already owns inbox wakes. Tasks, projects, integrity issues, and pending simulations each fell from six reads to one. The browser uses the existing task, project, and simulation events with a 30-second fallback. Reconnect also refreshes unread mail, project rows, integrity issues, pending simulations, and Advance health. PTY list counts were unchanged within each browser.

Chrome and WebKit recovered a task and unread mail after missing the original WebSocket events, and refreshed projects and Advance health when the socket reopened. The PTY browser bridge delivered 1,000 lines over five seconds, then three concurrent 300-line streams, with every line received in order. The full browser smoke suites also passed the Ask me, task, webhook, template, Skills manager, IDE, and Antigravity flows.

Browser terminals connect when visible and resume from the last received stream offset. The Office gets compact terminal activity from the server's rendered screen, with agent hooks still providing normal tool and lifecycle events. The PTY list includes an activity snapshot for reconnect and missed events. Agent cards request short previews only while the Agents view is open.

The isolated `tests/terminal-visibility.bench.mjs` workload sent 1,000 lines while Home was visible, 1,000 while the terminal was open, and 1,000 after returning Home. In both engines the two closed-terminal samples went from 32,811 decoded terminal data bytes to zero. The terminal replayed the buffered output on open and showed every newly received line once. The test also verifies working, approval, and idle transitions against the same state used by the floor.

- Attribute recurring PTY, inbox, tasks, project, integrity, and simulation requests to their owners. Share snapshots and in-flight requests across screens where they serve the same data. Use existing server events for invalidation and retain fallback refreshes for reconnects or missing events.
- Scope view-specific work to the visible screen. Verify that terminal data, unread counts, Ask me, task updates, and Advance health recover after a disconnect without duplicate actions. Keep queue and scheduling authority in Rust.
- **Proposed exit target:** Reduce steady-state API requests by at least 50% against a matched 30-second idle baseline for Tasks. Verify all live-update flows before accepting the reduction. Repeat the terminal burst test and check one sustained stream and several concurrent streams.

### Phase 4 · Validate real workloads and browser behavior

Marketplace now revalidates its catalog and reuses the parsed result when the server returns `304 Not Modified`. With 2,346 entries, the second visit transferred no catalog body in Chrome, Playwright WebKit, or native Safari. The release-build median over 30 repeat reads fell from 8.21 ms to 0.26 ms. In 12 fresh server starts per build, the first request still returned the full 1.6 MB and median latency rose from 9.18 ms to 14.86 ms while the server prepared the reusable response.

- Run the workflow matrix in Chrome and WebKit and spot-check Safari desktop when available. At narrow and wide widths, cover all Capabilities tabs, Settings, the task board, terminal, and graph controls. With delayed and failed requests, verify that controls stay usable, failures are visible, and retries recover.
- Include menus, popups, drawers, and dialogs in each workflow. Open their nested tabs and confirmations, test keyboard focus and Escape, cancel and reopen them, and verify scroll, alignment, request counts, and backend state after a confirmed action.
- With a representative large Office, exercise large task and memory sets, Marketplace filtering, project file operations, scheduled work, and concurrent terminal output. Check that navigation leaves no unused subscriptions, memory settles after repeated switches, and displayed results match backend state after reload.
- Exercise integration authorization, provider sign-in, voice devices, and backup and restore in a dedicated test Office. Record which paths used live dependencies and which used fixtures.
- Compare results with Phase 0 using the same build and fixtures. Promote only stable, repeatable limits into CI and retain the detailed local profile for diagnosis.
