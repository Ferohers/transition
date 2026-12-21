// An avatar can be shared by several sprites, including a departing resident
// and a replacement. A pending async load also owns a reference until settled.
export function sharedFrames(build) {
  const live = new Map();
  return (key, name) => {
    let entry = live.get(key);
    if (!entry) {
      const frames = build(name);
      entry = { frames, users: 0 };
      live.set(key, entry);
      frames.release = () => {
        if (--entry.users) return;
        live.delete(key);
        // Idle and seated sequences reuse individual textures.
        for (const texture of new Set(frames.flat())) texture.destroy(true);
      };
    }
    entry.users++;
    return entry.frames;
  };
}

// Use one integer-aligned clip in backing pixels. A compound path can
// introduce antialiasing seams across pixel-art tiles in Canvas renderers.
function paintDamage(context, rects, render) {
  context.save();
  try {
    context.resetTransform();
    context.beginPath();
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (const r of rects) {
      left = Math.min(left, r.x);
      top = Math.min(top, r.y);
      right = Math.max(right, r.x + r.w);
      bottom = Math.max(bottom, r.y + r.h);
    }
    context.rect(left, top, right - left, bottom - top);
    context.clip();
    context.beginPath();
    render();
  } finally {
    context.restore();
  }
}

// Canvas keeps its pixels between frames. Track the changed branches of the
// Pixi scene so an idle desk doesn't require a full map redraw. Keep only
// numbers and rectangles across frames, never the display objects themselves.
export function installCanvasDamage(app, world, staticLayer = null) {
  const { renderer, stage, canvas } = app;
  if (!renderer.canvasContext) return;
  const context = canvas.getContext('2d');
  const original = renderer.render;
  const paint = original.bind(renderer);
  const seen = new Map();
  let generation = 0, view = '';
  const invalidate = () => { view = ''; };
  renderer.on('resize', invalidate);
  canvas.addEventListener('contextrestored', invalidate);
  stage.once('destroyed', () => {
    renderer.off('resize', invalidate);
    canvas.removeEventListener('contextrestored', invalidate);
    renderer.render = original;
    seen.clear();
  });
  const dirty = [];
  function visit(node, changed, scale) {
    if (!node.visible || node === staticLayer) return;
    let entry = seen.get(node.uid);
    if (!entry) {
      entry = {};
      seen.set(node.uid, entry);
      changed = true;
    }
    entry.seen = generation;
    // Pixi increments separate counters for transforms and drawable content.
    if (entry.transform !== node._didContainerChangeTick || entry.content !== node._didViewChangeTick ||
        entry.z !== node.zIndex || entry.parent !== node.parent?.uid) {
      entry.transform = node._didContainerChangeTick;
      entry.content = node._didViewChangeTick;
      entry.z = node.zIndex;
      entry.parent = node.parent?.uid;
      changed = true;
    }
    if (changed && node.renderPipeId) {
      if (entry.rect) dirty.push(entry.rect);
      const b = node.getBounds();
      const x = Math.floor(b.minX * scale) - 3, y = Math.floor(b.minY * scale) - 3;
      entry.rect = b.maxX > b.minX && b.maxY > b.minY ?
        { x, y, w: Math.ceil(b.maxX * scale) + 3 - x, h: Math.ceil(b.maxY * scale) + 3 - y } : null;
      if (entry.rect) dirty.push(entry.rect);
    }
    for (const child of node.children) visit(child, changed, scale);
  }
  renderer.render = options => {
    if (options !== stage && (options?.container !== stage || options.target)) return paint(options);
    const scale = renderer.resolution;
    const next = [canvas.width, canvas.height, scale, world.x, world.y, world.scale.x, world.scale.y].join('|');
    generation++;
    dirty.length = 0;
    visit(stage, false, scale);
    for (const [id, entry] of seen) {
      if (entry.seen === generation) continue;
      if (entry.rect) dirty.push(entry.rect);
      seen.delete(id);
    }
    if (view === next && !dirty.length) return;
    const full = view !== next || dirty.length > 80;
    // Retry with a full repaint if the graphics context throws mid-frame.
    view = '';
    if (full) paint(options);
    else paintDamage(context, dirty, () => paint(options));
    view = next;
  };
}

// A quick trip to Tasks and back should not decode the entire bridge again.
// Share only the bundled artwork and map. Each mount creates its own crew,
// textures and renderer. Saved themes can change between visits.
export function floorPackLoader(load, graceMs = 15000) {
  let recent, expiry;
  return async id => {
    if (id !== 'starhike') return load(id);
    const request = recent ??= load(id);
    clearTimeout(expiry);
    try {
      const result = await request;
      if (!result.pack) recent = null;
      else {
        clearTimeout(expiry);
        expiry = setTimeout(() => { recent = null; }, graceMs);
      }
      return result;
    } catch (error) {
      recent = null;
      throw error;
    }
  };
}
