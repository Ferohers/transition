import test from 'node:test';
import assert from 'node:assert/strict';
import { floorPackLoader, installCanvasDamage, sharedFrames } from '../src/office-render.js';

test('each costume lives until its last sprite or pending load releases it', () => {
  const freed = [];
  const acquire = sharedFrames(name => {
    const texture = pose => ({ destroy(source) { freed.push([name, pose, source]); } });
    const idle = texture('idle');
    return [[idle, idle], [idle, texture('sit')]];
  });
  const a = acquire('v1', 'original');
  const guest = acquire('v1', 'original');
  const changed = acquire('v2', 'new');
  assert.equal(guest, a);
  a.release();
  assert.deepEqual(freed, []);
  guest.release();
  assert.deepEqual(freed, [['original', 'idle', true], ['original', 'sit', true]]);
  const replacement = acquire('v1', 'original');
  assert.notEqual(replacement, a);
  changed.release();
  assert.equal(freed.length, 4);
  replacement.release();
});

function scene() {
  const paints = [], clips = [], events = {};
  let depth = 0;
  const ctx = {
    save() { depth++; }, restore() { depth--; },
    beginPath() {}, resetTransform() {}, rect(...args) { clips.push(args); }, clip() {},
  };
  const renderer = {
    canvasContext: {}, resolution: 2,
    on(name, callback) { events[name] = callback; },
    off(name) { delete events[name]; },
    render(options) {
      paints.push([options, depth]);
      if (options.fail) throw new Error('draw failed');
    },
  };
  const canvas = { width: 800, height: 600, getContext: () => ctx,
    addEventListener(name, callback) { events[name] = callback; }, removeEventListener(name) { delete events[name]; } };
  const world = { x: 0, y: 0, scale: { x: 1, y: 1 } };
  const sprite = {
    uid: 2, visible: true, children: [], renderPipeId: 'sprite', _didContainerChangeTick: 0, x: 10,
    getBounds() { return { minX: this.x, minY: 20, maxX: this.x + 5, maxY: 30 }; },
  };
  const stage = { once(name, cb) { events[name] = cb; }, uid: 1, visible: true, children: [sprite] };
  installCanvasDamage({ renderer, canvas, stage }, world);
  renderer.render(stage);
  return { renderer, stage, sprite, world, paints, clips, events };
}

test('Canvas skips unchanged frames and repaints old and new sprite bounds', () => {
  const { renderer, stage, sprite, paints, clips } = scene();
  renderer.render(stage);
  assert.equal(paints.length, 1);
  sprite.x = 30;
  sprite._didContainerChangeTick++;
  renderer.render(stage);
  assert.deepEqual(clips, [[17, 37, 56, 26]]);
  sprite.visible = false;
  renderer.render(stage);
  assert.deepEqual(clips[1], [57, 37, 16, 26]);
  stage.children.length = 0;
  renderer.render(stage);
  assert.equal(paints.length, 3);
});

test('Canvas restores the clip on failure and refreshes on camera or canvas reset', () => {
  const { renderer, stage, sprite, paints, world, events } = scene();
  sprite._didContainerChangeTick++;
  assert.throws(() => renderer.render({ container: stage, fail: true }), /draw failed/);
  const offscreen = { container: stage, target: {} };
  renderer.render(offscreen);
  assert.deepEqual(paints.at(-1), [offscreen, 0]);
  renderer.render(stage);
  world.x++;
  renderer.render(stage);
  events.resize();
  renderer.render(stage);
  events.contextrestored();
  renderer.render(stage);
  assert.deepEqual(paints.map(([, depth]) => depth), [0, 1, 0, 0, 0, 0, 0]);
  events.destroyed();
  assert.deepEqual(Object.keys(events), ['destroyed']);
});

test('returning to Starhike reuses only a successful built-in pack during a short visit', async () => {
  let loads = 0;
  const load = floorPackLoader(async id => {
    loads++;
    if (loads === 1) throw new Error('decode failed');
    return { pack: loads === 2 ? null : { id } };
  }, 0);
  await assert.rejects(load('starhike'), /decode failed/);
  assert.equal((await load('starhike')).pack, null);
  const [first, second] = await Promise.all([load('starhike'), load('starhike')]);
  assert.equal(first.pack.id, 'starhike');
  assert.equal(first, second);
  assert.equal(loads, 3);
  assert.notEqual(await load('custom'), await load('custom'));
  assert.equal(await load('starhike'), first);
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.notEqual(await load('starhike'), first);
});
