import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';

const queued = { id: 'note/1', text: 'Draft' };

// Give each test its own module instance, startup snapshot and in-memory
// transports. Importing the bridge also installs a fetch wrapper and timers.
async function openBridge(t, roster = null) {
  const requests = [];
  const sent = [];
  let events;
  const startup = { info: { resetEpoch: 1 }, config: {}, roster, queues: { god: [queued] } };
  const replies = new Map([
    ['/api/v1/startup', startup],
    ['/api/v1/diagnostics/blockers?markSeen=true', { blockers: [] }],
    ['/api/v1/queues?groupedOnly=true', { ok: true, queues: {} }],
    ['/api/v1/pty/spawn', { ok: true, seedPrompt: 'First turn' }],
    ['/api/v1/pty/submit', { ok: true, outcome: 'submitted' }],
  ]);
  const window = new EventTarget();
  const location = new URL('http://office.test/');
  window.location = location;
  const globals = {
    window, location, document: new EventTarget(), BroadcastChannel: undefined,
    __mdFetchWrapped: false,
    setInterval: () => {}, // Dispatch wake and queue events explicitly.
    WebSocket: class {
      readyState = 1;
      constructor(url) {
        assert.equal(url, 'ws://office.test/ws/events');
        events = this;
      }
      send(data) { sent.push(JSON.parse(data)); }
      emit(channel, payload = {}) { this.onmessage({ data: JSON.stringify({ channel, payload }) }); }
    },
    fetch: async (url, { method = 'GET', body } = {}) => {
      requests.push([method, url, body && JSON.parse(body)]);
      const reply = replies.get(url);
      if (typeof reply === 'function') return Response.json(reply(method, JSON.parse(body || 'null')));
      return Response.json(await reply ?? { ok: true, items: [queued] });
    },
  };
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous);
      else delete globalThis[key];
    });
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  }
  const { officeReady } = await import(`../cth-web.js?test=${encodeURIComponent(t.name)}`);
  assert.equal(await officeReady, true);
  return { cth: window.cth, window, requests, replies, events, sent };
}

test('roster comparisons reuse long strings and still detect nested edits across lists', async t => {
  const description = 'Review the release. '.repeat(60);
  const agent = { id: 'a', description, capabilities: ['edit'], appearanceByTheme: { office: 'blue' } };
  const { cth, requests } = await openBridge(t, { agents: [agent] });
  const stringify = t.mock.method(JSON, 'stringify');
  cth.rosterReadSync();
  await cth.rosterWrite({ archived: [agent] });
  assert.deepEqual(requests.at(-1)[2], { archived: [agent], agentChanges: {}, lookChanges: {} });
  agent.capabilities.push('read');
  agent.appearanceByTheme.office = 'red';
  await cth.rosterWrite({ restorable: [agent] });
  assert.deepEqual(requests.at(-1)[2].agentChanges, { a: ['capabilities'] });
  assert.deepEqual(requests.at(-1)[2].lookChanges, { a: ['appearanceByTheme'] });
  assert.ok(!stringify.mock.calls.some(call => call.arguments[0] === description));
});

test('roster comparisons distinguish text, structured data, null and missing fields', async t => {
  const { cth, requests } = await openBridge(t);
  const agent = { id: 'a' };
  for (const goal of ['null', null, '\0null', '[]', [], '\0[]', 'false', false, '', undefined]) {
    agent.goal = goal;
    await cth.rosterWrite({ agents: [agent] });
    assert.deepEqual(requests.at(-1)[2].agentChanges, { a: ['goal'] });
    await cth.rosterWrite({ agents: [structuredClone(agent)] });
    assert.deepEqual(requests.at(-1)[2].agentChanges, {});
  }
});

test('failed and late roster saves cannot replace the latest saved field values', async t => {
  const { cth, requests, replies } = await openBridge(t);
  const save = description => cth.rosterWrite({ agents: [{ id: 'a', description }] });
  const path = '/api/v1/roster';
  const delayed = Promise.withResolvers();
  replies.set(path, delayed.promise);
  const first = save('first');
  replies.set(path, { ok: true });
  await save('second');
  delayed.resolve({ ok: true });
  await first;
  await save('second');
  assert.deepEqual(requests.at(-1)[2].agentChanges, {});
  replies.set(path, { ok: false });
  await save('third');
  replies.set(path, { ok: true });
  await save('third');
  assert.deepEqual(requests.at(-1)[2].agentChanges, { a: ['description'] });
});

