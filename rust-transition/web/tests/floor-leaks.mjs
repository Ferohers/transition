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

  // 1. Strict zero-leak PixiJS object & singleton invariants in steady-state (B -> C).
  // Any positive growth in BOTH windows (A->B and B->C) is an unmistakable linear leak.
  const strictZeroKeys = [
    'BindGroup', 'GCManagedHash',
    'emptyUnload', 'emptyGpuKeys', 'emptyChange',
    'whiteUnload', 'whiteGpuKeys', 'whiteChange',
  ];
  for (const key of strictZeroKeys) {
    if (d1[key] > 0 && d2[key] > 0) {
      failures.push(`${name}: ${key} leaked linearly (+${d1[key]} in W1, +${d2[key]} in W2; ${perCycle(d2[key]).toFixed(2)}/cycle, total=${c[key]})`);
    }
  }

  // 2. PixiJS scene objects, canvases, DOM, and live V8 old_space JS objects.
  // Use v8OldKiB (actual JS objects, excluding JIT code_space) when available so
  // one-time JIT compilation does not mask or mimic real object retention.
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
  };
  if (!Number.isFinite(a.v8OldKiB)) {
    linearLimits.jsKiB = limits.jsKiBPerCycle ?? 35;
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
