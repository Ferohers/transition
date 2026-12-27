import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { floorRoutes } from '../src/office-traffic.js';
import { cafeSeats, chairLegCrop, chairPath, errandRotation, conversationPair, floorCharacter, floorMode, meetingSeats, nextDeparture, PRESET_COUNT, restPace, restSeat, restSeconds } from '../src/office-life.js';

test('default outfits survive roster sorting and reserve manually selected presets', () => {
  const roster = [
    { id: 'god', isGod: true }, { id: 'custom', character: 'custom:kept' },
    { id: 'chosen', character: 'preset:0' },
    ...Array.from({ length: PRESET_COUNT - 1 }, (_, i) => ({ id: 'resident-' + i, name: 'Editor' })),
  ].map(Object.freeze);
  const reverse = roster.toReversed();
  const looks = roster.map(a => floorCharacter(a, roster));
  assert.deepEqual(looks.slice(0, 3), ['michael', 'custom:kept', 'preset:0']);
  assert.equal(new Set(looks).size, roster.length);
  assert.deepEqual(roster.map(a => floorCharacter(a, reverse)), looks);
});

test('only available residents can take an active break', () => {
  for (const status of ['idle', 'success']) assert.equal(floorMode({ status }), 'idle');
  for (const status of ['thinking', 'working', 'compacting']) assert.equal(floorMode({ status }), 'busy');
  for (const status of ['blocked', 'waiting', 'error', 'looping']) assert.equal(floorMode({ status }), 'attention');
  assert.equal(floorMode({ status: 'idle', sleeping: true }), 'sleeping');
  assert.equal(floorMode({ status: 'sleeping' }), 'sleeping');
  for (const flag of ['stopped', 'exit', 'onHold', 'backupPaused', 'waking']) {
    assert.equal(floorMode({ status: 'idle', [flag]: true }), 'quiet');
  }
  assert.equal(floorMode({ status: 'working', stopped: true }), 'quiet');
  assert.equal(floorMode({ status: 'stopped', sleeping: true }), 'quiet');
});

test('café diners enter from the aisle and crowd detours never cross the table or chairs', () => {
  const source = readFileSync(new URL('../assets/OfficeFloor-B_pXRTlb.js', import.meta.url), 'utf8');
  const map = JSON.parse(source.match(/const officeMapRaw = '(.*)'/)[1]);
  const layer = name => map.layers.find(l => l.name === name);
  const gidAt = (name, x, y) => layer(name).data[y * map.width + x];
  const isWalkable = (x, y) => !gidAt('collision', x, y);
  const getSpawnPoint = name => {
    const p = layer('spawn-points').objects.find(o => o.name === name);
    return { x: p.x / map.tilewidth, y: p.y / map.tileheight };
  };
  const { index, reachable, path, plan } = floorRoutes({ ...map, isWalkable });
  const start = getSpawnPoint('entrance');
  const seats = cafeSeats({ getSpawnPoint, gidAt, isWalkable },
    [1, 2, 3, 4].map(i => 'cafe-seat-' + i), reachable(start));
  assert.equal(seats.length, 4);
  assert.equal(new Set(seats.map(s => index(s.tile))).size, 4);
  const solid = new Set();
  for (const { tile, chair, facing, partner } of seats) {
    assert.deepEqual(tile, { x: chair.x, y: chair.y + (facing === 'up' ? 1 : -1) });
    assert.equal(seats[partner].chair.x, chair.x);
    assert.notEqual(seats[partner].facing, facing);
    const table = { x: chair.x, y: (chair.y + seats[partner].chair.y) / 2 };
    for (const p of [chair, table]) {
      solid.add(index(p));
      assert.equal(path(start, p), null);
    }
    const aisle = { x: tile.x * 16 + 8, y: tile.y * 16 + 16 };
    const end = { x: aisle.x, y: chair.y * 16 + 24 };
    assert.deepEqual(chairPath(aisle, end, facing), [aisle, end]);
    assert.equal(chairLegCrop(facing, end, aisle.x, aisle.y, aisle), 0);
    assert.equal(chairLegCrop(facing, end, end.x, end.y, aisle), 8);
  }
  assert.equal(solid.size, 6);
  const busy = new Set(seats.map(s => index(s.tile)));
  const stops = [start, ...seats.map(s => s.tile), { x: 31, y: 16 }, { x: 29, y: 14 }, { x: 26, y: 20 }];
  for (const from of stops) for (const to of stops) {
    const route = plan(from, to, busy, new Set());
    assert.ok(route && route.every(p => !solid.has(index(p))));
  }
});

