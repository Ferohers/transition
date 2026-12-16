import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLEAR_ROWS,
  EXPIRE_OPTIONS,
  computeStreamModifiers,
  createAckPacer,
  encodeStreamKeyEvent,
  formatBytes,
  normalizeBrowserUrl,
  scaleStreamPoint, liveViewportSize,
} from '../src/agent-browser-settings.js';

test('formatBytes formats byte sizes cleanly', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(2048), '2.0 KB');
  assert.equal(formatBytes(3 * 1024 * 1024), '3.0 MB');
});

test('normalizeBrowserUrl prepends https and blocks non-http schemes', () => {
  assert.equal(normalizeBrowserUrl(''), '');
  assert.equal(normalizeBrowserUrl('linkedin.com'), 'https://linkedin.com');
  assert.equal(normalizeBrowserUrl('https://x.com/home'), 'https://x.com/home');
  assert.equal(normalizeBrowserUrl('file:///etc/passwd'), null);
  assert.equal(normalizeBrowserUrl('javascript:alert(1)'), null);
});

test('clear scopes and expiry options cover cookies, storage, history, downloads, and sessions', () => {
  assert.deepEqual(
    CLEAR_ROWS.map((r) => r.scope),
    ['cookies', 'storage', 'history', 'downloads', 'agent_sessions'],
  );
  assert.ok(EXPIRE_OPTIONS.some((o) => o.value === 365));
  assert.ok(EXPIRE_OPTIONS.some((o) => o.value === 0));
});

test('scaleStreamPoint scales CSS image coordinates into remote device pixels and clamps bounds', () => {
  const rect = { left: 100, top: 50, width: 640, height: 360 };
  const meta = { deviceWidth: 1920, deviceHeight: 1080 };
  assert.deepEqual(scaleStreamPoint(100, 50, rect, meta), { x: 0, y: 0 });
  assert.deepEqual(scaleStreamPoint(420, 230, rect, meta), { x: 960, y: 540 });
  assert.deepEqual(scaleStreamPoint(900, 900, rect, meta), { x: 1920, y: 1080 });
  assert.deepEqual(scaleStreamPoint(10, 10, rect, meta), { x: 0, y: 0 });
  assert.deepEqual(scaleStreamPoint(10, 10, { left: 0, top: 0, width: 0, height: 0 }, meta), { x: 0, y: 0 });
});

test('encodeStreamKeyEvent encodes printable keys, Enter, navigation keys, and modifiers', () => {
  assert.equal(computeStreamModifiers({ altKey: true, shiftKey: true }), 9);
  assert.equal(computeStreamModifiers({ ctrlKey: true, metaKey: true }), 6);

  const printable = encodeStreamKeyEvent({ key: 'a', code: 'KeyA', keyCode: 65 }, 'down');
  assert.equal(printable.type, 'input_keyboard');
  assert.equal(printable.eventType, 'keyDown');
  assert.equal(printable.text, 'a');
  assert.equal(printable.modifiers, 0);

  const enter = encodeStreamKeyEvent({ key: 'Enter', code: 'Enter', keyCode: 13 }, 'down');
  assert.equal(enter.eventType, 'keyDown');
  assert.equal(enter.text, '\r');

  const arrow = encodeStreamKeyEvent({ key: 'ArrowDown', code: 'ArrowDown', keyCode: 40, shiftKey: true }, 'down');
  assert.equal(arrow.eventType, 'rawKeyDown');
  assert.equal(arrow.text, undefined);
  assert.equal(arrow.modifiers, 8);

  const up = encodeStreamKeyEvent({ key: 'a', code: 'KeyA', keyCode: 65 }, 'up');
  assert.equal(up.eventType, 'keyUp');
});

test('createAckPacer pauses acks when tab is hidden and flushes on return', () => {
  let hidden = false;
  const acked = [];
  const pacer = createAckPacer((seq) => acked.push(seq), () => hidden);

  pacer.onFrame(1);
  assert.deepEqual(acked, [1]);
  assert.equal(pacer.hasPending(), false);

  hidden = true;
  pacer.onFrame(2);
  pacer.onFrame(3);
  assert.deepEqual(acked, [1], 'hidden tab must hold ack to freeze server capture');
  assert.equal(pacer.hasPending(), true);

  hidden = false;
  pacer.onVisibilityChange();
  assert.deepEqual(acked, [1, 3], 'returning to tab flushes latest seq immediately');
  assert.equal(pacer.hasPending(), false);
});

test('full screen matches the available display ratio and maps clicks through letterboxing', () => {
  assert.deepEqual(liveViewportSize(1440, 850), {width: 1440, height: 850});
  assert.deepEqual(liveViewportSize(390, 844), {width: 390, height: 844});
  assert.deepEqual(liveViewportSize(5120, 2880), {width: 2560, height: 1440});
  assert.equal(liveViewportSize(0, 0), null);
  const meta = { deviceWidth: 1600, deviceHeight: 900 };
  const box = {left: 20, top: 10, width: 800, height: 800};
  assert.deepEqual(scaleStreamPoint(420, 185, box, meta), {x: 800, y: 0});
  assert.deepEqual(scaleStreamPoint(420, 635, box, meta), {x: 800, y: 900});
});

test('browser control reflects the active owner without implying authentication', async () => {
  const { browserControlLabel } = await import('../src/agent-browser-settings.js');
  assert.equal(browserControlLabel({operatorRunning:false, stats:{cookies:7}}, false), 'Browser closed');
  const session = {operatorRunning:true, control:'agent'};
  assert.equal(browserControlLabel(session, false), 'Agent in control');
  assert.equal(browserControlLabel(session, true), 'Live session');
  assert.equal(browserControlLabel({...session, control:'operator'}, false), 'Operator in control');
});

test('restore summary distinguishes saved records from usable entries', async () => {
  const { restoreSummary } = await import('../src/agent-browser-settings.js');
  const stats = { cookies:63, eligibleCookies:48 };
  assert.match(restoreSummary({stats}), /^48 of 63 .*expired and superseded/);
  assert.equal(restoreSummary({stats,operatorRunning:true}), '');
  assert.equal(restoreSummary({stats:{cookies:4,eligibleCookies:4}}), '');
  assert.match(restoreSummary({stats:{eligibleCookies:null}}), /could not verify/);
  assert.equal(restoreSummary({}), '');
});

test('native Firefox profiles allow cleanup even when the latest snapshot has no sites', async () => {
  const { restoreSummary } = await import('../src/agent-browser-settings.js');
  const stats = {nativeProfile:true, cookies:0, origins:0, cacheBytes:0};
  for (const scope of ['cookies','storage','history']) {
    assert.equal(CLEAR_ROWS.find(r => r.scope === scope).empty(stats), false);
  }
  assert.equal(restoreSummary({nativeProfile:true,stats:{cookies:5,eligibleCookies:2}}),'');
});
