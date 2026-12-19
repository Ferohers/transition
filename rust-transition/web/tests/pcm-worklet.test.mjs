import assert from 'node:assert/strict';
import test from 'node:test';

test('microphone worklet buffers mono PCM and transfers complete 100 ms chunks', async t => {
  const chunks = [];
  let Processor;
  // Node runs this file in its own process. Supply only the AudioWorklet host.
  globalThis.AudioWorkletProcessor = class {
    port = {
      postMessage(buffer, transfer) {
        assert.equal(transfer[0], buffer);
        chunks.push(new Int16Array(structuredClone(buffer, { transfer })));
      },
    };
  };
  globalThis.registerProcessor = (name, implementation) => {
    assert.equal(name, 'gemini-pcm-worklet');
    Processor = implementation;
  };
  globalThis.sampleRate = 16000;
  t.after(() => {
    delete globalThis.registerProcessor;
    delete globalThis.AudioWorkletProcessor;
    delete globalThis.sampleRate;
  });
  await import('../src/gemini-pcm-worklet.js');

  const mic = new Processor();
  assert.equal(mic.process([]), true);
  assert.equal(mic.process([[new Float32Array(1598)]]), true);
  assert.equal(chunks.length, 0);
  mic.process([[Float32Array.of(-2, 2, -0.5)]]);
  assert.equal(chunks.length, 1);
  assert.equal(chunks[0].length, 1600);
  assert.deepEqual([...chunks[0].slice(-2)], [-32768, 32767]);
  mic.process([[new Float32Array(1599)]]);
  assert.equal(chunks[1][0], -16384);

  globalThis.sampleRate = 48000;
  const input = new Float32Array(4800);
  input.set([1, 0.5, 0, -1, 0, -0.5]);
  new Processor().process([[input]]);
  assert.equal(chunks.length, 3);
  assert.equal(chunks[2].length, 1600);
  assert.deepEqual([...chunks[2].slice(0, 3)], [16383, -16384, 0]);

  // Real desktop render quanta do not divide evenly into 16 kHz samples.
  for (const rate of [48000, 44100]) {
    globalThis.sampleRate = rate;
    const capture = new Processor();
    chunks.length = 0;
    const samples = new Float32Array(rate * 2).fill(0.5);
    for (let i = 0; i < samples.length; i += 128) capture.process([[samples.subarray(i, i + 128)]]);
    assert.equal(chunks.length, 20, `${rate} Hz`);
    assert.equal(capture.mic.used, 0, `${rate} Hz drift`);
    assert.ok(chunks.every(c => c.every(s => s === 16383)));
  }
});
