import { useCallback, useEffect, useState } from 'react';
import { mdApi, type RosterAgent } from '../api/client';
import { Bar, Btn, Chip, Kv, SectionH } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface TeammateScreenProps {
  agent: RosterAgent;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

export function TeammateScreen({ agent, onToast }: TeammateScreenProps) {
  const notify = onToast ?? showToast;
  const [screen, setScreen] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);
  const ptyId = `pty-${agent.id}`;

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await mdApi.getPtyScreen(ptyId);
      setScreen(typeof res === 'string' ? res : res?.screen ?? '');
    } catch {
      setScreen('');
    } finally {
      setLoading(false);
    }
  }, [ptyId]);

  useEffect(() => {
    void refresh();
    const timer = setInterval(() => void refresh(), 5000);
    return () => clearInterval(timer);
  }, [refresh]);

  const send = async () => {
    const text = message.trim();
    if (!text) return;
    setSending(true);
    try {
      const res = await mdApi.sendAgentMessage(agent.id, text);
      if (res.ok) {
        setMessage('');
        notify(`Queued message for ${agent.name}.`, { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Could not queue message.', { tone: 'bad' });
      }
    } catch {
      notify('Could not queue message.', { tone: 'bad' });
    } finally {
      setSending(false);
    }
  };

  const recover = async () => {
    try {
      const res = await mdApi.recoverAgent(agent.id);
      if (res.ok) notify(`Recovered ${agent.name}.`, { tone: 'ok' });
      else notify(res.error ?? 'Recovery failed.', { tone: 'bad' });
    } catch {
      notify('Recovery failed.', { tone: 'bad' });
    }
  };

  const stop = async () => {
    try {
      const res = await mdApi.killPty(ptyId);
      if (res.ok) notify(`Stopped ${agent.name}.`, { tone: 'ok' });
      else notify(res.error ?? 'Could not stop agent.', { tone: 'bad' });
    } catch {
      notify('Could not stop agent.', { tone: 'bad' });
    }
  };

  return (
    <div
      data-teammate-screen="ts"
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
        title={agent.name}
        chip={<Chip tone={agent.isGod ? 'accent' : 'muted'}>{agent.provider || 'opencode'}</Chip>}
        sub={agent.description || agent.id}
      >
        <Btn size="sm" onClick={() => void recover()}>
          Recover
        </Btn>
        <Btn size="sm" onClick={() => void stop()}>
          Stop
        </Btn>
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          Refresh
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }}>
        <Kv
          rows={[
            { k: 'Agent ID', v: agent.id, mono: true },
            { k: 'Folder', v: agent.cwd || 'Automatic private folder', mono: true },
            { k: 'Model', v: agent.model || 'Default', mono: true },
          ]}
        />

        <SectionH right={ptyId}>Terminal Screen</SectionH>
        <pre
          style={{
            flex: 1,
            minHeight: 180,
            margin: 0,
            padding: 12,
            borderRadius: 10,
            border: '1px solid var(--cth-ink-300)',
            background: '#1b1a17',
            color: '#f2ece0',
            fontFamily: 'var(--cth-font-mono)',
            fontSize: 12,
            lineHeight: 1.45,
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
          }}
        >
          {screen || 'Terminal output will appear here once the agent is running.'}
        </pre>

        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !sending) void send();
            }}
            placeholder={`Send a message to ${agent.name}…`}
            style={{
              flex: 1,
              boxSizing: 'border-box',
              padding: '8px 10px',
              borderRadius: 8,
              border: '1px solid var(--cth-ink-300)',
              background: 'var(--cth-cream-100)',
              color: 'var(--cth-ink-900)',
              fontFamily: 'var(--cth-font-ui)',
              fontSize: 13,
            }}
          />
          <Btn kind="primary" size="sm" disabled={sending || !message.trim()} onClick={() => void send()}>
            {sending ? 'Sending…' : 'Send'}
          </Btn>
        </div>
      </div>
    </div>
  );
}
