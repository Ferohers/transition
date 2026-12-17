/**
 * Reactive state store backing the Advance Tab and header health indicator.
 */

import {
  getFlowHealth,
  getAgentOverview,
  getHealthMetrics,
  getProviders,
  getRoster,
  getConfig,
  getSkills,
  invalidateSkillInventory,
  getSkillProposals,
  checkSkillUpdates as fetchSkillUpdates,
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

/** @param {{onRoleApplied?: (agentId: string, card: unknown) => void}} [options] */
export function createDiagnosticsStore({ onRoleApplied } = {}) {
  const state = {
    open: false,
    loading: false,
    error: null,
    snapshot: null,
    flowUnavailable: false,
    providers: null,
    rosterAgents: [],
    config: null,
    skills: [],
    skillProposals: [],
    skillUpdateCheck: null,
    skillUpdateError: null,
    checkingSkillUpdates: false,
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
  let unsubscribeResync = null;
  let inFlightPoll = false;
  let agentObserver = null;
  let agentRequest = null;

  async function refreshAgents() {
    if (!agentObserver || globalThis.document?.visibilityState === 'hidden') return;
    agentRequest?.abort();
    const request = agentRequest = new AbortController();
    try {
      const sample = await getAgentOverview(AbortSignal.any([request.signal, AbortSignal.timeout(10000)]));
      if (request === agentRequest) agentObserver(sample);
    } catch {
      if (request === agentRequest) agentObserver(null);
    } finally {
      if (request === agentRequest) agentRequest = null;
    }
  }

  function watchAgents(observer) {
    agentObserver = observer;
    void refreshAgents();
    return () => {
      if (agentObserver !== observer) return;
      agentRequest?.abort();
      agentRequest = agentObserver = null;
    };
  }

  function applyFlowSnapshot(flow) {
    if (!Array.isArray(flow?.nodes)) return markUnavailable(state.snapshot);
    if (flow.generatedAtMs < state.snapshot?.generatedAtMs) return false;
    const recovered = state.flowUnavailable;
    state.flowUnavailable = false;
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
    return recovered || prevSig !== nextSig;
  }

  function markUnavailable(previous) {
    if (previous !== state.snapshot || state.flowUnavailable) return false;
    state.flowUnavailable = true;
    return true;
  }

  async function pollFlowQuiet(summaryOnly = false) {
    if (!summaryOnly) void refreshAgents();
    if (inFlightPoll || state.loading) return;
    inFlightPoll = true;
    const previous = state.snapshot;
    try {
      // The sidebar needs severity changes, not the graph or inventory on every tick.
      if (summaryOnly && previous && !state.flowUnavailable) {
        const metrics = await getHealthMetrics();
        if (state.snapshot !== previous) return;
        if (!metrics?.ok) throw new Error('Health metrics unavailable');
        const level = previous.nodes.find(n => n.id === 'queue_dag')?.metrics?.coordination?.level;
        if (level === metrics.coordination?.level) return;
      }
      const [flow, skillProposals] = await Promise.all([
        getFlowHealth(),
        state.open ? getSkillProposals().catch(() => null) : null,
      ]);
      const proposalsChanged = Array.isArray(skillProposals)
        && JSON.stringify(skillProposals) !== JSON.stringify(state.skillProposals);
      if (proposalsChanged) state.skillProposals = skillProposals;
      if (applyFlowSnapshot(flow) || proposalsChanged) {
        emit();
      }
    } catch {
      if (markUnavailable(previous)) emit();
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

  async function refresh({ includeCatalog = false, refreshInventory = false } = {}) {
    void refreshAgents();
    if (refreshInventory) invalidateSkillInventory();
    const previous = state.snapshot;
    state.loading = true;
    emit();
    try {
      const [flow, prov, roster, cfg, skills, builtins, proposals] = await Promise.all([
        getFlowHealth(),
        getProviders().catch(() => state.providers),
        getRoster().catch(() => null),
        getConfig().catch(() => state.config),
        getSkills().catch(() => state.skills),
        getMcpBuiltins().catch(() => null),
        getSkillProposals().catch(() => null),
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
      if (Array.isArray(proposals)) state.skillProposals = proposals;
      if (builtins && Array.isArray(builtins.entries)) state.mcpBuiltins = builtins.entries;
      state.error = null;
      if (includeCatalog || state.roleTemplates.length === 0) {
        const roles = await getProTemplates().catch(() => null);
        if (Array.isArray(roles)) {
          state.roleTemplates = roles;
          if (!state.selectedRoleTemplateId && roles.length > 0) {
            state.selectedRoleTemplateId = roles[0].id;
          }
        }
      }
    } catch (err) {
      markUnavailable(previous);
      state.error = String(err?.message || err);
    } finally {
      state.loading = false;
      emit();
    }
  }

  async function checkSkillUpdates() {
    if (state.checkingSkillUpdates) return;
    state.checkingSkillUpdates = true;
    state.skillUpdateError = null;
    emit();
    try {
      const result = await fetchSkillUpdates();
      if (!Number.isFinite(result?.checkedAtMs) || !Array.isArray(result?.skills)) {
        throw new Error('The publisher check returned an invalid result.');
      }
      state.skillUpdateCheck = result;
    } catch (err) {
      state.skillUpdateError = String(err?.message || err);
    } finally {
      state.checkingSkillUpdates = false;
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
      if (res?.ok && res.card) onRoleApplied?.(agent.id, res.card);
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
    const previous = state.snapshot;
    void getFlowHealth().then((flow) => {
      if (applyFlowSnapshot(flow)) emit();
    }).catch(() => { if (markUnavailable(previous)) emit(); });
    unsubscribeWs = subscribeFlowHealth((payload) => {
      if (applyFlowSnapshot(payload)) {
        emit();
      }
    });
    unsubscribeResync = window.cth?.onOfficeResync?.(() => void pollFlowQuiet());
    pollTimer = setInterval(() => {
      if (globalThis.document?.visibilityState !== 'hidden') void pollFlowQuiet(!state.open);
    }, 15000);
  }

  function stop() {
    agentRequest?.abort();
    agentRequest = agentObserver = null;
    if (pollTimer) clearInterval(pollTimer);
    if (typeof unsubscribeWs === 'function') unsubscribeWs();
    unsubscribeResync?.();
  }

  function setOpen(next) {
    const nextOpen = !!next;
    if (state.open === nextOpen) return;
    state.open = nextOpen;
    if (state.open) void refresh({ includeCatalog: true });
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
    watchAgents,
    checkSkillUpdates,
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
