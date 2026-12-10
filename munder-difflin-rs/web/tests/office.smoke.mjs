import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { chromium, webkit } from 'playwright';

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

async function checkOfficeScreens(page) {
  for (const screen of ['tasks', 'inbox', 'automations', 'memory', 'capabilities', 'diagnostics', 'integrations', 'advance', 'home']) {
    const row = page.locator(`nav [data-screen="${screen}"]`);
    await row.click();
    assert.equal(await row.getAttribute('aria-current'), 'page', `${screen} opened`);
    assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0, `${screen} rendered`);
    if (screen === 'capabilities') await checkCapabilityLayout(page);
    if (screen === 'advance') assert.equal(await page.getByText('Roles & Skills', { exact: true }).count(), 0);
  }
}

async function checkCapabilityLayout(page) {
  await page.getByRole('tab', { name: /Installed/ }).click();
  const installed = page.locator('[data-installed-tab]');
  await installed.locator('[data-installed-skill]').first().waitFor();
  const count = await installed.locator('[data-installed-skill]').count();
  await installed.locator('[data-manage-skills]').click();
  const manager = page.getByRole('dialog').last();
  await manager.getByRole('button', { name: 'Check for updates' }).waitFor();
  assert.equal(await manager.getByRole('button', { name: 'Open folder', exact: true }).count(), count);
  await page.keyboard.press('Escape');
  await page.getByRole('tab', { name: /Agent templates/ }).click();
  const viewport = page.viewportSize();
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
}

async function checkDictationSettingsLayout(page) {
  const original = page.viewportSize();
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('cth:open-settings', {
    detail: { section: 'Dictation & Meetings' },
  })));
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
  await page.routeWebSocket('**/ws/events', socket => {
    events = socket;
    socket.connectToServer();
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
    await page.route('**/api/v1/queues', route => route.fulfill({ json: { ok: true, queues } }));
    await page.locator('nav [data-agent-name]').filter({ hasText: 'Smoke Orchestrator' }).click();
    await page.locator('[data-god-tab="messages"]').click();
    events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', item } }));
    const pending = page.locator('[data-queue-panel]').getByText(item.text, { exact: true });
    await pending.waitFor();
    queues = {};
    events.send(JSON.stringify({ channel: 'queue:changed', payload: { agentId: 'god', deliveredId: item.id } }));
    await pending.waitFor({ state: 'hidden' });
    console.log('God’s pending Hive message cleared on delivery without reloading');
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
  const composer = page.locator('[data-home-input] textarea').first();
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
  await page.locator('[data-home-receipt="sent"]').waitFor();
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
    { id: 'worker-smoke-completion', name: 'Completion smoke temp', isTemp: true, provider: 'opencode',
      command: 'opencode', cwd: workspace, status: 'working', ptyId: 'pty-worker-smoke-completion' }],
    archived: [], restorable: [],
  });
}

// Run the actor-only endpoints with the broker identity issued at launch.
// The credential stays inside the test process, including in container runs.
async function agentApi(page, path, payload) {
  const id = `pty-office-smoke-agent`;
  const program = `
    const [path, payload] = process.argv.slice(1);
    fetch(process.env.MD_SERVER_URL + '/api/v1/' + path, {
      method: 'POST', body: payload,
      headers: {'content-type':'application/json', authorization:'Bearer ' + process.env.MD_BROKER_TOKEN}
    }).then(async response => {
      const result = await response.json();
      process.stdout.write('RESULT=' + Buffer.from(JSON.stringify(result)).toString('base64') + String.fromCharCode(10));
    });
    setInterval(() => {}, 1000);
  `;
  const spawn = await api(page, 'POST', 'pty/spawn', {
    id, cwd: workspace, provider: 'opencode', command: 'node',
    args: ['-e', program, path, JSON.stringify(payload)],
  });
  assert.equal(spawn.ok, true, spawn.error);
  try {
    for (let i = 0; i < 100; i++) {
      const { tail } = await api(page, 'GET', `pty/${id}/tail`);
      const match = /RESULT=([a-zA-Z0-9+/=]+)[\r\n]/.exec(tail);
      if (match) return JSON.parse(Buffer.from(match[1], 'base64').toString());
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw new Error(`Timed out waiting for ${path}`);
  } finally {
    await api(page, 'POST', 'pty/kill', { id });
  }
}

async function checkTaskWorkflow(page) {
  const tasksPath = `hive/tasks/${taskId}`;
  const question = 'May the release smoke task continue?';
  const answer = 'Yes, the Inbox answer was delivered.';
  const summary = 'Release smoke workflow completed.';
  const prerequisite = `${taskId}-gate`;
  try {
    const dispatched = await agentApi(page, 'hive/dispatch', {
      taskId, title: 'Office release smoke check', to: 'office-smoke-agent', dependsOn: [prerequisite],
    });
    assert.equal(dispatched.ok, true);
    assert.equal(dispatched.deferred, true, 'The prerequisite keeps the fixture from launching a provider');
    assert.equal(dispatched.deferredReason.split(prerequisite).length, 2, 'The dependency is listed once');
    assert.equal((await agentApi(page, 'hive/ask', { taskId, question })).ok, true);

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
    await agentApi(page, 'hive/dispatch', {
      taskId, title: 'Office release smoke check', to: 'office-smoke-agent', dependsOn: [prerequisite],
    });
    const completed = await agentApi(page, 'hive/complete', { taskId, summary });
    assert.equal(completed.ok, true);
    const task = (await api(page, 'GET', 'hive/tasks')).tasks.find(card => card.id === taskId);
    assert.equal(task?.humanQA[0]?.a, answer);
    assert.equal(task?.status, 'done');
    assert.equal(task?.summary, summary);
    console.log('Office dispatch, Ask me, and task completion passed');
  } finally {
    await api(page, 'DELETE', tasksPath);
    await api(page, 'DELETE', `hive/tasks/${prerequisite}`);
  }
}

try {
  for (const { saved, language, missingLocale } of [
    { saved: 'en', language: 'en' },
    { saved: 'tr', language: 'tr' },
    { saved: 'tr', language: 'en', missingLocale: 'tr.js' },
  ]) {
    const password = process.env.OFFICE_SMOKE_OPERATOR_PASSWORD;
    const page = await browser.newPage(password ? {
      httpCredentials: { username: 'operator', password, origin: base.origin },
    } : {});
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
          path === '/api/v1/agent-file/plan' ||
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
      }
      await page.goto(base.href, { waitUntil: 'domcontentloaded' });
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
      // Rendering behind the boot overlay is not sufficient. Check that a user
      // can reach the control without starting a real provider session.
      await button.click({ trial: true });
      assert.equal(await page.evaluate(() => window.__briefRecoveryExposed), false,
        'Startup keeps brief reconnects behind the splash');
      assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0);
      console.log(`Office home rendered (${language}${missingLocale ? ' fallback' : ''}, ${startupScriptBytes} decoded script bytes)`);
      if (saved === 'en') {
        await checkOfficeScreens(page);
        await checkDictationSettingsLayout(page);
        if (taskId) {
          await checkGraphicDesignerTemplate(page);
          await checkTaskWorkflow(page);
          await checkNotifications(page);
          await checkTempCompletion();
          await checkProviderConcurrencySetting(page);
        }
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
      await page.close();
    }
  }
} finally {
  await browser.close();
}
