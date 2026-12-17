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

/**
 * Removes stale or duplicated unread-inbox wake spam persisted in
 * `localStorage['cth.messageQueues']` before the React store mounts.
 */
export function scrubWakeSpamQueues(storage = globalThis?.localStorage) {
  if (!storage || typeof storage.getItem !== 'function') return false;
  try {
    const rawQueues = storage.getItem('cth.messageQueues');
    if (!rawQueues) return false;
    const parsed = JSON.parse(rawQueues);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return false;
    let changed = false;
    for (const [aid, list] of Object.entries(parsed)) {
      if (!Array.isArray(list)) continue;
      const isWakeSpam = (txt) =>
        typeof txt === 'string' &&
        txt.startsWith('You have ') &&
        txt.includes('unread hive message(s) in ') &&
        txt.includes('inbox/.done');
      const structuredWakes = list
        .filter(
          (item) =>
            typeof item?.text === 'string' &&
            item.text.startsWith('You have new hive inbox message(s)'),
        )
        .map((item) => item.text);
      const hasStructuredWake = structuredWakes.length > 0;
      let keptOneWake = false;
      const cleaned = list.filter((item) => {
        const txt = item?.text;
        if (isWakeSpam(txt)) {
          changed = true;
          if (!keptOneWake && list.length <= 5) {
            keptOneWake = true;
            return true;
          }
          return false;
        }
        if (hasStructuredWake && typeof txt === 'string' && txt.startsWith('[HIVE ')) {
          const line = txt.split('\n')[0] || '';
          const subj = line.replace(/^\[HIVE [^\]]+\]\s*/, '').trim();
          if (subj && structuredWakes.some((wt) => wt.includes(subj))) {
            changed = true;
            return false;
          }
        }
        return true;
      });
      if (cleaned.length !== list.length) {
        parsed[aid] = cleaned;
        changed = true;
      }
    }
    if (changed) {
      storage.setItem('cth.messageQueues', JSON.stringify(parsed));
    }
    return changed;
  } catch {
    return false;
  }
}

export function scrubPersistedQueues(storage = globalThis?.localStorage) {
  if (!storage || typeof storage.key !== 'function') return;
  try {
    for (let i = 0; i < storage.length; i += 1) {
      const k = storage.key(i);
      if (!k || !k.toLowerCase().includes('queue')) continue;
      const raw = storage.getItem(k);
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
        if (changed) storage.setItem(k, JSON.stringify(next));
      } else if (parsed && typeof parsed === 'object') {
        for (const [aid, list] of Object.entries(parsed)) {
          if (Array.isArray(list)) parsed[aid] = filterList(list);
        }
        if (changed) storage.setItem(k, JSON.stringify(parsed));
      }
    }
  } catch {}
}

function clearStaleQuotaBanners() {
  const candidates = document.querySelectorAll('[role="alert"], [class*="toast"], [class*="banner"], [class*="error"]');
  for (const el of candidates) {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) continue;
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
