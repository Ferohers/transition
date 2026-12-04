import { useCallback, useEffect, useState } from 'react';
import { mdApi, type ApprovalDecision, type Blocker, type HiveTask, type RosterAgent } from '../api/client';
import { Bar, Btn, Chip, SectionH } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface AskMeScreenProps {
  agents?: RosterAgent[];
  onOpenCapabilities?: () => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

export function AskMeScreen({ agents = [], onOpenCapabilities, onToast }: AskMeScreenProps) {
  const notify = onToast ?? showToast;
  const resolveName = useCallback(
    (id?: string) => {
      if (!id) return 'Agent';
      const found = agents.find((a) => a.id === id);
      return found ? found.name : id;
    },
    [agents],
  );
  const [tasks, setTasks] = useState<HiveTask[]>([]);
  const [blockers, setBlockers] = useState<Blocker[]>([]);
  const [independentWorking, setIndependentWorking] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [taskRes, blkRes] = await Promise.all([
        mdApi.getTasks(),
        mdApi.getBlockers(true),
      ]);
      setTasks(taskRes.tasks ?? []);
      if (blkRes.ok) {
        setBlockers(blkRes.blockers ?? []);
        setIndependentWorking(blkRes.independentWorking ?? 0);
      }
    } catch {
      notify('Could not load Ask me items.', { tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const answerQa = async (task: HiveTask, qaIndex: number, dismiss = false) => {
    const key = `qa:${task.id}:${qaIndex}`;
    const answer = (drafts[key] ?? '').trim();
    if (!dismiss && !answer) {
      notify('Type an answer first, or click Dismiss.', { tone: 'bad' });
      return;
    }
    setBusyKey(key);
    try {
      const nextQa = (task.humanQA ?? []).map((entry, idx) =>
        idx !== qaIndex
          ? entry
          : dismiss
            ? { ...entry, dismissedAt: new Date().toISOString() }
            : { ...entry, a: answer },
      );
      const res = await mdApi.patchTask(task.id, { humanQA: nextQa });
      if (res.ok) {
        setDrafts((prev) => {
          const copy = { ...prev };
          delete copy[key];
          return copy;
        });
        notify(dismiss ? 'Question dismissed.' : 'Answer saved — agent woken.', { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Could not save answer.', { tone: 'bad' });
      }
    } catch {
      notify('Could not save answer.', { tone: 'bad' });
    } finally {
      setBusyKey(null);
    }
  };

  const decideApproval = async (blocker: Blocker, decision: ApprovalDecision) => {
    const agentId = blocker.resolve.agentId;
    const approvalId = blocker.resolve.approvalId;
    if (!agentId || !approvalId) return;
    setBusyKey(blocker.id);
    try {
      const res = await mdApi.decideToolApproval(agentId, approvalId, decision);
      if (res.ok) {
        notify(decision === 'once' ? 'Tool call allowed.' : 'Tool call rejected.', { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Could not record decision.', { tone: 'bad' });
      }
    } catch {
      notify('Could not record decision.', { tone: 'bad' });
    } finally {
      setBusyKey(null);
    }
  };

  const recoverAgent = async (blocker: Blocker) => {
    const agentId = blocker.agentId;
    if (!agentId) return;
    setBusyKey(blocker.id);
    try {
      const res = await mdApi.recoverAgent(agentId);
      if (res.ok) {
        notify(`Recovered ${agentId}.`, { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? `Could not recover ${agentId}.`, { tone: 'bad' });
      }
    } catch {
      notify(`Could not recover ${agentId}.`, { tone: 'bad' });
    } finally {
      setBusyKey(null);
    }
  };

  const openQuestions = tasks.flatMap((t) =>
    (t.humanQA ?? [])
      .map((entry, idx) => ({ task: t, entry, idx }))
      .filter(({ entry }) => !entry.a && !entry.dismissedAt),
  );
  const nonQaBlockers = blockers.filter((b) => b.kind !== 'human-question');
  const totalWaiting = openQuestions.length + nonQaBlockers.length;

  return (
    <div
      data-askme-screen="ts"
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
        title="Ask me"
        chip={<Chip tone={totalWaiting > 0 ? 'warn' : 'ok'}>{totalWaiting} waiting</Chip>}
        sub={
          independentWorking > 0
            ? `${independentWorking} independent agent(s) still working`
            : 'Questions and approvals waiting on you'
        }
      >
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 760 }}>
        {totalWaiting === 0 && (
          <div style={{ fontSize: 13, color: 'var(--cth-ink-500)', padding: '24px 0' }}>
            Nothing is waiting on you right now. Your agents will drop questions here when they need a decision.
          </div>
        )}

        {openQuestions.length > 0 && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <SectionH right={`${openQuestions.length} open`}>Questions</SectionH>
            {openQuestions.map(({ task, entry, idx }) => {
              const key = `qa:${task.id}:${idx}`;
              const busy = busyKey === key;
              return (
                <div
                  key={key}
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
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: 14 }}>{task.title || task.id}</strong>
                    <Chip tone="warn">{resolveName(entry.from || task.assignee)}</Chip>
                  </div>
                  <div
                    style={{
                      fontSize: 13.5,
                      lineHeight: 1.55,
                      color: 'var(--cth-ink-700)',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {(() => {
                      const title = (task.title || '').trim();
                      const raw = (entry.q || '').trim();
                      if (title && raw.startsWith(title)) {
                        const rest = raw.slice(title.length).replace(/^[\s—–:-]+/, '');
                        if (rest) return rest;
                      }
                      return raw;
                    })()}
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      type="text"
                      value={drafts[key] ?? ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [key]: e.target.value }))}
                      placeholder="Write your answer…"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !busy) void answerQa(task, idx, false);
                      }}
                      style={{
                        flex: 1,
                        boxSizing: 'border-box',
                        padding: '7px 10px',
                        borderRadius: 8,
                        border: '1px solid var(--cth-ink-300)',
                        background: 'var(--cth-cream-50)',
                        color: 'var(--cth-ink-900)',
                        fontFamily: 'var(--cth-font-ui)',
                        fontSize: 13,
                      }}
                    />
                    <Btn kind="primary" size="sm" disabled={busy} onClick={() => void answerQa(task, idx, false)}>
                      Answer
                    </Btn>
                    <Btn size="sm" disabled={busy} onClick={() => void answerQa(task, idx, true)}>
                      Dismiss
                    </Btn>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {nonQaBlockers.length > 0 && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <SectionH right={`${nonQaBlockers.length} active`}>Approvals & Runtime Blockers</SectionH>
            {nonQaBlockers.map((b) => {
              const busy = busyKey === b.id;
              return (
                <div
                  key={b.id}
                  style={{
                    padding: 14,
                    borderRadius: 10,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'var(--cth-cream-100)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: 13.5 }}>
                      {b.agentId ? b.title.replace(new RegExp(`\\b${b.agentId}\\b`, 'g'), resolveName(b.agentId)) : b.title}
                    </strong>
                    <Chip tone={b.kind === 'quota' || b.kind === 'agent-down' ? 'bad' : 'warn'}>{b.kind}</Chip>
                  </div>
                  {b.detail && (
                    <pre
                      style={{
                        margin: 0,
                        padding: 8,
                        borderRadius: 6,
                        background: 'var(--cth-cream-50)',
                        fontFamily: 'var(--cth-font-mono)',
                        fontSize: 11.5,
                        whiteSpace: 'pre-wrap',
                        overflowWrap: 'anywhere',
                        color: 'var(--cth-ink-700)',
                      }}
                    >
                      {b.detail}
                    </pre>
                  )}
                  <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>{b.resumesWhen}</div>
                  <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                    {b.kind === 'tool-approval' && (
                      <>
                        <Btn kind="primary" size="sm" disabled={busy} onClick={() => void decideApproval(b, 'once')}>
                          Allow once
                        </Btn>
                        <Btn size="sm" disabled={busy} onClick={() => void decideApproval(b, 'reject')}>
                          Reject
                        </Btn>
                      </>
                    )}
                    {b.kind === 'provider-sign-in' && onOpenCapabilities && (
                      <Btn kind="primary" size="sm" onClick={onOpenCapabilities}>
                        Open Capabilities
                      </Btn>
                    )}
                    {(b.kind === 'agent-down' || b.kind === 'breaker' || b.kind === 'quota') && b.agentId && (
                      <Btn size="sm" disabled={busy} onClick={() => void recoverAgent(b)}>
                        Recover {resolveName(b.agentId)}
                      </Btn>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}
