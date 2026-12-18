import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';

const queued = { id: 'note/1', text: 'Draft' };

// Give each test its own module instance, startup snapshot and in-memory
// transports. Importing the bridge also installs a fetch wrapper and timers.
async function openBridge(t) {
  const requests = [];
  const sent = [];
  let events;
  const startup = { info: { resetEpoch: 1 }, config: {}, roster: null, queues: { god: [queued] } };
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
      return Response.json(await replies.get(url) ?? { ok: true, items: [queued] });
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
