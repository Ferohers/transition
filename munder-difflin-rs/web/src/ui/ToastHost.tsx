import { useSyncExternalStore } from 'react';
import { Chip } from './primitives';

export type ToastTone = 'neutral' | 'ok' | 'warn' | 'bad';

export interface ToastAction {
  label: string;
  run: () => void;
}

export interface ToastOptions {
  tone?: ToastTone;
  badge?: string;
  action?: ToastAction;
  dedupeKey?: string;
  ms?: number;
  wrap?: boolean;
}

interface ToastEntry {
  id: number;
  text: string;
  tone: ToastTone;
  badge?: string;
  action?: ToastAction;
  dedupeKey?: string;
  wrap?: boolean;
}

let list: ToastEntry[] = [];
let seq = 0;
const subs = new Set<() => void>();
const timers = new Map<number, ReturnType<typeof setTimeout>>();

function emit(next: ToastEntry[]) {
  list = next;
  subs.forEach((fn) => fn());
}

export function dismissToast(id: number) {
  const t = timers.get(id);
  if (t) {
    clearTimeout(t);
    timers.delete(id);
  }
  emit(list.filter((x) => x.id !== id));
}

export function showToast(text: string, opts: ToastOptions = {}): number {
  const key = opts.dedupeKey?.trim() || undefined;
  const existing = key ? list.find((x) => x.dedupeKey === key) : undefined;
  const id = existing ? existing.id : ++seq;
  const entry: ToastEntry = {
    id,
    text,
    tone: opts.tone ?? 'neutral',
    badge: opts.badge,
    action: opts.action,
    dedupeKey: key,
    wrap: opts.wrap,
  };
  emit(existing ? list.map((x) => (x.id === id ? entry : x)) : [...list, entry]);
  const prev = timers.get(id);
  if (prev) clearTimeout(prev);
  const ms = typeof opts.ms === 'number' && opts.ms > 0 ? opts.ms : 5000;
  timers.set(
    id,
    setTimeout(() => {
      timers.delete(id);
      dismissToast(id);
    }, ms),
  );
  return id;
}

function subscribe(cb: () => void) {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}

export function ToastHost() {
  const toasts = useSyncExternalStore(subscribe, () => list, () => list);
  if (toasts.length === 0) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        left: 16,
        right: 16,
        bottom: 18,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        zIndex: 300,
        pointerEvents: 'none',
      }}
    >
      {toasts.map((x) => (
        <div
          key={x.id}
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minHeight: 36,
            boxSizing: 'border-box',
            padding: '4px 8px 4px 12px',
            borderRadius: 10,
            background: 'var(--cth-cream-100)',
            border:
              x.tone === 'bad'
                ? '1px solid color-mix(in srgb, var(--cth-status-blocked) 45%, var(--cth-ink-300))'
                : '1px solid var(--cth-ink-300)',
            color: 'var(--cth-ink-900)',
            fontFamily: 'var(--cth-font-ui)',
            fontSize: 13,
            lineHeight: '18px',
            boxShadow: '0 8px 24px rgba(26,25,22,.16), 0 2px 6px rgba(26,25,22,.08)',
            maxWidth: 'min(640px, calc(100% - 24px))',
          }}
        >
          {x.badge && (
            <Chip tone={x.tone === 'bad' ? 'bad' : x.tone === 'ok' ? 'ok' : 'warn'}>{x.badge}</Chip>
          )}
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              minWidth: 0,
              color: 'var(--cth-ink-700)',
            }}
          >
            {x.text}
          </span>
          {x.action && (
            <button
              type="button"
              onClick={() => {
                x.action?.run();
                dismissToast(x.id);
              }}
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--cth-ink-900)',
                font: 'inherit',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '0 4px',
                flexShrink: 0,
              }}
            >
              {x.action.label}
            </button>
          )}
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => dismissToast(x.id)}
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              border: 'none',
              background: 'transparent',
              color: 'var(--cth-ink-500)',
              cursor: 'pointer',
              fontSize: 15,
              lineHeight: 1,
              flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
