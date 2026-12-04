import { scrubWakeSpamQueues } from './src/queue-guard.js';
import { createWsClient } from './src/ws-client.js';
import { createStartupSnapshots } from './src/startup-snapshot.js';

const missingCliByPty = new Map();
const sharePasswordsById = new Map();
const serverSeededPtys = new Set();
let usageLimitsRequest = null;

scrubWakeSpamQueues();

  const wsClient = createWsClient({
    onEventMessage: (channel, payload) => {
      if (channel === 'config:changed') {
        startupSnapshots.invalidate('config');
        refreshNotificationSetting(payload);
      }
      if (channel === 'roster:updated') startupSnapshots.invalidate('roster');
      if (channel === 'backup:pausing' && Array.isArray(payload?.ptys)) {
        for (const p of payload.ptys) {
          const aid = String(p || '').replace(/^pty-/, '');
          if (aid) backupPausedIds.add(aid);
        }
      } else if (channel === 'backup:resumed' && Array.isArray(payload?.ptys)) {
        const ids = payload.ptys.map((p) => String(p || '').replace(/^pty-/, '')).filter(Boolean);
        setTimeout(() => { for (const aid of ids) backupPausedIds.delete(aid); }, 3000);
      }
      if (channel === 'app:reset' && !resettingLocally) {
        clearLocalStorageAndReload();
        return false;
      }
      if (channel === projectsChannel) {
        projectsRevision++;
        publishProjects(payload);
        return false;
      }
      void dispatchUserNotification(channel, payload);
      if (channel === 'queue:changed') {
        void req('/api/v1/queues').then((r) => {
          if (r?.ok && r.queues) {
            window.__mdServerQueues = r.queues;
            window.__mdSyncServerQueues?.(r.queues, payload);
          }
        }).catch(() => {});
      }
      if (
        channel === 'hive:enqueue'
        || channel === 'terminal:probe'
        || channel === 'hive:codexSizeClear'
        || channel === 'hive:compactAsked'
        || channel === 'context:trigger'
        || channel === 'hive:terminalHandoff'
        || channel === 'slack:message'
      ) {
        return false;
      }
      return true;
    },
  });
  const addListener = wsClient.addListener;
  const emitLocal = wsClient.emitLocal;
  const onPtyEvent = wsClient.onPtyEvent;

  async function req(url, opts = {}) {
    const res = await fetch(url, {
      headers: { 'content-type': 'application/json', ...(opts.headers || {}) },
      ...opts,
    });
    if (!res.ok) return null;
    const ct = res.headers.get('content-type') || '';
    return ct.includes('application/json') ? res.json() : res.text();
  }

  function webhookForUi(hook) {
    const mode = { 'awaiting-approval': 'strict', 'auto-dispatch': 'allow-all' }[hook.mode];
    return mode ? { ...hook, mode } : hook;
  }

  function webShare(share) {
    const password = share.password ?? sharePasswordsById.get(share.id);
    return {
      id: share.id,
      name: share.fileName,
      size: share.bytes,
      expiresAt: share.expiresAt,
      kind: 'file',
      url: new URL('/share/' + encodeURIComponent(share.id), window.location.origin).href,
      ...(password ? { password } : {}),
    };
  }

  function rememberSharePassword(share, password) {
    if (share?.id && password) {
      sharePasswordsById.set(share.id, password);
      if (sharePasswordsById.size > 100) {
        sharePasswordsById.delete(sharePasswordsById.keys().next().value);
      }
    }
  }

  async function changeAvatar(url, opts) {
    const config = await req(url, opts);
    if (!config || config.error) throw new Error(config?.error || 'Could not save custom avatars');
    return config;
  }

  const projectsChannel = 'projects:changed';
  let projectsSnapshot = { projects: [] };
  let projectsSignature = '[]';
  let projectsRevision = 0;
  let projectsRequest = null;

  function publishProjects(snapshot) {
    if (!Array.isArray(snapshot?.projects)) return;
    const signature = JSON.stringify(snapshot.projects);
    if (signature === projectsSignature) return;
    projectsSnapshot = snapshot;
    projectsSignature = signature;
    emitLocal(projectsChannel, snapshot);
  }

  function refreshProjects() {
    if (projectsRequest) return projectsRequest;
    const revision = projectsRevision;
    projectsRequest = req('/api/v1/projects/list', { cache: 'no-store', signal: AbortSignal.timeout(5000) })
      .then((snapshot) => {
        if (revision === projectsRevision) publishProjects(snapshot);
        return projectsSnapshot;
      })
      .finally(() => { projectsRequest = null; });
    return projectsRequest;
  }

  function refreshVisibleProjects() {
    if (!document.hidden && wsClient.hasListeners(projectsChannel)) {
      void refreshProjects().catch(() => {});
    }
  }

  // Agents can create folders through their CLIs without an app API event.
  setInterval(refreshVisibleProjects, 5000);
  window.addEventListener('focus', refreshVisibleProjects);
  document.addEventListener('visibilitychange', refreshVisibleProjects);

  function syncGetJson(url, fallback) {
    try {
      const xhr = new XMLHttpRequest();
      xhr.open('GET', url, false);
      xhr.send(null);
      if (xhr.status >= 200 && xhr.status < 300 && xhr.responseText) {
        return JSON.parse(xhr.responseText);
      }
    } catch {}
    return fallback;
  }

  let notificationsEnabled = false;
  const agentNames = new Map();
  const backupPausedIds = new Set();
  let agentNamesRefresh = null;
  const rosterLookFields = ['character', 'accent', 'appearanceByTheme'];
  const rosterDurableFields = ['cwd', 'model', 'provider'];
  let rosterLooks = null;
  let rosterDurable = null;
  let rosterWriteSeq = 0;
  let savedRosterSeq = 0;

  function agentFieldValues(snapshot, fields) {
    const map = new Map();
    for (const list of [snapshot?.agents, snapshot?.archived, snapshot?.restorable]) {
      if (!Array.isArray(list)) continue;
      for (const agent of list) {
        if (typeof agent?.id === 'string') {
          map.set(agent.id, fields.map((field) => JSON.stringify(agent[field])));
        }
      }
    }
    return map;
  }

  function diffFieldChanges(nextMap, beforeMap, fields) {
    return Object.fromEntries(Array.from(nextMap, ([id, parts]) => {
      const before = beforeMap?.get(id);
      return [id, fields.filter((_, index) => parts[index] !== before?.[index])];
    }).filter(([, changed]) => changed.length));
  }

  function recordAgentEntry(entry) {
    if (!entry || typeof entry !== 'object') return;
    const rawId = typeof entry.id === 'string' && entry.id.trim() ? entry.id.trim() : '';
    const name = typeof entry.name === 'string' && entry.name.trim() ? entry.name.trim() : '';
    if (rawId && name) agentNames.set(rawId, name);
  }

  function recordAgentSnapshot(snap) {
    if (!snap || typeof snap !== 'object') return;
    for (const key of ['agents', 'active', 'archived', 'restorable']) {
      const val = snap[key];
      if (Array.isArray(val)) {
        for (const entry of val) recordAgentEntry(entry);
      } else if (val && typeof val === 'object') {
        for (const [id, entry] of Object.entries(val)) {
          if (entry && typeof entry === 'object') {
            recordAgentEntry({ id, ...entry });
          }
        }
      }
    }
  }

  function refreshAgentNames() {
    if (agentNamesRefresh) return agentNamesRefresh;
    agentNamesRefresh = Promise.all([
      startupSnapshots.get('roster').then(recordAgentSnapshot).catch(() => {}),
      req('/api/v1/hive/registry').then(recordAgentSnapshot).catch(() => {}),
    ]).finally(() => {
      agentNamesRefresh = null;
    });
    return agentNamesRefresh;
  }

  async function resolveAgentName(id, explicitName) {
    if (typeof explicitName === 'string' && explicitName.trim()) return explicitName.trim();
    if (typeof id !== 'string' || !id.trim()) return null;
    const trimmed = id.trim();
    const cached = agentNames.get(trimmed);
    if (cached) return cached;
    await refreshAgentNames();
    const refreshed = agentNames.get(trimmed);
    if (refreshed) return refreshed;
    return trimmed === 'god' ? 'Orchestrator' : trimmed;
  }

  function refreshNotificationSetting(cfg) {
    if (cfg && typeof cfg === 'object' && 'notifications' in cfg) {
      notificationsEnabled = cfg.notifications === true;
      if (notificationsEnabled && typeof Notification !== 'undefined' && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }
    }
  }

  function playAlertTone() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 660;
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.19);
      setTimeout(() => ctx.close().catch(() => {}), 250);
    } catch {}
  }

  async function dispatchUserNotification(channel, payload) {
    if (!notificationsEnabled || !payload) return;
    let title = null;
    let body = '';
    if (channel === 'hive:message' && (payload.to === 'human' || payload.needsHuman)) {
      const who = await resolveAgentName(payload.from, payload.fromName);
      title = `Message from ${who || 'agent'}`;
      body = payload.subject || payload.body || 'Needs your input';
    } else if (channel === 'hive:hookReviewRequired') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Codex hooks need review (${who || 'agent'})`;
      body = 'Open the agent Terminal to review its Codex hooks.';
    } else if (channel === 'provider:freeMessagesExhausted') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Out of free messages (${who || 'agent'})`;
      body = payload.resetAt ? `They reset at ${payload.resetAt}.` : 'Open the app to see the reset time.';
    } else if (channel === 'control:toolApprovalPending') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Tool approval needed (${who || 'agent'})`;
      body = 'Review the waiting call in Tool controls.';
    } else if (channel === 'control:approvalRequest') {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Tool blocked (${who || 'agent'})`;
      body = payload.reason || payload.tool || 'Tool execution was blocked';
    } else if (channel === 'control:breakerState' && (payload.level === 'constrained' || payload.level === 'stopped')) {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `Circuit breaker ${payload.level}: ${who || 'agent'}`;
      body = payload.reason || 'Agent paused by circuit breaker';
    } else if (channel === 'hive:hookEvent' && payload.event === 'Notification') {
      const msg = String(payload.message || '').toLowerCase();
      if (msg.includes('permission') || msg.includes('approve') || msg.includes('confirm') || msg.includes('needs your')) {
        const who = await resolveAgentName(payload.agentId, payload.agentName);
        title = `${who || 'Agent'} needs input`;
        body = String(payload.message || '');
      }
    } else if (channel === 'hive:agentExited' && !backupPausedIds.has(String(payload.agentId || '')) && (payload.exitCode !== 0 || String(payload.agentId || '').startsWith('worker-'))) {
      const who = await resolveAgentName(payload.agentId, payload.agentName);
      title = `${who || 'Agent'} finished (exit ${payload.exitCode ?? 0})`;
      body = payload.exitCode === 0 ? 'Task completed' : 'Exited with non-zero status';
    } else if (channel === 'diagnostics:blocker') {
      const who = payload.agentId ? await resolveAgentName(payload.agentId, payload.agentName) : '';
      title = `Waiting for you: ${payload.title || who || 'a task'}`;
      body = payload.detail || payload.resumesWhen || 'Open the app to resolve it.';
    } else if (channel === 'triggers:inbound' && payload.pending) {
      title = 'Webhook trigger awaiting approval';
      body = payload.title || payload.endpointId || 'Review pending webhook';
    }
    if (!title) return;
    playAlertTone();
    if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try {
        const n = new Notification(title, { body: String(body).slice(0, 180), tag: `${channel}:${payload.agentId || payload.from || payload.id || ''}` });
        n.onclick = () => {
          try {
            window.focus();
            if (channel === 'diagnostics:blocker') navigateToBlocker(payload);
            n.close();
          } catch {}
        };
      } catch {}
    }
  }

  function blockerScreen(blocker) {
    const r = blocker?.resolve;
    if (r?.type === 'task') return 'tasks';
    if ((r?.type === 'approval' || r?.type === 'agent') && r?.agentId) return `teammate:${r.agentId}`;
    return 'advance';
  }

  function navigateToBlocker(blocker) {
    try {
      window.dispatchEvent(new CustomEvent('cth:pro-navigate', { detail: { screen: blockerScreen(blocker) } }));
    } catch {}
  }

  function showLoginBlockerBanner(blockers) {
    if (typeof document === 'undefined' || !Array.isArray(blockers) || blockers.length === 0) return;
    const mount = () => {
      if (!document.body || document.getElementById('md-login-blockers')) return;
      const first = blockers[0];
      const extra = blockers.length - 1;
      const box = document.createElement('div');
      box.id = 'md-login-blockers';
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99990;max-width:360px;background:var(--cth-paper-100,#f6f4ef);color:var(--cth-ink-900,#1d1b18);border:1px solid var(--cth-ink-300,#c8c2b6);border-radius:10px;padding:12px 14px;box-shadow:0 12px 32px rgba(0,0,0,0.22);font-family:var(--cth-font-ui,system-ui,sans-serif);display:flex;flex-direction:column;gap:8px;';
      const head = document.createElement('div');
      head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:600;font-size:13px;';
      head.textContent = extra > 0 ? `Waiting for you (${blockers.length} items)` : `Waiting for you: ${first.title || 'a task'}`;
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.textContent = '×';
      closeBtn.setAttribute('aria-label', 'Dismiss');
      closeBtn.style.cssText = 'border:none;background:transparent;color:inherit;font-size:16px;line-height:1;cursor:pointer;padding:0 4px;opacity:0.7;';
      closeBtn.onclick = () => box.remove();
      head.appendChild(closeBtn);
      const detail = document.createElement('div');
      detail.style.cssText = 'font-size:12px;opacity:0.82;line-height:1.4;';
      detail.textContent = extra > 0
        ? `${first.title || 'Task'}${first.detail ? ` — ${String(first.detail).slice(0, 100)}` : ''} (+${extra} more)`
        : String(first.detail || first.resumesWhen || 'Open the waiting task to continue.').slice(0, 160);
      const actions = document.createElement('div');
      actions.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;';
      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.textContent = first.resolve?.type === 'task' ? 'Open waiting task' : 'Review blocker';
      goBtn.style.cssText = 'padding:5px 10px;border-radius:6px;border:none;background:var(--cth-ink-900,#1d1b18);color:var(--cth-cream-100,#fff);font-size:12px;font-weight:500;cursor:pointer;';
      goBtn.onclick = () => {
        navigateToBlocker(first);
        box.remove();
      };
      actions.appendChild(goBtn);
      box.append(head, detail, actions);
      document.body.appendChild(box);
    };
    if (document.body) mount();
    else window.addEventListener('DOMContentLoaded', mount, { once: true });
  }

  function buildTranscribeStatus(cfg) {
    const t = cfg && typeof cfg === 'object' ? cfg : {};
    return {
      platform: 'darwin',
      warming: false,
      chosen: { dictation: null, meeting: null },
      engines: { whisper: false, moonshine: false, groq: false, apple: false },
      model: {
        inUse: null,
        downloading: null,
        installed: { small: false, base: false, turbo: false },
        path: { small: '', base: '', turbo: '' },
      },
      moonshine: { helper: false, installed: false, path: '' },
      words: { total: 0, custom: Array.isArray(t.customWords) ? t.customWords.length : 0, whisperKept: 0 },
      config: { dictation: false, ...t },
    };
  }

  const ideChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('cth-ide') : null;
  const IDE_STATE_KEY = 'cth.ide.state';
  const IDE_ALIVE_KEY = 'cth.ide.aliveAt';
  const isIdeWindowPage = (() => {
    try {
      const p = window.location.pathname || '';
      return p.endsWith('/ide.html') || p === '/ide';
    } catch {
      return false;
    }
  })();
  let detachedIdeWin = null;
  let closingViaAttach = false;

  function readIdeStoredState() {
    try {
      const raw = window.localStorage.getItem(IDE_STATE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function writeIdeStoredState(next) {
    try {
      window.localStorage.setItem(IDE_STATE_KEY, JSON.stringify(next));
    } catch {}
  }

  function isDetachedIdeAlive() {
    if (detachedIdeWin) return !detachedIdeWin.closed;
    try {
      const st = readIdeStoredState();
      if (!st?.detached) return false;
      const aliveAt = Number(window.localStorage.getItem(IDE_ALIVE_KEY) || 0);
      return aliveAt > 0 && Date.now() - aliveAt < 10000;
    } catch {
      return false;
    }
  }

  if (ideChannel) {
    ideChannel.onmessage = (ev) => {
      const msg = ev?.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'ide:open') {
        if (isIdeWindowPage) emitLocal('ide:open', msg.req || {});
      } else if (msg.type === 'ide:agents') {
        if (isIdeWindowPage && Array.isArray(msg.list)) emitLocal('ide:agents', msg.list);
      } else if (msg.type === 'ide:attached') {
        if (!isIdeWindowPage) emitLocal('ide:attached', msg.handoff || null);
      } else if (msg.type === 'ide:attachedAck') {
        if (isIdeWindowPage) {
          closingViaAttach = true;
          try { window.close(); } catch {}
        }
      } else if (msg.type === 'ide:collect') {
        if (isIdeWindowPage) emitLocal('ide:collect', null);
      } else if (msg.type === 'ide:closed') {
        if (!isIdeWindowPage) {
          // A reload also sends pagehide. Keep the handoff while the window
          // exists or its new document has resumed the heartbeat.
          setTimeout(() => {
            if (isDetachedIdeAlive() || !readIdeStoredState()?.detached) return;
            detachedIdeWin = null;
            writeIdeStoredState({ detached: false, handoff: null, at: Date.now() });
            emitLocal('ide:attached', null);
          }, detachedIdeWin ? 500 : 10000);
        }
      }
    };
  }

  if (isIdeWindowPage) {
    const touchAlive = () => {
      try { window.localStorage.setItem(IDE_ALIVE_KEY, String(Date.now())); } catch {}
    };
    touchAlive();
    setInterval(touchAlive, 2000);
    window.addEventListener('pagehide', () => {
      if (closingViaAttach) return;
      if (readIdeStoredState()?.detached) {
        ideChannel?.postMessage({ type: 'ide:closed' });
      }
    });
  }

  function arrayBufferToBase64(bytes) {
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || 0);
    let bin = '';
    const chunk = 0x8000;
    for (let i = 0; i < arr.length; i += chunk) {
      bin += String.fromCharCode(...arr.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  async function workbenchPost(path, input = {}) {
    const { attachments, ...data } = input;
    if (attachments?.length) {
      data.attachments = attachments.map(({ name, bytes }) => ({ name, base64: arrayBufferToBase64(bytes) }));
    }
    return await req('/api/v1/themes/workbench/jobs' + path, {
      method: 'POST', body: JSON.stringify(data),
    }) || { ok: false, reason: 'The theme workbench is unavailable. Try again.' };
  }

  async function browserThemePreview(themeId, previewUrl) {
    const res = await fetch(previewUrl, { method: 'HEAD' });
    return res.ok ? { ok: true, state: { state: 'running', themeId, previewUrl } } : { ok: false, why: 'missing' };
  }

  function triggerDownload(filename, text) {
    const blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(url);
    }, 200);
  }

  function pickLocalFiles({ accept = '*/*', multiple = false, directory = false, readAs = 'text', maxBytes = Infinity } = {}) {
    return new Promise((resolve) => {
      const input = document.createElement('input');
      input.type = 'file';
      if (accept && accept !== '*/*') input.accept = accept;
      input.multiple = !!multiple;
      if (directory) {
        input.webkitdirectory = true;
        input.setAttribute('webkitdirectory', '');
      }
      input.style.position = 'fixed';
      input.style.left = '-9999px';
      input.style.top = '0';
      input.style.width = '1px';
      input.style.height = '1px';
      input.style.opacity = '0';
      let settled = false;
      let changeStarted = false;
      let focusTimer = null;
      const finish = (val) => {
        if (settled) return;
        settled = true;
        if (focusTimer) {
          clearTimeout(focusTimer);
          focusTimer = null;
        }
        window.removeEventListener('focus', onFocus);
        input.remove();
        resolve(val);
      };
      const onFocus = () => {
        if (changeStarted) return;
        if (focusTimer) clearTimeout(focusTimer);
        focusTimer = setTimeout(() => {
          if (!changeStarted) finish(null);
        }, 1000);
      };
      input.addEventListener('cancel', () => finish(null));
      input.addEventListener('change', async () => {
        changeStarted = true;
        if (focusTimer) {
          clearTimeout(focusTimer);
          focusTimer = null;
        }
        try {
          const list = Array.from(input.files || []);
          if (!list.length) return finish(null);
          const out = [];
          for (const f of list) {
            const name = f.webkitRelativePath || f.name;
            if (f.size > maxBytes) {
              out.push({ name, size: f.size });
            } else if (readAs === 'text') {
              out.push({ name, size: f.size, text: await f.text() });
            } else {
              const buf = new Uint8Array(await f.arrayBuffer());
              out.push({ name, size: f.size, base64: arrayBufferToBase64(buf) });
            }
          }
          finish(out);
        } catch {
          finish(null);
        }
      });
      window.addEventListener('focus', onFocus, { once: true });
      document.body.appendChild(input);
      input.click();
    });
  }

  async function uploadRawBytes(name, bytes, scope = 'drops') {
    try {
      const base64 = arrayBufferToBase64(bytes);
      const res = await req('/api/v1/fs/upload', {
        method: 'POST',
        body: JSON.stringify({ name, base64, scope }),
      });
      if (!res?.ok || !res.path) return res || { ok: false, error: 'upload failed' };
      return {
        ...res,
        file: { path: res.path, name: name || res.name || 'attachment' },
      };
    } catch (e) {
      return { ok: false, error: String(e) };
    }
  }

  const initial = syncGetJson('/api/v1/startup', null) ?? {
    info: syncGetJson('/api/v1/info', null),
    config: syncGetJson('/api/v1/config', null),
    roster: syncGetJson('/api/v1/roster', null),
  };
  const startupSnapshots = createStartupSnapshots(initial, (key) => req('/api/v1/' + key, { cache: 'no-store' }));
  if (initial?.queues && typeof initial.queues === 'object') {
    window.__mdServerQueues = initial.queues;
  }
  const bootInfo = initial.info;
  refreshNotificationSetting(initial.config);
  recordAgentSnapshot(initial.roster);
  wsClient.connectEventsWs();
  // On login, announce anything the office has been waiting on while nobody was here.
  req('/api/v1/diagnostics/blockers?markSeen=true', { cache: 'no-store' })
    .then((res) => {
      const list = Array.isArray(res?.blockers) ? res.blockers : [];
      if (list.length > 0) showLoginBlockerBanner(list);
      for (const b of list) {
        if (b.isNew) void dispatchUserNotification('diagnostics:blocker', b);
      }
    })
    .catch(() => {});
  let resetEpoch = typeof bootInfo?.resetEpoch === 'number' ? bootInfo.resetEpoch : null;
  let resettingLocally = false;

  function clearLocalStorageAndReload() {
    resettingLocally = true;
    try {
      const keys = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (k && k.startsWith('cth.')) keys.push(k);
      }
      for (const k of keys) window.localStorage.removeItem(k);
    } catch {}
    setTimeout(() => window.location.reload(), 200);
  }

  const baseApi = {
    isWeb: true,
    platform: bootInfo?.platform || (/Linux/i.test(navigator.platform || navigator.userAgent) ? 'linux' : /Win/i.test(navigator.platform || '') ? 'win32' : 'darwin'),
    arch: bootInfo?.arch || (/x86_64|Win64|x64|amd64/i.test(navigator.userAgent || navigator.platform || '') ? 'x64' : 'arm64'),
    version: bootInfo?.version || '0.5.10',
    windowChrome: {
      setControls: async () => {},
      popupMenu: async () => {},
    },
    appInfo: () => startupSnapshots.get('info'),
    usageNoticeNeeded: () => Promise.resolve(false),
    usageAcceptNotice: () => Promise.resolve(true),
    npsDue: () => Promise.resolve(false),
    npsAnswer: () => Promise.resolve(true),
    npsDismiss: () => Promise.resolve(true),
    windowOfficeSync: () => null,
    harnessHomeSync: () => startupSnapshots.peek('config')?.harnessHome ?? null,
    getConfig: () => startupSnapshots.get('config'),
    saveAvatar: (avatar) => changeAvatar('/api/v1/avatars', { method: 'POST', body: JSON.stringify(avatar) }),
    deleteAvatar: (id) => changeAvatar(`/api/v1/avatars/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    updateConfig: (patch) => req('/api/v1/config', { method: 'PATCH', body: JSON.stringify(patch || {}) }).then((c) => {
      if (c && !c.error) {
        startupSnapshots.invalidate('config');
        refreshNotificationSetting(c);
        emitLocal('configChanged', c);
      }
      return c;
    }),
    ensureHarnessHome: (path) => req('/api/v1/config/ensure-home', { method: 'POST', body: JSON.stringify({ path }) }).then((r) => r || { ok: false, error: 'request failed' }),
    integrityIssues: () => req('/api/v1/integrity/issues').then((r) => (Array.isArray(r) ? r : [])),
    getRoster: () => startupSnapshots.get('roster'),
    rosterReadSync: () => {
      const snapshot = startupSnapshots.peek('roster') ?? null;
      rosterLooks ??= agentFieldValues(snapshot, rosterLookFields);
      rosterDurable ??= agentFieldValues(snapshot, rosterDurableFields);
      return snapshot;
    },
    rosterWrite: async (snap) => {
      if (resettingLocally) return { ok: false, error: 'resetting' };
      recordAgentSnapshot(snap);
      const headers = { 'content-type': 'application/json' };
      if (resetEpoch !== null) headers['x-md-epoch'] = String(resetEpoch);
      const seq = ++rosterWriteSeq;
      const newLooks = agentFieldValues(snap, rosterLookFields);
      const newDurable = agentFieldValues(snap, rosterDurableFields);
      const lookChanges = diffFieldChanges(newLooks, rosterLooks, rosterLookFields);
      const agentChanges = diffFieldChanges(newDurable, rosterDurable, rosterDurableFields);
      try {
        const res = await fetch('/api/v1/roster', {
          method: 'PUT',
          headers,
          body: JSON.stringify({ ...snap, lookChanges, agentChanges }),
        });
        if (res.status === 409) {
          clearLocalStorageAndReload();
          return { ok: false, error: 'stale-session' };
        }
        if (!res.ok) return { ok: false, error: 'request failed' };
        const result = await res.json();
        if (result.ok && seq > savedRosterSeq) {
          startupSnapshots.invalidate('roster');
          savedRosterSeq = seq;
          rosterLooks = newLooks;
          rosterDurable = newDurable;
        }
        return result;
      } catch {
        return { ok: false, error: 'request failed' };
      }
    },
    historyAdd: (entry) => req('/api/v1/history', { method: 'POST', body: JSON.stringify(entry) }).then((r) => r || { ok: false }),
    historyList: (agentId, limit) => req(`/api/v1/history?${new URLSearchParams({ ...(agentId ? { agentId } : {}), ...(limit ? { limit: String(limit) } : {}) })}`).then((r) => (Array.isArray(r) ? r : [])),
    historySearch: (q, limit) => req(`/api/v1/history?${new URLSearchParams({ q, ...(limit ? { limit: String(limit) } : {}) })}`).then((r) => (Array.isArray(r) ? r : [])),

    // PTY
    spawnPty: async (opts) => {
      if (opts?.hive) recordAgentEntry(opts.hive);
      const res = await req('/api/v1/pty/spawn', { method: 'POST', body: JSON.stringify(opts) });
      if (res?.cliMissing && typeof opts?.id === 'string' && typeof opts.command === 'string') {
        const missing = { bin: opts.command, provider: opts.provider || opts.hive?.provider || 'custom', rung: 'manual' };
        missingCliByPty.delete(opts.id);
        missingCliByPty.set(opts.id, missing);
        if (missingCliByPty.size > 100) missingCliByPty.delete(missingCliByPty.keys().next().value);
        emitLocal(`pty:cliMissing:${opts.id}`, missing);
        return { ...res, error: `The app server could not find ${opts.command}. Install it on the server or choose an installed engine, then try again. For Docker, the CLI must be available inside the app container.` };
      }
      if (res?.ok && res.seedPrompt && typeof opts?.id === 'string') {
        serverSeededPtys.add(opts.id);
      }
      if (res?.ok && missingCliByPty.delete(opts?.id)) {
        emitLocal(`pty:cliMissing:${opts.id}`, null);
      }
      return res || { ok: false, error: 'spawn failed' };
    },
    sleepScreen: (id) => req(`/api/v1/pty/${encodeURIComponent(id)}/sleep-screen`).then((r) => (typeof r === 'string' ? r : (r?.screen ?? ''))),
    writePty: (id, data) => req('/api/v1/pty/write', { method: 'POST', body: JSON.stringify({ id, data }) }).then((r) => r || { ok: false }),
    resizePty: (id, cols, rows) => req('/api/v1/pty/resize', { method: 'POST', body: JSON.stringify({ id, cols, rows }) }).then((r) => r || { ok: false }),
    redrawPty: (id) => req('/api/v1/pty/redraw', { method: 'POST', body: JSON.stringify({ id }) }).then((r) => r || { ok: false }),
    killPty: (id) => req('/api/v1/pty/kill', { method: 'POST', body: JSON.stringify({ id }) }).then((r) => r || { ok: false, error: 'kill failed' }),
    listPtys: () => req('/api/v1/pty/list').then((r) => (Array.isArray(r) ? r : [])),
    submitToPty: (payload) => {
      if (
        payload
        && typeof payload.ptyId === 'string'
        && serverSeededPtys.has(payload.ptyId)
        && (payload.source === 'god-boot' || payload.source === 'seed' || payload.source === 'boot-seed')
      ) {
        serverSeededPtys.delete(payload.ptyId);
        return Promise.resolve({
          ok: true,
          sent: true,
          result: { ok: true, outcome: 'submitted', ms: 0, serverHandled: true },
        });
      }
      return req('/api/v1/pty/submit', { method: 'POST', body: JSON.stringify(payload) }).then((r) => (
        r && !r.result
          ? { ok: !!r.ok, sent: !!(r.ok && r.outcome === 'submitted'), error: r.error, result: r }
          : (r || { ok: false, error: 'submit failed' })
      ));
    },
    withdrawPtySubmit: (ref) => req('/api/v1/pty/withdraw', { method: 'POST', body: JSON.stringify({ ref }) }).then((r) => r || { ok: false }),
    onPtyBegan: (fn) => addListener('pty:began', (v) => {
      const ptyId = typeof v === 'string' ? v : v?.ptyId;
      if (typeof ptyId === 'string' && typeof fn === 'function') fn(ptyId);
    }),
    onTerminalProbe: () => () => {},
    onHiveEnqueue: () => () => {},
    onCodexSizeClear: () => () => {},
    onCompactAsked: () => () => {},
    onHiveTerminalHandoff: () => () => {},
    onSlackMessage: () => () => {},
    listQueues: (includeTerminal = false) => req(`/api/v1/queues${includeTerminal ? '?includeTerminal=true' : ''}`).then((r) => (r?.ok && Array.isArray(r.items) ? r.items : [])),
    serverQueuesSync: () => (window.__mdServerQueues && typeof window.__mdServerQueues === 'object' ? window.__mdServerQueues : {}),
    agentQueue: (agentId, includeTerminal = false) => req(`/api/v1/agents/${encodeURIComponent(agentId)}/queue${includeTerminal ? '?includeTerminal=true' : ''}`).then((r) => (r?.ok && Array.isArray(r.items) ? r.items : [])),
    enqueueAgentMessage: (agentId, body) => req(`/api/v1/agents/${encodeURIComponent(agentId)}/messages`, {
      method: 'POST',
      body: JSON.stringify(body && typeof body === 'object' ? body : { text: String(body ?? '') }),
    }).then((r) => r || { ok: false, error: 'request failed' }),
    sendQueueItemNow: (id) => req(`/api/v1/queues/${encodeURIComponent(id)}/send-now`, { method: 'POST', body: '{}' }).then((r) => r || { ok: false }),
    updateQueueItem: (id, text) => req(`/api/v1/queues/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ text }) }).then((r) => r || { ok: false }),
    cancelQueueItem: (id) => req(`/api/v1/queues/${encodeURIComponent(id)}`, { method: 'DELETE' }).then((r) => r || { ok: false }),
    onQueueChanged: (fn) => addListener('queue:changed', fn),
    onPtyData: (id, fn) => onPtyEvent('data', id, fn),
    onPtyExit: (id, fn) => onPtyEvent('exit', id, fn),
    onPtyCliMissing: (id, fn) => addListener(`pty:cliMissing:${id}`, fn),
    codexAllowedFolders: () => req('/api/v1/codex/allowed-folders').then((r) => (Array.isArray(r) ? r : [])),
    codexWaitingFolders: () => req('/api/v1/codex/waiting-folders').then((r) => (Array.isArray(r) ? r : [])),
    codexAllowFolder: (folder) => req('/api/v1/codex/allow-folder', { method: 'POST', body: JSON.stringify({ folder }) }).then((r) => (
      Array.isArray(r) ? { ok: true, codexFolders: r } : (r || { ok: false, error: 'request failed' })
    )),
    codexWithdrawFolder: async (folder) => {
      const allowed = await req('/api/v1/codex/withdraw-folder', { method: 'POST', body: JSON.stringify({ folder }) });
      if (!Array.isArray(allowed)) throw new Error('Could not withdraw Codex folder approval');
      return allowed;
    },
    codexAllowWaitingFolder: (folder) => baseApi.codexAllowFolder(folder),

    // Hive & Controls
    hiveRegistry: () => req('/api/v1/hive/registry'),
    hiveTasks: () => req('/api/v1/hive/tasks').then((r) => (r && Array.isArray(r.tasks) ? r : { tasks: Array.isArray(r) ? r : [] })),
    hiveTasksArchive: () => req('/api/v1/hive/tasks/archive').then((r) => (r && Array.isArray(r.tasks) ? r : { tasks: Array.isArray(r) ? r : [] })),
    hiveAddTask: (task) => req('/api/v1/hive/tasks', { method: 'POST', body: JSON.stringify(task) }).then((r) => r || { ok: false, error: 'request failed' }),
    hivePatchTask: (id, patch) => req(`/api/v1/hive/tasks/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(patch) }).then((r) => r || { ok: false, error: 'request failed' }),
    hiveDeleteTask: (id) => req(`/api/v1/hive/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' }).then((r) => r || { ok: false, error: 'request failed' }),
    hiveBoard: () => req('/api/v1/hive/board').then((r) => (typeof r === 'string' ? r : (r?.board ?? ''))),
    hiveLog: (limit) => req(`/api/v1/hive/log${limit ? `?n=${limit}` : ''}`).then((r) => (Array.isArray(r) ? r : [])),
    hiveSend: (msg, from = 'human') => req('/api/v1/hive/send', { method: 'POST', body: JSON.stringify({ msg, from }) }).then((r) => r || { ok: false, error: 'request failed' }),
    hiveInbox: (agentId) => req(`/api/v1/hive/inbox/${encodeURIComponent(agentId)}`).then((r) => (Array.isArray(r) ? r : [])),
    hiveMessages: (arg) => {
      const params = new URLSearchParams();
      if (typeof arg === 'string') params.set('agentId', arg);
      else if (arg && typeof arg === 'object') {
        if (arg.agentId) params.set('agentId', arg.agentId);
        if (arg.limit) params.set('limit', String(arg.limit));
      }
      const qs = params.toString();
      return req(`/api/v1/hive/messages${qs ? `?${qs}` : ''}`).then((r) => (Array.isArray(r) ? r : []));
    },
    hiveHumanMailSince: (since) => req('/api/v1/hive/human-mail-since', { method: 'POST', body: JSON.stringify(since && typeof since === 'object' ? since : {}) }).then((r) => (r && typeof r === 'object' ? r : {})),
    hiveAgentDirectory: () => req('/api/v1/hive/directory').then((r) => (r && Array.isArray(r.agents) ? r : { godId: null, agents: [] })),
    hiveInboxPath: async (agentId) => {
      const cfg = await startupSnapshots.get('config').catch(() => null);
      return cfg?.harnessHome && agentId ? `${cfg.harnessHome}/hive/agents/${agentId}/inbox` : null;
    },
    hiveTicketPrefix: () => startupSnapshots.get('config').then((c) => (typeof c?.ticketPrefix === 'string' ? c.ticketPrefix : '')).catch(() => ''),
    getContextTrigger: () => req('/api/v1/context-trigger').then((r) => (r && typeof r === 'object' ? r : {})),
    setContextTrigger: (cfg) => req('/api/v1/context-trigger', { method: 'POST', body: JSON.stringify(cfg || {}) }).then((r) => r || { ok: false }),
    onContextTrigger: () => () => {},
    historyPage: async (arg = {}) => {
      const params = new URLSearchParams();
      if (typeof arg === 'string') params.set('agentId', arg);
      else if (arg && typeof arg === 'object') {
        if (arg.agentId) params.set('agentId', arg.agentId);
        if (arg.limit) params.set('limit', String(arg.limit));
        if (typeof arg.after === 'number') params.set('after', String(arg.after));
        if (typeof arg.before === 'number') params.set('before', String(arg.before));
      }
      const qs = params.toString();
      const res = await req(`/api/v1/history/page${qs ? `?${qs}` : ''}`).catch(() => null);
      return res && res.ok ? res : { ok: true, fileId: 'empty', start: 0, end: 0, atStart: true, live: true, items: [], hasMore: false };
    },
    textSearch: (q) => req(`/api/v1/hive/search?q=${encodeURIComponent(q)}`).then((r) => {
      if (r && typeof r.ok === 'boolean') return r;
      if (!Array.isArray(r)) return { ok: false, results: [], error: 'search failed' };
      return {
        ok: true,
        results: r.map((h) => ({
          source: h.source ?? h.file ?? '',
          line: h.line ?? 0,
          excerpt: h.excerpt ?? h.snippet ?? '',
        })),
      };
    }),
    controlSnapshot: (agentId) => req(`/api/v1/control/${encodeURIComponent(agentId || 'god')}/snapshot`),
    controlGateTool: (agentId, tool, on) => req('/api/v1/control/gate-tool', {
      method: 'POST', body: JSON.stringify({ agentId, tool, on: !!on }),
    }),
    controlToolMode: (agentId, tool, mode) => req('/api/v1/control/tool-mode', {
      method: 'POST', body: JSON.stringify({ agentId, tool, mode }),
    }),
    controlToolDecision: (agentId, id, decision) => req(
      `/api/v1/control/${encodeURIComponent(agentId)}/approvals/${encodeURIComponent(id)}`,
      { method: 'POST', body: JSON.stringify({ decision }) },
    ),
    controlPause: (agentId, on = true) => req('/api/v1/control/pause', { method: 'POST', body: JSON.stringify({ agentId, on: typeof on === 'boolean' ? on : true }) }).then((r) => r?.snapshot ?? null),
    controlAutoDelivery: (agentId, paused = true) => req('/api/v1/control/auto-delivery', { method: 'POST', body: JSON.stringify({ agentId, on: !!paused }) }).then((r) => r?.snapshot ?? null),
    controlResume: (agentId) => req('/api/v1/control/resume', { method: 'POST', body: JSON.stringify({ agentId }) }).then((r) => r?.snapshot ?? null),
    controlSteer: (agentId, text) => req('/api/v1/control/steer', { method: 'POST', body: JSON.stringify({ agentId, text }) }).then((r) => r?.snapshot ?? null),
    controlHalt: (agentId) => req('/api/v1/control/halt', { method: 'POST', body: JSON.stringify({ agentId: agentId || 'god' }) }).then((r) => r?.snapshot ?? null),
    controlUnhalt: (agentId) => req('/api/v1/control/unhalt', { method: 'POST', body: JSON.stringify({ agentId: agentId || 'god' }) }).then((r) => r?.snapshot ?? null),
    breakerSnapshot: () => req('/api/v1/breaker/snapshot').then((r) => (Array.isArray(r) ? r : [])).catch(() => []),
    breakerSetState: (state) => req('/api/v1/breaker/state', { method: 'POST', body: JSON.stringify(state || {}) }).then((r) => r || { ok: false }),

    // FS & Git
    listDir: (root, rel = '') => req('/api/v1/fs/list', { method: 'POST', body: JSON.stringify({ root, rel }) }),
    readFile: (root, rel) => req('/api/v1/fs/read', { method: 'POST', body: JSON.stringify({ root, rel }) }),
    readBinary: async (root, rel) => {
      const r = await req('/api/v1/fs/read-binary', { method: 'POST', body: JSON.stringify({ root, rel }) });
      if (!r || !r.ok) return r || { ok: false, error: 'read failed' };
      if (typeof r.base64 === 'string' && !(r.bytes instanceof Uint8Array)) {
        const bin = atob(r.base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return { ...r, bytes };
      }
      return r;
    },
    writeFile: (root, rel, content) => req('/api/v1/fs/write', { method: 'POST', body: JSON.stringify({ root, rel, content }) }),
    searchFiles: (root, query, opts) => req('/api/v1/fs/search', { method: 'POST', body: JSON.stringify({ root, query, opts }) }),
    makeDir: (root, rel) => req('/api/v1/fs/mkdir', { method: 'POST', body: JSON.stringify({ root, rel }) }),
    createFile: (root, rel) => req('/api/v1/fs/create', { method: 'POST', body: JSON.stringify({ root, rel }) }),
    renamePath: (root, from, to) => req('/api/v1/fs/rename', { method: 'POST', body: JSON.stringify({ root, from, to }) }),
    trashPath: (root, rel) => req('/api/v1/fs/trash', { method: 'POST', body: JSON.stringify({ root, rel }) }),
    statAbs: (path) => req('/api/v1/fs/stat-abs', { method: 'POST', body: JSON.stringify({ path }) }),
    ideDirty: (unsaved, openFiles) => req('/api/v1/ide/dirty', { method: 'POST', body: JSON.stringify({ unsaved: unsaved || 0, openFiles: Array.isArray(openFiles) ? openFiles : [] }) }),
    ideHandoff: async () => {
      const stored = readIdeStoredState();
      const [ide, roster] = await Promise.all([
        stored?.handoff ? Promise.resolve(null) : req('/api/v1/ide/state').catch(() => null),
        startupSnapshots.get('roster').catch(() => null),
      ]);
      let handoff = stored?.handoff || null;
      if (!handoff) {
        const openFiles = Array.isArray(ide?.openFiles) ? ide.openFiles : [];
        handoff = openFiles.length > 0 ? { path: openFiles[0] } : null;
      }
      const agents = Array.isArray(roster?.agents) ? roster.agents : [];
      return { handoff, agents };
    },
    ideOwnerOffice: () => Promise.resolve(null),
    ideCloseWithoutSaving: () => Promise.resolve({ ok: true }),
    chooseFolder: async (opts) => {
      const mode = opts?.mode || 'workspace';
      const data = await req('/api/v1/workspaces/list').catch(() => null);
      const folders = mode === 'workspace' && Array.isArray(data?.folders) ? data.folders : [];
      const home = data?.harnessHome || '~/HarnessAgents';
      const projectRoot = mode === 'workspace' ? data?.projectRoot : null;
      const suggestedRoot = projectRoot || (mode === 'floor' ? data?.mountedHome : null) || data?.suggestedRoot || '~';
      const parentOf = (p) => {
        const clean = String(p || '').replace(/[\\/]+$/, '');
        const idx = Math.max(clean.lastIndexOf('/'), clean.lastIndexOf('\\'));
        return idx > 0 ? clean.slice(0, idx) : '/';
      };
      const normPath = (p) => String(p || '').replace(/[\\/]+$/, '');
      const sameOrInside = (candidate, parent) => {
        const a = normPath(candidate);
        const b = normPath(parent);
        if (!a || !b) return false;
        return a === b || a.startsWith(b + '/') || a.startsWith(b + '\\');
      };
      const isAppDataWorkspace = (candidate) => {
        const a = normPath(candidate);
        const h = normPath(data?.harnessHome);
        if (!a || !h) return false;
        if (a === h || a === `${h}/hive` || a === `${h}/projects` || a === `${h}/hive/projects`) return true;
        if (sameOrInside(a, `${h}/worktrees`) || sameOrInside(a, `${h}/roster-backups`) || sameOrInside(a, `${h}/.palace-stage`)) return true;
        if (sameOrInside(a, `${h}/hive`) && !sameOrInside(a, `${h}/hive/projects`)) return true;
        return false;
      };
      const resolveInputPath = (val) => {
        if (val.startsWith('/') || val.startsWith('~') || /^[A-Za-z]:[\\/]/.test(val)) return val;
        if (mode === 'workspace') {
          return `${normPath(home)}/hive/projects/${val.replace(/^[\\/]+/, '')}`;
        }
        if (mode === 'floor') {
          const base = data?.harnessHome ? parentOf(data.harnessHome) : '~';
          return `${normPath(base)}/${val.replace(/^[\\/]+/, '')}`;
        }
        return `~/${val.replace(/^[\\/]+/, '')}`;
      };
      return new Promise((resolve) => {
        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(12,12,16,0.68);display:flex;align-items:center;justify-content:center;padding:16px;font-family:var(--cth-font-ui,system-ui,sans-serif);';
        const card = document.createElement('div');
        card.style.cssText = 'width:min(560px,100%);background:var(--cth-paper-100,#f6f4ef);color:var(--cth-ink-900,#1d1b18);border:1px solid var(--cth-ink-300,#c8c2b6);border-radius:10px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.35);display:flex;flex-direction:column;gap:12px;';

        const header = document.createElement('div');
        header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';
        const title = document.createElement('div');
        title.textContent = mode === 'floor'
          ? 'Select or Create Floor Folder'
          : mode === 'dir'
            ? 'Select or Create Folder'
            : 'Select or Create Project Folder';
        title.style.cssText = 'font-weight:600;font-size:14px;';
        header.appendChild(title);

        let viewMode = 'projects';
        let browseDir = suggestedRoot;
        const viewSwitch = document.createElement('div');
        viewSwitch.style.cssText = 'display:inline-flex;gap:2px;padding:2px;border-radius:7px;border:1px solid var(--cth-ink-300,#c8c2b6);background:var(--cth-cream-200,#ece6d8);';
        const mkTab = (id, label) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = label;
          b.style.cssText = 'padding:3px 9px;border-radius:5px;border:none;font-size:11.5px;font-weight:500;cursor:pointer;';
          b.onclick = () => {
            viewMode = id;
            renderView();
          };
          return b;
        };
        const projectsTab = mode === 'workspace' ? mkTab('projects', 'Projects') : null;
        const browseTab = mkTab('browse', 'Browse folders');
        if (projectsTab) viewSwitch.appendChild(projectsTab);
        viewSwitch.appendChild(browseTab);
        header.appendChild(viewSwitch);
        card.appendChild(header);

        const hint = document.createElement('div');
        hint.textContent = mode === 'floor'
          ? `Enter a folder path or new floor name outside ${home} (e.g. ~/Floor2 or /path/to/floor2):`
          : mode === 'dir'
            ? 'Enter an existing writable folder path or a new folder path (e.g. ~/duman-backups):'
            : projectRoot
              ? `Choose or create a project under ${projectRoot}.`
              : 'Pick a detected project folder, browse your computer, or enter a path / new project name:';
        hint.style.cssText = 'font-size:12px;opacity:0.78;line-height:1.4;';
        card.appendChild(hint);

        const input = document.createElement('input');
        input.type = 'text';
        input.value = mode === 'workspace' ? (opts?.defaultPath || '') : (opts?.defaultPath || '');
        input.placeholder = mode === 'floor'
          ? `${parentOf(home)}/floor-2 or ~/Floor2`
          : mode === 'dir'
            ? '~/duman-backups or /path/to/backups'
            : `${suggestedRoot}/my-project or my-project`;
        input.style.cssText = 'width:100%;box-sizing:border-box;padding:8px 10px;border-radius:6px;border:1px solid var(--cth-ink-300,#c8c2b6);background:var(--cth-cream-100,#fff);color:inherit;font-family:var(--cth-font-mono,monospace);font-size:12px;';
        card.appendChild(input);

        const listBox = document.createElement('div');
        listBox.style.cssText = 'display:flex;flex-direction:column;gap:6px;';
        card.appendChild(listBox);

        const errEl = document.createElement('div');
        errEl.style.cssText = 'font-size:12px;color:#b42318;display:none;';
        card.appendChild(errEl);

        const actions = document.createElement('div');
        actions.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;margin-top:4px;';

        const cancelBtn = document.createElement('button');
        cancelBtn.type = 'button';
        cancelBtn.textContent = 'Cancel';
        cancelBtn.style.cssText = 'padding:6px 12px;border-radius:6px;border:1px solid var(--cth-ink-300,#c8c2b6);background:transparent;color:inherit;cursor:pointer;font-size:12px;';

        const okBtn = document.createElement('button');
        okBtn.type = 'button';
        okBtn.textContent = 'Use / Create Folder';
        okBtn.style.cssText = 'padding:6px 12px;border-radius:6px;border:none;background:var(--cth-ink-900,#1d1b18);color:var(--cth-cream-100,#fff);cursor:pointer;font-size:12px;font-weight:500;';

        let settled = false;
        const done = (res) => {
          if (settled) return;
          settled = true;
          window.removeEventListener('keydown', onKey, true);
          overlay.remove();
          resolve(res);
        };
        const submit = async () => {
          errEl.style.display = 'none';
          const raw = input.value.trim();
          if (!raw) {
            errEl.textContent = 'Enter or select a folder path.';
            errEl.style.display = 'block';
            return;
          }
          const val = resolveInputPath(raw);
          if (mode === 'floor' && data?.harnessHome && sameOrInside(val, data.harnessHome)) {
            errEl.textContent = `Pick a separate folder outside Main Office (${data.harnessHome}), e.g. ${parentOf(data.harnessHome)}/Floor2.`;
            errEl.style.display = 'block';
            return;
          }
          if (mode === 'workspace' && isAppDataWorkspace(val)) {
            errEl.textContent = `Pick a real project folder rather than the app's data folder (${home}).`;
            errEl.style.display = 'block';
            return;
          }
          okBtn.disabled = true;
          const endpoint = mode === 'workspace' ? '/api/v1/workspaces/ensure' : '/api/v1/config/ensure-home';
          const ensured = await req(endpoint, {
            method: 'POST',
            body: JSON.stringify({ path: val }),
          }).catch(() => null);
          okBtn.disabled = false;
          if (ensured?.ok && ensured.path) {
            if (mode === 'floor' && data?.harnessHome && sameOrInside(ensured.path, data.harnessHome)) {
              errEl.textContent = `Pick a separate folder outside Main Office (${data.harnessHome}), e.g. ${parentOf(data.harnessHome)}/Floor2.`;
              errEl.style.display = 'block';
              return;
            }
            if (mode === 'workspace' && isAppDataWorkspace(ensured.path)) {
              errEl.textContent = `Pick a real project folder rather than the app's data folder (${home}).`;
              errEl.style.display = 'block';
              return;
            }
            done({ ok: true, path: ensured.path });
          } else {
            errEl.textContent = ensured?.error || 'Could not resolve folder path.';
            errEl.style.display = 'block';
          }
        };

        const renderProjects = () => {
          const q = input.value.trim().toLowerCase();
          const matched = folders.filter((f) => !q || f.toLowerCase().includes(q));
          const listLabel = document.createElement('div');
          listLabel.textContent = matched.length ? 'Detected project folders' : 'No matching detected projects — enter a full path or new project name above';
          listLabel.style.cssText = 'font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;opacity:0.65;';
          listBox.appendChild(listLabel);
          if (!matched.length) return;
          const list = document.createElement('div');
          list.style.cssText = 'max-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;';
          for (const f of matched) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = f;
            btn.style.cssText = 'text-align:left;padding:6px 8px;border-radius:6px;border:1px solid var(--cth-ink-300,#d5cfc3);background:var(--cth-cream-100,#fff);color:inherit;font-family:var(--cth-font-mono,monospace);font-size:11.5px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
            btn.onclick = () => {
              input.value = f;
              void submit();
            };
            list.appendChild(btn);
          }
          listBox.appendChild(list);
        };

        let browseSeq = 0;
        const renderBrowse = async () => {
          const seq = ++browseSeq;
          const loading = document.createElement('div');
          loading.textContent = 'Reading folders…';
          loading.style.cssText = 'font-size:12px;opacity:0.65;padding:6px 0;';
          listBox.appendChild(loading);
          const query = new URLSearchParams({ path: browseDir, project: String(!!projectRoot) });
          const res = await req(`/api/v1/workspaces/browse?${query}`).catch(() => null);
          if (seq !== browseSeq || viewMode !== 'browse') return;
          listBox.innerHTML = '';
          if (!res?.ok) {
            const msg = document.createElement('div');
            msg.textContent = res?.error || 'Could not browse folder.';
            msg.style.cssText = 'font-size:12px;opacity:0.7;';
            listBox.appendChild(msg);
            return;
          }
          const bar = document.createElement('div');
          bar.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:11.5px;';
          if (res.parent) {
            const upBtn = document.createElement('button');
            upBtn.type = 'button';
            upBtn.textContent = '↑ Up';
            upBtn.style.cssText = 'padding:3px 8px;border-radius:6px;border:1px solid var(--cth-ink-300,#c8c2b6);background:var(--cth-cream-100,#fff);color:inherit;cursor:pointer;font-size:11.5px;flex-shrink:0;';
            upBtn.onclick = () => {
              browseDir = res.parent;
              void renderBrowse();
            };
            bar.appendChild(upBtn);
          }
          const curPath = document.createElement('span');
          curPath.textContent = res.path;
          curPath.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:var(--cth-font-mono,monospace);opacity:0.8;';
          bar.appendChild(curPath);
          const pickCur = document.createElement('button');
          pickCur.type = 'button';
          pickCur.textContent = 'Select this';
          pickCur.style.cssText = 'padding:3px 8px;border-radius:6px;border:1px solid var(--cth-ink-300,#c8c2b6);background:var(--cth-cream-200,#ece6d8);color:inherit;cursor:pointer;font-size:11.5px;font-weight:500;flex-shrink:0;';
          pickCur.onclick = () => {
            input.value = res.path;
            void submit();
          };
          bar.appendChild(pickCur);
          listBox.appendChild(bar);

          const list = document.createElement('div');
          list.style.cssText = 'max-height:200px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;';
          for (const d of (res.dirs || [])) {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex;align-items:center;gap:6px;';
            const openBtn = document.createElement('button');
            openBtn.type = 'button';
            openBtn.textContent = d.isGit ? `${d.name}  (git)` : d.name;
            openBtn.style.cssText = 'flex:1;min-width:0;text-align:left;padding:6px 8px;border-radius:6px;border:1px solid var(--cth-ink-300,#d5cfc3);background:var(--cth-cream-100,#fff);color:inherit;font-family:var(--cth-font-mono,monospace);font-size:11.5px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
            openBtn.onclick = () => {
              browseDir = d.path;
              input.value = d.path;
              void renderBrowse();
            };
            const useBtn = document.createElement('button');
            useBtn.type = 'button';
            useBtn.textContent = 'Select';
            useBtn.style.cssText = 'padding:5px 9px;border-radius:6px;border:1px solid var(--cth-ink-300,#c8c2b6);background:transparent;color:inherit;cursor:pointer;font-size:11.5px;flex-shrink:0;';
            useBtn.onclick = () => {
              input.value = d.path;
              void submit();
            };
            row.appendChild(openBtn);
            row.appendChild(useBtn);
            list.appendChild(row);
          }
          if (!res.dirs?.length) {
            const empty = document.createElement('div');
            empty.textContent = 'No subfolders here.';
            empty.style.cssText = 'font-size:12px;opacity:0.65;padding:4px 0;';
            list.appendChild(empty);
          }
          listBox.appendChild(list);
        };

        const renderView = () => {
          if (projectsTab) {
            projectsTab.style.background = viewMode === 'projects' ? 'var(--cth-cream-50,#fff)' : 'transparent';
            projectsTab.style.color = viewMode === 'projects' ? 'var(--cth-ink-900,#1d1b18)' : 'var(--cth-ink-500,#6b5878)';
          }
          browseTab.style.background = viewMode === 'browse' ? 'var(--cth-cream-50,#fff)' : 'transparent';
          browseTab.style.color = viewMode === 'browse' ? 'var(--cth-ink-900,#1d1b18)' : 'var(--cth-ink-500,#6b5878)';
          listBox.innerHTML = '';
          if (viewMode === 'projects' && mode === 'workspace') renderProjects();
          else void renderBrowse();
        };

        if (mode !== 'workspace') viewMode = 'browse';
        input.addEventListener('input', () => {
          if (viewMode === 'projects' && mode === 'workspace') renderView();
        });
        renderView();
        const onKey = (ev) => {
          if (ev.key === 'Escape') {
            ev.preventDefault();
            ev.stopPropagation();
            done({ ok: false, error: 'cancelled' });
          } else if (ev.key === 'Enter' && document.activeElement === input) {
            ev.preventDefault();
            void submit();
          }
        };
        cancelBtn.onclick = () => done({ ok: false, error: 'cancelled' });
        okBtn.onclick = () => void submit();
        overlay.onclick = (ev) => {
          if (ev.target === overlay) done({ ok: false, error: 'cancelled' });
        };
        window.addEventListener('keydown', onKey, true);

        actions.appendChild(cancelBtn);
        actions.appendChild(okBtn);
        card.appendChild(actions);
        overlay.appendChild(card);
        document.body.appendChild(overlay);
        input.focus();
        input.select();
      });
    },
    onCompactAsked: (fn) => addListener('hive:compactAsked', fn),
    toolsStatus: () => req('/api/v1/tools/status'),
    hiveTheme: () => startupSnapshots.get('config').then((c) => c?.officeTheme ?? null),
    setHiveTheme: (_home, officeTheme) => req('/api/v1/config', { method: 'PATCH', body: JSON.stringify({ officeTheme }) }).then((c) => ({ ok: !!c })),
    teamsSetBossName: async (name) => {
      const trimmed = typeof name === 'string' ? name.trim() : '';
      if (!trimmed) return { ok: false, error: 'invalid', detail: 'Name required' };
      agentNames.set('god', trimmed);
      const updated = await req('/api/v1/config', {
        method: 'PATCH',
        body: JSON.stringify({ godName: trimmed }),
      });
      await req('/api/v1/hive/agent/rename', {
        method: 'POST',
        body: JSON.stringify({ id: 'god', value: trimmed }),
      }).catch(() => null);
      return updated ? { ok: true, saved: true } : { ok: false, error: 'failed' };
    },
    teamsSetName: () => Promise.resolve({ ok: true, offline: true }),
    hiveRenameAgent: (id, value) => req('/api/v1/hive/agent/rename', { method: 'POST', body: JSON.stringify({ id, value }) }).then((r) => r || { ok: false }),
    hivePatchAgentRole: (id, value) => req('/api/v1/hive/agent/role', { method: 'POST', body: JSON.stringify({ id, value }) }).then((r) => r || { ok: false }),
    hivePatchAgentGoal: (id, value) => req('/api/v1/hive/agent/goal', { method: 'POST', body: JSON.stringify({ id, value }) }).then((r) => r || { ok: false }),
    hivePatchAgentLook: (id, look) => req('/api/v1/hive/agent/look', { method: 'POST', body: JSON.stringify({ id, look }) }).then((r) => r || { ok: false }),
    hiveSetAgentHold: (id, value) => req('/api/v1/hive/agent/hold', { method: 'POST', body: JSON.stringify({ id, value: !!value }) }).then((r) => r || { ok: false }),
    hiveSetArchived: (id, value) => req('/api/v1/hive/agent/archived', { method: 'POST', body: JSON.stringify({ id, value: !!value }) }).then((r) => r || { ok: false }),
    reportFloorState: () => Promise.resolve({ ok: true }),
    cliMissingState: (id) => Promise.resolve(missingCliByPty.get(id) ?? null),
    cliSetupState: () => Promise.resolve(null),
    codexHeldFolders: () => Promise.resolve(null),
    gitIsRepo: (cwd) => req(`/api/v1/git/is-repo?cwd=${encodeURIComponent(cwd)}`),
    gitMainRepo: (cwd) => req(`/api/v1/git/main-repo?cwd=${encodeURIComponent(cwd)}`),
    gitBranch: (cwd) => req(`/api/v1/git/branch?cwd=${encodeURIComponent(cwd)}`),
    gitStatus: (cwd) => req(`/api/v1/git/status?cwd=${encodeURIComponent(cwd)}`),
    gitLog: (cwd, n) => req(`/api/v1/git/log?cwd=${encodeURIComponent(cwd)}${n ? `&n=${n}` : ''}`),
    gitBranches: (cwd) => req(`/api/v1/git/branches?cwd=${encodeURIComponent(cwd)}`),
    gitAheadBehind: (cwd) => req(`/api/v1/git/ahead-behind?cwd=${encodeURIComponent(cwd)}`),
    gitDiff: (cwd, relPath) => req(`/api/v1/git/diff?cwd=${encodeURIComponent(cwd)}&relPath=${encodeURIComponent(relPath)}`),
    gitWorktrees: (cwd) => req(`/api/v1/git/worktrees?cwd=${encodeURIComponent(cwd)}`),
    gitCheckout: (cwd, ref, detach = false) => req('/api/v1/git/checkout', { method: 'POST', body: JSON.stringify({ cwd, ref, detach: !!detach }) }),
    gitLogGraph: (cwd, n = 200, skip = 0) => req(`/api/v1/git/log-graph?cwd=${encodeURIComponent(cwd)}&n=${n}&skip=${skip}`).then((r) => r || { error: 'request failed' }),
    gitCommitFiles: (cwd, sha) => req(`/api/v1/git/commit-files?cwd=${encodeURIComponent(cwd)}&sha=${encodeURIComponent(sha)}`).then((r) => r || { error: 'request failed' }),
    gitShowFile: (cwd, rev, relPath) => req(`/api/v1/git/show-file?cwd=${encodeURIComponent(cwd)}&rev=${encodeURIComponent(rev)}&relPath=${encodeURIComponent(relPath)}`).then((r) => r || { ok: false, error: 'request failed' }),
    gitCompareRefs: (cwd, base, head, mode = 'three') => req(`/api/v1/git/compare-refs?cwd=${encodeURIComponent(cwd)}&base=${encodeURIComponent(base)}&head=${encodeURIComponent(head)}&mode=${encodeURIComponent(mode)}`).then((r) => r || { error: 'request failed' }),
    listOwnedWorktrees: () => req('/api/v1/worktrees/list').then((r) => (Array.isArray(r) ? r : [])),
    worktreeSize: (path) => req('/api/v1/worktrees/size', { method: 'POST', body: JSON.stringify({ path }) }),
    removeOwnedWorktree: (path, confirmed = false) => req('/api/v1/worktrees/remove', { method: 'POST', body: JSON.stringify({ path, confirmed: !!confirmed }) }).then((r) => r || { ok: false, error: 'request failed' }),
    worktreeWork: (path, baseBranch) => req('/api/v1/worktrees/work', { method: 'POST', body: JSON.stringify({ path, baseBranch }) }).then((r) => r || { known: false, uncommitted: 0, unmerged: 0, base: baseBranch || 'main' }),
    folderState: (path) => req('/api/v1/fs/folder-state', { method: 'POST', body: JSON.stringify({ path }) }).then((r) => r || { exists: false, empty: true, path }),
    floorProbe: async (paths) => {
      const list = Array.isArray(paths) ? paths : [];
      const cfg = await startupSnapshots.get('config').catch(() => null);
      const currentHome = String(cfg?.harnessHome || '').replace(/\/+$/, '');
      return Promise.all(list.map(async (p) => {
        const norm = String(p || '').replace(/\/+$/, '');
        const st = await req('/api/v1/fs/stat-abs', { method: 'POST', body: JSON.stringify({ path: p }) }).catch(() => null);
        const state = norm && currentHome && norm === currentHome ? 'current' : st?.isDir ? 'free' : 'missing';
        return { path: p, exists: !!st?.exists, isDir: !!st?.isDir, state, lock: null };
      }));
    },
    floorOpen: async ({ harnessHome } = {}) => {
      if (!harnessHome) return { ok: false, refusal: 'invalid', lock: null };
      const res = await req('/api/v1/floor/switch', { method: 'POST', body: JSON.stringify({ harnessHome }) });
      if (!res?.ok) return res || { ok: false, refusal: 'spawn-failed' };
      if (typeof res.epoch === 'number') resetEpoch = res.epoch;
      clearLocalStorageAndReload();
      return { ok: true };
    },
    resolveSessionCwd: (sessionId) => (
      sessionId
        ? req(`/api/v1/usage/resolve-session?sessionId=${encodeURIComponent(sessionId)}`).then((r) => r?.cwd ?? null).catch(() => null)
        : Promise.resolve(null)
    ),
    copyToClipboard: async (text) => {
      const value = String(text ?? '');
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          return { ok: true };
        }
      } catch {}
      try {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        const copied = document.execCommand('copy');
        ta.remove();
        return copied ? { ok: true } : { ok: false, error: 'copy failed' };
      } catch (e) {
        return { ok: false, error: String(e) };
      }
    },
    readClipboard: async () => {
      try {
        return navigator.clipboard?.readText ? await navigator.clipboard.readText() : '';
      } catch {
        return '';
      }
    },
    openExternal: async (url) => {
      if (typeof url === 'string' && /^https?:\/\//i.test(url)) {
        window.open(url, '_blank', 'noopener,noreferrer');
        return { ok: true };
      }
      return { ok: false, error: 'unsupported url' };
    },
    revealPath: (p) => {
      void baseApi.copyToClipboard(String(p ?? ''));
      return Promise.resolve({ ok: true, copied: true, path: p });
    },
    revealDamagedFile: (p) => {
      void baseApi.copyToClipboard(String(p ?? ''));
      return Promise.resolve({ ok: true, copied: true, path: p });
    },
    openTerminalAt: () => Promise.resolve({ ok: false, error: 'External terminal launch is desktop-only' }),
    openHtmlInBrowser: async (path) => {
      if (!path) return { ok: false, error: 'missing path' };
      window.open(`/api/v1/fs/raw?path=${encodeURIComponent(path)}`, '_blank', 'noopener,noreferrer');
      return { ok: true };
    },
    localOpenProjectFile: () => Promise.resolve({ ok: false, code: 'desktop_only', error: 'Desktop-only action' }),
    githubIssues: (repo) => req(`/api/v1/github/issues${repo ? `?repo=${encodeURIComponent(repo)}` : ''}`).then((r) => r || { ok: false, issues: [], error: 'request failed' }),

    // Usage, Memory, KG, Catalog
    agentUsage: (cwd, sessionId) => req(`/api/v1/usage/agent?cwd=${encodeURIComponent(cwd)}${sessionId ? `&sessionId=${encodeURIComponent(sessionId)}` : ''}`),
    agentContext: (agentId) => req(`/api/v1/hive/context/${encodeURIComponent(agentId)}`).then((r) => r?.context?.tokens ?? null),
    agentContextLimit: (agentId) => req(`/api/v1/hive/context/${encodeURIComponent(agentId)}`).then((r) => r?.context?.limit ?? null),
    setTokenLimit: (agentId, limit) => req('/api/v1/config/token-limit', { method: 'POST', body: JSON.stringify({ agentId, limit }) }),
    memoryStatus: () => req('/api/v1/memory/status'),
    hiveMemory: (agentId) => req(`/api/v1/memory/${encodeURIComponent(agentId)}`).then((r) => r?.content ?? ''),
    memoryAutomation: () => req('/api/v1/memory/automation'),
    memoryReflectNow: () => req('/api/v1/memory/reflect', { method: 'POST', body: '{}' }),
    memoryMineNow: () => req('/api/v1/memory/mine', { method: 'POST', body: '{}' }),
    memoryWakeUp: (wing) => req('/api/v1/memory/wake-up' + (wing ? '?' + new URLSearchParams({ wing }) : '')),
    searchMemory: async (q, scope) => {
      const query = new URLSearchParams({ q });
      if (typeof scope === 'number') query.set('limit', scope);
      if (typeof scope === 'string' && scope.startsWith('cloud:')) return { ok: false, output: '', error: 'Memory search is unavailable for this office.' };
      if (typeof scope === 'string') query.set('wing', scope);
      const semantic = await req('/api/v1/memory/meaning?' + query).catch(() => null);
      if (semantic?.ok && semantic.output.trim()) return semantic;
      const hits = await req('/api/v1/memory/search?' + query);
      if (!Array.isArray(hits)) return { ok: false, output: '', error: 'Memory search failed.' };
      const output = hits.map((hit) => `[${hit.agentId || 'memory'}:${hit.line ?? 0}] ${hit.snippet || ''}`).join('\n');
      return { ok: true, output, hits };
    },
    antigravitySignInStart: () => req('/api/v1/sign-in/antigravity', { method: 'POST', body: '{}' }),
    antigravitySignInStatus: (id) => req('/api/v1/sign-in/antigravity/' + encodeURIComponent(id)),
    antigravitySignInSubmit: (id, code) => req('/api/v1/sign-in/antigravity/' + encodeURIComponent(id), { method: 'POST', body: JSON.stringify({ code }) }),
    antigravitySignInCancel: (id) => req('/api/v1/sign-in/antigravity/' + encodeURIComponent(id), { method: 'DELETE' }),
    hiveAnswerQuestion: async (taskId, ref, change) => {
      const ledger = await baseApi.hiveTasks();
      const tasks = Array.isArray(ledger?.tasks) ? ledger.tasks : [];
      const task = tasks.find((t) => t.id === taskId || t.alias === taskId);
      if (!task) return { ok: false, error: 'gone' };
      const qa = Array.isArray(task.humanQA) ? task.humanQA.map((e) => ({ ...e })) : [];
      const idx = qa.findIndex((e) => e && e.q === ref?.q && !e.a && !e.dismissedAt && (!ref?.askedAt || e.askedAt === ref.askedAt));
      if (idx < 0) return { ok: false, error: 'gone' };
      qa[idx] = { ...qa[idx], ...change };
      return baseApi.hivePatchTask(task.id, { humanQA: qa });
    },
    hiveAnswerQuestions: (items) => Promise.all((Array.isArray(items) ? items : []).map((it) => baseApi.hiveAnswerQuestion(it.taskId, it.ref, it.change).then((r) => ({ taskId: it.taskId, ...r })))),
    kgStatus: () => req('/api/v1/kg/status'),
    kgList: () => req('/api/v1/kg/list'),
    kgSearch: (q, limit) => req(`/api/v1/kg/search?q=${encodeURIComponent(q)}${limit ? `&limit=${limit}` : ''}`),
    kgGet: (id) => req(`/api/v1/kg/docs/${encodeURIComponent(id)}`),
    kgRemove: (id) => req(`/api/v1/kg/docs/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    agentTemplates: () => req('/api/v1/templates/pro').then((r) => (Array.isArray(r) ? r : [])),
    projectManagementList: () => req('/api/v1/projects/manage', { cache: 'no-store' }).then((r) => r || { ok: false, error: 'Could not load projects.' }),
    projectManagementDownloadUrl: (key) => `/api/v1/projects/manage/download?format=zip&key=${encodeURIComponent(key)}`,
    projectManagementRemove: (key, action) => req('/api/v1/projects/manage/remove', {
      method: 'POST', body: JSON.stringify({ key, action }),
    }).then((r) => r || { ok: false, error: 'Could not remove the project.' }),
    projectsList: refreshProjects,
    onProjectsChanged: (fn) => addListener(projectsChannel, fn),
    // Derived one-shot event from the backend credit detector. The channel
    // `provider:freeMessagesExhausted` normalizes to `providerFreeMessagesExhausted`,
    // which is what emitLocal dispatches; explicit here for discoverability.
    onProviderFreeMessagesExhausted: (fn) => addListener('providerFreeMessagesExhausted', fn),
    agentTemplateRead: (id) => req(`/api/v1/templates/pro/${encodeURIComponent(id)}`).then((r) => r || { ok: false, error: 'not found' }),
    agentFilePlan: (arg1, arg2) => {
      const payload = (arg1 && typeof arg1 === 'object' && 'file' in arg1 && arg2 === undefined)
        ? arg1
        : { agentId: arg1 || null, file: arg2 };
      return req('/api/v1/agent-file/plan', { method: 'POST', body: JSON.stringify(payload) }).then((r) => r || { ok: false, error: 'plan failed' });
    },
    agentFileSave: async (textOrObj, suggestedName) => {
      try {
        const text = typeof textOrObj === 'string' ? textOrObj : JSON.stringify(textOrObj, null, 2);
        const name = suggestedName || 'agent.agent.json';
        triggerDownload(name, text);
        return { ok: true, fileName: name };
      } catch (e) {
        return { ok: false, error: String(e) };
      }
    },
    agentFileOpen: async () => {
      const picked = await pickLocalFiles({ accept: '.json,.agent.json,application/json', multiple: false, readAs: 'text' });
      if (!picked || !picked.length) return { ok: false, error: 'cancelled' };
      try {
        const f = picked[0];
        const file = JSON.parse(f.text);
        return { ok: true, file, fileName: f.name };
      } catch (e) {
        return { ok: false, error: `Invalid JSON: ${e?.message || e}` };
      }
    },
    agentFileExport: (payload) => req('/api/v1/agent-file/export', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => r || { ok: false, error: 'export failed' }),
    agentFileApply: (payload) => req('/api/v1/agent-file/apply', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => r || { ok: false, error: 'apply failed' }),
    agentFileSkillChoices: (agentId) => req(`/api/v1/agent-file/skill-choices/${encodeURIComponent(agentId)}`).then((r) => (Array.isArray(r) ? r : [])),
    agentTemplateSave: (payload) => req('/api/v1/templates/pro/save', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => r || { ok: false, error: 'save failed' }),
    agentTemplateRemove: (id) => req(`/api/v1/templates/pro/${encodeURIComponent(id)}`, { method: 'DELETE' }).then((r) => r || { ok: false, error: 'remove failed' }),
    kgAddFiles: async () => {
      const picked = await pickLocalFiles({ accept: '.txt,.md,.markdown,.json,.csv,.tsv,.log,.html,.pdf', multiple: true, readAs: 'base64' });
      if (!picked || !picked.length) return { ok: false, error: 'cancelled', cancelled: true, results: [], added: 0 };
      let added = 0;
      const results = [];
      const docs = [];
      const errors = [];
      for (const f of picked) {
        const res = await req('/api/v1/kg/upload', {
          method: 'POST',
          body: JSON.stringify({ fileName: f.name, textBase64: f.base64, title: f.name }),
        }).catch(() => null);
        if (res?.ok) {
          added++;
          results.push({ ok: true, fileName: f.name, docId: res.docId, meta: res.meta });
          docs.push(res.meta);
        } else {
          const err = res?.error || f.name;
          results.push({ ok: false, fileName: f.name, error: err });
          errors.push(err);
        }
      }
      return { ok: added > 0, results, added, docs, errors };
    },
    pathForFile: () => '',
    saveDroppedFile: (name, bytes) => uploadRawBytes(name || 'drop.bin', bytes, 'drops'),
    saveClipboardImage: async () => {
      try {
        if (!navigator.clipboard?.read) return { ok: false, error: 'Clipboard image read unavailable' };
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            const buf = new Uint8Array(await blob.arrayBuffer());
            const ext = imgType.split('/')[1]?.split('+')[0] || 'png';
            return uploadRawBytes(`clipboard-${Date.now()}.${ext}`, buf, 'clipboard');
          }
        }
        return { ok: false, error: 'No image in clipboard' };
      } catch (e) {
        return { ok: false, error: String(e?.message || e) };
      }
    },
    attachFiles: async (want) => {
      const picked = await pickLocalFiles({
        accept: '*/*',
        multiple: true,
        directory: want === 'folders',
        readAs: 'base64',
      });
      if (!picked || !picked.length) return { ok: false, files: [] };
      const files = [];
      let lastError = '';
      for (const f of picked) {
        const res = await req('/api/v1/fs/upload', {
          method: 'POST',
          body: JSON.stringify({ name: f.name, base64: f.base64, scope: 'attachments' }),
        }).catch((e) => ({ ok: false, error: String(e?.message || e) }));
        if (res?.ok && res.path) {
          files.push({ path: res.path, name: f.name || res.name || 'attachment' });
        } else if (res?.error) {
          lastError = res.error;
        }
      }
      return {
        ok: files.length > 0,
        files,
        ...(files.length === 0 && lastError ? { error: lastError } : {}),
      };
    },
    attachToOffice: async (files) => (Array.isArray(files) ? { ok: true, files } : baseApi.attachFiles()),
    importHireFiles: async () => baseApi.attachFiles(),
    hireRunnerReady: () => Promise.resolve({ ok: true, serverOwned: true }),
    onHireRequest: () => () => {},
    hireRequestDone: (reqId, answer) => req('/api/v1/hive/hire-done', { method: 'POST', body: JSON.stringify({ reqId, answer }) }).then((r) => r || { ok: false }),
    changeHome: async (nextPath) => {
      if (!nextPath) return { ok: false, error: 'Path required' };
      const res = await req('/api/v1/floor/switch', { method: 'POST', body: JSON.stringify({ harnessHome: nextPath }) });
      if (!res?.ok) return { ok: false, error: res?.detail || res?.refusal || 'Failed to switch folder' };
      if (typeof res.epoch === 'number') resetEpoch = res.epoch;
      clearLocalStorageAndReload();
      return { ok: true };
    },

    resetAll: async () => {
      try {
        resettingLocally = true;
        const r = await req('/api/v1/reset', { method: 'POST' });
        if (typeof r?.epoch === 'number') resetEpoch = r.epoch;
        clearLocalStorageAndReload();
        return r ?? { ok: true };
      } catch (e) {
        resettingLocally = false;
        return { ok: false, error: String(e) };
      }
    },

    backupStatus: () => req('/api/v1/backups/status'),
    backupSetDir: (path) => req('/api/v1/backups/set-dir', { method: 'POST', body: JSON.stringify({ path: path ?? null }) }),
    backupCreate: (stopFirst = false) => req('/api/v1/backups/create', { method: 'POST', body: JSON.stringify({ stopFirst: !!stopFirst }) }),
    backupImportFile: async (file) => {
      const maxRawBytes = 190 * 1024 * 1024;
      if (file.size > maxRawBytes) {
        return { ok: false, error: 'Archive exceeds 190 MB browser upload limit. Choose its backup folder instead.' };
      }
      const buf = new Uint8Array(await file.arrayBuffer());
      const dataBase64 = arrayBufferToBase64(buf);
      const res = await fetch('/api/v1/backups/import', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: file.name, dataBase64 }),
      });
      if (!res.ok) {
        if (res.status === 413) {
          return { ok: false, error: 'Archive exceeds upload limit. Choose the folder containing this backup instead.' };
        }
        const txt = await res.text().catch(() => '');
        return { ok: false, error: txt || `Import failed (HTTP ${res.status})` };
      }
      return res.json().catch(() => ({ ok: false, error: 'Invalid server response' }));
    },
    backupInspect: (name, targetHome) => req('/api/v1/backups/inspect', {
      method: 'POST',
      body: JSON.stringify({ name, ...(targetHome ? { targetHome } : {}) }),
    }),
    backupRestore: (name, cleanDirty = false, targetHome) => req('/api/v1/backups/restore', {
      method: 'POST',
      body: JSON.stringify({ name, cleanDirty: !!cleanDirty, ...(targetHome ? { targetHome } : {}) }),
    }).then((r) => {
      if (r?.ok) {
        if (typeof r.epoch === 'number') resetEpoch = r.epoch;
        clearLocalStorageAndReload();
      }
      return r || { ok: false, error: 'restore failed' };
    }),
    backupDelete: (name) => req(`/api/v1/backups/${encodeURIComponent(name)}`, { method: 'DELETE' }),
    backupDownloadUrl: (name) => `/api/v1/backups/${encodeURIComponent(name)}/download`,

    // Silenced external/omitted services & safe empty containers
    cloudList: () => Promise.resolve([]),
    officesList: () => Promise.resolve([]),
    cloudSelectedOffice: () => Promise.resolve(null),
    teamsMode: () => Promise.resolve('solo'),
    teamsMembership: () => Promise.resolve(null),
    teamsOrg: () => Promise.resolve(null),
    teamsPolicy: () => Promise.resolve(null),
    teamsConnection: () => Promise.resolve({ state: 'disconnected', reason: 'offline' }),
    teamsRoster: () => Promise.resolve({ ok: false, error: 'offline' }),
    hiveTakeDegraded: () => Promise.resolve([]),
    freeAccount: () => Promise.resolve(null),
    freeSignInPrepare: () => Promise.resolve({ ok: true, skipped: true, url: '', expiresAt: null }),
    freeSignInBegin: () => Promise.resolve({ ok: true, skipped: true, url: '', expiresAt: null }),
    freeSignInPaste: () => Promise.resolve({ ok: false, detail: 'Sign-in is disabled in local mode.' }),
    freeSignInCancel: () => Promise.resolve({ ok: true }),
    freeRegister: () => Promise.resolve({ ok: true, licence: null }),
    signInPrepare: () => Promise.resolve({ ok: true, skipped: true, url: '', expiresAt: null }),
    signInBegin: () => Promise.resolve({ ok: true, skipped: true, url: '', expiresAt: null }),
    connectionsList: () => Promise.resolve([]),
    connectionsGrants: () => Promise.resolve([]),
    connectionsAllAgents: () => Promise.resolve({}),
    soloLicense: () => Promise.resolve({
      key: 'local-pro',
      state: 'healthy',
      renewsAt: null,
      deviceLabel: 'local-web',
      checkedAt: new Date().toISOString(),
      plan: 'pro',
    }),
    proPricing: () => Promise.resolve(null),
    billingSummary: () => Promise.resolve(null),
    updateCurrent: () => Promise.resolve({ state: 'disabled' }),
    slackStatus: () => Promise.resolve({ running: false, disabled: true }),
    slackHistory: () => Promise.resolve([]),
    slackAnswersIn: () => Promise.resolve([]),
    slackAnswerIn: () => Promise.resolve([]),
    webhooksStatus: () => req('/api/v1/webhooks/status').then((r) => r ? {
      ...r,
      url: window.location.origin,
      endpoints: (r.endpoints ?? []).map((entry) => ({
        ...entry,
        url: new URL('/webhooks/' + encodeURIComponent(entry.id), window.location.origin).href,
      })),
    } : { running: false, endpoints: [], port: null }),
    webhookStatus: () => req('/api/v1/webhooks/status').then((r) => r || { running: false, endpoints: [], port: null }),
    webhooksRetry: () => req('/api/v1/webhooks/retry', { method: 'POST', body: '{}' }).then((r) => r || { ok: false }),
    generateWebhookSecret: () => req('/api/v1/webhooks/generate-secret', { method: 'POST', body: '{}' }).then((r) => r?.secret || null),
    telemetrySnapshot: () => req('/api/v1/telemetry/snapshot').catch(() => null),
    telemetryUsage: (agentId) => req(`/api/v1/telemetry/usage${agentId ? `?agentId=${encodeURIComponent(agentId)}` : ''}`).catch(() => null),
    telemetrySpans: () => req('/api/v1/telemetry/spans').then((r) => (Array.isArray(r) ? r : [])).catch(() => []),
    trackMessageSent: () => Promise.resolve(),
    trackFunnel: () => Promise.resolve(),
    usageLimits: () => {
      if (!usageLimitsRequest) {
        usageLimitsRequest = req('/api/v1/usage/limits', {
          cache: 'no-store',
          signal: AbortSignal.timeout(8000),
        }).then((snapshot) => {
          if (!Array.isArray(snapshot?.engines)) throw new Error('Could not read usage limits.');
          return snapshot;
        }).finally(() => { usageLimitsRequest = null; });
      }
      return usageLimitsRequest;
    },
    tokenLimitsView: (agentIds) => req('/api/v1/token-limits/view', { method: 'POST', body: JSON.stringify({ agentIds: Array.isArray(agentIds) ? agentIds : [] }) }).then((r) => r || { office: { limit: null, period: 'day', used: 0, resetsAt: Date.now() }, agents: {} }),
    listWorkers: () => req('/api/v1/workers').then((r) => (r && Array.isArray(r.live) ? r : { live: [], preserved: [], maxWorkers: 4 })),
    workersHistory: () => req('/api/v1/workers/history').then((r) => (
      Array.isArray(r) ? r.map((row, idx) => ({
        id: row.id || `${row.workerId || 'worker'}-${row.endedAt || idx}`,
        workerId: row.workerId || 'worker',
        reqId: row.reqId || row.workerId || '',
        name: row.name || row.workerId || 'Temp',
        job: typeof row.job === 'string' ? row.job : (row.objective || ''),
        firstPrompt: typeof row.firstPrompt === 'string' ? row.firstPrompt : (row.job || ''),
        finalResponse: row.finalResponse || null,
        baseBranch: row.baseBranch || 'main',
        spawnedAt: row.spawnedAt ?? row.endedAt ?? Date.now(),
        endedAt: row.endedAt ?? Date.now(),
        tokensUsed: row.tokensUsed ?? 0,
        tokenCap: row.tokenCap ?? null,
        result: row.result || 'stopped',
        worktree: row.worktree ?? null,
        hasSlack: !!row.hasSlack,
        model: row.model ?? null,
        effort: row.effort ?? null,
        ...row,
      })) : []
    )),
    stopWorker: (workerId) => req(`/api/v1/workers/${encodeURIComponent(workerId)}/stop`, { method: 'POST', body: '{}' }).then((r) => r || { ok: false }),
    listMissions: () => req('/api/v1/missions').then((r) => (Array.isArray(r) ? r : [])),
    saveMissions: (missions) => req('/api/v1/missions', { method: 'POST', body: JSON.stringify(Array.isArray(missions) ? missions : []) }).then((r) => r || { ok: false }),
    listWebhooks: () => req('/api/v1/webhooks/endpoints').then((r) => (Array.isArray(r) ? r.map(webhookForUi) : [])),
    saveWebhooks: (list) => req('/api/v1/webhooks/save', { method: 'POST', body: JSON.stringify(Array.isArray(list) ? list : []) }).then((r) => (Array.isArray(r) ? r.map(webhookForUi) : null)),
    deleteWebhook: (id) => req(`/api/v1/webhooks/endpoints/${encodeURIComponent(id)}`, { method: 'DELETE' }).then(() => req('/api/v1/webhooks/endpoints')).then((r) => Array.isArray(r) ? r.map(webhookForUi) : null),
    telegramSetWebhook: (webhookUrl, token) => req('/api/v1/webhooks/telegram-set', { method: 'POST', body: JSON.stringify({ webhookUrl, token }) }).then((r) => r || { ok: false }),
    listTriggerHistory: () => req('/api/v1/triggers/history').then((r) => (Array.isArray(r) ? r : [])),
    clearTriggerHistory: async (source) => {
      const result = await req('/api/v1/triggers/history', { method: 'DELETE', body: JSON.stringify({ source }) });
      if (!result?.ok) throw new Error('Could not clear trigger history');
    },
    decideTriggerHistory: ({ id, decision, taskId }) => req(`/api/v1/triggers/history/${encodeURIComponent(id)}/decide`, { method: 'POST', body: JSON.stringify({ decision, taskId }) }).then((r) => r?.entry ?? null),
    providerKeyHas: (backend) => req('/api/v1/secrets').then((list) => Array.isArray(list) && list.some((s) => s.keyRef === `apikey:${backend}`)),
    providerKeySet: ({ backend, key }) => req('/api/v1/secrets', { method: 'POST', body: JSON.stringify({ keyRef: `apikey:${backend}`, kind: 'provider', value: key }) }).then((r) => r || { ok: false }),
    providerKeyClear: (backend) => req(`/api/v1/secrets/${encodeURIComponent(`apikey:${backend}`)}`, { method: 'DELETE' }).then((r) => r || { ok: false }),
    customSecretList: () => req('/api/v1/secrets').then((list) => (Array.isArray(list) ? list.filter((s) => s.kind === 'custom').map((s) => s.keyRef) : [])),
    customSecretSet: ({ name, value }) => req('/api/v1/secrets', { method: 'POST', body: JSON.stringify({ keyRef: name, kind: 'custom', value }) }).then((r) => r || { ok: false }),
    customSecretRemove: (name) => req(`/api/v1/secrets/${encodeURIComponent(name)}`, { method: 'DELETE' }).then((r) => r || { ok: false }),
    customSecretApply: (payload) => req('/api/v1/secrets/apply', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => r || { ok: false, code: 'office_unreachable' }),
    integrationsList: () => req('/api/v1/integrations').then((r) => (Array.isArray(r) ? r : [])),
    integrationsSave: (payload) => req('/api/v1/integrations/save', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => r || { ok: false, error: 'request failed' }),
    integrationsRemove: (arg) => {
      const id = typeof arg === 'string' ? arg : arg?.id;
      return id ? req(`/api/v1/integrations/${encodeURIComponent(id)}`, { method: 'DELETE' }).then((r) => r || { ok: false }) : Promise.resolve({ ok: false });
    },
    integrationsTest: (payload) => req('/api/v1/integrations/test', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => r || { ok: false, error: 'request failed' }),
    integrationsActivity: () => req('/api/v1/integrations/activity').then((r) => (Array.isArray(r) ? r : [])),
    integrationsKeyCheckAnswer: () => Promise.resolve({ ok: true }),
    officeThemesList: () => req('/api/v1/themes/office').then((r) => r || { themes: [], bad: [] }),
    officeThemesRead: (id) => req(`/api/v1/themes/office/${encodeURIComponent(id)}`),
    simulationPending: () => req('/api/v1/simulations/pending', { cache: 'no-store' }),
    simulationSeen: (id) => req(`/api/v1/simulations/pending/${encodeURIComponent(id)}/seen`, { method: 'POST' }),
    modelCatalog: (refresh = false, workspace) => req(`/api/v1/catalog/models?refresh=${Boolean(refresh)}${workspace ? `&workspace=${encodeURIComponent(workspace)}` : ""}`)
      .then((result) => result || { catalog: null }),
    workbenchCodeOnly: true,
    themeWorkbenchStart: (input) => workbenchPost('', input),
    themeWorkbenchState: () => req('/api/v1/themes/workbench/jobs'),
    themeWorkbenchLines: (id) => req(`/api/v1/themes/workbench/jobs/${encodeURIComponent(id)}/lines`),
    themeWorkbenchSend: (id, words, attachments) => workbenchPost(`/${encodeURIComponent(id)}/send`, { words, attachments }),
    themeWorkbenchStop: (id) => workbenchPost(`/${encodeURIComponent(id)}/stop`),
    themeWorkbenchClose: (id) => workbenchPost(`/${encodeURIComponent(id)}/close`),
    themeWorkbenchSave: (id, opts) => workbenchPost(`/${encodeURIComponent(id)}/save`, opts),
    themeWorkbenchSaveAndUse: async (id, _office, opts) => {
      const saved = await baseApi.themeWorkbenchSave(id, opts);
      if (!saved.ok) return saved;
      const used = await baseApi.setHiveTheme(null, saved.id);
      return used.ok ? saved : { ok: false, reason: 'The theme was saved, but it could not be applied.' };
    },
    themeWorkbenchCodePreview: (id) => browserThemePreview(`work:${id}`,
      `/api/v1/themes/workbench/jobs/${encodeURIComponent(id)}/preview`),
    codeThemeRun: (id) => browserThemePreview(id,
      `/api/v1/themes/code/${encodeURIComponent(String(id).replace(/^code:/, ''))}/preview`),
    codeThemeImport: async () => {
      const [file] = await pickLocalFiles({ accept: '.zip,application/zip', readAs: 'base64', maxBytes: 600 * 1024 }) || [];
      if (!file) return null;
      const answer = file.base64 === undefined ? { ok: false, why: 'web-size-limit' } :
        await req('/api/v1/themes/code/import', { method: 'POST', body: JSON.stringify({ base64: file.base64 }) });
      return { kind: 'code', answer: answer || { ok: false, why: 'broken' } };
    },
    codeThemeRemove: (id) => req(`/api/v1/themes/code/${encodeURIComponent(String(id).replace(/^code:/, ''))}`, { method: 'DELETE' }),
    codeThemeExport: async (id) => {
      const res = await fetch(`/api/v1/themes/code/${encodeURIComponent(String(id).replace(/^code:/, ''))}/export`);
      if (!res.ok) return { ok: false, why: 'missing' };
      const url = URL.createObjectURL(await res.blob());
      const link = document.createElement('a');
      link.href = url;
      link.download = 'theme.zip';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return { ok: true, path: 'theme.zip' };
    },
    codeThemeList: () => req('/api/v1/themes/code').then((r) => (Array.isArray(r) ? r : [])),
    capabilitiesCatalog: () => req('/api/v1/catalog/capabilities').then((r) => r || { version: 1, entries: [], purposes: [] }),
    capabilitiesCatalogLook: () => req('/api/v1/catalog/capabilities').then((r) => r || { version: 1, entries: [], purposes: [] }),
    capabilitiesInstalled: (body) => req('/api/v1/catalog/capabilities/installed', { method: 'POST', body: JSON.stringify(body || {}) }).then((r) => r || { plugins: [], servers: [], tools: [] }),
    capabilitiesInstall: (entryId, _officeId) => req('/api/v1/capabilities/install', { method: 'POST', body: JSON.stringify({ entryId }) }).then((r) => (
      { ...(r || { ok: false, lines: [] }), output: r?.output ?? r?.lines ?? [] }
    )),
    onCapabilitiesInstallLine: (fn) => addListener('capabilities:installLine', fn),
    onCapabilitiesInstallOutput: (fn) => addListener('capabilities:installLine', fn),
    capabilitiesUnavailable: () => Promise.resolve([]),
    setAgentMcp: (agentId, serverId, value) => req('/api/v1/agents/settings', { method: 'POST', body: JSON.stringify({ agentId, kind: 'mcp', key: serverId, value }) }),
    setAgentSkillOff: (agentId, folder, off) => req('/api/v1/agents/settings', { method: 'POST', body: JSON.stringify({ agentId, kind: 'skillOff', key: folder, value: !!off }) }),
    agentSkillHistory: (agentId) => req(`/api/v1/agents/${encodeURIComponent(agentId)}/skill-history`, { cache: 'no-store' }),
    onAgentSkillHistoryChanged: (fn) => addListener('agent:skillHistoryChanged', fn),
    skillsOffAtLaunch: () => startupSnapshots.get('config').then((c) => c?.agentSkillsOff || {}).catch(() => ({})),
    setAgentCodexMemory: (agentId, on) => req('/api/v1/agents/settings', { method: 'POST', body: JSON.stringify({ agentId, kind: 'codexMemory', value: !!on }) }),
    setAgentBrowser: (agentId, value) => req('/api/v1/agents/settings', { method: 'POST', body: JSON.stringify({ agentId, kind: 'browser', value }) }),
    browserStatus: () => req('/api/v1/browser/status', { cache: 'no-store' }),
    browserInstall: () => req('/api/v1/browser/install', { method: 'POST' }),
    browserOpen: () => req('/api/v1/browser/open', { method: 'POST' }),
    setAgentConnection: () => Promise.resolve({ ok: true }),
    skillsCatalog: () => req('/api/v1/skills/catalog').then((r) => {
      if (r && Array.isArray(r.skills)) return r;
      const list = Array.isArray(r) ? r : [];
      const skills = list.map((s) => (typeof s === 'string'
        ? { name: s, description: '', owner: 'bundled', category: 'general', url: `skill://${s}` }
        : s));
      return { skills, fetchedAt: Date.now(), stale: false };
    }),
    skillsLocal: () => req('/api/v1/skills/local').then((r) => {
      const list = Array.isArray(r) ? r : [];
      return list.map((s) => (typeof s === 'string'
        ? { name: s, description: '', provider: 'shared', scope: 'bundled', path: `skills/${s}` }
        : s));
    }),
    skillsInstall: (url, name, expectedVersion) => req('/api/v1/skills/install', { method: 'POST', body: JSON.stringify({ url, name, expectedVersion }) }).then((r) => r || { ok: false }),
    skillsUninstall: (path) => req('/api/v1/skills/uninstall', { method: 'POST', body: JSON.stringify({ path }) }).then((r) => r || { ok: false }),
    skillsReveal: (path) => {
      void baseApi.copyToClipboard(String(path ?? ''));
      return Promise.resolve({ ok: true, copied: true, path });
    },
    fileShareCreate: async (file) => {
      const res = await fetch('/api/v1/share/upload?' + new URLSearchParams({ name: file.name }), {
        method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: file,
      });
      if (!res.ok) {
        const error = {
          400: 'Choose a file with a valid filename.',
          408: 'The upload timed out. Try again.',
          413: 'Choose a file up to 100 MB.',
          429: 'Other uploads are in progress. Try again in a moment.',
          503: 'Workspace maintenance is in progress. Try again shortly.',
        }[res.status];
        return { ok: false, error: error || 'The file could not be shared.' };
      }
      const result = await res.json();
      if (!result.ok) return result;
      rememberSharePassword(result.share, result.password);
      const share = webShare({ ...result.share, password: result.password });
      emitLocal('share:changed', share);
      return { ok: true, share };
    },
    fileShareFromPath: async (root, rel) => {
      const result = await req('/api/v1/share', {
        method: 'POST',
        body: JSON.stringify({ root, rel }),
      });
      if (!result?.ok) return result || { ok: false, error: 'The file could not be shared.' };
      rememberSharePassword(result.share, result.password);
      const share = webShare({ ...result.share, password: result.password });
      emitLocal('share:changed', share);
      return { ok: true, share, alreadyShared: !!result.alreadyShared };
    },
    fileShareForPath: async (root, rel) => {
      const result = await req('/api/v1/share/for-path', {
        method: 'POST',
        body: JSON.stringify({ root, rel }),
        cache: 'no-store',
      });
      if (!result?.ok) throw new Error('Could not check sharing status.');
      return result.share ? webShare(result.share) : null;
    },
    fileShareProject: async (key) => {
      const result = await req('/api/v1/share/project', {
        method: 'POST',
        body: JSON.stringify({ key }),
      });
      if (!result?.ok) return result || { ok: false, error: 'The project could not be shared.' };
      rememberSharePassword(result.share, result.password);
      const share = webShare({ ...result.share, password: result.password });
      emitLocal('share:changed', share);
      return { ok: true, share };
    },
    fileShareList: () => req('/api/v1/share').then((r) => (Array.isArray(r) ? r.map(webShare) : [])),
    fileShareRevoke: (id) => req(`/api/v1/share/${encodeURIComponent(id)}`, { method: 'DELETE' }).then((r) => {
      if (r?.ok) {
        sharePasswordsById.delete(id);
        emitLocal('share:changed', { revoked: id });
      }
      return r;
    }),
    fileShareStopAll: () => req('/api/v1/share/stop-all', { method: 'POST', body: '{}' }).then((r) => {
      if (r?.ok) {
        sharePasswordsById.clear();
        emitLocal('share:changed', { cleared: true });
      }
      return r || { ok: false };
    }),
    onShareChanged: (fn) => addListener('share:changed', fn),
    fileShareInspect: (paths) => req('/api/v1/share/inspect', { method: 'POST', body: JSON.stringify({ paths: Array.isArray(paths) ? paths : [] }) }).then((r) => (Array.isArray(r) ? r : [])),
    fileShareStatus: () => req('/api/v1/share/status', { method: 'POST', body: '{}' }).then((r) => (Array.isArray(r) ? r : [])),
    wakeAgent: (agentId) => req('/api/v1/hive/wake', { method: 'POST', body: JSON.stringify({ agentId }) }).then((r) => r || { ok: false }),
    hiveWakeRetry: (agentId) => req('/api/v1/hive/wake-retry', { method: 'POST', body: JSON.stringify({ agentId }) }).then((r) => r || { ok: false }),
    hiveWakeText: () => Promise.resolve(null),
    hiveWakeUnconfirmed: (agentId) => req(`/api/v1/hive/wake-unconfirmed/${encodeURIComponent(agentId)}`).then((r) => (Array.isArray(r) ? r : [])),
    hiveSwitchClearGate: () => Promise.resolve('drop'),
    hiveCodexSizeClearText: () => Promise.resolve(null),
    hiveEndedAgents: () => req('/api/v1/hive/ended-agents').then((r) => (Array.isArray(r) ? r : [])).catch(() => []),
    diagnosticsFlow: () => req('/api/v1/diagnostics/flow', { cache: 'no-store' }),
    providersList: () => req('/api/v1/providers', { cache: 'no-store' }),
    recoverAgent: (agentId, payload) => req(`/api/v1/agents/${encodeURIComponent(agentId)}/recover`, {
      method: 'POST',
      body: JSON.stringify(payload || {}),
    }),
    pruneLogs: () => req('/api/v1/diagnostics/prune-logs', { method: 'POST', body: '{}' }),
    onFlowHealth: (fn) => addListener('system:flowHealth', fn),
    voiceTerminal: (ptyId, _rows, lines = 40) => req('/api/v1/pty/screen-lines', { method: 'POST', body: JSON.stringify({ ptyId, lines }) }).then((r) => r || { ok: false, lines: [] }),
    ideAttach: (handoff) => {
      try {
        closingViaAttach = true;
        window.localStorage.removeItem(IDE_ALIVE_KEY);
        writeIdeStoredState({ detached: false, handoff: handoff || null, at: Date.now() });
        ideChannel?.postMessage({ type: 'ide:attached', handoff: handoff || null });
      } catch {}
      return Promise.resolve({ ok: true, attached: true });
    },
    ideDetach: (handoff) => {
      try {
        writeIdeStoredState({ detached: true, handoff: handoff || null, at: Date.now() });
        const win = window.open('/ide.html', 'cth-ide');
        if (!win) {
          writeIdeStoredState({ detached: false, handoff: null, at: Date.now() });
          return Promise.resolve({ ok: false, reason: 'blocked' });
        }
        detachedIdeWin = win;
        try { win.focus(); } catch {}
        ideChannel?.postMessage({ type: 'ide:detach', handoff: handoff || null });
        return Promise.resolve({ ok: true, detached: true });
      } catch {
        return Promise.resolve({ ok: false, reason: 'open-failed' });
      }
    },
    ideSaveDetachedHandoff: (handoff) => {
      if (!isIdeWindowPage || closingViaAttach) return;
      const state = readIdeStoredState();
      if (state?.detached) writeIdeStoredState({ ...state, handoff });
    },
    ideWindowState: () => {
      const st = readIdeStoredState();
      const alive = !!st?.detached && isDetachedIdeAlive();
      if (st?.detached && !alive) {
        writeIdeStoredState({ detached: false, handoff: null, at: Date.now() });
      }
      return Promise.resolve({ detached: alive, open: alive });
    },
    ideOpenIn: (reqData) => {
      if (!isDetachedIdeAlive()) {
        writeIdeStoredState({ detached: false, handoff: null, at: Date.now() });
        return Promise.resolve({ ok: false });
      }
      try {
        ideChannel?.postMessage({ type: 'ide:open', req: reqData || {} });
        detachedIdeWin?.focus?.();
      } catch {}
      return Promise.resolve({ ok: true });
    },
    ideRecall: () => {
      try { ideChannel?.postMessage({ type: 'ide:collect' }); } catch {}
      return Promise.resolve({ ok: true });
    },
    ideAttachedAck: () => {
      try { ideChannel?.postMessage({ type: 'ide:attachedAck' }); } catch {}
      return Promise.resolve({ ok: true });
    },
    ideAgents: (list) => {
      if (Array.isArray(list)) {
        try { ideChannel?.postMessage({ type: 'ide:agents', list }); } catch {}
        return Promise.resolve(list);
      }
      return startupSnapshots.get('roster').then((r) => (Array.isArray(r?.agents) ? r.agents : []));
    },
    heroPayload: () => Promise.resolve({ hero: null }),
    getWindowVisibility: () => Promise.resolve(!document.hidden),
    tourBoot: () => Promise.resolve({ seen: true, step: null }),
    tourSeen: () => {
      try { window.localStorage.setItem('cth.tour.seen', '1'); } catch {}
      return Promise.resolve({ ok: true });
    },
    devNoGod: () => Promise.resolve(false),
    graphicsStatus: () => Promise.resolve({ mode: 'browser', hardwareAcceleration: true, available: true }),
    graphicsRestart: () => Promise.resolve({ ok: true }),
    setGraphicsMode: (mode) => Promise.resolve({ ok: true, mode }),
    cancelClose: () => Promise.resolve({ ok: true }),
    confirmClose: () => Promise.resolve({ ok: true }),
    installCli: () => Promise.resolve({ ok: false, error: 'CLI installer is only available in the desktop app or via terminal' }),
    hiveArchivedAtBoot: () => Promise.resolve([]),
    hiveHeldAtBoot: () => Promise.resolve([]),
    drainPendingHires: () => Promise.resolve([]),
    transcribeStatus: () => startupSnapshots.get('config').then((c) => buildTranscribeStatus(c?.transcribe)).catch(() => buildTranscribeStatus(null)),
    transcribeSetConfig: async (patch) => {
      const cur = await startupSnapshots.get('config').catch(() => null);
      const nextTranscribe = { ...(cur?.transcribe || {}), ...(patch || {}) };
      const updated = await baseApi.updateConfig({ transcribe: nextTranscribe });
      return { ok: !!updated, status: buildTranscribeStatus(updated?.transcribe || nextTranscribe) };
    },
    freeflowSetConfig: () => Promise.resolve({ ok: true }),
    realtimeHasOpenAiKey: () => req('/api/v1/realtime/has-key').then((r) => !!r?.hasKey),
    realtimeMintToken: (p) => req('/api/v1/realtime/mint-token', { method: 'POST', body: JSON.stringify(p || {}) }),
    realtimeAction: () => Promise.resolve({ ok: false, error: 'Realtime actions are disabled in web mode' }),
    realtimeActionConfirm: () => Promise.resolve({ ok: false, error: 'Realtime actions are disabled in web mode' }),
    realtimeDrainCompletions: () => Promise.resolve([]),
    realtimeSetSessionLive: () => Promise.resolve({ ok: true }),
    realtimeWaitFor: () => Promise.resolve({ ok: false, timedOut: true }),
  };

  window.cth = new Proxy(baseApi, {
    get(target, prop) {
      if (prop in target) return target[prop];
      const name = String(prop);
      if (name.startsWith('on') && name.length > 2 && name[2] === name[2].toUpperCase()) {
        const ch = name.slice(2, 3).toLowerCase() + name.slice(3);
        return (fn) => addListener(ch, fn);
      }
    return async () => null;
  },
});
