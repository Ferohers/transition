import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';

export type ChipTone = 'muted' | 'ok' | 'warn' | 'bad' | 'outline' | 'accent';

const CHIP_STYLES: Record<ChipTone, CSSProperties> = {
  muted: { background: 'var(--cth-cream-200)', color: 'var(--cth-ink-700)', border: '1px solid transparent' },
  ok: { background: 'var(--cth-status-success-tint)', color: 'var(--cth-status-success)', border: '1px solid transparent' },
  warn: { background: 'var(--cth-status-waiting-tint)', color: 'var(--cth-status-waiting)', border: '1px solid transparent' },
  bad: { background: 'var(--cth-status-blocked-tint)', color: 'var(--cth-status-blocked)', border: '1px solid transparent' },
  outline: { background: 'transparent', color: 'var(--cth-ink-500)', border: '1px solid var(--cth-ink-300)' },
  accent: { background: 'var(--cth-accent-soft)', color: 'var(--cth-accent-text)', border: '1px solid var(--cth-accent-line)' },
};

export function Chip({ tone = 'muted', children }: { tone?: ChipTone; children: ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '1px 7px',
        borderRadius: 'var(--cth-radius-pill, 999px)',
        fontFamily: 'var(--cth-font-figures)',
        fontSize: 11,
        fontWeight: 600,
        lineHeight: '16px',
        whiteSpace: 'nowrap',
        fontVariantNumeric: 'tabular-nums',
        ...CHIP_STYLES[tone],
      }}
    >
      {children}
    </span>
  );
}

export interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  kind?: 'secondary' | 'primary' | 'ghost';
  size?: 'sm' | 'md';
}

export function Btn({ kind = 'secondary', size = 'md', style, disabled, className, ...rest }: BtnProps) {
  const variant = kind === 'primary' ? 'primary' : kind === 'ghost' ? 'ghost' : 'default';
  const base: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: size === 'sm' ? 28 : 32,
    borderRadius: 'var(--cth-radius-md, 8px)',
    fontFamily: 'var(--cth-font-ui)',
    fontSize: size === 'sm' ? 12.5 : 13,
    fontWeight: kind === 'primary' ? 600 : 500,
    padding: size === 'sm' ? '0 10px' : '0 14px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    border:
      kind === 'primary'
        ? '1px solid var(--cth-accent)'
        : kind === 'ghost'
          ? '1px solid transparent'
          : '1px solid var(--cth-ink-300)',
    background:
      kind === 'primary'
        ? 'var(--cth-accent)'
        : kind === 'ghost'
          ? 'transparent'
          : 'var(--cth-control-base)',
    color: kind === 'primary' ? 'var(--cth-accent-ink)' : 'var(--cth-ink-900)',
    whiteSpace: 'nowrap',
    transition: 'background 110ms ease, border-color 110ms ease',
    ...style,
  };
  return (
    <button
      type="button"
      disabled={disabled}
      data-variant={variant}
      className={className ? `md-btn ${className}` : 'md-btn'}
      style={base}
      {...rest}
    />
  );
}

export function FilterChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        height: 26,
        padding: '0 10px',
        borderRadius: 'var(--cth-radius-pill, 999px)',
        border: on ? '1px solid var(--cth-accent-line)' : '1px solid var(--cth-ink-300)',
        background: on ? 'var(--cth-accent-soft)' : 'var(--cth-cream-100)',
        color: on ? 'var(--cth-accent-text)' : 'var(--cth-ink-700)',
        fontFamily: 'var(--cth-font-ui)',
        fontSize: 12,
        fontWeight: on ? 600 : 500,
        cursor: 'pointer',
      }}
    >
      {children}
    </button>
  );
}

export interface SegOption<T extends string> {
  value: T;
  label: string;
}

