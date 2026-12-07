import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');
const start = bundle.indexOf('\nclass GeminiLiveSession');
const end = bundle.indexOf('\nasync function acquireMicStream', start);
assert.ok(start >= 0 && end > start);

function makeSession({ canResume, mediaStream, silentSink = true }) {
  const window = new EventTarget();
  class AudioContext {
    state = 'suspended';
    resumeCalls = 0;

    constructor(options) {
      this.sinkId = options?.sinkId?.type;
    }
    async resume() {
      this.resumeCalls++;
      if (canResume()) {
        this.state = 'running';
        return;
      }
      await new Promise(() => {});
    }
    async close() {
      this.state = 'closed';
    }
    createMediaStreamSource() {
      return { connect() {}, disconnect() {} };
    }
    createGain() {
      return { gain: {}, connect() {}, disconnect() {} };
    }
    createScriptProcessor() {
      return { connect() {}, disconnect() {} };
    }
  }
  if (silentSink) AudioContext.prototype.setSinkId = async () => {};
  window.AudioContext = AudioContext;
  class WebSocket {
    static OPEN = 1;
    readyState = 1;

    constructor() {
      queueMicrotask(() => this.onmessage({ data: '{"setupComplete":true}' }));
    }
    close() {}
  }
  const GeminiLiveSession = runInNewContext(`(${bundle.slice(start, end)})`, { window, WebSocket });
  return { window, session: new GeminiLiveSession({ mediaStream }) };
}

const connectOptions = { apiKey: 'test', model: 'test', wsUrl: 'ws://localhost' };

test('Gemini starts a suspended microphone context as soon as capture is available', async () => {
  const { session } = makeSession({ canResume: () => true, mediaStream: {} });
  await session.connect(connectOptions);
  assert.equal(session.inCtx.state, 'running');
  assert.equal(session.inCtx.resumeCalls, 1);
  assert.equal(session.inCtx.sinkId, 'none');
  assert.equal(session.outCtx.sinkId, undefined);
  session.close();
});

test('Gemini announce-only playback unlocks without acquiring a microphone', async () => {
  let userGesture = false;
  const { window, session } = makeSession({ canResume: () => userGesture, silentSink: false });
  session.mute(true);
  await session.connect(connectOptions);
  assert.equal(session.inCtx, null);
  assert.equal(session.outCtx.state, 'suspended');

  userGesture = true;
  window.dispatchEvent(new Event('click'));
  assert.equal(session.outCtx.state, 'running');

  // A later switch to a microphone mode must also work without the silent sink API.
  session.mute(false);
  await session.attachMicStream({});
  assert.equal(session.inCtx.state, 'running');
  assert.equal(session.inCtx.sinkId, undefined);
  session.close();
});

test('closing Gemini removes the pending audio unlock', async () => {
  const { window, session } = makeSession({ canResume: () => false });
  await session.connect(connectOptions);
  session.close();
  let unlocks = 0;
  session.resumeAudio = () => { unlocks++; };
  window.dispatchEvent(new Event('click'));
  window.dispatchEvent(new Event('keydown'));
  assert.equal(unlocks, 0);
});
