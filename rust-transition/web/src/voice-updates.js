import { readVoiceFloor, readVoiceTasks } from "./voice-facts.js";

// Subscribe only for the life of a call. Office events invalidate snapshots,
// so a reconnect, a repeated event or an unavailable read cannot replay history.
export function watchVoiceUpdates(api, subscribe, readBlockers, { completion, blocker, floor }) {
  const off = [];
  let closed = false;
  function observe(channels, read, change) {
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
        if (before) change(before, current);
      } while (dirty && !closed);
      busy = false;
    }
    for (const name of channels) off.push(subscribe(name, refresh));
    void refresh();
  }

  if (completion) {
    observe(["hive:tasksChanged"], () => readVoiceTasks(api), (before, tasks) => {
      const done = new Set(before.filter(t => t.status === "done").map(t => t.id));
      const finished = tasks.filter(t => t.status === "done" && !done.has(t.id));
      if (finished.length) completion(finished.map(t => t.title || t.id).join(", "));
    });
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
  return () => {
    closed = true;
    for (const unsubscribe of off) unsubscribe();
  };
}
