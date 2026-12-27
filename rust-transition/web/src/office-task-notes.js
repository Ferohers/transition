import { seatEase } from './office-motion.js';

// Display only. The ledger remains authoritative even during a walk.
// One assignment can use a character's arrival callback at a time.
export function taskNoteTrips({ stops, acquire, release, repaint, progress, draw, sharedSeat, finishingCoffee }) {
  // Preserve the order of simultaneous assignments, including multiple
  // jobs owned by one person. Only the head job can control that sprite.
  const trips = new Map();
  const active = actor => {
    for (const trip of trips.values()) if (trip.actor === actor) return trip;
  };
  let filed = null;
  // Only rebuild the boards when the note changes surfaces. The sprite
  // layer handles the intervening walk, reach and filing animation.
  function surface({ phase, pickup }) {
    if (phase === 'waiting') return pickup ? 'pin' : 'desk';
    if (phase === 'approach' || phase === 'reach') return 'pin';
    if (phase === 'working' || phase === 'return') return 'desk';
    if (phase === 'landed') return 'tray';
    return 'hand';
  }
  function setPhase(trip, phase, label = '') {
    const before = surface(trip);
    trip.phase = phase;
    trip.age = 0;
    if (trip.demo && label) progress(label);
    if (before !== surface(trip)) repaint();
  }
  function finish(trip, resume = true) {
    trips.delete(trip.id);
    if (trip.person) {
      if (trip.demo) trip.person.glowOn = false;
      trip.person.arrivalCallback = null;
      draw(trip.person, null);
      if (resume) release(trip.person);
    }
    if (trip.demo) progress('');
    repaint();
  }
  function walk(trip, destination, phase, arrival, label) {
    setPhase(trip, phase, label);
    trip.person.walkToAndThen(destination, () => {
      if (trips.get(trip.id) !== trip || trip.phase !== phase) return;
      if (arrival !== 'working') trip.person.faceDirection('up');
      else if (trip.seat) {
        trip.person.sitInPlace(trip.seat.facing, trip.seat.chair);
        trip.person.glowOn = true;
      } else trip.person.sitAtDesk(true);
      setPhase(trip, arrival, arrival === 'working' ? 'Working' : '');
    }, trip.demo);
    if (trip.demo && phase === 'approach') trip.person.glowOn = true;
  }
  function start({ id, actor, from, done }, demo = false) {
    if (!stops || !actor || !id) return false;
    const old = trips.get(id);
    if (old?.actor === actor && (!old.done || done)) {
      // A short job may finish before the first walk ends.
      if (done) old.done = true;
      return true;
    }
    if (old) finish(old);
    if (demo) filed = null;
    const source = from === 'blocked' ? 'blocked' : 'todo';
    const waitingForCup = demo && finishingCoffee?.(actor);
    const trip = { id, actor, source, demo, done, waitingForCup, pickup: !done, person: null, phase: '', age: 0 };
    trips.set(id, trip);
    setPhase(trip, 'waiting', waitingForCup ? 'After coffee' : 'Picking up');
    return true;
  }
  function advance(trip, dt) {
    if (trip.phase === 'waiting') {
      if (active(trip.actor) !== trip) return;
      // A cup shares the hand and arrival callback with the note. Let the
      // coffee route finish before starting the missing-character timeout.
      if (finishingCoffee?.(trip.actor)) return;
      if (trip.pickup) {
        for (const other of trips.values()) {
          if (other.source === trip.source && ['approach', 'reach', 'take'].includes(other.phase)) return;
        }
      }
    }
    trip.age += dt;
    const { phase, person, source, age } = trip;
    if (age > 35 && phase !== 'working') return finish(trip);
    if (phase === 'waiting') {
      // The task event can precede the roster update and sprite load.
      const c = acquire(trip.actor, trip.demo);
      if (!c) {
        // Allow a little longer for a preview character to load.
        if (age > (trip.demo ? 8 : 5)) finish(trip);
        return;
      }
      trip.person = c;
      trip.seat = sharedSeat?.(c);
      trip.desk = trip.seat?.tile ?? c.getDeskTile();
      if (trip.pickup) walk(trip, stops[source], 'approach', 'reach', trip.waitingForCup ? 'Picking up' : '');
      else if (!trip.seat && c.isSittingAtDesk()) setPhase(trip, 'working');
      else walk(trip, trip.desk, 'return', 'working', 'To desk');
      return;
    }
    if (phase === 'reach' && age >= 0.45) setPhase(trip, 'take');
    else if (phase === 'take' && age >= 0.55) walk(trip, trip.desk, 'carry', 'working', 'To desk');
    else if (phase === 'working' && age >= (trip.demo ? 3.6 : 0.6)) {
      if (!trip.done && !trip.demo) return finish(trip);
      for (const other of trips.values()) {
        if (['deliver', 'file', 'landed'].includes(other.phase)) return;
      }
      walk(trip, stops.done, 'deliver', 'file', 'Filing');
    } else if (phase === 'file' && age >= 0.7) {
      if (trip.demo) filed = trip.id;
      setPhase(trip, 'landed', 'Filed');
    } else if (phase === 'landed' && age >= 0.85) return finish(trip);
    // Use the end of the existing desk interval. Never hold up filing.
    trip.finishing = trip.phase === 'working' && (trip.demo ? trip.age >= 3.04 : trip.done);
    draw(person, trip);
  }
  return {
    start,
    has: actor => !!active(actor),
    isDemo: actor => !!active(actor)?.demo,
    get active() { return trips.size > 0; },
    hasDemo: () => [...trips.values()].some(trip => trip.demo),
    update(dt) { for (const trip of trips.values()) advance(trip, dt); },
    cancel(actor, resume = true) {
      for (const trip of trips.values()) if (trip.actor === actor) finish(trip, resume);
    },
    clear() {
      filed = null;
      for (const trip of trips.values()) finish(trip);
    },
    reconcile(cards) {
      for (const trip of trips.values()) {
        if (trip.demo) continue;
        const card = cards.find(c => c.id === trip.id);
        const owner = card?.status === 'done' ? card.completedBy || card.assignee : card?.assignee;
        if (!card || card.stoppedAt || card.stopPending || owner !== trip.actor ||
            card.status !== (trip.done ? 'done' : 'doing')) finish(trip);
      }
    },
    // A note lives on exactly one surface. A carried note is painted by
    // the character layer and must be absent from the board and desk.
    project(cards) {
      if (!trips.size && !filed) return cards;
      const shown = [];
      for (const card of cards) {
        if (filed === card.id) {
          shown.push({ ...card, status: 'done' });
          continue;
        }
        const trip = trips.get(card.id);
        const place = trip && surface(trip);
        if (!trip || place === 'tray') shown.push(card);
        else if (place === 'pin')
          shown.push({ ...card, status: trip.source });
        else if (place === 'desk')
          shown.push({ ...card, status: 'doing', assignee: trip.actor });
      }
      return shown;
    },
  };
}

