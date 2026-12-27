import test from 'node:test';
import assert from 'node:assert/strict';
import { taskNoteTrips } from '../src/office-task-notes.js';
import { floorEvents } from '../src/office-events.js';
import { floorClock } from '../src/office-motion.js';

const stops = { blocked: 'pink', todo: 'yellow', done: 'tray' };
const todo = Object.freeze({ id: 'poster', status: 'todo' });
const task = { ...todo, status: 'doing', assignee: 'editor' };
const done = { ...task, status: 'done', doneAt: 42 };
const trip = { id: task.id, actor: task.assignee, from: 'todo', done: false };

function office(sharedSeat = undefined, repaint = () => {}) {
  const labels = [], actions = [], people = new Map();
  const notes = taskNoteTrips({
    stops, sharedSeat, progress: label => labels.push(label), repaint, draw() {},
    acquire(actor) {
      if (actor === 'missing') return null;
      const c = {
        walkToAndThen(dest, cb) { actions.push(dest); this.arrivalCallback = cb; },
        getDeskTile: () => 'desk', isSittingAtDesk: () => false,
        sitInPlace(dir, chair) { actions.push([dir, chair]); },
        faceDirection(dir) { actions.push(dir); },
        sitAtDesk(work) { assert.ok(work); actions.push('sit'); },
      };
      people.set(actor, c);
      return c;
    },
    release() { actions.push('resume'); },
  });
  const events = floorEvents(() => assert.fail('duplicate completion'), notes.start);
  function sync(...cards) {
    events.tasks(cards);
    notes.reconcile(cards);
  }
  const arrive = (actor = 'editor') => people.get(actor).arrivalCallback();
  return { actions, labels, people, notes, sync, arrive };
}

test('a pickup repaints the pin once until it moves to the hand', () => {
  let paints = 0;
  const { notes, arrive } = office(undefined, () => paints++);
  notes.start(trip, true);
  notes.update(.1);
  arrive();
  assert.equal(paints, 1);
  notes.update(.46);
  notes.update(.56);
  assert.equal(paints, 2);
  arrive();
  assert.equal(paints, 3);
});

test('demo route comparisons score each tied resident at most once', async () => {
  const { pickDemoResident } = await import('../src/office-demo-boards.js');
  const ready = [3, 1, 1, 4, 5].map(distance => ({ distance }));
  const seen = new Set();
  const picked = pickDemoResident(ready, rt => {
    assert.ok(!seen.has(rt));
    seen.add(rt);
    return rt.distance;
  });
  assert.equal(picked, ready[1]);
});

test('preview moves one note from pin to hand, desk, hand and tray without changing the card', () => {
  const { notes, labels, actions, arrive } = office();
  const shown = () => notes.project([todo]);
  notes.start(trip, true);
  notes.update(.1);
  assert.deepEqual(shown(), [todo]);
  arrive();
  notes.update(.46);
  assert.deepEqual(shown(), []);
  notes.update(.56);
  arrive();
  assert.deepEqual(shown(), [task]);
  notes.update(3.7);
  assert.deepEqual(shown(), []);
  arrive();
  notes.update(.5);
  assert.deepEqual(shown(), []);
  notes.update(.21);
  notes.update(.9);
  assert.deepEqual(shown(), [{ ...todo, status: 'done' }]);
  assert.deepEqual(actions, ['yellow', 'up', 'desk', 'sit', 'tray', 'up', 'resume']);
  assert.deepEqual(labels, ['Picking up', 'To desk', 'Working', 'Filing', 'Filed', '']);
  assert.equal(notes.hasDemo(), false);
  notes.start(trip, true);
  assert.deepEqual(shown(), [todo]);
  notes.clear();
  assert.equal(notes.hasDemo(), false);
});

test('task delivery survives irregular rendering and suspensions without duplicate actions', () => {
  for (const rate of [10, 15, 24, 30, 60, 120, 0]) {
    const {notes, actions, people, labels} = office();
    const delta = floorClock();
    let seed = 1234;
    notes.start(trip, true);
    for (let frame = 0; notes.active && frame < 1200; frame++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const ms = rate ? 1000/rate : seed % 9 ? 10 + seed % 138 : 400 + seed % 5000;
      notes.update(delta(ms) / 1000);
      const c = people.get('editor');
      if (c?.arrivalCallback) {
        const arrive = c.arrivalCallback;
        c.arrivalCallback = null;
        arrive();
      }
    }
    assert.equal(notes.active, false);
    assert.deepEqual(actions, ['yellow', 'up', 'desk', 'sit', 'tray', 'up', 'resume']);
    assert.deepEqual(labels, ['Picking up', 'To desk', 'Working', 'Filing', 'Filed', '']);
  }
});

