// Analysis for the fixed-duration, disposable Office memory experiment.
import assert from 'node:assert/strict';

export const growthMinutes = Array.from({ length: 19 }, (_, i) => i * 5);

// Only sum per-page type entries. The same objects also appear in Chromium's
// global type totals. Keep resident space and live object sizes independent.
export function heapDetails(allocators) {
  const types = Object.create(null);
  const spaces = Object.create(null);
  for (const [path, { attrs }] of Object.entries(allocators)) {
    const read = key => attrs?.[key]?.value == null ? null : parseInt(attrs[key].value, 16);
    if (/^(blink_gc|v8)\/main\/heap\/[^/]+$/.test(path)) {
      spaces[path] = { bytes: read('size'), liveBytes: read('allocated_objects_size') };
    }
    const match = path.match(/^blink_gc\/main\/heap\/[^/]+\/pages\/page_\d+\/types\/(.+)$/);
    if (!match) continue;
    const type = match[1].split(' (')[0];
    const bucket = types[type] ??= { count: 0, bytes: 0 };
    bucket.count += read('object_count') ?? 0;
    bucket.bytes += read('allocated_objects_size') ?? 0;
  }
  return { types, spaces };
}

// V8 reports estimated live allocations for a sampling window. Group native
// callees under the nearest script location. Keep no stacks or URL parameters.
export function sampledSites(profile) {
  const sizes = new Map();
  function visit(node, site) {
    const frame = node.callFrame;
    const file = frame?.url?.split(/[?#]/)[0].split('/').pop();
    if (file && /^[\w.-]+\.m?js$/.test(file)) {
      site = file + ':' + (frame.lineNumber + 1) + ':' + (frame.columnNumber + 1);
    }
    if (node.selfSize) sizes.set(site, (sizes.get(site) ?? 0) + node.selfSize);
    for (const child of node.children ?? []) visit(child, site);
  }
  visit(profile.head, 'unattributed');
  return [...sizes].map(([site, bytes]) => ({ site, bytes })).sort((a,b) => b.bytes - a.bytes);
}

function phase(rows) {
  const from = rows[0], to = rows.at(-1);
  const changes = {};
  for (const key of Object.keys(from)) {
    if (/KiB$/.test(key) || ['documents','nodes','jsEventListeners','textNodes','normal3','resourceTimings','requests'].includes(key)) {
      if (Number.isFinite(from[key]) && Number.isFinite(to[key])) changes[key] = to[key] - from[key];
    }
  }
  const growingTypes = Object.entries(to.types).map(([type, {count, bytes}]) => ({
    type, count: count - (from.types[type]?.count ?? 0), bytes: bytes - (from.types[type]?.bytes ?? 0),
  })).filter(x => x.bytes > 0).sort((a,b) => b.bytes - a.bytes).slice(0, 20);
  const sorted = rows.map(x => x.privateKiB).sort((a,b) => a-b);
  return { fromMinute: from.minute, toMinute: to.minute, changes, growingTypes,
    medianPrivateKiB: sorted[Math.floor(sorted.length / 2)], minPrivateKiB: sorted[0], maxPrivateKiB: sorted.at(-1) };
}

export function summarizeGrowth(rows) {
  assert.equal(rows.length, growthMinutes.length, 'incomplete 90-minute profile');
  for (const [i, row] of rows.entries()) {
    const minute = growthMinutes[i];
    assert.equal(row.minute, minute);
    assert.equal(row.pid, rows[0].pid, 'renderer changed');
    assert.equal(row.networkData, 0);
    assert.ok(Number.isFinite(row.privateKiB));
    assert.ok(Math.abs(row.seconds - rows[0].seconds - minute * 60) < 15, 'renderer clock drift');
    assert.ok(Math.abs(row.wallMs - rows[0].wallMs - minute * 60000) < 15000, 'wall clock drift');
  }
  return { warmup: phase(rows.slice(0, 13)), steady: phase(rows.slice(12)) };
}

// No retained traces or heap snapshots. Persist every completed checkpoint
// even if the browser or its launcher exits before the 90-minute mark.
export async function runGrowth({ page, cdp, sample, variant, save }) {
  if (variant === 'no-timings') {
    await page.evaluate(() => {
      performance.setResourceTimingBufferSize(0);
      performance.clearResourceTimings();
    });
  }
  const rows = [];
  const start = performance.now();
  let samplingFrom = 0;
  for (const minute of growthMinutes) {
    const delay = start + minute * 60000 - performance.now();
    if (delay > 0) await page.waitForTimeout(delay);
    const row = await sample();
    row.minute = minute;
    row.wallMs = Date.now();
    Object.assign(row, await cdp.send('Memory.getDOMCounters'));
    const heap = await cdp.send('Runtime.getHeapUsage');
    row.jsUsedKiB = heap.usedSize / 1024;
    row.arrayBufferKiB = heap.backingStorageSize / 1024;
    const state = await page.evaluate(() => ({
      residents: document.querySelectorAll('[data-home-tag][data-place]').length,
      repeated: window.__floorRepeated ?? 0,
    }));
    assert.equal(state.residents, 8);
    assert.ok(Object.keys(row.types).length > 0, 'missing Blink type breakdown');
    if (variant === 'no-timings') assert.equal(row.resources, 0);
    if (variant === 'repeat-speech') row.repeated = state.repeated;
    if (variant === 'js-sampling' && [0, 5, 60, 90].includes(minute)) {
      if (minute > 0) {
        const { profile } = await cdp.send('HeapProfiler.stopSampling');
        row.allocations = { fromMinute: samplingFrom, sites: sampledSites(profile) };
      }
      if (minute < 90) {
        await cdp.send('HeapProfiler.startSampling', { samplingInterval: 32768 });
        samplingFrom = minute;
      }
    }
    save(row);
    rows.push(row);
  }
  if (variant === 'repeat-speech') assert.ok(rows.at(-1).repeated > 0, 'no ambient speech observed');
  return summarizeGrowth(rows);
}
