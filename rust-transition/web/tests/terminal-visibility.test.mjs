import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { createSessionBar, fitPreservingHistory, viewportState, turnDuration, watchViewport } from '../src/terminal-visibility.js';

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

test('the bundled terminal runtime initializes synchronously on demand and is shared', () => {
  const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');
  const start = bundle.indexOf('let terminalRuntime;');
  const end = bundle.indexOf('function isArabicCp(', start);
  assert.ok(start >= 0 && end > start);
  const runtime = runInNewContext(bundle.slice(start, end) + '\n({ initial: terminalRuntime, getTerminalRuntime })', {
    window: {}, self: {}, navigator: { language: 'en', userAgent: '', platform: '' }, document: {}, queueMicrotask,
  });
  assert.equal(runtime.initial, undefined);
  const first = runtime.getTerminalRuntime();
  for (const key of ['Terminal', 'FitAddon', 'UnicodeAddon', 'WebglAddon']) {
    assert.equal(typeof first[key], 'function');
  }
  assert.equal(runtime.getTerminalRuntime(), first);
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
