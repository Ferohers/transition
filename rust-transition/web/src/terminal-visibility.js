// The factory stays in the preloaded UI bundle. Without a factory, callers
// can inspect the loaded runtime without starting xterm on Home.
let runtime;
export function getTerminalRuntime(initialize) {
  if (!runtime && initialize) runtime = initialize();
  return runtime;
}

// Observe xterm locally. The provider owns its alternate-screen scrollback.
// Never synthesize terminal input to move either viewport.
export function viewportState(buffer, rows) {
  if (buffer.type === 'alternate') {
    for (let i = rows - 1; i >= Math.max(0, rows - 14); i--) {
      if (/Jump to latest\s*↓/.test(buffer.getLine(i)?.translateToString(true) || '')) return 'provider';
    }
    return 'live';
  }
  return buffer.viewportY < buffer.baseY ? 'history' : 'live';
}

export function watchViewport(entry, changed) {
  const term = entry.term;
  let frame = 0;
  let last = '';
  let pending = false;
  function render() {
    frame = 0;
    const view = viewportState(term.buffer.active, term.rows);
    if (view === 'live') entry.unreadOutput = false;
    else if (pending && view === 'history') entry.unreadOutput = true;
    pending = false;
    const state = view === 'history' && entry.unreadOutput ? 'unread' : view;
    if (last !== state) changed(state);
    last = state;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  // Native wheel/scrollbar changes suppress xterm's public scroll event.
  const viewport = entry.host?.querySelector('.xterm-viewport');
  viewport?.addEventListener('scroll', schedule, {passive:true});
  const scroll = term.onScroll(schedule);
  const write = term.onWriteParsed(() => { pending = true; schedule(); });
  render();
  return () => {
    viewport?.removeEventListener('scroll', schedule);
    scroll.dispose();
    write.dispose();
    cancelAnimationFrame(frame);
  };
}

export function fitPreservingHistory(entry) {
  const term = entry.term;
  const before = term.buffer.active;
  const follow = before.viewportY === before.baseY;
  entry.fit.fit();
  if (before.type === 'normal' && follow && term.buffer.active.type === 'normal' &&
      term.buffer.active.viewportY < term.buffer.active.baseY) term.scrollToBottom();
  term.refresh(0, Math.max(0, term.rows - 1));
}

export function turnDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '';
  const s = Math.floor(ms / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

// Only the displayed clock updates locally. Lifecycle and start times come
// from the same PTY sample as the Office badges.
export function createSessionBar({ React, useTranslation, useStore, phaseLabel, StatusDot, TextSize }) {
  const h = React.createElement;
  return function SessionBar({ ptyId, view, jump, extras }) {
    const agent = useStore(s => s.agents.find(a => a.ptyId === ptyId));
    const { t, i18n } = useTranslation();
    const tr = i18n.language?.startsWith('tr');
    const start = agent?.status === 'working' ? agent.turnStartedAt : null;
    const [now, tick] = React.useState(Date.now);
    const previous = React.useRef(null);
    const [finished, setFinished] = React.useState(false);
    React.useEffect(() => {
      if (!start) return;
      tick(Date.now());
      const timer = setInterval(() => tick(Date.now()), 1000);
      return () => clearInterval(timer);
    }, [start]);
    React.useEffect(() => {
      if (view === 'live' || agent?.status === 'working') setFinished(false);
      else if (previous.current === 'working' && agent?.status === 'idle') setFinished(true);
      previous.current = agent?.status;
    }, [agent?.status, view]);
    const duration = start ? turnDuration(Math.max(0, now - start)) : '';
    const label = phaseLabel(agent?.status, agent?.action, t) || t('pro.god.session');
    const message = finished ? (tr ? 'Yanıt hazır' : 'Reply ready') :
      view === 'unread' ? (tr ? 'Yeni çıktı' : 'New output') : '';
    const action = view === 'provider' ? message :
      [message, tr ? 'En alta git ↓' : 'Jump to latest ↓'].filter(Boolean).join(' · ');
    return h('div', { 'data-session-bar': '', style: { display:'flex', alignItems:'center', gap:8, padding:'5px 12px',
      fontSize:11.5, color:'var(--cth-ink-500)', flexShrink:0, whiteSpace:'nowrap', minWidth:0 } },
      agent && h(StatusDot, { status: agent.status }),
      h('span', { style: { overflow:'hidden', textOverflow:'ellipsis' } }, label),
      duration && h('span', { style: { fontVariantNumeric:'tabular-nums' } }, duration),
      view === 'live' && extras,
      view !== 'live' && action && h(view === 'provider' ? 'span' : 'button', {
        ...(view === 'provider' ? {role:'status'} : {type:'button', onClick:jump}),
        'data-terminal-history':view, title:action, style:{ font:'inherit', color:'var(--cth-ink-900)',
          background:'var(--cth-cream-200)', borderRadius:7, padding:'3px 7px', overflow:'hidden',
          textOverflow:'ellipsis', border:'1px solid var(--cth-ink-300)', cursor:view === 'provider' ? 'default' : 'pointer' }
      }, action),
      h('span',{style:{flex:1}}), h(TextSize));
  };
}

// Both reconnect reconciliation and lifecycle events can report the same PTY.
// Stop reading before marking sleep. A new process may reuse the old PTY ID.
export function sleepResidentTerminal(entry, store, id) {
  entry?.stopStream?.();
  store.updateAgent(id, { sleeping: true, stopped: false, waking: false, status: 'sleeping', action: 'Sleeping' });
}

export function restartTerminalStream(entry, hidden) {
  if (!entry) return;
  entry.stopStream?.();
  entry.streamCursor = {};
  if (entry.host.isConnected && !hidden) entry.startStream();
}
