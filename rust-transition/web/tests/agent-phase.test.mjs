import test from 'node:test';
import assert from 'node:assert/strict';
import { phasePatch, phaseLabel } from '../src/office-agent-policy.js';

test('archiving keeps reopen settings and drops live session data without changing the active row', async () => {
  const { archivedAgent, rosterAgent } = await import('../src/office-agent-policy.js');
  const settings = { id: 'a', name: 'Author', cwd: '/project', model: 'chosen', provider: 'opencode',
    agentFile: 'author', capabilities: ['files'], worktreePath: '/work', command: 'opencode' };
  const active = { ...settings, ptyId: 'pty-a', carrying: 'cup', currentStation: 'desk' };
  const row = Object.freeze({ ...active, recentAssistantText: 'output', recentTextTs: 3, seedPrompt: 'start',
    blockReason: 'hold', contextTokens: 20, contextLimit: 50, exit: { at: 1 } });
  assert.deepEqual(rosterAgent(row), active);
  const archived = archivedAgent(row);
  assert.deepEqual(JSON.parse(JSON.stringify(archived)), { ...settings, archived: true, status: 'idle', action: 'archived' });
  assert.deepEqual(archivedAgent(archived), archived);
});

test('forgetting a resident clears only their sidebar markers, including after reload', async t => {
  const { railSeen, forgetRailSeen } = await import('../src/office-agent-policy.js?forget');
  let saved = JSON.stringify({ opened: { a: 'first', b: 'second' }, done: { a: ['a1'], b: ['b1'] } });
  const previous = globalThis.window;
  t.after(() => { if (previous === undefined) delete globalThis.window; else globalThis.window = previous; });
  globalThis.window = { localStorage: { getItem: () => saved, setItem: (_, value) => { saved = value; } } };
  const before = railSeen();
  forgetRailSeen('a');
  const expected = { opened: { b: 'second' }, done: { b: ['b1'] } };
  assert.notEqual(railSeen().opened, before.opened);
  assert.deepEqual(railSeen(), expected);
  assert.deepEqual((await import('../src/office-agent-policy.js?reload')).railSeen(), expected);
});

test('roster stops preserve the same exit word and time as the sidebar', async () => {
  const { stoppedRowPatch, startedRowPatch } = await import('../src/office-agent-policy.js');
  for (const verdict of ['crashed', 'finished', 'stopped']) {
    const exit = { verdict, at: 12345 };
    const row = stoppedRowPatch({ isGod: true, action: 'working', exit });
    assert.equal(row.action, verdict);
    assert.equal(stoppedRowPatch(row).exit, exit);
    assert.equal(startedRowPatch(row, { id: 'pty-god' }).exit, undefined);
  }
});

test('replays retain the server exit time and a later process can crash again', async () => {
  const { newerExit } = await import('../src/office-agent-policy.js');
  const exit = { verdict: 'crashed', at: 12345 };
  assert.equal(newerExit(exit, { ...exit }), false);
  assert.equal(newerExit(exit, { ...exit, at: 10000 }), false);
  assert.equal(newerExit(exit, { ...exit, at: 13500 }), true);
  assert.equal(newerExit({ verdict: 'stopped', at: 0 }, exit), true);
  assert.equal(newerExit(undefined, exit), true);
});

test('quiet and stalled turns remain active for every role', () => {
  for (const god of [true, false]) {
    for (const phase of ['thinking', 'executing', 'writingCommand', 'stalled']) {
      const {status, action} = phasePatch(phase, god);
      assert.equal(status, 'working');
      assert.equal(phaseLabel(status, action, (_, opts) => opts.defaultValue), action);
      assert.equal(phaseLabel('idle', action), undefined);
    }
    assert.equal(phasePatch('waitingHuman', god).status, god ? 'blocked' : 'waiting');
    assert.equal(phasePatch('waitingAgent', god).status, 'waiting');
    assert.equal(phasePatch('held', god), null);
    assert.equal(phasePatch('idle', god).status, 'idle');
  }
});

