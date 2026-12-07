// Voice reads distinguish an unavailable API response from a confirmed empty floor.
export async function readVoiceFloor(api) {
  const directory = await api.hiveAgentDirectory({ fresh: true });
  if (!Array.isArray(directory?.agents) || directory.ok === false) {
    throw new Error("the live directory is unavailable");
  }
  const agents = directory.agents.filter(agent => agent && typeof agent.id === "string");
  return { ...directory, agents, active: agents.filter(agent => !agent.archived && !agent.stopped) };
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
