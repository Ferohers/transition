import { useCallback, useEffect, useState } from 'react';
import {
  mdApi,
  type BackupStatusResponse,
  type HarnessConfig,
  type ProviderInfo,
  type RosterAgent,
} from '../api/client';
import { AgentFoldersCleanup } from '../components/AgentFoldersCleanup';
import { ProIcon, StatusDot, type ProIconName } from '../ui/ProIcon';
import { Bar, Btn, Chip, Kv, SectionH, SelectBox, Switch } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface SettingsScreenProps {
  agents?: RosterAgent[];
  dark?: boolean;
  onToggleDark?: (dark: boolean) => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

type SettingsSectionId =
  | 'general'
  | 'theme'
  | 'prerequisites'
  | 'agents'
  | 'autonomy'
  | 'voice'
  | 'dictation'
  | 'memory'
  | 'files'
  | 'projects'
  | 'backups';

const SECTIONS: readonly { id: SettingsSectionId; label: string; icon: ProIconName }[] = [
  { id: 'general', label: 'General', icon: 'settings' },
  { id: 'theme', label: 'Theme', icon: 'palette' },
  { id: 'prerequisites', label: 'Prerequisites', icon: 'check' },
  { id: 'agents', label: 'Agents & Models', icon: 'agents' },
  { id: 'autonomy', label: 'Autonomy & Budgets', icon: 'gauge' },
  { id: 'voice', label: "Orchestrator's voice", icon: 'chat' },
  { id: 'dictation', label: 'Dictation & Meetings', icon: 'bell' },
  { id: 'memory', label: 'Memory & Knowledge', icon: 'memory' },
  { id: 'files', label: 'File sharing', icon: 'folder' },
  { id: 'projects', label: 'Project Management', icon: 'tasks' },
  { id: 'backups', label: 'Backup Management', icon: 'clock' },
];

const ACTIVE_ENGINES = new Set(['opencode', 'antigravity']);

export function SettingsScreen({
  agents = [],
  dark = false,
  onToggleDark,
  onToast,
}: SettingsScreenProps) {
  const notify = onToast ?? showToast;
  const [section, setSection] = useState<SettingsSectionId>('general');
  const [savedConfig, setSavedConfig] = useState<HarnessConfig>({});
  const [draft, setDraft] = useState<HarnessConfig>({});
  const [dirty, setDirty] = useState(false);
  const [brandkit, setBrandkit] = useState<string>('');
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [backups, setBackups] = useState<BackupStatusResponse | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [cfg, ws, bk, prov] = await Promise.all([
        mdApi.getConfig(),
        mdApi.listManagedWorkspaces().catch(() => ({ ok: false, brandkit: undefined })),
        mdApi.getBackupStatus().catch(() => null),
        mdApi.getProviders().catch(() => ({ capabilities: [] })),
      ]);
      setSavedConfig(cfg);
      setDraft(cfg);
      setDirty(false);
      if (ws.brandkit) setBrandkit(ws.brandkit);
      setBackups(bk);
      const raw: ProviderInfo[] = prov.capabilities ?? [];
      setProviders(raw.filter((p) => ACTIVE_ENGINES.has(p.id)));
    } catch {
      notify('Could not load settings.', { tone: 'bad' });
    }
  }, [notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const patchDraft = (patch: Partial<HarnessConfig>) => {
    setDraft((prev) => ({ ...prev, ...patch }));
    setDirty(true);
  };

  const saveAll = async () => {
    setBusy(true);
    try {
      await mdApi.updateConfig(draft);
      setSavedConfig(draft);
      setDirty(false);
      notify('Settings saved.', { tone: 'ok' });
    } catch {
      notify('Could not save settings.', { tone: 'bad' });
    } finally {
      setBusy(false);
    }
  };

  const discard = () => {
    setDraft(savedConfig);
    setDirty(false);
  };

  const runBackup = async () => {
    setBusy(true);
    try {
      const res = await mdApi.createBackup();
      if (res.ok) {
        notify('Backup created.', { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Backup failed.', { tone: 'bad' });
      }
    } catch {
      notify('Backup failed.', { tone: 'bad' });
    } finally {
      setBusy(false);
    }
  };

  const cardStyle = {
    padding: 16,
    borderRadius: 12,
    border: '1px solid var(--cth-ink-300)',
    background: 'var(--cth-cream-100)',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: 14,
  };

  const rowStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  };

  return (
    <div
      data-settings-screen="ts"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'var(--cth-cream-50)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
      }}
    >
      <Bar
        title="Settings"
        chip={
          draft.harnessHome ? (
            <Chip tone="muted">{draft.harnessHome.split('/').pop() || 'Workspace'}</Chip>
          ) : undefined
        }
        sub="Office preferences, engines, autonomy, and backups"
      >
        <Btn size="sm" onClick={() => void refresh()}>
          Refresh
        </Btn>
      </Bar>

      <div className="md-split-pane" style={{ flex: 1, minHeight: 0 }}>
        {/* Left 11-category navigation matching original Settings */}
        <aside
          style={{
            borderRight: '1px solid var(--cth-ink-100)',
            background: 'var(--cth-cream-50)',
            padding: 12,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          {SECTIONS.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="md-nav-row"
                onClick={() => setSection(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  height: 34,
                  padding: '0 10px',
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
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Right pane */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div
            style={{
              flex: 1,
              minHeight: 0,
              overflowY: 'auto',
              padding: 20,
              maxWidth: 740,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            {section === 'general' && (
              <>
                <SectionH>General</SectionH>
                <div style={cardStyle}>
                  <div style={rowStyle}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Browser notifications</div>
                      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                        Alert in the browser when an agent asks a question or finishes a job.
                      </div>
                    </div>
                    <Switch
                      on={!!draft.browserNotifications}
                      disabled={busy}
                      label="Browser notifications"
                      onChange={(next) => patchDraft({ browserNotifications: next })}
                    />
                  </div>
                  <div style={rowStyle}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Audience depth</div>
                      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                        Choose whether technical diagnostics and raw tool details are shown.
                      </div>
                    </div>
                    <SelectBox
                      ariaLabel="Audience depth"
                      value={String(draft.audience ?? 'technical')}
                      options={[
                        { value: 'technical', label: 'Technical' },
                        { value: 'non-technical', label: 'Simple' },
                      ]}
                      onChange={(v) => patchDraft({ audience: v })}
                    />
                  </div>
                </div>
              </>
            )}

            {section === 'theme' && (
              <>
                <SectionH>Theme & Appearance</SectionH>
                <div style={cardStyle}>
                  <div style={rowStyle}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Color mode</div>
                      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                        Switch between Professional Light (#F5F4EF) and Professional Dark (#131315).
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <Btn
                        size="sm"
                        kind={!dark ? 'primary' : 'secondary'}
                        onClick={() => onToggleDark?.(false)}
                      >
                        <ProIcon name="sun" size={13} />
                        Light
                      </Btn>
                      <Btn
                        size="sm"
                        kind={dark ? 'primary' : 'secondary'}
                        onClick={() => onToggleDark?.(true)}
                      >
                        <ProIcon name="moon" size={13} />
                        Dark
                      </Btn>
                    </div>
                  </div>
                </div>
              </>
            )}

            {section === 'prerequisites' && (
              <>
                <SectionH>Prerequisites (OpenCode V2 & Antigravity)</SectionH>
                <div style={cardStyle}>
                  {providers.map((p) => {
                    const ok = Boolean(p.installed || p.detectedVersion);
                    return (
                      <div key={p.id} style={rowStyle}>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 13.5 }}>
                            {p.displayName || p.label || p.id}
                          </div>
                          <div style={{ fontSize: 12, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' }}>
                            {p.detectedVersion?.raw || p.version || p.binary || p.id}
                          </div>
                        </div>
                        <Chip tone={ok ? 'ok' : 'bad'}>{ok ? 'installed' : 'not installed'}</Chip>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {section === 'agents' && (
              <>
                <SectionH right={`${agents.length} active`}>Agents & Models</SectionH>
                <div style={cardStyle}>
                  <div style={rowStyle}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Default office engine</div>
                      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                        Supported engines: OpenCode V2 and Antigravity (Agy).
                      </div>
                    </div>
                    <SelectBox
                      ariaLabel="Default office engine"
                      value={String(draft.defaultProvider ?? 'opencode')}
                      options={[
                        { value: 'opencode', label: 'OpenCode V2' },
                        { value: 'antigravity', label: 'Antigravity (Agy)' },
                      ]}
                      onChange={(v) => patchDraft({ defaultProvider: v })}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 4 }}>
                    {agents.map((a) => (
                      <div
                        key={a.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '8px 10px',
                          borderRadius: 8,
                          background: 'var(--cth-paper-200)',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                          <StatusDot status={a.status} size={7} />
                          <strong style={{ fontSize: 13 }}>{a.name}</strong>
                          {a.isGod && <Chip tone="accent">orchestrator</Chip>}
                        </span>
                        <span style={{ fontSize: 12, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' }}>
                          {[a.provider, a.model].filter(Boolean).join(' · ')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {section === 'autonomy' && (
              <>
                <SectionH>Autonomy & Budgets</SectionH>
                <div style={cardStyle}>
                  <div style={rowStyle}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Auto Mode</div>
                      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                        Allow agents to execute routine tool calls without prompting every step.
                      </div>
                    </div>
                    <Switch
                      on={!!draft.autoMode}
                      disabled={busy}
                      label="Auto Mode"
                      onChange={(next) => patchDraft({ autoMode: next })}
                    />
                  </div>
                </div>
              </>
            )}

            {section === 'voice' && (
              <>
                <SectionH>Orchestrator's voice</SectionH>
                <div style={cardStyle}>
                  <div style={rowStyle}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13.5 }}>Response style</div>
                      <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
                        Controls how concise or detailed the orchestrator's updates are.
                      </div>
                    </div>
                    <SelectBox
                      ariaLabel="Orchestrator response style"
                      value={String(draft.responseStyle ?? 'balanced')}
                      options={[
                        { value: 'concise', label: 'Concise' },
                        { value: 'balanced', label: 'Balanced' },
                        { value: 'detailed', label: 'Detailed' },
                      ]}
                      onChange={(v) => patchDraft({ responseStyle: v })}
                    />
                  </div>
                </div>
              </>
            )}

            {section === 'dictation' && (
              <>
                <SectionH>Dictation & Meetings</SectionH>
                <div style={cardStyle}>
                  <div style={{ fontSize: 13, color: 'var(--cth-ink-700)', lineHeight: 1.5 }}>
                    Voice dictation uses the browser's microphone when available. Use the Home composer or
                    Inbox threads to send instructions to your orchestrator.
                  </div>
                </div>
              </>
            )}

            {section === 'memory' && (
              <>
                <SectionH>Memory & Knowledge</SectionH>
                <div style={cardStyle}>
                  <Kv
                    rows={[
                      { k: 'Shared board', v: `${draft.harnessHome || '<home>'}/hive/board.md`, mono: true },
                      { k: 'Brand kit', v: brandkit || 'Pre-created under hive/projects/brandkit', mono: true },
                    ]}
                  />
                </div>
              </>
            )}

            {section === 'files' && (
              <>
                <SectionH>File sharing & Workspace paths</SectionH>
                <div style={cardStyle}>
                  <Kv
                    rows={[
                      { k: 'Harness home', v: String(draft.harnessHome || '—'), mono: true },
                      { k: 'Project path', v: String(draft.projectPath || '—'), mono: true },
                      { k: 'Brand kit', v: brandkit || 'Pre-created under hive/projects/brandkit', mono: true },
                    ]}
                  />
                </div>
              </>
            )}

            {section === 'projects' && (
              <>
                <SectionH>Project Management & Agent Folders</SectionH>
                <div style={cardStyle}>
                  <div style={{ fontSize: 12.5, color: 'var(--cth-ink-500)' }}>
                    Every new agent gets an automatic private folder under{' '}
                    <code>hive/projects/&lt;agent&gt;</code>. Clean up unused folders safely here (the shared{' '}
                    <code>brandkit</code> folder is always protected).
                  </div>
                  <AgentFoldersCleanup />
                </div>
              </>
            )}

            {section === 'backups' && (
              <>
                <SectionH>Backup Management</SectionH>
                <div style={cardStyle}>
                  <Kv
                    rows={[
                      { k: 'Backup directory', v: backups?.dir || '—', mono: true },
                      { k: 'Saved backups', v: backups?.backups ? `${backups.backups.length}` : '0' },
                    ]}
                  />
                  <div>
                    <Btn kind="primary" size="sm" disabled={busy} onClick={() => void runBackup()}>
                      Create backup
                    </Btn>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Sticky Footer matching original Close / Save bar */}
          <div
            style={{
              borderTop: '1px solid var(--cth-ink-100)',
              background: 'var(--cth-cream-100)',
              padding: '10px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexShrink: 0,
            }}
          >
            <span style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>
              {dirty ? 'Unsaved changes' : 'All changes saved'}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn size="sm" disabled={!dirty || busy} onClick={discard}>
                Discard
              </Btn>
              <Btn size="sm" kind="primary" disabled={!dirty || busy} onClick={() => void saveAll()}>
                {busy ? 'Saving…' : 'Save'}
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
