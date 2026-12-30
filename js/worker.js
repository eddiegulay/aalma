// Runs the voice or the face-motion model away from the page, so the face never stutters while they think.
import * as ort from '../vendor/ort.wasm.min.mjs';
import { toSounds } from './text.js';
import { Voice } from './voice.js';
import { Motion } from './motion.js';
import { steady, plan } from './acting.js';
import { guessTimes } from './guess-times.js';
const root = new URL('../', import.meta.url).href;
ort.env.wasm.wasmPaths = root + 'vendor/'; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 4) >> 1)) : 1;
let voice, motion;
const jobs = {
  async loadVoice({ model, styles }) {
    const session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
    voice = new Voice(ort, session, styles); return true;
  },
  async loadMotion() { motion = await Motion.load(ort, root + 'models/callable/'); return motion.names; },
  async say({ text, language, voice: name, speed }) { return voice.say(await toSounds(text, language), { voice: name, speed }); },
  async times({ audio, text, language }) { return guessTimes(audio, await toSounds(text, language)); },
  async move({ audio, acting }) { motion.start(); return { frames: steady([...await motion.hear(audio), ...await motion.finish()], motion.names), plan: plan({ audio, ...acting }) }; },
};
let line = Promise.resolve(), dropped = 0;   // one job at a time, in order
self.onmessage = ({ data: { id, job, args, drop } }) => { if (drop) { dropped = drop; return; } line = line.then(async () => { await new Promise(r => setTimeout(r)); if (id <= dropped) return postMessage({ id, error: 'dropped' }); try { postMessage({ id, result: await jobs[job](args || {}) }); } catch (e) { postMessage({ id, error: String(e?.message || e) }); } }); };
