import assert from 'node:assert/strict';
import test from 'node:test';
import { GeminiLiveSession } from '../src/gemini-live.js';
import { createVoiceController } from '../src/voice-session.js';
import { voiceShortcutFor } from '../src/voice-controls.js';

function makeSession({ canResume, mediaStream, silentSink = true, tools }) {
  const platform = new EventTarget();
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
  platform.AudioContext = AudioContext;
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
  platform.WebSocket = WebSocket;
  return { window: platform, messages, session: new GeminiLiveSession({ mediaStream, platform, tools }) };
}

const connectOptions = { apiKey: 'test', model: 'test', wsUrl: 'ws://localhost' };

test('Gemini schedules one continuous reply across startup jitter and cancels buffered speech', async () => {
  const { session } = makeSession({ canResume: () => true });
  await session.connect(connectOptions);
  const sources = [];
  Object.assign(session.outCtx, {
    createBuffer: (_, length, rate) => ({
      duration: length / rate, getChannelData: () => new Float32Array(length),
    }),
    createBufferSource() {
      return { connect() {}, start(time) { this.time = time; sources.push(this); }, stop() { this.stopped = true; } };
    },
  });
  const data = Buffer.alloc(960).toString('base64'); // 20 ms of 24 kHz PCM
  const chunk = { modelTurn: { parts: [{ inlineData: { mimeType: 'audio/pcm', data } }] } };
  assert.equal(session.ws.binaryType, 'arraybuffer');
  const receive = (time, serverContent) => {
    session.outCtx.currentTime = time;
    const data = new TextEncoder().encode(JSON.stringify({ serverContent })).buffer;
    session.ws.onmessage({ data });
  };
  for (const time of [1, 1.075, 1.084, 1.098]) receive(time, chunk);
  assert.equal(sources.length, 4);
  for (let i = 1; i < sources.length; i++) {
    assert.equal(sources[i].time, sources[i - 1].time + 0.020);
  }
  assert.ok(sources[0].time <= 1.100);
  receive(1.105, { interrupted: true });
  assert.ok(sources.every(s => s.stopped));
  receive(1.110, chunk);
  assert.ok(sources[4].time > 1.110 && sources[4].time <= 1.210);
  for (const s of sources.slice(0, 4)) s.onended?.();
  assert.equal(session.speaking, true);
  sources[4].onended();
  assert.equal(session.speaking, false);
  receive(2, chunk);
  session.setAudioMuted(true);
  receive(2.020, chunk);
  assert.equal(sources.length, 6);
  assert.ok(sources[5].stopped);
  session.close();
});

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

test('Gemini releases a partially built microphone graph and retries capture', async () => {
  const { window, session } = makeSession({ canResume: () => true });
  await session.connect(connectOptions);
  const original = window.AudioContext.prototype.createMediaStreamSource;
  let failedContext;
  window.AudioContext.prototype.createMediaStreamSource = function () {
    failedContext = this;
    throw new Error('Capture graph unavailable');
  };
  await assert.rejects(session.attachMicStream({}), /Capture graph unavailable/);
  assert.equal(failedContext.state, 'closed');
  assert.equal(session.inCtx, null);

  window.AudioContext.prototype.createMediaStreamSource = original;
  await session.attachMicStream({});
  assert.ok(session.processor);
  session.close();
});

