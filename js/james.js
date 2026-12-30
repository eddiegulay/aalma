// James (NVIDIA Audio2Face-3D v2.3.1): hears a voice and moves the whole face and the tongue. It takes sound in pieces of any length, so a live voice
// works the same way as a finished line. Each frame hears .26 seconds to either side of its moment. tools/build_james.py makes the table.
import { Resampler } from '../archive/vendor/callable-lipsync/resample.js';
export const FPS = 30;
const EMOTION = { calm: {}, warm: { joy: .25 }, happy: { joy: .7 }, concern: { sadness: .45 } };
class Mix {   // the best mix of her shapes for James's numbers: each between 0 and 1, close to the last frame, and none used without need
  constructor(info, data, at, keep) { const n = this.n = info.names.length, m = this.m = info.inputs; this.names = info.names; this.Q = data.subarray(at, at + n * n); this.A = data.subarray(at + n * n, at + n * n + n * m); this.r = data.subarray(at + n * n + n * m, this.end = at + n * n + n * m + n); this.keep = keep; this.w = new Float32Array(n); }
  reset() { this.w.fill(0); }
  solve(c, from) {
    const { n, m, Q, A, r, w } = this, { small, few, slow } = this.keep, b = new Float32Array(n); for (let i = 0; i < n; i++) { let s = r[i] - few + slow * w[i]; for (let k = 0; k < m; k++) s += A[i * m + k] * c[from + k]; b[i] = s; }
    for (let go = 0; go < 40; go++) { let most = 0; for (let i = 0; i < n; i++) { let s = b[i]; for (let k = 0; k < n; k++) if (k !== i) s -= Q[i * n + k] * w[k]; const v = Math.max(0, Math.min(1, s / (Q[i * n + i] + small + slow))); most = Math.max(most, Math.abs(v - w[i])); w[i] = v; } if (most < 5e-4) break; }
    return Float32Array.from(w);
  }
}
export class James {
  static async load(ort, read, network, options = {}) {   // read: a file of models/james by name, as an ArrayBuffer. network: an address or the bytes
    const j = new James(), info = j.info = JSON.parse(new TextDecoder().decode(await read('james.json'))), data = new Float32Array(await read('james.bin')); j.ort = ort;
    j.skin = new Mix(info.skin, data, 0, { small: .012, few: .002, slow: .02 }); j.tongue = new Mix(info.tongue, data, j.skin.end, { small: .05, few: .004, slow: .08 }); j.names = j.skin.names;
    j.session = await ort.InferenceSession.create(network, { executionProviders: ['wasm'], graphOptimizationLevel: 'all', ...options }); j.start(); return j;
  }
  start({ mood = 'calm', rate = 24000 } = {}) { const { info } = this; this.to16k = rate === info.rate ? null : new Resampler(rate); this.sound = new Float32Array(info.window); this.first = -info.window; this.next = 0; this.skin.reset(); this.tongue.reset(); this.feel(mood); this.heard = 0; }
  feel(mood) { const { info } = this, e = EMOTION[mood] || {}; this.emotion = Float32Array.from([...info.emotion, ...info.emotions.map(n => e[n] || 0)]); }
  add(x) { const s = new Float32Array(this.sound.length + x.length); s.set(this.sound); s.set(x, this.sound.length); this.sound = s; this.heard += x.length; }
  // his mouthClose is a small push; hers undoes a whole open jaw. So it may close what the jaw has opened, and no more
  fit(w) { const c = this.shut ??= this.names.indexOf('mouthClose'), o = this.jaw ??= this.names.indexOf('jawOpen'); w[c] = Math.min(w[c] * .5, w[o]); return w; }
  // sound in, the frames that can be told by now out: { t, weights, tongue }
  async hear(x, last = false) {
    this.add(this.to16k ? this.to16k.push(x) : x); const { info } = this, W = info.window, mid = info.middle, end = this.heard, out = []; if (last) { this.add(new Float32Array(W)); this.heard = end; }
    const ready = []; for (;;) { const at = Math.round(this.next * info.rate / FPS); if (last ? at >= end : at + (W - mid) > end) break; ready.push([this.next++, at]); }
    for (let i = 0; i < ready.length; i += 8) {
      const some = ready.slice(i, i + 8), n = some.length, a = new Float32Array(n * W), e = new Float32Array(n * 26); some.forEach(([, at], k) => { const from = at - mid - this.first; a.set(this.sound.subarray(from, from + W), k * W); e.set(this.emotion, k * 26); });
      const [ai, ei] = this.session.inputNames, T = this.ort.Tensor, r = await this.session.run({ [ai]: new T('float32', a, [n, 1, W]), [ei]: new T('float32', e, [n, 1, 26]) }), y = r[this.session.outputNames[0]].data, D = y.length / n; if (D !== 169) throw new Error(`James gave ${D} numbers for a frame, not 169`);
      some.forEach(([f], k) => out.push({ t: f / FPS, weights: this.fit(this.skin.solve(y, k * D)), tongue: this.tongue.solve(y, k * D + 140) }));
    }
    const old = Math.max(0, Math.round(this.next * info.rate / FPS) - mid - this.first - 10); if (old > W) { this.sound = this.sound.slice(old); this.first += old; } return out;
  }
}
