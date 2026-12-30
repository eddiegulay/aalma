// The face-motion models that can be compared on her. The first is the one she normally uses; the others are only offered when their files are on this computer.
export const MODELS = {
  callable: { name: 'Callable (18 MB, today’s)' },
  james: { name: 'NVIDIA James (159 MB)', needs: 'sources/james/network.onnx', size: 159044768 },
  lam: { name: 'LAM (404 MB)', needs: 'sources/lam/wav2arkit_cpu.onnx.data', size: 402063360 },
};
const root = new URL('../', import.meta.url).href;
export const found = async () => (await Promise.all(Object.entries(MODELS).map(async ([id, m]) => !m.needs || +(await fetch(root + m.needs, { method: 'HEAD', cache: 'no-store' }).catch(() => null))?.headers.get('content-length') === m.size ? id : null))).filter(Boolean);
let worker, n = 0; const wait = new Map();
const ask = args => new Promise((yes, no) => {
  if (!worker) { worker = new Worker(new URL('./motion-worker.js', import.meta.url), { type: 'module' }); worker.onmessage = ({ data }) => { const p = wait.get(data.id); wait.delete(data.id); data.error ? p.no(new Error(data.error)) : p.yes(data.result); }; worker.onerror = e => { for (const p of wait.values()) p.no(new Error(e.message || 'The motion worker stopped')); wait.clear(); worker = null; }; }
  wait.set(++n, { yes, no }); worker.postMessage({ id: n, ...args });
});
export const stats = {};
// frames: what Callable made for this sound, 25 a second. The other model's shapes take their place; head, chest and any shape it does not give stay
export async function remake(model, audio, frames, names, mood, jaw) {
  if (model === 'callable') return frames; const r = await ask({ model, audio, mood }); Object.assign(stats, { model, load: r.load, work: r.work, of: audio.length / 24000 }); const to = names.map(q => r.names.indexOf(q)), at = q => names.indexOf(q), J = at('jawOpen'), L = [at('mouthLowerDownLeft'), at('mouthLowerDownRight')], last = r.frames.length - 1;
  return frames.map((f, i) => {
    const x = Math.max(0, Math.min(last, (i + .5) / 25 * r.fps)), a = Math.floor(x), k = x - a, A = r.frames[a], B = r.frames[Math.min(last, a + 1)], w = Float32Array.from(f.weights, (v, q) => to[q] < 0 ? v : A[to[q]] * (1 - k) + B[to[q]] * k);
    // Face.at moves part of the lips' opening to the jaw, which only Callable needs. Undo it here, so each model is seen as it is
    w[J] = Math.max(0, (w[J] - (w[L[0]] + w[L[1]]) / 2 / jaw.lipLeft * jaw.fromLip) / jaw.more); for (const q of L) w[q] /= jaw.lipLeft; return { ...f, weights: w };
  });
}
