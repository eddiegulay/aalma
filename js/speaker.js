// Her voice and behaviour. The speech, lip motion and acting are those of the first face, in archive/js; what draws her is new, and expression.js keeps her resting and speaking motion apart.
import { TalkingFace } from '../archive/js/talking-face.js';
import { between } from '../archive/js/expression.js';
import { Face, level } from './expression.js';
const FPS = 25;
export class Speaker extends TalkingFace {
  constructor() { super(null, null); this.face = new Face([]); this.addEventListener('speaking', () => { this.saying = true; }); this.addEventListener('done', () => { this.saying = false; }); }
  stop() { super.stop(); this.saying = false; }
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
