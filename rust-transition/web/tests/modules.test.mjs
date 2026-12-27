import test from 'node:test';
import assert from 'node:assert/strict';
import { createStartupSnapshots, loadOfficeStartup } from '../src/startup-snapshot.js';
import { floorActivityLabel, groupAgentsByProject, onboardingTransition, sidebarProjectLabel } from '../src/office-agent-policy.js';

test('floor activity follows status changes while the activity text catches up', () => {
  const label = (status, action) => floorActivityLabel(status, action, (text) => text, (value) => `status:${value}`);
  assert.equal(label('idle', 'idle'), 'idle');
  assert.equal(label('working', ' idle '), 'status:working');
  assert.equal(label('working', ''), 'status:working');
  assert.equal(label('working', 'using a tool'), 'using a tool');
  assert.equal(label('idle', 'working'), 'status:idle');
  assert.equal(label('idle', 'idle'), 'idle');
});

import {
  applyProviderCapabilities,
  defaultProvider,
  getProviderCapabilities,
  resetProviderCapabilitiesForTests,
  resolveProvider,
  supportsForceCompact,
  supportsMidTurnInput,
} from '../src/provider-capabilities.js';
import { createProviderRegistry, submitEncodingFor } from '../src/provider-registry.js';

import {
  createModelCatalogStore,
  createProviderCommandHelpers,
  decodeProviderModel,
  encodeProviderModel,
  isNewer,
  sizeClearReady,
} from '../src/provider-commands.js';
import {
  answeredBy,
  cloneableIdsOf,
  isAnswerBy,
  normalizeAnswer,
  normalizeResponseStyle,
  renderResponseStyle,
  resolveReceiver,
  resolveWebhookReceiver,
} from '../src/receiver-routing.js';
import {
  OpenQuestionTracker,
  canSendNowMidTurn,
  checkPrecondition,
  deliverWithAcknowledgement,
  forceCompactDue,
  initialGodPrompt,
  questionEffect,
  quiesceIdleLimitMs,
  stationForTool,
  statusAfterDelivery,
  stuckHeadAction,
  submitGodBootSeed,
} from '../src/hive-policy.js';
import {
  HIRE_PROVIDERS,
  agentInstallPrompt,
  catalogCounts,
  catalogMatches,
  catalogSections,
  isHireProvider,
  riskOf,
} from '../src/capability-catalog.js';
import { createWsClient, normalizeEventChannel, reconnectDelay } from '../src/ws-client.js';
import {
  canAutomateTerminal,
  cliMissingAction,
  isTerminalReport,
  createPtyResizeCoalescer,
  createHistoryWheelAccumulator,
  createTerminalMouseLinkGate,
  createTerminalRecoveryState,
  isDarkBackground,
  isStaleTerminalPicker,
  opensInteractiveTerminalUi,
  osc52Text,
  oscColorBody,
  parseHexColor,
  requestInitialPtyRedraw,
  sanitizeTerminalSelection,
  shouldFollowTerminalOutput,
  terminalAutomationBlock,
  terminalKeySequence,
  terminalPathOffice,
} from '../src/terminal-policy.js';
import { createStandingContextHelpers } from '../src/standing-context.js';
import {
  barTokens,
  canDeliverToAgent,
  compactAwaited,
  createContextTriggerDecider,
  fillRule,
  passesContextPressure,
  pctToTokens,
} from '../src/context-trigger.js';
import {
  TASK_STATUSES,
  createOfficeQueueSender,
  firstLine,
  officeQueueRows,
  placedKey,
  placedTasks,
} from '../src/task-board.js';
import { scrubPersistedQueues, scrubWakeSpamQueues } from '../src/queue-guard.js';
import { createNewWebhook, createSettingsIntegrationsClient, localSecret } from '../src/settings-integrations.js';
import {
  PRO_SCREENS,
  findTeammate,
  isProScreen,
  knownTeammate,
  officeAgentsOf,
  officeAgentsScreen,
  officeProjectsScreen,
  officeTempsScreen,
  projectOf,
  projectScreen,
  rememberTeammates,
  requestTeammateTab,
  takeTeammateTab,
  teamListRows,
} from '../src/pro-screens.js';
import {
  ADVANCE_EDGES,
  ADVANCE_PIPELINE_GRID,
  buildAdvanceGraphLayout,
  chipToneForLevel,
  filterAdvanceItems,
  hitTestAdvanceNode,
  hopNodeForStage,
  installedProviderLabels,
  mcpEffectiveEnabled,
  normalizeSkillEntry,
  snapshotFingerprint,
} from '../src/advance-flow.js';

test('startup accepts an empty office only after a complete server snapshot', async () => {
  const empty = { info: {}, config: {}, roster: null };
  const responses = [{ ok: false }, empty];
  assert.equal(await loadOfficeStartup(async () => responses.shift()), empty);
  assert.equal(await loadOfficeStartup(async () => ({ info: {}, config: {} })), null);
  assert.equal(await loadOfficeStartup(async () => { throw new Error('offline'); }), null);
  const roster = { agents: [{ id: 'god' }, { id: 'second' }] };
  let release;
  const held = new Promise(resolve => { release = resolve; });
  let time = 0;
  const seed = loadOfficeStartup(() => held);
  const snapshots = createStartupSnapshots(seed, () => assert.fail('duplicate startup read'), () => time);
  assert.equal(snapshots.peek('roster'), undefined);
  time = 4000;
  release({ ...empty, roster });
  assert.equal(await snapshots.ready, true);
  assert.deepEqual(snapshots.peek('roster'), roster);
  assert.equal(await snapshots.get('roster'), roster);
  const stale = createStartupSnapshots(Promise.resolve({ ...empty, roster }), () => assert.fail());
  stale.invalidate('roster');
  assert.equal(await stale.ready, false);
  assert.equal(stale.peek('roster'), undefined);
  const offline = createStartupSnapshots(Promise.resolve(null), () => assert.fail());
  assert.equal(await offline.ready, false);
});

