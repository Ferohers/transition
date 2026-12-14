import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');

function functionSource(name) {
  const declarations = [`\nfunction ${name}(`, `\nasync function ${name}(`];
  const start = declarations.map(declaration => bundle.indexOf(declaration)).find(index => index >= 0) ?? -1;
  assert.ok(start >= 0, `${name} exists in the Office UI`);
  const end = bundle.slice(start).search(/^}$/m);
  assert.ok(end > 0, `${name} has a complete function body`);
  return bundle.slice(start, start + end + 1);
}

const questionFunctions = [
  'taskClosedToQuestions', 'askClosed', 'isOpenAsk', 'openAskEntries', 'openQuestion$1',
  'openQuestion', 'waitsOnHuman$1', 'waitsOnHuman', 'askedAtMs', 'compareByNewestAsk',
  'useOpenInboxQuestions', 'countInboxQuestions',
].map(functionSource).join('\n');
const refresh = () => {};
const openQuestions = (tasks, ledgers) => runInNewContext(`${questionFunctions}\nuseOpenInboxQuestions(ledgers)`, {
  ledgers,
  useTaskLedger: () => ({ tasks, refresh }),
  reactExports: { useMemo: calculate => calculate() },
});

test('Inbox counts the same open cards shown in Ask me across office ledgers', () => {
  const ask = { q: 'Confirm the product specs', askedAt: '2026-12-07T15:43:00Z' };
  const local = { id: 'specs', status: 'blocked', humanQA: [ask] };
  const cloud = { id: 'specs', status: 'blocked', humanQA: [ask] };
  const localTasks = [
    { ...local, id: 'done', status: 'done' },
    { ...local, id: 'cancelled', status: 'cancelled' },
    { ...local, id: 'archived', status: 'archived' },
    { ...local, id: 'other-blocker', humanQA: [] },
    local,
  ];
  const ledgers = [{ officeId: 'research', tasks: [cloud] }, { officeId: 'offline', tasks: null }];

  const questions = openQuestions(localTasks, ledgers);
  assert.equal(questions.count, 2);
  assert.equal(questions.local[0], local);
  assert.equal(questions.cloud[0].officeId, 'research');
  assert.equal(questions.refresh, refresh);

  const answered = { ...local, humanQA: [{ ...ask, a: 'Confirmed' }] };
  const dismissed = { ...cloud, humanQA: [{ ...ask, dismissedAt: ask.askedAt }] };
  assert.equal(openQuestions([answered], ledgers).count, 1);
  assert.equal(openQuestions([answered], [{ officeId: 'research', tasks: [dismissed] }]).count, 0);
  assert.equal(openQuestions(null, []).count, 0);
});

test('Inbox counts individual open questions, including legacy unanswered entries', () => {
  const task = { status: 'blocked', humanQA: [
    { q: 'First?', a: null, dismissedAt: '' },
    { q: 'Second?', a: '   ' },
    { q: 'Answered', a: 'Yes' },
    { q: 'Dismissed', dismissedAt: '2026-12-07T15:00:00Z' },
    { q: ' ' },
    null,
  ] };
  const questions = openQuestions([task], []);
  assert.equal(questions.count, 2);
  assert.equal(questions.local.length, 1);
});

test('dismiss all sends every open question and counts each task once', async () => {
  const result = await runInNewContext(`${questionFunctions}\n${functionSource('askRef')}\n${functionSource('dismissalItems')}\n${functionSource('dismissAllAtOnce')}
    dismissAllAtOnce([task], task => dismissalItems(task, "now"), send)`, {
    task: { id: 'specs', humanQA: [{ q: 'Repeat' }, { q: 'Repeat' }, { q: 'Closed', a: 'yes' }] },
    askLabels: () => [],
    send: patches => {
      assert.equal(patches.length, 2);
      assert.equal(patches[0].patch.ref.nth, 0);
      assert.equal(patches[1].patch.ref.nth, 1);
      return { ok: true, applied: ['specs'] };
    },
  });
  assert.equal(result.dismissed, 1);
  assert.equal(result.failed, 0);
});

test('main Inbox and Ask me are wired to the shared count', () => {
  assert.match(functionSource('ProShell'), /openAskCount: openQuestions\.count/);
  assert.match(functionSource('ProShell'), /jsx\(InboxScreen, \{ places, openQuestions \}\)/);
  assert.match(functionSource('InboxScreen'), /count = openQuestions\.count/);
  assert.match(functionSource('ProSidebar'), /notice: s === "inbox" && openAskCount > 0/);
});

test('Inbox shows a dot and exposes the pending count with the sidebar expanded or collapsed', () => {
  const element = (type, props) => ({ type, ...props });
  const render = (collapsed, notice) => runInNewContext(`(${functionSource('NavRow')})(props)`, {
    props: { id: 'inbox', label: 'Inbox', collapsed, notice, active: true },
    ProIcon: 'ProIcon',
    jsxRuntimeExports: { jsx: element, jsxs: element, Fragment: 'Fragment' },
  });
  const notice = { label: '2 waiting' };
  const expanded = render(false, notice);
  const dot = expanded.children.at(-1).children.at(-1);
  assert.equal(dot['data-inbox-notice'], true);
  assert.equal(dot['aria-hidden'], true);
  assert.equal(dot.children, undefined);
  assert.equal(expanded['aria-current'], 'page');
  assert.equal(expanded['aria-label'], 'Inbox · 2 waiting');
  const collapsed = render(true, notice);
  assert.equal(collapsed.title, 'Inbox · 2 waiting');
  assert.equal(collapsed.children[1]['data-inbox-notice'], true);
  assert.equal(collapsed.children[1]['aria-hidden'], true);
  const empty = render(false);
  assert.equal(empty['aria-label'], undefined);
  assert.equal(empty.children.at(-1).children.at(-1), undefined);
});

test('generated question IDs use the translated label while regular task IDs stay visible', () => {
  const displayId = runInNewContext(`(${functionSource('taskDisplayId')})`);
  assert.equal(displayId('ask-design-chick-mxeza2xx-out-926b416cff5d4c4f9720', 'Ask me'), 'Ask me');
  assert.equal(displayId('DESIGN-SPEC-01', 'Ask me'), 'DESIGN-SPEC-01');
});

test('task refreshes share one read and retry a read overtaken by a change', async () => {
  const reads = [];
  const refresh = runInNewContext(`
    let inflight = null, refreshAfterInflight = false, ledger = null, raw = "", stamp$2 = "";
    ${functionSource('refreshTaskLedger')}
    refreshTaskLedger
  `, {
    window: { cth: {
      isWeb: true,
      hiveTasks: ({ fresh }) => new Promise(resolve => reads.push({ fresh, resolve })),
    } },
    take$1: snapshot => applied.push(snapshot),
  });
  const applied = [];
  const initial = refresh();
  assert.equal(refresh(), initial);
  assert.equal(refresh(true), initial);
  reads[0].resolve({ tasks: [{ id: 'stale' }] });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(reads.length, 2);
  assert.equal(reads[1].fresh, true);
  assert.equal(applied.length, 0);
  reads[1].resolve({ tasks: [{ id: 'new' }] });
  await initial;
  assert.equal(applied[0].tasks[0].id, 'new');
  const failed = refresh();
  reads[2].resolve(null);
  await failed;
  assert.equal(applied.length, 1);
});
