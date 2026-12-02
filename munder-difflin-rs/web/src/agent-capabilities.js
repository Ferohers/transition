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

export function mcpEvidenceBadge(evidence, id) {
  const observation = evidence?.observations?.[id];
  if (observation?.status === 'needs_auth') {
    return { text: 'Sign-in required', tone: 'warn' };
  }
  if (observation?.status === 'connected' || observation?.connected === true) {
    return { text: 'Connection seen', tone: 'ok' };
  }
  if (observation?.status === 'disconnected' || observation?.connected === false) {
    return { text: 'Disconnected', tone: 'warn' };
  }
  return { text: 'Unverified', tone: 'muted' };
}
