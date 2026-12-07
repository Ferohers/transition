import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL || 'http://127.0.0.1:3110');
const browser = await chromium.launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});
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
