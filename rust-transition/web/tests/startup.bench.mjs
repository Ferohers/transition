import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const url = process.env.OFFICE_SMOKE_URL ?? 'http://127.0.0.1:3110';
const sampleCount = Number(process.env.OFFICE_STARTUP_SAMPLES ?? 10);
const engine = process.env.OFFICE_SMOKE_ENGINE ?? 'chromium';
assert.ok(['chromium', 'webkit'].includes(engine));
assert.ok(Number.isInteger(sampleCount) && sampleCount > 0);
const browser = await (engine === 'webkit' ? webkit : chromium).launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});
const samples = [];

function summarize(key) {
  const values = samples.map(sample => sample[key]).sort((a, b) => a - b);
  return {
    median: Math.round((values[Math.floor((values.length - 1) / 2)] + values[Math.floor(values.length / 2)]) / 2),
    p95: Math.round(values[Math.ceil(values.length * .95) - 1]),
  };
}

try {
  for (let index = 0; index < sampleCount; index++) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.addInitScript(() => {
        localStorage.setItem('cth.language', 'en');
        localStorage.setItem('cth.voiceActiveMode', 'off');
      });
      // Match the smoke fixture without opening a microphone or using a provider key.
      await page.route('**/api/v1/realtime/has-key', route => route.fulfill({
        json: { hasKey: true, hasGeminiKey: true, hasOpenAiKey: false },
      }));
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.locator('[data-composer-voice-mode="off"]').first().click({ trial: true, timeout: 30_000 });
      const sample = await page.evaluate(() => {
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
          readyMs: performance.now(),
          decodedBytes: scripts.reduce((sum, entry) => sum + entry.decodedBodySize, 0),
          scripts: scripts.map(entry => new URL(entry.name).pathname),
          repeatedDownloads: [...repeatedDownloads],
        };
      });
      // Measure retained JS after recording readiness. GC must not affect the timing.
      if (engine === 'chromium') {
        const session = await context.newCDPSession(page);
        await session.send('HeapProfiler.collectGarbage');
        sample.retainedJsBytes = (await session.send('Runtime.getHeapUsage')).usedSize;
        await session.detach();
      }
      assert.deepEqual(errors, []);
      samples.push(sample);
    } finally {
      await context.close();
    }
  }
  console.log(JSON.stringify({
    engine,
    version: browser.version(),
    samples: samples.length,
    readyMs: summarize('readyMs'),
    decodedBytes: summarize('decodedBytes'),
    ...(engine === 'chromium' && { retainedJsBytes: summarize('retainedJsBytes') }),
    scripts: [...new Set(samples.flatMap(sample => sample.scripts))].sort(),
    repeatedDownloads: [...new Set(samples.flatMap(sample => sample.repeatedDownloads))].sort(),
  }, null, 2));
} finally {
  await browser.close();
}
