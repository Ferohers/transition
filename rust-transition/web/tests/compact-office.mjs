import assert from 'node:assert/strict';

// Measure each viewport after the floor's ResizeObserver has applied the new fit.
// Read geometry in one frame so the canvas and its controls describe the same layout.
async function checkFit(page, width, height, expectGod) {
  await page.setViewportSize({ width, height });
  await page.locator('[data-office-menu-toggle]').waitFor();
  await page.locator('[data-home-floor="drawn"] canvas').waitFor();
  const snapshot = await page.waitForFunction(() => {
    const stage = document.querySelector('[data-home-stage]').getBoundingClientRect();
    const floor = document.querySelector('[data-home-stage] .floorbox').getBoundingClientRect();
    if (Math.abs(floor.left + floor.right - stage.left - stage.right) > 2) return null;
    const shortcuts = document.querySelector('.office-shortcuts');
    const style = getComputedStyle(shortcuts);
    const { left, right, top, bottom, width } = floor;
    const zoom = document.querySelector('[data-floor-zoom="fit"]');
    const box = zoom.getBoundingClientRect();
    const zoomPoint = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    const zoomHit = document.elementFromPoint(zoomPoint.x, zoomPoint.y);
    const targets = [...shortcuts.querySelectorAll('button')].map(button => {
      const box = button.getBoundingClientRect();
      return { screen: button.dataset.screen, width: box.width, height: box.height };
    });
    return {
      left, right, top, bottom, width, targets, zoomPoint, zoomReachable: zoom.contains(zoomHit),
      header: Boolean(document.querySelector('.compact-floor-header')),
      stageWidth: stage.width,
      recipientHeight: document.querySelector('[data-home-to]')?.offsetHeight ?? null,
      noAgents: Boolean(document.querySelector('[data-home-empty], [data-home-joining]')),
      overscroll: getComputedStyle(document.documentElement).overscrollBehaviorY,
      edge: innerWidth <= 680 ? style.borderBlockStartWidth : style.borderInlineEndWidth,
    };
  });
  const layout = await snapshot.jsonValue();
  await snapshot.dispose();
  const size = `${width}×${height}`;
  assert.ok(!layout.header, `No title header steals floor space at ${size}`);
  assert.ok(layout.left >= -1 && layout.right <= width + 1, `Floor fits horizontally at ${size}`);
  assert.ok(layout.top >= 0 && layout.bottom < height, `Floor fits vertically at ${size}`);
  if (width <= 390) assert.ok(layout.width >= width - 2, `Full-width phone floor at ${size}`);
  if (width > height) {
    assert.equal(await page.locator('[data-rotate-hint]').count(), 0, size);
    assert.ok(layout.stageWidth >= width - 90, `No side chat column at ${size}`);
  } else {
    await page.locator('[data-rotate-hint]').waitFor();
  }
  assert.ok(layout.zoomReachable, `Zoom is reachable at ${size}`);
  assert.equal(layout.edge, '1px', size);
  assert.equal(layout.overscroll, 'none', size);
  if (layout.recipientHeight === null) {
    assert.ok(!expectGod && layout.noAgents, `Missing recipient on a populated floor at ${size}`);
    await page.locator('[data-home-chat-toggle]').waitFor();
  } else {
    assert.ok(layout.recipientHeight > 0 && layout.recipientHeight < 44, size);
  }
  for (const screen of ['home', 'tasks', 'inbox']) {
    assert.ok(layout.targets.some(t => t.screen === screen), `Missing ${screen} shortcut at ${size}`);
  }
  assert.ok(layout.targets.every(t => t.width >= 44 && t.height >= 44),
    `Shortcuts have 44px targets at ${size}`);
  return { fittedWidth: layout.width, zoomPoint: layout.zoomPoint };
}

