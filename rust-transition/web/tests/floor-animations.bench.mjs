// Read-only outside the loopback preview. The isolated demo needs at least
// two idle residents and one off-duty pair on the bridge.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
assert.equal(base.hostname, '127.0.0.1');
const browser = await chromium.launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
  args: ['--disable-gpu','--disable-webgl']
});

async function testFloor(theme) {
  const page = await browser.newPage({ viewport:{ width:1200,height:800 }, reducedMotion:'no-preference' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.addInitScript(() => {
      window.playback = [];
      addEventListener('cth:floor-animation', ({detail}) => {
        window.playback.push({ ...detail, time: performance.now() });
      });
    });
    await page.goto(new URL('?floorDemo=1&demoFloor='+theme, base).href);
    const picker = page.getByLabel('Preview scene');
    await picker.waitFor();
    const crowd = page.locator('.floor-demo .crowd');
    for (const large of [false, true]) {
      if (large) await crowd.click();
      for (const kind of ['toast', 'laugh', 'review']) {
        await page.evaluate(() => { window.playback.length = 0; });
        await picker.selectOption(kind);
        await page.waitForFunction(k => window.playback.some(e => e.preview && e.kind === k &&
          ['completed', 'unavailable', 'cancelled'].includes(e.phase)), kind, {timeout:65000});
        const events = await page.evaluate(() => window.playback);
        const actions = events.filter(e => e.preview && e.kind === kind);
        const start = actions.find(e => e.phase === 'started');
        console.log(theme,large ? 'crowd' : 'regular',kind,JSON.stringify(events));
        assert.equal(actions.at(-1)?.phase, 'completed');
        assert.ok(start && new Set(start.actors).size >= 2);
        const poses = name => events.filter(e => e.phase === 'pose' && e.kind === name &&
          e.time >= start.time && start.actors.includes(e.actors[0]));
        if (kind === 'review') {
          const approval = poses('approve')[0];
          assert.ok(approval && poses('nod').some(e => e.time > approval.time &&
            e.actors[0] !== approval.actors[0]), 'A reviewer must receive a reply');
        } else {
          const shown = poses(kind);
          assert.ok(new Set(shown.map(e => e.actors[0])).size >= 2, 'Both actors must display the gesture');
          assert.ok(shown.at(-1).time > shown[0].time, 'The response must be staggered');
        }
      }
    }
    // An interrupted scene must never resume on the next motion change.
    await page.evaluate(() => { window.playback.length = 0; });
    await picker.selectOption('laugh');
    await page.getByRole('button',{name:'Preview settings'}).click();
    await page.getByRole('button',{name:'Reduce motion'}).click();
    await page.waitForFunction(() => window.playback.some(e => e.kind === 'laugh' && e.phase === 'cancelled'));
    assert.ok(await picker.isDisabled());
    assert.deepEqual(errors, []);
    console.log(theme, 'motion interruption passed');
  } finally {
    await page.close();
  }
}

try {
  const results = await Promise.allSettled(['office','starhike'].map(testFloor));
  for (const r of results) if (r.status === 'rejected') throw r.reason;
} finally {
  await browser.close();
}
