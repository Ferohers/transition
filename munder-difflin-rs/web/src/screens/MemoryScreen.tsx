import { useCallback, useEffect, useState } from 'react';
import { mdApi, type RosterAgent } from '../api/client';
import { Bar, Btn, Chip, FilterChip, SectionH } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface MemoryScreenProps {
  agents: RosterAgent[];
  onToast?: (message: string, opts?: ToastOptions) => void;
}

export function MemoryScreen({ agents, onToast }: MemoryScreenProps) {
  const notify = onToast ?? showToast;
  const [selected, setSelected] = useState<string>('__board__');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      if (selected === '__board__') {
        const res = await mdApi.getHiveBoard();
        setContent(typeof res === 'string' ? res : res.content ?? res.text ?? '');
      } else {
        const res = await mdApi.getAgentMemory(selected);
        setContent(typeof res === 'string' ? res : res.content ?? res.memory ?? '');
      }
    } catch {
      notify('Could not read memory file.', { tone: 'bad' });
      setContent('');
    } finally {
      setLoading(false);
    }
  }, [selected, notify]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div
      data-memory-screen="ts"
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
        title="Memory"
        chip={<Chip tone="muted">{selected === '__board__' ? 'board.md' : `${selected}/memory.md`}</Chip>}
        sub="Shared floor board and per-agent memory notes"
      >
        <Btn size="sm" disabled={loading} onClick={() => void load()}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 14, padding: 18, maxWidth: 860 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <FilterChip on={selected === '__board__'} onClick={() => setSelected('__board__')}>
            Shared Board
          </FilterChip>
          {agents.map((a) => (
            <FilterChip key={a.id} on={selected === a.id} onClick={() => setSelected(a.id)}>
              {a.name}
            </FilterChip>
          ))}
        </div>

        <SectionH>{selected === '__board__' ? 'hive/board.md' : `hive/agents/${selected}/memory.md`}</SectionH>
        <pre
          style={{
            flex: 1,
            minHeight: 220,
            margin: 0,
            padding: 14,
            borderRadius: 10,
            border: '1px solid var(--cth-ink-300)',
            background: 'var(--cth-cream-100)',
            color: 'var(--cth-ink-900)',
            fontFamily: 'var(--cth-font-mono)',
            fontSize: 12.5,
            lineHeight: 1.55,
            overflow: 'auto',
            whiteSpace: 'pre-wrap',
          }}
        >
          {content || 'Empty — agents write shared plans and notes here as they work.'}
        </pre>
      </div>
    </div>
  );
}