test('registry watchers and readers share the Office view through archive and reopen', async t => {
  const { cth, replies, requests, events } = await openBridge(t);
  const path = '/api/v1/hive/registry?view=office';
  const archived = { id: 'editor', archived: true, name: 'Editor', role: 'Review', sessionId: 'saved' };
  const seen = [];
  const read = async row => {
    replies.set(path, { agents: { editor: row } });
    const registry = await cth.hiveRegistry();
    assert.deepEqual(registry.agents.editor, row);
    assert.equal(seen.at(-1), registry);
  };
  const active = { ...archived, archived: false, residentCreation: { template: 'writer' } };
  const off = cth.watchHiveRegistry(value => seen.push(value));
  t.after(off);
  await read(active);
  events.emit('hive:agentArchived', { id: 'editor' });
  await read(archived);
  events.emit('hive:agentSpawned', { id: 'editor' });
  await read(active);
  assert.equal(requests.filter(([, url]) => url === path).length, 3);
});

test('the task ledger sends an opaque revision and accepts a stamp-only reply', async t => {
  const { cth, replies } = await openBridge(t);
  replies.set('/api/v1/hive/tasks?since=a%2Fb', { stamp: 'a/b' });
  assert.deepEqual(await cth.hiveTasksSince('a/b'), { stamp: 'a/b' });
});

test('legacy orchestration events stay on the server while agent events reach the UI', async t => {
  const { cth, requests, events } = await openBridge(t);
  const seen = [];
  const listeners = {
    onTerminalProbe: 'terminal:probe', onHiveEnqueue: 'hive:enqueue',
    onCodexSizeClear: 'hive:codexSizeClear', onCompactAsked: 'hive:compactAsked',
    onContextTrigger: 'context:trigger', onHiveTerminalHandoff: 'hive:terminalHandoff',
    onSlackMessage: 'slack:message', onHireRequest: 'hire:request',
    onHiveAgentSlept: 'hive:agentSlept',
  };
  const off = Object.keys(listeners).map(name => cth[name](() => seen.push(name)));
  for (const channel of Object.values(listeners)) events.emit(channel, { agentId: 'god' });
  for (const unsubscribe of off) unsubscribe();
  assert.deepEqual(seen, ['onHiveAgentSlept']);
  assert.equal(await cth.hiveWakeText(), null);
  assert.equal(await cth.hiveSwitchClearGate(), 'drop');
  assert.equal(await cth.hiveCodexSizeClearText(), null);
  assert.deepEqual(await cth.hireRunnerReady(), { ok: true, serverOwned: true });
  assert.deepEqual(requests.filter(([method]) => method !== 'GET'), []);
});

test('the browser reads and changes the server queue with encoded agent and receipt IDs', async t => {
  const { cth, requests } = await openBridge(t);
  const start = requests.length;
  assert.deepEqual(await cth.listQueues(), [queued]);
  assert.deepEqual(await cth.agentQueue('design #2', true), [queued]);
  await cth.enqueueAgentMessage('design #2', 'Draft');
  await cth.updateQueueItem(queued.id, 'Edited');
  await cth.sendQueueItemNow(queued.id);
  await cth.cancelQueueItem(queued.id);
  assert.deepEqual(requests.slice(start), [
    ['GET', '/api/v1/queues', undefined],
    ['GET', '/api/v1/agents/design%20%232/queue?includeTerminal=true', undefined],
    ['POST', '/api/v1/agents/design%20%232/messages', { text: 'Draft' }],
    ['PATCH', '/api/v1/queues/note%2F1', { text: 'Edited' }],
    ['POST', '/api/v1/queues/note%2F1/send-now', {}],
    ['DELETE', '/api/v1/queues/note%2F1', undefined],
  ]);
});

