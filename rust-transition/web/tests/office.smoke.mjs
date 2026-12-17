import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, webkit } from 'playwright';
import { installUsageFixture, checkAdvanceIndicator } from './home-indicators.mjs';
import { checkCompactOffice, checkTouchLayout } from './compact-office.mjs';
import { checkMarketplaceRecovery } from './marketplace.mjs';
import { checkOnboardingThemes, closePage, holdAsset, terminalConstructors, watchShutdown } from './office-startup.mjs';
import { checkAntigravitySettings, checkSkillInventoryPopups } from './settings.mjs';
import { allowLiveRequest, withRoutes } from './scenario.mjs';
import { checkSendReceipts, checkServerQueue } from './server-queue.mjs';

const base = new URL(process.env.OFFICE_SMOKE_URL || 'http://127.0.0.1:3110');
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
const suite = process.env.OFFICE_SMOKE_SUITE || 'full';
assert.ok(['full', 'package', 'live'].includes(suite), 'Unknown Office smoke suite');
assert.ok(suite !== 'package' || workspace, 'Package checks require a disposable workspace');
assert.ok(suite !== 'live' || !workspace, 'Live checks cannot use a fixture workspace');
const taskId = workspace ? `office-smoke-${randomUUID()}` : null;
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
assert.ok(['chromium', 'webkit'].includes(engine), 'Use chromium or webkit for the browser smoke test');
assert.ok(!workspace || (process.env.OFFICE_SMOKE_URL && ['127.0.0.1', 'localhost'].includes(base.hostname)),
  'Set OFFICE_SMOKE_URL explicitly to an isolated loopback server for write checks');
console.log(`Office UI suite ${suite} (${workspace ? 'disposable workspace' : 'no workspace writes'})`);
const browser = await (engine === 'webkit' ? webkit : chromium).launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});

async function api(page, method, path, data) {
  const response = await page.request.fetch(new URL(`/api/v1/${path}`, base).href, { method, data });
  assert.ok(response.ok(), `${method} ${path} returned ${response.status()}`);
  return response.json();
}

async function checkSharePrompt(page) {
  const name = 'office-smoke-share.txt';
  const uploaded = await api(page, 'POST', `share/upload?name=${name}`, Buffer.from('Share fixture'));
  assert.ok(uploaded.ok, uploaded.error);
  const id = encodeURIComponent(uploaded.share.id);
  try {
    const prompt = await browser.newPage();
    try {
      const response = await prompt.goto(new URL(`/share/${id}`, base).href);
      assert.ok(response.ok());
      const main = prompt.getByRole('main');
      await main.getByRole('heading', { name: 'Download shared file' }).waitFor();
      await main.getByText(name, { exact: true }).waitFor();
      await main.getByText('AD', { exact: true }).waitFor();
      assert.equal(await main.getByText('MD', { exact: true }).count(), 0);
      assert.ok(await main.evaluate(el => getComputedStyle(el).backgroundColor !== getComputedStyle(document.body).backgroundColor),
        'The download card is distinct from the page background');
      const field = main.getByLabel('Share password');
      assert.equal(await field.getAttribute('type'), 'password');
      await field.fill('wrong');
      await main.getByRole('button', { name: 'Download' }).click();
      await main.getByRole('alert').filter({ hasText: /Incorrect share password/ }).waitFor();
    } finally {
      await closePage(prompt, suite, 'share');
    }
  } finally {
    assert.ok((await api(page, 'DELETE', `share/${id}`)).ok);
  }
  console.log('The shared file page identifies the file and reports wrong passwords');
}

