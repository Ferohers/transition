import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  mdApi,
  type AgentFlowState,
  type Blocker,
  type FlowHealthLevel,
  type FlowHealthSnapshot,
  type FlowNodeHealth,
  type RosterAgent,
} from '../api/client';
import { AgentFoldersCleanup } from '../components/AgentFoldersCleanup';
import { StatusDot } from '../ui/ProIcon';
import { Bar, Btn, Chip, Kv, SearchBox, SectionH, Seg, type ChipTone } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export type AdvanceView = 'pipeline' | 'traces' | 'blockers';

export interface AdvanceScreenProps {
  agents?: RosterAgent[];
  onNavigate?: (target: 'askme' | 'capabilities') => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

function strokeForLevel(level: FlowHealthLevel | undefined): string {
  if (level === 'red') return 'var(--cth-status-blocked)';
  if (level === 'yellow') return 'var(--cth-status-waiting)';
  return 'var(--cth-status-success)';
}

function toneForLevel(level: FlowHealthLevel | undefined): ChipTone {
  if (level === 'red') return 'bad';
  if (level === 'yellow') return 'warn';
  return 'ok';
}

function labelForLevel(level: FlowHealthLevel | undefined): string {
  if (level === 'red') return 'Attention';
  if (level === 'yellow') return 'Degraded';
  return 'Healthy';
}

function ageText(ms: number | undefined): string {
  if (!ms) return '—';
  const diff = Math.max(0, Date.now() - ms);
  if (diff < 60_000) return `${Math.round(diff / 1000)}s ago`;
  if (diff < 3_600_000) return `${Math.round(diff / 60_000)}m ago`;
  return `${Math.round(diff / 3_600_000)}h ago`;
}

function metricRows(node: FlowNodeHealth): { k: string; v: string; mono?: boolean }[] {
  if (!node.metrics || typeof node.metrics !== 'object') return [];
  return Object.entries(node.metrics)
    .filter(([, v]) => v !== null && v !== undefined && typeof v !== 'object')
    .slice(0, 8)
    .map(([k, v]) => ({ k, v: String(v), mono: true }));
}

export function AdvanceScreen({ agents: rosterAgents = [], onNavigate, onToast }: AdvanceScreenProps) {
  const notify = onToast ?? showToast;
  const [view, setView] = useState<AdvanceView>('pipeline');
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [snapshot, setSnapshot] = useState<FlowHealthSnapshot | null>(null);
  const [blockers, setBlockers] = useState<Blocker[]>([]);
  const [independentWorking, setIndependentWorking] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const resolveAgentName = useCallback(
    (id?: string) => {
      if (!id) return 'Agent';
      const found = rosterAgents.find((a) => a.id === id);
      return found ? found.name : id;
    },
    [rosterAgents],
  );

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [flow, blk] = await Promise.all([
        mdApi.getFlowDiagnostics(),
        mdApi.getBlockers(false),
      ]);
      setSnapshot(flow);
      if (blk.ok) {
        setBlockers(blk.blockers ?? []);
        setIndependentWorking(blk.independentWorking ?? 0);
      }
      setSelectedNodeId((prev) => prev ?? flow.nodes?.[0]?.id ?? null);
    } catch {
      notify('Could not refresh Advance diagnostics.', { tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const nodes = snapshot?.nodes ?? [];
  const traces = snapshot?.traces ?? [];
  const agents = snapshot?.agents ?? [];
  const policies = snapshot?.policyActions ?? [];

  const q = query.trim().toLowerCase();
  const filteredNodes = useMemo(
    () =>
      !q
        ? nodes
        : nodes.filter((n) =>
            `${n.id} ${n.label} ${n.reason ?? ''}`.toLowerCase().includes(q),
          ),
    [nodes, q],
  );
  const filteredTraces = useMemo(
    () =>
      !q
        ? traces
        : traces.filter((t) =>
            `${t.traceId} ${t.subject} ${t.agentId ?? ''}`.toLowerCase().includes(q),
          ),
    [traces, q],
  );
  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? filteredNodes[0] ?? null;

  const pruneLogs = async () => {
    try {
      const res = await mdApi.pruneLogs();
      if (res.ok) {
        notify('Log hygiene completed.', { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? 'Log hygiene failed.', { tone: 'bad' });
      }
    } catch {
      notify('Log hygiene failed.', { tone: 'bad' });
    }
  };

  const recoverAgent = async (agent: AgentFlowState) => {
    try {
      const res = await mdApi.recoverAgent(agent.agentId);
      if (res.ok) {
        notify(`Recovered ${agent.agentId}.`, { tone: 'ok' });
        void refresh();
      } else {
        notify(res.error ?? `Could not recover ${agent.agentId}.`, { tone: 'bad' });
      }
    } catch {
      notify(`Could not recover ${agent.agentId}.`, { tone: 'bad' });
    }
  };

  return (
    <div
      data-advance-screen="ts"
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
        title="Advance"
        chip={<Chip tone={toneForLevel(snapshot?.overall)}>{labelForLevel(snapshot?.overall)}</Chip>}
        sub={`${nodes.length} nodes · ${traces.length} traces · ${agents.length} agents`}
      >
        <SearchBox
          value={query}
          onChange={setQuery}
          placeholder="Search nodes, traces…"
          style={{ width: 190 }}
        />
        <Seg<AdvanceView>
          value={view}
          ariaLabel="Advance view"
          onChange={setView}
          options={[
            { value: 'pipeline', label: 'Pipeline' },
            { value: 'traces', label: 'Traces' },
            { value: 'blockers', label: blockers.length > 0 ? `Blockers (${blockers.length})` : 'Blockers' },
          ]}
        />
        <AgentFoldersCleanup onToast={notify} />
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </Btn>
      </Bar>

      <div style={{ flex: 1, minHeight: 0, overflowY: view === 'pipeline' ? 'hidden' : 'auto', padding: view === 'pipeline' ? 0 : 18, display: 'flex', flexDirection: 'column' }}>
        {view === 'pipeline' && (
          <div className="md-advance-grid">
            {/* Interactive Pipeline DAG Canvas */}
            <div
              style={{
                position: 'relative',
                overflow: 'auto',
                background: 'radial-gradient(var(--cth-ink-100) 1px, transparent 1px) 0 0 / 20px 20px, var(--cth-cream-50)',
                display: 'flex',
                flexDirection: 'column',
                minHeight: 0,
              }}
            >
              {/* Zoom controls (+, -, Fit) */}
              <div
                style={{
                  position: 'sticky',
                  top: 12,
                  left: 12,
                  zIndex: 10,
                  display: 'inline-flex',
                  gap: 4,
                  margin: 12,
                  padding: 3,
                  borderRadius: 8,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                  width: 'fit-content',
                }}
              >
                <Btn size="sm" kind="ghost" onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}>
                  +
                </Btn>
                <Btn size="sm" kind="ghost" onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}>
                  −
                </Btn>
                <Btn size="sm" kind="ghost" onClick={() => setZoom(1)}>
                  Fit
                </Btn>
              </div>

              {/* Directed SVG Pipeline Graph */}
              <div
                style={{
                  flex: 1,
                  display: 'grid',
                  placeItems: 'center',
                  padding: '8px 24px 72px',
                }}
              >
                {(() => {
                  const cols = 3;
                  const nodeW = 196;
                  const nodeH = 74;
                  const gapX = 56;
                  const gapY = 48;
                  const rows = Math.max(1, Math.ceil(filteredNodes.length / cols));
                  const svgW = cols * nodeW + (cols - 1) * gapX + 40;
                  const svgH = rows * nodeH + (rows - 1) * gapY + 40;
                  const pos = (i: number) => {
                    const col = i % cols;
                    const row = Math.floor(i / cols);
                    return {
                      x: 20 + col * (nodeW + gapX),
                      y: 20 + row * (nodeH + gapY),
                    };
                  };
                  return (
                    <div
                      style={{
                        position: 'relative',
                        width: svgW,
                        height: svgH,
                        transform: `scale(${zoom})`,
                        transformOrigin: 'center center',
                        transition: 'transform 120ms ease',
                      }}
                    >
                      <svg
                        width={svgW}
                        height={svgH}
                        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
                      >
                        <defs>
                          <marker
                            id="md-dag-arrow"
                            viewBox="0 0 10 10"
                            refX="8"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--cth-connector)" />
                          </marker>
                        </defs>
                        {filteredNodes.map((_, i) => {
                          if (i + 1 >= filteredNodes.length) return null;
                          const a = pos(i);
                          const b = pos(i + 1);
                          const sameRow = Math.floor(i / cols) === Math.floor((i + 1) / cols);
                          const d = sameRow
                            ? `M ${a.x + nodeW} ${a.y + nodeH / 2} L ${b.x - 4} ${b.y + nodeH / 2}`
                            : `M ${a.x + nodeW / 2} ${a.y + nodeH} C ${a.x + nodeW / 2} ${a.y + nodeH + 24}, ${b.x + nodeW / 2} ${b.y - 24}, ${b.x + nodeW / 2} ${b.y - 4}`;
                          return (
                            <path
                              key={`edge-${i}`}
                              d={d}
                              fill="none"
                              stroke="var(--cth-connector)"
                              strokeWidth={1.6}
                              markerEnd="url(#md-dag-arrow)"
                            />
                          );
                        })}
                      </svg>

                      {filteredNodes.map((node, i) => {
                        const { x, y } = pos(i);
                        const active = selectedNode?.id === node.id;
                        return (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedNodeId(node.id)}
                            style={{
                              position: 'absolute',
                              left: x,
                              top: y,
                              width: nodeW,
                              height: nodeH,
                              padding: '10px 12px',
                              borderRadius: 10,
                              border: active
                                ? '1.5px solid var(--cth-accent-text)'
                                : '1px solid var(--cth-ink-300)',
                              background: active ? 'var(--cth-accent-soft)' : 'var(--cth-cream-100)',
                              boxShadow: active ? 'var(--cth-shadow-hard)' : 'none',
                              cursor: 'pointer',
                              textAlign: 'left',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              gap: 4,
                            }}
                          >
                            <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                              <span
                                style={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: '50%',
                                  background: strokeForLevel(node.level),
                                  flexShrink: 0,
                                }}
                              />
                              <strong
                                style={{
                                  fontSize: 12.5,
                                  color: 'var(--cth-ink-900)',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {node.label || node.id}
                              </strong>
                            </div>
                            <span
                              style={{
                                fontSize: 11,
                                color: 'var(--cth-ink-500)',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {node.reason || 'Healthy'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>

              {/* Bottom status legend matching original */}
              <div
                style={{
                  position: 'sticky',
                  bottom: 12,
                  left: 12,
                  margin: '0 12px 12px',
                  padding: '5px 10px',
                  borderRadius: 999,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  width: 'fit-content',
                  fontSize: 11.5,
                  color: 'var(--cth-ink-700)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cth-status-success)' }} />
                  Healthy
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cth-status-waiting)' }} />
                  Degraded
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--cth-status-blocked)' }} />
                  Blocked
                </span>
              </div>
            </div>

            {/* Right Inspector Rail: SUBSYSTEMS + Inspector + ACTIVE TRACE + AGENT RECOVERY */}
            <aside
              style={{
                borderLeft: '1px solid var(--cth-ink-100)',
                background: 'var(--cth-cream-100)',
                overflowY: 'auto',
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <SectionH right={`${nodes.length}`}>Subsystems</SectionH>
              {selectedNode ? (
                <div
                  style={{
                    padding: 12,
                    borderRadius: 10,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'var(--cth-paper-200)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ fontSize: 13.5 }}>{selectedNode.label || selectedNode.id}</strong>
                    <Chip tone={toneForLevel(selectedNode.level)}>{labelForLevel(selectedNode.level)}</Chip>
                  </div>
                  <div style={{ fontSize: 12, lineHeight: 1.45, color: 'var(--cth-ink-700)' }}>
                    {selectedNode.reason || 'No issues detected.'}
                  </div>
                  {metricRows(selectedNode).length > 0 && <Kv rows={metricRows(selectedNode)} />}
                  {selectedNode.id === 'log_hygiene' && (
                    <Btn size="sm" disabled={loading} onClick={() => void pruneLogs()}>
                      Prune logs now
                    </Btn>
                  )}
                </div>
              ) : (
                <div style={{ fontSize: 12.5, color: 'var(--cth-ink-500)' }}>Select a subsystem node.</div>
              )}

              <SectionH right={`${traces.length}`}>Active Trace</SectionH>
              {traces[0] ? (
                <div
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'var(--cth-paper-200)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    fontSize: 12,
                  }}
                >
                  <strong style={{ color: 'var(--cth-ink-900)' }}>{traces[0].subject || traces[0].traceId}</strong>
                  <span style={{ color: 'var(--cth-ink-500)', fontFamily: 'var(--cth-font-mono)', fontSize: 11 }}>
                    {resolveAgentName(traces[0].agentId)} · {ageText(traces[0].updatedAtMs)}
                  </span>
                </div>
              ) : (
                <div style={{ fontSize: 12, color: 'var(--cth-ink-500)' }}>No active trace.</div>
              )}

              <SectionH right={`${agents.length}`}>Agent Recovery</SectionH>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {agents.map((a) => {
                  const issue = a.signInReason || a.quotaReason || a.breakerReason || a.crashReason;
                  return (
                    <div
                      key={a.agentId}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: '1px solid var(--cth-ink-300)',
                        background: 'var(--cth-paper-200)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 12.5,
                      }}
                    >
                      <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <StatusDot status={issue ? 'blocked' : a.fsm} size={7} />
                          <strong style={{ fontSize: 12.5 }}>{resolveAgentName(a.agentId)}</strong>
                        </span>
                        <span style={{ fontSize: 11, color: 'var(--cth-ink-500)', fontFamily: 'var(--cth-font-mono)' }}>
                          {issue ?? (a.provider || a.fsm)}
                        </span>
                      </div>
                      <Btn size="sm" onClick={() => void recoverAgent(a)}>
                        Recover
                      </Btn>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {view === 'traces' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <SectionH right={`${filteredTraces.length} traces`}>Flow Traces</SectionH>
            {filteredTraces.length === 0 ? (
              <div style={{ fontSize: 12.5, color: 'var(--cth-ink-500)' }}>No traces recorded yet.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {filteredTraces.slice(0, 30).map((tr) => (
                  <div
                    key={tr.traceId}
                    style={{
                      padding: 12,
                      borderRadius: 8,
                      border: '1px solid var(--cth-ink-300)',
                      background: 'var(--cth-cream-100)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontSize: 13 }}>{tr.subject || tr.traceId}</strong>
                      <Chip tone="muted">{tr.hops.length} hops</Chip>
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--cth-ink-500)' }}>
                      {(tr.agentId || 'system')} · {tr.traceId} · {ageText(tr.updatedAtMs ?? tr.createdAtMs)}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {policies.length > 0 && (
              <>
                <SectionH right={`${policies.length} recent`}>Recent Policy Actions</SectionH>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {policies.slice(-12).reverse().map((pa, idx) => (
                    <div
                      key={`${pa.atMs ?? idx}-${idx}`}
                      style={{
                        padding: '8px 10px',
                        borderRadius: 8,
                        border: '1px solid var(--cth-ink-300)',
                        background: 'var(--cth-cream-100)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 12,
                      }}
                    >
                      <Chip tone="muted">{pa.kind || 'policy'}</Chip>
                      <span style={{ flex: 1, overflowWrap: 'anywhere' }}>
                        {pa.detail || pa.agentId || 'Executed'}
                      </span>
                      <span style={{ fontSize: 11, color: 'var(--cth-ink-500)' }}>{ageText(pa.atMs)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {view === 'blockers' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <SectionH right={`${independentWorking} independent agent(s) still working`}>
              Waiting for Human Input
            </SectionH>
            {blockers.length === 0 ? (
              <div style={{ fontSize: 12.5, color: 'var(--cth-ink-500)' }}>
                Nothing is blocked on you right now.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {blockers.map((b) => (
                  <div
                    key={b.id}
                    style={{
                      padding: 12,
                      borderRadius: 10,
                      border: '1px solid var(--cth-ink-300)',
                      background: 'var(--cth-cream-100)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontSize: 13 }}>{b.title}</strong>
                      <Chip tone={b.kind === 'agent-down' || b.kind === 'quota' ? 'bad' : 'warn'}>{b.kind}</Chip>
                    </div>
                    {b.detail && <div style={{ fontSize: 12.5, color: 'var(--cth-ink-700)' }}>{b.detail}</div>}
                    <div style={{ fontSize: 11.5, color: 'var(--cth-ink-500)' }}>{b.resumesWhen}</div>
                    {onNavigate && (
                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <Btn
                          size="sm"
                          kind="primary"
                          onClick={() => onNavigate(b.resolve.type === 'sign-in' ? 'capabilities' : 'askme')}
                        >
                          {b.resolve.type === 'sign-in' ? 'Open Capabilities' : 'Open Ask me'}
                        </Btn>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
