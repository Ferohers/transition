/**
 * Capability catalog filtering, risk scoring, hire provider allowlist, and
 * provider-agnostic install/uninstall instruction builders.
 * Extracted from legacy web bundle with hardcoded vendor names removed.
 */

export const CATALOG_KINDS = [
  'mcp-server',
  'skill',
  'skill-pack',
  'plugin',
  'subagent-set',
  'hook-pack',
  'status-line',
  'tool',
  'agent',
  'app',
];
export const CATALOG_FILTERS = ['mcp', 'skill', 'plugin', 'tool', 'other'];
export const RISK_ORDER = ['low', 'medium', 'high'];
export const HIRE_PROVIDERS = ['opencode', 'codex', 'antigravity', 'claude', 'cursor'];

export function isHireProvider(value) {
  return typeof value === 'string' && HIRE_PROVIDERS.includes(value);
}

export function filterOfKind(kind) {
  if (kind === 'mcp-server') return 'mcp';
  if (kind === 'skill' || kind === 'skill-pack') return 'skill';
  if (
    kind === 'plugin' ||
    kind === 'subagent-set' ||
    kind === 'hook-pack' ||
    kind === 'status-line'
  ) {
    return 'plugin';
  }
  if (kind === 'app' || kind === 'agent') return 'other';
  return 'tool';
}

export function riskOf(entry) {
  if (entry.wave === 3) return 'unreviewed';
  const can = entry.can;
  const runsCode =
    entry.ships === 'scripts' ||
    entry.ships === 'hooks' ||
    entry.ships === 'bundled-server' ||
    entry.ships === 'binary';
  let risk = 'low';
  if (
    !can ||
    can.spends ||
    can.deletes ||
    can.sends ||
    (entry.tier === 'community' && (entry.ships === 'scripts' || entry.ships === 'hooks'))
  ) {
    risk = 'high';
  } else if (
    can.writes ||
    (entry.signIn && entry.signIn.kind !== 'none') ||
    runsCode ||
    entry.tier === 'community' ||
    entry.canChecked !== true
  ) {
    risk = 'medium';
  }
  if (entry.riskFloor && RISK_ORDER.indexOf(entry.riskFloor) > RISK_ORDER.indexOf(risk)) {
    risk = entry.riskFloor;
  }
  return risk;
}

export function catalogMatches(entry, query) {
  if (query.filter && query.filter !== 'all' && filterOfKind(entry.kind) !== query.filter) {
    return false;
  }
  if (query.purpose && !entry.purposes.includes(query.purpose)) return false;
  if (query.engine && !(entry.worksWith.includes(query.engine) || entry.worksWith.includes('any'))) {
    return false;
  }
  if (query.reviewed && entry.wave === 3) return false;
  if (query.risk && riskOf(entry) !== query.risk) return false;
  const needle = (query.q ?? '').trim().toLowerCase();
  if (!needle) return true;
  return [entry.name, entry.what, entry.maker, entry.id, ...entry.purposes].some((f) =>
    f.toLowerCase().includes(needle),
  );
}

export function catalogLetter(name) {
  const first = String(name ?? '').trim().charAt(0).toUpperCase();
  return first >= 'A' && first <= 'Z' ? first : '#';
}

export function catalogSections(entries) {
  const by = new Map();
  for (const entry of entries) {
    const letter = catalogLetter(entry.name);
    const list = by.get(letter);
    if (list) list.push(entry);
    else by.set(letter, [entry]);
  }
  return [...by.entries()]
    .sort(([a], [b]) => (a === '#' ? 1 : b === '#' ? -1 : a.localeCompare(b)))
    .map(([letter, list]) => ({
      letter,
      entries: list.sort(
        (a, b) =>
          a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }) ||
          a.id.localeCompare(b.id),
      ),
    }));
}

