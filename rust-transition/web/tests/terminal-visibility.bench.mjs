import assert from 'node:assert/strict';
import { setTimeout as delay } from 'node:timers/promises';
import { chromium, webkit } from 'playwright';

const base = new URL(process.env.OFFICE_SMOKE_URL);
const workspace = process.env.OFFICE_SMOKE_WORKSPACE;
const engine = process.env.OFFICE_SMOKE_ENGINE || 'chromium';
const baseline = process.env.OFFICE_PTY_BASELINE === '1';
assert.ok(workspace && ['127.0.0.1', 'localhost'].includes(base.hostname));
assert.ok(['chromium', 'webkit'].includes(engine));
const id = 'pty-god';
const agentName = 'Terminal activity fixture';
const browser = await (engine === 'webkit' ? webkit : chromium).launch({
  executablePath: process.env.OFFICE_SMOKE_CHROMIUM || undefined,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function api(method, path, data) {
  const response = await page.request.fetch(new URL(`/api/v1/${path}`, base).href, { method, data });
  assert.ok(response.ok(), `${method} ${path} returned ${response.status()}`);
  return response.json();
}

const program = `
  const input = require('node:readline').createInterface({ input: process.stdin });
  console.log('TERMINAL-READY');
  input.on('line', command => {
    if (command === 'provider') return process.stdout.write('\\x1b[?1049h\\x1b[999;1HJump to latest ↓');
    if (command === 'normal') return process.stdout.write('\\x1b[?1049l');
    if (command.startsWith('sample-')) {
      let line = 0;
      const timer = setInterval(() => {
        for (let i = 0; i < 10; i++) console.log(command.toUpperCase() + '-' + (++line));
        if (line === 1000) clearInterval(timer);
      }, 10);
      return;
    }
    const screen = {
      working: '● Read private-fixture.txt\\r\\nesc to interrupt',
      waiting: 'Do you want to proceed?',
      quiet: 'Ready at the prompt.',
    }[command];
    if (screen) console.log('\\x1b[2J\\x1b[H' + screen);
  });
`;

let phase = 'startup';
const output = new Map();
const sockets = [];
const activityEvents = [];
let activityContainingTerminalText = false;
page.on('websocket', socket => {
  const url = new URL(socket.url());
  if (url.pathname === '/ws/events') {
    socket.on('framereceived', ({ payload }) => {
      const message = JSON.parse(String(payload));
      if (message.channel !== 'pty:activity' || message.payload?.ptyId !== id) return;
      activityEvents.push(message.payload.activity.kind);
      activityContainingTerminalText ||= String(payload).includes('private-fixture.txt');
    });
  }
  if (url.pathname !== `/ws/pty/${id}`) return;
  const socketState = { url, closed: false };
  sockets.push(socketState);
  socket.on('close', () => { socketState.closed = true; });
  socket.on('framereceived', ({ payload }) => {
    const message = JSON.parse(String(payload));
    if (message.kind !== 'data') return;
    output.set(phase, (output.get(phase) ?? '') + message.data);
  });
});

function countLines(stage, label) {
  return Array.from((output.get(stage) ?? '').matchAll(new RegExp(`SAMPLE-${label}-(\\d+)\\r?\\n`, 'g')),
    match => Number(match[1]));
}

async function waitFor(predicate, label, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    if (predicate()) return;
    await delay(25);
  }
  assert.fail(`Timed out waiting for ${label}`);
}

async function write(text) {
  const result = await api('POST', 'pty/write', { id, data: `${text}\r` });
  assert.equal(result.ok, true, result.error);
}

try {
  // Fresh servers can still hold the maintenance lock just after startup.
  const configUrl = new URL('/api/v1/config', base);
  for (let attempt = 0; ; attempt++) {
    const configured = await page.request.patch(configUrl.href, {
      data: { onboardingComplete: true, harnessHome: workspace },
    });
    if (configured.ok()) break;
    assert.ok(configured.status() === 409 && attempt < 8, `Configure fixture returned ${configured.status()}`);
    await delay(250);
  }
  await api('PUT', 'roster', {
    agents: [{ id: 'god', name: agentName, ptyId: id, cwd: workspace, provider: 'opencode', isGod: true, status: 'idle' }],
    archived: [], restorable: [],
  });
  const spawned = await api('POST', 'pty/spawn', {
    id, cwd: workspace, provider: 'opencode', command: process.execPath, args: ['-e', program],
    hive: { id: 'god', name: agentName, cwd: workspace, provider: 'opencode', isGod: true },
  });
  assert.equal(spawned.ok, true, spawned.error);
  await page.addInitScript(() => localStorage.setItem('cth.language', 'en'));
  await page.goto(base.href, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-home-floor="drawn"]').waitFor();
  if (baseline) await waitFor(() => sockets.length > 0, 'the baseline background socket');
  else assert.equal(sockets.length, 0, 'Home opens without a terminal-output socket');
  phase = 'home';
  await write('sample-home');
  if (baseline) await waitFor(() => countLines('home', 'HOME').length === 1000, '1,000 baseline lines');
  else {
    await delay(1300);
    assert.equal(sockets.length, 0);
  }

  const agent = page.locator('nav [data-agent-name]').filter({ hasText: agentName }).first();
  const expectStatus = (status, station) => page.waitForFunction(async expected => {
    const resource = performance.getEntriesByType('resource').find(entry => entry.name.endsWith('/ui-CyUfM8WT.js'));
    const { eb: store } = await import(resource.name);
    const agent = store.getState().agents.find(row => row.id === 'god');
    return agent?.status === expected.status && agent.currentStation === expected.station;
  }, { status, station });
  if (!baseline) {
    await write('working');
    await expectStatus('working', 'shelf');
    await waitFor(() => activityEvents.includes('working'), 'a working event');
    assert.equal(await page.locator('[data-home-floor="drawn"]').isVisible(), true);
    await write('waiting');
    await expectStatus('blocked', 'mailbox');
    await waitFor(() => activityEvents.includes('waiting'), 'a waiting event');
    const cleared = activityEvents.length;
    await write('quiet');
    await expectStatus('idle', 'desk');
    await waitFor(() => activityEvents.slice(cleared).includes('quiet'), 'a cleared activity event');
    assert.equal(activityContainingTerminalText, false);
  }

  phase = 'firstOpen';
  await agent.click();
  await page.locator('[data-god-tab="terminal"]').click();
  await page.locator('.xterm-screen').first().waitFor();
  if (!baseline) await waitFor(() => countLines('firstOpen', 'HOME').length === 1000, 'the first-open replay');
  phase = 'open';
  await write('sample-open');
  await waitFor(() => countLines('open', 'OPEN').length === 1000, '1,000 live lines');
  assert.deepEqual(countLines('open', 'OPEN'), Array.from({ length: 1000 }, (_, n) => n + 1));

  if (!baseline) {
    const screen = page.locator('.xterm-screen').first();
    await page.waitForFunction(() => {
      const el = document.querySelector('.xterm-viewport');
      return el?.scrollHeight > 15000 && el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
    });
    await screen.hover();
    await page.mouse.wheel(0, -900);
    await page.locator('[data-terminal-history]').first().waitFor({timeout:8000});
    await write('sample-scroll');
    await waitFor(() => countLines('open', 'SCROLL').length === 1000, 'output while reading');
    await page.setViewportSize({width:1200,height:800});
    await page.locator('[data-terminal-history="unread"]').first().waitFor({timeout:8000});
  }
  phase = 'closedAgain';
  await page.locator('nav [data-screen="home"]').click();
  await page.locator('[data-office-pane="home"]:not([data-office-preparing])').waitFor();
  if (!baseline) await waitFor(() => sockets.every(socket => socket.closed), 'the dedicated output socket to close');
  await write('sample-gap');
  if (baseline) await waitFor(() => countLines('closedAgain', 'GAP').length === 1000, '1,000 baseline gap lines');
  else await delay(1300);
  phase = 'reopened';
  await agent.click();
  await page.locator('[data-god-tab="terminal"]').click();
  await page.locator('.xterm-screen').first().waitFor();
  if (!baseline) {
    await waitFor(() => countLines('reopened', 'GAP').length === 1000, 'the reopened gap replay');
    assert.ok(sockets.at(-1).url.searchParams.has('offset'), 'Reopen resumes at the saved cursor');
    assert.deepEqual(countLines('reopened', 'GAP'), Array.from({ length: 1000 }, (_, n) => n + 1));
    assert.equal(countLines('reopened', 'OPEN').length, 0);
    assert.equal(countLines('reopened', 'HOME').length, 0);
    assert.equal(countLines('closedAgain', 'GAP').length, 0);

    const jump = page.locator('[data-terminal-history="unread"]').first();
    await jump.click({ timeout: 8000 });
    await jump.waitFor({state:'hidden',timeout:8000});
    await write('provider');
    await waitFor(() => output.get('reopened')?.includes('Jump to latest ↓'), 'provider navigation');
    const session = page.locator('[data-session-bar]').first();
    await session.waitFor();
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.doesNotMatch(await session.innerText(), /Jump to latest/i);
    await write('normal');
    await page.setViewportSize({width:1440,height:900});
    const completedId = 'pty-terminal-visibility-completed';
    const completed = await api('POST', 'pty/spawn', {
      id: completedId, cwd: workspace, provider: 'opencode', command: process.execPath,
      args: ['-e', 'console.log("TERMINAL-FINAL-OUTPUT")'],
    });
    assert.equal(completed.ok, true, completed.error);
    const completedWaitUntil = Date.now() + 7000;
    while ((await api('GET', 'pty/list')).some(row => row.id === completedId)) {
      assert.ok(Date.now() < completedWaitUntil, 'The fixture process exited before opening its terminal');
      await delay(25);
    }
    const finishedReplay = await page.evaluate(async ptyId => {
      const cursor = {};
      let output = '';
      let exits = 0;
      let signalExit;
      const exited = new Promise(resolve => { signalExit = resolve; });
      const watch = () => [
        window.cth.onPtyData(ptyId, chunk => { output += chunk; }, cursor),
        window.cth.onPtyExit(ptyId, () => { exits++; signalExit(); }),
      ];
      let subscriptions = watch();
      await Promise.race([exited, new Promise(resolve => setTimeout(resolve, 3000))]);
      subscriptions.forEach(stop => stop());
      subscriptions = watch();
      await new Promise(resolve => setTimeout(resolve, 300));
      subscriptions.forEach(stop => stop());
      return { output, exits };
    }, completedId);
    assert.equal(finishedReplay.output.match(/TERMINAL-FINAL-OUTPUT/g)?.length, 1);
    assert.equal(finishedReplay.exits, 1);
  }
  console.log(JSON.stringify({
    engine, baseline, activityEvents, dedicatedSockets: sockets.length,
    payloadBytes: Object.fromEntries([...output].map(([stage, text]) => [stage, Buffer.byteLength(text)])),
    homeLines: countLines('home', 'HOME').length,
    closedAgainLines: countLines('closedAgain', 'GAP').length,
  }, null, 2));
} finally {
  await browser.close();
}