test('all nine painted boardroom chairs have reachable approaches, including the end chair', () => {
  const source = readFileSync(new URL('../assets/OfficeFloor-B_pXRTlb.js', import.meta.url), 'utf8');
  const map = JSON.parse(source.match(/const officeMapRaw = '(.*)'/)[1]);
  const gidAt = (name, x, y) => map.layers.find(l => l.name === name).data[y * map.width + x];
  const reachable = floorRoutes({ ...map, isWalkable: (x, y) => !gidAt('collision', x, y) }).reachable({ x: 16, y: 20 });
  const room = { getZone: () => ({ x: 9, y: 3 }), gidAt };
  const seats = meetingSeats(room, reachable);
  assert.equal(seats.length, 9);
  assert.equal(new Set(seats.map(s => [s.chair.x, s.chair.y].join())).size, 9);
  assert.equal(seats.filter(s => s.facing === 'down').length, 4);
  assert.equal(seats.filter(s => s.facing === 'up').length, 4);
  assert.equal(seats.filter(s => s.facing === 'left').length, 1);
  for (const seat of seats) assert.ok(reachable(seat.tile));
  assert.equal(meetingSeats(room, t => t.x !== 10 && reachable(t)).length, 7);
  assert.deepEqual(meetingSeats({ ...room, gidAt: () => 0 }, reachable), []);
  assert.deepEqual(meetingSeats({ getZone: () => null }, reachable), []);
});

test('a crowded floor seats residents without desks before lending spare chairs', () => {
  const spots = Array.from({ length: 13 }, (_, i) => ({ spot: i < 4 ? 'table' : 'meeting', partner: -1 }));
  const taken = Array(13).fill(null);
  for (let rank = 0; rank < 24; rank++) {
    const overflow = rank >= 16;
    const idx = restSeat(spots, taken, rank, null, () => 0.99, null, { needsChair: overflow, reserve: 8 });
    if (overflow) assert.ok(idx >= 0, 'standing despite an empty chair');
    if (idx >= 0) {
      assert.ok(!taken[idx]);
      taken[idx] = String(rank);
    }
  }
  assert.equal(taken.filter(Boolean).length, 13);
});

test('first arrivals split across rooms, fill opposite seats, then fall back to their desks', () => {
  const spots = [{ spot: 'table', partner: 1 }, { spot: 'table', partner: 0 }, { spot: 'meeting', partner: -1 }];
  const taken = [];
  for (const [rank, expected] of [2, 0, 1, -1, -1].entries()) {
    const index = restSeat(spots, taken, rank);
    assert.equal(index, expected);
    if (index >= 0) taken[index] = 'agent-' + rank;
  }
  taken[2] = null;
  assert.equal(restSeat(spots, taken, null, -1, () => 0), 2);
  assert.equal(restSeat(spots, taken, null, 2, () => 0), -1);
});

test('long visits favor shared rooms and keep sleep quieter than idle', () => {
  const spots = [{ spot: 'table', partner: -1 }, { spot: 'meeting', partner: -1 }];
  const counts = [0, 0, 0];
  for (let i = 0; i < 100; i++) counts[1 + restSeat(spots, [], null, null, () => i / 100)]++;
  assert.deepEqual(counts, [20, 45, 35]);
  for (const sleeping of [false, true]) {
    assert.equal(restSeconds(sleeping, () => 0), sleeping ? 90 : 45);
    assert.equal(restSeconds(sleeping, () => 1), sleeping ? 180 : 90);
  }
});

