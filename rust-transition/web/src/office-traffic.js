// One reusable search buffer per floor. Ignore transient obstructions only
// when the alternative is to strand a resident on the wrong side of a door.
export function floorRoutes(map) {
  const w = map.width, size = w * map.height;
  const neighbours = Array.from({ length: size }, (_, i) => {
    const x = i % w, y = Math.floor(i / w);
    const cells = [];
    if (y && map.isWalkable(x, y - 1)) cells.push(i - w);
    if (i + w < size && map.isWalkable(x, y + 1)) cells.push(i + w);
    if (x && map.isWalkable(x - 1, y)) cells.push(i - 1);
    if (x + 1 < w && map.isWalkable(x + 1, y)) cells.push(i + 1);
    return cells;
  });
  const queue = new Int32Array(size), parent = new Int32Array(size);
  const index = p => p.y * w + p.x;
  function path(start, goal, avoid = null) {
    if (!map.isWalkable(goal.x, goal.y)) return null;
    const src = index(start), dst = index(goal);
    if (src === dst) return [];
    parent.fill(-1);
    parent[src] = src;
    queue[0] = src;
    let tail = 1;
    for (let head = 0; head < tail; head++) {
      const at = queue[head];
      for (const next of neighbours[at]) {
        if (parent[next] !== -1 || next !== dst && avoid?.has(next)) continue;
        parent[next] = at;
        if (next === dst) {
          const out = [];
          for (let p = dst; p !== src; p = parent[p]) out.push({ x: p % w, y: Math.floor(p / w) });
          return out.reverse();
        }
        queue[tail++] = next;
      }
    }
    return null;
  }
  // Flood once at mount instead of pathfinding for every candidate seat.
  function reachable(start) {
    const seen = new Uint8Array(size);
    queue[0] = index(start);
    seen[queue[0]] = 1;
    let tail = 1;
    for (let head = 0; head < tail; head++) {
      for (const next of neighbours[queue[head]]) {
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
export function floorTraffic(spacing) {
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
    // On a single-width route, take a small step to the right of an
    // oncoming walker. Seated neighbours need a wider berth on the aisle side.
    offset(actor) {
      const foot = people.get(actor);
      if (!foot || foot.passing <= 0) return null;
      const elapsed = foot.duration - foot.passing;
      const amount = Math.min(1, (elapsed + 0.04) / 0.12, foot.passing / 0.12);
      return { x: foot.sideX * amount, y: foot.sideY * amount };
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
        self.passing = self.duration = opposed ? 0.36 : 0.62;
        self.sideX = horizontal ? 0 : Math.sign(y - self.y) * spacing * (opposed ? 0.48 : 0.85);
        self.sideY = horizontal ? (opposed ? Math.sign(self.x - x) * spacing * 0.5 : spacing * 1.16) : 0;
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
export function floorSpots(read, ticker) {
  // The scene may destroy its ticker before React releases the old tags.
  // Keep one relay owned by the scene and detach only our DOM callback.
  let listener = null;
  ticker.add(() => listener?.(), undefined, -30);
  return Object.assign(read, {
    subscribe(update) {
      listener = update;
      return () => { if (listener === update) listener = null; };
    },
  });
}

// Both renderers move the HTML target with the sprite. A hidden label only
// needs its edge clamp when it becomes visible, not at every step.
export function centerFloorTag(el, spot) {
  if (spot) el.style.setProperty('--tag-center', (spot.x + spot.w / 2) + 'px');
}

export function placeFloorTag(el, spot, prev) {
  if (spot === prev) return;
  if (!spot || !prev) el.style.display = spot ? '' : 'none';
  if (!spot) return;
  const { x, y, w, h, place, seated, clouded } = spot;
  if (x !== prev?.x || y !== prev?.y) el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
  if (w !== prev?.w) el.style.width = w + 'px';
  if (h !== prev?.h) el.style.height = h + 'px';
  if ((x !== prev?.x || w !== prev?.w) && el.matches('.to, .over, :focus-within')) centerFloorTag(el, spot);
  if (!prev || place !== prev.place || seated !== prev.seated)
    el.dataset.place = place ?? (seated ? 'desk' : 'floor');
  if (!prev || seated !== prev.seated) el.dataset.plate = seated ? 'brass' : 'paper';
  if (!prev || clouded !== prev.clouded) el.toggleAttribute('data-clouded', !!clouded);
  const under = seated || clouded || y < 22;
  if (!prev || under !== (prev.seated || prev.clouded || prev.y < 22)) el.toggleAttribute('data-under', under);
}
