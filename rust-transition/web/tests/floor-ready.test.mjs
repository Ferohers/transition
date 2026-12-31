import assert from 'node:assert/strict';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { waitForFloor } from './floor-ready.mjs';

test('normal startup and Home revisits skip diagnostics and require exactly eight placements', async () => {
  const visits = [];
  const page = {
    async goto(url, options) { visits.push([url, options.waitUntil]); },
    async waitForFunction(fn, arg, options) {
      assert.equal(options.timeout, 25000);
      for (const length of [7, 8, 9]) {
        const document = { querySelectorAll: () => ({ length }) };
        assert.equal(runInNewContext(`(${fn})()`, { document }), length === 8);
      }
    },
  };
  await waitForFloor(page, [], { url: '/', waitUntil: 'domcontentloaded', timeout: 25000 });
  await waitForFloor(page, [], { timeout: 25000 });
  assert.deepEqual(visits, [['/', 'domcontentloaded']]);
});

test('placement timeout reports failed resources without query strings or unrelated console output', async t => {
  const print = t.mock.method(console, 'error', () => {});
  const timeout = new Error('timeout');
  const location = new URL('http://127.0.0.1/?private');
  const entries = [
    { name: 'http://elsewhere/private', responseStatus: 403 },
    { name: location.origin + '/assets/index-a.js?private', responseStatus: 503 },
    { name: location.origin + '/api/v1/startup', responseStatus: 200 },
    { name: location.origin + '/app.js', responseStatus: 0 },
  ];
  const page = {
    async waitForFunction() { throw timeout; },
    async evaluate(fn) {
      return runInNewContext(`(${fn})()`, { URL, location,
        performance: { getEntriesByType: type => type === 'resource' ? entries : [] },
        document: { querySelectorAll: selector => selector.includes('pane') ? [] : Array(7) },
      });
    },
    async consoleMessages() {
      return ['private', 'Failed to load module script'].map(text => ({ type: () => 'error', text: () => text }));
    },
  };
  await assert.rejects(waitForFloor(page, ['import /index.js?private']), e => e === timeout);
  const [, line] = print.mock.calls[0].arguments;
  assert.doesNotMatch(line, /private/);
  const { stage, state, loading } = JSON.parse(line);
  assert.equal(stage, 'placement');
  assert.equal(state.placed, 7);
  assert.deepEqual(state.resources.map(r => r.status), [503, 200, 0]);
  assert.deepEqual(loading, ['Failed to load module script']);
});

test('a closed page does not mask the original navigation error or retry', async t => {
  const print = t.mock.method(console, 'error', () => {});
  const failure = new Error('disconnected');
  const closed = async () => { throw new Error('closed'); };
  const goto = t.mock.fn(async () => { throw failure; });
  const page = { goto, evaluate: closed, consoleMessages: closed };
  await assert.rejects(waitForFloor(page, [], { url: '/' }), e => e === failure);
  assert.equal(goto.mock.callCount(), 1);
  assert.deepEqual(JSON.parse(print.mock.calls[0].arguments[1]), { stage: 'navigation', state: null, errors: [], loading: [] });
});
