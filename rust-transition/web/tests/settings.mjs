import assert from 'node:assert/strict';
import { withRoutes } from './scenario.mjs';

export async function checkAntigravitySettings(page, workspace) {
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  const model = { label: 'Fixture Antigravity model with a long name', effort: 'medium' };
  const antigravity = '**/api/v1/antigravity/';
  try {
    await withRoutes(page, async intercept => {
      await intercept(antigravity + 'effective-model', async route => {
        await pending;
        await route.fulfill({ json: { model, effortSupport: { adjustable: true, available: ['medium', 'high'] } } });
      });
      await intercept(antigravity + 'account', async route => {
        await pending;
        await route.fulfill({ json: { email: 'fixture-account-for-antigravity@example.test' } });
      });
      await intercept(antigravity + 'image-status', async route => {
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
      await settings.getByRole('button', { name: 'General', exact: true }).click();
      await panel.waitFor({ state: 'hidden' });
      console.log('Antigravity controls stayed in place while account, model, and image details loaded');
    });
  } finally {
    release();
  }
}

export async function checkSkillInventoryPopups(page) {
  const name = 'office-smoke-popup-skill';
  const requests = { bundled: 0, local: 0, removed: 0 };
  await page.getByRole('tab', { name: /^Installed/ }).click();
  const installed = page.locator('[data-installed-tab]');
  const refresh = installed.locator('[data-installed-refresh="idle"]');
  await refresh.waitFor();

  // Both screens refresh the two inventories concurrently. Neither response
  // tells us that the other request has reached its handler.
  async function refreshInventory(button) {
    const { bundled, local, removed } = requests;
    const [catalog, skills] = await Promise.all([
      page.waitForResponse('**/api/v1/skills/catalog'),
      page.waitForResponse('**/api/v1/skills/local'),
      button.click(),
    ]);
    assert.ok(catalog.ok() && skills.ok(), 'Both skill inventory reads succeed');
    assert.deepEqual(requests, { bundled: bundled + 1, local: local + 1, removed },
      'Explicit refresh reads each inventory once');
  }

  return withRoutes(page, async intercept => {
    await intercept('**/api/v1/skills/catalog', route => {
      requests.bundled++;
      return route.fulfill({ json: { skills: [{ name: 'popup-bundled', bundledPath: '/fixture/bundled' }] } });
    });
    await intercept('**/api/v1/skills/local', route => {
      requests.local++;
      return route.fulfill({ json: requests.removed ? [] : [{ name, path: `/fixture/${name}`, version: 'first' }] });
    });
    await intercept('**/api/v1/skills/uninstall', route => {
      assert.equal(route.request().postDataJSON().path, `/fixture/${name}`);
      requests.removed++;
      return route.fulfill({ json: { ok: true } });
    });

    await refreshInventory(refresh);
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
    await refreshInventory(advanceRefresh);
    console.log('Skill details, manager confirmations, and Advance share inventory and honor refreshes');
  });
}
