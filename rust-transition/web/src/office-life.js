import { isSleepingAgent, isStoppedAgent, isFloorWorking } from './office-agent-policy.js';

export const PRESET_COUNT = 24;
const looks = new WeakMap();

// Derive the same defaults in every view without saving a choice for the user.
export function floorCharacter(agent, roster) {
  if (agent.character) return agent.character;
  if (agent.isGod) return 'michael';
  let defaults = looks.get(roster);
  if (!defaults) {
    defaults = new Map();
    const claimed = new Set(roster.map(a => a.character).filter(Boolean));
    const ids = roster.filter(a => !a.isGod && !a.character).map(a => a.id).sort();
    for (const id of ids) {
      let hash = 0;
      for (const ch of id) hash = (31 * hash + ch.charCodeAt(0)) >>> 0;
      let slot = hash % PRESET_COUNT;
      for (let i = 0; i < PRESET_COUNT && claimed.has('preset:' + slot); i++) {
        slot = (slot + 1) % PRESET_COUNT;
      }
      const name = 'preset:' + slot;
      claimed.add(name);
      defaults.set(id, name);
    }
    looks.set(roster, defaults);
  }
  return defaults.get(agent.id) ?? 'jim';
}

// Display policy only. Never write an animation state back to the worker.
export function floorMode(agent) {
  if (isStoppedAgent(agent) || agent.exit || agent.backupPaused || agent.onHold || agent.waking) return 'quiet';
  if (isFloorWorking(agent.status) || agent.status === 'compacting') return 'busy';
  if (['waiting', 'blocked', 'looping', 'error', 'ghost'].includes(agent.status)) return 'attention';
  if (isSleepingAgent(agent)) return 'sleeping';
  return agent.status === 'idle' || agent.status === 'success' ? 'idle' : 'quiet';
}

export function restSeconds(sleeping, random = Math.random) {
  return (sleeping ? 90 : 45) * (1 + random());
}

export function seatFacing(map, { x, y }) {
  if (!map.isWalkable(x, y - 1)) return 'up';
  if (!map.isWalkable(x, y + 1)) return 'down';
  if (!map.isWalkable(x - 1, y)) return 'left';
  if (!map.isWalkable(x + 1, y)) return 'right';
  return 'up';
}

// The café's painted chair feet extend one tile beyond the seat. Keep
// walking on the aisle side of the seat until the final sit animation.
export function cafeSeats(map, names, available) {
  const seats = [];
  for (const name of names) {
    const p = map.getSpawnPoint(name);
    if (!p) continue;
    const { x, y } = p;
    if (!map.isWalkable(x, y)) {
      const near = map.gidAt('furniture-above', x, y) === 1650;
      const tile = { x, y: y + (near ? 1 : -1) };
      if (map.gidAt('furniture-below', x, y + 1) === 305 && available(tile))
        seats.push({ tile, chair: p, facing: near ? 'up' : 'down', spot: 'table', partner: -1 });
    } else if (available(p)) {
      // Other themes have freestanding seats with no separate chair art.
      seats.push({ tile: p, facing: seatFacing(map, p), spot: 'table', partner: -1 });
    }
  }
  for (const seat of seats) {
    const a = seat.chair ?? seat.tile;
    seat.partner = seats.findIndex(other => {
      const b = other.chair ?? other.tile;
      return a.x === b.x && Math.abs(a.y - b.y) === 2;
    });
  }
  return seats;
}

// The far row backs onto the wall. Enter from its ends instead of routing
// through the table. A shared approach is not a shared chair.
export function meetingSeats(map, available) {
  const zone = map.getZone('boardroom');
  if (!zone) return [];
  const seats = [];
  function add(dx, dy, gid, facing, approachX, approachY) {
    const chair = { x: zone.x + dx, y: zone.y + dy };
    const tile = { x: zone.x + approachX, y: zone.y + approachY };
    if (map.gidAt('furniture-below', chair.x, chair.y) !== gid || !available(tile)) return;
    seats.push({ tile, chair, facing, spot: 'meeting', partner: -1 });
  }
  for (const col of [3, 4, 2, 5]) {
    add(col, 3, 274, 'up', col, 4);
    add(col, 0, 257, 'down', col < 4 ? 1 : 8, col < 4 ? 0 : 1);
  }
  add(7, 1, 260, 'left', 8, 2);
  return seats;
}

// Stable across reloads and independent of a resident's outfit or display name.
// Trade up to ten percentage points between the two shared rooms.
export function cafePreference(id) {
  if (!id) return 0;
  let hash = 0;
  for (const letter of id) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  return ((hash >>> 0) % 21 - 10) / 100;
}

