/**
 * Backend-driven provider capabilities cache.
 *
 * Replaces hardcoded frontend provider-name arrays (`["claude"]`) with the
 * authoritative capabilities list served by `/api/v1/providers`.
 */

const capabilitiesByProvider = new Map();
const SUPPORTED_OFFICE_PROVIDERS = new Set(['opencode', 'antigravity']);
const listeners = new Set();
let lastLoadedAt = 0;
let inFlight = null;

function notify() {
  for (const fn of [...listeners]) {
    try {
      fn(capabilitiesByProvider);
    } catch {}
  }
}

export function applyProviderCapabilities(list) {
  if (!Array.isArray(list)) return false;
  capabilitiesByProvider.clear();
  for (const entry of list) {
    if (
      entry &&
      typeof entry.id === 'string' &&
      SUPPORTED_OFFICE_PROVIDERS.has(entry.id.trim().toLowerCase())
    ) {
      capabilitiesByProvider.set(entry.id.trim().toLowerCase(), entry);
    }
  }
  lastLoadedAt = Date.now();
  notify();
  return true;
}

export function resetProviderCapabilitiesForTests() {
  capabilitiesByProvider.clear();
  lastLoadedAt = 0;
  inFlight = null;
}

export function getProviderCapabilities(provider) {
  const key = typeof provider === 'string' ? provider.trim().toLowerCase() : '';
  return key ? capabilitiesByProvider.get(key) ?? null : null;
}

/**
 * Returns the primary installed/available provider from `/api/v1/providers`
 * (preferring providers with a detected CLI binary), or `fallback` before
 * capabilities have been loaded. Never silently falls back to `'claude'`.
 */
export function defaultProvider(fallback = 'opencode') {
  for (const entry of capabilitiesByProvider.values()) {
    if (entry?.detectedVersion != null && entry.id) return entry.id;
  }
  const first = capabilitiesByProvider.values().next().value;
  if (first?.id) return first.id;
  return fallback;
}

/**
 * Resolves the effective provider from an explicit agent/override, config
 * (`godProvider`), or backend-detected default provider.
 */
export function resolveProvider(explicit, config = null, agent = null, fallback = 'opencode') {
  for (const candidate of [explicit, agent?.spawnedProvider, agent?.provider, config?.godProvider]) {
    const normalized = typeof candidate === 'string' ? candidate.trim().toLowerCase() : '';
    if (SUPPORTED_OFFICE_PROVIDERS.has(normalized)) {
      return normalized;
    }
  }
  return SUPPORTED_OFFICE_PROVIDERS.has(fallback) ? defaultProvider(fallback) : defaultProvider();
}

export function subscribeProviderCapabilities(listener) {
  if (typeof listener !== 'function') return () => {};
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export async function refreshProviderCapabilities(force = false) {
  if (!force && inFlight) return inFlight;
  if (!force && lastLoadedAt > 0 && Date.now() - lastLoadedAt < 30_000) {
    return false;
  }
  const bridge = globalThis.cth;
  const load = async () => {
    try {
      let data = null;
      if (typeof bridge?.providersList === 'function') {
        data = await bridge.providersList();
      } else if (typeof fetch === 'function') {
        const res = await fetch('/api/v1/providers', { cache: 'no-store' });
        if (res.ok) data = await res.json();
      }
      if (Array.isArray(data?.capabilities)) {
        return applyProviderCapabilities(data.capabilities);
      }
      return false;
    } catch {
      return false;
    } finally {
      inFlight = null;
    }
  };
  inFlight = load();
  return inFlight;
}

/**
 * Whether a provider supports accepting mid-turn PTY input cleanly without
 * corrupting an active turn (driven by `ProviderAdapter::supportsMidTurnInput`).
 */
export function supportsMidTurnInput(provider) {
  const caps = getProviderCapabilities(provider);
  if (caps) return caps.supportsMidTurnInput === true;
  return provider === 'claude';
}

/**
 * Whether force-compact (`/compact` after quiet stall) is supported for this
 * provider (`ProviderAdapter::supportsForceCompact`).
 */
export function supportsForceCompact(provider) {
  const caps = getProviderCapabilities(provider);
  if (caps) return caps.supportsForceCompact === true;
  return provider === 'claude';
}

if (typeof window !== 'undefined') {
  void refreshProviderCapabilities(true);
}
