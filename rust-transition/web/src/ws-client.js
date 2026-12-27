/**
 * Ordered WebSocket event & per-PTY stream client for Munder Difflin.
 * Extracted from legacy `cth-web.js` for standalone testing and clean ESM boundaries.
 */

export function normalizeEventChannel(channel) {
  if (channel === 'control:breakerState') return 'breakerState';
  if (channel === 'triggers:inbound' || channel === 'triggers:updated') {
    return 'triggerHistoryUpdated';
  }
  if (channel === 'hive:agentHold') return 'agentHold';
  const idx = String(channel ?? '').indexOf(':');
  if (idx <= 0) return channel;
  const prefix = channel.slice(0, idx);
  const rest = channel.slice(idx + 1);
  return prefix + rest.slice(0, 1).toUpperCase() + rest.slice(1);
}

export function reconnectDelay(retry, openedAt, initialDelay, nowFn = () => performance.now(), randFn = Math.random) {
  if (openedAt !== null && nowFn() - openedAt >= 15_000) {
    retry.backoff = initialDelay;
  }
  const delay = retry.backoff;
  retry.backoff = Math.min(15_000, delay * 2);
  return delay + (randFn() * delay) / 4;
}

/**
 * @param {{
 *   WebSocketImpl?: typeof WebSocket,
 *   locationObj?: Pick<Location, 'protocol' | 'host'>,
 *   performanceImpl?: Pick<Performance, 'now'>,
 *   setTimeoutImpl?: typeof setTimeout,
 *   clearTimeoutImpl?: typeof clearTimeout,
 *   onEventMessage?: (channel: string, payload: unknown, tools: {
 *     emitLocal: (channel: string, payload: unknown, details?: unknown) => void
 *   }) => boolean | void,
 *   onEventsResync?: (event: {reason: 'reconnect'} | {reason: 'lagged', skipped: number}) => void,
 *   onListenerError?: (channel: string, error: unknown) => void
 * }} [options]
 */