test('residents keep a modest preference without overriding capacity or the last seat', () => {
  const seats = [{ spot: 'table', partner: -1 }, { spot: 'meeting', partner: -1 }];
  const shares = Array.from({ length: 32 }, (_, n) => {
    const id = 'resident-' + n;
    const seat = (roll, previous = null, taken = []) => restSeat(seats, taken, null, previous, () => roll, id);
    assert.equal(seat(0, 0), 1);
    assert.equal(seat(0, null, ['occupied']), 1);
    assert.equal(seat(0.9), -1);
    assert.equal(seat(0.45), seat(0.45));
    return Array.from({ length: 100 }, (_, i) => seat(i / 100)).filter(i => i === 0).length;
  });
  assert.ok(Math.min(...shares) >= 35 && Math.max(...shares) <= 56);
  assert.ok(Math.min(...shares) < 42 && Math.max(...shares) > 48);
});

test('a shared animation clock spaces departures and limits greetings independently per floor', () => {
  const floor = restPace();
  assert.equal(floor.depart(90), true);
  assert.equal(floor.depart(90), false);
  assert.equal(floor.greet(90), true);
  assert.equal(floor.depart(92.99), false);
  assert.equal(floor.depart(93), true);
  assert.equal(floor.greet(93), false);
  assert.equal(floor.greet(105), true);
  assert.equal(restPace().depart(90), true);
  assert.equal(floor.depart(600), true);
  assert.equal(floor.depart(600), false);
});

test('a full room releases a chair first, then admits the longest waiting desk resident', () => {
  const first = { spotIdx: -1, timer: -12 };
  const second = { spotIdx: -1, timer: -2 };
  const leaving = { spotIdx: 2, timer: -1 };
  const staying = { spotIdx: 3, timer: 15 };
  const waiting = [second, first, leaving, staying];
  assert.equal(waiting.reduce((a, b) => nextDeparture(a, b, true), null), leaving);
  assert.equal(waiting.reduce((a, b) => nextDeparture(a, b, false), null), first);
  assert.equal(nextDeparture(null, staying, false), null);
});

test('a resident without a desk keeps the last chair and never steals an occupied one', () => {
  const spots = [{ spot: 'meeting', partner: -1 }];
  assert.equal(restSeat(spots, [null], null, 0, Math.random, 'id', { needsChair: true }), 0);
  assert.equal(restSeat(spots, ['other'], null, 0, Math.random, 'id', { needsChair: true }), -1);
});

test('seated pairs take turns across rooms without talking over work or a departure', () => {
  const spots = [{ partner: 1 }, { partner: 0 }, { partner: 3 }, { partner: 2 }];
  const people = spots.map((_, spotIdx) => ({ mode: 'sleeping',
    brk: { spotIdx, place: spotIdx < 2 ? 'meeting' : 'cafe', phase: 'lingering', timer: 30 } }));
  assert.deepEqual(conversationPair(people, spots, 'meeting'), people.slice(0, 2));
  assert.deepEqual(conversationPair(people, spots, 'cafe'), people.slice(2));
  people[0].mode = 'busy';
  people[2].brk.phase = 'walking';
  assert.equal(conversationPair(people, spots, 'meeting'), null);
  people[0].mode = 'idle';
  people[1].brk.timer = 2;
  assert.equal(conversationPair(people, spots, 'meeting'), null);
});

test('boardroom exchanges never wait on a cafe turn, and pause for actual work', () => {
  const people = ['meeting', 'meeting', 'cafe', 'cafe'].map((place, i) => ({
    mode: 'idle', brk: { place, spotIdx: i, timer: 60, phase: 'lingering' },
  }));
  const seats = people.map((_, i) => ({ partner: i ^ 1 }));
  assert.deepEqual(conversationPair(people, seats, 'meeting'), people.slice(0, 2));
  people[1].mode = 'busy';
  assert.equal(conversationPair(people, seats, 'meeting'), null);
  assert.deepEqual(conversationPair(people, seats, 'cafe'), people.slice(2));
});


test('the far chair uses the back aisle in both directions', () => {
  const aisle = { x: 280, y: 80 }, seat = { x: 216, y: 72 };
  const path = chairPath(aisle, seat, 'down');
  assert.deepEqual(path, [aisle, { x: 280, y: 49 }, { x: 216, y: 49 }, seat]);
  assert.deepEqual(chairPath(aisle, seat, 'left'), [aisle, seat]);
});

