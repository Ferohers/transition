// Chromium interactive & long-run memory leak suite for Duman Office.
// Run via `python3 scripts/browser_smoke.py --floor leaks` against an isolated
// disposable loopback Office (with provider CLIs shadowed so no browser login
// or real provider process can ever trigger).
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';
import { checkScenarioLeaks, diffSnapshot } from './floor-leaks.mjs';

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
const cyclesPerWindow = Number(process.env.OFFICE_LEAK_CYCLES || '6');
const soakSeconds = Number(process.env.OFFICE_LEAK_SOAK_SECONDS || '0');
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
  try {
    restoreNetwork = disableNetworkTracking();
    const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
    const api = async (method, path, data) => {
      const r = await page.request.fetch(new URL('/api/v1/' + path, base).href, { method, data });
      assert.ok(r.ok(), `${method} ${path} -> ${r.status()}`);
      return r.json();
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

    await page.addInitScript(() => {
      Object.defineProperty(window, 'cth', {
        configurable: true,
        set(api) {
          api.devNoGod = async () => true;
          Object.defineProperty(window, 'cth', { value: api, writable: true, configurable: true });
        },
      });
    });

    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));

    await page.goto(base.href);
    await waitHomeReady(page);

    const activeRenderer = await page.evaluate(() => {
      const names = performance.getEntriesByType('resource').map(r => r.name);
      return names.some(n => n.includes('/assets/WebGLRenderer-')) ? 'webgl'
        : names.some(n => n.includes('/assets/CanvasRenderer-')) ? 'canvas2d' : 'unknown';
    });
    console.log(`\n==================== LEAK SUITE: ${rendererName} (active=${activeRenderer}, cycles=${cyclesPerWindow}/win) ====================`);
    if (rendererName === 'canvas2d') assert.equal(activeRenderer, 'canvas2d');

    const cdp = await page.context().newCDPSession(page);
    const trace = await browser.newBrowserCDPSession();

    async function waitHomeReady(p) {
      await p.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 8, { timeout: 20000 });
      await p.waitForTimeout(120);
    }

    async function goScreen(screen) {
      const byAttr = page.locator(`nav [data-screen="${screen}"]`);
      if (await byAttr.count()) {
        await byAttr.first().click();
      } else {
        await page.locator('nav').getByRole('button', { name: new RegExp(`^${screen}$`, 'i') }).first().click();
      }
      if (screen === 'home') await waitHomeReady(page);
      else await page.waitForTimeout(180);
    }

    async function snapshot() {
      await cdp.send('HeapProfiler.collectGarbage');
      await page.waitForTimeout(100);
      await cdp.send('HeapProfiler.collectGarbage');

      const dom = await cdp.send('Memory.getDOMCounters');
      const heap = await cdp.send('Runtime.getHeapUsage');

      // Query PixiJS live object counts and singleton listener/key counts
      const pixi = {};
      const hasStationMod = await page.evaluate(() =>
        performance.getEntriesByType('resource').some(r => r.name.includes('/assets/StationFloor-')));
      if (hasStationMod) {
        for (const [name, exp] of [
          ['BindGroup', 'c'], ['GCManagedHash', 'G'], ['TextureSource', '_'],
          ['Texture', 'X'], ['Graphics', 'H'], ['Text', 'W'],
        ]) {
          const { result: proto } = await cdp.send('Runtime.evaluate', {
            expression: `import(performance.getEntriesByType('resource').find(r => r.name.includes('/assets/StationFloor-')).name).then(m => m['${exp}'].prototype)`,
            awaitPromise: true, objectGroup: 'leak-px',
          });
          const { objects } = await cdp.send('Runtime.queryObjects', { prototypeObjectId: proto.objectId, objectGroup: 'leak-px' });
          const { result } = await cdp.send('Runtime.callFunctionOn', {
            objectId: objects.objectId,
            functionDeclaration: 'function() { return this.length; }',
            returnByValue: true,
          });
          pixi[name] = result.value;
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
      const kib = hex => hex == null ? 0 : Math.round(parseInt(hex, 16) / 1024);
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

    const allFailures = [];
    async function runScenario(name, warmupCount, count, fn, limits = {}) {
      for (let i = 0; i < warmupCount; i++) await fn(i);
      const a = await snapshot();
      for (let i = 0; i < count; i++) await fn(warmupCount + i);
      const b = await snapshot();
      for (let i = 0; i < count; i++) await fn(warmupCount + count + i);
      const c = await snapshot();

      const d1 = diffSnapshot(a, b);
      const d2 = diffSnapshot(b, c);
      const failures = checkScenarioLeaks(name, count, a, b, c, limits);
      const status = failures.length ? 'FAIL' : 'PASS';
      console.log(
        `[${status}] ${name} (${count}×2): ` +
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
      allFailures.push(...failures);
    }

    // 1. Floor clicks + active speech/thought bubble churn
    // Warm up all 8 residents once so lazy per-resident first-touch DOM/canvas
    // setup happens before checkpoint A; W1 and W2 test repeated churn.
    let speechSeq = 0;
    await runScenario('1. Floor clicks & speech bubbles', 8, cyclesPerWindow, async (i) => {
      const id = i % 8 === 0 ? 'god' : `agent-${i % 8}`;
      await page.locator(`[data-home-tag="${id}"] button.hit`).click({ force: true });
      // Drive 4 unique speech/activity updates per cycle across residents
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

    // 2. Focus resident on floor -> click plaque to open Agent view -> Back to Home
    // Cycle two residents (warmed up first) so first-visit terminal creation is
    // separated from repeated open/close leaks.
    await runScenario('2. Agent open <-> Home', 2, cyclesPerWindow, async (i) => {
      const id = `agent-${(i % 2) + 1}`;
      const tag = page.locator(`[data-home-tag="${id}"]`);
      await tag.locator('.hit').focus();
      const openBtn = tag.locator('[data-home-tag-open]');
      await openBtn.waitFor({ timeout: 5000 });
      await openBtn.click();
      await page.locator('[data-office-pane="home"]').waitFor({ state: 'hidden', timeout: 5000 });
      await page.waitForTimeout(150);
      await goScreen('home');
    });

    // 3. Home <-> Tasks + New Task dialog open/cancel
    await runScenario('3. Home <-> Tasks + New task dialog', 2, cyclesPerWindow, async () => {
      await goScreen('tasks');
      const newTaskBtn = page.getByRole('button', { name: 'New task', exact: true });
      if (await newTaskBtn.count()) {
        await newTaskBtn.first().click();
        const dlg = page.locator('[data-new-task-dialog], [role="dialog"]').first();
        await dlg.waitFor({ timeout: 5000 }).catch(() => {});
        await page.keyboard.press('Escape');
        await dlg.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        await page.waitForTimeout(60);
      }
      await goScreen('home');
    });

    // 4. Add Agent sheet / modal (picker -> template -> full sheet -> cancel) on Home
    const expandRail = page.getByRole('button', { name: 'Expand the rail' });
    if (await expandRail.count()) await expandRail.first().click();
    const localHeading = page.locator('[data-office-heading="local"] button').first();
    if (!(await page.locator('[data-add-agent]').count()) && await localHeading.count()) {
      await localHeading.click();
    }
    await runScenario('4. Add Agent dialog open/close', 2, cyclesPerWindow, async () => {
      const addBtn = page.locator('[data-add-agent]').first();
      if (!(await addBtn.isVisible())) {
        // Navigate to Agents screen if rail button is scrolled/folded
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

    // 5. Settings screens (open Settings, cycle through every section tab, return Home)
    await runScenario('5. Settings screens & sections <-> Home', 2, cyclesPerWindow, async () => {
      await page.locator('[data-sidebar-settings]').click();
      await page.locator('[data-settings-flat]').waitFor({ timeout: 10000 });
      const navBtns = page.locator('[data-settings-flat-edge] nav button, nav[aria-label="Settings" i] button');
      const count = await navBtns.count();
      for (let j = 0; j < count; j++) {
        await navBtns.nth(j).click();
        await page.waitForTimeout(60);
      }
      await goScreen('home');
    });

    // 6. All main screens: Inbox -> Automations -> Memory -> Capabilities -> Integrations -> Advance -> Home
    await runScenario('6. All screens (Inbox..Advance) <-> Home', 1, Math.max(4, cyclesPerWindow - 1), async () => {
      for (const s of ['inbox', 'automations', 'memory', 'capabilities', 'integrations', 'advance']) {
        await goScreen(s);
      }
      await goScreen('home');
    });

    // 7. Theme switching: Office <-> Starhike (exercises both OfficeFloor and StationFloor teardowns)
    await runScenario('7. Floor theme switch Office <-> Starhike', 1, Math.max(3, Math.floor(cyclesPerWindow / 2)), async () => {
      await api('PATCH', 'config', { officeTheme: 'starhike' });
      await page.waitForFunction(() =>
        performance.getEntriesByType('resource').some(r => r.name.includes('/assets/StationFloor-')) &&
        document.querySelectorAll('[data-home-tag][data-place]').length === 8, { timeout: 20000 });
      await page.waitForTimeout(250);
      await api('PATCH', 'config', { officeTheme: 'office' });
      await waitHomeReady(page);
      await page.waitForTimeout(250);
    });

    // Optional timed soak mixing speech, clicks, dialogs, and navigation across
    // two symmetric windows (A -> B -> C) so sustained leak slope is measured cleanly.
    if (soakSeconds > 0) {
      const halfMs = Math.max(10_000, Math.round(soakSeconds * 500));
      console.log(`\n--- Sustained soak (${Math.round(halfMs * 2 / 1000)}s = 2×${Math.round(halfMs / 1000)}s mixed workload) ---`);
      let iter = 0;
      const runSoakStep = async () => {
        iter++;
        const id = iter % 8 === 0 ? 'god' : `agent-${iter % 8}`;
        await page.locator(`[data-home-tag="${id}"] button.hit`).click({ force: true });
        const speaker = `agent-${(iter % 7) + 1}`;
        const updated = seedAgents.map(a => a.id === speaker
          ? { ...a, sleeping: false, status: 'working', action: `Soak tick ${iter} verifying steady memory` }
          : a);
        await api('PUT', 'roster', { agents: updated, selectedId: 'god', archived: [], restorable: [] });
        await page.waitForTimeout(180);
        if (iter % 4 === 0) {
          await goScreen('tasks');
          const newTaskBtn = page.getByRole('button', { name: 'New task', exact: true });
          if (await newTaskBtn.count()) {
            await newTaskBtn.first().click();
            const dlg = page.locator('[data-new-task-dialog], [role="dialog"]').first();
            await dlg.waitFor({ timeout: 5000 }).catch(() => {});
            await page.keyboard.press('Escape');
            await dlg.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
          }
          await goScreen('home');
        } else if (iter % 6 === 0) {
          await page.locator('[data-sidebar-settings]').click();
          await page.locator('[data-settings-flat]').waitFor({ timeout: 10000 });
          await goScreen('home');
        }
      };
      const runSoakHalf = async () => {
        const start = Date.now();
        let steps = 0;
        while ((Date.now() - start) < halfMs || steps < 6) {
          await runSoakStep();
          steps++;
        }
        await api('PUT', 'roster', { agents: seedAgents, selectedId: 'god', archived: [], restorable: [] });
        await page.waitForTimeout(150);
        return steps;
      };
      const s0 = await snapshot();
      const steps1 = await runSoakHalf();
      const sMid = await snapshot();
      const steps2 = await runSoakHalf();
      const sEnd = await snapshot();
      const cycles = Math.min(steps1, steps2);
      const d2 = diffSnapshot(sMid, sEnd);
      const soakFailures = checkScenarioLeaks('8. Sustained mixed soak', cycles, s0, sMid, sEnd);
      const st = soakFailures.length ? 'FAIL' : 'PASS';
      console.log(
        `[${st}] 8. Sustained mixed soak (${steps1}+${steps2} ticks): ` +
        `v8Old=${s0.v8OldKiB}→${sMid.v8OldKiB}→${sEnd.v8OldKiB} KiB (Δ2=${d2.v8OldKiB >= 0 ? '+' : ''}${d2.v8OldKiB}), ` +
        `code=${s0.v8CodeKiB}→${sEnd.v8CodeKiB}, priv=${s0.privKiB}→${sMid.privKiB}→${sEnd.privKiB} KiB, ` +
        `nodes=${s0.nodes}→${sMid.nodes}→${sEnd.nodes}, lst=${s0.listeners}→${sMid.listeners}→${sEnd.listeners}, ` +
        `BG=${s0.BindGroup}→${sMid.BindGroup}→${sEnd.BindGroup}, GC=${s0.GCManagedHash}→${sMid.GCManagedHash}→${sEnd.GCManagedHash}, ` +
        `EMPTYu/c=${s0.emptyUnload}/${s0.emptyChange}→${sEnd.emptyUnload}/${sEnd.emptyChange}, TexSrc=${s0.TextureSource}→${sMid.TextureSource}→${sEnd.TextureSource}, ` +
        `cv=${s0.canvases}→${sMid.canvases}→${sEnd.canvases}`
      );
      for (const f of soakFailures) console.log(`   ! ${f}`);
      allFailures.push(...soakFailures);
    }

    assert.deepEqual(pageErrors, [], `Uncaught page errors: ${pageErrors.join('; ')}`);
    await trace.detach();
    await cdp.detach();
    return allFailures;
  } finally {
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