test('disconnecting Gemini drops later tools from an in-flight batch', async () => {
  let finish;
  let secondCalls = 0;
  const { session } = makeSession({ canResume: () => true, tools: [
    { name: 'first', invoke: () => new Promise(resolve => { finish = resolve; }) },
    { name: 'second', invoke: () => { secondCalls++; } },
  ] });
  await session.connect(connectOptions);
  const socket = session.ws;
  const batch = session.handleToolCalls([{ name: 'first' }, { name: 'second' }]);
  session.close();
  finish();
  await batch;
  await socket.onmessage({ data: '{"toolCall":{"functionCalls":[{"name":"second"}]}}' });
  assert.equal(secondCalls, 0);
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

function makeVoiceController(getUserMedia, api = {}) {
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
    sent = [];
    sendMessage(text) { this.sent.push(text); }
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
  const ctl = createVoiceController({
    browser: {
      navigator: { mediaDevices: { getUserMedia } },
      localStorage: { getItem: key => local.get(key), setItem: (key, value) => local.set(key, value) },
    },
    createGeminiSession: () => new GeminiLiveSession(),
    getApi: () => ({
      realtimeMintToken: async () => ({ ok: true, token: 'test', sessionConfig: { provider: 'gemini', model: 'gemini-test', voice: savedVoice } }),
      updateConfig: async () => {},
      getConfig: async () => ({ realtimeQuietMode: true }),
      realtimeSetSessionLive: async () => {},
      ...api,
    }),
    getOrchestratorName: () => 'Boss',
    buildVoicePersona: () => '',
    neutralizeHostile: text => text,
    getVoiceGreetings: () => ['Hi'],
    prepareVoiceRuntime: async () => ({ officeTools: [] }),
    resetRealtimeCost() {},
    endRealtimeCost() {},
    timers: { setInterval() {}, clearInterval() {} },
  });
  return {
    ...ctl,
    snapshot: ctl.getSnapshot,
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

test('Gemini generation can finish before buffered playback ends', async () => {
  const ctl = makeVoiceController(async () => makeInput('Mic'));
  await ctl.connect('full');
  const session = ctl.sessions[0];
  session.speaking = true;
  session.emit('audio_start');
  session.emit('agent_end');
  assert.equal(ctl.snapshot().status, 'responding');
  session.speaking = false;
  session.emit('audio_stopped');
  assert.equal(ctl.snapshot().status, 'listening');
  ctl.disconnect();
});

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

test('switching microphone modes retries a failed capture in the same session', async () => {
  const input = makeInput('Headset');
  let requests = 0;
  const ctl = makeVoiceController(async () => {
    if (++requests === 1) throw Object.assign(new Error(), { name: 'NotReadableError' });
    return input;
  });
  await ctl.connect('full');
  await flush();
  assert.match(ctl.snapshot().error, /could not open the microphone/);
  await ctl.selectVoiceMode('listen');
  await flush();
  assert.equal(requests, 2);
  assert.equal(ctl.sessions.length, 1);
  assert.equal(ctl.sessions[0].stream, input);
  assert.equal(ctl.snapshot().error, null);
  ctl.disconnect();
});

test('Gemini tool calls mute outgoing audio without disabling the selected headphone', async () => {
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
  assert.equal(session.muted, true);
  assert.equal(input.track.enabled, true);
  session.emit('agent_tool_end');
  assert.equal(session.muted, true);
  assert.equal(input.track.enabled, true);
  session.emit('agent_tool_end');
  assert.equal(session.muted, false);
  assert.equal(input.track.enabled, true);
  session.emit('agent_tool_start');
  await ctl.selectVoiceMode('speak');
  session.emit('agent_tool_end');
  assert.equal(session.muted, true);
  assert.equal(input.track.enabled, false);
  await ctl.selectVoiceMode('listen');
  assert.equal(input.track.enabled, true);
  assert.equal(session.muted, false);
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
  assert.equal(voiceShortcutFor({ key: 'F8', code: 'F8' }), 'F8');
  assert.equal(voiceShortcutFor({ key: '∫', code: 'KeyB', altKey: true, shiftKey: true }), 'Alt+Shift+B');
  assert.equal(voiceShortcutFor({ key: 'b', code: 'KeyB' }), null);
  assert.equal(voiceShortcutFor({ key: 'F8', code: 'F8', repeat: true }), null);
});

test('voice starts and stops without locking workspace config and releases event subscriptions', async () => {
  let events;
  let closed = false;
  const writes = [];
  const ctl = makeVoiceController(() => assert.fail('announce only must not request a mic'), {
    getConfig: async () => ({}),
    updateConfig: async patch => { writes.push(patch); },
    watchVoiceUpdates: handlers => { events = handlers; return () => { closed = true; }; },
  });
  await ctl.selectVoiceMode('speak');
  events.completion('Greenhouse');
  events.blocker('Which color?');
  assert.match(ctl.sessions[0].sent.at(-2), /Greenhouse/);
  assert.match(ctl.sessions[0].sent.at(-1), /Which color/);
  await ctl.selectVoiceMode('off');
  assert.equal(closed, true);
  await flush();
  assert.deepEqual(writes, []);
});

test('Gemini cannot confirm a proposal in the same response, even across tool batches', async () => {
  const phrases = [];
  const { session } = makeSession({ canResume: () => true, tools: [
    { name: 'kill_agent', invoke: () => 'Say confirm to go ahead, or cancel.' },
    { name: 'confirm_action', invoke: (_, args) => phrases.push(JSON.parse(args).phrase) },
  ] });
  await session.connect(connectOptions);
  const confirm = { name: 'confirm_action', args: { phrase: 'confirm' } };
  await session.ws.onmessage({ data: '{"serverContent":{"inputTranscription":{"text":"Confirm"}}}' });
  await session.handleToolCalls([{ name: 'kill_agent' }, confirm]);
  await session.handleToolCalls([confirm]);
  assert.deepEqual(phrases, []);
  await session.ws.onmessage({ data: '{"serverContent":{"turnComplete":true}}' });
  await session.handleToolCalls([confirm]);
  assert.deepEqual(phrases, []);
  for (const text of ['Yes.', 'Con', 'firm.']) {
    if (text !== 'firm.') await session.ws.onmessage({ data: '{"serverContent":{"turnComplete":true}}' });
    await session.ws.onmessage({ data: JSON.stringify({serverContent:{inputTranscription:{text}}}) });
    if (text !== 'Con') await session.handleToolCalls([confirm]);
  }
  assert.deepEqual(phrases, ['Yes.', 'Confirm.']);
  session.close();
});

test('a delayed Gemini tool batch cannot use the next turn to authorize a write', async () => {
  for (const name of ['confirm_action', 'remember', 'delegate_to_orchestrator']) {
    const heard = [];
    let release;
    const { session } = makeSession({ canResume: () => true, tools: [
      { name: 'lookup', invoke: () => new Promise(resolve => { release = resolve; }) },
      { name, invoke: (context, args) => heard.push(context?.heard || JSON.parse(args).phrase) },
    ] });
    await session.connect(connectOptions);
    const batch = session.handleToolCalls([{ name: 'lookup' }, { name }]);
    await session.ws.onmessage({ data: '{"serverContent":{"turnComplete":true}}' });
    const text = name === 'remember' ? 'Remember this.' : name === 'delegate_to_orchestrator' ? 'Do research' : 'Confirm.';
    await session.ws.onmessage({ data: JSON.stringify({ serverContent: { inputTranscription: { text } } }) });
    release('done');
    await batch;
    assert.deepEqual(heard, []);
    await session.handleToolCalls([{ name }]);
    assert.deepEqual(heard, [text]);
    session.close();
  }
});

test('Gemini must not turn a failed assignment into a new card without new speech', async () => {
  const changes = [];
  const { session } = makeSession({ canResume: () => true, tools: [
    { name: 'assign_task', invoke: () => 'Use the exact task title or ID.' },
    { name: 'create_task', invoke: () => changes.push('created') },
  ] });
  await session.connect(connectOptions);
  const words = text => session.ws.onmessage({ data: JSON.stringify({ serverContent: { inputTranscription: { text } } }) });
  const end = () => session.ws.onmessage({ data: '{"serverContent":{"turnComplete":true}}' });
  await words('Assign the painting to Ada');
  await session.handleToolCalls([{ name: 'assign_task' }]);
  await end();
  await session.handleToolCalls([{ name: 'create_task' }]);
  assert.deepEqual(changes, []);
  await end();
  await words('Create the painting task');
  await session.handleToolCalls([{ name: 'create_task' }, { name: 'create_task' }]);
  assert.deepEqual(changes, ['created']);
  session.close();
});

test('Gemini receives optional arguments even when the OpenAI SDK requires every field', async () => {
  const { prepareVoiceTools } = await import('../src/voice-session.js');
  const messages = build => [build({ name: 'get_messages', parameters: {
    type: 'object', properties: { agentId: { type: 'string' }, messageId: { type: 'string' } }, required: [],
  } })];
  const strict = ({ name, parameters }) => ({ name, invoke: () => 'mail',
    parameters: { ...parameters, required: Object.keys(parameters.properties) } });
  const { officeTools, geminiTools } = prepareVoiceTools(strict, messages);
  assert.deepEqual(officeTools[0].parameters.required, ['agentId', 'messageId']);
  const fixture = makeSession({ canResume: () => true, tools: geminiTools });
  await fixture.session.connect(connectOptions);
  assert.deepEqual(fixture.messages[0].setup.tools[0].functionDeclarations[0].parameters.required, []);
  await fixture.session.handleToolCalls([{ name: 'get_messages', args: { agentId: 'editor' } }]);
  assert.equal(fixture.messages.at(-1).toolResponse.functionResponses[0].response.output, 'mail');
  fixture.session.close();
});

test('Gemini rejects a placeholder for execution and forwards the actual speech once', async () => {
  const actions = [];
  const { session } = makeSession({ canResume: () => true, tools: [
    { name: 'create_task', invoke: () => actions.push('card') },
    { name: 'delegate_to_orchestrator', invoke: ctx => actions.push(ctx.heard) },
  ] });
  await session.connect(connectOptions);
  const work = { name:'delegate_to_orchestrator', id:'w1' };
  const card = { name:'create_task', id:'card' };
  await session.handleToolCalls([work]);
  const text = 'Add screenshots to this task';
  await session.ws.onmessage({ data: JSON.stringify({serverContent:{inputTranscription:{text}}}) });
  await session.handleToolCalls([card,work,work,card]);
  assert.deepEqual(actions,[text]);
  session.close();
});
