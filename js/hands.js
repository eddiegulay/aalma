// What her arms and hands do: they rest in front of her, and on the words that matter one or both open, turn or lift a little.
import { HANDS, blendHands } from './body.js';
import { jerk } from './acting.js';
import { JOINTS as JT } from './joints.js';
import { TIMING as T } from './timing.js';
// * going out, a hand is fastest a quarter of the way and glides in; coming back it is fastest just past the middle
const mixPose = (a, b, g) => { const o = { spread: a.spread + (b.spread - a.spread) * g.spread }; for (const p of ['at', 'to', 'palm', 'elbow', 'curl']) o[p] = a[p].map((v, i) => v + (b[p][i] - v) * g[p]); return o; };
// no two hands are the same: each gesture carries its own small differences for the left and the right
const shaped = (h, d) => !d ? h : { ...h, at: h.at.map((v, i) => v + d.at[i]), to: h.to.map((v, i) => v + d.to[i]), curl: h.curl.map((v, i) => Math.max(.08, v + d.curl[i])), spread: h.spread + d.spread };
export class Hands {
  constructor(face) { this.face = face; this.now = { L: structuredClone(HANDS.rest), R: structuredClone(HANDS.rest) }; this.slow = { L: structuredClone(HANDS.rest), R: structuredClone(HANDS.rest) }; this.hand = {}; }
  // act: { plan, t } of the line being said
  at(now, dt, act, state) {
    const out = {}; for (const s of ['L', 'R']) {
      const list = []; let sum = 0; for (const g of act?.plan?.hands || []) { if (g.side !== 'both' && g.side !== s) continue; const x = act.t - g.from - (g.side === 'both' && s === g.late ? g.lag : 0); if (x <= 0 || x >= g.up + g.hold + g.down) continue; const k = (g.size * (x < g.up ? jerk((x / g.up) ** .55) : x < g.up + g.hold ? 1 : 1 - jerk(((x - g.up - g.hold) / g.down) ** 1.27))); if (k > 0) { list.push([shaped(HANDS[g.kind], g.shape?.[s]), k * (g.side === 'both' && s === g.late ? g.less : 1)]); sum += k; } }
      if (sum > 1) for (const q of list) q[1] /= sum; const left = Math.max(0, 1 - sum);   // one gesture can flow into the next
      list.push([HANDS.rest, left]); const want = blendHands(list), i = s === 'L' ? 0 : 1, m = i ? -1 : 1, w = (a, b) => Math.sin(now * a + b + i * 1.7);
      want.at = [want.at[0] + .0022 * w(.53, 0), want.at[1] + .0020 * w(.41, 2) + .004 * (state.weights.breathIn || 0) + (i ? -.016 : .012) * left, want.at[2] + .0018 * w(.61, 4) + (i ? -.012 : .018) * left];   // at rest one hand lies over the other, and neither is ever quite still
      want.curl = want.curl.map((v, f) => v + .018 * Math.sin(now * (.5 + f * .07) + f + i));
      // an arm has weight: the wrist follows the wish, the hand follows the wrist, the fingers come last
      const e = t => 1 - Math.exp(-dt / t), a = this.slow[s] = mixPose(this.slow[s], want, { at: e(.07), to: e(.10), palm: e(.10), elbow: e(.12), curl: e(.13), spread: e(.13) }); this.now[s] = mixPose(this.now[s], a, { at: e(.07), to: e(.10), palm: e(.10), elbow: e(.12), curl: e(.13), spread: e(.13) }); const h = this.now[s], lift = Math.min(1, Math.hypot(...h.at.map((v, q) => v - HANDS.rest.at[q])) / .08), f = T.hands.drift * lift, d = (a, b) => f * (.6 * Math.sin(6.2832 * a * now + i * 2.1) + .4 * Math.sin(6.2832 * b * now + 1 + i)); out[s] = this.byHand(s, { ...h, at: [h.at[0] + d(1.07, 1.93), h.at[1] + d(1.31, 2.3), h.at[2]] });
    } return out;
  }
  // what you set by hand in the blueprint, on top of what she does. at: metres. elbow, curl, spread: shares. palm: radians
  byHand(s, h) {
    const g = this.hand[s]; if (!g) return h; const add = k => h[k].map((v, i) => v + (g[k]?.[i] || 0)), t = h.to, l = Math.hypot(...t), u = t.map(v => v / l), a = g.palm || 0, c = Math.cos(a), q = Math.sin(a), p = h.palm, d = (u[0] * p[0] + u[1] * p[1] + u[2] * p[2]) * (1 - c);
    return { ...h, at: add('at'), elbow: add('elbow'), curl: add('curl').map(v => Math.max(JT.curl[0], Math.min(JT.curl[1], v))), spread: h.spread + (g.spread || 0), palm: [0, 1, 2].map(i => { const j = (i + 1) % 3, k = (i + 2) % 3; return p[i] * c + (u[j] * p[k] - u[k] * p[j]) * q + u[i] * d; }) };
  }
  set(s, key, i, v) { const g = this.hand[s] ??= { at: [0, 0, 0], elbow: [0, 0, 0], curl: [0, 0, 0, 0, 0], palm: 0, spread: 0 }; if (i === null) g[key] = v; else g[key][i] = v; }
  get(s, key, i) { const g = this.hand[s]; return !g ? 0 : i === null ? g[key] : g[key][i]; }
}
