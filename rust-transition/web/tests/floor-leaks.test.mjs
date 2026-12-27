import assert from 'node:assert/strict';
import test from 'node:test';
import { checkScenarioLeaks, diffSnapshot } from './floor-leaks.mjs';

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
