// Her voice and behaviour. The speech, lip motion and acting are those of the first face, in archive/js; what draws her is new, and expression.js keeps her resting and speaking motion apart.
import { TalkingFace } from '../archive/js/talking-face.js';
import { between, Face, level } from './expression.js';
import { remake } from './motion-models.js';
import { PHYSICS as P } from '../archive/js/settings.js';
const FPS = 25;
export class Speaker extends TalkingFace {
  constructor() { super(null, null); this.face = new Face([]); this.addEventListener('speaking', () => { this.saying = true; }); this.addEventListener('done', () => { this.saying = false; }); }
  stop() { super.stop(); this.saying = false; }
  model = 'callable';   // which one moves her face; see motion-models.js
  async startMotion() {
    const h = await super.startMotion(); if (h.any) return h; h.any = true; const make = h.do.bind(h);
    h.do = async (job, args) => { const r = await make(job, args); return job === 'move' ? { ...r, frames: await remake(this.model, args.audio, r.frames, this.face.names, this.mood, P.jaw) } : r; }; return h;
  }
  // The two example lines are recordings with Callable's motion. For another model their motion is made anew from the same sound
  async say(text, options = {}) {
    this.redone = null; const kept = this.model !== 'callable' && this.canSay(text);
    if (kept) {
      this.stop(); const turn = this.turn; this.tell('thinking', {}); const at = new URL('../archive/samples/' + kept[0], import.meta.url).href, [j, b] = await Promise.all([fetch(at + '.json').then(r => r.json()), fetch(at + '.wav').then(r => r.arrayBuffer())]), sound = await new OfflineAudioContext(1, 1, 24000).decodeAudioData(b);
      const frames = await remake(this.model, sound.getChannelData(0), j.frames, j.names, this.mood, P.jaw); if (turn !== this.turn) return; this.redone = frames;
    }
    return super.say(text, options);
  }
  // how she is at this moment: { weights, neck: [nod, turn, tilt] }. The sound's own clock decides which moment of the motion is seen
  moment() {
    const now = performance.now() / 1000, heard = this.ctx ? this.ctx.currentTime - (this.ctx.outputLatency || this.ctx.baseLatency || 0) + .03 : 0; let m = null, tongue = null;
    if (this.queue.length) {
      const q = this.queue.find(q => heard >= q.start && heard < q.end); if (q) this.act = q; else if (!this.act && heard < this.queue[0].start) this.act = this.queue[0];
      if (q) { const frames = this.redone || q.frames; m = (q.level ??= level(frames))(between(frames, FPS, heard - q.start)); tongue = q.tongue(heard - q.start); }
    }
    const act = this.act && { plan: this.act.plan, t: heard - this.act.start, more: this.saying && (this.queue.at(-1) !== this.act || heard - this.act.end < 2) };   // a sentence still being made is waited for, but not for ever
    if (act && act.t > act.plan.end + 4) this.act = null;
    return this.state = this.face.at(now, m, tongue, act);
  }
}
