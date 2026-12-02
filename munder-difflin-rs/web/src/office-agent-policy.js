/**
 * Standalone Pro-view office agent row, engine allow-list, auto-open, and
 * model selection policy helpers extracted from the frontend bundle.
 */

export const VM_ENGINES = ['claude', 'codex', 'antigravity', 'grok', 'opencode'];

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

export function rowIsDown(agent) {
  return agent?.sleeping === true || !agent?.ptyId || !!agent?.exit;
}

export function startedRowPatch(agent, rec) {
  if (!rowIsDown(agent)) return null;
  return {
    ptyId: rec.ptyId ?? rec.id,
    exit: undefined,
    sleeping: false,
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
    return AGENT_PROVIDER_PRESETS.filter(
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