// Use elapsed animation time. Paused or hidden tabs never accumulate departures.
export function restPace() {
  let nextDeparture = 0;
  let nextGreeting = 0;
  return {
    depart(now) {
      if (now < nextDeparture) return false;
      nextDeparture = now + 3;
      return true;
    },
    greet(now) {
      if (now < nextGreeting) return false;
      nextGreeting = now + 15;
      return true;
    },
  };
}

// A desk resident keeps their place in line while all the chairs are taken.
// Compare the remaining durations, so a tie needs no new queue or timer.
export function nextDeparture(current, candidate, full) {
  if (candidate.timer > 0 || (full && candidate.spotIdx < 0)) return current;
  return !current || candidate.timer < current.timer ? candidate : current;
}

const initialRooms = ['meeting', 'meeting', 'table', 'table', 'desk', 'meeting', 'desk', 'table', 'meeting', 'desk', 'meeting', 'table', 'meeting', 'meeting', 'meeting', 'meeting'];

// A distant demo desk or a meeting invitation can be a full floor away.
// Keep the walk cycle matched to travel and leave short walks alone, capped
// at a brisk human stride instead of sprinting.
export function briskWalkRate(seconds) {
  return Math.min(1.25, Math.max(1, 1 + (seconds - 6) / 24));
}

export const MEETING_LEAD = 20;
const exchangeTime = 7;

// Count reservations, including people on their way. Leave enough time to
// cross the floor for a scheduled topic. Otherwise give the café a turn.
export function socialSeats(people, untilMeeting, cafeDue) {
  let meeting = 0, cafe = 0;
  for (const rt of people) {
    if (rt.mode !== 'idle' && rt.mode !== 'sleeping') continue;
    if (rt.brk?.place === 'meeting') meeting++;
    if (rt.brk?.place === 'cafe') cafe++;
  }
  const meetingDue = untilMeeting <= MEETING_LEAD;
  const target = meetingDue && meeting < 2 ? 'meeting' : cafeDue && cafe < 2 ? 'cafe' : null;
  return { meeting, cafe, target, meetingDue, cafeDue };
}

// Open an empty room with two people, preferably from the same area.
// A lone meeting guest is handled separately by loneMeetingAction.
export function inviteGroup(people, plan, room, now) {
  if (plan.target !== room || (room === 'meeting' && plan.meeting)) return [];
  const choices = people.filter(rt => !rt.conversation && rt.brk?.phase === 'lingering' &&
    rt.brk.place !== room && now - rt.satAt >= exchangeTime &&
    !(room === 'cafe' && rt.brk.place === 'meeting' && plan.meeting <= 2 &&
      (people.length >= 4 || plan.meetingDue)));
  const count = 2 - plan[room];
  if (choices.length < count) return [];
  const together = choices.filter(rt => rt.brk.place === 'cafe');
  if (count === 2 && together.length >= count) return together.slice(0, count);
  choices.sort((a, b) => Number(b.brk.place === 'desk') - Number(a.brk.place === 'desk'));
  return choices.slice(0, count);
}

// A pair waiting for a topic still needs enough time for the full reply.
// Freezing a shorter break would make both speakers permanently ineligible.
export function holdMeetingPair(visit, plan) {
  if (visit.place !== 'meeting' || !plan.meetingDue || plan.meeting !== 2) return;
  visit.timer = Math.max(visit.timer, exchangeTime + 1);
}

// Reserve only reachable seats. -1 means the resident's own claimed desk.
export function restSeat(spots, taken, initialRank = null, previous = null, random = Math.random, id = null, { needsChair = false, reserve = 0, prefer = null, allowMeeting = true } = {}) {
  const free = spots.map((_, i) => i).filter(i => !taken[i] && i !== previous);
  if (!needsChair && free.length <= reserve) return -1;
  let open = allowMeeting ? free : free.filter(i => spots[i].spot !== 'meeting');
  if (!open.length && needsChair) open = free;
  const roll = random();
  const requested = prefer === 'cafe' ? 'table' : prefer;
  const room = requested && open.some(i => spots[i].spot === requested) ? requested : initialRank === null
    ? (roll < 0.45 + cafePreference(id) ? 'table' : roll < 0.8 ? 'meeting' : 'desk')
    : initialRooms[initialRank] ?? 'desk';
  if (!needsChair && room === 'desk' && previous !== -1) return -1;
  const preferred = open.filter(i => spots[i].spot === room);
  const pool = preferred.length ? preferred : open;
  if (!pool.length) return needsChair && previous >= 0 && spots[previous] && !taken[previous] ? previous : -1;
  const pair = pool.find(i => taken[spots[i].partner]);
  if (pair !== undefined && (initialRank !== null || random() < 0.55)) return pair;
  return initialRank === null ? pool[Math.floor(random() * pool.length)] : pool[0];
}

