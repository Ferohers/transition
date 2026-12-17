// AudioWorkletProcessor that downsamples mono mic audio to 16 kHz Int16 PCM
// off the main UI thread for Gemini 4 Live streaming.
class GeminiPcmWorkletProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    /** @type {number[]} */
    this._buffer = [];
    this._targetRate = 16000;
    this._chunkSamples = 1600; // ~100ms at 16 kHz
  }

  /** @param {Float32Array[][]} inputs */
  process(inputs) {
    const input = inputs[0]?.[0];
    if (!input || !input.length) return true;
    const ratio = sampleRate / this._targetRate;
    if (ratio <= 1.001) {
      for (let i = 0; i < input.length; i++) {
        const s = Math.max(-1, Math.min(1, input[i]));
        this._buffer.push(s < 0 ? s * 32768 : s * 32767);
      }
    } else {
      const outLen = Math.max(1, Math.round(input.length / ratio));
      for (let i = 0; i < outLen; i++) {
        const start = Math.floor(i * ratio);
        const end = Math.min(input.length, Math.floor((i + 1) * ratio));
        let sum = 0;
        let count = 0;
        for (let j = start; j < end; j++) {
          sum += input[j];
          count++;
        }
        const s = Math.max(-1, Math.min(1, count ? sum / count : input[start] || 0));
        this._buffer.push(s < 0 ? s * 32768 : s * 32767);
      }
    }
    while (this._buffer.length >= this._chunkSamples) {
      const chunk = new Int16Array(this._buffer.splice(0, this._chunkSamples));
      this.port.postMessage(chunk.buffer, [chunk.buffer]);
    }
    return true;
  }
}

registerProcessor('gemini-pcm-worklet', GeminiPcmWorkletProcessor);
