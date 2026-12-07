import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const bundle = readFileSync(new URL('../assets/index--nBMM_aP.js', import.meta.url), 'utf8');
const start = bundle.indexOf('\nclass GeminiLiveSession');
const end = bundle.indexOf('\nfunction requestVoiceInput', start);
assert.ok(start >= 0 && end > start);
const voiceNameHelper = bundle.slice(bundle.indexOf('\nfunction geminiVoiceName'), start);

function makeSession({ canResume, mediaStream, silentSink = true }) {
  const window = new EventTarget();
  const messages = [];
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
      queueMicrotask(() => {
        this.onopen();
        this.onmessage({ data: '{"setupComplete":true}' });
      });
    }
    send(message) {
      messages.push(JSON.parse(message));
    }
    close() {}
  }
  const GeminiLiveSession = runInNewContext(`${voiceNameHelper}\n(${bundle.slice(start, end)})`, { window, WebSocket });
  return { window, messages, session: new GeminiLiveSession({ mediaStream }) };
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

test('Gemini setup sends the selected voice and leaves provider default unset', async () => {
  for (const voice of ['Puck', 'Veda', '']) {
    const { session, messages } = makeSession({ canResume: () => true });
    await session.connect({ ...connectOptions, voice });
    const config = messages[0].setup.generationConfig;
    assert.equal(config.speechConfig?.voiceConfig.prebuiltVoiceConfig.voiceName, voice || undefined);
    session.close();
  }
});

function makeVoiceController(getUserMedia) {
  const stateStart = bundle.lastIndexOf('\nlet state = {', start);
  const stateEnd = bundle.indexOf('\nfunction geminiStripSchema', stateStart);
  const controllerEnd = bundle.indexOf('\nfunction notifyVoiceMode', end);
  const sessions = [];
  const local = new Map([['cth.voiceInputDevice', 'headset']]);
  let savedVoice = 'Kore';
  class GeminiLiveSession {
    callbacks = new Map();

    constructor() {
      sessions.push(this);
    }
    on(name, callback) {
      this.callbacks.set(name, callback);
    }
    emit(name, data) {
      this.callbacks.get(name)?.(data);
    }
    async connect(params) {
      this.params = params;
    }
    async attachMicStream(stream) {
      this.stream = stream;
    }
    mute(muted) {
      this.muted = muted;
    }
    setAudioMuted(muted) {
      this.audioMuted = muted;
    }
    close() {
      this.closed = true;
    }
  }
  const ctl = runInNewContext(`
    ${voiceNameHelper}
    ${bundle.slice(stateStart, stateEnd)}
    ${bundle.slice(end, controllerEnd)}
    ({ connect, disconnect, selectVoiceMode, setDeviceId, applySavedGeminiVoice, voiceShortcutFor, snapshot: () => state })
  `, {
    GeminiLiveSession,
    navigator: { mediaDevices: { getUserMedia } },
    window: {
      localStorage: { getItem: key => local.get(key), setItem: (key, value) => local.set(key, value) },
      cth: {
        realtimeMintToken: async () => ({ ok: true, token: 'test', sessionConfig: { provider: 'gemini', model: 'gemini-test', voice: savedVoice } }),
        realtimeDrainCompletions: async () => [],
        updateConfig: async () => {},
        getConfig: async () => ({ realtimeQuietMode: true }),
        realtimeSetSessionLive: async () => {}
      }
    },
    console: { log() {} },
    realtimeSessionSummary: async () => '',
    getOrchestratorName: () => 'Boss',
    buildVoicePersona: () => '',
    realtimeReadTools: () => [],
    realtimeActionTools: () => [],
    resetRealtimeCost() {},
    endRealtimeCost() {},
    setInterval() {},
    clearInterval() {}
  });
  return {
    ...ctl,
    sessions,
    saveVoice(voice) {
      savedVoice = voice;
      ctl.applySavedGeminiVoice(voice);
    }
  };
}

function makeInput(label) {
  const track = Object.assign(new EventTarget(), {
    label,
    readyState: 'live',
    enabled: true,
    stop() { this.readyState = 'ended'; }
  });
  return { track, getAudioTracks: () => [track], getTracks: () => [track] };
}

const flush = () => new Promise(resolve => setImmediate(resolve));

