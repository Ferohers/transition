import { reconnectDelay } from './ws-client.js';

// Reattach only the display transport. Never navigate, reopen a session or
// queue input. A successful WebSocket handshake does not mean Firefox is ready.
export function watchBrowserStream({ connect, onState, onMessage,
  setTimer = setTimeout, cancelTimer = clearTimeout }) {
  let socket = null, timer, finished = false, attempts = 0;
  const retry = { backoff: 400 };

  function detach() {
    cancelTimer(timer);
    const old = socket;
    socket = null;
    if (!old) return;
    old.onmessage = old.onerror = old.onclose = null;
    try { old.close(); } catch {}
  }

  function stop() {
    finished = true;
    detach();
  }

  function start() {
    if (finished) return;
    onState(attempts ? 'reconnecting' : 'connecting');
    let ws;
    let liveAt = null;
    function dropped() {
      if (finished || (ws && socket !== ws)) return;
      detach();
      if (liveAt !== null && performance.now() - liveAt >= 15000) attempts = 0;
      if (++attempts > 5) {
        finished = true;
        onState('disconnected');
        return;
      }
      onState('reconnecting');
      timer = setTimer(start, reconnectDelay(retry, liveAt, 400));
    }
    try { socket = ws = connect(); } catch { dropped(); return; }
    timer = setTimer(dropped, 15000);
    ws.onerror = ws.onclose = dropped;
    ws.onmessage = ({data}) => {
      if (socket !== ws || typeof data !== 'string') return;
      let msg;
      try { msg = JSON.parse(data); } catch { return; }
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'error' && msg.code === 'session_closed') {
        stop();
        onState('closed');
        return;
      }
      if (msg.type === 'error' && liveAt === null) {
        dropped();
        return;
      }
      if (msg.type === 'frame') {
        if (!msg.data || typeof msg.data !== 'string') return;
        if (liveAt === null) {
          cancelTimer(timer);
          liveAt = performance.now();
          onState('live', ws);
        }
      }
      onMessage(msg, ws);
    };
  }
  start();
  return stop;
}
