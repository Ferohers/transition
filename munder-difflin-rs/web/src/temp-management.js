export const DEFAULT_TEMP_SHORTCUTS = [
  {
    id: 'integration-post',
    label: 'Post via Integration',
    enabled: true,
    builtIn: true,
    whenToUse: 'One-shot post or send through a configured Office broker integration (e.g. LinkedIn), with optional 1–2 quick web lookups if asked.',
    provider: 'opencode',
    agentFile: 'social-media-manager',
    requiresIntegration: '',
    outputMode: 'summary',
    deliverableContract: 'Send once via $MD_BROKER_URL/i/<id> and return the exact posted text plus HTTP status/response body in your done summary. Do not create evidence folders, extra probe loops, or receipt files.',
    maxToolCalls: 12,
    tokenCap: 60000,
    acceptResultAsFinal: true,
  },
  {
    id: 'agy-image',
    label: 'Create Image with AGY',
    enabled: true,
    builtIn: true,
    whenToUse: 'Generate a standalone image, poster, banner, or social visual in one pass with Antigravity (AGY).',
    provider: 'antigravity',
    agentFile: 'graphic-designer',
    requiresIntegration: '',
    outputMode: 'file',
    deliverableContract: 'Render the finished artwork (including typography/wordmark) in one AGY pass to the requested output file path and return that path. Never run Python/Pillow crop or zoom scripts.',
    maxToolCalls: 8,
    tokenCap: 60000,
    acceptResultAsFinal: true,
  },
  {
    id: 'quick-research',
    label: 'Quick Research, Slogan & Copy',
    enabled: true,
    builtIn: true,
    whenToUse: 'Fast lookup, slogan, headline, or short copy (1–3 focused searches max) that does not need a multi-stage report.',
    provider: '',
    agentFile: 'research-analyst',
    requiresIntegration: '',
    outputMode: 'summary',
    deliverableContract: 'Run at most 1–3 focused searches if needed, then return the concise answer, options, or sourced facts directly in your done summary.',
    maxToolCalls: 10,
    tokenCap: 50000,
    acceptResultAsFinal: true,
  },
];

const SAFE_ID = /^[a-z0-9][a-z0-9_-]{0,47}$/;

export function slugifyShortcutId(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function parsePositiveInt(raw, max) {
  const txt = String(raw ?? '').trim();
  if (!txt) return null;
  const n = Number.parseInt(txt, 10);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(n, max);
}

export function normalizeTempShortcuts(raw) {
  if (!Array.isArray(raw)) {
    return DEFAULT_TEMP_SHORTCUTS.map((item) => ({ ...item }));
  }
  const seen = new Set();
  const out = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const id = slugifyShortcutId(item.id);
    if (!id || !SAFE_ID.test(id) || seen.has(id)) continue;
    seen.add(id);
    out.push({
      id,
      label: String(item.label || id).trim().slice(0, 80) || id,
      enabled: item.enabled !== false,
      builtIn: item.builtIn === true,
      whenToUse: String(item.whenToUse || '').trim().slice(0, 400),
      provider: item.provider === 'opencode' || item.provider === 'antigravity' ? item.provider : '',
      agentFile: String(item.agentFile || '').trim(),
      requiresIntegration: String(item.requiresIntegration || '').trim(),
      outputMode: item.outputMode === 'file' ? 'file' : 'summary',
      deliverableContract: String(item.deliverableContract || '').trim().slice(0, 500),
      maxToolCalls: parsePositiveInt(item.maxToolCalls, 200),
      tokenCap: parsePositiveInt(item.tokenCap, 2000000),
      acceptResultAsFinal: item.acceptResultAsFinal !== false,
    });
  }
  return out;
}