test('legs tuck on the approach and uncover along the same path when a meeting is interrupted', () => {
  const seat = { x: 216, y: 72 };
  const crop = (dir, x, y) => chairLegCrop(dir, seat, x, y);
  assert.equal(crop('down', 200, 64), 0, 'the adjoining aisle is clear');
  assert.equal(crop('left', 216, 72), 0, 'end chair has its own seated artwork');
  for (const dir of ['down', 'up']) {
    const start = dir === 'down' ? 49 : 98;
    const stride = Math.sign(seat.y - start);
    const frames = Array.from({ length: Math.abs(seat.y - start) + 1 },
      (_, i) => crop(dir, seat.x, start + i * stride));
    assert.equal(frames[0], 0);
    assert.equal(frames.at(-1), 8);
    assert.deepEqual([...new Set(frames)], [0, 1, 2, 3, 4, 5, 6, 7, 8]);
    for (let i = 1; i < frames.length; i++) {
      assert.ok(frames[i] >= frames[i - 1] && frames[i] <= frames[i - 1] + 1);
    }
    if (dir === 'down') assert.equal(frames[8], 8, 'no feet over the chair back');
  }
  const cafeSeat = { x: 440, y: 232 }, cafeAisle = { x: 440, y: 208 };
  assert.equal(chairLegCrop('down', cafeSeat, 440, 212, cafeAisle), 0, 'open aisle above cafe chair keeps full legs');
  assert.equal(chairLegCrop('down', cafeSeat, 440, 220, cafeAisle), 4, 'tucks halfway into cafe chair');
  assert.equal(chairLegCrop('down', cafeSeat, 440, 224, cafeAisle), 8, 'fully tucked at cafe table rim');
});

test('plant and trash visits rotate among reachable public fixtures', () => {
  const spots = ['water', 'water', 'bin', 'bin', 'dispenser', 'water', 'fridge'].map((kind, stand) =>
    ({ kind, stand, godOnly: stand === 5 }));
  const next = errandRotation(spots, stand => stand !== 6);
  assert.deepEqual(Array.from({ length: 6 }, next), [0, 2, 4, 1, 3, 0]);
  assert.equal(errandRotation(spots, () => false)(), -1);
});

test('a lone resident prefers a café chair or a desk, even for the initial meeting slots', () => {
  const spots = [{ spot: 'meeting' }, { spot: 'meeting' }, { spot: 'table' }];
  for (const rank of [0, 1, null]) {
    const seat = taken => restSeat(spots, taken, rank, null, () => .6, 'only', { allowMeeting: false });
    assert.equal(seat([]), 2);
    assert.equal(seat([null, null, 'busy']), -1);
  }
});

test('a lone guest gets a partner or leaves, without cancelling a walk or interrupting work', async () => {
  const { loneMeetingAction } = await import('../src/office-life.js');
  const guest = { satAt: 0, mode: 'sleeping', character: { standing: false },
    brk: { place: 'meeting', phase: 'lingering', timer: 55 } };
  const buddy = { ...guest, brk: { ...guest.brk, place: 'cafe', spotIdx: 0 } };
  assert.equal(loneMeetingAction([guest], 1, true), null);
  assert.deepEqual(loneMeetingAction([guest], 9, true), { person: guest, join: false });

  guest.brk.phase = 'walking';
  assert.deepEqual(loneMeetingAction([guest, buddy], 12, true), { person: buddy, join: true });
  buddy.brk = { ...buddy.brk, place: 'meeting', phase: 'walking' };
  guest.brk = { ...guest.brk, phase: 'lingering', soloSince: undefined };
  assert.equal(loneMeetingAction([guest, buddy], 14, true), null);
  buddy.brk.phase = 'lingering';
  assert.equal(loneMeetingAction([guest, buddy], 18, true), null);
  buddy.mode = 'busy';
  assert.equal(loneMeetingAction([guest, buddy], 30, true), null);
  assert.deepEqual(loneMeetingAction([guest, buddy], 33, true), { person: guest, join: false });
});

test('a distant incoming partner cannot keep a lone guest waiting indefinitely', async () => {
  const { loneMeetingAction } = await import('../src/office-life.js');
  const guest = { mode: 'idle', satAt: 5, character: {}, brk: {
    place: 'meeting', phase: 'lingering', timer: 50, soloSince: 10 } };
  const incoming = { mode: 'idle', brk: { place: 'meeting', phase: 'walking' } };
  assert.equal(loneMeetingAction([guest, incoming], 11, true), null);
  assert.deepEqual(loneMeetingAction([guest, incoming], 15, true), { person: guest, join: false });
  guest.character.standing = true;
  assert.equal(loneMeetingAction([guest, incoming], 15, true), null);
});

