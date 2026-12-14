import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applySkillUpstream,
  getLocalSkills,
  getSkillCatalog,
  getSkills,
  invalidateSkillInventory,
} from '../src/api-client.js';

const bundled = '/api/v1/skills/catalog';
const local = '/api/v1/skills/local';

test('skill views and popups share in-flight and fresh inventory requests', async (t) => {
  invalidateSkillInventory();
  const requests = [];
  t.mock.method(globalThis, 'fetch', async url => {
    requests.push(url);
    return Response.json(url === bundled ? { skills: [{ name: 'example' }] } : []);
  });

  const [first, second, catalog, installed] = await Promise.all([
    getSkills(), getSkills(), getSkillCatalog(), getLocalSkills(),
  ]);
  assert.deepEqual(first, second);
  assert.equal(catalog.skills[0].name, 'example');
  assert.deepEqual(installed, []);
  await getSkills();
  assert.deepEqual(requests, [bundled, local]);

  invalidateSkillInventory();
  await getSkills();
  assert.deepEqual(requests, [bundled, local, bundled, local]);
});

test('a saved skill refreshes local inventory and discards an earlier response', async (t) => {
  invalidateSkillInventory();
  const requests = [];
  let finishOldRead;
  let version = 'old';
  t.mock.method(globalThis, 'fetch', async url => {
    requests.push(url);
    if (url === bundled) return Response.json({ skills: [{ name: 'example' }] });
    if (url === '/api/v1/skills/apply-upstream') {
      version = 'new';
      return Response.json({ ok: true });
    }
    const response = Response.json([{ name: 'example', version }]);
    if (version === 'old') {
      return new Promise(resolve => { finishOldRead = () => resolve(response); });
    }
    return response;
  });

  const reading = getSkills();
  await new Promise(resolve => setImmediate(resolve));
  await applySkillUpstream('example', 'commit', 'tree', 'old');
  finishOldRead();
  assert.equal((await reading)[0].installedVersion, 'new');
  assert.equal((await getSkills())[0].installedVersion, 'new');
  assert.deepEqual(requests, [bundled, local, '/api/v1/skills/apply-upstream', local]);
});
