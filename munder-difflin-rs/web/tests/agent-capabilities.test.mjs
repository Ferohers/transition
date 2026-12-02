import assert from 'node:assert/strict';
import test from 'node:test';
import { agentFileForProvider, mcpEvidenceBadge, officeMcpRows } from '../src/agent-capabilities.js';

test('selects the Agy template profile without changing the original file', () => {
  const file = {
    configs: { role: 'Designer', goal: 'Base goal' },
    skills: { catalog: ['base'] },
    profiles: { antigravity: { configs: { goal: 'Agy goal' }, skills: { catalog: ['agy'] } } },
  };
  const resolved = agentFileForProvider(file, 'agy');
  assert.deepEqual(resolved.configs, { role: 'Designer', goal: 'Agy goal' });
  assert.deepEqual(resolved.skills.catalog, ['agy']);
  assert.deepEqual(file.skills.catalog, ['base']);
  assert.equal(agentFileForProvider(file, 'opencode'), file);
});

test('keeps MCP configuration distinct from observed connection status', () => {
  const rows = officeMcpRows([{ id: 'time', version: '1', defaultOn: true }], { time: true, canva: true });
  assert.deepEqual(rows.map(row => row.id), ['time', 'canva']);
  assert.equal(mcpEvidenceBadge(null, 'time').text, 'Unverified');
  assert.equal(mcpEvidenceBadge({ observations: { time: { connected: true } } }, 'time').text, 'Connection seen');
  assert.equal(mcpEvidenceBadge({ observations: { time: { connected: false } } }, 'time').text, 'Disconnected');
  assert.equal(mcpEvidenceBadge({ observations: { canva: { status: 'needs_auth' } } }, 'canva').text, 'Sign-in required');
});
