// Soft tissue. A few hundred points on the skin carry springs to the bone and to each other. They lag and settle when the
// face or head moves, swell where skin is squeezed, slide where it is pulled, and change the light where the surface tips.
// With a still face at rest every one of these is exactly zero, so the face looks as it did.
import { PHYSICS as P } from './settings.js';
import { lipSides } from './lips.js';
const near01 = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function regionOf(x, y, z) {   // on the face at rest
  const a = Math.abs(x), r = P.region;
  if (y < 1.575) return r.neck; if (y < 1.598 && z < .062) return r.underChin; if (y > 1.722) return r.forehead; if (y > 1.698) return r.brow;
  if (a < .014 && y > 1.646) return r.nose; if (a < .026 && y > 1.615 && y < 1.638) return r.lips; if (a < .036 && y > 1.606 && y < 1.650) return r.round; if (y > 1.672) return r.underEye; if (a < .030 && y < 1.612) return r.chin; return r.cheek;
}
// 1 on the skin of the face, fading to 0 before the hair, the ears and the collar
const maskOf = (x, y, z) => { const a = Math.abs(x); return near01(1.560, 1.582, y) * near01(1.752, 1.728, y) * near01(.071, .060, a) * near01(-.012, .018, z); };
export class Flesh {
  constructor(h) {
    const p = h.surface, all = [], sides = lipSides(h); this.h = h;
    for (let i = 0; i < h.count; i++) if (h.part[i] === 0 && maskOf(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]) > .02) all.push(i);
    // ---- the points: spread evenly, closer together round the mouth and cheeks
    const gap = i => { const x = Math.abs(p[i * 3]), y = p[i * 3 + 1]; return y > 1.71 ? .0095 : y < 1.595 ? .0085 : .0060; }, d2 = (a, b) => (p[a * 3] - p[b * 3]) ** 2 + (p[a * 3 + 1] - p[b * 3 + 1]) ** 2 + (p[a * 3 + 2] - p[b * 3 + 2]) ** 2;
    const nodes = []; for (const i of all) { const g = gap(i) ** 2; if (nodes.every(n => d2(n, i) > g)) nodes.push(i); }
    const n = this.n = nodes.length; this.node = Uint16Array.from(nodes); const f = this.f = k => new Float32Array(n * k);
    this.rest = f(3); this.q = f(3); this.push = f(3); this.world = f(3); this.was = f(3); this.at = f(3); this.v = f(3); this.normal0 = f(3); this.normal = f(3); this.dip0 = f(1); this.lit = f(1).fill(1); this.squeeze = f(1); this.tmp = f(3); this.k = f(1); this.c = f(1); this.bulge = f(1); this.slip = f(1); this.sway = f(3);
    this.hang = f(1); nodes.forEach((v, i) => { const [x, y, z] = [p[v * 3], p[v * 3 + 1], p[v * 3 + 2]], [hz, damp, b, s] = regionOf(x, y, z), w = 6.2832 * hz; this.rest.set([x, y, z], i * 3); this.k[i] = w * w; this.c[i] = 2 * damp * w; this.bulge[i] = b * maskOf(x, y, z); this.slip[i] = s * maskOf(x, y, z); this.hang[i] = P.sag * (1 - P.link) * maskOf(x, y, z) * near01(1.70, 1.62, y) * near01(1.575, 1.60, y) * (.12 + .88 * near01(.012, .046, Math.abs(x))); });
    // ---- six neighbours each, in order round the point, and never across the mouth
    const K = this.K = 6; this.nb = new Uint16Array(n * K); this.len = f(K);
    const lip = i => sides[nodes[i]];
    for (let i = 0; i < n; i++) { const l = []; for (let j = 0; j < n; j++) if (j !== i && lip(i) * lip(j) !== -1) l.push([d2(nodes[i], nodes[j]), j]); l.sort((a, b) => a[0] - b[0]); const six = l.slice(0, K).map(q => q[1]).sort((a, b) => this.angle(i, a) - this.angle(i, b)); six.forEach((j, k) => { this.nb[i * K + k] = j; this.len[i * K + k] = Math.sqrt(d2(nodes[i], nodes[j])); }); }
    // even the kinds of skin out where they meet
    for (const a of [this.k, this.c, this.bulge, this.slip]) for (let r = 0; r < 2; r++) { const b = a.slice(); for (let i = 0; i < n; i++) { let s = b[i] * 2; for (let k = 0; k < K; k++) s += b[this.nb[i * K + k]]; a[i] = s / (K + 2); } }
    // ---- what each soft oval borrows from the four points nearest to it
    this.ids = Uint16Array.from(all); this.pick = new Uint16Array(all.length * 4); this.part = new Float32Array(all.length * 4); this.where = new Map(all.map((v, j) => [v, j]));
    all.forEach((v, j) => { const m = maskOf(p[v * 3], p[v * 3 + 1], p[v * 3 + 2]), side = sides[v], best = []; for (let i = 0; i < n; i++) if (side * lip(i) !== -1) { const d = d2(v, nodes[i]); if (best.length < 4 || d < best[3][0]) { best.push([d, i]); best.sort((a, b) => a[0] - b[0]); best.length = Math.min(4, best.length); } } const w = best.map(q => Math.exp(-q[0] / .0045 ** 2) + 1e-6), s = w.reduce((a, b) => a + b, 0); best.forEach((q, k) => { this.pick[j * 4 + k] = q[1]; this.part[j * 4 + k] = w[k] / s * m; }); });
    this.q.set(this.rest); this.shape(this.q, this.normal0, this.dip0); this.light = new Float32Array(h.count).fill(1); this.started = false; const L = P.light.from, s = Math.hypot(...L); this.sun = L.map(v => v / s);
  }
  angle(i, j) { const r = this.rest; return Math.atan2(r[j * 3 + 1] - r[i * 3 + 1], r[j * 3] - r[i * 3] + (r[i * 3 + 2] - r[j * 3 + 2]) * Math.sign(r[i * 3])); }
  // which way the skin faces at each point, and how far the point sits below its neighbours
  shape(q, normal, dip) {
    const { n, K, nb } = this; for (let i = 0; i < n; i++) {
      const X = q[i * 3], Y = q[i * 3 + 1], Z = q[i * 3 + 2]; let a = 0, b = 0, c = 0, mx = 0, my = 0, mz = 0; for (let k = 0; k < K; k++) { const s = nb[i * K + k] * 3, t = nb[i * K + (k + 1) % K] * 3, x = q[s] - X, y = q[s + 1] - Y, z = q[s + 2] - Z, u = q[t] - X, v = q[t + 1] - Y, w = q[t + 2] - Z; a += y * w - z * v; b += z * u - x * w; c += x * v - y * u; mx += x; my += y; mz += z; }
      const l = Math.hypot(a, b, c) || 1; normal[i * 3] = a / l; normal[i * 3 + 1] = b / l; normal[i * 3 + 2] = c / l; if (dip) dip[i] = (mx * a + my * b + mz * c) / l / K;
    }
  }
  // Part one, in the head's own frame, from the shape the muscles ask for: slide, swell, and where creases form
  settle(pos) {
    const { h, node, q, rest, push, n, K, nb, len, tmp } = this; let busy = 0;
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) { const v = node[i] * 3 + c; q[i * 3 + c] = pos[v] - h.offset[v]; busy = Math.max(busy, Math.abs(q[i * 3 + c] - rest[i * 3 + c])); push[i * 3 + c] = 0; }
    this.busy = busy > 1e-6; if (!this.busy) return;
    for (let r = 0; r < P.slide; r++) { for (let i = 0; i < n; i++) { const g = .5 * this.slip[i]; for (let c = 0; c < 3; c++) { let s = 0; for (let k = 0; k < K; k++) { const j = nb[i * K + k] * 3 + c; s += q[j] + push[j] - rest[j]; } const o = i * 3 + c; tmp[o] = push[o] + g * (s / K - (q[o] + push[o] - rest[o])); } } push.set(tmp); }
    for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < K; k++) { const j = nb[i * K + k] * 3, o = i * 3; s += Math.hypot(q[j] + push[j] - q[o] - push[o], q[j + 1] + push[j + 1] - q[o + 1] - push[o + 1], q[j + 2] + push[j + 2] - q[o + 2] - push[o + 2]) / len[i * K + k] - 1; } this.squeeze[i] = s / K; }
    this.shape(q, this.normal); const most = P.bulgeMost; for (let i = 0; i < n; i++) { let s = this.squeeze[i] * 2; for (let k = 0; k < K; k++) s += this.squeeze[nb[i * K + k]]; const want = -2 * s / (K + 2) * P.thick * this.bulge[i], b = most * Math.tanh(want / most); for (let c = 0; c < 3; c++) push[i * 3 + c] += this.normal[i * 3 + c] * b; }
    this.give(pos, push);
  }
  give(out, by) { const { ids, pick, part } = this; for (let j = 0; j < ids.length; j++) { const o = ids[j] * 3, k = j * 4; for (let m = 0; m < 4; m++) { const w = part[k + m], a = pick[k + m] * 3; out[o] += by[a] * w; out[o + 1] += by[a + 1] * w; out[o + 2] += by[a + 2] * w; } } }
  // Part two, in the room: the same points on springs, so soft places arrive late and settle
  swing(move, time) {
    const { h, n, node, q, push, world, was, at, v, k: stiff, c: damp, nb, K, sway } = this;
    for (let i = 0; i < n; i++) { const o = i * 3; world[o] = q[o] + push[o]; world[o + 1] = q[o + 1] + push[o + 1]; world[o + 2] = q[o + 2] + push[o + 2]; move(world, o, h.headWeight[node[i]] / 65535, h.neckWeight[node[i]] / 65535); }
    const up = this.up ??= new Float32Array(6), a = h.pivots.head; up.set(a); up.set([a[0], a[1] + 1, a[2]], 3); move(up, 0, 1, 0); move(up, 3, 1, 0); const lean = [up[3] - up[0], up[4] - up[1] - 1, up[5] - up[2]];   // how the head stands against its own weight
    if (time === undefined || !this.started) { at.set(world); was.set(world); v.fill(0); sway.fill(0); this.started = time !== undefined; this.time = time; this.left = 0; return; }
    const gone = Math.max(0, time - this.time); this.time = time; if (gone > 1) { at.set(world); was.set(world); v.fill(0); sway.fill(0); this.left = 0; return; }
    // whole steps only. What is left over waits for the next frame, and the goal is read at each step's own moment
    const span = Math.min(P.most, gone), before = this.left, total = before + span, steps = Math.floor(total / P.step + 1e-6), dt = P.step; this.left = total - steps * dt; if (span) { const g = this.goal ??= new Float32Array(n * 3).fill(NaN); if (g[0] !== g[0]) g.set(was);
      for (let s = 1; s <= steps; s++) { const f = Math.min(1, Math.max(0, (s * dt - before) / span)); for (let i = 0; i < n; i++) { const L = P.link / K; for (let c = 0; c < 3; c++) { const o = i * 3 + c, to = was[o] + (world[o] - was[o]) * f, e = at[o] - to; let pull = 0; for (let m = 0; m < K; m++) pull += sway[nb[i * K + m] * 3 + c]; const gv = (to - g[o]) / dt; v[o] = (v[o] + dt * (stiff[i] * (L * pull - e + this.hang[i] * lean[c]) + damp[i] * gv)) / (1 + dt * damp[i] + dt * dt * stiff[i]); at[o] += v[o] * dt; g[o] = to; } } for (let o = 0; o < n * 3; o++) sway[o] = at[o] - g[o]; } was.set(world); }
  }
  shade() {   // from the face's own shape only. Her light was painted for the front, so a turn of the head leaves it alone
    const { n, normal0, normal, dip0, lit, sun, tmp } = this, L = P.light; if (this.dip === undefined) this.dip = this.f(1); for (let o = 0; o < n * 3; o++) tmp[o] = this.q[o] + this.push[o] + this.sway[o]; this.shape(tmp, normal, this.dip); let any = 0;
    for (let i = 0; i < n; i++) { const o = i * 3, was = normal0[o] * sun[0] + normal0[o + 1] * sun[1] + normal0[o + 2] * sun[2], is = normal[o] * sun[0] + normal[o + 1] * sun[1] + normal[o + 2] * sun[2]; let g = L.turn * (is - was) - L.crease * (this.dip[i] - dip0[i]); g = g > 0 ? (L.brightest - 1) * Math.tanh(g / (L.brightest - 1)) : -(1 - L.darkest) * Math.tanh(-g / (1 - L.darkest)); lit[i] = g; }
    for (let r = 0; r < 1; r++) { const t = this.tmp1 ??= this.f(1); for (let i = 0; i < n; i++) { let s = lit[i] * 2; for (let k = 0; k < this.K; k++) s += lit[this.nb[i * this.K + k]]; t[i] = s / (this.K + 2); } lit.set(t); }
    const { ids, pick, part, light } = this; for (let j = 0; j < ids.length; j++) { const k = j * 4; light[ids[j]] = 1 + lit[pick[k]] * part[k] + lit[pick[k + 1]] * part[k + 1] + lit[pick[k + 2]] * part[k + 2] + lit[pick[k + 3]] * part[k + 3]; }
  }
  // the same movement for a few named skin points, for the blueprint
  addTo(out, list, by) { list.forEach((v, i) => { const j = this.where.get(v); if (j === undefined) return; for (let m = 0; m < 4; m++) { const w = this.part[j * 4 + m], a = this.pick[j * 4 + m] * 3; for (let c = 0; c < 3; c++) out[i * 3 + c] += by[a + c] * w; } }); }
}
