// Lips that touch. Nine places along the mouth watch the gap between the two lips. Where a pose would push one through the
// other they meet half way and swell forward. When they part, wet skin holds on for a moment, longest at the corners.
import { PHYSICS as P } from './settings.js';
const COLS = 9, HALF = .0165, SEAM = 1.6262;
// 1 for the upper lip and the skin above it, -1 for the lower lip and the chin, 0 where the two run together. The jaw tells them apart
export function lipSides(h) {
  if (h.lipSide) return h.lipSide; const s = h.lipSide = new Int8Array(h.count), q = h.shapes.jawOpen, p = h.surface, down = new Float32Array(h.count); q.at.forEach((v, j) => { down[v] = -q.move[j * 3 + 1] * q.scale; });
  for (let i = 0; i < h.count; i++) { const a = Math.abs(p[i * 3]), y = p[i * 3 + 1]; if (h.part[i] === 0 && a < .0225 && y > 1.598 && y < 1.652) s[i] = down[i] > .011 ? -1 : 1; } return s;
}
export class Lips {
  constructor(h) {
    const p = h.surface; this.h = h; this.cols = []; this.time = null;
    const lip = lipSides(h); for (let c = 0; c < COLS; c++) { const x = -HALF + 2 * HALF * c / (COLS - 1), close = []; let up = -1, low = -1, front = -9; for (let i = 0; i < h.count; i++) if (lip[i] && Math.abs(p[i * 3] - x) < .0022 && Math.abs(p[i * 3 + 1] - SEAM) < .005) { close.push(i); front = Math.max(front, p[i * 3 + 2]); }
      for (const i of close) { const y = p[i * 3 + 1], z = p[i * 3 + 2]; if (lip[i] > 0 && z > front - .0045 && (up < 0 || y < p[up * 3 + 1])) up = i; if (lip[i] < 0 && z > front - .003 && (low < 0 || y > p[low * 3 + 1])) low = i; }
      this.cols.push({ x, up, low, rest: up < 0 || low < 0 ? 0 : p[up * 3 + 1] - p[low * 3 + 1], hold: 0, wide: 1 + Math.abs(x) / HALF }); }
    this.ok = this.cols.every(c => c.up >= 0 && c.low >= 0); if (!this.ok) return;
    const at = [], col = [], part = [], side = []; for (let i = 0; i < h.count; i++) { const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2], a = Math.abs(x); if (!lip[i] || a > .0225 || z < .065 || Math.abs(y - SEAM) > .016) continue; const f = (Math.max(-HALF, Math.min(HALF, x)) + HALF) / (2 * HALF) * (COLS - 1), k = Math.min(COLS - 2, Math.floor(f)), w = Math.exp(-(((y - SEAM) / P.lips.spread) ** 2)) * Math.min(1, (.0225 - a) / .005); if (w < .02) continue; at.push(i); col.push(k); part.push(f - k, w); side.push(lip[i]); }
    this.at = Uint16Array.from(at); this.col = Uint8Array.from(col); this.part = Float32Array.from(part); this.side = Int8Array.from(side); this.y = new Float32Array(COLS); this.low = new Float32Array(COLS); this.z = new Float32Array(COLS); this.gap = new Float32Array(COLS);
  }
  // how much of a place inside the mouth shows between her lips. Asked before the head turns
  seen(x, y) {
    if (!this.ok) return 0; const a = Math.abs(x); if (a > .021) return 0; const { cols, line } = this, f = (Math.max(-HALF, Math.min(HALF, x)) + HALF) / (2 * HALF) * (COLS - 1), k = Math.min(COLS - 2, Math.floor(f)), t = f - k, end = Math.max(0, Math.min(1, (.0195 - a) / .004)), up = line[k * 2] * (1 - t) + line[k * 2 + 2] * t, low = line[k * 2 + 1] * (1 - t) + line[k * 2 + 3] * t, s = v => { const q = Math.max(0, Math.min(1, v / .0016)); return q * q * (3 - 2 * q); };
    return end * s(up + .0022 - y) * s(y - low + .0022) * Math.max(0, Math.min(1, (up - low) / .0012));
  }
  // the same for the tongue and the dark behind it, with more room, so nothing dark shows outside her lips
  within(x, y) {
    if (!this.ok) return 1; const { line } = this, a = Math.abs(x) / this.wide, f = (Math.max(-HALF, Math.min(HALF, x)) + HALF) / (2 * HALF) * (COLS - 1), k = Math.min(COLS - 2, Math.floor(f)), t = f - k, up = line[k * 2] * (1 - t) + line[k * 2 + 2] * t, low = line[k * 2 + 1] * (1 - t) + line[k * 2 + 3] * t, s = v => Math.max(0, Math.min(1, v));
    return s((.0182 - a) / .0028) * s((up + .0050 - y) / .002) * s((y - low + .0036) / .0018);
  }
  // where the edges of her two lips are at this moment
  edges(pos) { const l = this.line ??= new Float32Array(COLS * 2), o = this.h.offset; if (this.ok) this.cols.forEach((c, i) => { l[i * 2] = pos[c.up * 3 + 1] - o[c.up * 3 + 1]; l[i * 2 + 1] = pos[c.low * 3 + 1] - o[c.low * 3 + 1]; }); const p = this.h.surface, w = c => (pos[c.up * 3] - o[c.up * 3]) / p[c.up * 3]; this.wide = this.ok ? Math.max(.5, Math.min(1.3, (w(this.cols[0]) + w(this.cols[COLS - 1])) / 2)) : 1; }
  // shut: 0 to 1, how firmly the sound of this moment closes the lips (m, b, p). press: p presses hardest, m least
  touch(pos, time, shut = 0, press = 1) {
    if (!this.ok) return; const { h, cols, at, col, part, side, y, low, z } = this, o = h.offset, L = P.lips, dt = time === undefined || this.time === null ? 1 : Math.max(0, Math.min(1, time - this.time)); this.time = time ?? null; let any = 0;
    cols.forEach((c, i) => {
      const gap = this.gap[i] = pos[c.up * 3 + 1] - o[c.up * 3 + 1] - pos[c.low * 3 + 1] + o[c.low * 3 + 1] - c.rest, close = gap > 0 ? Math.min(L.reach, gap) * shut : 0; c.hold = gap - close < .0002 ? L.stick : c.hold * Math.exp(-dt / (L.let * c.wide));
      const more = gap < 0 ? gap : close + Math.min((gap - close) * .9, c.hold); y[i] = -more * (gap < 0 ? .5 : L.upper); low[i] = more * (gap < 0 ? .5 : 1 - L.upper); z[i] = L.press * (Math.max(0, -gap) + .0013 * shut * shut * press); any = Math.max(any, Math.abs(more), z[i]); this.gap[i] = gap - more; });
    if (any < 1e-6) return; for (let j = 0; j < at.length; j++) { const k = col[j], f = part[j * 2], w = part[j * 2 + 1], v = at[j] * 3, m = side[j] > 0 ? y : low; pos[v + 1] += w * (m[k] * (1 - f) + m[k + 1] * f); pos[v + 2] += w * (z[k] * (1 - f) + z[k + 1] * f); }
  }
}
