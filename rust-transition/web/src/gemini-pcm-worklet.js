import { MicPcm16k } from "./mic-pcm.js";

class GeminiPcmWorkletProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.mic = new MicPcm16k(sampleRate, chunk => {
      this.port.postMessage(chunk.buffer, [chunk.buffer]);
    });
  }

  /** @param {Float32Array[][]} inputs */
  process(inputs) {
    const input = inputs[0]?.[0];
    if (input?.length) this.mic.push(input);
    return true;
  }
}

registerProcessor('gemini-pcm-worklet', GeminiPcmWorkletProcessor);
