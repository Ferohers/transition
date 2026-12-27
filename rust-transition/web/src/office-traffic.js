// One reusable search buffer per floor. Ignore transient obstructions only
// when the alternative is to strand a resident on the wrong side of a door.
// Penalize 90° turns slightly so routes prefer straight corridors over jagged
// staircases without allocating per-search buffers or lengthening paths.
const TURN_PENALTY = 0.2;
const DIR_DX = [0, 0, -1, 1];
const DIR_DY = [-1, 1, 0, 0];

export function floorRoutes(map) {
  const w = map.width, h = map.height, size = w * h;
  const neighbours = Array.from({ length: size }, (_, i) => {
    const x = i % w, y = Math.floor(i / w);
    const cells = [];
    for (let d = 0; d < 4; d++) {
      const nx = x + DIR_DX[d], ny = y + DIR_DY[d];
      if (nx >= 0 && nx < w && ny >= 0 && ny < h && map.isWalkable(nx, ny)) {
        cells.push((ny * w + nx) * 4 + d);
      }
    }
    return cells;
  });
  const states = size * 4;
  const queue = new Int32Array(size);
  const dist = new Float64Array(states);
  const prev = new Int32Array(states);
  let heapState = new Int32Array(Math.max(64, states * 2));
  let heapCost = new Float64Array(Math.max(64, states * 2));
  const index = p => p.y * w + p.x;
  function path(start, goal, avoid = null) {
    if (!map.isWalkable(goal.x, goal.y)) return null;
    const src = index(start), dst = index(goal);
    if (src === dst) return [];
    dist.fill(Infinity);
    prev.fill(-1);
    let heapLen = 0;
    const push = (st, cost) => {
      if (heapLen >= heapState.length) {
        const nextState = new Int32Array(heapState.length * 2);
        const nextCost = new Float64Array(heapCost.length * 2);
        nextState.set(heapState);
        nextCost.set(heapCost);
        heapState = nextState;
        heapCost = nextCost;
      }
      let i = heapLen++;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heapCost[p] <= cost) break;
        heapState[i] = heapState[p];
        heapCost[i] = heapCost[p];
        i = p;
      }
      heapState[i] = st;
      heapCost[i] = cost;
    };
    for (const packed of neighbours[src]) {
      const nextCell = packed >> 2;
      if (nextCell !== dst && avoid?.has(nextCell)) continue;
      dist[packed] = 1;
      prev[packed] = -2; // sentinel: came directly from src
      push(packed, 1);
    }
    let goalState = -1;
    while (heapLen > 0) {
      const top = heapState[0], cost = heapCost[0];
      // Pop inline without allocating a tuple.
      const last = --heapLen;
      if (last > 0) {
        const s = heapState[last], c = heapCost[last];
        let i = 0;
        while (true) {
          const l = i * 2 + 1, r = l + 1;
          let best = i;
          if (l < last && heapCost[l] < c) best = l;
          if (r < last && heapCost[r] < (best === i ? c : heapCost[best])) best = r;
          if (best === i) break;
          heapState[i] = heapState[best];
          heapCost[i] = heapCost[best];
          i = best;
        }
        heapState[i] = s;
        heapCost[i] = c;
      }
      if (cost > dist[top]) continue;
      const cell = top >> 2;
      if (cell === dst) {
        goalState = top;
        break;
      }
      const dir = top & 3;
      for (const packed of neighbours[cell]) {
        const nextCell = packed >> 2;
        if (nextCell === src || (nextCell !== dst && avoid?.has(nextCell))) continue;
        const nextDir = packed & 3;
        const nextCost = cost + 1 + (nextDir === dir ? 0 : TURN_PENALTY);
        if (nextCost < dist[packed]) {
          dist[packed] = nextCost;
          prev[packed] = top;
          push(packed, nextCost);
        }
      }
    }
    if (goalState === -1) return null;
    const out = [];
    for (let st = goalState; st >= 0; st = prev[st]) {
      const cell = st >> 2;
      out.push({ x: cell % w, y: Math.floor(cell / w) });
    }
    return out.reverse();
  }
  // Flood once at mount instead of pathfinding for every candidate seat.
  function reachable(start) {
    const seen = new Uint8Array(size);
    queue[0] = index(start);
    seen[queue[0]] = 1;
    let tail = 1;
    for (let head = 0; head < tail; head++) {
      for (const packed of neighbours[queue[head]]) {
        const next = packed >> 2;
        if (seen[next]) continue;
        seen[next] = 1;
        queue[tail++] = next;
      }
    }
    return point => !!seen[index(point)];
  }
  // People move. Do not trade a brief yield at a doorway for a long loop
  // through another room. Two extra tiles allow a one-lane sidestep.
  function plan(start, goal, occupied, chairs, remaining = null) {
    const bypass = path(start, goal, occupied);
    if (remaining !== null) return bypass && bypass.length <= remaining + 2 ? bypass : null;
    const direct = path(start, goal, chairs) ?? path(start, goal);
    return bypass && (!direct || bypass.length <= direct.length + 2) ? bypass : direct;
  }
  return { path, index, reachable, plan };
}

