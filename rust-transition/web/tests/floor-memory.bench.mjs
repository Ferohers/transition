// Chromium only. Use an empty disposable loopback Office, as for floor-nameplates.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { appendFileSync, writeFileSync } from 'node:fs';
import { heapDetails, runGrowth } from './floor-growth.mjs';
import { dirname, join } from 'node:path';
import { chromium } from 'playwright';

// Network.enable belongs to Playwright's own Chromium session. Disabling it
// on the heap profiler's separate session leaves the original records alive.
// Keep this adapter local to the disposable benchmark and the pinned driver.
function disableNetworkTracking() {
  const require = createRequire(import.meta.url);
  const core = dirname(require.resolve('playwright-core/package.json'));
  const { CRNetworkManager } = require(join(core, 'lib/server/chromium/crNetworkManager.js'));
  const manager = CRNetworkManager.prototype;
  const addSession = manager.addSession;
  assert.equal(typeof addSession, 'function', 'Check the Playwright Chromium session adapter');
  manager.addSession = async function(session, ...args) {
    await addSession.call(this, session, ...args);
    await session.send('Network.disable');
  };
  return () => { manager.addSession = addSession; };
}

// Count completed resources without keeping entries after the callback.
// This works even after the browser's resource timing buffer fills up.
function countResources(paths) {
  window.floorTraffic = { requests: 0, paths };
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      window.floorTraffic.requests++;
      const { pathname } = new URL(entry.name);
      if (Object.hasOwn(paths, pathname)) paths[pathname]++;
    }
  }).observe({ type: 'resource', buffered: true });
}

// Keep these diagnostics separate from pass/fail limits. Object counts tell
// us what shares a page, not which object kept it allocated.
function blinkPages(allocators) {
  const pages = { normal3: 0, textNodes: 0, networkData: 0, resourceTimings: 0 };
  for (const [path, dump] of Object.entries(allocators)) {
    if (!path.startsWith('blink_gc/main/heap/')) continue;
    if (/\/NormalPageSpace3\/pages\/page_\d+$/.test(path)) pages.normal3++;
    const type = path.split('/types/')[1]?.split(' (')[0];
    const count = dump.attrs?.object_count?.value;
    if (!count) continue;
    if (type === 'blink::PlainTextNode') pages.textNodes += parseInt(count, 16);
    if (type === 'blink::NetworkResourcesData::ResourceData') pages.networkData += parseInt(count, 16);
    if (type === 'PerformanceResourceTiming') pages.resourceTimings += parseInt(count, 16);
  }
  return pages;
}

