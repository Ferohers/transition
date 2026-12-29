// Run against an empty disposable Office. No live terminals are needed.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

// Reveal a sprite's current bounds via keyboard focus, then remove focus so
// a real mouse or touchscreen must hit the canvas to select the resident.
async function spriteCenter(row) {
  return row.locator('.hit').evaluate(hit => {
    hit.focus();
    const { x, y, width, height } = hit.getBoundingClientRect();
    hit.blur();
    const point = [x + width / 2, y + height / 2];
    if (!(document.elementFromPoint(...point) instanceof HTMLCanvasElement)) throw Error('Expected a canvas target');
    return point;
  });
}

// Compare live Pixi objects on the same small floor after removing the demo
// guests. Warm the shared cast first. GC and object inspection are test-only.
function floorSizes(cdp) {
  return async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    const result = {};
    for (const [name, key] of [['graphics', 'H'], ['text', 'W'], ['texture', 'X']]) {
      const { result: proto } = await cdp.send('Runtime.evaluate', {
        expression: `import(performance.getEntriesByType('resource')
          .find(r => r.name.endsWith('/assets/StationFloor-C8oG0qID.js')).name)
          .then(mod => mod['${key}'].prototype)`,
        awaitPromise: true, objectGroup: 'floor-check',
      });
      const { objects } = await cdp.send('Runtime.queryObjects', {
        prototypeObjectId: proto.objectId, objectGroup: 'floor-check',
      });
      const { result: count } = await cdp.send('Runtime.callFunctionOn', {
        objectId: objects.objectId,
        functionDeclaration: `function (type) {
          const counts = { [type]: this.length };
          if (type === 'graphics') counts.destroyed = this.filter(g => g.destroyed).length;
          if (type === 'texture') counts.images = new Set(this.map(t => t.source?.resource)
            .filter(x => x instanceof HTMLImageElement)).size;
          return counts;
        }`,
        arguments: [{ value: name }],
        returnByValue: true,
      });
      Object.assign(result, count.value);
      assert.ok(result[name] > 0, name + ' must be present on the floor');
    }
    await cdp.send('Runtime.releaseObjectGroup', { objectGroup: 'floor-check' });
    return result;
  };
}

// Object counts alone miss the keys left behind by changing speech bubbles.
async function rendererCleanup() {
  const url = performance.getEntriesByType('resource').find(r => r.name.endsWith('/assets/StationFloor-C8oG0qID.js')).name;
  const { a: Application, W: Text, G: ManagedHash } = await import(url);
  const app = new Application();
  await app.init({ width: 16, height: 16, preference: 'canvas', autoStart: false });
  const label = new Text({ text: 'shared' });
  const renderer = app.renderer;
  const hash = new ManagedHash({ renderer, type: 'resource' });
  const text = renderer.canvasText;
  try {
    // A numeric array index reserves unused slots on every new sprite.
    const probe = [];
    probe[renderer.uid] = true;
    if (probe.length) throw Error('Renderer key indexes sparse sprite storage');
    const first = text.getManagedTexture(label);
    const same = first === text.getManagedTexture(label);
    text.decreaseReferenceCount(label.styleKey);
    const shared = same && text.getReferenceCount(label.styleKey) === 1;
    text.decreaseReferenceCount(label.styleKey);
    let destroyed = 0;
    for (let uid = 0; uid < 512; uid++) {
      label.text = 'task ' + uid;
      text.getManagedTexture(label);
      text.decreaseReferenceCount(label.styleKey);
      const item = { uid, once() {}, _gpuData: {} };
      if (uid % 2) item._gpuData[renderer.uid] = { destroy() { destroyed++; } };
      hash.add(item);
      hash.remove(item);
    }
    // The periodic idle sweep also owns a removal path. Keep the fresh entry.
    let unloaded = 0;
    const item = uid => ({ uid, once() {}, autoGarbageCollect: true, unload() { unloaded++; } });
    const fresh = item(514);
    hash.add(item(513));
    hash.add(fresh);
    const now = renderer.gc.now + renderer.gc.maxUnusedTime + 1;
    fresh._gcLastUsed = now;
    renderer.gc.runOnHash({ context: hash, hash: 'items', type: 'resource' }, now);
    const keptFresh = hash.items[fresh.uid] === fresh;
    fresh._gpuData = {};
    hash.remove(fresh);
    return { shared, destroyed, unloaded, keptFresh, labels: Object.keys(text._activeTextures).length, resources: Object.keys(hash.items).length };
  } finally {
    label.destroy();
    hash.destroy();
    app.destroy(true);
  }
}

