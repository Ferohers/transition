import assert from 'node:assert/strict';

// Use the existing English and fallback boots to exercise both successful and
// unavailable readings without another launch or a real provider account.
export async function installUsageFixture(page, failed) {
  const chip = page.locator('[data-home-quota]');
  const panel = page.locator('[data-quota-details]');
  const reading = (engine, usedPercent) => ({
    engine, state: 'ok', failed, windows: [
      { kind: 'weekly', usedPercent, resetsAt: Date.now() + 3600000 },
      { kind: '5h', usedPercent: 100, resetsAt: Date.now() - 1000 },
    ],
  });
  const snapshot = { engines: [reading('antigravity', 20), reading('opencode', 0)] };
  await page.route('**/api/v1/usage/limits', route => route.fulfill({ json: snapshot }));
  return async function checkUsage() {
    await chip.waitFor({ timeout: 8000 });
    assert.equal(await page.locator('.home-limit-board').count(), 0);
    await chip.click();
    await panel.waitFor();
    const rows = panel.locator('[data-usage-engine]');
    assert.equal(await rows.count(), 2);
    if (failed) {
      await panel.getByText('Not available', { exact: true }).first().waitFor();
      assert.equal(await panel.getByText('Not available', { exact: true }).count(), 2);
      assert.equal(await chip.textContent(), '—');
    } else {
      await panel.getByText('80%', { exact: true }).waitFor();
      assert.equal(await chip.textContent(), '80%');
      assert.match(await chip.getAttribute('aria-label'), /Antigravity.*80% left/);
      assert.match(await rows.first().innerText(), /Resets in/);
      assert.match(await rows.last().innerText(), /100%/);
    }
    await page.keyboard.press('Escape');
    await panel.waitFor({ state: 'hidden' });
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
