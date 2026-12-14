/**
 * Pure graph layout, canvas rendering, and telemetry formatting helpers
 * backing the native Advance tab (modeled after MemoryScreen's GraphStage).
 */

export const ADVANCE_PIPELINE_GRID = [
  { id: 'server_storage', row: 0, col: 0, short: 'Server & Storage' },
  { id: 'provider_cli', row: 0, col: 1, short: 'Provider CLI' },
  { id: 'queue_dag', row: 0, col: 2, short: 'Queue & DAG' },
  { id: 'runner_pty', row: 0, col: 3, short: 'Runner & PTY' },
  { id: 'hook_bridge', row: 1, col: 3, short: 'Hook Bridge' },
  { id: 'mcp_broker', row: 1, col: 2, short: 'MCP & Broker' },
  { id: 'llm_quota', row: 1, col: 1, short: 'LLM & Quota' },
  { id: 'log_hygiene', row: 1, col: 0, short: 'Log Hygiene' },
];

export const ADVANCE_EDGES = [
  ['server_storage', 'provider_cli'],
  ['provider_cli', 'queue_dag'],
  ['queue_dag', 'runner_pty'],
  ['runner_pty', 'hook_bridge'],
  ['hook_bridge', 'mcp_broker'],
  ['mcp_broker', 'llm_quota'],
  ['llm_quota', 'log_hygiene'],
];

const LEVEL_TOKENS = {
  green: { fill: '--cth-mint-light', stroke: '--cth-mint', dot: '--cth-status-success', chip: 'ok' },
  yellow: { fill: '--cth-lemon-light', stroke: '--cth-lemon', dot: '--cth-status-waiting', chip: 'warn' },
  red: { fill: '--cth-coral-light', stroke: '--cth-coral', dot: '--cth-status-blocked', chip: 'bad' },
};

export function chipToneForLevel(level) {
  return (LEVEL_TOKENS[level] || LEVEL_TOKENS.green).chip;
}

export function formatAgeMs(ms) {
  if (!ms || ms <= 0) return '—';
  const sec = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (sec < 60) return `${sec}s ago`;
  if (sec < 3600) return `${Math.floor(sec / 60)}m ${sec % 60}s ago`;
  return `${Math.floor(sec / 3600)}h ago`;
}

export function mcpEffectiveEnabled(id, defaultOn, floorMap, agentMap) {
  const readFlag = (v) =>
    typeof v === 'boolean' ? v : (v && typeof v.enabled === 'boolean' ? v.enabled : null);
  const own = agentMap ? readFlag(agentMap[id]) : null;
  if (own !== null) return { on: own, source: 'agent' };
  const floor = floorMap ? readFlag(floorMap[id]) : null;
  if (floor !== null) return { on: floor, source: 'floor' };
  return { on: !!defaultOn, source: 'default' };
}

export function normalizeSkillEntry(sk) {
  if (typeof sk === 'string') {
    const clean = sk.trim();
    const folder = clean.split(/[\\/]/).filter(Boolean).pop() || clean;
    return { folder, name: folder, description: '', provider: '', path: clean };
  }
  const rawPath = String(sk?.path || '');
  const folder = String(
    sk?.folder || (rawPath ? rawPath.split(/[\\/]/).filter(Boolean).pop() : sk?.name) || '',
  );
  return {
    folder,
    name: String(sk?.name || folder || ''),
    description: String(sk?.description || ''),
    provider: String(sk?.provider || ''),
    path: rawPath || folder,
    ...(sk?.url ? { url: sk.url } : {}),
    ...(sk?.version ? { version: sk.version } : {}),
    ...(sk?.installed ? { installed: true } : {}),
    ...(sk?.defaultOn ? { defaultOn: true } : {}),
    ...(sk?.sharedForWorkers === true ? { sharedForWorkers: true } : {}),
    ...(sk?.installedVersion ? { installedVersion: sk.installedVersion } : {}),
    ...(sk?.source?.url ? { source: sk.source } : {}),
    ...(sk?.publisher?.commit ? { publisher: sk.publisher } : {}),
  };
}

