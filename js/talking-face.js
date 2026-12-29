// The whole chain behind one call:  face.say('any text')
// A language model or voice agent can call say() later in place of the text box. Nothing else has to change.
import { parseHead, Poser } from './head-pose.js';
import { HeadView, camera } from './head-gl.js';
import { Body } from './body.js';
import { Hands } from './hands.js';
import { JOINTS } from './settings.js';
import { addSides } from './sides.js';
import { Face, between } from './expression.js';
import { fetcher } from './parts.js';
import { guessLanguage, splitText } from './text.js';
import { tongueTrack, REST } from './tongue.js';
import { plan, steady } from './acting.js';
import { Blueprint } from './blueprint.js';
const JT = JOINTS.collarbone, RATE = 24000, FPS = 25, root = new URL('../', import.meta.url).href;
// the head, in bytes. Written by tools/sizes.py whenever a file changes
const HEAD = {"models/head/head.json": 12273, "models/head/head.bin": 2296716, "models/head/sides.json": 729, "models/head/sides.bin": 941316};
const BODY = {"models/body/body.json": 2693, "models/body/body.bin": 1232768, "models/body/color.jpg": 248415, "models/body/normal.jpg": 76455};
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
export class TalkingFace extends EventTarget {
  constructor(canvas, plan) { super(); this.canvas = canvas; this.plan = plan; this.show = 'face'; this.queue = []; this.turn = 0; this.voices = { en: 'af_heart', sw: 'af_heart' }; this.stats = {}; }
  tell(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail })); }
  async showHead() {   // small, so the face is there first
    const get = fetcher(root, HEAD, (share, again) => this.tell('loading', { share, again })), read = b => JSON.parse(new TextDecoder().decode(b)), [meta, bin, side, sides] = await Promise.all([get('models/head/head.json').then(read), get('models/head/head.bin'), get('models/head/sides.json').then(read), get('models/head/sides.bin')]);
    const head = addSides(parseHead(meta, bin), side, sides); this.poser = new Poser(head); this.view = new HeadView(this.canvas, head); this.face = new Face(head.names); this.hands = new Hands(this.face); if (this.plan) this.blueprint = new Blueprint(this.plan, this.poser, this.face);
    let failed = 0; const loop = () => { requestAnimationFrame(loop); if (failed > 20) return; try { this.frame(); failed = 0; } catch (e) { if (!failed++) console.error(e); if (failed > 20) this.tell('trouble', e.message); } }; loop();
    this.canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.tell('trouble', 'the graphics stopped'); });
  }
  // Her body comes after the face, so the face is never kept waiting. Then the camera moves back to her waist
  async dress() {
    const get = fetcher(root, BODY, () => {}), [meta, bin, color, normal] = await Promise.all(['body.json', 'body.bin', 'color.jpg', 'normal.jpg'].map(n => get('models/body/' + n))), pic = b => createImageBitmap(new Blob([b], { type: 'image/jpeg' })), pictures = { color: await pic(color), normal: await pic(normal) };
    const body = new Body(JSON.parse(new TextDecoder().decode(meta)), bin); this.view.wear(body, pictures); this.body = body; if (this.blueprint) this.blueprint.wear(body, this.hands); this.tell('dressed');
  }
  far = 1; zoom = 0;   // far: 0 close up, 1 to the waist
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
    const made = kept ? [sample(kept[0]).then(({ audio, sounds, frames, names, text: said = text }) => { this.face.names = names; return { audio, frames: steady(frames, names), tongue: tongueTrack(sounds), plan: plan({ audio, sounds, text: said, mood, seed: Math.random() * 1e9 | 0 }) }; })] : pieces.map((piece, i) => {
      const h = this.speakers?.[i % this.speakers.length], last = i === pieces.length - 1; return (era ? this.askEra(piece) : h.do('say', { text: piece, language: lang, voice: this.voices[lang], speed })).then(async ({ audio, sounds, guessed }) => {
        if (turn !== this.turn || !audio.length) return { audio, frames: [] };
        return { audio, tongue: tongueTrack(sounds, !guessed), ...await this.motion.do('move', { audio, acting: { sounds, text: piece, mood, last, seed: Math.random() * 1e9 | 0 } }) };   // the face motion, and what the person does while saying it
      });
    });
    made.forEach(p => p.catch(() => {}));
    let at = 0;
    for (const [i, p] of made.entries()) {
      let part; try { part = await p; } catch (e) { if (turn !== this.turn) return; throw e; }
      const { audio, frames, tongue, plan: acting } = part; if (turn !== this.turn) return; if (!frames.length) continue;
      const buf = this.ctx.createBuffer(1, audio.length, RATE); buf.copyToChannel(audio, 0); const src = this.ctx.createBufferSource(); src.buffer = buf; src.connect(this.ctx.destination);
      at = Math.max(at, this.ctx.currentTime + (i ? 0.06 : 0.45)); if (i === 0) this.face.think(false, acting); src.start(at); this.queue.push({ start: at, end: at + buf.duration, frames, tongue, plan: acting, src }); if (i === 0) { this.stats.wait = (performance.now() - began) / 1000; this.tell('speaking', { language: lang }); }
      at += buf.duration;
    }
    while (turn === this.turn && this.ctx.currentTime < at) await new Promise(r => setTimeout(r, 50));
    if (turn === this.turn) this.tell('done');
  }
  stop() { this.turn++; for (const q of this.queue) try { q.src.stop(); } catch {} this.queue = []; this.act = null; this.face?.think(false); this.speakers?.forEach(h => h.drop()); this.motion?.drop(); }

  // The voice's own clock decides which moment of the motion is on screen. Sound leaves the speaker a little after it is played, so allow for that.
  frame() {
    const now = performance.now() / 1000; let m = null, tongue = null;
    if (this.queue.length) {
      const t = this.ctx.currentTime - (this.ctx.outputLatency || this.ctx.baseLatency || 0) + 0.03, q = this.queue.find(q => t >= q.start && t < q.end);
      if (q) this.act = q; else if (!this.act && this.queue[0] && t < this.queue[0].start) this.act = this.queue[0];   // the breath, the smile and the eyes begin before the first word
      if (q) { m = between(q.frames, FPS, t - q.start); tongue = q.tongue(t - q.start);
        if (q !== this.playing) { this.shift = this.pose ? ['neck', 'chest', 'travel'].map(k => this.pose[k].map((v, i) => v - m[k][i])) : null; this.shiftAt = now; this.playing = q; }
        if (this.shift) { const f = Math.exp(-(now - this.shiftAt) / 0.25); ['neck', 'chest', 'travel'].forEach((k, a) => { m[k] = m[k].map((v, i) => v + this.shift[a][i] * f); }); }   // glide between sentences instead of jumping
        this.pose = m; }
    }
    // one pose, drawn by either view or both, so they always show the same moment
    const act = this.act && { plan: this.act.plan, t: this.ctx.currentTime - (this.ctx.outputLatency || this.ctx.baseLatency || 0) + 0.03 - this.act.start }; if (act && act.t > act.plan.end + 4) this.act = null;   // the end of a gesture can outlast the voice
    this.state = this.face.at(now, m, tongue, act); const dt = Math.min(.1, now - (this.seen ?? now)); this.seen = now;
    if (this.body) { const w = this.state.weights; this.poser.worn = Math.min(1, this.poser.worn + dt / .5); this.zoom += (this.far - this.zoom) * (1 - Math.exp(-dt / .55)); if (Math.abs(this.far - this.zoom) < .001) this.zoom = this.far; this.poser.air = w.breathIn || 0; this.body.pose({ chest: this.state.chest, travel: this.state.travel, hips: this.state.hips, hipTilt: this.state.hipTilt, neck: this.state.neck, up: ['Left', 'Right'].map(e => JT.raise * ((w['shoulderUp' + e] || 0) - JT.drop * (w['shoulderDown' + e] || 0)) + JT.breath * (w.breathIn || 0)), ...this.hands.at(now, dt, act, this.state) }); this.body.cloth.step(now); }
    this.lens = camera(this.zoom); this.poser.pose(this.state); const T = tongue || { ...REST, sound: '' }, by = this.face.hand; this.tongue = { ...T, tip: [Math.max(T.tip[0], by.tongueUp || 0), Math.max(T.tip[1], by.tongueOut ? .55 + by.tongueOut / 2 : 0)] };
    this.view.draw(this.poser, this.lens); if (this.show !== 'face') this.blueprint?.draw(this.state, this.tongue, !!m, dt);
  }
}
