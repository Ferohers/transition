import test from 'node:test';
import assert from 'node:assert/strict';
import { bindFloorEvents, demoFloorTheme, floorEvents, floorMotion, previewCrowd } from '../src/office-events.js';

function floor() {
  const played = [];
  const events = floorEvents(event => played.push(event));
  return { played, events };
}

const request = { id: 'msg-1', from: 'author', targets: ['editor'], act: 'request' };
const card = { id: 'task-1', assignee: 'editor', status: 'doing' };

test('one saved message reaches each real destination once, without exposing message text', () => {
  const { events, played } = floor();
  events.message({ ...request, id: undefined });
  events.message({ ...request, targets: 'editor' });
  events.message({ ...request, targets: ['editor', 'editor', null, 'author'], body: 'private' });
  events.message({ ...request, targets: ['editor', 'human'] });
  assert.deepEqual(played, [
    { from: 'author', to: 'editor', act: 'request', needsHuman: false },
    { from: 'author', to: 'human', act: 'request', needsHuman: false },
  ]);
});

test('only confirmed task changes earn a completion, attributed to the recorded finisher', () => {
  const { events, played } = floor();
  const done = { ...card, completedBy: 'writer', status: 'done', doneAt: '2026-12-20T13:00:00Z' };
  events.tasks([{ ...done, id: 'history' }, card]);
  events.tasks([card, { ...done, id: 'import' }]);
  events.message({ ...request, act: 'done' });
  assert.equal(played.length, 1);
  events.tasks([done]);
  events.tasks([{ ...done, title: 'renamed' }]);
  events.tasks([card]);
  events.tasks([done]);
  assert.deepEqual(played.slice(1), [{ to: 'writer', complete: true }]);
  events.tasks([card]);
  events.tasks([{ ...done, doneAt: '2026-12-20T13:10:00Z' }]);
  assert.equal(played.length, 3);
});

test('paused events advance the baseline silently, and reassignment does not credit the last owner', () => {
  const { events, played } = floor();
  events.tasks([card]);
  events.tasks([{ ...card, status: 'done' }], true);
  events.message(request, true);
  events.message(request);
  events.tasks([{ ...card, status: 'done' }]);
  events.tasks([card]);
  events.tasks([{ ...card, assignee: 'researcher', status: 'done' }]);
  assert.deepEqual(played, [{ to: 'researcher', complete: true }]);
});

test('floor follows moving recipients, honors interruptions, and disconnects cleanly', t => {
  globalThis.window = new EventTarget();
  globalThis.document = new EventTarget();
  globalThis.location = { hostname: 'example.org', search: '?floorDemo=1' };
  t.after(() => {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.location;
  });
  const motion = new EventTarget();
  const shown = [], reactions = [];
  let message, sync, cards = [card], status = 'idle', x = 10;
  class Effect {
    constructor(start, end, act, human, complete) {
      this.container = this;
      this.complete = complete;
      this.elapsed = 0;
      this.duration = complete ? 0 : .25;
    }
    update(dt, target) { this.target = target; this.elapsed += dt; }
    destroy() { this.destroyed = true; }
  }
  const binding = bindFloorEvents({
    api: { onHiveMessage(fn) { message = fn; return () => { message = null; }; } },
    layer: { addChild(item) { shown.push(item); } }, Envelope: Effect,
    landed: (id, done) => reactions.push([id,done]),
    previewTarget: () => 'god',
    anchor: id => id === 'editor' ? { x } : { x: 0 },
    agent: () => ({ status }), paused: () => false, motion,
    read: () => cards, board() {},
    watch(ms, fn) { sync = fn; return () => { sync = null; }; },
  });
  const demo = () => window.dispatchEvent(Object.assign(new Event('cth:demo-handoff'), {
    detail: { sample: 'complete', from: 'author', to: 'editor' },
  }));
  demo();
  assert.equal(shown.length, 0, 'Query string alone cannot enable samples on a deployed Office');
  message(request);
  x = 30;
  binding.update(0.1);
  assert.deepEqual(shown[0].target, { x });
  assert.deepEqual(reactions, []);
  binding.update(.16);
  binding.update(.1);
  assert.deepEqual(reactions, [['editor',false]]);
  cards = [{ ...card, status: 'done' }];
  sync();
  assert.ok(shown[0].destroyed && shown[1].complete);
  status = 'sleeping';
  binding.update(0.1);
  assert.ok(shown[1].destroyed);
  message({ ...request, id: 'msg-2' });
  motion.matches = true;
  motion.dispatchEvent(new Event('change'));
  assert.ok(shown[2].destroyed);
  message({ ...request, id: 'msg-3' });
  motion.matches = false;
  message({ ...request, id: 'msg-3' });
  assert.equal(shown.length, 3);
  location.hostname = '127.0.0.1';
  demo();
  assert.ok(shown[3].complete);
  binding.update(.02);
  assert.deepEqual(reactions, [['editor',false],['god',true]]);
  binding.destroy();
  assert.ok(shown[3].destroyed);
  assert.equal(message, null);
  assert.equal(sync, null);
  demo();
  assert.equal(shown.length, 4);
});


