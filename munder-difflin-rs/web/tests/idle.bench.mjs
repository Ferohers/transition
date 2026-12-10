import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, webkit } from 'playwright';

const base = process.env.OFFICE_SMOKE_URL || 'http://127.0.0.1:3110';
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
const interval = Number(process.env.OFFICE_IDLE_MS || 30000);
assert.ok(['chromium', 'webkit'].includes(engine));
assert.ok(Number.isInteger(interval) && interval > 0);
const browser = await (engine === 'webkit' ? webkit : chromium).launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  for (const screen of ['capabilities', 'integrations', 'home', 'tasks']) {
    await page.locator(`nav [data-screen="${screen}"]`).click();
    await page.locator(`[data-office-pane="${screen}"]:not([data-office-preparing])`).waitFor();
  }
  await delay(5000);
  const startedAt = Date.now();
  const requests = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.startsWith('/api/v1/')) {
      requests.push({ endpoint: `${request.method()} ${url.pathname}`, ms: Date.now() - startedAt });
    }
  });
  await delay(interval);
  const counts = Object.create(null);
  for (const { endpoint } of requests) counts[endpoint] = (counts[endpoint] || 0) + 1;
  console.log(JSON.stringify({ engine, version: browser.version(), interval, total: requests.length, counts, requests }, null, 2));
} finally {
  await browser.close();
}
