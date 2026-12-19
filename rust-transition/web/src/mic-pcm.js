// Integrate each 16 kHz sample across render boundaries. Integer units
// preserve fractional coverage at 44.1 kHz and 48 kHz without clock drift.
export class MicPcm16k {
  /**
   * @param {number} rate
   * @param {(chunk: Int16Array<ArrayBuffer>) => void} emit
   */
  constructor(rate, emit) {
    this.rate = rate;
    this.emit = emit;
    this.remaining = rate;
    this.sum = 0;
    this.chunk = new Int16Array(1600); // 100 ms
    this.used = 0;
  }

  /** @param {Float32Array} input */
  push(input) {
    for (let i = 0; i < input.length; i++) {
      let units = 16000;
      while (units > 0) {
        const take = Math.min(this.remaining, units);
        this.sum += input[i] * take;
        units -= take;
        this.remaining -= take;
        if (this.remaining > 0) continue;
        const s = Math.max(-1, Math.min(1, this.sum / this.rate));
        this.remaining = this.rate;
        this.sum = 0;
        this.chunk[this.used++] = s < 0 ? s * 32768 : s * 32767;
        if (this.used === this.chunk.length) {
          const full = this.chunk;
          this.chunk = new Int16Array(1600);
          this.used = 0;
          this.emit(full);
        }
      }
    }
  }
}
