import test from 'node:test';
import assert from 'node:assert/strict';
import { phasePatch, phaseLabel } from '../src/office-agent-policy.js';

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
