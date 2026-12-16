// Only for an empty, network-isolated Office. Run --seed inside the server
// container, then run this file with Playwright sharing that network namespace.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';

const base = new URL(process.env.OFFICE_SMOKE_URL);
assert.equal(base.hostname, '127.0.0.1');
const endpoint = path => new URL('/api/v1/' + path, base);
async function api(path, options) {
  const response = await fetch(endpoint(path), options);
  assert.ok(response.ok, path + ' ' + response.status);
  return response.json();
}
const workspace = '/home/office/workspace';
if (process.argv.includes('--seed')) {
  assert.equal(process.env.OFFICE_DISPOSABLE_COORDINATION, '1');
  assert.equal(process.env.MD_MOUNTED_HOME, '/home/office');
  assert.ok(!(await api('config')).onboardingComplete);
  assert.equal((await api('roster'))?.agents?.length ?? 0, 0);
  await api('config', { method: 'PATCH', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ harnessHome: workspace, onboardingComplete: true }) });
  assert.equal((await api('hive/tasks')).tasks.length, 0);
  await mkdir(workspace + '/hive', { recursive: true });
  const path = workspace + '/hive/tasks.json';
  const ledger = JSON.parse(await readFile(path, 'utf8').catch(error => {
    if (error.code === 'ENOENT') return '{"tasks":[]}';
    throw error;
  }));
  assert.equal(ledger.tasks.length, 0);
  ledger.tasks.push({
    id: 'monitor-report', title: 'Report awaiting delivery', status: 'done', completedBy: 'designer',
    assignee: 'designer', pendingReport: 'private-report', summary: 'private output',
    handoffRecovery: { receipt: 'private-report', attempts: 3 },
  }, {
    id: 'monitor-assignment', title: 'Waiting for Office', status: 'doing', assignee: 'editor',
    assignmentReceipt: 'private-turn', pendingHandoff: 'private-turn',
    handoffRecovery: { receipt: 'private-turn', attempts: 1, nextAt: Date.now() + 3600000 },
  });
  await writeFile(path + '.fixture', JSON.stringify(ledger), { flag: 'wx' });
  await rename(path + '.fixture', path);
} else {
  const engine = process.env.OFFICE_SMOKE_ENGINE;
  assert.ok(['chromium', 'webkit'].includes(engine));
  const floor = await api('hive/status');
  const metrics = await api('diagnostics/health-metrics');
  const flow = await api('diagnostics/flow');
  const queue = flow.nodes.find(n => n.id === 'queue_dag');
  assert.equal(queue.level, 'red');
  assert.equal(floor.coordination.needsReview, 1);
  assert.equal(floor.coordination.retrying, 1);
  assert.deepEqual(floor.coordination, metrics.coordination);
  assert.deepEqual(queue.metrics.coordination, metrics.coordination);
  assert.doesNotMatch(JSON.stringify(metrics.coordination), /private/);
  const original = await api('hive/tasks');
  const browser = await (await import('playwright'))[engine].launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.setDefaultTimeout(30000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
    await page.goto(base.href, { waitUntil: 'domcontentloaded' });
    await page.locator('nav [data-screen="advance"] [data-advance-health="red"]').waitFor();
    await page.locator('nav [data-screen="advance"]').click();
    const monitor = page.locator('[data-coordination-health="red"]');
    await monitor.waitFor();
    const rows = monitor.getByRole('listitem');
    assert.equal(await rows.count(), 2);
    assert.match(await rows.first().innerText(), /Report → god/);
    assert.match(await rows.last().innerText(), /Assignment → editor/);
    await rows.first().getByRole('button', { name: 'Open' }).click();
    await page.locator('[data-task-history] summary').click();
    await page.getByRole('button', { name: 'Retry delivery' }).waitFor();
    await page.keyboard.press('Escape');
    const refresh = page.locator('[data-advance-screen] button[title="Refresh live telemetry"]:enabled');
    await refresh.waitFor();
    await page.route('**/api/v1/diagnostics/flow', route => route.fulfill({ status: 503, json: { ok: false } }), { times: 1 });
    await refresh.click();
    await page.locator('[data-coordination-health="unavailable"]').waitFor();
    await refresh.click();
    await monitor.waitFor();
    assert.deepEqual(await api('hive/tasks'), original);
    assert.deepEqual(errors, []);
    console.log(engine, 'Advance and both health APIs agree. History, offline and reconnect verified. No card changes.');
  } finally {
    await browser.close();
  }
}