test('startup shares snapshots, coalesces refreshes, and retries reads invalidated by a change', async () => {
  let time = 0;
  const requests = [];
  const snapshots = createStartupSnapshots({ config: { name: 'initial' }, roster: null }, (key) => new Promise((resolve) => {
    requests.push({ key, resolve });
  }), () => time);

  assert.equal((await snapshots.get('config')).name, 'initial');
  assert.equal(await snapshots.get('roster'), null);
  assert.equal(requests.length, 0);
  time = 3500;
  const stale = snapshots.get('config');
  assert.equal(snapshots.get('config'), stale);
  snapshots.invalidate('config');
  const current = snapshots.get('config');
  requests[0].resolve({ name: 'stale' });
  requests[1].resolve({ name: 'current' });
  assert.equal((await current).name, 'current');
  assert.equal((await stale).name, 'current');
  assert.equal(snapshots.peek('config').name, 'current');
  assert.deepEqual(requests.map(({ key }) => key), ['config', 'config']);
});

test('provider-capabilities drives mid-turn and force-compact from backend list', () => {
  resetProviderCapabilitiesForTests();
  applyProviderCapabilities([
    { id: 'opencode', supportsMidTurnInput: false, supportsForceCompact: true },
    { id: 'codex', supportsMidTurnInput: false, supportsForceCompact: false },
    { id: 'antigravity', supportsMidTurnInput: false, supportsForceCompact: false },
  ]);

  assert.equal(getProviderCapabilities('opencode')?.supportsForceCompact, true);
  assert.equal(supportsForceCompact('opencode'), true);
  assert.equal(supportsMidTurnInput('opencode'), false);
  assert.equal(supportsForceCompact('codex'), false);
  assert.equal(canSendNowMidTurn('working', 'opencode', false), false);
  assert.equal(
    forceCompactDue({
      force: true,
      head: { ts: 1000, compactUsed: 70 },
      pressed: false,
      isCompact: true,
      questionOpen: false,
      provider: 'opencode',
      status: 'working',
      now: 62_000,
    }),
    true,
  );
  assert.equal(
    forceCompactDue({
      force: true,
      head: { ts: 1000, compactUsed: 70 },
      pressed: false,
      isCompact: true,
      questionOpen: false,
      provider: 'codex',
      status: 'working',
      now: 62_000,
    }),
    false,
  );
  resetProviderCapabilitiesForTests();
});

test('provider-commands does not silently fall back to claude models', () => {
  const store = createModelCatalogStore({
    version: 1,
    providers: {
      claude: [{ id: 'claude-sonnet-4-5', label: 'Sonnet 4.5' }],
      opencode: [{ id: 'opencode/beam-free', label: 'Beam Free' }],
    },
  });
  assert.equal(store.modelsForProvider('antigravity').length, 0);
  assert.deepEqual(store.modelsForProvider('opencode'), [
    { id: 'opencode/beam-free', label: 'Beam Free' },
  ]);
  assert.equal(isNewer('0.5.11', '0.5.10'), true);
  assert.equal(isNewer('0.5.10', '0.5.10'), false);

  const presets = [
    { id: 'opencode', defaultCommand: 'opencode', supportsModel: true, modelFlag: '-m', autoFlag: '--auto' },
    { id: 'codex', defaultCommand: 'codex', supportsModel: true, modelFlag: '--model', autoFlag: '--dangerously-bypass-hook-trust' },
  ];
  const helpers = createProviderCommandHelpers({
    providerPreset: (id) => presets.find((p) => p.id === id) || presets[0],
    configuredCommandServes: (p, cmd) => String(cmd || '').startsWith(p),
    inferAgentProvider: (cmd) => (String(cmd || '').includes('codex') ? 'codex' : 'opencode'),
    tokenizeCommand: (line) => line.trim().split(/\s+/).filter(Boolean),
  });
  const encoded = encodeProviderModel('opencode', 'opencode/beam-free');
  assert.deepEqual(decodeProviderModel(encoded, presets), {
    provider: 'opencode',
    model: 'opencode/beam-free',
  });
  assert.equal(decodeProviderModel('unknown:foo', presets), null);
  assert.equal(
    helpers.buildSpawnCommand({ defaultCommand: 'opencode', autoMode: true }, 'opencode/beam-free', 'opencode'),
    'opencode -m opencode/beam-free --auto',
  );
  assert.equal(helpers.modelInCommand('codex --model gpt-5', 'codex'), 'gpt-5');
  assert.equal(helpers.commandWithModel('opencode -m old', 'new-model', 'opencode'), 'opencode -m new-model');
  assert.equal(sizeClearReady({ provider: 'codex', asked: false, idle: true, queued: 0 }), true);
});

test('the shared provider catalog keeps every qualified model ID in server order', () => {
  const store = createModelCatalogStore({
    version: 1,
    providers: {
      opencode: [{ id: 'old/free', label: 'Old' }],
      antigravity: [{ id: 'gemini-pro', label: 'Gemini Pro' }],
    },
  });
  const live = [
    { label: 'CLI default' },
    { id: 'opencode/big-pickle', label: 'Big Pickle' },
    ...Array.from({ length: 150 }, (_, n) => ({ id: `connected/model-${n}`, label: `Model ${n}` })),
  ];
  assert.equal(store.liveModels('opencode'), null);
  store.applyRemote({ providers: { opencode: live } });
  assert.equal(store.liveModels('opencode'), live, 'Subscribers receive the stable discovered snapshot');
  assert.equal(store.liveModels('antigravity'), null);
  assert.deepEqual(store.modelsForProvider('opencode'), live);
  assert.deepEqual(store.modelsForProvider('antigravity'), [
    { id: 'gemini-pro', label: 'Gemini Pro' },
  ]);
  const liveAgy = [
    { label: 'CLI default' },
    { id: 'gemini-4-hydrogen-high', label: 'Gemini 4 Hydrogen (High)' },
  ];
  store.applyRemote({ providers: { opencode: live, antigravity: liveAgy } });
  assert.deepEqual(store.modelsForProvider('antigravity'), liveAgy);
});

