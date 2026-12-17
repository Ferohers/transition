export function agentFileForProvider(file, provider) {
  if (!file) return null;
  const providerId = provider === 'agy' ? 'antigravity' : provider;
  const profile = file.profiles?.[providerId] ??
    (providerId === 'antigravity' ? file.profiles?.agy : undefined);
  if (!profile) return file;
  return {
    ...file,
    configs: { ...file.configs, ...profile.configs },
    skills: profile.skills ?? file.skills,
    mcpServers: profile.mcpServers ?? file.mcpServers,
    catalog: profile.catalog ?? file.catalog,
    roleDefaultsOff: profile.roleDefaultsOff ?? file.roleDefaultsOff,
    toolRequirements: profile.toolRequirements ?? file.toolRequirements,
  };
}

export function officeMcpRows(builtins, defaults) {
  const rows = new Map();
  for (const entry of Array.isArray(builtins) ? builtins : []) {
    rows.set(entry.id, {
      id: entry.id,
      name: entry.name || entry.id,
      desc: entry.what || entry.description || '',
      version: entry.version,
      transport: entry.transport,
      defaultOn: entry.defaultOn !== false,
    });
  }
  for (const id of Object.keys(defaults ?? {})) {
    if (!rows.has(id)) rows.set(id, { id, name: id, desc: '', defaultOn: false });
  }
  return [...rows.values()];
}

export function additionalAgentMcpRows(evidence, catalogRows) {
  const known = new Set(catalogRows.map(({ id }) => id.toLowerCase()));
  const ids = [...(evidence?.configured ?? []), ...Object.keys(evidence?.observations ?? {})];
  return ids.flatMap((id) => {
    const key = id.toLowerCase();
    if (known.has(key)) return [];
    known.add(key);
    return [{ id, name: id, providerManaged: true }];
  });
}

export function mcpEvidenceBadge(evidence, id) {
  const observation = Object.entries(evidence?.observations ?? {}).find(([key]) => key.toLowerCase() === id.toLowerCase())?.[1];
  if (observation?.status === 'configured') return { text: 'Configured', tone: 'muted' };
  if (observation?.status === 'needs_auth') {
    return { text: 'Sign-in required', tone: 'warn' };
  }
  if (observation?.status === 'connected' || observation?.connected === true) {
    return { text: 'Connection seen', tone: 'ok' };
  }
  if (observation?.status === 'disconnected' || observation?.connected === false) {
    return { text: 'Disconnected', tone: 'warn' };
  }
  if (evidence?.configured?.some((key) => key.toLowerCase() === id.toLowerCase())) {
    return { text: 'Configured', tone: 'muted' };
  }
  return { text: 'Unverified', tone: 'muted' };
}

export function roleCatalogPicks(file, section) {
  const picks = file?.[section]?.catalog;
  return Array.isArray(picks) ? picks.filter((id) => typeof id === 'string') : [];
}

export function automaticRoleChange(change) {
  return /^(mcp|skill):(catalog|off):/.test(change?.id ?? '');
}

export function roleDependencies(report) {
  if (!report?.ok) return [];
  const { baseline, file, overrides } = report;
  const references = new Map((file.catalog ?? []).map((entry) =>
    typeof entry === 'string' ? [entry, ''] : [entry.id, entry.why]));
  const rows = [];
  for (const section of ['skills', 'mcpServers']) {
    const declared = roleCatalogPicks(baseline, section);
    const selected = roleCatalogPicks(file, section);
    for (const id of new Set([...declared, ...selected, ...(baseline?.roleDefaultsOff?.[section] ?? []), ...Object.keys(overrides?.[section] ?? {})])) {
      rows.push({
        section, id, declared: declared.includes(id), enabled: selected.includes(id),
        overridden: typeof overrides?.[section]?.[id] === 'boolean', why: references.get(id),
      });
    }
  }
  return rows;
}

const CONNECTION_IDS = {
  gmail: 'gmail',
  googlegmail: 'gmail',
  pandadocmcp: 'pandadoc',
  googlecalendarmcp: 'googlecalendar',
};

function connectionKey(value) {
  if (typeof value !== 'string') return '';
  const id = value.toLowerCase().replace(/[^a-z0-9]/g, '');
  return CONNECTION_IDS[id] || id;
}

