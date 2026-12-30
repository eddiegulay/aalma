// Her sides. The head was made from one front picture, so the depth of each soft spot was a guess. Here every spot that shows
// slides along the line of sight onto the true surface and tilts to lie on it. Along that line the front cannot change.
// Spots the picture never saw (behind the ears, the back of the hair, under the jaw) are added and appear only as she turns.
import { atEdge, slimNeck } from './details.js';
import { EYE } from './head-gl.js';
const TYPES = { int16: Int16Array, uint16: Uint16Array, uint8: Uint8Array };
// a few dark spots belong to the hairline or the nostrils and only sit well from the front. As she turns they would drift onto clear skin
function stray(h, i) { if (h.part[i]) return false; const [x, y] = [0, 1].map(c => h.surface[i * 3 + c] + h.offset[i * 3 + c]), light = (h.color[i * 3] + h.color[i * 3 + 1] + h.color[i * 3 + 2]) / 196605, a = Math.abs(x); return light < .655 && a < .056 && y > 1.730 && y < 1.752 && h.surface[i * 3 + 2] > .045 || light < .62 && a < .028 && y > 1.6525 && y < 1.675 || light < .50 && a > .068 && a < .092 && y > 1.655 && y < 1.703 && h.surface[i * 3 + 2] + h.offset[i * 3 + 2] > -.012; }
// A few of the added spots still carry a bit of hair colour on bare skin. They take the colour of the added skin around them. Added spots never show from the front, so the front stays as it was
const BARE = [[0, .060, 1.722, 1.756, .035, 1], [.050, .095, 1.655, 1.708, -.05, .06]];
function evenSkin(h, n0) {
  const n = h.part.length, light = i => (h.color[i * 3] + h.color[i * 3 + 1] + h.color[i * 3 + 2]) / 196605, at = (i, c) => h.surface[i * 3 + c] + h.offset[i * 3 + c];
  for (const m of [-1, 1]) for (const [x0, x1, y0, y1, z0, z1] of BARE) {
    const near = [], fix = []; for (let i = n0; i < n; i++) { const x = at(i, 0) * m, y = at(i, 1), z = at(i, 2); if (x > x0 - .012 && x < x1 + .012 && y > y0 - .012 && y < y1 + .004 && z > z0 - .012 && z < z1 + .012) near.push({ i, x, y, z, l: light(i), in: x >= x0 && x < x1 && y > y0 && y < y1 }); }
    for (const q of near) { if (!q.in) continue; const skin = near.map(p => [(p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2, p]).sort((a, b) => a[0] - b[0]).slice(0, 70).map(p => p[1]).sort((a, b) => a.l - b.l).slice(38, 58), l = skin.reduce((a, p) => a + p.l, 0) / skin.length; if (l > .46 && q.l < l - .012) fix.push([q.i, [0, 1, 2].map(c => skin.reduce((a, p) => a + h.color[p.i * 3 + c], 0) / skin.length)]); }
    for (const [i, c] of fix) c.forEach((v, k) => { h.color[i * 3 + k] = v; });
    for (const q of near) if (light(q.i) > .46) { h.opacity[q.i] = 65000; for (let k = 0; k < 9; k++) h.axes[q.i * 9 + k] *= 1.3; } }   // and they close up, so no dark hair shows through from behind
}
// under her jaw the rim is no lighter than the skin beside it, or it shows as pale threads
const calm = (h, i, c) => { const near = h.even?.get(i); if (near) return near; const x = h.surface[i * 3] + h.offset[i * 3], y = h.surface[i * 3 + 1] + h.offset[i * 3 + 1], l = (c[0] + c[1] + c[2]) / 196605, most = y > 1.632 || Math.abs(x) < .034 ? 1 : (x < 0 ? .468 : .575) - (x < 0 ? .045 : 0) * Math.max(0, Math.min(1, (1.590 - y) / .02)) + .30 * Math.max(0, Math.min(1, (y - (x < 0 ? 1.612 : 1.598)) / .018)) + .15 * Math.max(0, Math.min(1, (.052 - Math.abs(x)) / .015)) * (y > 1.60 ? 1 : 0); if (y > 1.652 && c[2] > c[1] * .93 && z(h, i) < -.03 && Math.abs(x) > .05) return [1.26, .965, .775].map(v => v * Math.min(l, .40) * 65535);   // no pink in her hair
  if (y > 1.682 && z(h, i) < -.010 && l > .40 && atEdge(h, i, .009)) return [1.26, .955, .765].map(v => v * .33 * 65535);
  if (y > 1.615 && y < 1.684 && Math.abs(x) > .066 && c[0] > c[2] * 1.45) { const g = [1.20, .955, .845].map(v => v * l * 62000); return c.map((v, q) => v * .25 + g[q] * .75); }   // the rim of her ears glowed orange
  return l > most ? c.map(v => v * most / l) : c; };
const z = (h, i) => h.surface[i * 3 + 2] + h.offset[i * 3 + 2];
export function addSides(h, meta, buffer) {
  if (!meta || meta.count !== (h.base ?? h.count)) return h; const get = n => { const b = meta.blocks[n]; return new TYPES[b.type](buffer, b.offset, b.length); }, by = n => meta.blocks[n].scale, n0 = h.count, base = meta.count, more = meta.added, n = n0 + more;
  const grow = (a, w, fill) => { const b = new a.constructor(n * w); b.set(a); fill?.(b); return b; }, host = get('host'), at = get('at'), axes = get('axes'), color = get('color'), op = get('opacity'), slide = get('slide'), tilt = get('tilt'), keep = get('keep');
  h.sideMove = new Float32Array(n * 3); h.sideTurn = new Float32Array(n * 9); h.sideShow = new Float32Array(n).fill(1); h.sideGrow = new Float32Array(n).fill(1);
  for (let i = 0; i < base; i++) { const k = i * 3, d = [0, 1, 2].map(c => h.surface[k + c] + h.offset[k + c] - EYE[c]), l = Math.hypot(...d), s = slide[i] * by('slide'); h.sideShow[i] = keep[i] / 255 * (stray(h, i) ? 0 : 1); h.sideGrow[i] = (l + s) / l; for (let c = 0; c < 3; c++) { h.sideMove[k + c] = d[c] / l * s; for (let a = 0; a < 3; a++) h.sideTurn[i * 9 + a * 3 + c] = d[c] / l * tilt[k + a] * by('tilt'); } }
  if (h.roots) for (const [i, r] of h.roots) for (let c = 0; c < 3; c++) h.sideMove[i * 3 + c] = h.sideMove[r * 3 + c];
  const rim = get('rim'), rc = get('rimColor'); h.rim = Array.from(rim, (i, j) => ({ i, was: [0, 1, 2].map(c => h.color[i * 3 + c]), clean: calm(h, i, [0, 1, 2].map(c => rc[j * 3 + c] * 257)) }));   // spots at the rim that took the colour of the wall
  const copy = w => b => { for (let j = 0; j < more; j++) for (let c = 0; c < w; c++) b[(n0 + j) * w + c] = b[host[j] * w + c]; };
  h.surface = grow(h.surface, 3, copy(3)); h.headWeight = grow(h.headWeight, 1, copy(1)); h.neckWeight = grow(h.neckWeight, 1, copy(1)); h.part = grow(h.part, 1, b => b.fill(4, n0));
  h.offset = grow(h.offset, 3, b => { for (let j = 0; j < more; j++) for (let c = 0; c < 3; c++) b[(n0 + j) * 3 + c] = at[j * 3 + c] * by('at') + (c === 1 ? 1.6 : 0) - h.surface[(n0 + j) * 3 + c]; });
  h.axes = grow(h.axes, 9, b => { for (let j = 0; j < more * 9; j++) b[n0 * 9 + j] = axes[j] * by('axes'); }); h.color = grow(h.color, 3, b => { for (let j = 0; j < more * 3; j++) b[n0 * 3 + j] = color[j] * 257; }); h.opacity = grow(h.opacity, 1, b => { for (let j = 0; j < more; j++) b[n0 + j] = op[j] * 257; });
  // the added spots follow the face through the spot they hang on: the skin under the jaw opens with it
  const hung = new Map(); host.forEach((v, j) => hung.has(v) ? hung.get(v).push(n0 + j) : hung.set(v, [n0 + j]));
  for (const s of Object.values(h.shapes)) { const a = [], m = []; s.at.forEach((v, j) => { for (const i of hung.get(v) || []) { a.push(i); m.push(s.move[j * 3], s.move[j * 3 + 1], s.move[j * 3 + 2]); } }); if (!a.length) continue; const A = new s.at.constructor(s.at.length + a.length), M = new s.move.constructor(s.move.length + m.length); A.set(s.at); A.set(a, s.at.length); M.set(s.move); M.set(m, s.move.length); s.at = A; s.move = M; }
  slimNeck(h, 4); evenSkin(h, n0); h.first = n0; h.count = n; return h;
}