const base = new URL(process.env.OFFICE_SMOKE_URL);
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
assert.equal(base.hostname, '127.0.0.1');
assert.ok(workspace);
const [variant, output] = process.argv.slice(2);
if (variant) {
  assert.ok(['home', 'no-timings', 'repeat-speech', 'js-sampling'].includes(variant) && output);
  assert.ok(!process.env.FLOOR_INTERVALS && process.env.FLOOR_NETWORK_TRACKING !== '1' &&
    process.env.FLOOR_COUNT_WRITES !== '1' && (process.env.FLOOR_THEME || 'office') === 'office',
    'Growth uses fixed Office settings and 90 minutes without network tracking or mutation observers');
}
const intervals = (process.env.FLOOR_INTERVALS || '300,300').split(',').map(Number);
assert.ok(intervals.every(n => Number.isFinite(n) && n > 0));
const tracking = process.env.FLOOR_NETWORK_TRACKING ?? '0';
assert.ok(['0', '1'].includes(tracking), 'FLOOR_NETWORK_TRACKING must be 0 or 1');
const networkTracking = tracking === '1';
const browser = await chromium.launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM,
  args: ['--disable-gpu', '--disable-webgl'],
});
let restoreNetwork, summary;
try {
  if (!networkTracking) restoreNetwork = disableNetworkTracking();
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const api = async (method, path, data) => {
    const response = await page.request.fetch(new URL('/api/v1/' + path, base).href, { method, data });
    assert.ok(response.ok(), method + ' ' + path);
    return response.json();
  };
  assert.ok(!(await api('GET', 'config')).onboardingComplete);
  assert.equal(((await api('GET', 'roster'))?.agents ?? []).length, 0);
  const officeTheme = process.env.FLOOR_THEME || 'office';
  assert.ok(['office', 'starhike'].includes(officeTheme));
  await api('PATCH', 'config', { harnessHome: workspace, onboardingComplete: true, officeTheme });
  const agents = Array.from({ length: 8 }, (_, i) => {
    const id = i ? 'agent-' + i : 'god';
    return { id, name: id, isGod: !i, cwd: workspace, provider: 'opencode', command: 'opencode',
      description: id, ptyId: 'pty-' + id, status: 'sleeping', sleeping: true, manualWakeOnly: true };
  });
  await api('PUT', 'roster', { agents, selectedId: 'god', archived: [], restorable: [] });
  // Suppress the browser's automatic boot only in this synthetic floor.
  // The runner shadows both provider CLIs, so launching would leave a
  // crashed orchestrator and a queued startup prompt in the idle sample.
  await page.addInitScript(() => {
    Object.defineProperty(window, 'cth', {
      configurable: true,
      set(api) {
        api.devNoGod = async () => true;
        Object.defineProperty(window, 'cth', { value: api, writable: true, configurable: true });
      },
    });
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  let networkEvents = 0;
  const paths = Object.fromEntries([
    'diagnostics/health-metrics', 'hive/human-mail-since', 'hive/registry', 'hive/tasks',
    'integrity/issues', 'projects/list', 'pty/list', 'pty/spawn', 'queues',
    'simulations/pending', 'usage/limits', 'webhooks/status', 'workers',
  ].map(path => ['/api/v1/' + path, 0]));
  if (!networkTracking) await page.addInitScript(countResources, paths);
  page.on('request', request => {
    networkEvents++;
    const { pathname } = new URL(request.url());
    if (Object.hasOwn(paths, pathname)) paths[pathname]++;
  });
  await page.goto(base.href);
  await page.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 8);
  await page.evaluate(countWrites => {
    if (!performance.getEntriesByType('resource').some(r => r.name.includes('/assets/CanvasRenderer-'))) {
      throw Error('Expected the Canvas2D floor renderer');
    }
    // Mutation records can themselves allocate. Opt in to count DOM
    // changes, then repeat without the observer for allocator comparisons.
    if (!countWrites) return;
    window.writes = 0;
    new MutationObserver(records => {
      for (const { target } of records) if (target.hasAttribute('data-home-tag')) window.writes++;
    }).observe(document.querySelector('[data-home-tags]'), { subtree: true, attributes: true, attributeFilter: ['style'] });
  }, process.env.FLOOR_COUNT_WRITES === '1');
  const cdp = await page.context().newCDPSession(page);
  const trace = await browser.newBrowserCDPSession();
  async function sample() {
    await cdp.send('HeapProfiler.collectGarbage');
    const events = [];
    const collect = ({ value }) => events.push(...value.filter(e => e.args?.dumps || e.name === 'floor-sample'));
    trace.on('Tracing.dataCollected', collect);
    await trace.send('Tracing.start', { categories: '-*,blink.user_timing,disabled-by-default-memory-infra' });
    await page.evaluate(() => {
      performance.mark('floor-sample');
      performance.clearMarks('floor-sample');
    });
    const { success } = await trace.send('Tracing.requestMemoryDump', { levelOfDetail: 'detailed' });
    assert.ok(success);
    const done = new Promise(resolve => trace.once('Tracing.tracingComplete', resolve));
    await trace.send('Tracing.end');
    await done;
    trace.off('Tracing.dataCollected', collect);
    const target = events.find(e => e.name === 'floor-sample')?.pid;
    const renderer = events.find(e => e.pid === target && e.args.dumps?.allocators?.['blink_gc/main/heap']);
    assert.ok(renderer, 'Expected the marked Office renderer in the memory dump');
    const { pid, args: { dumps } } = renderer;
    const totals = events.find(e => e.pid === pid && e.args.dumps?.process_totals)?.args.dumps.process_totals;
    const kib = hex => hex == null ? null : Math.round(parseInt(hex, 16) / 1024);
    const size = (path, key = 'size') => kib(dumps.allocators[path]?.attrs?.[key]?.value);
    const counters = await page.evaluate(() => ({
      traffic: window.floorTraffic,
      hidden: document.hidden, seconds: Math.round(performance.now() / 1000), writes: window.writes ?? null,
      resources: performance.getEntriesByType('resource').length,
    }));
    assert.equal(counters.hidden, false, 'Expected the floor to stay visible');
    const pages = blinkPages(dumps.allocators);
    const { traffic, ...state } = counters;
    const totalsByPath = networkTracking ? { requests: networkEvents, paths } : traffic;
    if (!networkTracking) {
      assert.equal(networkEvents, 0, 'Playwright network events still enabled');
      assert.equal(pages.networkData, 0, 'Chromium still retains network records');
    }
    assert.ok(totalsByPath?.requests > 0, 'Expected page traffic counters');
    assert.equal(totalsByPath.paths['/api/v1/pty/spawn'], 0, 'Expected a sleeping floor without provider launches');
    return { officeTheme, pid, ...(variant ? heapDetails(dumps.allocators) : {}), networkTracking, networkEvents, ...totalsByPath, ...state, ...pages,
      blinkKiB: size('blink_gc/main/heap'),
      blinkLiveKiB: size('blink_gc/main/heap', 'allocated_objects_size'), v8KiB: size('v8/main/heap'),
      canvasKiB: size('canvas'), mallocKiB: size('malloc'), privateKiB: kib(totals?.private_footprint_bytes) };
  }
  if (variant) {
    const metadata = { variant, browser: browser.version() };
    const save = row => {
      appendFileSync(join(output, 'samples.ndjson'), JSON.stringify({ ...metadata, ...row }) + '\n');
      console.log(variant, row.minute, 'min', row.privateKiB, 'KiB private');
    };
    summary = { ...metadata, ...await runGrowth({ page, cdp, sample, variant, save }) };
  } else {
    console.log(JSON.stringify(await sample()));
    for (const seconds of intervals) {
      await page.waitForTimeout(seconds * 1000);
      console.log(JSON.stringify(await sample()));
    }
  }
  await trace.detach();
  await cdp.detach();
  await page.context().close();
  assert.deepEqual(errors, []);
} finally {
  restoreNetwork?.();
  await browser.close();
}
if (summary) writeFileSync(join(output, 'summary.json'), JSON.stringify(summary, null, 2) + '\n', { flag: 'wx' });
