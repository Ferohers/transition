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
  for (const screen of ['tasks', 'inbox', 'automations', 'memory', 'capabilities', 'integrations', 'advance', 'home']) {
    const row = page.locator(`nav [data-screen="${screen}"]`);
    await row.click();
    assert.equal(await row.getAttribute('aria-current'), 'page', `${screen} opened`);
    assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0, `${screen} rendered`);
  }
}

async function configureFixture(page) {
  const config = await api(page, 'GET', 'config');
  assert.ok(!config.onboardingComplete, 'Task fixtures require an unused Office server');
  if (config.harnessHome !== workspace) {
    assert.equal((await api(page, 'PATCH', 'config', { harnessHome: workspace })).harnessHome, workspace);
  }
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
    const page = await browser.newPage();
    try {
      const pageErrors = [];
      const localeResponses = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      page.on('response', response => {
        if (new URL(response.url()).pathname.includes('/assets/locales/')) {
          localeResponses.push([new URL(response.url()).pathname.split('/').at(-1), response.status()]);
        }
      });
      await page.route('**/api/v1/**', route => {
        const request = route.request();
        const path = new URL(request.url()).pathname;
        if (['GET', 'HEAD', 'OPTIONS'].includes(request.method()) ||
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
      }, saved);
      if (saved === 'en' && taskId) await configureFixture(page);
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
      assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0);
      console.log(`Office home rendered (${language}${missingLocale ? ' fallback' : ''}, ${startupScriptBytes} decoded script bytes)`);
      if (saved === 'en') {
        await checkOfficeScreens(page);
        if (taskId) await checkTaskWorkflow(page);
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