export function createWsClient({
  WebSocketImpl = globalThis.WebSocket,
  locationObj = globalThis.location,
  performanceImpl = globalThis.performance,
  setTimeoutImpl = globalThis.setTimeout,
  clearTimeoutImpl = globalThis.clearTimeout,
  onEventMessage,
  onEventsResync,
  onListenerError = (ch, err) => console.error('[cth-web listener]', ch, err),
} = {}) {
  const listeners = new Map();
  const ptySockets = new Map();
  const eventsRetry = { backoff: 1000 };
  let eventsSocket = null;
  let eventsTimer = null;
  let wakePongTimer = null;
  let eventsConnectedOnce = false;
  let closed = false;

  function wsOrigin() {
    const proto = locationObj?.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${proto}//${locationObj?.host || '127.0.0.1:3111'}`;
  }

  function addListener(channel, fn) {
    if (closed || typeof fn !== 'function') return () => {};
    if (!listeners.has(channel)) listeners.set(channel, new Set());
    listeners.get(channel).add(fn);
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      const set = listeners.get(channel);
      if (set?.delete(fn) && !set.size) listeners.delete(channel);
    };
  }

  function emitLocal(channel, payload, details) {
    const targets = [channel];
    const norm = normalizeEventChannel(channel);
    if (norm !== channel) targets.push(norm);
    for (const ch of targets) {
      const set = listeners.get(ch);
      if (!set) continue;
      for (const fn of set) {
        try {
          fn(payload, details);
        } catch (err) {
          onListenerError(ch, err);
        }
      }
    }
  }

  function connectEventsWs() {
    if (closed || typeof WebSocketImpl !== 'function') return null;
    clearTimeoutImpl(eventsTimer);
    eventsTimer = null;
    clearTimeoutImpl(wakePongTimer);
    wakePongTimer = null;
    const ws = new WebSocketImpl(`${wsOrigin()}/ws/events`);
    eventsSocket = ws;
    let openedAt = null;
    ws.onopen = () => {
      if (eventsSocket !== ws) return;
      openedAt = performanceImpl ? performanceImpl.now() : Date.now();
      if (eventsConnectedOnce && typeof onEventsResync === 'function') {
        try {
          onEventsResync({ reason: 'reconnect' });
        } catch {}
      }
      eventsConnectedOnce = true;
    };
    ws.onmessage = (ev) => {
      if (eventsSocket !== ws) return;
      if (wakePongTimer) {
        clearTimeoutImpl(wakePongTimer);
        wakePongTimer = null;
      }
      try {
        const msg = JSON.parse(ev.data);
        if (!msg || !msg.channel) return;
        if (msg.channel === 'ws:pong') return;
        if (msg.channel === 'events:resync' && typeof onEventsResync === 'function') {
          try {
            onEventsResync({ reason: 'lagged', skipped: msg.payload?.skipped ?? 0 });
          } catch {}
        }
        if (typeof onEventMessage === 'function') {
          const handled = onEventMessage(msg.channel, msg.payload, { emitLocal });
          if (handled === false) return;
        }
        if (msg.channel.startsWith('pty:data:') || msg.channel.startsWith('pty:exit:')) {
          return;
        }
        emitLocal(msg.channel, msg.payload);
      } catch {}
    };
    ws.onclose = () => {
      if (closed || eventsSocket !== ws) return;
      clearTimeoutImpl(wakePongTimer);
      wakePongTimer = null;
      const wait = reconnectDelay(
        eventsRetry,
        openedAt,
        1000,
        () => (performanceImpl ? performanceImpl.now() : Date.now()),
      );
      eventsTimer = setTimeoutImpl(connectEventsWs, wait);
    };
    return ws;
  }

  function wake() {
    if (closed || typeof WebSocketImpl !== 'function') return;
    eventsRetry.backoff = 1000;
    const ws = eventsSocket;
    if (!ws || ws.readyState === 2 || ws.readyState === 3) {
      connectEventsWs();
    } else if (ws.readyState === 1) {
      if (!wakePongTimer) {
        try {
          ws.send(JSON.stringify({ type: 'ping' }));
          wakePongTimer = setTimeoutImpl(() => {
            wakePongTimer = null;
            if (closed || eventsSocket !== ws) return;
            try { ws.close(); } catch {}
            connectEventsWs();
          }, 3000);
        } catch {
          try { ws.close(); } catch {}
          connectEventsWs();
        }
      }
    }
    for (const [id, sub] of ptySockets.entries()) {
      sub.backoff = 500;
      const sock = sub.socket;
      if (!sock || sock.readyState === 2 || sock.readyState === 3) {
        clearTimeoutImpl(sub.timer);
        sub.timer = null;
        connectPtySocket(id, sub);
      }
    }
  }

  function connectPtySocket(id, subscription) {
    if (closed || typeof WebSocketImpl !== 'function') return null;
    const query = new URLSearchParams();
    if (subscription.includeExit) query.set('includeExit', 'true');
    if (subscription.streamId) {
      query.set('streamId', subscription.streamId);
      query.set('offset', String(subscription.offset));
      if (subscription.exitSent) query.set('exitSent', 'true');
    }
    const cursor = query.size ? `?${query}` : '';
    const ws = new WebSocketImpl(`${wsOrigin()}/ws/pty/${encodeURIComponent(id)}${cursor}`);
    subscription.socket = ws;
    const current = () => !closed && ptySockets.get(id) === subscription && subscription.socket === ws;
    let openedAt = null;
    ws.onopen = () => {
      if (!current()) return;
      openedAt = performanceImpl ? performanceImpl.now() : Date.now();
    };
    ws.onmessage = (ev) => {
      if (!current()) return;
      let msg;
      try {
        msg = JSON.parse(ev.data);
      } catch {
        emitLocal(`pty:data:${id}`, ev.data);
        return;
      }
      const kind = msg.kind || msg.type;
      if (kind === 'data') {
        if (msg.streamId && Number.isSafeInteger(msg.offset)) {
          subscription.streamId = msg.streamId;
          subscription.offset = msg.offset;
          subscription.exitSent = false;
          for (const cursor of subscription.cursors) {
            cursor.streamId = msg.streamId;
            cursor.offset = msg.offset;
            cursor.exitSent = false;
          }
        }
        if (msg.reset || msg.data) {
          emitLocal(`pty:data:${id}`, (msg.reset ? '\x1bc' : '') + (msg.data || ''), msg.viewport);
        }
      } else if (kind === 'exit') {
        subscription.streamId = subscription.includeExit ? msg.streamId ?? null : null;
        subscription.offset = subscription.streamId ? msg.offset : 0;
        subscription.exitSent = !!subscription.streamId;
        for (const cursor of subscription.cursors) {
          cursor.streamId = subscription.streamId;
          cursor.offset = subscription.offset;
          cursor.exitSent = subscription.exitSent;
        }
        emitLocal(`pty:exit:${id}`, msg);
      }
    };
    ws.onclose = () => {
      if (!current()) return;
      const wait = reconnectDelay(
        subscription,
        openedAt,
        500,
        () => (performanceImpl ? performanceImpl.now() : Date.now()),
      );
      subscription.timer = setTimeoutImpl(() => {
        if (current()) {
          connectPtySocket(id, subscription);
        }
      }, wait);
    };
    return ws;
  }

  function onPtyEvent(kind, id, fn, cursor) {
    if (closed || !id || typeof fn !== 'function') return () => {};
    const remove = addListener(`pty:${kind}:${id}`, fn);
    let subscription = ptySockets.get(id);
    if (!subscription) {
      subscription = {
        listeners: 0,
        socket: null,
        timer: null,
        backoff: 500,
        streamId: cursor?.streamId ?? null,
        offset: cursor?.offset ?? 0,
        exitSent: cursor?.exitSent ?? false,
        includeExit: !!cursor,
        cursors: new Set(),
      };
      ptySockets.set(id, subscription);
      connectPtySocket(id, subscription);
    }
    if (cursor) subscription.cursors.add(cursor);
    subscription.listeners += 1;
    let active = true;
    return () => {
      if (!active) return;
      active = false;
      if (cursor) subscription.cursors.delete(cursor);
      remove();
      if (--subscription.listeners === 0) {
        ptySockets.delete(id);
        clearTimeoutImpl(subscription.timer);
        subscription.socket?.close?.();
      }
    };
  }

  function close() {
    closed = true;
    clearTimeoutImpl(eventsTimer);
    clearTimeoutImpl(wakePongTimer);
    wakePongTimer = null;
    eventsSocket?.close?.();
    for (const sub of ptySockets.values()) {
      clearTimeoutImpl(sub.timer);
      sub.socket?.close?.();
    }
    ptySockets.clear();
    listeners.clear();
  }

  function hasListeners(channel) {
    return (listeners.get(channel)?.size ?? 0) > 0;
  }

  return {
    addListener,
    hasListeners,
    listenerChannelCount: () => listeners.size,
    eventsConnected: () => !closed && eventsSocket?.readyState === 1,
    emitLocal,
    connectEventsWs,
    connectPtySocket,
    onPtyEvent,
    wake,
    close,
  };
}