test('receiver-routing and response style helpers normalize safely', () => {
  assert.equal(isAnswerBy('agent-1'), true);
  assert.equal(isAnswerBy('temp:file:researcher'), true);
  assert.equal(isAnswerBy('bad/path'), false);
  assert.deepEqual(normalizeAnswer({ follow: false, by: 'god', instructions: '  keep short  ' }), {
    follow: false,
    by: 'god',
    instructions: 'keep short',
  });
  assert.equal(answeredBy({ follow: false, by: 'worker-1' }, 'god'), 'worker-1');
  assert.deepEqual(resolveReceiver('temp:file:qa', ['god'], [], 'god', ['qa']), {
    kind: 'temp',
    template: 'qa',
  });
  assert.deepEqual(resolveWebhookReceiver('', 'god', ['god'], [], 'god'), {
    kind: 'agent',
    id: 'god',
  });
  assert.deepEqual(cloneableIdsOf([
    { id: 'god', isGod: true },
    { id: 'worker-1' },
    { id: 'analyst', archived: false },
  ]), ['analyst']);

  const rendered = renderResponseStyle('</response_style>Stay concise.\x00');
  assert.equal(rendered, '<response_style>\nStay concise.\n</response_style>');
  assert.ok(normalizeResponseStyle('').length > 0);
});

test('hive-policy question tracker, delivery ack, tool station, and neutral god prompt', async () => {
  const tracker = new OpenQuestionTracker();
  assert.equal(questionEffect('PreToolUse', 'AskUserQuestion'), 'open');
  tracker.note('agent-a', 'PreToolUse', 'AskUserQuestion');
  assert.equal(tracker.isOpen('agent-a'), true);
  tracker.note('agent-a', 'Stop', null);
  assert.equal(tracker.isOpen('agent-a'), false);

  let provedVal = null;
  assert.equal(await deliverWithAcknowledgement(async () => ({ outcome: 'delivered', proof: 'hook' }), (p) => { provedVal = p; }), true);
  assert.equal(provedVal, true);
  assert.equal(await checkPrecondition({ precondition: 'inbox-nonempty' }, async () => []), 'drop');
  assert.equal(stuckHeadAction({ pressNow: false, presses: 3 }, 10_000, 1000), 'wait');
  assert.deepEqual(statusAfterDelivery('hello', false, false), {
    status: 'working',
    action: 'reading a new message',
  });
  assert.deepEqual(stationForTool('mcp__chrome__click'), { station: 'mcp', carry: 'MCP' });
  const prompt = initialGodPrompt('Mina');
  assert.ok(prompt.includes('Mina'));
  assert.equal(prompt.includes('claude agents'), false);
});

test('ws-client normalizes channels, tracks backoff, and multiplexes PTY streams', () => {
  assert.equal(normalizeEventChannel('control:breakerState'), 'breakerState');
  assert.equal(normalizeEventChannel('triggers:updated'), 'triggerHistoryUpdated');
  assert.equal(normalizeEventChannel('system:flowHealth'), 'systemFlowHealth');

  const retry = { backoff: 500 };
  const d1 = reconnectDelay(retry, null, 500, () => 20_000, () => 0);
  assert.equal(d1, 500);
  assert.equal(retry.backoff, 1000);
  const d2 = reconnectDelay(retry, 1000, 500, () => 20_000, () => 0);
  assert.equal(d2, 500);

  const sockets = [];
  class FakeWebSocket {
    constructor(url) {
      this.url = url;
      sockets.push(this);
    }
    close() {
      this.closed = true;
    }
  }
  const client = createWsClient({
    WebSocketImpl: FakeWebSocket,
    locationObj: { protocol: 'http:', host: '127.0.0.1:3120' },
    performanceImpl: { now: () => 1000 },
    setTimeoutImpl: () => 1,
    clearTimeoutImpl: () => {},
  });

  const gotData = [];
  const off = client.onPtyEvent('data', 'pty-worker', (d) => gotData.push(d));
  assert.equal(client.hasListeners('pty:data:pty-worker'), true);
  assert.equal(sockets.length, 1);
  assert.equal(sockets[0].url, 'ws://127.0.0.1:3120/ws/pty/pty-worker');

  sockets[0].onmessage({ data: JSON.stringify({ kind: 'data', streamId: 's1', offset: 5, data: 'hello' }) });
  assert.deepEqual(gotData, ['hello']);
  off();
  assert.equal(sockets[0].closed, true);
  const events = client.connectEventsWs();
  assert.equal(client.eventsConnected(), false);
  events.readyState = 1;
  assert.equal(client.eventsConnected(), true);
  events.readyState = 2;
  assert.equal(client.eventsConnected(), false);
  events.readyState = 1;
  client.close();
  assert.equal(client.eventsConnected(), false);
});

test('late PTY data and close after wake cannot rewind or reconnect the replacement', () => {
  const sockets = [], timers = [], output = [];
  const client = createWsClient({
    WebSocketImpl: class {
      constructor(url) { if (url.includes('/pty/')) sockets.push(this); }
      close() {}
    },
    locationObj: { protocol: 'http:', host: 'localhost' },
    setTimeoutImpl: fn => timers.push(fn),
    clearTimeoutImpl() {},
  });
  client.onPtyEvent('data', 'pty-god', chunk => output.push(chunk));
  const old = sockets[0];
  old.readyState = 2;
  client.wake();
  sockets[1].onmessage({ data: 'current' });
  old.onmessage({ data: 'stale' });
  old.onclose();
  timers.slice().forEach(fn => fn());
  assert.deepEqual(output, ['current']);
  assert.equal(sockets.length, 2);
  client.close();
});

test('terminal-policy handles link gate, recovery, automation blocking, rail strip, and key sequence', () => {
  const gate = createTerminalMouseLinkGate(() => {});
  gate.observe({ metaKey: true });
  assert.equal(gate.forward('\x1b[<0;10;20M'), false);
  assert.equal(gate.forward('abc'), true);

  const st = createTerminalRecoveryState();
  assert.equal(requestInitialPtyRedraw(st, () => true), true);
  assert.equal(requestInitialPtyRedraw(st, () => true), false);

  assert.equal(opensInteractiveTerminalUi('/model'), true);
  assert.equal(opensInteractiveTerminalUi('/model gpt-5'), false);
  assert.equal(shouldFollowTerminalOutput(9, 10), true);
  assert.equal(isStaleTerminalPicker({ pickerOpen: true, pickerOpenedAt: 0 }, 2_000_000), true);
  assert.equal(terminalAutomationBlock({ exited: false, pickerOpen: false, inputDirty: true, settleUntil: 0 }, 10), 'draft');
  assert.equal(canAutomateTerminal({ exited: false, pickerOpen: false, inputDirty: false, settleUntil: 0 }, 10), true);
  assert.equal(sanitizeTerminalSelection('▌ line one\n  ▍ line two'), 'line one\n  line two');
  assert.equal(terminalKeySequence({ type: 'keydown', key: 'Enter', shiftKey: true }), '\x1b\r');
  assert.equal(terminalKeySequence({ type: 'keydown', key: 'Enter', shiftKey: false }), null);
});

