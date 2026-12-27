/**
 * Task-board ledger projection & office-queue display helpers.
 * Extracted from legacy web bundle for zero-dependency unit testing.
 */

export const TASK_STATUSES = ['todo', 'doing', 'blocked', 'done'];
export const TASK_STATUS_TONE = { todo: 'outline', doing: 'ok', blocked: 'bad', done: 'muted' };
export const TASK_STATUS_LINE = {
  todo: 'var(--cth-status-thinking)',
  doing: 'var(--cth-status-working)',
  blocked: 'var(--cth-status-blocked)',
  done: 'var(--cth-ink-300)',
};

export function placedTasks(local, ledgers) {
  const out = [...local];
  for (const ledger of ledgers) {
    for (const item of ledger.tasks ?? []) {
      out.push({ ...item, officeId: ledger.officeId });
    }
  }
  return out;
}

export function placedKey(item) {
  return item.officeId ? `${item.officeId}/${item.id}` : item.id;
}

export const firstLine = (s) =>
  typeof s === 'string'
    ? s
        .split('\n')
        .map((l) => l.trim())
        .find((l) => l.length > 0) ?? ''
    : '';

export function officeQueueRows(mail, agentId, held) {
  if (!held || held.ids.length === 0) return [];
  const mine = new Map();
  for (const m of mail) {
    if (m && typeof m.id === 'string' && m.owner === agentId && m.direction === 'inbox' && !mine.has(m.id)) {
      mine.set(m.id, m);
    }
  }
  const rows = [];
  for (const id of new Set(held.ids)) {
    const m = mine.get(id);
    if (!m) continue;
    const at = Date.parse(m.created_at);
    rows.push({
      id,
      from: typeof m.from === 'string' ? m.from : '',
      text: firstLine(m.subject) || firstLine(m.body),
      at: Number.isFinite(at) ? at : 0,
    });
  }
  return rows;
}

export function createOfficeQueueSender({ isPersonAddress, parseCrossOfficeAddress }) {
  return function officeQueueSender(from, officeAgents, localName, you) {
    if (isPersonAddress(from)) return you;
    const row = officeAgents.find((a) => a.id === from);
    if (row) return row.name;
    const cross = parseCrossOfficeAddress(from);
    if (cross?.kind === 'laptop') return localName(cross.agentId) ?? cross.agentId;
    return from;
  };
}

// Readers share one flight. A task change during a read invalidates that
// response and requests one fresh read before any subscriber is notified.
export function createTaskLedgerRefresh(getApi, publish) {
  let pending;
  let invalidated = false;
  let stamp = '';
  let previous = '';

  return function refresh(fresh = false) {
    if (pending) {
      if (fresh) invalidated = true;
      return pending;
    }
    const api = getApi();
    if (!api?.hiveTasks) return Promise.resolve();
    pending = (async () => {
      let attempts = 0;
      do {
        if (++attempts > 2) await new Promise(resolve => setTimeout(resolve, 100));
        invalidated = false;
        try {
          const delta = typeof api.hiveTasksSince === 'function'
            ? await api.hiveTasksSince(stamp).catch(() => null) : null;
          if (delta && typeof delta.stamp === 'string') {
            if ((Array.isArray(delta.tasks) || Array.isArray(delta.tasks?.tasks)) && !invalidated) {
              stamp = delta.stamp;
              previous = '';
              publish(delta.tasks);
            }
          } else if (!api.isWeb || !api.hiveTasksSince || delta) {
            const snapshot = Array.isArray(delta?.tasks) ? delta : await api.hiveTasks({ fresh });
            if (!invalidated && Array.isArray(snapshot?.tasks)) {
              const next = JSON.stringify(snapshot);
              if (next !== previous) {
                previous = next;
                stamp = '';
                publish(snapshot);
              }
            }
          }
        } catch {
          // Retain the last usable ledger until the next refresh.
        }
        fresh = true;
      } while (invalidated);
    })().finally(() => { pending = undefined; });
    return pending;
  };
}
