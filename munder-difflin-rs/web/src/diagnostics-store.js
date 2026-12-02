/**
 * Reactive state store backing the Advance Tab and header health indicator.
 */

import {
  getFlowHealth,
  getProviders,
  getModelCatalog,
  getRoster,
  getConfig,
  getSkills,
  getMcpBuiltins,
  getProTemplates,
  applyAgentRole,
  setAgentSetting,
  restartAgentPty,
  recoverAgent,
  pruneLogs,
  subscribeFlowHealth,
} from './api-client.js';
import { snapshotFingerprint } from './advance-flow.js';

export function createDiagnosticsStore() {
  const state = {
    open: false,
    loading: false,
    error: null,
    snapshot: null,
    providers: null,
    models: [],
    rosterAgents: [],
    config: null,
    skills: [],
    mcpBuiltins: [],
    roleTemplates: [],
    selectedRoleTemplateId: '',
    selectedConfigAgentId: null,
    skillFilter: '',
    selectedNodeId: null,
    selectedTraceId: null,
    lastActionMsg: null,
  };

  const listeners = new Set();
  let pollTimer = null;
  let unsubscribeWs = null;
  let inFlightPoll = false;

  function applyFlowSnapshot(flow) {
    if (!flow || typeof flow !== 'object') return false;
    const prevSig = snapshotFingerprint(state.snapshot);
    const nextSig = snapshotFingerprint(flow);
    state.snapshot = flow;
    state.error = null;
    if (!state.selectedNodeId && Array.isArray(flow.nodes) && flow.nodes.length > 0) {
      const unhealthy = flow.nodes.find((n) => n.level !== 'green');
      state.selectedNodeId = (unhealthy || flow.nodes[0]).id;
    }
    if (!state.selectedTraceId && Array.isArray(flow.traces) && flow.traces.length > 0) {
      state.selectedTraceId = flow.traces[flow.traces.length - 1].traceId;
    }
    return prevSig !== nextSig;
  }

  async function pollFlowQuiet() {
    if (inFlightPoll || state.loading) return;
    inFlightPoll = true;
    try {
      const flow = await getFlowHealth();
      if (applyFlowSnapshot(flow)) {
        emit();
      }
    } catch {
      // Passive fallback poll stays silent if server is momentarily busy.
    } finally {
      inFlightPoll = false;
    }
  }

  function emit() {
    for (const fn of listeners) {
      try {
        fn(state);
      } catch (err) {
        console.error('[diagnostics-store listener]', err);
      }
    }
  }

  async function refresh({ includeCatalog = false } = {}) {
    state.loading = true;
    emit();
    try {
      const [flow, prov, roster, cfg, skills, builtins] = await Promise.all([
        getFlowHealth(),
        getProviders().catch(() => state.providers),
        getRoster().catch(() => null),
        getConfig().catch(() => state.config),
        getSkills().catch(() => state.skills),
        getMcpBuiltins().catch(() => null),
      ]);
      applyFlowSnapshot(flow);
      state.providers = prov;
      if (roster && Array.isArray(roster.agents)) {
        state.rosterAgents = roster.agents.filter((a) => !a.archived);
        if (
          state.rosterAgents.length > 0 &&
          !state.rosterAgents.some((a) => a.id === state.selectedConfigAgentId)
        ) {
          const nonGod = state.rosterAgents.find((a) => !a.isGod);
          state.selectedConfigAgentId = (nonGod || state.rosterAgents[0]).id;
        }
      }
      if (cfg && typeof cfg === 'object') state.config = cfg;
      if (Array.isArray(skills)) state.skills = skills;
      if (builtins && Array.isArray(builtins.entries)) state.mcpBuiltins = builtins.entries;
      state.error = null;
      if (includeCatalog || state.models.length === 0 || state.roleTemplates.length === 0) {
        const [cat, roles] = await Promise.all([
          getModelCatalog().catch(() => null),
          getProTemplates().catch(() => null),
        ]);
        if (Array.isArray(roles)) {
          state.roleTemplates = roles;
          if (!state.selectedRoleTemplateId && roles.length > 0) {
            state.selectedRoleTemplateId = roles[0].id;
          }
        }
        const extracted = [];
        const providersObj = cat?.catalog?.providers || cat?.providers || {};
        for (const [pname, pval] of Object.entries(providersObj)) {
          const list = Array.isArray(pval?.models) ? pval.models : [];
          for (const m of list) {
            const id = typeof m === 'string' ? m : m?.id;
            if (id) extracted.push(`${pname}/${id}`);
          }
        }
        if (Array.isArray(cat?.opencode?.models)) {
          for (const m of cat.opencode.models) {
            if (typeof m === 'string') extracted.push(m);
          }
        }
        if (extracted.length > 0) {
          state.models = Array.from(new Set(extracted)).slice(0, 120);
        }
      }
    } catch (err) {
      state.error = String(err?.message || err);
    } finally {
      state.loading = false;
      emit();
    }
  }

  async function handleRecoverAgent(agentId, model) {
    state.loading = true;
    state.lastActionMsg = null;
    emit();
    try {
      const res = await recoverAgent(agentId, model ? { model } : {});
      state.lastActionMsg = res?.ok
        ? `Recovered ${agentId}${res.model ? ` (model -> ${res.model})` : ''}`
        : `Recovery failed: ${res?.error || 'unknown'}`;
      await refresh();
    } catch (err) {
      state.error = String(err?.message || err);
      state.loading = false;
      emit();
    }
  }

  async function handlePruneLogs() {
    state.loading = true;
    state.lastActionMsg = null;
    emit();
    try {
      const res = await pruneLogs();
      const rotCount =
        (res?.opencodeLog?.rotated ? 1 : 0) +
        (res?.globalOpencodeLog?.rotated ? 1 : 0) +
        (res?.hiveLog?.rotated ? 1 : 0);
      state.lastActionMsg = `Log hygiene ran (${rotCount} log(s) rotated, ${res?.crashesPruned || 0} crash dump(s) pruned)`;
      await refresh();
    } catch (err) {
      state.error = String(err?.message || err);
      state.loading = false;
      emit();
    }
  }

  async function handleUpdateAgentSetting(payload, successMsg) {
    state.lastActionMsg = null;
    try {
      const nextCfg = await setAgentSetting(payload);
      if (!nextCfg || nextCfg.ok === false || nextCfg.error) {
        throw new Error(nextCfg?.error || "The agent setting could not be saved.");
      }
      state.config = nextCfg;
      state.error = null;
      state.lastActionMsg = successMsg;
      emit();
      void pollFlowQuiet();
    } catch (err) {
      state.error = String(err?.message || err);
      emit();
    }
  }

  async function handleRestartConfiguredAgent(agent) {
    state.loading = true;
    state.lastActionMsg = null;
    emit();
    try {
      const res = await restartAgentPty(agent);
      state.lastActionMsg = res?.ok
        ? `Restarted ${agent.name || agent.id} with updated skills & MCP config.`
        : `Restart failed: ${res?.error || 'unknown'}`;
      await refresh();
    } catch (err) {
      state.error = String(err?.message || err);
      state.loading = false;
      emit();
    }
  }

  function selectConfigAgent(agentId) {
    state.selectedConfigAgentId = agentId;
    emit();
  }

  function selectRoleTemplate(templateId) {
    state.selectedRoleTemplateId = String(templateId || '');
    emit();
  }

  async function handleApplyRoleToAgent(agent, templateId) {
    if (!agent || !templateId) return;
    state.loading = true;
    state.lastActionMsg = null;
    emit();
    try {
      const res = await applyAgentRole({
        agentId: agent.id,
        templateId,
        provider: agent.provider,
      });
      const count = Array.isArray(res?.applied) ? res.applied.length : 0;
      state.lastActionMsg = res?.ok
        ? `Applied '${templateId}' (${res.provider || agent.provider}) profile (${count} items) to ${agent.name || agent.id}. Click Restart Agent to Apply.`
        : `Apply role failed: ${res?.error || 'unknown'}`;
      await refresh();
    } catch (err) {
      state.error = String(err?.message || err);
      state.loading = false;
      emit();
    }
  }

  function setSkillFilter(q) {
    state.skillFilter = String(q || '');
    emit();
  }

  function start() {
    void refresh({ includeCatalog: true });
    unsubscribeWs = subscribeFlowHealth((payload) => {
      if (applyFlowSnapshot(payload)) {
        emit();
      }
    });
    pollTimer = setInterval(() => {
      if (state.open) void pollFlowQuiet();
    }, 15000);
  }

  function stop() {
    if (pollTimer) clearInterval(pollTimer);
    if (typeof unsubscribeWs === 'function') unsubscribeWs();
  }

  function setOpen(next) {
    const nextOpen = !!next;
    if (state.open === nextOpen) return;
    state.open = nextOpen;
    if (state.open) void pollFlowQuiet();
  }

  function selectNode(nodeId) {
    state.selectedNodeId = nodeId;
    emit();
  }

  function selectTrace(traceId) {
    state.selectedTraceId = traceId;
    emit();
  }

  function subscribe(fn) {
    listeners.add(fn);
    fn(state);
    return () => listeners.delete(fn);
  }

  return {
    state,
    subscribe,
    start,
    stop,
    refresh,
    setOpen,
    selectNode,
    selectTrace,
    selectConfigAgent,
    selectRoleTemplate,
    applyRoleToAgent: handleApplyRoleToAgent,
    setSkillFilter,
    updateAgentSetting: handleUpdateAgentSetting,
    restartConfiguredAgent: handleRestartConfiguredAgent,
    recoverAgent: handleRecoverAgent,
    pruneLogs: handlePruneLogs,
  };
}
