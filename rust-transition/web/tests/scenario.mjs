import assert from 'node:assert/strict';

// Office reconciles the startup roster with running and ended terminals.
// Other GETs can mark blockers as seen, refresh providers or migrate task IDs.
export function allowLiveRequest(base, method, url) {
  if (method !== 'GET' && method !== 'HEAD') return false;
  const { origin, pathname, search } = new URL(url);
  if (origin !== base.origin) return false;
  if (['/api/v1/startup', '/api/v1/pty/list', '/api/v1/hive/ended-agents'].includes(pathname)) {
    return search === '';
  }
  return pathname === '/' || pathname.startsWith('/office-static/') ||
    pathname.startsWith('/assets/') || pathname === '/favicon-32x32.png';
}

// A page also has a suite-wide write guard. Remove only this scenario's handlers,
// including on assertion failures and when two handlers share a URL.
export async function withRoutes(page, run) {
  const handlers = [];
  const intercept = async (pattern, handler, options) => {
    await page.route(pattern, handler, options);
    handlers.push([pattern, handler]);
  };
  try {
    return await run(intercept);
  } finally {
    for (const [pattern, handler] of handlers.reverse()) await page.unroute(pattern, handler);
  }
}

export async function checkActiveScreen(page, screen) {
  const pane = page.locator(`[data-office-pane="${screen}"]:not([data-office-preparing])`);
  await pane.waitFor();
  await pane.locator('button, [role="status"], canvas, h1, h2').filter({ visible: true }).first().waitFor();
  assert.equal(await page.locator(`nav [data-screen="${screen}"]`).getAttribute('aria-current'), 'page', `${screen} opened`);
  assert.equal(await page.locator('[data-error-boundary="app"]').count(), 0, `${screen} rendered`);
  return pane;
}