async function checkZoom(page, { fittedWidth, zoomPoint }) {
  // Click the exact point hit-tested in the fitted layout.
  await page.mouse.click(zoomPoint.x, zoomPoint.y);
  await page.locator('.floor-viewport[data-zoomed]').waitFor();
  const detail = page.locator('[data-floor-zoom="detail"][aria-pressed="true"]');
  // Read the enlarged view in one pass, including the control for returning to fit.
  const layout = await detail.evaluate(button => {
    const scroll = document.querySelector('.floor-viewport[data-zoomed]');
    const style = getComputedStyle(scroll);
    const canScroll = overflow => overflow === 'auto' || overflow === 'scroll';
    const box = button.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return {
      reachable: button.contains(hit),
      width: scroll.querySelector('.floorbox').clientWidth,
      horizontal: scroll.scrollWidth > scroll.clientWidth && canScroll(style.overflowX),
      vertical: scroll.scrollHeight > scroll.clientHeight && canScroll(style.overflowY),
      touchAction: getComputedStyle(scroll.querySelector('canvas')).touchAction,
    };
  });
  assert.ok(layout.width > fittedWidth * 1.7, 'Zoom enlarges the floor');
  assert.ok(layout.horizontal || layout.vertical, 'The enlarged floor scrolls');
  if (!['auto', 'manipulation'].includes(layout.touchAction)) {
    if (layout.horizontal) assert.match(layout.touchAction, /pan-x/, 'Allow horizontal panning');
    if (layout.vertical) assert.match(layout.touchAction, /pan-y/, 'Allow vertical panning');
  }
  assert.ok(layout.reachable, 'Return to fit is reachable while zoomed');
  await detail.press('Enter');
  const fit = page.locator('[data-floor-zoom="fit"][aria-pressed="false"]');
  await fit.waitFor();
  const restored = await page.locator('[data-home-stage] .floorbox').boundingBox();
  assert.ok(restored && Math.abs(restored.width - fittedWidth) <= 1, 'Zoom restores the fitted floor width');
}

async function openMenu(page, screen) {
  const toggle = page.locator('[data-office-menu-toggle]');
  const current = page.locator(`nav [data-screen="${screen}"]`);
  assert.equal(await current.getAttribute('aria-current'), 'page');
  for (const dismiss of ['close', 'escape']) {
    if (dismiss === 'close') await toggle.click();
    else await page.keyboard.press('Enter');
    await page.locator('.office-menu:focus').waitFor();
    assert.equal(await current.getAttribute('aria-current'), null);
    if (dismiss === 'close') await page.locator('[data-office-menu-close]').click();
    else await page.keyboard.press('Escape');
    assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
    assert.ok(await toggle.evaluate(el => document.activeElement === el));
    assert.equal(await current.getAttribute('aria-current'), 'page');
  }

  await page.keyboard.press('Space');
  await page.locator('.office-menu:focus').waitFor();
}

async function openSettings(page) {
  await page.locator('.office-menu [data-sidebar-settings]').click();
  await page.locator('[data-office-pane="settings"]:not([data-office-preparing])').waitFor();
}

async function checkPhoneSettings(page, expectGod) {
  const agent = page.locator('.office-menu [data-agent-nav="god"]');
  if (expectGod || await agent.count()) {
    await agent.click();
    const terminal = page.locator('[data-office-pane="agent:god"]');
    const ide = await terminal.locator('[data-god-ide]').boundingBox();
    assert.ok(ide && ide.x >= 0 && ide.x + ide.width <= page.viewportSize().width);
    const previous = await terminal.getByRole('tab', { selected: true }).getAttribute('data-god-tab');
    await terminal.getByRole('tab').last().click();
    assert.equal(await terminal.getByRole('tab').last().getAttribute('aria-selected'), 'true');
    await terminal.locator(`[data-god-tab="${previous}"]`).click();
    await page.locator('[data-office-menu-toggle]').click();
  }
  await openSettings(page);
  await page.locator('.settings-section-picker select').selectOption('Dictation & Meetings');
  const body = page.locator('[data-settings-flat]');
  await body.locator('[data-classic-dictation]').waitFor();
  assert.ok((await body.boundingBox()).height > page.viewportSize().height / 3);
  await page.setViewportSize({ width: 320, height: 568 });
  assert.ok((await body.boundingBox()).height > 568 / 3);
}

