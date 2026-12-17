/**
 * Typed HTTP + WebSocket client helpers for Munder Difflin diagnostics,
 * provider capabilities, and two-way agent recovery.
 */

import { createOfficeSnapshot } from './office-snapshot.js';

async function jsonFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'content-type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    let errText = `HTTP ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error) errText = body.error;
    } catch {}
    throw new Error(errText);
  }
  return res.json();
}

export function getHealthMetrics() {
  return jsonFetch('/api/v1/diagnostics/health-metrics', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
}

export function getFlowHealth() {
  return jsonFetch('/api/v1/diagnostics/flow', { cache: 'no-store', signal: AbortSignal.timeout(10000) });
}

export async function getAgentOverview(signal) {
  const sample = await jsonFetch('/api/v1/diagnostics/agents', { cache: 'no-store', signal });
  if (!Number.isFinite(sample?.observedAt) || typeof sample.ledgerAvailable !== 'boolean' ||
      !Array.isArray(sample.agents) || !sample.agents.every(a => a?.id && Array.isArray(a.cards) && Array.isArray(a.holds))) {
    throw new Error('Invalid agent observation');
  }
  return sample;
}

export async function getWorkspaceDiagnostics(signal) {
  const result = await jsonFetch('/api/v1/diagnostics/workspaces', { cache: 'no-store', signal });
  if (!result.ok || !Array.isArray(result.agents)) {
    throw new Error(result.error || 'Workspace check failed.');
  }
  return result;
}

export function updateResidentReassignment(agentId, action, signal) {
  return jsonFetch('/api/v1/hive/assign-project', {
    method: 'POST', signal, body: JSON.stringify({ agentId, action }),
  });
}

export function getProviders() {
  return jsonFetch('/api/v1/providers', { cache: 'no-store' });
}

export function recoverAgent(agentId, payload = {}) {
  return jsonFetch(`/api/v1/agents/${encodeURIComponent(agentId)}/recover`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function pruneLogs() {
  return jsonFetch('/api/v1/diagnostics/prune-logs', {
    method: 'POST',
    body: '{}',
  });
}

export function getRoster() {
  const bridge = globalThis.window?.cth;
  if (bridge?.isWeb && bridge.getRoster) return bridge.getRoster();
  return jsonFetch('/api/v1/roster', { cache: 'no-store' });
}

export function getConfig() {
  const bridge = globalThis.window?.cth;
  if (bridge?.isWeb && bridge.getConfig) return bridge.getConfig();
  return jsonFetch('/api/v1/config', { cache: 'no-store' });
}

const SKILL_INVENTORY_MAX_AGE = 30_000;
const skillCatalog = createOfficeSnapshot(
  () => jsonFetch('/api/v1/skills/catalog', { cache: 'no-store' }),
  { maxAge: SKILL_INVENTORY_MAX_AGE },
);
const localSkills = createOfficeSnapshot(
  () => jsonFetch('/api/v1/skills/local', { cache: 'no-store' }),
  { maxAge: SKILL_INVENTORY_MAX_AGE },
);

export function getSkillCatalog(force = false) {
  return skillCatalog.get(force ? 0 : undefined);
}

export function getLocalSkills(force = false) {
  return localSkills.get(force ? 0 : undefined);
}

export function invalidateSkillInventory() {
  skillCatalog.invalidate();
  localSkills.invalidate();
}

export function skillInventoryAfterWrite(result) {
  if (result?.ok === true) localSkills.invalidate();
  return result;
}

export async function getSkills() {
  const [catalog, installed] = await Promise.all([getSkillCatalog(), getLocalSkills()]);
  const byName = new Map(installed.map((skill) => [skill.name, skill]));
  return catalog.skills.map((skill) => {
    const local = byName.get(skill.name);
    byName.delete(skill.name);
    return {
      ...skill,
      description: local?.description || skill.description,
      path: local?.path,
      installed: Boolean(local),
      installedVersion: local?.version,
      publisher: local?.publisher,
    };
  }).concat([...byName.values()].map((skill) => ({
    ...skill,
    installed: true,
    installedVersion: skill.version,
    version: null,
  })));
}

export function checkSkillUpdates() {
  return jsonFetch('/api/v1/skills/check-updates', { method: 'POST', cache: 'no-store' });
}

export function getSkillProposals() {
  return jsonFetch('/api/v1/skills/proposals', { cache: 'no-store' });
}

export async function decideSkillProposal(id, decision, commit, scope) {
  const path = decision === 'approve' ? 'approve' : 'dismiss';
  const proposal = await jsonFetch(`/api/v1/skills/proposals/${encodeURIComponent(id)}/${path}`, {
    method: 'POST',
    body: JSON.stringify({ commit, scope }),
  });
  if (decision === 'approve' && proposal?.installScope === 'office') localSkills.invalidate();
  return proposal;
}

export function applySkillUpstream(name, commit, object, expectedVersion) {
  return jsonFetch('/api/v1/skills/apply-upstream', {
    method: 'POST',
    body: JSON.stringify({ name, commit, object, expectedVersion }),
  }).then(skillInventoryAfterWrite);
}

export function rollbackSkillUpstream(name, expectedVersion) {
  return jsonFetch('/api/v1/skills/rollback-upstream', {
    method: 'POST',
    body: JSON.stringify({ name, expectedVersion }),
  }).then(skillInventoryAfterWrite);
}

export function getMcpBuiltins() {
  return jsonFetch('/api/v1/catalog/mcp-builtins', { cache: 'no-store' });
}

export function getOfficeConnections() {
  return jsonFetch('/api/v1/integrations', { cache: 'no-store' });
}

export function getMcpEvidence(agentId) {
  return jsonFetch(`/api/v1/diagnostics/mcp/${encodeURIComponent(agentId)}`, { cache: 'no-store' });
}

export function getProTemplates() {
  return jsonFetch('/api/v1/templates/pro', { cache: 'no-store' });
}

export function applyAgentRole(payload) {
  return jsonFetch('/api/v1/agents/apply-role', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function setAgentSetting(payload) {
  return jsonFetch('/api/v1/agents/settings', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function restartAgentPty(agent) {
  const ptyId = agent.ptyId || `pty-${agent.id}`;
  await jsonFetch('/api/v1/pty/kill', {
    method: 'POST',
    body: JSON.stringify({ id: ptyId }),
  }).catch(() => null);
  const tokens = String(agent.command || '').trim().split(/\s+/).filter(Boolean);
  const command = tokens[0] || agent.provider || 'opencode';
  const args = tokens.slice(1);
  return jsonFetch('/api/v1/pty/spawn', {
    method: 'POST',
    body: JSON.stringify({
      id: ptyId,
      cwd: agent.worktreePath || agent.cwd || '.',
      command,
      args,
      provider: agent.provider,
      cols: 120,
      rows: 30,
      resume: true,
      hive: {
        id: agent.id,
        name: agent.name,
        cwd: agent.cwd,
        provider: agent.provider,
        isGod: !!agent.isGod,
        isAssistant: !!agent.isAssistant,
        role: agent.description || agent.role || null,
      },
    }),
  });
}

export function subscribeFlowHealth(onUpdate) {
  if (window.cth && typeof window.cth.onFlowHealth === 'function') {
    return window.cth.onFlowHealth((payload) => {
      if (payload && typeof payload === 'object') onUpdate(payload);
    });
  }
  return () => {};
}
