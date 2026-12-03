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
