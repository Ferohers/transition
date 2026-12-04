import { useCallback, useEffect, useState } from 'react';
import { mdApi, type ProviderInfo } from '../api/client';
import { Bar, Btn, Chip, SectionH } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface CapabilitiesScreenProps {
  onToast?: (message: string, opts?: ToastOptions) => void;
}

const ACTIVE_ENGINES = new Set(['opencode', 'antigravity']);

export function CapabilitiesScreen({ onToast }: CapabilitiesScreenProps) {
  const notify = onToast ?? showToast;
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [loading, setLoading] = useState(false);

  // Guided Antigravity OAuth sign-in state
  const [signInId, setSignInId] = useState<string | null>(null);
  const [phase, setPhase] = useState<string | null>(null);
  const [approvalUrl, setApprovalUrl] = useState<string | null>(null);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await mdApi.getProviders();
      const raw = res.capabilities ?? res.providers ?? [];
      const list = raw.filter((p) => ACTIVE_ENGINES.has(p.id));
      setProviders(list);
    } catch {
      notify('Could not load office engines.', { tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!signInId || !phase || ['connected', 'failed', 'expired', 'cancelled'].includes(phase)) return;
    let alive = true;
    const timer = setInterval(() => {
      mdApi
        .getAntigravitySignInStatus(signInId)
        .then((st) => {
          if (!alive) return;
          setPhase(st.phase);
          if (st.approvalUrl) setApprovalUrl(st.approvalUrl);
          if (st.phase === 'connected') {
            notify('Antigravity signed in — waiting agents resumed.', { tone: 'ok' });
            setCode('');
          } else if (st.phase === 'failed' || st.phase === 'expired') {
            notify(`Antigravity sign-in ${st.phase}.`, { tone: 'bad' });
          }
        })
        .catch(() => {});
    }, 1500);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [signInId, phase, notify]);

  const startSignIn = async () => {
    setBusy(true);
    try {
      const res = await mdApi.startAntigravitySignIn();
      if (res.error || !res.id) {
        notify(res.error ?? 'Could not start Antigravity sign-in.', { tone: 'bad' });
        return;
      }
      setSignInId(res.id);
      setPhase(res.phase ?? 'starting');
      setApprovalUrl(null);
      setCode('');
    } catch {
      notify('Could not start Antigravity sign-in.', { tone: 'bad' });
    } finally {
      setBusy(false);
    }
  };

  const submitCode = async () => {
    if (!signInId || !code.trim()) return;
    setBusy(true);
    try {
      const st = await mdApi.submitAntigravitySignInCode(signInId, code.trim());
      setPhase(st.phase);
      if (st.phase === 'invalidCode') {
        notify('Invalid code — paste the single-line code from Google.', { tone: 'bad' });
      }
    } catch {
      notify('Could not verify code.', { tone: 'bad' });
    } finally {
      setBusy(false);
    }
  };

  const cancelSignIn = async () => {
    if (!signInId) return;
    try {
      await mdApi.cancelAntigravitySignIn(signInId);
    } finally {
      setSignInId(null);
      setPhase(null);
      setApprovalUrl(null);
      setCode('');
    }
  };

  return (
    <div
      data-capabilities-screen="ts"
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
        title="Capabilities"
        chip={<Chip tone="muted">{providers.length} engines</Chip>}
        sub="OpenCode V2 & Antigravity (Agy) runtime status and sign-in"
      >
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 680 }}>
        <SectionH>Office Engines</SectionH>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {providers.map((p) => {
            const isInstalled = Boolean(p.installed || p.detectedVersion);
            const versionLabel = p.detectedVersion?.raw || p.version || p.binary || p.command || p.id;
            return (
              <div
                key={p.id}
                style={{
                  padding: 14,
                  borderRadius: 10,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <strong style={{ fontSize: 14 }}>{p.displayName || p.label || p.id}</strong>
                    <Chip tone={isInstalled ? 'ok' : 'bad'}>
                      {isInstalled ? 'installed' : 'not installed'}
                    </Chip>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--cth-ink-500)', fontFamily: 'var(--cth-font-mono)' }}>
                    {versionLabel}
                  </span>
                </div>
                {p.id === 'antigravity' && isInstalled && !signInId && (
                  <Btn size="sm" kind="primary" disabled={busy} onClick={() => void startSignIn()}>
                    Sign in to Antigravity
                  </Btn>
                )}
              </div>
            );
          })}
        </div>

        {signInId && (
          <div
            style={{
              padding: 16,
              borderRadius: 10,
              border: '1px solid var(--cth-ink-300)',
              background: 'var(--cth-cream-100)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <strong style={{ fontSize: 14 }}>Antigravity Sign-in</strong>
              <Chip tone={phase === 'connected' ? 'ok' : 'warn'}>{phase || 'starting'}</Chip>
            </div>

            {approvalUrl && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <a
                  href={approvalUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--cth-ink-900)' }}
                >
                  1. Open Google sign-in page →
                </a>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="2. Paste verification code…"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !busy) void submitCode();
                    }}
                    style={{
                      flex: 1,
                      height: 36,
                      boxSizing: 'border-box',
                      padding: '0 10px',
                      borderRadius: 8,
                      border: '1px solid var(--cth-ink-300)',
                      background: 'var(--cth-cream-50)',
                      fontFamily: 'var(--cth-font-mono)',
                      fontSize: 12.5,
                    }}
                  />
                  <Btn kind="primary" size="sm" disabled={busy || !code.trim()} onClick={() => void submitCode()}>
                    Verify
                  </Btn>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Btn size="sm" kind="ghost" onClick={() => void cancelSignIn()}>
                {phase === 'connected' ? 'Close' : 'Cancel'}
              </Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
