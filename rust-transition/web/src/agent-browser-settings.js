import { watchBrowserStream } from './browser-stream.js';

export function browserControlLabel(data, live) {
  if (live) return 'Live session';
  if (!data?.operatorRunning) return 'Browser closed';
  if (data.control === 'agent') return 'Agent in control';
  if (data.control === 'busy') return 'Browser busy';
  return 'Operator in control';
}

export function restoreSummary(data) {
  if (data?.operatorRunning || !data?.stats) return '';
  const {cookies, eligibleCookies} = data.stats;
  if (eligibleCookies === null) return 'Office could not verify the saved cookie format. Review saved site data.';
  if (data.nativeProfile) return '';
  if (!Number.isInteger(eligibleCookies) || eligibleCookies >= cookies) return '';
  return `${eligibleCookies} of ${cookies} saved cookies are eligible for restore. Office skips expired and superseded entries.`;
}

export const EXPIRE_OPTIONS = [
  { value: 30, label: '30 days' },
  { value: 90, label: '90 days' },
  { value: 365, label: '1 year (365 days)' },
  { value: 0, label: 'Never expire' },
];

export const CLEAR_ROWS = [
  {
    scope: 'cookies',
    title: 'Cookies & logins',
    action: 'Clear cookies',
    detail: (s) => `${s.cookies} cookie${s.cookies === 1 ? '' : 's'} saved`,
    empty: (s) => s.cookies === 0 && !s.nativeProfile,
  },
  {
    scope: 'storage',
    title: 'Site storage (localStorage and IndexedDB)',
    action: 'Clear site data',
    detail: (s) => `${s.origins} site origin${s.origins === 1 ? '' : 's'}`,
    empty: (s) => s.origins === 0 && !s.nativeProfile,
  },
  {
    scope: 'history',
    title: 'History, crash logs & cache',
    action: 'Clear history & cache',
    detail: (s) => formatBytes(s.cacheBytes),
    empty: (s) => s.cacheBytes === 0 && !s.nativeProfile,
  },
  {
    scope: 'downloads',
    title: 'Downloads',
    action: 'Clear downloads',
    detail: (s) => `${s.downloadFiles} file${s.downloadFiles === 1 ? '' : 's'} · ${formatBytes(s.downloadBytes)}`,
    empty: (s) => s.downloadFiles === 0 && s.downloadBytes === 0,
  },
  {
    scope: 'agent_sessions',
    title: 'Old isolated agent sessions',
    action: 'Clean old sessions',
    detail: (s) => `${s.agentSessionFolders} folder${s.agentSessionFolders === 1 ? '' : 's'} · ${formatBytes(s.agentSessionBytes)}`,
    empty: (s) => s.agentSessionFolders === 0,
  },
];

export function formatBytes(bytes) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function normalizeBrowserUrl(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return null;
  return `https://${trimmed}`;
}

export function computeStreamModifiers(e) {
  return (e?.altKey ? 1 : 0) | (e?.ctrlKey ? 2 : 0) | (e?.metaKey ? 4 : 0) | (e?.shiftKey ? 8 : 0);
}

export function liveViewportSize(width, height) {
  if (!(width > 0 && height > 0)) return null;
  const scale = Math.min(2560 / Math.max(width, height), Math.max(1, 128 / Math.min(width, height)));
  return {width: Math.max(128, Math.round(width * scale)), height: Math.max(128, Math.round(height * scale))};
}

export function scaleStreamPoint(clientX, clientY, rect, meta) {
  if (!rect || rect.width <= 0 || rect.height <= 0) return { x: 0, y: 0 };
  const dw = Number(meta?.deviceWidth) > 0 ? Number(meta.deviceWidth) : 1920;
  const dh = Number(meta?.deviceHeight) > 0 ? Number(meta.deviceHeight) : 1080;
  // The frame uses object-fit: contain while the remote viewport catches up.
  const scale = Math.min(rect.width / dw, rect.height / dh);
  const left = rect.left + (rect.width - dw * scale) / 2;
  const top = rect.top + (rect.height - dh * scale) / 2;
  const rx = Math.max(0, Math.min(1, (clientX - left) / (dw * scale)));
  const ry = Math.max(0, Math.min(1, (clientY - top) / (dh * scale)));
  return { x: Math.round(rx * dw), y: Math.round(ry * dh) };
}

export function encodeStreamKeyEvent(e, kind = 'down') {
  const modifiers = computeStreamModifiers(e);
  const key = typeof e?.key === 'string' ? e.key : '';
  const code = typeof e?.code === 'string' ? e.code : '';
  const vk = Number.isFinite(e?.keyCode) && e.keyCode > 0 ? e.keyCode : 0;
  if (kind === 'up') {
    return { type: 'input_keyboard', eventType: 'keyUp', key, code, windowsVirtualKeyCode: vk, modifiers };
  }
  const printable = key.length === 1 && !e?.ctrlKey && !e?.metaKey && !e?.altKey;
  if (printable) {
    return { type: 'input_keyboard', eventType: 'keyDown', key, code, text: key, windowsVirtualKeyCode: vk, modifiers };
  }
  if (key === 'Enter') {
    return { type: 'input_keyboard', eventType: 'keyDown', key, code, text: '\r', windowsVirtualKeyCode: vk || 13, modifiers };
  }
  return { type: 'input_keyboard', eventType: 'rawKeyDown', key, code, windowsVirtualKeyCode: vk, modifiers };
}