test('a server-seeded PTY suppresses exactly one duplicate boot submission', async t => {
  const { cth, requests } = await openBridge(t);
  const start = requests.length;
  const id = 'pty-god';
  const { seedPrompt } = await cth.spawnPty({ id });
  const seed = { ptyId: id, source: 'god-boot', text: seedPrompt };
  assert.equal((await cth.submitToPty(seed)).result.serverHandled, true);
  assert.equal((await cth.submitToPty(seed)).sent, true);
  assert.deepEqual(requests.slice(start), [
    ['POST', '/api/v1/pty/spawn', { id }],
    ['POST', '/api/v1/pty/submit', seed],
  ]);
});

test('only the current live PTY can suppress a duplicate boot seed', async t => {
  const { cth, replies, events } = await openBridge(t);
  const seed = id => cth.submitToPty({ ptyId: id, source: 'seed', text: 'First turn' });
  for (const id of ['pty-one', 'pty-two', 'pty-three', 'pty-four']) await cth.spawnPty({ id });
  events.emit('hive:agentArchived', { id: 'one' });
  await cth.killPty('pty-two');
  replies.set('/api/v1/pty/spawn', { ok: true, resumed: true });
  await cth.spawnPty({ id: 'pty-three' });
  replies.set('/api/v1/pty/kill', { ok: false });
  await cth.killPty('pty-four');
  for (const id of ['pty-one', 'pty-two', 'pty-three']) {
    assert.deepEqual((await seed(id)).result, { ok: true, outcome: 'submitted' }, id);
  }
  assert.equal((await seed('pty-four')).result.serverHandled, true);
});

test('forgetting a name requires a saved removal and keeps notification fallback available', async t => {
  const { cth, events, replies } = await openBridge(t);
  const titles = [];
  const previous = globalThis.Notification;
  t.after(() => { if (previous === undefined) delete globalThis.Notification; else globalThis.Notification = previous; });
  globalThis.Notification = class {
    static permission = 'granted';
    constructor(title) { titles.push(title); }
  };
  events.emit('config:changed', { notifications: true });
  const notify = async () => {
    events.emit('control:toolApprovalPending', { agentId: 'a' });
    await setImmediate();
    return titles.pop();
  };
  const agent = { id: 'a', name: 'Writer' };
  await cth.rosterWrite({ archived: [agent] });
  assert.match(await notify(), /Writer/);
  replies.set('/api/v1/roster', { ok: false });
  await cth.rosterWrite({ removedAgentIds: ['a'] });
  assert.match(await notify(), /Writer/);
  replies.set('/api/v1/roster', { ok: true });
  replies.set('/api/v1/hive/registry?view=office', { agents: { a: { name: 'From registry' } } });
  await cth.rosterWrite({ removedAgentIds: ['a'] });
  assert.match(await notify(), /From registry/);
});

test('a returning tab probes the socket and replaces startup queues with the server snapshot', async t => {
  const { cth, window, events, sent } = await openBridge(t);
  assert.deepEqual(cth.serverQueuesSync(), { god: [queued] });
  window.dispatchEvent(new Event('pageshow'));
  assert.deepEqual(sent, [{ type: 'ping' }]);
  events.emit('ws:pong');
  await setImmediate();
  assert.deepEqual(cth.serverQueuesSync(), {});
});

test('local reset ignores socket updates from the old Office through reload', async t => {
  const { cth, window, replies, requests, events } = await openBridge(t);
  const reload = Promise.withResolvers();
  window.location.reload = reload.resolve;
  const reset = Promise.withResolvers();
  replies.set('/api/v1/reset', reset.promise);
  const updates = [];
  const off = cth.onQueueChanged(event => updates.push(event.agentId));
  events.emit('queue:changed', { agentId: 'before' });
  await setImmediate();
  const start = requests.length;
  const pending = cth.resetAll();
  events.emit('queue:changed', { agentId: 'during' });
  reset.resolve({ ok: true, epoch: 2 });
  await pending;
  events.emit('queue:changed', { agentId: 'after' });
  await reload.promise;
  off();
  assert.deepEqual(updates, ['before']);
  assert.deepEqual(requests.slice(start), [['POST', '/api/v1/reset', undefined]]);
});

