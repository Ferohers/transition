import test from 'node:test';
import assert from 'node:assert/strict';
import { layerCup, updateGestures } from '../src/office-gestures.js';
import { deskReviews, drawReview } from '../src/office-review.js';

test('a back-facing cup and its steam sit behind the body and return to the front on turning', () => {
  const body = {}, fx = {}, mask = {};
  const children = [body, fx, mask];
  let moves = 0;
  const container = { children, setChildIndex(child, i) {
    moves++;
    children.splice(children.indexOf(child), 1);
    children.splice(i, 0, child);
  }};
  layerCup(container, fx, true);
  layerCup(container, fx, true);
  assert.equal(children[0], fx);
  layerCup(container, fx, false);
  assert.equal(children[0], body);
  assert.equal(moves, 2);
});

function setup(report) {
  const make = (id, x) => {
    const c = {
      agentId: id, state: 'idle', chairSteps: [], isVisible: true, seatDirection: 'up',
      isSittingAtDesk: () => id === 'a', getTilePosition: () => ({x, y: 7}),
      getDeskTile: () => ({x, y: 7}), isCarryingCup: () => false, hasCupOnDesk: () => false,
      walkToAndThen(p, cb) { this.goal = p; this.arrivalCallback = cb; },
      faceDirection(d) { this.direction = d; },
      sprite: { setPose(p, nod) { this.pose = p; this.nod = nod; } },
    };
    return { character: c, mode: 'idle', brk: {phase: 'lingering', place: 'desk'}, satAt: 0 };
  };
  const a = make('a', 5), b = make('b', 8);
  a.screen = { setOn() {}, update(mode) { this.mode = mode; } };
  const restored = [], frames = [];
  const scene = deskReviews({
    people: [a,b], report, eligible: () => true, open: p => p.x === 4, depart: () => true,
    release: rt => { rt.brk = null; }, restore: rt => restored.push(rt),
    paint: review => frames.push(review?.age ?? null)
  });
  return { a, b, scene, restored, frames };
}

test('the visitor takes a clear side and the document waits for both people', () => {
  const {a,b,scene,restored,frames} = setup();
  scene.request();
  scene.update(1);
  assert.deepEqual(b.character.goal, {x:4,y:8});
  scene.update(3);
  assert.equal(frames.length, 0);
  b.character.arrivalCallback();
  scene.update(4);
  scene.update(6);
  updateGestures([a,b],6,null);
  assert.equal(a.screen.mode, 'review');
  assert.equal(b.character.direction, 'up');
  assert.equal(frames.at(-1),2);
  scene.update(14);
  assert.deepEqual(restored,[a,b]);
  assert.ok(!a.review && !b.review);
  assert.equal(frames.at(-1),null);
});

test('a real task preempts the review without a stale arrival or double restoration', () => {
  for (const role of ['a','b']) {
    const pair = setup();
    pair.scene.request();
    pair.scene.update(1);
    const arrive = pair.b.character.arrivalCallback;
    pair.scene.cancel(pair[role]);
    arrive();
    pair.scene.update(5);
    assert.deepEqual(pair.restored, [pair[role === 'a' ? 'b' : 'a']]);
    assert.ok(!pair.a.review && !pair.b.review);
    assert.equal(pair.b.character.direction, undefined);
  }
});

test('ordinary reviews rotate slowly, respect occupied hands and release both on timeout', () => {
  const {a,b,scene,restored} = setup();
  b.run = { phase: 'washing' };
  scene.update(40);
  assert.ok(!a.review);
  b.run = null;
  scene.update(46);
  assert.ok(a.review && b.review);
  scene.update(80);
  assert.deepEqual(restored,[a,b]);
  assert.ok(!a.review && !b.review);
});

test('the same draft goes to the host and returns marked, then clears', () => {
  const { a, b } = setup();
  a.character.sprite.container = {x: 40, y: 50};
  b.character.sprite.container = {x: 56, y: 61};
  const marks = [];
  const g = {
    clear() { marks.length = 0; },
    rect() { return this; },
    fill(color) { marks.push(color); },
  };
  const pair = {host: a, visitor: b, side: 1, age: 1};
  drawReview(g, pair);
  assert.ok(g.visible && !marks.includes(0xa33844));
  const hand = [pair.x, pair.y];
  pair.age = 5.5;
  drawReview(g, pair);
  assert.ok(pair.x < hand[0] && pair.y < hand[1]);
  pair.age = 8;
  drawReview(g, pair);
  assert.deepEqual([pair.x,pair.y],hand);
  assert.ok(marks.includes(0xa33844));
  drawReview(g, null);
  assert.equal(g.visible, false);
  assert.deepEqual(marks, []);
});

test('reduced motion cancels a requested review before arrival and leaves no pending replay', () => {
  const {a,b,scene,restored} = setup();
  scene.request();
  scene.update(1);
  const arrive = b.character.arrivalCallback;
  scene.reset(2);
  arrive();
  scene.update(4);
  assert.deepEqual(restored,[a,b]);
  assert.equal(b.character.direction, undefined);
});

test('a requested review waits for a free host and expires without borrowing a working resident', () => {
  const events = [];
  const {a,b,scene} = setup(phase => events.push(phase));
  a.run = {};
  scene.request(55);
  scene.update(56);
  scene.request(57);
  assert.ok(scene.waiting);
  scene.update(85);
  assert.equal(scene.waiting,false);
  assert.deepEqual(events,['waiting','unavailable']);
  assert.ok(!a.review && !b.review);
  a.run = null;
  scene.request(86);
  scene.update(86);
  assert.equal(scene.waiting,false);
  assert.equal(events.at(-1),'waiting');
  b.character.arrivalCallback();
  scene.update(88);
  scene.update(97);
  assert.deepEqual(events.slice(-3), ['waiting','started','completed']);
});
