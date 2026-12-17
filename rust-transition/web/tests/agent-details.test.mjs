import assert from 'node:assert/strict';
import test from 'node:test';
import { detailsActivityText, recentSkillLoads, watchRecentSkillLoads } from '../src/office-agent-policy.js';

test('Now only shows activity distinct from the agent role', () => {
  const activityText = (agent, last) => detailsActivityText(agent, last, entry => entry.text);
  const agent = { description: 'Design the brand kit' };
  const entry = { text: 'Session started' };

  assert.equal(activityText(agent, null), null);
  assert.equal(activityText({ ...agent, recentAssistantText: ' Design the brand kit ' }, null), null);
  assert.equal(activityText(agent, { text: agent.description }), null);
  assert.equal(activityText(agent, entry), 'Session started');
  assert.equal(activityText({ ...agent, recentAssistantText: 'Updated the logo' }, entry), 'Updated the logo');
});

test('recent skill history keeps five distinct latest loads', () => {
  const items = [
    ...['one', 'two', 'three', 'four', 'five', 'six'].map(
      (skillId, atMs) => ({ skillId, atMs })
    ),
    { skillId: 'one', atMs: 10 },
    { skillId: 'invalid', atMs: 9e15 },
    null,
  ];
  const result = recentSkillLoads(items);
  assert.equal(result.length, 5);
  assert.equal(result.map((item) => item.skillId).join(','), 'one,six,five,four,three');
  assert.equal(result[0].atMs, 10);
  assert.equal(items[0].atMs, 0);
});

test('skill history ignores other agents, late responses and updates after disposal', async () => {
  const pending = [];
  const snapshots = [];
  let listener;
  const stop = watchRecentSkillLoads({
    agentSkillHistory: id => new Promise(resolve => pending.push({ id, resolve })),
    onAgentSkillHistoryChanged(callback) {
      listener = callback;
      return () => { listener = undefined; };
    },
  }, 'designer', value => snapshots.push(value));

  listener({ agentId: 'researcher' });
  listener({ agentId: 'designer' });
  assert.deepEqual(pending.map(({ id }) => id), ['designer', 'designer']);
  const latest = [{ skillId: 'signup', atMs: 2 }];
  pending[1].resolve(latest);
  pending[0].resolve([]);
  await new Promise(setImmediate);
  assert.deepEqual(snapshots, [{ agentId: 'designer', rows: latest }]);

  listener({ agentId: 'designer' });
  stop();
  assert.equal(listener, undefined);
  pending[2].resolve([]);
  await new Promise(setImmediate);
  assert.equal(snapshots.length, 1);
});

test('unavailable skill history recovers to a known empty list on refresh', async () => {
  let listener;
  const snapshots = [];
  const stop = watchRecentSkillLoads({
    async agentSkillHistory() {
      if (!snapshots.length) throw new Error('offline');
      return [];
    },
    onAgentSkillHistoryChanged(callback) {
      listener = callback;
      return () => {};
    },
  }, 'designer', ({ rows }) => snapshots.push(rows));
  await new Promise(setImmediate);
  listener({ agentId: 'designer' });
  await new Promise(setImmediate);
  assert.deepEqual(snapshots, [null, []]);
  stop();
});
