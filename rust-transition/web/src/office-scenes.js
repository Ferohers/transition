import { bubbleText } from './office-render.js';

// Keep the original map scale. Return surplus height to the draft, leaving
// space above for the compact zoom control and a narrow gap below the map.
export function floorSpace(width, height, aspect, compact) {
  const spare = Math.max(0, Math.floor(height - width / aspect));
  const toolbar = compact ? 40 : 12;
  const extra = Math.max(0, spare - toolbar - 12);
  return { extra, top: extra ? toolbar : Math.floor(spare / 2) };
}

export function floorLabel(value, max = 34) {
  if (typeof value !== 'string' || /[\\/\r\n]|https?:|@|[\u202a-\u202e\u2066-\u2069]/iu.test(value)) return '';
  const label = bubbleText(value).replace(/\s+/g, ' ');
  if (label === '(untitled)') return '';
  const chars = Array.from(label);
  return chars.length > max ? chars.slice(0, max - 1).join('') + '…' : chars.join('');
}

// Use the board title and project label only. A finished card does not
// establish that its whole project shipped or passed a review.
export function projectNotes(cards) {
  const notes = [];
  for (const c of cards) {
    if (!c?.id || c.status !== 'done' || c.officeId || c.integrationPending || c.stoppedAt ||
        c.stopPending || c.archivedAt || c.humanQA?.some?.(q => q?.q && !q.a && !q.dismissedAt)) continue;
    const title = floorLabel(c.title);
    const stamp = c.doneAt ?? c.completedAt;
    const at = typeof stamp === 'number' ? stamp : Date.parse(stamp);
    if (!title || !Number.isFinite(at) || at <= 0) continue;
    const cwd = typeof c.cwd === 'string' ? c.cwd.replaceAll('\\', '/').replace(/\/+$/, '') : '';
    const project = floorLabel(c.projectName || (/\/(hive\/projects\/agents|worktrees)\//.test(cwd)
      ? '' : cwd.split('/').pop()), 20);
    notes.push({ title, project, at, id: c.id });
  }
  return notes.sort((a, b) => b.at - a.at).slice(0, 3);
}

// The ledger can be refreshed while a conversation is playing. Keep only
// display-safe facts beside the snapshot, never on cards that could be saved.
const notesByLedger = new WeakMap();
export function indexFloorNotes(ledger, raw) {
  notesByLedger.set(ledger, projectNotes(raw));
}

export function meetingAgenda() {
  let notes = [], jokeAt = 0, newsAt = Infinity, gap = 0;
  const discussed = new Map();
  const pending = () => notes.find(n => discussed.get(n.id) !== n.at);
  return {
    refresh(cards) { notes = notesByLedger.get(cards) ?? projectNotes(cards); },
    // A reservation must not mark a topic as discussed.
    nextAt() {
      return Math.max(gap, pending() ? Math.min(newsAt, jokeAt) : jokeAt);
    },
    next(now) {
      if (now < gap) return null;
      if (now >= jokeAt) {
        jokeAt = now + 60;
        newsAt = now + 30;
        gap = now + 12;
        return { kind: 'joke' };
      }
      if (now < newsAt) return null;
      const item = pending();
      if (!item) return null;
      discussed.set(item.id, item.at);
      if (discussed.size > 64) discussed.delete(discussed.keys().next().value);
      newsAt = Infinity;
      gap = now + 12;
      return { kind: 'news', ...item };
    },
  };
}

export const raiseVisit = (random = Math.random) => random() < 0.03;

// Only one visitor at the desk at a time. Use the character's normal route,
// traffic checks and arrival callback. All timing uses the floor ticker.
export function deskVisits({ stand, exit, restore, finish }) {
  let current;
  function end() {
    const visit = current;
    if (!visit) return;
    current = null;
    visit.person.arrivalCallback = null;
    visit.person.thoughtBubble.hide();
    if (visit.phase === 'reply') restore(visit.host);
    finish(visit.person, visit.temp);
  }
  return {
    get busy() { return !!current; },
    visiting(person) { return current?.person === person; },
    replying(host) { return current?.host === host && current.phase === 'reply'; },
    start(person, host, [line, reply], temp) {
      if (current || !stand || !host) return false;
      const visit = current = { person, host, reply, temp, phase: 'walk', age: 0 };
      person.thoughtBubble.hide();
      person.setStatusGlyph('none');
      person.walkToAndThen(stand, () => {
        if (current !== visit) return;
        person.faceDirection('up');
        person.thoughtBubble.show(line, null, 'below');
        visit.phase = 'report';
        visit.age = 0;
      });
      return true;
    },
    cancel(actor = null) {
      if (current && (!actor || current.host === actor || current.person === actor)) end();
    },
    update(dt) {
      const v = current;
      if (!v) return;
      v.age += dt;
      // Arrival runs inside Character.update. Allow the frame to finish
      // before retiring a visitor and disposing its sprite.
      if (v.phase === 'arrived' || v.age > 35) return end();
      if (v.phase === 'report' && v.age >= 3.6) {
        v.person.thoughtBubble.hide();
        v.host.thoughtBubble.show(v.reply, null, true);
        v.phase = 'reply';
        v.age = 0;
      } else if (v.phase === 'reply' && v.age >= 3.4) {
        v.phase = 'exit';
        restore(v.host);
        if (!v.temp) return end();
        v.age = 0;
        v.person.walkToAndThen(exit, () => { if (current === v) v.phase = 'arrived'; });
      }
    },
  };
}
