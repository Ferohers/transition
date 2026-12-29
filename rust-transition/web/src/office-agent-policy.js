/**
 * Standalone Pro-view office agent row, engine allow-list, auto-open, and
 * model selection policy helpers extracted from the frontend bundle.
 */

export const VM_ENGINES = ['opencode', 'antigravity'];

export function isVmEngine(value) {
  return typeof value === 'string' && VM_ENGINES.includes(value);
}

export function shouldAutoOpenHive(cfg) {
  return Boolean(
    cfg?.onboardingComplete &&
      cfg?.openLastHiveOnLaunch === true &&
      typeof cfg?.harnessHome === 'string' &&
      cfg.harnessHome.trim() !== '',
  );
}

// A completed setup opens its floor immediately. Later config updates must
// preserve the current floor selection, including a missing workspace.
export function onboardingTransition(completed, config) {
  if (!config || typeof config !== 'object' ||
      !('harnessHome' in config || 'onboardingComplete' in config)) return 'ignore';
  if (completed && config.onboardingComplete === false) return 'ignore';
  return !completed && config.onboardingComplete ? 'open' : 'update';
}

export function isStoppedAgent(agent) {
  return agent?.stopped === true || agent?.status === 'stopped';
}

// Keep the in-memory archive as small as the saved roster.
export function rosterAgent({ recentAssistantText, recentTextTs, blockReason, contextTokens, contextLimit, seedPrompt, exit, ...rest }) {
  return rest;
}

export function archivedAgent(agent) {
  return Object.assign(rosterAgent(agent), {
    archived: true, status: 'idle', action: 'archived',
    ptyId: undefined, carrying: undefined, currentStation: undefined,
  });
}

const RAIL_SEEN_KEY = 'cth.proRail.seen';
let seen;

export function railSeen() {
  if (seen) return seen;
  seen = { opened: {}, done: {} };
  try {
    const saved = JSON.parse(window.localStorage.getItem(RAIL_SEEN_KEY) || 'null');
    if (saved?.opened && typeof saved.opened === 'object') {
      for (const [id, at] of Object.entries(saved.opened)) if (typeof at === 'string') seen.opened[id] = at;
    }
    if (saved?.done && typeof saved.done === 'object') {
      for (const [id, ids] of Object.entries(saved.done)) {
        if (Array.isArray(ids)) seen.done[id] = ids.filter(value => typeof value === 'string');
      }
    }
  } catch {}
  return seen;
}

export function writeRailSeen(next) {
  seen = next;
  try { window.localStorage.setItem(RAIL_SEEN_KEY, JSON.stringify(next)); } catch {}
}

export function forgetRailSeen(id) {
  const current = railSeen();
  if (!(id in current.opened || id in current.done)) return;
  // A new opened object also invalidates an in-flight mail lookup.
  const { [id]: lastVisit, ...opened } = current.opened;
  const { [id]: completed, ...done } = current.done;
  writeRailSeen({ opened, done });
}

// Preserve a known crash or exit time. A server stop without a local
// exit event uses the same undated verdict as other restored terminals.
export function stoppedRowPatch(agent) {
  const exit = agent.exit ?? { verdict: 'stopped', at: 0 };
  return {
    stopped: true, sleeping: false, waking: false,
    status: 'idle', action: exit.verdict, exit,
  };
}

// Live events and reconnect snapshots carry the same server timestamp.
export function newerExit(current, incoming) {
  return !current || (incoming.at ?? 0) > (current.at ?? 0);
}

export function isSleepingAgent(agent) {
  if (isStoppedAgent(agent)) return false;
  return agent?.sleeping === true || agent?.status === 'sleeping';
}

export function agentMissingPty(agent, livePtyIds) {
  return Boolean(agent.ptyId && !livePtyIds.has(agent.ptyId) &&
    !agent.isGod && !agent.isAssistant && !isStoppedAgent(agent) && !isSleepingAgent(agent));
}

export function rowIsDown(agent) {
  return isStoppedAgent(agent) || isSleepingAgent(agent) || !agent?.ptyId || !!agent?.exit;
}

