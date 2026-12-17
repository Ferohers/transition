/**
 * Model catalog store & provider CLI command helpers.
 *
 * Keeps model lookups explicit per provider (eliminating silent `providers.claude`
 * fallbacks) and provides dependency-injected command construction helpers.
 */

export const MODEL_CATALOG_EVENT = 'cth:model-catalog';
export const SHORT_MODEL_FLAG = { codex: '-m', kimi: '-m' };

export function parseVersion(value) {
  const match = String(value ?? '')
    .trim()
    .replace(/^v/, '')
    .match(/^(\d+)\.(\d+)\.(\d+)/);
  return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

export function isNewer(candidate, current) {
  const a = parseVersion(candidate);
  const b = parseVersion(current);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i];
  }
  return false;
}

export function mergeCatalogModels(baked, remote) {
  const key = (m) => m.id ?? '';
  const named = new Set(remote.map(key));
  return [...remote, ...baked.filter((m) => !named.has(key(m)))];
}

export function offeredAtVersion(model, appVersion) {
  if (model.minAppVersion && isNewer(model.minAppVersion, appVersion)) return false;
  if (model.maxAppVersion && isNewer(appVersion, model.maxAppVersion)) return false;
  return true;
}

export function encodeProviderModel(provider, model) {
  return `${provider}:${encodeURIComponent(model ?? '')}`;
}

export function decodeProviderModel(value, presets) {
  const split = String(value ?? '').indexOf(':');
  if (split < 1) return null;
  const provider = value.slice(0, split);
  if (Array.isArray(presets) && !presets.some((preset) => preset.id === provider)) return null;
  try {
    const model = decodeURIComponent(value.slice(split + 1));
    return { provider, model: model || undefined };
  } catch {
    return null;
  }
}

export function createModelCatalogStore(bakedCatalog, appVersion = '0.5.10') {
  let current = bakedCatalog;
  let requestId = 0;

  function applyRemote(remote) {
    const providers = { ...bakedCatalog.providers };
    if (remote?.providers) {
      for (const [name, list] of Object.entries(remote.providers)) {
        providers[name] =
          (name === 'codex' || name === 'opencode' || name === 'antigravity') && Array.isArray(list) && list.length
            ? list
            : mergeCatalogModels(bakedCatalog.providers[name] ?? [], Array.isArray(list) ? list : []);
      }
    }
    const next = remote ? { version: bakedCatalog.version, providers } : bakedCatalog;
    if (JSON.stringify(next) === JSON.stringify(current)) return false;
    current = next;
    return true;
  }

  function hasLive(provider) {
    return current.providers[provider] !== bakedCatalog.providers[provider];
  }

  async function refresh(force = false) {
    try {
      const bridge = globalThis.cth;
      if (!bridge?.modelCatalog) return false;
      const requested = ++requestId;
      const { catalog } = await bridge.modelCatalog(force);
      if (requested !== requestId) return false;
      const changed = applyRemote(catalog);
      if (changed && typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent(MODEL_CATALOG_EVENT));
      }
      return changed;
    } catch {
      return false;
    }
  }

  function modelsForProviderAtVersion(provider, version = appVersion, providers = current.providers) {
    const entries = (provider && providers[provider]) ? providers[provider] : [];
    return entries
      .filter((model) => offeredAtVersion(model, version))
      .map((model) => (model.id === undefined ? { label: model.label } : { id: model.id, label: model.label }));
  }

  return {
    getCatalog: () => current,
    catalogProviders: () => current.providers,
    applyRemote,
    hasLive,
    liveModels: provider => hasLive(provider) ? current.providers[provider] ?? null : null,
    refresh,
    modelsForProviderAtVersion,
    modelsForProvider: (provider) => modelsForProviderAtVersion(provider, appVersion),
  };
}

export function sizeClearReady(flags) {
  return (flags.provider === 'codex' || flags.asked === true) && flags.idle && flags.queued === 0;
}

function quoteToken(token) {
  if (token === '') return '""';
  const dq = token.includes('"');
  const sq = token.includes("'");
  if (dq && sq) return null;
  if (dq) return `'${token}'`;
  if (sq || /\s/.test(token)) return `"${token}"`;
  return token;
}

function wordsOf(line) {
  const out = [];
  const re = /"([^"]*)"|'([^']*)'|(\S+)/g;
  let m;
  while ((m = re.exec(line)) !== null) {
    out.push({
      value: m[1] ?? m[2] ?? m[3],
      start: m.index,
      end: m.index + m[0].length,
      quoted: m[3] === undefined,
    });
  }
  return out;
}

const sameWords = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);

