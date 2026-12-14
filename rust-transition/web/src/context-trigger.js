/**
 * Context window threshold & automatic `/compact` / `/clear` decision policy.
 * Extracted from legacy web bundle for zero-dependency testing.
 */

export const SMALL_WINDOW_TOKENS = 200_000;
export const LARGE_WINDOW_TOKENS = 1_000_000;
export const LARGE_CONTEXT_WINDOW = 500_000;
export const COMPACT_AWAIT_MAX_MS = 30 * 60_000;
export const TURN_END_READING_MS = 10_000;

export function windowTokens(agent) {
  if (typeof agent?.contextLimit === 'number' && Number.isFinite(agent.contextLimit) && agent.contextLimit > 0) {
    return agent.contextLimit;
  }
  return /1m/i.test(agent?.model ?? '') ? LARGE_WINDOW_TOKENS : SMALL_WINDOW_TOKENS;
}

export function barPctForWindow(windowSize, rule) {
  return windowSize >= LARGE_CONTEXT_WINDOW ? rule.minContextPctLargeWindow : rule.minContextPct;
}

export function pctToTokens(pct, windowSize) {
  if (!(pct > 0) || !(windowSize > 0)) return 0;
  return Math.round((pct * windowSize) / 100);
}

export function ruleBarTokens(rule) {
  return {
    small: pctToTokens(rule.minContextPct, SMALL_WINDOW_TOKENS),
    large: pctToTokens(rule.minContextPctLargeWindow, LARGE_WINDOW_TOKENS),
  };
}

export function barTokens(agent, rule) {
  const size = windowTokens(agent);
  return pctToTokens(barPctForWindow(size, rule), size);
}

export function hasTokenReading(agent) {
  return typeof agent?.contextTokens === 'number' && Number.isFinite(agent.contextTokens);
}

export function compactsAtTurnEnd(agent, rule) {
  return hasTokenReading(agent) && barTokens(agent, rule) > 0;
}

export function atOrOverBar(agent, rule) {
  const bar = barTokens(agent, rule);
  return bar > 0 && hasTokenReading(agent) && agent.contextTokens >= bar;
}

export function canDeliverToAgent(status, ptyQuietMs, quiesceMs, questionOpen = false, exited = false) {
  if (questionOpen) return false;
  if (exited) return false;
  if (status === 'idle' || status === 'sleeping') return true;
  if (status !== 'looping' && status !== 'compacting') return false;
  return ptyQuietMs !== null && ptyQuietMs >= quiesceMs;
}

export function contextFillPct(agent) {
  if (agent?.contextTokens === undefined || !Number.isFinite(agent.contextTokens)) return null;
  return (agent.contextTokens / windowTokens(agent)) * 100;
}

export function passesContextPressure(agent, rule) {
  const large = (agent?.contextLimit ?? 0) >= LARGE_CONTEXT_WINDOW;
  const bar = large ? rule.minContextPctLargeWindow : rule.minContextPct;
  if (!(bar > 0)) return true;
  const pct = contextFillPct(agent);
  if (pct === null) return true;
  return pct >= bar;
}

export function compactAwaited(typedAt, now) {
  return typeof typedAt === 'number' && typedAt > 0 && now - typedAt < COMPACT_AWAIT_MAX_MS;
}

export function fillRule(partial, fallback) {
  const force = typeof partial?.force === 'boolean' ? partial.force : fallback.force === true;
  return {
    enabled: partial?.enabled ?? fallback.enabled,
    everyMs: typeof partial?.everyMs === 'number' ? partial.everyMs : fallback.everyMs,
    minContextPct:
      typeof partial?.minContextPct === 'number'
        ? partial.minContextPct
        : fallback.minContextPct,
    minContextPctLargeWindow:
      typeof partial?.minContextPctLargeWindow === 'number'
        ? partial.minContextPctLargeWindow
        : fallback.minContextPctLargeWindow,
    message: typeof partial?.message === 'string' ? partial.message : fallback.message,
    ...(force ? { force: true } : {}),
  };
}

export function createContextTriggerDecider({
  inferAgentProvider,
  clearCommandForProvider,
  compactionCommandForProvider,
}) {
  return function decideContextTrigger(input) {
    const { action, rule, agents, only, asked = false } = input;
    const out = [];
    if (input.windowOnCloudOffice) return out;
    for (const a of agents) {
      if (!a.ptyId) continue;
      if (a.sleeping || a.status === 'sleeping') continue;
      if (only !== undefined && a.id !== only) continue;
      if (action === 'compact' && input.holdCompact?.(a.id)) continue;
      if (action === 'compact' && input.compactPending?.(a.id)) continue;
      if (only === undefined && action === 'compact' && compactsAtTurnEnd(a, rule)) continue;
      if (action === 'compact' && a.status !== 'idle') continue;
      if (!canDeliverToAgent(a.status, input.quietMs(a.ptyId), input.quiesceMs, input.questionOpen(a.id))) {
        continue;
      }
      const provider = inferAgentProvider(a.command, a.provider);
      const command =
        action === 'clear'
          ? clearCommandForProvider(provider, rule.message)
          : compactionCommandForProvider(provider, rule.message);
      if (!command) continue;
      if (!asked && (only !== undefined ? !atOrOverBar(a, rule) : !passesContextPressure(a, rule))) {
        continue;
      }
      const verb = command.trimStart().split(/\s+/)[0];
      const queued = input.queued(a.id);
      if (queued.some((text) => text.trimStart().startsWith(verb))) continue;
      const used = a.contextTokens ?? 0;
      if (action === 'compact' && input.lastCompactUsed[a.id] === used) continue;
      out.push(
        action === 'compact'
          ? { agentId: a.id, command, compactUsed: used, ...(rule.force === true ? { front: true } : {}) }
          : { agentId: a.id, command },
      );
    }
    return out;
  };
}
