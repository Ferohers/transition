import assert from 'node:assert/strict';

// Use the existing English and fallback boots to exercise both successful and
// unavailable readings without another launch or a real provider account.
export async function installUsageFixture(page, failed) {
  const selector = 'ul[data-floor-map="true"]';
  const board = page.locator(selector);
  const rows = board.locator('li[data-usage-engine]');
  const reading = (engine, percent) => ({
    engine, state: 'ok', failed, windows: [{ kind: 'weekly', usedPercent: percent, resetsAt: null }],
  });
  const snapshot = { engines: [reading('antigravity', 20), reading('opencode', 0)] };
  // Capture the board's first render before its async reading arrives. Holding
  // the HTTP request until Home is interactive can exhaust the bridge timeout.
  await page.addInitScript(selector => {
    if (window !== window.top) return;
    const observer = new MutationObserver(() => {
      const board = document.querySelector(selector);
      if (!board) return;
      window.__initialUsage = [...board.querySelectorAll('li[data-usage-engine]')]
        .map(row => [row.getAttribute('aria-label'), row.textContent]);
      observer.disconnect();
    });
    observer.observe(document, { childList: true, subtree: true });
  }, selector);
  await page.route('**/api/v1/usage/limits', route => route.fulfill({ json: snapshot }));
  const labels = () => rows.evaluateAll(nodes => nodes.map(n => n.getAttribute('aria-label')));
  return async function checkUsage() {
    await rows.first().waitFor({ state: 'attached' });
    assert.deepEqual(await page.evaluate(() => window.__initialUsage), [
      ['OpenCode Checking', ''], ['Antigravity Checking', ''],
    ]);
    const expected = failed ? ['OpenCode Not available', 'Antigravity Not available']
      : ['OpenCode 0%', 'Antigravity 20%'];
    await board.locator(`li[aria-label="${expected[0]}"]`).waitFor({ state: 'attached' });
    assert.deepEqual(await labels(), expected);
    if (!failed) assert.deepEqual(await rows.evaluateAll(nodes => nodes.map(n => n.title)), expected);
    assert.deepEqual(await rows.allTextContents(), ['', failed ? '' : 'AG 20%']);
    assert.equal(await board.locator('[data-usage-blank]').count(), failed ? 2 : 1);
    assert.equal(await board.locator('button, a, [role="button"]').count(), 0);
  };
}

export async function checkAdvanceIndicator(page, events) {
  const response = await page.request.get(new URL('/api/v1/diagnostics/flow', page.url()).href);
  assert.ok(response.ok());
  const flow = await response.json();
  const dot = page.locator('nav [data-screen="advance"] [data-advance-health]');
  // Observe the existing queue guard as the real diagnostics store processes
  // the same health events as the sidebar. No provider session is needed.
  await page.evaluate(() => {
    const group = document.createElement('section');
    group.dataset.smokeAlerts = '';
    for (const text of ['Free usage limit reached', 'Project file unavailable']) {
      const alert = document.createElement('div');
      alert.setAttribute('role', 'alert');
      alert.textContent = text;
      group.append(alert);
    }
    document.body.append(group);
  });
  const alerts = page.locator('[data-smoke-alerts]');
  const quota = alerts.getByText('Free usage limit reached', { exact: true });
  const unrelated = alerts.getByText('Project file unavailable', { exact: true });
  try {
    for (const [overall, color] of [['yellow', '--cth-status-waiting'], ['red', '--cth-status-blocked'], ['green']]) {
      const nodes = flow.nodes.map(node => node.id === 'llm_quota' ? { ...node, level: overall } : node);
      events.send(JSON.stringify({ channel: 'system:flowHealth', payload: { ...flow, nodes, overall, generatedAtMs: Date.now() } }));
      if (!color) {
        await dot.waitFor({ state: 'detached' });
        await quota.waitFor({ state: 'hidden', timeout: 5000 });
        assert.equal(await unrelated.isVisible(), true, 'Quota recovery preserves unrelated alerts');
        continue;
      }
      await page.locator(`nav [data-advance-health="${overall}"]`).waitFor();
      assert.equal(await quota.isVisible(), true, `Quota alert stays visible while ${overall}`);
      const matches = await dot.evaluate((el, token) => {
        const sample = document.createElement('span');
        sample.style.backgroundColor = `var(${token})`;
        el.append(sample);
        const expected = getComputedStyle(sample).backgroundColor;
        sample.remove();
        return expected === getComputedStyle(el).backgroundColor;
      }, color);
      assert.ok(matches, `Advance displays the ${overall} status color`);
    }
  } finally {
    await alerts.evaluate(group => group.remove());
  }
}
