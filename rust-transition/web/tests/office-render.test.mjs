import test from 'node:test';
import { bubbleText } from '../src/office-render.js';
import assert from 'node:assert/strict';
import { fitBubbleText, floorPackLoader, installCanvasDamage, nextFrameTime, sharedFrames, stationDepth, updatePanelLights, visibleAvatarFraction } from '../src/office-render.js';

test('bubbles omit emoji sequences and retain multilingual text and punctuation', () => {
  assert.equal(bubbleText('👩🏽‍💻 İstanbul 🇹🇷 مرحبا #3 1️⃣ ☕️'), 'İstanbul مرحبا #3');
  assert.equal(bubbleText('Done✅!'), 'Done!');
  assert.equal(bubbleText('🙌🏾'), '');
  assert.equal(bubbleText('A · سلام\u200cی\n$5 * 3'), 'A · سلام\u200cی\n$5 * 3');
});

test('short speech measures a whole line and restores normal wrapping for longer or active text', () => {
  let measured = 0;
  const label = {
    style: { wordWrap: true, wordWrapWidth: 120 },
    text: '',
    get width() {
      assert.equal(this.style.wordWrap, false);
      measured++;
      return this.text === '你好世界' ? 121 : 120;
    },
  };
  fitBubbleText(label, 'Günaydın!', 'below');
  assert.equal(label.text, 'Günaydın!');
  assert.equal(label.style.wordWrap, false);
  fitBubbleText(label, '你好世界', true);
  assert.equal(label.style.wordWrap, true, 'use the actual font width, including fallback glyphs');
  fitBubbleText(label, 'Hello!', true);
  assert.equal(label.style.wordWrap, false);
  fitBubbleText(label, 'Working', false);
  assert.equal(label.style.wordWrap, true, 'a shared bubble may switch back to work');
  for (const text of ['one\ntwo', 'trailing space ']) {
    fitBubbleText(label, text, true);
    assert.equal(label.style.wordWrap, true);
  }
  assert.equal(measured, 3);
});

test('seated canvas sprites keep the same chair edge through nods and partial seating', () => {
  for (const crop of [2, 5, 8]) {
    for (const nod of [-1, 0, 1]) {
      assert.equal(-32 + nod + 32 * visibleAvatarFraction(crop, nod, 32), -crop);
    }
  }
  assert.equal(visibleAvatarFraction(0, -1, 32), 1);
  assert.equal(visibleAvatarFraction(32, 1, 32), 0);
});

test('station panel animation reuses one texture and only repaints changed light frames', () => {
  let allocations = 0, writes = 0, updates = 0, redraws = 0;
  const pixels = { data: new Uint8ClampedArray(16) };
  const ctx = { putImageData(image) { assert.equal(image, pixels); writes++; } };
  const source = { resource: { getContext: () => ctx }, update() { updates++; } };
  const own = image => { assert.equal(image, pixels); allocations++; return { source }; };
  const group = { x: 4, y: 8, w: 2, lights: [{ x: 5, y: 9, h: 1 }] };
  const sprite = { onViewUpdate() { redraws++; } };
  const light = { group, sprite, pixels, shown: null };
  const color = (frame, offset) => frame === 'empty' ? 0x2a2e38 : 0xa6ffb7 + offset;
  for (let i = 0; i < 1000; i++) {
    const frame = i % 2 ? 0 : 'empty';
    updatePanelLights(light, frame, color, own);
    updatePanelLights(light, frame, color, own);
    assert.deepEqual([...pixels.data.slice(12)], i % 2 ? [166, 255, 184, 255] : [42, 46, 56, 255]);
  }
  assert.ok(pixels.data.slice(0, 12).every(v => !v));
  assert.deepEqual([allocations, writes, updates, redraws], [1, 999, 999, 999]);
});

test('floor pacing preserves fractional intervals at normal and reduced frame rates', () => {
  for (const hz of [60, 90, 120, 144]) {
    for (const fps of [30, 12]) {
      let last = 0, count = 0, previous = 0;
      for (let i = 1; i <= hz * 60; i++) {
        const now = Math.round(i * 10000 / hz) / 10;
        const next = nextFrameTime(last, now, 1000 / fps);
        if (next === null) continue;
        assert.ok(i - previous <= Math.ceil(hz / fps));
        previous = i;
        last = next;
        count++;
      }
      assert.equal(count, fps * 60);
    }
  }
});