async function checkGuestCleanup(page) {
  // Closing a second renderer must not clear the live floor's checked-out batches.
  const errors = [];
  const recordError = error => errors.push(error.message);
  page.on('pageerror', recordError);
  const cdp = await page.context().newCDPSession(page);
  const sizes = floorSizes(cdp);
  const cycle = async () => {
    for (const enabled of [true, false]) {
      await page.locator('.crowd').click();
      await page.locator('.crowd[aria-pressed="' + enabled + '"]').waitFor();
      // Guests load asynchronously, then fade in over half a second.
      await page.waitForTimeout(enabled ? 700 : 350);
    }
  };
  try {
    assert.deepEqual(await page.evaluate(rendererCleanup), {
      shared: true, destroyed: 256, unloaded: 1, keptFresh: true, labels: 0, resources: 0,
    });
    await cycle();
    assert.deepEqual(errors, []);
    // Guest frames are owned by the floor atlas. The editor cache must
    // remain cold for a costume that appeared only in the demo crowd.
    const retained = await page.evaluate(async () => {
      const asset = performance.getEntriesByType('resource').find(r => r.name.endsWith('/assets/portraitArt-B3eZ2mvW.js'));
      const {sceneFrameBufs} = await import(asset.name);
      return sceneFrameBufs('preset:15',false) === sceneFrameBufs('preset:15',false);
    });
    assert.equal(retained,false,'Departed guests left raw animation buffers in the portrait cache');
    const baseline = await sizes();
    for (let i = 0; i < 4; i++) await cycle();
    const end = await sizes();
    assert.equal(end.destroyed, 0, 'Departed guests left destroyed graphics in the mask pool');
    // Allow room for transient props, new poses and speech bubbles. Previously
    // every cycle left 40+ monitor frames and 20 name labels behind.
    for (const k of ['graphics', 'text', 'texture']) {
      assert.ok(end[k] <= baseline[k] + 16, k + ' count grew from ' + baseline[k] + ' to ' + end[k]);
    }

    const demo = page.locator('.floor-demo');
    const scenes = demo.getByLabel('Preview scene');
    for (let i = 0; i < 3; i++) {
      await scenes.selectOption({ label: 'Handoff' });
      await page.waitForTimeout(450);
      await scenes.selectOption({ label: 'Completion' });
      await page.waitForTimeout(2100);
    }
    const settled = await sizes();
    assert.ok(settled.destroyed <= end.destroyed, 'Expired envelopes retained destroyed graphics');
    assert.ok(settled.images > 0, 'Floor textures must be loaded');
    for (let i = 0; i < 3; i++) {
      await page.locator('[data-screen="tasks"]').first().click();
      await demo.waitFor({ state: 'hidden' });
      await page.locator('[data-screen="home"]').first().click();
      await page.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 4);
    }
    const remounted = await sizes();
    assert.equal(remounted.destroyed, 0, 'Switching screens retained old seat masks');
    assert.deepEqual(errors, []);
    assert.equal(remounted.images, settled.images, 'Remounting the floor retained its old tilesets');
  } finally {
    page.off('pageerror', recordError);
    await cdp.detach();
  }
}

