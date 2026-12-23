import test from 'node:test';
import assert from 'node:assert/strict';
import { stationTask } from '../src/office-station-task.js';

function fixture() {
  const seat = { x: 448, y: 226 };
  const p = { id: 'editor', seat, x: 448, y: 226, seated: true, status: 'quiet' };
  const crew = {
    t: 0, SM: { mugSpots: new Map() }, get: id => id === p.id ? p : undefined,
    send(id, order) { assert.equal(id, p.id); p.errand = order; p.seated = false; },
    recall(id, tag) { if (p.errand?.tag === tag) p.errand = null; }
  };
  const labels = [];
  const g = { clear(){}, rect(){return this;}, fill(){return this;}, stroke(){return this;} };
  const demo = stationTask(crew, g, g, text => labels.push(text));
  const agents = [{ id: 'editor', sleeping: true, status: 'sleeping' }];
  demo.sync(agents);
  demo.setCards([{id:'sample', status:'todo'}]);
  const step = (n = 1) => { for (let i=0; i<n; i++) demo.update(.05); };
  return { demo, p, labels, step, agents };
}

test('Starhike carries one sample from the wall to its seat, works and files it', () => {
  const { demo, p, labels, step, agents } = fixture();
  demo.run();
  demo.run();
  step();
  const pickup = p.errand.to;
  p.errand.there = true;
  step(25);
  assert.equal(labels.at(-1), 'To desk');
  assert.ok(p.resting);
  p.seated = true;
  step(2);
  assert.equal(labels.at(-1), 'Working');
  assert.ok(p.demoWork);
  step(61);
  assert.ok(p.finishing && p.demoWork, 'relax within the original work interval');
  step(17);
  assert.ok(!p.finishing && !p.demoWork);
  assert.notDeepEqual(p.errand.to, pickup);
  p.errand.there = true;
  step(35);
  assert.deepEqual(labels, ['Picking up', 'To desk', 'Working', 'Filing', 'Filed', '']);
  assert.equal(demo.cards()[0].status, 'done');
  assert.ok(!p.errand && !p.demoWork && !p.resting);
  assert.equal(agents[0].status, 'sleeping');
});

test('real work, removal, motion changes and board dismissal release the sample route', () => {
  for (const cancel of [d => d.sync([{ id: 'editor', status: 'working' }]), d => d.sync([]),
    d => d.clear(), d => d.setCards(null)]) {
    const {demo, p, labels, step} = fixture();
    demo.run();
    step();
    assert.ok(p.errand);
    cancel(demo);
    step(20);
    assert.equal(labels.at(-1), '');
    assert.ok(!p.errand && !p.resting && !p.demoWork);
  }
});