test('voice reads scoped notes freshly and distinguishes unavailable from empty', async t => {
  const { cth, replies } = await openBridge(t);
  const path = '/api/v1/memory/current';
  for (const content of ['', 'Remember the blue cover']) {
    replies.set(path, { ok: true, content });
    assert.equal(await cth.hiveMemory('current', { strict: true }), content);
  }
  replies.set(path, { ok: false });
  await assert.rejects(cth.hiveMemory('current', { strict: true }), /unavailable/);
});

test('voice confirms only the intended live recipient once and reports rejected sends', async t => {
  const { cth, requests, replies } = await openBridge(t);
  replies.set('/api/v1/hive/directory', { agents: [
    { id: 'old', name: 'Designer', archived: true },
    { id: 'current', name: 'Designer' },
    { id: 'god', name: 'Lead', isGod: true },
  ] });
  replies.set('/api/v1/hive/send', { ok: false, error: 'Mailbox unavailable' });
  const ping = () => cth.realtimeAction({ verb: 'ping', agentId: 'Designer', message: 'Check the layout' });
  const confirm = phrase => cth.realtimeActionConfirm({ phrase });
  assert.equal((await ping()).needsConfirm, true);
  assert.equal((await confirm('yes')).ok, false);
  await confirm('cancel');
  assert.equal((await confirm('confirm')).ok, false);
  await ping();
  await cth.realtimeSetSessionLive(false);
  assert.equal((await confirm('confirm')).ok, false);
  await ping();
  assert.match((await confirm('Confirm.')).spoken, /Mailbox unavailable/);
  assert.equal((await confirm('confirm')).ok, false);
  assert.equal((await cth.realtimeAction({ verb: 'halt', agentId: 'god' })).ok, false);
  assert.equal((await cth.realtimeAction({ verb: 'create_task', title: 'Bad owner', assignee: 'missing' })).ok, false);
  const writes = requests.filter(([method]) => method === 'POST');
  assert.equal(writes.length, 1);
  assert.equal(writes[0][2].msg.to, 'current');
});

test('voice setting changes preserve boolean and numeric types', async t => {
  const { cth, replies, requests } = await openBridge(t);
  const change = (key, value) => cth.realtimeAction({ verb: 'update_setting', key, value });
  replies.set('/api/v1/config', { realtimeQuietMode: false, realtimeIdleDisconnectMs: 60000 });
  assert.ok((await change('realtimeQuietMode', 'false')).ok);
  assert.ok((await change('realtimeIdleDisconnectMs', '60000')).ok);
  assert.equal((await change('realtimeQuietMode', 'maybe')).ok, false);
  assert.deepEqual(requests.filter(([method]) => method === 'PATCH').map(r => r[2]), [
    { realtimeQuietMode: false }, { realtimeIdleDisconnectMs: 60000 },
  ]);
});

test('connected voice follows real Office events once and unsubscribes on disconnect', async t => {
  const { cth, events, replies, requests } = await openBridge(t);
  const task = { id: 'T-1', title: 'Cover', status: 'doing' };
  const agent = { id: 'current', name: 'Designer' };
  replies.set('/api/v1/hive/directory', { agents: [agent] });
  replies.set('/api/v1/hive/status', { agents: [{ id: agent.id, status: 'working', running: true }] });
  replies.set('/api/v1/hive/tasks', { tasks: [task] });
  replies.set('/api/v1/diagnostics/blockers', { blockers: [] });
  const updates = [];
  const stop = cth.watchVoiceUpdates({
    completion: text => updates.push(text), blocker: text => updates.push(text), floor: text => updates.push(text),
  });
  await setImmediate();
  assert.deepEqual(updates, []);
  replies.set('/api/v1/diagnostics/blockers', { blockers: [
    { id: 'qa:T-1:0', kind: 'human-question', detail: 'Which color?', agentId: agent.id },
  ] });
  events.emit('hive:tasksChanged');
  await setImmediate();
  replies.set('/api/v1/hive/tasks', { tasks: [{ ...task, status: 'done' }] });
  events.emit('hive:tasksChanged');
  events.emit('hive:tasksChanged');
  await setImmediate();
  replies.set('/api/v1/hive/status', { agents: [{ id: agent.id, status: 'stopped' }] });
  events.emit('hive:agentExited');
  await setImmediate();
  assert.equal(updates.length, 3);
  assert.match(updates[0], /Which color/);
  assert.match(updates[1], /Cover/);
  assert.match(updates[2], /Designer.*stopped/);
  stop();
  const total = requests.length;
  events.emit('hive:tasksChanged');
  await setImmediate();
  assert.equal(requests.length, total);
});