export function installedProviderLabels(providersPayload) {
  const list = Array.isArray(providersPayload?.capabilities)
    ? providersPayload.capabilities
    : (Array.isArray(providersPayload?.providers) ? providersPayload.providers : []);
  return list
    .filter((p) => p.detectedVersion)
    .map((p) => {
      const dv = p.detectedVersion;
      const ver = typeof dv === 'string' ? dv : `${dv.major}.${dv.minor}.${dv.patch}`;
      return `${p.displayName} v${ver}`;
    });
}

export function hopNodeForStage(stage) {
  const s = String(stage || '').toLowerCase();
  if (s.includes('composer') || s.includes('server') || s.includes('storage')) return 'server_storage';
  if (s.includes('queue') || s.includes('preflight') || s.includes('dag')) return 'queue_dag';
  if (s.includes('pty') || s.includes('runner') || s.includes('submit')) return 'runner_pty';
  if (s.includes('hook')) return 'hook_bridge';
  if (s.includes('mcp') || s.includes('tool')) return 'mcp_broker';
  if (s.includes('llm') || s.includes('quota') || s.includes('turn')) return 'llm_quota';
  return null;
}

export function buildAdvanceGraphLayout(nodes, width, height, view = { zoom: 1, panX: 0, panY: 0 }, pins = null) {
  const list = Array.isArray(nodes) ? nodes : [];
  const byId = new Map(list.map((n) => [n.id, n]));
  const zoom = Number.isFinite(view?.zoom) && view.zoom > 0 ? view.zoom : 1;
  const panX = Number.isFinite(view?.panX) ? view.panX : 0;
  const panY = Number.isFinite(view?.panY) ? view.panY : 0;
  const cols = 4;
  const rows = 2;
  const padL = width < 520 ? 52 : width < 720 ? 72 : 96;
  const padR = width < 520 ? 72 : width < 720 ? 84 : 96;
  const spanX = Math.min(Math.max(width - padL - padR, 260), 660) * zoom;
  const topPad = height < 360 ? 24 : 38;
  const bottomPad = height < 360 ? 68 : 60;
  const usableH = Math.max(96, height - topPad - bottomPad);
  const spanY = Math.min(usableH * (height < 360 ? 0.6 : 0.68), 250) * zoom;
  const baseCx = width < 640 ? padL + Math.max(width - padL - padR, 260) / 2 : width / 2;
  const cx = baseCx + panX;
  const cy = topPad + usableH * 0.4 + panY;
  const x0 = cx - spanX / 2;
  const y0 = cy - spanY / 2;
  const stepX = cols > 1 ? spanX / (cols - 1) : 0;
  const stepY = rows > 1 ? spanY / (rows - 1) : 0;
  const baseR = width < 560 || height < 380 ? 24 : 29;
  const radius = Math.max(20, Math.min(34, baseR * Math.sqrt(zoom)));

  const positioned = [];
  ADVANCE_PIPELINE_GRID.forEach((slot, idx) => {
    const node = byId.get(slot.id);
    if (!node) return;
    const pin = pins?.get?.(slot.id);
    const px = pin ? cx + pin.dx * zoom : x0 + slot.col * stepX;
    const py = pin ? cy + pin.dy * zoom : y0 + slot.row * stepY;
    positioned.push({
      id: slot.id,
      index: idx,
      short: slot.short,
      node,
      x: px,
      y: py,
      r: radius,
      colWidth: stepX,
    });
  });

  // Append any extra node returned by backend beyond the 8 core pipeline nodes.
  for (const node of list) {
    if (positioned.some((p) => p.id === node.id)) continue;
    const extraIdx = positioned.length;
    positioned.push({
      id: node.id,
      index: extraIdx,
      short: node.title || node.id,
      node,
      x: cx + ((extraIdx % 4) - 1.5) * 140 * zoom,
      y: cy + 160 * zoom,
      r: radius,
    });
  }

  return positioned;
}

export function hitTestAdvanceNode(positioned, x, y) {
  for (let i = positioned.length - 1; i >= 0; i--) {
    const n = positioned[i];
    const dx = x - n.x;
    const dy = y - n.y;
    if (dx * dx + dy * dy <= (n.r + 12) * (n.r + 12)) return n.id;
  }
  return null;
}

