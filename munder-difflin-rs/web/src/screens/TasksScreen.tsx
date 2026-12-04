import { useCallback, useEffect, useMemo, useState } from 'react';
import { mdApi, type HiveTask, type RosterAgent } from '../api/client';
import { Bar, Btn, Chip, FilterChip, SearchBox, SectionH, Seg, SelectBox } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export type TaskFilter = 'all' | 'todo' | 'doing' | 'blocked' | 'done' | 'asks';
type TaskStatus = 'todo' | 'doing' | 'blocked' | 'done';

export interface TasksScreenProps {
  agents?: RosterAgent[];
  onOpenAskMe?: () => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

function hasOpenAsk(task: HiveTask): boolean {
  return (task.humanQA ?? []).some((e) => !e.a && !e.dismissedAt);
}

function effectiveStatus(task: HiveTask): TaskStatus {
  const s = (task.status ?? 'todo').toLowerCase();
  if (s === 'done' || s === 'completed') return 'done';
  if (s === 'blocked' || hasOpenAsk(task)) return 'blocked';
  if (s === 'doing' || s === 'in_progress' || s === 'working') return 'doing';
  return 'todo';
}

const STATUS_OPTIONS = [
  { value: 'todo', label: 'To do' },
  { value: 'doing', label: 'Doing' },
  { value: 'blocked', label: 'Blocked' },
  { value: 'done', label: 'Done' },
] as const;

const BOARD_COLUMNS: readonly { id: TaskStatus; label: string; dot: string }[] = [
  { id: 'todo', label: 'TO DO', dot: 'var(--cth-ink-500)' },
  { id: 'doing', label: 'DOING', dot: 'var(--cth-status-working)' },
  { id: 'blocked', label: 'BLOCKED', dot: 'var(--cth-status-waiting)' },
  { id: 'done', label: 'DONE', dot: 'var(--cth-status-idle)' },
];

export function TasksScreen({ agents = [], onOpenAskMe, onToast }: TasksScreenProps) {
  const notify = onToast ?? showToast;
  const [tasks, setTasks] = useState<HiveTask[]>([]);
  const [view, setView] = useState<'board' | 'list'>('board');
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [query, setQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newAssignee, setNewAssignee] = useState('god');
  const [loading, setLoading] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const agentName = useCallback(
    (id?: string) => {
      if (!id) return 'Unassigned';
      const found = agents.find((a) => a.id === id);
      return found ? found.name : id;
    },
    [agents],
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await mdApi.getTasks();
      setTasks(res.tasks ?? []);
    } catch {
      notify('Could not load tasks.', { tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tasks.filter((t) => {
      const st = effectiveStatus(t);
      if (filter === 'asks' && !hasOpenAsk(t)) return false;
      if (filter !== 'all' && filter !== 'asks' && st !== filter) return false;
      if (!q) return true;
      return `${t.id} ${t.title ?? ''} ${t.assignee ?? ''} ${agentName(t.assignee)}`.toLowerCase().includes(q);
    });
  }, [tasks, filter, query, agentName]);

  const addTask = async () => {
    const title = newTitle.trim();
    if (!title) return;
    setBusyId('__add__');
    try {
      const res = await mdApi.addTask({
        title,
        assignee: newAssignee.trim() || 'god',
        status: 'todo',
      });
      if (res.ok) {
        setNewTitle('');
        notify('Task added.', { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Could not add task.', { tone: 'bad' });
      }
    } catch {
      notify('Could not add task.', { tone: 'bad' });
    } finally {
      setBusyId(null);
    }
  };

  const changeStatus = async (task: HiveTask, status: string) => {
    setBusyId(task.id);
    try {
      const res = await mdApi.patchTask(task.id, { status });
      if (res.ok) {
        void refresh();
      } else {
        notify(res.error ?? 'Could not update task.', { tone: 'bad' });
      }
    } catch {
      notify('Could not update task.', { tone: 'bad' });
    } finally {
      setBusyId(null);
    }
  };

  const removeTask = async (task: HiveTask) => {
    setBusyId(task.id);
    try {
      const res = await mdApi.deleteTask(task.id);
      if (res.ok) {
        notify('Task removed.', { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Could not remove task.', { tone: 'bad' });
      }
    } catch {
      notify('Could not remove task.', { tone: 'bad' });
    } finally {
      setBusyId(null);
    }
  };

  const openAsksCount = tasks.filter(hasOpenAsk).length;

  const assigneeOptions = useMemo(() => {
    if (agents.length === 0) return [{ value: 'god', label: 'Orchestrator' }];
    return agents.map((a) => ({ value: a.id, label: a.isGod ? `${a.name} (Orchestrator)` : a.name }));
  }, [agents]);

  const renderCard = (t: HiveTask) => {
    const asking = hasOpenAsk(t);
    const busy = busyId === t.id;
    const st = effectiveStatus(t);
    return (
      <div
        key={t.id}
        style={{
          padding: 12,
          borderRadius: 10,
          border: asking ? '1px solid var(--cth-accent-line)' : '1px solid var(--cth-ink-300)',
          background: 'var(--cth-cream-100)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 }}>
          <strong style={{ fontSize: 13.5, lineHeight: 1.35, color: 'var(--cth-ink-900)' }}>
            {t.title || t.id}
          </strong>
          {asking && <Chip tone="warn">Ask me</Chip>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, fontSize: 12, color: 'var(--cth-ink-500)', minWidth: 0 }}>
          <span style={{ fontWeight: 500, color: 'var(--cth-ink-700)' }}>{agentName(t.assignee)}</span>
          <span
            title={t.id}
            style={{
              fontFamily: 'var(--cth-font-mono)',
              fontSize: 11,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {t.id}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, paddingTop: 2 }}>
          <SelectBox
            ariaLabel={`Status for ${t.title || t.id}`}
            value={st}
            options={STATUS_OPTIONS}
            onChange={(next) => void changeStatus(t, next)}
            style={{ fontSize: 11.5, padding: '3px 7px' }}
          />
          <div style={{ display: 'flex', gap: 4 }}>
            {asking && onOpenAskMe && (
              <Btn size="sm" kind="primary" onClick={onOpenAskMe}>
                Answer
              </Btn>
            )}
            <Btn size="sm" kind="ghost" disabled={busy} onClick={() => void removeTask(t)}>
              Remove
            </Btn>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      data-tasks-screen="ts"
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
        title="Tasks"
        chip={<Chip tone="muted">{tasks.length}</Chip>}
        sub={openAsksCount > 0 ? `${openAsksCount} waiting in Ask me` : 'Shared floor task ledger'}
      >
        <Seg
          value={view}
          options={[
            { value: 'board', label: 'Board' },
            { value: 'list', label: 'List' },
          ]}
          ariaLabel="Tasks layout"
          onChange={setView}
        />
        <SearchBox value={query} onChange={setQuery} placeholder="Search tasks…" style={{ width: 180 }} />
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* New task bar */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', maxWidth: 860 }}>
          <input
            type="text"
            name="newTaskTitle"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && busyId === null) void addTask();
            }}
            placeholder="New task title…"
            style={{
              flex: '1 1 260px',
              boxSizing: 'border-box',
              height: 32,
              padding: '0 10px',
              borderRadius: 8,
              border: '1px solid var(--cth-ink-300)',
              background: 'var(--cth-cream-100)',
              color: 'var(--cth-ink-900)',
              fontFamily: 'var(--cth-font-ui)',
              fontSize: 13,
            }}
          />
          <SelectBox
            ariaLabel="Task assignee"
            value={newAssignee}
            options={assigneeOptions}
            onChange={setNewAssignee}
            style={{ height: 32 }}
          />
          <Btn kind="primary" size="sm" disabled={busyId === '__add__' || !newTitle.trim()} onClick={() => void addTask()}>
            + New task
          </Btn>
        </div>

        {/* Filter pills */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['all', 'asks', 'todo', 'doing', 'blocked', 'done'] as const).map((f) => (
            <FilterChip key={f} on={filter === f} onClick={() => setFilter(f)}>
              {f === 'asks' ? `Asks me (${openAsksCount})` : f[0].toUpperCase() + f.slice(1)}
            </FilterChip>
          ))}
        </div>

        {view === 'board' ? (
          <div className="md-kanban-grid">
            {BOARD_COLUMNS.map((col) => {
              const colTasks = filtered.filter((t) => effectiveStatus(t) === col.id);
              return (
                <div
                  key={col.id}
                  style={{
                    background: 'var(--cth-paper-200)',
                    border: '1px solid var(--cth-ink-100)',
                    borderRadius: 12,
                    padding: 10,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    minHeight: 160,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '2px 4px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 7, height: 7, borderRadius: '50%', background: col.dot }} />
                      <span
                        style={{
                          fontFamily: 'var(--cth-font-mono)',
                          fontSize: 11,
                          fontWeight: 600,
                          letterSpacing: '0.08em',
                          color: 'var(--cth-ink-700)',
                        }}
                      >
                        {col.label}
                      </span>
                    </span>
                    <Chip tone="muted">{colTasks.length}</Chip>
                  </div>
                  {colTasks.length === 0 ? (
                    <div style={{ fontSize: 12, color: 'var(--cth-ink-500)', padding: '12px 4px' }}>Empty</div>
                  ) : (
                    colTasks.map(renderCard)
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <SectionH right={`${filtered.length} shown`}>Tasks</SectionH>
            {filtered.length === 0 ? (
              <div style={{ fontSize: 13, color: 'var(--cth-ink-500)', padding: '16px 0' }}>No matching tasks.</div>
            ) : (
              filtered.map(renderCard)
            )}
          </div>
        )}
      </div>
    </div>
  );
}