async function voiceOffice(t) {
  const b = await openBridge(t);
  const { cth, replies, requests } = b;
  const agents = [
    { id: 'god', name: 'Alex', isGod: true, provider: 'opencode' },
    { id: 'editor', name: 'Ada', provider: 'opencode' },
    { id: 'other', name: 'Alan', provider: 'antigravity' },
  ];
  replies.set('/api/v1/hive/directory', { agents, godId: 'god' });
  replies.set('/api/v1/hive/status', { agents: agents.map(a => ({ ...a, running: true, status: 'idle' })) });
  replies.set('/api/v1/pty/list', [{ id: 'pty-editor', pid: 123, streamId: 'original' }]);
  replies.set('/api/v1/roster/check-addition', { ok: true, matches: [] });
  const action = (verb, data = {}) => cth.realtimeAction({ verb, ...data });
  const confirm = (phrase = 'confirm') => cth.realtimeActionConfirm({ phrase });
  const writes = () => requests.filter(([method, path]) => method !== 'GET' && !path.endsWith('check-addition'));
  return { ...b, action, confirm, writes };
}

test('voice hiring, clear and termination require individual confirmation and a stable identity', async t => {
  const { action, confirm, writes, replies, cth } = await voiceOffice(t);
  const path = '/api/v1/voice/resident';
  const hire = { name: 'Robin', role: 'Designer', provider: 'antigravity' };
  assert.equal((await action('spawn', { ...hire, provider: 'unsupported' })).ok, false);
  assert.ok((await action('spawn', hire)).needsConfirm);
  await cth.realtimeActionCancel();
  assert.equal((await confirm()).ok, false);
  for (const agentId of ['Alex', 'A', 'unknown']) {
    assert.equal((await action('kill', { agentId })).ok, false);
  }
  assert.equal(writes().length, 0);
  replies.set(path, { ok: true, requestId: 'hire-1' });
  assert.ok((await action('spawn', hire)).needsConfirm);
  assert.match((await confirm()).spoken, /queued/i);
  assert.equal(writes()[0][2].provider, 'antigravity');
  assert.equal((await confirm()).ok, false);
  replies.set(path, { ok: true, receipt: 'clear-1' });
  assert.ok((await action('clear_context', { agentId: 'Ada' })).needsConfirm);
  assert.match((await confirm('clear')).spoken, /queued/i);
  assert.equal(writes()[1][2].pid, 123);
  assert.equal(writes()[1][2].streamId, 'original');
  replies.set(path, { ok: false, error: 'Terminal changed' });
  assert.ok((await action('kill', { agentId: 'Ada' })).needsConfirm);
  assert.match((await confirm()).spoken, /Terminal changed/);
  assert.deepEqual(writes().map(r => r[2].action), ['spawn', 'clear', 'kill']);
});

test('voice edits one named schedule, preserves its history and refuses stale deletes', async t => {
  const { action, confirm, writes, replies } = await voiceOffice(t);
  const path = '/api/v1/missions';
  const mission = { label: 'Review', prompt: 'Review the cover', intervalMinutes: 30, to: 'Ada' };
  const replyWith = rows => replies.set(path, (method, patch) => method === 'PATCH'
    ? { ok: true, missions: Object.values(patch).filter(Boolean) } : rows);
  replyWith([]);
  assert.equal((await action('create_schedule', { ...mission, intervalMinutes: 1 })).ok, false);
  assert.ok((await action('create_schedule', mission)).needsConfirm);
  assert.equal(writes().length, 0);
  assert.equal((await confirm()).ok, true);
  const [[method, url, patch]] = writes();
  assert.equal(method, 'PATCH');
  assert.equal(url, path);
  const row = Object.values(patch)[0];
  assert.equal(row.intervalMs, 1800000);
  assert.equal(row.body, mission.prompt);
  assert.equal(row.to, 'editor');
  replyWith([{ ...row, lastFiredAt: 123 }]);
  const edit = actionName => action('edit_schedule', { missionId: 'Review', action: actionName });
  assert.ok((await edit('disable')).ok);
  assert.deepEqual(writes().at(-1)[2], { [row.id]: { ...row, lastFiredAt: 123, enabled: false } });
  assert.ok((await edit('delete')).needsConfirm);
  replies.set(path, [{ ...row, body: 'Another objective' }]);
  assert.equal((await confirm()).ok, false);
  replies.set(path, [row, { ...row, id: 'different' }]);
  assert.equal((await edit('delete')).ok, false);
  assert.equal(writes().length, 2);
  replyWith([row]);
  assert.ok((await edit('enable')).ok);
  assert.ok((await edit('delete')).needsConfirm);
  assert.ok((await confirm('delete')).ok);
  assert.deepEqual(writes().at(-1)[2], { [row.id]: null });
});