export function filterAdvanceItems(items, query, fieldsFn) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) =>
    fieldsFn(item).some((val) => String(val || '').toLowerCase().includes(q)),
  );
}

/**
 * Compute a structural fingerprint of a flow health snapshot while ignoring
 * volatile polling timestamps (`generatedAtMs`, `updatedAtMs`), so unchanged
 * background polls and WS heartbeats do not force DOM re-renders.
 */
export function snapshotFingerprint(snapshot) {
  if (!snapshot || typeof snapshot !== 'object') return 'null';
  const nodes = Array.isArray(snapshot.nodes)
    ? snapshot.nodes.map((n) => [n.id, n.level, n.reason, n.metrics ?? null])
    : [];
  const traces = Array.isArray(snapshot.traces)
    ? snapshot.traces.map((tr) => [
        tr.traceId,
        tr.updatedAtMs || tr.createdAtMs || 0,
        Array.isArray(tr.hops) ? tr.hops.map((h) => [h.stage, h.status, h.detail || '']) : [],
      ])
    : [];
  const policies = Array.isArray(snapshot.policyActions) ? snapshot.policyActions.length : 0;
  return JSON.stringify([snapshot.overall || 'green', !!snapshot.godHealthy, nodes, traces, policies]);
}

function resolveCssTokens() {
  const cs = typeof getComputedStyle === 'function'
    ? getComputedStyle(document.documentElement)
    : null;
  const read = (name, fallback) => {
    const v = cs ? cs.getPropertyValue(name).trim() : '';
    return v || fallback;
  };
  return {
    font: read('--cth-font-ui', 'Inter, -apple-system, sans-serif'),
    mono: read('--cth-font-mono', 'ui-monospace, monospace'),
    ink900: read('--cth-ink-900', '#1A1916'),
    ink700: read('--cth-ink-700', '#4A453C'),
    ink500: read('--cth-ink-500', '#7D7568'),
    ink300: read('--cth-ink-300', '#D6CFC2'),
    cream100: read('--cth-cream-100', '#FAF7F2'),
    cream200: read('--cth-cream-200', '#EFEAE0'),
    accent: read('--cth-accent', '#6E1423'),
    read,
  };
}

