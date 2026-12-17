// Use --seed once on a disposable, unused Office, then test each browser.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
assert.equal(base.hostname, '127.0.0.1');
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
assert.ok(['chromium', 'webkit'].includes(engine));
async function api(path, method = 'GET', data) {
  const res = await fetch(new URL('/api/v1/' + path, base), {
    method, headers: { origin: base.origin, 'content-type': 'application/json' }, body: JSON.stringify(data),
  });
  assert.ok(res.ok, path + ' ' + res.status);
  return res.json();
}
if (process.argv.includes('--seed')) {
  const cwd = process.env.OFFICE_SMOKE_WORKSPACE;
  assert.ok(cwd && !(await api('config')).onboardingComplete);
  assert.equal((await api('roster'))?.agents?.length ?? 0, 0);
  await api('config', 'PATCH', { harnessHome: cwd, onboardingComplete: true });
  const agents = ['first', 'second', 'god'].map(id => ({ id, name: id === 'god' ? 'Orchestrator' : 'Artist',
    isGod: id === 'god', provider: 'opencode', cwd,
    sleeping: true, manualWakeOnly: true, status: 'sleeping', ptyId: 'pty-' + id }));
  await api('roster', 'PUT', { agents, archived: [], restorable: [] });
  await api('hive/tasks', 'POST', { id: 'art-review', assignee: 'first', title: 'Check proof', status: 'blocked' });
} else {
  const before = await api('hive/tasks');
  const browser = await (engine === 'webkit' ? webkit : chromium).launch({
    executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(10000);
    const errors = [];
    let reads = 0;
    page.on('request', request => { if (request.url().endsWith('/diagnostics/agents')) reads++; });
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
    await page.route('**/api/v1/pty/spawn', route => route.fulfill({ json: { ok: false } }));
    await page.goto(base.href, { waitUntil: 'domcontentloaded' });
    await page.locator('nav [data-screen="advance"]').click();
    const tab = page.getByRole('radio', { name: 'Agents', exact: true });
    await tab.waitFor();
    assert.equal(reads, 0);
    await tab.click();
    const panel = page.locator('[data-agent-overview="ready"]');
    await panel.waitFor();
    const rows = panel.locator('[data-agent-observation]');
    assert.equal(await rows.count(), 3);
    assert.match(await panel.innerText(), /Agent activity · 3 \/ 3/);
    assert.match(await rows.first().innerText(), /#first/);
    assert.match(await rows.first().innerText(), /Manual wake only/);
    const filter = panel.getByRole('checkbox');
    await filter.check();
    assert.equal(await rows.count(), 1);
    await filter.uncheck();
    const search = page.getByPlaceholder('Search agents and cards…');
    await search.fill('art-review');
    assert.equal(await rows.count(), 1);
    await search.fill('');
    const refresh = page.locator('[data-advance-screen] button[title="Refresh live telemetry"]');
    await page.route('**/api/v1/diagnostics/agents', route => route.fulfill({ status: 503 }), { times: 1 });
    await refresh.click();
    await page.locator('[data-agent-overview="unavailable"]').waitFor();
    await refresh.click();
    await panel.waitFor();
    await page.setViewportSize({ width: 840, height: 700 });
    assert.ok(await panel.evaluate(el => el.scrollWidth <= el.clientWidth));
    await rows.first().getByRole('button', { name: 'Open' }).click();
    await page.locator('[data-task-history] summary').waitFor();
    assert.deepEqual(await api('hive/tasks'), before);
    assert.deepEqual(errors, []);
    console.log(engine, 'Agent identity, holds, filters, offline recovery and read-only card navigation passed.');
  } finally {
    await browser.close();
  }
}