test('context-trigger computes token bars, readiness, and compact decisions cleanly', () => {
  const rule = fillRule({ minContextPct: 50, force: true }, {
    enabled: true,
    everyMs: 60_000,
    minContextPct: 60,
    minContextPctLargeWindow: 30,
    message: 'trim',
  });
  assert.equal(pctToTokens(50, 200_000), 100_000);
  assert.equal(barTokens({ contextLimit: 200_000 }, rule), 100_000);
  assert.equal(passesContextPressure({ contextLimit: 200_000, contextTokens: 120_000 }, rule), true);
  assert.equal(canDeliverToAgent('idle', 0, 12_000, false, false), true);
  assert.equal(compactAwaited(1000, 2000), true);

  const decide = createContextTriggerDecider({
    inferAgentProvider: () => 'opencode',
    clearCommandForProvider: () => '/new',
    compactionCommandForProvider: (_p, msg) => `/compact ${msg}`.trim(),
  });
  const actions = decide({
    action: 'compact',
    rule,
    agents: [{ id: 'a1', ptyId: 'pty-a1', status: 'idle', contextLimit: 200_000, contextTokens: 120_000 }],
    only: 'a1',
    quietMs: () => 5000,
    quiesceMs: 12_000,
    questionOpen: () => false,
    queued: () => [],
    lastCompactUsed: {},
  });
  assert.deepEqual(actions, [{ agentId: 'a1', command: '/compact trim', compactUsed: 120_000, front: true }]);
});

test('task-board projects placed tasks and office queue rows cleanly', () => {
  assert.deepEqual(TASK_STATUSES, ['todo', 'doing', 'blocked', 'done']);
  const tasks = placedTasks([{ id: 't1', title: 'local' }], [
    { officeId: 'off-1', tasks: [{ id: 't2', title: 'remote' }] },
  ]);
  assert.equal(tasks.length, 2);
  assert.equal(placedKey(tasks[0]), 't1');
  assert.equal(placedKey(tasks[1]), 'off-1/t2');
  assert.equal(firstLine('\n  Summary line  \nBody'), 'Summary line');

  const rows = officeQueueRows(
    [{ id: 'm1', owner: 'w1', direction: 'inbox', from: 'god', subject: 'Hello', created_at: '2026-12-02T00:00:00Z' }],
    'w1',
    { ids: ['m1', 'm1'] },
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0].text, 'Hello');

  const sender = createOfficeQueueSender({
    isPersonAddress: (f) => f === 'human',
    parseCrossOfficeAddress: (f) => (f.startsWith('laptop:') ? { kind: 'laptop', agentId: f.slice(7) } : null),
  });
  assert.equal(sender('human', [], () => null, 'You'), 'You');
  assert.equal(sender('laptop:a1', [], (id) => `Local-${id}`, 'You'), 'Local-a1');
});

test('queue-guard scrubs both compact/boot prompts and unread wake spam', () => {
  const store = new Map([
    [
      'cth.messageQueues',
      JSON.stringify({
        god: [
          { text: 'You have 2 unread hive message(s) in hive/agents/god/inbox/.done' },
          { text: 'You have new hive inbox message(s)\nmsg-1 (Build failed)' },
          { text: '[HIVE task] Build failed\nfull body' },
          { text: '/compact trim' },
          { text: 'You are the orchestrator of the hive' },
          { text: 'Real user follow-up' },
        ],
      }),
    ],
  ]);
  const storage = {
    get length() { return store.size; },
    key: (i) => Array.from(store.keys())[i] ?? null,
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, String(v)),
  };
  assert.equal(scrubWakeSpamQueues(storage), true);
  scrubPersistedQueues(storage);
  const remaining = JSON.parse(store.get('cth.messageQueues')).god.map((m) => m.text);
  assert.deepEqual(remaining, [
    'You have new hive inbox message(s)\nmsg-1 (Build failed)',
    'Real user follow-up',
  ]);
});

test('settings-integrations guards unread context triggers and creates webhooks cleanly', async () => {
  const secret = localSecret();
  assert.equal(secret.length, 64);
  const wh = createNewWebhook(secret, 1, 'queue', 'generic', () => 1000, () => 0.123456);
  assert.equal(wh.name, 'inbound 2');
  assert.equal(wh.guardrails, true);

  let failRead = true;
  const client = createSettingsIntegrationsClient({
    getBridge: () => ({
      getContextTrigger: async () => {
        if (failRead) throw new Error('offline');
        return { compact: { enabled: true }, clear: {}, switchClear: {} };
      },
      setContextTrigger: async () => true,
      generateWebhookSecret: async () => null,
    }),
    defaultContextTrigger: { compact: { enabled: false }, clear: { enabled: false }, switchClear: { enabled: false } },
    fillRule: (p, f) => ({ ...f, ...p }),
    sanitizeSwitchClear: (p, f) => ({ ...f, ...p }),
    defaultTriggerMode: 'queue',
    defaultWebhookSchema: 'generic',
    logger: { warn: () => {} },
  });

  await client.getContextTrigger();
  assert.equal(client.contextTriggerUnread(), true);
  assert.equal(await client.setContextTrigger({ compact: {} }), false);

  failRead = false;
  await client.getContextTrigger();
  assert.equal(client.contextTriggerUnread(), false);
  assert.equal(await client.setContextTrigger({ compact: {} }), true);
  assert.equal((await client.generateWebhookSecret()).length, 64);
});

