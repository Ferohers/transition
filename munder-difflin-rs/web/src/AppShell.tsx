import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { mdApi, type FlowHealthLevel, type RosterAgent, type UsageLimitsResponse } from './api/client';
import { AddAgentSheet } from './components/AddAgentSheet';
import { HomeFloorOverview, type HomeViewMode } from './components/HomeFloorOverview';
import { HomeUsageBoard } from './components/HomeUsageBoard';
import { useOfficeEvents } from './hooks/useOfficeEvents';
import { AdvanceScreen } from './screens/AdvanceScreen';
import { AutomationsScreen } from './screens/AutomationsScreen';
import { CapabilitiesScreen } from './screens/CapabilitiesScreen';
import { InboxScreen } from './screens/InboxScreen';
import { IntegrationsScreen } from './screens/IntegrationsScreen';
import { MemoryScreen } from './screens/MemoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { TasksScreen } from './screens/TasksScreen';
import { TeammateScreen } from './screens/TeammateScreen';
import { ProIcon, StatusDot, type ProIconName } from './ui/ProIcon';
import { Chip } from './ui/primitives';
import { ToastHost, showToast } from './ui/ToastHost';

export type ShellScreen =
  | 'home'
  | 'tasks'
  | 'inbox'
  | 'automations'
  | 'memory'
  | 'capabilities'
  | 'integrations'
  | 'advance'
  | 'settings'
  | `teammate:${string}`;

export interface AppShellProps {
  /** Optional slot for the PixiJS office floor canvas on the Home screen. */
  floorSlot?: ReactNode;
  initialScreen?: ShellScreen;
}

const WORK_NAV: readonly { id: Exclude<ShellScreen, 'settings' | `teammate:${string}`>; label: string; icon: ProIconName }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'tasks', label: 'Tasks', icon: 'tasks' },
  { id: 'inbox', label: 'Inbox', icon: 'inbox' },
  { id: 'automations', label: 'Automations', icon: 'automations' },
  { id: 'memory', label: 'Memory', icon: 'memory' },
  { id: 'capabilities', label: 'Capabilities', icon: 'capabilities' },
  { id: 'integrations', label: 'Integrations', icon: 'integrations' },
  { id: 'advance', label: 'Advance', icon: 'advance' },
];

function healthColor(level: FlowHealthLevel): string {
  if (level === 'red') return 'var(--cth-status-blocked)';
  if (level === 'yellow') return 'var(--cth-status-waiting)';
  return 'var(--cth-status-success)';
}

function topLimitPct(limits: UsageLimitsResponse | null, engineKey: string): number | null {
  if (!limits?.engines) return null;
  const eng = limits.engines.find((e) => e.engine === engineKey);
  if (!eng || eng.failed || !eng.windows?.length) return null;
  let max = 0;
  for (const w of eng.windows) {
    if (typeof w.usedPercent === 'number' && w.usedPercent > max) max = w.usedPercent;
  }
  return max > 0 ? Math.round(max) : null;
}

