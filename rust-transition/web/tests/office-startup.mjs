import assert from 'node:assert/strict';

// Use the same locale and voice fixture in the browser suite and cold starts.
export async function prepareHome(page, language) {
  await page.addInitScript(code => {
    if (window !== window.top) return;
    localStorage.setItem('cth.language', code);
    localStorage.setItem('cth.voiceActiveMode', 'off');
  }, language);
  await page.route('**/api/v1/realtime/has-key', route => route.fulfill({
    json: { hasKey: true, hasGeminiKey: true, hasOpenAiKey: false },
  }));
}

export function homeVoiceButton(page) {
  return page.locator('[data-composer-voice-mode="off"]').first();
}

// Use the last locale page. Once its session expires the bridge stops all API reads.
export async function installSessionExpiry(page) {
  const probe = '/api/v1/expired-session-probe';
  await page.addInitScript(path => {
    const fetch = window.fetch.bind(window);
    // WebKit cannot fulfill a Playwright route with a redirect. Supply the
    // zero status seen by the bridge when a login redirect is opaque.
    window.fetch = (input, options) => input === path ? Promise.resolve(Response.error()) : fetch(input, options);
  }, probe);
  return async function checkSessionExpiry(page) {
    const result = await page.evaluate(async path => {
      await Promise.all([fetch(path), fetch(path)]);
      const response = await fetch('/api/v1/info');
      return [response.status, (await response.json()).authExpired];
    }, probe);
    assert.deepEqual(result, [401, true], 'Background sync stays paused until refresh');
    const notice = page.locator('[data-auth-expired-banner]');
    assert.equal(await notice.getByRole('alert').textContent(), 'Session expired');
    const refresh = notice.getByRole('button', { name: 'Refresh to sync' });
    for (const width of [740, 320]) {
      await page.setViewportSize({ width, height: 568 });
      await refresh.click({ trial: true });
      assert.ok(await notice.evaluate(element => {
        const box = element.getBoundingClientRect();
        return box.left > 0 && box.right < innerWidth && box.top > 0 &&
          element.scrollWidth <= element.clientWidth + 1;
      }), `Session recovery fits without covering the full width at ${width}px`);
    }
    console.log('Expired sessions pause sync and show one reachable refresh action');
  };
}

export async function sampleHome(page, timeout = 30_000) {
  // Trial checks visibility, enabled state and hit testing without opening a microphone.
  await homeVoiceButton(page).click({ trial: true, timeout });
  return page.evaluate(() => {
    const readyMs = performance.now();
    const scripts = performance.getEntriesByType('resource')
      .filter(entry => new URL(entry.name).pathname.endsWith('.js'));
    const downloads = new Set();
    const repeatedDownloads = new Set();
    for (const entry of scripts) {
      if (entry.transferSize === 0) continue;
      const path = new URL(entry.name).pathname;
      if (downloads.has(path)) repeatedDownloads.add(path);
      downloads.add(path);
    }
    return {
      readyMs,
      decodedBytes: scripts.reduce((sum, entry) => sum + entry.decodedBodySize, 0),
      scripts: scripts.map(entry => new URL(entry.name).pathname),
      repeatedDownloads: [...repeatedDownloads],
    };
  });
}

export async function holdAsset(page, pattern) {
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route(pattern, async route => {
    await pending;
    await route.continue();
  }, { times: 1 });
  return release;
}

export async function terminalConstructors(page) {
  return page.evaluate(async () => {
    const entry = document.querySelector('script[type="module"][src$="/src/app.js"]');
    const { getTerminalRuntime } = await import(new URL('terminal-visibility.js', entry.src).href);
    const runtime = getTerminalRuntime();
    if (!runtime) return [];
    return Object.keys(runtime).filter(key => typeof runtime[key] === 'function').sort();
  });
}

export async function checkOnboardingThemes(browser, { base, workspace, suite }) {
  const page = await browser.newPage();
  let events;
  let config;
  if (suite === 'full') {
    // The setup event is synthetic. Leave the unused server intact for the PTY fixture.
    await page.routeWebSocket('**/ws/events', socket => { events = socket; });
    await page.route('**/api/v1/**', route =>
      ['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())
        ? route.fallback() : route.fulfill({ json: { ok: false } }));
  }
  const thumbnail = /\/assets\/office-(?!tileset-)[\w-]+\.png$/;
  const release = await holdAsset(page, thumbnail);
  await page.route('**/assets/cover-*.png', route => route.fulfill({ status: 404 }), { times: 1 });
  await page.route('**/api/v1/startup', async route => {
    const response = await route.fetch();
    const snapshot = await response.json();
    config = snapshot.config;
    await route.fulfill({
      response,
      json: { ...snapshot, config: { ...snapshot.config, onboardingComplete: false } },
    });
  });
  await page.addInitScript(() => {
    if (window === window.top) localStorage.setItem('cth.language', 'en');
  });
  try {
    const workspaceHeading = page.getByRole('heading', { name: 'Name your workspace' });
    async function openPicker() {
      await page.goto(base.href, { waitUntil: 'domcontentloaded' });
      await workspaceHeading.waitFor();
      await page.getByText('Non-technical', { exact: true }).click();
      await page.getByRole('button', { name: 'Continue', exact: true }).click();
    }
    await Promise.all([page.waitForRequest(thumbnail), openPicker()]);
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
    if (suite === 'full') {
      // Observe each committed floor state, including a picker that disappears
      // before a Playwright locator would see it.
      await page.evaluate(() => {
        window.floorStates = [];
        const report = window.cth.reportFloorState;
        window.cth.reportFloorState = state => {
          window.floorStates.push(state);
          return report(state);
        };
      });
      assert.ok(events, 'Setup connected to the Office event stream');
      events.send(JSON.stringify({ channel: 'config:changed',
        payload: { ...config, harnessHome: workspace, onboardingComplete: true, openLastHiveOnLaunch: false } }));
      await page.locator('[data-home-floor="drawn"] canvas').waitFor({ timeout: 10000 });
      assert.deepEqual(await page.evaluate(() => [...new Set(window.floorStates)]), ['open']);
      console.log('Onboarding completion reached Home without showing the workspace picker');
    }
    console.log('Onboarding reveals decoded theme covers together and labels a failed cover');
  } finally {
    release();
    await closePage(page, suite, 'onboarding');
  }
}

// Keep write guards in place until the page closes. Report resource types only.
// An unreferenced timer cannot extend a run or change the exit status.
export function watchShutdown(suite, phase) {
  return setTimeout(() => {
    const resources = process.getActiveResourcesInfo().sort().join(', ');
    console.warn(`Office ${suite} still ${phase} after 10s. Active resources include ${resources}`);
  }, 10000).unref();
}

export async function closePage(page, suite, name) {
  const timer = watchShutdown(suite, `closing the ${name} page`);
  try {
    await page.close();
  } finally {
    clearTimeout(timer);
  }
}
