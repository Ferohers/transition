import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { mdApi, type HiveMessage, type RosterAgent } from '../api/client';
import { ProIcon, StatusDot } from '../ui/ProIcon';
import { Bar, Btn, Chip, SearchBox, SectionH } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';
import { AskMeScreen } from './AskMeScreen';

export interface InboxScreenProps {
  agents: RosterAgent[];
  blockerCount: number;
  initialThread?: string;
  onOpenCapabilities?: () => void;
  onOpenIntegrations?: () => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

export function InboxScreen({
  agents,
  blockerCount,
  initialThread = 'askme',
  onOpenCapabilities,
  onOpenIntegrations,
  onToast,
}: InboxScreenProps) {
  const notify = onToast ?? showToast;
  const [thread, setThread] = useState<string>(initialThread);
  const [messages, setMessages] = useState<HiveMessage[]>([]);
  const [query, setQuery] = useState('');
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialThread) setThread(initialThread);
  }, [initialThread]);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await mdApi.getHiveMessages();
      const list = Array.isArray(res) ? res : res.messages ?? [];
      setMessages(list);
    } catch {
      // keep previous messages
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const godAgent = agents.find((a) => a.isGod || a.id === 'god');
  const otherAgents = agents.filter((a) => !a.isGod && a.id !== 'god');
  const selectedAgent = agents.find((a) => a.id === thread);

  const visibleMessages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages
      .filter((m) => {
        if (thread !== 'all' && thread !== 'askme') {
          if (m.from !== thread && m.to !== thread) return false;
        }
        if (!q) return true;
        return `${m.from ?? ''} ${m.to ?? ''} ${m.subject ?? ''} ${m.body ?? ''}`
          .toLowerCase()
          .includes(q);
      })
      .slice(-80)
      .reverse();
  }, [messages, thread, query]);

  const sendReply = async () => {
    const target = selectedAgent?.id;
    const text = reply.trim();
    if (!target || !text) return;
    setSending(true);
    try {
      const res = await mdApi.sendAgentMessage(target, text);
      if (res.ok) {
        setReply('');
        notify(`Queued message for ${selectedAgent.name}.`, { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Could not send message.', { tone: 'bad' });
      }
    } catch {
      notify('Could not send message.', { tone: 'bad' });
    } finally {
      setSending(false);
    }
  };

  const threadBtn = (
    id: string,
    title: string,
    sub: string,
    icon: ReactNode,
    badge?: string | number,
    pill?: string,
  ) => {
    const active = thread === id;
    return (
      <button
        key={id}
        type="button"
        className="md-nav-row"
        onClick={() => setThread(id)}
        style={{
          textAlign: 'left',
          padding: '9px 10px',
          borderRadius: 10,
          border: active ? '1px solid var(--cth-ink-300)' : '1px solid transparent',
          background: active ? 'var(--cth-surface-active)' : 'transparent',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 9,
          width: '100%',
        }}
      >
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: 7,
            display: 'inline-grid',
            placeItems: 'center',
            background: active ? 'var(--cth-cream-100)' : 'var(--cth-paper-200)',
            border: '1px solid var(--cth-ink-300)',
            color: 'var(--cth-ink-700)',
            flexShrink: 0,
            marginTop: 1,
          }}
        >
          {icon}
        </span>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, minWidth: 0 }}>
              <strong style={{ fontSize: 13, fontWeight: 500, color: 'var(--cth-ink-900)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {title}
              </strong>
              {pill && <Chip tone="accent">{pill}</Chip>}
            </span>
            {badge !== undefined && badge !== 0 && <Chip tone="warn">{badge}</Chip>}
          </div>
          <span style={{ fontSize: 11.5, color: 'var(--cth-ink-500)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {sub}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div
      data-inbox-screen="ts"
      className="md-split-pane"
      style={{
        height: '100%',
        background: 'var(--cth-cream-50)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
      }}
    >
      <aside
        style={{
          borderRight: '1px solid var(--cth-ink-100)',
          padding: 12,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          background: 'var(--cth-cream-50)',
        }}
      >
        <SearchBox value={query} onChange={setQuery} placeholder="Search messages…" style={{ width: '100%' }} />
        <SectionH>For you</SectionH>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {threadBtn(
            'askme',
            'Ask me',
            'Questions and approvals waiting on you',
            <ProIcon name="ask" size={14} />,
            blockerCount,
          )}
          {godAgent &&
            threadBtn(
              godAgent.id,
              godAgent.name,
              `${godAgent.status ?? 'Idle'} · routes work`,
              <StatusDot status={godAgent.status} size={8} />,
              undefined,
              'orchestrator',
            )}
        </div>

        <SectionH>Everyone</SectionH>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {threadBtn(
            'all',
            'All routed messages',
            `${messages.length} total messages`,
            <ProIcon name="agents" size={14} />,
          )}
          {otherAgents.map((a) =>
            threadBtn(
              a.id,
              a.name,
              a.description || a.provider || a.id,
              <StatusDot status={a.status} size={8} />,
            ),
          )}
        </div>

        {onOpenIntegrations && (
          <>
            <SectionH>Outside</SectionH>
            <button
              type="button"
              className="md-nav-row"
              onClick={onOpenIntegrations}
              style={{
                textAlign: 'left',
                padding: '9px 10px',
                borderRadius: 10,
                border: '1px solid transparent',
                background: 'transparent',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                width: '100%',
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 7,
                  display: 'inline-grid',
                  placeItems: 'center',
                  background: 'var(--cth-paper-200)',
                  border: '1px solid var(--cth-ink-300)',
                  color: 'var(--cth-ink-700)',
                  flexShrink: 0,
                }}
              >
                <ProIcon name="hook" size={14} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--cth-ink-900)' }}>Webhooks</div>
                <div style={{ fontSize: 11.5, color: 'var(--cth-ink-500)' }}>Muse AI & external triggers</div>
              </div>
            </button>
          </>
        )}
      </aside>

      <section style={{ minWidth: 0, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
        {thread === 'askme' ? (
          <AskMeScreen agents={agents} onOpenCapabilities={onOpenCapabilities} onToast={notify} />
        ) : (
          <>
            <Bar
              title={selectedAgent ? selectedAgent.name : 'All routed messages'}
              chip={<Chip tone="muted">{visibleMessages.length}</Chip>}
              sub={selectedAgent ? selectedAgent.description || selectedAgent.id : 'Every message between agents'}
            >
              <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
                {loading ? 'Refreshing…' : 'Refresh'}
              </Btn>
            </Bar>

            <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {visibleMessages.length === 0 ? (
                <div style={{ fontSize: 13, color: 'var(--cth-ink-500)' }}>No messages in this thread yet.</div>
              ) : (
                visibleMessages.map((m, idx) => (
                  <div
                    key={m.id || `${m.ts ?? idx}-${idx}`}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--cth-ink-300)',
                      background: 'var(--cth-cream-100)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontSize: 12.5 }}>
                        {m.from || 'system'} → {m.to || 'all'}
                      </strong>
                      {m.act && <Chip tone="muted">{m.act}</Chip>}
                    </div>
                    {m.subject && <div style={{ fontSize: 13, fontWeight: 600 }}>{m.subject}</div>}
                    {m.body && (
                      <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--cth-ink-700)', whiteSpace: 'pre-wrap' }}>
                        {m.body}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {selectedAgent && (
              <div style={{ padding: 12, borderTop: '1px solid var(--cth-ink-100)', display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !sending) void sendReply();
                  }}
                  placeholder={`Message ${selectedAgent.name}…`}
                  style={{
                    flex: 1,
                    height: 36,
                    boxSizing: 'border-box',
                    padding: '0 10px',
                    borderRadius: 8,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'var(--cth-cream-100)',
                    color: 'var(--cth-ink-900)',
                    fontFamily: 'var(--cth-font-ui)',
                    fontSize: 13,
                  }}
                />
                <Btn kind="primary" size="sm" disabled={sending || !reply.trim()} onClick={() => void sendReply()}>
                  Send
                </Btn>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