export function AppShell({ floorSlot, initialScreen = 'home' }: AppShellProps) {
  const [screen, setScreen] = useState<ShellScreen>(initialScreen);
  const [inboxThread, setInboxThread] = useState<string>('askme');
  const [agents, setAgents] = useState<RosterAgent[]>([]);
  const [projects, setProjects] = useState<string[]>([]);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [blockerCount, setBlockerCount] = useState(0);
  const [health, setHealth] = useState<FlowHealthLevel>('green');
  const [limits, setLimits] = useState<UsageLimitsResponse | null>(null);
  const [limitsOpen, setLimitsOpen] = useState(false);
  const [addingAgent, setAddingAgent] = useState(false);
  const [collapsed, setCollapsed] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 760 : false,
  );
  const [railWidth, setRailWidth] = useState(288);
  const [resizing, setResizing] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [officeOpen, setOfficeOpen] = useState(true);
  const [homeMode, setHomeMode] = useState<HomeViewMode>('floor');
  const [dark, setDark] = useState(() => {
    try {
      return document.documentElement.dataset.cthTheme === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.dataset.cthTheme = dark ? 'dark' : 'light';
  }, [dark]);

  const openAskMe = useCallback(() => {
    setInboxThread('askme');
    setScreen('inbox');
  }, []);

  const loadSnapshot = useCallback(async () => {
    try {
      const [roster, blockers, flow, lim, ws] = await Promise.all([
        mdApi.getRoster(),
        mdApi.getBlockers(false),
        mdApi.getFlowDiagnostics().catch(() => null),
        mdApi.getUsageLimits().catch(() => null),
        mdApi.listManagedWorkspaces().catch(() => null),
      ]);
      setAgents(roster.agents ?? []);
      setBlockerCount(blockers.count ?? 0);
      if (flow?.overall) setHealth(flow.overall);
      if (lim) setLimits(lim);
      if (ws?.workspaces) {
        const names = ws.workspaces.map((w) => w.name).filter(Boolean);
        if (ws.brandkit && !names.includes('brandkit')) names.unshift('brandkit');
        setProjects(names);
      }
    } catch {
      // keep previous snapshot
    }
  }, []);

  useEffect(() => {
    void loadSnapshot();
  }, [loadSnapshot]);

  useOfficeEvents((ev) => {
    if (ev.channel === 'roster:updated' || ev.channel === 'system:flowHealth') {
      void loadSnapshot();
    } else if (ev.channel === 'provider:freeMessagesExhausted') {
      const agentId = typeof ev.payload.agentId === 'string' ? ev.payload.agentId : 'agent';
      const who = agents.find((a) => a.id === agentId)?.name || agentId;
      const reset = typeof ev.payload.resetAt === 'string' ? ev.payload.resetAt.trim() : '';
      showToast(`${who}${reset ? ` · resets ${reset}` : ' · quota reached'}`, {
        tone: 'bad',
        badge: 'Out of free messages',
        dedupeKey: `quota:${agentId}`,
        ms: 7000,
        action: { label: 'Ask me', run: openAskMe },
      });
      void loadSnapshot();
    } else if (ev.channel === 'control:toolApprovalPending') {
      const agentId = typeof ev.payload.agentId === 'string' ? ev.payload.agentId : 'agent';
      const tool = typeof ev.payload.tool === 'string' ? ev.payload.tool : 'a tool';
      showToast(`${agentId} wants to run ${tool}`, {
        tone: 'warn',
        badge: 'Ask me',
        dedupeKey: `approval:${agentId}`,
        ms: 8000,
        action: { label: 'Ask me', run: openAskMe },
      });
      void loadSnapshot();
    } else if (ev.channel === 'hive:message' && (ev.payload.to === 'human' || ev.payload.needsHuman)) {
      void loadSnapshot();
    }
  });

  useEffect(() => {
    if (!resizing) return;
    const onMove = (e: PointerEvent) => {
      const next = Math.min(480, Math.max(220, Math.round(e.clientX)));
      setRailWidth(next);
    };
    const onUp = () => setResizing(false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [resizing]);

  const activeAgent = screen.startsWith('teammate:')
    ? agents.find((a) => `teammate:${a.id}` === screen)
    : undefined;

  const ocPct = topLimitPct(limits, 'opencode');
  const agPct = topLimitPct(limits, 'antigravity');

  return (
    <div
      data-md-app-shell="ts"
      style={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        background: 'var(--cth-cream-50)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
      }}
    >
      {/* Left ProRail */}
      <aside
        data-pro-rail={collapsed ? 'collapsed' : 'open'}
        aria-label="Office navigation"
        style={{
          position: 'relative',
          flexShrink: 0,
          width: collapsed ? 54 : railWidth,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          background: 'var(--cth-paper-100)',
          borderRight: '1px solid var(--cth-ink-300)',
          borderTopRightRadius: 14,
          borderBottomRightRadius: 14,
          transition: resizing ? 'none' : 'width 120ms ease',
          zIndex: 100,
        }}
      >
        {!collapsed && (
          <div
            className="md-rail-edge"
            data-resizing={resizing ? 'true' : 'false'}
            title="Drag to resize sidebar"
            onPointerDown={(e) => {
              e.preventDefault();
              setResizing(true);
            }}
          />
        )}
        {/* Collapse toggle pill on right edge */}
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            position: 'absolute',
            top: 16,
            insetInlineEnd: -13,
            zIndex: 110,
            width: 26,
            height: 26,
            borderRadius: '50%',
            background: 'var(--cth-cream-100)',
            border: '1px solid var(--cth-ink-300)',
            display: 'grid',
            placeItems: 'center',
            color: 'var(--cth-ink-500)',
            cursor: 'pointer',
            boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
            padding: 0,
          }}
        >
          <ProIcon name={collapsed ? 'chevronRight' : 'chevronLeft'} size={12} />
        </button>

        {/* Top breathing space matching original ProRail */}
        <div style={{ height: 14, flexShrink: 0 }} />

        {/* Scrollable nav + office team */}
        <div
          className="cth-scroll-hidden"
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            overflowX: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <nav
            style={{
              padding: collapsed ? '4px 10px' : '4px 8px',
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
            }}
          >
            {WORK_NAV.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className="md-nav-row"
                  title={collapsed ? item.label : undefined}
                  aria-label={collapsed ? item.label : undefined}
                  onClick={() => setScreen(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    gap: 9,
                    height: 32,
                    padding: collapsed ? 0 : '6px 8px',
                    borderRadius: 8,
                    border: 'none',
                    background: active ? 'var(--cth-surface-active)' : 'transparent',
                    color: active ? 'var(--cth-ink-900)' : 'var(--cth-ink-700)',
                    font: 'inherit',
                    fontSize: 13.5,
                    fontWeight: active ? 500 : 400,
                    cursor: 'pointer',
                    textAlign: 'left',
                    width: '100%',
                  }}
                >
                  <ProIcon
                    name={item.icon}
                    size={15}
                    style={{ color: active ? 'var(--cth-ink-900)' : 'var(--cth-ink-500)' }}
                  />
                  {!collapsed && (
                    <>
                      <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.label}
                      </span>
                      {item.id === 'inbox' && blockerCount > 0 && <Chip tone="warn">{blockerCount}</Chip>}
                      {item.id === 'advance' && (
                        <span
                          title={`Advance: ${health === 'red' ? 'Blocked' : health === 'yellow' ? 'Degraded' : 'Healthy'}`}
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            flexShrink: 0,
                            background: healthColor(health),
                          }}
                        />
                      )}
                    </>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Main Office section */}
          {!collapsed && (
            <div style={{ marginTop: 10, padding: '0 8px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 6px 4px',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOfficeOpen((o) => !o)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5,
                    flex: 1,
                    minWidth: 0,
                    border: 'none',
                    background: 'transparent',
                    padding: 0,
                    cursor: 'pointer',
                    color: 'var(--cth-ink-500)',
                    fontFamily: 'var(--cth-font-mono)',
                    fontSize: 10.5,
                    fontWeight: 600,
                    letterSpacing: 'var(--cth-track-rail, 0.10em)',
                    textTransform: 'uppercase',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-grid',
                      placeItems: 'center',
                      transform: officeOpen ? 'rotate(90deg)' : 'none',
                      transition: 'transform 120ms',
                    }}
                  >
                    <ProIcon name="chevronRight" size={10} />
                  </span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Main Office
                  </span>
                  <span style={{ fontVariantNumeric: 'tabular-nums', opacity: 0.8 }}>{agents.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAddingAgent(true)}
                  title="Add agent"
                  aria-label="Add agent"
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 5,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'transparent',
                    color: 'var(--cth-ink-500)',
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                    padding: 0,
                    flexShrink: 0,
                  }}
                >
                  <ProIcon name="plus" size={11} />
                </button>
              </div>

              {officeOpen && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingBottom: 8 }}>
                  <button
                    type="button"
                    className="md-nav-row"
                    onClick={() => setAddingAgent(true)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      height: 30,
                      margin: '2px 2px 4px',
                      padding: '0 10px',
                      borderRadius: 8,
                      border: '1px dashed var(--cth-ink-300)',
                      background: 'transparent',
                      color: 'var(--cth-ink-500)',
                      font: 'inherit',
                      fontSize: 12.5,
                      cursor: 'pointer',
                      width: 'calc(100% - 4px)',
                    }}
                  >
                    <ProIcon name="plus" size={12} />
                    <span>Add an agent</span>
                  </button>

                  {agents.map((a) => {
                    const key: ShellScreen = `teammate:${a.id}`;
                    const active = screen === key;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        className="md-nav-row"
                        onClick={() => setScreen(key)}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 3,
                          padding: '7px 10px',
                          borderRadius: 9,
                          border: active ? '1px solid var(--cth-ink-300)' : '1px solid transparent',
                          background: active ? 'var(--cth-surface-active)' : 'var(--cth-paper-200)',
                          color: 'var(--cth-ink-900)',
                          font: 'inherit',
                          cursor: 'pointer',
                          textAlign: 'left',
                          width: '100%',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 7, width: '100%' }}>
                          <StatusDot status={a.status} size={7} />
                          <span style={{ flex: 1, fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {a.name}
                          </span>
                          {a.isGod && <Chip tone="accent">orchestrator</Chip>}
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 6,
                            fontSize: 11,
                            fontFamily: 'var(--cth-font-mono)',
                            color: 'var(--cth-ink-500)',
                            paddingLeft: 14,
                          }}
                        >
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {[a.provider, a.model].filter(Boolean).join(' · ') || 'ready'}
                          </span>
                          <span style={{ flexShrink: 0 }}>{a.status ?? 'Idle'}</span>
                        </div>
                      </button>
                    );
                  })}

                  {/* Projects section */}
                  {projects.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <button
                        type="button"
                        onClick={() => setProjectsOpen((o) => !o)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                          width: '100%',
                          border: 'none',
                          background: 'transparent',
                          padding: '4px 6px',
                          cursor: 'pointer',
                          color: 'var(--cth-ink-500)',
                          fontFamily: 'var(--cth-font-mono)',
                          fontSize: 10.5,
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        }}
                      >
                        <span
                          style={{
                            display: 'inline-grid',
                            placeItems: 'center',
                            transform: projectsOpen ? 'rotate(90deg)' : 'none',
                            transition: 'transform 120ms',
                          }}
                        >
                          <ProIcon name="chevronRight" size={10} />
                        </span>
                        <span style={{ flex: 1, textAlign: 'left' }}>Projects</span>
                        <span style={{ fontVariantNumeric: 'tabular-nums' }}>{projects.length}</span>
                      </button>
                      {projectsOpen && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, paddingLeft: 6 }}>
                          {projects.map((p) => (
                            <div
                              key={p}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 7,
                                height: 26,
                                padding: '0 8px',
                                fontSize: 12.5,
                                color: 'var(--cth-ink-700)',
                              }}
                            >
                              <ProIcon name="folder" size={13} style={{ color: 'var(--cth-ink-500)' }} />
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {p}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Rail Footer: Help & Settings */}
        <div
          style={{
            position: 'relative',
            borderTop: '1px solid var(--cth-ink-100)',
            padding: collapsed ? '8px 10px' : '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {helpOpen && (
            <div
              style={{
                position: 'absolute',
                bottom: 'calc(100% + 6px)',
                left: 8,
                right: 8,
                minWidth: 200,
                background: 'var(--cth-cream-100)',
                border: '1px solid var(--cth-ink-300)',
                borderRadius: 10,
                boxShadow: 'var(--cth-shadow-hard)',
                padding: 6,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                zIndex: 120,
              }}
            >
              <a
                href="/"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 8px',
                  borderRadius: 7,
                  color: 'var(--cth-ink-900)',
                  textDecoration: 'none',
                  fontSize: 12.5,
                }}
              >
                <ProIcon name="external" size={13} style={{ color: 'var(--cth-ink-500)' }} />
                <span>Open classic view (/)</span>
              </a>
              <button
                type="button"
                className="md-nav-row"
                onClick={() => {
                  setHelpOpen(false);
                  setScreen('advance');
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '6px 8px',
                  borderRadius: 7,
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--cth-ink-900)',
                  font: 'inherit',
                  fontSize: 12.5,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <ProIcon name="advance" size={13} style={{ color: 'var(--cth-ink-500)' }} />
                <span>Diagnostics & Advance</span>
              </button>
            </div>
          )}

          <button
            type="button"
            className="md-nav-row"
            title={collapsed ? 'Help' : undefined}
            onClick={() => setHelpOpen((o) => !o)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 9,
              height: 32,
              padding: collapsed ? 0 : '6px 8px',
              borderRadius: 8,
              border: 'none',
              background: helpOpen ? 'var(--cth-surface-active)' : 'transparent',
              color: 'var(--cth-ink-700)',
              font: 'inherit',
              fontSize: 13.5,
              cursor: 'pointer',
              width: '100%',
            }}
          >
            <ProIcon name="ask" size={15} style={{ color: 'var(--cth-ink-500)' }} />
            {!collapsed && <span>Help</span>}
          </button>

          <button
            type="button"
            className="md-nav-row"
            title={collapsed ? 'Settings' : undefined}
            onClick={() => {
              setHelpOpen(false);
              setScreen('settings');
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 9,
              height: 32,
              padding: collapsed ? 0 : '6px 8px',
              borderRadius: 8,
              border: 'none',
              background: screen === 'settings' ? 'var(--cth-surface-active)' : 'transparent',
              color: screen === 'settings' ? 'var(--cth-ink-900)' : 'var(--cth-ink-700)',
              font: 'inherit',
              fontSize: 13.5,
              fontWeight: screen === 'settings' ? 500 : 400,
              cursor: 'pointer',
              width: '100%',
            }}
          >
            <ProIcon name="settings" size={15} style={{ color: 'var(--cth-ink-500)' }} />
            {!collapsed && <span>Settings</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column', position: 'relative' }}>
        {/* Original-style Topbar on Home */}
        {screen === 'home' && (
          <div
            data-pro-topbar=""
            style={{
              position: 'relative',
              zIndex: 60,
              minHeight: 44,
              flex: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: 8,
              padding: '6px 18px 4px',
              userSelect: 'none',
              background: 'var(--cth-cream-50)',
            }}
          >
            {blockerCount > 0 && (
              <button
                type="button"
                onClick={openAskMe}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 28,
                  padding: '0 10px',
                  borderRadius: 8,
                  border: '1px solid var(--cth-accent-line)',
                  background: 'var(--cth-accent-soft)',
                  color: 'var(--cth-accent-text)',
                  font: 'inherit',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <ProIcon name="ask" size={13} />
                <span>{blockerCount} waiting</span>
              </button>
            )}

            {/* Floor / Cards switcher */}
            <div
              role="group"
              aria-label="Home view"
              style={{
                display: 'inline-flex',
                gap: 2,
                padding: 2,
                height: 28,
                borderRadius: 8,
                border: '1px solid var(--cth-ink-300)',
                background: 'var(--cth-cream-100)',
              }}
            >
              {(['floor', 'cards'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setHomeMode(m)}
                  aria-pressed={homeMode === m}
                  style={{
                    height: 22,
                    padding: '0 9px',
                    borderRadius: 6,
                    border: 'none',
                    background: homeMode === m ? 'var(--cth-cream-200)' : 'transparent',
                    color: homeMode === m ? 'var(--cth-ink-900)' : 'var(--cth-ink-500)',
                    font: 'inherit',
                    fontSize: 12,
                    fontWeight: homeMode === m ? 600 : 500,
                    cursor: 'pointer',
                  }}
                >
                  {m === 'floor' ? 'Floor' : 'Team'}
                </button>
              ))}
            </div>

            {/* Limits chip */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setLimitsOpen((o) => !o)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  height: 28,
                  padding: '0 10px',
                  borderRadius: 8,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                  color: 'var(--cth-ink-900)',
                  fontFamily: 'var(--cth-font-figures)',
                  fontSize: 12,
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                }}
              >
                <ProIcon name="gauge" size={13} style={{ color: 'var(--cth-ink-500)' }} />
                <span>
                  {ocPct !== null || agPct !== null
                    ? [ocPct !== null ? `OC ${ocPct}%` : null, agPct !== null ? `AG ${agPct}%` : null]
                        .filter(Boolean)
                        .join(' · ')
                    : 'Limits'}
                </span>
              </button>

              {limitsOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 6px)',
                    right: 0,
                    width: 280,
                    background: 'var(--cth-cream-100)',
                    border: '1px solid var(--cth-ink-300)',
                    borderRadius: 12,
                    boxShadow: 'var(--cth-shadow-hard)',
                    padding: 12,
                    zIndex: 80,
                  }}
                >
                  <HomeUsageBoard />
                </div>
              )}
            </div>

            {/* Theme toggle button */}
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              title={dark ? 'Light theme' : 'Dark theme'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                height: 28,
                padding: '0 10px',
                borderRadius: 8,
                border: '1px solid var(--cth-ink-300)',
                background: 'var(--cth-cream-100)',
                color: 'var(--cth-ink-900)',
                font: 'inherit',
                fontSize: 12,
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <ProIcon name={dark ? 'sun' : 'moon'} size={13} style={{ color: 'var(--cth-ink-500)' }} />
              <span>Theme</span>
            </button>
          </div>
        )}

        <main style={{ flex: 1, position: 'relative', minWidth: 0, minHeight: 0, overflow: 'hidden' }}>
          {screen === 'home' &&
            (floorSlot ? (
              <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                {floorSlot}
                <HomeUsageBoard onWall />
              </div>
            ) : (
              <HomeFloorOverview
                agents={agents}
                blockerCount={blockerCount}
                viewMode={homeMode}
                onOpenAgent={(id) => setScreen(`teammate:${id}`)}
                onAddAgent={() => setAddingAgent(true)}
                onOpenAskMe={openAskMe}
                onToast={showToast}
              />
            ))}
          {screen === 'tasks' && <TasksScreen agents={agents} onOpenAskMe={openAskMe} onToast={showToast} />}
          {screen === 'inbox' && (
            <InboxScreen
              agents={agents}
              blockerCount={blockerCount}
              initialThread={inboxThread}
              onOpenCapabilities={() => setScreen('capabilities')}
              onOpenIntegrations={() => setScreen('integrations')}
              onToast={showToast}
            />
          )}
          {screen === 'automations' && <AutomationsScreen onToast={showToast} />}
          {screen === 'memory' && <MemoryScreen agents={agents} onToast={showToast} />}
          {screen === 'capabilities' && <CapabilitiesScreen onToast={showToast} />}
          {screen === 'integrations' && <IntegrationsScreen onToast={showToast} />}
          {screen === 'advance' && (
            <AdvanceScreen
              agents={agents}
              onNavigate={(target) => (target === 'askme' ? openAskMe() : setScreen('capabilities'))}
              onToast={showToast}
            />
          )}
          {screen === 'settings' && (
            <SettingsScreen
              agents={agents}
              dark={dark}
              onToggleDark={setDark}
              onToast={showToast}
            />
          )}
          {activeAgent && <TeammateScreen agent={activeAgent} onToast={showToast} />}

          {addingAgent && (
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 400,
                background: 'rgba(26, 25, 22, 0.34)',
                display: 'grid',
                placeItems: 'center',
                padding: 16,
              }}
            >
              <AddAgentSheet
                onAdded={() => void loadSnapshot()}
                onClose={() => setAddingAgent(false)}
                onToast={showToast}
              />
            </div>
          )}
        </main>
      </div>

      <ToastHost />
    </div>
  );
}
