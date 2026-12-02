/**
 * Provider preset lookup, binary/command inference, context commands, PTY
 * submit encoding, and model label formatting extracted from legacy bundle.
 *
 * Eliminates silent `"claude"` defaults for unconfigured binaries, empty
 * bridges, custom command wildcards, and missing model catalogs.
 */

export const KNOWN_PROVIDERS = new Set([
  'claude',
  'codex',
  'grok',
  'kimi',
  'gemini',
  'antigravity',
  'qwen',
  'opencode',
  'crush',
  'pi',
  'copilot',
  'cursor',
  'custom',
]);

export const CLAUDE_SUBMIT_KEY = '\x1b[13u';
export const CLAUDE_CSI_U_FLOOR = [2, 1, 282];
export const CLAUDE_PASTE_MAX_CHARS = 700;
export const CLAUDE_PASTE_MAX_LINES = 3;
export const PASTE_START = '\x1b[200~';
export const PASTE_END = '\x1b[201~';

export function isAgentProvider(value) {
  return typeof value === 'string' && KNOWN_PROVIDERS.has(value);
}

export function normalizeAgentProvider(value) {
  return isAgentProvider(value) ? value : undefined;
}

export function commandBinary(command) {
  const first = (command ?? '').trim().split(/\s+/)[0] ?? '';
  const leaf = first.split(/[\\/]/).pop() ?? first;
  return leaf.replace(/\.(exe|cmd|bat|ps1)$/i, '').toLowerCase();
}

export function stripPasteMarkers(text) {
  return String(text ?? '').split(PASTE_START).join('').split(PASTE_END).join('');
}

export function splitPastes(
  text,
  maxChars = CLAUDE_PASTE_MAX_CHARS,
  maxLines = CLAUDE_PASTE_MAX_LINES,
) {
  const out = [];
  let cur = '';
  let newlines = 0;
  for (const cp of text) {
    const nl = cp === '\n' ? 1 : 0;
    if (cur && (cur.length + cp.length > maxChars || newlines + nl > maxLines - 1)) {
      out.push(cur);
      cur = '';
      newlines = 0;
    }
    cur += cp;
    newlines += nl;
  }
  if (cur) out.push(cur);
  return out;
}

export function isSlashCommand(text) {
  const t = String(text ?? '').trim();
  return !t.includes('\n') && /^\/[\w:.-]+(?:\s|$)/.test(t);
}

export function versionAtLeast(v, floor) {
  for (let i = 0; i < floor.length; i++) {
    const a = v[i] ?? 0;
    if (a !== floor[i]) return a > floor[i];
  }
  return true;
}

export function submitEncodingFor(provider, text, claudeVersion) {
  if (provider === 'claude') {
    const key =
      claudeVersion && !versionAtLeast(claudeVersion, CLAUDE_CSI_U_FLOOR)
        ? '\r'
        : CLAUDE_SUBMIT_KEY;
    if (isSlashCommand(text)) {
      const clean = stripPasteMarkers(text);
      return clean.length <= CLAUDE_PASTE_MAX_CHARS
        ? { payload: PASTE_START + clean + PASTE_END, key, bracketed: true, pastes: 1, slash: true }
        : { payload: clean, key, bracketed: false, pastes: 0, slash: true };
    }
    const pieces = splitPastes(stripPasteMarkers(text).replace(/\r\n?/g, '\n'));
    return {
      payload: pieces.map((p) => PASTE_START + p + PASTE_END).join(''),
      key,
      bracketed: pieces.length > 0,
      pastes: pieces.length,
      slash: false,
    };
  }
  const codexLine = provider === 'codex' && text.length > 0;
  if (provider === 'antigravity' && /^\/clear\s*$/.test(text)) {
    return { payload: `${text.trimEnd()} `, key: '\r', bracketed: false, pastes: 0, slash: true };
  }
  if (provider === 'antigravity' || (!codexLine && !text.includes('\n'))) {
    return { payload: text, key: '\r', bracketed: false, pastes: 0, slash: isSlashCommand(text) };
  }
  return {
    payload: PASTE_START + stripPasteMarkers(text) + PASTE_END,
    key: '\r',
    bracketed: true,
    pastes: 1,
    slash: isSlashCommand(text),
  };
}