export function Seg<T extends string>({
  value,
  options,
  ariaLabel,
  onChange,
}: {
  value: T;
  options: readonly SegOption<T>[];
  ariaLabel: string;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        display: 'inline-flex',
        gap: 2,
        padding: 2,
        borderRadius: 8,
        border: '1px solid var(--cth-ink-300)',
        background: 'var(--cth-cream-200)',
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              border: 'none',
              background: active ? 'var(--cth-cream-100)' : 'transparent',
              color: active ? 'var(--cth-ink-900)' : 'var(--cth-ink-500)',
              fontFamily: 'var(--cth-font-ui)',
              fontSize: 12,
              fontWeight: active ? 600 : 500,
              cursor: 'pointer',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function SearchBox({
  value,
  onChange,
  placeholder = 'Search…',
  style,
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  style?: CSSProperties;
}) {
  return (
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      style={{
        boxSizing: 'border-box',
        padding: '5px 10px',
        borderRadius: 8,
        border: '1px solid var(--cth-ink-300)',
        background: 'var(--cth-cream-100)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
        fontSize: 12.5,
        ...style,
      }}
    />
  );
}

export function SelectBox<T extends string>({
  value,
  options,
  ariaLabel,
  onChange,
  style,
}: {
  value: T;
  options: readonly { value: T; label: string }[];
  ariaLabel: string;
  onChange: (next: T) => void;
  style?: CSSProperties;
}) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value as T)}
      style={{
        boxSizing: 'border-box',
        padding: '5px 10px',
        borderRadius: 8,
        border: '1px solid var(--cth-ink-300)',
        background: 'var(--cth-cream-100)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
        fontSize: 12.5,
        ...style,
      }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Bar({
  title,
  chip,
  sub,
  children,
}: {
  title: ReactNode;
  chip?: ReactNode;
  sub?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 10,
        padding: '12px 20px',
        borderBottom: '1px solid var(--cth-ink-100)',
        background: 'var(--cth-cream-100)',
        flexShrink: 0,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 220px', minWidth: 0 }}>
        <h1
          style={{
            margin: 0,
            fontSize: 18,
            lineHeight: '24px',
            letterSpacing: 'var(--cth-track-title, -0.02em)',
            fontWeight: 600,
            color: 'var(--cth-ink-900)',
          }}
        >
          {title}
        </h1>
        {chip}
        {sub && (
          <span
            style={{
              fontSize: 12,
              color: 'var(--cth-ink-500)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              minWidth: 0,
            }}
          >
            {sub}
          </span>
        )}
      </div>
      {children && <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>{children}</div>}
    </header>
  );
}

export function Kv({
  rows,
  labelMin = 96,
}: {
  rows: readonly { k: string; v: ReactNode; mono?: boolean }[];
  labelMin?: number;
}) {
  return (
    <dl
      style={{
        margin: 0,
        display: 'grid',
        gridTemplateColumns: `minmax(${labelMin}px, auto) 1fr`,
        columnGap: 12,
        rowGap: 6,
        fontSize: 12.5,
      }}
    >
      {rows.map((r) => (
        <div key={r.k} style={{ display: 'contents' }}>
          <dt style={{ color: 'var(--cth-ink-500)', whiteSpace: 'nowrap' }}>{r.k}</dt>
          <dd
            style={{
              margin: 0,
              color: 'var(--cth-ink-900)',
              minWidth: 0,
              overflowWrap: 'anywhere',
              fontFamily: r.mono ? 'var(--cth-font-mono)' : undefined,
              fontSize: r.mono ? 12 : undefined,
            }}
          >
            {r.v}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Switch({
  on,
  disabled,
  label,
  onChange,
}: {
  on: boolean;
  disabled?: boolean;
  label: string;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!on)}
      style={{
        width: 36,
        height: 20,
        padding: 2,
        borderRadius: 999,
        border: on ? '1px solid var(--cth-accent-line)' : '1px solid var(--cth-ink-300)',
        background: on ? 'var(--cth-accent)' : 'var(--cth-cream-200)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: on ? 'flex-end' : 'flex-start',
        transition: 'background 140ms ease',
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: 14,
          height: 14,
          borderRadius: '50%',
          background: on ? 'var(--cth-accent-ink)' : 'var(--cth-ink-500)',
          display: 'block',
        }}
      />
    </button>
  );
}

export function SectionH({ right, children }: { right?: ReactNode; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <span
        style={{
          fontFamily: 'var(--cth-font-mono)',
          fontSize: 10.5,
          fontWeight: 600,
          letterSpacing: 'var(--cth-track-rail, 0.10em)',
          textTransform: 'uppercase',
          color: 'var(--cth-ink-500)',
        }}
      >
        {children}
      </span>
      {right && (
        <span
          style={{
            fontFamily: 'var(--cth-font-figures)',
            fontSize: 11,
            color: 'var(--cth-ink-500)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {right}
        </span>
      )}
    </div>
  );
}
