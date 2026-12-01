/**
 * Reactive state store backing the Advance Tab and header health indicator.
 */

import {
  getFlowHealth,
  getProviders,
  getModelCatalog,
  recoverAgent,
  pruneLogs,
  subscribeFlowHealth,
} from './api-client.js';

export function createDiagnosticsStore() {
  const state = {
    open: false,
    loading: false,
    error: null,
    snapshot: null,
    providers: null,
    models: [],
    selectedNodeId: null,
    selectedTraceId: null,
    lastActionMsg: null,
  };

  const listeners = new Set();
  let pollTimer = null;
  let unsubscribeWs = null;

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
      const [flow, prov] = await Promise.all([
        getFlowHealth(),
        getProviders().catch(() => state.providers),
      ]);
      state.snapshot = flow;
      state.providers = prov;
      state.error = null;
      if (!state.selectedNodeId && Array.isArray(flow?.nodes) && flow.nodes.length > 0) {
        const unhealthy = flow.nodes.find((n) => n.level !== 'green');
        state.selectedNodeId = (unhealthy || flow.nodes[0]).id;
      }
      if (!state.selectedTraceId && Array.isArray(flow?.traces) && flow.traces.length > 0) {
        state.selectedTraceId = flow.traces[flow.traces.length - 1].traceId;
      }
      if (includeCatalog || state.models.length === 0) {
        const cat = await getModelCatalog();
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
        state.models = Array.from(new Set(extracted)).slice(0, 120);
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

  function start() {
    void refresh({ includeCatalog: true });
    unsubscribeWs = subscribeFlowHealth((payload) => {
      state.snapshot = payload;
      state.error = null;
      emit();
    });
    pollTimer = setInterval(() => {
      if (state.open) void refresh();
    }, 5000);
  }

  function stop() {
    if (pollTimer) clearInterval(pollTimer);
    if (typeof unsubscribeWs === 'function') unsubscribeWs();
  }

  function setOpen(next) {
    state.open = !!next;
    emit();
    if (state.open) void refresh();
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
    recoverAgent: handleRecoverAgent,
    pruneLogs: handlePruneLogs,
  };
}