async function checkEntryPoints(page) {
  const ide = await page.request.get(new URL('/ide.html', base).href);
  assert.ok(ide.ok());
  const { manifests, directories } = await page.evaluate(html => {
    const docs = [document, new DOMParser().parseFromString(html, 'text/html')];
    const manifests = docs.map(doc => Array.from(doc.querySelectorAll('link[rel="manifest"]'),
      link => [link.getAttribute('href'), link.crossOrigin]));
    const directories = performance.getEntriesByType('resource')
      .map(entry => new URL(entry.name))
      .filter(url => url.origin === location.origin && /\/src[^/]*\/.*\.js$/.test(url.pathname))
      .map(url => url.pathname.match(/^.*\/src[^/]*\//)[0]);
    return { manifests, directories };
  }, await ide.text());
  for (const links of manifests) assert.deepEqual(links, [['/site.webmanifest', 'use-credentials']]);
  assert.ok(directories.length > 1 && new Set(directories).size === 1,
    'The running bridge and Office load modules from one release directory');
}

async function holdOrchestratorLaunch(page) {
  let release;
  let started;
  const pending = new Promise(resolve => { release = resolve; });
  const launch = new Promise(resolve => { started = resolve; });
  await page.route('**/api/v1/pty/spawn', async route => {
    if (!route.request().postDataJSON()?.hive?.isGod) return route.fallback();
    started();
    await pending;
    await route.fallback();
  });
  return { launch, release };
}

async function checkOfficeScreens(page) {
  assert.equal(await page.locator('nav [data-screen="diagnostics"]').count(), 0);
  for (const screen of ['tasks', 'inbox', 'automations', 'memory', 'capabilities', 'integrations', 'advance', 'home']) {
    const row = page.locator(`nav [data-screen="${screen}"]`);
    if (screen === 'capabilities') {
      const release = await holdAsset(page, '**/office-capabilities.js');
      try {
        await row.click();
        await page.locator('[data-office-navigation="loading"]').waitFor();
        assert.equal(await page.locator('nav [data-screen="memory"]').getAttribute('aria-current'), 'page');
        assert.equal(await row.getAttribute('aria-current'), null);
        await page.evaluate(() => {
          window.dispatchEvent(new CustomEvent('cth:caps-view', { detail: { view: 'templates' } }));
        });
      } finally {
        release();
      }
      await page.locator('[data-agent-templates-tab]').waitFor();
      if (suite === 'full') await checkCapabilityLayout(page);
      if (suite === 'package') await checkTemplateCopy(page);
    } else {
      if (screen === 'home') {
        await page.evaluate(() => {
          window.__landedOnBlankFloor = false;
          const observer = new MutationObserver(() => {
            const home = document.querySelector('[data-office-pane="home"]:not([data-office-preparing])');
            if (!home) return;
            window.__landedOnBlankFloor = !home.querySelector('[data-home-floor="drawn"] canvas, [data-home-no-draw]');
            observer.disconnect();
          });
          observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-office-preparing'] });
        });
      }
      await row.click();
    }
    const pane = page.locator(`[data-office-pane="${screen}"]:not([data-office-preparing])`);
    await pane.waitFor();
    assert.ok(await pane.locator('button, [role="status"], canvas, h1, h2').first().count(), `${screen} has visible content`);
    if (screen === 'home') {
      await pane.locator('[data-home-floor="drawn"] canvas, [data-home-no-draw]').first().waitFor();
      assert.equal(await page.evaluate(() => window.__landedOnBlankFloor), false);
    }
    assert.equal(await row.getAttribute('aria-current'), 'page', `${screen} opened`);
    assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0, `${screen} rendered`);
    if (screen === 'advance') assert.equal(await page.getByText('Roles & Skills', { exact: true }).count(), 0);
  }
}

async function checkNewTaskKeyboard(page) {
  const viewport = page.viewportSize();
  await page.locator('nav [data-screen="tasks"]').click();
  const pane = page.locator('[data-office-pane="tasks"]:not([data-office-preparing])');
  const trigger = pane.getByRole('button', { name: 'New task', exact: true });
  const dialog = page.getByRole('dialog', { name: 'Create new task' });
  const title = dialog.locator('input[name="title"]');
  const desc = dialog.locator('textarea');
  const assignee = dialog.getByRole('combobox', { name: 'Assign to' });
  const cancel = dialog.getByRole('button', { name: /^cancel$/i });
  const create = dialog.getByRole('button', { name: 'Create task', exact: true });
  async function assertFocus(control) {
    assert.ok(await control.evaluate(element => document.activeElement === element), `Expected focus on ${control}`);
  }
  try {
    for (const width of [viewport.width, 390]) {
      await page.setViewportSize({ width, height: viewport.height });
      await trigger.click();
      await assertFocus(title);
      assert.ok(await dialog.evaluate(element => {
        const box = element.getBoundingClientRect();
        return box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight;
      }));
      await page.keyboard.press('Shift+Tab');
      await assertFocus(cancel);
      await page.keyboard.press('Tab');
      await assertFocus(title);
      await title.fill('Draft task for keyboard regression');
      for (const control of [desc, assignee, cancel, create, title]) {
        await page.keyboard.press('Tab');
        await assertFocus(control);
      }
      await page.keyboard.press('Shift+Tab');
      await assertFocus(create);
      await desc.focus();
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await assertFocus(trigger);

      for (const control of [assignee, cancel, create, title]) {
        await trigger.click();
        assert.equal(await title.inputValue(), '');
        await title.fill('Draft task for keyboard regression');
        await control.focus();
        await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
        await assertFocus(trigger);
      }
    }
  } finally {
    await page.setViewportSize(viewport);
  }
  console.log('New Task traps Tab in both directions and Escape restores focus from every field and action');
}

async function checkNarrowControls(page) {
  const viewport = page.viewportSize();
  async function checkReachable(control, { scroll = true } = {}) {
    const deadline = Date.now() + 5000;
    while (Date.now() < deadline) {
      await control.waitFor();
      if (scroll) await control.scrollIntoViewIfNeeded();
      const reachable = await control.evaluate(element => {
        const box = element.getBoundingClientRect();
        let left = 0;
        let right = innerWidth;
        for (let parent = element.parentElement; parent; parent = parent.parentElement) {
          if (getComputedStyle(parent).overflowX === 'visible') continue;
          const ancestor = parent.getBoundingClientRect();
          left = Math.max(left, ancestor.left);
          right = Math.min(right, ancestor.right);
        }
        const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
        return box.width > 0 && box.left >= left - 1 && box.right <= right + 1 && element.contains(hit);
      });
      if (reachable) return;
      // Async inventory can insert rows above a control while the pane scrolls.
      await delay(100);
    }
    assert.fail(`Control is clipped or covered at ${page.viewportSize().width}px: ${control}`);
  }
  const activePane = screen => page.locator(`[data-office-pane="${screen}"]:not([data-office-preparing])`);
  try {
    // Check both widths on the Home opened by compact navigation before
    // moving on to the other panes, which don't need a running floor.
    for (const width of [390, 600]) {
      await page.setViewportSize({ width, height: viewport.height });
      await checkReachable(activePane('home').locator('[data-home-chat-toggle]'));
    }
    for (const width of [600, 390]) {
      await page.setViewportSize({ width, height: viewport.height });
      await page.locator('[data-office-menu-toggle]').click();
      await page.locator('nav [data-screen="capabilities"]').click();
      const tabs = activePane('capabilities').locator('[data-capabilities-tabs] [role="tab"]');
      await tabs.last().waitFor();
      assert.equal(await tabs.count(), 4);
      for (const tab of await tabs.all()) {
        await checkReachable(tab, { scroll: false });
        await tab.click();
        assert.equal(await tab.getAttribute('aria-selected'), 'true');
        if ((await tab.textContent()).includes('Marketplace')) {
          await activePane('capabilities').locator('[data-templates-hero]').waitFor();
          assert.equal(await activePane('capabilities').locator('[data-hero-cast]').isVisible(), false);
        }
      }
      await page.locator('nav [data-screen="inbox"]').click();
      await checkReachable(activePane('inbox').locator('[data-inbox-thread]').getByRole('button', { name: /^send$/i }).last());
      const thread = activePane('inbox').locator('[data-inbox-thread]');
      assert.ok(await thread.evaluate(el => CSS.supports('max-width',
        getComputedStyle(el).getPropertyValue('--cth-bubble-max'))));
      await page.locator('[data-office-menu-toggle]').click();
      await page.locator('nav [data-screen="automations"]').click();
      await checkReachable(activePane('automations').locator('[data-office-split="automations"]').getByRole('switch').first());
      const trigger = page.getByRole('button', { name: 'New automation', exact: true });
      const schedule = page.getByRole('menuitem', { name: 'Schedule', exact: true });
      await trigger.focus();
      await page.keyboard.press('Enter');
      await checkReachable(schedule);
      assert.ok(await schedule.evaluate(el => el === document.activeElement));
      await page.keyboard.press('ArrowDown');
      assert.ok(await page.getByRole('menuitem', { name: /webhook/i }).evaluate(el => el === document.activeElement));
      await page.keyboard.press('Escape');
      assert.ok(await trigger.evaluate(el => el === document.activeElement));
      await page.keyboard.press('ArrowDown');
      await page.keyboard.press('Enter');
      await page.locator('[data-autos-save]').getByRole('button', { name: 'Discard' }).click();
      for (const screen of ['memory', 'advance']) {
        await page.locator('[data-office-menu-toggle]').click();
        await page.locator(`nav [data-screen="${screen}"]`).click();
        const stage = activePane(screen).locator(`[data-${screen}-stage]`);
        const zoom = stage.locator('button[title="Zoom in"]');
        await checkReachable(zoom);
        assert.equal(await zoom.evaluate(el => el.offsetHeight), 30);
        await activePane(screen).locator('[data-stage-legend]').waitFor({ state: 'attached', timeout: 3000 });
        if (screen === 'advance') await activePane(screen).locator('[data-stage-status]').waitFor({ state: 'attached', timeout: 3000 });
        await zoom.click();
        await checkReachable(stage.locator('button[title^="Reset"]'));
        await checkReachable(page.locator(`[data-office-split="${screen}"] > aside button`).first());
      }
    }
    console.log('Narrow Office tabs, Inbox Send, Automations menu and switches, and graph controls are reachable at 600px and 390px');
  } finally {
    await page.setViewportSize(viewport);
  }
}

async function checkMemoryGraph(page) {
  const original = await api(page, 'GET', 'memory/god');
  const batchRequests = [];
  const countReads = request => {
    const pathname = new URL(request.url()).pathname;
    if (pathname === '/api/v1/memory' || pathname === '/api/v1/memory/god') batchRequests.push(pathname);
  };
  page.on('request', countReads);
  await page.evaluate(() => {
    window.memoryGraphDraws = 0;
    const prototype = CanvasRenderingContext2D.prototype;
    const clearRect = prototype.clearRect;
    window.restoreMemoryGraphProbe = () => { prototype.clearRect = clearRect; };
    prototype.clearRect = function (...args) {
      if (this.canvas.closest('[data-memory-stage]')) window.memoryGraphDraws++;
      return clearRect.apply(this, args);
    };
  });
  const waitForBatch = () => page.waitForResponse(response =>
    new URL(response.url()).pathname === '/api/v1/memory' && response.request().method() === 'POST');
  try {
    const opened = waitForBatch();
    await page.locator('nav [data-screen="memory"]').click();
    assert.ok((await opened).ok());
    const pane = page.locator('[data-office-pane="memory"]');
    const stage = pane.locator('[data-memory-stage]');
    const canvas = stage.locator('canvas');
    await canvas.waitFor();
    await page.waitForFunction(() => window.memoryGraphDraws > 0);
    assert.deepEqual(batchRequests, ['/api/v1/memory']);

    const draws = () => page.evaluate(() => window.memoryGraphDraws);
    const waitForDraw = previous => page.waitForFunction(count => window.memoryGraphDraws > count, previous);
    const beforeZoom = await draws();
    await stage.locator('button[title="Zoom in"]').click();
    await waitForDraw(beforeZoom);
    const beforeReset = await draws();
    await stage.locator('button[title^="Reset"]').click();
    await waitForDraw(beforeReset);

    const liveBatch = waitForBatch();
    const title = 'Memory live update';
    const beforeNote = await draws();
    assert.ok((await api(page, 'PUT', 'memory/god', {
      content: `## Durable facts\n\n- **${title}** This content came from a live Memory event.\n\n${original.content ?? ''}`,
    })).ok);
    const updated = await liveBatch;
    assert.ok(updated.ok());
    const { memories } = await updated.json();
    assert.ok(memories.god.includes(title));
    await waitForDraw(beforeNote);
    await pane.getByRole('radio', { name: 'List', exact: true }).click();
    await page.waitForFunction(text => document.querySelector('[data-office-pane="memory"]').innerText.includes(text), title);
    await pane.getByRole('radio', { name: 'Graph', exact: true }).click();
    await canvas.waitFor();
    let quiet = false;
    for (let sample = 0; sample < 6 && !quiet; sample++) {
      const settled = await draws();
      await delay(600);
      quiet = await draws() === settled;
    }
    assert.ok(quiet, 'The Memory canvas stops after its assets and live updates settle');
    console.log('Memory batches its opening reads, redraws for zoom and live notes, and stops when idle');
  } finally {
    page.off('request', countReads);
    await page.evaluate(() => window.restoreMemoryGraphProbe?.());
    await page.locator('nav [data-screen="home"]').click();
    await api(page, 'PUT', 'memory/god', { content: original.content ?? '' });
  }
}

async function checkMemorySearch(page) {
  const saved = await api(page, 'GET', 'memory/god');
  const token = 'office-memory-audit-keyword';
  await api(page, 'PUT', 'memory/god', { content: `${saved.content ?? ''}

## Search regression

${token}
` });
  let startOld;
  let releaseOld;
  let finishOld;
  const started = new Promise(resolve => { startOld = resolve; });
  const held = new Promise(resolve => { releaseOld = resolve; });
  const finished = new Promise(resolve => { finishOld = resolve; });
  const routePattern = '**/api/v1/hive/search?*';
  async function respond(route) {
    const query = new URL(route.request().url()).searchParams.get('q');
    if (!['older-audit-query', 'newer-audit-query'].includes(query)) return route.fallback();
    if (query === 'older-audit-query') {
      startOld();
      await held;
    }
    const snippet = query === 'older-audit-query' ? 'Older memory search result' : 'Newer memory search result';
    try {
      await route.fulfill({ json: [{ file: 'board.md', line: 1, snippet }] });
    } catch (error) {
      if (query !== 'older-audit-query') throw error;
    } finally {
      if (query === 'older-audit-query') finishOld();
    }
  }
  await page.route(routePattern, respond);
  try {
    await page.locator('nav [data-screen="memory"]').click();
    const memory = page.locator('[data-office-pane="memory"]');
    const query = memory.locator('input').first();
    await query.fill(token);
    const savedNote = memory.getByText(token, { exact: true }).last();
    await savedNote.waitFor();
    const scoped = page.waitForResponse(response => {
      const url = new URL(response.url());
      return url.pathname.endsWith('/memory/search') && url.searchParams.get('wing') === 'god';
    });
    await memory.locator('aside').getByRole('button', { name: 'Smoke Orchestrator', exact: true }).click();
    assert.ok((await (await scoped).json()).some(hit => hit.agentId === 'god' && hit.snippet === token));
    await savedNote.waitFor();
    await memory.locator('aside').getByRole('button', { name: 'Everyone', exact: true }).click();
    await query.fill('older-audit-query');
    await started;
    await query.fill('newer-audit-query');
    const newest = memory.getByText('Newer memory search result', { exact: true }).last();
    await newest.waitFor();
    releaseOld();
    await finished;
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await newest.waitFor();
    assert.equal(await memory.getByText('Older memory search result', { exact: true }).count(), 0);
    await query.fill('');
    await newest.waitFor({ state: 'hidden' });
    console.log('Memory finds saved notes by keyword and ignores older responses after the query changes');
  } finally {
    releaseOld();
    await page.unroute(routePattern, respond);
    await api(page, 'PUT', 'memory/god', { content: saved.content ?? '' });
  }
}

async function checkDeferredWebhookPopups(page) {
  const integrations = page.locator('nav [data-screen="integrations"]');
  const releaseScreen = await holdAsset(page, '**/office-integrations.js');
  let releaseConnections;
  try {
    await integrations.click();
    await page.locator('[data-office-navigation="loading"]').waitFor();
    assert.equal(await page.locator('nav [data-screen="home"]').getAttribute('aria-current'), 'page');
    releaseConnections = await holdAsset(page, '**/api/v1/integrations');
    const connections = page.waitForRequest(request => request.url().endsWith('/api/v1/integrations'));
    releaseScreen();
    await connections;
    assert.equal(await page.locator('nav [data-screen="home"]').getAttribute('aria-current'), 'page');
  } finally {
    releaseScreen();
    releaseConnections?.();
  }
  const addHook = page.locator('[data-integrations-add-row="webhook"]');
  const popup = page.getByRole('dialog').filter({ has: page.locator('[data-inbound-form]') });
  const form = popup.locator('[data-inbound-form]');
  await addHook.click();
  await page.locator('[data-add-pick="webhook:github"]').click();
  await form.locator('[data-inbound-accepts="github"]').waitFor();
  await popup.getByRole('button', { name: /^cancel$/i }).last().click();
  assert.equal(await page.evaluate(() => performance.getEntriesByType('resource')
    .some(entry => entry.name.endsWith('/webhook-json-editor.js'))), false);

  let release;
  const holdEditor = new Promise(resolve => { release = resolve; });
  await page.route('**/webhook-json-editor.js', async route => {
    await holdEditor;
    await route.continue();
  }, { times: 1 });
  try {
    await addHook.click();
    await page.locator('[data-add-pick="webhook:custom"]').click();
    await form.locator('[data-inbound-schema]').getByRole('status').waitFor();
    const name = form.locator('[data-inbound-name]');
    await name.fill('Smoke webhook schema');
    await form.locator('[data-inbound-auth]').selectOption('bearer');
    assert.match(await form.locator('[data-inbound-auth-example]').innerText(), /Bearer/);
  } finally {
    release();
  }

  const editor = form.locator('.cm-content');
  const confirm = popup.locator('[data-inbound-confirm]');
  await editor.fill('{');
  await form.getByText('The schema is not valid JSON.', { exact: true }).waitFor();
  assert.equal(await confirm.isDisabled(), true);
  const schema = JSON.stringify({ type: 'object', properties: { message: { type: 'string' } }, required: ['message'] });
  await editor.fill(schema);
  await confirm.click();
  await popup.waitFor({ state: 'hidden' });
  const details = page.locator('[data-integrations-pane^="webhook:"]');
  await details.getByText('Smoke webhook schema', { exact: true }).waitFor();

  if (workspace) {
    await page.route('**/api/v1/webhooks/save', route => route.continue(), { times: 1 });
    const saved = page.waitForResponse(response => response.url().endsWith('/api/v1/webhooks/save'));
    await details.locator('[data-save]').click();
    assert.ok((await saved).ok());
    const hooks = await api(page, 'GET', 'webhooks/endpoints');
    const hook = hooks.find(item => item.name === 'Smoke webhook schema');
    assert.equal(hook?.auth, 'bearer');
    assert.deepEqual(JSON.parse(hook.schema), JSON.parse(schema));
  } else {
    await details.getByRole('button', { name: 'Discard', exact: true }).click();
  }

  await page.locator('nav [data-screen="automations"]').click();
  await page.getByRole('button', { name: 'New automation', exact: true }).click();
  await page.getByRole('menuitem', { name: 'Webhook endpoint', exact: true }).click();
  const automationEditor = page.locator('.cm-content');
  await automationEditor.fill('{');
  await page.getByText(/Not valid JSON/).waitFor();
  assert.equal(await page.locator('[data-autos-save]').getByRole('button', { name: 'Save', exact: true }).isDisabled(), true);
  await automationEditor.fill(schema);
  await page.getByText(/Not valid JSON/).waitFor({ state: 'hidden' });
  assert.equal(await page.locator('[data-autos-save]').getByRole('button', { name: 'Save', exact: true }).isEnabled(), true);
  await page.locator('[data-autos-save]').getByRole('button', { name: 'Discard', exact: true }).click();
  console.log('Nested webhook popups, authentication fields, JSON edits, validation, and save/discard passed');
}

async function checkWorkbenchPreview(page) {
  const jobId = 'smoke-workbench-preview';
  const jobs = '**/api/v1/themes/workbench/jobs';
  const previewUrl = `${jobs}/${jobId}/preview`;
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route(jobs, route => route.fulfill({
    json: { jobId, kind: 'code', run: 'running', agentId: 'smoke-themer', code: { ok: true } },
  }), { times: 1 });
  await page.route(`${jobs}/${jobId}/lines`, route => route.fulfill({ json: [] }), { times: 1 });
  await page.route(`${previewUrl}*`, async route => {
    if (route.request().method() === 'HEAD') return route.fulfill({ status: 200 });
    await pending;
    await route.fulfill({ contentType: 'text/html', body: '<p>Simulation preview ready</p>' });
  });
  try {
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('cth:pro-navigate', {
      detail: { screen: 'workbench' },
    })));
    const workbench = page.locator('[data-workbench]');
    await workbench.locator('iframe').waitFor({ state: 'attached' });
    await workbench.locator('[data-wb-empty]').waitFor();
    assert.equal(await workbench.getAttribute('data-wb-stage'), 'empty');
    release();
    await workbench.locator('[data-wb-empty]').waitFor({ state: 'hidden' });
    await workbench.frameLocator('iframe').getByText('Simulation preview ready').waitFor();
    await workbench.locator('[data-wb-home]').click();
    await page.locator('[data-office-pane="home"]:not([data-office-preparing]) [data-home-floor="drawn"]').waitFor();
    console.log('The workbench keeps its loading view until the preview iframe is ready');
  } finally {
    release();
    await page.unroute(`${previewUrl}*`);
  }
}

