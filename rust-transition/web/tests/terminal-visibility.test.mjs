import test from 'node:test';
import assert from 'node:assert/strict';
import { fitPreservingHistory, viewportState, turnDuration, watchViewport } from '../src/terminal-visibility.js';

test('stay above live output when reading and follow only from the bottom', () => {
  const active = { type: 'normal', baseY: 40, viewportY: 8 };
  let paints = 0;
  const entry = { term: { rows: 20, buffer: { active }, refresh: () => paints++,
    scrollToBottom: () => { active.viewportY = active.baseY; } }, fit: { fit: () => active.baseY++ } };
  fitPreservingHistory(entry);
  assert.equal(active.viewportY, 8);
  active.viewportY = active.baseY;
  fitPreservingHistory(entry);
  assert.equal(viewportState(active, 20), 'live');
  assert.equal(paints, 2);
  assert.equal(turnDuration(125000), '2:05');
  assert.equal(turnDuration(null), '');
});

test('new output clears on return and provider-owned scrolling stays separate', t => {
  const active = { type: 'normal', baseY: 40, viewportY: 8 };
  const states = [];
  let paint, write, scroll, disposed = 0;
  globalThis.requestAnimationFrame = fn => { paint = fn; return 1; };
  globalThis.cancelAnimationFrame = () => {};
  t.after(() => { delete globalThis.requestAnimationFrame; delete globalThis.cancelAnimationFrame; });
  const sub = { dispose() { disposed++; } };
  const stop = watchViewport({term: { buffer: {active}, rows: 24,
    onScroll(fn) { scroll = fn; return sub; }, onWriteParsed(fn) { write = fn; return sub; } }}, state => states.push(state));
  write(); write(); paint();
  active.viewportY = 40; scroll(); paint();
  active.type = 'alternate';
  active.getLine = () => ({ translateToString: () => 'Jump to latest ↓' });
  write(); paint();
  stop();
  assert.deepEqual(states, ['history', 'unread', 'live', 'provider']);
  assert.equal(disposed, 2);
});