const ink = 0x392b31;

function check(g, x, y) {
  for (const [i, j] of [[-2, 0], [-1, 1], [0, 0], [1, -1], [2, -2]])
    g.rect(x + i, y + j, 1, 2).fill(0x185640);
}

export function paintSheet(g, x, y, paper, filing = false) {
  g.rect(x - 4, y - 5, 9, 10).fill(ink);
  g.rect(x - 3, y - 4, 7, 8).fill(filing ? 0xb6edb7 : paper);
  g.rect(x + 2, y - 4, 2, 2).fill(0xfffbe6);
  if (filing) check(g, x, y);
  else {
    g.rect(x - 2, y - 1, 5, 1).fill(ink);
    g.rect(x - 2, y + 1, 3, 1).fill(ink);
  }
}

// All dimensions are in the same unscaled pixels as the corkboard and sprites.
export function paintTaskNote(g, person, trip, board, counts, colors) {
  g.clear();
  const { phase, age, source } = trip;
  const filing = phase === 'deliver' || phase === 'file';
  const slot = Math.min(11, Math.max(0, counts[source] - Number(phase !== 'take')));
  const pinX = board.x + (source === 'blocked' ? 0 : 34) + 5 + slot % 4 * 7;
  const pinY = board.y + Math.floor(slot / 4) * 5;
  const trayX = board.x + 75;
  const trayY = board.y + 5 - Math.min(counts.done, 5) * 2;
  if (phase === 'landed') {
    const y = trayY - 7 - Math.round(age * 4);
    g.rect(trayX - 4, y - 4, 9, 9).fill(ink);
    g.rect(trayX - 3, y - 3, 7, 7).fill(0xb6edb7);
    check(g, trayX, y);
    return;
  }
  if (phase === 'reach' || (trip.demo && phase === 'approach')) {
    g.rect(pinX - 4, pinY - 4, 9, 8).stroke({ color: 0xfffbe6, width: 1 });
    return;
  }
  if (!filing && phase !== 'take' && phase !== 'carry') return;
  const p = person.getPixelPosition();
  const offset = person.carryOffset();
  const handX = p.x + Math.sign(offset.x) * 9;
  const handY = p.y + offset.y - Number(person.foot === 1);
  const t = phase === 'take' ? 1 - seatEase(age / .55) : phase === 'file' ? seatEase(age / .7) : 0;
  const x = Math.round(handX + ((filing ? trayX : pinX) - handX) * t);
  const y = Math.round(handY + ((filing ? trayY : pinY) - handY) * t - 7 * Math.sin(Math.PI * t));
  paintSheet(g, x, y, colors[source], filing);
}