// Use feet, not the much taller sprite or its speech bubble. An approaching
// walker yields to the person already in the lane. Never block a retreat.
// Give a blocked walker one detour attempt, then allow a narrow passage
// after a bounded delay so two people cannot wait on one another forever.
export function floorTraffic(spacing, canStep = null) {
  const people = new Map();
  const radius = spacing * spacing;
  return {
    track(actor, x, y) {
      let foot = people.get(actor);
      if (!foot) {
        foot = { x, y, wait: 0, passing: 0 };
        people.set(actor, foot);
      }
      foot.x = x;
      foot.y = y;
    },
    // Desk and café poses shift artwork toward the adjacent aisle. Keep the
    // collision point on the seat. Shared chairs have a separate entry tile.
    trackCharacter(c) {
      const seat = c.isSitting() && c.chairRoute?.at(-1);
      this.track(c, seat ? seat.x : c.px, seat ? seat.footY ?? seat.y : c.py);
    },
    forget(actor) { people.delete(actor); },
    // On a single-width route, take a smooth, modest step around an oncoming
    // or stationary neighbour without jumping sideways or double-bumping.
    offset(actor) {
      const foot = people.get(actor);
      if (!foot || foot.passing <= 0 || (!foot.sideX && !foot.sideY)) return null;
      const elapsed = foot.duration - foot.passing;
      const ramp = 0.22;
      const t = Math.min(1, (elapsed + 0.015) / ramp, foot.passing / ramp);
      const amount = t * t * (3 - 2 * t);
      const x = foot.sideX * amount, y = foot.sideY * amount;
      // The aisle can narrow mid-pass. Keep the right of way without
      // starting another shoulder movement when the wall ends.
      if (canStep && !canStep(foot.x + x, foot.y + y)) {
        foot.sideX = foot.sideY = 0;
        return null;
      }
      return { x, y };
    },
    hold(actor, x, y, dt, detour = null) {
      const self = people.get(actor);
      if (!self) return false;
      if (self.passing > 0) {
        self.passing -= dt;
        return false;
      }
      for (const other of people.values()) {
        if (other === self) continue;
        const dx = x - other.x, dy = y - other.y;
        const next = dx * dx + dy * dy;
        if (next >= radius || Math.max(Math.abs(dx), Math.abs(dy)) >= spacing * 0.96) continue;
        const ox = self.x - other.x, oy = self.y - other.y;
        if (next >= ox * ox + oy * oy) continue;
        const previous = self.wait;
        self.wait += dt;
        // A routed walker can try another aisle immediately. The station
        // renderer has no detour callback and keeps its own crossing pace.
        if (previous === 0 && detour?.()) return true;
        if (self.wait < (detour ? 0.16 : 0.85)) return true;
        const horizontal = Math.abs(x - self.x) > Math.abs(y - self.y);
        const opposed = other.wait > 0 || other.passing > 0;
        let sideX = horizontal ? 0 : Math.sign(y - self.y) * spacing * (opposed ? 0.42 : 0.65);
        let sideY = horizontal ? (opposed ? Math.sign(self.x - x) * spacing * 0.42 : spacing * 0.72) : 0;
        if (canStep && !canStep(self.x + sideX, self.y + sideY)) {
          if (canStep(self.x - sideX, self.y - sideY)) {
            sideX = -sideX;
            sideY = -sideY;
          } else {
            sideX = 0;
            sideY = 0;
          }
        }
        self.passing = self.duration = opposed ? 0.55 : 0.78;
        self.sideX = sideX;
        self.sideY = sideY;
        self.wait = 0;
        return false;
      }
      self.wait = 0;
      return false;
    },
  };
}

