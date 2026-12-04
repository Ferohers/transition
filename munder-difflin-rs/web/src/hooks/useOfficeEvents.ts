import { useEffect, useRef } from 'react';

export interface OfficeEventMessage {
  channel: string;
  payload: Record<string, unknown>;
}

/**
 * Lightweight `/ws/events` subscriber with automatic exponential backoff.
 * Replaces the legacy Electron-style event listener glue in `cth-web.js` for new React/TS views.
 */
export function useOfficeEvents(onEvent: (event: OfficeEventMessage) => void) {
  const handlerRef = useRef(onEvent);
  handlerRef.current = onEvent;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof WebSocket === 'undefined') return;
    let alive = true;
    let ws: WebSocket | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let delay = 1000;

    const connect = () => {
      if (!alive) return;
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${proto}//${window.location.host}/ws/events`;
      try {
        ws = new WebSocket(url);
      } catch {
        schedule();
        return;
      }
      ws.addEventListener('open', () => {
        delay = 1000;
      });
      ws.addEventListener('message', (ev) => {
        try {
          const parsed = JSON.parse(String(ev.data)) as { channel?: unknown; payload?: unknown };
          if (typeof parsed.channel === 'string') {
            handlerRef.current({
              channel: parsed.channel,
              payload:
                parsed.payload && typeof parsed.payload === 'object'
                  ? (parsed.payload as Record<string, unknown>)
                  : {},
            });
          }
        } catch {
          // ignore malformed frames
        }
      });
      ws.addEventListener('close', () => {
        ws = null;
        schedule();
      });
      ws.addEventListener('error', () => {
        try {
          ws?.close();
        } catch {
          // ignore
        }
      });
    };

    const schedule = () => {
      if (!alive) return;
      if (timer) clearTimeout(timer);
      timer = setTimeout(connect, delay);
      delay = Math.min(delay * 2, 15_000);
    };

    connect();
    return () => {
      alive = false;
      if (timer) clearTimeout(timer);
      try {
        ws?.close();
      } catch {
        // ignore
      }
    };
  }, []);
}