export function createAckPacer(sendAck, isHidden) {
  let pendingSeq = null;
  return {
    onFrame(seq) {
      if (typeof seq !== 'number') return;
      if (isHidden()) {
        pendingSeq = seq;
      } else {
        pendingSeq = null;
        sendAck(seq);
      }
    },
    onVisibilityChange() {
      if (!isHidden() && pendingSeq !== null) {
        const seq = pendingSeq;
        pendingSeq = null;
        sendAck(seq);
      }
    },
    hasPending() {
      return pendingSeq !== null;
    },
  };
}

const MOUSE_BUTTON_MAP = ['left', 'middle', 'right'];

const fieldLabel = {
  display: 'block',
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: 'var(--cth-ink-500)',
  marginBottom: 4,
};

const inputBase = {
  width: '100%',
  boxSizing: 'border-box',
  height: 30,
  padding: '0 10px',
  borderRadius: 0,
  border: 'none',
  boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
  background: 'var(--cth-paper-100)',
  color: 'var(--cth-ink-900)',
  fontSize: 12.5,
  fontFamily: 'var(--cth-font-ui)',
  outline: 'none',
};

const inlineBtnStyle = { height: 30 };

const rowDivider = {
  height: 1,
  background: 'var(--cth-ink-100)',
};

export function createAgentBrowserSection(React, { Btn, Switch, Chip, proToast }) {
  const { createElement: h, useCallback, useEffect, useRef, useState } = React;

  return function AgentBrowserSection({ config, heading, panel }) {
    const [data, setData] = useState(null);
    const [busy, setBusy] = useState('');
    const [error, setError] = useState('');
    const [urlInput, setUrlInput] = useState('');
    const [domainFilter, setDomainFilter] = useState('');
    const [confirmAll, setConfirmAll] = useState(false);

    // Live interactive browser stream state (works on headless Linux Docker + macOS)
    const [liveOpen, setLiveOpen] = useState(false);
    const [liveState, setLiveState] = useState('disconnected');
    const [liveError, setLiveError] = useState('');
    const hasFrame = liveState === 'live';
    const [liveUrl, setLiveUrl] = useState('');
    const [liveUrlFocused, setLiveUrlFocused] = useState(false);
    const [viewportFocused, setViewportFocused] = useState(false);
    const [expanded, setExpanded] = useState(false);
    const panelRef = useRef(null);
    const resized = useRef(false);
    const wsRef = useRef(null);
    const imgRef = useRef(null);
    const viewportRef = useRef(null);
    const frameMetaRef = useRef({ deviceWidth: 1280, deviceHeight: 720 });
    const [viewAttempt, setViewAttempt] = useState(0);
    const lastMoveAtRef = useRef(0);
    const liveUrlFocusedRef = useRef(false);
    liveUrlFocusedRef.current = liveUrlFocused;

    // Optional cookie / session import state
    const [importOpen, setImportOpen] = useState(false);
    const [importPayload, setImportPayload] = useState('');
    const [importDomain, setImportDomain] = useState('');

    const refresh = useCallback(async () => {
      try {
        const res = await window.cth.browserManageStatus();
        if (res?.ok) {
          setData(res);
          setError('');
        } else {
          setError(res?.error || 'Could not inspect the managed browser.');
        }
      } catch (err) {
        setError(err?.message || 'Could not inspect the managed browser.');
      }
    }, []);

    useEffect(() => {
      void refresh();
    }, [refresh]);

    const sendStreamMsg = useCallback((payload) => {
      const ws = wsRef.current;
      if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(payload));
      }
    }, []);

    function exitView() {
      const panel = panelRef.current;
      if (panel && document.fullscreenElement === panel) void document.exitFullscreen().catch(() => {});
      setExpanded(false);
    }

    function expandView() {
      const panel = panelRef.current;
      if (!panel || (!liveOpen && normalizeBrowserUrl(urlInput) === null)) {
        setError('Enter a valid https:// or http:// website address.');
        return;
      }
      setExpanded(true);
      // Request synchronously during the click. Fixed positioning also works in embedded browsers.
      if (panel.requestFullscreen) void panel.requestFullscreen().catch(() => {});
      if (!liveOpen || liveState === 'disconnected') void showBrowser();
    }

    useEffect(() => {
      if (!expanded) return;
      const panel = panelRef.current;
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const changed = () => { if (document.fullscreenElement !== panel) setExpanded(false); };
      const escape = (e) => {
        if (e.key !== 'Escape') return;
        e.stopPropagation();
        e.preventDefault();
        exitView();
      };
      document.addEventListener('fullscreenchange', changed);
      document.addEventListener('keydown', escape, true);
      viewportRef.current?.focus();
      return () => {
        document.body.style.overflow = previous;
        document.removeEventListener('fullscreenchange', changed);
        document.removeEventListener('keydown', escape, true);
      };
    }, [expanded]);

    useEffect(() => {
      const node = viewportRef.current;
      if (!liveOpen || liveState !== 'live' || !node) return;
      let disposed = false;
      let timer;
      let last = '';
      const fit = async () => {
        const size = expanded ? liveViewportSize(node.clientWidth, node.clientHeight) : {width: 1280, height: 720};
        if (!size || (!expanded && !resized.current)) return;
        const key = size.width + 'x' + size.height;
        if (last === key) return;
        last = key;
        resized.current = expanded;
        const result = await window.cth.browserManageResize(size.width, size.height).catch(() => null);
        if (!disposed && !result?.ok) setLiveError('Unable to resize Firefox. Showing the fitted browser view.');
      };
      const observer = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = setTimeout(fit, 150);
      });
      if (expanded) observer.observe(node);
      void fit();
      return () => { disposed = true; observer.disconnect(); clearTimeout(timer); };
    }, [expanded, liveOpen, liveState]);

    useEffect(() => {
      if (!liveOpen) {
        setLiveState('disconnected');
        return;
      }
      let pacer;
      const visible = () => pacer?.onVisibilityChange();
      document.addEventListener('visibilitychange', visible);
      const stop = watchBrowserStream({
        connect: () => new WebSocket(window.cth.browserStreamWsUrl()),
        onState(state, socket) {
          wsRef.current = socket ?? null;
          setLiveState(state);
          if (state !== 'live') {
            pacer = null;
            imgRef.current?.removeAttribute('src');
          } else {
            setData(old => ({...old, operatorRunning:true, control:'operator'}));
            pacer = createAckPacer(seq => {
              if (wsRef.current === socket && socket.readyState === WebSocket.OPEN) {
                socket.send(JSON.stringify({ type: 'ack', seq }));
              }
            }, () => document.hidden);
          }
          if (state === 'closed') {
            setData(old => ({...old, operatorRunning:false}));
            exitView();
            setLiveOpen(false);
            setError('The browser session ended. Open the live browser to start again.');
          }
          setLiveError(state === 'disconnected' ? 'Could not reconnect. Check your Office connection and retry.' : '');
        },
        onMessage(msg) {
          if (msg.type === 'frame') {
            if (msg.metadata) frameMetaRef.current = msg.metadata;
            if (imgRef.current) imgRef.current.src = 'data:image/jpeg;base64,' + msg.data;
            pacer?.onFrame(msg.seq);
          } else if (msg.type === 'tabs' && Array.isArray(msg.tabs)) {
            const active = msg.tabs.find(t => t?.active) || msg.tabs[0];
            if (active?.url && !liveUrlFocusedRef.current) setLiveUrl(active.url);
          } else if (msg.type === 'status' && msg.viewportWidth && msg.viewportHeight) {
            frameMetaRef.current = {deviceWidth: msg.viewportWidth, deviceHeight: msg.viewportHeight};
          } else if (msg.type === 'error') {
            setLiveError(msg.error || 'Browser stream error.');
          }
        },
      });
      return () => {
        stop();
        wsRef.current = null;
        document.removeEventListener('visibilitychange', visible);
        imgRef.current?.removeAttribute('src');
      };
    }, [liveOpen, viewAttempt]);

    // Attach a non-passive wheel listener to the live viewport so scrolling Firefox does not scroll Settings
    useEffect(() => {
      const node = viewportRef.current;
      if (!liveOpen || !node) return undefined;
      const onWheel = (e) => {
        const img = imgRef.current;
        if (!img) return;
        e.preventDefault();
        const pt = scaleStreamPoint(e.clientX, e.clientY, img.getBoundingClientRect(), frameMetaRef.current);
        sendStreamMsg({
          type: 'input_mouse',
          eventType: 'mouseWheel',
          x: pt.x,
          y: pt.y,
          button: 'none',
          clickCount: 0,
          deltaX: Math.round(e.deltaX),
          deltaY: Math.round(e.deltaY),
          modifiers: computeStreamModifiers(e),
        });
      };
      node.addEventListener('wheel', onWheel, { passive: false });
      return () => node.removeEventListener('wheel', onWheel);
    }, [liveOpen, sendStreamMsg]);

    const persistentOn = data ? data.persistentSession !== false : config?.browserPersistentSession !== false;
    const expireDays = data?.stateExpireDays ?? config?.browserStateExpireDays ?? 365;
    const hasDesktopDisplay = data ? data.hasDesktopDisplay !== false : true;
    const status = data?.status ?? {};
    const stats = data?.stats ?? {
      cookies: 0,
      origins: 0,
      stateBytes: 0,
      cacheBytes: 0,
      downloadFiles: 0,
      downloadBytes: 0,
      agentSessionFolders: 0,
      agentSessionBytes: 0,
    };
    const domains = Array.isArray(data?.domains) ? data.domains : [];
    const filteredDomains = domainFilter.trim()
      ? domains.filter((d) => d.domain.toLowerCase().includes(domainFilter.trim().toLowerCase()))
      : domains;

    async function saveConfigPatch(patch, toastMsg) {
      setBusy('saving');
      setError('');
      try {
        await window.cth.updateConfig(patch);
        await refresh();
        if (toastMsg && proToast) proToast(toastMsg, { dedupeKey: 'agent-browser' });
      } catch (err) {
        setError(err?.message || 'Could not update browser settings.');
      } finally {
        setBusy('');
      }
    }

    async function handleInstall() {
      setBusy('install');
      setError('');
      try {
        const res = await window.cth.browserInstall();
        if (res?.state === 'failed') {
          setError(res.message || 'Browser driver install failed.');
        } else {
          await refresh();
          if (proToast) proToast('Managed browser ready.', { dedupeKey: 'agent-browser' });
        }
      } catch (err) {
        setError(err?.message || 'Browser driver install failed.');
      } finally {
        setBusy('');
      }
    }

    function showBrowser() {
      if ((liveOpen && liveState === 'disconnected') || (!liveOpen && data?.operatorRunning)) {
        setError('');
        setLiveOpen(true);
        setViewAttempt(attempt => attempt + 1);
      } else {
        void handleOpen('live');
      }
    }

    async function handleOpen(mode) {
      const normalized = normalizeBrowserUrl(urlInput);
      if (normalized === null) {
        setError('Enter a valid https:// or http:// website address.');
        return;
      }
      const useLive = mode === 'live' || !hasDesktopDisplay;
      setBusy(useLive ? 'open-live' : 'open');
      setError('');
      setLiveError('');
      try {
        // A navigation error should leave an attached view usable.
        const res = await window.cth.browserManageOpen(normalized || undefined, useLive ? 'live' : undefined);
        if (!res?.ok) {
          exitView();
          setError(res?.error || 'Could not open the managed browser.');
        } else {
          setData(res);
          if (useLive) {
            if (normalized) setLiveUrl(normalized);
            setLiveOpen(true);
            if (liveOpen && liveState === 'disconnected') setViewAttempt(attempt => attempt + 1);
          } else if (proToast) {
            proToast('Browser opened — sign in, then click Save & close.', { dedupeKey: 'agent-browser' });
          }
        }
      } catch (err) {
        exitView();
        setError(err?.message || 'Could not open the managed browser.');
      } finally {
        setBusy('');
      }
    }

    async function handleNavigate(action, rawUrl) {
      let targetUrl;
      if (action === 'open') {
        targetUrl = normalizeBrowserUrl(rawUrl);
        if (!targetUrl) {
          setLiveError('Enter a valid https:// or http:// website address.');
          return;
        }
      }
      setBusy(`nav:${action}`);
      setLiveError('');
      try {
        const res = await window.cth.browserManageNavigate(action, targetUrl);
        if (!res?.ok) {
          setLiveError(res?.error || 'Navigation failed.');
        } else if (targetUrl) {
          setLiveUrl(targetUrl);
        }
      } catch (err) {
        setLiveError(err?.message || 'Navigation failed.');
      } finally {
        setBusy('');
      }
    }

    async function handleClose() {
      setBusy('close');
      setError('');
      try {
        const res = await window.cth.browserManageClose();
        if (res?.ok) {
          exitView();
          resized.current = false;
          setLiveOpen(false);
          setError('');
          setData(res);
          if (proToast) proToast(res.message || 'Browser closed.', { dedupeKey: 'agent-browser' });
        } else {
          exitView();
          setError(res?.error || 'Could not close the managed browser.');
        }
      } catch (err) {
        setError(err?.message || 'Could not close the managed browser.');
      } finally {
        setBusy('');
      }
    }

    async function handleImportCookies() {
      if (!importPayload.trim()) {
        setError('Paste Cookie-Editor JSON, Playwright state JSON, or a Cookie: header first.');
        return;
      }
      setBusy('import');
      setError('');
      try {
        const res = await window.cth.browserManageImport(importPayload, importDomain.trim() || undefined);
        if (res?.ok) {
          setData(res);
          setImportPayload('');
          setImportDomain('');
          setImportOpen(false);
          if (res.message && proToast) proToast(res.message, { dedupeKey: 'agent-browser' });
        } else {
          setError(res?.error || 'Could not import cookies.');
        }
      } catch (err) {
        setError(err?.message || 'Could not import cookies.');
      } finally {
        setBusy('');
      }
    }

    async function handleClear(scope, domain) {
      setLiveOpen(false);
      setBusy(`clear:${scope}:${domain || ''}`);
      setError('');
      setConfirmAll(false);
      try {
        const res = await window.cth.browserManageClear(scope, domain);
        if (res?.ok) {
          setData(res);
          if (res.message && proToast) proToast(res.message, { dedupeKey: 'agent-browser' });
        } else {
          setError(res?.error || 'Could not clear browser data.');
        }
      } catch (err) {
        setError(err?.message || 'Could not clear browser data.');
      } finally {
        setBusy('');
      }
    }

    function dispatchMouse(e, eventType) {
      const img = imgRef.current;
      if (!img) return;
      if (eventType === 'mouseMoved') {
        const now = Date.now();
        if (now - lastMoveAtRef.current < 50) return;
        lastMoveAtRef.current = now;
      } else if (eventType === 'mousePressed') {
        viewportRef.current?.focus();
      }
      const pt = scaleStreamPoint(e.clientX, e.clientY, img.getBoundingClientRect(), frameMetaRef.current);
      const button = eventType === 'mouseMoved' ? 'none' : (MOUSE_BUTTON_MAP[e.button] || 'left');
      sendStreamMsg({
        type: 'input_mouse',
        eventType,
        x: pt.x,
        y: pt.y,
        button,
        buttons: e.buttons ?? 0,
        clickCount: eventType === 'mousePressed' ? 1 : 0,
        modifiers: computeStreamModifiers(e),
      });
    }

    function handleViewportKeyDown(e) {
      // Let native Cmd/Ctrl+V paste flow through onPaste so users can paste passwords/2FA codes cleanly
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'v') return;
      if (['Backspace', 'Tab', 'Enter', ' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageUp', 'PageDown', 'Home', 'End', 'Escape'].includes(e.key)) {
        e.preventDefault();
      }
      sendStreamMsg(encodeStreamKeyEvent(e, 'down'));
    }

    function handleViewportKeyUp(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'v') return;
      sendStreamMsg(encodeStreamKeyEvent(e, 'up'));
    }

    function handleViewportPaste(e) {
      const text = e.clipboardData?.getData('text');
      if (!text) return;
      e.preventDefault();
      const chars = Array.from(text).slice(0, 512);
      for (const ch of chars) {
        const isNl = ch === '\n' || ch === '\r';
        sendStreamMsg({
          type: 'input_keyboard',
          eventType: 'keyDown',
          key: isNl ? 'Enter' : ch,
          code: '',
          text: isNl ? '\r' : ch,
          windowsVirtualKeyCode: isNl ? 13 : ch.charCodeAt(0),
          modifiers: 0,
        });
        sendStreamMsg({
          type: 'input_keyboard',
          eventType: 'keyUp',
          key: isNl ? 'Enter' : ch,
          code: '',
          windowsVirtualKeyCode: isNl ? 13 : ch.charCodeAt(0),
          modifiers: 0,
        });
      }
    }

    const ready = status.state === 'installed';
    const firefoxLabel = status.firefoxSource === 'custom'
      ? 'Firefox · Custom'
      : status.firefoxAvailable
        ? 'Firefox · Ready'
        : 'Firefox · Missing';

    return h('div', { 'data-agent-browser-settings': true, style: { display: 'flex', flexDirection: 'column', gap: 16 } },
      // Panel 1: Browser runtime & sign-in launcher (+ embedded live remote browser view)
      h('div', { style: panel },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: '1 1 240px' } },
            h('span', { style: heading }, 'Agent Browser'),
            h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-500)' } },
              'Sign in directly in Firefox. Save & close lets Firefox finish writing its private profile and releases the browser. Each site decides whether to keep you signed in.',
            ),
          ),
          h('div', { style: { display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', flexShrink: 0 } },
            h(Chip, { tone: status.firefoxAvailable ? 'ok' : 'warn' }, firefoxLabel),
            h(Chip, { tone: status.driverInstalled ? 'ok' : 'warn' }, status.driverInstalled ? 'Driver ready' : 'Driver missing'),
            !hasDesktopDisplay && h(Chip, { tone: 'muted' }, 'Headless · Live stream'),
            data && h(Chip, { tone: data.operatorRunning ? 'accent' : 'muted' }, browserControlLabel(data, hasFrame)),
          ),
        ),
        data?.nativeProfile && h('div', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'Private Firefox profile on this Office server. Cookie counts reflect the last save.'),
        restoreSummary(data) && h('div', { role: 'status', style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, restoreSummary(data)),
        status.message && h('div', { style: { fontSize: 12, color: 'var(--cth-status-warn, #8a5a00)' } }, status.message),
        error && h('div', { style: { fontSize: 12, color: 'var(--cth-status-blocked, #a83228)' } }, error),
        h('div', { style: { display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap', marginTop: 4 } },
          h('label', { style: { flex: '1 1 240px', minWidth: 180 } },
            h('span', { style: fieldLabel }, 'Sign-in URL (optional)'),
            h('input', {
              type: 'text',
              value: urlInput,
              onChange: (e) => setUrlInput(e.target.value),
              onKeyDown: (e) => { if (e.key === 'Enter' && ready && !busy) void handleOpen(hasDesktopDisplay ? 'native' : 'live'); },
              placeholder: 'https://www.linkedin.com',
              style: { ...inputBase, fontFamily: 'var(--cth-font-mono)', fontSize: 12 },
            }),
          ),
          !status.driverInstalled && h(Btn, {
            kind: 'primary',
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !!busy,
            onClick: () => void handleInstall(),
          }, busy === 'install' ? 'Installing…' : 'Install driver'),
          hasDesktopDisplay && h(Btn, {
            kind: status.driverInstalled ? 'primary' : 'default',
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !ready || !!busy,
            onClick: () => void handleOpen('native'),
          }, busy === 'open' ? 'Opening…' : 'Open browser to sign in'),
          h(Btn, {
            kind: !hasDesktopDisplay && status.driverInstalled ? 'primary' : 'default',
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !ready || !!busy,
            onClick: showBrowser,
          }, busy === 'open-live'
            ? 'Connecting…'
            : (liveOpen && liveState === 'disconnected') || (!liveOpen && data?.operatorRunning)
              ? data?.control === 'agent' ? 'Take control' : 'Reconnect live browser'
              : hasDesktopDisplay ? 'Live view' : 'Open live browser'),
          h(Btn, {
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !ready || !!busy,
            onClick: () => void handleClose(),
          }, busy === 'close' ? 'Saving…' : 'Save & close'),
          h(Btn, {
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !ready || !!busy,
            onClick: expandView,
          }, 'Full screen'),
        ),
        h('div', {
          ref: panelRef,
          'data-browser-live-view': liveOpen || undefined,
          'data-fullscreen': expanded || undefined,
          style: {
            marginTop: expanded ? 0 : 8,
            border: expanded ? 0 : '1px solid var(--cth-ink-300)',
            background: 'var(--cth-paper-100)',
            display: liveOpen || expanded ? 'flex' : 'none',
            flexDirection: 'column',
            ...(expanded ? {position: 'fixed', inset: 0, zIndex: 2147483647, width: '100vw', height: '100dvh'} : {}),
          },
        },
          h('div', {
            style: {
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 8px',
              background: 'var(--cth-cream-50)',
              borderBottom: '1px solid var(--cth-ink-200)',
              flexWrap: 'wrap',
            },
          },
            h(Btn, {
              size: 'sm',
              style: { ...inlineBtnStyle, padding: '0 8px' },
              disabled: !!busy,
              title: 'Back',
              onClick: () => void handleNavigate('back'),
            }, '←'),
            h(Btn, {
              size: 'sm',
              style: { ...inlineBtnStyle, padding: '0 8px' },
              disabled: !!busy,
              title: 'Forward',
              onClick: () => void handleNavigate('forward'),
            }, '→'),
            h(Btn, {
              size: 'sm',
              style: { ...inlineBtnStyle, padding: '0 8px' },
              disabled: !!busy,
              title: 'Reload',
              onClick: () => void handleNavigate('reload'),
            }, '↻'),
            h('input', {
              type: 'text',
              'aria-label': 'Live browser address bar',
              value: liveUrl,
              onFocus: () => setLiveUrlFocused(true),
              onBlur: () => setLiveUrlFocused(false),
              onChange: (e) => setLiveUrl(e.target.value),
              onKeyDown: (e) => {
                if (e.key === 'Enter' && !busy) {
                  e.currentTarget.blur();
                  void handleNavigate('open', liveUrl);
                }
              },
              placeholder: 'https://www.linkedin.com',
              style: { ...inputBase, flex: '1 1 200px', minWidth: 140, fontFamily: 'var(--cth-font-mono)', fontSize: 12 },
            }),
            h(Chip, {
              tone: liveState === 'live' ? 'ok' : liveState === 'disconnected' ? 'warn' : 'muted',
            }, liveState === 'live' ? 'Live' : liveState === 'connecting' ? 'Connecting…' : liveState === 'reconnecting' ? 'Reconnecting…' : 'Disconnected'),
            liveState === 'disconnected' && h(Btn, {size:'sm', onClick:showBrowser}, 'Reconnect'),
            expanded && h(Btn, { size: 'sm', style: inlineBtnStyle, onClick: exitView }, 'Exit full screen'),
            h(Btn, {
              kind: 'primary',
              size: 'sm',
              style: inlineBtnStyle,
              disabled: !!busy,
              onClick: () => void handleClose(),
            }, busy === 'close' ? 'Saving…' : 'Save & close'),
          ),
          liveError && h('div', {
            style: {
              padding: '6px 10px',
              fontSize: 12,
              color: 'var(--cth-status-blocked, #a83228)',
              borderBottom: '1px solid var(--cth-ink-100)',
              background: 'var(--cth-cream-50)',
            },
          }, liveError),
          h('div', {
            ref: viewportRef,
            tabIndex: 0,
            role: 'application',
            'aria-label': 'Live remote Firefox viewport',
            onFocus: () => setViewportFocused(true),
            onBlur: () => setViewportFocused(false),
            onKeyDown: handleViewportKeyDown,
            onKeyUp: handleViewportKeyUp,
            onPaste: handleViewportPaste,
            onContextMenu: (e) => e.preventDefault(),
            style: {
              position: 'relative',
              width: '100%',
              minHeight: expanded ? 0 : 360,
              flex: expanded ? 1 : undefined,
              background: 'var(--cth-cream-50)',
              outline: 'none',
              boxShadow: viewportFocused ? 'inset 0 0 0 2px var(--cth-accent-500, #d4a11e)' : 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            },
          },
            h('img', {
              ref: imgRef,
              alt: 'Live remote browser frame',
              draggable: false,
              onMouseDown: (e) => dispatchMouse(e, 'mousePressed'),
              onMouseUp: (e) => dispatchMouse(e, 'mouseReleased'),
              onMouseMove: (e) => dispatchMouse(e, 'mouseMoved'),
              style: {
                display: hasFrame ? 'block' : 'none',
                width: '100%',
                height: expanded ? '100%' : 'auto',
                objectFit: 'contain',
                userSelect: 'none',
                cursor: 'default',
              },
            }),
            !hasFrame && h('span', { style: { fontSize: 12.5, color: 'var(--cth-ink-500)', padding: 24 } },
              liveState === 'connecting'
                ? 'Connecting to headless Firefox stream…'
                : liveState === 'reconnecting' ? 'Reconnecting to Firefox…' : 'Stream disconnected.',
            ),
          ),
          !expanded && h('div', {
            style: {
              padding: '6px 10px',
              fontSize: 11.5,
              color: 'var(--cth-ink-500)',
              background: 'var(--cth-cream-50)',
              borderTop: '1px solid var(--cth-ink-100)',
            },
          }, 'Click inside Firefox to type or paste. Shared agents wait while you use this browser.'),
        ),
        status.customFirefoxDir && h('span', { style: { fontSize: 11.5, color: 'var(--cth-ink-500)', fontFamily: 'var(--cth-font-mono)', wordBreak: 'break-all' } },
          `Custom Firefox override folder: ${status.customFirefoxDir}`,
        ),
      ),

      // Panel 2: Persistence mode & expiry
      h('div', { style: panel },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 } },
            h('span', { style: { fontSize: 13, fontWeight: 500, color: 'var(--cth-ink-900)' } }, 'Persistent shared session for agents'),
            h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-500)' } },
              persistentOn
                ? 'On. Agents with browser access can use saved site data after you select Save & close.'
                : 'Off. Each agent and project runs in its own isolated browser session without your signed-in accounts.',
            ),
          ),
          h(Switch, {
            on: persistentOn,
            disabled: !!busy,
            onChange: (nextOn) => void saveConfigPatch(
              { browserPersistentSession: nextOn },
              nextOn ? 'Persistent shared browser session enabled.' : 'Agents will use isolated browser sessions.',
            ),
            label: 'Persistent shared session for agents',
          }),
        ),
        h('div', { style: rowDivider }),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
            h('span', { style: { fontSize: 13, color: 'var(--cth-ink-900)' } }, 'Keep browser data for'),
            h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'Sites can expire their sessions sooner.'),
          ),
          h('select', {
            'aria-label': 'Keep browser data for',
            value: String(expireDays),
            disabled: !!busy,
            onChange: (e) => void saveConfigPatch(
              { browserStateExpireDays: Number(e.target.value) },
              'Updated browser session retention.',
            ),
            style: { ...inputBase, width: 180 },
          }, EXPIRE_OPTIONS.map((opt) => h('option', { key: opt.value, value: String(opt.value) }, opt.label))),
        ),
      ),

      // Panel 3: Sites with cookies & storage (+ optional cookie/session import)
      h('div', { style: panel, 'data-browser-domains': true },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
            h('span', { style: heading }, `Sites with cookies & storage (${domains.length})`),
            h('span', { style: { fontSize: 11.5, color: 'var(--cth-ink-500)' } }, 'Saved data can include preferences and expired sessions. Open the site to check your sign-in.'),
          ),
          h(Btn, {
            size: 'sm',
            style: inlineBtnStyle,
            disabled: !!busy || (!importOpen && (liveOpen || !!data?.operatorRunning)),
            onClick: () => {
              if (importOpen) { setImportPayload(''); setImportDomain(''); }
              setImportOpen((prev) => !prev);
            },
          }, importOpen ? 'Hide import' : 'Import cookies'),
        ),
        importOpen && h('div', {
          'data-browser-cookie-import': true,
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: 12,
            background: 'var(--cth-cream-50)',
            border: '1px solid var(--cth-ink-200)',
          },
        },
          h('span', { style: { fontSize: 12, lineHeight: '17px', color: 'var(--cth-ink-600)' } },
            'Import only your own data. Firefox checks the cookie set before saving. Expired, ambiguous or partitioned entries cancel the import. Site access is unconfirmed.',
          ),
          h('label', { style: { display: 'block' } },
            h('span', { style: fieldLabel }, 'Cookies JSON or Cookie header'),
            h('textarea', {
              rows: 5,
              value: importPayload,
              onChange: (e) => setImportPayload(e.target.value),
              spellCheck: false,
              autoComplete: 'off',
              placeholder: 'Cookie-Editor JSON, storage state JSON, or a Cookie header',
              style: {
                width: '100%',
                boxSizing: 'border-box',
                padding: '8px 10px',
                borderRadius: 0,
                border: 'none',
                boxShadow: 'inset 0 0 0 1px var(--cth-ink-300)',
                background: 'var(--cth-paper-100)',
                color: 'var(--cth-ink-900)',
                fontFamily: 'var(--cth-font-mono)',
                fontSize: 11.5,
                lineHeight: '16px',
                resize: 'vertical',
                outline: 'none',
              },
            }),
          ),
          h('div', { style: { display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap' } },
            h('label', { style: { flex: '1 1 200px', minWidth: 160 } },
              h('span', { style: fieldLabel }, 'Exact host for a raw Cookie header'),
              h('input', {
                type: 'text',
                value: importDomain,
                onChange: (e) => setImportDomain(e.target.value),
                placeholder: 'www.example.com',
                style: { ...inputBase, fontFamily: 'var(--cth-font-mono)', fontSize: 12 },
              }),
            ),
            h(Btn, {
              kind: 'primary',
              size: 'sm',
              style: inlineBtnStyle,
              disabled: !!busy || !importPayload.trim() || liveOpen || !!data?.operatorRunning,
              onClick: () => void handleImportCookies(),
            }, busy === 'import' ? 'Importing…' : 'Import into session'),
            h(Btn, {
              size: 'sm',
              style: inlineBtnStyle,
              disabled: !!busy,
              onClick: () => { setImportOpen(false); setImportPayload(''); setImportDomain(''); },
            }, 'Cancel'),
          ),
        ),
        domains.length > 6 && h('input', {
          type: 'text',
          value: domainFilter,
          onChange: (e) => setDomainFilter(e.target.value),
          placeholder: 'Filter sites (e.g. linkedin.com)…',
          style: { ...inputBase, fontSize: 12, height: 30 },
        }),
        domains.length === 0
          ? h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } },
              'No saved site data yet. Open Firefox, sign in, then select Save & close.',
            )
          : filteredDomains.length === 0
            ? h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'No matching sites.')
            : h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 240, overflowY: 'auto', scrollbarGutter: 'stable' } },
                filteredDomains.map((row) => h('div', {
                  key: row.domain,
                  style: {
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '6px 10px',
                    background: 'var(--cth-cream-50)',
                    border: '1px solid var(--cth-ink-100)',
                  },
                },
                  h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flexWrap: 'wrap' } },
                    h('span', { style: { fontSize: 12.5, fontWeight: 500, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-900)' } }, row.domain),
                    row.cookies > 0 && h(Chip, { tone: 'muted' }, `${row.cookies} cookie${row.cookies === 1 ? '' : 's'}`),
                    row.origins > 0 && h(Chip, { tone: 'outline' }, `${row.origins} storage`),
                  ),
                  h(Btn, {
                    size: 'sm',
                    disabled: !!busy,
                    onClick: () => void handleClear('domain', row.domain),
                  }, busy === `clear:domain:${row.domain}` ? 'Clearing…' : 'Clear site'),
                )),
              ),
      ),

      // Panel 4: Clear browsing data
      h('div', { style: panel, 'data-browser-clear': true },
        h('span', { style: heading }, 'Clear browsing data'),
        h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } },
          'Active browser windows are closed automatically before clearing so changes take effect cleanly. Firefox and the agent-browser binary are never deleted.',
        ),
        CLEAR_ROWS.map((row, idx) => h(React.Fragment, { key: row.scope },
          idx > 0 && h('div', { style: rowDivider }),
          h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } },
            h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
              h('span', { style: { fontSize: 13, color: 'var(--cth-ink-900)' } }, row.title),
              h('span', { style: { fontSize: 12, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' } }, row.detail(stats)),
            ),
            h(Btn, {
              size: 'sm',
              disabled: !!busy || row.empty(stats),
              onClick: () => void handleClear(row.scope),
            }, busy === `clear:${row.scope}:` ? 'Clearing…' : row.action),
          ),
        )),
        h('div', { style: rowDivider }),
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingTop: 2 } },
          h('div', { style: { display: 'flex', flexDirection: 'column', gap: 2 } },
            h('span', { style: { fontSize: 13, fontWeight: 500, color: 'var(--cth-ink-900)' } }, 'Clear all browser data'),
            h('span', { style: { fontSize: 12, color: 'var(--cth-ink-500)' } }, 'Removes all cookies, logins, site storage, history, cache, downloads, and old agent sessions.'),
          ),
          confirmAll
            ? h('div', { style: { display: 'flex', gap: 8 } },
                h(Btn, { size: 'sm', disabled: !!busy, onClick: () => setConfirmAll(false) }, 'Cancel'),
                h(Btn, { kind: 'danger', size: 'sm', disabled: !!busy, onClick: () => void handleClear('all') }, busy === 'clear:all:' ? 'Clearing…' : 'Confirm clear all'),
              )
            : h(Btn, { kind: 'danger', size: 'sm', disabled: !!busy, onClick: () => setConfirmAll(true) }, 'Clear all data'),
        ),
      ),
    );
  };
}
