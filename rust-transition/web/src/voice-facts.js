// Match the shared memory index. Office creates a heading at agent startup.
export function hasVoiceNotes(text) {
  return text.split("\n").some(line => line.trim() && !line.trimStart().startsWith("#"));
}

// Voice reads distinguish an unavailable API response from a confirmed empty floor.
export async function readVoiceFloor(api) {
  const [directory, snapshot] = await Promise.all([
    api.hiveAgentDirectory({ fresh: true }),
    api.voiceStatus?.(),
  ]);
  if (!Array.isArray(directory?.agents) || directory.ok === false) {
    throw new Error("the live directory is unavailable");
  }
  const live = new Map();
  for (const row of snapshot?.agents ?? []) live.set(row.id, row);
  const agents = directory.agents.filter(agent => agent?.id).map(agent => {
    const row = live.get(agent.id);
    if (agent.archived) return agent;
    if (!row) return api.voiceStatus ? { ...agent, status: "unknown" } : agent;
    return { ...agent, status: row.status || agent.status, phase: row.phase,
      stopped: row.status === "stopped" || row.status === "sleeping" };
  });
  const tasks = snapshot?.coordination?.ledgerAvailable && Array.isArray(snapshot.tasks)
    ? snapshot.tasks : null;
  return { ...directory, agents, tasks, active: agents.filter(agent => !agent.archived && !agent.stopped) };
}

export async function readVoiceTasks(api, includeArchive = false) {
  const [board, archive] = await Promise.all([
    api.hiveTasks({ fresh: true }),
    includeArchive ? api.hiveTasksArchive({ fresh: true }) : null,
  ]);
  if (!Array.isArray(board?.tasks) || board.ok === false) {
    throw new Error("the task board is unavailable");
  }
  const current = board.tasks.filter(task => task && typeof task === "object");
  if (!includeArchive) return current;
  if (!Array.isArray(archive?.tasks) || archive.ok === false) {
    throw new Error("the task archive is unavailable");
  }
  const tasks = new Map();
  for (const task of [...archive.tasks, ...current]) {
    if (task && typeof task === "object") tasks.set(task.id || Symbol(), task);
  }
  return [...tasks.values()];
}

export function latestCompletedTask(tasks) {
  let latest = null;
  for (const task of tasks) {
    if (!task || task.status !== "done") continue;
    for (const value of [task.doneAt, task.completedAt]) {
      const timestamp = typeof value === "number" ? value : typeof value === "string" ? Date.parse(value) : NaN;
      if (Number.isFinite(new Date(timestamp).getTime()) && (!latest || timestamp > latest.timestamp)) {
        latest = { task, timestamp };
      }
    }
  }
  return latest;
}

// An explicit ID can address a historical record. A spoken name usually refers
// to the current resident, even when an older namesake appears first.
export function resolveVoiceAgent(agents, query) {
  const key = String(query || "").trim().toLowerCase();
  if (!key) throw new Error("Please specify an agent.");
  const exact = agents.find(a => a.id.toLowerCase() === key);
  if (exact) return exact;
  const name = a => (a.name || "").toLowerCase();
  let matches = agents.filter(a => name(a) === key);
  if (!matches.length) matches = agents.filter(a => name(a).startsWith(key) || a.id.toLowerCase().startsWith(key));
  for (const group of [matches.filter(a => !a.archived && !a.stopped), matches.filter(a => !a.archived), matches]) {
    if (group.length > 1) throw new Error("Ambiguous agent name. Please specify the agent ID.");
    if (group.length) return group[0];
  }
  throw new Error("No matching agent in the directory.");
}

export function voiceTaskStatus(task) {
  return task.stoppedAt ? "stopped" : task.stopPending ? "stopping" : task.status;
}

export function voiceAssignments(floor, agentId = "") {
  if (!floor.tasks) return null;
  return floor.tasks.filter(t => t.status !== "done" && (!agentId || t.assignee === agentId)).map(t => ({
    id: t.id, title: t.title, status: voiceTaskStatus(t), assignee: t.assignee,
    owner: floor.agents.find(a => a.id === t.assignee)?.name || t.assignee || "unassigned",
  }));
}

export function voiceUsage(snapshot) {
  if (!Array.isArray(snapshot?.usage)) throw new Error("telemetry is unavailable");
  return snapshot.usage.filter(row => row?.input > 0 || row?.output > 0);
}

export function voiceMailQuery(agentId, messageId, limit) {
  // Live models sometimes fill an omitted optional ID with a literal placeholder.
  const id = /^(none|null|undefined)$/i.test(messageId) ? "" : messageId;
  return id ? { agentId, id, strict: true } : { agentId, limit, strict: true };
}

export function findVoiceTask(cards, query) {
  const key = String(query || "").trim().toLowerCase();
  if (!key) return undefined;
  const ids = cards.filter(t => t.id?.toLowerCase() === key);
  const matches = ids.length ? ids : cards.filter(t => t.id && t.title?.trim().toLowerCase() === key);
  if (matches.length > 1) throw new Error("Ambiguous task title. Please specify the task ID.");
  return matches[0];
}
