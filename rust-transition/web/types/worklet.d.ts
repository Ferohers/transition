// AudioWorkletGlobalScope has no DOM. Only expose the PCM processor's host API.
declare const sampleRate: number;
declare abstract class AudioWorkletProcessor {
  readonly port: { postMessage(message: ArrayBuffer, transfer: ArrayBuffer[]): void };
  abstract process(inputs: Float32Array[][]): boolean;
}
declare function registerProcessor(name: string, processor: new () => AudioWorkletProcessor): void;
