/**
 * Terminal UI policy helpers: wrapped logical-line reconstruction, mouse link gating,
 * recovery state, automation blocking, rail stripping, and Shift+Enter key sequences.
 */

const LINK_ROW = /^[A-Za-z0-9%&=._~:/?#@!$'()*+,;-]+$/;

export const INTERACTIVE_COMMANDS = new Set([
  '/model',
  '/reasoning',
  '/permissions',
  '/permission',
  '/provider',
  '/settings',
  '/config',
  '/experimental',
  '/experiments',
  '/hooks',
  '/mcp',
  '/apps',
  '/plugins',
  '/resume',
  '/sessions',
]);

export const STALE_PICKER_MS = 1_800_000;
export const NEWLINE_SEQUENCE = '\x1b\r';

const RAIL_CHARS = '▌▍▎▏▐▕';
const LEADING_RAIL = new RegExp(`^([ \\t]*)(?:[${RAIL_CHARS}](?: |(?=\\r?$)))+`);
const ANY_RAIL = new RegExp(`[${RAIL_CHARS}]`);

export function terminalLogicalLine(buffer, row, cols, manualPaths = false) {
  const maxRows = 32;
  const info = new Map();
  const describe = (y) => {
    let hit = info.get(y);
    if (hit) return hit;
    const line = buffer.getLine(y);
    let text = '';
    let first = cols;
    let last = -1;
    for (let x = 0; line && x < Math.min(cols, line.length); x++) {
      const cell = line.getCell(x);
      if (!cell || cell.getWidth() === 0) continue;
      const chars = cell.getChars() || ' ';
      text += chars;
      if (/\S/.test(chars)) {
        first = Math.min(first, x);
        last = x + Math.max(1, cell.getWidth()) - 1;
      }
    }
    hit = { text: text.trim(), first, last };
    info.set(y, hit);
    return hit;
  };
  const manualBefore = (y) => {
    if (!manualPaths || y <= 0 || !buffer.getLine(y) || buffer.getLine(y)?.isWrapped) return false;
    const a = describe(y - 1);
    const b = describe(y);
    return (
      a.first === b.first &&
      a.first <= 8 &&
      a.last >= cols - 17 &&
      /^(?:\/|~\/|[A-Za-z]:[\\/])/.test(a.text) &&
      /[\\/]$/.test(a.text) &&
      /^[\p{L}\p{N}_@.[\]+-][^\s<>"'`|]*$/u.test(b.text) &&
      /(?:\.[\p{L}][\p{L}\p{N}_-]*(?::\d+(?::\d+)?)?|[\\/])$/u.test(b.text)
    );
  };
  const urlBefore = (y, depth = 0) => {
    if (y <= 0 || depth > maxRows || !buffer.getLine(y) || buffer.getLine(y)?.isWrapped) {
      return false;
    }
    const a = describe(y - 1);
    const b = describe(y);
    if (a.first !== b.first || !LINK_ROW.test(b.text) || /^https?:\/\//i.test(b.text)) {
      return false;
    }
    const startsUrl = /https?:\/\/\S+$/i.test(a.text);
    if (a.last >= cols - 3) {
      return startsUrl || (LINK_ROW.test(a.text) && urlBefore(y - 1, depth + 1));
    }
    return a.last >= cols - 12 && startsUrl && a.text.includes('?') && /[%=&]/.test(b.text);
  };
  const rowBefore = (y) => manualBefore(y) || urlBefore(y);
  const joinsBefore = (y) => Boolean(buffer.getLine(y)?.isWrapped) || rowBefore(y);

  let first = row;
  let last = row;
  while (first > 0 && row - first < maxRows && joinsBefore(first)) first--;
  while (last + 1 < buffer.length && last - first < maxRows && joinsBefore(last + 1)) last++;

  const empty = { text: '', manual: false, range: () => null };
  if (joinsBefore(first) || joinsBefore(last + 1)) return empty;

  const starts = [];
  const ends = [];
  let text = '';
  let manual = false;
  for (let y = first; y <= last; y++) {
    const line = buffer.getLine(y);
    if (!line) continue;
    const continuingManual = y > first && rowBefore(y);
    const followedManual = y < last && rowBefore(y + 1);
    manual ||= (y > first && manualBefore(y)) || (y < last && manualBefore(y + 1));
    const from = continuingManual ? describe(y).first : 0;
    const to = followedManual ? describe(y).last + 1 : Math.min(cols, line.length);
    for (let x = from; x < to; x++) {
      const cell = line.getCell(x);
      if (!cell || cell.getWidth() === 0) continue;
      const chars = cell.getChars();
      if (!chars && x === cols - 1 && y < last && buffer.getLine(y + 1)?.getCell(0)?.getWidth() === 2) {
        continue;
      }
      const value = chars || ' ';
      for (let i = 0; i < value.length; i++) {
        starts.push({ x: x + 1, y: y + 1 });
        ends.push({ x: Math.min(cols, x + Math.max(1, cell.getWidth())), y: y + 1 });
      }
      text += value;
    }
  }
  text = text.trimEnd();
  return {
    text,
    manual,
    range(start, end) {
      return start >= 0 && end > start && end <= text.length
        ? { start: starts[start], end: ends[end - 1] }
        : null;
    },
  };
}

export async function confirmedTerminalLine(buffer, row, cols, exists) {
  const candidate = terminalLogicalLine(buffer, row, cols, true);
  if (!candidate.manual) return candidate;
  try {
    if (await exists(candidate.text.trim())) return candidate;
  } catch {}
  return terminalLogicalLine(buffer, row, cols);
}

export function rangesOverlap(a, b) {
  const before = (x, y) => x.y < y.y || (x.y === y.y && x.x < y.x);
  return !before(a.end, b.start) && !before(b.end, a.start);
}

export function createTerminalMouseLinkGate(defer = (run) => setTimeout(run, 0)) {
  let modified = false;
  let generation = 0;
  return {
    observe(event) {
      modified = Boolean(event?.metaKey || event?.ctrlKey);
      const current = ++generation;
      defer(() => {
        if (generation === current) modified = false;
      });
    },
    forward(data) {
      return !modified || !/^(?:\x1b\[<\d+;\d+;\d+[mM]|\x1b\[\d+;\d+;\d+M|\x1b\[M[\s\S]{3})$/.test(data);
    },
  };
}

export function createTerminalRecoveryState() {
  return { initialRedrawRequested: false, webglRecoveryPending: false };
}

export function terminalInstanceKey(ptyId, generation = 0) {
  return `${ptyId}:${generation}`;
}

export function normalizePtyChunk(value) {
  if (typeof value === 'string') return value;
  if (value && typeof value === 'object' && 'data' in value && typeof value.data === 'string') {
    return value.data;
  }
  return '';
}

export function requestInitialPtyRedraw(state, requestRedraw) {
  if (state.initialRedrawRequested) return false;
  state.initialRedrawRequested = true;
  try {
    const result = requestRedraw();
    if (result && typeof result.then === 'function') {
      void result
        .then((answer) => {
          if (answer && typeof answer === 'object' && 'ok' in answer && answer.ok === false) {
            state.initialRedrawRequested = false;
          }
        })
        .catch(() => {
          state.initialRedrawRequested = false;
        });
    }
  } catch {
    state.initialRedrawRequested = false;
  }
  return true;
}

export function scheduleWebglRecovery(state, requestFrame, recover) {
  if (state.webglRecoveryPending) return false;
  state.webglRecoveryPending = true;
  requestFrame(() =>
    requestFrame(() => {
      state.webglRecoveryPending = false;
      recover();
    }),
  );
  return true;
}

export function opensInteractiveTerminalUi(input) {
  const trimmed = String(input ?? '').trim().toLowerCase();
  if (/\s/.test(trimmed)) return false;
  return INTERACTIVE_COMMANDS.has(trimmed);
}

export function shouldFollowTerminalOutput(viewportY, baseY) {
  return baseY - viewportY <= 1;
}

export function settleDraft(entry, lineHasText) {
  if (entry.inputDirty && lineHasText === false) {
    entry.lineBuf = '';
    entry.inputDirty = false;
  }
  return entry.inputDirty;
}

export function isStaleTerminalPicker(state, now = Date.now()) {
  return (
    Boolean(state.pickerOpen) &&
    state.pickerOpenedAt !== undefined &&
    now - state.pickerOpenedAt >= STALE_PICKER_MS
  );
}

export function terminalAutomationBlock(state, now = Date.now()) {
  if (state.exited) return 'exited';
  if (state.pickerOpen && !isStaleTerminalPicker(state, now)) return 'picker';
  if (state.inputDirty) return 'draft';
  if (now < state.settleUntil) return 'settling';
  return null;
}

export function canAutomateTerminal(state, now = Date.now()) {
  return terminalAutomationBlock(state, now) === null;
}

export function stripLeadingRail(line) {
  return line.replace(LEADING_RAIL, '$1');
}

export function sanitizeTerminalSelection(text) {
  if (!text || !ANY_RAIL.test(text)) return text;
  return text.split('\n').map(stripLeadingRail).join('\n');
}

export function createHistoryWheelAccumulator() {
  let partial = 0;
  return (deltaY, deltaMode, rowHeight, rows) => {
    const delta = deltaY * (deltaMode === 1 ? 1 : deltaMode === 2 ? rows : 1 / rowHeight);
    partial = (Math.sign(delta) === Math.sign(partial) ? partial : 0) + delta;
    const lines = Math.trunc(partial);
    partial -= lines;
    return lines || 0;
  };
}

export function terminalKeySequence(ev) {
  if (ev.type !== 'keydown') return null;
  if (ev.key !== 'Enter') return null;
  if (!ev.shiftKey) return null;
  if (ev.ctrlKey || ev.metaKey || ev.altKey) return null;
  return NEWLINE_SEQUENCE;
}

export const TERMINAL_COPY_WINDOW_MS = 5e3;
export const PTY_RESIZE_SETTLE_MS = 150;
const MAX_OSC52_BASE64 = 4 * 1024 * 1024;

export function terminalPathOffice(ptyId, windowOffice) {
  const own = /^cloud:([^/\s]+)\/[^/\s]+$/.exec(ptyId)?.[1] ?? null;
  if (windowOffice) return own === null || own === windowOffice ? windowOffice : undefined;
  return own;
}

export function osc52Text(body) {
  const split = body.indexOf(';');
  if (split < 0 || !/^[a-z0-9]*$/.test(body.slice(0, split))) return null;
  const data = body.slice(split + 1);
  if (!data || data.length > MAX_OSC52_BASE64 || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return null;
  try {
    const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes) || null;
  } catch {
    return null;
  }
}

export function parseHexColor(hex) {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex ?? '').trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function oscColorBody(rgb) {
  const wide = (v) => v.toString(16).padStart(2, '0').repeat(2);
  return `rgb:${wide(rgb[0])}/${wide(rgb[1])}/${wide(rgb[2])}`;
}

export function isDarkBackground(hex) {
  const rgb = parseHexColor(hex);
  if (!rgb) return true;
  const [r, g, b] = rgb;
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

export function createPtyResizeCoalescer(
  send,
  host = { set: (fn, t) => setTimeout(fn, t), clear: (h) => clearTimeout(h) },
  settleMs = PTY_RESIZE_SETTLE_MS,
) {
  let handle = null;
  let origin = null;
  let latest = null;
  const flush = () => {
    if (handle !== null) {
      host.clear(handle);
      handle = null;
    }
    const from = origin;
    const to = latest;
    origin = null;
    latest = null;
    if (!from || !to) return;
    if (from.cols === to.cols && from.rows === to.rows) return;
    send({ cols: to.cols, rows: to.rows });
  };
  return {
    request(from, to) {
      if (origin === null) origin = { cols: from.cols, rows: from.rows };
      latest = { cols: to.cols, rows: to.rows };
      if (handle !== null) host.clear(handle);
      handle = host.set(flush, settleMs);
    },
    flush,
    cancel() {
      if (handle !== null) {
        host.clear(handle);
        handle = null;
      }
      origin = null;
      latest = null;
    },
    get pending() {
      return handle !== null;
    },
  };
}

export function cliMissingAction(state) {
  if (state.rung === 'manual') return 'check';
  return state.failed ? 'retry' : 'install';
}

export function isTerminalReport(data) {
  return /^(?:\x1b\[(?:[?>=]?[0-9;:]*[cn]|[0-9]+;[0-9]+R|\?[0-9;]*u|[IO]|<\d+;\d+;\d+[mM]|\d+;\d+;\d+M|M[\s\S]{3})|\x1b\](?:4|10|11);[^\x07]*(?:\x07|\x1b\\))$/.test(
    data,
  );
}

