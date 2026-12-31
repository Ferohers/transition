// Helpers for the 3-checkpoint (warmup -> A -> B -> C) leak suite.
// Comparing steady-state window (B -> C) separately from warm-up (A -> B) separates
// real linear leaks from one-time JIT compilation, pool warm-up, and bounded browser caches.

// Chrome reports private footprints and allocator trees in separate events.
// A renderer can have its own gpu tree. Never use that to identify the GPU process.
export function readMemoryDump(events) {
  const rendererPid = events.find(e => e.name === 'leak-mark')?.pid;
  const tree = (pid, key) => events.find(e => e.pid === pid && e.args?.dumps?.allocators?.[key])?.args.dumps.allocators;
  const allocs = tree(rendererPid, 'blink_gc/main/heap');
  if (rendererPid == null || !allocs) throw new Error('Missing marked renderer in Chromium memory dump');
  const processId = name => {
    const ids = new Set(events.filter(e => e.name === 'process_name' && e.args.name === name).map(e => e.pid));
    return ids.size === 1 ? [...ids][0] : null;
  };
  const browserPid = processId('Browser');
  const gpuPid = processId('GPU Process');
  const kib = hex => hex == null ? null : Math.round(parseInt(hex, 16) / 1024);
  const footprint = pid => kib(events.find(e => e.pid === pid && e.args?.dumps?.process_totals)
    ?.args.dumps.process_totals.private_footprint_bytes);
  const sizes = entries => (path, key = 'size') => kib(entries?.[path]?.attrs?.[key]?.value);
  const size = sizes(allocs);
  const gpuSize = sizes(tree(gpuPid, 'gpu'));
  return { allocs, metrics: {
    rendererPid, privKiB: footprint(rendererPid),
    browserPid, browserPrivKiB: footprint(browserPid),
    gpuPid, gpuPrivKiB: footprint(gpuPid),
    gpuAllocKiB: gpuSize('gpu'), gpuAngleKiB: gpuSize('gpu/angle'), gpuSharedImagesKiB: gpuSize('gpu/shared_images'),
    gpuTransferKiB: gpuSize('gpu/transfer_memory'),
    rendererGpuKiB: size('gpu'), rendererSharedKiB: size('shared_memory'),
    rendererTransferKiB: size('gpu/transfer_buffer_memory'),
    v8KiB: size('v8'),
    v8OldKiB: size('v8/main/heap/old_space', 'allocated_objects_size'),
    v8CodeKiB: size('v8/main/heap/code_space', 'allocated_objects_size'),
    blinkKiB: size('blink_gc/main/heap'),
    blinkLvKiB: size('blink_gc/main/heap', 'allocated_objects_size'),
    canvasKiB: size('canvas'),
    mallocKiB: size('malloc'), mallocLiveKiB: size('malloc', 'allocated_objects_size'),
    partitionKiB: size('partition_alloc'), partitionLiveKiB: size('partition_alloc/allocated_objects'),
  } };
}

// Playwright retains each response body until disposal, including full roster reads.
export async function requestJson(request, url, method, data) {
  const response = await request.fetch(url.href, { method, data });
  try {
    if (!response.ok()) throw new Error(`${method} ${url.pathname} -> ${response.status()}`);
    if (response.status() !== 204) return await response.json();
  } finally {
    await response.dispose();
  }
}

// Keep only A, B and C. Intermediate reports share the same sampling path.
export async function measureWindows(warmups, count, step, checkpoint, interval = count) {
  for (let i = 0; i < warmups; i++) await step(i);
  const points = [await checkpoint(0, 0, {})];
  for (const start of [0, count]) {
    let stageMs = {};
    let blockCycles = 0;
    for (let i = 1; i <= count; i++) {
      await step(warmups + start + i - 1, stageMs);
      if (++blockCycles < interval && i < count) continue;
      const point = await checkpoint(start + i, blockCycles, stageMs);
      if (i === count) points.push(point);
      stageMs = {};
      blockCycles = 0;
    }
  }
  return points;
}

