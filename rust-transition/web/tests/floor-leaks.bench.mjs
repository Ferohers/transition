// Chromium interactive & long-run memory leak suite for Duman Office.
// Run via `python3 scripts/browser_smoke.py --floor leaks` against an isolated
// disposable loopback Office (with provider CLIs shadowed so no browser login
// or real provider process can ever trigger).
import assert from 'node:assert/strict';
import { appendFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';
import { checkScenarioLeaks, diffSnapshot, measureWindows, requestJson } from './floor-leaks.mjs';

function disableNetworkTracking() {
  const require = createRequire(import.meta.url);
  const core = dirname(require.resolve('playwright-core/package.json'));
  const { CRNetworkManager } = require(join(core, 'lib/server/chromium/crNetworkManager.js'));
  const manager = CRNetworkManager.prototype;
  const orig = manager.addSession;
  assert.equal(typeof orig, 'function', 'Check the Playwright Chromium session adapter');
  manager.addSession = async function(session, ...args) {
    await orig.call(this, session, ...args);
    await session.send('Network.disable');
  };
  return () => { manager.addSession = orig; };
}

const base = new URL(process.env.OFFICE_SMOKE_URL);
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
assert.equal(base.hostname, '127.0.0.1');
assert.ok(workspace);

const requestedRenderers = (process.env.OFFICE_LEAK_RENDERERS || 'webgl,canvas2d')
  .split(',').map(s => s.trim()).filter(Boolean);
const cyclesPerWindow = Number(process.env.OFFICE_LEAK_CYCLES || '5');
const soakSeconds = Number(process.env.OFFICE_LEAK_SOAK_SECONDS || '0');
const soakCheckpointSeconds = Number(process.env.OFFICE_LEAK_SOAK_CHECKPOINT_SECONDS || '300');
const soakLogPath = process.env.OFFICE_LEAK_SOAK_LOG || '';
const focus = process.env.OFFICE_LEAK_FOCUS || 'all';
assert.ok(['all', 'archive', 'soak'].includes(focus));
if (focus === 'soak') assert.ok(soakSeconds > 0);
if (focus === 'archive') assert.equal(soakSeconds, 0);
assert.ok(requestedRenderers.length, 'Choose a renderer');
assert.ok(Number.isInteger(cyclesPerWindow) && cyclesPerWindow >= 3);

function launchArgsFor(renderer) {
  if (renderer === 'canvas2d') return ['--disable-gpu', '--disable-webgl'];
  if (renderer === 'webgl') return [];
  throw new Error(`Unknown renderer: ${renderer}`);
}

async function runRendererSuite(rendererName) {
  const browser = await chromium.launch({
    executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
    args: launchArgsFor(rendererName),
  });
  let restoreNetwork;
  const spawnedPtys = new Set();
  let killSpawnedPtys = async () => {};
  try {
    restoreNetwork = disableNetworkTracking();
    const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
    const api = (method, path, data) => requestJson(page.request, new URL('/api/v1/' + path, base), method, data);
    const killPty = id => api('POST', 'pty/kill', { id }).catch(() => {});
    async function clearQueue(path) {
      const queue = await api('GET', path).catch(() => null);
      for (const item of queue?.items ?? []) {
        await api('DELETE', 'queues/' + encodeURIComponent(item.id)).catch(() => {});
      }
    }
    killSpawnedPtys = async () => {
      for (const id of [...spawnedPtys]) {
        await killPty(id);
        spawnedPtys.delete(id);
      }
    };

    const seedAgents = Array.from({ length: 8 }, (_, i) => {
      const id = i ? `agent-${i}` : 'god';
      return {
        id, name: i ? `Agent ${i}` : 'God', isGod: !i, cwd: workspace,
        provider: 'opencode', command: 'opencode', description: id,
        ptyId: 'pty-' + id, status: 'sleeping', sleeping: true, manualWakeOnly: true,
      };
    });
    await api('PATCH', 'config', { harnessHome: workspace, onboardingComplete: true, officeTheme: 'office' });
    await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
    // Clear any leftover queue items from a previous renderer pass in the same server process
    await clearQueue('queues');

    // Seed real tasks and open humanQA questions so Tasks, Inbox, and Ask-Me
    // bell modal render real cards and threads.
    const askedAt = new Date().toISOString();
    await api('POST', 'hive/tasks', {
      id: 'LEAK-1', title: 'Audit dialog teardown', status: 'blocked', assignee: 'agent-1',
      humanQA: [{ q: 'Should we keep the modal mounted?', askedAt, a: null }],
    });
    await api('POST', 'hive/tasks', {
      id: 'LEAK-2', title: 'Verify terminal scrollback', status: 'blocked', assignee: 'agent-2',
      humanQA: [{ q: 'Confirm ANSI buffer limit?', askedAt, a: null }],
    });
    await api('POST', 'hive/tasks', {
      id: 'LEAK-3', title: 'Stress-test 24 resident floor', status: 'in_progress', assignee: 'agent-3',
    });

    await page.addInitScript(() => {
      localStorage.setItem('cth.language', 'en');
      Object.defineProperty(window, 'cth', {
        configurable: true,
        set(apiObj) {
          apiObj.devNoGod = async () => true;
          Object.defineProperty(window, 'cth', { value: apiObj, writable: true, configurable: true });
        },
      });
      // Non-retaining active WebSocket tracker + synthetic tab sleep/wake helper
      const OrigWS = window.WebSocket;
      const active = new Set();
      class TrackedWS extends OrigWS {
        constructor(...args) {
          super(...args);
          active.add(this);
          this.addEventListener('close', () => active.delete(this), { once: true });
        }
      }
      window.WebSocket = TrackedWS;
      let fakeHidden = false;
      const origHidden = Object.getOwnPropertyDescriptor(Document.prototype, 'hidden');
      Object.defineProperty(document, 'hidden', {
        configurable: true,
        get() { return fakeHidden || (origHidden?.get?.call(this) ?? false); },
      });
      window.__wsProbe = {
        openCount: () => [...active].filter(ws => ws.readyState === OrigWS.OPEN).length,
        terminalOpen: id => [...active].some(ws =>
          new URL(ws.url).pathname === '/ws/pty/' + id && ws.readyState === OrigWS.OPEN),
        terminalsClosed: () => ![...active].some(ws => new URL(ws.url).pathname.startsWith('/ws/pty/')),
        dropAll: () => {
          const list = [...active];
          for (const ws of list) { try { ws.close(4000, 'leak-test-drop'); } catch {} }
          return list.length;
        },
        setHidden: (v) => {
          fakeHidden = !!v;
          document.dispatchEvent(new Event('visibilitychange'));
          if (!v) {
            window.dispatchEvent(new Event('pageshow'));
            window.dispatchEvent(new Event('online'));
          }
        },
      };
    });

    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));

    async function waitHomeReady(p) {
      try {
        await p.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 8, undefined, { timeout: 25000 });
      } catch (err) {
        const diag = await p.evaluate(() => ({
          href: location.href,
          tags: document.querySelectorAll('[data-home-tag]').length,
          placed: document.querySelectorAll('[data-home-tag][data-place]').length,
          panes: [...document.querySelectorAll('[data-office-pane]')].map(e => [e.dataset.officePane, getComputedStyle(e).display]),
        })).catch(() => null);
        throw new Error(`waitHomeReady failed: ${JSON.stringify(diag)} errors=${JSON.stringify(pageErrors)}: ${err.message}`);
      }
      await p.waitForTimeout(120);
    }

    await page.goto(focus === 'soak' ? new URL('?floorDemo=1', base).href : base.href, { waitUntil: 'domcontentloaded' });
    await waitHomeReady(page);

    const activeRenderer = await page.locator('[data-floor-edge] canvas').first().evaluate(canvas => {
      if (canvas.getContext('webgl2') || canvas.getContext('webgl')) return 'webgl';
      if (canvas.getContext('2d')) return 'canvas2d';
      return 'unknown';
    });
    console.log(`Leak suite: ${rendererName} (active=${activeRenderer}, cycles=${cyclesPerWindow}/win)`);
    assert.equal(activeRenderer, rendererName);

    const cdp = await page.context().newCDPSession(page);
    const trace = await browser.newBrowserCDPSession();

    async function goScreen(screen) {
      const btn = page.locator(`[data-screen="${screen}"]`).first();
      await btn.waitFor({ timeout: 10000 });
      await btn.click();
      if (screen === 'home') {
        await waitHomeReady(page);
        await page.waitForFunction(() => window.__wsProbe.terminalsClosed(), undefined, { timeout: 5000 });
      } else {
        await page.waitForTimeout(150);
      }
    }

    async function openAgent(id, terminal) {
      const tag = page.locator(`[data-home-tag="${id}"]`);
      await tag.locator('.hit').focus();
      const openBtn = tag.locator('[data-home-tag-open]');
      await openBtn.waitFor({ timeout: 5000 });
      // Streaming residents can move between pointer down and up. Scenario 3
      // exercises the pointer. Use keyboard activation during live output.
      if (terminal) await openBtn.press('Enter');
      else await openBtn.click();
      await page.locator('[data-office-pane="home"]').waitFor({ state: 'hidden', timeout: 5000 });
      if (terminal) {
        await page.waitForFunction(id => window.__wsProbe.terminalOpen(id), terminal, { timeout: 5000 });
      }
      await page.waitForTimeout(120);
    }

    async function visitAskMe() {
      await openAgent('agent-1');
      await page.locator('[data-ask-me-bell]').click({ timeout: 5000 });
      await page.locator('[data-ask-me-all]').click({ timeout: 5000 });
      const modal = page.locator('[data-ask-me-modal]');
      await modal.waitFor({ timeout: 5000 });
      await modal.locator('button:not([data-ask-me-dismiss-all])').click({ timeout: 5000 });
      await modal.waitFor({ state: 'hidden', timeout: 5000 });
    }

    async function spawnLivePty(agentId) {
      const id = `pty-${agentId}`;
      if (spawnedPtys.has(id)) return id;
      const res = await api('POST', 'pty/spawn', {
        id, cwd: workspace, command: '/bin/sh', args: ['-c', 'stty -echo raw 2>/dev/null; exec /bin/cat'], cols: 100, rows: 30,
        hive: { id: agentId, name: agentId },
      });
      assert.ok(res?.ok, 'spawn ' + id);
      spawnedPtys.add(id);
      return id;
    }

    async function writeTerminalBurst(ptyId, seq, lines = 30) {
      let chunk = '';
      for (let l = 0; l < lines; l++) {
        chunk += `\x1b[32m[tick ${seq}.${l}]\x1b[0m verifying xterm scrollback buffer & canvas stability line=${l}\r\n`;
      }
      await api('POST', 'pty/write', { id: ptyId, data: chunk });
    }

    async function snapshot() {
      await cdp.send('HeapProfiler.collectGarbage');
      await page.waitForTimeout(60);
      await cdp.send('HeapProfiler.collectGarbage');
      await page.waitForTimeout(60);

      const heap = await cdp.send('Runtime.getHeapUsage');
      const dom = await cdp.send('Memory.getDOMCounters');

      // Chrome Headless Shell exposes module exports as accessors through CDP.
      // Snapshot the bindings as plain values so the constructor probes work there too.
      const { result: pxMod } = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          const r = performance.getEntriesByType('resource').find(e => e.name.includes('/assets/StationFloor-'));
          return r ? import(r.name).then(m => ({ ...m })) : null;
        })()`,
        awaitPromise: true, objectGroup: 'leak-px',
      });
      const pixi = {};
      if (pxMod.objectId) {
        const { result: props } = await cdp.send('Runtime.getProperties', { objectId: pxMod.objectId, ownProperties: true });
        const wantedRe = /^class _?(BindGroup|GCManagedHash|TextureSource|Texture|Graphics|Text|Sprite)2?\b/;
        for (const p of props) {
          if (!p.value?.objectId || p.value.type !== 'function') continue;
          const desc = p.value.description || '';
          const m = desc.match(wantedRe);
          const match = m?.[1];
          if (!match || pixi[match] !== undefined) continue;
          const { result: proto } = await cdp.send('Runtime.callFunctionOn', {
            objectId: p.value.objectId, functionDeclaration: 'function(){ return this.prototype; }', objectGroup: 'leak-px',
          });
          if (!proto.objectId) continue;
          const { objects } = await cdp.send('Runtime.queryObjects', { prototypeObjectId: proto.objectId, objectGroup: 'leak-px' });
          const { result: cnt } = await cdp.send('Runtime.callFunctionOn', {
            objectId: objects.objectId, functionDeclaration: 'function(){ return this.length; }', returnByValue: true,
          });
          pixi[match] = cnt.value;
        }
        const { result: singletons } = await cdp.send('Runtime.evaluate', {
          expression: `import(performance.getEntriesByType('resource').find(r => r.name.includes('/assets/StationFloor-')).name).then(m => {
            const len = v => Array.isArray(v) ? v.length : (v ? 1 : 0);
            const cnt = t => ({
              u: len(t.source._events?.unload),
              g: Object.keys(t.source._gpuData || {}).length,
              ch: len(t.source._events?.change) + len(t.style?._events?.change),
            });
            return { e: cnt(m.X.EMPTY), w: cnt(m.X.WHITE) };
          })`,
          awaitPromise: true, returnByValue: true,
        });
        pixi.emptyUnload = singletons.value.e.u;
        pixi.emptyGpuKeys = singletons.value.e.g;
        pixi.emptyChange = singletons.value.e.ch;
        pixi.whiteUnload = singletons.value.w.u;
        pixi.whiteGpuKeys = singletons.value.w.g;
        pixi.whiteChange = singletons.value.w.ch;
        await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'leak-px' });
      }

      // Fail at warm-up rather than after hours of unusable samples.
      for (const key of ['BindGroup', 'GCManagedHash', 'TextureSource', 'Texture', 'Graphics', 'Text']) {
        assert.ok(Number.isInteger(pixi[key]), `Missing Pixi counter: ${key}`);
      }

      // Detailed Blink / memory-infra dump
      const events = [];
      const collect = ({ value }) => events.push(...value.filter(e => e.args?.dumps || e.name === 'leak-mark'));
      trace.on('Tracing.dataCollected', collect);
      await trace.send('Tracing.start', { categories: '-*,blink.user_timing,disabled-by-default-memory-infra' });
      await page.evaluate(() => { performance.mark('leak-mark'); performance.clearMarks('leak-mark'); });
      await trace.send('Tracing.requestMemoryDump', { levelOfDetail: 'detailed' });
      const done = new Promise(r => trace.once('Tracing.tracingComplete', r));
      await trace.send('Tracing.end');
      await done;
      trace.off('Tracing.dataCollected', collect);

      const pid = events.find(e => e.name === 'leak-mark')?.pid;
      const renderer = events.find(e => e.pid === pid && e.args.dumps?.allocators?.['blink_gc/main/heap']);
      const totals = events.find(e => e.pid === pid && e.args.dumps?.process_totals)?.args.dumps.process_totals;
      const allocs = renderer.args.dumps.allocators;
      const kib = hex => hex == null ? null : Math.round(parseInt(hex, 16) / 1024);
      const sz = (p, k = 'size') => kib(allocs[p]?.attrs?.[k]?.value);

      let canvases = 0, ctx2d = 0, plainText = 0;
      const blinkTypes = Object.create(null);
      for (const [p, d] of Object.entries(allocs)) {
        const m = p.match(/^blink_gc\/main\/heap\/[^/]+\/pages\/page_\d+\/types\/(.+)$/);
        if (!m) continue;
        const t = m[1].split(' (')[0];
        const c = parseInt(d.attrs?.object_count?.value || '0', 16);
        const b = parseInt(d.attrs?.allocated_objects_size?.value || '0', 16);
        const cur = blinkTypes[t] ??= { c: 0, b: 0 };
        cur.c += c; cur.b += b;
        if (t === 'HTMLCanvasElement') canvases += c;
        else if (t === 'CanvasRenderingContext2D') ctx2d += c;
        else if (t === 'blink::PlainTextNode') plainText += c;
      }

      assert.ok(Object.keys(blinkTypes).length, 'missing Blink object counters');
      return {
        privKiB: kib(totals?.private_footprint_bytes),
        jsKiB: Math.round(heap.usedSize / 1024),
        v8OldKiB: sz('v8/main/heap/old_space', 'allocated_objects_size'),
        v8CodeKiB: sz('v8/main/heap/code_space', 'allocated_objects_size'),
        abKiB: Math.round(heap.backingStorageSize / 1024),
        blinkKiB: sz('blink_gc/main/heap'),
        blinkLvKiB: sz('blink_gc/main/heap', 'allocated_objects_size'),
        canvasKiB: sz('canvas'),
        mallocKiB: sz('malloc'),
        nodes: dom.nodes,
        listeners: dom.jsEventListeners,
        documents: dom.documents,
        canvases, ctx2d, plainText,
        blinkTypes,
        ...pixi,
      };
    }

    function printResult(status, label, a, b, c, failures) {
      const d2 = diffSnapshot(b, c);
      console.log(
        `[${status}] ${label}: ` +
        `v8Old=${a.v8OldKiB}→${b.v8OldKiB}→${c.v8OldKiB} KiB (Δ2=${d2.v8OldKiB >= 0 ? '+' : ''}${d2.v8OldKiB}), ` +
        `code=${a.v8CodeKiB}→${c.v8CodeKiB}, priv=${a.privKiB}→${b.privKiB}→${c.privKiB} KiB, ` +
        `nodes=${a.nodes}→${b.nodes}→${c.nodes}, lst=${a.listeners}→${b.listeners}→${c.listeners}, ` +
        `BG=${a.BindGroup}→${b.BindGroup}→${c.BindGroup}, GC=${a.GCManagedHash}→${b.GCManagedHash}→${c.GCManagedHash}, ` +
        `EMPTYu/c=${a.emptyUnload}/${a.emptyChange}→${c.emptyUnload}/${c.emptyChange}, TexSrc=${a.TextureSource}→${b.TextureSource}→${c.TextureSource}, ` +
        `cv=${a.canvases}→${b.canvases}→${c.canvases}`
      );
      for (const f of failures) console.log(`   ! ${f}`);
      if (failures.some(f => f.includes('blinkLvKiB'))) {
        const diffs = [];
        for (const t of new Set([...Object.keys(b.blinkTypes), ...Object.keys(c.blinkTypes)])) {
          const db = (c.blinkTypes[t]?.b ?? 0) - (b.blinkTypes[t]?.b ?? 0);
          const dc = (c.blinkTypes[t]?.c ?? 0) - (b.blinkTypes[t]?.c ?? 0);
          if (db > 1024) diffs.push({ t, db, dc, tot: c.blinkTypes[t]?.c ?? 0 });
        }
        diffs.sort((x, y) => y.db - x.db);
        for (const x of diffs.slice(0, 6)) {
          console.log(`     Blink W2 Δ: +${x.db} B (+${x.dc}, tot=${x.tot}) ${x.t.slice(0, 85)}`);
        }
      }
    }

    async function archiveCheckpoint(cycles, blockCycles, stageMs) {
      const start = performance.now();
      const point = await snapshot();
      const { v8OldKiB, privKiB, nodes, listeners, canvases } = point;
      const { rss, external } = process.memoryUsage();
      console.log('Archive progress', JSON.stringify({
        renderer: rendererName, cycles, blockCycles, stageMs,
        snapshotMs: Math.round(performance.now() - start),
        runnerRssKiB: Math.round(rss / 1024), runnerExternalKiB: Math.round(external / 1024),
        v8OldKiB, privKiB, nodes, listeners, canvases,
      }));
      return point;
    }

    const allFailures = [];
    async function runScenario(name, warmupCount, count, fn, limits = {}) {
      const report = focus === 'archive';
      const [a, b, c] = await measureWindows(warmupCount, count, fn,
        report ? archiveCheckpoint : snapshot, report ? 50 : count);
      const failures = checkScenarioLeaks(name, count, a, b, c, limits);
      printResult(failures.length ? 'FAIL' : 'PASS', `${name} (${count}×2)`, a, b, c, failures);
      allFailures.push(...failures);
    }

    async function waitStarhikeReady(p) {
      await p.waitForFunction(() =>
        document.querySelectorAll('[data-floor-edge] canvas').length === 2 &&
        document.querySelectorAll('[data-home-tag][data-place]').length === 8, undefined, { timeout: 25000 });
      await p.waitForTimeout(200);
    }

    async function expandAgentRail() {
      const expandRail = page.getByRole('button', { name: 'Expand the rail' });
      if (await expandRail.count()) await expandRail.first().click();
      const localHeading = page.locator('[data-office-heading="local"] button').first();
      if (!(await page.locator('[data-add-agent]').count()) && await localHeading.count()) {
        await localHeading.click();
      }
    }

    // Hosted long runs use independent disposable servers for each workload.
    if (focus !== 'all') await expandAgentRail();
    if (focus === 'all') {
      // 1. Floor clicks + active speech/thought bubble churn
      // Warm up all 8 residents once so lazy per-resident first-touch DOM/canvas
      // setup happens before checkpoint A; W1 and W2 test repeated churn.
      let speechSeq = 0;
      await runScenario('1. Floor clicks & speech bubbles', 8, cyclesPerWindow, async (i) => {
        const id = i % 8 === 0 ? 'god' : `agent-${i % 8}`;
        await page.locator(`[data-home-tag="${id}"] button.hit`).click({ force: true });
        for (let k = 0; k < 4; k++) {
          speechSeq++;
          const speaker = `agent-${(speechSeq % 7) + 1}`;
          const updated = seedAgents.map(a => a.id === speaker
            ? { ...a, sleeping: false, status: 'working', action: `Reviewing step ${speechSeq} in module ${k}` }
            : a);
          await api('PUT', 'roster', { agents: updated, selectedId: 'god', archived: [], restorable: [] });
          await page.waitForTimeout(80);
        }
        await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
        await page.waitForTimeout(80);
      });

      // 2. Add Agent dialog (picker -> template -> full sheet -> cancel) + Home chat drawer toggle
      // Runs right after Scenario 1 while all 8 residents' speech bubbles are already warmed up
      // on Home so any TextureSource/canvas growth here would be a real dialog/drawer leak.
      await expandAgentRail();
      await runScenario('2. Add Agent dialog & Home chat drawer', 2, cyclesPerWindow, async () => {
        const chatToggle = page.locator('[data-home-chat-toggle]');
        await chatToggle.first().click();
        await page.waitForTimeout(50);
        await chatToggle.first().click();
        await page.waitForTimeout(50);
        const addBtn = page.locator('[data-add-agent]').first();
        if (!(await addBtn.isVisible())) {
          await goScreen('agents');
          await page.getByRole('button', { name: /add an agent/i }).first().click();
        } else {
          await addBtn.click();
        }
        const picker = page.locator('[data-agent-file-source]');
        await picker.waitFor({ timeout: 5000 });
        await picker.getByRole('button', { name: /template/i }).click();
        await page.locator('[data-template="graphic-designer"]').getByRole('button').click();
        const card = page.locator('[data-agent-file-card="add"]');
        await card.waitFor({ timeout: 5000 });
        await page.locator('[data-agent-sheet-actions]').getByRole('button', { name: 'Cancel', exact: true }).click();
        await card.waitFor({ state: 'hidden', timeout: 5000 });
        await page.waitForTimeout(60);
      });
      if (!(await page.locator('[data-office-pane="home"]').isVisible())) await goScreen('home');

      // 3. Focus resident on floor -> click plaque to open Agent view -> Back to Home
      // 4 warmup cycles let V8 TurboFan finish initial feedback-vector allocation before checkpoint A.
      await runScenario('3. Agent open <-> Home', 4, cyclesPerWindow, async (i) => {
        await openAgent(`agent-${(i % 2) + 1}`);
        await goScreen('home');
      });

      // 4. Live PTY terminal output + scrollback streaming & agent tab switching
      const pty1 = await spawnLivePty('agent-1');
      const pty2 = await spawnLivePty('agent-2');
      const liveRoster = seedAgents.map(a =>
        (a.id === 'agent-1' || a.id === 'agent-2')
          ? { ...a, sleeping: false, status: 'working', action: 'Streaming terminal output' }
          : a
      );
      await api('PUT', 'roster', { agents: liveRoster, selectedId: 'agent-1', archived: [], restorable: [] });
      await page.waitForTimeout(150);
      let termSeq = 0;
      await runScenario('4. Live PTY terminal stream & switching', 4, cyclesPerWindow, async () => {
        termSeq++;
        await openAgent('agent-1', pty1);
        await writeTerminalBurst(pty1, termSeq, 35);
        await page.waitForTimeout(100);
        // Full terminal reset (RIS: ESC c) clears xterm's scrollback BufferLines so
        // retained history lines do not mask real terminal-switching leaks.
        await api('POST', 'pty/write', { id: pty1, data: '\x1bc' });
        await page.waitForTimeout(80);
        await goScreen('home');
        await openAgent('agent-2', pty2);
        await writeTerminalBurst(pty2, termSeq, 35);
        await page.waitForTimeout(100);
        await api('POST', 'pty/write', { id: pty2, data: '\x1bc' });
        await page.waitForTimeout(80);
        await goScreen('home');
      });
      await killSpawnedPtys();
      await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
      await page.waitForTimeout(150);

      // 5. Tasks board + New task dialog + Ask-Me bell modal + Inbox threads
      await runScenario('5. Tasks, New task, Ask-Me modal & Inbox', 2, cyclesPerWindow, async () => {
        await visitAskMe();
        await goScreen('inbox');
        const rows = page.locator('[data-inbox-list] button:not([data-section-fold])');
        await rows.nth(1).waitFor({ timeout: 5000 });
        for (let r = 0; r < 2; r++) {
          await rows.nth(r).click();
          await page.waitForTimeout(60);
        }
        await goScreen('tasks');
        const newTaskBtn = page.getByRole('button', { name: 'New task', exact: true });
        await newTaskBtn.first().click();
        const dlg = page.locator('[data-new-task-dialog]').first();
        await dlg.waitFor({ timeout: 5000 });
        await page.keyboard.press('Escape');
        await dlg.waitFor({ state: 'hidden', timeout: 5000 });
        await page.waitForTimeout(60);
        await goScreen('home');
      });

      // 6. Settings screens (open Settings, cycle through every section tab, return Home)
      await runScenario('6. Settings screens & sections <-> Home', 3, cyclesPerWindow, async () => {
        await page.locator('[data-sidebar-settings]').click();
        await page.locator('[data-settings-flat]').waitFor({ timeout: 10000 });
        const navBtns = page.locator('[data-settings-flat-edge] nav button, nav[aria-label="Settings" i] button');
        const count = await navBtns.count();
        assert.ok(count, 'expected settings sections');
        for (let j = 0; j < count; j++) {
          await navBtns.nth(j).click();
          await page.waitForTimeout(60);
        }
        await goScreen('home');
      });

      // 7. All main screens: Inbox -> Automations -> Memory (graph canvas) -> Capabilities -> Integrations -> Advance -> Home
      await runScenario('7. All screens (Inbox..Advance) <-> Home', 1, Math.max(4, cyclesPerWindow - 1), async () => {
        for (const s of ['inbox', 'automations', 'memory', 'capabilities', 'integrations', 'advance']) {
          await goScreen(s);
          if (s === 'memory' || s === 'advance') await page.waitForTimeout(120);
        }
        await goScreen('home');
      });

      // 8. 24-resident crowd & preview scenes on Office (?floorDemo=1)
      // Re-seed roster cleanly in case PTY teardown left any agent stopped/exited.
      await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
      await page.waitForTimeout(150);
      await page.goto(new URL('?floorDemo=1', base).href, { waitUntil: 'domcontentloaded' });
      if (await page.locator('[data-screen="home"]').count()) {
        await page.locator('[data-screen="home"]').first().click();
      }
      await waitHomeReady(page);
      await page.locator('.floor-demo .crowd').waitFor({ timeout: 10000 });
      await runScenario('8. 24-resident crowd & scenes (Office)', 2, Math.max(3, Math.floor(cyclesPerWindow * 0.7)), async () => {
        const crowdBtn = page.locator('.floor-demo .crowd');
        await crowdBtn.click();
        await page.locator('.floor-demo .crowd[aria-pressed="true"]').waitFor({ timeout: 5000 });
        await page.waitForTimeout(650);
        const scenes = page.locator('.floor-demo').getByLabel('Preview scene');
        await scenes.selectOption({ label: 'Handoff' });
        await page.waitForTimeout(300);
        await scenes.selectOption({ label: 'Completion' });
        await page.waitForTimeout(450);
        await crowdBtn.click();
        await page.locator('.floor-demo .crowd[aria-pressed="false"]').waitFor({ timeout: 5000 });
        await page.waitForTimeout(350);
      }, { textureSourcePerCycle: 1.0, canvasesPerCycle: 1.0, ctx2dPerCycle: 1.0 });

      // 9. Theme switching: Office <-> Starhike (exercises both OfficeFloor and StationFloor teardowns)
      await runScenario('9. Floor theme switch Office <-> Starhike', 4, Math.max(3, Math.floor(cyclesPerWindow / 2)), async () => {
        await api('PATCH', 'config', { officeTheme: 'starhike' });
        await waitStarhikeReady(page);
        await api('PATCH', 'config', { officeTheme: 'office' });
        await page.waitForFunction(() =>
          document.querySelectorAll('[data-floor-edge] canvas').length === 1 &&
          document.querySelectorAll('[data-home-tag][data-place]').length === 8, undefined, { timeout: 25000 });
        await page.waitForTimeout(200);
      });

      // 10. 24-resident crowd & preview scenes on Starhike (?floorDemo=1)
      await api('PATCH', 'config', { officeTheme: 'starhike' });
      await waitStarhikeReady(page);
      await page.locator('.floor-demo .crowd').waitFor({ timeout: 10000 });
      await runScenario('10. 24-resident crowd & scenes (Starhike)', 6, Math.max(3, Math.floor(cyclesPerWindow * 0.7)), async () => {
        const crowdBtn = page.locator('.floor-demo .crowd');
        await crowdBtn.click();
        await page.locator('.floor-demo .crowd[aria-pressed="true"]').waitFor({ timeout: 5000 });
        await page.waitForTimeout(650);
        const scenes = page.locator('.floor-demo').getByLabel('Preview scene');
        await scenes.selectOption({ label: 'Handoff' });
        await page.waitForTimeout(300);
        await scenes.selectOption({ label: 'Completion' });
        await page.waitForTimeout(450);
        await crowdBtn.click();
        await page.locator('.floor-demo .crowd[aria-pressed="false"]').waitFor({ timeout: 5000 });
        await page.waitForTimeout(350);
      }, { textureSourcePerCycle: 1.0, canvasesPerCycle: 1.0, ctx2dPerCycle: 1.0 });
      // Restore default Office theme before WS/archive/soak tests
      await api('PATCH', 'config', { officeTheme: 'office' });
      await waitHomeReady(page);

      // 11. WebSocket disconnect/reconnect & tab sleep/wake churn (exercises ws-client.js + triggerStateResync)
      const wsPty = await spawnLivePty('agent-1');
      await runScenario('11. WebSocket reconnect & tab wake', 2, cyclesPerWindow, async (idx) => {
        await openAgent('agent-1', wsPty);
        await api('POST', 'pty/write', { id: wsPty, data: `\x1b[36m[ws ${idx}]\x1b[0m before drop\r\n` });
        await page.waitForTimeout(60);
        await page.evaluate(() => window.__wsProbe.dropAll());
        await page.waitForTimeout(60);
        await page.evaluate(() => window.__wsProbe.setHidden(true));
        await page.waitForTimeout(30);
        await page.evaluate(() => window.__wsProbe.setHidden(false));
        await page.waitForFunction(() => window.__wsProbe.openCount() >= 2, undefined, { timeout: 10000 });
        await api('POST', 'pty/write', { id: wsPty, data: `\x1b[32m[ws ${idx}]\x1b[0m after reconnect\r\n\x1bc` });
        await page.waitForTimeout(80);
        await goScreen('home');
        await page.evaluate(() => window.__wsProbe.dropAll());
        await page.waitForTimeout(50);
        await page.evaluate(() => window.__wsProbe.setHidden(false));
        await page.waitForFunction(() => window.__wsProbe.openCount() >= 1, undefined, { timeout: 10000 });
        await page.waitForTimeout(100);
      });
      await killSpawnedPtys();
    }
    if (focus !== 'soak') {
      const archiveCycles = focus === 'archive' ? cyclesPerWindow : Math.max(3, Math.floor(cyclesPerWindow * 0.75));
      // 12. Agent heavy scrollback (no clear) -> UI Archive disposal (exercises disposeTerminal & CoreBrowserService)
      const seedIds = new Set(seedAgents.map(a => a.id));
      await runScenario('12. Agent heavy scrollback -> UI Archive', focus === 'archive' ? 6 : 2, archiveCycles, async (idx, stageMs) => {
        let last = performance.now();
        const mark = stage => {
          const now = performance.now();
          if (stageMs) stageMs[stage] = (stageMs[stage] ?? 0) + Math.round(now - last);
          last = now;
        };
        const addBtn = page.locator('[data-add-agent]').first();
        await addBtn.waitFor({ timeout: 10000 });
        await addBtn.click();
        const picker = page.locator('[data-agent-file-source]');
        await picker.waitFor({ timeout: 5000 });
        await picker.getByRole('button', { name: /template/i }).click();
        await page.locator('[data-template="graphic-designer"]').getByRole('button').click();
        const card = page.locator('[data-agent-file-card="add"]');
        await card.waitFor({ timeout: 5000 });
        await page.waitForTimeout(200);
        await page.locator('[data-agent-sheet-actions] button').last().click();
        await card.waitFor({ state: 'hidden', timeout: 25000 });
        await page.waitForTimeout(150);

        const id = await page.evaluate((known) => {
          const set = new Set(known);
          return [...document.querySelectorAll('[data-agent-nav]')].map(e => e.getAttribute('data-agent-nav')).find(r => r && !set.has(r)) || null;
        }, [...seedIds]);
        assert.ok(id, `newly added agent id found on archive cycle ${idx}`);
        mark('addAgent');

        const rosterNow = await api('GET', 'roster');
        mark('readRoster');
        const ptyId = rosterNow?.agents?.find(a => a.id === id)?.ptyId || `pty-${id}`;
        await killPty(ptyId);
        const sp = await api('POST', 'pty/spawn', {
          id: ptyId, cwd: workspace, command: '/bin/sh',
          args: ['-c', 'stty -echo raw 2>/dev/null; exec /bin/cat'], cols: 100, rows: 30,
          hive: { id, name: id },
        });
        assert.ok(sp?.ok, `spawn ${ptyId}`);
        spawnedPtys.add(ptyId);

        const navRow = page.locator(`[data-agent-nav="${id}"]`).first();
        await navRow.waitFor({ timeout: 10000 });
        await navRow.click();
        await page.locator('[data-office-pane="home"]').waitFor({ state: 'hidden', timeout: 10000 });
        await page.waitForTimeout(100);

        mark('openTerminal');
        // Stream 6,000 real ANSI lines (~22 MiB scrollback) WITHOUT clearing
        for (let off = 0; off < 6000; off += 1000) {
          let buf = '';
          for (let l = 0; l < 1000; l++) {
            buf += `\x1b[35m[arch ${idx}:${off + l}]\x1b[0m verifying disposeTerminal and CoreBrowserService cleanup without clear\r\n`;
          }
          await api('POST', 'pty/write', { id: ptyId, data: buf });
        }
        await page.waitForTimeout(250);

        mark('writeOutput');
        // Archive via real UI sidebar right-click menu -> Archive -> Confirm
        await navRow.click({ button: 'right' });
        const archItem = page.getByRole('menuitem', { name: /archive/i }).first();
        await archItem.waitFor({ timeout: 5000 });
        await archItem.click();
        const confirmDlg = page.locator('[role="dialog"], [role="alertdialog"]').last();
        await confirmDlg.waitFor({ timeout: 5000 });
        await confirmDlg.getByRole('button', { name: /archive/i }).last().click();
        await navRow.waitFor({ state: 'hidden', timeout: 10000 });
        spawnedPtys.delete(ptyId);
        mark('archive');

        // Cancel unconsumed /usr/bin/false bootstrap queue items for the archived test agent
        await clearQueue(`agents/${encodeURIComponent(id)}/queue`);
        await goScreen('home');
        await page.waitForTimeout(150);
        mark('cleanup');
      }, { v8OldKiBPerCycle: 50, blinkLvKiBPerCycle: 70 });
      await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
      await waitHomeReady(page);
    }

    // 13. Optional timed mixed soak across two symmetric windows (A -> B -> C)
    if (soakSeconds > 0) {
      const halfMs = Math.max(10_000, Math.round(soakSeconds * 500));
      const checkpointMs = Math.max(15_000, Math.round(soakCheckpointSeconds * 1000));
      const totalMin = ((halfMs * 2) / 60_000).toFixed(1);
      console.log(`\n--- Sustained mixed soak (${Math.round(halfMs * 2 / 1000)}s / ${totalMin}m = 2×${Math.round(halfMs / 1000)}s full workload, checkpoints every ${Math.round(checkpointMs / 1000)}s) ---`);
      const soakPty = await spawnLivePty('agent-1');
      let iter = 0;
      const tourScreens = ['inbox', 'automations', 'memory', 'capabilities', 'integrations', 'advance'];
      const runSoakStep = async () => {
        iter++;
        const id = iter % 8 === 0 ? 'god' : `agent-${iter % 8}`;
        await page.locator(`[data-home-tag="${id}"] button.hit`).click({ force: true });
        const speaker = `agent-${(iter % 7) + 1}`;
        const updated = seedAgents.map(a => a.id === speaker
          ? { ...a, sleeping: false, status: 'working', action: `Soak tick ${iter} verifying steady memory` }
          : a);
        await api('PUT', 'roster', { agents: updated, selectedId: 'god', archived: [], restorable: [] });
        await page.waitForTimeout(160);

        if (iter % 17 === 0) {
          // Periodic WebSocket drop/reconnect + tab sleep/wake resync
          await openAgent('agent-1', soakPty);
          await page.evaluate(() => window.__wsProbe.dropAll());
          await page.waitForTimeout(50);
          await page.evaluate(() => window.__wsProbe.setHidden(true));
          await page.waitForTimeout(30);
          await page.evaluate(() => window.__wsProbe.setHidden(false));
          await page.waitForFunction(() => window.__wsProbe.openCount() >= 2, undefined, { timeout: 10000 });
          await writeTerminalBurst(soakPty, iter, 15);
          await api('POST', 'pty/write', { id: soakPty, data: '\x1bc' });
          await page.waitForTimeout(60);
          await goScreen('home');
        } else if (iter % 15 === 0) {
          // Periodic Office <-> Starhike theme cycle during soak
          await api('PATCH', 'config', { officeTheme: 'starhike' });
          await waitStarhikeReady(page);
          await api('PATCH', 'config', { officeTheme: 'office' });
          await page.waitForFunction(() =>
            document.querySelectorAll('[data-floor-edge] canvas').length === 1 &&
            document.querySelectorAll('[data-home-tag][data-place]').length === 8, undefined, { timeout: 25000 });
          await page.waitForTimeout(150);
        } else if (iter % 13 === 0) {
          // Periodic Add Agent dialog open -> template -> Cancel
          const addBtn = page.locator('[data-add-agent]').first();
          if (await addBtn.count() && await addBtn.isVisible()) {
            await addBtn.click();
            const picker = page.locator('[data-agent-file-source]');
            await picker.waitFor({ timeout: 5000 });
            if (await picker.isVisible()) {
              await picker.getByRole('button', { name: /template/i }).click();
              await page.locator('[data-template="graphic-designer"]').getByRole('button').click();
              const card = page.locator('[data-agent-file-card="add"]');
              await card.waitFor({ timeout: 5000 });
              await page.locator('[data-agent-sheet-actions]').getByRole('button', { name: 'Cancel', exact: true }).click();
              await card.waitFor({ state: 'hidden', timeout: 5000 });
            }
          }
        } else if (iter % 11 === 0) {
          // Periodic 24-resident crowd burst + preview scene during soak
          const crowdBtn = page.locator('.floor-demo .crowd');
          if (await crowdBtn.count()) {
            await crowdBtn.click();
            await page.waitForTimeout(450);
            const scenes = page.locator('.floor-demo').getByLabel('Preview scene');
            await scenes.selectOption({ label: iter % 22 === 0 ? 'Completion' : 'Handoff' });
            await page.waitForTimeout(200);
            await crowdBtn.click();
            await page.waitForTimeout(250);
          }
        } else if (iter % 9 === 0) {
          // Home chat drawer hide/show toggle
          const chatToggle = page.locator('[data-home-chat-toggle]');
          await chatToggle.first().click();
          await page.waitForTimeout(40);
          await chatToggle.first().click();
          await page.waitForTimeout(40);
        } else if (iter % 7 === 0) {
          // Live terminal output + view switch
          await openAgent('agent-1', soakPty);
          await writeTerminalBurst(soakPty, iter, 25);
          await page.waitForTimeout(80);
          await api('POST', 'pty/write', { id: soakPty, data: '\x1bc' });
          await page.waitForTimeout(60);
          await goScreen('home');
        } else if (iter % 6 === 0) {
          // Settings screen + tabs
          await page.locator('[data-sidebar-settings]').click();
          await page.locator('[data-settings-flat]').waitFor({ timeout: 10000 });
          const navBtns = page.locator('[data-settings-flat-edge] nav button, nav[aria-label="Settings" i] button');
          const total = await navBtns.count();
          assert.ok(total, 'expected settings sections');
          const n = Math.min(3, total);
          for (let j = 0; j < n; j++) {
            await navBtns.nth((iter + j) % total).click();
            await page.waitForTimeout(40);
          }
          await goScreen('home');
        } else if (iter % 5 === 0) {
          // Ask-Me bell modal + full screen rotation (Inbox..Advance)
          await visitAskMe();
          const screen = tourScreens[Math.floor(iter / 5) % tourScreens.length];
          await goScreen(screen);
          if (screen === 'memory' || screen === 'advance') await page.waitForTimeout(80);
          await goScreen('home');
        } else if (iter % 4 === 0) {
          // Tasks + New Task dialog
          await goScreen('tasks');
          const newTaskBtn = page.getByRole('button', { name: 'New task', exact: true });
          await newTaskBtn.first().click();
          const dlg = page.locator('[data-new-task-dialog]').first();
          await dlg.waitFor({ timeout: 5000 });
          await page.keyboard.press('Escape');
          await dlg.waitFor({ state: 'hidden', timeout: 5000 });
          await goScreen('home');
        }
      };

      const logSoakPoint = (label, elapsedMs, ticks, snap) => {
        const mins = (elapsedMs / 60_000).toFixed(1);
        const privMiB = (snap.privKiB / 1024).toFixed(1);
        console.log(
          `[SOAK ${label} | ${mins}m | ticks=${ticks}] ` +
          `priv=${privMiB} MiB (${snap.privKiB} KiB), v8Old=${snap.v8OldKiB} KiB, code=${snap.v8CodeKiB} KiB, ` +
          `blinkLv=${snap.blinkLvKiB} KiB, ab=${snap.abKiB} KiB, malloc=${snap.mallocKiB} KiB, canvas=${snap.canvasKiB} KiB, ` +
          `nodes=${snap.nodes}, lst=${snap.listeners}, cv=${snap.canvases}, ctx2d=${snap.ctx2d}, ` +
          `BG=${snap.BindGroup}, GC=${snap.GCManagedHash}, TexSrc=${snap.TextureSource}, Text=${snap.Text}, Gfx=${snap.Graphics}, ` +
          `EMPTYu/c=${snap.emptyUnload}/${snap.emptyChange}, errs=${pageErrors.length}`
        );
        if (soakLogPath) {
          const { blinkTypes: _bt, ...compact } = snap;
          appendFileSync(soakLogPath, JSON.stringify({
            ts: new Date().toISOString(), renderer: rendererName, label, elapsedSec: Math.round(elapsedMs / 1000),
            ticks, checkpointRoute: 'tasks-home', pageErrors: pageErrors.length, ...compact,
          }) + '\n');
        }
      };

      // A closed picker and a screen change can leave different sets of mounted
      // canvases. Take every sample on the same route without reloading the page.
      let t0;
      async function soakCheckpoint(label) {
        await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
        await goScreen('tasks');
        await page.getByRole('button', { name: 'New task', exact: true }).first().waitFor({ timeout: 5000 });
        await goScreen('home');
        const point = await snapshot();
        t0 ??= Date.now();
        logSoakPoint(label, Date.now() - t0, iter, point);
        return point;
      }

      const runSoakHalf = async (halfLabel) => {
        const start = Date.now();
        let nextCheckpointAt = start + checkpointMs;
        let steps = 0;
        while ((Date.now() - start) < halfMs || steps < 10) {
          await runSoakStep();
          steps++;
          const now = Date.now();
          if (now >= nextCheckpointAt && (start + halfMs - now) > 15_000) {
            await soakCheckpoint(halfLabel);
            nextCheckpointAt = Date.now() + checkpointMs;
          }
        }
        return steps;
      };

      // Warm up one full cycle of every soak path (iter 1..17) before t=0 checkpoint A
      for (let w = 0; w < 17; w++) await runSoakStep();
      const s0 = await soakCheckpoint('A(start)');
      const steps1 = await runSoakHalf('W1');
      const sMid = await soakCheckpoint('B(mid)  ');
      const steps2 = await runSoakHalf('W2');
      const sEnd = await soakCheckpoint('C(end)  ');
      await killSpawnedPtys();

      const cycles = Math.min(steps1, steps2);
      const soakFailures = checkScenarioLeaks('13. Sustained mixed soak', cycles, s0, sMid, sEnd);
      printResult(soakFailures.length ? 'FAIL' : 'PASS', `13. Sustained mixed soak (${steps1}+${steps2} ticks)`, s0, sMid, sEnd, soakFailures);
      allFailures.push(...soakFailures);
    }

    assert.deepEqual(pageErrors, [], `Uncaught page errors: ${pageErrors.join('; ')}`);
    await trace.detach();
    await cdp.detach();
    return allFailures;
  } finally {
    await killSpawnedPtys().catch(() => {});
    restoreNetwork?.();
    await browser.close();
  }
}

const failures = [];
for (const r of requestedRenderers) {
  failures.push(...await runRendererSuite(r));
}
if (failures.length) {
  console.error(`\nLEAK SUITE FAILED (${failures.length} issue(s)):\n` + failures.map(f => '  - ' + f).join('\n'));
  process.exit(1);
}
console.log('\nLEAK SUITE PASSED: zero linear leaks detected across all scenarios.');
