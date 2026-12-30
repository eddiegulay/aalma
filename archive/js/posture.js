// How she stands when nothing asks her to move. Her weight goes from one leg to the other now and then, unevenly in time,
// and in between she is never quite still. The hips move most, the head least, so the spine bends a little between them:
// the hip over the standing leg rises and the shoulder above it drops.
import { TIMING as T } from './settings.js';
const ease = x => { const t = Math.max(0, Math.min(1, x)); return t * t * t * (t * (t * 6 - 15) + 10); };
export class Posture {
  constructor(random) { this.random = random; this.from = this.to = { x: 0, turn: 0, nod: 0 }; this.at0 = -9; this.over = 1; this.next = null; }
  span(a, b) { return a + this.random() * (b - a); }
  // busy: true while she says a word. A change waits for a pause, but not for ever
  at(now, busy, life = 1) {
    const P = T.posture; this.moved = false; if (this.next === null) this.next = now + this.span(...P.first);
    if (now > this.next && (!busy || now > this.next + P.patience)) {
      this.from = this.now(now); const side = Math.abs(this.to.x) > .3 && this.random() < .7 ? -Math.sign(this.to.x) : this.random() < .5 ? -1 : 1;
      this.to = { x: side * this.span(.35, 1) * Math.min(1, life), turn: this.span(-1, 1), nod: this.span(-1, 1) }; this.at0 = now; this.moved = true; this.over = this.span(...P.takes);
      this.next = now + Math.max(P.least, Math.min(P.most, -Math.log(1 - .98 * this.random()) * (P.every - P.least) + P.least));   // many short waits and a few long ones, as measured
    }
    const g = this.now(now), w = (a, b) => Math.sin(now * a + b), calm = busy ? P.swayTalking : 1, sx = P.sway * calm * (.8 * w(.71, 1) + .6 * w(1.13, 4) + .35 * w(1.9, 2)), sz = P.sway * calm * (.9 * w(.59, 3) + .6 * w(1.37, 0) + .3 * w(2.1, 5));
    return { hips: [g.x * P.shift, -Math.abs(g.x) * P.drop, 0], travel: [g.x * P.shift * P.head + sx, -Math.abs(g.x) * P.drop * .6, sz], chest: [g.nod * P.nod, g.turn * P.turn, -g.x * P.tilt], tilt: g.x * P.hipTilt };
  }
  now(now) { const k = ease((now - this.at0) / this.over); return Object.fromEntries(['x', 'turn', 'nod'].map(n => [n, this.from[n] + (this.to[n] - this.from[n]) * k])); }
}
