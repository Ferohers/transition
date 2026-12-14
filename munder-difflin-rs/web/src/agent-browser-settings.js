export const EXPIRE_OPTIONS = [
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 365, label: '1 year (365 days)' },
  { value: 0, label: 'Never expire' },
];

export const CLEAR_ROWS = [
  {
    scope: 'cookies',
    title: 'Cookies & logins',
    action: 'Clear cookies',
    detail: (s) => `${s.cookies} cookie${s.cookies === 1 ? '' : 's'} saved`,
    empty: (s) => s.cookies === 0,
  },
  {
    scope: 'storage',
    title: 'Site storage (localStorage)',
    action: 'Clear site data',
    detail: (s) => `${s.origins} site origin${s.origins === 1 ? '' : 's'}`,
    empty: (s) => s.origins === 0,
  },
  {
    scope: 'history',
    title: 'History, crash logs & cache',
    action: 'Clear history & cache',
    detail: (s) => formatBytes(s.cacheBytes),
    empty: (s) => s.cacheBytes === 0,
  },
  {
    scope: 'downloads',
    title: 'Downloads',
    action: 'Clear downloads',
    detail: (s) => `${s.downloadFiles} file${s.downloadFiles === 1 ? '' : 's'} · ${formatBytes(s.downloadBytes)}`,
    empty: (s) => s.downloadFiles === 0 && s.downloadBytes === 0,
  },
  {
    scope: 'agent_sessions',
    title: 'Old isolated agent sessions',
    action: 'Clean old sessions',
    detail: (s) => `${s.agentSessionFolders} folder${s.agentSessionFolders === 1 ? '' : 's'} · ${formatBytes(s.agentSessionBytes)}`,
    empty: (s) => s.agentSessionFolders === 0,
  },
];

export function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function normalizeBrowserUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return null;
  return `https://${trimmed}`;
}

const fieldLabel = {
  display: 'block',
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'var(--cth-ink-500)',
  marginBottom: 4,
};

const inputBase = {
  width: '100%',
  boxSizing: 'border-box',
  height: 30,
  padding: '0 10px',
  borderRadius: 0,
  border: 'none',
  boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
  background: 'var(--cth-paper-100)',
  color: 'var(--cth-ink-900)',
  fontSize: 12.5,
  fontFamily: 'var(--cth-font-ui)',
  outline: 'none',
};

const inlineBtnStyle = { height: 30 };

const rowDivider = {
  height: 1,
  background: 'var(--cth-ink-100)',
};

