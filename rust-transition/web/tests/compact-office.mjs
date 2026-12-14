import assert from 'node:assert/strict';

export async function checkCompactOffice(page) {
  const original = page.viewportSize();
  const toggle = page.locator('[data-office-menu-toggle]');
  const home = page.locator('nav [data-screen="home"]');
  const floor = page.locator('[data-home-stage] .floorbox');
  const zoom = page.locator('[data-floor-zoom]');
  const settings = page.locator('.settings-section-picker select');
  const railPreference = () => page.evaluate(() => localStorage.getItem('cth.railCollapsed'));
  const saved = await railPreference();
  try {
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [820, 1180], [1024, 768]]) {
      await page.setViewportSize({ width, height });
      await toggle.waitFor();
      await home.click();
      await page.locator('[data-home-floor="drawn"] canvas').waitFor();
      assert.equal(await page.locator('.compact-floor-header').count(), 0, 'No title header steals vertical floor space');
      const stageBox = await page.locator('[data-home-stage]').boundingBox();
      const fitted = await floor.boundingBox();
      assert.ok(fitted.x >= -1 && fitted.x + fitted.width <= width + 1);
      assert.ok(fitted.y >= 0 && fitted.y + fitted.height < height);
      if (width <= 390) assert.ok(fitted.width >= width - 2, 'Portrait phone gives the fitted office the full width');
      if (width > height) {
        assert.equal(await page.locator('[data-rotate-hint]').count(), 0, 'Landscape hides the rotate-horizontal prompt');
        assert.ok(stageBox.width >= width - 90, 'Landscape keeps the stage full-width without a side chat column');
      } else {
        await page.locator('[data-rotate-hint]').waitFor();
      }
      for (const button of await page.locator('.office-shortcuts button').all()) {
        const box = await button.boundingBox();
        assert.ok(box.width >= 44 && box.height >= 44);
      }

      await zoom.click();
      const scroll = page.locator('.floor-viewport[data-zoomed]');
      await scroll.waitFor();
      await page.waitForFunction(fittedWidth => document.querySelector('.floorbox').clientWidth > fittedWidth * 1.7, fitted.width);
      assert.ok(await scroll.evaluate(el => el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight));
      assert.notEqual(await scroll.locator('canvas').first().evaluate(el => getComputedStyle(el).touchAction), 'none',
        'The canvas allows the browser to pan the enlarged office');
      await zoom.click();
      await page.locator('[data-floor-zoom="fit"]').waitFor();

      await toggle.click();
      assert.equal(await home.getAttribute('aria-current'), null);
      await page.locator('.office-menu:focus').waitFor();
      await page.locator('[data-office-menu-close]').click();
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      assert.ok(await toggle.evaluate(el => document.activeElement === el));

      await toggle.click();
      await page.locator('.office-menu:focus').waitFor();
      await page.keyboard.press('Escape');
      assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
      assert.ok(await toggle.evaluate(el => document.activeElement === el));

      await toggle.click();
      const agent = page.locator('.office-menu [data-agent-nav="god"]');
      if (width === 390 && await agent.count()) {
        await agent.click();
        const terminal = page.locator('[data-office-pane="agent:god"]');
        const ide = await terminal.locator('[data-god-ide]').boundingBox();
        assert.ok(ide && ide.x >= 0 && ide.x + ide.width <= width);
        const previous = await terminal.getByRole('tab', { selected: true }).getAttribute('data-god-tab');
        await terminal.getByRole('tab').last().click();
        assert.equal(await terminal.getByRole('tab').last().getAttribute('aria-selected'), 'true');
        await terminal.locator(`[data-god-tab="${previous}"]`).click();
        await toggle.click();
      }
      await page.locator('.office-menu [data-sidebar-settings]').click();
      await page.locator('[data-office-pane="settings"]:not([data-office-preparing])').waitFor();
      if (width <= 390) {
        await settings.selectOption('Dictation & Meetings');
        const body = page.locator('[data-settings-flat]');
        await body.locator('[data-classic-dictation]').waitFor();
        assert.ok((await body.boundingBox()).height > height / 3);
      }
      await home.click();
      await zoom.waitFor();
      assert.equal(await railPreference(), saved);
    }
  } finally {
    await page.setViewportSize(original);
  }
  console.log('Compact Office floor, navigation, keyboard dismissal and Settings work across phone and tablet sizes');
}