async function checkDeferredVoice(page) {
  await page.locator('nav [data-screen="home"]').click();
  assert.equal(await page.evaluate(() => performance.getEntriesByType('resource')
    .some(entry => entry.name.endsWith('/realtime-sdk.js'))), false);
  const config = await api(page, 'GET', 'config');
  const fakeMicGate = route => {
    const request = route.request();
    if (request.method() !== 'PATCH') return route.fallback();
    const { realtimeVoiceEnabled } = request.postDataJSON();
    if (typeof realtimeVoiceEnabled !== 'boolean') return route.fallback();
    return route.fulfill({ json: { ...config, onboardingComplete: true, realtimeVoiceEnabled } });
  };
  const sdkUrl = await withRoutes(page, async intercept => {
    await intercept('**/api/v1/config', fakeMicGate);
    await intercept('**/api/v1/realtime/mint-token', route => route.fulfill({
      json: { ok: false, error: 'Smoke voice provider unavailable' },
    }), { times: 1 });
    const runtime = page.waitForResponse(response => new URL(response.url()).pathname.endsWith('/realtime-sdk.js'));
    const micOff = page.waitForResponse(response => {
      const request = response.request();
      return response.url().endsWith('/api/v1/config') && request.method() === 'PATCH' &&
        request.postDataJSON()?.realtimeVoiceEnabled === false;
    });
    const off = page.locator('[data-composer-voice-mode="off"]').first();
    await off.click();
    const response = await runtime;
    assert.ok(response.ok());
    await micOff;
    await off.waitFor();
    return response.url();
  });
  const exportsLoaded = await page.evaluate(async url => {
    const sdk = await import(url);
    const agent = await sdk.loadSandboxAgent();
    return typeof sdk.RealtimeSession === 'function' && typeof sdk.tool === 'function' &&
      typeof agent.SandboxAgent === 'function';
  }, sdkUrl);
  assert.ok(exportsLoaded, 'The shipped SDK and its deferred sandbox module both load');
  console.log('Voice loads its runtime on demand and recovers from an unavailable provider');
}

async function checkCapabilityLayout(page) {
  const viewport = page.viewportSize();
  const market = page.getByRole('tab', { name: 'Marketplace', exact: true });
  await market.click();
  await checkCatalogWidths(page, '[data-market-scroller]', '[data-catalog-bar]', '[data-catalog-list]', '> div');
  await page.getByRole('tab', { name: /Installed/ }).click();
  await checkCatalogWidths(page, '[data-installed-tab]', '[data-installed-bar]', '[data-installed-list]');
  const installed = page.locator('[data-installed-tab]');
  await installed.locator('[data-installed-skill]').first().waitFor();
  const count = await installed.locator('[data-installed-skill]').count();
  await installed.locator('[data-manage-skills]').click();
  const manager = page.getByRole('dialog').last();
  await manager.getByRole('button', { name: 'Check for updates' }).waitFor();
  assert.equal(await manager.getByRole('button', { name: 'Open in IDE', exact: true }).count(), count);
  await page.keyboard.press('Escape');
  await page.getByRole('tab', { name: /Agent templates/ }).click();
  const tabs = page.getByRole('tab', { name: /^(Marketplace|Installed|Agent templates|Diagnostics)/ });
  assert.deepEqual((await tabs.allTextContents()).map(text => text.replace(/\s*\d+$/, '')),
    ['Marketplace', 'Installed', 'Agent templates', 'Diagnostics']);
  for (const width of [1660, 800]) {
    await page.setViewportSize({ width, height: viewport.height });
    const grid = page.locator('[data-agent-templates-tab]');
    await grid.locator('[data-template-search]').waitFor();
    assert.ok(await grid.evaluate(el => {
      const content = el.querySelector('[data-template-search]').clientWidth;
      return el.scrollWidth <= el.clientWidth + 1 && el.clientWidth - content < 45;
    }), `Templates fill the pane at ${width}px`);
  }
  await page.setViewportSize(viewport);

  await checkTemplateCopy(page);
  await checkWorkspaceDiagnostics(page);
}