test('voice delivery and tool controls check the resulting state and propagate refusal', async t => {
  const { action, writes, replies } = await voiceOffice(t);
  const agentId = 'Ada';
  replies.set('/api/v1/control/auto-delivery', { ok: true, snapshot: { autoDeliveryPaused: true } });
  assert.ok((await action('auto_delivery', { agentId, state: 'pause' })).ok);
  assert.equal((await action('auto_delivery', { agentId, state: 'resume' })).ok, false);
  assert.equal((await action('auto_delivery', { agentId, state: 'maybe' })).ok, false);
  assert.equal(writes().length, 2);
  replies.set('/api/v1/control/gate-tool', { ok: true, snapshot: { gatedTools: ['bash'] } });
  assert.ok((await action('gate_tool', { agentId, tool: 'Bash', state: 'gate' })).ok);
  replies.set('/api/v1/control/gate-tool', { ok: false, error: 'Hook unavailable' });
  assert.match((await action('gate_tool', { agentId, tool: 'Bash', state: 'allow' })).spoken, /Hook unavailable/);
});

test('voice waits follow a single card without holding the mic or replaying completion', async t => {
  const { action, cth, replies, events } = await voiceOffice(t);
  const task = { id: 'A-7', title: 'Review', status: 'doing' };
  replies.set('/api/v1/hive/tasks', { tasks: [task] });
  replies.set('/api/v1/hive/tasks/archive', { tasks: [] });
  const said = [];
  const stop = cth.watchVoiceUpdates({ completion: x => said.push(x), waited: x => said.push(x) });
  await setImmediate();
  assert.match((await action('wait_for', { taskId: 'Review', timeoutSeconds: 30 })).spoken, /watching/i);
  assert.equal((await action('wait_for', { taskId: 'absent' })).ok, false);
  replies.set('/api/v1/hive/tasks', { tasks: [{ ...task, status: 'done', summary: 'Approved' }] });
  events.emit('hive:tasksChanged');
  events.emit('hive:tasksChanged');
  await setImmediate();
  assert.equal(said.length, 1);
  assert.match(said[0], /Approved/);
  stop();
});

test('voice never confirms a superseded action, a partial agent name or a disconnected proposal', async t => {
  const { action, confirm, cth, writes, replies } = await voiceOffice(t);
  const target = { agentId: 'Ada' };
  assert.ok((await action('clear_context', target)).needsConfirm);
  assert.equal((await action('kill', { agentId: 'Ad' })).ok, false);
  assert.equal((await confirm()).ok, false);
  assert.ok((await action('kill', target)).needsConfirm);
  await cth.realtimeSetSessionLive(false);
  assert.equal((await confirm()).ok, false);
  assert.equal(writes().length, 0);
  replies.set('/api/v1/control/gate-tool', { ok: true, snapshot: { gatedTools: ['bash'], toolControlsReady: false } });
  assert.match((await action('gate_tool', { ...target, tool: 'Bash', state: 'gate' })).spoken, /cannot enforce/i);
});

