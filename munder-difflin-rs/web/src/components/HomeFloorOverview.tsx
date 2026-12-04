import { useEffect, useMemo, useState } from 'react';
import { mdApi, type RosterAgent } from '../api/client';
import { ProIcon, StatusDot } from '../ui/ProIcon';
import { Btn, Chip } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export type HomeViewMode = 'floor' | 'cards';

export interface HomeFloorOverviewProps {
  agents: RosterAgent[];
  blockerCount: number;
  viewMode?: HomeViewMode;
  onOpenAgent: (agentId: string) => void;
  onAddAgent: () => void;
  onOpenAskMe: () => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

export function HomeFloorOverview({
  agents,
  blockerCount,
  viewMode = 'floor',
  onOpenAgent,
  onAddAgent,
  onOpenAskMe,
  onToast,
}: HomeFloorOverviewProps) {
  const notify = onToast ?? showToast;
  const god = useMemo(() => agents.find((a) => a.isGod) ?? agents[0], [agents]);
  const [targetId, setTargetId] = useState<string>('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [chatHidden, setChatHidden] = useState(false);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!targetId && god?.id) {
      setTargetId(god.id);
    }
  }, [god, targetId]);

  const recipient = useMemo(
    () => agents.find((a) => a.id === targetId) ?? god,
    [agents, targetId, god],
  );

  const sendMessage = async () => {
    const text = draft.trim();
    if (!text || !recipient || sending) return;
    setSending(true);
    try {
      await mdApi.sendAgentMessage(recipient.id, text);
      setDraft('');
      notify(`Sent to ${recipient.name}`, { tone: 'ok', ms: 3000 });
    } catch {
      notify(`Could not deliver to ${recipient.name}`, { tone: 'bad' });
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        gridTemplateRows: 'minmax(0, 1fr) auto',
        height: '100%',
        minHeight: 0,
        background: 'var(--cth-cream-50)',
      }}
    >
      {/* Upper Stage: Live Pixel Office Floor OR Team Cards */}
      <div style={{ position: 'relative', minHeight: 0, overflow: viewMode === 'floor' ? 'hidden' : 'auto' }}>
        {viewMode === 'floor' ? (
          <iframe
            title="Live Pixel Office Floor"
            src="/?embed=floor"
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              display: 'block',
              background: 'var(--cth-cream-50)',
            }}
          />
        ) : (
          <div style={{ padding: '8px 20px 20px', maxWidth: 1120, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 'var(--cth-track-row, -0.01em)' }}>
                  Main Office
                </span>
                <Chip tone="muted">{agents.length}</Chip>
                {blockerCount > 0 && (
                  <Btn size="sm" onClick={onOpenAskMe}>
                    Ask me ({blockerCount})
                  </Btn>
                )}
              </div>
              <Btn kind="primary" size="sm" onClick={onAddAgent}>
                <ProIcon name="plus" size={13} />
                Add agent
              </Btn>
            </div>

            {agents.length === 0 ? (
              <div
                style={{
                  border: '1px dashed var(--cth-ink-300)',
                  borderRadius: 12,
                  padding: 36,
                  textAlign: 'center',
                  background: 'var(--cth-cream-100)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>No teammates on the floor yet</div>
                <div style={{ fontSize: 12.5, color: 'var(--cth-ink-500)', marginBottom: 14 }}>
                  Add an OpenCode V2 or Antigravity teammate to get started.
                </div>
                <Btn kind="primary" onClick={onAddAgent}>
                  + Add agent
                </Btn>
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                  gap: 12,
                }}
              >
                {agents.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => onOpenAgent(a.id)}
                    style={{
                      textAlign: 'left',
                      border: '1px solid var(--cth-ink-300)',
                      borderRadius: 10,
                      background: 'var(--cth-cream-100)',
                      padding: 14,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      cursor: 'pointer',
                      font: 'inherit',
                      color: 'inherit',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                        <StatusDot status={a.status} size={8} />
                        <span style={{ fontWeight: 600, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {a.name}
                        </span>
                        {a.isGod && <Chip tone="accent">Orchestrator</Chip>}
                      </div>
                      <Chip tone={a.status === 'working' ? 'ok' : a.status === 'blocked' ? 'bad' : 'muted'}>
                        {a.status ?? 'idle'}
                      </Chip>
                    </div>
                    {a.description && (
                      <div style={{ fontSize: 12.5, color: 'var(--cth-ink-700)', lineHeight: 1.4 }}>{a.description}</div>
                    )}
                    <div
                      style={{
                        display: 'flex',
                        gap: 6,
                        flexWrap: 'wrap',
                        fontSize: 11,
                        fontFamily: 'var(--cth-font-mono)',
                        color: 'var(--cth-ink-500)',
                      }}
                    >
                      {a.provider && <span>{a.provider}</span>}
                      {a.model && <span>· {a.model}</span>}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Chat Dock matching .cth-home .chat-dock / .card */}
      <div
        style={{
          position: 'relative',
          padding: chatHidden ? '4px 18px 8px' : '6px 18px 14px',
          background: 'var(--cth-cream-50)',
        }}
      >
        {/* Collapse/expand chat toggle pill */}
        <div
          style={{
            maxWidth: 880,
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'flex-end',
            paddingRight: 12,
            marginBottom: chatHidden ? 0 : -10,
            position: 'relative',
            zIndex: 52,
          }}
        >
          <button
            type="button"
            onClick={() => setChatHidden((h) => !h)}
            title={chatHidden ? 'Show composer' : 'Hide composer'}
            aria-label={chatHidden ? 'Show composer' : 'Hide composer'}
            style={{
              display: 'grid',
              placeItems: 'center',
              width: 44,
              height: 20,
              padding: 0,
              border: '1px solid var(--cth-ink-300)',
              borderRadius: 10,
              background: 'var(--cth-cream-100)',
              color: 'var(--cth-ink-700)',
              cursor: 'pointer',
            }}
          >
            <ProIcon name={chatHidden ? 'chevronUp' : 'chevronDown'} size={12} />
          </button>
        </div>

        {/* Recipient Picker Popover */}
        {!chatHidden && pickerOpen && agents.length > 0 && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 'calc(100% + 2px)',
              maxWidth: 880,
              margin: '0 auto',
              padding: '0 18px',
              pointerEvents: 'none',
              zIndex: 90,
            }}
          >
            <div
              style={{
                pointerEvents: 'auto',
                width: 300,
                maxWidth: '100%',
                maxHeight: 280,
                overflowY: 'auto',
                background: 'var(--cth-cream-100)',
                border: '1px solid var(--cth-ink-300)',
                borderRadius: 12,
                boxShadow: 'var(--cth-shadow-hard)',
                padding: 6,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--cth-font-mono)',
                  fontSize: 10.5,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--cth-ink-500)',
                  padding: '4px 8px 6px',
                }}
              >
                Send to
              </div>
              {agents.map((a) => {
                const selected = recipient?.id === a.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    className="md-nav-row"
                    onClick={() => {
                      setTargetId(a.id);
                      setPickerOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      width: '100%',
                      padding: '6px 8px',
                      borderRadius: 8,
                      border: 'none',
                      background: selected ? 'var(--cth-surface-active)' : 'transparent',
                      color: 'var(--cth-ink-900)',
                      font: 'inherit',
                      fontSize: 13,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <StatusDot status={a.status} size={7} />
                    <span style={{ flex: 1, fontWeight: selected ? 600 : 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {a.name}
                    </span>
                    {a.isGod && <Chip tone="accent">Orchestrator</Chip>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Composer Card */}
        {!chatHidden && (
        <div
          className="md-home-card"
          style={{
            maxWidth: 880,
            margin: '0 auto',
            background: 'var(--cth-cream-100)',
            border: '1px solid var(--cth-ink-300)',
            borderRadius: 12,
            padding: '8px 10px',
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            transition: 'border-color 120ms ease, box-shadow 120ms ease',
          }}
        >
          {/* Recipient Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              disabled={!recipient}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                height: 30,
                padding: '0 8px',
                border: '1px solid var(--cth-ink-300)',
                borderRadius: 8,
                background: 'var(--cth-paper-200)',
                color: 'var(--cth-ink-900)',
                font: 'inherit',
                fontSize: 12.5,
                cursor: recipient ? 'pointer' : 'default',
                flexShrink: 0,
              }}
            >
              <span style={{ color: 'var(--cth-ink-500)', fontSize: 12 }}>To</span>
              <span style={{ fontWeight: 600 }}>{recipient?.name ?? 'No agents'}</span>
              {recipient?.isGod && <Chip tone="accent">Orchestrator</Chip>}
              {recipient && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11.5, color: 'var(--cth-ink-500)' }}>
                  <StatusDot status={recipient.status} size={6} />
                  <span>{recipient.status ?? 'Idle'}</span>
                </span>
              )}
              <ProIcon name="chevronDown" size={12} style={{ color: 'var(--cth-ink-500)' }} />
            </button>

            <span
              style={{
                color: 'var(--cth-ink-500)',
                fontSize: 12,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                minWidth: 0,
                flex: 1,
              }}
            >
              {recipient?.isGod
                ? `${recipient.name} hands the work to the right agent.`
                : recipient
                  ? `Direct message to ${recipient.name}.`
                  : 'Add an agent to start sending instructions.'}
            </span>
          </div>

          {/* Message Textarea */}
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void sendMessage();
              }
            }}
            placeholder={recipient ? `Ask ${recipient.name} anything…` : 'Add an agent first…'}
            rows={3}
            disabled={!recipient || sending}
            style={{
              display: 'block',
              width: '100%',
              border: 0,
              background: 'none',
              resize: 'none',
              outline: 'none',
              fontFamily: 'var(--cth-font-ui)',
              fontSize: 15,
              lineHeight: '22px',
              padding: '8px 2px',
              color: 'var(--cth-ink-900)',
            }}
          />

          {/* Bottom Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 12, color: 'var(--cth-ink-500)', whiteSpace: 'nowrap' }}>
              Enter to send · Shift+Enter for newline
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 'auto' }}>
              <span style={{ fontSize: 12, color: 'var(--cth-ink-500)', whiteSpace: 'nowrap' }}>delivers when idle</span>
              <Btn
                kind="primary"
                size="sm"
                disabled={!recipient || !draft.trim() || sending}
                onClick={() => void sendMessage()}
              >
                <ProIcon name="send" size={13} />
                <span>{sending ? 'Sending…' : 'Send'}</span>
              </Btn>
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
