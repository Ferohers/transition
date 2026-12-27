// Filter only the displayed caption, before measuring or truncating it.
export function bubbleText(text) {
  return text.replace(/[#*0-9]\uFE0F?\u20E3|[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}][\uFE0E\uFE0F\u200D\u{E0020}-\u{E007F}]*/gu, '')
    .replace(/ {2,}/g, ' ').trim();
}

// Pixi's wrapper measures each word separately. Most speech fits on one
// line, so let the label measure it once, using the actual font and glyphs.
export function fitBubbleText(label, text, speech) {
  label.text = text;
  const style = label.style;
  style.wordWrap = !speech || /[\r\n]|\s$/.test(text);
  if (!style.wordWrap && label.width > style.wordWrapWidth) style.wordWrap = true;
}

// Keep the fractional phase of the frame cap. A 60 Hz callback often arrives
// at 33.3 ms, just shy of the 30 Hz deadline. Allow for timestamp rounding
// without accumulating drift or replaying missed frames after a long pause.
export function nextFrameTime(last, now, interval) {
  const tolerance = Math.min(0.25, interval / 10);
  const frames = Math.floor((now - last + tolerance) / interval);
  return frames < 1 ? null : last + frames * interval;
}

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
        const sources = new Set();
        for (const texture of new Set(frames.flat())) {
          sources.add(texture.source);
          texture.destroy(false);
        }
        for (const source of sources) {
          const resource = source.resource;
          source.destroy();
          if (resource && typeof resource.width === 'number' && typeof resource.getContext === 'function') {
            resource.width = 0;
            resource.height = 0;
          }
        }
      };
    }
    entry.users++;
    return entry.frames;
  };
}

// The canvas avatars have a bottom anchor. A nod moves the sprite inside
// a stationary chair, so the source and destination must lose the same fraction.
export function visibleAvatarFraction(crop, nod, height) {
  return Math.max(0, Math.min(1, 1 - (crop + nod) / height));
}

// Each station panel owns a single canvas for its entire lifetime. Repaint
// just the light pixels and invalidate both the texture and its screen region.
export function updatePanelLights(light, frame, color, own) {
  if (frame === light.shown) return;
  const { group, pixels, sprite } = light;
  for (const point of group.lights) {
    const rgb = color(frame, point.h);
    const at = ((point.y - group.y) * group.w + point.x - group.x) * 4;
    pixels.data[at] = rgb >> 16;
    pixels.data[at + 1] = (rgb >> 8) & 255;
    pixels.data[at + 2] = rgb & 255;
    pixels.data[at + 3] = 255;
  }
  if (light.shown === null) {
    sprite.texture = own(pixels);
  } else {
    const source = sprite.texture.source;
    source.resource.getContext('2d').putImageData(pixels, 0, 0);
    source.update();
    sprite.onViewUpdate();
  }
  light.shown = frame;
}