test('pro-screens parses routes, office screen helpers, and teammate sidebar state', () => {
  const pScreen = projectScreen('cloud', 'proj-1');
  assert.deepEqual(projectOf(pScreen), { side: 'cloud', key: 'proj-1' });
  assert.equal(isProScreen(pScreen), false);
  assert.equal(isProScreen(projectScreen('here', 'proj-1')), true);
  assert.equal(isProScreen(officeTempsScreen('off1')), false);
  assert.equal(officeAgentsOf(officeAgentsScreen('off2')), 'off2');
  assert.equal(isProScreen(officeProjectsScreen('off3')), false);

  rememberTeammates([{ id: 'm1', name: 'Sam', presence: 'online', isSelf: false }]);
  assert.equal(knownTeammate('m1')?.name, 'Sam');
  assert.deepEqual(findTeammate('m1', { teammates: [], loading: true, error: false }, knownTeammate('m1')), {
    state: 'ready',
    mate: { id: 'm1', name: 'Sam', presence: 'online', isSelf: false },
  });
  const rows = teamListRows([{ id: 'team', label: 'Team' }, { id: 'billing', label: 'Billing', count: 2 }], [
    { id: 'm1', name: 'Sam', presence: 'online', isSelf: false },
  ], { m1: 3 });
  assert.equal(rows.length, 3);
  assert.equal(rows[1].unread, 3);

  requestTeammateTab('m1', 'activity');
  assert.equal(takeTeammateTab('m1'), 'activity');
  assert.equal(takeTeammateTab('m1'), null);
});

test('provider-registry and provider-capabilities resolve defaults without claude bias', () => {
  resetProviderCapabilitiesForTests();
  applyProviderCapabilities([
    { id: 'codex', detectedVersion: null },
    { id: 'opencode', detectedVersion: { major: 1, minor: 19, patch: 6 } },
  ]);
  assert.equal(defaultProvider(), 'opencode');
  assert.equal(resolveProvider(null, { godProvider: 'codex' }, null), 'opencode');
  assert.equal(resolveProvider(null, {}, null), 'opencode');

  const reg = createProviderRegistry({
    presets: [
      { id: 'claude', defaultCommand: 'claude', hiveAware: true },
      { id: 'opencode', defaultCommand: 'opencode', hiveAware: false, hookBridge: 'opencode-plugin' },
      { id: 'custom', defaultCommand: '', hiveAware: false },
    ],
    contextCommands: { opencode: { compact: '/compact', clear: '/new', compactTakesFocus: false } },
    noContextCommands: { compact: null, clear: null, compactTakesFocus: false },
    modelCatalog: {
      providers: {
        claude: [{ id: 'sonnet', label: 'Sonnet' }],
        opencode: [{ id: 'opencode/beam-free', label: 'Beam Free' }],
      },
    },
    getDefaultProvider: () => defaultProvider(),
  });

  assert.equal(reg.providerPreset('unknown-engine'), undefined);
  assert.equal(reg.inferAgentProvider('', undefined), 'opencode');
  assert.equal(reg.inferAgentProvider('/usr/local/bin/my-agent', undefined), undefined);
  assert.equal(reg.configuredCommandServes('claude', '/usr/local/bin/my-agent'), false);
  assert.equal(reg.bridgeOf(undefined), undefined);
  assert.equal(reg.bridgeOf('opencode')?.kind, 'hooks');
  assert.equal(reg.modelLabel('antigravity', 'gemini-3-flash'), 'gemini-3-flash');
  assert.equal(reg.modelLabel('opencode', 'opencode/beam-free'), 'Beam Free');
  assert.equal(reg.compactionCommandForProvider('opencode', 'ignore focus'), '/compact');
  assert.equal(reg.clearCommandForProvider('opencode'), '/new');
  assert.equal(submitEncodingFor('codex', 'hello\nworld').bracketed, true);
  resetProviderCapabilitiesForTests();
});

test('hive-policy quiesceIdleLimitMs and capability-catalog helpers', () => {
  resetProviderCapabilitiesForTests();
  assert.equal(quiesceIdleLimitMs('opencode', 12000), 60000);
  assert.equal(quiesceIdleLimitMs('claude', 12000), 60000);
  assert.equal(quiesceIdleLimitMs('codex', 12000), 12000);

  assert.equal(HIRE_PROVIDERS[0], 'opencode');
  assert.equal(isHireProvider('opencode'), true);
  assert.equal(isHireProvider('unknown'), false);

  const entry = {
    id: 'figma-mcp',
    name: 'Figma MCP',
    kind: 'mcp-server',
    source: 'registry',
    what: 'Design bridge',
    maker: 'Figma',
    purposes: ['design'],
    worksWith: ['opencode', 'claude'],
    tier: 'official',
    ships: 'config',
    can: {},
    canChecked: true,
    install: {
      door: 'command',
      steps: [{ argv: ['claude', 'mcp', 'add', '--transport', 'http', 'figma-mcp', 'https://mcp.figma.com/mcp'] }],
    },
  };
  const prompt = agentInstallPrompt(entry, 'opencode');
  assert.equal(prompt.includes('Figma MCP'), true);
  assert.equal(prompt.includes('figma-mcp'), true);
  assert.equal(prompt.includes('Canva MCP'), false);
  assert.equal(catalogMatches(entry, { filter: 'mcp', engine: 'opencode', q: 'figma' }), true);
  assert.equal(catalogMatches(entry, { filter: 'all', q: 'nonexistent' }), false);
  assert.equal(riskOf(entry), 'low');
  assert.equal(catalogCounts([entry]).all, 1);
  assert.equal(catalogSections([entry]).length, 1);
});