export function toServerShortcutPayload(list) {
  return list.map((s) => {
    const row = {
      id: s.id,
      label: s.label,
      enabled: s.enabled !== false,
      builtIn: s.builtIn === true,
      whenToUse: s.whenToUse,
      outputMode: s.outputMode === 'file' ? 'file' : 'summary',
      deliverableContract: s.deliverableContract || 'Complete the requested action directly and return a concise done summary.',
      acceptResultAsFinal: s.acceptResultAsFinal !== false,
    };
    if (s.provider) row.provider = s.provider;
    if (s.agentFile) row.agentFile = s.agentFile;
    if (s.requiresIntegration) row.requiresIntegration = s.requiresIntegration;
    if (s.maxToolCalls) row.maxToolCalls = s.maxToolCalls;
    if (s.tokenCap) row.tokenCap = s.tokenCap;
    return row;
  });
}

export function validateShortcutDraft(draft, existingIds) {
  const id = slugifyShortcutId(draft.id || draft.label);
  if (!id || !SAFE_ID.test(id)) {
    return { ok: false, error: 'Use a short ID made of lowercase letters, numbers, dashes, or underscores.' };
  }
  if (existingIds.has(id)) {
    return { ok: false, error: `Shortcut "${id}" already exists.` };
  }
  const label = String(draft.label || '').trim();
  if (!label) return { ok: false, error: 'Give the shortcut a short name.' };
  const whenToUse = String(draft.whenToUse || '').trim();
  if (!whenToUse) return { ok: false, error: 'Describe when God should use this shortcut.' };
  const deliverableContract = String(draft.deliverableContract || '').trim();
  if (!deliverableContract) return { ok: false, error: 'Specify what counts as done.' };
  return {
    ok: true,
    shortcut: {
      id,
      label: label.slice(0, 80),
      enabled: true,
      builtIn: false,
      whenToUse: whenToUse.slice(0, 400),
      provider: draft.provider === 'opencode' || draft.provider === 'antigravity' ? draft.provider : '',
      agentFile: String(draft.agentFile || '').trim(),
      requiresIntegration: String(draft.requiresIntegration || '').trim(),
      outputMode: draft.outputMode === 'file' ? 'file' : 'summary',
      deliverableContract: deliverableContract.slice(0, 500),
      maxToolCalls: parsePositiveInt(draft.maxToolCalls, 200),
      tokenCap: parsePositiveInt(draft.tokenCap, 2000000),
      acceptResultAsFinal: draft.acceptResultAsFinal !== false,
    },
  };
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

const cardStyle = {
  background: 'var(--cth-cream-100)',
  border: '1px solid var(--cth-ink-300)',
  borderRadius: 10,
  padding: '12px 14px',
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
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

const areaBase = {
  ...inputBase,
  height: 'auto',
  minHeight: 58,
  padding: '6px 10px',
  resize: 'vertical',
  lineHeight: '18px',
};

const EMPTY_DRAFT = {
  label: '',
  id: '',
  whenToUse: '',
  provider: '',
  agentFile: '',
  requiresIntegration: '',
  outputMode: 'summary',
  deliverableContract: '',
  maxToolCalls: '12',
  tokenCap: '60000',
  acceptResultAsFinal: true,
};

export function createTempManagementSection(React, { Btn, Switch, Chip, proToast }) {
  const { createElement: h, useEffect, useState } = React;

  return function TempManagementSection({ config, heading, panel }) {
    const [items, setItems] = useState(() => normalizeTempShortcuts(config?.tempShortcuts));
    const [expandedId, setExpandedId] = useState(null);
    const [editState, setEditState] = useState(null);
    const [adding, setAdding] = useState(false);
    const [draft, setDraft] = useState(EMPTY_DRAFT);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
      const next = normalizeTempShortcuts(config?.tempShortcuts);
      setItems((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    }, [config?.tempShortcuts]);

    async function persist(nextList, successMsg) {
      setBusy(true);
      setError('');
      try {
        const res = await window.cth.updateConfig({
          tempShortcuts: toServerShortcutPayload(nextList),
        });
        const saved = normalizeTempShortcuts(res?.tempShortcuts ?? nextList);
        setItems(saved);
        if (successMsg && proToast) proToast(successMsg, { dedupeKey: 'temp-shortcuts' });
      } catch (err) {
        setError(err?.message || 'Could not save temp shortcut settings.');
      } finally {
        setBusy(false);
      }
    }

    function toggleEnabled(id, nextOn) {
      const next = items.map((s) => (s.id === id ? { ...s, enabled: nextOn } : s));
      void persist(next, nextOn ? `Enabled "${id}".` : `Disabled "${id}".`);
    }

    function openEdit(item) {
      if (expandedId === item.id) {
        setExpandedId(null);
        setEditState(null);
        return;
      }
      setExpandedId(item.id);
      setEditState({
        ...item,
        maxToolCalls: item.maxToolCalls ? String(item.maxToolCalls) : '',
        tokenCap: item.tokenCap ? String(item.tokenCap) : '',
      });
      setError('');
    }

    function saveEdit() {
      if (!editState) return;
      const next = items.map((s) =>
        s.id === editState.id
          ? {
              ...s,
              label: String(editState.label || s.label).trim().slice(0, 80) || s.id,
              whenToUse: String(editState.whenToUse || '').trim().slice(0, 400),
              provider: editState.provider === 'opencode' || editState.provider === 'antigravity' ? editState.provider : '',
              agentFile: String(editState.agentFile || '').trim(),
              requiresIntegration: String(editState.requiresIntegration || '').trim(),
              outputMode: editState.outputMode === 'file' ? 'file' : 'summary',
              deliverableContract: String(editState.deliverableContract || '').trim().slice(0, 500),
              maxToolCalls: parsePositiveInt(editState.maxToolCalls, 200),
              tokenCap: parsePositiveInt(editState.tokenCap, 2000000),
              acceptResultAsFinal: editState.acceptResultAsFinal !== false,
            }
          : s,
      );
      setExpandedId(null);
      setEditState(null);
      void persist(next, `Saved "${editState.label}".`);
    }

    function removeCustom(id) {
      const next = items.filter((s) => s.id !== id);
      if (expandedId === id) {
        setExpandedId(null);
        setEditState(null);
      }
      void persist(next, `Removed "${id}".`);
    }

    function addCustom() {
      const check = validateShortcutDraft(draft, new Set(items.map((s) => s.id)));
      if (!check.ok) {
        setError(check.error);
        return;
      }
      const next = [...items, check.shortcut];
      setAdding(false);
      setDraft(EMPTY_DRAFT);
      void persist(next, `Added shortcut "${check.shortcut.label}".`);
    }

    function resetDefaults() {
      const customOnly = items.filter((s) => !s.builtIn);
      const next = [...DEFAULT_TEMP_SHORTCUTS.map((d) => ({ ...d })), ...customOnly];
      setExpandedId(null);
      setEditState(null);
      void persist(next, 'Restored built-in shortcuts.');
    }

    function renderEditorFields(state, onChange) {
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 8, borderTop: '1px solid var(--cth-ink-100)' } },
        h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
          h('label', null,
            h('span', { style: fieldLabel }, 'Name'),
            h('input', {
              type: 'text',
              value: state.label,
              onChange: (e) => onChange({ ...state, label: e.target.value }),
              placeholder: 'Post to LinkedIn',
              style: inputBase,
            }),
          ),
          h('label', null,
            h('span', { style: fieldLabel }, 'Engine'),
            h('select', {
              value: state.provider || '',
              onChange: (e) => onChange({ ...state, provider: e.target.value }),
              style: inputBase,
            },
              h('option', { value: '' }, 'Floor default'),
              h('option', { value: 'opencode' }, 'OpenCode'),
              h('option', { value: 'antigravity' }, 'Antigravity (AGY)'),
            ),
          ),
        ),
        h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 } },
          h('label', null,
            h('span', { style: fieldLabel }, 'Output mode'),
            h('select', {
              value: state.outputMode || 'summary',
              onChange: (e) => onChange({ ...state, outputMode: e.target.value }),
              style: inputBase,
            },
              h('option', { value: 'summary' }, 'Summary only (no worktree)'),
              h('option', { value: 'file' }, 'File deliverable'),
            ),
          ),
          h('label', null,
            h('span', { style: fieldLabel }, 'Max tool calls'),
            h('input', {
              type: 'number',
              min: 1,
              max: 200,
              value: state.maxToolCalls,
              onChange: (e) => onChange({ ...state, maxToolCalls: e.target.value }),
              placeholder: '12',
              style: { ...inputBase, fontFamily: 'var(--cth-font-mono)' },
            }),
          ),
          h('label', null,
            h('span', { style: fieldLabel }, 'Token cap'),
            h('input', {
              type: 'number',
              min: 1000,
              max: 2000000,
              step: 5000,
              value: state.tokenCap,
              onChange: (e) => onChange({ ...state, tokenCap: e.target.value }),
              placeholder: '60000',
              style: { ...inputBase, fontFamily: 'var(--cth-font-mono)' },
            }),
          ),
        ),
        h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
          h('label', null,
            h('span', { style: fieldLabel }, 'Integration ID (optional)'),
            h('input', {
              type: 'text',
              value: state.requiresIntegration || '',
              onChange: (e) => onChange({ ...state, requiresIntegration: e.target.value }),
              placeholder: 'linkedin',
              style: { ...inputBase, fontFamily: 'var(--cth-font-mono)' },
            }),
          ),
          h('label', null,
            h('span', { style: fieldLabel }, 'Role template (optional)'),
            h('input', {
              type: 'text',
              value: state.agentFile || '',
              onChange: (e) => onChange({ ...state, agentFile: e.target.value }),
              placeholder: 'social-media-manager',
              style: { ...inputBase, fontFamily: 'var(--cth-font-mono)' },
            }),
          ),
        ),
        h('label', null,
          h('span', { style: fieldLabel }, 'When God should use this shortcut'),
          h('textarea', {
            value: state.whenToUse,
            onChange: (e) => onChange({ ...state, whenToUse: e.target.value }),
            placeholder: 'One-shot LinkedIn company page post via broker integration.',
            style: areaBase,
          }),
        ),
        h('label', null,
          h('span', { style: fieldLabel }, 'Done contract (what the temp returns)'),
          h('textarea', {
            value: state.deliverableContract,
            onChange: (e) => onChange({ ...state, deliverableContract: e.target.value }),
            placeholder: 'Send once and return exact posted text + HTTP status in done summary.',
            style: areaBase,
          }),
        ),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingTop: 4 } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
            h('span', { style: { fontSize: 12.5, fontWeight: 500, color: 'var(--cth-ink-900)' } }, 'Accept returned result as final'),
            h('span', { style: { fontSize: 11.5, color: 'var(--cth-ink-500)' } }, 'When on, Orchestrator delivers the returned link/result directly instead of running unasked browser or screenshot checks.'),
          ),
          h(Switch, {
            on: state.acceptResultAsFinal !== false,
            onChange: (v) => onChange({ ...state, acceptResultAsFinal: v }),
            label: 'Accept returned result as final',
          }),
        ),
      );
    }

    return h('div', { 'data-temp-management': true, style: { display: 'flex', flexDirection: 'column', gap: 14 } },
      h('div', { style: panel },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 260px' } },
            h('span', { style: heading }, 'Temp Management'),
            h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-500)' } },
              'Direct protocol shortcuts let temps execute routine actions immediately — skipping milestone checkpoints, brand-kit scans, extra receipts, and worktree cleanup. Normal multi-stage temps stay unchanged.',
            ),
          ),
          h('div', { style: { display: 'flex', gap: 8, flexShrink: 0 } },
            h(Btn, { size: 'sm', disabled: busy, onClick: resetDefaults }, 'Reset built-ins'),
            h(Btn, {
              kind: 'primary',
              size: 'sm',
              disabled: busy,
              onClick: () => { setAdding((v) => !v); setError(''); },
            }, adding ? 'Cancel' : '+ Add shortcut'),
          ),
        ),
        h('div', {
          style: {
            padding: '8px 10px',
            borderRadius: 8,
            background: 'var(--cth-cream-200)',
            border: '1px solid var(--cth-ink-100)',
            fontSize: 12,
            lineHeight: '17px',
            color: 'var(--cth-ink-700)',
          },
        }, 'Safety stays ON: OS kernel sandbox, protected folders, indirect-delete guards, and broker token limits still apply to every shortcut temp.'),
        error && h('div', { style: { fontSize: 12, color: 'var(--cth-status-blocked, #a83228)' } }, error),
      ),

      adding && h('div', { style: cardStyle, 'data-temp-shortcut-add': true },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
          h('span', { style: { fontSize: 13, fontWeight: 600, color: 'var(--cth-ink-900)' } }, 'New protocol shortcut'),
          h('span', { style: { fontSize: 11, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' } },
            `id: ${slugifyShortcutId(draft.id || draft.label) || '…'}`,
          ),
        ),
        renderEditorFields(draft, setDraft),
        h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: 8 } },
          h(Btn, { size: 'sm', onClick: () => { setAdding(false); setError(''); } }, 'Cancel'),
          h(Btn, { kind: 'primary', size: 'sm', disabled: busy, onClick: addCustom }, 'Save shortcut'),
        ),
      ),

      h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
        items.map((item) => {
          const isEditing = expandedId === item.id && editState;
          const engineLabel = item.provider === 'antigravity' ? 'Antigravity' : item.provider === 'opencode' ? 'OpenCode' : 'Floor default';
          return h('div', { key: item.id, style: cardStyle, 'data-temp-shortcut-id': item.id },
            h('div', { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 } },
              h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 } },
                h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                  h('span', { style: { fontSize: 13.5, fontWeight: 600, color: 'var(--cth-ink-900)' } }, item.label),
                  h('span', { style: { fontSize: 11, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' } }, item.id),
                  h(Chip, { tone: item.outputMode === 'file' ? 'accent' : 'muted' }, item.outputMode === 'file' ? 'File output' : 'Summary only'),
                  h(Chip, { tone: 'outline' }, engineLabel),
                  item.maxToolCalls && h(Chip, { tone: 'muted' }, `≤ ${item.maxToolCalls} tools`),
                  item.tokenCap && h(Chip, { tone: 'muted' }, `${Math.round(item.tokenCap / 1000)}k tok`),
                  item.requiresIntegration && h(Chip, { tone: 'ok' }, `api: ${item.requiresIntegration}`),
                ),
                h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-700)' } }, item.whenToUse),
                h('span', { style: { fontSize: 11.5, lineHeight: '16px', color: 'var(--cth-ink-500)' } }, `Done: ${item.deliverableContract}`),
              ),
              h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 } },
                h(Btn, { size: 'sm', disabled: busy, onClick: () => openEdit(item) }, isEditing ? 'Close' : 'Edit'),
                !item.builtIn && h(Btn, { size: 'sm', disabled: busy, onClick: () => removeCustom(item.id) }, 'Delete'),
                h(Switch, {
                  on: item.enabled,
                  disabled: busy,
                  onChange: (nextOn) => toggleEnabled(item.id, nextOn),
                  label: `Toggle ${item.label}`,
                }),
              ),
            ),
            isEditing && h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10 } },
              renderEditorFields(editState, setEditState),
              h('div', { style: { display: 'flex', justifyContent: 'flex-end', gap: 8 } },
                h(Btn, { size: 'sm', onClick: () => { setExpandedId(null); setEditState(null); } }, 'Cancel'),
                h(Btn, { kind: 'primary', size: 'sm', disabled: busy, onClick: saveEdit }, 'Save changes'),
              ),
            ),
          );
        }),
      ),
    );
  };
}