async function checkTemplateCopy(page) {
  const template = page.locator('[data-template="graphic-designer"]');
  await template.getByText('Graphic Designer', { exact: true }).click();
  const details = page.getByRole('dialog').filter({ has: page.locator('[data-template-detail="graphic-designer"]') });
  await details.locator('[data-template-parts]').waitFor();
  const profile = page.waitForResponse(response => {
    const url = new URL(response.url());
    return url.pathname.endsWith('/templates/pro/graphic-designer/profile') &&
      url.searchParams.get('provider') === 'antigravity';
  });
  await details.getByRole('combobox', { name: 'Role defaults for engine' }).selectOption('antigravity');
  assert.equal((await (await profile).json()).ok, true);
  const saveACopy = details.getByRole('button', { name: 'Save a copy', exact: true });
  const saveCopy = details.getByRole('button', { name: 'Save copy', exact: true });
  const copyName = details.getByRole('textbox', { name: 'Template name', exact: true });
  await saveACopy.click();
  assert.equal(await saveCopy.isDisabled(), true);
  await copyName.fill('Discarded Office smoke template');
  await details.getByRole('button', { name: 'Cancel', exact: true }).click();
  await copyName.waitFor({ state: 'hidden' });
  if (workspace) {
    await saveACopy.click();
    const name = 'Office smoke template copy';
    await copyName.fill(name);
    await page.route('**/api/v1/templates/pro/save', route => route.continue(), { times: 1 });
    const saved = page.waitForResponse(response =>
      response.request().method() === 'POST' && response.url().endsWith('/templates/pro/save'));
    await saveCopy.click();
    const response = await saved;
    const result = await response.json();
    assert.equal(result.ok, true, `Template copy returned ${response.status()}: ${JSON.stringify(result)}`);
    const { id } = result;
    assert.equal((await api(page, 'GET', `templates/pro/${id}`)).file.name, name);
  }
  await details.waitFor();
  await page.keyboard.press('Escape');
  await details.waitFor({ state: 'hidden' });
  console.log('Agent template details, provider selection, and the nested template copy form passed');
}

async function checkWorkspaceDiagnostics(page) {
  const diagnostics = page.getByRole('tab', { name: 'Diagnostics', exact: true });
  await diagnostics.click();
  assert.equal(await diagnostics.getAttribute('aria-selected'), 'true');
  assert.equal(await page.locator('nav [data-screen="capabilities"]').getAttribute('aria-current'), 'page');
  const panel = page.getByRole('tabpanel', { name: 'Diagnostics' });
  const workspaceCheck = panel.getByRole('button', { name: 'Run workspace check' });
  const workspaceSection = panel.getByRole('region', { name: 'Workspace and deliverables' });
  assert.equal(await workspaceSection.getByText('Unchecked', { exact: true }).isVisible(), true);
  const workspaceReport = page.waitForResponse(response => response.url().endsWith('/diagnostics/workspaces'));
  await workspaceCheck.click();
  assert.ok((await workspaceReport).ok());
  await workspaceSection.getByText(/Server reachable/).waitFor();

  const sample = '/office/worktrees/research/notes';
  await page.route('**/api/v1/diagnostics/workspaces', route => route.fulfill({
    json: { ok: true, agents: [
      { id: 'god', name: 'God', isGod: true, assignedWorkspace: '/office', issues: [], tasks: [] },
      { id: 'researcher', name: 'Researcher', assignedWorkspace: sample,
        sessionWorkspace: sample, writeWorkspace: sample, issues: [],
        tasks: [{ id: 'HAR-17', officeWorkspace: '/office/research',
          artifactPaths: ['/office/research/brief.md'], workspaceMismatch: true }] },
    ] },
  }), { times: 1 });
  await workspaceCheck.click();
  const agents = workspaceSection.getByRole('combobox', { name: 'Agent workspace' });
  await agents.locator('option[value="researcher"]').waitFor({ state: 'attached' });
  await agents.selectOption('researcher');
  await workspaceSection.getByText('Needs review', { exact: true }).waitFor();
  await workspaceSection.getByText('HAR-17 · Workspace needs review', { exact: true }).click();
  await workspaceSection.getByText('/office/research/brief.md', { exact: true }).waitFor();
  assert.equal(await workspaceSection.getByText(sample, { exact: true }).count(), 3);
  console.log('The independent workspace check shows Office, session, write scope, and task file paths');
  const target = panel.getByRole('combobox', { name: 'Role or agent' });
  const role = await target.locator('option[value^="role/"]').first().getAttribute('value');
  await target.selectOption(role);

  const skill = 'office-smoke-missing-skill';
  await page.route('**/api/v1/templates/pro/*/profile?*', route => route.fulfill({
    json: { ok: true, file: { skills: { catalog: [skill] } } },
  }), { times: 1 });
  await panel.getByRole('button', { name: 'Run check' }).click();
  await panel.getByText('Skill missing', { exact: true }).waitFor();
  await panel.getByRole('button', { name: 'Find skill' }).click();
  assert.equal(await page.getByRole('tab', { name: 'Marketplace' }).getAttribute('aria-selected'), 'true');
  assert.equal(await page.locator('[data-catalog-bar] input').inputValue(), skill);
  assert.equal(await panel.count(), 0);
}

async function checkCatalogWidths(page, pane, toolbar, list, row = '') {
  const viewport = page.viewportSize();
  const grid = row ? `${list} ${row}` : list;
  for (const [width, wide] of [[1660, true], [600, false]]) {
    await page.setViewportSize({ width, height: viewport.height });
    await page.locator(`${pane} ${list}`).evaluate(el => el.scrollIntoView({ block: 'start' }));
    const dimensions = ({ pane, toolbar, grid }) => {
      const content = document.querySelector(pane);
      const bar = content?.querySelector(toolbar);
      const cards = content?.querySelector(grid);
      if (!bar || !cards) return null;
      return {
        padding: content.clientWidth - bar.clientWidth,
        overflow: content.scrollWidth - content.clientWidth,
        columns: getComputedStyle(cards).gridTemplateColumns.split(' ').length,
      };
    };
    const selectors = { pane, toolbar, grid };
    await page.locator(`${pane} ${grid}`).first().waitFor();
    await page.waitForFunction(({ selector, wide }) => {
      const cards = document.querySelector(selector);
      if (!cards) return false;
      const columns = getComputedStyle(cards).gridTemplateColumns.split(' ').length;
      return wide ? columns >= 4 : columns === 1;
    }, { selector: `${pane} ${grid}`, wide }, { timeout: 5000 }).catch(async () => {
      assert.fail(`${pane} at ${width}px has unexpected columns: ${JSON.stringify(await page.evaluate(dimensions, selectors))}`);
    });
    const measured = await page.evaluate(dimensions, selectors);
    assert.ok(measured.padding <= 40 && measured.overflow <= 1,
      `${pane} fills the pane at ${width}px: ${JSON.stringify(measured)}`);
  }
  await page.setViewportSize(viewport);
}

async function checkRestoreDestination(page) {
  const initial = '/office/first';
  const edited = '/office/second';
  const archive = 'smoke-backup.tar.gz';
  const active = page.locator('[data-settings-flat]');
  const field = active.getByRole('textbox', { name: 'Restore workspace folder' });
  const confirm = active.getByRole('button', { name: /^Stop Systems.*Restore$/ });
  const check = active.getByRole('button', { name: 'Check folder', exact: true });
  const statusPath = '**/api/v1/backups/status';
  const inspectPath = '**/api/v1/backups/inspect';
  let statusReads = 0;
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route(statusPath, route => {
    statusReads += 1;
    return statusReads === 1 ? route.fulfill({
      status: 503, json: { ok: false, error: 'Workspace backup or maintenance is in progress' },
    }) : route.fulfill({ json: {
      backups: [{ name: archive, sizeBytes: 1024 }],
      dirCheck: { writable: true },
    } });
  });
  await page.route(inspectPath, async route => {
    const { name, targetHome } = route.request().postDataJSON();
    assert.equal(name, archive);
    if (targetHome === edited) await pending;
    await route.fulfill({ json: targetHome === '/outside' ? { ok: false, error: 'Folder outside workspace' } : {
      ok: true, targetHome: targetHome ?? initial, runningCount: 0,
      targetDirty: { dirty: true, entries: [targetHome ? 'new-file.txt' : 'old-file.txt'], totalCount: 1 },
    } });
  });
  try {
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('cth:open-settings', {
      detail: { section: 'Backup Management' },
    })));
    await active.getByRole('alert').getByText('Workspace backup or maintenance is in progress').waitFor();
    assert.ok(await active.getByRole('button', { name: 'Create Backup', exact: true }).isDisabled());
    assert.ok(!(await active.getByText(/No backups created yet/).isVisible()));
    await active.getByRole('button', { name: 'Refresh', exact: true }).click();
    await active.getByText(archive, { exact: true }).waitFor();
    assert.ok(!(await active.getByRole('alert').isVisible()));
    await active.getByRole('button', { name: 'Restore', exact: true }).click();
    assert.equal(await field.inputValue(), initial);
    assert.ok(await confirm.isEnabled());
    await field.fill('/outside');
    assert.ok(await confirm.isDisabled());
    assert.ok(!(await active.getByText(/old-file\.txt/).isVisible()));
    await check.click();
    await active.getByText('Folder outside workspace', { exact: true }).waitFor();
    assert.ok(await confirm.isDisabled());
    await field.fill(edited);
    await check.click();
    await active.getByText('Checking the destination folder…').waitFor();
    assert.ok(await confirm.isDisabled());
    release();
    await active.getByText(/new-file\.txt/).waitFor();
    assert.ok(await confirm.isEnabled());
    await active.getByRole('button', { name: 'Cancel', exact: true }).click();
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    console.log('Backup status recovers on Refresh, and Restore requires a fresh destination check');
  } finally {
    release();
    await page.unroute(statusPath);
    await page.unroute(inspectPath);
  }
}

async function checkDictationSettingsLayout(page) {
  const original = page.viewportSize();
  const release = await holdAsset(page, '**/office-settings.js');
  try {
    await page.evaluate(() => window.dispatchEvent(new CustomEvent('cth:open-settings', {
      detail: { section: 'Dictation & Meetings' },
    })));
    await page.locator('[data-office-navigation="loading"]').waitFor();
    assert.equal(await page.locator('nav [data-screen="home"]').getAttribute('aria-current'), 'page');
  } finally {
    release();
  }
  const pane = page.locator('[data-settings-flat]');
  await pane.locator('[data-classic-dictation]').waitFor();
  const chip = page.locator('[data-limits-chip] button[aria-haspopup="dialog"]');
  await chip.click();
  await page.locator('[data-limits-chip] [role="dialog"]').waitFor();
  await page.keyboard.press('Escape');
  await page.locator('[data-limits-chip] [role="dialog"]').waitFor({ state: 'hidden' });
  for (const width of [1440, 850]) {
    await page.setViewportSize({ width, height: original.height });
    const { available, used } = await pane.evaluate(element => {
      const style = getComputedStyle(element);
      return {
        available: element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight),
        used: element.querySelector('[data-classic-dictation]').getBoundingClientRect().width,
      };
    });
    assert.ok(Math.abs(available - used) <= 1, `Dictation uses the available Settings width at ${width}px`);
  }
  await page.setViewportSize(original);
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await pane.waitFor({ state: 'hidden' });
  console.log('Dictation fills the Settings pane at wide and narrow widths');
}

