import test from 'node:test';
import assert from 'node:assert/strict';
import { phasePatch, phaseLabel } from '../src/office-agent-policy.js';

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