// Reproduce a navigation between Application.init and renderer assignment.
async function checkInterruptedMount(page, api, officeTheme) {
  await page.evaluate(async () => {
    const url = performance.getEntriesByType('resource').find(r => r.name.endsWith('/assets/StationFloor-C8oG0qID.js')).name;
    const { a: Application } = await import(url);
    const init = Application.prototype.init;
    Application.prototype.init = async function(options) {
      Application.prototype.init = async function(next) {
        Application.prototype.init = init;
        await init.call(this, next);
        window.liveFloor = this;
      };
      await new Promise(resolve => { window.resumeFloor = resolve; });
      await init.call(this, options);
      window.lateFloor = this;
    };
  });
  await api('PATCH', 'config', { officeTheme: officeTheme === 'office' ? 'starhike' : 'office' });
  await page.waitForFunction(() => !!window.resumeFloor, null, { timeout: 5000 });
  await api('PATCH', 'config', { officeTheme });
  await page.locator('[data-home-tag][data-place]').first().waitFor({ state: 'attached', timeout: 10000 });
  await page.evaluate(() => window.resumeFloor());
  await page.waitForFunction(() => window.lateFloor?.renderer === null, null, { timeout: 5000 });
  if (officeTheme === 'office') {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    // WebKit updates the floor's existing MediaQueryList on a later frame.
    // Wait for its motion handler to leave the 12 FPS reduced-motion mode.
    await page.waitForFunction(() => window.liveFloor.ticker.maxFPS > 12);
    const fade = await page.evaluate(async () => {
      const url = performance.getEntriesByType('resource').find(r => r.name.endsWith('/assets/ui-CyUfM8WT.js')).name;
      const { eb: store } = await import(url);
      const { ticker, stage } = window.liveFloor;
      const targets = [];
      function visit(node) {
        if (node.eventMode === 'static' && node.cursor === 'pointer') targets.push(node);
        node.children?.forEach(visit);
      }
      visit(stage);
      // Drive the real simulation clock without waiting for wall timers.
      let time = performance.now();
      const step = () => ticker.update(time += 100);
      for (let i = 0; i < 8; i++) step();
      store.setState(s => ({ agents: s.agents.filter(a => a.id !== 'designer') }));
      const leaving = targets.filter(node => node.eventMode === 'none');
      if (leaving.length !== 1) return { leaving: leaving.length };
      const [sprite] = leaving;
      step();
      const first = sprite.alpha;
      step();
      const second = sprite.alpha;
      for (let i = 0; i < 6; i++) step();
      return { fading: 1 > first && first > second && second > 0, destroyed: sprite.destroyed };
    });
    assert.deepEqual(fade, { fading: true, destroyed: true });
  }
  await page.evaluate(() => { delete window.resumeFloor; delete window.lateFloor; delete window.liveFloor; });
}

