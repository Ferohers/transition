import assert from 'node:assert/strict';
import test from 'node:test';

test('cth-web.js initializes window.cth without ReferenceError', async () => {
  const origSetTimeout = globalThis.setTimeout;
  const origSetInterval = globalThis.setInterval;
  const unrefTimeout = (fn, ms, ...args) => {
    const t = origSetTimeout(fn, ms, ...args);
    t.unref?.();
    return t;
  };
  const unrefInterval = (fn, ms, ...args) => {
    const t = origSetInterval(fn, ms, ...args);
    t.unref?.();
    return t;
  };
  globalThis.setTimeout = unrefTimeout;
  globalThis.setInterval = unrefInterval;
  const prev = {
    window: globalThis.window,
    document: globalThis.document,
    navigator: globalThis.navigator,
    XMLHttpRequest: globalThis.XMLHttpRequest,
    fetch: globalThis.fetch,
    WebSocket: globalThis.WebSocket,
    BroadcastChannel: globalThis.BroadcastChannel,
  };
  try {
    globalThis.BroadcastChannel = undefined;
    globalThis.window = {
      location: { origin: 'http://127.0.0.1:3110', protocol: 'http:', host: '127.0.0.1:3110', pathname: '/' },
      localStorage: { length: 0, getItem: () => null, setItem: () => {}, removeItem: () => {}, key: () => null },
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
      setTimeout: unrefTimeout,
      clearTimeout,
    };
    globalThis.document = { visibilityState: 'visible', hidden: false, addEventListener: () => {} };
    Object.defineProperty(globalThis, 'navigator', {
      value: { platform: 'MacIntel', userAgent: 'Safari' },
      configurable: true,
    });
    globalThis.XMLHttpRequest = class {
      open() {}
      send() {
        this.status = 200;
        this.responseText = '{}';
      }
    };
    globalThis.fetch = async () => ({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => ({ ok: true }),
    });
    globalThis.WebSocket = class {
      addEventListener() {}
      close() {}
    };

    await import('../cth-web.js');
    assert.equal(typeof globalThis.window.cth?.usageNoticeNeeded, 'function');
    assert.equal(typeof globalThis.window.cth?.getConfig, 'function');
    assert.equal(typeof globalThis.window.cth?.spawnPty, 'function');
    assert.equal(typeof globalThis.window.cth?.chooseFolder, 'function');
  } finally {
    globalThis.window = prev.window;
    globalThis.document = prev.document;
    globalThis.XMLHttpRequest = prev.XMLHttpRequest;
    globalThis.fetch = prev.fetch;
    globalThis.WebSocket = prev.WebSocket;
    globalThis.BroadcastChannel = prev.BroadcastChannel;
    globalThis.setTimeout = origSetTimeout;
    globalThis.setInterval = origSetInterval;
  }
});
