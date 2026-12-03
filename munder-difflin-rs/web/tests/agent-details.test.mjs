import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');

function bundledFunction(name) {
  const start = bundle.indexOf(`\nfunction ${name}(`);
  assert.ok(start >= 0, `Missing ${name} in the served bundle`);
  return bundle.slice(start, bundle.indexOf('\n}', start) + 2);
}

test('the theme editor can read its model snapshot before and after discovery', () => {
  let live = false;
  const models = [{ id: 'fixture-model' }];
  const snapshot = runInNewContext(`(${bundledFunction('workbenchCodexModels')})`, {
    hasLiveModelCatalog: () => live,
    catalogProviders: () => ({ codex: models }),
  });

  assert.equal(snapshot(), null);
  live = true;
  assert.equal(snapshot(), models);
  assert.equal(snapshot(), models);
});

test('the Engine editor and tool controls have distinct sibling keys for the same agent', () => {
  const panel = bundledFunction('DetailsPanel');
  function keyFor(component) {
    const entry = panel.match(new RegExp(`jsx\\(${component}, \\{[^}]+\\}, ([^\\n)]+)\\)`));
    assert.ok(entry, `Missing keyed ${component} in the sidebar`);
    return runInNewContext(entry[1], { agent: { id: 'designer' } });
  }
  assert.notEqual(keyFor('EngineEditor'), keyFor('AgentToolControls'));
});

test('Now only shows activity distinct from the agent role', () => {
  const activityText = runInNewContext(`(${bundledFunction('detailsActivityText')})`, {
    describeEntry: (entry) => entry.text,
  });
  const agent = { description: 'Design the brand kit' };
  const entry = { text: 'Session started' };

  assert.equal(activityText(agent, null), null);
  assert.equal(activityText({ ...agent, recentAssistantText: ' Design the brand kit ' }, null), null);
  assert.equal(activityText(agent, { text: agent.description }), null);
  assert.equal(activityText(agent, entry), 'Session started');
  assert.equal(activityText({ ...agent, recentAssistantText: 'Updated the logo' }, entry), 'Updated the logo');
});

test('recent skill history keeps five distinct latest loads', () => {
  const select = runInNewContext(`(${bundledFunction('recentSkillLoads')})`);
  const items = [
    ...['one', 'two', 'three', 'four', 'five', 'six'].map(
      (skillId, atMs) => ({ skillId, atMs })
    ),
    { skillId: 'one', atMs: 10 },
    { skillId: 'invalid', atMs: 9e15 },
    null,
  ];
  const result = select(items);
  assert.equal(result.length, 5);
  assert.equal(result.map((item) => item.skillId).join(','), 'one,six,five,four,three');
  assert.equal(result[0].atMs, 10);
  assert.equal(items[0].atMs, 0);
});

test('skill history ignores other agent events and superseded requests', async () => {
  const pending = [];
  let listener;
  let cleanup;
  let snapshot = null;
  const useRecentSkillLoads = runInNewContext(
    `(${bundledFunction('useRecentSkillLoads')})`,
    {
      recentSkillLoads: (history) => history,
      reactExports: {
        useState: () => [snapshot, (value) => { snapshot = value; }],
        useEffect: (effect) => { cleanup = effect(); },
      },
      window: {
        cth: {
          agentSkillHistory: (id) => new Promise((resolve) => pending.push({ id, resolve })),
          onAgentSkillHistoryChanged: (callback) => {
            listener = callback;
            return () => { listener = undefined; };
          },
        },
      },
    }
  );

  assert.equal(useRecentSkillLoads('designer', false), null);
  assert.equal(pending.length, 0);
  assert.equal(useRecentSkillLoads('designer', true), null);
  listener({ agentId: 'researcher' });
  listener({ agentId: 'designer' });
  assert.deepEqual(pending.map(({ id }) => id), ['designer', 'designer']);
  const latest = [{ skillId: 'signup', atMs: 2 }];
  const settle = () => new Promise(setImmediate);
  pending[1].resolve(latest);
  await settle();
  pending[0].resolve([]);
  await settle();
  assert.equal(snapshot.rows, latest);

  listener({ agentId: 'designer' });
  cleanup();
  assert.equal(listener, undefined);
  assert.equal(useRecentSkillLoads('researcher', true), null);
  pending[2].resolve([]);
  await settle();
  assert.equal(snapshot, null);
  cleanup();
  assert.equal(useRecentSkillLoads('designer', true), null);
  assert.equal(snapshot, null);
  cleanup();
});