export function diffSnapshot(from, to) {
  const delta = {};
  for (const key of [
    'privKiB', 'jsKiB', 'v8OldKiB', 'v8CodeKiB', 'abKiB', 'blinkKiB', 'blinkLvKiB', 'canvasKiB', 'mallocKiB',
    'nodes', 'listeners', 'documents', 'canvases', 'ctx2d', 'plainText',
    'BindGroup', 'GCManagedHash', 'TextureSource', 'Texture', 'Graphics', 'Text',
    'emptyUnload', 'emptyGpuKeys', 'emptyChange', 'whiteUnload', 'whiteGpuKeys', 'whiteChange',
  ]) {
    if (Number.isFinite(from[key]) && Number.isFinite(to[key])) {
      delta[key] = to[key] - from[key];
    }
  }
  return delta;
}

/**
 * Evaluate a 3-checkpoint scenario (A -> B -> C over two equal cycle windows).
 * Returns an array of human-readable failure strings (empty means pass).
 */
export function checkScenarioLeaks(name, cyclesPerWindow, a, b, c, limits = {}) {
  const failures = [];
  const d1 = diffSnapshot(a, b);
  const d2 = diffSnapshot(b, c);
  const perCycle = (val) => val / cyclesPerWindow;

  if (!Number.isInteger(cyclesPerWindow) || cyclesPerWindow <= 0) return [name + ': no cycles'];
  // Missing evidence is never a zero. Live Blink and V8 heaps cannot be empty
  // on an interactive page. A cold pool, on the other hand, can be empty.
  const strictZeroKeys = [
    'BindGroup', 'GCManagedHash',
    'emptyUnload', 'emptyGpuKeys', 'emptyChange',
    'whiteUnload', 'whiteGpuKeys', 'whiteChange',
  ];
  const linearLimits = {
    TextureSource: limits.textureSourcePerCycle ?? 0.25,
    Texture: limits.texturePerCycle ?? 0.5,
    Graphics: limits.graphicsPerCycle ?? 0.5,
    Text: limits.textPerCycle ?? 0.25,
    canvases: limits.canvasesPerCycle ?? 0.25,
    ctx2d: limits.ctx2dPerCycle ?? 0.25,
    nodes: limits.nodesPerCycle ?? 2,
    listeners: limits.listenersPerCycle ?? 0.5,
    documents: limits.documentsPerCycle ?? 0.1,
    v8OldKiB: limits.v8OldKiBPerCycle ?? 25,
    blinkLvKiB: limits.blinkLvKiBPerCycle ?? 40,
    abKiB: limits.abKiBPerCycle ?? 64,
  };
  const positive = ['privKiB', 'jsKiB', 'v8OldKiB', 'blinkLvKiB', 'nodes', 'documents'];
  for (const [label, sample] of Object.entries({ a, b, c })) {
    for (const key of new Set([...positive, ...strictZeroKeys, ...Object.keys(linearLimits)])) {
      if (!Number.isFinite(sample[key]) || sample[key] < 0 || (positive.includes(key) && !sample[key])) {
        failures.push(`${name}: invalid ${key} at ${label.toUpperCase()}`);
      }
    }
  }
  for (const key of strictZeroKeys) {
    if (d2[key] > 0) {
      failures.push(`${name}: ${key} increased after warm-up (W1=${d1[key]}, W2=+${d2[key]}, total=${c[key]})`);
    }
  }

  for (const [key, maxPerCycle] of Object.entries(linearLimits)) {
    if (!Number.isFinite(d1[key]) || !Number.isFinite(d2[key])) continue;
    const r1 = perCycle(d1[key]);
    const r2 = perCycle(d2[key]);
    if (r1 > maxPerCycle && r2 > maxPerCycle) {
      failures.push(`${name}: ${key} grew linearly across both windows (+${d1[key]} in W1 [${r1.toFixed(1)}/cyc], +${d2[key]} in W2 [${r2.toFixed(1)}/cyc], limit=${maxPerCycle}/cyc, total=${c[key]})`);
    }
  }

  return failures;
}