test('advance-flow layout, hit-testing, hop stage mapping, and PRO_SCREENS integration', () => {
  assert.equal(PRO_SCREENS.includes('advance'), true);
  assert.equal(isProScreen('advance'), true);
  assert.equal(ADVANCE_PIPELINE_GRID.length, 8);
  assert.equal(ADVANCE_EDGES.length, 7);
  assert.equal(chipToneForLevel('green'), 'ok');
  assert.equal(chipToneForLevel('yellow'), 'warn');
  assert.equal(chipToneForLevel('red'), 'bad');
  assert.equal(hopNodeForStage('preflight_dag'), 'queue_dag');
  assert.equal(hopNodeForStage('mcp_call'), 'mcp_broker');
  assert.equal(hopNodeForStage('pty_submit'), 'runner_pty');
  assert.equal(hopNodeForStage('server_intake'), 'server_storage');
  assert.equal(hopNodeForStage('unknown'), null);

  assert.deepEqual(mcpEffectiveEnabled('chrome', true, { chrome: false }, { chrome: true }), { on: true, source: 'agent' });
  assert.deepEqual(mcpEffectiveEnabled('chrome', true, { chrome: false }, {}), { on: false, source: 'floor' });
  assert.deepEqual(mcpEffectiveEnabled('chrome', false, {}, {}), { on: false, source: 'default' });

  const labels = installedProviderLabels({
    capabilities: [
      { displayName: 'OpenCode', detectedVersion: { major: 1, minor: 2, patch: 3 } },
      { displayName: 'Codex', detectedVersion: null },
    ],
  });
  assert.deepEqual(labels, ['OpenCode v1.2.3']);

  const nodes = ADVANCE_PIPELINE_GRID.map((slot) => ({ id: slot.id, title: slot.short, level: 'green' }));
  const layout = buildAdvanceGraphLayout(nodes, 900, 560, { zoom: 1, panX: 0, panY: 0 });
  assert.equal(layout.length, 8);
  const first = layout[0];
  assert.equal(hitTestAdvanceNode(layout, first.x, first.y), first.id);
  assert.equal(hitTestAdvanceNode(layout, -500, -500), null);

  const compactLayout = buildAdvanceGraphLayout(
    nodes.map((n) => ({ ...n, reason: 'Office mounted at /Users/example/HarnessAgents' })),
    480,
    320,
    { zoom: 1, panX: 0, panY: 0 },
  );
  assert.ok(compactLayout.every((p) => Number.isFinite(p.colWidth) && p.colWidth >= 90));
  assert.ok(compactLayout.every((p) => p.y + p.r + 32 < 292), 'bottom labels clear footer bar');

  const filtered = filterAdvanceItems(
    [{ id: 'opencode', name: 'OpenCode' }, { id: 'codex', name: 'Codex' }],
    'open',
    (x) => [x.id, x.name],
  );
  assert.deepEqual(filtered.map((x) => x.id), ['opencode']);

  assert.deepEqual(normalizeSkillEntry('agent-browser'), {
    folder: 'agent-browser',
    name: 'agent-browser',
    description: '',
    provider: '',
    path: 'agent-browser',
  });
  assert.deepEqual(
    normalizeSkillEntry({ path: '/tmp/skills/custom-skill', description: 'Helpful', provider: 'codex' }),
    {
      folder: 'custom-skill',
      name: 'custom-skill',
      description: 'Helpful',
      provider: 'codex',
      path: '/tmp/skills/custom-skill',
    },
  );

  const fpA = snapshotFingerprint({
    overall: 'green',
    godHealthy: true,
    generatedAtMs: 1000,
    nodes: [{ id: 'server_storage', level: 'green', reason: 'ok', updatedAtMs: 1000 }],
    traces: [],
    policyActions: [],
  });
  const fpB = snapshotFingerprint({
    overall: 'green',
    godHealthy: true,
    generatedAtMs: 9999,
    nodes: [{ id: 'server_storage', level: 'green', reason: 'ok', updatedAtMs: 9999 }],
    traces: [],
    policyActions: [],
  });
  const fpC = snapshotFingerprint({
    overall: 'yellow',
    godHealthy: true,
    generatedAtMs: 9999,
    nodes: [{ id: 'server_storage', level: 'yellow', reason: 'warn', updatedAtMs: 9999 }],
    traces: [],
    policyActions: [],
  });
  assert.equal(fpA, fpB);
  assert.notEqual(fpA, fpC);
});

test('standing-context wraps non-hook agents and skips hook-aware or custom agents', () => {
  const { usesHookStandingGoal, withStandingGoal, withResponseStyle, withStandingContext } =
    createStandingContextHelpers({
      inferAgentProvider: (cmd, prov) => prov ?? (String(cmd).includes('custom') ? 'custom' : 'opencode'),
      providerPreset: (p) => ({ hiveAware: p === 'claude' }),
      bridgeOf: (p) => (p === 'opencode' ? { kind: 'hooks' } : undefined),
    });

  assert.equal(usesHookStandingGoal({ provider: 'opencode' }), true);
  assert.equal(usesHookStandingGoal({ provider: 'codex' }), false);
  const plainAgent = { provider: 'codex', goal: 'Ship clean diffs' };
  const wrapped = withStandingContext(plainAgent, 'Check status', 'Short replies.');
  assert.match(wrapped, /<goal>\nShip clean diffs\n<\/goal>/);
  assert.match(wrapped, /<response_style>\nShort replies\.\n<\/response_style>/);
  assert.equal(withStandingGoal({ provider: 'opencode', goal: 'Keep' }, 'Hello'), 'Hello');
  assert.equal(withResponseStyle({ provider: 'opencode' }, 'Hello', 'Be brief'), 'Hello');
  assert.equal(withStandingContext({ provider: 'custom', goal: 'X' }, 'Raw', 'Style'), 'Raw');
});

test('terminal history wheel keeps trackpad fractions and reverses promptly', () => {
  const wheel = createHistoryWheelAccumulator();
  assert.deepEqual([
    wheel(-12, 0, 16, 20), wheel(-8, 0, 16, 20), wheel(16, 0, 16, 20),
    wheel(-3, 1, 16, 20), wheel(1, 2, 16, 20),
  ], [0, -1, 1, -3, 20]);
});