test('preview options respect system motion and never add addressable workers to the roster', t => {
  const media = Object.assign(new EventTarget(), { matches: true });
  globalThis.window = { matchMedia: () => media };
  globalThis.location = { hostname: 'example.org', search: '?floorDemo=1' };
  t.after(() => {
    delete globalThis.window;
    delete globalThis.location;
  });
  const agents = Object.freeze([{ id: 'god', isGod: true }, { id: 'editor', character: 'preset:1' }]);
  assert.equal(previewCrowd(agents, true), agents);
  assert.equal(floorMotion(), media);
  location.hostname = '127.0.0.1';
  const extra = previewCrowd(agents, true).slice(agents.length);
  assert.equal(extra.length, 23);
  assert.equal(new Set(extra.map(a => a.character)).size, 23);
  assert.ok(extra.every(a => a.previewGuest && !a.ptyId && a.character !== 'preset:1'));
  assert.equal(previewCrowd(agents, false), agents);
  const motion = floorMotion();
  motion.toggle();
  assert.equal(floorMotion().matches, true);
  motion.toggle();
  assert.equal(motion.matches, true);
  media.matches = false;
  assert.equal(motion.matches, false);
});

test('sample boards stay local and cover every board, including open questions', async t => {
  const { demoBoardCards } = await import('../src/office-demo-boards.js');
  const { waitsOnHuman, openQuestion } = await import('../src/inbox-questions.js');
  globalThis.location = { hostname: 'example.org', search: '?floorDemo=1' };
  t.after(() => { delete globalThis.location; });
  assert.equal(demoBoardCards(true), null);
  location.hostname = '127.0.0.1';
  location.search = '';
  assert.equal(demoBoardCards(true), null);
  location.search = '?floorDemo=1';
  assert.equal(demoBoardCards(false), null);
  const cards = demoBoardCards(true);
  assert.deepEqual(['blocked', 'todo', 'done'].map(status => cards.filter(c => c.status === status).length), [6, 9, 5]);
  const asks = cards.filter(waitsOnHuman);
  assert.equal(asks.length, 5);
  assert.ok(asks.every(c => c.status === 'blocked' && openQuestion(c).q.endsWith('?')));
  assert.equal(new Set(cards.map(c => c.id)).size, cards.length);
  assert.ok(cards.every(c => c.title && !c.assignee));
});

