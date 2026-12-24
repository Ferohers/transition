import test from 'node:test';
import assert from 'node:assert/strict';
import { bindFloorPointer, floorRoutes, floorTraffic, floorSpots, placeFloorTag, positionFloorTag } from '../src/office-traffic.js';

test('routes prefer an open lane, respect walls and allow a claimed destination', () => {
  const map = { width: 5, height: 3, isWalkable: (x, y) => x >= 0 && x < 5 && y >= 0 && y < 2 };
  const { path, index } = floorRoutes(map);
  const start = { x: 0, y: 0 }, end = { x: 4, y: 0 };
  const busy = new Set([1, 2, index(end)]);
  const route = path(start, end, busy);
  assert.deepEqual(route.map(index), [5, 6, 7, 8, 3, 4]);
  assert.equal(path(start, { x: 0, y: 2 }), null);
  assert.deepEqual(path(start, end).map(index), [1, 2, 3, 4]);
  assert.deepEqual(path(start, start), []);
});

test('walkers without a detour planner yield and cannot deadlock at a narrow door', () => {
  const traffic = floorTraffic(12);
  traffic.track('a', 0, 0);
  traffic.track('b', 12, 0);
  assert.equal(traffic.hold('a', 1, 0, 0.1), true);
  assert.equal(traffic.hold('b', 13, 0, 0.1), false);
  for (let i = 0; i < 7; i++) assert.equal(traffic.hold('a', 1, 0, 0.1), true);
  assert.equal(traffic.hold('a', 1, 0, 0.1), false);
  traffic.forget('a');
  assert.equal(traffic.hold('b', 11, 0, 0.1), false);
});

test('floor labels share the renderer clock and detach when the floor changes', () => {
  let frame, count = 0;
  const spots = floorSpots(id => id, { add: cb => { frame = cb; } });
  assert.equal(spots('editor'), 'editor');
  const stop = spots.subscribe(() => count++);
  frame();
  assert.equal(count, 1);
  stop();
  frame();
  assert.equal(count, 1);
});

test('the reachability map excludes disconnected rooms and survives repeated routes', () => {
  const { path, reachable } = floorRoutes({ width: 3, height: 2, isWalkable: x => x !== 1 });
  const start = { x: 0, y: 0 }, beyond = { x: 2, y: 0 };
  const open = reachable(start);
  assert.equal(path(start, beyond), null);
  assert.equal(open(beyond), false);
  assert.equal(open({ x: 0, y: 1 }), true);
});

test('seated artwork does not block the next aisle, including the desk and café', () => {
  for (const [col, row, dy, cafe] of [[18, 13, 5], [10, 18, 5], [27, 15, 8, true], [28, 13, -8, true]]) {
    const traffic = floorTraffic(16 * .83);
    const px = col * 16 + 8, py = (row + 1) * 16;
    const y = py + Math.sign(dy) * 16;
    const sitter = { px, py, isSitting: () => true, sprite: { container: { x: px, y: py + dy } } };
    if (cafe) {
      sitter.py = y;
      sitter.chairRoute = [{ x: px, y }, { x: px, y: py + 8, footY: py }];
    }
    traffic.trackCharacter(sitter);
    for (let x = px - 16; x < px + 16; x++) {
      traffic.track('walker', x, y);
      assert.equal(traffic.hold('walker', x + 1, y, .02, () => false), false);
    }
    traffic.track('walker', px - 14, py);
    assert.equal(traffic.hold('walker', px - 12, py, .02, () => false), true);
  }
});

test('a walking resident detours quickly and yields only briefly at a pinch point', () => {
  const traffic = floorTraffic(13);
  traffic.track('resident', 0, 0);
  traffic.track('other', 13, 0);
  let tries = 0, delay = 0;
  while (traffic.hold('resident', 2, 0, .05, () => { tries++; return false; })) delay += .05;
  assert.equal(tries, 1);
  assert.ok(delay <= .2);
  assert.ok(traffic.offset('resident'));
});

test('the coffee tray can be reached from the kitchen without passing through diners', async () => {
  const { readFileSync } = await import('node:fs');
  const source = readFileSync(new URL('../assets/OfficeFloor-B_pXRTlb.js', import.meta.url), 'utf8');
  const map = JSON.parse(source.match(/const officeMapRaw = '(.*)'/)[1]);
  const cells = map.layers.find(l => l.name === 'collision').data;
  const { path, index } = floorRoutes({ ...map, isWalkable: (x, y) => !cells[map.width * y + x] });
  const [tray, stand, kitchen] = ['trayTile', 'trayStand', 'machineStand'].map(key => {
    const [, x, y] = source.match(new RegExp(key + ': { x: ([0-9]+), y: ([0-9]+) }'));
    return { x: +x, y: +y };
  });
  const diners = map.layers.find(l => l.name === 'spawn-points').objects.filter(o => o.name.startsWith('cafe-seat-'));
  assert.equal(diners.length, 4);
  const chairs = new Set(diners.map(o => index({ x: o.x / 16, y: o.y / 16 })));
  assert.equal(Math.abs(tray.x - stand.x) + Math.abs(tray.y - stand.y), 1);
  assert.ok(path(kitchen, stand, chairs));
});