async function checkResetCancellation(page) {
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('cth:open-settings', {
    detail: { section: 'General' },
  })));
  const pane = page.locator('[data-settings-flat]');
  const trigger = pane.getByRole('button', { name: /reset & start over/i });
  const dialog = page.getByRole('alertdialog', { name: /reset everything/i });
  const resetRequests = [];
  const record = request => {
    if (new URL(request.url()).pathname === '/api/v1/reset') resetRequests.push(request.method());
  };
  page.on('request', record);
  try {
    await trigger.click();
    await dialog.waitFor();
    assert.equal(await dialog.getAttribute('aria-modal'), 'true');
    assert.equal(await pane.count(), 1);
    assert.ok(await trigger.isVisible(), 'The original pane stays mounted behind the dialog');
    const box = await dialog.boundingBox();
    const { width, height } = page.viewportSize();
    assert.ok(Math.abs(box.x + box.width / 2 - width / 2) < 2);
    assert.ok(Math.abs(box.y + box.height / 2 - height / 2) < 2);
    const close = page.getByRole('button', { name: 'Close', exact: true });
    const erase = dialog.getByRole('button', { name: /erase everything/i });
    for (const control of [dialog, erase, close]) {
      assert.equal(await control.evaluate(el => getComputedStyle(el).borderRadius), '0px');
    }
    await dialog.getByRole('button', { name: /^cancel$/i }).last().click();
    await dialog.waitFor({ state: 'hidden' });
    await trigger.click({ trial: true });
    await close.click();
    await pane.waitFor({ state: 'hidden' });
    assert.deepEqual(resetRequests, [], 'Cancel must leave Office untouched');
    console.log('Reset opens over Settings and cancellation leaves the Office intact');
  } finally {
    page.off('request', record);
  }
}

async function checkGraphicDesignerTemplate(page) {
  await page.getByRole('button', { name: 'Add an agent', exact: true }).first().click();
  const picker = page.locator('[data-agent-file-source]');
  await picker.getByRole('button', { name: /template/i }).click();
  await page.locator('[data-template="graphic-designer"]').getByRole('button').click();
  const card = page.locator('[data-agent-file-card="add"]');
  await card.getByRole('button', { name: 'Manage in Capabilities' }).waitFor();
  assert.match(await card.innerText(), /starts with the role’s defaults/);
  assert.equal(await card.getByRole('checkbox').count(), 0);
  await page.locator('[data-agent-sheet-actions]').getByRole('button', { name: 'Cancel', exact: true }).click();
  await card.waitFor({ state: 'hidden' });
  console.log('Graphic Designer opens with its bundled skills and MCPs selected');
}

async function tempCompletionFixture(page, run) {
  const workerId = 'worker-smoke-completion';
  const name = 'Completion smoke temp';
  const finalResponse = 'Temp completed and saved the screenshot.';
  const worker = { workerId, name, job: 'Capture a screenshot', status: 'needs_recovery',
    provider: 'opencode', model: 'local/test', ageMs: 5000, tokensUsed: 10, baseBranch: 'main' };
  let finished = false;
  let events;
  let mutedSocket;
  const mailEvents = [];
  await page.routeWebSocket('**/ws/events', socket => {
    events = socket;
    const server = socket.connectToServer();
    server.onMessage(message => {
      if (socket === mutedSocket) return;
      const event = JSON.parse(message);
      if (event.channel === 'hive:message') mailEvents.push(event.payload.id);
      socket.send(message);
    });
  });
  await page.route('**/api/v1/workers', route => route.fulfill({
    json: { live: finished ? [] : [worker], preserved: [], maxWorkers: 4 },
  }));
  await page.route('**/api/v1/workers/history', route => route.fulfill({
    json: finished ? [{ ...worker, id: 'finished-smoke-temp', result: 'done',
      spawnedAt: Date.now() - 5000, endedAt: Date.now(), finalResponse }] : [],
  }));
  return async function checkTempCompletion() {
    await page.locator('nav [data-screen="temps"]').click();
    await page.getByText('Needs recovery', { exact: true }).waitFor();
    await page.getByRole('button', { name, exact: true }).click();
    const result = page.locator(`[data-temp-result="${workerId}"]`);
    const terminalTab = page.locator("[data-agent-tabs]").getByText("Terminal", { exact: true });
    await terminalTab.click();
    assert.equal(await result.count(), 0);
    finished = true;
    assert.ok(events, 'The Office connected to its event socket');
    events.send(JSON.stringify({ channel: 'hive:agentArchived', payload: { id: workerId } }));
    await result.getByText(finalResponse, { exact: true }).waitFor();
    assert.equal(await terminalTab.count(), 0);
    await result.getByRole('button', { name: 'Close' }).click();
    const historyRow = page.locator('tr').filter({ hasText: name });
    await historyRow.waitFor();
    console.log('Office temp profile showed its saved result after the archive event');
    await run(checkServerQueue, events);
    if (suite === 'full') await run(checkAdvanceIndicator, events);
    await run(checkReconnect);
    await run(checkSendReceipts, events);
  };

  async function sendMail(subject, body) {
    const sent = await api(page, 'POST', 'hive/send', {
      from: 'god', msg: { to: 'human', act: 'inform', subject, body },
    });
    assert.ok(sent.ok, sent.error);
    return sent.message.id;
  }

  async function acknowledgeMail(subject) {
    const badge = page.locator('[data-agent-badge="god"]');
    await badge.hover({ timeout: 10000 });
    await page.getByText(subject, { exact: true }).waitFor({ timeout: 10000 });
    await badge.click();
    await badge.waitFor({ state: 'hidden' });
  }

  async function checkReconnect() {
    await page.locator('nav [data-screen="tasks"]').click();
    const id = `${taskId}-reconnect`;
    const title = 'Task created during an event outage';
    const subject = 'Inbox update during an event outage';
    const card = page.locator('[data-task-card], [data-task-row]').filter({ hasText: title }).first();
    try {
      mutedSocket = events;
      await api(page, 'POST', 'hive/tasks', { id, status: 'todo', title });
      await sendMail(subject, 'Recovered after reconnect');
      assert.equal(await card.count(), 0, 'The browser missed the original task event');
      const projects = page.waitForResponse(response => response.url().endsWith('/api/v1/projects/list'));
      const health = page.waitForResponse(response => response.url().endsWith('/api/v1/diagnostics/flow'));
      // Playwright forwards the close to a native WebSocket. A server-only
      // code like 1012 leaves that connection subscribed after the reconnect.
      await mutedSocket.close({ code: 4000, reason: 'Smoke test reconnect' });
      assert.ok((await projects).ok());
      assert.ok((await health).ok());
      await card.waitFor({ timeout: 10000 });
      assert.notEqual(events, mutedSocket, 'Office opened a replacement event socket');
      await card.click();
      const dialog = page.getByRole('dialog').filter({ hasText: title });
      await dialog.waitFor();
      await dialog.locator('[data-task-history] summary').click();
      await dialog.locator('[data-task-event]').first().waitFor({ timeout: 5000 });
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await acknowledgeMail(subject);
    } finally {
      mutedSocket = null;
      await api(page, 'DELETE', `hive/tasks/${id}`);
    }

    // Let the agent pane finish marking mail read before the next send.
    // Return to Tasks without loading the Home floor between messages.
    await page.locator('nav [data-screen="tasks"]').click();
    await page.locator('[data-office-pane="tasks"]:not([data-office-preparing])').waitFor();
    const liveSubject = 'Inbox update after reconnect';
    const messageId = await sendMail(liveSubject, 'Visible in the sidebar');
    await acknowledgeMail(liveSubject);
    // A sidebar poll could hide a missing event or a stale subscription.
    assert.equal(mailEvents.filter(id => id === messageId).length, 1, 'One live delivery after reconnect');
    console.log('Reconnect restored tasks and mail, refreshed projects and Advance health, and delivered new mail once');
  }
}

async function checkProviderConcurrencySetting(page) {
  const initial = await api(page, 'PATCH', 'config', { onboardingComplete: true });
  const allowSave = route => {
    const request = route.request();
    if (request.method() === 'PATCH' && Object.keys(request.postDataJSON()).join() === 'maxConcurrentPerProvider') {
      return route.continue();
    }
    return route.fallback();
  };
  await page.locator('nav [data-agent-name]').filter({ hasText: 'Smoke Orchestrator' }).click();
  await page.locator('[data-god-tab="terminal"]').click();
  await page.locator('[data-office-pane="agent:god"] .xterm-screen').waitFor({ timeout: 5000 });
  const constructors = await terminalConstructors(page);
  for (const name of ['Terminal', 'FitAddon', 'UnicodeAddon', 'WebglAddon']) {
    assert.ok(constructors.includes(name), `Terminal provides ${name} on first use`);
  }
  await page.locator('[data-god-tab="config"]').click();
  const section = page.locator('[data-temp-provider-concurrency]');
  const select = section.getByRole('combobox', { name: 'Max concurrent per provider' });
  await select.waitFor();
  const next = initial.maxConcurrentPerProvider === 2 ? 3 : 2;
  await withRoutes(page, async intercept => {
    await intercept('**/api/v1/config', allowSave);
    const [saved] = await Promise.all([
      page.waitForResponse(response => response.url().endsWith('/api/v1/config') && response.request().method() === 'PATCH'),
      select.selectOption(String(next)),
    ]);
    assert.equal((await saved.json()).maxConcurrentPerProvider, next);
  });
  assert.equal((await api(page, 'GET', 'config')).maxConcurrentPerProvider, next);
  await page.locator('[data-god-tab="messages"]').click();
  await page.locator('[data-god-tab="config"]').click();
  assert.equal(await select.inputValue(), String(next));
  await page.locator('nav [data-screen="home"]').click();
  console.log('The provider concurrency setting saved from the Temp Model card');
}