test('live board popup lists live cards, sorts completed newest-first, and supports jumping to full view', async t => {
  const { inspectLiveBoard } = await import('../src/office-demo-boards.js');
  const prevDoc = globalThis.document;
  t.after(() => { if (prevDoc === undefined) delete globalThis.document; else globalThis.document = prevDoc; });
  const makeEl = tag => {
    const el = {
      tag, dataset: {}, attrs: {}, children: [], textContent: '', className: '', open: false,
      setAttribute(k, v) { this.attrs[k] = v; },
      append(...nodes) { this.children.push(...nodes); },
      showModal() { this.open = true; },
      close() { this.open = false; this.onclose?.(); },
      remove() { this.removed = true; },
    };
    return el;
  };
  globalThis.document = { createElement: makeEl };
  const host = {
    children: [],
    querySelector() { return this.children.find(c => c.open) ?? null; },
    append(...nodes) { this.children.push(...nodes); },
  };
  const liveCards = [
    { id: 'HAR-1', status: 'done', title: 'Old done', completedAt: 10 },
    { id: 'HAR-2', status: 'done', title: 'New done', completedAt: 50 },
    { id: 'HAR-3', status: 'doing', title: 'Active task' },
    { id: 'HAR-4', status: 'blocked', title: 'Need input', humanQA: [{ q: 'Ship today?' }] },
  ];
  let opened = 0;
  inspectLiveBoard(host, 'done', liveCards, () => { opened++; });
  const doneDlg = host.children.at(-1);
  assert.equal(doneDlg.open, true);
  assert.equal(doneDlg.dataset.demoBoard, 'done');
  const items = doneDlg.children.find(c => c.tag === 'ul').children.map(li => li.textContent);
  assert.deepEqual(items, ['HAR-2 · New done', 'HAR-1 · Old done']);
  const openBtn = doneDlg.children[0].children[1].children[0];
  assert.equal(openBtn.textContent, 'Open Tasks');
  openBtn.onclick();
  assert.equal(opened, 1);
  assert.equal(doneDlg.removed, true);

  inspectLiveBoard(host, 'questions', liveCards, () => { opened++; });
  const askDlg = host.children.at(-1);
  assert.equal(askDlg.children[0].children[1].children[0].textContent, 'Open Inbox');
  const qItem = askDlg.children.find(c => c.tag === 'ul').children[0];
  assert.equal(qItem.textContent, 'HAR-4 · Need input');
  assert.equal(qItem.children[0].textContent, 'Ship today?');
  askDlg.close();
  assert.equal(askDlg.removed, true);

  inspectLiveBoard(host, 'todo', liveCards);
  const todoDlg = host.children.at(-1);
  const todoLi = todoDlg.children.find(c => c.tag === 'ul').children[0];
  assert.equal(todoLi.textContent, 'HAR-3 · Active task');
  assert.equal(todoLi.children[0].textContent, 'In progress');
  todoDlg.close();
  for (const count of [2000, 10000]) {
    const cards = Array.from({length: count}, (_, i) => ({
      status: 'done', title: 'İstanbul · مرحبا · ' + i, completedAt: String(1700000000000 + i),
    }));
    cards[0].completedAt = '2026-01-02T00:00:00Z';
    inspectLiveBoard(host, 'done', cards);
    const dialog = host.children.at(-1);
    const rows = dialog.children.find(c => c.tag === 'ul').children;
    assert.equal(rows.length, 100);
    assert.equal(rows[0].textContent, cards[0].title);
    assert.equal(rows[1].textContent, cards.at(-1).title);
    const more = dialog.children.at(-1);
    for (let i = 100; i < count; i += 100) more.onclick();
    assert.equal(rows.length, count);
    assert.ok(more.removed);
    dialog.close();
  }
});

test('board trips follow new assignments, changes of owner and confirmed completions only', () => {
  const trips = [];
  const events = floorEvents(() => {}, change => trips.push(change));
  const waiting = { ...card, status: 'todo' };
  events.tasks([card]);
  events.tasks([card]);
  events.tasks([waiting]);
  events.tasks([card]);
  events.tasks([{ ...card, title: 'renamed' }]);
  events.tasks([{ ...card, assignee: 'writer' }]);
  const done = { ...card, completedBy: 'writer', status: 'done', completedAt: 42 };
  events.tasks([done]);
  events.tasks([done]);
  events.tasks([{ ...card, id: 'direct' }]);
  events.tasks([{ ...card, id: 'muted' }], true);
  events.tasks([{ ...card, id: 'muted' }]);
  assert.deepEqual(trips, [
    { id: card.id, actor: 'editor', from: 'todo', done: false },
    { id: card.id, actor: 'writer', from: 'doing', done: false },
    { id: card.id, actor: 'writer', from: 'doing', done: true },
    { id: 'direct', actor: 'editor', from: 'todo', done: false },
  ]);
});

test('direct preview links only select built-in demo layouts on loopback', t => {
  globalThis.location = { hostname: 'example.org', search: '?floorDemo=1&demoFloor=starhike' };
  t.after(() => { delete globalThis.location; });
  assert.equal(demoFloorTheme(), undefined);
  location.hostname = '127.0.0.1';
  for (const id of ['office', 'brooklyn99', 'starhike']) {
    location.search = '?floorDemo=1&demoFloor=' + id;
    assert.equal(demoFloorTheme(), id);
  }
  location.search = '?demoFloor=starhike';
  assert.equal(demoFloorTheme(), undefined);
  location.search = '?floorDemo=1&demoFloor=unknown';
  assert.equal(demoFloorTheme(), undefined);
});
