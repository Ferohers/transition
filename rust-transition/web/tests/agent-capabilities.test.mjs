import assert from 'node:assert/strict';
import test from 'node:test';
import { agentFileForProvider, additionalAgentMcpRows, mcpEvidenceBadge, officeMcpRows, automaticRoleChange, roleDependencies, roleConnections, roleConnectionStatus } from '../src/agent-capabilities.js';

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

test('role rows explain disabled defaults and additions without listing unrelated inventory', () => {
  const report = {
    ok: true,
    baseline: { skills: { catalog: ['image'] }, mcpServers: { catalog: ['canva'] } },
    file: { skills: { catalog: ['copywriting'] }, mcpServers: { catalog: ['canva'] },
      catalog: [{ id: 'canva', why: 'Export Canva designs' }] },
    overrides: { skills: { image: false, copywriting: true } },
  };
  assert.deepEqual(roleDependencies(report).map(({ id, enabled, declared, why }) =>
    [id, enabled, declared, why]), [
    ['image', false, true, undefined], ['copywriting', true, false, undefined],
    ['canva', true, true, 'Export Canva designs'],
  ]);
  assert.equal(automaticRoleChange({ id: 'mcp:off:canva' }), true);
  assert.equal(automaticRoleChange({ id: 'mcp:custom:0:external' }), false);
});

test('role connections prefer the template purpose and distinguish broker setup from agent evidence', () => {
  const [gmail] = roleConnections({
    configs: { connections: ['Gmail', 'google-gmail'] },
    catalog: [{ id: 'google-gmail', why: 'Draft a deal recap.' }],
    mcpServers: { catalog: ['google-gmail'] }
  }, [{ id: 'google-gmail', name: 'Gmail MCP server', kind: 'mcp-server', what: 'Generic purpose.' }]);
  assert.deepEqual(gmail, { id: 'gmail', name: 'Gmail', purpose: 'Draft a deal recap.', templateMcp: true, disabledInRole: false });
  assert.equal(roleConnectionStatus(gmail, null).text, 'Unchecked');
  const records = [{ id: 'sales-inbox', label: 'Gmail', enabled: true, authType: 'bearer', hasSecret: true }];
  assert.equal(roleConnectionStatus(gmail, { records }).text, 'Configured');
  assert.match(roleConnectionStatus(gmail, { records, agentName: 'Brandy', evidence: { reason: 'missing_log' } }).detail, /unavailable/);
  assert.equal(roleConnectionStatus(gmail, { records, signIns: ['gmail'] }).text, 'Sign-in saved');
  assert.equal(roleConnectionStatus(gmail, { records, evidence: { observations: { 'google-gmail': { status: 'needs_auth' } } } }).text, 'Sign-in required');
  assert.equal(roleConnectionStatus(gmail, { records: [], evidence: { observations: { 'google-gmail': { status: 'connected' } } } }).text, 'Connected');
  assert.equal(roleConnectionStatus(gmail, { records: [] }).text, 'Unverified');
  assert.equal(roleConnectionStatus(gmail, { records: [{ ...records[0], hasSecret: false }] }).text, 'Credential required');
  assert.equal(roleConnectionStatus(gmail, { records: [{ ...records[0], enabled: false }] }).text, 'Disabled');
});

test('agent diagnostics show custom MCPs while the agent is offline', () => {
  const rows = [{ id: 'canva' }];
  const evidence = { configured: ['Canva', 'custom'], observations: {}, reason: 'inactive' };
  assert.deepEqual(additionalAgentMcpRows(evidence, rows), [
    { id: 'custom', name: 'custom', providerManaged: true },
  ]);
  assert.equal(mcpEvidenceBadge(evidence, 'custom').text, 'Configured');
  evidence.observations = { Custom: { status: 'needs_auth' }, 'provider-only': { status: 'connected' } };
  assert.deepEqual(additionalAgentMcpRows(evidence, rows).map(({ id }) => id), ['custom', 'provider-only']);
  assert.equal(mcpEvidenceBadge(evidence, 'custom').text, 'Sign-in required');
});
