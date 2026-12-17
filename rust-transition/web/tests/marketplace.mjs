import assert from 'node:assert/strict';
import { withRoutes } from './scenario.mjs';

async function checkBrowserCapability(page, pane) {
  const pattern = '**/api/v1/browser/status';
  const header = page.locator('[data-capability-detail="agent-browser"]');
  const panel = page.locator('[data-browser-panel]');
  const open = panel.locator('[data-browser-open]');
  // Contradict the obsolete flag so it cannot make either case pass.
  for (const available of [false, true]) {
    const message = available ? 'Firefox available' : 'Firefox missing';
    const status = route => route.fulfill({ json: {
      state: 'installed', driverInstalled: true, firefoxAvailable: available,
      chromiumAvailable: !available, message,
    } });
    await withRoutes(page, async intercept => {
      await intercept(pattern, status);
      await pane.locator('[data-builtin-entry="agent-browser"]').click({ timeout: 5000 });
      await panel.getByText(message, { exact: true }).waitFor({ timeout: 5000 });
      assert.doesNotMatch(await panel.innerText(), /Chrome for Testing/i);
      if (available) await open.click({ trial: true });
      else assert.equal(await open.count(), 0);
      await header.getByTitle('Close').click({ timeout: 5000 });
      await panel.waitFor({ state: 'detached' });
    });
  }
  console.log('Marketplace offers Open only when managed Firefox is available');
}

export async function checkMarketplaceRecovery(page) {
  const pane = page.locator('[data-office-pane="capabilities"]:not([data-office-preparing])');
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
  await withRoutes(page, async intercept => {
    await intercept(pattern, route);
    await page.locator('nav [data-screen="capabilities"]').click();
    await pane.getByRole('tab', { name: 'Marketplace', exact: true }).click();
    const failure = pane.locator('[data-catalog-missing][role="alert"]');
    const empty = pane.locator('[data-catalog-missing][role="status"]');
    const retry = pane.getByRole('button', { name: 'Try again', exact: true });
    const unavailable = failure.getByText('Marketplace is unavailable', { exact: true });
    await unavailable.waitFor();
    assert.ok(await failure.evaluate(element => element === element.parentElement.firstElementChild));
    assert.equal(await empty.count(), 0);
    assert.equal(requests, 1);

    scenario = 'disconnected';
    // Both failures use the same alert. Observe the failed retry itself
    // before accepting that message again.
    await Promise.all([
      page.waitForEvent('requestfailed', request => request.url().endsWith('/api/v1/catalog/capabilities')),
      retry.click(),
    ]);
    await unavailable.waitFor();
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
  });
  const reusesCatalog = await page.evaluate(async () => {
    const first = await window.cth.capabilitiesCatalog();
    const second = await window.cth.capabilitiesCatalog();
    return first?.entries.length > 0 && second === first;
  });
  assert.ok(reusesCatalog, 'Revalidation reuses the parsed catalog');
  await checkBrowserCapability(page, pane);
  console.log('Marketplace handles failures, reloads on Retry, and reuses a revalidated catalog');
}
