import { floorCharacter, floorMode } from './office-life.js';

// Keep only identifiers in the floor's replay window. A saved inbox item is
// evidence of delivery, never evidence of a read or a completed task.
export function floorEvents(play, onTask = undefined) {
  const seen = new Set();
  let previous = null;
  function first(key) {
    if (seen.has(key)) return false;
    seen.add(key);
    if (seen.size > 512) seen.delete(seen.values().next().value);
    return true;
  }
  return {
    message(message, muted = false) {
      const { id, from, targets, act, needsHuman } = message ?? {};
      if (!valid(id) || !valid(from) || !Array.isArray(targets)) return;
      for (const to of targets) {
        if (!valid(to) || from === to || !first(JSON.stringify([from, id, to]))) continue;
        if (!muted) play({ from, to, act, needsHuman: needsHuman === true });
      }
    },
    tasks(cards, muted = false) {
      if (!Array.isArray(cards)) return;
      const next = new Map();
      for (const card of cards) {
        if (!valid(card?.id)) continue;
        const before = previous?.get(card.id);
        const { status, assignee, id } = card;
        next.set(id, { status, assignee });
        if (card.stoppedAt || card.stopPending) continue;
        if (!muted && previous && status === 'doing' && valid(assignee) &&
            (before?.status !== 'doing' || before.assignee !== assignee)) {
          onTask?.({ id, actor: assignee, from: before?.status ?? 'todo', done: false });
        }
        if (status !== 'done') continue;
        const at = card.doneAt ?? card.completedAt;
        if (at && !first(JSON.stringify([card.id, at]))) continue;
        const to = card.completedBy || card.assignee;
        if (!muted && valid(to) && ['todo', 'doing', 'blocked'].includes(before?.status)) {
          if (!onTask?.({ id, actor: to, from: before.status, done: true })) play({ to, complete: true });
        }
      }
      previous = next;
    },
  };
}

function valid(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

// The sample controls paint only on an explicitly opened loopback preview.
export function floorDemoEnabled() {
  return location.hostname === '127.0.0.1' && new URLSearchParams(location.search).get('floorDemo') === '1';
}

// Temporary deep links for the isolated preview. Never save a theme preference.
export function demoFloorTheme() {
  if (!floorDemoEnabled()) return;
  const id = new URLSearchParams(location.search).get('demoFloor');
  if (['office', 'starhike', 'brooklyn99'].includes(id)) return id;
}

// Both floor renderers use their existing ticker, world coordinates and ledger.
// No worker state, tasks or message history are modified by these effects.
export function bindFloorEvents({ api, wake = undefined, layer, Envelope, anchor, agent, paused, motion, read, watch, board, onTask = undefined, landed = undefined, previewTarget = undefined }) {
  const active = new Map();
  const muted = () => paused() || motion.matches || document.hidden;
  const canFinish = id => {
    const row = agent(id);
    return row && ['idle', 'busy'].includes(floorMode(row));
  };
  function play({ from = null, to, act = 'inform', needsHuman = false, complete = false }, sample = false) {
    if (muted() || (!sample && complete && !canFinish(to))) return;
    const end = anchor(to);
    const start = complete ? end : anchor(from);
    if (!start || !end) return;
    const key = complete ? 'done:' + to : 'inbox:' + to;
    // Keep at most one mark at an anchor. Completion takes precedence.
    if (active.has('done:' + to)) return;
    const mail = active.get('inbox:' + to);
    if (mail && complete) {
      mail.effect.destroy();
      active.delete('inbox:' + to);
    }
    if (active.has(key) || active.size >= 12) return;
    const effect = new Envelope(start, end, act, needsHuman, complete);
    layer.addChild(effect.container);
    wake?.();
    active.set(key, { to, complete, sample, effect, notified: false, at: performance.now() });
  }
  function clear() {
    for (const { effect } of active.values()) effect.destroy();
    active.clear();
  }
  const signals = floorEvents(play, onTask);
  const off = api.onHiveMessage?.(message => signals.message(message, muted()));
  const sync = () => {
    const cards = read();
    if (!Array.isArray(cards)) return;
    signals.tasks(cards, muted());
    board(cards);
  };
  const unwatch = watch(5000, sync);
  sync();
  const demo = event => {
    const detail = event.detail;
    if (!detail?.from || !detail?.to) return;
    if (!floorDemoEnabled() || !['handoff', 'complete'].includes(detail.sample)) return;
    play({ from: detail.from, to: previewTarget?.() ?? detail.to, act: detail.act, complete: detail.sample === 'complete' }, true);
  };
  window.addEventListener('cth:demo-handoff', demo);
  document.addEventListener('visibilitychange', clear);
  motion.addEventListener('change', clear);
  return {
    get active() { return active.size > 0; },
    update(dt) {
      if (!active.size) return;
      if (muted()) return clear();
      const now = performance.now();
      for (const [key, item] of active) {
        const { to, effect, at, complete, sample } = item;
        const target = anchor(to);
        if (!target || now - at > 4000 || (complete && !sample && !canFinish(to)) || effect.update(dt, target)) {
          effect.destroy();
          active.delete(key);
        } else if (!item.notified && effect.elapsed >= effect.duration) {
          item.notified = true;
          landed?.(to, complete);
        }
      }
    },
    clear,
    destroy() {
      off?.();
      unwatch();
      window.removeEventListener('cth:demo-handoff', demo);
      document.removeEventListener('visibilitychange', clear);
      motion.removeEventListener('change', clear);
      clear();
    },
  };
}

// Only the loopback scene picker uses these display labels. No roster events.
export const deskSamples = { think: 'Thinking', type: 'Typing', read: 'Reading', review: 'Reviewing', idle: 'Idle' };

// Local preview extras exist only in the drawing layer. No store records,
// selection targets, worker IDs or inboxes are created for them.
export function previewCrowd(agents, enabled) {
  if (!enabled || !floorDemoEnabled()) return agents;
  const people = agents.slice();
  const ids = new Set(people.map(a => a.id));
  const taken = new Set(agents.map(a => floorCharacter(a, agents)));
  let slot = 0;
  const target = 24 + Number(people.some(a => a.isGod));
  for (let i = 1; people.length < target; i++) {
    const id = 'preview-guest-' + i;
    if (ids.has(id)) continue;
    while (taken.has('preset:' + slot)) slot++;
    const character = 'preset:' + slot++;
    people.push({ id, character, name: 'Guest ' + i, status: 'idle', previewGuest: true });
  }
  return people;
}

// The loopback control can request less motion, never override the OS to
// enable more. One preference drives both renderers, their sky and replays.
let previewStill = false;
const motionChanges = new EventTarget();

export function floorMotion() {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!floorDemoEnabled()) return media;
  return {
    get matches() { return previewStill || media.matches; },
    get preview() { return previewStill; },
    toggle() {
      previewStill = !previewStill;
      motionChanges.dispatchEvent(new Event('change'));
    },
    addEventListener(type, fn) {
      media.addEventListener(type, fn);
      motionChanges.addEventListener(type, fn);
    },
    removeEventListener(type, fn) {
      media.removeEventListener(type, fn);
      motionChanges.removeEventListener(type, fn);
    },
  };
}
