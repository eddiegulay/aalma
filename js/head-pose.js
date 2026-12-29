// Moves the soft coloured points of the head: face shapes, eyes, tongue, then the turn of the head and neck.
const TYPES = { float32: Float32Array, int16: Int16Array, uint16: Uint16Array };
export function parseHead(meta, buffer) {
  const get = n => { const b = meta.blocks[n]; return new TYPES[b.type](buffer, b.offset, b.length); };
  const h = { count: meta.count, pivots: meta.pivots, names: meta.shapes, marks: meta.marks, surface: get('surface'), offset: get('offset'), color: get('color'), opacity: get('opacity'),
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
function turn([x, y, z]) {   // axis-angle to a 3x3, row by row
  const t = Math.hypot(x, y, z); if (t < 1e-7) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const a = x / t, b = y / t, c = z / t, C = Math.cos(t), S = Math.sin(t), v = 1 - C;
  return [C + a * a * v, a * b * v - c * S, a * c * v + b * S, a * b * v + c * S, C + b * b * v, b * c * v - a * S, a * c * v - b * S, b * c * v + a * S, C + c * c * v];
}
export class Poser {
  constructor(head) { this.h = head; this.pos = new Float32Array(head.count * 3); this.axes = new Float32Array(head.count * 9); this.opacity = new Float32Array(head.count); this.now = {}; }
  // Turn one point with the head. Two thirds of the turn is at the base of the skull and one third lower in the neck, as in a person.
  frameOf({ neck = [0, 0, 0], chest = [0, 0, 0], travel = [0, 0, 0] }) {
    const { head: a, neckLower: b, chestUpper: c } = this.h.pivots, A = turn(neck.map(v => v * 0.65)), B = turn(neck.map(v => v * 0.35)), C = turn(chest);
    return (p, k, w1, w2) => {
      let x = p[k], y = p[k + 1], z = p[k + 2], u, v, w;
      if (w1 > 0) { u = x - a[0]; v = y - a[1]; w = z - a[2]; x += (A[0] * u + A[1] * v + A[2] * w - u) * w1; y += (A[3] * u + A[4] * v + A[5] * w - v) * w1; z += (A[6] * u + A[7] * v + A[8] * w - w) * w1; }
      if (w2 > 0) { u = x - b[0]; v = y - b[1]; w = z - b[2]; x += (B[0] * u + B[1] * v + B[2] * w - u) * w2; y += (B[3] * u + B[4] * v + B[5] * w - v) * w2; z += (B[6] * u + B[7] * v + B[8] * w - w) * w2; }
      u = x - c[0]; v = y - c[1]; w = z - c[2]; p[k] = C[0] * u + C[1] * v + C[2] * w + c[0] + travel[0]; p[k + 1] = C[3] * u + C[4] * v + C[5] * w + c[1] + travel[1]; p[k + 2] = C[6] * u + C[7] * v + C[8] * w + c[2] + travel[2];
    };
  }
  // now: { weights: { shapeName: 0..1 }, neck and chest: axis-angle in radians, travel: metres }
  pose(now) {
    this.now = now; const { h, pos, axes } = this, { surface, offset, count } = h, weights = now.weights || {}, neck = now.neck || [0, 0, 0], chest = now.chest || [0, 0, 0];
    for (let i = 0; i < pos.length; i++) pos[i] = surface[i] + offset[i];
    for (const name in weights) {
      const v = weights[name], s = h.shapes[name]; if (!s || Math.abs(v) < 1e-3) continue;
      const { at, move } = s, k = v * s.scale; for (let j = 0, m = 0; j < at.length; j++) { const p = at[j] * 3; pos[p] += move[m++] * k; pos[p + 1] += move[m++] * k; pos[p + 2] += move[m++] * k; }
    }
    // the eyeball sits slightly in front of the lids in this kind of head, so tuck it back as the lids close
    const shut = [0, weights.eyeBlinkLeft || 0, weights.eyeBlinkRight || 0].map(b => Math.min(1, Math.max(0, (b - 0.25) / 0.6)));
    const open = Math.max(0, (weights.jawOpen || 0) - (weights.mouthClose || 0)) * 1.5 + Math.max(weights.mouthLowerDownLeft || 0, weights.mouthUpperUpLeft || 0) * 0.5;
    const inside = Math.min(1, open / 0.06), move = this.frameOf(now);   // the inside of the mouth is hidden while the lips are together
    for (let i = 0; i < count; i++) {
      const k = i * 3, g = h.part[i], full = h.opacity[i] / 65535, w1 = h.headWeight[i] / 65535, w2 = h.neckWeight[i] / 65535;
      if (g === 3) this.opacity[i] = full * inside; else { const s = shut[g]; this.opacity[i] = full * (1 - s); if (s) pos[k + 2] -= 0.008 * s; }
      move(pos, k, w1, w2);
      // small turns add up, so one combined turn is enough for the blob's own direction
      const m = 0.65 * w1 + 0.35 * w2, rx = neck[0] * m + chest[0], ry = neck[1] * m + chest[1], rz = neck[2] * m + chest[2], a = i * 9, src = h.axes;
      for (let c = a; c < a + 9; c += 3) { const x = src[c], y = src[c + 1], z = src[c + 2]; axes[c] = x - rz * y + ry * z; axes[c + 1] = y + rz * x - rx * z; axes[c + 2] = z - ry * x + rx * y; }
    }
    return this;
  }
  // The skin itself at the same moment, for the blueprint: only the listed points, without the soft blobs' own offsets
  skin(list) {
    const { h } = this, w = this.now.weights || {};
    if (!list.parts) { const where = new Map([...list].map((v, i) => [v, i])); list.parts = {}; for (const n in h.shapes) { const s = h.shapes[n], at = [], mv = []; s.at.forEach((v, j) => { const i = where.get(v); if (i !== undefined) { at.push(i * 3); mv.push(s.move[j * 3] * s.scale, s.move[j * 3 + 1] * s.scale, s.move[j * 3 + 2] * s.scale); } }); if (at.length) list.parts[n] = { at, mv }; } list.out = new Float32Array(list.length * 3); }
    const out = list.out; list.forEach((v, i) => { out[i * 3] = h.surface[v * 3]; out[i * 3 + 1] = h.surface[v * 3 + 1]; out[i * 3 + 2] = h.surface[v * 3 + 2]; });
    for (const n in w) { const s = list.parts[n], k = w[n]; if (!s || Math.abs(k) < 1e-3) continue; for (let j = 0; j < s.at.length; j++) { out[s.at[j]] += s.mv[j * 3] * k; out[s.at[j] + 1] += s.mv[j * 3 + 1] * k; out[s.at[j] + 2] += s.mv[j * 3 + 2] * k; } }
    return out;
  }
  turnSkin(list, out) { const move = this.frameOf(this.now), h = this.h; list.forEach((v, i) => move(out, i * 3, h.headWeight[v] / 65535, h.neckWeight[v] / 65535)); return out; }
  // how far one point goes, in metres, when a shape goes from 0 to 1
  reach(vertex, name) { const s = this.h.shapes[name], j = s ? s.at.indexOf(vertex) : -1; return j < 0 ? [0, 0, 0] : [0, 1, 2].map(c => s.move[j * 3 + c] * s.scale); }
}
