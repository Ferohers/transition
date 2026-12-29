// Isolate xterm retention from transport. Drive the shipped terminal pool in a
// disposable tab with synthetic output. The terminal visibility suite tests PTYs.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = new URL(process.env.OFFICE_SMOKE_URL);
assert.ok(url.hostname === '127.0.0.1' && process.env.OFFICE_SMOKE_WORKSPACE);
const browser = await chromium.launch({ executablePath: process.env.OFFICE_SMOKE_CHROMIUM });
try {
  const page = await browser.newPage();
  const cdp = await page.context().newCDPSession(page);
  await page.route(/\/assets\/index--.*\.js$/, async route => {
    const response = await route.fetch();
    const body = (await response.text()).replace('const pool = /* @__PURE__ */ new Map();',
      '$& window.probe = { pool, acquireTerminal, attachTerminal, detachTerminal, disposeTerminal };');
    await route.fulfill({response, body});
  });
  await page.goto(url.href);
  await page.waitForFunction(() => window.probe);
  await page.evaluate(() => {
    const view = document.body.appendChild(document.createElement('div'));
    view.style.cssText = 'width:800px;height:500px';
    const { pool, acquireTerminal, attachTerminal, detachTerminal, disposeTerminal } = window.probe;
    window.step = async (phase, count, lines) => {
      for (let i = 0; i < count; i++) {
        const id = 'bench-' + i;
        if (phase === 'open') {
          const entry = acquireTerminal(id, 'dark');
          entry.startStream = () => {};
          attachTerminal(entry, view);
          detachTerminal(entry, view);
        } else if (phase === 'output') {
          const {term} = pool.get(id);
          const block = ('\x1b[32m' + id + ' · İstanbul\x1b[0m\r\n').repeat(1000);
          for (let j = 0; j < lines; j += 1000) await new Promise(done => term.write(block, done));
          if (term.buffer.normal.length < lines) throw Error('Lost scrollback');
        } else if (phase === 'switch') {
          attachTerminal(pool.get(id), view);
          detachTerminal(pool.get(id), view);
        } else if (phase === 'sleep') {
          pool.get(id).exited = true;
        } else if (phase === 'archive') disposeTerminal(id);
      }
      return pool.size;
    };
  });
  // Finish Office asset loading and the first xterm initialization before
  // taking a baseline. Otherwise the page can grow during the first sample.
  // Force one failed WebGL attachment even on GPU hosts. Console handles
  // keep logged Error objects alive after the terminal is disposed.
  const [fallback] = await Promise.all([
    page.waitForEvent('console', msg => msg.type() === 'warning' && msg.text().startsWith('[terminal] webgl renderer unavailable')),
    page.evaluate(async () => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
        return kind === 'webgl2' ? null : get.call(this, kind, ...args);
      };
      try { await window.step('open', 1); }
      finally { HTMLCanvasElement.prototype.getContext = get; }
    }),
  ]);
  assert.match(await fallback.args()[1].jsonValue(), /WebGL2 not supported/);
  await page.evaluate(async () => {
    await window.step('output', 1, 1000);
    await window.step('archive', 1);
    await document.fonts.ready;
  });
  await page.waitForLoadState('networkidle');
  for (const [count, lines] of [[1,10000], [4,25000], [8,50000], [16,100000]]) {
    let opened;
    for (const phase of ['open','output','switch','sleep','archive']) {
      const size = await page.evaluate(args => window.step(...args), [phase,count,lines]);
      assert.equal(size, phase === 'archive' ? 0 : count);
      await page.waitForTimeout(250);
      await cdp.send('HeapProfiler.collectGarbage');
      const {usedSize, backingStorageSize} = await cdp.send('Runtime.getHeapUsage');
      const MiB = Math.round((usedSize + backingStorageSize) / 1048576);
      if (phase === 'open') opened = MiB;
      if (phase === 'archive') assert.ok(MiB <= opened + 32, 'Retained terminal history after disposal');
      console.log({ count, lines, phase, MiB });
    }
  }
} finally {
  await browser.close();
}
