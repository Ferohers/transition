// Pure evaluation helpers for the 3-checkpoint (warmup -> A -> B -> C) leak suite.
// Comparing steady-state window (B -> C) separately from warm-up (A -> B) separates
// real linear leaks from one-time JIT compilation, pool warm-up, and bounded browser caches.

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