test('a fast completion during pickup still passes through the desk and gets filed once', () => {
  const { notes, sync, actions, arrive } = office();
  sync({ ...todo, status: 'blocked' });
  sync(task);
  notes.update(.1);
  sync(done);
  sync(done);
  assert.equal(notes.project([done])[0].status, 'blocked');
  arrive();
  notes.update(.5);
  notes.update(.6);
  arrive();
  assert.deepEqual(notes.project([done]), [{ ...task, doneAt: 42 }]);
  notes.update(.7);
  arrive();
  notes.update(.8);
  notes.update(1);
  sync(done);
  assert.deepEqual(actions, ['pink', 'up', 'desk', 'sit', 'tray', 'up', 'resume']);
  assert.deepEqual(notes.project([done]), [done]);
});

test('the desk retains an active task until a later confirmed completion', () => {
  const { notes, sync, actions, arrive } = office();
  sync(todo);
  sync(task);
  notes.update(.1);
  arrive();
  notes.update(.5);
  notes.update(.6);
  arrive();
  notes.update(1);
  assert.equal(notes.has('editor'), false);
  assert.deepEqual(notes.project([task]), [task]);
  assert.ok(!actions.includes('tray'));
  sync(done);
  notes.update(.1);
  arrive();
  notes.update(.7);
  assert.equal(actions.at(-1), 'tray');
});

test('reassignment, removal, stops and missing sprites release walks and invalidate stale callbacks', () => {
  const { notes, sync, actions, people } = office();
  sync(todo);
  sync(task);
  notes.update(.1);
  const stale = people.get('editor').arrivalCallback;
  sync({ ...task, assignee: 'writer' });
  notes.update(.1);
  stale();
  assert.equal(notes.has('editor'), false);
  assert.equal(notes.has('writer'), true);
  sync({ ...task, assignee: 'writer', stopPending: true });
  assert.equal(notes.has('writer'), false);
  assert.deepEqual(actions, ['yellow', 'resume', 'yellow', 'resume']);
  sync();
  sync({ ...task, assignee: 'missing' });
  notes.update(6);
  assert.equal(notes.has('missing'), false);
  sync(task);
  notes.update(.1);
  notes.cancel('editor', false);
  assert.equal(people.get('editor').arrivalCallback, null);
  assert.equal(actions.at(-1), 'yellow');
});

test('agents take turns at one board and keep consecutive jobs for the same person', () => {
  const { notes, actions, arrive } = office();
  notes.start(trip);
  notes.start({ ...trip, id: 'tour', actor: 'writer' });
  notes.start({ ...trip, id: 'invite', from: 'blocked' });
  notes.update(.1);
  assert.deepEqual(actions, ['yellow']);
  arrive();
  notes.update(.5);
  notes.update(.6);
  assert.deepEqual(actions, ['yellow', 'up', 'desk', 'yellow']);
  arrive();
  notes.update(.7);
  assert.equal(actions.at(-1), 'pink');
  assert.ok(notes.has('writer'));
  notes.clear();
});

test('two finished jobs cannot use the tray at the same time', () => {
  const { notes, actions, arrive } = office();
  notes.start({ ...trip, done: true });
  notes.start({ ...trip, id: 'tour', actor: 'writer', done: true });
  notes.update(.1);
  arrive();
  arrive('writer');
  notes.update(1);
  assert.equal(actions.filter(a => a === 'tray').length, 1);
  arrive();
  notes.update(.8);
  notes.update(.9);
  assert.equal(actions.filter(a => a === 'tray').length, 2);
});

test('a resident working from a shared chair returns to that seat with the note', () => {
  const seat = { tile: 'aisle', chair: 'meeting', facing: 'down' };
  const { notes, actions, arrive } = office(() => seat);
  notes.start(trip);
  notes.update(.1);
  arrive();
  notes.update(.5);
  notes.update(.6);
  arrive();
  notes.update(1);
  assert.deepEqual(actions, ['yellow', 'up', 'aisle', ['down', 'meeting'], 'resume']);
});

test('the open sheet has the same yellow paper, folded corner and writing on the desk and in hand', async () => {
  const { paintTaskNote, paintSheet } = await import('../src/office-task-notes.js');
  const marks = [];
  const g = { clear() { marks.length = 0; }, rect(...rect) { return { fill(color) { marks.push([...rect, color]); } }; } };
  const colors = { todo: 0xf2df8a };
  const person = { getPixelPosition: () => ({ x: 0, y: 10 }), carryOffset: () => ({ x: 5, y: -10 }) };
  const render = phase => paintTaskNote(g, person, { phase, source: 'todo', age: 0 },
    { x: 0, y: 0 }, { todo: 1, done: 0 }, colors);
  render('carry');
  const inHand = marks.slice();
  assert.equal(inHand[1].at(-1), colors.todo);
  g.clear();
  paintSheet(g, 9, 0, colors.todo);
  assert.deepEqual(marks, inHand);
  render('deliver');
  assert.notEqual(marks[1].at(-1), colors.todo);
  assert.ok(marks.length > inHand.length);
});