// Use one integer-aligned clip in backing pixels. A compound path can
// introduce antialiasing seams across pixel-art tiles in Canvas renderers.
function paintDamage(context, bounds, render) {
  context.save();
  try {
    context.resetTransform();
    context.beginPath();
    context.rect(bounds.left, bounds.top, bounds.right - bounds.left, bounds.bottom - bounds.top);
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
  // Reuse the bounds scratch object. getBounds() otherwise allocates a
  // Pixi Bounds and a matrix per moving sprite on every tick.
  let scratch;
  const damage = {};
  function include(r) {
    damage.left = Math.min(damage.left, r.left);
    damage.top = Math.min(damage.top, r.top);
    damage.right = Math.max(damage.right, r.right);
    damage.bottom = Math.max(damage.bottom, r.bottom);
  }
  // Clipping alone still submits every path, transform and image to Canvas.
  // Only cull known drawables in the root pass. Cached layers, offscreen
  // targets and untracked children still go through Pixi normally.
  function outside(uid) {
    if (renderer.canvasContext.activeContext !== context) return false;
    const rect = seen.get(uid)?.rect;
    return rect && (rect.right <= damage.left || rect.bottom <= damage.top ||
      rect.left >= damage.right || rect.top >= damage.bottom);
  }
  function forgetMissing(entry, id) {
    if (entry.seen === generation) return;
    if (entry.rect) include(entry.rect);
    seen.delete(id);
  }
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
      if (entry.rect) include(entry.rect);
      scratch = node.getBounds(false, scratch);
      const b = scratch;
      if (b.maxX > b.minX && b.maxY > b.minY) {
        const r = entry.rect ??= {};
        r.left = Math.floor(b.minX * scale) - 3;
        r.top = Math.floor(b.minY * scale) - 3;
        r.right = Math.ceil(b.maxX * scale) + 3;
        r.bottom = Math.ceil(b.maxY * scale) + 3;
        include(r);
      } else entry.rect = null;
    }
    for (const child of node.children) visit(child, changed, scale);
  }
  renderer.render = options => {
    if (options !== stage && (options?.container !== stage || options.target)) return paint(options);
    const scale = renderer.resolution;
    const next = [canvas.width, canvas.height, scale, world.x, world.y, world.scale.x, world.scale.y].join('|');
    generation++;
    damage.left = damage.top = Infinity;
    damage.right = damage.bottom = -Infinity;
    visit(stage, false, scale);
    // Avoid allocating a key/value pair for every sprite every frame.
    seen.forEach(forgetMissing);
    if (view === next && damage.left === Infinity) return;
    const full = view !== next || (damage.left <= 0 && damage.top <= 0 &&
      damage.right >= canvas.width && damage.bottom >= canvas.height);
    // Retry with a full repaint if the graphics context throws mid-frame.
    view = '';
    if (full) paint(options);
    else {
      renderer.canvasContext.outsideDamage = outside;
      try {
        paintDamage(context, damage, () => paint(options));
      } finally {
        renderer.canvasContext.outsideDamage = null;
      }
    }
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

// Furniture and panel positions are fixed for the lifetime of a station.
// Leave a gap between layers for moving sprites and their held cups.
export function stationDepth(furniture, panels, compare) {
  const fixed = [...furniture, ...panels].sort(compare);
  const isPanel = new Set(panels);
  fixed.forEach(({ sprite }, i) => {
    if (sprite) sprite.zIndex = i + 1;
  });

  // The caller supplies a fresh scratch array of people each frame.
  return (people, mugs, cups) => {
    for (const mug of mugs.values()) people.push(mug);
    people.sort(compare);
    const step = 1 / (people.length + 1);
    for (let i = 0; i < people.length; i++) {
      const item = people[i];
      let lo = 0, hi = fixed.length;
      while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        const order = compare(fixed[mid], item);
        // Preserve the original stable tie order: furniture, people, mugs, panels.
        if (order < 0 || (order === 0 && !isPanel.has(fixed[mid]))) lo = mid + 1;
        else hi = mid;
      }
      const z = lo + (i + 1) * step;
      item.sprite.zIndex = z;
      const cup = item.id === undefined ? undefined : cups.get(item.id);
      if (cup) cup.sprite.zIndex = z + (cup.back ? -step : step) / 4;
    }
  };
}

// Starhike's chairs and consoles are fixed in map coordinates. A new pose
// inside the same box cannot change which furniture must be drawn in front.
// Keep just the current footprint with its owner, never a history of positions.
export function stationRect(owner, w, h) {
  const { x, y } = owner.sprite;
  const rect = owner.footprint ??= { hits: [] };
  if (x !== rect.x || y !== rect.y || w !== rect.w || h !== rect.h) {
    rect.x = x;
    rect.y = y;
    rect.w = w;
    rect.h = h;
    rect.changed = true;
  }
  return rect;
}

