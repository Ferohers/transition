import { n as React, l as jsx, t as useTranslation } from '../assets/index-ChdtDDPz.js';
import { e as Btn, o as Chip } from '../assets/ui-CyUfM8WT.js';

const row = { display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' };
const field = { padding: '6px 10px', borderRadius: 8, font: 'inherit', maxWidth: '100%',
  background: 'var(--cth-cream-50)', color: 'inherit', border: '1px solid var(--cth-ink-300)' };
const date = time => new Date(time).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const message = (t, key) => t('pro.memory.voiceNotes.' + key);
const targetName = (note, agents) => note.scope === 'agent'
  ? agents.find(agent => agent.id === note.target)?.name || note.target
  : note.target?.split(/[\\/]/).pop();

function VoiceNoteRow({ note, agents, reload }) {
  const { t } = useTranslation();
  const label = key => message(t, key);
  const [mode, setMode] = React.useState('');
  const [text, setText] = React.useState(note.text);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const target = targetName(note, agents);
  function close() {
    setText(note.text);
    setError('');
    setMode('');
  }
  async function change(method, patch = {}) {
    setBusy(true);
    try {
      const result = await window.cth.changeVoiceNote(note.id, method, { revision: note.revision, ...patch });
      if (!result?.ok) {
        setError(result?.error || label('failed'));
        return;
      }
      close();
      await reload();
    } catch {
      setError(label('failed'));
    } finally {
      setBusy(false);
    }
  }
  const button = (key, onClick, kind = 'default', disabled = false) =>
    jsx.jsx(Btn, { size: 'sm', kind, disabled: busy || disabled, onClick, children: label(key) });
  return jsx.jsxs('article', { style: { display: 'grid', gap: 10, padding: 16, border: '1px solid var(--cth-ink-300)',
    borderRadius: 12, background: 'var(--cth-cream-50)', overflowWrap: 'anywhere', minWidth: 0 },
    onKeyDown: event => { if (event.key === 'Escape' && mode && !busy) { event.stopPropagation(); close(); } },
    children: [
      jsx.jsxs('div', { style: row, children: [
        jsx.jsx(Chip, { tone: 'sky', children: label(note.category) }),
        note.topic && jsx.jsx('strong', { children: note.topic }),
        jsx.jsx('span', { style: { flex: 1 } }),
        jsx.jsx('time', { dateTime: new Date(note.createdAt).toISOString(),
          style: { fontSize: 12, color: 'var(--cth-ink-500)' }, children: date(note.createdAt) }),
      ] }),
      mode === 'edit' ? jsx.jsx('textarea', { 'aria-label': label('edit'), autoFocus: true, disabled: busy,
        style: { ...field, boxSizing: 'border-box', width: '100%', resize: 'vertical' }, rows: 4, maxLength: 1200,
        value: text, onChange: e => setText(e.target.value) })
        : jsx.jsx('div', { dir: 'auto', style: { fontSize: 15, lineHeight: 1.5 }, children: note.text }),
      jsx.jsxs('div', { style: { ...row, fontSize: 12, color: 'var(--cth-ink-700)' }, children: [
        jsx.jsx('span', { title: note.target ?? undefined, children:
          [label('author'), label(note.scope), target].filter(Boolean).join(' · ') }),
        jsx.jsx('span', { style: { flex: 1 } }),
        mode === 'edit' ? button('save', () => change('PATCH', { text }), 'primary', !text.trim() || text.trim() === note.text)
          : mode === 'delete' ? jsx.jsxs(React.Fragment, { children: [
            jsx.jsx('strong', { children: label('confirm') }),
            button('delete', () => change('DELETE'), 'primary'),
          ] }) : jsx.jsxs(React.Fragment, { children: [
            !note.archived && button('edit', () => setMode('edit')),
            button(note.archived ? 'restore' : 'archive', () => change('PATCH', { archived: !note.archived })),
            button('delete', () => setMode('delete'), 'ghost'),
          ] }),
        mode && button('cancel', close),
      ] }),
      error && jsx.jsx('div', { role: 'alert', children: error }),
      note.previous.length > 0 && jsx.jsxs('details', { style: { color: 'var(--cth-ink-500)', fontSize: 12 }, children: [
        jsx.jsx('summary', { style: { cursor: 'pointer' }, children: label('previous') }),
        [...note.previous].reverse().map((old, index) => jsx.jsx('p', { dir: 'auto',
          children: date(old.supersededAt) + ' · ' + old.text }, index)),
      ] }),
    ],
  });
}

export function VoiceNotes({ query, agents }) {
  const { t } = useTranslation();
  const label = key => message(t, key);
  const [notes, setNotes] = React.useState(null);
  const [scope, setScope] = React.useState('all');
  const [archived, setArchived] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const revision = React.useRef(0);
  const reload = React.useCallback(async () => {
    const request = ++revision.current;
    const result = await window.cth.voiceNotes().catch(() => null);
    if (request !== revision.current) return;
    setFailed(!result?.ok);
    if (result?.ok) setNotes(result.notes);
  }, []);
  React.useEffect(() => {
    const off = window.cth.onHiveMemoryChanged(event => { if (event?.source === 'voice') void reload(); });
    const reconnect = window.cth.onOfficeResync?.(reload);
    void reload();
    return () => { revision.current++; off?.(); reconnect?.(); };
  }, [reload]);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const shown = (notes || []).filter(note => {
    if (note.archived !== archived || (scope !== 'all' && scope !== note.scope)) return false;
    const searchable = [note.text, note.topic, label(note.category), targetName(note, agents)].join(' ').toLowerCase();
    return terms.every(term => searchable.includes(term));
  });
  return jsx.jsx('section', { 'data-voice-notes': true, style: { flex: 1, overflowY: 'auto', padding: '16px 18px',
    color: 'var(--cth-ink-900)', fontSize: 13 }, children: jsx.jsxs('div', { style: { display: 'grid', gap: 12,
      maxWidth: 760, margin: '0 auto', gridTemplateColumns: 'minmax(0, 1fr)' }, children: [
      jsx.jsxs('div', { style: row, children: [
        jsx.jsx('strong', { style: { flex: '1 1 auto', fontSize: 15 }, children: label('title') }),
        jsx.jsx('select', { 'aria-label': label('all'), value: scope, onChange: e => setScope(e.target.value), style: field,
          children: ['all','office','project','agent'].map(value => jsx.jsx('option', { value, children: label(value) }, value)) }),
        jsx.jsx(Btn, { size: 'sm', onClick: () => setArchived(!archived), children: label(archived ? 'active' : 'archived') }),
      ] }),
      failed ? jsx.jsxs('div', { role: 'alert', style: row, children: [label('failed'), jsx.jsx(Btn, { onClick: reload, children: label('retry') })] })
        : !notes ? jsx.jsx('span', { role: 'status', children: '…' })
        : shown.length ? shown.map(note => jsx.jsx(VoiceNoteRow, { note, agents, reload }, note.id + ':' + note.revision))
        : jsx.jsx('p', { style: { color: 'var(--cth-ink-500)' }, children: label(!notes.length && !archived ? 'hint' : 'empty') }),
    ] }) });
}
