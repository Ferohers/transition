// Run only on a disposable, unused loopback Office.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
assert.equal(base.hostname, '127.0.0.1');
assert.ok(workspace && ['chromium', 'webkit'].includes(engine));
const browser = await (engine === 'webkit' ? webkit : chromium).launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  page.setDefaultTimeout(45000);
  const api = async (method, path, data) => {
    const response = await page.request.fetch(new URL('/api/v1/' + path, base).href, { method, data });
    assert.ok(response.ok(), method + ' ' + path + ' ' + response.status());
    return response.json();
  };
  assert.ok(!(await api('GET', 'config')).onboardingComplete);
  assert.equal(((await api('GET', 'roster'))?.agents ?? []).length, 0);
  await api('PATCH', 'config', { harnessHome: workspace, onboardingComplete: true });
  const agents = [
    { id: 'god', name: 'Orchestrator', isGod: true, cwd: workspace },
    { id: 'first', name: 'Graphic Designer', project: 'News', cwd: workspace + '/hive/projects/news' },
    { id: 'second', name: 'Graphic Designer', project: 'second', cwd: workspace + '/hive/projects/agents/second' },
  ].map(agent => ({
    ...agent, provider: 'opencode', command: 'opencode', description: agent.name,
    ptyId: 'pty-' + agent.id, status: 'sleeping', sleeping: true, manualWakeOnly: true,
  }));
  // Simulate a stale sleep flag saved after a real stop.
  agents[2].stopped = true;
  // Roster PUT also populates the registry. Inert terminals cannot acknowledge
  // startup prompts and would hold the maintenance lock during Settings saves.
  const saved = await api('PUT', 'roster', { agents, archived: [], restorable: [] });
  assert.ok(saved.ok, saved.error);
  const initial = await api('GET', 'hive/registry');
  for (const agent of agents) assert.equal(initial.agents[agent.id].name, agent.name);
  const roster = await api('GET', 'roster');
  const mutations = [];
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (request.method() !== 'GET' && ['/api/v1/roster', '/api/v1/pty/spawn', '/api/v1/agent-file/apply'].includes(path)) {
      mutations.push(`${request.method()} ${path}`);
    }
  });
  await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
  await page.goto(base.href, { waitUntil: 'domcontentloaded' });
  const rail = page.locator('[data-pro-rail]');
  const group = rail.locator('[data-agent-group="news"]');
  const cards = () => rail.locator('[data-agent-card]').evaluateAll(rows => rows.map(r => r.dataset.agentCard));
  await group.waitFor();
  assert.deepEqual(await cards(), ['god', 'first', 'second']);
  assert.match(await rail.locator('[data-agent-card="first"]').innerText(), /sleeping/i);
  assert.match(await rail.locator('[data-agent-card="second"]').innerText(), /stopped/i);
  assert.deepEqual(await rail.locator('[data-resident-id]').allTextContents(), ['#first', '#second']);
  assert.match(await rail.locator('[data-agent-group=""]').innerText(), /No project/);
  await group.click();
  await rail.locator('[data-agent-card="first"]').waitFor({ state: 'hidden' });
  async function toggle(enabled) {
    await page.locator('[data-sidebar-settings]').click();
    const row = page.locator('[data-sidebar-group-by-project]');
    await row.getByText(enabled ? /^off$/i : /^on$/i).click();
    const save = page.locator('[data-settings-flat-controls]').getByRole('button', { name: /^Save$/i });
    const saved = page.waitForResponse(r => new URL(r.url()).pathname === '/api/v1/config' && r.request().method() === 'PATCH');
    await save.click();
    assert.ok((await saved).ok());
    assert.equal((await api('GET', 'config')).sidebarGroupByProject, enabled);
    await page.locator('[data-settings-flat-controls]').getByRole('button', { name: /^Close$/i }).click();
    await group.waitFor({ state: enabled ? 'visible' : 'hidden' });
    // Force a warm bundle to beat the server response on the first reload.
    if (!enabled) {
      let release;
      const held = new Promise(resolve => { release = resolve; });
      await page.route('**/api/v1/startup', async route => {
        await held;
        await route.continue();
      }, { times: 1 });
      try {
        await page.reload({ waitUntil: 'domcontentloaded' });
        assert.equal(await rail.count(), 0, 'The sidebar must wait for the server roster');
      } finally {
        release();
      }
    } else {
      await page.reload({ waitUntil: 'domcontentloaded' });
    }
    await rail.locator('[data-agent-card="second"]').waitFor();
  }
  await toggle(false);
  assert.equal(await rail.locator('[data-agent-group]').count(), 0);
  const flat = await cards();
  assert.equal(flat[0], 'god');
  assert.deepEqual(flat.sort(), ['first', 'god', 'second']);
  await toggle(true);
  assert.equal(await group.getAttribute('aria-expanded'), 'false');
  assert.deepEqual(await cards(), ['god', 'second']);
  let failedReads = 0;
  await page.route('**/api/v1/startup', route => {
    failedReads++;
    return route.fulfill({ status: 503, json: { ok: false } });
  }, { times: 2 });
  await page.reload({ waitUntil: 'domcontentloaded' });
  const retry = page.getByRole('button', { name: 'Retry', exact: true });
  await retry.waitFor();
  assert.equal(failedReads, 2);
  assert.equal(await rail.count(), 0);
  await retry.click();
  await group.waitFor();
  assert.deepEqual(await cards(), ['god', 'second']);
  assert.deepEqual(mutations, []);
  assert.deepEqual(await api('GET', 'roster'), roster);
  assert.equal(await rail.locator('[data-resident-id="second"]').innerText(), '#second');
  await page.getByRole('button', { name: 'Add an agent', exact: true }).first().click();
  const picker = page.locator('[data-agent-file-source]');
  await picker.getByRole('button', { name: /template/i }).click();
  await page.locator('[data-template="graphic-designer"]').getByRole('button').click();
  await page.locator('[data-agent-file-card="add"]').waitFor();
  const actions = page.locator('[data-agent-sheet-actions]');
  await actions.getByRole('button').last().click();
  const review = page.locator('[data-resident-review]');
  await review.waitFor({ timeout: 10000 });
  assert.equal(await review.getByRole('listitem').count(), 2);
  const confirm = review.getByRole('button', { name: 'Add another' });
  assert.ok(await confirm.isDisabled());
  await review.getByRole('combobox').selectOption('parallel');
  assert.ok(await confirm.isEnabled());
  await review.getByRole('button', { name: 'Cancel' }).click();
  await actions.getByRole('button', { name: 'Cancel' }).click();
  assert.deepEqual(mutations, []);
  assert.deepEqual(await api('GET', 'roster'), roster);
  const spawn = residentAddition => api('POST', 'pty/spawn', {
    id: 'pty-third', cwd: '@auto', provider: 'opencode', command: 'node', args: ['-e', 'process.stdin.resume()'],
    hive: { id: 'third', name: 'Graphic Designer', residentAddition },
  });
  for (const approval of [{}, { matches: ['first'], reason: 'parallel' }]) {
    const failed = await spawn(approval);
    assert.equal(failed.ok, false);
    assert.match(failed.error, /first, second/);
  }
  const third = await spawn({ matches: ['first','second'], reason: 'parallel' });
  assert.ok(third.ok, third.error);
  const registry = await api('GET', 'hive/registry');
  assert.equal(registry.agents.third.residentCreation.source, 'add_agent');
  assert.deepEqual(registry.agents.third.residentCreation.matches, ['first','second']);
  console.log(engine, 'Duplicate review, cancellation, stale and explicit approval verified');
  console.log(engine, 'Grouping saved both ways, delayed and failed startup recovered, folds and roster preserved');

  // Exercise the real store without starting another provider.
  const archive = await page.evaluate(async () => {
    const url = document.querySelector('link[href$="/assets/ui-CyUfM8WT.js"]').href;
    const { eb: store } = await import(url);
    const first = store.getState().agents.find(a => a.id === 'first');
    store.getState().archiveAgent(first.id);
    const before = store.getState().archivedAgents;
    const set = Storage.prototype.setItem;
    const writes = [];
    Storage.prototype.setItem = function (key, value) {
      if (key === 'cth.archivedAgents') writes.push(JSON.parse(value).map(a => a.id));
      return set.call(this, key, value);
    };
    try {
      store.getState().addAgent({ ...first, id: 'other', ptyId: 'pty-other' });
      const reused = store.getState().archivedAgents === before;
      store.getState().addAgent(first);
      return { reused, writes, remaining: store.getState().archivedAgents.length };
    } finally {
      Storage.prototype.setItem = set;
    }
  });
  assert.deepEqual(archive, { reused: true, writes: [[]], remaining: 0 });
  console.log(engine, 'Only reopening the matching ID rewrote Archive');
} finally {
  await browser.close();
}
