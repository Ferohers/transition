// Only public registration settings go into the MCP form. OpenCode manages tokens.
export const LEONARDO_URL = 'https://mcp.leonardo.ai/v2/mcp';

export function isLeonardoUrl(url) {
  return String(url ?? '').trim().replace(/\/+$/, '') === LEONARDO_URL;
}

export function leonardoPreset(servers) {
  const current = servers.find(m => m.scope === 'global' && isLeonardoUrl(m.target));
  return {
    name: current?.name ?? 'leonardo-ai',
    url: current?.target ?? LEONARDO_URL,
    registered: !!current?.registeredClient,
  };
}

export function leonardoRegistration(clientId) {
  return {
    client_id: clientId.trim(),
    callback_port: 8787,
    redirect_uri: 'http://localhost:8787/callback',
    scope: 'mcp.generate mcp.assets mcp.agent offline_access',
  };
}

// Public registrations are specific to a server. A missing choice preserves the
// existing registration, while explicitly switching it off resets that server.
export function oauthDraft(url = '') {
  const preset = isLeonardoUrl(url) ? leonardoRegistration('') : null;
  return { enabled: undefined, id: '', redirect: preset?.redirect_uri ?? '', scope: preset?.scope ?? '' };
}

export function registrationMode(servers, name, url, choice) {
  const saved = servers.find(m => m.scope === 'global' && m.name === name.trim() && m.target === url.trim());
  const registered = !!saved?.registeredClient;
  return { registered, enabled: choice ?? (saved ? registered : isLeonardoUrl(url)) };
}

export function oauthChanges(draft, enabled, registered) {
  if (!enabled) return registered && draft.enabled === false ? { resetOAuth: true } : {};
  const id = draft.id.trim();
  if (!id && registered && !draft.edited) return {};
  if (!id) throw new Error('Enter the public client ID registered for this server.');
  const oauth = { client_id: id };
  if (draft.redirect.trim()) {
    let uri;
    try { uri = new URL(draft.redirect.trim()); } catch {}
    if (!uri || uri.protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(uri.hostname)
        || !uri.port || uri.port === '0' || uri.search || uri.hash || uri.username || uri.password) {
      throw new Error('Enter a localhost or 127.0.0.1 callback URL with an explicit port.');
    }
    oauth.redirect_uri = uri.href;
    oauth.callback_port = Number(uri.port);
  }
  if (draft.scope.trim()) oauth.scope = draft.scope.trim().split(/\s+/).join(' ');
  return { oauth };
}

export function createMcpRegistration(React, Switch) {
  const h = React.createElement;
  const label = 'Use a registered OAuth client';
  return function McpRegistration({ draft, enabled, registered, update, inputStyle }) {
    const field = (key, name, title, placeholder, maxLength) =>
      h('label', { style: { display: 'grid', minWidth: 0, gap: 4 } }, title,
        h('input', {
          name, value: draft[key], placeholder, maxLength, spellCheck: false, autoComplete: 'off',
          required: key === 'id' && (!registered || draft.edited),
          style: { ...inputStyle, minWidth: 0 },
          onChange: e => update({ ...draft, [key]: e.target.value, edited: true }),
        }));
    return h('div', { style: { display: 'grid', gap: 7, fontSize: 12, color: 'var(--cth-ink-700)' } },
      h('div', { style: { display: 'flex', gap: 8, alignItems: 'center' } },
        h(Switch, { label, on: enabled, onChange: on => update({ ...draft, enabled: on }) }), label),
      !enabled && registered && h('span', null, 'Saving restores automatic OpenCode sign-in for this server.'),
      enabled && h(React.Fragment, null,
        h('span', null, registered
          ? 'Leave all fields untouched to keep the saved client. Enter a full registration to replace it.'
          : 'Use a public client ID authorized for this server. Leave optional fields blank for OpenCode defaults.'),
        field('id', 'mcpClientId', 'Public OAuth client ID', registered ? 'Saved registration' : 'Registered ID', 256),
        field('redirect', 'mcpRedirect', 'Loopback callback URL (optional)', 'http://localhost:1234/callback', 512),
        field('scope', 'mcpScopes', 'Scopes (optional)', 'Space-separated scopes', 1024)));
  };
}