// Live updates arrive over the event stream. The fallback also restores the
// last known usage of sleeping residents, once per inactive terminal.
export function contextPoller(getState, read) {
  const restored = new Map();
  let busy = false, disposed = false;
  async function poll() {
    if (busy || disposed) return;
    busy = true;
    try {
      const { agents } = getState();
      const inactive = new Set(agents.filter(rowIsDown).map(a => a.id));
      for (const id of restored.keys()) if (!inactive.has(id)) restored.delete(id);
      for (const agent of agents) {
        if (disposed) break;
        const { id, ptyId } = agent;
        if (!ptyId || agent.contextLimit !== undefined || restored.get(id) === ptyId) continue;
        let snapshot;
        try { snapshot = await read(id); } catch { continue; }
        if (disposed || !snapshot) continue; // A failed request can retry.
        const { agents: current, updateAgent } = getState();
        const live = current.find(a => a.id === id);
        if (live?.ptyId !== ptyId || live.contextLimit !== undefined ||
            rowIsDown(live) !== inactive.has(id)) continue;
        if (inactive.has(id)) restored.set(id, ptyId);
        const { tokens, limit } = snapshot.context ?? {};
        if (!Number.isFinite(tokens)) continue;
        const capacity = limit > 0 ? limit : /1m/i.test(live.model ?? '') || tokens > 200000 ? 1000000 : 200000;
        const progress = Math.max(0, Math.min(8, Math.round(tokens / capacity * 8)));
        updateAgent(id, { contextTokens: tokens, progress, ...(limit > 0 ? { contextLimit: limit } : {}) });
      }
    } finally {
      busy = false;
    }
  }
  return { poll, dispose() { disposed = true; restored.clear(); } };
}

// Activity updates may arrive after the terminal has exited.
export function runningAgent(agent) {
  return !rowIsDown(agent) && !agent.onHold && !agent.backupPaused &&
    (isFloorWorking(agent.status) || agent.status === 'typing' || agent.status === 'compacting');
}

export function exitDetail(exit, now, ageWord, t) {
  const age = Number.isFinite(exit.at) && exit.at > 0 ? ageWord(exit.at, now) : '';
  const label = age === 'now' ? t('triggerHistory.justNow') : age;
  if (exit.verdict !== 'crashed') return label;
  const code = exit.signal ? 'signal ' + exit.signal : 'exit ' + (exit.exitCode ?? '?');
  if (!age) return code;
  return age === 'now' ? code + ' · ' + label : t('pro.rail.crashedWith', { code, age });
}

export function isFloorWorking(status) {
  return status === 'working' || status === 'thinking';
}

// Status and activity can arrive in separate updates. Keep a specific activity
// when present, and use the current status for a missing or stale generic label.
export function floorActivityLabel(status, action, translate, statusLabel) {
  const text = action?.trim();
  const generic = text?.toLowerCase();
  const staleIdle = isFloorWorking(status) && (!text || generic === 'idle');
  const staleWorking = status === 'idle' && isFloorWorking(generic);
  if (staleIdle || staleWorking) {
    return statusLabel(status);
  }
  return text ? translate(text) : '';
}

// Add Agent stores the working folder name as the default project label.
export function sidebarProjectLabel(agent, officeHome) {
  const label = (agent.project ?? '').trim();
  if (!label || !agent.cwd) return label;

  const normalizedPath = (value) => value.replaceAll('\\', '/').replace(/\/+$/, '');
  const cwd = normalizedPath(agent.cwd);
  // A mounted home may have a different prefix. Older automatic folders
  // sit directly under projects. Require the generated ID and folder to agree.
  const generated = label === agent.id && /-[a-z0-9]{8}$/.test(label);
  if (generated && cwd.endsWith('/hive/projects/agents/' + label)) return '';
  if (!officeHome) return label;
  const projects = normalizedPath(officeHome) + '/hive/projects/';
  if (generated && cwd === projects + label) return '';
  const managedRoot = projects + 'agents/';
  if (!cwd.startsWith(managedRoot)) return label;

  const [folder] = cwd.slice(managedRoot.length).split('/');
  return label === folder ? '' : label;
}

// Display and drag order must use the same groups. In flat mode one unnamed
// group preserves the incoming order and ignores saved project folds.
export function groupAgentsByProject(ordered, officeHome, enabled = true) {
  const pinned = [];
  const byKey = new Map();
  for (const agent of ordered) {
    if (agent.isGod) {
      pinned.push(agent);
      continue;
    }
    const label = enabled ? sidebarProjectLabel(agent, officeHome) : '';
    const key = label.toLowerCase();
    const group = byKey.get(key);
    if (group) group.agents.push(agent);
    else byKey.set(key, { key, label, agents: [agent] });
  }
  const unassigned = byKey.get('');
  byKey.delete('');
  const groups = [...byKey.values()];
  if (unassigned) groups.push(unassigned);
  return { pinned, groups };
}

