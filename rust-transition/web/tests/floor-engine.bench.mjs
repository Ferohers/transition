// Only the disposable server injects the probes. No production clock or globals.
import assert from 'node:assert/strict';
import { chromium, webkit } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
const cwd = process.env.OFFICE_SMOKE_WORKSPACE;
assert.ok(base.hostname === '127.0.0.1' && cwd);
const safari = process.env.OFFICE_SMOKE_ENGINE === 'webkit';
const browser = await (safari ? webkit : chromium).launch({
  executablePath: safari ? undefined : process.env.OFFICE_SMOKE_CHROMIUM,
  args: !safari && process.env.FLOOR_CANVAS ? ['--disable-webgl', '--disable-gpu'] : [],
});
try {
  const context = await browser.newContext({ viewport: { width: 1200, height: 800 } });
  const api = async (method, path, data) => {
    const r = await context.request.fetch(new URL('/api/v1/' + path, base).href, { method, data });
    assert.ok(r.ok(), path);
    return r.json();
  };
  assert.ok(!(await api('GET', 'config')).onboardingComplete);
  await api('PATCH', 'config', { onboardingComplete: true, harnessHome: cwd });
  const agents = Array.from({length: process.env.FLOOR_QUIET ? 1 : 8}, (_, i) => {
    const id = i ? 'agent-' + i : 'god';
    return { id, name: id, isGod: !i, cwd, provider: 'opencode', command: 'opencode',
      ptyId: 'pty-' + id, status: 'sleeping', sleeping: true, manualWakeOnly: true };
  });
  await api('PUT', 'roster', { agents, selectedId: 'god', archived: [], restorable: [] });
  const probe = async route => {
    const response = await route.fetch();
    const body = (await response.text())
      .replace('const deskNoteG =', 'const deskNoteG = window.sheets =')
      .replace('const sinkG =', `window.floorProbe = () => ({
        ThoughtBubble, sinkG, runtimes, startRunLeg, updateCoffeeRuns, releaseRun, cups: () => cleanCups
      }); const sinkG =`)
      .replace('drawTaskBoard([]);', 'drawTaskBoard([]); window.drawCards = drawTaskBoard; window.board = boardG;')
      .replace('inspectLiveBoard(host, kind, readTaskLedger()', 'inspectLiveBoard(host, kind, window.testLedger ?? readTaskLedger()')
      .replace('appRef.current = app;', 'window.floorApp = appRef.current = app;')
      .replace('app.ticker.add(onTick);', 'app.ticker.add(onTick); window.clockTime = () => typeof crew === "undefined" ? elapsed * 1000 : crew.t;');
    await route.fulfill({ response, body });
  };
  await context.route(/\/(Station|Office)Floor-.*\.js$/, probe);
  if (process.env.FLOOR_DENSITY) {
    for (const dpr of [1, 1.25, 1.5, 2, 3]) {
      for (const officeTheme of ['office', 'starhike', 'brooklyn99']) {
        const min = officeTheme === 'starhike' ? 1 : 2;
        const page = await browser.newPage({ deviceScaleFactor: dpr, viewport: { width: 1680, height: 1000 } });
        await page.route(/\/(Station|Office)Floor-.*\.js$/, probe);
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        await page.goto(new URL('?floorDemo=1&demoFloor='+officeTheme, base).href);
        await page.waitForFunction(() => window.clockTime && document.querySelector('[data-home-tag][data-place]'));
        for (const [width, height] of [[1680,1000],[640,780],[780,640]]) {
          await page.setViewportSize({width,height});
          await page.waitForTimeout(300);
          const size = await page.evaluate(() => {
            const { canvas, renderer } = floorApp;
            const rect = canvas.getBoundingClientRect();
            canvas.dispatchEvent(new WheelEvent('wheel', {deltaY:-30, bubbles:true, clientX:rect.x+100, clientY:rect.y+100}));
            return [rect.width, rect.height, canvas.width, canvas.height, renderer.resolution];
          });
          const [w,h,x,y,r] = size;
          console.log(officeTheme, dpr, width, ...size);
          assert.ok(w && h && Math.abs(w*r-x)<3 && Math.abs(h*r-y)<3);
          const expected = Math.max(dpr, min);
          assert.equal(r, dpr === 3 && width === 1680 ? 2 : expected);
          if (process.env.FLOOR_SHOTS && (dpr === 1 || dpr === 3)) {
            await page.screenshot({path: process.env.FLOOR_SHOTS+'/'+officeTheme+'-'+dpr+'-'+width+'.png',scale:'css'});
          }
        }
        if (!safari && dpr === 1) {
          const cdp = await page.context().newCDPSession(page);
          // Exercise a density-only switch. Neither CSS dimension changes.
          for (const scale of [3, 1]) {
            await cdp.send('Emulation.setDeviceMetricsOverride', { width:780, height:640, deviceScaleFactor:scale, mobile:false });
            await page.waitForFunction(r => floorApp.renderer.resolution === r, Math.max(scale, min), {timeout:3000});
          }
        }
        assert.deepEqual(errors, []);
        await page.close();
      }
    }
  } else for (const officeTheme of ['office', 'starhike']) {
    await api('PATCH', 'config', { officeTheme });
    const page = await context.newPage();
    const errors = [];
    page.on('console', m => { if (['error','warning'].includes(m.type())) console.log(m.text().slice(0,300)); });
    page.on('pageerror', e => {console.log(e.stack?.slice(0,450)); errors.push(e.message);});
    const cdp = !safari && await context.newCDPSession(page);
    if (cdp) await cdp.send('Performance.enable');
    const metric = async () => {
      if (!cdp) return {};
      const {metrics} = await cdp.send('Performance.getMetrics');
      return Object.fromEntries(metrics.map(m => [m.name, m.value]));
    };
    const start = Date.now();
    await page.goto(base.href);
    await page.waitForFunction(n => window.clockTime && document.querySelectorAll('[data-home-tag][data-place]').length === n, agents.length);
    const ready = Date.now() - start;
    await page.waitForTimeout(8000);
    await page.evaluate(() => {
      window.framesSeen = [];
      floorApp.ticker.add(t => framesSeen.push(t.elapsedMS));
    });
    const before = await metric();
    await page.waitForTimeout(4000);
    const after = await metric();
    const {cap, fps} = await page.evaluate(() => ({
      cap: floorApp.ticker.maxFPS,
      fps: 1000 * framesSeen.length / framesSeen.reduce((a,b) => a+b,0),
    }));
    if (agents.length === 1) assert.equal(cap, 15);
    const wake = await page.evaluate(() => {
      floorApp.canvas.dispatchEvent(new WheelEvent('wheel', {deltaY:-30, bubbles:true}));
      return floorApp.ticker.maxFPS;
    });
    assert.ok(wake >= 30);
    const hidden = value => page.evaluate(value => {
      Object.defineProperty(document, 'hidden', {value, configurable:true});
      document.dispatchEvent(new Event('visibilitychange'));
    }, value);
    await hidden(true);
    await page.waitForFunction(() => !floorApp.ticker.started);
    const frozen = await page.evaluate(() => clockTime());
    await page.waitForTimeout(350);
    assert.equal(await page.evaluate(() => clockTime()), frozen);
    await hidden(false);
    await page.waitForFunction(() => floorApp.ticker.started);
    const report = await page.evaluate(() => {
      const { renderer, ticker, canvas } = floorApp;
      ticker.stop();
      ticker.maxFPS = 0;
      let now = ticker.lastTime;
      const initial = clockTime();
      for (let i=0; i<20; i++) ticker.update(now += 100);
      ticker.update(now + 3600000);
      return { clockMs: clockTime()-initial, backend: renderer.gl ? 'webgl' : 'canvas',
        pixels: canvas.width * canvas.height, resolution: renderer.resolution };
    });
    console.log(JSON.stringify({officeTheme, ready, fps, cap, wake, ...report, taskMs: Math.round(1000*(after.TaskDuration-before.TaskDuration)),
      listeners: after.JSEventListeners, heap: after.JSHeapUsedSize}));
    if (officeTheme === 'office') {
      const result = await page.evaluate(() => {
        const doing = {id:'A', title:'İstanbul · مرحبا', status:'doing', assignee:'god'};
        drawCards([doing]);
        const sheet = sheets.get('god');
        const revision = sheet._didViewChangeTick;
        for (let i=0; i<50; i++) drawCards([doing]);
        const reused = sheets.get('god') === sheet && sheet._didViewChangeTick === revision;
        floorApp.shownCards = [doing];
        window.testLedger = [{...doing, status:'done', completedAt:100}];
        board.emit('pointertap', {stopPropagation(){}, getLocalPosition: () => ({x:72})});
        const label = document.querySelector('[data-demo-board="done"] li')?.textContent;
        drawCards(testLedger);
        return {reused, label, released: sheet.destroyed && !sheets.size};
      });
      assert.deepEqual(result, {reused:true, label:'A · İstanbul · مرحبا', released:true});
      const checks = await page.evaluate(() => {
        const {ThoughtBubble, sinkG, runtimes, startRunLeg, updateCoffeeRuns, releaseRun, cups} = floorProbe();
        const bubble = new ThoughtBubble();
        bubble.setBounds(544, 352);
        for (const zoom of [0.65, 1, 2]) for (const text of ['Thinking', 'Tool result', '...']) {
          bubble.setZoom(zoom);
          bubble.show(text + ' 👩🏽‍💻', null);
          bubble.setPosition(296, 229, true);
          const {x, y, w, h} = bubble.getLayout(296, 229, true);
          if (bubble.label.text !== text || (x + w > 287 && y + h > 183)) return 'monitor covered or emoji visible';
          if (text === 'Thinking' && zoom >= 1 && y + h < 198) return 'short thought too far from head';
        }
        const idle = sinkG.context.instructions.length;
        const rt = {character: {
          thoughtBubble: bubble, faceDirection() {}, getDeskTile() {}, hasCupOnDesk: () => false,
          walkToAndThen(_, arrive) { this.arrive = arrive; }, setCupOnDesk() {},
          setCarryingCup(v) { this.held = v; }, isCarryingCup() { return this.held; }
        }};
        runtimes.set('probe', rt);
        const before = cups();
        for (const cancel of [true, false]) {
          startRunLeg(rt, 'toTray');
          rt.character.arrive();
          startRunLeg(rt, 'toSink');
          rt.character.arrive();
          const wash = bubble.getLayout(456, 336, false);
          if (wash.x + wash.w > 447) return 'caption hides sink';
          updateCoffeeRuns(.2);
          if (rt.character.held || cups() !== before - 1 || sinkG.context.instructions.length <= idle) return 'rinse';
          if (!cancel) {
            updateCoffeeRuns(2.3);
            if (!rt.character.held || rt.run.phase !== 'toTrayBack') return 'pickup';
            rt.character.arrive();
          }
          releaseRun(rt);
          releaseRun(rt);
          if (cups() !== before || rt.character.held || sinkG.context.instructions.length !== idle) return 'cleanup';
        }
        runtimes.delete('probe');
        bubble.destroy();
        return 'ok';
      });
      assert.equal(checks, 'ok');
    }
    if (officeTheme === 'starhike' && report.backend === 'webgl' && agents.length > 1) {
      if (cdp) await cdp.send('HeapProfiler.collectGarbage');
      const heap = async () => cdp && (await cdp.send('Runtime.getHeapUsage')).usedSize;
      const startHeap = await heap();
      const paint = await page.evaluate(() => {
        const app = floorApp;
        const t = performance.now();
        for (let i = 0; i < 40; i++) app.render();
        return {ms: performance.now()-t, cached: !!app.__tesScene};
      });
      console.log({paint, heapDelta: await heap() - startHeap});
      assert.ok(paint.cached);
      const diffs = await page.evaluate(() => {
        const app = floorApp, gl = app.renderer.gl;
        const {damage, people, world} = app.__tesScene;
        const {width, height} = app.canvas;
        const pixels = new Uint8Array(width*height*4), reference = pixels.slice();
        const draw = buf => {
          app.render();
          gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, buf);
        };
        const [a,b] = people;
        const parent = a.parent;
        damage.invalidate();
        draw(reference);
        return [
          () => a.x += 7, () => a.position.copyFrom(b.position),
          () => a.alpha = 0.5, () => a.tint = 0xff7777,
          () => a.visible = false, () => a.visible = true,
          () => parent.x += 9, () => world.y += 12,
          () => parent.removeChild(a), () => parent.addChild(a),
        ].map(mutate => {
          mutate();
          draw(pixels);
          damage.invalidate();
          draw(reference);
          let count = 0;
          for (let i=0; i<pixels.length; i++) if (pixels[i] !== reference[i]) count++;
          return count;
        });
      });
      assert.deepEqual(diffs, Array(diffs.length).fill(0));
      const lost = await page.evaluate(() => {
        const ext = floorApp.renderer.gl.getExtension('WEBGL_lose_context');
        window.oldApp = floorApp;
        ext?.loseContext();
        return !!ext;
      });
      if (lost) await page.waitForFunction(() => oldApp !== floorApp && floorApp?.ticker?.started && !!floorApp.__tesScene);
    }
    assert.ok(Math.abs(report.clockMs - 2000) < 20, officeTheme + " clock drift");
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
