import assert from 'node:assert/strict';
import test from 'node:test';
import { latestCompletedTask, readVoiceFloor, readVoiceTasks } from '../src/voice-facts.js';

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
