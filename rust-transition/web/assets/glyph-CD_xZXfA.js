const WAV_SAMPLE_RATE = 16e3;
function floatToInt16(samples) {
  const out = new Int16Array(samples.length);
  for (let i2 = 0; i2 < samples.length; i2++) {
    const s = Math.max(-1, Math.min(1, samples[i2]));
    out[i2] = s < 0 ? Math.round(s * 32768) : Math.round(s * 32767);
  }
  return out;
}
function mixToMono(channels) {
  if (channels.length === 0) return new Float32Array(0);
  if (channels.length === 1) return channels[0];
  const n = channels[0].length;
  const out = new Float32Array(n);
  for (const ch of channels) for (let i2 = 0; i2 < n; i2++) out[i2] += ch[i2] / channels.length;
  return out;
}
function resampleLinear(samples, fromRate, toRate) {
  if (fromRate === toRate || samples.length === 0) return samples;
  const ratio = fromRate / toRate;
  const n = Math.max(1, Math.round(samples.length / ratio));
  const out = new Float32Array(n);
  for (let i2 = 0; i2 < n; i2++) {
    const pos = i2 * ratio;
    const i0 = Math.floor(pos);
    const i1 = Math.min(samples.length - 1, i0 + 1);
    const t = pos - i0;
    out[i2] = samples[i0] * (1 - t) + samples[i1] * t;
  }
  return out;
}
function encodeWav(pcm, sampleRate = WAV_SAMPLE_RATE) {
  const dataBytes = pcm.length * 2;
  const buf = new ArrayBuffer(44 + dataBytes);
  const v2 = new DataView(buf);
  const ascii = (off, s) => {
    for (let i2 = 0; i2 < s.length; i2++) v2.setUint8(off + i2, s.charCodeAt(i2));
  };
  ascii(0, "RIFF");
  v2.setUint32(4, 36 + dataBytes, true);
  ascii(8, "WAVE");
  ascii(12, "fmt ");
  v2.setUint32(16, 16, true);
  v2.setUint16(20, 1, true);
  v2.setUint16(22, 1, true);
  v2.setUint32(24, sampleRate, true);
  v2.setUint32(28, sampleRate * 2, true);
  v2.setUint16(32, 2, true);
  v2.setUint16(34, 16, true);
  ascii(36, "data");
  v2.setUint32(40, dataBytes, true);
  new Int16Array(buf, 44).set(pcm);
  return buf;
}
async function blobToWav16k(blob, filenameBase = "clip") {
  if (typeof AudioContext === "undefined") return null;
  let ctx = null;
  try {
    ctx = new AudioContext();
    const decoded = await ctx.decodeAudioData(await blob.arrayBuffer());
    const mono = await toMono16k(decoded);
    const pcm = floatToInt16(mono);
    return { audio: encodeWav(pcm, WAV_SAMPLE_RATE), mimeType: "audio/wav", filename: `${filenameBase}.wav`, seconds: pcm.length / WAV_SAMPLE_RATE };
  } catch {
    return null;
  } finally {
    void ctx?.close().catch(() => void 0);
  }
}
async function toMono16k(decoded) {
  const channels = [];
  for (let c = 0; c < decoded.numberOfChannels; c++) channels.push(decoded.getChannelData(c));
  const mono = mixToMono(channels);
  if (decoded.sampleRate === WAV_SAMPLE_RATE) return mono;
  if (typeof OfflineAudioContext === "undefined") return resampleLinear(mono, decoded.sampleRate, WAV_SAMPLE_RATE);
  try {
    const frames = Math.max(1, Math.ceil(mono.length * WAV_SAMPLE_RATE / decoded.sampleRate));
    const off = new OfflineAudioContext(1, frames, WAV_SAMPLE_RATE);
    const src = off.createBufferSource();
    const buf = off.createBuffer(1, mono.length, decoded.sampleRate);
    buf.copyToChannel(new Float32Array(mono), 0);
    src.buffer = buf;
    src.connect(off.destination);
    src.start(0);
    const rendered = await off.startRendering();
    return rendered.getChannelData(0);
  } catch {
    return resampleLinear(mono, decoded.sampleRate, WAV_SAMPLE_RATE);
  }
}
const METER_BARS = 14;
const IDLE_VIEW = { phase: "idle", levels: [] };
function levelOf(rms) {
  if (!Number.isFinite(rms) || rms <= 0) return 0;
  return Math.min(1, Math.sqrt(rms / 0.2));
}
function dictationStep(v2, e) {
  const sound = (s) => e.sounds ? s : null;
  switch (e.type) {
    case "keydown":
      return { view: { phase: "listening", levels: [] }, sound: sound("start") };
    case "level":
      if (v2.phase !== "listening") return { view: v2, sound: null };
      return { view: { ...v2, levels: [...v2.levels, levelOf(Number(e.rms ?? 0))].slice(-METER_BARS) }, sound: null };
    case "keyup":
      return { view: { phase: "transcribing", levels: v2.levels }, sound: v2.phase === "listening" ? sound("stop") : null };
    case "transcribing":
      return { view: { phase: "transcribing", levels: v2.levels }, sound: null };
    case "cancelled":
      return { view: IDLE_VIEW, sound: v2.phase === "listening" ? sound("stop") : null };
    case "injected":
    case "empty":
    case "tap":
    case "helper-exited":
      return { view: IDLE_VIEW, sound: null };
    case "error":
      return { view: { phase: "error", levels: [], error: e.error ?? "error", detail: e.detail }, sound: v2.phase === "listening" ? sound("stop") : null };
    default:
      return { view: v2, sound: null };
  }
}
const DICTATION_SOUNDS = {
  start: [{ freq: 660, at: 0, dur: 0.07 }, { freq: 990, at: 0.07, dur: 0.09 }],
  stop: [{ freq: 880, at: 0, dur: 0.07 }, { freq: 587, at: 0.07, dur: 0.09 }]
};
const DICTATION_SOUND_GAIN = 0.05;
let nudgeCtx = null;
function playNudge(kind) {
  try {
    nudgeCtx ??= new AudioContext();
    const ctx = nudgeCtx;
    if (ctx.state === "suspended") void ctx.resume();
    const t0 = ctx.currentTime + 0.01;
    for (const n of DICTATION_SOUNDS[kind]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = n.freq;
      gain.gain.setValueAtTime(0, t0 + n.at);
      gain.gain.linearRampToValueAtTime(DICTATION_SOUND_GAIN, t0 + n.at + 0.01);
      gain.gain.exponentialRampToValueAtTime(1e-4, t0 + n.at + n.dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0 + n.at);
      osc.stop(t0 + n.at + n.dur + 0.02);
    }
  } catch {
  }
}
export {
  IDLE_VIEW as I,
  METER_BARS as M,
  blobToWav16k as c,
  dictationStep as d,
  levelOf as l,
  playNudge as p
};
