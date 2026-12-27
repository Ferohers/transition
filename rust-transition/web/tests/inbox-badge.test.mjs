import assert from 'node:assert/strict';
import test from 'node:test';
import { createTaskLedgerRefresh } from '../src/task-board.js';
import {
  localInboxTasks, cloudInboxTasks, countInboxQuestions, taskDisplayId,
  dismissalItems, dismissAllAtOnce, normalizeOptionsIndexed,
} from '../src/inbox-questions.js';

function openQuestions(tasks, ledgers) {
  const local = localInboxTasks(tasks);
  const cloud = cloudInboxTasks(ledgers);
  return { local, cloud, count: countInboxQuestions(local, cloud) };
}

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

test('local and remote cards sort by the newest open question without merging matching IDs', () => {
  const card = (id, askedAt) => ({ id, humanQA: [{ q: 'Confirm?', askedAt }] });
  const tasks = [card('old', '2026-10-10'), card('unknown', 'invalid'), card('new', '2026-11-01')];
  const questions = openQuestions(tasks, [
    { officeId: 'a', tasks: [tasks[0]] },
    { officeId: 'b', tasks: [card('old', '2026-12-01')] },
  ]);
  assert.deepEqual(questions.local.map(task => task.id), ['new', 'old', 'unknown']);
  assert.deepEqual(questions.cloud.map(task => task.officeId), ['b', 'a']);
  assert.equal(questions.count, 5);
  assert.equal(tasks[0].officeId, undefined);
  assert.equal(tasks[0].id, 'old');
});

test('grouped options preserve overrides, positions and display limits', () => {
  const grouped = normalizeOptionsIndexed({
    Priority: [' Now ', { label: 'Later', detail: ' Deferred ' }],
    Schedule: [{ label: '   ' }, { label: 'Tomorrow', detail: ' ' }],
  });
  assert.deepEqual(grouped, {
    options: [
      { label: 'Now', detail: 'Priority' },
      { label: 'Later', detail: 'Deferred' },
      { label: 'Tomorrow', detail: 'Schedule' },
    ],
    rawIndex: [0, 1, 3],
  });
  const long = { label: 'a'.repeat(201), detail: 'b'.repeat(2001) };
  const { options } = normalizeOptionsIndexed(Array(9).fill(long));
  assert.equal(options.length, 8);
  assert.equal(options[0].label.length, 200);
  assert.equal(options[0].detail.length, 2000);
  assert.equal(normalizeOptionsIndexed([...Array(64).fill(null), 'hidden']), undefined);
});

test('dismissal uses original question positions and normalized labels and counts tasks once', async () => {
  const options = [' A ', '', { label: ' B ' }];
  assert.deepEqual(normalizeOptionsIndexed(options).rawIndex, [0, 2]);
  const cards = [
    { id: 'specs', humanQA: [{ q: 'Repeat' }, { q: 'Repeat', options }, { q: 'Closed', a: 'yes' }] },
    { id: 'other', humanQA: [{ q: 'Still open?' }] },
    { id: 'done', status: 'done', humanQA: [{ q: 'Stale?' }] },
  ];
  const patches = task => dismissalItems(task, 'now');
  let sent;
  const result = await dismissAllAtOnce(cards, patches, items => {
    sent = items;
    return { ok: true, applied: ['specs'] };
  });
  assert.deepEqual(sent.map(({ id, patch }) => [id, patch.ref.nth, patch.ref.labels]), [
    ['specs', 0, []], ['specs', 1, ['A', 'B']], ['other', 0, []],
  ]);
  assert.deepEqual(result, { dismissed: 1, failed: 1 });
  const failed = await dismissAllAtOnce(cards, patches, async () => { throw new Error('offline'); });
  assert.deepEqual(failed, { dismissed: 0, failed: 2 });
});

test('generated question IDs use the translated label while regular task IDs stay visible', () => {
  assert.equal(taskDisplayId('ask-design-chick-mxeza2xx-out-926b416cff5d4c4f9720', 'Ask me'), 'Ask me');
  assert.equal(taskDisplayId('DESIGN-SPEC-01', 'Ask me'), 'DESIGN-SPEC-01');
});

test('task refreshes share one read and retry a read overtaken by a change', async () => {
  const reads = [];
  const api = {
    isWeb: true,
    hiveTasks: ({ fresh }) => new Promise(resolve => reads.push({ fresh, resolve })),
  };
  const applied = [];
  const refresh = createTaskLedgerRefresh(() => api, snapshot => applied.push(snapshot));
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

test('native task refresh reuses the last stamp and falls back to a complete snapshot', async () => {
  const stamps = [];
  const applied = [];
  const api = {
    hiveTasksSince: async stamp => {
      stamps.push(stamp);
      if (stamps.length === 1) return { stamp: 's1', tasks: [{ id: 'first' }] };
      if (stamps.length === 2) return { stamp: 's1' };
      throw new Error('incremental read unavailable');
    },
    hiveTasks: async () => ({ tasks: [{ id: 'second' }] }),
  };
  const refresh = createTaskLedgerRefresh(() => api, snapshot => applied.push(snapshot));
  for (let i = 0; i < 4; i++) await refresh();
  assert.deepEqual(stamps, ['', 's1', 's1', '']);
  assert.deepEqual(applied, [[{ id: 'first' }], { tasks: [{ id: 'second' }] }]);
});

test('web task revisions skip unchanged reads and survive a failed read or a new floor', async () => {
  const requests = [], applied = [];
  const replies = [{stamp:'a',tasks:[{id:'one'}]}, {stamp:'a'}, null, {stamp:'b',tasks:[]}];
  const api = {
    isWeb: true,
    hiveTasksSince: async stamp => { requests.push(stamp); return replies.shift(); },
    hiveTasks: () => assert.fail('unexpected full read'),
  };
  const refresh = createTaskLedgerRefresh(() => api, next => applied.push(next));
  for (let i = 0; i < 4; i++) await refresh(true);
  assert.deepEqual(requests, ['', 'a', 'a', 'a']);
  assert.deepEqual(applied, [[{id:'one'}], []]);
});

test('task refresh yields during an event storm without accepting superseded stamps', async () => {
  const stamps = [], applied = [];
  const api = {
    isWeb: true, hiveTasks: () => assert.fail(),
    hiveTasksSince: async stamp => {
      stamps.push(stamp);
      await Promise.resolve();
      if (stamps.length < 4) refresh(true);
      return { stamp: String(stamps.length), tasks: [stamps.length] };
    },
  };
  const refresh = createTaskLedgerRefresh(() => api, next => applied.push(next));
  const pending = refresh();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(stamps.length, 2);
  await pending;
  assert.deepEqual(stamps, ['', '', '', '']);
  assert.deepEqual(applied, [[4]]);
});
