import { readVoiceFloor, readVoiceTasks, voiceTaskStatus } from "./voice-facts.js";

// Subscribe only for the life of a call. Office events invalidate snapshots,
// so a reconnect, a repeated event or an unavailable read cannot replay history.
export function watchVoiceUpdates(api, subscribe, readBlockers, { completion, blocker, floor, waited, delegation }) {
  const off = [];
  let closed = false;
  function observe(channels, read, change, includeFirst = false) {
    let previous;
    let busy = false;
    let dirty = false;
    async function refresh() {
      if (closed) return;
      if (busy) { dirty = true; return; }
      busy = true;
      do {
        dirty = false;
        const current = await read().catch(() => null);
        if (closed || !current) continue;
        const before = previous;
        previous = current;
        if (before || includeFirst) change(before ?? current, current);
      } while (dirty && !closed);
      busy = false;
    }
    for (const name of channels) off.push(subscribe(name, refresh));
    void refresh();
    return refresh;
  }

  if (delegation) {
    let receipt;
    off.push(subscribe("voice:delegated", entry => { receipt = entry.id; }));
    observe(["voice:delegated", "queue:changed", "delivery:updated", "office:resync"], async () => {
      if (!receipt) return null;
      const result = await api.voiceDelegation(receipt);
      return result?.ok && result.queueId === receipt ? result : null;
    }, (before, current) => {
      if (current.delivery === "queued" || current.delivery === "delivering") return;
      if (before.queueId !== current.queueId || before.delivery !== current.delivery) delegation(current);
    });
  }

  // One deadline per requested card, scoped to this call. Reuse task events
  // instead of polling or keeping a provider tool call (and the mic) blocked.
  const watches = new Map();
  function outcome(task) {
    const status = voiceTaskStatus(task);
    if (!["done", "stopped", "cancelled", "canceled", "failed"].includes(status)) return "";
    return [task.title || task.id, status, task.summary || task.result].filter(Boolean).join(" ");
  }
  function finish(id, message) {
    clearTimeout(watches.get(id));
    watches.delete(id);
    if (!closed) waited(message);
  }
  let refreshTasks;
  if (completion || waited) {
    refreshTasks = observe(["hive:tasksChanged", "office:resync"], () => readVoiceTasks(api), (before, tasks) => {
      const done = new Set(before.filter(t => t.status === "done").map(t => t.id));
      const finished = tasks.filter(t => t.status === "done" && !done.has(t.id) && !watches.has(t.id));
      if (completion && finished.length) completion(finished.map(t => t.title || t.id).join(", "));
      for (const [id, timer] of watches) {
        const task = tasks.find(t => t.id === id);
        if (task) {
          const message = outcome(task);
          if (message) finish(id, message);
        } else {
          void readVoiceTasks(api, true).then(rows => {
            if (watches.get(id) !== timer) return;
            const found = rows.find(t => t.id === id);
            if (!found) finish(id, "The watched task left the board.");
            else if (outcome(found)) finish(id, outcome(found));
          }).catch(() => {});
        }
      }
    }, true);
  }
  async function waitFor(query, seconds = 120) {
    if (!waited || !query || !Number.isInteger(seconds) || seconds < 1 || seconds > 600)
      throw new Error("Specify a task and a wait from 1 to 600 seconds.");
    const tasks = await readVoiceTasks(api, true);
    const key = query.toLowerCase();
    const exact = tasks.find(t => t.id?.toLowerCase() === key);
    const matches = exact ? [exact] : tasks.filter(t => t.title?.toLowerCase() === key || t.correlationId === query);
    if (matches.length !== 1 || !matches[0].id) throw new Error("Specify a unique task ID or title.");
    if (closed) throw new Error("Voice call ended.");
    const [task] = matches;
    const message = outcome(task);
    if (message) return message;
    const name = task.title || task.id;
    clearTimeout(watches.get(task.id));
    watches.set(task.id, setTimeout(() => finish(task.id, "Timed out waiting for " + name), seconds * 1000));
    void refreshTasks();
    return `Watching ${name} for up to ${seconds} seconds during this call.`;
  }
  if (blocker) {
    observe(["hive:tasksChanged", "hive:agentHold", "system:flowHealth"], readBlockers, (before, rows) => {
      const known = new Set(before.map(b => b.id));
      const fresh = rows.filter(b => b.kind !== "quota" && !known.has(b.id));
      if (fresh.length) blocker(fresh.map(b => [b.agentId, b.title, b.detail].filter(Boolean).join(" ")).join(". "));
    });
  }
  if (floor) {
    observe(["hive:agentHired", "hive:agentSpawned", "hive:agentExited", "hive:agentArchived",
      "hive:agentSlept", "hive:registryChanged", "office:resync"], async () => {
      const { agents } = await readVoiceFloor(api);
      if (agents.some(a => !a.archived && a.status === "unknown")) return null;
      return new Map(agents.map(a => [a.id, (a.name || a.id) + " " + (a.archived ? "archived" : a.status)]));
    }, (before, current) => {
      const changes = [];
      for (const [id, state] of current) if (before.get(id) !== state) changes.push(state);
      if (changes.length) floor(changes.join(", "));
    });
  }
  return Object.assign(() => {
    closed = true;
    for (const timer of watches.values()) clearTimeout(timer);
    watches.clear();
    for (const unsubscribe of off) unsubscribe();
  }, { waitFor });
}