export function tidyModelId(id) {
  const parts = String(id ?? '').split('/');
  return parts[parts.length - 1] || id;
}

export function createProviderRegistry({
  presets,
  contextCommands,
  noContextCommands,
  defaultCompactionFocus = '',
  modelCatalog = { providers: {} },
  getDefaultProvider = () => 'opencode',
}) {
  const customPreset = presets.find((p) => p.id === 'custom') ?? presets[presets.length - 1] ?? presets[0];

  function providerPreset(provider) {
    return presets.find((p) => p.id === provider) ?? customPreset;
  }

  function inferAgentProvider(command, explicit) {
    const normalized = normalizeAgentProvider(explicit);
    if (normalized) return normalized;
    const bin = commandBinary(command);
    if (bin === 'codex') return 'codex';
    if (bin === 'grok') return 'grok';
    if (bin === 'kimi') return 'kimi';
    if (bin === 'gemini') return 'gemini';
    if (bin === 'agy' || bin === 'antigravity') return 'antigravity';
    if (bin === 'qwen') return 'qwen';
    if (bin === 'opencode') return 'opencode';
    if (bin === 'crush') return 'crush';
    if (bin === 'pi') return 'pi';
    if (bin === 'copilot') return 'copilot';
    if (bin === 'cursor-agent' || bin === 'agent') return 'cursor';
    if (bin === 'claude') return 'claude';
    if (!bin) return getDefaultProvider() || 'custom';
    return 'custom';
  }

  function bridgeOf(provider) {
    if (!provider) return undefined;
    const preset = providerPreset(provider);
    if (preset.bridge) return preset.bridge;
    if (preset.hookBridge) return { kind: 'hooks', shim: preset.hookBridge };
    return undefined;
  }

  function defaultCommandForProvider(provider, fallback = '') {
    if (provider === 'custom') return fallback;
    return providerPreset(provider).defaultCommand || fallback;
  }

  function configuredCommandServes(provider, configured) {
    const cmd = (configured ?? '').trim();
    if (!cmd) return false;
    return inferAgentProvider(cmd) === provider;
  }

  function contextCommandsForProvider(provider) {
    return contextCommands[provider] ?? noContextCommands;
  }

  function compactionCommandForProvider(provider, message = defaultCompactionFocus) {
    const { compact, compactTakesFocus } = contextCommandsForProvider(provider);
    if (!compact) return null;
    const focus = message.trim();
    return compactTakesFocus && focus ? `${compact} ${focus}` : compact;
  }

  const compactVerbs = new Set(
    Object.values(contextCommands)
      .map((c) => c.compact)
      .filter((c) => typeof c === 'string' && c.length > 0),
  );

  function isCompactionCommand(text) {
    return compactVerbs.has(String(text ?? '').trim().split(/\s+/)[0]);
  }

  function clearCommandForProvider(provider, message = '') {
    const override = message.trim();
    if (override) return override;
    return contextCommandsForProvider(provider).clear;
  }

  function remoteControlCommandForProvider(provider, sessionName) {
    if (provider !== 'claude') return null;
    const name = sessionName?.trim();
    return name ? `/remote-control ${name}` : '/remote-control';
  }

  function wakeOptionsFor(provider) {
    return {
      oneLine: !submitEncodingFor(provider, 'a\nb').bracketed,
      selfFile: !(providerPreset(provider).hiveAware || bridgeOf(provider)?.kind === 'hooks'),
    };
  }

  function modelLabel(provider, model, providersMap = modelCatalog.providers) {
    const list = provider && providersMap?.[provider] ? providersMap[provider] : [];
    const id = (model ?? '').trim();
    if (!id) return list.find((m) => m.id === undefined)?.label ?? null;
    return list.find((m) => m.id === id)?.label ?? tidyModelId(id);
  }

  return {
    providerPreset,
    inferAgentProvider,
    bridgeOf,
    defaultCommandForProvider,
    configuredCommandServes,
    contextCommandsForProvider,
    compactionCommandForProvider,
    isCompactionCommand,
    clearCommandForProvider,
    remoteControlCommandForProvider,
    wakeOptionsFor,
    modelLabel,
  };
}
