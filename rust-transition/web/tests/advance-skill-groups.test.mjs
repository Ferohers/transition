import assert from 'node:assert/strict';
import test from 'node:test';
import { advanceSkillMembership, groupAdvanceSkills } from '../src/advance-skill-groups.js';

test('shared skills appear once per team and still use the original inventory item', () => {
  const roles = [
    { id: 'email-and-lifecycle-marketer', skillIds: ['cold-email'] },
    { id: 'account-executive', skillIds: ['cold-email'] },
    { id: 'sales-development', skillIds: ['skill:cold-email'] },
    { id: 'hr-and-recruiting', skillIds: ['cold-email'] },
  ];
  const skill = { folder: 'cold-email', name: 'Cold Email' };
  const groups = groupAdvanceSkills([skill], advanceSkillMembership(roles));
  assert.deepEqual(groups.map(({ label }) => label), ['Marketing', 'Sales', 'Operations']);
  for (const group of groups) {
    assert.equal(group.items.length, 1);
    assert.equal(group.items[0], skill);
  }
});

test('custom role additions and skills outside any role remain discoverable', () => {
  const roles = [{ id: 'launch-variant' }, { id: 'graphic-designer', skillIds: ['md-hive-sync', 'graphic-design-production'] }];
  const overrides = { 'launch-variant': { opencode: { skills: { 'skill:launch': true, seo: false } } } };
  const groups = groupAdvanceSkills([
    { id: 'launch' },
    { id: 'md-hive-sync', defaultOn: true },
    { id: 'graphic-design-production', defaultOn: true },
    { id: 'seo' },
  ], advanceSkillMembership(roles, overrides));
  assert.deepEqual(groups.map(({ id, items }) => [id, items.map((item) => item.id)]), [
    ['design', ['graphic-design-production']], ['custom', ['launch']], ['office', ['md-hive-sync']], ['other', ['seo']],
  ]);
});