async function configureFixture(page) {
  const config = await api(page, 'GET', 'config');
  assert.ok(!config.onboardingComplete, 'Task fixtures require an unused Office server');
  assert.equal(await api(page, 'GET', 'roster'), null, 'Refusing to replace an existing roster');
  if (config.harnessHome !== workspace) {
    assert.equal((await api(page, 'PATCH', 'config', { harnessHome: workspace })).harnessHome, workspace);
  }
  await api(page, 'PUT', 'roster', {
    agents: [{ id: 'god', name: 'Smoke Orchestrator', isGod: true, provider: 'opencode',
      command: 'opencode', cwd: workspace, status: 'idle', ptyId: 'pty-god' },
    // The PTY below is a real resident. Keep it on the roster through reconciliation and QA.
    { id: 'office-smoke-agent', name: 'Office smoke agent', provider: 'opencode',
      cwd: workspace, status: 'idle', ptyId: 'pty-office-smoke-agent' },
    { id: 'worker-smoke-completion', name: 'Completion smoke temp', isTemp: true, provider: 'opencode',
      command: 'opencode', cwd: workspace, status: 'working', ptyId: 'pty-worker-smoke-completion' }],
    archived: [], restorable: [],
  });
}

// Run the actor-only endpoints with the broker identity issued at launch.
// The credential stays inside the test process, including in container runs.
async function startSmokeAgent(page, id) {
  const program = `
    const terminal = require('node:readline').createInterface({ input: process.stdin });
    terminal.on('line', async line => {
      const match = /^SMOKE-REQUEST-(\\d+):([a-zA-Z0-9+/=]+)$/.exec(line);
      if (!match) return;
      const [path, payload] = JSON.parse(Buffer.from(match[2], 'base64').toString());
      const response = await fetch(process.env.MD_SERVER_URL + '/api/v1/' + path, {
        method: 'POST', body: JSON.stringify(payload),
        headers: {'content-type':'application/json', authorization:'Bearer ' + process.env.MD_BROKER_TOKEN}
      });
      const result = await response.json();
      console.log('SMOKE-RESULT-' + match[1] + ':' + Buffer.from(JSON.stringify(result)).toString('base64'));
    });
  `;
  const spawn = await api(page, 'POST', 'pty/spawn', {
    id, cwd: workspace, provider: 'opencode', command: 'node',
    args: ['-e', program],
  });
  assert.equal(spawn.ok, true, spawn.error);
  let sequence = 0;
  return async (path, payload) => {
    const request = Buffer.from(JSON.stringify([path, payload])).toString('base64');
    const number = ++sequence;
    const written = await api(page, 'POST', 'pty/write', { id, data: `SMOKE-REQUEST-${number}:${request}\r` });
    assert.equal(written.ok, true, written.error);
    const result = new RegExp(`SMOKE-RESULT-${number}:([a-zA-Z0-9+/=]+)[\\r\\n]`);
    for (let i = 0; i < 100; i++) {
      const { tail } = await api(page, 'GET', `pty/${id}/tail`);
      const match = result.exec(tail);
      if (match) return JSON.parse(Buffer.from(match[1], 'base64').toString());
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error(`Timed out waiting for ${path}`);
  };
}

async function checkCleanRosterUnload(page) {
  const writes = await page.evaluate(() => {
    const original = window.cth.rosterWrite;
    let writes = 0;
    window.cth.rosterWrite = (...args) => {
      writes++;
      return original(...args);
    };
    try {
      // Drain any pending edit, then verify that an idle unload sends nothing.
      window.dispatchEvent(new Event('beforeunload'));
      writes = 0;
      window.dispatchEvent(new Event('beforeunload'));
      return writes;
    } finally {
      window.cth.rosterWrite = original;
    }
  });
  assert.equal(writes, 0, 'An idle tab cannot replace the server roster on unload');
  console.log('Idle navigation leaves the server roster untouched');
}

async function checkAgentDetails(page) {
  await page.locator('[data-agent-nav="office-smoke-agent"]').click({ timeout: 5000 });
  const toggle = page.locator('[data-agent-details-toggle]');
  const panel = page.locator('[data-agent-details]');
  await toggle.waitFor({ timeout: 5000 });
  const wasOpen = await panel.isVisible();
  const checkControls = async () => {
    await panel.locator('[data-agent-engine-editor]').waitFor({ timeout: 5000 });
    await panel.locator('[data-agent-tool-controls="details"]').waitFor({ timeout: 5000 });
  };
  if (!wasOpen) await toggle.click();
  await checkControls();
  await toggle.click();
  await panel.waitFor({ state: 'hidden' });
  await toggle.click();
  await checkControls();
  if (!wasOpen) await toggle.click();
  await page.locator('nav [data-screen="home"]').click();
  console.log('Engine and tool controls survive reopening the agent sidebar');
}

async function checkTaskBoardWindow(page) {
  const prefix = `${taskId}-board`;
  const ids = [];
  try {
    for (let index = 0; index < 32; index += 1) {
      const id = `${prefix}-${index}`;
      await api(page, 'POST', 'hive/tasks', { id, status: 'todo', title: `Board fixture task ${index}`,
        description: '**Board task details**' });
      ids.push(id);
    }
    await page.locator('nav [data-screen="tasks"]').click();
    const pane = page.locator('[data-office-pane="tasks"]:not([data-office-preparing])');
    const board = pane.locator('[data-task-board]');
    const cards = board.locator(`[data-task-card^="${prefix}"]`);
    await cards.first().waitFor();
    const startingCards = await cards.evaluateAll(nodes => nodes.map(node => node.dataset.taskCard));
    assert.ok(startingCards.length < ids.length, 'The board renders a window of task cards');
    await board.evaluate(node => { node.parentElement.scrollTop = node.parentElement.scrollHeight; });
    const newlyMounted = await page.waitForFunction(({ prefix, startingCards }) =>
      [...document.querySelectorAll(`[data-task-card^="${prefix}"]`)]
        .map(node => node.dataset.taskCard).find(key => !startingCards.includes(key)),
    { prefix, startingCards });
    const offscreen = await newlyMounted.jsonValue();
    assert.ok(await cards.count() < ids.length, 'Scrolling keeps the number of mounted cards bounded');

    const search = pane.locator('input[placeholder]').first();
    const title = `Board fixture task ${ids.indexOf(offscreen)}`;
    await search.fill(title);
    await board.locator(`[data-task-card="${offscreen}"]`).click();
    const popup = page.getByRole('dialog').filter({ hasText: title });
    await popup.getByText('Board task details', { exact: true }).waitFor();
    await page.keyboard.press('Escape');
    await popup.waitFor({ state: 'hidden' });
    await api(page, 'PATCH', `hive/tasks/${offscreen}`, { status: 'done' });
    await board.locator(`[data-task-column="done"] [data-task-card="${offscreen}"]`).waitFor();
    await search.fill('');
    const viewport = page.viewportSize();
    try {
      await page.setViewportSize({ width: 390, height: 844 });
      const create = pane.locator('[data-tasks-new]');
      await create.click({ trial: true, timeout: 5000 });
      assert.equal(await create.evaluate(el => getComputedStyle(el).order), '0');
      assert.match(await board.evaluate(el => getComputedStyle(el).scrollSnapType, undefined, { timeout: 5000 }), /^x( proximity)?$/);
      assert.ok(await board.evaluate(el => el.scrollWidth > el.clientWidth));
    } finally {
      await page.setViewportSize(viewport);
    }
    console.log('Tasks board keeps card rendering bounded while scrolling, searching, and applying live changes');
  } finally {
    for (const id of ids) await api(page, 'DELETE', `hive/tasks/${id}`);
  }
}

async function checkTaskWorkflow(page) {
  const tasksPath = `hive/tasks/${taskId}`;
  const question = 'May the release smoke task continue?';
  const answer = 'Yes, the Inbox answer was delivered.';
  const summary = 'Release smoke workflow completed.';
  const prerequisite = `${taskId}-gate`;
  const agent = 'office-smoke-agent';
  const id = `pty-${agent}`;
  const agentApi = await startSmokeAgent(page, id);
  try {
    const dispatched = await agentApi('hive/dispatch', {
      taskId, title: 'Office release smoke check', to: agent, dependsOn: [prerequisite],
      body: '**Markdown in a task popup**\n\n- Nested detail',
    });
    assert.equal(dispatched.ok, true);
    assert.equal(dispatched.deferred, true, 'The prerequisite keeps the fixture from launching a provider');
    assert.equal(dispatched.deferredReason.split(prerequisite).length, 2, 'The dependency is listed once');

    await page.locator('nav [data-screen="tasks"]').click();
    await page.locator('[data-task-card], [data-task-row]').filter({ hasText: 'Office release smoke check' }).first().click();
    const taskDetails = page.getByRole('dialog').filter({ hasText: 'Office release smoke check' });
    await taskDetails.locator('.cth-md-preview').getByText('Markdown in a task popup', { exact: true }).waitFor();
    await taskDetails.locator('.cth-md-preview li').getByText('Nested detail', { exact: true }).waitFor();
    await page.keyboard.press('Escape');
    await taskDetails.waitFor({ state: 'hidden' });

    assert.equal((await agentApi('hive/ask', { taskId, question })).ok, true);

    const inbox = page.locator('nav [data-screen="inbox"]');
    const count = page.getByRole('button', { name: /Inbox.*1 waiting/ });
    await count.waitFor();
    const notice = inbox.locator('[data-inbox-notice]');
    const rail = page.locator('[data-pro-rail]');
    const wasCollapsed = await rail.getAttribute('data-pro-rail') === 'collapsed';
    for (const collapsed of [wasCollapsed, !wasCollapsed]) {
      await notice.waitFor();
      assert.equal(await notice.getAttribute('aria-hidden'), 'true');
      assert.equal(await notice.textContent(), '');
      assert.match(await inbox.getAttribute('aria-label'), /Inbox.*1 waiting/);
      if (collapsed) assert.equal(await inbox.getAttribute('title'), await inbox.getAttribute('aria-label'));
      await rail.getByRole('button', { name: collapsed ? 'Expand the rail' : 'Collapse the rail' }).click();
      await page.locator(`[data-pro-rail="${collapsed ? 'open' : 'collapsed'}"]`).waitFor();
    }
    await inbox.click();
    assert.equal(await inbox.getAttribute('aria-current'), 'page');
    await page.getByRole('button', { name: /Ask me.*Questions waiting/ }).click();
    const card = page.locator(`[data-ask-card="${taskId}"]`);
    await card.getByText(question, { exact: true }).waitFor();
    await card.locator('textarea').fill(answer);
    const response = page.waitForResponse(r => r.url().endsWith(`/${tasksPath}/resolve-question`));
    await card.getByRole('button', { name: 'Answer', exact: true }).click();
    assert.equal((await (await response).json()).remaining, 0);
    await count.waitFor({ state: 'hidden' });
    await notice.waitFor({ state: 'detached' });
    assert.equal(await inbox.getAttribute('aria-label'), null);

    await api(page, 'POST', 'hive/tasks', { id: prerequisite, status: 'done', title: 'Fixture prerequisite' });
    const resumed = await agentApi('hive/dispatch', {
      taskId, title: 'Office release smoke check', to: agent, dependsOn: [prerequisite],
    });
    assert.equal(resumed.ok, true, resumed.error);
    assert.equal(resumed.task.assignee, agent);
    assert.ok(resumed.task.assignmentReceipt);
    assert.deepEqual(resumed.task.staffing, dispatched.task.staffing);
    const completed = await agentApi('hive/complete', { taskId, summary });
    assert.equal(completed.ok, true);
    const task = (await api(page, 'GET', 'hive/tasks')).tasks.find(card => card.id === taskId);
    assert.equal(task?.humanQA[0]?.a, answer);
    assert.equal(task?.status, 'done');
    assert.equal(task?.summary, summary);
    console.log('Office dispatch, Ask me, and task completion passed');
  } finally {
    await api(page, 'POST', 'pty/kill', { id });
    await api(page, 'DELETE', tasksPath);
    await api(page, 'DELETE', `hive/tasks/${prerequisite}`);
  }
}

async function checkTerminalStreams(page) {
  const program = `
    const terminal = require('node:readline').createInterface({ input: process.stdin });
    console.log('SMOKE-STREAM-READY');
    terminal.once('line', () => {
      let line = 0;
      const count = Number(process.argv[1]);
      const timer = setInterval(() => {
        for (let i = 0; i < 10; i++) console.log('SMOKE-STREAM-LINE-' + (++line));
        if (line === count) clearInterval(timer);
      }, 50);
    });
  `;
  for (const counts of [[1000], [300, 300, 300]]) {
    const streams = Object.fromEntries(counts.map((count, index) => [`pty-office-smoke-stream-${index}`, count]));
    try {
      await Promise.all(Object.entries(streams).map(async ([id, count]) => {
        const result = await api(page, 'POST', 'pty/spawn', {
          id, cwd: workspace, provider: 'opencode', command: 'node', args: ['-e', program, String(count)],
        });
        assert.equal(result.ok, true, result.error);
      }));
      await page.evaluate(ids => {
        window.smokeStreams = Object.fromEntries(ids.map(id => {
          const stream = { text: '' };
          stream.stop = window.cth.onPtyData(id, data => { stream.text += data; });
          return [id, stream];
        }));
      }, Object.keys(streams));
      await page.waitForFunction(() => Object.values(window.smokeStreams).every(stream =>
        stream.text.includes('SMOKE-STREAM-READY')));
      await Promise.all(Object.keys(streams).map(async id => {
        const written = await api(page, 'POST', 'pty/write', { id, data: 'start\r' });
        assert.equal(written.ok, true, written.error);
      }));
      await page.waitForFunction(expected => Object.entries(expected).every(([id, count]) =>
        window.smokeStreams[id].text.includes(`SMOKE-STREAM-LINE-${count}\r\n`)), streams, { timeout: 10000 });
      const lines = await page.evaluate(() => Object.values(window.smokeStreams).map(stream =>
        Array.from(stream.text.matchAll(/SMOKE-STREAM-LINE-(\d+)/g), match => Number(match[1]))));
      assert.deepEqual(lines, counts.map(count => Array.from({ length: count }, (_, index) => index + 1)));
    } finally {
      await page.evaluate(() => Object.values(window.smokeStreams ?? {}).forEach(stream => stream.stop()));
      await Promise.allSettled(Object.keys(streams).map(id => api(page, 'POST', 'pty/kill', { id })));
    }
  }
  console.log('PTY streams delivered 1,000 sustained lines and three concurrent 300-line streams in order');
}

async function checkDeferredIde(page) {
  const filename = 'office-smoke-editor.txt';
  const original = 'IDE fixture content';
  const addition = ' with saved changes';
  const roots = { root: workspace, rel: filename };
  const viewport = page.viewportSize();
  assert.ok((await api(page, 'POST', 'fs/create', roots)).ok);
  assert.ok((await api(page, 'POST', 'fs/write', { ...roots, content: original })).ok);

  const fsRequests = /\/api\/v1\/fs\/(list|read|write)$/;
  const fixtureFs = route => {
    const request = route.request();
    if (request.method() !== 'POST') return route.fallback();
    const { root, rel } = request.postDataJSON();
    if (root !== workspace || !['', filename].includes(rel)) return route.fallback();
    return route.continue();
  };
  await page.route(fsRequests, fixtureFs);
  try {
    await page.locator('nav [data-screen="home"]').click();
    const mac = await page.evaluate(() => /mac/i.test(navigator.userAgent));
    await page.keyboard.press(mac ? 'Meta+i' : 'Control+i');
    const panel = page.locator('[data-ide-panel]');
    await panel.waitFor();
    const tree = panel.locator('[data-file-tree]');
    const fileRow = tree.locator(`button[data-tree-row="${filename}"]`);
    await fileRow.waitFor();
    await tree.locator('[data-tree-row][tabindex="0"]').focus();
    await page.keyboard.press('Home');
    await fileRow.focus();
    await page.keyboard.press('Enter');
    await panel.locator('.monaco-editor .view-lines').getByText(original, { exact: true }).click();
    await page.keyboard.press(mac ? 'Meta+a' : 'Control+a');
    await page.keyboard.type(original + addition);
    const waitForEdit = () => page.waitForFunction(expected =>
      document.querySelector('[data-ide-panel] .monaco-editor .view-lines')
        ?.textContent.replace(/\u00a0/g, ' ').trim() === expected, original + addition);
    await waitForEdit();
    await page.setViewportSize({ width: 390, height: viewport.height });
    const toolbar = panel.locator('[data-ide-top]');
    const keys = toolbar.getByRole('button', { name: 'Keyboard', exact: true });
    await keys.click();
    const shortcuts = panel.getByRole('dialog', { name: 'Keyboard' });
    await shortcuts.waitFor();
    const bounds = await shortcuts.boundingBox();
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390, 'Keyboard shortcuts fit the narrow IDE');
    await page.keyboard.press('Escape');
    await shortcuts.waitFor({ state: 'hidden' });
    const close = toolbar.getByRole('button', { name: /close ide/i });
    await close.focus();
    await close.click();
    const unsaved = page.locator('[data-ide-unsaved]');
    const cancel = unsaved.getByRole('button', { name: /cancel/i });
    const save = unsaved.locator('[data-ide-unsaved-save]');
    assert.ok(await save.evaluate(button => button === document.activeElement));
    await page.keyboard.press('Tab');
    assert.ok(await cancel.evaluate(button => button === document.activeElement));
    await page.keyboard.press('Shift+Tab');
    assert.ok(await save.evaluate(button => button === document.activeElement));
    await page.keyboard.press('Escape');
    await unsaved.waitFor({ state: 'hidden' });
    assert.ok(await close.evaluate(button => button === document.activeElement));
    await page.setViewportSize(viewport);
    await waitForEdit();

    await close.click();
    const written = page.waitForResponse(response => response.url().endsWith('/api/v1/fs/write'));
    await unsaved.locator('[data-ide-unsaved-save]').click();
    assert.ok((await written).ok());
    await panel.waitFor({ state: 'hidden' });
    const file = await api(page, 'POST', 'fs/read', roots);
    assert.equal(file.content, original + addition);
    console.log('Deferred IDE opened a file and preserved edits through Cancel and Save');
  } finally {
    await page.setViewportSize(viewport);
    await page.unroute(fsRequests, fixtureFs);
    await api(page, 'POST', 'fs/trash', roots);
  }
}

