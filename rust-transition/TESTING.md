# Office test map

Run commands from `rust-transition/`. The [engineering contract](AGENTS.md#verification-and-delivery)
defines release and rollout authority. This guide maps each question to the cheapest check that can answer it.

## Which check answers my question?

| When | Check | Evidence |
| --- | --- | --- |
| Editing one behavior | Run its named Rust or Node test. For wider feedback use `./scripts/verify.sh web` or `./scripts/verify.sh rust`. | Web syntax, source types and Node tests, or locked Rust library tests |
| Finishing a change | `./scripts/verify.sh` plus the affected integration or browser scenario | Both fast suites and the boundary that changed |
| Preparing a release batch | `./scripts/verify.sh release` once on the final tree | Includes the fast checks, integration and doc tests, strict Clippy, debug server build and one offline restart with three handoffs |
| Pushing main or opening a PR | [GitHub CI](../.github/workflows/ci.yml) | Web job plus locked Rust checks on Ubuntu and macOS. Linux runs the full browser suite on a fresh source server |
| Publishing a requested image | [Duman Office image](../.github/workflows/remote-ai-image.yml) | Image prerequisites, replacement, provider binaries, Firefox, browser journeys, running image identity and an offline drill before publication |
| Rolling out to `tr.iz.ci` | [Operator guide](deployment/README.md#stage-1--build-and-deploy-privately) | Pull only. Match the release report, platform, revision and image ID. Check that exact image in isolation, then compare live state across the approved restart |
| Developing on macOS | [Local development](AGENTS.md#local-macos-development) | Use disposable homes for write tests. Leave the local LaunchAgent disabled. Check the live Office through the SSH tunnel only. |

Use the inclusive check once. A final release run already contains the default checks.
A passing source run says nothing about a new image ID or a host's current state.
Keep the revision, environment, suite, result, elapsed time, ignored cases and report link
together. Diagnose failures and repeat the failed step plus anything invalidated by the fix.
Keep the last known good release until confirmation succeeds.

## Browser coverage

For local browser checks use `./scripts/verify.sh browser`. It builds the server
and runs the same disposable fixture as Linux CI. The fixture isolates the home
directory and shadows Agy and OpenCode so model and quota reads cannot start
interactive provider login. A temporary home alone still inherits installed CLIs.

For a separately managed server run `npm run smoke` in `web/`. Set `OFFICE_SMOKE_URL` explicitly.
Only a fresh, isolated loopback Office with a disposable home and empty roster may
receive `OFFICE_SMOKE_WORKSPACE`. The fixture writes config, people, tasks and files.
To reproduce the CI browser locally, use the Node version in `web/.node-version`,
run `npx playwright install --only-shell chromium` from `web/` after `npm ci`,
and leave `OFFICE_SMOKE_CHROMIUM` and `OFFICE_SMOKE_ENGINE` unset.

| `OFFICE_SMOKE_SUITE` | Target and scope |
| --- | --- |
| `full` (default) | CI supplies a workspace for all scenarios. Without one the write scenarios are omitted. Covers viewport and catalog layouts, keyboard use, mocked failures, workspace diagnostics and a large scrolling board in addition to the package journeys. |
| `package` | Requires a workspace. Exercises onboarding, localized assets and fallback, navigation, template copies, webhooks, voice loading, backup UI, schedules, memory, IDE writes, PTY streams, dispatch, human answers, temp completion, reconnect, notifications and settings. |
| `live` | Requires an onboarded Office and refuses a workspace. Loads the deployed assets, startup snapshot and terminal lists. Opens Tasks and returns Home. Checks navigation only. The task ledger, provider refreshes, notification acknowledgement and server sockets stay outside the check. |

The GitHub image job checks the latest main push CI result for the exact commit just before
the UI step. Only success selects `package`. An absent, unsuccessful, pending or
unreadable result retains `full`. The run summary identifies the decision. Every
image still runs the packaging and restart checks. Check the source CI result
separately. A full browser fallback cannot establish cross-platform Rust results.

The [startup benchmark](web/tests/startup.bench.mjs) and regression suites
sample readiness and decoded script bytes when the Home voice control first
accepts a trial click. The benchmark uses fresh browser contexts. Regression
timings include the deliberately delayed floor and any roster recovery.
Compare timings within the same fixture. All suites check the first visible
Home frame on return from Tasks. The live check keeps its read-only network
policy and uses the deployed configuration.

For floor changes, build `cargo build --locked -p md-server` and use the
disposable runner. Each invocation starts a fresh Office and shadows both
providers. Run [nameplates](web/tests/floor-nameplates.bench.mjs) with
`python3 scripts/browser_smoke.py --floor nameplates` and again with
`OFFICE_SMOKE_ENGINE=webkit`. This checks mouse, keyboard and touch selection,
hidden buttons during a walk, reduced motion and renderer cleanup.

Run `python3 scripts/browser_smoke.py --floor animations` and repeat with
`OFFICE_SMOKE_ENGINE=webkit` for [social scenes](web/tests/floor-animations.bench.mjs).
The disposable preview checks both floors with eight and 24 residents,
staggered gestures, replies, and interruption by reduced motion. It also
checks for unexpected terminal launches and task or queue writes.

Run `python3 scripts/browser_smoke.py --floor engine` for the
[floor engine checks](web/tests/floor-engine.bench.mjs). These use test-only
probes on the disposable server. They check clock drift, pause and wake,
desk notes and board delivery. On Starhike WebGL they compare partial frames
with full redraws and exercise context loss where supported. Use
`FLOOR_QUIET=1` for one sleeping character and the 15 FPS idle target,
or `FLOOR_CANVAS=1` for Chromium software rendering. Compare the four-second
task time and heap samples only on the same machine under similar load.

Use `FLOOR_DENSITY=1` with the same command for the three preview layouts
at five display scales, then repeat with `OFFICE_SMOKE_ENGINE=webkit`.
Chromium also exercises a density change at a fixed viewport size.
Set `FLOOR_SHOTS` to a separate output directory per engine to save images.

Run `python3 scripts/browser_smoke.py --floor terminals` in Chromium to
measure xterm heap and backing storage after garbage collection. The
[terminal fixture](web/tests/floor-terminals.bench.mjs) writes synthetic
output, switches and detaches views, simulates exit and disposes the pool.
Allow several GiB for the 16-terminal case. Use the terminal replay fixture
separately to check the live PTY transport.

Run `python3 scripts/browser_smoke.py --floor memory` to sample
[Chromium Canvas2D memory](web/tests/floor-memory.bench.mjs) with eight
sleeping residents. The fixture suppresses automatic God startup and fails
if the page attempts a terminal launch. Use `FLOOR_THEME=starhike` for the station. Compare the
same browser build, viewport and intervals on each revision. The default
samples at startup, after five minutes of warm-up and five minutes later.
`FLOOR_INTERVALS=90,90` sets two shorter intervals in seconds.
Use `FLOOR_COUNT_WRITES=1` separately to count tag style mutations. The
observer itself allocates memory.

Network tracking is off by default (`FLOOR_NETWORK_TRACKING=0`). The profiler
disables the Chromium Network domain on Playwright's own sessions. The run
fails if it sees Playwright request events or retained network records.
In this mode `requests` and `paths` count resource completions using a
PerformanceObserver. Set `FLOOR_NETWORK_TRACKING=1` to reproduce the original
profiler with Playwright request counts. Each sample identifies the mode
in `networkTracking`. Use the same mode for revision comparisons. After a
Playwright update, exercise both modes with a short interval to check the
Chromium session adapter.

If the idle or interactive fixture fails to open Home or place eight residents,
look for `Floor readiness` in the job's `measurements.log`. It reports the
failed wait, tag and placement counts, pane visibility, selected same-origin
resource timings and browser errors. Status zero means no HTTP status was
available. Check the loading errors before inferring a connection failure.
The [shared check](web/tests/floor-ready.mjs) reads existing browser records
only on failure, then rethrows the original error. An unavailable page can
leave `state` null.

For four hours including warm-up, take 48 five-minute intervals.

```sh
FLOOR_NETWORK_TRACKING=0 FLOOR_INTERVALS="$(node -p "Array(48).fill(300).join(',')")" \
  python3 scripts/browser_smoke.py --floor memory
```

Compare changes after warm-up in Blink heap size, live Blink bytes, page
count (`normal3`), V8, canvas, malloc and renderer private footprint. The
measurements overlap. Keep Playwright attached for both runs and compare
request counts with network records and resource timings. The browser can
retain network records after its timing buffer fills. A short sample or a
page containing a text node cannot establish a leak.

### Diagnose idle memory growth over 90 minutes

Run the [growth fixture](web/tests/floor-growth.mjs) from `rust-transition`
after building the server. Each invocation lasts 90 minutes. Use a new
output directory for each run, leave `FLOOR_INTERVALS` unset and keep the
machine awake. Use a process supervisor if the terminal may close.

```sh
python3 scripts/browser_smoke.py --floor growth --variant home --output /tmp/office-growth-home
```

All variants use headless Chromium, Canvas2D, a 1200 × 800 Office Home,
eight sleeping residents, no user input, no mutation observer and no
DevTools network tracking. Compare one change at a time on the same build.

| Variant | Question |
|---|---|
| `home` | How much of the renderer footprint is live Blink or JavaScript data after garbage collection? |
| `repeat-speech` | Does changing the words matter? A disposable copy repeats one short line while speech bubbles still appear and disappear. |
| `no-timings` | What does Chrome retain for resource timings? Clear its timeline and set the resource buffer size to zero after the floor loads. Requests and the completion counter continue. |
| `js-sampling` | Where were surviving JavaScript allocations sampled? V8 collects separate estimates for minutes 0–5, 5–60 and 60–90. Sampling changes the workload, so use this run for source locations. |

Each line in `samples.ndjson` records one five-minute checkpoint including
startup. Look for `summary.json` and a successful exit before using a result.
An interrupted run keeps its samples. The fixture rejects missing samples,
renderer changes and clock drift of 15 seconds or more. Avoid joining runs.

Compare the first hour with minutes 60–90. Check the range and median of
private memory alongside the endpoint deltas. Inspect the largest increases
in live Blink types, DOM nodes, listeners, used JS heap, array buffers and
the individual Blink and V8 spaces. Type sizes are in bytes. Fields ending
in `KiB` use 1024 bytes per unit. Overlapping totals cannot be added. Confirm
suspected retention in another run before attributing it to a code path.

### Check interactive and navigation memory leaks

Run the [interactive leak fixture](web/tests/floor-leaks.bench.mjs) through
`browser_smoke.py` so the disposable loopback Office shadows `agy` and
`opencode` (preventing any provider OAuth prompt):

```sh
python3 scripts/browser_smoke.py --floor leaks
```

The fixture tests both WebGL (default Chromium) and Canvas2D (`--disable-gpu
--disable-webgl`) at full frame rate across twelve real interactive workflows:
floor clicks and speech bubbles, the Add Agent sheet and Home chat drawer,
opening an agent and returning Home, live PTY terminal streaming and switching,
Tasks + New Task dialog + Ask-Me modal + Inbox, Settings and all its sections,
every main navigation screen (`Inbox` through `Advance`), 24-resident crowd
and preview scenes on Office and Starhike, `Office ↔ Starhike` theme
switching, WebSocket disconnect/reconnect & tab sleep/wake churn, and
heavy un-cleared terminal scrollback through UI agent archiving/disposal.
The fixture checks the active canvas backend and waits for the terminal
socket to open on the requested resident and close on return to Home.
Each scenario warms up, then samples three times across two equal windows
(`A → B → C`). Each sample follows two garbage collections. Missing required
counters fail the run. Any second-window growth in PixiJS `BindGroup`,
`GCManagedHash` or singleton texture listener and GPU key counts fails.
Other counters, including live textures, DOM nodes, listeners, canvases,
V8 old space and buffer backing storage, must exceed their respective
[per-cycle limits](web/tests/floor-leaks.mjs) in both windows to fail.

For a short-window warning, repeat the same workload on both builds and
compare longer windows with the same limits. Check the raw deltas as well
as the pass status. A pass can include small positive growth. Set
`OFFICE_LEAK_SOAK_SECONDS` to `300` or `3600` to append a mixed-activity soak.

Mixed runs visit Tasks and return Home before each snapshot. Compare logs
with the same `checkpointRoute` and renderer. The extra navigation is outside
the tick count. It can change the number of ticks completed in a timed run.

Set `OFFICE_LEAK_SOAK_LOG` to a fresh file for one JSON record per mixed
checkpoint. The hosted endurance job saves these records in `samples.ndjson`.
Check `rendererPid`, `browserPid` and `gpuPid` within a run before comparing
process footprints. A PID change starts a new series. Missing or ambiguous
process information and unavailable counters appear as `null`.

| Scope | Reading in KiB |
| --- | --- |
| Marked Office renderer | `privKiB` is the tab process's private footprint. Compare `mallocKiB` and `partitionKiB` with their `LiveKiB` counterparts, and `v8KiB` with live old and code space. |
| Renderer graphics | `rendererGpuKiB` and `rendererSharedKiB` track the tab process's GPU and shared memory allocator trees. |
| GPU process | `gpuPrivKiB` is its private footprint. `gpuAllocKiB` is Chrome's GPU allocator total. `gpuAngleKiB` and `gpuSharedImagesKiB` are subtrees. |
| Browser process | `browserPrivKiB` is private memory of the main browser process. |

Compare `rendererTransferKiB` and `gpuTransferKiB` to their respective GPU
totals to see whether transfers account for a change in either process.
These readings overlap. Never add them together or treat the GPU process's
footprint as dedicated video memory. Canvas2D can also use a GPU process.
The extra counters reuse the same trace and do not change pass thresholds.

With `OFFICE_LEAK_FOCUS=archive`, each `Archive progress` line includes JSON
at baseline, every 50 cycles within each window and at each window end.
`stageMs` totals the six stages over the last `blockCycles` measured cycles,
including the fixture's waits. Divide by `blockCycles` for means and skip
the zero-cycle baseline. `snapshotMs` measures sampling separately.
`runnerRssKiB` and `runnerExternalKiB` describe the Node process, while
`privKiB` and `v8OldKiB` describe the browser renderer. Keep API calls in
the fixture's request helper so Playwright releases each response body.

The full suite reports separate timings for [compact Office](web/tests/compact-office.mjs)
fit and zoom, then navigation. It resizes one floor
through five viewports. On both layouts a pointer click enlarges the floor,
the canvas permits panning along the scrollable axes, and Enter restores
the fitted width. The 844 × 390 side rail opens Tasks from Settings. The 390 × 844
bottom bar exercises the agent tabs and Settings, then returns Home at 320 × 568.
Both menus check pointer and keyboard activation, dismissal and focus return.
With a workspace, the narrow controls check continues from that same Home
screen at the original test height. The runner restores the desktop viewport
once after both checks, including on failure.
Without a workspace, an empty floor or one waiting for its first agent shows
the chat toggle alone. The workspace fixture must also show the recipient.
The touch fixture separately exercises phone rotation, the keyboard and graph controls.

The [browser runner](web/tests/office.smoke.mjs) checks Integrations and
Automations during webhook creation. With a workspace it updates a schedule
before leaving Automations, checks Memory on its first visit and opens the
IDE from the Home screen reached through Workbench. Inbox navigation is
checked while answering a task question. Without a workspace, Inbox and
Memory still get navigation checks. Dictation (full only), backup inspection and reset
cancellation (workspace only) share one Settings visit. The reset request
guard stays active until Settings closes.

With a workspace the full suite opens each narrow pane once, checking it at
both 390 and 600 pixels. It resets graph zoom before resizing. On the later Capabilities visit, the restored
Marketplace supplies the layout checks. Installed layout and manager counts
use real skills before the inventory fixture replaces them in the same tab. The retry
check waits for the failed request because HTTP and network errors show the
same alert. Installed and Advance each refresh both skill inventories once.
The Advance visit also checks navigation and skill proposals. An empty server
without an open Office returns `409 office_missing` for proposals.
The Arabic language check uses the Settings pane left open after testing
Antigravity. With a workspace, the next cold start in Turkish verifies the
saved reasoning effort in a fresh browser context.

Both workspace suites complete onboarding during fixture setup and load the
server's startup snapshot unchanged. The orchestrator uses manual wake from
the start. The resident stays eligible through dispatch and switches to manual
wake before its Node terminal closes. This keeps pending test mail from
starting installed providers. The final session checks for leftover terminals.

Both suites use one temporary Memory note for graph updates, list
display and keyword searches across everyone and within one agent. They restore
the original note even on failure. Four terminals run together, each tagging
its lines so the test catches output delivered to the wrong terminal as well
as missing, duplicate or reordered lines.

The full suite checks the New Task dialog on the populated board at desktop
and phone widths. It checks Tab in both directions at each width and splits
the five Escape origins across the two layouts. The board remains open for
live dispatch. The package suite opens Tasks after dispatch.

The orchestrator's queue and provider limit share one visit. Both workspace
suites recover missed mail after a disconnect, then check that a
new message arrives once over the event socket and appears in the sidebar.
The receipt scenario advances the browser clock after queue admission to check
automatic dismissal on success and manual dismissal on failure.

The regression runner reports the suite, browser, locale and failing step.
Use [withRoutes](web/tests/scenario.mjs) for temporary browser responses so
each check removes its own handlers and preserves the page's write guard.
During shutdown, the smoke runner reports the phase and active Node resource
types if a page, the browser or Node takes over ten seconds to exit. The diagnostic
leaves the process exit status intact. Wait for the command to finish before
recording a pass.
For slow shutdowns with a local Chrome override, compare the pinned shell and
use `DEBUG=pw:browser` to see which browser subprocess exits last.

## Live confirmation

1. Compare the expected release and running version. Use the
   [remote snapshot and comparison](deployment/README.md#compare-a-remote-rollout)
   around an approved restart.
2. Check both `/health` and `/ready`. The Docker health check only probes liveness.
   Use the repository's current [read-only command](deployment/README.md#stage-2--verify-the-linux-deployment)
   over SSH. An older host copy may skip readiness or default to writing fixtures.
3. Use the [SSH tunnel](deployment/README.md#stage-1--build-and-deploy-privately)
   to the remote Office on port 13110.

   ```sh
   (cd web && OFFICE_SMOKE_URL=http://127.0.0.1:13110 OFFICE_SMOKE_SUITE=live npm run smoke)
   ```

4. Verify poller progress, expected returns and preserved stops against the snapshot.
   A successful page load alone cannot establish this. Keep live credentials, private
   records and screenshots out of reports.

## Checks to select by risk

- **Coordination and recovery** — Use the orchestration library tests and relevant
  server integration cases. After building, `python3 scripts/coordination_soak.py --cycles 1`
  runs a locked Rust preflight once and then exercises a real process restart. The
  release script uses `--process-only` after the workspace run. The image verifier
  requires three cycles, nine handoffs, one restart, zero duplicates and zero losses.
  The VPS `--check-only` launcher exits. Its SHA argument alone starts a detached
  run capped at 24 hours. Require a successful exit and final totals before
  recording an endurance pass. A timeout or partial run is inconclusive.
- **Terminal and UI** — Select the affected script from `web/tests/`, including
  `terminal-visibility`, `agent-overview`, `sidebar-grouping`, `startup` and `idle`
  benchmarks. Use disposable fixtures. Add WebKit when behavior varies by engine.
  Run [sidebar grouping](web/tests/sidebar-grouping.bench.mjs) in Chromium and
  WebKit with a fresh Office for each. The initial residents sleep so their
  startup prompts cannot delay Settings saves. Only the approved addition
  starts an inert terminal.
- **Managed browser and storage** — Use the isolated Firefox profile, partition,
  browser session and reconnect fixtures with synthetic sites. The image's browser
  fixture writes a proof file. Exercise backup restore, failure and rollback in
  separate homes. The settings dialog test covers only the UI.
- **Providers** — Keep signed-in Agy, native OpenCode, delivery and live CLI exercises
  separate from offline gates. The image prerequisite checks cannot confirm a real
  model response. The ignored skill inventory benchmark measures timing separately.
- **Azure** — [Manual CI](../azure-pipelines.yml) and the [ACR image pipeline](../.azure/duman-office-image.yml)
  share the Ubuntu and macOS Rust matrix. Linux runs the full isolated source browser suite.
  New image builds require both jobs and the web checks. Only then can the image use the
  package UI suite. Manual triggers keep routine pushes off the Azure hosted-minute budget.
- **Workflow changes** — Run `python3 -B scripts/test_ci.py` with Bash and jq installed.
  The offline tests use isolated command doubles and registry fixtures. They also run in
  both hosted web checks and the local release check. The hosted image jobs supply the
  real container, registry access and release artifacts.

## Baseline on December 17, 2026

The audit used the latest 25 [CI runs](https://github.com/Ferohers/transition/actions/runs/50019737071)
and 25 [image runs](https://github.com/Ferohers/transition/actions/runs/50019769103)
through `dabab8fe`, December 14–17 UTC. Elapsed medians use creation to last update
for successful runs, including queue time and retries. Step times use the last attempt.
Jobs overlap, so adding the medians would overstate elapsed time.

| Workflow | Results | Median elapsed | Median steps on success |
| --- | --- | --- | --- |
| CI | 23 passed, 2 failed | 7m 13s | Linux Rust tests 1m 53s, browser including setup 4m 16s. Entire Mac job 1m 24s, web job 14s |
| Image | 20 passed, 3 failed, 2 cancelled | 13m 56s | Build 7m 09s, prerequisites 28s, browser including setup 4m 33s, publication 1m 04s |

The browser step used 61% of successful Linux CI job time. Of 21 matching revisions,
16 passed both workflows. For 13 of those 16, CI had finished before the image UI step.
Measure the updated workflows before claiming a hosted speedup. Compare like suites,
record fallback frequency and count first-attempt failures separately from reruns.

[Both](https://github.com/Ferohers/transition/actions/runs/49806236942)
[CI failures](https://github.com/Ferohers/transition/actions/runs/49808387202)
and [one image failure](https://github.com/Ferohers/transition/actions/runs/49808422107)
hit the same busy agent on dispatch. The other failures involved a
[frontend module URL](https://github.com/Ferohers/transition/actions/runs/49875137002)
and [registry authentication](https://github.com/Ferohers/transition/actions/runs/49901797387).
Classify these separately before changing retries or timeouts.

The source baseline had 446 Rust tests and 119 Node tests. Five Rust checks were opt-in.
The new deployment guard adds one Rust case. The reset regression now requires an
intentional kill of the original terminal generation. A natural 30-second exit used
to satisfy the empty-list assertion. The standalone drill's 22 Rust cases already
run in a complete workspace test.

For a fresh comparison, use `gh run list --workflow ci.yml --limit 25` and
repeat for `remote-ai-image.yml`. Inspect `gh run view <id> --json jobs` for
step timestamps and `gh run view <id> --log-failed` for the first failing assertion.
Match by commit, distinguish builds from promotions and exclude cancelled runs
from successful timing samples.

### First 14 main pushes after the baseline

From `32898cbb` through [`d109cec6`](https://github.com/Ferohers/transition/actions/runs/50119917474),
13 of 14 CI runs passed on their first attempt. There were no reruns. The
[one failure](https://github.com/Ferohers/transition/actions/runs/50046083487)
was the usage indicator check during locale fallback. Using the same timing
method, successful runs had a median elapsed time of 6m 11s. The Linux Rust
test step took a median 2m 06s and browser including setup took 2m 44s
(range 2m 07s to 4m 45s). Multiple test changes landed during this period.
Compare future batches before attributing a timing change to any one edit.

The [single image build](https://github.com/Ferohers/transition/actions/runs/50111197736)
passed in 12m 27s. It selected `package` after successful CI. Its UI step
took 1m 48s. This sample has no `full` fallback and cannot establish an image
timing trend.

### Linux VPS measurements on December 17

The published `dabab8fe` image supplied Node 22.24.0 and the original web tree.
A disposable container on `tr.iz.ci` ran `npm run check` with one CPU, 768 MiB,
no network and the same TypeScript installation for both versions. Medians of
three runs exclude file transfer, dependency installation and container setup.

| Web checks | Passing Node tests | Median elapsed |
| --- | ---: | ---: |
| Published baseline, four source files in the type check | 119 | 9.56 s |
| Expanded source checks including the audio worklet | 116 | 14.37 s |
| Same coverage with `skipDefaultLibCheck` | 116 | 11.55 s |

The final configuration skips checking the compiler's own declarations for
internal errors. It still checks all 45 Office source files and Office declarations.
The additional coverage costs about two seconds on this constrained container.
These timings do not predict hosted runner performance.

The isolated three-cycle drill on the same published binary took 2.86 s including
container startup. Nine handoffs survived one restart (825 ms) with zero losses
and zero duplicates. The live VPS remained on its original container.

## Where to add a regression

| Behavior | Existing coverage | Focused check |
| --- | --- | --- |
| Tab wake, queue requests, server-owned delivery, boot and reset | [Bridge tests](web/tests/bridge.test.mjs) load the shipped module with isolated HTTP and WebSocket transports. | `node --test web/tests/bridge.test.mjs` |
| Rendered controls, manifests, queued edits and cancelling reset | [Office smoke](web/tests/office.smoke.mjs) and [queue interaction](web/tests/server-queue.mjs) exercise the UI in the same browser session. | Use a disposable workspace with the full or package suite. |
| Inbox ordering, unanswered counts, dismissal and refresh races | [Inbox tests](web/tests/inbox-badge.test.mjs) import the same selectors and refresh function as Office. The task journey checks the badge before and after a real answer. | `node --test web/tests/inbox-badge.test.mjs` |
| Agent activity, skill history and PTY reuse | [Agent details](web/tests/agent-details.test.mjs) and [terminal visibility](web/tests/terminal-visibility.test.mjs) cover stale responses, cleanup and cursor resets. | `node --test web/tests/{agent-details,terminal-visibility}.test.mjs` |
| Home usage, Advance health, touch layout and sidebar controls | [Home indicators](web/tests/home-indicators.mjs) and [compact Office](web/tests/compact-office.mjs) reuse the English and fallback boots. | Run the full browser suite on a disposable workspace. |
| Onboarding, Firefox availability and terminal startup | [Startup](web/tests/office-startup.mjs) observes the first floor state and reads the loaded xterm constructors. [Marketplace](web/tests/marketplace.mjs) checks the Firefox action against contradictory legacy status flags. | Run the full browser suite with a disposable workspace. |
| Live confirmation | [Live requests](web/tests/live-smoke.test.mjs) restrict reads to startup, terminal reconciliation and same-origin assets. A login GET with `markSeen=true` changes operator notifications. | `node --test web/tests/live-smoke.test.mjs` |
| Microphone audio | [PCM worklet](web/tests/pcm-worklet.test.mjs) verifies clipping, resampling, transfer and buffering across calls. | `node --test web/tests/pcm-worklet.test.mjs` |
| Browser entry points and request boundaries | [Frontend routes](crates/md-server/tests/server_integration/frontend.rs) cover static files, uncached modules, compatibility routes, origin and host checks. | `cargo test --locked -p md-server --test server_integration frontend::` |
| Role catalog and agent files | [Catalog scenarios](crates/md-server/tests/server_integration/catalog.rs) compare the two role listings, save the imported card before export and replay a stale roster after applying a role. | `cargo test --locked -p md-server --test server_integration catalog::` |
| Tool approvals, skill history and permissions | [Hook scenarios](crates/md-server/tests/server_integration/hooks.rs) exercise authorization, one-time decisions, replay, skill attribution and MCP restrictions. | `cargo test --locked -p md-server --test server_integration hooks::` |
| Workspace isolation and cleanup | [Workspace scenarios](crates/md-server/tests/server_integration/workspaces.rs) protect private state, brand files and unrelated projects during file edits and cleanup. | `cargo test --locked -p md-server --test server_integration workspaces::` |
| Human questions and blockers | [Questions](crates/md-server/tests/server_integration/questions.rs) covers concurrent answers, holds, notification state, sign-in and webhook secrecy with isolated routers. | `cargo test --locked -p md-server --test server_integration questions::` |
| Ask Me feed permissions and replay | [Blocker tests](crates/md-server/src/blockers_tests.rs) verify the full router from token issuance through a single wake and a rejected replay. | `cargo test --locked -p md-server --lib blockers::tests` |
| Memory, search and limits | [Memory routes](crates/md-server/tests/server_integration/memory.rs) verify saved content, batch validation, document identity and legacy and explicit token periods. | `cargo test --locked -p md-server --test server_integration memory::` |
| Integrations, sharing, voice and webhooks | [Integration routes](crates/md-server/tests/server_integration/integrations.rs) check secret removal, link reuse, provider availability and durable webhook history. | `cargo test --locked -p md-server --test server_integration integrations::` |
| Backup, reset, migration and floor recovery | [Backup scenarios](crates/md-server/tests/server_integration/backups.rs) verify refusal without data loss, restore into another home, database reopening, stale writes and intentional terminal shutdown on reset. | `cargo test --locked -p md-server --test server_integration backups::` |
| Projects and file sharing | [Project scenarios](crates/md-server/tests/server_integration/projects.rs) verify assignment checks, archive contents, symlink rejection and workspace boundaries. The full browser suite opens a temporary share in a separate session. | `cargo test --locked -p md-server --test server_integration projects::` |
| Worker lifecycle and hiring | [Worker scenarios](crates/md-server/tests/server_integration/workers.rs) verify capacity, worktree preservation, outbox delivery, both hire formats, request replay, duplicate residents, compact requests and hook evidence. | `cargo test --locked -p md-server --test server_integration workers::` |
| Wake delivery, acknowledgement, hooks and pauses | [Orchestration cases](crates/md-server/tests/server_integration/orchestration.rs) exercise the real HTTP router, terminal and inbox. | `cargo test --locked -p md-server --test server_integration orchestration::` |
| Recovery, dependencies and headless delivery | [Recovery cases](crates/md-server/tests/server_integration/recovery.rs) check quota recovery with dependencies, headless delivery order and explicit retry after an interrupted SQLite claim. | `cargo test --locked -p md-server --test server_integration recovery::` |
| Server queue persistence and events | [Server integration](crates/md-server/tests/server_integration.rs) enqueues before subscribing, recovers the receipt and checks each mutation. | `cargo test --locked -p md-server --test server_integration server_outbound_queue` |
| Roster updates, history and terminal state | The roster scenario checks history before, during and after a real PTY. Separate cases protect explicit removal, appearance changes and archived workers. | `cargo test --locked -p md-server --test server_integration roster` |

Use `TestOffice` for a fresh router per scenario. Its workspace and private state
are separate. Check the populated state before testing cleanup. Keep distinct
failure reports for unrelated contracts even when they share a fixture.
For events published before a route returns, subscribe before the request
and use `emitted` after each action. It drains the subscription and fails on
lost events. For background work, wait for the relevant event or state change
with a deadline.

Web unit tests import the shipped modules directly. Keep rendered behavior in
an existing browser journey. Avoid reading bundle source, extracting functions
with regular expressions or executing bundle fragments in a VM. Retire a duplicate
only after identifying the same failure caught by a retained check on the same boundary.

Run `(cd web && npm run typecheck)` for static checks. The [browser project](web/tsconfig.json)
includes new JavaScript under `web/src/` by default. It uses `noResolve` to keep the
prebuilt bundles and `cth-web.js` outside the compiler input. [Browser types](web/types/office.d.ts)
describe the bridge methods used by source modules. Keep their signatures aligned
with `web/cth-web.js` and exercise runtime behavior in the bridge and browser tests.
The [audio project](web/tsconfig.worklet.json) checks the microphone processor
separately with strict typing and [audio globals](web/types/worklet.d.ts) so DOM
access fails the check.

[Live provider scenarios](crates/md-server/tests/server_integration/live.rs) remain
opt-in. The normal server integration run compiles both and reports them as ignored.
