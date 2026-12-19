import { n as React, l as jsx, t as useTranslation } from '../assets/index-ChdtDDPz.js';
import { aA as ProIcon } from '../assets/ui-CyUfM8WT.js';

// Store both axes as fractions of the available travel. CSS places an unmoved widget.
const positionKey = compact => 'cth.home.quota.' + (compact ? 'mobile' : 'desktop');
const resetEvent = 'office:quota-position-reset';
const clamp = n => Math.max(0, Math.min(1, n));

function readPosition(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (Number.isFinite(value)) return { x: clamp(value), y: 0 }; // Earlier horizontal position.
    if (Number.isFinite(value?.x) && Number.isFinite(value?.y)) return { x: clamp(value.x), y: clamp(value.y) };
  } catch { /* Storage is optional. */ }
  return null;
}

export function resetQuotaPosition() {
  for (const compact of [false, true]) localStorage.removeItem(positionKey(compact));
  window.dispatchEvent(new Event(resetEvent));
}

function travel(button) {
  const area = button.parentElement.getBoundingClientRect();
  const rect = button.getBoundingClientRect();
  return {
    left: rect.left - area.left, top: rect.top - area.top,
    width: Math.max(1, area.width - rect.width), height: Math.max(1, area.height - rect.height),
  };
}

function useQuotaDrag(key, button) {
  const [position, setPosition] = React.useState(() => readPosition(key));
  const drag = React.useRef(null);
  const moved = React.useRef(false);
  React.useEffect(() => {
    const reset = () => setPosition(null);
    window.addEventListener(resetEvent, reset);
    return () => window.removeEventListener(resetEvent, reset);
  }, []);
  function save(value) {
    setPosition(value);
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Keep the session position. */ }
  }
  function move(e, finish = false) {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (finish) drag.current = null;
    if (!moved.current && Math.hypot(dx, dy) < 5) return;
    moved.current = true;
    const next = { x: clamp((d.left + dx) / d.width), y: clamp((d.top + dy) / d.height) };
    if (finish) save(next);
    else setPosition(next);
  }
  return {
    position, moved,
    handlers: {
      onPointerDown(e) {
        if (!e.isPrimary || e.button !== 0) return;
        moved.current = false;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, start: position, ...travel(button.current) };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove: e => move(e),
      onPointerUp: e => move(e, true),
      onLostPointerCapture(e) {
        if (drag.current?.id !== e.pointerId) return;
        setPosition(drag.current.start);
        drag.current = null;
      },
    },
    onKeyDown(e) {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      const { left, top, width, height } = travel(button.current);
      const x = left / width;
      const y = top / height;
      save({
        x: clamp(({ ArrowLeft: x - 0.05, ArrowRight: x + 0.05, Home: 0, End: 1 })[e.key] ?? x),
        y: clamp(({ ArrowUp: y - 0.05, ArrowDown: y + 0.05 })[e.key] ?? y),
      });
    },
  };
}

// Only the floor uses this small sprite. Settings keeps the full-color provider marks.
const agySprite = new URL('../assets/antigravity-pixel.svg', import.meta.url).href;
function quotaMark(Mark, engine, size) {
  return engine === 'antigravity'
    ? jsx.jsx('img', { src: agySprite, alt: '', width: size, height: size, draggable: false })
    : jsx.jsx(Mark, { engine, size });
}

function meter(row) {
  if (row.left == null) return null;
  return jsx.jsx('span', {
    className: 'cth-lim-bar quota-meter', 'aria-hidden': true,
    children: jsx.jsx('span', {
      'data-level': row.left <= 10 ? 'low' : row.left <= 20 ? 'warning' : 'normal',
      style: { width: row.left + '%' },
    }),
  });
}