function drawEdgeArrow(ctx, ax, ay, bx, by, r, color, width, dashed) {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;
  const ux = dx / len;
  const uy = dy / len;
  const sx = ax + ux * (r + 4);
  const sy = ay + uy * (r + 4);
  const ex = bx - ux * (r + 8);
  const ey = by - uy * (r + 8);

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.setLineDash(dashed ? [4, 4] : []);
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  ctx.setLineDash([]);
  const ah = 6;
  const angle = Math.atan2(ey - sy, ex - sx);
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(ex - ah * Math.cos(angle - Math.PI / 6), ey - ah * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(ex - ah * Math.cos(angle + Math.PI / 6), ey - ah * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function paintNodeIcon(ctx, id, x, y, ink) {
  ctx.save();
  ctx.translate(x - 10, y - 10);
  ctx.scale(20 / 24, 20 / 24);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.75;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const paths = {
    server_storage: 'M4 6h16v4H4zM4 14h16v4H4zM8 8h.01M8 16h.01',
    provider_cli: 'M4 17l6-5-6-5M12 19h8',
    queue_dag: 'M5 6h6v5H5zM13 13h6v5h-6zM11 8.5h4.5V13',
    runner_pty: 'M4 5h16v14H4zM8 10l3 2.5L8 15M13 15h4',
    hook_bridge: 'M9 12a3 3 0 016 0v3a3 3 0 01-6 0M12 5v4',
    mcp_broker: 'M12 3v6M8 9h8v4a4 4 0 01-8 0zM12 17v4',
    llm_quota: 'M12 4a8 8 0 100 16 8 8 0 000-16zM12 8v4l3 2',
    log_hygiene: 'M6 4h9l4 4v12H6zM9 12h6M9 16h4',
  };
  ctx.stroke(new Path2D(paths[id] || paths.server_storage));
  ctx.restore();
}

function fitCanvasText(ctx, text, maxWidth) {
  const s = String(text || '');
  if (!s || maxWidth <= 0 || typeof ctx.measureText !== 'function') return s;
  if (ctx.measureText(s).width <= maxWidth) return s;
  let lo = 0;
  let hi = s.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(`${s.slice(0, mid)}…`).width <= maxWidth) lo = mid;
    else hi = mid - 1;
  }
  return lo > 0 ? `${s.slice(0, lo).trimEnd()}…` : '…';
}

export function drawAdvanceGraph(ctx, width, height, positioned, { selectedNodeId, hoverNodeId, traceNodeIds, query }) {
  const tk = resolveCssTokens();
  const byId = new Map(positioned.map((p) => [p.id, p]));
  const activeId = selectedNodeId || hoverNodeId;
  const q = String(query || '').trim().toLowerCase();
  const tracedSet = traceNodeIds instanceof Set ? traceNodeIds : new Set();

  // Draw pipeline edges first (matching Memory's clean edge styling)
  for (const [srcId, dstId] of ADVANCE_EDGES) {
    const a = byId.get(srcId);
    const b = byId.get(dstId);
    if (!a || !b) continue;
    const touches = activeId && (a.id === activeId || b.id === activeId);
    const inTrace = tracedSet.has(a.id) && tracedSet.has(b.id);
    const stroke = touches || inTrace ? tk.accent : tk.ink500;
    ctx.globalAlpha = touches || inTrace ? 0.9 : 0.35;
    drawEdgeArrow(ctx, a.x, a.y, b.x, b.y, a.r, stroke, touches || inTrace ? 1.8 : 1.15, !inTrace && !touches);
  }
  ctx.globalAlpha = 1;

  // Draw subsystem nodes matching GraphStage circular chip aesthetics
  for (const item of positioned) {
    const { node, x, y, r } = item;
    const tok = LEVEL_TOKENS[node.level] || LEVEL_TOKENS.green;
    const fill = tk.read(tok.fill, tk.cream200);
    const stroke = tk.read(tok.stroke, tk.ink300);
    const dotColor = tk.read(tok.dot, tk.ink700);
    const isSelected = selectedNodeId === item.id;
    const isHovered = hoverNodeId === item.id;
    const matchesQuery = !q || [item.id, item.short, node.label, node.title, node.reason].some((v) => String(v || '').toLowerCase().includes(q));
    const onTrace = tracedSet.has(item.id);

    ctx.globalAlpha = matchesQuery ? 1 : 0.25;

    if (isSelected || onTrace) {
      ctx.save();
      ctx.globalAlpha = isSelected ? 0.24 : 0.16;
      ctx.strokeStyle = tk.accent;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(x, y, r + 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineWidth = isSelected ? 2.5 : isHovered ? 2 : 1.3;
    ctx.strokeStyle = isSelected || isHovered ? tk.accent : stroke;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    paintNodeIcon(ctx, item.id, x, y, tk.ink900);

    // Status corner dot (traffic-light indicator)
    const dx = x + r * 0.68;
    const dy = y - r * 0.68;
    ctx.fillStyle = tk.cream100;
    ctx.beginPath();
    ctx.arc(dx, dy, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    ctx.arc(dx, dy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Clean label + reason sub-caption bounded to column slot width
    const maxLabelWidth = Math.max(76, (item.colWidth || Math.max(width - 140, 260) / 3) - 10);
    ctx.fillStyle = tk.ink900;
    ctx.font = `600 12px ${tk.font}`;
    ctx.textAlign = 'center';
    ctx.fillText(fitCanvasText(ctx, item.short, maxLabelWidth), x, y + r + 16);

    const summary = String(node.reason || node.level || '').trim();
    if (summary) {
      ctx.fillStyle = node.level === 'green' ? tk.ink500 : tk.ink700;
      ctx.font = `11.5px ${tk.font}`;
      ctx.fillText(fitCanvasText(ctx, summary, maxLabelWidth), x, y + r + 32);
    }
  }
  ctx.globalAlpha = 1;
}
