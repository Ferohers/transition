// Start with an empty disposable Office. Never launch a real terminal.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
const cwd = process.env.OFFICE_SMOKE_WORKSPACE;
assert.ok(base.hostname === '127.0.0.1' && cwd);
const browser = process.env.OFFICE_SMOKE_ENGINE === 'webkit' ? await webkit.launch() : await chromium.launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
  args: ['--disable-gpu','--disable-webgl']
});

async function testFloor(theme) {
  const page = await browser.newPage({ viewport:{ width:1200,height:800 }, reducedMotion:'no-preference' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => {
    const path = new URL(r.url()).pathname;
    if (r.method() !== 'GET' && /^\/api\/v1\/(pty\/spawn|hive\/tasks|queues)(\/|$)/.test(path))
      errors.push(r.method() + ' ' + path);
  });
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
    await page.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length >= 8);
    assert.equal(await picker.locator('option[value="wash"]').count(), theme === 'starhike' ? 0 : 1);
    if (theme === 'brooklyn99') {
      await picker.selectOption('wash');
      await picker.selectOption('wash');
      await page.waitForFunction(() => playback.some(e => e.kind === 'wash' && e.phase === 'started'));
      await picker.selectOption('wash');
      await page.waitForFunction(() => playback.some(e => e.kind === 'wash' && e.phase === 'completed'));
      const events = await page.evaluate(() => playback.filter(e => e.kind === 'wash'));
      assert.deepEqual(events.map(e => e.phase), ['waiting', 'started', 'completed']);
      assert.deepEqual(events[1].actors, events[2].actors);
      await picker.selectOption('wash');
      await page.getByRole('button', {name:'Preview settings'}).click();
      await page.getByRole('button', {name:'Reduce motion'}).click();
      await page.waitForFunction(() => playback.some(e => e.kind === 'wash' && e.phase === 'cancelled'));
      assert.deepEqual(errors, []);
      console.log(theme, 'wash replay and interruption passed');
      return;
    }
    const crowd = page.locator('.floor-demo .crowd');
    for (const large of [false, true]) {
      if (large) {
        await crowd.click();
        await page.locator('.floor-demo .crowd[aria-pressed="true"]').waitFor();
        assert.equal(await page.locator('[data-home-tag]').count(), 8, 'Preview guests must not become message targets');
      }
      for (const kind of ['toast', 'laugh', 'review']) {
        await page.evaluate(() => { window.playback.length = 0; });
        await picker.selectOption(kind);
        await page.waitForFunction(k => window.playback.some(e => e.preview && e.kind === k &&
          ['completed', 'unavailable', 'cancelled'].includes(e.phase)), kind, {timeout:65000});
        const events = await page.evaluate(() => window.playback);
        const actions = events.filter(e => e.preview && e.kind === kind);
        const start = actions.find(e => e.phase === 'started');
        console.log(theme, large ? 'crowd' : 'regular', kind, actions.at(-1)?.phase);
        assert.equal(actions.at(-1)?.phase, 'completed', JSON.stringify(actions));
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
    await page.getByRole('button',{name:'Reduce motion'}).click();
    await page.waitForFunction(() => !document.querySelector('[aria-label="Preview scene"]').disabled);
    assert.equal(await page.evaluate(() => window.playback.filter(e => e.preview && e.kind === 'laugh').at(-1).phase), 'cancelled');
    assert.deepEqual(errors, []);
    console.log(theme, 'motion interruption passed');
  } finally {
    await page.close();
  }
}

try {
  const setup = await browser.newPage();
  const api = async (method, path, data) => {
    const response = await setup.request.fetch(new URL('/api/v1/' + path, base).href, {method, data});
    assert.ok(response.ok(), path);
    return response.json();
  };
  assert.ok(!(await api('GET','config')).onboardingComplete);
  assert.equal((await api('GET','roster'))?.agents?.length ?? 0, 0);
  await api('PATCH','config', { harnessHome: cwd, onboardingComplete: true });
  const agents = Array.from({length: 8}, (_, i) => {
    const id = i ? 'agent-' + i : 'god';
    return { id, name: id, isGod: !i, cwd, provider:'opencode', command:'opencode',
      ptyId:'pty-' + id, status:'sleeping', sleeping:true, manualWakeOnly:true };
  });
  await api('PUT','roster', { agents, selectedId:'god', archived:[], restorable:[] });
  await setup.close();
  const results = await Promise.allSettled(['office','starhike','brooklyn99'].map(testFloor));
  for (const r of results) if (r.status === 'rejected') throw r.reason;
} finally {
  await browser.close();
}