const base = new URL(process.env.OFFICE_SMOKE_URL);
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
assert.equal(base.hostname, '127.0.0.1');
assert.ok(workspace && ['chromium', 'webkit'].includes(engine));
const browser = await (engine === 'webkit' ? webkit : chromium).launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  let client = page;
  const api = async (method, path, data) => {
    const response = await client.request.fetch(new URL('/api/v1/' + path, base).href, { method, data });
    assert.ok(response.ok(), method + ' ' + path);
    return response.json();
  };
  assert.ok(!(await api('GET', 'config')).onboardingComplete);
  assert.equal(((await api('GET', 'roster'))?.agents ?? []).length, 0);
  await api('PATCH', 'config', { harnessHome: workspace, onboardingComplete: true });
  const agents = [{ id: 'god', name: 'Orchestrator', isGod: true, character: 'michael' },
    { id: 'designer', name: 'Graphic Designer' }, { id: 'editor', name: 'Editor' },
    { id: 'researcher', name: 'Researcher' }]
    .map(agent => ({
      ...agent, cwd: workspace, provider: 'opencode', command: 'opencode', description: agent.name,
      ptyId: 'pty-' + agent.id, status: 'sleeping', sleeping: true, manualWakeOnly: true,
    }));
  assert.ok((await api('PUT', 'roster', { agents, selectedId: 'editor', archived: [], restorable: [] })).ok);
  await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
  await page.goto(base.href, { waitUntil: 'domcontentloaded' });
  const seated = page.locator('[data-home-tag="god"]');
  const editor = page.locator('[data-home-tag="editor"]');
  await seated.locator('.hit').waitFor();
  await editor.locator('.hit').waitFor();
  await page.locator('[data-home-to]').filter({ hasText: 'Orchestrator' }).waitFor();
  assert.equal(await page.locator('[data-home-tag] .tag:visible').count(), 0, 'No automatic name on startup');
  await page.waitForFunction(() => [...document.querySelectorAll('[data-home-tag]')].every(el => el.dataset.place));
  assert.equal(await page.locator('.floor-demo').count(), 0);
  await page.setViewportSize({ width: 862, height: 777 });
  await page.waitForFunction(() => {
    const map = document.querySelector('.cth-home .floorbox').getBoundingClientRect();
    const input = document.querySelector('.inwrap textarea.msg').getBoundingClientRect();
    const gap = document.querySelector('.inwrap .card').getBoundingClientRect().top - map.bottom;
    return input.height >= 100 && map.height >= 510 && gap > 0 && gap < 22;
  }, null, { timeout: 5000 });
  await page.locator('[data-home-chat-toggle]').click();
  await page.locator('[data-home-chat="hidden"]').waitFor();
  await page.locator('[data-home-chat-toggle]').click();
  await page.waitForFunction(() => document.querySelector('.inwrap textarea.msg').clientHeight >= 100);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForFunction(() => document.querySelector('.inwrap textarea.msg').clientHeight === 82);
  const places = await page.locator('[data-home-tag]').evaluateAll(rows => rows.map(row => row.dataset.place));
  assert.deepEqual(places.sort(), ['cafe', 'desk', 'meeting', 'meeting']);
  await page.waitForFunction(() => {
    const nodes = [...document.querySelectorAll('[data-agent-card] canvas')];
    return nodes.length === 4 && nodes.every(c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(Boolean));
  });
  const portraits = await page.locator('[data-agent-card] canvas').evaluateAll(nodes => nodes.map(c => c.toDataURL()));
  assert.equal(new Set(portraits).size, 4, 'Each resident has a recognizable portrait');
  assert.equal(await page.locator('[data-home-tags] [title]').count(), 0, 'No native floor tooltips');
  await page.mouse.move(...await spriteCenter(seated));
  await seated.locator('.tag').waitFor({ timeout: 2500 });
  const plaque = seated.locator('[data-home-tag-open]');
  assert.equal(await plaque.textContent(), 'Orchestrator');
  assert.equal(await seated.getAttribute('data-plate'), 'brass');
  assert.ok(await plaque.evaluate(el => {
    const style = getComputedStyle(el);
    return style.backgroundImage === 'none' && style.getPropertyValue('--plate').trim() === style.getPropertyValue('--p').trim();
  }), 'Seated names use the same plain paper as the Office');
  assert.ok((await plaque.boundingBox()).height < 18, 'The plaque stays compact');
  const researcher = page.locator('[data-home-tag="researcher"]');
  await page.mouse.click(...await spriteCenter(researcher));
  await page.locator('[data-home-to]').filter({ hasText: 'Researcher' }).waitFor({ timeout: 2500 });
  await plaque.waitFor({ state: 'hidden', timeout: 1500 });
  await editor.locator('.hit').focus();
  const label = editor.locator('[data-home-tag-open]');
  await label.waitFor();
  assert.equal(await label.textContent(), 'Editor');
  assert.doesNotMatch(await editor.innerText(), /Sleeping|Open/);
  await page.keyboard.press('Enter');
  await page.locator('[data-home-tag="editor"].to').waitFor();
  await page.locator('[data-home-to]').filter({ hasText: 'Editor' }).waitFor();
  assert.equal(await editor.getAttribute('data-plate'), 'brass');
  // Simulate a state event in this disposable renderer only, without waking a worker.
  let editorState = {};
  await page.route(url => url.pathname === '/api/v1/hive/registry', async route => {
    const response = await route.fetch();
    const json = await response.json();
    Object.assign(json.agents.editor, editorState);
    await route.fulfill({ response, json });
  });
  const change = async patch => {
    editorState = { ...editorState, ...patch };
    await page.evaluate(async patch => {
      const url = performance.getEntriesByType('resource').find(r => r.name.endsWith('/assets/ui-CyUfM8WT.js')).name;
      const { eb: store } = await import(url);
      store.setState(s => ({ agents: s.agents.map(a => a.id === 'editor' ? { ...a, ...patch } : a) }));
    }, patch);
  };
  await change({ sleeping: false, status: 'idle', action: 'idle' });
  await page.locator('[data-home-tag="editor"] .hit[aria-label*="Idle"]').waitFor();
  assert.equal(await editor.getAttribute('data-place'), 'meeting', 'A wake without work keeps the current seat');
  await change({ sleeping: false, status: 'working', action: 'Reviewing' });
  await page.locator('[data-home-tag="editor"].to[data-plate="paper"]').waitFor({ timeout: 4000 });
  await page.locator('[data-home-tag="editor"].to[data-place="desk"][data-plate="brass"]').waitFor({ timeout: 18000 });
  await change({ exit: { verdict: 'crashed', at: Date.now(), exitCode: 1 } });
  await page.locator('[data-home-to] [data-agent-exit="crashed"]').waitFor();
  assert.match(await editor.locator('.hit').getAttribute('aria-label'), /Crashed/);
  assert.equal(await page.getByRole('radio', { name: 'Steer' }).count(), 0);
  await change({ exit: null, status: 'blocked', action: 'Blocked' });
  await editor.locator('.hit[aria-label*="Needs you"]').waitFor({ timeout: 3000 });
  assert.equal(await editor.getAttribute('data-plate'), 'brass', 'Waiting for help does not force a resident to stand');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await change({ status: 'sleeping', sleeping: true, action: 'Sleeping' });
  await page.locator('[data-home-tag="editor"][data-plate="brass"]').waitFor({ timeout: 1500 });
  await change({ stopped: true, sleeping: false, status: 'idle', action: 'stopped' });
  await page.locator('[data-home-tag="editor"][data-place="desk"]').waitFor({ timeout: 1500 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.ok((await api('GET', 'pty/list')).every(terminal => terminal.id === 'pty-god'));
  await page.mouse.move(...await spriteCenter(seated));
  await seated.locator('.tag').waitFor({ timeout: 2500 });
  await plaque.click();
  await page.locator('[data-room-heading] h1').filter({ hasText: /^Orchestrator$/ }).waitFor();
  // A cancelled pickup must not leave the old HTML click target over the
  // board until the next low-frequency frame.
  const launches = [];
  page.on('request', request => {
    if (request.method() === 'POST' && new URL(request.url()).pathname === '/api/v1/pty/spawn')
      launches.push(request.url());
  });
  await page.goto(new URL('?floorDemo=1', base).href);
  await page.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 4);
  const hiddenWrites = await page.evaluateHandle(() => {
    const writes = [];
    const observer = new MutationObserver(records => {
      for (const { target } of records) if (target.matches('[data-home-tag]')) writes.push(target.dataset.homeTag);
    });
    observer.observe(document.querySelector('[data-home-tags]'), {
      subtree: true, attributes: true, attributeFilter: ['style'],
    });
    return { observer, writes };
  });
  await page.locator('.task-trip').click();
  await page.waitForFunction(() => document.querySelector('.task-trip').textContent === 'To desk');
  assert.deepEqual(await hiddenWrites.evaluate(({ observer, writes }) => {
    observer.disconnect();
    return writes;
  }), [], 'Walking to the board must not reposition hidden buttons');
  await hiddenWrites.dispose();
  const settings = page.getByRole('button', { name: 'Preview settings' });
  assert.equal(await settings.getAttribute('aria-expanded'), 'false');
  await settings.click();
  const settled = await page.getByRole('button', { name: 'Reduce motion', exact: true }).evaluate(button => {
    const walkers = () => document.querySelectorAll('[data-home-tag][data-plate="paper"]').length;
    const before = walkers();
    button.click();
    return [before, walkers()];
  });
  assert.ok(settled[0] > 0, 'The carrier is walking');
  assert.equal(settled[1], 0, 'All hit targets moved with their residents on the same frame');
  await page.locator('.task-trip:disabled').filter({ hasText: 'Run task' }).waitFor();
  if (engine === 'chromium') {
    await page.locator('.floor-demo button[aria-pressed="true"]').filter({ hasText: 'Reduce motion' }).click();
    await page.keyboard.press('Escape');
    assert.equal(await settings.getAttribute('aria-expanded'), 'false');
    assert.ok(await settings.evaluate(el => document.activeElement === el));
    await checkGuestCleanup(page);
  }
  assert.deepEqual(launches, [], 'Opening the demo must not relaunch the Orchestrator');
  await api('PATCH', 'config', { officeTheme: 'starhike' });
  await page.close();

  const touch = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true });
  client = touch;
  const errors = [];
  touch.on('pageerror', error => errors.push(error.message));
  await touch.goto(new URL('?floorDemo=1', base).href, { waitUntil: 'domcontentloaded' });
  const station = touch.locator('[data-home-tag="god"]');
  await station.locator('.hit').waitFor();
  assert.equal(await touch.locator('[data-home-tag] .tag:visible').count(), 0);
  assert.equal(await touch.locator('[data-floor-edge] canvas').count(), 2, 'Starhike renders its space backdrop');
  assert.equal(await station.getAttribute('data-plate'), 'brass');
  const replay = touch.locator('.floor-demo');
  const picker = replay.getByLabel('Preview scene');
  const gear = replay.getByRole('button', { name: 'Preview settings' });
  assert.ok((await replay.boundingBox()).width < 360);
  assert.equal(await replay.getByRole('button', { name: 'Demo boards' }).count(), 0);
  await picker.selectOption({ label: 'Handoff' });
  await touch.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await picker.selectOption({ label: 'Completion' });
  assert.equal(await picker.inputValue(), '');
  await touch.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.deepEqual(errors, []);
  assert.equal(await touch.locator('[data-home-tag] .tag:visible').count(), 0);
  const still = replay.getByRole('button', { name: 'Reduce motion' });
  const trip = replay.locator('.task-trip');
  await gear.tap();
  const boards = replay.getByRole('button', { name: 'Demo boards' });
  await boards.tap();
  await trip.waitFor({ state: 'hidden' });
  await boards.tap();
  await trip.tap();
  assert.equal(await gear.getAttribute('aria-expanded'), 'false');
  await trip.filter({ hasText: 'Picking up' }).waitFor({ timeout: 3000 });
  await gear.tap();
  await still.tap();
  await trip.filter({ hasText: 'Run task' }).waitFor({ timeout: 3000 });
  assert.equal(await trip.isDisabled(), true);
  assert.equal(await picker.isDisabled(), true);
  await still.tap();
  const crowd = replay.getByRole('button', { name: '24 residents' });
  await crowd.tap();
  await replay.locator('.crowd[aria-pressed="true"]').waitFor();
  assert.equal(await touch.locator('[data-home-tag]').count(), 4, 'Guests have no message targets');
  const storedIds = (await api('GET', 'roster')).agents.map(a => a.id);
  assert.ok(storedIds.every(id => agents.some(a => a.id === id)), 'Guests are never stored');
  await crowd.tap();
  await replay.locator('.crowd[aria-pressed="false"]').waitFor();
  assert.deepEqual(errors, []);
  await touch.touchscreen.tap(...await spriteCenter(station));
  await station.locator('.tag').waitFor();
  await station.locator('.tag').tap();
  await touch.locator('[data-room-heading] h1').filter({ hasText: /^Orchestrator$/ }).waitFor();
  await touch.close();

  // Exercise the actual floor tags with an over-capacity roster as well as
  // the demo's render-only guests. No demo flags or real workers here.
  const large = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  client = large;
  large.on('pageerror', error => errors.push(error.message));
  const full = [...agents, ...Array.from({ length: 21 }, (_, i) => ({
    ...agents[1], id: 'guest-' + i, name: 'Guest ' + i, ptyId: 'pty-guest-' + i,
  }))];
  await api('PUT', 'roster', { agents: full, selectedId: 'editor', archived: [], restorable: [] });
  for (const officeTheme of ['starhike', 'office']) {
    await api('PATCH', 'config', { officeTheme });
    if (large.url() === base.href) await large.reload();
    else await large.goto(base.href);
    await large.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 25);
    const positions = await large.locator('[data-home-tag]').evaluateAll(tags => tags.map(tag => {
      const hit = tag.querySelector('.hit');
      hit.focus();
      const box = hit.getBoundingClientRect();
      hit.blur();
      return [Math.round(box.x + box.width / 2), Math.round(box.bottom)].join(',');
    }));
    assert.equal(new Set(positions).size, 25, officeTheme + ' distinct positions');
    if (officeTheme === 'starhike' && engine === 'chromium') {
      // Station artwork is generated on canvases, so counting loaded image
      // elements alone would miss every texture retained by an old floor.
      const cdp = await large.context().newCDPSession(large);
      try {
        const sizes = floorSizes(cdp);
        const before = await sizes();
        for (let i = 0; i < 3; i++) {
          await large.locator('[data-screen="tasks"]').first().click();
          await large.locator('[data-floor-edge] canvas').first().waitFor({ state: 'detached' });
          await large.locator('[data-screen="home"]').first().click();
          await large.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-place]').length === 25);
        }
        const after = await sizes();
        assert.ok(after.texture <= before.texture + 16,
          'Starhike textures grew from ' + before.texture + ' to ' + after.texture);
      } finally {
        await cdp.detach();
      }
    }
    if (officeTheme === 'office') {
      const count = place => large.locator('[data-home-tag][data-place="' + place + '"]').count();
      assert.equal(await count('meeting'), 9, 'Every painted boardroom chair can be used');
      assert.equal(await count('cafe'), 4);
      assert.equal(await count('desk'), 12, 'No one stands while spare desks or chairs remain');
      // Put the last arrival to work without launching a terminal. They have
      // no dedicated monitor and must keep a real shared seat.
      await large.evaluate(async () => {
        const url = performance.getEntriesByType('resource').find(r => r.name.endsWith('/assets/ui-CyUfM8WT.js')).name;
        const { eb: store } = await import(url);
        store.setState(s => ({ agents: s.agents.map(a => a.id === 'guest-20'
          ? { ...a, sleeping: false, status: 'working', action: 'Reviewing' } : a) }));
      });
      const extra = large.locator('[data-home-tag="guest-20"]');
      await extra.locator('.hit[aria-label*="Working"]').waitFor({ timeout: 4000 });
      await large.waitForFunction(() => document.querySelector('[data-home-tag="guest-20"]').matches('[data-clouded][data-plate="brass"]'));
      assert.equal(await extra.getAttribute('data-plate'), 'brass');
      await large.emulateMedia({ reducedMotion: 'no-preference' });
      const speakers = large.locator('[data-home-tag]:not([data-home-tag="guest-20"])[data-place="meeting"][data-clouded][data-plate="brass"]');
      await speakers.first().waitFor({ timeout: 10000 });
      const first = await speakers.first().getAttribute('data-home-tag');
      await large.locator('[data-place="meeting"][data-clouded][data-plate="brass"]:not([data-home-tag="guest-20"]):not([data-home-tag="' + first + '"])').first().waitFor({ timeout: 10000 });
      await large.locator('[data-home-tag][data-place="floor"][data-clouded][data-plate="paper"]').first().waitFor({ timeout: 25000 });
      await large.emulateMedia({ reducedMotion: 'reduce' });
      await large.waitForFunction(() => document.querySelectorAll('[data-home-tag][data-plate="brass"]').length === 25);
    }
    assert.equal(await large.locator('.floor-demo').count(), 0);
    await checkInterruptedMount(large, api, officeTheme);
    assert.deepEqual(errors, []);
  }
  console.log(engine, 'Floor poses, labels, selection, reduced motion and 24 residents passed');
} finally {
  await browser.close();
}
