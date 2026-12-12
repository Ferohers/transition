import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');
const responsiveCss = readFileSync(new URL('../assets/office-responsive.css', import.meta.url), 'utf8');
const compactOfficeJs = readFileSync(new URL('../src/compact-office.js', import.meta.url), 'utf8');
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

test('Compact Home removes dedicated floor header, floats zoom, and shows portrait rotate hint', () => {
  const homeStart = bundle.indexOf('\nfunction HomeScreen(');
  assert.ok(homeStart >= 0, 'HomeScreen exists');
  const homeEnd = bundle.indexOf('\nfunction useHomeBox(', homeStart);
  const homeBody = bundle.slice(homeStart, homeEnd);
  assert.doesNotMatch(homeBody, /compact-floor-header/);
  assert.match(homeBody, /data-floor-zoom/);
  assert.match(homeBody, /RotateOrientationNotice/);
  assert.match(homeBody, /setTimeout\(\(\)\s*=>\s*setRotateDismissed\(true\),\s*15e3\)/);
  assert.match(compactOfficeJs, /usePortraitOrientation/);
  assert.match(compactOfficeJs, /orientation: portrait/);
  assert.match(compactOfficeJs, /data-rotate-hint/);
  assert.match(compactOfficeJs, /usePhonePortraitBlocked/);
  assert.match(compactOfficeJs, /\(any-pointer: coarse\) and \(max-width: 680px\) and \(orientation: portrait\)/);
  assert.match(compactOfficeJs, /data-phone-portrait-gate/);
  assert.match(bundle, /if \(phonePortraitBlocked\) return .*PortraitOrientationGate/);
});

test('Compact responsive styles match warm-paper rail, proportional chat, and full-width landscape floor', () => {
  assert.match(responsiveCss, /\.office-shortcuts\s*\{[^}]*border-inline-end:\s*1px solid var\(--cth-ink-300\)/s);
  assert.doesNotMatch(responsiveCss, /\.compact-floor-header/);
  assert.doesNotMatch(responsiveCss, /minmax\(250px,\s*40%\)/);
  assert.doesNotMatch(responsiveCss, /\.topill[^}]*min-height:\s*44px/);
  assert.match(responsiveCss, /\[data-compact-office\]\s+\.cth-home\s+\.chat-dock\s*\{[^}]*--chat-write-height:/s);
  assert.match(responsiveCss, /--cth-bubble-max:\s*min\(65ch,\s*100%\)/);
  assert.match(responsiveCss, /\[data-task-board\][^}]*scroll-snap-type:\s*x proximity/s);
  assert.match(responsiveCss, /data-keyboard-open="true"/);
  assert.match(responsiveCss, /overscroll-behavior:\s*none/);
  assert.match(compactOfficeJs, /dataset\.keyboardOpen/);
  assert.match(bundle, /data-office-menu-close/);
  assert.match(bundle, /data-tasks-new/);
  assert.match(responsiveCss, /\[data-tasks-new\]\s*\{\s*order:\s*0;\s*\}/);
  assert.match(responsiveCss, /@container office \(max-width:\s*820px\)[^]*?\[data-hero-cast\]\s*\{\s*display:\s*none !important;/s);
  assert.match(responsiveCss, /:is\(\[data-memory-stage\],\s*\[data-advance-stage\]\)\s+button\s*\{[^}]*height:\s*30px/s);
  assert.match(responsiveCss, /:is\(\[data-memory-stage\],\s*\[data-advance-stage\]\)\s+button::after/s);
  assert.match(bundle, /data-stage-legend/);
  assert.match(bundle, /data-stage-status/);
});


test('Reset confirmation uses the Settings sheet and keeps the General pane mounted', () => {
  const settings = readFileSync(new URL('../assets/office-settings.js', import.meta.url), 'utf8');
  assert.match(settings, /confirming && jsxRuntimeExports\.jsx\(Sheet, \{ onClose: cancelReset, width: 520, zIndex: 320, label: resetTitle/);
  assert.match(settings, /children: \[body2, resetSheet\]/);
  assert.match(settings, /resetError && jsxRuntimeExports\.jsx\("div", \{ role: "alert"/);
  assert.doesNotMatch(settings, /: confirming \? .*settings\.resetConfirm/);
});
