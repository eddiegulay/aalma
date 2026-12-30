// Moves the soft coloured points of the head: face shapes, eyes, tongue, then the turn of the head and neck.
import { pullPoints } from './skin.js';
import { Flesh } from './flesh.js';
import { Lips } from './lips.js';
import { JOINTS as JT, LAYERS, PHYSICS } from './settings.js';
import { shared, trunk } from './skeleton.js';
const TYPES = { float32: Float32Array, int16: Int16Array, uint16: Uint16Array };
export function parseHead(meta, buffer) {
  const get = n => { const b = meta.blocks[n]; return new TYPES[b.type](buffer, b.offset, b.length); };
  const h = { count: meta.count, pivots: { chest: meta.pivots.chestUpper, neck: meta.pivots.neckLower, head: meta.pivots.head }, names: meta.shapes, marks: meta.marks, surface: get('surface'), offset: get('offset'), color: get('color'), opacity: get('opacity'),
    headWeight: get('headWeight'), neckWeight: get('neckWeight'), part: get('part'), net: get('net'), profileTop: get('profileTop'), profileLow: get('profileLow'), shapes: {} };
  // This kind of head was made with timid expressions: a full smile hardly shows. Strengthen them as far as the face still looks right.
  const more = n => /^brow/.test(n) ? 1.5 : /^mouthSmile/.test(n) ? 1.35 : /^(mouthDimple|cheekSquint|eyeSquint)/.test(n) ? 1.2 : /^eyeWide/.test(n) ? 1.3 : 1;
  for (const s of meta.shapes) h.shapes[s] = { at: get('i:' + s), move: get('d:' + s), scale: meta.blocks['d:' + s].scale / 32767 * more(s) };
  // Each point is a small stretched blob. Keep its shape as three axes, so turning the head only turns the axes.
  const q = get('quat'), sc = get('scale'); h.axes = new Float32Array(h.count * 9);
  for (let i = 0; i < h.count; i++) {
    const w = q[i * 4] / 32767, x = q[i * 4 + 1] / 32767, y = q[i * 4 + 2] / 32767, z = q[i * 4 + 3] / 32767, a = sc[i * 3], b = sc[i * 3 + 1], c = sc[i * 3 + 2];
    h.axes.set([(1 - 2 * (y * y + z * z)) * a, 2 * (x * y + w * z) * a, 2 * (x * z - w * y) * a, 2 * (x * y - w * z) * b, (1 - 2 * (x * x + z * z)) * b, 2 * (y * z + w * x) * b, 2 * (x * z + w * y) * c, 2 * (y * z - w * x) * c, (1 - 2 * (x * x + y * y)) * c], i * 9);
  }
  return h;
}
// ---- the body. The head came with weights for the face and neck only, so the chest and shoulders get theirs here, once.
const soft = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const bodyMask = (x, y, z, neck) => [1 - neck, soft(.035, .125, x), soft(.035, .125, -x), soft(-.02, .05, z), soft(.032, .008, Math.abs(x)) * soft(1.535, 1.552, y) * soft(1.592, 1.572, y) * soft(.0, .03, z)];
function bodyOf(h) {
  if (h.body) return; const at = [], mask = [], lip = [38500, 22500, 22500]; h.color = h.color.slice(); h.headWeight = h.headWeight.slice(); h.neckWeight = h.neckWeight.slice();
  for (let i = 0; i < h.count; i++) {
    const [x, y, z] = [0, 1, 2].map(c => h.surface[i * 3 + c] + h.offset[i * 3 + c]), light = (h.color[i * 3] + h.color[i * 3 + 1] + h.color[i * 3 + 2]) / 196605;
    if (y < 1.565 && light < .24 && z > -.06) { h.headWeight[i] *= .08; h.neckWeight[i] *= .3; }   // the jacket stays on the shoulders when the neck turns
    if (y < 1.6) { const m = bodyMask(x, y, z, h.neckWeight[i] / 65535); if (m[0] > .01 || m[4] > .01) { at.push(i); mask.push(...m); } }
    // a few grey-blue flecks sit in the corners of the lower lip and show when it smiles: give them the colour of the lip
    if (!h.part[i] && z > .06 && Math.abs(x) > .010 && Math.abs(x) < .030 && y > 1.614 && y < 1.633 && light < .5 && h.color[i * 3 + 2] > h.color[i * 3] * .80) for (const c of [0, 1, 2]) h.color[i * 3 + c] = h.color[i * 3 + c] * .25 + lip[c] * .75;
  }
  h.body = { at: Uint16Array.from(at), mask: Float32Array.from(mask) };
  h.edge = h.rim || [];
}
// shoulders up and down, breath in the chest, and the throat when swallowing. All in metres
export function bodyMove(w) {
  const C = JT.collarbone, L = C.raise * ((w.shoulderUpLeft || 0) - C.drop * (w.shoulderDownLeft || 0)), R = C.raise * ((w.shoulderUpRight || 0) - C.drop * (w.shoulderDownRight || 0)), b = w.breathIn || 0, g = w.swallow || 0;
  if (!L && !R && !b && !g) return null;
  return (p, k, m, j) => { const B = m[j], l = m[j + 1] * B, r = m[j + 2] * B; p[k] += -.28 * (L * l - R * r) + .0022 * b * (l - r); p[k + 1] += L * (l + .10 * B) + R * (r + .10 * B) + b * B * (.0026 + .0028 * (m[j + 1] + m[j + 2])) + .007 * g * m[j + 4]; p[k + 2] += b * B * .005 * m[j + 3] - .10 * (L * l + R * r); };
}
// the jaw is not a hinge: it slides forward as it opens
function slideJaw(h) { const q = h.shapes.jawOpen; if (!q || h.jawSlides) return; h.jawSlides = true; q.move = Float32Array.from(q.move); for (let j = 0; j < q.at.length; j++) q.move[j * 3 + 2] += PHYSICS.jaw.forward * Math.max(0, -q.move[j * 3 + 1]);
  // her cheeks follow: as the jaw drops they are drawn down and hollow a little beside the mouth
  const K = PHYSICS.jaw.cheek; for (let j = 0; j < q.at.length; j++) { const i = q.at[j]; if (h.part[i] || h.surface[i * 3 + 2] < .02) continue; const x = Math.abs(h.surface[i * 3]), y = h.surface[i * 3 + 1], w = Math.exp(-(((x - .040) / .013) ** 2) - ((y - 1.642) / .017) ** 2) / q.scale; q.move[j * 3 + 1] -= K[0] * w; q.move[j * 3 + 2] -= K[1] * w; } }