test('demo trips rotate before reusing the closest desk and spare busy residents', async () => {
  const { pickDemoResident } = await import('../src/office-demo-boards.js');
  const residents = [{ distance: 1 }, { distance: 3 }, { distance: 2 }, { distance: 0, run: {} }];
  const pick = () => pickDemoResident(residents, p => p.distance);
  const sequence = Array.from({ length: 6 }, (_, i) => {
    const person = pick();
    person.lastDemo = i;
    return person.distance;
  });
  assert.deepEqual(sequence, [1, 2, 3, 1, 2, 3]);
  assert.equal(pickDemoResident([], () => 0), undefined);
});

test('demo prefers a free resident even when the last assignee is the only one free', async () => {
  const { pickDemoResident } = await import('../src/office-demo-boards.js');
  const free = { lastDemo: 10 };
  const washing = { run: { phase: 'washing' } };
  assert.equal(pickDemoResident([washing, free], () => 1), free);
  assert.equal(pickDemoResident([washing], () => 1), washing);
});

test('the note waits for washing, the walk back and placement without expiring', () => {
  for (const demo of [true, false]) {
    let coffee = true;
    const labels = [];
    const actions = [];
    const notes = taskNoteTrips({
      stops, repaint() {}, draw() {}, release() {}, progress: label => labels.push(label),
      finishingCoffee: id => coffee && id === trip.actor,
      acquire: () => ({ getDeskTile: () => 'desk', walkToAndThen: dest => actions.push(dest) }),
    });
    notes.start(trip, demo);
    for (let i = 0; i < 120; i++) notes.update(.1);
    assert.deepEqual(actions, []);
    assert.deepEqual(notes.project([todo]), [todo]);
    assert.deepEqual(labels, demo ? ['After coffee'] : []);
    coffee = false;
    notes.update(.1);
    assert.deepEqual(actions, ['yellow']);
    assert.deepEqual(labels, demo ? ['After coffee', 'Picking up'] : []);
    notes.clear();
  }
});

test('a temporarily unavailable preview character can load before pickup', () => {
  let loading = true;
  const labels = [];
  const notes = taskNoteTrips({
    stops, repaint() {}, draw() {}, release() {}, progress: label => labels.push(label),
    acquire: () => loading ? null : { getDeskTile: () => 'desk', walkToAndThen() {} },
  });
  notes.start(trip, true);
  for (let i = 0; i < 65; i++) notes.update(.1);
  assert.equal(notes.hasDemo(), true);
  loading = false;
  notes.update(.1);
  assert.deepEqual(labels, ['Picking up']);
  notes.clear();
  assert.equal(notes.hasDemo(), false);
});

test('demo selection protects a pair, avoids a repeat and lets speakers finish', async () => {
  const { pickDemoResident } = await import('../src/office-demo-boards.js');
  const speaker = { conversation: {}, distance: 2 };
  const other = { distance: 3 };
  assert.equal(pickDemoResident([speaker, other], rt => rt.distance), other);
  assert.equal(pickDemoResident([speaker], () => 0), speaker);
  const attendee = { brk: { place: 'meeting' }, distance: 1 };
  assert.equal(pickDemoResident([attendee, other], rt => rt.distance, true), other);
  other.lastDemo = 42;
  assert.equal(pickDemoResident([attendee, other], rt => rt.distance, true), attendee);
});

test('a ready resident takes priority over rotating to a speaker or a coffee run', async () => {
  const { pickDemoResident } = await import('../src/office-demo-boards.js');
  const ready = { lastDemo: 42, brk: { place: 'meeting' } };
  const chat = { conversation: { start: 5 } };
  const coffee = { run: { phase: 'drinking' } };
  for (const protect of [true, false]) {
    assert.equal(pickDemoResident([chat, ready, coffee], () => 1, protect), ready);
  }
  assert.equal(pickDemoResident([ready, { distance: 1 }], () => 1, true).distance, 1);
});

test('when everyone is occupied a demo can leave a conversation before borrowing a full cup', async () => {
  const { pickDemoResident } = await import('../src/office-demo-boards.js');
  const cup = { run: { phase: 'drinking' } };
  const chat = { conversation: {}, lastDemo: 50 };
  assert.equal(pickDemoResident([cup, chat], () => 1), chat);
});

test('the sheet leaves the pin gently, meets the hand and settles in the tray', async () => {
  const { paintTaskNote } = await import('../src/office-task-notes.js');
  const person = { getPixelPosition: () => ({ x:100, y:50 }), carryOffset: () => ({ x:5, y:-10 }) };
  let center;
  const g = { clear() { center = null; }, rect(x,y) { center ??= [x+4,y+5]; return this; }, fill() {} };
  const at = (phase, age) => {
    paintTaskNote(g, person, { phase, source:'todo', age }, { x:0, y:0 }, { todo:0, done:0 }, { todo:1 });
    return center;
  };
  assert.deepEqual(at('take', 0), [39, 0]);
  assert.ok(at('take', .055)[0] < 43);
  assert.deepEqual(at('take', .55), at('carry', 0));
  assert.deepEqual(at('file', 0), at('deliver', 0));
  assert.ok(at('file', .63)[0] < 77);
  assert.deepEqual(at('file', .7), [75,5]);
});
