import test from 'node:test';
import assert from 'node:assert/strict';

import {
  applyProviderCapabilities,
  getProviderCapabilities,
  resetProviderCapabilitiesForTests,
  supportsForceCompact,
  supportsMidTurnInput,
} from '../src/provider-capabilities.js';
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
  stationForTool,
  statusAfterDelivery,
  stuckHeadAction,
} from '../src/hive-policy.js';
import { createWsClient, normalizeEventChannel, reconnectDelay } from '../src/ws-client.js';
import {
  canAutomateTerminal,
  createTerminalMouseLinkGate,
  createTerminalRecoveryState,
  isStaleTerminalPicker,
  opensInteractiveTerminalUi,
  requestInitialPtyRedraw,
  sanitizeTerminalSelection,
  shouldFollowTerminalOutput,
  terminalAutomationBlock,
  terminalKeySequence,
} from '../src/terminal-policy.js';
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