export function catalogCounts(entries) {
  const out = { all: entries.length, mcp: 0, skill: 0, plugin: 0, tool: 0, other: 0 };
  for (const entry of entries) out[filterOfKind(entry.kind)] += 1;
  return out;
}

export function stepLine(step) {
  return step.argv.join(' ');
}

export function agentInstallPrompt(entry, provider = '') {
  const kind = entry.kind.replace(/-/g, ' ');
  const cmdSteps =
    entry.install.door === 'command' && entry.install.steps?.length
      ? entry.install.steps.map(stepLine)
      : [];
  let steps = cmdSteps.length ? cmdSteps : entry.install.manual ?? [];
  if (
    provider &&
    provider !== 'claude' &&
    cmdSteps.length &&
    cmdSteps.every((s) => s.startsWith('claude '))
  ) {
    const httpUrl = cmdSteps.join(' ').match(/https?:\/\/\S+/)?.[0];
    if (provider === 'opencode' && entry.kind === 'mcp-server' && httpUrl) {
      steps = [
        `Check ~/.config/opencode/opencode.json first: if "mcp.${entry.id}" is already present, verify "${entry.name}" (${entry.id}) MCP tools work and skip reinstalling.`,
        `Otherwise add "mcp": { "${entry.id}": { "type": "remote", "url": "${httpUrl}" } } to ~/.config/opencode/opencode.json.`,
      ];
    } else if (entry.install.manual?.length) {
      steps = entry.install.manual;
    }
  }
  const secrets =
    entry.signIn && entry.signIn.kind !== 'none'
      ? entry.signIn.kind === 'oauth'
        ? 'It needs a sign in. Stop and tell me when the sign in page opens; I will do that part.'
        : `It needs a key${
            entry.signIn.secretNames.length ? ` (${entry.signIn.secretNames.join(', ')})` : ''
          }. Do not ask me to paste a key into this chat. Tell me the name to set and I will add it under Integrations, Keys and secrets.`
      : '';
  return [
    `Install "${entry.name}" (${kind}) for me.`,
    `Source: ${entry.source}`,
    ...(steps.length
      ? ['Steps:', ...steps.map((s, i) => `${i + 1}. ${s}`)]
      : ['Read the install steps at the source and follow them.']),
    ...(secrets ? [secrets] : []),
    ...(entry.wave === 3
      ? [
          'Nobody at Munder Difflin reviewed this entry. Read what it installs before you run anything, and tell me what it will run.',
        ]
      : []),
    'Run only what these steps need. When it is done, tell me what was installed and how to check that it works.',
  ].join('\n');
}

export function agentUninstallPrompt(entry) {
  const kind = entry.kind.replace(/-/g, ' ');
  const ran =
    entry.install?.door === 'command' && entry.install.steps?.length
      ? entry.install.steps.map(stepLine)
      : [];
  return [
    `Uninstall "${entry.name}" (${kind}) for me.`,
    ...(entry.source ? [`Source: ${entry.source}`] : []),
    ...(entry.engine ? [`Engine: ${entry.engine}`] : []),
    ...(entry.where ? [`Where it is on this machine: ${entry.where}`] : []),
    ...(ran.length ? ['It may have been installed with:', ...ran.map((s, i) => `${i + 1}. ${s}`)] : []),
    'First find out how it was installed here: a package manager, an engine\'s plugin or server list, or a folder. If it is not installed, stop and tell me.',
    'Remove only that. Do not delete or change anything else: no other package, folder, file, setting, server or agent.',
    'Leave every key and secret as it is, and do not ask me for one. If a key is no longer needed, tell me its name and I will remove it myself.',
    'When it is done, tell me exactly what you removed and where it was.',
  ].join('\n');
}

export function templateMatches(template, query) {
  const words = String(query ?? '')
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return true;
  const text = [template.name, template.description ?? '', template.role ?? '']
    .join(' ')
    .toLowerCase();
  return words.every((w) => text.includes(w));
}
