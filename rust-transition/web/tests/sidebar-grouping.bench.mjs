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
    ptyId: 'pty-' + agent.id, status: 'idle', sleeping: false,
  }));
  await api('PUT', 'roster', { agents, archived: [], restorable: [] });
  // Keep the registry and roster in sync without launching a provider.
  for (const agent of agents) {
    const started = await api('POST', 'pty/spawn', {
      id: agent.ptyId, cwd: workspace, provider: 'opencode', command: 'node',
      args: ['-e', 'process.stdin.resume()'],
    });
    assert.ok(started.ok, started.error);
  }
  const roster = await api('GET', 'roster');
  await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
  await page.goto(base.href, { waitUntil: 'domcontentloaded' });
  const rail = page.locator('[data-pro-rail]');
  const group = rail.locator('[data-agent-group="news"]');
  const cards = () => rail.locator('[data-agent-card]').evaluateAll(rows => rows.map(r => r.dataset.agentCard));
  await group.waitFor();
  assert.deepEqual(await cards(), ['god', 'first', 'second']);
  assert.match(await rail.locator('[data-agent-group=""]').innerText(), /No project/);
  await group.click();
  await rail.locator('[data-agent-card="first"]').waitFor({ state: 'hidden' });
  const writes = [];
  page.on('request', r => {
    if (new URL(r.url()).pathname === '/api/v1/roster' && r.method() !== 'GET') writes.push(r.method());
  });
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
  assert.deepEqual(writes, []);
  assert.deepEqual(await api('GET', 'roster'), roster);
  console.log(engine, 'Grouping saved both ways, delayed and failed startup recovered, folds and roster preserved');
} finally {
  await browser.close();
}
