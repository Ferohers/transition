import assert from 'node:assert/strict';
import test from 'node:test';
import { checkScenarioLeaks, diffSnapshot, measureWindows, requestJson } from './floor-leaks.mjs';

test('fixture releases responses after parsing, on invalid JSON and on HTTP errors', async () => {
  for (const status of [200, 201, 204, 503]) {
    const events = [];
    const request = { fetch: async () => ({
      ok: () => status < 400,
      status: () => status,
      async json() {
        await Promise.resolve();
        events.push('parsed');
        if (status === 201) throw new SyntaxError('invalid JSON');
        return { ok: true };
      },
      async dispose() { events.push('disposed'); },
    }) };
    const result = requestJson(request, new URL('http://127.0.0.1/api/v1/roster'), 'GET');
    if (status === 503) await assert.rejects(result, /503/);
    else if (status === 201) await assert.rejects(result, SyntaxError);
    else assert.deepEqual(await result, status === 204 ? undefined : { ok: true });
    const parsed = status === 200 || status === 201;
    assert.deepEqual(events, parsed ? ['parsed', 'disposed'] : ['disposed']);
  }
});

test('Archive counts warmups separately and samples each window boundary only once', async () => {
  for (const [count, expected] of [
    [3, [0, 3, 6]],
    [53, [0, 50, 53, 103, 106]],
    [500, Array.from({ length: 21 }, (_, i) => i * 50)],
  ]) {
    const checkpoints = [];
    let calls = 0;
    const points = await measureWindows(6, count, (index, times) => {
      assert.equal(index, calls++);
      if (index < 6) assert.equal(times, undefined);
      else times.add = (times.add ?? 0) + 1;
    }, (cycles, block, times) => {
      assert.equal(cycles, calls - 6);
      assert.equal(times.add ?? 0, block);
      checkpoints.push(cycles);
      return cycles;
    }, 50);
    assert.deepEqual(points, [0, count, 2 * count]);
    assert.equal(calls, 6 + 2 * count);
    assert.deepEqual(checkpoints, expected);
  }
});

function snap(overrides = {}) {
  return {
    privKiB: 80000, jsKiB: 14000, v8OldKiB: 9200, v8CodeKiB: 2800, abKiB: 8000,
    blinkKiB: 6000, blinkLvKiB: 2700, canvasKiB: 200, mallocKiB: 38000,
    nodes: 650, listeners: 560, documents: 4, canvases: 12, ctx2d: 10, plainText: 4,
    BindGroup: 6, GCManagedHash: 6, TextureSource: 18, Texture: 168, Graphics: 67, Text: 8,
    emptyUnload: 1, emptyGpuKeys: 1, emptyChange: 1,
    whiteUnload: 1, whiteGpuKeys: 1, whiteChange: 0,
    ...overrides,
  };
}

test('passes when warm-up and JIT code grow in W1 and v8OldKiB stays flat in W2', () => {
  const a = snap();
  const b = snap({ jsKiB: 15200, v8OldKiB: 9320, v8CodeKiB: 3600, nodes: 680, listeners: 572, canvases: 15 });
  const c = snap({ jsKiB: 15600, v8OldKiB: 9340, v8CodeKiB: 3980, nodes: 680, listeners: 572, canvases: 15 });
  assert.deepEqual(checkScenarioLeaks('warmup-only', 6, a, b, c), []);
});

test('flags strict PixiJS BindGroup, GCManagedHash, and singleton listener leaks', () => {
  const a = snap();
  const b = snap({ BindGroup: 12, GCManagedHash: 12, emptyUnload: 7, emptyGpuKeys: 7, emptyChange: 7 });
  const c = snap({ BindGroup: 18, GCManagedHash: 18, emptyUnload: 13, emptyGpuKeys: 13, emptyChange: 13 });
  const failures = checkScenarioLeaks('nav', 6, a, b, c);
  assert.equal(failures.length, 5);
  assert.match(failures[0], /BindGroup/);
  assert.match(failures[1], /GCManagedHash/);
  assert.match(failures[2], /emptyUnload/);
  assert.match(failures[3], /emptyGpuKeys/);
  assert.match(failures[4], /emptyChange/);
});

test('flags linear DOM listener, canvas, and live v8OldKiB heap leaks across both windows', () => {
  const a = snap();
  const b = snap({ listeners: 572, canvases: 18, v8OldKiB: 9600 });
  const c = snap({ listeners: 584, canvases: 24, v8OldKiB: 10000 });
  const failures = checkScenarioLeaks('dialogs', 6, a, b, c);
  assert.equal(failures.length, 3);
  assert.ok(failures.some(f => f.includes('listeners')));
  assert.ok(failures.some(f => f.includes('canvases')));
  assert.ok(failures.some(f => f.includes('v8OldKiB')));
});

test('diffSnapshot computes deltas for present numeric fields', () => {
  const d = diffSnapshot(snap({ BindGroup: 6 }), snap({ BindGroup: 16 }));
  assert.equal(d.BindGroup, 10);
});

test('incomplete or empty memory evidence cannot pass a scenario', () => {
  for (const [key, value] of [['Texture', undefined], ['whiteUnload', NaN], ['abKiB', null],
    ['v8OldKiB', 0], ['privKiB', 0], ['nodes', undefined]]) {
    const errors = checkScenarioLeaks('probe', 5, snap(), snap({ [key]: value }), snap());
    assert.ok(errors.some(e => e.includes(key)), key);
  }
  assert.ok(checkScenarioLeaks('empty', 0, snap(), snap(), snap()).length);
});

test('late singleton growth and sustained backing storage growth require investigation', () => {
  const errors = checkScenarioLeaks('delayed', 5, snap(),
    snap({ abKiB: 12000 }), snap({ abKiB: 16000, BindGroup: 46 }));
  assert.ok(errors.some(e => e.includes('BindGroup')));
  assert.ok(errors.some(e => e.includes('abKiB')));
  assert.deepEqual(checkScenarioLeaks('warmup', 5, snap(),
    snap({ abKiB: 12000, BindGroup: 10 }), snap({ abKiB: 12000, BindGroup: 10 })), []);
});
