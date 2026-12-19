import { cardOnly } from "./voice-delegation.js";
import { MicPcm16k } from "./mic-pcm.js";

function geminiStripSchema(node) {
  if (!node || typeof node !== "object") return node;
  if (Array.isArray(node)) return node.map(geminiStripSchema);
  const out = {};
  for (const [k, v] of Object.entries(node)) {
    if (k === "$schema" || k === "additionalProperties" || k === "default") continue;
    out[k] = geminiStripSchema(v);
  }
  return out;
}
function geminiBase64FromInt16(int16) {
  const bytes = new Uint8Array(int16.buffer, int16.byteOffset, int16.byteLength);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}
function geminiInt16FromBase64(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Int16Array(bytes.buffer);
}
// Schedule ahead once per burst. Consecutive packets share a sample clock.
const PLAYBACK_LEAD_SECONDS = 0.080;
const GEMINI_WORKLET_URL = new URL("./gemini-pcm-worklet.js", import.meta.url);
export function geminiVoiceName(value) {
  const name = typeof value === "string" ? value.trim() : "";
  return name.toLowerCase() === "default" ? "" : name;
}
export class GeminiLiveSession {
  constructor({ instructions = "", tools = [], mediaStream = null, outputDeviceId = null, platform = globalThis } = {}) {
    this.platform = platform;
    this.instructions = instructions;
    this.tools = tools || [];
    this.turnId = 0;
    this.delegationIds = new Map();
    this.toolsThisTurn = false;
    this.heard = "";
    this.memoryRequested = false;
    this.taskWriteSinceSpeech = false;
    this.toolMap = new Map(this.tools.map((t) => [t.name, t]));
    this.mediaStream = mediaStream || null;
    this.outputDeviceId = outputDeviceId;
    this.listeners = new Map();
    this.ws = null;
    this.muted = false;
    this.inCtx = null;
    this.outCtx = null;
    this.processor = null;
    this._micSource = null;
    this._micZeroGain = null;
    this.nextPlayTime = 0;
    this.activeSources = new Set();
    this.speaking = false;
    this.transport = {
      sendEvent: (ev) => {
        const text = ev?.item?.content?.[0]?.text;
        if (text) this.sendMessage(text, false);
      }
    };
  }
  on(event, fn) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(fn);
  }
  emit(event, payload) {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const fn of set) {
      try { fn(payload); } catch {}
    }
  }
  mute(v) {
    this.muted = !!v;
  }
  setAudioMuted(v) {
    this.audioMuted = !!v;
    if (this.audioMuted) this.stopPlayback();
  }
  sendMessage(text, turnComplete = true) {
    if (!this.ws || this.ws.readyState !== this.platform.WebSocket.OPEN) return;
    this.ws.send(JSON.stringify({
      clientContent: {
        turns: [{ role: "user", parts: [{ text }] }],
        turnComplete
      }
    }));
  }
  stopPlayback() {
    for (const src of this.activeSources) {
      try { src.stop(); } catch {}
    }
    this.activeSources.clear();
    if (this.outCtx) this.nextPlayTime = this.outCtx.currentTime;
    if (this.speaking) {
      this.speaking = false;
      this.emit("audio_interrupted");
    }
  }
  playPcm24k(b64) {
    if (!this.outCtx || this.audioMuted) return;
    const pcm = geminiInt16FromBase64(b64);
    if (!pcm.length) return;
    const buf = this.outCtx.createBuffer(1, pcm.length, 24000);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < pcm.length; i++) ch[i] = pcm[i] / 32768;
    const src = this.outCtx.createBufferSource();
    src.buffer = buf;
    src.connect(this.outCtx.destination);
    const now = this.outCtx.currentTime;
    const startAt = !this.speaking || this.nextPlayTime < now
      ? now + PLAYBACK_LEAD_SECONDS : this.nextPlayTime;
    this.nextPlayTime = startAt + buf.duration;
    this.activeSources.add(src);
    if (!this.speaking) {
      this.speaking = true;
      this.emit("audio_start");
    }
    src.onended = () => {
      this.activeSources.delete(src);
      if (this.activeSources.size === 0 && this.speaking) {
        this.speaking = false;
        this.emit("audio_stopped");
      }
    };
    src.start(startAt);
  }
  async handleToolCalls(calls) {
    const ws = this.ws;
    if (!ws || !Array.isArray(calls) || !calls.length) return;
    const turnId = this.turnId;
    const heard = this.heard;
    this.emit("agent_tool_start");
    const responses = [];
    for (const fc of calls) {
      if (this.ws !== ws) return;
      // An earlier tool in this batch may have awaited I/O past a turn
      // boundary. Never borrow the next utterance or consume its permissions.
      if (turnId !== this.turnId) {
        responses.push({ id: fc.id, name: fc.name, response: { error: "The operator turn ended. Ask again." } });
        continue;
      }
      // A proposal and its confirmation must be separated by a spoken turn.
      // Providers can split one response across multiple toolCall frames.
      const premature = fc.name === "confirm_action" && (this.toolsThisTurn || !heard.trim());
      this.toolsThisTurn = true;
      const tool = this.toolMap.get(fc.name);
      let result;
      try {
        if (premature) {
          result = { error: "Wait for the operator to confirm in a separate turn." };
        } else if (this.taskWriteSinceSpeech && ["create_task", "delegate_to_orchestrator"].includes(fc.name)) {
          result = { error: "Do not create another card or replace a failed edit with a new card. Wait for a new spoken request." };
        } else if (fc.name === "create_task" && !cardOnly(heard)) {
          result = { error: "No card created. For an execution request use delegate_to_orchestrator." };
        } else if (!tool) {
          result = { error: `unknown tool ${fc.name}` };
        } else {
          // A model-supplied argument is not evidence that the operator
          // actually said "confirm". Give the bridge the utterance itself.
          const args = fc.name === "confirm_action" ? { phrase: heard } : fc.args;
          // Gemini can send turnComplete between chained calls without any
          // new operator input. An unsuccessful edit is not a request to create.
          if (["create_task", "assign_task", "update_task", "delete_task"].includes(fc.name)) {
            this.taskWriteSinceSpeech = true;
          }
          let context = null;
          if (fc.name === "delegate_to_orchestrator") {
            if (!heard.trim() || this.memoryRequested) throw new Error("Wait for a new spoken work request.");
            this.taskWriteSinceSpeech = true;
            const requestId = this.delegationIds.get(fc.id) || crypto.randomUUID();
            if (fc.id) this.delegationIds.set(fc.id, requestId);
            context = { heard, requestId };
          }
          if (fc.name === "remember") {
            if (this.memoryRequested) throw new Error("Wait for a new spoken request before saving another note.");
            this.memoryRequested = true;
            context = { heard };
          }
          const out = await tool.invoke(context, JSON.stringify(args ?? {}));
          result = typeof out === "string" ? { output: out } : out ?? { ok: true };
        }
      } catch (err) {
        result = { error: err instanceof Error ? err.message : String(err) };
      }
      responses.push({ id: fc.id, name: fc.name, response: result });
    }
    if (this.ws !== ws) return;
    this.emit("agent_tool_end");
    if (ws.readyState === this.platform.WebSocket.OPEN) {
      ws.send(JSON.stringify({ toolResponse: { functionResponses: responses } }));
    }
  }
  async connect({ apiKey, model, wsUrl, voice }) {
    const AudioCtx = this.platform.AudioContext || this.platform.webkitAudioContext;
    const output = new AudioCtx({ sampleRate: 24000 });
    this.outCtx = output;
    this.resumeAudio();
    if (this.outputDeviceId && typeof output.setSinkId === "function") {
      try { await output.setSinkId(this.outputDeviceId); } catch {}
      if (this.outCtx !== output) return;
    }
    const url = `${wsUrl}?access_token=${encodeURIComponent(apiKey)}`;
    const functionDeclarations = this.tools.map((t) => {
      const decl = { name: t.name, description: t.description || "" };
      if (t.parameters && typeof t.parameters === "object") {
        decl.parameters = geminiStripSchema(t.parameters);
      }
      return decl;
    });
    const fullModel = model.startsWith("models/") ? model : `models/${model}`;
    const voiceName = geminiVoiceName(voice);
    await new Promise((resolve, reject) => {
      const ws = new this.platform.WebSocket(url);
      // Decode binary messages synchronously so adjacent PCM packets and
      // interruption events cannot overtake each other during Blob reads.
      ws.binaryType = "arraybuffer";
      const decoder = new TextDecoder();
      this.ws = ws;
      let settled = false;
      ws.onopen = () => {
        if (this.ws !== ws) return;
        const generationConfig = {
          responseModalities: ["AUDIO"],
          thinkingConfig: { thinkingLevel: "MINIMAL" }
        };
        if (voiceName) {
          generationConfig.speechConfig = {
            voiceConfig: { prebuiltVoiceConfig: { voiceName } }
          };
        }
        ws.send(JSON.stringify({
          setup: {
            model: fullModel,
            generationConfig,
            ...(this.toolMap.has("confirm_action") || this.toolMap.has("remember") || this.toolMap.has("delegate_to_orchestrator") ? { inputAudioTranscription: {} } : {}),
            contextWindowCompression: {
              triggerTokens: "104857",
              slidingWindow: { targetTokens: "52428" }
            },
            systemInstruction: { parts: [{ text: this.instructions }] },
            ...(functionDeclarations.length ? { tools: [{ functionDeclarations }] } : {})
          }
        }));
      };
      ws.onerror = () => {
        if (!settled) {
          settled = true;
          reject(new Error("Gemini Live WebSocket connection failed"));
        } else {
          this.emit("error", { error: new Error("Gemini Live WebSocket error") });
        }
      };
      ws.onclose = (ev) => {
        if (!settled) {
          settled = true;
          reject(new Error(`Gemini Live closed (${ev.code})`));
        } else {
          if (ev.code !== 1e3) {
            this.emit("error", { error: new Error(`Gemini Live closed (${ev.code})`) });
          }
          this.emit("closed", { code: ev.code, reason: ev.reason || "" });
        }
      };
      ws.onmessage = (ev) => {
        try {
          if (this.ws !== ws) return;
          const text = typeof ev.data === "string" ? ev.data : decoder.decode(ev.data);
          const msg = JSON.parse(text);
          if (msg.setupComplete && !settled) {
            settled = true;
            resolve();
            return;
          }
          if (msg.usageMetadata) {
            this.emit("transport_event", {
              type: "response.done",
              response: {
                usage: {
                  input_tokens: msg.usageMetadata.promptTokenCount || 0,
                  output_tokens: msg.usageMetadata.responseTokenCount || 0
                }
              }
            });
          }
          if (msg.serverContent?.interrupted) {
            this.stopPlayback();
            this.turnId++;
            this.heard = "";
            this.memoryRequested = false;
          }
          const parts = msg.serverContent?.modelTurn?.parts;
          if (Array.isArray(parts)) {
            for (const part of parts) {
              if (part.inlineData?.data && String(part.inlineData.mimeType || "").startsWith("audio/pcm")) {
                this.playPcm24k(part.inlineData.data);
              }
            }
          }
          const words = msg.serverContent?.inputTranscription?.text;
          if (words) {
            if (!this.heard.trim() && words.trim()) this.taskWriteSinceSpeech = false;
            this.heard = (this.heard + words).slice(0, 2049);
          }
          if (msg.toolCall?.functionCalls) {
            void this.handleToolCalls(msg.toolCall.functionCalls);
          }
          if (msg.serverContent?.turnComplete) {
            this.turnId++;
            this.memoryRequested = false;
            this.heard = "";
            this.toolsThisTurn = false;
            this.emit("agent_end");
          }
        } catch (err) {
          this.emit("error", { error: err });
        }
      };
    });
    if (this.mediaStream && !this.muted) {
      await this.attachMicStream(this.mediaStream);
    }
  }
  resumeAudio() {
    // Chrome can leave a context suspended until the page gets a user gesture.
    // Try now in case the gesture or microphone permission has already unlocked audio.
    const contexts = [this.inCtx, this.outCtx].filter((ctx) => ctx?.state === "suspended");
    if (!contexts.length) {
      this.removeAudioUnlock();
      return;
    }
    if (!this._unlockAudio) {
      this._unlockAudio = new AbortController();
      const options = { signal: this._unlockAudio.signal, capture: true };
      const resume = () => this.resumeAudio();
      this.platform.addEventListener("click", resume, options);
      this.platform.addEventListener("keydown", resume, options);
    }
    for (const ctx of contexts) {
      // A blocked resume can stay pending. Don't wait on it to connect the session.
      void ctx.resume().then(() => {
        if (this.inCtx?.state !== "suspended" && this.outCtx?.state !== "suspended") {
          this.removeAudioUnlock();
        }
      }).catch(() => {});
    }
  }
  removeAudioUnlock() {
    if (!this._unlockAudio) return;
    this._unlockAudio.abort();
    this._unlockAudio = null;
  }
  async attachMicStream(mediaStream) {
    if (!mediaStream || this.inCtx || this.ws?.readyState !== this.platform.WebSocket.OPEN) return;
    this.mediaStream = mediaStream;
    const AudioCtx = this.platform.AudioContext || this.platform.webkitAudioContext;
    // Capture needs a rendering clock but should not open a second speaker output.
    const silentSink = typeof AudioCtx.prototype.setSinkId === "function";
    const input = silentSink ? new AudioCtx({ sinkId: { type: "none" } }) : new AudioCtx();
    this.inCtx = input;
    try {
      await this.connectMicGraph(input, mediaStream);
    } catch (error) {
      if (this.inCtx === input) this.releaseMic();
      throw error;
    }
  }
  async connectMicGraph(input, mediaStream) {
    this.resumeAudio();
    const source = input.createMediaStreamSource(mediaStream);
    this._micSource = source;
    const zeroGain = input.createGain();
    this._micZeroGain = zeroGain;
    zeroGain.gain.value = 0;
    zeroGain.connect(input.destination);
    const sendPcmChunk = (pcm) => {
      if (this.inCtx !== input || this.muted || this.ws?.readyState !== this.platform.WebSocket.OPEN) return;
      this.ws.send(JSON.stringify({
        realtimeInput: {
          audio: {
            mimeType: "audio/pcm;rate=16000",
            data: geminiBase64FromInt16(pcm)
          }
        }
      }));
    };
    if (input.audioWorklet && typeof this.platform.AudioWorkletNode === "function") {
      try {
        await input.audioWorklet.addModule(GEMINI_WORKLET_URL.href);
        if (this.inCtx !== input || this.ws?.readyState !== this.platform.WebSocket.OPEN) return;
        const node = new this.platform.AudioWorkletNode(input, "gemini-pcm-worklet");
        node.port.onmessage = (ev) => {
          if (ev.data instanceof ArrayBuffer) {
            sendPcmChunk(new Int16Array(ev.data));
          }
        };
        source.connect(node);
        node.connect(zeroGain);
        this.processor = node;
        return;
      } catch {
        // Fall back for browsers that cannot load or create the worklet.
      }
    }
    if (this.inCtx !== input || this.ws?.readyState !== this.platform.WebSocket.OPEN) return;
    this.processor = input.createScriptProcessor(4096, 1, 1);
    const mic = new MicPcm16k(input.sampleRate, sendPcmChunk);
    this.processor.onaudioprocess = (ev) => {
      mic.push(ev.inputBuffer.getChannelData(0));
    };
    source.connect(this.processor);
    this.processor.connect(zeroGain);
  }
  releaseMic() {
    try { this._micSource?.disconnect(); } catch {}
    this._micSource = null;
    try { this.processor?.disconnect(); } catch {}
    this.processor = null;
    try { this._micZeroGain?.disconnect(); } catch {}
    this._micZeroGain = null;
    void this.inCtx?.close().catch(() => {});
    this.inCtx = null;
    this.mediaStream = null;
  }
  close() {
    this.heard = "";
    this.removeAudioUnlock();
    this.stopPlayback();
    this.releaseMic();
    void this.outCtx?.close().catch(() => {});
    this.outCtx = null;
    try { this.ws?.close(1e3); } catch {}
    this.ws = null;
  }
}
