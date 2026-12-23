import { paintSheet } from './office-task-notes.js';

// A short, visual peer review. Use the floor clock and normal walking routes.
// No changes to task ownership, work indicators, or the underlying roster.
export function deskReviews({ people, eligible, open, depart, release, restore, paint, report = null }) {
  let current = null, next = 24, requested = false, until = 0;
  function cancel(except, phase = 'cancelled') {
    const pair = current;
    if (!pair || (except && except.review !== pair)) return;
    current = null;
    paint(null);
    report?.(phase, 'review', [pair.host.character.agentId, pair.visitor.character.agentId], pair.preview);
    for (const rt of [pair.host, pair.visitor]) {
      rt.review = null;
      rt.character.arrivalCallback = null;
      if (rt !== except) restore(rt);
    }
  }

  function begin(now) {
    const pool = [];
    for (const rt of people.values()) {
      if (rt.brk?.phase !== 'lingering' || rt.conversation || rt.run || rt.err || rt.paper ||
          rt.report || rt.fading || rt.retireAt || rt.character.standing || !rt.character.isVisible ||
          (!requested && now - rt.satAt < 7) || !eligible(rt)) continue;
      pool.push(rt);
    }
    if (pool.length < 2) return;
    // Prefer someone already at a monitor, then rotate through the floor.
    pool.sort((a,b) => Number(b.character.isSittingAtDesk()) - Number(a.character.isSittingAtDesk()) ||
      (a.lastReview ?? -1) - (b.lastReview ?? -1));
    for (const host of pool) {
      if (!host.screen || host.character.seatDirection !== 'up') continue;
      const desk = host.character.getDeskTile();
      const visitor = pool.find(rt => rt !== host);
      const side = visitor.character.getTilePosition().x < desk.x ? -1 : 1;
      // The desk footprint fills both side tiles. Approach from the aisle.
      const stand = { x: desk.x + side, y: desk.y + 1 };
      if (!open(stand)) {
        stand.x = desk.x - side;
        if (!open(stand)) continue;
      }
      if (!requested && !depart(now)) return;
      const preview = requested;
      requested = false;
      next = now + 85 + Math.random() * 25;
      const pair = current = { host, visitor, preview, side: stand.x - desk.x, since: now, arrived: false, age: -1 };
      for (const rt of [host, visitor]) {
        release(rt);
        rt.review = pair;
        rt.lastReview = now;
      }
      if (!host.character.isSittingAtDesk()) host.character.sitAtDesk(false);
      visitor.character.walkToAndThen(stand, () => {
        if (pair !== current) return;
        visitor.character.faceDirection('up');
        pair.arrived = true;
      }, true);
      return;
    }
  }

  return {
    get waiting() { return requested; },
    request(now = 0) {
      if (requested || current?.preview) return;
      requested = true;
      next = 0;
      until = now + 30;
      report?.('waiting','review');
    },
    reset(now) {
      if (requested) report?.('cancelled','review');
      requested = false;
      next = now + 24;
      cancel();
    },
    cancel,
    update(now) {
      const pair = current;
      if (!pair) {
        if (requested && now >= until) {
          requested = false;
          next = now + 24;
          report?.('unavailable','review');
        }
        if (now < next) return;
        next = now + (requested ? 1 : 4);
        begin(now);
        return;
      }
      if (pair.start == null) {
        if (now - pair.since > 20) return cancel();
        if (!pair.arrived || !pair.host.character.isSittingAtDesk()) return;
        pair.start = now;
        report?.('started', 'review', [pair.host.character.agentId, pair.visitor.character.agentId], pair.preview);
      }
      const age = pair.age = now - pair.start;
      if (age >= 8.8) return cancel(null, 'completed');
      paint(pair);
    }
  };
}

// Pass a blue draft across the desk, add a red pencil mark, then return it.
// Keep the paper clear of both faces. Redraw only when a native pixel changes.
export function drawReview(g, pair) {
  if (!pair) { g.clear(); g.visible = false; return; }
  const { host, side, age } = pair;
  const p = host.character.sprite.container;
  // The cast has front and back frames. Keep both people facing the
  // monitor and move the draft between their inside hands, below the hair.
  const progress = Math.max(0, Math.min(1, (age - 2.8) / 1.2, (7.1 - age) / 1.2));
  const x = Math.round(p.x + side * (8 - 4 * progress));
  const y = Math.round(p.y - 1 - 11 * progress);
  const edits = age < 4.6 ? 0 : age < 5.1 ? 1 : 2;
  if (pair.x === x && pair.y === y && pair.edits === edits) return;
  pair.x = x;
  pair.y = y;
  pair.edits = edits;
  g.zIndex = pair.visitor.character.sprite.container.y + 1;
  g.visible = true;
  g.clear();
  paintSheet(g, x, y, 0x9fe5ef);
  if (edits) g.rect(x - 2, y - 2, 5, 1).fill(0xa33844);
  if (edits > 1) g.rect(x - 2, y + 2, 3, 1).fill(0xa33844);
}