export function HomeQuota({ compact, rows, checking, Mark }) {
  const { t } = useTranslation();
  const [open, setOpen] = React.useState(false);
  const root = React.useRef(null);
  const button = React.useRef(null);
  const panelId = React.useId();
  const { position, handlers, moved, onKeyDown } = useQuotaDrag(positionKey(compact), button);
  const [saving, setSaving] = React.useState(false);
  const [failed, setFailed] = React.useState(false);
  const hide = async () => {
    const key = compact ? 'homeQuotaMobile' : 'homeQuotaDesktop';
    setSaving(true);
    setFailed(false);
    try {
      const saved = await window.cth.updateConfig({ [key]: false });
      if (saved?.[key] !== false) setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  };
  React.useEffect(() => {
    if (!open) return;
    const dismiss = e => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    const escape = e => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('pointerdown', dismiss, true);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss, true);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  const title = t('settings.general.remainingQuota');
  const empty = t(checking ? 'pro.limits.checking' : 'pro.limits.notAvailable');
  const least = rows.filter(r => r.left != null).sort((a, b) => a.left - b.left)[0];
  const label = least ? least.name + ' · ' + t('pro.limits.left', { pct: least.pct }) : title + ' · ' + empty;
  return jsx.jsxs('div', {
    className: 'quota-track', ref: root,
    style: position ? { '--x': position.x, '--y': position.y } : undefined,
    'data-placed': !!position || undefined,
    'data-above': position?.y > 0.5 || undefined,
    'data-near-top': (!position || position.y < 0.16) || undefined,
    children: [
      jsx.jsxs('button', {
        ...handlers, onKeyDown, type: 'button', ref: button, className: 'cth-lim-chip', 'data-home-quota': true,
        'aria-label': label, 'aria-expanded': open, 'aria-controls': open ? panelId : undefined,
        title: label + ' · ' + t('settings.general.moveQuota'),
        onClick: e => {
          if (e.detail === 0 || !moved.current) setOpen(value => !value);
        },
        children: [
          jsx.jsxs('span', { className: 'cth-lim-cell', children: [
            jsx.jsxs('span', { className: 'cth-lim-top', children: [
              least ? quotaMark(Mark, least.engine, 13) : jsx.jsx(ProIcon, { name: 'gauge', size: 13 }),
              jsx.jsx('span', { className: 'cth-lim-num', children:
                jsx.jsx('bdi', { dir: 'ltr', children: least ? least.pct + '%' : checking ? '…' : '—' }),
              }),
            ] }),
            least && meter(least),
          ] }),
          jsx.jsx('span', { className: 'cth-lim-end', 'aria-hidden': true }),
        ],
      }),
      open && jsx.jsxs('section', {
        id: panelId, 'data-quota-details': true, 'aria-label': title, tabIndex: 0,
        children: [
          jsx.jsxs('div', { className: 'quota-heading', children: [
            jsx.jsx('strong', { ...handlers, title: t('settings.general.moveQuota'), children: title }),
            jsx.jsx('button', {
              type: 'button', className: 'cth-lim-btn', disabled: saving, onClick: hide,
              title: t('settings.general.hideQuota'), 'aria-label': t('settings.general.hideQuota'),
              children: jsx.jsx('svg', {
                width: 10, height: 10, viewBox: '0 0 10 10', fill: 'currentColor', 'aria-hidden': true,
                children: jsx.jsx('path', { d: 'M0 0h2v2H0zm8 0h2v2H8zM2 2h2v2H2zm4 0h2v2H6zM4 4h2v2H4zM2 6h2v2H2zm4 0h2v2H6zM0 8h2v2H0zm8 0h2v2H8z' }),
              }),
            }),
          ] }),
          failed && jsx.jsx('span', { role: 'alert', children: t('pro.god.saveFailed') }),
          ...rows.map(row => jsx.jsxs('div', { 'data-usage-engine': row.engine, children: [
            quotaMark(Mark, row.engine, 16),
            jsx.jsx('span', { children: row.name }),
            row.left == null ? jsx.jsx('small', { children: empty })
              : jsx.jsx('bdi', { dir: 'ltr', children: row.pct + '%' }),
            meter(row),
            row.reset && jsx.jsx('small', { children: row.reset }),
          ] }, row.engine)),
        ],
      }),
    ],
  });
}
