// The one skeleton. Head, neck, chest, arms, hands and clothes all take their place from here, and both views draw it.
import { JOINTS as JT, TIMING as T } from './settings.js';
export const V = { add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], len: a => Math.hypot(...a), unit: a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, mix: (a, b, t) => a.map((v, i) => v + (b[i] - v) * t) };
// 3 by 3 turns, row by row
export const M = { id: [1, 0, 0, 0, 1, 0, 0, 0, 1], mul: (a, b) => { const o = Array(9); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[c + 3] + a[r * 3 + 2] * b[c + 6]; return o; }, on: (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]], flip: m => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]],
  about: (a, t) => { const [x, y, z] = V.unit(a), C = Math.cos(t), S = Math.sin(t), v = 1 - C; return [C + x * x * v, x * y * v - z * S, x * z * v + y * S, x * y * v + z * S, C + y * y * v, y * z * v - x * S, x * z * v - y * S, y * z * v + x * S, C + z * z * v]; },
  // the turn whose first axis is a and whose second lies towards b
  frame: (a, b) => { const x = V.unit(a), z = V.unit(V.cross(x, b)), y = V.cross(z, x); return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]]; }, vec: r => { const t = V.len(r); return t < 1e-7 ? M.id : M.about(r, t); } };
const SPLIT = [T.neck.nod, T.neck.turn, T.neck.tilt];   // the top of the neck's share of a nod, a turn and a tilt. The foot of the neck takes the rest
// The middle of her: her chest carries her neck, and her neck carries her head. neck and chest: turns in radians. travel: metres
export function trunk({ neck = [0, 0, 0], chest = [0, 0, 0], travel = [0, 0, 0] }, pivots = JT.pivots) {
  const A = M.vec(neck.map((v, i) => v * SPLIT[i])), B = M.vec(neck.map((v, i) => v * (1 - SPLIT[i]))), C = M.vec(chest), about = (R, c) => p => V.add(M.on(R, V.sub(p, c)), c);
  const inChest = about(C, pivots.chest), inNeck = about(B, pivots.neck), inHead = about(A, pivots.head), over = p => V.add(inChest(p), travel), low = p => over(inNeck(p));
  return { pivots, A, B, C, neck: M.mul(C, B), over, low, high: p => low(inHead(p)) };   // over, low, high: where a place on her chest, her neck and her head is now
}
// how much of a turn a soft spot takes that hangs partly on the head (w1) and partly on the neck (w2), as one averaged turn
export const shared = ({ neck = [0, 0, 0], chest = [0, 0, 0] }, w1, w2) => M.vec([0, 1, 2].map(q => neck[q] * (SPLIT[q] * w1 + (1 - SPLIT[q]) * w2) + chest[q]));
// how high each shoulder is, in metres: lifted, dropped, and a little with each breath
export const shoulders = (w = {}) => ['Left', 'Right'].map(e => JT.collarbone.raise * ((w['shoulderUp' + e] || 0) - JT.collarbone.drop * (w['shoulderDown' + e] || 0)) + JT.collarbone.breath * (w.breathIn || 0));