function joinOf(h) { const j = new Float32Array(h.count).fill(1); for (let i = 0; i < h.count; i++) { const y = h.surface[i * 3 + 1] + h.offset[i * 3 + 1], light = (h.color[i * 3] + h.color[i * 3 + 1] + h.color[i * 3 + 2]) / 196605; if (y < 1.585 && light < .36) j[i] = 0; else { const wide = Math.abs(h.surface[i * 3] + h.offset[i * 3]); j[i] = (y < 1.56 ? soft(1.500, 1.533, y) : 1) * (h.part[i] === 4 && y < 1.590 ? soft(.0045, -.0025, wide - (y < 1.545 ? .0482 : .0482 + .0065 * soft(1.545, 1.590, y))) : 1); } } return j; }
export class Poser {
  worn = 0; air = 0;
  constructor(head) { slideJaw(head); if (!head.pulls) head.pulls = pullPoints(head); bodyOf(head); this.h = head; this.pos = new Float32Array(head.count * 3); this.axes = new Float32Array(head.count * 9); this.opacity = new Float32Array(head.count); this.now = {}; this.layers = { ...LAYERS }; this.flesh = new Flesh(head); this.lips = new Lips(head); }
  // Turn one point with the skeleton: w1 with the head, w2 with the neck, and all of it with the chest
  frameOf(state) {
    const { A, B, C, pivots: { head: a, neck: b, chest: c } } = state.trunk ??= trunk(state, this.h.pivots), travel = state.travel || [0, 0, 0];
    return (p, k, w1, w2) => {
      let x = p[k], y = p[k + 1], z = p[k + 2], u, v, w;
      if (w1 > 0) { u = x - a[0]; v = y - a[1]; w = z - a[2]; x += (A[0] * u + A[1] * v + A[2] * w - u) * w1; y += (A[3] * u + A[4] * v + A[5] * w - v) * w1; z += (A[6] * u + A[7] * v + A[8] * w - w) * w1; }
      if (w2 > 0) { u = x - b[0]; v = y - b[1]; w = z - b[2]; x += (B[0] * u + B[1] * v + B[2] * w - u) * w2; y += (B[3] * u + B[4] * v + B[5] * w - v) * w2; z += (B[6] * u + B[7] * v + B[8] * w - w) * w2; }
      u = x - c[0]; v = y - c[1]; w = z - c[2]; p[k] = C[0] * u + C[1] * v + C[2] * w + c[0] + travel[0]; p[k + 1] = C[3] * u + C[4] * v + C[5] * w + c[1] + travel[1]; p[k + 2] = C[6] * u + C[7] * v + C[8] * w + c[2] + travel[2];
    };
  }
  // now: { weights: { shapeName: 0..1 }, neck and chest: axis-angle in radians, travel: metres, time: seconds, for what swings and settles }
  pose(now) {
    this.now = now; const { h, pos, axes } = this, { surface, offset, count } = h, weights = now.weights || {}, neck = now.neck || [0, 0, 0], chest = now.chest || [0, 0, 0];
    // how far she is turned from the front decides how much of her corrected sides is used. Facing you, none
    const go = h.sideMove && this.layers.sides ? Math.hypot(neck[1] + chest[1], .45 * (neck[0] + chest[0])) : 0, ramp = (a, b) => { const r = Math.min(1, Math.max(0, (go - a) / (b - a))); return r * r * (3 - 2 * r); }, m = this.sideways = ramp(.05, .13), show = ramp(.13, .24);   // first the spots slide into depth, which the front can't see, then the hidden parts come in
    if (m) { const mv = h.sideMove; for (let i = 0; i < pos.length; i++) pos[i] = surface[i] + offset[i] + m * mv[i]; } else for (let i = 0; i < pos.length; i++) pos[i] = surface[i] + offset[i];
    for (const name in weights) {
      const v = weights[name], s = h.shapes[name]; if (!s || Math.abs(v) < 1e-3) continue;
      const { at, move } = s, k = v * s.scale; for (let j = 0, m = 0; j < at.length; j++) { const p = at[j] * 3; pos[p] += move[m++] * k; pos[p + 1] += move[m++] * k; pos[p + 2] += move[m++] * k; }
    }
    for (const name in now.pulls) { const [x, y] = now.pulls[name], q = h.pulls[name]; if (q && (x || y)) for (let j = 0; j < q.at.length; j++) { const p = q.at[j] * 3; pos[p] += x * q.weight[j]; pos[p + 1] += y * q.weight[j]; } }   // points moved by hand
    const flesh = this.flesh, on = this.layers; if (on.skin) flesh.settle(pos); if (on.contact) { this.lips.touch(pos, now.time, now.shut, now.press); this.lidsOverBall(weights); } this.lips.edges(pos);
    const shift = bodyMove(weights), body = h.body; if (shift) for (let j = 0; j < body.at.length; j++) shift(pos, body.at[j] * 3, body.mask, j * 5);
    // the eyeball sits slightly in front of the lids in this kind of head, so tuck it back as the lids close
    const shut = [0, weights.eyeBlinkLeft || 0, weights.eyeBlinkRight || 0].map(b => Math.min(1, Math.max(0, (b - 0.25) / 0.6)));
    const open = Math.max(0, (weights.jawOpen || 0) - (weights.mouthClose || 0)) * 1.5 + Math.max(weights.mouthLowerDownLeft || 0, weights.mouthUpperUpLeft || 0) * 0.5;
    const inside = Math.min(1, open / 0.06), move = this.frameOf(now);   // the inside of the mouth is hidden while the lips are together
    if (on.skin) flesh.swing(move, now.time); else flesh.started = false; this.light = null; if (on.skin && on.light) { flesh.shade(); this.light = flesh.light; }
    const turns = [], last = this.count = show || !h.first ? count : h.first;   // the added spots cost nothing while she faces you
    for (let i = 0; i < last; i++) {
      const k = i * 3, g = h.part[i], full = h.opacity[i] / 65535, w1 = h.headWeight[i] / 65535, w2 = h.neckWeight[i] / 65535;
      if (g === 3) this.opacity[i] = inside ? full * inside * this.lips.within(pos[k], pos[k + 1]) : 0; else if (g === 4) this.opacity[i] = full * show; else if (g === 5) this.opacity[i] = full * Math.max(0, Math.min(1, 1.6 - m * 1.6)); else if (g === 6) this.opacity[i] = inside ? full * inside * this.lips.seen(pos[k], pos[k + 1]) : 0; else { const s = shut[g]; this.opacity[i] = full * (1 - s); if (s) pos[k + 2] -= 0.008 * s; }
      move(pos, k, w1, w2);
      // the soft spot's own direction turns by its share of the neck's two joints. Spots with nearly the same share use the same turn
      const key = Math.round(w1 * 24) * 25 + Math.round(w2 * 24), R = turns[key] ??= shared(now, w1, w2), a = i * 9, src = h.axes; if (m && g !== 4) this.opacity[i] *= 1 - show * (1 - h.sideShow[i]);
      for (let c = a; c < a + 9; c += 3) { let x = src[c], y = src[c + 1], z = src[c + 2]; if (m) { const gr = 1 + m * (h.sideGrow[i] - 1), t = h.sideTurn; x = x * gr + m * t[c]; y = y * gr + m * t[c + 1]; z = z * gr + m * t[c + 2]; } axes[c] = R[0] * x + R[1] * y + R[2] * z; axes[c + 1] = R[3] * x + R[4] * y + R[5] * z; axes[c + 2] = R[6] * x + R[7] * y + R[8] * z; }
    }
    if (this.worn) { const j = h.join ??= joinOf(h), k = this.worn; for (let i = 0; i < last; i++) if (j[i] < 1) this.opacity[i] *= 1 - k * (1 - j[i]); }   // with the body on, her neck runs down into its collar and the painted jacket goes
    if (on.skin) flesh.give(pos, flesh.sway);
    const part = Math.min(1, Math.max(0, open - .004) / .07); if (h.seam && part !== this.parted) { this.parted = part; const soon = Math.min(1, part * 3.4); for (const e of h.seam) { const p = e.soon === undefined ? part : soon; if (!e.fold) h.opacity[e.i] = e.full * (1 - p * (e.soon ? .4 : .1)); for (let c = 0; c < 3; c++) h.color[e.i * 3 + c] = e.was[c] + (e.clean[c] - e.was[c]) * p; } }
    const much = 1; if (much !== this.much) { this.much = much; for (const e of h.edge) for (let c = 0; c < 3; c++) h.color[e.i * 3 + c] = e.was[c] + (e.clean[c] - e.was[c]) * much; }
    return this;
  }
  // A lid slides over a ball. Its shape moves each point along a straight line, which would cut through the eye half way, so lift it by the arc
  lidsOverBall(weights) {
    for (const s of ['Left', 'Right']) { const v = weights['eyeBlink' + s] || 0, q = this.h.shapes['eyeBlink' + s]; if (v < .02 || v > .99 || !q) continue; q.rise ??= Float32Array.from(q.at, (_, j) => { const l2 = (q.move[j * 3 + 1] * q.scale) ** 2; return Math.min(.0016, l2 / (8 * PHYSICS.lids.radius)); }); const a = 4 * v * (1 - v); for (let j = 0; j < q.at.length; j++) this.pos[q.at[j] * 3 + 2] += a * q.rise[j]; }
  }
  // The skin itself at the same moment, for the blueprint: only the listed points, without the soft blobs' own offsets
  skin(list) {
    const { h } = this, w = this.now.weights || {};
    if (!list.parts) { const where = new Map([...list].map((v, i) => [v, i])); list.parts = {}; for (const n in h.shapes) { const s = h.shapes[n], at = [], mv = []; s.at.forEach((v, j) => { const i = where.get(v); if (i !== undefined) { at.push(i * 3); mv.push(s.move[j * 3] * s.scale, s.move[j * 3 + 1] * s.scale, s.move[j * 3 + 2] * s.scale); } }); if (at.length) list.parts[n] = { at, mv }; } list.out = new Float32Array(list.length * 3); }
    const out = list.out; list.forEach((v, i) => { out[i * 3] = h.surface[v * 3]; out[i * 3 + 1] = h.surface[v * 3 + 1]; out[i * 3 + 2] = h.surface[v * 3 + 2]; });
    for (const n in w) { const s = list.parts[n], k = w[n]; if (!s || Math.abs(k) < 1e-3) continue; for (let j = 0; j < s.at.length; j++) { out[s.at[j]] += s.mv[j * 3] * k; out[s.at[j] + 1] += s.mv[j * 3 + 1] * k; out[s.at[j] + 2] += s.mv[j * 3 + 2] * k; } }
    for (const n in this.now.pulls) { const [x, y] = this.now.pulls[n], q = this.h.pulls[n]; if (!q || !(x || y)) continue; q.lists ??= new Map(); let l = q.lists.get(list); if (!l) { const where = new Map([...list].map((v, i) => [v, i])); l = []; q.at.forEach((v, j) => { const i = where.get(v); if (i !== undefined) l.push([i * 3, q.weight[j]]); }); q.lists.set(list, l); } for (const [i, k] of l) { out[i] += x * k; out[i + 1] += y * k; } }
    if (this.layers.skin && this.flesh.busy) this.flesh.addTo(out, list, this.flesh.push);
    return out;
  }
  turnSkin(list, out) { const move = this.frameOf(this.now), h = this.h; list.forEach((v, i) => move(out, i * 3, h.headWeight[v] / 65535, h.neckWeight[v] / 65535)); return out; }
  // where the neck's two joints are now: low in the neck, and at the base of the skull
neckLine() { this.frameOf(this.now); const t = this.now.trunk; return [t.low(t.pivots.neck), t.high(t.pivots.head)]; }
  // The chest, shoulders and neck as a grid, for the blueprint. The head file has no net there, so one is laid over its points
  bodyGrid() {
    if (this.grid) return this.grid; const { h } = this, dx = .0125, dy = .0115, cols = 31, rows = 13, y0 = 1.578, P = [], W = [], M = [], id = new Map(), lines = [];
    const near = Array.from({ length: rows * cols }, () => []); for (let i = 0; i < h.count; i++) { if (h.opacity[i] < 26000) continue; const x = h.surface[i * 3] + h.offset[i * 3], y = h.surface[i * 3 + 1] + h.offset[i * 3 + 1], z = h.surface[i * 3 + 2] + h.offset[i * 3 + 2]; if (y > 1.59) continue; const c = Math.round(x / dx) + 15, r = Math.round((y0 - y) / dy); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const C = c + a, Q = r + b; if (C >= 0 && C < cols && Q >= 0 && Q < rows) near[Q * cols + C].push([z, i, Math.hypot(x - (C - 15) * dx, y - (y0 - Q * dy))]); } }
    near.forEach((l, k) => { const ok = l.filter(q => q[2] < .0125); if (!ok.length) return; const front = Math.max(...ok.map(q => q[0])), keep = ok.filter(q => q[0] > front - .03), x = (k % cols - 15) * dx, y = y0 - (k / cols | 0) * dy, z = keep.reduce((s, q) => s + q[0], 0) / keep.length, nw = keep.reduce((s, q) => s + h.neckWeight[q[1]], 0) / keep.length / 65535, hw = keep.reduce((s, q) => s + h.headWeight[q[1]], 0) / keep.length / 65535; id.set(k, P.length / 3); P.push(x, y, z); W.push(hw, nw); M.push(...bodyMask(x, y, z, nw)); });
    for (const [k, a] of id) { if (k % cols < cols - 1 && id.has(k + 1)) lines.push(a, id.get(k + 1)); if (id.has(k + cols)) lines.push(a, id.get(k + cols)); }
    const spot = (x, y) => { let best = 0, d = 9; for (let i = 0; i < P.length / 3; i++) { const q = Math.hypot(P[i * 3] - x, P[i * 3 + 1] - y); if (q < d) { d = q; best = i; } } return best; };
    return this.grid = { rest: Float32Array.from(P), weight: W, mask: M, lines: Uint16Array.from(lines), out: new Float32Array(P.length), marks: { shoulderLeft: spot(.115, 1.522), shoulderRight: spot(-.115, 1.522), chest: spot(0, 1.51) } };
  }
  turnGrid() { const g = this.bodyGrid(), move = this.frameOf(this.now), shift = bodyMove(this.now.weights || {}); g.out.set(g.rest); for (let i = 0; i < g.out.length / 3; i++) { if (shift) shift(g.out, i * 3, g.mask, i * 5); move(g.out, i * 3, g.weight[i * 2], g.weight[i * 2 + 1]); } return g; }
  // how far one point goes, in metres, when a shape goes from 0 to 1
  reach(vertex, name) { const s = this.h.shapes[name], j = s ? s.at.indexOf(vertex) : -1; return j < 0 ? [0, 0, 0] : [0, 1, 2].map(c => s.move[j * 3 + c] * s.scale); }
}
