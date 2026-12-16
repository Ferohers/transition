// Rust holds the maintenance read lock across /startup. Separate reads can
// mix two offices or mistake a failed roster request for an empty floor.
export async function loadOfficeStartup(read) {
  for (let attempt = 0; attempt < 2; attempt++) {
    const snapshot = await read().catch(() => null);
    if (snapshot?.info && snapshot.config &&
        (snapshot.roster === null || Array.isArray(snapshot.roster?.agents))) {
      return snapshot;
    }
  }
  return null;
}

// Share the initial server snapshot, then coalesce overlapping GETs until they complete.
export function createStartupSnapshots(seed, fetchSnapshot, now = Date.now) {
  let startupUntil = now() + 3000;
  const isAsyncSeed = seed && typeof seed.then === 'function';
  let seedPromise = isAsyncSeed ? seed.catch(() => null) : null;
  const entries = new Map();
  for (const key of ['info', 'config', 'roster']) {
    entries.set(key, { value: isAsyncSeed ? undefined : seed?.[key], revision: 0, pending: null });
  }
  const ready = seedPromise ? seedPromise.then((resolved) => {
    startupUntil = now() + 3000;
    if (resolved && typeof resolved === 'object') {
      for (const key of ['info', 'config', 'roster']) {
        const entry = entries.get(key);
        if (entry.revision === 0 && entry.value === undefined && resolved[key] !== undefined) {
          entry.value = resolved[key];
        }
      }
    }
    seedPromise = null;
    return [...entries.values()].every(entry => entry.value !== undefined);
  }) : Promise.resolve(true);

  function get(key) {
    const entry = entries.get(key);
    if (entry.revision === 0 && entry.value !== undefined && now() < startupUntil) {
      return Promise.resolve(entry.value);
    }
    if (entry.revision === 0 && seedPromise) {
      return seedPromise.then((resolved) => {
        if (entry.revision === 0 && resolved && resolved[key] !== undefined) {
          entry.value = resolved[key];
          return resolved[key];
        }
        return get(key);
      });
    }
    if (entry.pending) return entry.pending;
    const revision = entry.revision;
    const pending = fetchSnapshot(key).then((value) => {
      if (entry.revision === revision) entry.value = value;
      return entry.revision === revision ? value : get(key);
    }).finally(() => {
      if (entry.pending === pending) entry.pending = null;
    });
    entry.pending = pending;
    return pending;
  }

  function invalidate(key) {
    const entry = entries.get(key);
    entry.revision++;
    entry.pending = null;
  }

  return { ready, get, peek: (key) => entries.get(key).value, invalidate };
}
