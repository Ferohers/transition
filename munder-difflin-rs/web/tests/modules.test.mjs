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
