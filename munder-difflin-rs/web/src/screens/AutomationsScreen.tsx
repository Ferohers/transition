import { useCallback, useEffect, useState } from 'react';
import { mdApi, type ScheduledMission } from '../api/client';
import { Bar, Btn, Chip, SectionH } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface AutomationsScreenProps {
  onToast?: (message: string, opts?: ToastOptions) => void;
}

export function AutomationsScreen({ onToast }: AutomationsScreenProps) {
  const notify = onToast ?? showToast;
  const [missions, setMissions] = useState<ScheduledMission[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const cfg = await mdApi.getConfig();
      setMissions(Array.isArray(cfg.missions) ? cfg.missions : []);
    } catch {
      notify('Could not load automations.', { tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const persist = async (next: ScheduledMission[], msg: string) => {
    setSaving(true);
    try {
      const updated = await mdApi.updateConfig({ missions: next });
      setMissions(Array.isArray(updated.missions) ? updated.missions : next);
      notify(msg, { tone: 'ok' });
    } catch {
      notify('Could not save automations.', { tone: 'bad' });
    } finally {
      setSaving(false);
    }
  };

  const addMission = () => {
    const id = `mission-${Date.now().toString(36)}`;
    const next: ScheduledMission[] = [
      ...missions,
      {
        id,
        label: 'Daily check-in',
        enabled: false,
        intervalMinutes: 60,
        to: 'god',
        body: 'Summarize progress and flag anything waiting on me.',
      },
    ];
    setMissions(next);
  };

  const updateAt = (idx: number, patch: Partial<ScheduledMission>) => {
    setMissions((prev) => prev.map((m, i) => (i === idx ? { ...m, ...patch } : m)));
  };

  const removeAt = (idx: number) => {
    const next = missions.filter((_, i) => i !== idx);
    void persist(next, 'Automation removed.');
  };

  const enabledCount = missions.filter((m) => m.enabled).length;

  return (
    <div
      data-automations-screen="ts"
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
        title="Automations"
        chip={<Chip tone={enabledCount > 0 ? 'ok' : 'muted'}>{enabledCount} active</Chip>}
        sub="Idempotent scheduled missions — safe to retry across restarts"
      >
        <Btn size="sm" onClick={addMission}>
          New mission
        </Btn>
        <Btn kind="primary" size="sm" disabled={saving} onClick={() => void persist(missions, 'Automations saved.')}>
          {saving ? 'Saving…' : 'Save'}
        </Btn>
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          Refresh
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 820 }}>
        <SectionH right={`${missions.length} total`}>Scheduled Missions</SectionH>
        {missions.length === 0 ? (
          <div style={{ fontSize: 13, color: 'var(--cth-ink-500)', padding: '16px 0' }}>
            No scheduled missions yet. Click <strong>New mission</strong> to add one.
          </div>
        ) : (
          missions.map((m, idx) => (
            <div
              key={m.id}
              style={{
                padding: 14,
                borderRadius: 10,
                border: '1px solid var(--cth-ink-300)',
                background: 'var(--cth-cream-100)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <input
                  type="text"
                  value={m.label ?? m.id}
                  onChange={(e) => updateAt(idx, { label: e.target.value })}
                  style={{
                    flex: '1 1 200px',
                    padding: '6px 8px',
                    borderRadius: 6,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'var(--cth-cream-50)',
                    fontWeight: 600,
                    fontSize: 13.5,
                  }}
                />
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={m.enabled}
                    onChange={(e) => updateAt(idx, { enabled: e.target.checked })}
                  />
                  {m.enabled ? 'Enabled' : 'Paused'}
                </label>
                <Btn size="sm" kind="ghost" onClick={() => removeAt(idx)}>
                  Delete
                </Btn>
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', fontSize: 12.5 }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Every
                  <input
                    type="number"
                    min={1}
                    value={m.intervalMinutes ?? Math.max(1, Math.round((m.intervalMs ?? 3_600_000) / 60_000))}
                    onChange={(e) => updateAt(idx, { intervalMinutes: Math.max(1, Number(e.target.value) || 1) })}
                    style={{
                      width: 72,
                      padding: '4px 6px',
                      borderRadius: 6,
                      border: '1px solid var(--cth-ink-300)',
                      background: 'var(--cth-cream-50)',
                      fontFamily: 'var(--cth-font-mono)',
                    }}
                  />
                  min
                </label>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  Target
                  <input
                    type="text"
                    value={m.to ?? 'god'}
                    onChange={(e) => updateAt(idx, { to: e.target.value })}
                    placeholder="god or temp"
                    style={{
                      width: 130,
                      padding: '4px 6px',
                      borderRadius: 6,
                      border: '1px solid var(--cth-ink-300)',
                      background: 'var(--cth-cream-50)',
                      fontFamily: 'var(--cth-font-mono)',
                    }}
                  />
                </label>
              </div>

              <textarea
                rows={2}
                value={m.body ?? ''}
                onChange={(e) => updateAt(idx, { body: e.target.value })}
                placeholder="Instructions for this scheduled run…"
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-50)',
                  fontFamily: 'var(--cth-font-ui)',
                  fontSize: 12.5,
                  resize: 'vertical',
                }}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
