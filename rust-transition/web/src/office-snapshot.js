// One snapshot and one request per data source in a browser tab.
export function createOfficeSnapshot(read, { maxAge, fallback = maxAge, now = Date.now, idle = (_value) => false }) {
  const listeners = new Set();
  let value;
  let updatedAt = -Infinity;
  let revision = 0;
  let pending;
  let timer;
  let changeTimer;

  function get(maxAgeMs = maxAge) {
    if (pending) return pending;
    if (now() - updatedAt < maxAgeMs) return Promise.resolve(value);
    pending = Promise.resolve().then(async () => {
      let startedAt;
      let next;
      let attempts = 0;
      do {
        // Allow one immediate retry, then coalesce changes between reads.
        if (++attempts > 2) await new Promise(resolve => setTimeout(resolve, 100));
        startedAt = revision;
        next = await read();
      } while (startedAt !== revision);
      value = next;
      updatedAt = now();
      for (const notify of listeners) notify(value);
      return value;
    }).catch(error => {
      updatedAt = -Infinity;
      throw error;
    }).finally(() => {
      pending = undefined;
    });
    return pending;
  }

  // Only periodic readers can reuse a quiet snapshot for up to a minute.
  // Events invalidate it immediately, including during an outstanding read.
  function background(maxAgeMs = maxAge) {
    return get(value !== undefined && idle(value) ? 60000 : maxAgeMs);
  }

  function invalidate() {
    updatedAt = -Infinity;
    revision++;
    if (listeners.size && !pending && !changeTimer) {
      changeTimer = setTimeout(() => {
        changeTimer = undefined;
        void get().catch(() => {});
      }, 100);
    }
  }

  function watch(notify) {
    listeners.add(notify);
    if (value !== undefined) notify(value);
    void get().catch(() => {});
    if (listeners.size === 1) {
      timer = setInterval(() => {
        if (!globalThis.document?.hidden) void background(0).catch(() => {});
      }, fallback);
    }
    return () => {
      listeners.delete(notify);
      if (listeners.size === 0) {
        clearInterval(timer);
        clearTimeout(changeTimer);
        changeTimer = undefined;
      }
    };
  }

  return { get, background, invalidate, watch };
}