test('explicit voice watches expire once and are cancelled on disconnect', async t => {
  const { action, cth, replies } = await voiceOffice(t);
  replies.set('/api/v1/hive/tasks', { tasks: [{ id: 'W', title: 'Watch', status: 'doing' }] });
  replies.set('/api/v1/hive/tasks/archive', { tasks: [{ id: 'D', status: 'done', result: 'archived work' }] });
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const said = [];
  const stop = cth.watchVoiceUpdates({ waited: text => said.push(text) });
  const watch = timeoutSeconds => action('wait_for', { taskId: 'W', timeoutSeconds });
  assert.equal((await watch(601)).ok, false);
  assert.match((await action('wait_for', { taskId: 'D' })).spoken, /archived work/);
  await watch(1);
  await watch(2);
  t.mock.timers.tick(1000);
  assert.deepEqual(said, []);
  t.mock.timers.tick(1000);
  assert.match(said[0], /timed out/i);
  await watch(1);
  stop();
  t.mock.timers.tick(2000);
  assert.equal(said.length, 1);
});

test('overlapping kill and archive proposals can only close the original terminal once', async t => {
  const { action, confirm, replies, writes } = await voiceOffice(t);
  const target = { agentId: 'Ada' };
  const path = '/api/v1/voice/resident';
  replies.set(path, { ok: false, error: 'The terminal changed.' });
  const first = action('kill', target);
  const second = action('archive', target);
  await Promise.all([first, second]);
  replies.set('/api/v1/pty/list', [{ id: 'pty-editor', pid: 123, streamId: 'replacement' }]);
  assert.match((await confirm()).spoken, /terminal changed/i);
  assert.equal(writes()[0][1], path);
  assert.equal(writes()[0][2].streamId, 'original');
  assert.equal((await confirm()).ok, false);
  assert.equal(writes().length, 1);
  replies.set(path, { ok: true, archived: 'editor' });
  assert.ok((await action('archive', target)).needsConfirm);
  assert.ok((await confirm('archive')).ok);
  assert.equal(writes()[1][2].streamId, 'replacement');
});

test('archiving a sleeping resident refuses a new terminal or an unavailable list', async t => {
  const { action, confirm, replies, writes } = await voiceOffice(t);
  const archive = () => action('archive', { agentId: 'Alan' });
  assert.ok((await archive()).needsConfirm);
  replies.set('/api/v1/pty/list', [{ id: 'pty-other', pid: 11, streamId: 'awake' }]);
  assert.equal((await confirm()).ok, false);
  replies.set('/api/v1/pty/list', { ok: false });
  assert.equal((await archive()).ok, false);
  assert.equal(writes().length, 0);
  replies.set('/api/v1/pty/list', []);
  replies.set('/api/v1/voice/resident', { ok: true, archived: 'other' });
  assert.ok((await archive()).needsConfirm);
  assert.ok((await confirm()).ok);
  assert.deepEqual(writes()[0][2], { action: 'archive', agentId: 'other', name: 'Alan', provider: 'antigravity' });
});

test('voice dispatch confirms the full ticket, rechecks the recipient and requires a tracked card', async t => {
  const { action, confirm, writes, replies } = await voiceOffice(t);
  const proposal = () => action('dispatch', { agentId: 'Ada', objective: 'Fix cover', constraints: 'No red', doneWhen: 'Approved' });
  const path = '/api/v1/hive/direct-dispatch';
  replies.set(path, (_, data) => ({ ok: true, taskId: data.taskId, deferred: true }));
  assert.match((await proposal()).spoken, /No red.*Approved/s);
  assert.match((await confirm()).spoken, /deferred/i);
  assert.equal(writes()[0][1], path);
  assert.equal(writes()[0][2].to, 'editor');
  assert.ok(writes()[0][2].taskId);
  await proposal();
  replies.set('/api/v1/hive/directory', { agents: [{ id: 'editor', name: 'Eve' }] });
  assert.equal((await confirm()).ok, false);
  assert.equal(writes().length, 1);
});

test('voice refuses partial names, invalid task changes and deletion after a card changes', async t => {
  const { action, confirm, writes, replies } = await voiceOffice(t);
  const task = { id: 'C', title: 'Paint the gate', status: 'todo' };
  replies.set('/api/v1/hive/tasks', { tasks: [task] });
  assert.equal((await action('delete_task', { taskId: 'gate' })).ok, false);
  assert.equal((await action('pause', { agentId: 'Ed' })).ok, false);
  assert.equal((await action('assign_task', { taskId: 'C' })).ok, false);
  assert.equal((await action('update_task', { taskId: 'C', status: 'oops' })).ok, false);
  assert.equal((await action('create_task', { title: 'Invalid', priority: -1 })).ok, false);
  assert.equal((await action('delete_task', { taskId: 'paint the gate' })).needsConfirm, true);
  task.status = 'doing';
  assert.equal((await confirm()).ok, false);
  assert.equal(writes().length, 0);
});

