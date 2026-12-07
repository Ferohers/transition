import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');
const start = bundle.indexOf('\nfunction HomeUsageBoard(');
assert.ok(start >= 0, 'Home uses a dedicated read-only usage display');
const component = bundle.slice(start, bundle.indexOf('\n}', start) + 2);
const element = (type, props) => ({ type, ...props });
const text = node => (node?.children === undefined ? String(node ?? '') : [].concat(node.children).map(text).join(''));
const renderBoard = (own) => runInNewContext(`(${component})({ onWall: true })`, {
  useTranslation: () => ({ t: key => key }),
  useLimits: () => ({ own }),
  listOf: snapshot => snapshot?.engines ?? [],
  fullestWindow: engine => engine.windows[0],
  pctText: String,
  jsxRuntimeExports: { jsx: element, jsxs: element },
});

test('Home wall lists non-zero readings and renders blank paper at zero', () => {
  const board = renderBoard({ engines: [
    { engine: 'antigravity', windows: [{ usedPercent: 20 }] },
    { engine: 'opencode', windows: [{ usedPercent: 0 }] },
  ] });
  assert.equal(board.type, 'ul');
  assert.equal(board['data-floor-map'], true);
  assert.equal(board.onClick, undefined);
  assert.equal(board.children.map(row => row.type).join(' '), 'li li');
  assert.equal(board.children[0]['data-usage-blank'], true);
  assert.equal(board.children[0].children, null);
  assert.equal(text(board.children[1]), 'AG 20%');
  assert.equal(board.children.map(row => row.title).join(' / '), 'OpenCode 0% / Antigravity 20%');
});

test('Home wall keeps unread or unavailable usage distinct in aria-label', () => {
  for (const [snapshot, label] of [
    [null, 'pro.limits.checking'],
    [{ engines: [{ engine: 'opencode', failed: true, windows: [{ usedPercent: 10 }] }] }, 'pro.limits.notAvailable'],
  ]) {
    const board = renderBoard(snapshot);
    assert.ok(board.children.every(row => row['data-usage-blank'] === true && row.children === null));
    assert.ok(board.children.every(row => row['aria-label'].endsWith(label)));
  }
});

test('LimitsChip does not reference removed wall prop', () => {
  const chipStart = bundle.indexOf('\nfunction LimitsChip(');
  assert.ok(chipStart >= 0, 'LimitsChip function exists');
  const chipEnd = bundle.indexOf('\n}', chipStart);
  const chipBody = bundle.slice(chipStart, chipEnd + 2);
  assert.doesNotMatch(chipBody, /\bwall\b/);
});

test('Advance navigation shows a dot only when health needs attention', () => {
  const start = bundle.indexOf('trailing: s === "integrations"');
  assert.ok(start >= 0, 'the work navigation has a trailing status');
  const expression = bundle.slice(start + 'trailing: '.length, bundle.indexOf('\n            },', start));
  const render = advanceOverall => runInNewContext(expression, {
    s: 'advance',
    advanceOverall,
    jsxRuntimeExports: { jsx: element },
  });
  assert.equal(render('green'), undefined);
  assert.equal(render(undefined), undefined);
  assert.equal(render('yellow').style.background, 'var(--cth-status-waiting)');
  assert.equal(render('red').style.background, 'var(--cth-status-blocked)');
});