export function stationFront(order, later, hit) {
  const visible = later.map(() => false);
  return people => {
    visible.fill(false);
    for (const rect of people) {
      if (rect.changed) {
        rect.hits.length = 0;
        for (const i of order) if (hit(i, rect)) rect.hits.push(i);
        rect.changed = false;
      }
      for (const i of rect.hits) visible[i] = true;
    }
    // Overlapping decorations still need their original back-to-front order.
    for (const i of order) if (visible[i]) {
      for (const j of later[i]) visible[j] = true;
    }
    return visible;
  };
}

// Pixi's canvas getter dereferences renderer, which is assigned only after
// async init. An early unmount must leave the late completion free to dispose.
export function floorDisposer(app, options) {
  let disposed = false;
  return () => {
    if (disposed || !app.renderer) return;
    disposed = true;
    let canvas;
    const release = fn => {
      try { fn?.(); } catch { /* A lost context must not strand other owners. */ }
    };
    release(() => { canvas = app.canvas; });
    release(() => app.ticker?.stop());
    release(app.__glRecovery);
    release(() => app.__resize?.disconnect());
    release(app.__unannounce);
    release(app.__unsubMotion);
    release(app.__unsub);
    release(app.__unsubAsleep);
    release(app.__unsubVisits);
    release(() => app.floorEvents?.destroy());
    release(app.__unsubAvatars);
    release(app.__unsubSeason);
    release(app.__disposeHiveBubbles);
    for (const free of app.__free ?? []) release(free);
    release(() => app.destroy(true, options));
    if (canvas) release(() => { canvas.width = canvas.height = 0; });
  };
}

// Limit extra density to a 16 MiB RGBA surface. Keep the existing quality
// through 2x and use half steps above it to avoid churn during resizing.
export function floorResolution(w, h, min, dpr = window.devicePixelRatio || 1) {
  const limit = Math.max(2, Math.floor(4096 / Math.sqrt(w * h)) / 2);
  return Math.min(limit, Math.max(min, dpr));
}

export function watchFloorSize(app, host, min, changed) {
  let dpr, nextCheck = 0;
  const resize = ({ width, height }) => {
    if (!width || !height || !app.renderer) return;
    dpr = window.devicePixelRatio || 1;
    app.renderer.resize(width, height, floorResolution(width, height, min, dpr));
    changed(width, height);
  };
  app.__resize = new ResizeObserver(entries => resize(entries[0].contentRect));
  app.__resize.observe(host);
  // A display swap can change DPR without a resize or a media query event.
  // Sample only on the existing scene ticker, which stops with the floor.
  app.ticker.add(ticker => {
    if (!ticker.started || ticker.lastTime < nextCheck) return;
    nextCheck = ticker.lastTime + 250;
    if ((window.devicePixelRatio || 1) !== dpr) resize({ width: host.clientWidth, height: host.clientHeight });
  });
}

// The character returns the same rectangle until its unlifted bounds change.
export function thoughtPlacement() {
  const items = [];
  return runtimes => {
    let count = 0, changed = false;
    for (const rt of runtimes.values()) {
      const rect = rt.character.getThoughtLayout();
      if (rect) count++;
      if (rt.thoughtRect !== rect) {
        rt.thoughtRect = rect;
        changed = true;
      }
    }
    if (!changed && count === items.length) return;
    items.length = 0;
    for (const rt of runtimes.values()) if (rt.thoughtRect) items.push(rt);
    items.sort(({thoughtRect: a}, {thoughtRect: b}) => b.y + b.h - (a.y + a.h) || a.x - b.x);
    for (let i = 0; i < items.length; i++) {
      const it = items[i].thoughtRect;
      let y = it.y;
      for (let pass = 0; pass < i; pass++) {
        const before = y;
        for (let j = 0; j < i; j++) {
          const p = items[j].thoughtRect;
          if (it.x < p.x + p.w + 2 && it.x + it.w + 2 > p.x &&
              y < p.top + p.h + 2 && y + it.h + 2 > p.top) y = p.top - it.h - 2;
        }
        if (y === before) break;
      }
      it.top = y;
      items[i].character.setThoughtLift(it.y - y);
    }
  };
}