test('terminal-policy resize coalescer, OSC52/color helpers, and CLI missing actions work', () => {
  assert.equal(cliMissingAction({ rung: 'manual', failed: true }), 'check');
  assert.equal(cliMissingAction({ rung: 'npm', failed: true }), 'retry');
  assert.equal(cliMissingAction({ rung: 'npm', failed: false }), 'install');

  assert.equal(terminalPathOffice('pty-god', 'off1'), 'off1');
  assert.equal(terminalPathOffice('cloud:off1/pty-god', 'off1'), 'off1');
  assert.equal(terminalPathOffice('cloud:off2/pty-god', 'off1'), undefined);
  assert.equal(terminalPathOffice('cloud:off2/pty-god', null), 'off2');

  assert.equal(osc52Text(`c;${btoa('hello')}`), 'hello');
  assert.equal(osc52Text('bad'), null);
  assert.deepEqual(parseHexColor('#fff'), [255, 255, 255]);
  assert.equal(oscColorBody([255, 0, 16]), 'rgb:ffff/0000/1010');
  assert.equal(isDarkBackground('#101010'), true);
  assert.equal(isDarkBackground('#ffffff'), false);

  const sent = [];
  let timerFn = null;
  const coalescer = createPtyResizeCoalescer(
    (g) => sent.push(g),
    { set: (fn) => { timerFn = fn; return 1; }, clear: () => { timerFn = null; } },
    150,
  );
  coalescer.request({ cols: 80, rows: 24 }, { cols: 100, rows: 30 });
  assert.equal(coalescer.pending, true);
  coalescer.request({ cols: 100, rows: 30 }, { cols: 120, rows: 40 });
  timerFn();
  assert.deepEqual(sent, [{ cols: 120, rows: 40 }]);
  assert.equal(coalescer.pending, false);

  assert.equal(isTerminalReport('\x1b[12;34R'), true);
  assert.equal(isTerminalReport('\x1b[?62;1;2c'), true);
  assert.equal(isTerminalReport('\x1b[<64;5;10M'), true);
  assert.equal(isTerminalReport('\x1b]10;rgb:ffff/ffff/ffff\x07'), true);
  assert.equal(isTerminalReport('hello world'), false);
});

test('roster reconciliation keeps an active sleeping resident without a terminal', async () => {
  const { agentMissingPty, isSleepingAgent } = await import('../src/office-agent-policy.js');
  const resident = { id: 'designer', ptyId: 'pty-designer', status: 'sleeping' };
  const live = new Set(['pty-god']);
  assert.equal(isSleepingAgent(resident), true);
  assert.equal(isSleepingAgent({ ...resident, stopped: true }), false);
  assert.equal(isSleepingAgent({ status: 'stopped', sleeping: true }), false);
  assert.equal(agentMissingPty({ ...resident, stopped: true }, live), false);
  assert.equal(agentMissingPty(resident, live), false);
  assert.equal(agentMissingPty({ ...resident, status: 'idle', sleeping: true }, live), false);
  assert.equal(agentMissingPty({ ...resident, status: 'working' }, live), true);
  assert.equal(agentMissingPty({ ...resident, status: 'working' }, new Set(['pty-designer'])), false);
});

test('only the first completion opens the floor and a late setup event cannot reopen onboarding', () => {
  const done = { harnessHome: '/workspace', onboardingComplete: true, openLastHiveOnLaunch: false };
  assert.equal(onboardingTransition(false, done), 'open');
  assert.equal(onboardingTransition(true, done), 'update');
  assert.equal(onboardingTransition(true, { harnessHome: '/another' }), 'update');
  assert.equal(onboardingTransition(true, { onboardingComplete: false }), 'ignore');
  assert.equal(onboardingTransition(false, { onboardingComplete: false }), 'update');
  for (const invalid of [null, 'bad', { theme: 'office' }]) {
    assert.equal(onboardingTransition(false, invalid), 'ignore');
  }
});

test('office-agent-policy helpers handle engine allowlist, down state, started patch, and model selection', async () => {
  const {
    VM_ENGINES,
    isVmEngine,
    shouldAutoOpenHive,
    rowIsDown,
    stoppedRowPatch,
    startedRowPatch,
    officeProviderPresets,
    createModelSelectionHelpers,
  } = await import('../src/office-agent-policy.js');

  assert.equal(VM_ENGINES.includes('opencode'), true);
  assert.equal(isVmEngine('codex'), false);
  assert.equal(isVmEngine('custom'), false);

  assert.equal(shouldAutoOpenHive({ onboardingComplete: true, openLastHiveOnLaunch: true, harnessHome: '/tmp/h' }), true);
  assert.equal(shouldAutoOpenHive({ onboardingComplete: true, openLastHiveOnLaunch: true, harnessHome: '  ' }), false);

  assert.equal(rowIsDown({ sleeping: false, ptyId: 'p1', exit: null }), false);
  assert.equal(rowIsDown({ sleeping: true, ptyId: 'p1' }), true);
  assert.equal(startedRowPatch({ sleeping: false, ptyId: 'p1' }, { id: 'p2' }), null);
  const patch = startedRowPatch({ sleeping: true, ptyId: null }, { id: 'p2', command: 'codex', model: 'gpt-5' });
  const stop = stoppedRowPatch({ sleeping: true, ptyId: 'p2' });
  assert.equal(stop.exit.verdict, 'stopped');
  assert.equal(stop.sleeping, false);
  const restarted = startedRowPatch(stop, { id: 'p3' });
  assert.equal(restarted.stopped, false);
  assert.equal(restarted.exit, undefined);
  assert.equal(patch.ptyId, 'p2');
  assert.equal(patch.sleeping, false);
  assert.equal(patch.command, 'codex');

  const presets = [
    { id: 'codex', label: 'Codex', supportsModel: true, canReceiveInbox: true },
    { id: 'grok', label: 'Grok', supportsModel: true, canReceiveInbox: false },
    { id: 'custom', label: 'Custom', supportsModel: false, canReceiveInbox: true },
  ];
  assert.deepEqual(officeProviderPresets(presets).map((p) => p.id), []);

  const { OFFICE_PROVIDER_PRESETS, modelWord, agentModels, modelProvidersForAgent } =
    createModelSelectionHelpers({
      AGENT_PROVIDER_PRESETS: presets,
      catalogProviders: () => ({ codex: ['gpt-5'], opencode: ['kimi'] }),
      modelsForProvider: (p) => (p === 'codex' ? ['gpt-5'] : ['kimi']),
      modelLabel: (p, m) => `${p}:${m}`,
    });
  assert.equal(OFFICE_PROVIDER_PRESETS.length, 0);
  assert.equal(modelWord('codex', 'gpt-5'), 'codex:gpt-5');
  assert.deepEqual(agentModels('custom'), ['gpt-5']);
  assert.deepEqual(modelProvidersForAgent(true).map((p) => p.id), []);
  assert.deepEqual(modelProvidersForAgent(false).map((p) => p.id), []);
});

