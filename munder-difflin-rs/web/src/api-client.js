/**
 * Typed HTTP + WebSocket client helpers for Munder Difflin diagnostics,
 * provider capabilities, and two-way agent recovery.
 */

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

export function getFlowHealth() {
  return jsonFetch('/api/v1/diagnostics/flow', { cache: 'no-store' });
}

export function getProviders() {
  return jsonFetch('/api/v1/providers', { cache: 'no-store' });
}

export function getModelCatalog() {
  return jsonFetch('/api/v1/catalog/models?refresh=false', { cache: 'no-store' }).catch(() => ({ catalog: null }));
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

export function subscribeFlowHealth(onUpdate) {
  if (window.cth && typeof window.cth.onFlowHealth === 'function') {
    return window.cth.onFlowHealth((payload) => {
      if (payload && typeof payload === 'object') onUpdate(payload);
    });
  }
  return () => {};
}