// Invite while the first guest is still walking. An incoming partner prevents
// a second invitation, but only a seated partner ends the wait.
export function loneMeetingAction(people, now, chairFree, nearby = _person => true) {
  let guest, partner, incoming = 0, seated = 0;
  for (const p of people) {
    if (!p.brk || (p.mode !== 'idle' && p.mode !== 'sleeping')) continue;
    if (p.brk.place === 'meeting') {
      if (p.brk.phase !== 'lingering') {
        incoming++;
        continue;
      }
      seated++;
      if (seated === 1) guest = p;
      else {
        guest.brk.soloSince = undefined;
        p.brk.soloSince = undefined;
      }
    } else if (!partner && !p.conversation && p.brk.phase === 'lingering' &&
        now - p.satAt >= 7 && p.brk.timer > 10 && (chairFree || p.brk.spotIdx >= 0) && nearby(p)) partner = p;
  }
  if (seated > 1 || !seated && incoming !== 1) return null;
  if (guest) {
    guest.brk.soloSince ??= now;
    const waited = now - guest.brk.soloSince;
    if (!guest.character.standing && (waited >= 5 || (!incoming && !partner && waited >= 3))) {
      return { person: guest, join: false };
    }
    if (incoming || guest.brk.timer <= 10) return null;
  }
  return partner ? { person: partner, join: true } : null;
}

// Allow overlapping trips as the floor fills, never more than available mugs.
export function coffeeCapacity(resting, cups) {
  return resting ? Math.min(cups, 3, 1 + Math.floor(resting / 8)) : 0;
}

const stations = {
  toTray: 'tray', taking: 'tray', toTrayBack: 'tray', placing: 'tray',
  toMachine: 'machine', brewing: 'machine', toSink: 'sink', washing: 'sink',
};

export function coffeeStation(phase) {
  return stations[phase];
}

// Each room gets its own turn. Prefer the opposite chair, then the person
// who has gone longest without speaking. Work always preempts small talk.
export function conversationPair(people, spots, room) {
  const seated = people.filter(p => p.brk?.place === room && p.brk.phase === 'lingering' &&
    p.brk.timer > exchangeTime && (p.mode === 'idle' || p.mode === 'sleeping'));
  if (seated.length < 2) return null;
  seated.sort((a, b) => (a.lastSpoke ?? -1) - (b.lastSpoke ?? -1));
  const first = seated[0], opposite = spots[first.brk.spotIdx].partner;
  return [first, seated.find(p => p.brk.spotIdx === opposite) ?? seated[1]];
}

export const SEAT_LEG_CROP = 8;
const BACK_AISLE = 23; // Native pixels from the seated anchor to the top of the chair.

// The far row shares an aisle at each end. Walk behind the chair backs so
// the person in the outside chair stays visible as their neighbour passes.
export function chairPath(aisle, seat, facing) {
  if (facing !== 'down' || aisle.x === seat.x) return [aisle, seat];
  const y = seat.y - BACK_AISLE;
  return [aisle, { x: aisle.x, y }, { x: seat.x, y }, seat];
}

// Derive the mask from position, so even a mid-step reversal retraces it.
// In the far row the chair back hides the feet first. In the near row
// the chair faces away from us and the lap disappears at the table.
export function chairLegCrop(facing, seat, x, y, aisle = null) {
  if (x !== seat.x || facing === 'left') return 0;
  // Direct top-row entry (café) steps straight down into the chair; wait until
  // feet reach the chair backrest instead of cropping across the open aisle.
  const downStart = aisle?.x === seat.x ? seat.y - 16 : seat.y - BACK_AISLE;
  const depth = facing === 'down' ? y - downStart : Math.min(aisle?.y ?? Infinity, seat.y + 10) - y;
  return Math.min(SEAT_LEG_CROP, Math.max(0, Math.round(depth)));
}

// Visit every reachable fixture. Interleave the three planters and two bins
// with other stops instead of rolling again when a walker is busy.
export function errandRotation(spots, available) {
  const order = ['water', 'bin', 'dispenser', 'water', 'bin', 'fridge', 'water', 'shelf', 'window'];
  const byKind = new Map();
  spots.forEach((spot, i) => {
    if (spot.godOnly || !available(spot.stand)) return;
    if (!byKind.has(spot.kind)) byKind.set(spot.kind, []);
    byKind.get(spot.kind).push(i);
  });
  const cycle = order.filter(kind => byKind.has(kind));
  let turn = 0;
  return () => {
    if (!cycle.length) return -1;
    const options = byKind.get(cycle[turn++ % cycle.length]);
    const idx = options.shift();
    options.push(idx);
    return idx;
  };
}
