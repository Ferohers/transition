import assert from 'node:assert/strict';
import test from 'node:test';
import { stationPath, stationReach } from '../src/station-routes.js';

function grid(...rows) {
  return { W: rows[0].length, H: rows.length, open: Uint8Array.from(rows.join(''), x => +(x === '.')) };
}

test('station routes and entrance flood agree at blocked corners and row boundaries', () => {
  const layout = grid('..#.', '.#..', '#...');
  const start = [0, 0], reachable = stationReach(layout, start);
  assert.deepEqual([...reachable], [1, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]);
  for (let y = 0; y < layout.H; y++) for (let x = 0; x < layout.W; x++) {
    assert.equal(!!stationPath(layout, start, [x, y]), !!reachable[y * layout.W + x]);
  }
  assert.ok(!stationReach(layout, null).some(Boolean));
  assert.ok(!stationReach(layout, [4, 0]).some(Boolean));
  assert.equal(stationPath(layout, [-1, 1], [3, 0]), null);
  assert.equal(stationPath(layout, start, [NaN, 1]), null);
});

test('station searches preserve aisle tie breaks and previously returned paths across new searches', () => {
  const layout = grid('.....', '..#..', '.....');
  const start = [0, 1], end = [4, 1];
  const first = stationPath(layout, start, end);
  for (let i = 0; i < 100; i++) {
    assert.deepEqual(stationPath(layout, end, end), [end]);
    assert.deepEqual(stationPath(layout, start, end), first);
    assert.equal(stationPath(layout, end, [2, 1]), null);
    assert.deepEqual(stationPath(layout, [0, 0], [1, 1]), [[0, 0], [1, 1]]);
  }
  assert.deepEqual(first, [[0, 1], [1, 0], [2, 0], [3, 0], [4, 1]]);
});

test('station routes use current obstacles and never keep results from another layout', () => {
  const open = grid('....'), blocked = grid('.#..');
  const start = [0, 0], goal = [3, 0];
  assert.equal(stationPath(open, start, goal).length, 4);
  assert.equal(stationPath(blocked, start, goal), null);
  open.open[2] = 0;
  assert.equal(stationPath(open, start, goal), null);
  open.open[2] = 1;
  assert.equal(stationPath(open, start, goal).length, 4);
});