// The tags need fresh bounds only after a rendered frame. Subscribe to the
// existing renderer so hidden and paused floors perform no independent work.
export function floorSpots(read, ticker, pace = undefined) {
  // The scene may destroy its ticker before React releases the old tags.
  // Keep one relay owned by the scene and detach only our DOM callback.
  let listener = null;
  ticker.add(() => {
    listener?.();
    pace?.painted(performance.now() - ticker.lastTime - ticker.elapsedMS);
  }, undefined, -30);
  return Object.assign(read, {
    wake: pace?.wake,
    subscribe(update) {
      listener = update;
      return () => { if (listener === update) listener = null; };
    },
  });
}

// The last matching resident wins, just like overlapping siblings in the
// tag layer. Do not read layout once per sprite or cache a walker's old box.
function floorTagAt(ids, read, x, y) {
  let hit = null;
  for (const id of ids) {
    const box = read(id);
    if (box && x >= box.x && y >= box.y && x < box.x + box.w && y < box.y + box.h) hit = id;
  }
  return hit;
}

const TAG_LINGER_MS = 250;

export function bindFloorPointer(layer, tags, read, setHover, pick) {
  const floor = layer.parentElement;
  const hit = event => {
    if (layer.contains(event.target)) return null;
    const rect = layer.getBoundingClientRect();
    return floorTagAt(tags.keys(), read, event.clientX - rect.left, event.clientY - rect.top);
  };
  // A nameplate can extend past the sprite. Leave time to cross the gap
  // between the two and let the browser handle clicks on visible buttons.
  let hovered = null, linger;
  const move = event => {
    if (event.type !== 'pointerleave') read.wake?.(!!event.buttons);
    if (event.pointerType === 'touch') return;
    const id = event.type === 'pointerleave' ? null :
      event.target.closest('[data-home-tag]')?.dataset.homeTag ?? hit(event);
    if (id === hovered) return;
    hovered = id;
    clearTimeout(linger);
    if (id === null) linger = setTimeout(() => setHover(null), TAG_LINGER_MS);
    else setHover(id);
  };
  // Keep canvas gestures on empty floor and board controls. A resident
  // press belongs to Home, including Pixi's separate touch listener.
  let pressed = null;
  const down = event => {
    read.wake?.(true);
    pressed = event.isPrimary && event.button === 0 ? hit(event) : null;
    if (pressed !== null) event.stopPropagation();
  };
  const touch = event => { if (pressed !== null) event.stopPropagation(); };
  const cancel = () => { pressed = null; };
  const click = event => {
    const id = pressed;
    pressed = null;
    if (id !== null && hit(event) === id) {
      event.stopPropagation();
      pick(id);
    }
  };
  const zoom = event => {
    read.wake?.(true);
    if (hit(event) !== null) event.stopPropagation();
  };
  const events = { pointermove: move, pointerover: move, pointerleave: move, pointerdown: down,
    touchstart: touch, pointercancel: cancel, click, dblclick: zoom };
  const ac = new AbortController();
  floor.addEventListener('wheel', () => read.wake?.(true), { passive: true, signal: ac.signal });
  for (const [name, handler] of Object.entries(events)) {
    floor.addEventListener(name, handler, { capture: name !== 'pointerleave', signal: ac.signal });
  }
  return () => {
    clearTimeout(linger);
    ac.abort();
  };
}

// Focus, hover and selection need an immediate full placement, even when
// the renderer is paused or the last frame had identical bounds.
export function positionFloorTag(el, spot, prev = null) {
  if (!spot) return;
  const { x, y, w, h } = spot;
  if (x !== prev?.x || y !== prev?.y) el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  if (w !== prev?.w) el.style.width = w + 'px';
  if (h !== prev?.h) el.style.height = h + 'px';
  if (x !== prev?.x || w !== prev?.w) el.style.setProperty('--tag-center', (x + w / 2) + 'px');
}

export function placeFloorTag(el, spot, prev) {
  if (spot === prev) return;
  if (!spot || !prev) el.style.display = spot ? '' : 'none';
  if (!spot) return;
  const { y, place, seated, clouded } = spot;
  if (el.matches('.to, .over, :focus-within')) positionFloorTag(el, spot, prev);
  if (!prev || place !== prev.place || seated !== prev.seated)
    el.dataset.place = place ?? (seated ? 'desk' : 'floor');
  if (!prev || seated !== prev.seated) el.dataset.plate = seated ? 'brass' : 'paper';
  if (!prev || clouded !== prev.clouded) el.toggleAttribute('data-clouded', !!clouded);
  const under = seated || clouded || y < 22;
  if (!prev || under !== (prev.seated || prev.clouded || prev.y < 22)) el.toggleAttribute('data-under', under);
}
