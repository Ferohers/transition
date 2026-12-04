import { useEffect, useState } from 'react';
import { mdApi } from '../api/client';
import { Btn, Chip, Switch } from '../ui/primitives';
import { MuseIcon } from '../ui/MuseIcon';

export interface MuseAskMePaneProps {
  onStatusChange?: (enabled: boolean) => void;
  onChanged?: () => void;
  onNotify?: (message: string, tone?: 'neutral' | 'ok' | 'bad') => void;
}

export function MuseAskMePane({ onStatusChange, onChanged, onNotify }: MuseAskMePaneProps) {
  const [enabled, setEnabled] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const [freshToken, setFreshToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [feedPath, setFeedPath] = useState('/api/v1/ask-me/feed');
  const [origin, setOrigin] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    mdApi
      .getAskMeFeedSettings()
      .then((d) => {
        if (!alive || !d.ok) return;
        setEnabled(!!d.enabled);
        onStatusChange?.(!!d.enabled);
        setHasToken(!!d.hasToken);
        if (d.feedPath) setFeedPath(d.feedPath);
        setOrigin(d.origin ?? null);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const feedUrl = `${origin || (typeof window !== 'undefined' ? window.location.origin : '')}${feedPath}`;

  const save = async (nextEnabled: boolean, regenerate = false) => {
    setBusy(true);
    try {
      const d = await mdApi.saveAskMeFeedSettings({ enabled: nextEnabled, regenerate });
      if (!d.ok) {
        onNotify?.(d.error ?? 'Could not save Muse AI Ask me feed.', 'bad');
        return;
      }
      setEnabled(!!d.enabled);
      onStatusChange?.(!!d.enabled);
      setHasToken(!!d.hasToken);
      if (d.token) {
        setFreshToken(d.token);
        setShowToken(false);
      }
      onNotify?.(
        regenerate
          ? 'New read-only token generated — old token revoked.'
          : d.enabled
            ? 'Muse AI Ask me feed enabled.'
            : 'Muse AI Ask me feed disabled.',
        'ok',
      );
      onChanged?.();
    } catch {
      onNotify?.('Could not save Muse AI Ask me feed.', 'bad');
    } finally {
      setBusy(false);
    }
  };

  const copy = (label: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    onNotify?.(`${label} copied.`, 'ok');
  };

  const fieldInput = {
    width: '100%',
    boxSizing: 'border-box' as const,
    height: 36,
    padding: '0 10px',
    borderRadius: 8,
    border: '1px solid var(--cth-ink-300)',
    background: 'var(--cth-cream-100)',
    color: 'var(--cth-ink-900)',
    fontFamily: 'var(--cth-font-mono)',
    fontSize: 12.5,
  };

  const labelStyle = {
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase' as const,
    color: 'var(--cth-ink-500)',
  };

  const helperStyle = {
    margin: 0,
    fontSize: 12,
    lineHeight: 1.45,
    color: 'var(--cth-ink-500)',
  };

  const maskedToken = freshToken
    ? showToken
      ? freshToken
      : '••••••••••••••••••••••••'
    : hasToken
      ? '••••••••••••••••••••••••'
      : '';

  return (
    <div style={{ padding: '20px 24px', maxWidth: 540, display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'var(--cth-paper-200)',
              border: '1px solid var(--cth-ink-300)',
              flexShrink: 0,
            }}
          >
            <MuseIcon size={20} />
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: 'var(--cth-ink-900)' }}>
                Muse AI (Ask me)
              </h2>
              <Chip tone={enabled ? 'ok' : 'outline'}>{enabled ? 'on' : 'off'}</Chip>
            </div>
            <p style={helperStyle}>Read-only GET · Muse reads only your Ask me box</p>
          </div>
        </div>
        <Switch
          on={enabled}
          disabled={busy}
          label="Enable Muse AI Ask me feed"
          onChange={(v) => void save(v, false)}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={labelStyle}>Endpoint</label>
        <input type="text" readOnly value={feedUrl} style={fieldInput} />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <Btn size="sm" onClick={() => copy('Endpoint URL', feedUrl)}>
            Copy
          </Btn>
        </div>
        <p style={helperStyle}>
          Strictly GET-only. Muse cannot write tasks, approve tools, or access any other route.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <label style={labelStyle}>Token</label>
        <input
          type="text"
          readOnly
          value={maskedToken}
          placeholder="Turn on the feed to generate a token"
          style={fieldInput}
        />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <Btn size="sm" disabled={!freshToken} onClick={() => setShowToken((v) => !v)}>
            {showToken ? 'Hide' : 'Show'}
          </Btn>
          <Btn size="sm" disabled={!freshToken} onClick={() => copy('Token', freshToken)}>
            Copy
          </Btn>
          <Btn size="sm" disabled={busy} onClick={() => void save(true, true)}>
            Regenerate
          </Btn>
        </div>
        <p style={helperStyle}>
          Send as <code>Authorization: Bearer &lt;token&gt;</code>. Regenerate to revoke at once.
        </p>
      </div>
    </div>
  );
}
