import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSessionBar, fitPreservingHistory, getTerminalRuntime, restartTerminalStream,
  sleepResidentTerminal, turnDuration, viewportState, watchViewport,
} from '../src/terminal-visibility.js';

test('the session bar leaves provider navigation in the terminal and keeps normal scrollback clickable', () => {
  for (const language of ['en', 'tr']) {
    const SessionBar = createSessionBar({
      React: {
        createElement: (type, props, ...children) => ({ type, props, children }),
        useState: initial => [initial], useRef: current => ({ current }), useEffect() {},
      },
      useTranslation: () => ({ t: () => 'Session', i18n: { language } }),
      useStore: () => undefined, phaseLabel: () => '',
    });
    const jump = () => {};
    const history = view => SessionBar({ view, jump }).children.find(el => el?.props?.['data-terminal-history']);
    assert.equal(history('provider'), undefined);
    for (const view of ['history', 'unread']) {
      assert.equal(history(view).type, 'button');
      assert.equal(history(view).props.onClick, jump);
    }
  }
});

test('terminal acquisition is synchronous, lazy and shared across renderer requests', () => {
  const instance = {};
  assert.equal(getTerminalRuntime(), undefined);
  assert.equal(getTerminalRuntime(() => instance), instance);
  assert.equal(getTerminalRuntime(() => assert.fail('duplicate initialization')), instance);
  assert.equal(getTerminalRuntime(), instance);
});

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

test('sleep stops output and a reused PTY resumes from a fresh cursor only while visible', () => {
  for (const [connected, hidden] of [[true, false], [true, true], [false, false]]) {
    const calls = [];
    const entry = {
      streamCursor: { sequence: 987 },
      host: { isConnected: connected },
      stopStream: () => calls.push('stop'),
      startStream() { calls.push(['start', this.streamCursor]); },
    };
    const store = { updateAgent: (id, patch) => calls.push([id, patch]) };
    sleepResidentTerminal(entry, store, 'designer');
    assert.deepEqual(calls, ['stop', ['designer', {
      sleeping: true, stopped: false, waking: false, status: 'sleeping', action: 'Sleeping',
    }]]);
    restartTerminalStream(entry, hidden);
    assert.deepEqual(entry.streamCursor, {});
    assert.deepEqual(calls.slice(2), connected && !hidden ? ['stop', ['start', {}]] : ['stop']);
  }
});
