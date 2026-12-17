import test from 'node:test';
import assert from 'node:assert/strict';
import { createDiagnosticsStore } from '../src/diagnostics-store.js';

function flow(generatedAtMs, level) {
  return { generatedAtMs, overall: level, nodes: [{ id: 'queue_dag', level, metrics: { coordination: { level } } }] };
}

function fixture(t, fetch) {
  const previous = { window: globalThis.window, fetch: globalThis.fetch, setInterval: globalThis.setInterval };
  let update, tick;
  globalThis.window = { cth: { onFlowHealth: fn => { update = fn; return () => {}; } } };
  globalThis.fetch = fetch;
  globalThis.setInterval = fn => { tick = fn; };
  const store = createDiagnosticsStore();
  t.after(() => { store.stop(); Object.assign(globalThis, previous); });
  store.start();
  return { store, push: sample => update(sample), tick: () => tick() };
}
const settle = () => new Promise(resolve => setImmediate(resolve));

test('a delayed healthy response cannot clear a newer delivery alert', async t => {
  let resolve;
  const { store, push } = fixture(t, () => new Promise(done => { resolve = done; }));
  push(flow(200, 'red'));
  resolve(Response.json(flow(100, 'green')));
  await settle();
  assert.equal(store.state.snapshot.overall, 'red');
  push(flow(201, 'green'));
  assert.equal(store.state.snapshot.overall, 'green');
});

test('the sidebar detects changes without repeatedly pulling full diagnostics or losing the last good sample', async t => {
  const calls = [];
  let level = 'green';
  const { store, tick } = fixture(t, url => {
    calls.push(url);
    if (level === 'offline') return Promise.reject(new Error('disconnected'));
    const sample = url.endsWith('health-metrics') ? { ok: true, coordination: { level } } : flow(calls.length, level);
    return Promise.resolve(Response.json(sample));
  });
  await settle();
  tick();
  await settle();
  assert.deepEqual(calls, ['/api/v1/diagnostics/flow', '/api/v1/diagnostics/health-metrics']);
  level = 'red';
  tick();
  await settle();
  assert.equal(store.state.snapshot.overall, 'red');
  level = 'offline';
  tick();
  await settle();
  assert.equal(store.state.flowUnavailable, true);
  assert.equal(store.state.snapshot.overall, 'red');
  level = 'green';
  tick();
  await settle();
  assert.equal(store.state.flowUnavailable, false);
  assert.equal(store.state.snapshot.overall, 'green');
});

test('hidden tabs skip the existing monitoring tick and health requests have a deadline', async t => {
  const previous = globalThis.document;
  t.after(() => { globalThis.document = previous; });
  const requests = [];
  const { tick } = fixture(t, (url, opts) => {
    requests.push([url, opts.signal]);
    return Promise.resolve(Response.json(flow(123, 'green')));
  });
  await settle();
  globalThis.document = { visibilityState: 'hidden' };
  tick();
  await settle();
  assert.equal(requests.length, 1);
  assert.ok(requests[0][1] instanceof AbortSignal);
});

test('only a visible agent view reads observations, and late responses cannot restore stale rows', async t => {
  const previous = globalThis.document;
  t.after(() => { globalThis.document = previous; });
  globalThis.document = { visibilityState: 'visible' };
  const requests = [];
  const { store, tick } = fixture(t, (url, options) => {
    if (url.endsWith('/agents')) return new Promise(resolve => requests.push({ resolve, signal: options.signal }));
    if (url.endsWith('/flow')) return Promise.resolve(Response.json(flow(123, 'green')));
    return Promise.resolve(Response.json([]));
  });
  await settle();
  store.setOpen(true);
  await settle();
  assert.equal(requests.length, 0);
  const samples = [];
  const off = store.watchAgents(sample => samples.push(sample?.observedAt));
  assert.equal(requests.length, 1);
  globalThis.document.visibilityState = 'hidden';
  tick();
  assert.equal(requests.length, 1);
  globalThis.document.visibilityState = 'visible';
  tick();
  assert.ok(requests[0].signal.aborted);
  const respond = index => requests[index].resolve(Response.json({ agents: [], ledgerAvailable: true, observedAt: index }));
  respond(1);
  await settle();
  respond(0);
  await settle();
  assert.deepEqual(samples, [1]);
  tick();
  requests[2].resolve(Response.json({ agents: [] }));
  await settle();
  assert.deepEqual(samples, [1, undefined]);
  tick();
  off();
  assert.ok(requests[3].signal.aborted);
  respond(3);
  await settle();
  tick();
  assert.equal(requests.length, 4);
  assert.deepEqual(samples, [1, undefined]);
});