test('a late permission result is stopped when voice has been disconnected and reopened', async () => {
  const requests = [];
  const ctl = makeVoiceController(() => new Promise(resolve => requests.push(resolve)));
  await ctl.connect('full');
  await ctl.selectVoiceMode('off');
  assert.equal(ctl.sessions[0].closed, true);
  await ctl.connect('listen');
  assert.equal(requests.length, 2);
  const oldInput = makeInput('Old input');
  const newInput = makeInput('Headset');
  requests[1](newInput);
  requests[0](oldInput);
  await flush();
  assert.equal(oldInput.track.readyState, 'ended');
  assert.equal(ctl.sessions[0].stream, undefined);
  assert.equal(ctl.sessions[1].stream, newInput);
  assert.equal(ctl.snapshot().inputLabel, 'Headset');
  assert.equal(ctl.snapshot().voice, 'Kore');
  ctl.sessions[0].emit('error', { error: 'Stale error' });
  assert.equal(ctl.snapshot().error, null);
  ctl.disconnect();
  assert.equal(newInput.track.readyState, 'ended');
});

test('switching to announce while capture is pending keeps the microphone off', async () => {
  const requests = [];
  const ctl = makeVoiceController(() => new Promise(resolve => requests.push(resolve)));
  await ctl.connect('speak');
  assert.equal(requests.length, 0);
  await ctl.selectVoiceMode('full');
  await ctl.selectVoiceMode('listen');
  assert.equal(requests.length, 1);
  await ctl.selectVoiceMode('speak');
  const input = makeInput('Headset');
  requests[0](input);
  await flush();
  assert.equal(input.track.readyState, 'ended');
  assert.equal(ctl.sessions[0].stream, undefined);
  assert.equal(ctl.sessions[0].muted, true);
  ctl.disconnect();
});

test('selected headphone reaches capture and tool events respect the selected mode', async () => {
  const input = makeInput('Headphones');
  const requests = [];
  const ctl = makeVoiceController(async (constraints) => {
    requests.push(constraints.audio.deviceId?.exact);
    return input;
  });
  await ctl.connect('full');
  await flush();
  assert.deepEqual(requests, ['headset']);
  const session = ctl.sessions[0];
  assert.equal(session.params.voice, 'Kore');
  session.emit('agent_tool_start');
  session.emit('agent_tool_start');
  assert.equal(input.track.enabled, false);
  session.emit('agent_tool_end');
  assert.equal(input.track.enabled, false);
  await ctl.selectVoiceMode('speak');
  session.emit('agent_tool_end');
  assert.equal(input.track.enabled, false);
  await ctl.selectVoiceMode('listen');
  assert.equal(input.track.enabled, true);
  assert.equal(session.audioMuted, true);
  ctl.disconnect();
});

test('choosing a different microphone restarts active voice in the same mode', async () => {
  const requests = [];
  const inputs = [makeInput('Headset'), makeInput('Other microphone')];
  const ctl = makeVoiceController(async ({ audio }) => {
    requests.push(audio.deviceId?.exact);
    return inputs[requests.length - 1];
  });
  await ctl.connect('listen');
  await flush();
  ctl.setDeviceId('other');
  await flush();
  assert.deepEqual(requests, ['headset', 'other']);
  assert.equal(inputs[0].track.readyState, 'ended');
  assert.equal(ctl.sessions[0].closed, true);
  assert.equal(ctl.snapshot().voiceMode, 'listen');
  assert.equal(ctl.snapshot().inputLabel, 'Other microphone');
  assert.equal(ctl.sessions[1].audioMuted, true);
  ctl.disconnect();
});

test('saving a new Gemini voice reconnects the active mode only when the voice changes', async () => {
  const ctl = makeVoiceController(() => assert.fail('announce mode must not open the microphone'));
  await ctl.connect('speak');
  ctl.saveVoice('Kore');
  await flush();
  assert.equal(ctl.sessions.length, 1);
  ctl.saveVoice('Puck');
  await flush();
  assert.equal(ctl.sessions[0].closed, true);
  assert.equal(ctl.sessions[1].params.voice, 'Puck');
  assert.equal(ctl.snapshot().voice, 'Puck');
  assert.equal(ctl.snapshot().voiceMode, 'speak');
  ctl.disconnect();
  ctl.saveVoice('Veda');
  await flush();
  assert.equal(ctl.sessions.length, 2);
});

test('voice shortcut accepts function keys and modifier chords without consuming ordinary typing', () => {
  const { voiceShortcutFor } = makeVoiceController(() => {});
  assert.equal(voiceShortcutFor({ key: 'F8', code: 'F8' }), 'F8');
  assert.equal(voiceShortcutFor({ key: '∫', code: 'KeyB', altKey: true, shiftKey: true }), 'Alt+Shift+B');
  assert.equal(voiceShortcutFor({ key: 'b', code: 'KeyB' }), null);
  assert.equal(voiceShortcutFor({ key: 'F8', code: 'F8', repeat: true }), null);
});