test('a delayed frame drops missed deadlines without a burst or a clock reset', () => {
  const period = 1000 / 30;
  const resumed = nextFrameTime(0, 405, period);
  assert.equal(resumed, 400);
  assert.equal(nextFrameTime(resumed, 415, period), null);
  assert.equal(nextFrameTime(resumed, 433.3, period), 400 + period);
});

test('each costume lives until its last sprite or pending load releases it', () => {
  const freed = [];
  const acquire = sharedFrames(name => {
    const resource = { width: 126, height: 32, getContext() { return null; } };
    const source = { resource, destroy() { freed.push([name, 'atlas']); } };
    const texture = pose => ({
      source,
      destroy(withSource) {
        assert.equal(withSource, false);
        freed.push([name, pose]);
      },
    });
    const idle = texture('idle');
    const grid = [[idle, idle], [idle, texture('sit')]];
    grid.resource = resource;
    return grid;
  });
  const a = acquire('v1', 'original');
  const guest = acquire('v1', 'original');
  const changed = acquire('v2', 'new');
  assert.equal(guest, a);
  a.release();
  assert.deepEqual(freed, []);
  assert.equal(a.resource.width, 126);
  guest.release();
  assert.deepEqual(freed, [['original', 'idle'], ['original', 'sit'], ['original', 'atlas']]);
  assert.equal(a.resource.width, 0);
  assert.equal(a.resource.height, 0);
  const replacement = acquire('v1', 'original');
  assert.notEqual(replacement, a);
  changed.release();
  assert.equal(freed.length, 6);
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
    canvasContext: { activeContext: ctx }, resolution: 2,
    on(name, callback) { events[name] = callback; },
    off(name) { delete events[name]; },
    render(options) {
      paints.push([options, depth]);
      options.check?.(this.canvasContext);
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

test('partial updates skip distant drawings only on the main canvas', () => {
  const { renderer, stage, sprite, world } = scene();
  const neighbour = { ...sprite, uid: 3, x: 14 };
  const distant = { ...sprite, uid: 4, x: 110 };
  stage.children.push(neighbour, distant);
  renderer.render(stage);
  sprite.x += 2;
  sprite._didContainerChangeTick++;
  renderer.render({ container: stage, check(system) {
    assert.equal(system.outsideDamage(distant.uid), true);
    assert.ok(!system.outsideDamage(neighbour.uid));
    assert.ok(!system.outsideDamage(sprite.uid));
    assert.ok(!system.outsideDamage(404));
    const main = system.activeContext;
    system.activeContext = {};
    assert.ok(!system.outsideDamage(distant.uid));
    system.activeContext = main;
  } });
  assert.equal(renderer.canvasContext.outsideDamage, null);
  world.x++;
  renderer.render({ container: stage, check(system) { assert.equal(system.outsideDamage, null); } });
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
  assert.equal(renderer.canvasContext.outsideDamage, null);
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

test('station layers match a full depth sort through ties, chair crossings and cup changes', () => {
  const compare = (a, b) => a.foot - b.foot || a.rank - b.rank;
  const item = (foot, rank = 0) => ({ foot, rank, sprite: {} });
  const furniture = [item(3), item(1), item(2), { foot: 2, rank: 1, sprite: null }];
  const panels = [item(2), item(1, 0.25)];
  const fixed = [...furniture, ...panels].filter(it => it.sprite);
  const update = stationDepth(furniture, panels, compare);
  const original = fixed.map(it => it.sprite.zIndex);
  const mug = item(2);
  const cup = { sprite: {}, back: true };
  for (let i = 0; i <= 32; i++) {
    const people = [{ ...item(i / 8), id: 'a' }, { ...item(4 - i / 8), id: 'b' }];
    const mugs = new Map(i % 3 ? [['b', mug]] : []);
    const cups = new Map([['a', cup]]);
    cup.back = Boolean(i % 2);
    const expected = [...furniture, ...people, ...mugs.values(), ...panels].sort(compare)
      .flatMap(it => !it.sprite ? [] : it.id !== 'a' ? [it.sprite]
        : cup.back ? [cup.sprite, it.sprite] : [it.sprite, cup.sprite]);
    update(people, mugs, cups);
    const indices = expected.map(sprite => sprite.zIndex);
    assert.ok(indices.every((z, j) => Number.isFinite(z) && (!j || z > indices[j - 1])), 'step ' + i);
    assert.deepEqual(fixed.map(it => it.sprite.zIndex), original);
  }
});

test('Starhike rechecks only moved footprints and restores layered furniture on removal', async () => {
  const { stationFront, stationRect } = await import('../src/office-render.js');
  const seats = [{sprite:{x:1,y:0}}, {sprite:{x:21,y:0}}];
  let calls = 0;
  const front = stationFront([0,1,2], [[1],[],[]], (index, rect) => {
    calls++;
    return rect.x <= index*10+1 && rect.x+rect.w > index*10+1;
  });
  const frame = () => Array.from(front(seats.map(s => stationRect(s,4,4))));
  assert.deepEqual(frame(),[true,true,true]);
  assert.equal(calls,6);
  assert.deepEqual(frame(),[true,true,true]);
  assert.equal(calls,6);
  seats[0].sprite.x = 14;
  assert.deepEqual(frame(),[false,false,true]);
  assert.equal(calls,9);
  seats.pop();
  assert.deepEqual(frame(),[false,false,false]);
  assert.equal(calls,9);
});

test('teardown waits for renderer assignment, isolates failures and releases once', async () => {
  const { floorDisposer } = await import('../src/office-render.js');
  const calls = [];
  const canvas = { width: 800, height: 600 };
  const options = { children: true };
  const app = {
    get canvas() { return this.renderer.canvas; },
    ticker: { stop() { calls.push('stop'); } },
    __resize: { disconnect() { throw Error('disconnected'); } },
    __unannounce() { calls.push('unannounce'); },
    __free: [() => { throw Error('expired'); }, () => calls.push('free')],
    destroy(remove, flags) {
      calls.push([remove, flags]);
      throw Error('lost context');
    },
  };
  const dispose = floorDisposer(app, options);
  dispose();
  assert.deepEqual(calls, []);
  app.renderer = { canvas };
  dispose();
  dispose();
  assert.deepEqual(calls, ['stop', 'unannounce', 'free', [true, options]]);
  assert.deepEqual(canvas, { width: 0, height: 0 });
});

test('floor sizing preserves native scale and limits supersampling on large surfaces', async () => {
  const { floorResolution } = await import('../src/office-render.js');
  for (const dpr of [1, 1.25, 1.5, 2, 3]) {
    assert.equal(floorResolution(600, 400, 1, dpr), dpr);
    assert.equal(floorResolution(600, 400, 2, dpr), Math.max(2, dpr));
    assert.equal(floorResolution(1800, 1200, 1, dpr), Math.min(2, dpr));
  }
  const high = floorResolution(1164, 737, 2, 3);
  assert.ok(high >= 2 && high * high * 1164 * 737 <= 4194304);
});

test('speech placement reuses unchanged geometry and reacts to movement, resizing, hiding and removal', async () => {
  const { thoughtPlacement } = await import('../src/office-render.js');
  const update = thoughtPlacement();
  let calls = 0;
  const residents = new Map(Array.from({length:24}, (_, i) => [i, { character: {
    rect: { x: (i%4)*60, y: 40, w: 45, h: 12 },
    getThoughtLayout() { return this.rect; },
    setThoughtLift(px) { calls++; this.lift = px; },
  }}]));
  update(residents);
  assert.equal(calls, 24);
  assert.equal(residents.get(20).character.lift, 70);
  update(residents);
  assert.equal(calls, 24);
  const first = residents.get(0).character;
  first.rect = { ...first.rect, y: 28, h: 24 };
  update(residents);
  assert.equal(residents.get(20).character.lift, 82);
  first.rect = { ...first.rect, x: 500 };
  update(residents);
  assert.equal(residents.get(20).character.lift, 56);
  residents.get(4).character.rect = null;
  residents.delete(8);
  update(residents);
  assert.equal(residents.get(20).character.lift, 28);
});