async function checkAutomationScheduleRefresh(page) {
  const id = 'office-smoke-schedule-update';
  const label = 'Office smoke schedule update';
  const mission = { id, label, to: 'god', intervalMs: 86400000, body: 'Smoke test', enabled: false, kind: 'dispatch' };
  await page.locator('nav [data-screen="automations"]').click();
  const row = page.locator('[data-automation-row="schedule"]').filter({ hasText: label });
  try {
    assert.ok((await api(page, 'PATCH', 'missions', { [id]: mission })).ok);
    await row.getByText('never fired', { exact: false }).waitFor();
    assert.ok((await api(page, 'PATCH', 'missions', { [id]: { ...mission, lastFiredAt: Date.now() } })).ok);
    await row.getByText(/^last /i).waitFor();
    console.log('Automations reflects schedule changes while the screen stays open');
  } finally {
    await api(page, 'PATCH', 'missions', { [id]: null });
  }
}

async function checkLiveHome() {
  const password = process.env.OFFICE_SMOKE_OPERATOR_PASSWORD;
  const page = await browser.newPage({
    serviceWorkers: 'block',
    httpCredentials: password ? { username: 'operator', password, origin: base.origin } : undefined,
  });
  try {
    await checkLiveNavigation(page);
  } finally {
    await closePage(page, suite, 'live');
  }
}

async function checkLiveNavigation(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.context().route('**/*', route => {
    const request = route.request();
    return allowLiveRequest(base, request.method(), request.url())
      ? route.continue() : route.fulfill({ status: 403, json: { ok: false } });
  });
  // Keep the browser end local. Even connecting a terminal socket can attach a viewer.
  await page.context().routeWebSocket('**/*', socket => socket.onMessage(() => {}));
  const [response] = await Promise.all([
    page.waitForResponse(response => response.url() === new URL('/api/v1/startup', base).href),
    page.goto(base.href, { waitUntil: 'domcontentloaded' }),
  ]);
  assert.ok(response.ok(), `Office startup returned ${response.status()}`);
  assert.ok((await response.json()).config.onboardingComplete, 'Live Office has not completed onboarding');
  for (const screen of ['tasks', 'home']) {
    const link = page.locator(`nav [data-screen="${screen}"]`);
    await link.click();
    await page.locator(`[data-office-pane="${screen}"]:not([data-office-preparing])`).waitFor();
    assert.equal(await link.getAttribute('aria-current'), 'page');
  }
  await page.locator('[data-home-floor="drawn"] canvas, [data-home-no-draw]').first().waitFor();
  assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0);
  assert.deepEqual(errors, []);
  console.log('Deployed startup and Tasks/Home navigation passed with read-only startup and terminal checks');
}