export async function checkCompactOffice(page, expectGod) {
  const original = page.viewportSize();
  const fit = (width, height) => checkFit(page, width, height, expectGod);
  const railPreference = () => page.evaluate(() => localStorage.getItem('cth.railCollapsed'));
  const saved = await railPreference();
  const start = performance.now();
  let fitted;
  try {
    // Resize one mounted floor across both orientations. A fresh mount can
    // hide a stale fit after rotating or leaving zoom mode.
    await fit(320, 568);
    const phone = await fit(390, 844);
    await checkZoom(page, phone);
    await fit(1024, 768);
    await fit(820, 1180);
    const rail = await fit(844, 390);
    await checkZoom(page, rail);
    fitted = performance.now();

    await openMenu(page, 'home');
    await openSettings(page);
    // Exercise both shortcuts without rebuilding the floor between menus.
    await page.locator('nav [data-screen="tasks"]').click();
    await page.locator('[data-office-pane="tasks"]:not([data-office-preparing])').waitFor();
    assert.equal(await railPreference(), saved);

    await page.setViewportSize({ width: 390, height: 844 });
    await openMenu(page, 'tasks');
    await checkPhoneSettings(page, expectGod);
    await page.locator('nav [data-screen="home"]').click();
    await page.locator('[data-floor-zoom="fit"]').waitFor();
    assert.equal(await railPreference(), saved);
  } finally {
    await page.setViewportSize(original);
  }
  const elapsed = Math.round(performance.now() - start);
  const fitMs = Math.round(fitted - start);
  console.log(`Compact Office passed five viewport checks and both navigation layouts in ${elapsed} ms ` +
    `(fit and zoom ${fitMs} ms, navigation and restore ${elapsed - fitMs} ms)`);
}

// Reuse the touch-enabled locale check after its normal startup assertions.
export async function checkTouchLayout(page) {
  await page.clock.install();
  await page.setViewportSize({ width: 820, height: 1180 });
  const hint = page.locator('[data-rotate-hint]');
  await hint.waitFor();
  await page.clock.fastForward(10000);
  assert.ok(await hint.isVisible());
  await page.clock.fastForward(5100);
  await hint.waitFor({ state: 'hidden', timeout: 2000 });

  const gate = page.locator('[data-phone-portrait-gate]');
  await page.setViewportSize({ width: 390, height: 844 });
  await gate.waitFor();
  assert.equal(await page.locator('[data-home-stage]').count(), 0);
  await page.setViewportSize({ width: 740, height: 360 });
  await gate.waitFor({ state: 'detached' });
  await page.locator('[data-home-stage]').waitFor();

  // Desktop headless browsers do not create an on-screen keyboard on focus.
  // Change only the visual viewport and let Office handle the resize.
  const layout = await page.evaluate(() => {
    const root = document.documentElement;
    const viewport = window.visualViewport;
    const chat = document.querySelector('[data-home-chat]');
    const measure = () => ({
      keyboard: root.dataset.keyboardOpen === 'true',
      height: getComputedStyle(chat).getPropertyValue('--chat-write-height'),
    });
    const before = measure();
    try {
      Object.defineProperty(viewport, 'height', { configurable: true, value: root.clientHeight - 120 });
      viewport.dispatchEvent(new Event('resize'));
      return { before, reduced: measure() };
    } finally {
      delete viewport.height;
      viewport.dispatchEvent(new Event('resize'));
    }
  });
  assert.equal(layout.before.keyboard, false);
  assert.equal(layout.reduced.keyboard, true);
  assert.notEqual(layout.before.height, layout.reduced.height);
  assert.equal(await page.locator('html').getAttribute('data-keyboard-open'), null);
  await page.locator('[data-office-menu-toggle]').click();
  await page.locator('nav [data-screen="memory"]').click();
  const target = page.locator('[data-memory-stage] button').first();
  assert.ok(await target.evaluate(el => {
    const hit = getComputedStyle(el, '::after');
    return hit.content !== 'none' && el.offsetHeight - parseFloat(hit.top) - parseFloat(hit.bottom) >= 44;
  }), 'Touch targets extend beyond the compact graph button');
  console.log('Tablet hint expiry, phone rotation, keyboard resize and graph touch targets passed');
}
