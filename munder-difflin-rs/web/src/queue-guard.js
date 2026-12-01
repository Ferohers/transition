/**
 * UI Queue & Stale Error Banner Hygiene Guard.
 *
 * 1. Scrubs leftover `/compact` or leaked boot-prompt entries from persisted browser queue state.
 * 2. Dismisses stale quota/limit banners as soon as `system:flowHealth` reports recovery.
 */

const STALE_QUOTA_PATTERNS = [
  'free usage limit reached',
  'out of free messages',
  'insufficient balance',
  'quota exhausted',
];

const STALE_QUEUE_PATTERNS = [
  '/compact',
  'you are the orchestrator',
];

function scrubPersistedQueues() {
  try {
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (!k || !k.toLowerCase().includes('queue')) continue;
      const raw = window.localStorage.getItem(k);
      if (!raw || (!raw.startsWith('{') && !raw.startsWith('['))) continue;
      const parsed = JSON.parse(raw);
      let changed = false;
      const filterList = (arr) => arr.filter((item) => {
        const text = String(item?.text ?? item?.body ?? item ?? '').toLowerCase();
        const drop = STALE_QUEUE_PATTERNS.some((p) => text.includes(p));
        if (drop) changed = true;
        return !drop;
      });
      if (Array.isArray(parsed)) {
        const next = filterList(parsed);
        if (changed) window.localStorage.setItem(k, JSON.stringify(next));
      } else if (parsed && typeof parsed === 'object') {
        for (const [aid, list] of Object.entries(parsed)) {
          if (Array.isArray(list)) parsed[aid] = filterList(list);
        }
        if (changed) window.localStorage.setItem(k, JSON.stringify(parsed));
      }
    }
  } catch {}
}

function clearStaleQuotaBanners() {
  const candidates = document.querySelectorAll('[role="alert"], [class*="toast"], [class*="banner"], [class*="error"]');
  for (const el of candidates) {
    if (el.closest('#md-advance-drawer')) continue;
    const text = (el.textContent || '').trim().toLowerCase();
    if (!text) continue;
    if (STALE_QUOTA_PATTERNS.some((pat) => text.includes(pat))) {
      el.setAttribute('data-md-cleared-quota', '1');
      el.style.display = 'none';
    }
  }
}

export function attachQueueGuard(store) {
  scrubPersistedQueues();
  let prevQuotaHealthy = null;

  return store.subscribe((st) => {
    const nodes = st.snapshot?.nodes;
    if (!Array.isArray(nodes)) return;
    const quotaNode = nodes.find((n) => n.id === 'llm_quota');
    const isHealthy = quotaNode ? quotaNode.level === 'green' : false;
    if (prevQuotaHealthy === false && isHealthy) {
      clearStaleQuotaBanners();
    }
    prevQuotaHealthy = isHealthy;
  });
}