test('voice control verbs require the expected control state', async t => {
  const { action, confirm, replies } = await voiceOffice(t);
  for (const verb of ['resume', 'pause', 'halt', 'steer']) {
    replies.set('/api/v1/control/' + verb, { snapshot: { paused: false, halted: false, pendingSteers: 0 } });
    if (verb === 'resume') replies.set('/api/v1/control/resume', { snapshot: { halted: true } });
    const proposal = await action(verb, { agentId: 'Ada', text: 'Try green' });
    assert.equal((proposal.needsConfirm ? await confirm() : proposal).ok, false, verb);
  }
});

test('voice accepts an explicitly unassigned card without guessing an owner', async t => {
  const { action, writes } = await voiceOffice(t);
  assert.equal((await action('create_task', { title: 'Paint the gate', assignee: 'unassigned' })).ok, true);
  assert.deepEqual(writes()[0][2], { title: 'Paint the gate', status: 'todo' });
});

test('spoken work goes to the orchestrator queue and follows up on the same Aktüel card', async t => {
  const { cth, requests, replies } = await openBridge(t);
  replies.set('/api/v1/hive/directory', { agents: [{id:'god',isGod:true,name:'Altan'}] });
  replies.set('/api/v1/hive/tasks', { tasks: [
    { id:'HAR-9', title:'Aktüel Dergisi Projesi', status:'todo' },
    { id:'HAR-10', title:'Aktüel dergisi araştırması', status:'todo', assignee:'god' },
  ] });
  const url = '/api/v1/agents/god/messages';
  const messages = [];
  replies.set(url, (_, body) => {
    messages.push(body);
    return {ok:true,item:{id:'receipt-'+messages.length, agentId:'god',kind:'human',state:'queued',dedupeKey:'voice:'+body.voice.requestId}};
  });
  const say = (text, extra={}) => cth.realtimeAction({verb:'delegate_to_orchestrator',text,requestId:crypto.randomUUID(), ...extra});
  const first = await say('Aktüel dergisini araştır.', { subject:'Aktüel' });
  assert.match(first.spoken, /Queued.*Altan/);
  assert.equal(messages[0].voice.taskId,'HAR-10');
  assert.equal(messages[0].kind,'human');
  assert.equal(messages[0].text,'Aktüel dergisini araştır.');
  await say('Add Internet Archive screenshots to this project.', { previousId:first.queueId });
  assert.equal(messages[1].voice.previousId,'receipt-1');
  assert.ok(!requests.some(([m,url]) => m !== 'GET' && url !== '/api/v1/agents/god/messages'));
  await say('Publish the report.', {review:true});
  assert.equal(messages.length,2);
  await cth.realtimeActionConfirm({phrase:'yes'});
  assert.equal(messages.length,2);
  await say('Publish the report.', {review:true});
  await cth.realtimeActionConfirm({phrase:'Onaylıyorum.'});
  assert.equal(messages.length,3);
  assert.equal(messages[2].voice.confirmed,true);
});

test('voice delivery updates are scoped to this call and never replay old receipts', async t => {
  const {cth,events,replies} = await openBridge(t);
  const updates = [];
  const stop = cth.watchVoiceUpdates({delegation: d => updates.push(d.delivery)});
  const status = '/api/v1/voice/delegation?queueId=q1';
  const change = delivery => replies.set(status, {ok:true,queueId:'q1',delivery});
  change('queued');
  events.emit('voice:delegated',{id:'q1'});
  await setImmediate();
  change('delivered');
  events.emit('queue:changed',{agentId:'god'});
  await setImmediate();
  events.emit('office:resync');
  await setImmediate();
  stop();
  change('failed');
  events.emit('queue:changed',{agentId:'god'});
  await setImmediate();
  assert.deepEqual(updates,['delivered']);
});