test('submitGodBootSeed retries held seedPrompt instead of falling back', async () => {
  const sent = [];
  const outcomes = [{ outcome: 'held' }, { outcome: 'held' }, { outcome: 'submitted' }];
  const res = await submitGodBootSeed({
    seedPrompt: 'FULL SEED',
    fallbackPrompt: 'SHORT FALLBACK',
    initialDelayMs: 0,
    retryDelayMs: 0,
    maxAttempts: 4,
    submit: async (text) => {
      sent.push(text);
      return outcomes.shift();
    },
  });
  assert.equal(res.outcome, 'submitted');
  assert.deepEqual(sent, ['FULL SEED', 'FULL SEED', 'FULL SEED']);

  const fallbackSent = [];
  const fallbackRes = await submitGodBootSeed({
    seedPrompt: '',
    fallbackPrompt: 'SHORT FALLBACK',
    initialDelayMs: 0,
    retryDelayMs: 0,
    submit: async (text) => {
      fallbackSent.push(text);
      return { outcome: 'submitted' };
    },
  });
  assert.equal(fallbackRes.outcome, 'submitted');
  assert.deepEqual(fallbackSent, ['SHORT FALLBACK']);

  const goneSent = [];
  const goneRes = await submitGodBootSeed({
    seedPrompt: 'FULL SEED',
    fallbackPrompt: 'SHORT FALLBACK',
    initialDelayMs: 0,
    retryDelayMs: 0,
    maxAttempts: 4,
    submit: async (text) => {
      goneSent.push(text);
      return { outcome: 'gone' };
    },
  });
  assert.equal(goneRes.outcome, 'gone');
  assert.deepEqual(goneSent, ['FULL SEED']);
});

test('the sidebar ignores generated agent workspace labels and preserves real project groups', () => {
  const officeHome = '/office';
  const agent = { project: 'design-chick-mxeza2xx', cwd: '/office/hive/projects/agents/design-chick-mxeza2xx/' };

  assert.equal(sidebarProjectLabel(agent, officeHome), '');
  assert.equal(sidebarProjectLabel({ ...agent, project: 'Kuku launch' }, officeHome), 'Kuku launch');
  assert.equal(sidebarProjectLabel({ ...agent, cwd: '/elsewhere/hive/projects/agents/design-chick-mxeza2xx' }, officeHome), agent.project);
  assert.equal(sidebarProjectLabel({ project: 'Kuku launch', cwd: '/office/hive/projects/kuku-launch' }, officeHome), 'Kuku launch');
  const id = 'graphic-designer-mxvixwpx';
  const row = { id, project: id, cwd: '/office/hive/projects/' + id };
  assert.equal(sidebarProjectLabel(row, officeHome), '');
  assert.equal(sidebarProjectLabel({ ...row, cwd: '/mounted/hive/projects/agents/' + id }, officeHome), '');
  assert.equal(sidebarProjectLabel({ ...row, cwd: '/clients/' + id }, officeHome), id);
  assert.equal(sidebarProjectLabel({ ...row, project: 'Illustrations' }, officeHome), 'Illustrations');
  assert.equal(sidebarProjectLabel({ ...row, id: 'designer' }, officeHome), id);
});

test('project grouping changes only presentation and preserves same-name residents', () => {
  const god = { id: 'god', isGod: true };
  const first = { id: 'first', name: 'Graphic Designer', project: 'News' };
  const second = { id: 'second', name: 'Graphic Designer', project: 'second', cwd: '/office/hive/projects/agents/second' };
  const editor = { id: 'editor', project: 'news' };
  const roster = Object.freeze([second, god, first, editor]);
  const grouped = { pinned: [god], groups: [
    { key: 'news', label: 'News', agents: [first, editor] },
    { key: '', label: '', agents: [second] },
  ] };
  assert.deepEqual(groupAgentsByProject(roster, '/office'), grouped);
  assert.deepEqual(groupAgentsByProject(roster, '/office', false), {
    pinned: [god], groups: [{ key: '', label: '', agents: [second, first, editor] }],
  });
  assert.deepEqual(groupAgentsByProject([god], '/office', false), { pinned: [god], groups: [] });
  assert.deepEqual(groupAgentsByProject(roster, '/office', true), grouped);
});

import { residentLabels, residentRecipient, creationRows } from '../src/resident-creation.js';

test('same-name residents retain distinct stable labels and answers prefer exact IDs', () => {
  const rows = [
    { id: 'one-abcdefgh', name: 'Graphic Designer' },
    { id: 'two-abcdefgh', name: ' graphic  designer ' },
    { id: 'editor', name: 'Editor' },
  ];
  const entries = rows.map(row => [row.id, row]);
  const labels = residentLabels(rows);
  assert.equal(labels.size, 2);
  assert.notEqual(labels.get(rows[0].id), labels.get(rows[1].id));
  assert.deepEqual(labels, residentLabels([...rows].reverse()));
  assert.equal(residentRecipient(entries, 'Graphic Designer'), 'god');
  assert.equal(residentRecipient(entries, 'two-abcdefgh'), 'two-abcdefgh');
  assert.equal(residentRecipient(entries, 'Editor'), 'editor');
  assert.equal(residentRecipient([...entries, ['Graphic Designer', {}]], 'Graphic Designer'), 'Graphic Designer');
  assert.equal(creationRows('first', undefined, 'en')[1].v, 'Unrecorded');
  assert.deepEqual(creationRows('next', {source:'hire_request', reason:'parallel', matches:['first']}, 'en').map(r => r.v),
    ['next', 'Orchestrator hire request', 'Parallel work', 'first']);
});

test('terminal churn releases empty channels without detaching replacement listeners', () => {
  const client = createWsClient({ WebSocketImpl: null });
  const callback = () => {};
  const stale = client.addListener('global', callback);
  stale();
  const current = client.addListener('global', callback);
  stale();
  assert.equal(client.hasListeners('global'), true);
  for (let i = 0; i < 10_000; i++) {
    const id = 'temp-' + i;
    const first = client.onPtyEvent('data', id, callback);
    const second = client.onPtyEvent('data', id, () => {});
    const exit = client.onPtyEvent('exit', id, callback);
    first();
    first();
    assert.ok(client.hasListeners('pty:data:' + id));
    second();
    exit();
  }
  assert.equal(client.listenerChannelCount(), 1);
  client.close();
  assert.equal(client.listenerChannelCount(), 0);
  current();
});