export function createAgentBrowserSection(React, { Btn, Switch, Chip, proToast }) {
  const { createElement: h, useCallback, useEffect, useState } = React;

  return function AgentBrowserSection({ config, heading, panel }) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [busy, setBusy] = useState('');
    const [error, setError] = useState('');
    const [urlInput, setUrlInput] = useState('');
    const [domainFilter, setDomainFilter] = useState('');
    const [confirmAll, setConfirmAll] = useState(false);

    const refresh = useCallback(async (quiet = false) => {
      if (!quiet) setLoading(true);
      try {
        const res = await window.cth.browserManageStatus();
        if (res?.ok) {
          setData(res);
          setError('');
        } else {
          setError(res?.error || 'Could not inspect the managed browser.');
        }
      } catch (err) {
        setError(err?.message || 'Could not inspect the managed browser.');
      } finally {
        if (!quiet) setLoading(false);
      }
    }, []);

    useEffect(() => {
      void refresh(false);
    }, [refresh]);

    const persistentOn = data ? data.persistentSession !== false : config?.browserPersistentSession !== false;
    const expireDays = data?.stateExpireDays ?? config?.browserStateExpireDays ?? 365;
    const status = data?.status ?? {};
    const stats = data?.stats ?? {
      cookies: 0,
      origins: 0,
      stateBytes: 0,
      cacheBytes: 0,
      downloadFiles: 0,
      downloadBytes: 0,
      agentSessionFolders: 0,
      agentSessionBytes: 0,
    };
    const domains = Array.isArray(data?.domains) ? data.domains : [];
    const filteredDomains = domainFilter.trim()
      ? domains.filter((d) => d.domain.toLowerCase().includes(domainFilter.trim().toLowerCase()))
      : domains;

    async function saveConfigPatch(patch, toastMsg) {
      setBusy('saving');
      setError('');
      try {
        await window.cth.updateConfig(patch);
        await refresh(true);
        if (toastMsg && proToast) proToast(toastMsg, { dedupeKey: 'agent-browser' });
      } catch (err) {
        setError(err?.message || 'Could not update browser settings.');
      } finally {
        setBusy('');
      }
    }

    async function handleInstall() {
      setBusy('install');
      setError('');
      try {
        const res = await window.cth.browserInstall();
        if (res?.state === 'failed') {
          setError(res.message || 'Browser driver install failed.');
        } else {
          await refresh(true);
          if (proToast) proToast('Managed browser ready.', { dedupeKey: 'agent-browser' });
        }
      } catch (err) {
        setError(err?.message || 'Browser driver install failed.');
      } finally {
        setBusy('');
      }
    }

    async function handleOpen() {
      const normalized = normalizeBrowserUrl(urlInput);
      if (normalized === null) {
        setError('Enter a valid https:// or http:// website address.');
        return;
      }
      setBusy('open');
      setError('');
      try {
        const res = await window.cth.browserManageOpen(normalized || undefined);
        if (!res?.ok) {
          setError(res?.error || 'Could not open the managed browser.');
        } else {
          setData(res);
          if (proToast) proToast('Browser opened — sign in, then click Save & close.', { dedupeKey: 'agent-browser' });
        }
      } catch (err) {
        setError(err?.message || 'Could not open the managed browser.');
      } finally {
        setBusy('');
      }
    }

    async function handleClose() {
      setBusy('close');
      setError('');
      try {
        const res = await window.cth.browserManageClose();
        if (res?.ok) {
          setData(res);
          if (proToast) proToast('Browser closed and logins saved.', { dedupeKey: 'agent-browser' });
        } else {
          setError(res?.error || 'Could not close the managed browser.');
        }
      } catch (err) {
        setError(err?.message || 'Could not close the managed browser.');
      } finally {
        setBusy('');
      }
    }

    async function handleClear(scope, domain) {
      setBusy(`clear:${scope}:${domain || ''}`);
      setError('');
      setConfirmAll(false);
      try {
        const res = await window.cth.browserManageClear(scope, domain);
        if (res?.ok) {
          setData(res);
          if (res.message && proToast) proToast(res.message, { dedupeKey: 'agent-browser' });
        } else {
          setError(res?.error || 'Could not clear browser data.');
        }
      } catch (err) {
        setError(err?.message || 'Could not clear browser data.');
      } finally {
        setBusy('');
      }
    }

    const ready = status.state === 'installed';
    const firefoxLabel = status.firefoxSource === 'custom'
      ? 'Firefox · Custom'
      : status.firefoxAvailable
        ? 'Firefox · Ready'
        : 'Firefox · Missing';

    return h('div', { 'data-agent-browser-settings': true, style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      // Panel 1: Browser runtime & sign-in launcher
      h('div', { style: panel },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 240px' } },
            h('span', { style: heading }, 'Agent Browser'),
            h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-500)' } },
              'Sign into accounts once in the Office browser so agents can browse and act while logged in — no MCP required.',
            ),
          ),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', flexShrink: 0 } },
            h(Chip, { tone: status.firefoxAvailable ? 'ok' : 'warn' }, firefoxLabel),
            h(Chip, { tone: status.driverInstalled ? 'ok' : 'warn' }, status.driverInstalled ? 'Driver ready' : 'Driver missing'),
            data?.operatorRunning && h(Chip, { tone: 'accent' }, 'Window open'),
          ),
        ),
        status.message && h('div', { style: { fontSize: 12, color: 'var(--cth-status-warn, #8a5a00)' } }, status.message),
        error && h('div', { style: { fontSize: 12, color: 'var(--cth-status-blocked, #a83228)' } }, error),
        h('div', { style: { display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap', marginTop: 4 } },
          h('label', { style: { flex: '1 1 240px', minWidth: 180 } },
            h('span', { style: fieldLabel }, 'Sign-in URL (optional)'),
            h('input', {
              type: 'text',
              value: urlInput,
              onChange: (e) => setUrlInput(e.target.value),
              onKeyDown: (e) => { if (e.key === 'Enter' && ready && !busy) void handleOpen(); },
              placeholder: 'https://www.linkedin.com',
              style: { ...inputBase, fontFamily: 'var(--cth-font-mono)', fontSize: 12 },
            }),
          ),
          !status.driverInstalled && h(Btn, {
            kind: 'primary',
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !!busy,
            onClick: () => void handleInstall(),
          }, busy === 'install' ? 'Installing…' : 'Install driver'),
          h(Btn, {
            kind: status.driverInstalled ? 'primary' : 'default',
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !ready || !!busy,
            onClick: () => void handleOpen(),
          }, busy === 'open' ? 'Opening…' : 'Open browser to sign in'),
          h(Btn, {
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !ready || !!busy,
            onClick: () => void handleClose(),
          }, busy === 'close' ? 'Saving…' : 'Save & close'),
          h(Btn, {
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !!busy,
            onClick: () => void refresh(false),
          }, loading ? 'Checking…' : 'Refresh'),
        ),
        status.customFirefoxDir && h('span', { style: { fontSize: 11.5, color: 'var(--cth-ink-500)', fontFamily: 'var(--cth-font-mono)', wordBreak: 'break-all' } },
          `Custom Firefox override folder: ${status.customFirefoxDir}`,
        ),
      ),

      // Panel 2: Persistence mode & expiry
      h('div', { style: panel },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 } },
            h('span', { style: { fontSize: 13, fontWeight: 500, color: 'var(--cth-ink-900)' } }, 'Persistent shared session for agents'),
            h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-500)' } },
              persistentOn
                ? 'On. Floor agents and temps reuse the accounts you signed into above, and sessions auto-save every 5 seconds.'
                : 'Off. Each agent and project runs in its own isolated browser session without your signed-in accounts.',
            ),
          ),
          h(Switch, {
            on: persistentOn,
            disabled: !!busy,
            onChange: (nextOn) => void saveConfigPatch(
              { browserPersistentSession: nextOn },
              nextOn ? 'Persistent shared browser session enabled.' : 'Agents will use isolated browser sessions.',
            ),
            label: 'Persistent shared session for agents',
          }),
        ),
        h('div', { style: rowDivider }),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
            h('span', { style: { fontSize: 13, color: 'var(--cth-ink-900)' } }, 'Keep saved logins for'),
            h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'Controls when agent-browser expires saved session state files.'),
          ),
          h('select', {
            'aria-label': 'Keep saved logins for',
            value: String(expireDays),
            disabled: !!busy,
            onChange: (e) => void saveConfigPatch(
              { browserStateExpireDays: Number(e.target.value) },
              'Updated browser session retention.',
            ),
            style: { ...inputBase, width: 180 },
          }, EXPIRE_OPTIONS.map((opt) => h('option', { key: opt.value, value: String(opt.value) }, opt.label))),
        ),
      ),

      // Panel 3: Sites with cookies & storage in the persistent Office session
      h('div', { style: panel, 'data-browser-domains': true },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } },
          h('span', { style: heading }, `Sites with cookies & storage (${domains.length})`),
          h('span', { style: { fontSize: 11.5, color: 'var(--cth-ink-500)' } }, 'From your persistent Office browser session · cookie values stay private on disk.'),
        ),
        domains.length > 6 && h('input', {
          type: 'text',
          value: domainFilter,
          onChange: (e) => setDomainFilter(e.target.value),
          placeholder: 'Filter sites (e.g. linkedin.com)…',
          style: { ...inputBase, fontSize: 12, height: 30 },
        }),
        domains.length === 0
          ? h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } },
              'No saved site logins yet. Click "Open browser to sign in", log into a site, then click "Save & close".',
            )
          : filteredDomains.length === 0
            ? h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'No matching sites.')
            : h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 240, overflowY: 'auto', scrollbarGutter: 'stable' } },
                filteredDomains.map((row) => h('div', {
                  key: row.domain,
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '6px 10px',
                    background: 'var(--cth-cream-50)',
                    border: '1px solid var(--cth-ink-100)',
                  },
                },
                  h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flexWrap: 'wrap' } },
                    h('span', { style: { fontSize: 12.5, fontWeight: 500, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-900)' } }, row.domain),
                    row.cookies > 0 && h(Chip, { tone: 'muted' }, `${row.cookies} cookie${row.cookies === 1 ? '' : 's'}`),
                    row.origins > 0 && h(Chip, { tone: 'outline' }, `${row.origins} storage`),
                  ),
                  h(Btn, {
                    size: 'sm',
                    disabled: !!busy,
                    onClick: () => void handleClear('domain', row.domain),
                  }, busy === `clear:domain:${row.domain}` ? 'Clearing…' : 'Clear site'),
                )),
              ),
      ),

      // Panel 4: Clear browsing data
      h('div', { style: panel, 'data-browser-clear': true },
        h('span', { style: heading }, 'Clear browsing data'),
        h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } },
          'Active browser windows are closed automatically before clearing so changes take effect cleanly. Firefox and the agent-browser binary are never deleted.',
        ),
        CLEAR_ROWS.map((row, idx) => h(React.Fragment, { key: row.scope },
          idx > 0 && h('div', { style: rowDivider }),
          h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
              h('span', { style: { fontSize: 13, color: 'var(--cth-ink-900)' } }, row.title),
              h('span', { style: { fontSize: 12, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' } }, row.detail(stats)),
            ),
            h(Btn, {
              size: 'sm',
              disabled: !!busy || row.empty(stats),
              onClick: () => void handleClear(row.scope),
            }, busy === `clear:${row.scope}:` ? 'Clearing…' : row.action),
          ),
        )),
        h('div', { style: rowDivider }),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingTop: 2 } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
            h('span', { style: { fontSize: 13, fontWeight: 500, color: 'var(--cth-ink-900)' } }, 'Clear all browser data'),
            h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'Removes all cookies, logins, site storage, history, cache, downloads, and old agent sessions.'),
          ),
          confirmAll
            ? h('div', { style: { display: 'flex', gap: 8 } },
                h(Btn, { size: 'sm', disabled: !!busy, onClick: () => setConfirmAll(false) }, 'Cancel'),
                h(Btn, { kind: 'danger', size: 'sm', disabled: !!busy, onClick: () => void handleClear('all') }, busy === 'clear:all:' ? 'Clearing…' : 'Confirm clear all'),
              )
            : h(Btn, { kind: 'danger', size: 'sm', disabled: !!busy, onClick: () => setConfirmAll(true) }, 'Clear all data'),
        ),
      ),
    );
  };
}
