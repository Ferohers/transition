// Run on a fresh loopback Office using the same setup as sidebar-grouping.bench.mjs.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';
import { installUsageFixture } from './home-indicators.mjs';

const base = new URL(process.env.OFFICE_SMOKE_URL);
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
assert.equal(base.hostname, '127.0.0.1');
assert.ok(workspace);
const engine = process.env.OFFICE_SMOKE_ENGINE === 'webkit' ? webkit : chromium;
const browser = await engine.launch({
  executablePath: engine === chromium ? process.env.OFFICE_SMOKE_CHROMIUM : undefined,
});
try {
  const desktop = { width: 1440, height: 900 };
  const page = await browser.newPage({ viewport: desktop, hasTouch: true });
  page.setDefaultTimeout(12000);
  const config = new URL('/api/v1/config', base).href;
  assert.ok(!(await (await page.request.get(config)).json()).onboardingComplete);
  assert.ok((await page.request.patch(config, { data: { harnessHome: workspace, onboardingComplete: true } })).ok());
  await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
  const check = await installUsageFixture(page, false);
  const chip = page.locator('[data-home-quota]');
  const panel = page.locator('[data-quota-details]');
  const box = async () => {
    await chip.waitFor();
    return chip.boundingBox();
  };
  await page.goto(base.href);
  await check();
  await page.locator('#cth-splash').waitFor({ state: 'hidden' });
  const fraction = () => chip.evaluate(el => {
    const track = el.parentElement.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    return (rect.left - track.left) / (track.width - rect.width);
  });
  const vertical = () => chip.evaluate(el => {
    const track = el.parentElement.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    return (rect.top - track.top) / (track.height - rect.height);
  });
  const initial = await box();
  assert.deepEqual([initial.width, initial.height], [73, 28], 'Match one provider in the Settings quota control');
  const icon = chip.locator('img').first();
  await icon.evaluate(el => el.decode());
  assert.match(await icon.getAttribute('src'), /antigravity-pixel\.svg$/);
  assert.deepEqual(await icon.evaluate(el => [el.offsetWidth, el.offsetHeight]), [13, 13]);
  assert.ok(await chip.evaluate(el => getComputedStyle(el).borderImageSource.includes('quota-frame.svg')));
  await page.mouse.move(initial.x + 15, initial.y + 15);
  await page.mouse.down();
  await page.mouse.move(initial.x - 190, initial.y + 90, { steps: 8 });
  await page.mouse.up();
  const moved = await box();
  assert.ok(moved.x < initial.x - 180 && moved.y > initial.y + 65);
  assert.equal(await panel.count(), 0);
  const dragged = await fraction();
  const down = await vertical();
  await page.reload();
  await page.locator('[data-home-floor="drawn"]').waitFor();
  assert.ok(Math.abs(await fraction() - dragged) < 0.002);
  assert.ok(Math.abs(await vertical() - down) < 0.002);
  await chip.press('ArrowDown');
  assert.ok(await vertical() > down);
  await chip.press('ArrowUp');
  await chip.press('ArrowLeft');
  assert.ok(await fraction() < dragged);
  await chip.press('Home');
  await chip.press('Enter');
  await panel.waitFor();
  assert.ok(await panel.evaluate(el => {
    const uiFont = getComputedStyle(el).getPropertyValue('--cth-font-ui').split(',')[0].replaceAll('"', '').trim();
    return [...el.querySelectorAll('strong, [data-usage-engine], bdi, small')].every(node => {
      const style = getComputedStyle(node);
      return style.fontFamily.includes(uiFont) && parseFloat(style.fontSize) >= 12;
    });
  }), 'Use readable Office text throughout the expanded panel');
  assert.ok((await panel.boundingBox()).x >= (await page.locator('[data-home-stage]').boundingBox()).x);
  await chip.press('Escape');
  await chip.press('End');
  await chip.click();
  const heading = await panel.getByText('Remaining quota', { exact: true }).boundingBox();
  await page.mouse.move(heading.x + 12, heading.y + 12);
  await page.mouse.down();
  await page.mouse.move(heading.x - 100, heading.y + 45, { steps: 6 });
  await page.mouse.up();
  assert.ok(await vertical() > down && await fraction() < 0.95);
  assert.ok(await panel.isVisible());
  await chip.press('Escape');
  const stage = await page.locator('[data-home-stage]').boundingBox();
  const left = await box();
  await page.mouse.move(left.x + 10, left.y + 10);
  await page.mouse.down();
  await page.mouse.move(stage.x + stage.width - 1, stage.y + stage.height - 1, { steps: 6 });
  await page.mouse.up();
  assert.ok(await vertical() > 0.98 && await fraction() > 0.98);
  await chip.click();
  await panel.waitFor();
  const above = await panel.boundingBox();
  assert.ok(above.y + above.height <= (await box()).y && above.y >= stage.y);
  assert.ok(above.x + above.width <= stage.x + stage.width);
  const hide = panel.getByRole('button', { name: /Hide quota widget/ });
  await page.route(config, route => route.fulfill({ status: 503, json: { error: 'fixture' } }), { times: 1 });
  await hide.click();
  await panel.getByRole('alert').waitFor();
  assert.ok(await chip.isVisible());
  await hide.click();
  await chip.waitFor({ state: 'detached' });
  assert.equal((await (await page.request.get(config)).json()).homeQuotaDesktop, false);
  await page.reload();
  await page.locator('[data-home-floor="drawn"]').waitFor();
  assert.equal(await chip.count(), 0);
  const mobile = { width: 844, height: 390 };
  await page.setViewportSize(mobile);
  await chip.waitFor({ state: 'detached' });
  await page.setViewportSize(desktop);
  const settings = page.locator('[data-sidebar-settings]');
  const controls = page.locator('[data-settings-flat-controls]');
  const save = async () => {
    const write = page.waitForResponse(r => r.url() === config && r.request().method() === 'PATCH');
    await controls.getByRole('button', { name: 'Save', exact: true }).click();
    assert.ok((await write).ok());
    await controls.getByRole('button', { name: 'Close', exact: true }).click();
  };
  await settings.click();
  await page.locator('[data-quota-settings]').waitFor();
  assert.equal(await page.getByRole('switch', { name: 'Show on desktop' }).getAttribute('aria-checked'), 'false');
  await page.getByRole('switch', { name: 'Show on mobile' }).click();
  await save();
  await chip.waitFor({ state: 'detached' });
  await page.setViewportSize(mobile);
  await page.locator('[data-floor-zoom]').waitFor();
  const phone = await box();
  assert.deepEqual([phone.width, phone.height], [initial.width, initial.height]);
  assert.ok(phone.x > mobile.width / 3);
  assert.ok(phone.x + phone.width <= (await page.locator('[data-floor-zoom]').boundingBox()).x);
  if (engine === chromium) {
    const session = await page.context().newCDPSession(page);
    try {
      const swipe = (type, x) => session.send('Input.dispatchTouchEvent', {
        type, touchPoints: x == null ? [] : [{ x, y: phone.y + (type === 'touchMove' ? 115 : 15) }],
      });
      await swipe('touchStart', phone.x + 15);
      await swipe('touchMove', phone.x - 115);
      await swipe('touchEnd');
      assert.ok((await box()).x < phone.x - 110 && (await box()).y > phone.y + 90);
      assert.equal(await panel.count(), 0);
    } finally {
      await session.detach();
    }
  }
  await chip.tap();
  await panel.waitFor();
  await chip.tap();
  await panel.waitFor({ state: 'hidden' });
  await page.locator('[data-floor-zoom="fit"]').tap();
  await page.locator('[data-floor-zoom="detail"]').waitFor();
  await chip.tap();
  await panel.waitFor();
  assert.ok((await panel.boundingBox()).x >= 0);
  await panel.getByRole('button', { name: /Hide quota widget/ }).tap();
  await chip.waitFor({ state: 'detached' });
  assert.equal((await (await page.request.get(config)).json()).homeQuotaMobile, false);
  await page.setViewportSize(desktop);
  await settings.click();
  await page.getByRole('switch', { name: 'Show on desktop' }).click();
  await page.getByRole('button', { name: 'Reset widget position' }).click();
  await save();
  await page.locator('[data-home-floor="drawn"]').waitFor();
  // Reset restores the top wall anchor, which tracks the size of the fitted floor.
  assert.ok(await fraction() > 0.8 && await vertical() < 0.1);
  assert.equal(await page.evaluate(() => localStorage.getItem('cth.home.quota.desktop')), null);
  assert.equal(await page.evaluate(() => localStorage.getItem('cth.home.quota.mobile')), null);
  await page.route('**/api/v1/usage/limits', route => route.fulfill({ json: { engines: [
    { engine: 'antigravity', state: 'ok', windows: [{ kind: '5h', usedPercent: 100, resetsAt: null }] },
    { engine: 'opencode', state: 'not-available', windows: [] },
  ] } }));
  await page.reload();
  await chip.getByText('0%', { exact: true }).waitFor();
  await chip.click();
  await panel.getByText('Not available', { exact: true }).waitFor();
  await page.mouse.click(10, 10);
  await panel.waitFor({ state: 'hidden' });
  await page.route('**/api/v1/usage/limits', route => route.fulfill({ json: { engines: [
    { engine: 'antigravity', state: 'ok', windows: [{ kind: '5h', usedPercent: 0, resetsAt: null }] },
  ] } }));
  await page.reload();
  await chip.getByText('100%', { exact: true }).waitFor();
  await page.evaluate(() => document.fonts.ready);
  assert.ok(await chip.evaluate(el => {
    const text = el.querySelector('bdi');
    return getComputedStyle(text).fontFamily.includes('Press Start 2P') &&
      text.getBoundingClientRect().right < el.querySelector('.cth-lim-end').getBoundingClientRect().left;
  }), 'All three digits and the percent sign fit before the divider');
  const checkUnavailable = await installUsageFixture(page, true);
  await page.reload();
  await checkUnavailable();
  console.log('Quota readings, movement, reload, desktop/mobile settings, touch and reset passed');
} finally {
  await browser.close();
}
