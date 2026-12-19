import assert from 'node:assert/strict';
import test from 'node:test';
import { hasVoiceNotes, latestCompletedTask, readVoiceFloor, readVoiceTasks } from '../src/voice-facts.js';

test('a generated memory heading alone is not an agent checkpoint', () => {
  assert.equal(hasVoiceNotes('# Memory: Designer\n\n'), false);
  assert.equal(hasVoiceNotes('# Memory: Designer\n## Decision\nUse blue ink.'), true);
});

test('live voice headcount includes idle agents and the orchestrator', async () => {
  const floor = await readVoiceFloor({
    async hiveAgentDirectory(options) {
      assert.deepEqual(options, { fresh: true });
      return { godId: 'god', agents: [
        { id: 'god', status: 'idle' },
        { id: 'designer', status: 'idle' },
        { id: 'archived', archived: true },
        { id: 'stopped', stopped: true },
      ] };
    },
  });
  assert.deepEqual(floor.active.map(agent => agent.id), ['god', 'designer']);
});

test('an unavailable voice source is distinct from an empty response', async () => {
  await assert.rejects(readVoiceFloor({ hiveAgentDirectory: async () => null }), /directory is unavailable/);
  assert.deepEqual((await readVoiceFloor({ hiveAgentDirectory: async () => ({ agents: [] }) })).active, []);
  await assert.rejects(readVoiceTasks({ hiveTasks: async () => ({ ok: false, tasks: [] }) }), /board is unavailable/);
  await assert.rejects(readVoiceTasks({
    hiveTasks: async () => ({ tasks: [] }),
    hiveTasksArchive: async () => null,
  }, true), /archive is unavailable/);
});

test('latest completion uses completion times across the board and archive', async () => {
  const archived = { id: 'recent', status: 'done', completedAt: '2026-12-07T08:00:00Z' };
  const tasks = await readVoiceTasks({
    hiveTasks: async () => ({ tasks: [
      { id: 'reopened', status: 'doing' },
      { id: 'edited', status: 'done', doneAt: '2026-12-06T08:00:00Z', updatedAt: '2026-12-08T08:00:00Z' },
      { id: 'invalid', status: 'done', doneAt: 'unknown' },
    ] }),
    hiveTasksArchive: async () => ({ tasks: [
      archived,
      { id: 'reopened', status: 'done', completedAt: '2026-12-07T09:00:00Z' },
    ] }),
  }, true);
  assert.equal(latestCompletedTask(tasks).task, archived);
});

test('voice uses the live worker, keeps archived IDs addressable and joins assignments by ID', async () => {
  const { resolveVoiceAgent, voiceAssignments } = await import('../src/voice-facts.js');
  const floor = await readVoiceFloor({
    hiveAgentDirectory: async () => ({ agents: [
      { id: 'old', name: 'Designer', archived: true },
      { id: 'current', name: 'Designer', stopped: true, status: 'idle' },
      { id: 'other', name: 'Writer', status: 'idle' },
    ] }),
    voiceStatus: async () => ({
      agents: [{ id: 'current', running: true, status: 'working' }, { id: 'other', running: true, status: 'idle' }],
      coordination: { ledgerAvailable: true },
      tasks: [
        { id: 'a', title: 'Layout', assignee: 'current', status: 'doing' },
        { id: 'b', title: 'Draft', assignee: 'other', status: 'blocked' },
        { id: 'c', title: 'Past', assignee: 'old', status: 'doing', stoppedAt: 'yesterday' },
      ],
    }),
  });
  assert.deepEqual(floor.active.map(a => a.status), ['working', 'idle']);
  assert.equal(resolveVoiceAgent(floor.agents, 'DESIGNER').id, 'current');
  assert.equal(resolveVoiceAgent(floor.agents, 'old').archived, true);
  assert.throws(() => resolveVoiceAgent([...floor.agents, { id: 'second', name: 'Designer' }], 'Designer'), /ambiguous/i);
  assert.deepEqual(voiceAssignments(floor, 'current').map(t => t.title), ['Layout']);
  assert.equal(voiceAssignments(floor, 'old')[0].status, 'stopped');
  assert.equal(voiceAssignments({ ...floor, tasks: null }, 'current'), null);
});

test('voice distinguishes token use from placeholder rows and missing telemetry', async () => {
  const { voiceUsage } = await import('../src/voice-facts.js');
  const actual = { agentId: 'editor', input: 120, output: 0 };
  assert.deepEqual(voiceUsage({ usage: [{ agentId: 'old', input: 0, output: 0 }, actual] }), [actual]);
  assert.throws(() => voiceUsage(null), /unavailable/);
});

test('a missing message ID selects recent mail without dropping the named mailbox', async () => {
  const { voiceMailQuery } = await import('../src/voice-facts.js');
  assert.deepEqual(voiceMailQuery('editor', 'none', 5), { agentId: 'editor', limit: 5, strict: true });
  assert.deepEqual(voiceMailQuery('editor', 'msg-3', 2), { agentId: 'editor', id: 'msg-3', strict: true });
});

test('restored sleeping residents are listed separately from live idle terminals', async () => {
  const floor = await readVoiceFloor({
    hiveAgentDirectory: async () => ({ agents: [{ id: 'a' }, { id: 'b' }, { id: 'c' }] }),
    voiceStatus: async () => ({ agents: [
      { id: 'a', running: true, status: 'idle' },
      { id: 'b', running: false, status: 'sleeping' },
      { id: 'c', running: false, status: 'stopped' },
    ] }),
  });
  assert.deepEqual(floor.active.map(a => a.id), ['a']);
  assert.equal(floor.agents[1].status, 'sleeping');
});

test('named task lookups include todo and finished cards without guessing from a partial title', async () => {
  const { findVoiceTask } = await import('../src/voice-facts.js');
  const cards = [
    { id: 'A', title: 'Paint the gate', status: 'todo' },
    { id: 'B', title: 'Paint the garden gate', status: 'done' },
  ];
  assert.equal(findVoiceTask(cards, 'paint the gate'), cards[0]);
  assert.equal(findVoiceTask(cards, 'B'), cards[1]);
  assert.equal(findVoiceTask(cards, 'gate'), undefined);
  assert.throws(() => findVoiceTask([...cards, { ...cards[0], id: 'C' }], 'Paint the gate'), /ambiguous/i);
});