test('coffee scales with resting residents and reserves each fixture through arrival', async () => {
  const { coffeeCapacity, coffeeStation } = await import('../src/office-life.js');
  assert.deepEqual([0, 4, 8, 16, 24].map(n => coffeeCapacity(n, 4)), [0, 1, 2, 3, 3]);
  assert.equal(coffeeCapacity(24, 1), 1);
  for (const phase of ['toTray', 'taking', 'toTrayBack', 'placing']) assert.equal(coffeeStation(phase), 'tray');
  for (const phase of ['toMachine', 'brewing']) assert.equal(coffeeStation(phase), 'machine');
  for (const phase of ['toSink', 'washing']) assert.equal(coffeeStation(phase), 'sink');
  assert.equal(coffeeStation('drinking'), undefined);
});

test('returning residents fill a café pair while leaving time to reach the next meeting', async () => {
  const { socialSeats } = await import('../src/office-life.js');
  const guest = place => ({ mode: 'idle', brk: { place, phase: 'lingering' } });
  const one = guest('meeting'), other = guest('cafe');
  const plan = (people, untilMeeting) => socialSeats(people, untilMeeting, true);
  assert.equal(plan([one, guest('meeting'), other], 40).target, 'cafe');
  assert.equal(plan([one, other], 10).target, 'meeting');
  assert.equal(plan([one, { ...one, mode: 'busy' }, other], 10).target, 'meeting');
  const walking = { mode: 'sleeping', brk: { place: 'meeting', phase: 'walking' } };
  assert.equal(plan([one, walking, other], 10).target, 'cafe');
  assert.equal(plan([one, walking, other, guest('cafe')], 10).target, null);
  const spots = [{spot:'meeting'}, {spot:'table'}];
  assert.equal(restSeat(spots, [], null, null, () => .99, 'x', { prefer: 'cafe' }), 1);
  assert.equal(restSeat(spots, [], null, null, () => .01, 'y', { prefer: 'meeting' }), 0);
});

test('invite two residents from the same room without taking a speaker or splitting an imminent meeting', async () => {
  const { inviteGroup, socialSeats } = await import('../src/office-life.js');
  const sitter = place => ({ mode: 'sleeping', satAt: 1, brk: { place, phase: 'lingering' } });
  const a = sitter('cafe'), b = sitter('cafe'), c = sitter('desk');
  const seats = [c, a, b];
  const plan = socialSeats(seats, 17, true);
  assert.deepEqual(inviteGroup(seats, plan, 'meeting', 22), [a, b]);
  a.conversation = {};
  assert.deepEqual(inviteGroup([a, b], plan, 'meeting', 22), []);
  const pair = [sitter('meeting'), sitter('meeting')];
  assert.deepEqual(inviteGroup(pair, socialSeats(pair, 13, true), 'cafe', 22), []);
  assert.deepEqual(inviteGroup(pair, socialSeats(pair, 50, true), 'cafe', 22), pair);
});

test('a short remaining break cannot strand two meeting guests below the threshold for a reply', async () => {
  const { holdMeetingPair, socialSeats } = await import('../src/office-life.js');
  const people = [0, 1].map(spotIdx => ({ mode: 'idle', brk: { place: 'meeting', phase: 'lingering', timer: 4, spotIdx } }));
  const seats = [{partner:1}, {partner:0}];
  holdMeetingPair(people[0].brk, socialSeats(people, 45, false));
  assert.equal(people[0].brk.timer, 4);
  for (const p of people) holdMeetingPair(p.brk, socialSeats(people, 1, false));
  assert.deepEqual(conversationPair(people, seats, 'meeting'), people);
});

test('long demo and invitation walks keep a bounded cadence without speeding up local steps', async () => {
  const { briskWalkRate } = await import('../src/office-life.js');
  assert.equal(briskWalkRate(3), 1);
  assert.equal(briskWalkRate(9), 1.125);
  assert.equal(briskWalkRate(40), 1.25);
});