async function checkRegression() {
  if (workspace) await checkOnboardingThemes(browser, { base, workspace, suite });
  for (const { saved, language, missingLocale } of [
    { saved: 'en', language: 'en' },
    { saved: 'tr', language: 'tr' },
    { saved: 'tr', language: 'en', missingLocale: 'tr.js' },
  ]) {
    const password = process.env.OFFICE_SMOKE_OPERATOR_PASSWORD;
    const touch = Boolean(taskId && missingLocale && suite === 'full');
    const page = await browser.newPage({
      httpCredentials: password ? { username: 'operator', password, origin: base.origin } : undefined,
      hasTouch: touch,
      viewport: touch ? { width: 1440, height: 900 } : undefined,
    });
    let orchestrator;
    let stage = 'startup';
    const pageErrors = [];
    const run = async (check, ...args) => {
      stage = check.name;
      await check(page, ...args);
      assert.deepEqual(pageErrors, [], `Browser errors during ${stage}`);
    };
    try {
      let checkTempCompletion;
      const localeResponses = [];
      page.on('pageerror', error => pageErrors.push(error.stack ?? error.message));
      page.on('console', message => {
        if (/two children with the same key/i.test(message.text())) pageErrors.push(message.text());
      });
      page.on('response', response => {
        if (new URL(response.url()).pathname.includes('/assets/locales/')) {
          localeResponses.push([new URL(response.url()).pathname.split('/').at(-1), response.status()]);
        }
      });
      await page.route('**/api/v1/**', route => {
        const request = route.request();
        const path = new URL(request.url()).pathname;
        if (['GET', 'HEAD', 'OPTIONS'].includes(request.method()) || path === '/api/v1/hive/human-mail-since' ||
          (path === '/api/v1/memory' && request.method() === 'POST') ||
          path === '/api/v1/agent-file/plan' ||
          (taskId && saved === 'en' && path === '/api/v1/config' && request.method() === 'PATCH' &&
            request.postDataJSON()?.antigravityEffort === 'high') ||
          path === `/api/v1/hive/tasks/${taskId}/resolve-question` && taskId && saved === 'en') {
          return route.fallback();
        }
        return route.fulfill({ json: { ok: false } });
      });
      // Use the built image's real assets and APIs with a completed onboarding
      // state and voice availability. No provider keys or network calls are needed.
      await page.route('**/api/v1/startup', async route => {
        const response = await route.fetch();
        const snapshot = await response.json();
        assert.ok(snapshot.config, 'Office startup returned a config');
        await route.fulfill({
          response,
          json: { ...snapshot, config: { ...snapshot.config, onboardingComplete: true } },
        });
      });
      await page.route('**/api/v1/realtime/has-key', route => route.fulfill({
        json: { hasKey: true, hasGeminiKey: true, hasOpenAiKey: false },
      }));
      if (missingLocale) {
        await page.route(`**/assets/locales/${missingLocale}`, route => route.fulfill({ status: 404 }));
      }
      await page.addInitScript(code => {
        if (window !== window.top) return;
        localStorage.setItem('cth.language', code);
        localStorage.setItem('cth.voiceActiveMode', 'off');
        window.__briefRecoveryExposed = false;
        const boot = new MutationObserver(() => {
          const recovery = document.querySelector('[data-boot-overlay]');
          if (!recovery || recovery.querySelector('button')) return;
          const splash = document.getElementById('cth-splash');
          if (!splash || splash.style.opacity === '0') window.__briefRecoveryExposed = true;
        });
        boot.observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
      }, saved);
      if (saved === 'en' && taskId) {
        checkTempCompletion = await tempCompletionFixture(page, run);
        await configureFixture(page);
        orchestrator = await holdOrchestratorLaunch(page);
      }
      const checkUsage = taskId && language === 'en' && suite === 'full'
        ? await installUsageFixture(page, Boolean(missingLocale)) : null;
      const floor = '**/assets/OfficeFloor-*.js';
      const releaseFloor = saved === 'en' ? await holdAsset(page, floor) : null;
      try {
        await Promise.all([
          releaseFloor && page.waitForRequest(floor),
          page.goto(base.href, { waitUntil: 'domcontentloaded' }),
        ]);
        if (releaseFloor) {
          await page.locator('[data-home-floor="loading"]').waitFor({ state: 'attached' });
          assert.equal(await page.locator('#cth-splash').isVisible(), true, 'Startup covers an unfinished floor');
        }
      } finally {
        releaseFloor?.();
      }
      const button = page.locator('[data-composer-voice-mode="off"]').first();
      await button.waitFor({ state: 'visible' }).catch(error => {
        throw new Error(`Office voice button failed to render (${language}): ${pageErrors.join('; ') || error.message}`, { cause: error });
      });
      assert.equal(await button.isEnabled(), true, 'Voice control is usable on the home page');
      await page.locator(`html[lang="${language}"]`).waitFor({ state: 'attached' });
      assert.deepEqual(pageErrors, []);
      const expectedLocales = missingLocale ? [[missingLocale, 404]] : language === 'tr' ? [['tr.js', 200]] : [];
      assert.deepEqual(localeResponses, expectedLocales);
      const startupScriptBytes = await page.evaluate(() => performance.getEntriesByType('resource')
        .filter(entry => new URL(entry.name).pathname.endsWith('.js'))
        .reduce((size, entry) => size + entry.decodedBodySize, 0));
      assert.equal(await page.evaluate(() => performance.getEntriesByType('resource')
        .some(entry => /\/office-(?:markdown|ide-panel|capabilities|integrations|settings)\.js$/.test(new URL(entry.name).pathname))), false,
      'An idle Home keeps feature modules off the startup path');
      // Rendering behind the boot overlay is not sufficient. Check that a user
      // can reach the control without starting a real provider session.
      // Software WebGL on slower 2-vCPU CI runners can take >5s to settle before
      // DRAW_WAIT_MS (8s) / SPLASH_CEILING_MS (10s) clears #cth-splash while
      // the orchestrator launch remains held below.
      await button.click({ trial: true, timeout: orchestrator ? 15000 : 30000 });
      assert.equal(await page.evaluate(() => window.__briefRecoveryExposed), false,
        'Startup keeps brief reconnects behind the splash');
      assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0);
      console.log(`Office home rendered (${language}${missingLocale ? ' fallback' : ''}, ${startupScriptBytes} decoded script bytes)`);
      if (checkUsage) await run(checkUsage);
      if (touch) await run(checkTouchLayout);
      if (orchestrator) {
        stage = 'pending orchestrator launch';
        assert.deepEqual(await terminalConstructors(page), [], 'Home defers xterm and its add-ons');
        await Promise.race([
          orchestrator.launch,
          delay(5000, null, { ref: false }).then(() => assert.fail('Expected an orchestrator launch request')),
        ]);
        const tasks = page.locator('nav [data-screen="tasks"]');
        await tasks.click({ timeout: 5000 });
        assert.equal(await tasks.getAttribute('aria-current'), 'page');
        await page.locator('nav [data-screen="home"]').click();
        await button.click({ trial: true });
        orchestrator.release();
        console.log('Home and Tasks work while the orchestrator launch is pending');
      }
      if (saved === 'en') {
        await run(checkEntryPoints);
        await run(checkDeferredWebhookPopups);
        await run(checkDeferredVoice);
        await run(checkOfficeScreens);
        await run(checkWorkbenchPreview);
        if (suite === 'full') await run(checkDictationSettingsLayout);
        await run(checkRestoreDestination);
        if (taskId) await run(checkResetCancellation);
        if (suite === 'full') await run(checkCompactOffice, Boolean(taskId));
        if (taskId) {
          // Source CI owns viewport matrices and simulated interactions. Exercise
          // packaged assets, real API writes, PTYs and reconnects on every image.
          if (suite === 'full') await run(checkNarrowControls);
          await run(checkAutomationScheduleRefresh);
          await run(checkMemoryGraph);
          await run(checkMemorySearch);
          if (suite === 'full') {
            await run(checkNewTaskKeyboard);
            await run(checkMarketplaceRecovery);
          }
          await run(checkGraphicDesignerTemplate);
          if (suite === 'full') await run(checkSharePrompt);
          await run(checkDeferredIde);
          await run(checkTerminalStreams);
          await run(checkCleanRosterUnload);
          if (suite === 'full') {
            await run(checkAgentDetails);
            await run(checkTaskBoardWindow);
          }
          await run(checkTaskWorkflow);
          await run(checkTempCompletion);
          await run(checkProviderConcurrencySetting);
        }
        await run(checkAntigravitySettings, workspace);
        await run(checkSkillInventoryPopups);
        stage = 'switch to Arabic';
        await page.locator('[data-sidebar-settings]').click();
        await page.getByRole('navigation', { name: /^settings$/i })
          .getByRole('button', { name: 'General', exact: true }).click();
        await page.locator('#settings-language').selectOption('ar');
        await page.locator('html[lang="ar"][dir="rtl"]').waitFor({ state: 'attached' });
        await page.waitForFunction(() => localStorage.getItem('cth.language') === 'ar');
        assert.deepEqual(localeResponses, [['ar.js', 200]]);
        assert.deepEqual(pageErrors, []);
      }
    } catch (cause) {
      const locale = missingLocale ? `${saved} fallback to ${language}` : language;
      throw new Error(`Office ${suite} (${engine}, ${locale}) failed during ${stage}`, { cause });
    } finally {
      orchestrator?.release();
      await closePage(page, suite, missingLocale ? 'fallback' : language);
    }
  }
}

try {
  if (suite === 'live') await checkLiveHome();
  else await checkRegression();
} finally {
  const timer = watchShutdown(suite, 'closing the browser');
  await browser.close();
  clearTimeout(timer);
  watchShutdown(suite, 'waiting for Node to exit');
}