test('a busy doorway never sends a resident around the building, but a short bypass is fine', () => {
  const { plan, index } = floorRoutes({ width: 9, height: 3, isWalkable: (x, y) => y !== 1 || x === 0 || x === 8 });
  const start = { x: 8, y: 0 }, goal = { x: 8, y: 2 }, chairs = new Set();
  const crowd = new Set([index({ x: 8, y: 1 })]);
  assert.equal(plan(start, goal, crowd, chairs).length, 2);
  assert.equal(plan(start, goal, crowd, chairs, 2), null);
  const open = floorRoutes({ width: 9, height: 3, isWalkable: () => true });
  const bypass = open.plan(start, goal, crowd, chairs, 2);
  assert.deepEqual(bypass.map(index), [7, 16, 25, 26]);
});

test('only a visible nameplate follows each step, hidden buttons retain pose and keyboard access', () => {
  let visible = false;
  const writes = [];
  const track = obj => new Proxy(obj, { set(o, k, v) { writes.push(k); o[k] = v; return true; } });
  const tag = {
    style: track({ setProperty(k, v) { this[k] = v; } }), dataset: track({}),
    toggleAttribute(k) { writes.push(k); }, matches: () => visible,
  };
  const a = { x: 8, y: 50, w: 30, h: 40, place: 'floor', seated: false, clouded: false };
  placeFloorTag(tag, a);
  assert.equal(tag.dataset.plate, 'paper');
  writes.length = 0;
  const b = { ...a, x: 9, y: 49 };
  placeFloorTag(tag, b, a);
  assert.deepEqual(writes, [], 'a hidden walker should not mutate CSS');
  visible = true;
  positionFloorTag(tag, b);
  assert.equal(tag.style.transform, 'translate(9px,49px)');
  assert.equal(tag.style['--tag-center'], '24px');
  writes.length = 0;
  placeFloorTag(tag, { ...b, y: 48 }, b);
  assert.deepEqual(writes, ['transform']);
  placeFloorTag(tag, { ...b, h: 31, seated: true, place: 'meeting' }, b);
  assert.equal(tag.dataset.plate, 'brass');
  assert.equal(tag.dataset.place, 'meeting');
  assert.equal(tag.style.height, '31px');
  placeFloorTag(tag, null, b);
  assert.equal(tag.style.display, 'none');
});

test('floor input follows live bounds, leaves empty floor alone and cancels stale taps', () => {
  const floor = new EventTarget();
  floor.closest = () => null;
  const layer = {
    parentElement: floor, contains: () => false,
    getBoundingClientRect: () => ({ left: 40, top: -10 }),
  };
  const boxes = new Map([['one', { x: 5, y: 10, w: 20, h: 20 }], ['two', null]]);
  const hovers = [], picks = [];
  const detach = bindFloorPointer(layer, boxes, id => boxes.get(id), id => hovers.push(id), id => picks.push(id));
  function send(type, clientX = 50, pointerType = 'touch') {
    const event = Object.assign(new Event(type), { clientX, clientY: 8, pointerType, button: 0, isPrimary: true });
    let stopped = false;
    event.stopPropagation = () => { stopped = true; };
    floor.dispatchEvent(event);
    return stopped;
  }
  send('pointermove');
  assert.deepEqual(hovers, []);
  assert.equal(send('pointerdown', 65), false);
  assert.equal(send('pointerdown'), true);
  assert.equal(send('touchstart'), true);
  send('pointercancel');
  send('click');
  assert.deepEqual(picks, []);
  send('pointerdown');
  boxes.set('two', { ...boxes.get('one') });
  send('click');
  assert.deepEqual(picks, [], 'a new arrival cannot inherit another resident’s press');
  send('pointerdown');
  send('click');
  assert.deepEqual(picks, ['two']);
  boxes.get('two').x += 50;
  send('pointermove', 50, 'mouse');
  send('pointermove', 100, 'mouse');
  assert.deepEqual(hovers, ['one', 'two']);
  detach();
  assert.equal(send('pointerdown'), false);
  send('click');
  assert.deepEqual(picks, ['two']);
});