export function roleConnections(file, catalog = []) {
  const names = file?.configs?.connections;
  if (!Array.isArray(names)) return [];
  const entries = new Map(catalog.filter((entry) => entry.kind === 'mcp-server').map((entry) => [connectionKey(entry.id), entry]));
  const references = new Map((file.catalog ?? []).filter((entry) => entry?.why).map((entry) => [connectionKey(entry.id), entry.why]));
  const mcpIds = new Set(roleCatalogPicks(file, 'mcpServers').map(connectionKey));
  const disabledIds = new Set((file.roleDefaultsOff?.mcpServers ?? []).map(connectionKey));
  const seen = new Set();
  return names.flatMap((name) => {
    const id = connectionKey(name);
    if (!id || seen.has(id)) return [];
    seen.add(id);
    const entry = entries.get(id);
    const catalogName = entry?.name?.replace(/ MCP server$/i, '');
    return [{
      id,
      name: catalogName || name.trim(),
      purpose: references.get(id) || entry?.what || '',
      templateMcp: mcpIds.has(id),
      disabledInRole: disabledIds.has(id),
    }];
  });
}

/**
 * @returns {{text: string, tone: string, detail: string, providerAuth?: boolean,
 *   record?: unknown, observation?: unknown, broker?: string}}
 */
export function roleConnectionStatus(connection, check) {
  if (!check) return { text: 'Unchecked', tone: 'muted', detail: 'Run diagnostics to check Office settings and the selected agent.' };
  const { records, evidence, agentName, signIns = [] } = check;
  const matching = records?.filter((record) =>
    [record.id, record.label, record.templateId].some((value) => connectionKey(value) === connection.id)
  ) ?? [];
  const anyConfigured = matching.find((record) => record.enabled && (record.authType === 'none' || record.hasSecret));
  const record = anyConfigured || matching.find((entry) => entry.enabled) || matching[0];
  const observation = Object.entries(evidence?.observations ?? {}).find(([id]) => connectionKey(id) === connection.id)?.[1];
  const broker = !records ? 'Office settings could not be read.'
    : anyConfigured ? 'Office connection configured. Live access has not been tested through this connection.'
      : record?.enabled ? 'The Office connection is enabled and needs a credential.'
        : record ? 'The Office connection is disabled.' : 'No matching Office connection is registered.';
  let status;
  if (agentName && (!evidence || ['missing_log', 'provider_unavailable'].includes(evidence.reason))) {
    return { text: 'Unverified', tone: 'muted', detail: 'The selected agent’s connection evidence is unavailable.', record, broker };
  }
  if (observation?.status === 'connected' || observation?.connected === true) {
    status = { text: 'Connected', tone: 'ok', detail: 'The provider reported a connection for this agent.' };
  } else if (observation?.status === 'needs_auth') {
    status = { text: 'Sign-in required', tone: 'warn', detail: 'The provider reported that this agent needs to sign in.', providerAuth: true };
  } else if (observation?.status === 'disconnected' || observation?.connected === false) {
    status = { text: 'Disconnected', tone: 'warn', detail: 'The provider reported this connection as disconnected for the selected agent.', providerAuth: true };
  } else if (observation?.status === 'configured') {
    status = { text: 'Configured', tone: 'muted', detail: 'The provider lists this server in the agent configuration. Live access is unverified.' };
  } else if (signIns.some((id) => connectionKey(id) === connection.id)) {
    status = { text: 'Sign-in saved', tone: 'muted', detail: 'OpenCode has saved sign-in evidence. Live access for an agent is unverified.' };
  } else if (anyConfigured) {
    status = { text: 'Configured', tone: 'muted', detail: broker };
  } else if (record?.enabled) {
    status = { text: 'Credential required', tone: 'warn', detail: broker };
  } else if (record) {
    status = { text: 'Disabled', tone: 'warn', detail: broker };
  } else if (!records || agentName || connection.templateMcp) {
    status = { text: 'Unverified', tone: 'muted', detail: agentName
      ? 'No connection evidence was found for the selected agent.'
      : !records ? broker : 'The role lists this server. Select a running agent to verify its connection.' };
  } else {
    status = { text: 'No Office record', tone: 'muted', detail: broker };
  }
  return { ...status, record, observation, broker };
}
