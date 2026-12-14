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
