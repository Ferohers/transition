import assert from 'node:assert/strict';
import test from 'node:test';

import { normalizeSkillEntry } from '../src/advance-flow.js';
import { applySkillUpstream, decideSkillProposal, rollbackSkillUpstream } from '../src/api-client.js';

test('skill approval sends the reviewed revision and selected install scope', async (t) => {
  const originalFetch = globalThis.fetch;
  const originalWindow = globalThis.window;
  t.after(() => {
    globalThis.fetch = originalFetch;
    globalThis.window = originalWindow;
  });
  globalThis.window = {};
  globalThis.fetch = async (url, { body }) => {
    assert.equal(url, '/api/v1/skills/proposals/skill-1/approve');
    assert.deepEqual(JSON.parse(body), { commit: 'reviewed', scope: 'agentProject' });
    return new Response('{}');
  };
  await decideSkillProposal('skill-1', 'approve', 'reviewed', 'agentProject');
});
import { createDiagnosticsStore } from '../src/diagnostics-store.js';

test('publisher checks are explicit and a failed check keeps the last result', async (t) => {
  const originalFetch = globalThis.fetch;
  const originalWindow = globalThis.window;
  const store = createDiagnosticsStore();
  t.after(() => {
    store.stop();
    globalThis.fetch = originalFetch;
    globalThis.window = originalWindow;
  });

  const source = {
    url: 'https://github.com/example/office-skills/tree/main/copywriting',
    versionsUrl: 'https://github.com/example/office-skills/commits/main/copywriting',
    baselineCommit: 'base-commit',
    bundledVariant: true,
  };
  const result = {
    checkedAtMs: 1700000000000,
    skills: [{ name: 'copywriting', status: 'updateAvailable', upstreamCommit: 'new-commit' }],
  };
  const requests = [];
  let upstreamOnline = true;
  const responses = {
    '/api/v1/diagnostics/flow': { nodes: [], traces: [] },
    '/api/v1/providers': {},
    '/api/v1/roster': { agents: [] },
    '/api/v1/config': {},
    '/api/v1/skills/catalog': { skills: [{ name: 'copywriting', source, sharedForWorkers: true }, { name: 'office-theme' }] },
    '/api/v1/skills/local': [{ name: 'local-skill', version: 'custom' }],
    '/api/v1/skills/proposals': [{ id: 'skill-1', stage: 'proposed' }],
    '/api/v1/catalog/mcp-builtins': { entries: [] },
    '/api/v1/templates/pro': [],
    '/api/v1/agents/apply-role': { ok: true },
    '/api/v1/pty/kill': { ok: true },
    '/api/v1/pty/spawn': { ok: true },
    '/api/v1/skills/check-updates': result,
  };
  globalThis.window = {};
  globalThis.fetch = async (url, options) => {
    requests.push({ url, method: options.method || 'GET', body: options.body });
    if (url === '/api/v1/skills/check-updates' && !upstreamOnline) throw new Error('Offline');
    if (!(url in responses)) throw new Error(`Unexpected request to ${url}`);
    return new Response(JSON.stringify(responses[url]));
  };

  const publisherRequests = () => requests.filter(({ url }) => url === '/api/v1/skills/check-updates');
  const agent = { id: 'designer', provider: 'opencode' };
  store.start();
  await new Promise((resolve) => setImmediate(resolve));
  store.setOpen(true);
  await new Promise((resolve) => setImmediate(resolve));
  await store.refresh({ includeCatalog: true });
  await store.applyRoleToAgent(agent, 'designer');
  await store.restartConfiguredAgent(agent);
  assert.deepEqual(publisherRequests(), []);
  assert.deepEqual(store.state.skillProposals, [{ id: 'skill-1', stage: 'proposed' }]);

  const [tracked, officeTheme, local] = store.state.skills.map(normalizeSkillEntry);
  assert.deepEqual(tracked.source, source);
  assert.equal(tracked.sharedForWorkers, true);
  assert.equal(officeTheme.source, undefined);
  assert.equal(local.source, undefined);

  requests.length = 0;
  await Promise.all([store.checkSkillUpdates(), store.checkSkillUpdates()]);
  assert.deepEqual(requests, [{ url: '/api/v1/skills/check-updates', method: 'POST', body: undefined }]);
  assert.deepEqual(store.state.skillUpdateCheck, result);

  upstreamOnline = false;
  await store.checkSkillUpdates();
  await store.refresh();
  assert.equal(publisherRequests().length, 2);
  assert.deepEqual(store.state.skillUpdateCheck, result);
  assert.equal(store.state.skillUpdateError, 'Offline');
  assert.equal(store.state.checkingSkillUpdates, false);
});

test('publisher writes send the reviewed object and the expected local revision', async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push([url, options.method, JSON.parse(options.body)]);
    return new Response(JSON.stringify({ ok: true }));
  };
  const publisher = { commit: 'current-commit', previousVersion: 'bundled-revision' };
  assert.deepEqual(normalizeSkillEntry({ name: 'copywriting', publisher }).publisher, publisher);
  await applySkillUpstream('copywriting', 'new-commit', 'new-object', 'current-revision');
  await rollbackSkillUpstream('copywriting', 'new-revision');
  assert.deepEqual(requests, [
    ['/api/v1/skills/apply-upstream', 'POST', {
      name: 'copywriting', commit: 'new-commit', object: 'new-object', expectedVersion: 'current-revision',
    }],
    ['/api/v1/skills/rollback-upstream', 'POST', {
      name: 'copywriting', expectedVersion: 'new-revision',
    }],
  ]);
});
