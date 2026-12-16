import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, webkit } from 'playwright';
import { checkCompactOffice } from './compact-office.mjs';

const base = new URL(process.env.OFFICE_SMOKE_URL || 'http://127.0.0.1:3110');
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
const taskId = workspace ? `office-smoke-${randomUUID()}` : null;
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
assert.ok(['chromium', 'webkit'].includes(engine), 'Use chromium or webkit for the browser smoke test');
assert.ok(!workspace || ['127.0.0.1', 'localhost'].includes(base.hostname),
  'The write smoke test requires an isolated loopback server');
const browser = await (engine === 'webkit' ? webkit : chromium).launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});

async function api(page, method, path, data) {
  const response = await page.request.fetch(new URL(`/api/v1/${path}`, base).href, { method, data });
  assert.ok(response.ok(), `${method} ${path} returned ${response.status()}`);
  return response.json();
}

async function holdAsset(page, pattern) {
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route(pattern, async route => {
    await pending;
    await route.continue();
  }, { times: 1 });
  return release;
}

async function checkOnboardingThemes() {
  const page = await browser.newPage();
  const release = await holdAsset(page, '**/assets/office-CG8KwfZ-.png');
  await page.route('**/assets/cover-JB0wiq1H.png', route => route.fulfill({ status: 404 }));
  await page.route('**/api/v1/startup', async route => {
    const response = await route.fetch();
    const snapshot = await response.json();
    await route.fulfill({
      response,
      json: { ...snapshot, config: { ...snapshot.config, onboardingComplete: false } },
    });
  });
  await page.addInitScript(() => {
    if (window === window.top) localStorage.setItem('cth.language', 'en');
  });
  try {
    await page.goto(base.href, { waitUntil: 'domcontentloaded' });
    const workspaceHeading = page.getByRole('heading', { name: 'Name your workspace' });
    await workspaceHeading.waitFor();
    await page.getByText('Non-technical', { exact: true }).click();
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await page.locator('[data-onboard-themes-loading]').waitFor();
    assert.equal(await workspaceHeading.isVisible(), true);
    assert.equal(await page.getByRole('heading', { name: 'Pick a simulation.' }).count(), 0);
    release();
    const themes = page.locator('[data-onboard-theme-step="ready"]');
    const themeHeading = themes.getByRole('heading', { name: 'Pick a simulation.' });
    await themeHeading.waitFor();
    assert.equal(await themes.locator('[data-onboard-theme]').count(), 8);
    assert.equal(await themes.getByText('Preview unavailable', { exact: true }).count(), 1);
    assert.equal(await themes.locator('.ob-sim-frame img').evaluateAll(images =>
      images.length === 7 && images.every(image => image.complete && image.naturalWidth > 0)), true);
    await themes.locator('[data-onboard-theme="wizard-school"]').click();
    assert.equal(await themes.locator('[data-onboard-theme="wizard-school"] input').isChecked(), true);
    await themes.getByRole('button', { name: /^continue$/i }).click();
    await themeHeading.waitFor({ state: 'hidden' });
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await themeHeading.waitFor();
    assert.equal(await themes.locator('[data-onboard-theme="wizard-school"] input').isChecked(), true);
    console.log('Onboarding reveals decoded theme covers together and labels a failed cover');
  } finally {
    release();
    await page.close();
  }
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
      await checkCapabilityLayout(page);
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

async function checkMarketplaceRecovery(page) {
  const pattern = '**/api/v1/catalog/capabilities';
  let scenario = 'unavailable';
  let requests = 0;
  const route = async request => {
    requests++;
    if (scenario === 'unavailable') return request.fulfill({ status: 503, json: { error: 'fixture unavailable' } });
    if (scenario === 'disconnected') return request.abort('failed');
    if (scenario === 'empty') return request.fulfill({ json: { version: 1, entries: [], purposes: [] } });
    return request.fallback();
  };
  await page.route(pattern, route);
  try {
    await page.locator('nav [data-screen="capabilities"]').click();
    const pane = page.locator('[data-office-pane="capabilities"]:not([data-office-preparing])');
    await pane.getByRole('tab', { name: 'Marketplace', exact: true }).click();
    const failure = pane.locator('[data-catalog-missing][role="alert"]');
    const empty = pane.locator('[data-catalog-missing][role="status"]');
    const retry = pane.getByRole('button', { name: 'Try again', exact: true });
    await failure.getByText('Marketplace is unavailable', { exact: true }).waitFor();
    assert.ok(await failure.evaluate(element => element === element.parentElement.firstElementChild));
    assert.equal(await empty.count(), 0);
    assert.equal(requests, 1);

    scenario = 'disconnected';
    await retry.click();
    await failure.getByText('Marketplace is unavailable', { exact: true }).waitFor();
    assert.equal(requests, 2);
    assert.equal(await empty.count(), 0);

    scenario = 'empty';
    await retry.click();
    await empty.getByText('The catalog is empty', { exact: true }).waitFor();
    assert.equal(await failure.count(), 0);
    assert.equal(requests, 3);

    scenario = 'restored';
    await retry.click();
    await pane.locator('[data-catalog-bar]').waitFor();
    assert.equal(await pane.locator('[data-catalog-missing]').count(), 0);
    assert.equal(requests, 4);
  } finally {
    await page.unroute(pattern, route);
  }
  const reusesCatalog = await page.evaluate(async () => {
    const first = await window.cth.capabilitiesCatalog();
    const second = await window.cth.capabilitiesCatalog();
    return first?.entries.length > 0 && second === first;
  });
  assert.ok(reusesCatalog, 'Revalidation reuses the parsed catalog');
  console.log('Marketplace handles failures, reloads on Retry, and reuses a revalidated catalog');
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
    for (const width of [600, 390]) {
      await page.setViewportSize({ width, height: viewport.height });
      await page.locator('nav [data-screen="home"]').click();
      await checkReachable(activePane('home').locator('[data-home-chat-toggle]'));
      await page.locator('[data-office-menu-toggle]').click();
      await page.locator('nav [data-screen="capabilities"]').click();
      const tabs = activePane('capabilities').locator('[data-capabilities-tabs] [role="tab"]');
      await tabs.last().waitFor();
      assert.equal(await tabs.count(), 4);
      for (const tab of await tabs.all()) {
        await checkReachable(tab, { scroll: false });
        await tab.click();
        assert.equal(await tab.getAttribute('aria-selected'), 'true');
      }
      await page.locator('nav [data-screen="inbox"]').click();
      await checkReachable(activePane('inbox').locator('[data-inbox-thread]').getByRole('button', { name: /^send$/i }).last());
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
  await page.route('**/api/v1/config', fakeMicGate);
  await page.route('**/api/v1/realtime/mint-token', route => route.fulfill({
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
  assert.ok((await runtime).ok());
  await micOff;
  await off.waitFor();
  await page.unroute('**/api/v1/config', fakeMicGate);
  const exportsLoaded = await page.evaluate(async () => {
    const entry = performance.getEntriesByType('resource')
      .find(resource => new URL(resource.name).pathname.endsWith('/realtime-sdk.js'));
    const [sdk, agent] = await Promise.all([
      import(entry.name),
      import(new URL('./agent-Dzq047OD.js', entry.name).href),
    ]);
    return typeof sdk.RealtimeSession === 'function' && typeof sdk.tool === 'function' &&
      typeof agent.SandboxAgent === 'function';
  });
  assert.ok(exportsLoaded);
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

async function checkAntigravitySettings(page) {
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  const model = { label: 'Fixture Antigravity model with a long name', effort: 'medium' };
  const antigravity = '**/api/v1/antigravity/';
  await page.route(antigravity + 'effective-model', async route => {
    await pending;
    await route.fulfill({ json: { model, effortSupport: { adjustable: true, available: ['medium', 'high'] } } });
  });
  await page.route(antigravity + 'account', async route => {
    await pending;
    await route.fulfill({ json: { email: 'fixture-account-for-antigravity@example.test' } });
  });
  await page.route(antigravity + 'image-status', async route => {
    await pending;
    await route.fulfill({ json: { outcome: 'exported', observedAt: Date.now() } });
  });

  await page.evaluate(() => window.dispatchEvent(new CustomEvent('cth:open-settings', {
    detail: { section: 'OpenCode' },
  })));
  const settings = page.getByRole('navigation', { name: /^settings$/i });
  const effort = page.getByRole('combobox', { name: 'Antigravity default reasoning effort', exact: true });
  const signIn = page.getByRole('button', { name: 'Sign in to Antigravity', exact: true });
  await page.locator('[data-opencode-settings]').waitFor();
  assert.equal(await signIn.count(), 0);
  await settings.getByRole('button', { name: 'Agents & Models', exact: true }).click();
  assert.equal(await effort.count(), 0);
  await settings.getByRole('button', { name: 'Antigravity', exact: true }).click();
  const panel = page.locator('[data-antigravity-settings]');
  await panel.getByText('Effective model · Checking…', { exact: true }).waitFor();
  const before = await Promise.all([effort.boundingBox(), signIn.boundingBox()]);
  release();
  await panel.getByText(`Effective model · ${model.label}`, { exact: true }).waitFor();
  await panel.getByText(/Signed in as fixture-account/).waitFor();
  await panel.getByText(/Latest Office image run · Verified export/).waitFor();
  assert.deepEqual(await Promise.all([effort.boundingBox(), signIn.boundingBox()]), before);

  if (workspace) {
    await effort.selectOption('high');
    const saved = page.waitForResponse(response =>
      response.url().endsWith('/api/v1/config') && response.request().method() === 'PATCH');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    assert.equal((await (await saved).json()).antigravityEffort, 'high');
    await page.waitForFunction(async () => (await window.cth.getConfig())?.antigravityEffort === 'high');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.locator('[data-sidebar-settings]').click();
    await settings.getByRole('button', { name: 'Antigravity', exact: true }).click();
    assert.equal(await effort.inputValue(), 'high');
  }
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await panel.waitFor({ state: 'hidden' });
  console.log('Antigravity controls stayed in place while account, model, and image details loaded');
}

async function checkSkillInventoryPopups(page) {
  const name = 'office-smoke-popup-skill';
  const requests = { bundled: 0, local: 0, removed: 0 };
  await page.route('**/api/v1/skills/catalog', route => {
    requests.bundled++;
    return route.fulfill({ json: { skills: [{ name: 'popup-bundled', bundledPath: '/fixture/bundled' }] } });
  });
  await page.route('**/api/v1/skills/local', route => {
    requests.local++;
    return route.fulfill({ json: requests.removed ? [] : [{ name, path: `/fixture/${name}`, version: 'first' }] });
  });
  await page.route('**/api/v1/skills/uninstall', route => {
    assert.equal(route.request().postDataJSON().path, `/fixture/${name}`);
    requests.removed++;
    return route.fulfill({ json: { ok: true } });
  });

  await page.locator('nav [data-screen="capabilities"]').click();
  await page.getByRole('tab', { name: /^Installed/ }).click();
  const installed = page.locator('[data-installed-tab]');
  const refresh = installed.locator('[data-installed-refresh]');
  await refresh.click();
  const card = installed.locator('[data-installed-skill]').filter({ hasText: name });
  await card.waitFor();
  const beforePopups = { ...requests };
  await card.click();
  await page.getByRole('dialog').getByText(name, { exact: true }).first().waitFor();
  await page.keyboard.press('Escape');

  await installed.locator('[data-manage-skills]').click();
  const manager = page.getByRole('dialog').filter({ has: page.getByRole('button', { name: 'Check for updates' }) });
  const remove = manager.getByRole('button', { name: 'Remove', exact: true });
  await remove.click();
  const confirmation = page.getByRole('dialog').last();
  await confirmation.getByRole('button', { name: 'Cancel' }).click();
  assert.deepEqual(requests, beforePopups, 'Opening and cancelling popups reuses inventory');

  await remove.click();
  await confirmation.getByRole('button', { name: 'Remove', exact: true }).click();
  await manager.getByText(name, { exact: true }).waitFor({ state: 'hidden' });
  assert.equal(requests.local, beforePopups.local + 1, 'Removal reloads local inventory once');
  assert.equal(requests.bundled, beforePopups.bundled, 'Removal preserves the bundled catalog');
  assert.equal(requests.removed, 1);
  await page.keyboard.press('Escape');

  const advancing = page.waitForResponse(response => response.url().endsWith('/api/v1/skills/proposals'));
  await page.locator('nav [data-screen="advance"]').click();
  await advancing;
  const advanceRefresh = page.locator('[data-advance-screen]').getByRole('button', { name: 'Refresh', exact: true });
  await page.locator('[data-advance-screen] button[title="Refresh live telemetry"]:enabled').waitFor();
  assert.equal(requests.local, beforePopups.local + 1, 'Advance reuses local inventory');
  assert.equal(requests.bundled, beforePopups.bundled, 'Advance reuses the bundled catalog');
  const catalogRefreshed = page.waitForResponse(response => response.url().endsWith('/api/v1/skills/catalog'));
  await advanceRefresh.click();
  await catalogRefreshed;
  assert.equal(requests.bundled, beforePopups.bundled + 1, 'Explicit refresh rereads the catalog');
  assert.equal(requests.local, beforePopups.local + 2, 'Explicit refresh rereads local inventory');
  console.log('Skill details, manager confirmations, and Advance share inventory and honor refreshes');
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

async function tempCompletionFixture(page) {
  const workerId = 'worker-smoke-completion';
  const name = 'Completion smoke temp';
  const finalResponse = 'Temp completed and saved the screenshot.';
  const worker = { workerId, name, job: 'Capture a screenshot', status: 'needs_recovery',
    provider: 'opencode', model: 'local/test', ageMs: 5000, tokensUsed: 10, baseBranch: 'main' };
  let finished = false;
  let events;
  let mutedSocket;
  await page.routeWebSocket('**/ws/events', socket => {
    events = socket;
    const server = socket.connectToServer();
    server.onMessage(message => {
      if (socket !== mutedSocket) socket.send(message);
    });
  });
  await page.route('**/api/v1/workers', route => route.fulfill({
    json: { live: finished ? [] : [worker], preserved: [], maxWorkers: 4 },
  }));
  await page.route('**/api/v1/workers/history', route => route.fulfill({
    json: finished ? [{ ...worker, id: 'finished-smoke-temp', result: 'done',
      spawnedAt: Date.now() - 5000, endedAt: Date.now(), finalResponse }] : [],
  }));
  return async () => {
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
    const item = { id: 'smoke-pending-hive', kind: 'inbox_wake', text: '[HIVE] Review the completed task' };
    let queues = { god: [item] };
    await page.route('**/api/v1/queues?groupedOnly=true', route => route.fulfill({ json: { ok: true, queues } }));
    await page.locator('nav [data-agent-name]').filter({ hasText: 'Smoke Orchestrator' }).click();
    await page.locator('[data-god-tab="messages"]').click();
    events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', item } }));
    const pending = page.locator('[data-queue-panel]').getByText(item.text, { exact: true });
    await pending.waitFor();
    queues = {};
    events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', deliveredId: item.id } }));
    await pending.waitFor({ state: 'hidden' });
    console.log('God’s pending Hive message cleared on delivery without reloading');
    await page.locator('nav [data-screen="tasks"]').click();
    const id = `${taskId}-reconnect`;
    const title = 'Task created during an event outage';
    const subject = 'Inbox update during an event outage';
    const card = page.locator('[data-task-card], [data-task-row]').filter({ hasText: title }).first();
    try {
      mutedSocket = events;
      await api(page, 'POST', 'hive/tasks', { id, status: 'todo', title });
      await api(page, 'POST', 'hive/send', {
        from: 'god', msg: { to: 'human', act: 'inform', subject, body: 'Recovered after reconnect' },
      });
      assert.equal(await card.count(), 0, 'The browser missed the original task event');
      const projects = page.waitForResponse(response => response.url().endsWith('/api/v1/projects/list'));
      const health = page.waitForResponse(response => response.url().endsWith('/api/v1/diagnostics/flow'));
      await events.close({ code: 1012, reason: 'Smoke test reconnect' });
      assert.ok((await projects).ok());
      assert.ok((await health).ok());
      await card.waitFor({ timeout: 10000 });
      const badge = page.locator('[data-agent-badge="god"]');
      await badge.hover({ timeout: 10000 });
      await page.getByText(subject, { exact: true }).waitFor({ timeout: 10000 });
      await card.click();
      const dialog = page.getByRole('dialog').filter({ hasText: title });
      await dialog.waitFor();
      await dialog.locator('[data-task-history] summary').click();
      await dialog.locator('[data-task-event]').first().waitFor({ timeout: 5000 });
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await badge.click();
      await badge.waitFor({ state: 'hidden' });
      console.log('Reconnect restored missed tasks and unread mail and refreshed projects and Advance health');
    } finally {
      mutedSocket = null;
      await api(page, 'DELETE', `hive/tasks/${id}`);
    }
    await page.locator('nav [data-screen="home"]').click();
  };
}

async function checkProviderConcurrencySetting(page) {
  const initial = await api(page, 'PATCH', 'config', { onboardingComplete: true });
  await page.route('**/api/v1/config', route => {
    const request = route.request();
    if (request.method() === 'PATCH' && Object.keys(request.postDataJSON()).join() === 'maxConcurrentPerProvider') {
      return route.continue();
    }
    return route.fallback();
  });
  await page.locator('nav [data-agent-name]').filter({ hasText: 'Smoke Orchestrator' }).click();
  await page.locator('[data-god-tab="config"]').click();
  const section = page.locator('[data-temp-provider-concurrency]');
  const select = section.getByRole('combobox', { name: 'Max concurrent per provider' });
  await select.waitFor();
  const next = initial.maxConcurrentPerProvider === 2 ? 3 : 2;
  const saved = page.waitForResponse(response => response.url().endsWith('/api/v1/config') && response.request().method() === 'PATCH');
  await select.selectOption(String(next));
  assert.equal((await (await saved).json()).maxConcurrentPerProvider, next);
  assert.equal((await api(page, 'GET', 'config')).maxConcurrentPerProvider, next);
  await page.locator('[data-god-tab="messages"]').click();
  await page.locator('[data-god-tab="config"]').click();
  assert.equal(await select.inputValue(), String(next));
  await page.locator('nav [data-screen="home"]').click();
  console.log('The provider concurrency setting saved from the Temp Model card');
}

async function checkNotifications(page) {
  const subject = 'Smoke test notification';
  await api(page, 'POST', 'hive/send', {
    from: 'god', msg: { to: 'human', act: 'inform', subject, body: 'Visible in the sidebar' },
  });
  const badge = page.locator('[data-agent-badge="god"]');
  await badge.waitFor({ timeout: 20000 });
  await badge.hover();
  await page.getByText(subject, { exact: true }).waitFor();
  await badge.click();
  await badge.waitFor({ state: 'hidden' });
  await page.locator('nav [data-screen="home"]').click();

  // Exercise the receipt across a server ID change without launching a model.
  await page.route('**/api/v1/agents/god/messages', route => route.fulfill({
    json: { ok: true, item: { id: 'smoke-server-queue-id', createdAt: Date.now() } },
  }));
  const composer = page.locator('[data-office-pane="home"]:not([data-office-preparing]) [data-home-input] textarea').first();
  await composer.fill('Check the delivery receipt');
  await composer.press('Enter');
  await page.locator('[data-home-receipt="queued"]').waitFor();
  const signal = async event => {
    await page.evaluate(async event => {
      const url = performance.getEntriesByType('resource').find(
        entry => new URL(entry.name).pathname.endsWith('/ui-CyUfM8WT.js'),
      )?.name;
      const { eb: store } = await import(url);
      store.getState().syncServerQueues({}, { agentId: 'god', ...event });
    }, event);
  };
  await signal({ admittedId: 'smoke-server-queue-id' });
  await page.locator('[data-home-receipt="admitted"]').getByText('Queued in OpenCode', { exact: true }).waitFor();
  await signal({ deliveredId: 'smoke-server-queue-id' });
  const received = page.locator('[data-home-receipt="has"]');
  await received.getByText('Received by Smoke Orchestrator').waitFor({ timeout: 5000 });
  await received.hover();
  await received.waitFor({ state: 'hidden', timeout: 6000 });

  await page.unroute('**/api/v1/agents/god/messages');
  await page.route('**/api/v1/agents/god/messages', route => route.fulfill({
    status: 503, json: { ok: false },
  }));
  await composer.fill('Check the error receipt');
  await composer.press('Enter');
  const failed = page.locator('[data-home-receipt="failed"]');
  await failed.waitFor();
  await page.clock.install();
  await page.clock.fastForward(5000);
  assert.equal(await failed.isVisible(), true);
  await failed.getByRole('button', { name: 'Dismiss' }).click();
  await page.clock.fastForward(200);
  console.log('Office unread preview, acknowledgement, and send receipt expiry passed');
}

async function configureFixture(page) {
  const config = await api(page, 'GET', 'config');
  assert.ok(!config.onboardingComplete, 'Task fixtures require an unused Office server');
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
    await inbox.locator("[data-inbox-notice]").waitFor();
    await inbox.click();
    await page.getByRole('button', { name: /Ask me.*Questions waiting/ }).click();
    const card = page.locator(`[data-ask-card="${taskId}"]`);
    await card.getByText(question, { exact: true }).waitFor();
    await card.locator('textarea').fill(answer);
    const response = page.waitForResponse(r => r.url().endsWith(`/${tasksPath}/resolve-question`));
    await card.getByRole('button', { name: 'Answer', exact: true }).click();
    assert.equal((await (await response).json()).remaining, 0);
    await count.waitFor({ state: 'hidden' });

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

try {
  if (workspace) await checkOnboardingThemes();
  for (const { saved, language, missingLocale } of [
    { saved: 'en', language: 'en' },
    { saved: 'tr', language: 'tr' },
    { saved: 'tr', language: 'en', missingLocale: 'tr.js' },
  ]) {
    const password = process.env.OFFICE_SMOKE_OPERATOR_PASSWORD;
    const page = await browser.newPage(password ? {
      httpCredentials: { username: 'operator', password, origin: base.origin },
    } : {});
    let orchestrator;
    try {
      let checkTempCompletion;
      const pageErrors = [];
      const localeResponses = [];
      page.on('pageerror', error => pageErrors.push(error.stack ?? error.message));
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
        checkTempCompletion = await tempCompletionFixture(page);
        await configureFixture(page);
        orchestrator = await holdOrchestratorLaunch(page);
      }
      const releaseFloor = saved === 'en' ? await holdAsset(page, '**/OfficeFloor-B_pXRTlb.js') : null;
      try {
        await page.goto(base.href, { waitUntil: 'domcontentloaded' });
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
      if (orchestrator) {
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
        await checkDeferredWebhookPopups(page);
        await checkDeferredVoice(page);
        await checkOfficeScreens(page);
        await checkWorkbenchPreview(page);
        await checkDictationSettingsLayout(page);
        await checkRestoreDestination(page);
        await checkCompactOffice(page);
        if (taskId) {
          await checkNarrowControls(page);
          await checkAutomationScheduleRefresh(page);
          await checkMemoryGraph(page);
          await checkMemorySearch(page);
          await checkNewTaskKeyboard(page);
          await checkMarketplaceRecovery(page);
          await checkGraphicDesignerTemplate(page);
          await checkDeferredIde(page);
          await checkTerminalStreams(page);
          await checkCleanRosterUnload(page);
          await checkTaskBoardWindow(page);
          await checkTaskWorkflow(page);
          await checkTempCompletion();
          await checkNotifications(page);
          await checkProviderConcurrencySetting(page);
        }
        await checkAntigravitySettings(page);
        await checkSkillInventoryPopups(page);
        await page.evaluate(async () => {
          const entry = document.querySelector('link[href$="/assets/index-ChdtDDPz.js"]');
          const { p: setLanguage } = await import(entry.href);
          await setLanguage('ar');
        });
        await page.locator('html[lang="ar"][dir="rtl"]').waitFor({ state: 'attached' });
        assert.deepEqual(localeResponses, [['ar.js', 200]]);
        assert.deepEqual(pageErrors, []);
      }
    } finally {
      orchestrator?.release();
      await page.close();
    }
  }
} finally {
  await browser.close();
}
