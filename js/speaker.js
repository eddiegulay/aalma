// Her voice and behaviour, behind one call:  she.say('any text')
// Text becomes sound, the sound becomes face motion, and expression.js mixes that with how she rests and acts. app.js draws what moment() returns.
import { Face, between, level } from './expression.js';
import { remake } from './motion-models.js';
import { guessLanguage, splitText } from './text.js';
import { tongueTrack } from './tongue.js';
import { plan, steady } from './acting.js';
import { PHYSICS } from './settings.js';
const RATE = 24000, FPS = 25, root = new URL('../', import.meta.url).href;
export const VOICE_FILE = 'talking-face-voice.bin', VOICE_SIZE = 92883406, VOICE_HASH = 'b55079baeaca8b5dc9645bbf757ddf973c00f0f509cfa430cd1f5bd13b2a9376';

// The voice is one file on the person's own computer: "TFVOICE1", the length of the model, the length of the voice style, then both.
async function readVoice(file) {
  const bytes = await file.slice(0, 16).arrayBuffer(), wrong = `That is not the voice file. Choose ${VOICE_FILE}.`;
  if (bytes.byteLength < 16 || new TextDecoder().decode(bytes.slice(0, 8)) !== 'TFVOICE1') throw new Error(wrong);
  if (file.size !== VOICE_SIZE) throw new Error('This voice file is not complete. Copy or download it again.');
  const whole = await file.arrayBuffer(), [model, style] = new Uint32Array(bytes, 8, 2);
  if (globalThis.crypto?.subtle) { const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', whole))].map(b => b.toString(16).padStart(2, '0')).join(''); if (h !== VOICE_HASH) throw new Error('This voice file is damaged. Copy or download it again.'); }
  return { model: new Uint8Array(whole, 16, model), styles: { af_heart: new Float32Array(whole.slice(16 + model, 16 + model + style)) } };
}
// The page's own example lines, spoken ahead of time by this same chain, so the face can speak before the voice has loaded.
export const SAMPLES = {
  'Hello. You type a line, and I say it for you.': ['hello', 'en'],
  'Good morning. Please bring my blue bag, and I will tell you a wonderful story.': ['en', 'en'],
  'Habari za leo. Karibu Tanzania. Mimi ni msaidizi wako, na ninaweza kuongea Kiswahili.': ['sw', 'sw'],
};
// The sound inside a .wav file
function readWav(wav) {
  const v = new DataView(wav); let o = 12, rate = RATE; while (v.getUint32(o) !== 0x64617461) { if (v.getUint32(o) === 0x666d7420) rate = v.getUint32(o + 12, true); o += 8 + v.getUint32(o + 4, true) + v.getUint32(o + 4, true) % 2; }   // find the sound, past any notes in the file
  if (rate !== RATE) throw new Error(`The voice sent ${rate} samples a second, not ${RATE}.`); return Float32Array.from({ length: Math.min(v.getUint32(o + 4, true), v.byteLength - o - 8) >> 1 }, (_, i) => v.getInt16(o + 8 + i * 2, true) / 32768);
}
async function sample(name) {
  const [wav, made] = await Promise.all([fetch(root + `samples/${name}.wav`).then(r => r.arrayBuffer()), fetch(root + `samples/${name}.json`).then(r => r.json())]);
  return { ...made, audio: readWav(wav) };
}

const LOCAL = () => ['localhost', '127.0.0.1'].includes(location.hostname);
class Helper {   // a worker you can await
  constructor() { this.w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' }); this.n = 0; this.wait = new Map(); this.w.onmessage = ({ data }) => { const p = this.wait.get(data.id); this.wait.delete(data.id); data.error ? p.no(new Error(data.error)) : p.yes(data.result); }; this.w.onerror = e => { for (const p of this.wait.values()) p.no(new Error(e.message || 'The worker stopped')); this.wait.clear(); }; }
  drop() { this.w.postMessage({ drop: this.n }); }   // forget work nobody is waiting for any more
  do(job, args) { return new Promise((yes, no) => { const id = ++this.n; this.wait.set(id, { yes, no }); this.w.postMessage({ id, job, args }); }); }
}
export class Speaker extends EventTarget {
  constructor() { super(); this.face = new Face([]); this.queue = []; this.turn = 0; this.voices = { en: 'af_heart', sw: 'af_heart' }; this.stats = {}; }
  model = 'callable';   // which one moves her face; see motion-models.js
  tell(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  startMotion() {   // the lip motion parts, needed for any line that is not recorded
    return this.moving ??= (async () => { const h = new Helper(), names = await h.do('loadMotion'); this.face.names = names; return this.motion = h; })().catch(e => { this.moving = null; throw e; });
  }
  async loadVoice(file) {   // a File the person chose. It is read here and sent nowhere
    if (this.speakers) return; const voice = await readVoice(file), desktop = (navigator.hardwareConcurrency || 2) >= 8 && !/Mobi|Android|iPhone|iPad/.test(navigator.userAgent) && !self.crossOriginIsolated;
    const first = new Helper(); await Promise.all([this.startMotion(), first.do('loadVoice', voice)]); this.speakers = [first]; this.tell('ready');
    if (desktop) { const h = new Helper(); h.do('loadVoice', voice).then(() => this.speakers.push(h)).catch(() => {}); }   // a second voice worker, so long text does not pause
  }
  // Era, for Swahili: a voice that serve.py runs on this computer. Null when it is not there
  async findEra() {
    if (!LOCAL()) return null; const r = await fetch(root + 'era').catch(() => null), e = r?.ok ? await r.json().catch(() => null) : null; if (!e?.ready) return this.eraNote = e?.why || null, null; await this.startMotion(); return this.era = e;
  }
  async askEra(text) {
    const r = await fetch(root + 'era', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text }) }); if (!r.ok) throw new Error('Era could not say that line: ' + (await r.text()).slice(0, 200));
    const audio = readWav(await r.arrayBuffer()); return { audio, sounds: await this.motion.do('times', { audio, text, language: 'sw' }), guessed: true };
  }
  can(text, language = 'auto') { return !!this.canSay(text) || !!this.speakers || (!!this.era && (language === 'auto' ? guessLanguage(text) : language) === 'sw'); }
  // When the page runs from this folder with serve.py, the voice file sits beside it and is picked up by itself.
  async findVoice() {
    if (!LOCAL()) return null;
    const r = await fetch(root + VOICE_FILE).catch(() => null); return r?.ok ? r.blob() : null;
  }
  set mood(m) { this.face.mood = m; } get mood() { return this.face.mood; }

  canSay(text) { return SAMPLES[text.trim()]; }   // true for a line that needs no loaded voice

  // text in, face speaks. Resolves when the last word has been said.
  async say(text, { language = 'auto', speed = 1, clip = null } = {}) {   // clip: a recorded line from samples/
    this.stop(); const turn = this.turn, lang = SAMPLES[text.trim()]?.[1] || (language === 'auto' ? guessLanguage(text) : language), pieces = splitText(text); if (!pieces.length && !clip) return;
    this.ctx ??= new AudioContext({ latencyHint: 'interactive' }); if (this.ctx.state !== 'running') await this.ctx.resume();
    const began = performance.now(); this.tell('thinking', { language: lang });
    const kept = clip ? [clip] : this.canSay(text), era = !kept && lang === 'sw' && this.era, mood = this.mood; this.act = null; if (!kept) this.face.think(true);
    const made = kept ? [sample(kept[0]).then(async ({ audio, sounds, frames, names, text: said = text }) => { this.face.names = names; return { audio, frames: await remake(this.model, audio, steady(frames, names), names, mood, PHYSICS.jaw), tongue: tongueTrack(sounds), plan: plan({ audio, sounds, text: said, mood, seed: Math.random() * 1e9 | 0 }) }; })] : pieces.map((piece, i) => {
      const h = this.speakers?.[i % this.speakers.length], last = i === pieces.length - 1; return (era ? this.askEra(piece) : h.do('say', { text: piece, language: lang, voice: this.voices[lang], speed })).then(async ({ audio, sounds, guessed }) => {
        if (turn !== this.turn || !audio.length) return { audio, frames: [] };
        const { frames, plan: acting } = await this.motion.do('move', { audio, acting: { sounds, text: piece, mood, last, seed: Math.random() * 1e9 | 0 } }); return { audio, tongue: tongueTrack(sounds, !guessed), plan: acting, frames: await remake(this.model, audio, frames, this.face.names, mood, PHYSICS.jaw) };   // the face motion, and what the person does while saying it
      });
    });
    made.forEach(p => p.catch(() => {}));
    let at = 0;
    for (const [i, p] of made.entries()) {
      let part; try { part = await p; } catch (e) { if (turn !== this.turn) return; throw e; }
      const { audio, frames, tongue, plan: acting } = part; if (turn !== this.turn) return; if (!frames.length) continue;
      const buf = this.ctx.createBuffer(1, audio.length, RATE); buf.copyToChannel(audio, 0); const src = this.ctx.createBufferSource(); src.buffer = buf; src.connect(this.ctx.destination);
      at = Math.max(at, this.ctx.currentTime + (i ? 0.06 : 0.45)); if (i === 0) this.face.think(false, acting); src.start(at); this.queue.push({ start: at, end: at + buf.duration, frames, tongue, plan: acting, src }); if (i === 0) { this.saying = true; this.stats.wait = (performance.now() - began) / 1000; this.tell('speaking', { language: lang }); }
      at += buf.duration;
    }
    while (turn === this.turn && this.ctx.currentTime < at) await new Promise(r => setTimeout(r, 50));
    if (turn === this.turn) { this.saying = false; this.tell('done'); }
  }
  stop() { this.turn++; this.saying = false; for (const q of this.queue) try { q.src.stop(); } catch {} this.queue = []; this.act = null; this.face?.think(false); this.speakers?.forEach(h => h.drop()); this.motion?.drop(); }

  // how she is at this moment: { weights, neck: [nod, turn, tilt] }. The sound's own clock decides which moment of the motion is seen
  moment() {
    const now = performance.now() / 1000, heard = this.ctx ? this.ctx.currentTime - (this.ctx.outputLatency || this.ctx.baseLatency || 0) + .03 : 0; let m = null, tongue = null;
    if (this.queue.length) {
      const q = this.queue.find(q => heard >= q.start && heard < q.end); if (q) this.act = q; else if (!this.act && heard < this.queue[0].start) this.act = this.queue[0];
      if (q) { m = (q.level ??= level(q.frames))(between(q.frames, FPS, heard - q.start)); tongue = q.tongue(heard - q.start); }
    }
    const act = this.act && { plan: this.act.plan, t: heard - this.act.start, more: this.saying && (this.queue.at(-1) !== this.act || heard - this.act.end < 2) };   // a sentence still being made is waited for, but not for ever
    if (act && act.t > act.plan.end + 4) this.act = null;
    return this.state = this.face.at(now, m, tongue, act);
  }
}