export function createProviderCommandHelpers({
  providerPreset,
  configuredCommandServes,
  inferAgentProvider,
  tokenizeCommand,
}) {
  function buildSpawnCommand(config, model, provider = inferAgentProvider(config?.defaultCommand)) {
    const preset = providerPreset(provider);
    const base =
      provider === 'claude'
        ? configuredCommandServes('claude', config?.defaultCommand)
          ? (config?.defaultCommand ?? '').trim()
          : preset.defaultCommand
        : provider === 'custom'
          ? config?.defaultCommand || ''
          : preset.defaultCommand;
    let cmd = base;
    if (preset.supportsModel && model && preset.modelFlag) {
      const m = /\s/.test(model) ? `"${model}"` : model;
      cmd = `${cmd} ${preset.modelFlag} ${m}`;
    }
    if (config?.autoMode && preset.autoFlag) cmd = `${cmd} ${preset.autoFlag}`;
    return cmd;
  }

  function modelInCommand(command, provider) {
    const preset = providerPreset(provider);
    if (!command || !preset.supportsModel || !preset.modelFlag) return undefined;
    const flag = preset.modelFlag;
    const short = SHORT_MODEL_FLAG[provider];
    const words = wordsOf(command.trim());
    for (let i = 1; i < words.length; i++) {
      const w = words[i];
      if (w.quoted) continue;
      if (w.value === '--') return undefined;
      if (w.value === flag || (short !== undefined && w.value === short)) {
        const next = words[i + 1];
        return next !== undefined && (next.quoted || !next.value.startsWith('-'))
          ? next.value
          : undefined;
      }
      if (w.value.startsWith(`${flag}=`)) return w.value.slice(flag.length + 1) || undefined;
    }
    return undefined;
  }

  function commandWithModel(command, model, provider) {
    const line = (command ?? '').trim();
    const preset = providerPreset(provider);
    const want = model?.trim();
    if (!line || !want || !preset.supportsModel || !preset.modelFlag) return line;
    const flag = preset.modelFlag;
    const short = SHORT_MODEL_FLAG[provider];
    const quoted = quoteToken(want);
    if (quoted === null) return line;
    const written = want.startsWith('-')
      ? quoted === want
        ? `${flag}=${want}`
        : null
      : `${flag} ${quoted}`;
    if (written === null) return line;

    const words = wordsOf(line);
    const spans = [];
    let positionalsFrom = words.length;
    for (let i = 1; i < words.length; i++) {
      const w = words[i];
      if (w.quoted) continue;
      if (w.value === '--') {
        positionalsFrom = i;
        break;
      }
      if (w.value === flag || (short !== undefined && w.value === short)) {
        const next = words[i + 1];
        const takes = next !== undefined && (next.quoted || !next.value.startsWith('-'));
        spans.push({
          start: w.start,
          end: takes ? next.end : w.end,
          first: i,
          last: takes ? i + 1 : i,
        });
        if (takes) i++;
      } else if (w.value.startsWith(`${flag}=`)) {
        spans.push({ start: w.start, end: w.end, first: i, last: i });
      }
    }

    let result;
    const expected = [];
    const writtenWords = tokenizeCommand(written);
    if (spans.length === 0) {
      if (positionalsFrom < words.length) {
        const at = words[positionalsFrom].start;
        result = `${line.slice(0, at)}${written} ${line.slice(at)}`;
        words.forEach((w, i) => {
          if (i === positionalsFrom) expected.push(...writtenWords);
          expected.push(w.value);
        });
      } else {
        result = `${line} ${written}`;
        expected.push(...words.map((w) => w.value), ...writtenWords);
      }
    } else {
      let text = '';
      let cursor = 0;
      spans.forEach((sp, n) => {
        if (n === 0) {
          text += line.slice(cursor, sp.start) + written;
        } else {
          text += line.slice(cursor, sp.start).replace(/\s+$/, '');
        }
        cursor = sp.end;
      });
      result = (text + line.slice(cursor)).trim();
      const inSpan = (i) => spans.findIndex((sp) => i >= sp.first && i <= sp.last);
      words.forEach((w, i) => {
        const n = inSpan(i);
        if (n === -1) expected.push(w.value);
        else if (n === 0 && i === spans[0].first) expected.push(...writtenWords);
      });
    }
    return sameWords(tokenizeCommand(result), expected) ? result : line;
  }

  function commandEngineConflict(line, provider) {
    const trimmed = String(line ?? '').trim();
    if (!trimmed || provider === 'custom') return null;
    const detected = inferAgentProvider(trimmed, undefined);
    return detected !== 'custom' && detected !== provider ? detected : null;
  }

  function effectiveGodCommand(override, resolved, godProvider) {
    const line = (override ?? '').trim();
    if (!line) return resolved;
    if (commandEngineConflict(line, godProvider)) return resolved;
    return line;
  }

  function godCommandToStore(draft, resolved) {
    const line = String(draft ?? '').trim();
    return !line || line === String(resolved ?? '').trim() ? undefined : line;
  }

  function godRunning(listing, godPty) {
    if (!listing?.answered) return 'unknown';
    return listing.ids.includes(godPty) ? 'yes' : 'no';
  }

  function refusedBecauseAlive(error) {
    return /\balready exists\b/i.test(error ?? '');
  }

  return {
    buildSpawnCommand,
    sizeClearReady,
    modelInCommand,
    commandWithModel,
    commandEngineConflict,
    effectiveGodCommand,
    godCommandToStore,
    godRunning,
    refusedBecauseAlive,
  };
}