export function startedRowPatch(agent, rec) {
  if (!rowIsDown(agent)) return null;
  return {
    ptyId: rec.ptyId ?? rec.id,
    exit: undefined,
    sleeping: false,
    stopped: false,
    waking: false,
    neverStarted: undefined,
    archived: false,
    status: 'idle',
    action: 'starting up',
    recentTextTs: Date.now(),
    ...(rec.command ? { command: rec.command } : {}),
    ...(rec.model ? { model: rec.model } : {}),
    ...(rec.provider ? { provider: rec.provider } : {}),
    ...(rec.cwd ? { cwd: rec.cwd } : {}),
    ...(rec.worktreePath ? { worktreePath: rec.worktreePath } : {}),
  };
}

export function officeProviderPresets(presets) {
  return (presets ?? []).filter((preset) => isVmEngine(preset.id));
}

export function createModelSelectionHelpers({
  AGENT_PROVIDER_PRESETS,
  catalogProviders,
  modelsForProvider,
  modelLabel,
}) {
  const OFFICE_PROVIDER_PRESETS = officeProviderPresets(AGENT_PROVIDER_PRESETS);

  function modelWord(provider, model) {
    return modelLabel(provider, model, catalogProviders());
  }

  function agentModels(provider) {
    const resolved =
      provider && provider !== 'custom'
        ? provider
        : Object.keys(catalogProviders())[0] || '';
    return modelsForProvider(resolved);
  }

  function modelProvidersForAgent(isGod = false) {
    return officeProviderPresets(AGENT_PROVIDER_PRESETS).filter(
      (preset) => preset.supportsModel && (!isGod || preset.canReceiveInbox),
    );
  }

  return {
    OFFICE_PROVIDER_PRESETS,
    modelWord,
    agentModels,
    modelProvidersForAgent,
  };
}

// Rust owns the lifecycle. Preserve the existing coarse statuses used by controls.
const phases = {
  thinking: ['working', 'Thinking'],
  writingCommand: ['working', 'Writing command'],
  executing: ['working', 'Executing'],
  stalled: ['working', 'Possibly stalled'],
  waitingHuman: ['waiting', 'Waiting for you'],
  waitingAgent: ['waiting', 'Waiting for agent'],
  idle: ['idle', 'Idle'],
  compacting: ['compacting', 'Compacting'],
};

export function phasePatch(phase, isGod) {
  if (!Object.hasOwn(phases, phase)) return null;
  const [status, action] = phases[phase];
  return { status: phase === 'waitingHuman' && isGod ? 'blocked' : status, action };
}

export function phaseLabel(status, action, t) {
  for (const [phase, [expected, label]] of Object.entries(phases)) {
    if (action === label && (expected === status || (phase === 'waitingHuman' && status === 'blocked'))) {
      return t('pro.activity.' + phase, { defaultValue: label });
    }
  }
  return undefined;
}

export function detailsActivityText(agent, last, describe) {
  const role = agent.description?.trim();
  const assistant = agent.recentAssistantText?.trim();
  if (assistant && assistant !== role) return assistant;
  const activity = last ? describe(last)?.trim() : null;
  return activity && activity !== role ? activity : null;
}

/** @typedef {{skillId: string, atMs: number}} SkillLoad */

/** @param {SkillLoad[]} history */
export function recentSkillLoads(history) {
  const seen = new Set();
  return history
    .filter(item => typeof item?.skillId === 'string' && item.skillId &&
      Number.isFinite(item.atMs) && Number.isFinite(new Date(item.atMs).getTime()))
    .sort((a, b) => b.atMs - a.atMs)
    .filter(item => {
      if (seen.has(item.skillId)) return false;
      seen.add(item.skillId);
      return true;
    })
    .slice(0, 5);
}

/**
 * @param {{
 *   agentSkillHistory(id: string): Promise<SkillLoad[]>,
 *   onAgentSkillHistoryChanged(fn: (event: {agentId?: string}) => void): () => void
 * }} api
 * @param {string} agentId
 * @param {(snapshot: {agentId: string, rows: SkillLoad[] | null}) => void} publish
 */
export function watchRecentSkillLoads(api, agentId, publish) {
  let request = 0;
  async function refresh() {
    const next = ++request;
    let history;
    try {
      history = await api.agentSkillHistory(agentId);
    } catch {
      // Unavailable history is distinct from an empty list.
    }
    if (next === request) {
      publish({ agentId, rows: Array.isArray(history) ? recentSkillLoads(history) : null });
    }
  }
  const unsubscribe = api.onAgentSkillHistoryChanged(({ agentId: changed } = {}) => {
    if (changed === agentId) void refresh();
  });
  void refresh();
  return () => {
    request++;
    unsubscribe();
  };
}
