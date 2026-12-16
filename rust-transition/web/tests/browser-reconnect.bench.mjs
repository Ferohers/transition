// Disposable, loopback Office with a test page listening in its container on 38081.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
assert.equal(base.hostname,'127.0.0.1');
assert.ok(process.env.OFFICE_SMOKE_WORKSPACE && ['chromium', 'webkit'].includes(engine));
const browser = await (engine === 'webkit' ? webkit : chromium).launch();
try {
  const page = await browser.newPage({ viewport: { width:1440, height:900 } });
  const manage = new URL('/api/v1/browser/manage', base).href;
  const status = async () => (await page.request.get(manage)).json();
  assert.equal((await status()).operatorRunning,false);
  const config = new URL('/api/v1/config',base).href;
  assert.equal((await page.request.get(config)).ok(),true);
  assert.ok((await page.request.patch(config,{data:{onboardingComplete:true}})).ok());
  let opens = 0;
  page.on('request', request => { if (request.url() === manage+'/open') opens++; });
  await page.addInitScript(() => {
    localStorage.setItem('cth.language','en');
    window.views = [];
    window.WebSocket = class extends WebSocket {
      constructor(...args) {
        super(...args);
        if (new URL(this.url).pathname === '/ws/browser/stream') window.views.push(this);
      }
    };
  });
  await page.goto(base.href,{waitUntil:'domcontentloaded'});
  await page.locator('[data-sidebar-settings]').click();
  await page.getByRole('button',{name:'Agent Browser',exact:true}).click();
  await page.getByRole('textbox',{name:'Sign-in URL (optional)'}).fill('http://127.0.0.1:38081/');
  await page.getByRole('button',{name:'Open live browser',exact:true}).click();
  const panel = page.locator('[data-browser-live-view]');
  const live = panel.getByText('Live',{exact:true});
  await live.waitFor();
  await page.evaluate(() => window.views.at(-1).close());
  await page.waitForFunction(() => window.views.length === 2 && window.views[1].readyState === 1);
  await live.waitFor();
  await page.waitForFunction(() => document.querySelector('[data-browser-live-view] img')?.naturalWidth > 0);
  assert.equal(opens,1,'Reconnecting navigated or reopened the browser');
  await panel.getByRole('button',{name:'Save & close'}).click();
  await panel.waitFor({state:'hidden'});
  assert.equal((await status()).operatorRunning,false);
  assert.equal(opens,1);
  console.log(engine, 'reconnected and received a new frame without navigation. Save & close passed.');
} finally {
  await browser.close();
}
