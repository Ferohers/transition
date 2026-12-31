// Read Chromium's existing timings only on failure. Enabling Network would
// retain request records during the endurance measurements.
export async function waitForFloor(page, errors, { url, waitUntil, timeout } = {}) {
  let stage = 'navigation';
  try {
    if (url) await page.goto(url, { waitUntil });
    stage = 'placement';
    await page.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 8,
      undefined, { timeout });
  } catch (error) {
    const snapshot = page.evaluate(() => {
      const resources = [];
      for (const entry of performance.getEntriesByType('resource')) {
        const { origin, pathname } = new URL(entry.name);
        if (origin !== location.origin) continue;
        const status = entry.responseStatus;
        if (status && status < 400 && !/\/(startup|roster|index-[^/]+\.js)$/.test(pathname)) continue;
        resources.push({ path: pathname, status, bytes: entry.encodedBodySize });
        if (resources.length === 12) break;
      }
      return {
        path: location.pathname, ready: document.readyState,
        status: performance.getEntriesByType('navigation')[0]?.responseStatus,
        tags: document.querySelectorAll('[data-home-tag]').length,
        placed: document.querySelectorAll('[data-home-tag][data-place]').length,
        panes: [...document.querySelectorAll('[data-office-pane]')].map(e => [e.dataset.officePane, getComputedStyle(e).display]),
        resources,
      };
    }).catch(() => null);
    const messages = page.consoleMessages().catch(() => []);
    // A stalled renderer must not turn a readiness timeout into a hung job.
    const [state, log] = await Promise.race([
      Promise.all([snapshot, messages]),
      new Promise(resolve => setTimeout(resolve, 2000, [null, []]).unref()),
    ]);
    const brief = message => message.replace(/[?#]\S*/g, '').slice(0, 300);
    const loading = log.filter(m => m.type() === 'error' && /Failed to load|MIME type|net::ERR_/.test(m.text()));
    console.error('Floor readiness', JSON.stringify({ stage, state, errors: errors.slice(0, 4).map(brief),
      loading: loading.slice(0, 4).map(m => brief(m.text())) }));
    throw error;
  }
}
