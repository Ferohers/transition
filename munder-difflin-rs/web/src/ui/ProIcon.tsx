import type { CSSProperties } from 'react';

const PATHS = {
  advance: 'M3 15h18v4H3zM5 15V9a1 1 0 011-1h9l6-2v9M15 8v7',
  home: 'M3 11l9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5',
  tasks: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1zM9 5v14M15 5v14',
  inbox: 'M3 13l3-8h12l3 8v6H3zM3 13h5l2 3h4l2-3h5',
  chat: 'M5 4h14a2 2 0 012 2v10a2 2 0 01-2 2h-7l-5 3v-3H5a2 2 0 01-2-2V6a2 2 0 012-2zM7 9h10M7 13h7',
  automations: 'M13 2L4 14h7l-1 8 9-12h-7z',
  memory: 'M6 6m-2.5 0a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M18 8m-2.5 0a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M9 18m-2.5 0a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M17 17m-2.5 0a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M8 7.5l7.5 1M7.5 8l1 7.5M11.5 18h3M16 10l1 4.5',
  capabilities: 'M12 3l2 3h3l1 3 3 2-1 3 1 3-3 2-1 3h-3l-2 3-2-3H7l-1-3-3-2 1-3-1-3 3-2 1-3h3zM12 12m-3 0a3 3 0 106 0a3 3 0 10-6 0',
  integrations: 'M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 01-11 0zM12 17v4',
  agents: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  team: 'M9 8m-3.5 0a3.5 3.5 0 107 0a3.5 3.5 0 10-7 0M2.5 20a6.5 6.5 0 0113 0M17 9m-2.5 0a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M15.5 14.5a5 5 0 016 5.5',
  chevronLeft: 'M15 6l-6 6 6 6',
  chevronRight: 'M9 6l6 6-6 6',
  chevronUp: 'M6 15l6-6 6 6',
  chevronDown: 'M6 9l6 6 6-6',
  settings: 'M12 12m-3 0a3 3 0 106 0a3 3 0 10-6 0M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z',
  plus: 'M12 5v14M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  send: 'M4 12l16-8-6 16-2-6z',
  gauge: 'M12 13l4-4M12 21a9 9 0 110-18 9 9 0 010 18zM5 15h2M17 15h2',
  sun: 'M12 12m-4 0a4 4 0 108 0a4 4 0 10-8 0M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M19.1 4.9l-1.5 1.5M6.4 17.6l-1.5 1.5',
  moon: 'M21 13.2A9 9 0 1110.8 3a7 7 0 0010.2 10.2z',
  palette: 'M12 3a9 9 0 100 18c1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 005-5c0-4.1-4-7.4-9-7.4zM7.5 11.5m-1 0a1 1 0 102 0a1 1 0 10-2 0M10 7.5m-1 0a1 1 0 102 0a1 1 0 10-2 0M14.5 7m-1 0a1 1 0 102 0a1 1 0 10-2 0M17.5 10.5m-1 0a1 1 0 102 0a1 1 0 10-2 0',
  alert: 'M12 4l9 16H3zM12 10v4M12 17h.01',
  ask: 'M9.5 9a2.5 2.5 0 015 0c0 1.8-2.5 2-2.5 4M12 17h.01M12 12m-9 0a9 9 0 1018 0a9 9 0 10-18 0',
  check: 'M5 12l5 5L20 7',
  copy: 'M9 9h10v11H9zM5 15V4h11',
  external: 'M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1h5',
  folder: 'M3 7a1 1 0 011-1h5l2 2h9a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1z',
  hook: 'M12 3v9a4 4 0 01-8 0v-1M12 3l3 3M12 3L9 6M20 12a4 4 0 01-8 0',
  clock: 'M12 12m-9 0a9 9 0 1018 0a9 9 0 10-18 0M12 7v5l3 2',
  bell: 'M18 16V11a6 6 0 10-12 0v5l-2 3h16zM10 22h4',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 3.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z',
} as const;

export type ProIconName = keyof typeof PATHS;

export function ProIcon({
  name,
  size = 16,
  style,
}: {
  name: ProIconName;
  size?: number;
  style?: CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ display: 'block', flexShrink: 0, ...style }}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

const DOT_TOKEN: Record<string, string> = {
  sleeping: 'var(--cth-dot-idle)',
  idle: 'var(--cth-dot-idle)',
  working: 'var(--cth-dot-working)',
  thinking: 'var(--cth-status-thinking)',
  typing: 'var(--cth-status-typing)',
  waiting: 'var(--cth-status-waiting)',
  blocked: 'var(--cth-status-blocked)',
  looping: 'var(--cth-status-looping)',
  compacting: 'var(--cth-status-compacting)',
};

export function StatusDot({ status = 'idle', size = 7 }: { status?: string; size?: number }) {
  const key = status.toLowerCase();
  const token = DOT_TOKEN[key] ?? 'var(--cth-dot-idle)';
  const hollow = key === 'idle' || key === 'sleeping';
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        background: hollow ? 'transparent' : token,
        boxShadow: hollow
          ? `inset 0 0 0 ${size >= 8 ? 2 : 1.5}px ${token}`
          : '0 0 0 1px color-mix(in srgb, var(--cth-ink-900) 24%, transparent)',
      }}
    />
  );
}
