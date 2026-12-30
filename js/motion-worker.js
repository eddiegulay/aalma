// Runs the larger face-motion models away from the page: James on the graphics chip, LAM on the processor, where it is fast enough. One is kept in memory at a time.
import * as ort from '../vendor/ort/ort.webgpu.min.mjs';
import { James } from './james.js';
import { Resampler } from '../archive/vendor/callable-lipsync/resample.js';
const root = new URL('../', import.meta.url).href, get = async f => { const r = await fetch(root + f); if (!r.ok) throw new Error(`${f} is not here`); return r.arrayBuffer(); }, gpu = { executionProviders: ['webgpu'], graphOptimizationLevel: 'all' };
ort.env.wasm.wasmPaths = root + 'vendor/ort/'; ort.env.wasm.numThreads = 1;
const kinds = {
  async james() { const j = await James.load(ort, f => get('models/james/' + f), root + 'sources/james/network.onnx', gpu); return { session: j.session, async hear(audio, mood) { j.start({ mood }); return { fps: 30, names: j.names, frames: (await j.hear(audio, true)).map(f => f.weights) }; } }; },
  async lam() {
    const conf = JSON.parse(new TextDecoder().decode(await get('sources/lam/config.json'))), names = conf.blendshape_names, session = await ort.InferenceSession.create(root + 'sources/lam/wav2arkit_cpu.onnx', { executionProviders: ['wasm'], graphOptimizationLevel: 'all', externalData: [{ path: 'wav2arkit_cpu.onnx.data', data: root + 'sources/lam/wav2arkit_cpu.onnx.data' }] });
    return { session, async hear(audio) { const x = new Resampler(24000).push(audio), y = (await session.run({ [session.inputNames[0]]: new ort.Tensor('float32', Float32Array.from(x), [1, x.length]) }))[session.outputNames[0]].data, n = names.length; return { fps: 30, names, frames: Array.from({ length: y.length / n }, (_, i) => y.slice(i * n, i * n + n)) }; } };
  },
};
let kept = null, line = Promise.resolve();
self.onmessage = ({ data: { id, model, audio, mood } }) => { line = line.then(async () => { try {
  let load = 0, t = performance.now(); if (kept?.model !== model) { await kept?.it.session.release(); kept = null; kept = { model, it: await kinds[model]() }; load = performance.now() - t; }
  t = performance.now(); const r = await kept.it.hear(audio, mood); postMessage({ id, result: { ...r, load, work: performance.now() - t } });
} catch (e) { postMessage({ id, error: String(e?.message || e).slice(0, 300) }); } }); };
