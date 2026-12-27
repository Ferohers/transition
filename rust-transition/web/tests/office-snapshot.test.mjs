import assert from 'node:assert/strict';
import test from 'node:test';
import { createOfficeSnapshot } from '../src/office-snapshot.js';

test('Office subscribers share a read and refresh on a change', async () => {
  let reads = 0;
  const snapshot = createOfficeSnapshot(async () => ++reads, { maxAge: 20000 });
  const left = [];
  const right = [];
  const stopLeft = snapshot.watch(value => left.push(value));
  const stopRight = snapshot.watch(value => right.push(value));
  try {
    assert.equal(await snapshot.get(), 1);
    assert.deepEqual(left, [1]);
    assert.deepEqual(right, [1]);
    snapshot.invalidate();
    snapshot.invalidate();
    assert.equal(await snapshot.get(), 2);
    assert.deepEqual(left, [1, 2]);
    assert.deepEqual(right, [1, 2]);
  } finally {
    stopLeft();
    stopRight();
  }
});

test('an event overtaking an Office read discards the obsolete reply', async () => {
  let reads = 0;
  let finishFirst;
  const snapshot = createOfficeSnapshot(() => {
    reads++;
    return reads === 1 ? new Promise(resolve => { finishFirst = resolve; }) : 'new';
  }, { maxAge: 20000 });
  const first = snapshot.get();
  assert.equal(snapshot.get(), first);
  await Promise.resolve();
  snapshot.invalidate();
  finishFirst('obsolete');
  assert.equal(await first, 'new');
  assert.equal(await snapshot.get(), 'new');
  assert.equal(reads, 2);
});

test('a failed Office refresh keeps the last snapshot and allows retry', async () => {
  let reads = 0;
  const snapshot = createOfficeSnapshot(async () => {
    if (++reads === 2) throw new Error('offline');
    return reads;
  }, { maxAge: 20000 });
  const values = [];
  const stop = snapshot.watch(value => values.push(value));
  try {
    await snapshot.get();
    await assert.rejects(snapshot.get(0), /offline/);
    assert.deepEqual(values, [1]);
    assert.equal(await snapshot.get(0), 3);
    assert.deepEqual(values, [1, 3]);
  } finally {
    stop();
  }
});

test('empty connected floors reuse background reads but explicit reads and events stay fresh', async () => {
  let now = 0, reads = 0, connected = true, live = [], fail = false;
  const snapshot = createOfficeSnapshot(async () => {
    reads++;
    if (fail) throw Error('offline');
    return live;
  }, { maxAge: 12000, now: () => now, idle: rows => connected && !rows.length });
  await snapshot.get();
  now = 15000;
  await snapshot.background();
  assert.equal(reads, 1);
  await snapshot.get();
  assert.equal(reads, 2, 'normal cache expiry still applies to explicit reads');
  now += 60000;
  await snapshot.background();
  assert.equal(reads, 3, 'missed events have a bounded fallback');
  connected = false;
  now += 4000;
  await snapshot.background();
  assert.equal(reads, 3, 'the terminal timer still shares recent reads');
  now += 8000;
  await snapshot.background();
  assert.equal(reads, 4);
  connected = true;
  snapshot.invalidate();
  live = ['worker'];
  assert.deepEqual(await snapshot.background(), live);
  now += 15000;
  await snapshot.background();
  assert.equal(reads, 6, 'active work keeps the normal cadence');
  live = [];
  await snapshot.get(0);
  fail = true;
  await assert.rejects(snapshot.get(0), /offline/);
  fail = false;
  await snapshot.background();
  assert.equal(reads, 9, 'a failed refresh retries at the next tick');
});

test('a burst yields after two reads and only publishes the final revision', async () => {
  let reads = 0;
  const seen = [];
  const snapshot = createOfficeSnapshot(() => {
    if (++reads < 4) snapshot.invalidate();
    return reads;
  }, { maxAge: 20000 });
  const stop = snapshot.watch(value => seen.push(value));
  try {
    const pending = snapshot.get();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(reads, 2);
    assert.deepEqual(seen, []);
    assert.equal(await pending, 4);
    assert.deepEqual(seen, [4]);
  } finally {
    stop();
  }
});
