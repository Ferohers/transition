import { submitVoiceWork } from './src/voice-delegation.js';
import { voiceAction } from './src/voice-actions.js';
import { watchVoiceUpdates } from './src/voice-updates.js';
import { findVoiceTask, readVoiceFloor, readVoiceTasks, resolveVoiceAgent } from './src/voice-facts.js';
import { createQueueSnapshot } from './src/queue-snapshot.js';
import { scrubWakeSpamQueues } from './src/queue-guard.js';
import { createWsClient } from './src/ws-client.js';
import { createStartupSnapshots, loadOfficeStartup } from './src/startup-snapshot.js';
import { createOfficeSnapshot } from './src/office-snapshot.js';
import { createNotificationController } from './src/notifications.js';
import { arrayBufferToBase64, triggerDownload, pickLocalFiles, uploadRawBytes as uploadRawBytesWithReq } from './src/file-dialog.js';
import { openFolderPicker } from './src/folder-picker.js';
import { getLocalSkills, getSkillCatalog, skillInventoryAfterWrite } from './src/api-client.js';

const missingCliByPty = new Map();
const sharePasswordsById = new Map();
const serverSeededPtys = new Set();
let usageLimitsRequest = null;

scrubWakeSpamQueues();

  const queueSnapshot = createQueueSnapshot(
    () => req('/api/v1/queues?groupedOnly=true', { cache: 'no-store' }).then(result => result?.ok ? result.queues : null),
    (queues, event) => {
      window.__mdServerQueues = queues;
      window.__mdSyncServerQueues?.(queues, event);
    },
  );
  let lastHiddenAt = 0;
  const handleTabWake = () => {
    if (typeof document !== 'undefined' && document.hidden) {
      lastHiddenAt = Date.now();
      return;
    }
    if (resettingLocally || authExpired) return;
    wsClient.wake();
    const sleptMs = lastHiddenAt > 0 ? Date.now() - lastHiddenAt : 0;
    lastHiddenAt = 0;
    void queueSnapshot.refresh();
    if (sleptMs >= 1500) {
      void req('/api/v1/info', { cache: 'no-store' }).then((info) => {
        if (typeof info?.resetEpoch === 'number' && resetEpoch !== null && info.resetEpoch !== resetEpoch) {
          clearLocalStorageAndReload();
          return;
        }
        triggerStateResync();
      }).catch(() => triggerStateResync());
    }
  };
  document.addEventListener('visibilitychange', handleTabWake);
  if (typeof window !== 'undefined') {
    window.addEventListener('pageshow', handleTabWake);
    window.addEventListener('online', handleTabWake);
  }
  setInterval(() => {
    if (!document.hidden && Object.values(window.__mdServerQueues ?? {}).some(queue => queue.length)) {
      void queueSnapshot.refresh();
    }
  }, 15000);

  let resyncTimer = null;
  const triggerStateResync = () => {
    if (resyncTimer || resettingLocally || authExpired) return;
    resyncTimer = setTimeout(() => {
      resyncTimer = null;
      startupSnapshots.invalidate('roster');
      startupSnapshots.invalidate('config');
      ptySnapshot.invalidate();
      workerSnapshot.invalidate();
      registrySnapshot.invalidate();
      void Promise.allSettled([
        req('/api/v1/roster', { cache: 'no-store' }).then((r) => {
          if (r) {
            recordAgentSnapshot(r);
            wsClient.emitLocal('roster:updated', r);
          }
        }),
        queueSnapshot.refresh().then(() => {
          wsClient.emitLocal('queue:changed', { resync: true, queues: window.__mdServerQueues });
        }),
      ]);
      wsClient.emitLocal('hive:tasksChanged', null);
      wsClient.emitLocal('workers:historyUpdated', null);
      refreshVisibleProjects();
      wsClient.emitLocal('office:resync', null);
    }, 200);
  };

  const wsClient = createWsClient({
    onEventsResync: () => triggerStateResync(),
    onEventMessage: (channel, payload) => {
      if (resettingLocally) return false;
      if (channel === 'config:changed') {
        startupSnapshots.invalidate('config');
        refreshNotificationSetting(payload);
      }
      if (channel === 'roster:updated') startupSnapshots.invalidate('roster');
      if (channel === 'pty:spawned' || channel === 'hive:agentSlept' || channel.startsWith('pty:exit:')) {
        ptySnapshot.invalidate();
        registrySnapshot.invalidate();
      }
      if (channel === 'config:changed' || channel === 'hive:agentSlept'
        || channel === 'hive:agentSpawned' || channel === 'hive:agentArchived' || channel === 'hive:agentExited') {
        workerSnapshot.invalidate();
        registrySnapshot.invalidate();
      }
      if (channel === 'hive:agentSpawned' || channel === 'hive:agentArchived') ptySnapshot.invalidate();
      if (channel === 'hive:agentArchived' && payload?.id) serverSeededPtys.delete(`pty-${payload.id}`);
      if (channel === 'roster:updated' || channel === 'hive:registryChanged' || channel === 'hive:agentHold') {
        registrySnapshot.invalidate();
      }
      if (channel === 'backup:pausing' && Array.isArray(payload?.ptys)) {
        for (const p of payload.ptys) {
          const aid = String(p || '').replace(/^pty-/, '');
          if (aid) backupPausedIds.add(aid);
        }
      } else if (channel === 'backup:resumed' && Array.isArray(payload?.ptys)) {
        const ids = payload.ptys.map((p) => String(p || '').replace(/^pty-/, '')).filter(Boolean);
        setTimeout(() => { for (const aid of ids) backupPausedIds.delete(aid); }, 3000);
      }
      if (channel === 'app:reset') {
        if (resettingLocally) return false;
        const epoch = payload?.epoch;
        if (typeof epoch === 'number' && resetEpoch === null) {
          // A tab opened during maintenance may already be booting with this epoch.
          void startupPromise.then((snapshot) => {
            const startupEpoch = snapshot?.info?.resetEpoch;
            if (typeof startupEpoch !== 'number' || epoch > startupEpoch) clearLocalStorageAndReload();
          });
        } else if (typeof epoch !== 'number' || epoch !== resetEpoch) {
          clearLocalStorageAndReload();
        }
        return false;
      }
      if (channel === projectsChannel) {
        projectsRevision++;
        publishProjects(payload);
        return false;
      }
      void dispatchUserNotification(channel, payload);
      if (channel === 'queue:changed') void queueSnapshot.refresh(payload);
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

  const GET_COALESCE_TTL_MS = {
    '/api/v1/integrity/issues': 2500,
    '/api/v1/hive/tasks': 2500,
  };
  const inflightGets = new Map();
  const recentGets = new Map();

  let authExpired = false;
  let authBannerShown = false;

  function handleAuthExpired() {
    authExpired = true;
    try { wsClient.close(); } catch {}
    if (authBannerShown || typeof document === 'undefined' || !document.body) return;
    authBannerShown = true;
    const banner = document.createElement('div');
    banner.setAttribute('data-auth-expired-banner', '1');
    // A redirect can arrive before the app and its toast host have loaded.
    const labels = {
      en: ['Session expired', 'Refresh to sync'],
      ar: ['انتهت الجلسة', 'حدّث الصفحة للمزامنة'],
      de: ['Sitzung abgelaufen', 'Neu laden'],
      es: ['Sesión caducada', 'Recargar'],
      fr: ['Session expirée', 'Actualiser'],
      it: ['Sessione scaduta', 'Ricarica'],
      ja: ['セッション切れ', '再読み込みして同期'],
      ko: ['세션 만료', '새로고침하여 동기화'],
      'pt-BR': ['Sessão expirada', 'Recarregar'],
      tr: ['Oturum sona erdi', 'Eşitlemek için yenile'],
      'zh-CN': ['会话已过期', '刷新以同步'],
    };
    const [message, action] = labels[document.documentElement.lang] ?? labels.en;
    const msg = document.createElement('span');
    msg.setAttribute('role', 'alert');
    msg.textContent = message;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = action;
    btn.onclick = () => window.location.reload();
    banner.append(msg, btn);
    document.body.prepend(banner);
  }

  const rawBrowserFetch = typeof window !== 'undefined' && typeof globalThis.fetch === 'function'
    ? globalThis.fetch.bind(globalThis)
    : null;
  if (typeof window !== 'undefined' && rawBrowserFetch && !globalThis.__mdFetchWrapped) {
    globalThis.__mdFetchWrapped = true;
    globalThis.fetch = async (input, init = {}) => {
      const target = typeof input === 'string' ? input : input?.url || '';
      const isSameOriginApi = target.startsWith('/api/') || (typeof location !== 'undefined' && target.startsWith(`${location.origin}/api/`));
      if (!isSameOriginApi) return rawBrowserFetch(input, init);
      if (authExpired) {
        return new Response(JSON.stringify({ ok: false, authExpired: true }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        });
      }
      const res = await rawBrowserFetch(input, { redirect: 'manual', ...init });
      if (res.type === 'opaqueredirect' || res.status === 0) {
        handleAuthExpired();
        return new Response(JSON.stringify({ ok: false, authExpired: true }), {
          status: 401,
          headers: { 'content-type': 'application/json' },
        });
      }
      return res;
    };
  }

  async function req(url, opts = {}, readError = false) {
    if (authExpired) return null;
    const method = (opts.method || 'GET').toUpperCase();
    const ttlMs = method === 'GET' && opts.cache !== 'no-store' ? GET_COALESCE_TTL_MS[url] : 0;
    if (ttlMs > 0) {
      const cached = recentGets.get(url);
      if (cached && Date.now() - cached.at < ttlMs) return cached.value;
      const inflight = inflightGets.get(url);
      if (inflight) return inflight;
    }
    const promise = (async () => {
      let res;
      try {
        const fetchOpts = {
          headers: { 'content-type': 'application/json', ...(opts.headers || {}) },
          ...opts,
        };
        if (url.startsWith('/')) fetchOpts.redirect = fetchOpts.redirect || 'manual';
        res = await fetch(url, fetchOpts);
      } catch {
        return null;
      }
      if (res.type === 'opaqueredirect' || res.status === 0) {
        if (url.startsWith('/api/')) handleAuthExpired();
        return null;
      }
      const ct = res.headers.get('content-type') || '';
      if (!res.ok && !(readError && ct.includes('application/json'))) return null;
      const data = ct.includes('application/json') ? await res.json() : await res.text();
      if (ttlMs > 0 && inflightGets.get(url) === promise) {
        recentGets.set(url, { at: Date.now(), value: data });
      }
      return data;
    })();
    if (ttlMs > 0) {
      inflightGets.set(url, promise);
      const clear = () => {
        if (inflightGets.get(url) === promise) inflightGets.delete(url);
      };
      void promise.then(clear, clear);
    }
    return promise;
  }

  function invalidateGet(url) {
    recentGets.delete(url);
    inflightGets.delete(url);
  }

  let catalogSnapshot = null;
  async function capabilitiesCatalog() {
    const previous = catalogSnapshot;
    // Reuse the parsed catalog even in browsers that skip HTTP cache validation.
    const response = await fetch('/api/v1/catalog/capabilities', {
      cache: previous ? 'no-store' : 'default',
      headers: previous ? { 'If-None-Match': previous.etag } : undefined,
    }).catch(() => null);
    if (response?.status === 304) return previous?.payload ?? null;
    if (!response?.ok) return null;
    const payload = await response.json();
    const etag = response.headers.get('etag');
    catalogSnapshot = etag ? { etag, payload } : null;
    return payload;
  }

  const ptySnapshot = createOfficeSnapshot(async () => {
    const value = await req('/api/v1/pty/list');
    if (!Array.isArray(value)) throw new Error('PTY list unavailable');
    return value;
  }, { maxAge: 12000, idle: rows => !rows.length && wsClient.eventsConnected() });
  const workerSnapshot = createOfficeSnapshot(async () => {
    const value = await req('/api/v1/workers');
    if (!Array.isArray(value?.live)) throw new Error('Worker list unavailable');
    return value;
  }, { maxAge: 20000, idle: data =>
    !data.live.length && !data.preserved?.length && wsClient.eventsConnected() });
  const registryUrl = '/api/v1/hive/registry?view=office';
  const registrySnapshot = createOfficeSnapshot(async () => {
    const value = await req(registryUrl);
    if (!value?.agents) throw new Error('Agent registry unavailable');
    return value;
  }, { maxAge: 15000, idle: data => wsClient.eventsConnected() &&
    Object.values(data.agents).every(row => !row?.waking && (row?.sleeping || row?.stopped)) });

  async function writeTask(url, method, body) {
    const result = await req(url, { method, body: JSON.stringify(body) }, true);
    if (result?.ok) invalidateGet('/api/v1/hive/tasks');
    return result || { ok: false, error: 'request failed' };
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
  setInterval(refreshVisibleProjects, 30000);
  window.addEventListener('focus', refreshVisibleProjects);
  document.addEventListener('visibilitychange', refreshVisibleProjects);

  // Startup snapshot is fetched asynchronously (no main-thread sync XHR).

  const agentNames = new Map();
  const backupPausedIds = new Set();
  let agentNamesRefresh = null;
  const rosterLookFields = ['character', 'accent', 'appearanceByTheme'];
  const rosterDurableFields = ['cwd', 'model', 'provider', 'agentFile', 'capabilities', 'description', 'goal'];
  let rosterLooks = null;
  let rosterDurable = null;
  let rosterWriteSeq = 0;
  let savedRosterSeq = 0;

  function rosterFieldKey(value) {
    // Reuse strings. Reserve a leading NUL for JSON snapshots so text like "[]" stays distinct.
    if (typeof value === 'string' && !value.startsWith('\0')) return value;
    return value === undefined ? undefined : '\0' + JSON.stringify(value);
  }

  function agentFieldValues(snapshot, fields) {
    const map = new Map();
    for (const list of [snapshot?.agents, snapshot?.archived, snapshot?.restorable]) {
      if (!Array.isArray(list)) continue;
      for (const agent of list) {
        if (typeof agent?.id === 'string') {
          map.set(agent.id, fields.map((field) => rosterFieldKey(agent[field])));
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
      req(registryUrl).then(recordAgentSnapshot).catch(() => {}),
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

  const notifications = createNotificationController({ resolveAgentName, backupPausedIds });
  const refreshNotificationSetting = notifications.refreshSetting;
  const dispatchUserNotification = notifications.dispatch;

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

  const uploadRawBytes = (name, bytes, scope = 'drops') => uploadRawBytesWithReq(req, name, bytes, scope);

  let bootInfo = null;
  let resetEpoch = null;
  const startupPromise = loadOfficeStartup(() => req('/api/v1/startup', {
    cache: 'no-store', signal: AbortSignal.timeout(15000),
  }));
  const startupSnapshots = createStartupSnapshots(startupPromise, (key) => req('/api/v1/' + key, { cache: 'no-store' }));
  export const officeReady = startupSnapshots.ready;
  startupPromise.then((initial) => {
    if (!initial || typeof window === 'undefined') return;
    if (initial.queues && typeof initial.queues === 'object') {
      queueSnapshot.seed(initial.queues);
    }
    bootInfo = initial.info;
    if (typeof bootInfo?.resetEpoch === 'number' && resetEpoch === null) {
      resetEpoch = bootInfo.resetEpoch;
    }
    if (window?.cth && bootInfo) {
      if (bootInfo.platform) window.cth.platform = bootInfo.platform;
      if (bootInfo.arch) window.cth.arch = bootInfo.arch;
      if (bootInfo.version) window.cth.version = bootInfo.version;
    }
    refreshNotificationSetting(initial.config);
    recordAgentSnapshot(initial.roster);
  }).catch(() => {});
  wsClient.connectEventsWs();
  // On login, announce anything the office has been waiting on while nobody was here.
  req('/api/v1/diagnostics/blockers?markSeen=true', { cache: 'no-store' })
    .then((res) => {
      const list = Array.isArray(res?.blockers) ? res.blockers : [];
      if (list.length > 0) {
        window.__mdLoginBlockers = list;
        window.dispatchEvent(new CustomEvent('cth:login-blockers', { detail: list }));
      }
      for (const b of list) {
        if (b.isNew && b.kind !== 'quota') void dispatchUserNotification('diagnostics:blocker', b);
      }
    })
    .catch(() => {});
  let resettingLocally = false;
  let reloadScheduled = false;

  function clearLocalStorageAndReload() {
    if (reloadScheduled) return;
    reloadScheduled = true;
    resettingLocally = true;
    try {
      const keys = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (k && k.startsWith('cth.')) keys.push(k);
      }
      for (const k of keys) window.localStorage.removeItem(k);
    } catch {}
    setTimeout(() => window.location.reload(), 0);
  }

  function readList(data, strict) {
    if (Array.isArray(data)) return data;
    if (strict) throw new Error('Office records are unavailable.');
    return [];
  }

  let pendingVoiceAction;
  let voiceWait;
  let voiceActionRevision = 0;
  const agentContextSnapshot = (agentId) => req(`/api/v1/hive/context/${encodeURIComponent(agentId)}`);
  const baseApi = {
    voiceStatus: () => req('/api/v1/hive/status', { cache: 'no-store' }),
    isWeb: true,
    officeEventsConnected: wsClient.eventsConnected,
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
          const conflict = await res.json().catch(() => null);
          if (conflict?.error === 'stale-session') clearLocalStorageAndReload();
          return { ok: false, error: conflict?.error || 'request failed' };
        }
        if (!res.ok) return { ok: false, error: 'request failed' };
        const result = await res.json();
        if (result.ok && seq > savedRosterSeq) {
          startupSnapshots.invalidate('roster');
          for (const id of snap.removedAgentIds ?? []) if (!newLooks.has(id)) agentNames.delete(id);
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
    checkResidentAddition: data => req('/api/v1/roster/check-addition', { method: 'POST', body: JSON.stringify(data) }),
    spawnPty: async (opts) => {
      const res = await req('/api/v1/pty/spawn', { method: 'POST', body: JSON.stringify(opts) });
      if (res?.cliMissing && typeof opts?.id === 'string' && typeof opts.command === 'string') {
        const missing = { bin: opts.command, provider: opts.provider || opts.hive?.provider || 'custom', rung: 'manual' };
        missingCliByPty.delete(opts.id);
        missingCliByPty.set(opts.id, missing);
        if (missingCliByPty.size > 100) missingCliByPty.delete(missingCliByPty.keys().next().value);
        emitLocal(`pty:cliMissing:${opts.id}`, missing);
        return { ...res, error: `The app server could not find ${opts.command}. Install it on the server or choose an installed engine, then try again. For Docker, the CLI must be available inside the app container.` };
      }
      if (res?.ok) {
        if (opts?.hive) recordAgentEntry(opts.hive);
        if (opts?.hive?.residentAddition) registrySnapshot.invalidate();
        ptySnapshot.invalidate();
      }
      if (res?.ok && typeof opts?.id === 'string') {
        if (res.seedPrompt) serverSeededPtys.add(opts.id);
        else serverSeededPtys.delete(opts.id);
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
    killPty: async (id) => {
      const result = await req('/api/v1/pty/kill', { method: 'POST', body: JSON.stringify({ id }) });
      if (result?.ok) {
        serverSeededPtys.delete(id);
        ptySnapshot.invalidate();
      }
      return result || { ok: false, error: 'kill failed' };
    },
    listPtys: ({ maxAgeMs, background } = {}) =>
      background ? ptySnapshot.background(maxAgeMs) : ptySnapshot.get(maxAgeMs),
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
    agentQueueReceipt: (agentId, id) => req(
      `/api/v1/agents/${encodeURIComponent(agentId)}/queue/${encodeURIComponent(id)}`,
      { cache: 'no-store' },
    ),
    voiceDelegation: id => req('/api/v1/voice/delegation' + (id ? '?queueId=' + encodeURIComponent(id) : ''), { cache:'no-store' }),
    voiceCapabilities: () => req('/api/v1/voice/capabilities', { cache:'no-store' }),
    onVoiceDelegated: fn => addListener('voice:delegated', fn),
    enqueueAgentMessage: (agentId, body) => req(`/api/v1/agents/${encodeURIComponent(agentId)}/messages`, {
      method: 'POST',
      body: JSON.stringify(body && typeof body === 'object' ? body : { text: String(body ?? '') }),
    }, true).then((r) => r || { ok: false, error: 'request failed' }),
    sendQueueItemNow: (id) => req(`/api/v1/queues/${encodeURIComponent(id)}/send-now`, { method: 'POST', body: '{}' }).then((r) => r || { ok: false }),
    updateQueueItem: (id, text) => req(`/api/v1/queues/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify({ text }) }).then((r) => r || { ok: false }),
    cancelQueueItem: (id) => req(`/api/v1/queues/${encodeURIComponent(id)}`, { method: 'DELETE' }).then((r) => r || { ok: false }),
    onQueueChanged: (fn) => addListener('queue:changed', fn),
    onPtyData: (id, fn, cursor) => onPtyEvent('data', id, fn, cursor),
    onPtyExit: (id, fn) => onPtyEvent('exit', id, fn),
    onPtyCliMissing: (id, fn) => addListener(`pty:cliMissing:${id}`, fn),
    codexAllowedFolders: () => Promise.resolve([]),
    codexWaitingFolders: () => Promise.resolve([]),
    codexAllowFolder: () => Promise.resolve({ ok: true, codexFolders: [] }),
    codexWithdrawFolder: async () => [],
    codexAllowWaitingFolder: (folder) => baseApi.codexAllowFolder(folder),

    // Hive & Controls
    hiveRegistry: () => registrySnapshot.get(),
    watchHiveRegistry: (notify) => registrySnapshot.watch(notify),
    hiveTasks: async ({ fresh = false } = {}) => {
      const result = await req('/api/v1/hive/tasks', fresh ? { cache: 'no-store' } : {});
      return Array.isArray(result) ? { tasks: result } : result;
    },
    hiveTasksSince: stamp => req('/api/v1/hive/tasks?since=' + encodeURIComponent(stamp), { cache: 'no-store' }),
    onHiveMessage: (fn) => addListener('hive:message', fn),
    onHiveTasksChanged: (fn) => addListener('hive:tasksChanged', () => {
      invalidateGet('/api/v1/hive/tasks');
      fn();
    }),
    hiveTasksArchive: ({ fresh = false } = {}) => fresh
      ? req('/api/v1/hive/tasks/archive', { cache: 'no-store' })
      : req('/api/v1/hive/tasks/archive').then((r) => (r && Array.isArray(r.tasks) ? r : { tasks: Array.isArray(r) ? r : [] })),
    hiveAddTask: (task) => writeTask('/api/v1/hive/tasks', 'POST', task),
    hiveDirectDispatch: (ticket) => writeTask('/api/v1/hive/direct-dispatch', 'POST', ticket),
    hiveTaskTimeline: (id) => req('/api/v1/hive/tasks/' + encodeURIComponent(id) + '/timeline'),
    hiveProjectPreference: (id, feedback) => writeTask('/api/v1/hive/tasks/' + encodeURIComponent(id) + '/preference', 'POST', feedback),
    hiveRetryHandoff: (id, receipt) => writeTask('/api/v1/hive/tasks/' + encodeURIComponent(id) + '/retry', 'POST', { receipt }),
    hiveDeliveryTimings: (agentId) => req(`/api/v1/diagnostics/delivery-timings?agentId=${encodeURIComponent(agentId)}&limit=12`),
    hivePatchTask: (id, patch) => writeTask(`/api/v1/hive/tasks/${encodeURIComponent(id)}`, 'PATCH', patch),
    hiveControlTask: (taskId, action) => writeTask('/api/v1/hive/task-control', 'POST', { taskId, action }),
    hiveDeleteTask: (id) => writeTask(`/api/v1/hive/tasks/${encodeURIComponent(id)}`, 'DELETE'),
    hiveBoard: ({ strict = false } = {}) => req('/api/v1/hive/board').then(r => {
      const board = typeof r === 'string' ? r : r?.board;
      if (strict && typeof board !== 'string') throw new Error('Board unavailable.');
      return board ?? '';
    }),
    hiveLog: (limit, { strict = false } = {}) => req(`/api/v1/hive/log${limit ? `?n=${limit}` : ''}`).then(r => readList(r, strict)),
    hiveSend: (msg, from = 'human') => req('/api/v1/hive/send', { method: 'POST', body: JSON.stringify({ msg, from }) }).then((r) => r || { ok: false, error: 'request failed' }),
    hiveInbox: (agentId) => req(`/api/v1/hive/inbox/${encodeURIComponent(agentId)}`).then((r) => (Array.isArray(r) ? r : [])),
    hiveMessages: (arg) => {
      const params = new URLSearchParams();
      if (typeof arg === 'string') params.set('agentId', arg);
      else if (arg && typeof arg === 'object') {
        if (arg.id) params.set('id', arg.id);
        if (arg.agentId) params.set('agentId', arg.agentId);
        if (arg.limit) params.set('limit', String(arg.limit));
      }
      const qs = params.toString();
      return req(`/api/v1/hive/messages${qs ? `?${qs}` : ''}`).then(r => readList(r, arg?.strict));
    },
    hiveHumanMailSince: (since) => req('/api/v1/hive/human-mail-since', { method: 'POST', body: JSON.stringify(since && typeof since === 'object' ? since : {}) }).then((r) => (r && typeof r === 'object' ? r : {})),
    hiveAgentDirectory: ({ fresh = false } = {}) => fresh
      ? req('/api/v1/hive/directory', { cache: 'no-store' })
      : req('/api/v1/hive/directory').then((r) => (r && Array.isArray(r.agents) ? r : { godId: null, agents: [] })),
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
    textSearch: (q, { signal } = {}) => req(`/api/v1/hive/search?q=${encodeURIComponent(q)}`, { signal }).then((r) => {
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
    chooseFolder: (opts) => openFolderPicker(req, opts),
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
    copyToClipboard: async (text, preferSynchronous = false) => {
      const value = String(text ?? '');
      const copySelection = () => {
        const active = document.activeElement;
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        try {
          ta.focus({ preventScroll: true });
          ta.select();
          return document.execCommand('copy');
        } finally {
          ta.remove();
          active?.focus?.({ preventScroll: true });
        }
      };
      if (preferSynchronous) {
        try { if (copySelection()) return { ok: true }; } catch {}
      }
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(value);
          return { ok: true };
        }
      } catch {}
      try {
        const copied = !preferSynchronous && copySelection();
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
    agentContextSnapshot,
    agentContext: (agentId) => agentContextSnapshot(agentId).then((r) => r?.context?.tokens ?? null),
    agentContextLimit: (agentId) => agentContextSnapshot(agentId).then((r) => r?.context?.limit ?? null),
    setTokenLimit: (agentId, limit) => req('/api/v1/config/token-limit', { method: 'POST', body: JSON.stringify({ agentId, limit }) }),
    memoryStatus: () => req('/api/v1/memory/status'),
    hiveMemory: (agentId, { strict = false, includeVoice = false } = {}) => req(`/api/v1/memory/${encodeURIComponent(agentId)}${includeVoice ? '?includeVoice=true' : ''}`, strict ? { cache: 'no-store' } : {}).then(r => {
      if (strict && (r?.ok === false || typeof r?.content !== 'string')) throw new Error('Agent memory unavailable.');
      if (includeVoice && r?.voiceNotes?.length) {
        const recent = r.voiceNotes.slice().reverse().map(text => '[Human voice] ' + text);
        return [r.content, ...recent].filter(Boolean).join('\n');
      }
      return r?.content ?? '';
    }),
    hiveMemoryBatch: async (agentIds, signal) => {
      const batchSize = 128;
      const requests = [];
      for (let start = 0; start < agentIds.length; start += batchSize) {
        requests.push(req('/api/v1/memory', {
          method: 'POST',
          body: JSON.stringify({ agentIds: agentIds.slice(start, start + batchSize) }),
          signal,
        }));
      }
      const results = await Promise.all(requests);
      if (results.some(result => !result?.ok || !result.memories)) return null;
      return Object.assign(Object.create(null), ...results.map(result => result.memories));
    },
    onHiveMemoryChanged: (fn) => addListener('hive:memoryChanged', fn),
    onOfficeResync: (fn) => addListener('office:resync', fn),
    voiceNotes: () => req('/api/v1/memory/voice/notes', { cache: 'no-store' }),
    saveVoiceNote: note => req('/api/v1/memory/voice/notes', { method: 'POST', body: JSON.stringify(note) }, true),
    changeVoiceNote: (id, method, change) => req('/api/v1/memory/voice/notes/' + encodeURIComponent(id),
      { method, body: JSON.stringify(change) }, true),
    memoryAutomation: () => req('/api/v1/memory/automation'),
    memoryReflectNow: () => req('/api/v1/memory/reflect', { method: 'POST', body: '{}' }),
    memoryMineNow: () => req('/api/v1/memory/mine', { method: 'POST', body: '{}' }),
    memoryWakeUp: (wing) => req('/api/v1/memory/wake-up' + (wing ? '?' + new URLSearchParams({ wing }) : '')),
    searchMemoryKeywords: async (q, wing, { signal } = {}) => {
      if (wing?.startsWith('cloud:')) return [];
      const query = new URLSearchParams({ q, limit: '100' });
      if (wing) query.set('wing', wing);
      const hits = await req('/api/v1/memory/search?' + query, { signal });
      return Array.isArray(hits) ? hits.map(hit => ({
        source: hit.source === 'voice' ? 'Voice' : hit.completion ? `Task ${hit.completion.taskId}` : `${hit.agentId}/memory.md`,
        voiceAgentId: hit.source === 'voice' ? hit.agentId : undefined,
        line: hit.line,
        excerpt: hit.snippet,
        completion: hit.completion,
      })) : [];
    },
    searchMemory: async (q, scope, { signal, fallbackToKeywords = true, keywordsFirst = false } = {}) => {
      const query = new URLSearchParams({ q });
      if (typeof scope === 'number') query.set('limit', scope);
      if (typeof scope === 'string' && scope.startsWith('cloud:')) return { ok: false, output: '', error: 'Memory search is unavailable for this office.' };
      if (typeof scope === 'string') query.set('wing', scope);
      // Voice needs current checkpoints and completion cards even when a
      // semantic index is available but stale or only returns a banner.
      const keywords = async () => {
        const hits = await req('/api/v1/memory/search?' + query, { signal, cache: 'no-store' });
        if (!Array.isArray(hits)) return { ok: false, output: '', error: 'Memory search failed.' };
        const output = hits.map(hit => hit.source === 'voice'
          ? `[Human voice · ${hit.category} · ${hit.scope}] ${hit.snippet}`
          : `[${hit.agentId || 'memory'}:${hit.line ?? 0}] ${hit.snippet || ''}`).join('\n');
        return { ok: true, output, hits };
      };
      const current = keywordsFirst ? await keywords() : null;
      if (current && (current.output || signal?.aborted)) return current;
      const semantic = await req('/api/v1/memory/meaning?' + query, { signal }).catch(() => null);
      if (semantic?.ok && semantic.output.trim()) return semantic;
      if (current) return current;
      if (signal?.aborted || !fallbackToKeywords) {
        return semantic ?? { ok: false, output: '', error: 'Memory search failed.' };
      }
      return keywords();
    },
    antigravitySignInStart: () => req('/api/v1/sign-in/antigravity', { method: 'POST', body: '{}' }),
    antigravitySignInStatus: (id) => req('/api/v1/sign-in/antigravity/' + encodeURIComponent(id)),
    antigravitySignInSubmit: (id, code) => req('/api/v1/sign-in/antigravity/' + encodeURIComponent(id), { method: 'POST', body: JSON.stringify({ code }) }),
    antigravitySignInCancel: (id) => req('/api/v1/sign-in/antigravity/' + encodeURIComponent(id), { method: 'DELETE' }),
    antigravityEffectiveModel: () => req('/api/v1/antigravity/effective-model'),
    antigravityAccount: () => req('/api/v1/antigravity/account'),
    antigravityImageStatus: () => req('/api/v1/antigravity/image-status'),
    hiveAnswerQuestion: async (taskId, ref, change) => {
      const resolution = typeof change?.a === 'string'
        ? { action: 'answer', text: change.a, chosen: change.chosen || [] }
        : { action: 'dismiss', reason: change?.dismissReason };
      if (resolution.action === 'dismiss' && !change?.dismissedAt) {
        return { ok: false, error: 'invalid resolution' };
      }
      return writeTask(`/api/v1/hive/tasks/${encodeURIComponent(taskId)}/resolve-question`, 'POST', {
        question: ref.q, askedAt: ref.askedAt, nth: ref.nth, resolution,
      });
    },
    hiveAnswerQuestions: async (items) => {
      const results = new Map();
      for (const item of items ?? []) {
        const result = await baseApi.hiveAnswerQuestion(item.taskId, item.ref, item.change).catch(() => null);
        results.set(item.taskId, results.get(item.taskId) !== false && !!result?.ok);
      }
      return { ok: true, applied: [...results].filter(([, ok]) => ok).map(([taskId]) => taskId) };
    },
    kgStatus: () => req('/api/v1/kg/status'),
    kgList: () => req('/api/v1/kg/list'),
    kgSearch: (q, limit) => req(`/api/v1/kg/search?q=${encodeURIComponent(q)}${limit ? `&limit=${limit}` : ''}`),
    kgGet: (id) => req(`/api/v1/kg/docs/${encodeURIComponent(id)}`),
    kgRemove: (id) => req(`/api/v1/kg/docs/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    agentTemplates: () => req('/api/v1/templates/pro').then((r) => (Array.isArray(r) ? r : [])),
    brandKitList: () => req('/api/v1/brand-kit', { cache: 'no-store' }, true),
    brandKitUpload: (root, path, file) => req(
      `/api/v1/brand-kit/upload?${new URLSearchParams({ root, path })}`,
      { method: 'POST', headers: { 'content-type': 'application/octet-stream' }, body: file },
      true,
    ),
    brandKitDelete: (root, path) => req('/api/v1/brand-kit/delete', {
      method: 'POST', body: JSON.stringify({ root, path }),
    }, true),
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
    roleProfile: (id, provider, check = false) => req(
      `/api/v1/templates/pro/${encodeURIComponent(id)}/profile?${new URLSearchParams({ provider, check })}`,
      { cache: 'no-store' },
    ),
    updateRoleProfile: (id, change) => req(`/api/v1/templates/pro/${encodeURIComponent(id)}/profile`, {
      method: 'PATCH', body: JSON.stringify(change),
    }),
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
    agentFileApply: (payload) => req('/api/v1/agent-file/apply', { method: 'POST', body: JSON.stringify(payload || {}) }).then((r) => {
      if (r?.ok) startupSnapshots.invalidate('config');
      return r || { ok: false, error: 'apply failed' };
    }),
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

    backupStatus: () => req('/api/v1/backups/status', { cache: 'no-store' }, true),
    backupSetDir: (path) => req('/api/v1/backups/set-dir', { method: 'POST', body: JSON.stringify({ path: path ?? null }) }),
    backupCreate: (stopFirst = false) => req('/api/v1/backups/create', { method: 'POST', body: JSON.stringify({ stopFirst: !!stopFirst }) }),
    backupImportFile: async (file) => {
      const maxRawBytes = 190 * 1024 * 1024;
      if (file.size > maxRawBytes) {
        return { ok: false, error: 'Archive exceeds 190 MB browser upload limit. Choose its backup folder instead.' };
      }
      const res = await fetch('/api/v1/backups/upload/' + encodeURIComponent(file.name), {
        method: 'POST',
        headers: { 'content-type': 'application/gzip' },
        body: file,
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
    listWorkers: () => workerSnapshot.get(),
    watchWorkers: (notify) => workerSnapshot.watch(notify),
    onWorkersHistoryUpdated: (notify) => {
      const offArchive = addListener('hive:agentArchived', notify);
      const offResync = addListener('workers:historyUpdated', notify);
      return () => { offArchive(); offResync(); };
    },
    workersHistory: () => req('/api/v1/workers/history', { cache: 'no-store' }).then((r) => (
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
    stopWorker: async (workerId) => {
      const result = await req(`/api/v1/workers/${encodeURIComponent(workerId)}/stop`, { method: 'POST', body: '{}' });
      if (result?.ok) workerSnapshot.invalidate();
      return result || { ok: false };
    },
    listMissions: () => req('/api/v1/missions', { cache: 'no-store' }).then((r) => Array.isArray(r) ? r : null),
    onMissionsUpdated: (fn) => {
      const offUpdate = addListener('missions:updated', fn);
      const offResync = addListener('office:resync', fn);
      return () => { offUpdate(); offResync(); };
    },
    saveMissions: (missions) => req('/api/v1/missions', { method: 'POST', body: JSON.stringify(Array.isArray(missions) ? missions : []) }).then((r) => r || { ok: false }),
    editMissions: (edits) => req('/api/v1/missions', { method: 'PATCH', body: JSON.stringify(edits) }).then((r) => r || { ok: false }),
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
    capabilitiesCatalog,
    capabilitiesCatalogLook: capabilitiesCatalog,
    capabilitiesInstalled: (body) => req('/api/v1/catalog/capabilities/installed', { method: 'POST', body: JSON.stringify(body || {}) }).then((r) => r || { plugins: [], servers: [], tools: [] }),
    capabilitiesInstall: (entryId, _officeId) => req('/api/v1/capabilities/install', { method: 'POST', body: JSON.stringify({ entryId }) }).then(skillInventoryAfterWrite).then((r) => (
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
    browserManageStatus: () => req('/api/v1/browser/manage', { cache: 'no-store' }),
    browserManageOpen: (url, mode) => req('/api/v1/browser/manage/open', { method: 'POST', body: JSON.stringify({ url: url || null, mode: mode || null }) }),
    browserManageResize: (width, height) => req('/api/v1/browser/manage/navigate', { method: 'POST', body: JSON.stringify({ action: 'resize', width, height }) }),
    browserManageNavigate: (action, url) => req('/api/v1/browser/manage/navigate', { method: 'POST', body: JSON.stringify({ action, url: url || null }) }),
    browserManageImport: (payload, defaultDomain) => req('/api/v1/browser/manage/import', { method: 'POST', body: JSON.stringify({ payload, defaultDomain: defaultDomain || null }) }),
    browserManageClose: () => req('/api/v1/browser/manage/close', { method: 'POST' }),
    browserManageClear: (scope, domain) => req('/api/v1/browser/manage/clear', { method: 'POST', body: JSON.stringify({ scope, domain: domain || null }) }),
    browserStreamWsUrl: () => {
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${proto}//${window.location.host}/ws/browser/stream`;
    },
    setAgentConnection: () => Promise.resolve({ ok: true }),
    skillsCatalog: (force = false) => getSkillCatalog(force).catch(() => null).then((r) => {
      if (r && Array.isArray(r.skills)) return r;
      const list = Array.isArray(r) ? r : [];
      const skills = list.map((s) => (typeof s === 'string'
        ? { name: s, description: '', owner: 'bundled', category: 'general', url: `skill://${s}` }
        : s));
      return { skills, fetchedAt: Date.now(), stale: false };
    }),
    skillsLocal: (_agentCwd, force = false) => getLocalSkills(force).catch(() => null).then((r) => {
      const list = Array.isArray(r) ? r : [];
      return list.map((s) => (typeof s === 'string'
        ? { name: s, description: '', provider: 'shared', scope: 'bundled', path: `skills/${s}` }
        : s));
    }),
    skillsInstall: (url, name, expectedVersion) => req('/api/v1/skills/install', { method: 'POST', body: JSON.stringify({ url, name, expectedVersion }) }).then(skillInventoryAfterWrite).then((r) => r || { ok: false }),
    skillsUninstall: (path) => req('/api/v1/skills/uninstall', { method: 'POST', body: JSON.stringify({ path }) }).then(skillInventoryAfterWrite).then((r) => r || { ok: false }),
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
    realtimeHasKey: () => req('/api/v1/realtime/has-key'),
    realtimeMintToken: (p) => req('/api/v1/realtime/mint-token', { method: 'POST', body: JSON.stringify(p || {}) }),
    voiceTerminals: () => req('/api/v1/pty/list', { cache: 'no-store' }),
    voiceResident: data => req('/api/v1/voice/resident', { method: 'POST', body: JSON.stringify(data) }),
    watchVoiceUpdates: handlers => {
      const stop = watchVoiceUpdates(baseApi, addListener, async () => {
        const result = await req('/api/v1/diagnostics/blockers', { cache: 'no-store' });
        return Array.isArray(result?.blockers) ? result.blockers : null;
      }, handlers);
      voiceWait = stop.waitFor;
      return () => {
        if (voiceWait === stop.waitFor) voiceWait = null;
        stop();
      };
    },
    realtimeAction: async (reqObj) => {
      const p = reqObj && typeof reqObj === 'object' ? reqObj : {};
      const verb = String(p.verb || '').trim();
      // A new action supersedes any previous proposal, even when validation
      // fails. A later "confirm" must never apply to an older request.
      pendingVoiceAction = null;
      const revision = ++voiceActionRevision;
      const resolveAgent = async query => {
        if (/^(all|everyone|all agents)$/i.test(String(query).trim())) throw new Error('Specify one agent.');
        const { agents, godId } = await readVoiceFloor(baseApi);
        const restore = verb === 'unarchive' || verb === 'unarchive_agent';
        const target = query === 'god' && godId ? godId : query;
        const agent = resolveVoiceAgent(restore ? agents.filter(a => a.archived) : agents, target);
        if (![agent.id, agent.name].some(v => v?.toLowerCase() === String(target).trim().toLowerCase())) {
          throw new Error('Use the full agent name or ID.');
        }
        if (Boolean(agent.archived) !== restore) throw new Error('Check the archive status of that agent.');
        if ((agent.isGod || agent.id === godId || agent.id === 'god') && /^(pause|halt|archive|kill|clear_context)(_agent)?$/.test(verb)) {
          throw new Error('Voice cannot interrupt the orchestrator.');
        }
        return agent;
      };
      const resolveTask = async query => {
        const task = findVoiceTask(await readVoiceTasks(baseApi), query);
        if (!task) throw new Error('Use the exact task title or ID.');
        return task;
      };
      const check = result => {
        if (!result || result.ok === false || result.error) throw new Error(result?.error || 'Office could not verify the action.');
      };
      const queueConfirm = (summary, run, word = verb.split('_')[0]) => {
        if (revision !== voiceActionRevision) throw new Error('That request is no longer current.');
        pendingVoiceAction = { verb: word, run, expiresAt: Date.now() + 90_000 };
        return { ok: true, needsConfirm: true, spoken: `${summary} Say confirm to go ahead, or cancel.` };
      };
      try {
        if (verb === 'delegate_to_orchestrator') {
          return await submitVoiceWork(p, {
            api: baseApi, resolveAgent, queueConfirm, isCurrent: () => revision === voiceActionRevision,
            accepted: item => emitLocal('voice:delegated', { id: item.id, text: p.text, ts: item.createdAt }),
          });
        }
        const action = await voiceAction({ ...p, verb }, { api: baseApi, resolveAgent, check, queueConfirm, waitFor: voiceWait });
        if (action) return action;
        if (verb === 'create_task') {
          const title = String(p.title || '').trim();
          if (!title) return { ok: false, spoken: 'Need a task title.' };
          if (p.priority != null && (!Number.isInteger(p.priority) || p.priority < 1 || p.priority > 10)) {
            throw new Error('Use a priority from 1 to 10.');
          }
          const owner = p.assignee && !/^(unassigned|none)$/i.test(String(p.assignee).trim())
            ? await resolveAgent(p.assignee) : null;
          const res = await baseApi.hiveAddTask({
            title,
            description: p.description ? String(p.description) : undefined,
            assignee: owner?.id,
            priority: typeof p.priority === 'number' ? p.priority : undefined,
            status: 'todo',
          });
          return res?.ok === true
            ? { ok: true, spoken: `Created task "${title}"${owner ? ` for ${owner.name}` : ''} on the board. No work dispatched.` }
            : { ok: false, spoken: res?.error || 'Could not create task.' };
        }
        if (verb === 'assign_task' || verb === 'update_task') {
          const task = await resolveTask(p.taskId);
          const patch = {};
          if (verb === 'assign_task' && !p.assignee) throw new Error('Specify an assignee.');
          if (p.status != null) {
            if (!['todo', 'doing', 'blocked', 'done'].includes(p.status)) throw new Error('Invalid task status.');
            patch.status = p.status;
          }
          if (p.result) patch.result = String(p.result);
          if (p.assignee) {
            const owner = await resolveAgent(p.assignee);
            patch.assignee = owner.id;
          }
          if (!Object.keys(patch).length) throw new Error('Specify a task change.');
          const res = await baseApi.hivePatchTask(task.id, patch);
          return res?.ok === true
            ? { ok: true, spoken: `Updated ${task.id} (${task.title}) on the board. This edit did not dispatch work.` }
            : { ok: false, spoken: res?.error || 'Could not update task.' };
        }
        if (verb === 'update_setting') {
          const allowed = new Set([
            'notifications', 'officeTheme', 'terminalTheme', 'strongKeepalive',
            'autoUpdate', 'realtimeIdleDisconnectMs', 'defaultModel', 'godProvider',
            'godModel', 'realtimeQuietMode', 'realtimeSpeakCompletions',
            'realtimeSpeakQuestions', 'realtimeSpeakFloorUpdates',
          ]);
          const key = String(p.key || '').trim();
          if (!allowed.has(key)) return { ok: false, spoken: `Setting "${key}" cannot be changed by voice.` };
          let value = String(p.value ?? '').trim();
          if (!value) throw new Error('Specify a setting value.');
          if (key === 'godProvider' && !['opencode', 'antigravity', 'agy'].includes(value)) throw new Error('Choose OpenCode or Antigravity.');
          if (key === 'realtimeIdleDisconnectMs') {
            if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) throw new Error('Specify milliseconds.');
            value = Number(value);
          } else if (!['officeTheme', 'terminalTheme', 'defaultModel', 'godProvider', 'godModel'].includes(key)) {
            if (!/^(true|false)$/i.test(value)) throw new Error('Specify true or false.');
            value = value.toLowerCase() === 'true';
          }
          const saved = await baseApi.updateConfig({ [key]: value });
          check(saved);
          if (saved[key] !== value) throw new Error('Office did not confirm this setting.');
          return { ok: true, spoken: `Updated ${key}.` };
        }
        if (verb === 'delete_task') {
          const task = await resolveTask(p.taskId);
          return queueConfirm(`Delete task ${task.id} (${task.title}).`, async () => {
            const current = await resolveTask(task.id);
            if (JSON.stringify(current) !== JSON.stringify(task)) throw new Error('The task changed. Please check it again.');
            const result = await baseApi.hiveDeleteTask(task.id);
            check(result);
            if (result.ok !== true) throw new Error('Office could not verify the deletion.');
            return { ok: true, spoken: `Deleted ${task.id}.` };
          });
        }
        return { ok: false, spoken: `Voice action "${verb}" is not supported in web mode yet.` };
      } catch (err) {
        return { ok: false, spoken: err instanceof Error ? err.message : 'Action failed.' };
      }
    },
    realtimeActionConfirm: async (p) => {
      const pending = pendingVoiceAction;
      if (!pending || Date.now() > pending.expiresAt) {
        pendingVoiceAction = null;
        return { ok: false, spoken: 'No pending action to confirm.' };
      }
      const phrase = String(p?.phrase || '').trim().toLowerCase().replace(/[.!]+$/, '');
      pendingVoiceAction = null;
      if (!['confirm', 'onaylıyorum', 'onayla', pending.verb].includes(phrase)) return { ok: false, spoken: 'Cancelled.' };
      try {
        return await pending.run();
      } catch (err) {
        return { ok: false, spoken: err instanceof Error ? err.message : 'Action failed.' };
      }
    },
    realtimeActionCancel: async () => {
      voiceActionRevision++;
      pendingVoiceAction = null;
      return { ok: true, spoken: 'Cancelled.' };
    },
    realtimeSetSessionLive: async live => {
      if (!live) { voiceActionRevision++; pendingVoiceAction = null; }
      return { ok: true };
    },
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