test('a stale active status cannot count a down or paused row as running', async () => {
  const { runningAgent } = await import('../src/office-agent-policy.js');
  const active = { status: 'working', ptyId: 'term' };
  for (const status of ['working', 'thinking', 'typing', 'compacting']) {
    assert.equal(runningAgent({ ...active, status }), true);
  }
  for (const patch of [{ ptyId: null }, { exit: { verdict: 'crashed' } }, { stopped: true },
    { sleeping: true }, { backupPaused: true }, { onHold: true }, { status: 'idle' }]) {
    assert.equal(runningAgent({ ...active, ...patch }), false);
  }
});

test('undated exits have no age and recent crashes do not read "now ago"', async () => {
  const { exitDetail } = await import('../src/office-agent-policy.js');
  const t = (_, data) => data ? data.code + ', ' + data.age + ' ago' : 'just now';
  const detail = (verdict, at) => exitDetail({ verdict, exitCode: 1, at }, 20000,
    ts => ts >= 19000 ? 'now' : '10s', t);
  assert.equal(detail('stopped', 0), '');
  assert.equal(detail('finished', undefined), '');
  assert.equal(detail('crashed', 0), 'exit 1');
  assert.equal(detail('crashed', 19999), 'exit 1 · just now');
  assert.equal(detail('crashed', 10000), 'exit 1, 10s ago');
});

test('context recovery reads each sleeping terminal once, then resumes on wake or replacement', async () => {
  const { contextPoller } = await import('../src/office-agent-policy.js');
  const agents = Array.from({ length: 9 }, (_, i) => ({ id: String(i), ptyId: 'p'+i, sleeping: true }));
  const reads = [];
  const recovery = contextPoller(() => ({ agents }), async id => {
    reads.push(id);
    return { context: null };
  });
  for (let i = 0; i < 960; i++) await recovery.poll();
  assert.equal(reads.length, 9);
  agents[2].sleeping = false;
  agents[3].ptyId = 'replacement';
  await recovery.poll();
  await recovery.poll();
  assert.deepEqual(reads.slice(9), ['2', '3', '2']);
  agents[2].sleeping = true;
  await recovery.poll();
  await recovery.poll();
  assert.equal(reads.length, 13);
  recovery.dispose();
});

test('context recovery retries failed reads and uses one response for usage and limit', async () => {
  const { contextPoller } = await import('../src/office-agent-policy.js');
  const agent = { id: 'a', ptyId: 'p', stopped: true };
  let attempts = 0;
  const recovery = contextPoller(() => ({
    agents: [agent], updateAgent: (_, patch) => Object.assign(agent, patch),
  }), async () => ++attempts === 1 ? null : { context: { tokens: 25, limit: 100 } });
  await recovery.poll();
  await recovery.poll();
  await recovery.poll();
  assert.equal(attempts, 2);
  assert.equal(agent.contextLimit, 100);
  assert.equal(agent.contextTokens, 25);
  assert.equal(agent.progress, 2);
});

test('pending context fallback never overwrites an event, replacement or unmounted floor', async () => {
  const { contextPoller } = await import('../src/office-agent-policy.js');
  for (const change of ['event', 'terminal', 'dispose']) {
    const agent = { id: 'a', ptyId: 'first' };
    const result = Promise.withResolvers();
    let reads = 0;
    const recovery = contextPoller(() => ({ agents: [agent], updateAgent: () => assert.fail('stale context') }),
      () => { reads++; return result.promise; });
    const pending = recovery.poll();
    await recovery.poll();
    assert.equal(reads, 1);
    if (change === 'event') agent.contextLimit = 100;
    if (change === 'terminal') agent.ptyId = 'second';
    if (change === 'dispose') recovery.dispose();
    result.resolve({ context: { tokens: 5, limit: 10 } });
    await pending;
  }
});
