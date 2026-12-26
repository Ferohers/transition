import test from 'node:test';
import assert from 'node:assert/strict';
import { growthMinutes, heapDetails, sampledSites, summarizeGrowth } from './floor-growth.mjs';

test('growth samples cover exactly 90 minutes and separate the final half hour', () => {
  assert.deepEqual(growthMinutes, Array.from({length: 19}, (_, i) => 5 * i));
  const rows = growthMinutes.map(minute => ({
    minute, pid: 12, seconds: minute * 60, wallMs: minute * 60000, networkData: 0,
    privateKiB: 100 + Math.min(60, minute) + (minute === 75 ? 200 : 0),
    types: { Text: { count: minute, bytes: 10 * minute } },
  }));
  const { warmup, steady } = summarizeGrowth(rows);
  assert.equal(warmup.changes.privateKiB, 60);
  assert.equal(steady.changes.privateKiB, 0);
  assert.equal(steady.medianPrivateKiB, 160);
  assert.deepEqual(steady.growingTypes, [{type: 'Text', bytes: 300, count: 30}]);
  assert.throws(() => summarizeGrowth(rows.slice(0, -1)), /incomplete/);
  for (const bad of [{pid: 21}, {wallMs: 6000000}, {networkData: 1}, {minute: 65}]) {
    assert.throws(() => summarizeGrowth([...rows.slice(0, -1), {...rows.at(-1), ...bad}]));
  }
});

test('page type sizes count live bytes once, separately from space capacity', () => {
  const root = 'blink_gc/main/heap/NormalPageSpace3';
  const attrs = {object_count:{value:'a'}, allocated_objects_size:{value:'180'}};
  const data = heapDetails({
    [root]: {attrs:{size:{value:'20000'},allocated_objects_size:{value:'300'}}},
    [root+'/pages/page_1/types/Node (3)']: {attrs},
    [root+'/pages/page_2/types/Node (3)']: {attrs},
    'blink_objects/blink_gc/Node': {attrs},
  });
  assert.deepEqual(data.types.Node, {count:20, bytes:768});
  assert.equal(data.spaces[root].bytes, 131072);
  assert.equal(data.spaces[root].liveBytes, 768);
});

test('allocation sites omit origins, queries, and sampled values', () => {
  const frame = { url: 'http://127.0.0.1:1234/assets/Example.js?secret=omit', lineNumber: 5, columnNumber: 2 };
  const leaf = {callFrame:frame, selfSize: 2048, children:[]};
  const sites = sampledSites({head:{selfSize:0, children:[leaf, leaf]}});
  assert.deepEqual(sites, [{site:'Example.js:6:3', bytes:4096}]);
});
