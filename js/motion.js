// Voice to face motion. The open callable-lipsync model (Apache 2.0) listens to the voice and gives
// lips, jaw, cheeks, brows, blinks, gaze and head movement, 25 times a second.
import { LipSync, Arkit } from '../vendor/callable-lipsync/index.js';
import { Resampler } from '../vendor/callable-lipsync/resample.js';
export const FPS = 25;
export class Motion {
  static async load(ort, base, session) {
    const m = new Motion();
    [m.model, m.arkit] = await Promise.all([LipSync.load(ort, { model: 'tiny', base: base + 'tiny/', session }), Arkit.load({ model: 'tiny', base: base + 'arkit/' })]);
    m.names = m.arkit.names; return m;
  }
  start(seed = null) { this.to16k = new Resampler(24000); this.model.reset({ ahead: 0.64, seed }); }
  pack(frames) { return frames.map(f => ({ weights: Float32Array.from(this.arkit.convert(f)), chest: [f[100], f[101], f[102]], neck: [f[106], f[107], f[108]], travel: [f[115], f[116], f[117]] })); }
  async hear(voice24k) { return this.pack(await this.model.process(this.to16k.push(voice24k))); }
  async finish() { return this.pack(await this.model.flush()); }
}
