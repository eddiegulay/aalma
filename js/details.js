// The small things a single front picture could not give her: a whole row of teeth, loose hairs at her outline,
// and a clean edge where spots had taken the colour of the wall behind her. Her face itself is left alone.
const FULL = 65535;
function rand(seed) { let s = seed; return () => (s = (s * 48271) % 2147483647) / 2147483647; }
const spotAt = (h, i, c) => h.surface[i * 3 + c] + h.offset[i * 3 + c], tone = (h, i) => (h.color[i * 3] + h.color[i * 3 + 1] + h.color[i * 3 + 2]) / (3 * FULL);
const spread = (h, i) => { const a = h.axes, k = i * 9, l = [0, 3, 6].map(q => Math.hypot(a[k + q], a[k + q + 1], a[k + q + 2])).sort((x, y) => x - y); return l; };
// spots that carry the wall's colour, the pale threads under her jaw, and the old teeth, which had holes between them
// how far out her head reaches at each height, on each side: a spot within a few millimetres of that is part of her outline
const BIN = .004, LOW = 1.60; export function atEdge(h, i, band) { const y = spotAt(h, i, 1), x = spotAt(h, i, 0), o = h.outline[x < 0 ? 0 : 1], k = Math.round((y - LOW) / BIN); return k >= 0 && k < 60 && o[k] !== undefined && Math.abs(x) > o[k] - band; }
function clean(h) {
  const n = h.count; h.outline = [[], []]; for (let i = 0; i < n; i++) { const y = spotAt(h, i, 1), x = spotAt(h, i, 0), k = Math.round((y - LOW) / BIN); if (h.part[i] || k < 0 || k >= 60 || h.opacity[i] < 22000) continue; const o = h.outline[x < 0 ? 0 : 1]; for (const q of [k - 1, k, k + 1]) if (q >= 0) o[q] = Math.max(o[q] ?? 0, Math.abs(x)); }
  for (let i = 0; i < n; i++) {
    if (h.part[i]) continue; const x = spotAt(h, i, 0), y = spotAt(h, i, 1), z = spotAt(h, i, 2), r = h.color[i * 3] / FULL, g = h.color[i * 3 + 1] / FULL, b = h.color[i * 3 + 2] / FULL, l = (r + g + b) / 3, [thin, , long] = spread(h, i);
    if (z < -.08 && y > 1.55 && g >= r - .02) { if (y < 1.68) h.opacity[i] = 0; else { h.color[i * 3] = .30 * FULL; h.color[i * 3 + 1] = .235 * FULL; h.color[i * 3 + 2] = .18 * FULL; } }
    else if (z < -.05 && y > 1.55 && y < 1.69 || y > 1.55 && y < 1.67 && Math.abs(x) > .05 && z < .01 && g > r - .012 && l < .6) h.opacity[i] = 0;                                   // hidden behind her neck; they showed past her jaw
    else if (y < 1.612 && y > 1.565 && l > .85 && g > .9 && long > thin * 12) h.opacity[i] = 0;     // pale threads along the jaw
    else if (Math.abs(x) > .046 && y > 1.53 && y < 1.572 && z < -.008 && (long > .0038 && long > thin * 5 || 0)) h.opacity[i] = 0; else if (y > 1.525 && y < 1.574 && Math.abs(x) > .0530 && z < .03) h.opacity[i] = 0;     // stiff slivers beside her collar
    else if (Math.abs(x) > .048 && y > 1.53 && y < 1.622 && z < .004 && l > .44 && (y < 1.606 ? r - b < .20 : g > r - .05 && l > .6)) { const k = Math.min(l, x < 0 ? .515 : .575) / .60; h.color[i * 3] = .74 * k * FULL; h.color[i * 3 + 1] = .565 * k * FULL; h.color[i * 3 + 2] = .465 * k * FULL; }   // the rim of her neck
    else if (Math.abs(x) > .036 && y > 1.578 && y < 1.626 && z > .004 && z < .064 && r < g * 1.25 && l > .5) { const k = l * .92; h.color[i * 3] = 1.20 * k * FULL; h.color[i * 3 + 1] = .965 * k * FULL; h.color[i * 3 + 2] = .835 * k * FULL; }   // the rim of her jaw had a grey light from the wall
    else if (y > 1.682 && z < -.010 && l > .40 && atEdge(h, i, .009)) { const k = .31 + .10 * (l - .40); h.color[i * 3] = 1.26 * k * FULL; h.color[i * 3 + 1] = .955 * k * FULL; h.color[i * 3 + 2] = .765 * k * FULL; }   // pale and green flecks along her hair
    else if (y > 1.652 && z < -.030 && Math.abs(x) > .052 && (b > g - .012 && l > .3 || y < 1.712 && r - b < .08 && l < .55 && l > .12) || y > 1.655 && y < 1.712 && z < -.004 && Math.abs(x) > .056 && l < .46 && l > .10 && r < b * 1.42) { const k = Math.min(l, .40); h.color[i * 3] = 1.26 * k * FULL; h.color[i * 3 + 1] = .965 * k * FULL; h.color[i * 3 + 2] = .775 * k * FULL; }   // strands that took the cold colour of the wall
    else if (y > 1.630 && y < 1.690 && Math.abs(x) > .068 && l > .34 && r > b * 1.62) { h.color[i * 3] = r * .55 * FULL + 1.19 * l * .45 * FULL; h.color[i * 3 + 1] = g * .45 * FULL + .965 * l * .55 * FULL; h.color[i * 3 + 2] = b * .35 * FULL + .845 * l * .65 * FULL; }   // ears without the orange glow
    else if (Math.abs(x) < .0145 && y > 1.6212 && y < 1.6285 && z < .0905 && z > .08 && Math.max(r, g, b) - Math.min(r, g, b) < .2 && l > .62) h.opacity[i] = 0;
  }
}
const shapeOf = () => ({ root: [], surface: [], axes: [], color: [], opacity: [], part: [], low: [] });
function put(o, p, axes, color, opacity, part, low = 0) { o.surface.push(...p); o.axes.push(...axes); o.color.push(...color.map(v => Math.max(0, Math.min(1, v)) * FULL)); o.opacity.push(opacity * FULL); o.part.push(part); o.low.push(low); o.root.push(-1); }
const TEETH = [[.0084, .0098], [.0066, .0088], [.0074, .0096], [.0068, .0082], [.0066, .0076], [.0090, .0070]];   // width and height, from the middle out
const LOWER = [[.0053, .0082], [.0058, .0082], [.0067, .0092], [.0069, .0080], [.0070, .0075]];
// one row of teeth along a curve. Each tooth is a rounded tile of soft spots, darker towards the cheeks, with a fine shade between neighbours
function row(o, list, { edge, z0, bend, dir, low, bright }) {
  for (const m of [-1, 1]) {
    let s = 0; list.forEach(([w, tall], t) => {
      const at = d => { let x = 0, step = d / 24; for (let k = 0; k < 24; k++) x += step / Math.hypot(1, 2 * bend * x); return x; };
      const COLS = 5, ROWS = 6; for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
        const u = (c + .5) / COLS, v = (r + .35) / ROWS, side = Math.abs(u - .5) * 2, x = at(s + w * (.06 + .88 * u)), slope = 2 * bend * x, L = Math.hypot(1, slope);
        const round = (1 - v) ** 3 * side ** 3 * .0011 + (t === 2 ? (1 - v) ** 2 * side * .0012 : 0), belly = .0007 * (1 - side * side) * (1 - .4 * Math.abs(v - .4));
        const y = edge + dir * (tall * v + round + (t === 1 ? .0006 : 0) + x * x * (dir > 0 ? 3.2 : -1.5)), z = z0 - bend * x * x + belly, deep = Math.exp(-((x / .0180) ** 3)), lit = bright * [1, .965, .93, .95, .95, .9][t] * (1 + .02 * m * (t % 2 ? 1 : -1)) * (.26 + .74 * deep) * (1 - .19 * side ** 2.6) * (1 - .24 * v * v - .05 * v), warm = .5 * v + .25 * (t === 2);
        const tan = [m / L, 0, -slope / L], nor = [m * slope / L, 0, 1 / L], a = w / COLS * .62, b = tall / ROWS * .62;
        put(o, [m * x, y, z], [tan[0] * a, 0, tan[2] * a, 0, b, 0, nor[0] * .0004, 0, nor[2] * .0004], [lit * (.905 - .01 * warm), lit * (.875 - .045 * warm), lit * (.825 - .10 * warm)], v < .12 ? .80 : .93, 6, low);
      }
      s += w; const x = at(s), z = z0 - bend * x * x - .0001; for (let r = 0; r < 3; r++) put(o, [m * x, edge + dir * (tall * (.30 + .22 * r) + x * x * (dir > 0 ? 3.2 : -1.5)), z + .0004], [.00016, 0, 0, 0, tall * .14, 0, 0, 0, .0002], [.44, .31, .27], .26 * bright, 6, low);
      const xm = at(s - w / 2), zg = z0 - bend * xm * xm; put(o, [m * xm, edge + dir * (tall * 1.05 + .0012), zg - .0002], [w * .42, 0, 0, 0, .0016, 0, 0, 0, .0005], [.62 * bright, .33 * bright, .31 * bright], .85, 6, low);   // gum
    });
  }
  for (let r = 0; r < 3; r++) put(o, [0, edge + dir * list[0][1] * (.30 + .22 * r), z0 + .0004], [.00014, 0, 0, 0, list[0][1] * .14, 0, 0, 0, .0002], [.50, .38, .33], .15 * bright, 6, low);
}
// loose hairs at the outline of her head. Each is a short curve of thin spots that starts inside the hair and takes its colour
function hairs(o, h) {
  const r = rand(11), rim = []; for (let i = 0; i < h.base; i++) { const x = spotAt(h, i, 0), y = spotAt(h, i, 1); if (h.part[i] || y < 1.69 || Math.hypot(x, y - 1.71) < .082 || h.opacity[i] < 20000 || h.color[i * 3] < h.color[i * 3 + 2] + 2600 || tone(h, i) > .52) continue; const a = Math.atan2(x, y - 1.71), R = Math.hypot(x, y - 1.71), k = Math.round((a + 1.9) / 3.8 * 90); if (k >= 0 && k <= 90 && (!rim[k] || R > rim[k].R)) rim[k] = { R, a, i, z: spotAt(h, i, 2) }; }
  for (let n = 0; n < 250; n++) { const far = n % 7 === 0;
    const q = rim[Math.floor(r() * 91)]; if (!q) continue; const back = r() < .5 ? -1 : 1, len = far ? .014 + .020 * r() : .008 + .020 * r() * r(), rise = far ? .0035 + .0050 * r() * r() : .0006 + .0032 * r() * r(), a0 = q.a + (r() - .5) * .04, c = [0, 1, 2].map(k => h.color[q.i * 3 + k] / FULL * (.85 + .45 * r())), wide = (far ? .00020 : .00013) + .00008 * r(), S = 7;
    let prev = null; for (let s = 0; s <= S; s++) { const u = s / S, a = a0 + back * len * u / q.R, R = q.R - .0020 + rise * Math.sin(Math.PI * Math.min(1, u * .8)) + .0012 * u, p = [Math.sin(a) * R, 1.71 + Math.cos(a) * R, q.z + (r() - .5) * .001]; if (prev) { const d = p.map((v, k) => (v - prev[k]) * .42), l = Math.hypot(...d), t = d.map(v => v / l); put(o, p.map((v, k) => (v + prev[k]) / 2), [...d, -t[1] * wide, t[0] * wide, 0, 0, 0, wide], c, .62 * (1 - u * .7), 5); o.root[o.root.length - 1] = q.i; } prev = p; }
  }
}
// along her jaw many thin spots each carry their own light, which draws scratches. They take the colour of the broad skin around them
function even(h) {
  const wide = [], thin = [], out = h.even = new Map(); for (let i = 0; i < h.count; i++) { const a = Math.abs(spotAt(h, i, 0)), y = spotAt(h, i, 1), z = spotAt(h, i, 2); if (h.part[i] || a < .020 || y < 1.572 || y > 1.634 || z < -.030 || z > .092 || a > .0635 && y > 1.606 || h.opacity[i] < 5000) continue; const [, mid] = spread(h, i), l = tone(h, i), q = h.color[i * 3] / h.color[i * 3 + 1]; if (l < .30 || q > 1.42) continue; if (mid > .0009) wide.push(i); if (mid < .0016 && a > .026 && !(a < .036 && y > 1.612)) thin.push(i); }
  for (const i of thin) { const p = [0, 1, 2].map(c => spotAt(h, i, c)), s = [0, 0, 0]; let w = 0; for (const j of wide) { const dx = spotAt(h, j, 0) - p[0], dy = spotAt(h, j, 1) - p[1], dz = spotAt(h, j, 2) - p[2], d = dx * dx + dy * dy + dz * dz * .5; if (d > 4e-4) continue; const [, m, L] = spread(h, j), k = Math.exp(-d / 9e-5) * h.opacity[j] * m * L; w += k; for (const c of [0, 1, 2]) s[c] += k * h.color[j * 3 + c]; } if (w) out.set(i, s.map(v => v / w)); }
  for (const [i, c] of out) for (const q of [0, 1, 2]) h.color[i * 3 + q] = c[q];
}
export function addDetails(h) {
  h.base = h.count; clean(h); even(h); const o = shapeOf();
  row(o, LOWER, { edge: 1.6196, z0: .0850, bend: 30, dir: -1, low: 1, bright: .72 }); row(o, TEETH, { edge: 1.6212, z0: .0890, bend: 24, dir: 1, low: 0, bright: .845 }); hairs(o, h);
  const more = o.part.length, n0 = h.count, n = n0 + more, grow = (name, w, from) => { const b = new h[name].constructor(n * w); b.set(h[name]); for (let j = 0; j < more * w; j++) b[n0 * w + j] = from(j); h[name] = b; };
  grow('surface', 3, j => o.surface[j]); grow('offset', 3, () => 0); grow('axes', 9, j => o.axes[j]); grow('color', 3, j => o.color[j]); grow('opacity', 1, j => o.opacity[j]); grow('part', 1, j => o.part[j]); grow('headWeight', 1, () => FULL); grow('neckWeight', 1, () => FULL);
  // the lower row goes with the jaw
  const p = h.surface, jaw = h.shapes.jawOpen; let chin = -1, best = 9; jaw.at.forEach((v, j) => { const d = Math.abs(p[v * 3]) + Math.abs(p[v * 3 + 1] - 1.612) + Math.abs(p[v * 3 + 2] - .095); if (h.part[v] === 0 && d < best) { best = d; chin = v; } });
  for (const name of ['jawOpen', 'jawForward', 'jawLeft', 'jawRight']) { const s = h.shapes[name], j = s ? s.at.indexOf(chin) : -1; if (j < 0) continue; const m = [0, 1, 2].map(c => s.move[j * 3 + c] * .92), at = [], mv = []; o.low.forEach((v, q) => { if (v) { at.push(n0 + q); mv.push(...m); } }); const A = new s.at.constructor(s.at.length + at.length), M = new s.move.constructor(s.move.length + mv.length); A.set(s.at); A.set(at, s.at.length); M.set(s.move); M.set(mv, s.move.length); s.at = A; s.move = M; }
  // the dark seam between closed lips: as the mouth opens, the part that sits on the lower lip takes the lip's own colour
  const down = new Map(); jaw.at.forEach((v, j) => down.set(v, -jaw.move[j * 3 + 1] * jaw.scale)); const lip = [], dark = []; for (let i = 0; i < h.base; i++) { const x = Math.abs(spotAt(h, i, 0)), y = spotAt(h, i, 1); if (h.part[i] || x > .026 || y < 1.609 || y > 1.634 || spotAt(h, i, 2) < .078) continue; const d = down.get(i) || 0, l = tone(h, i); if ((d > .010 || x > .0135) && l < .46) dark.push(i); else if (l > .47) lip.push(i); }
  h.seam = dark.map(i => { const near = (Math.abs(spotAt(h, i, 0)) < .0195 ? lip.filter(j => h.color[j * 3] > h.color[j * 3 + 1] * 1.48) : lip).map(j => [Math.hypot(...[0, 1, 2].map(c => spotAt(h, i, c) - spotAt(h, j, c))), j]).sort((a, b) => a[0] - b[0]).slice(0, 9); return { i, full: h.opacity[i], x: Math.abs(spotAt(h, i, 0)), was: [0, 1, 2].map(c => h.color[i * 3 + c]), clean: [0, 1, 2].map(c => near.reduce((s, q) => s + h.color[q[1] * 3 + c], 0) / (near.length || 1) * .93) }; });
  // the skin round the corners: at rest it holds the small dark line of a closed mouth. As the mouth opens it turns into plain skin, or the line would tear
  const plain = [], corner = []; for (let i = 0; i < h.base; i++) { const x = spotAt(h, i, 0), a = Math.abs(x), y = spotAt(h, i, 1); if (h.part[i] || a < .0185 || a > .040 || y < 1.610 || y > 1.642 || spotAt(h, i, 2) < .072) continue; const l = tone(h, i), q = h.color[i * 3] / h.color[i * 3 + 1]; if (q > 1.19 && q < 1.37 && l > .49 && l < .74) plain.push(i); if (a < .0345 && y > 1.6135 && y < 1.6385) corner.push(i); }
  const had = new Map(h.seam.map(e => [e.i, e])); for (const i of corner) { const x = spotAt(h, i, 0), y = spotAt(h, i, 1), s = [0, 0, 0]; let w = 0; for (const j of plain) { const dx = spotAt(h, j, 0) - x, dy = spotAt(h, j, 1) - y; if (dx * x < 0 && dx * dx > 9e-6) continue; const k = Math.exp(-(dx * dx + dy * dy) / 2e-5) * h.opacity[j]; w += k; for (const c of [0, 1, 2]) s[c] += k * h.color[j * 3 + c]; } if (!w) continue;
    const a = Math.abs(x), t = Math.max(0, Math.min(1, (a - .0186) / .0022)), old = had.get(i), was = [0, 1, 2].map(c => h.color[i * 3 + c]), clean = s.map((v, c) => Math.min(FULL, v / w * 1.09) * t + (old ? old.clean[c] : was[c]) * (1 - t)); if (old) old.clean = clean; else h.seam.push({ i, full: h.opacity[i], x: a, was, clean }); if (a > .0215) h.seam.find(e => e.i === i).soon = 1; }
  // the sides of her lips carry a purple shade at rest. Stretched open it reads as a bruise, so there it warms to the colour of the middle
  const known = new Set(h.seam.map(e => e.i)); for (let i = 0; i < h.base; i++) { const x = Math.abs(spotAt(h, i, 0)), y = spotAt(h, i, 1), c = [0, 1, 2].map(q => h.color[i * 3 + q]); if (h.part[i] || known.has(i) || x < .007 || x > .0215 || y < 1.608 || y > 1.634 || spotAt(h, i, 2) < .078 || c[0] < c[1] * 1.36) continue; const l = Math.max(.42, Math.min(.58, tone(h, i) * 1.07 + .015)), t = Math.min(1, (x - .007) / .006), want = [1.41, .785, .805].map(v => v * l * FULL); h.seam.push({ i, full: h.opacity[i], x, was: c, clean: want.map((v, q) => Math.min(FULL, v * t + c[q] * (1 - t))) }); }
  for (const e of h.seam) { if (e.x > .0070 && e.x < .0188 && e.was[0] > e.was[1] * 1.36) { const l = Math.max(.43, Math.min(.57, (e.clean[0] + e.clean[1] + e.clean[2]) / (3 * FULL))), t = .8 * Math.min(1, (.0188 - e.x) / .002); e.clean = e.clean.map((v, q) => v * (1 - t) + [1.41, .785, .805][q] * l * FULL * t); } if (e.x > .0150) e.soon ??= 0; }
  // the soft shade her head and jaw cast on her own neck, so it joins the shade on her chest
  const S = [.2110, .6140, .7604], BALL = [[[0, 1.715, 0], [.080, .112, .092]], [[0, 1.628, .032], [.050, .046, .058]]]; for (let i = 0; i < h.base; i++) { const q = [0, 1, 2].map(c => spotAt(h, i, c)); if (h.part[i] || q[1] > 1.606 || q[2] > .052) continue; let b = 0; for (const [c, r] of BALL) { const u = q.map((v, k) => (v - c[k]) / r[k]), w = S.map((v, k) => v / r[k]), t = -(u[0] * w[0] + u[1] * w[1] + u[2] * w[2]) / (w[0] ** 2 + w[1] ** 2 + w[2] ** 2); if (t > 0) { const l = Math.hypot(...u.map((v, k) => v + w[k] * t)), k = Math.max(0, Math.min(1, (1.10 - l) / .30)); b = Math.max(b, k * k * (3 - 2 * k)); } } b *= Math.max(0, Math.min(1, (1.606 - q[1]) / .012)) * Math.max(0, Math.min(1, (.052 - q[2]) / .012)); [.74, .655, .61].forEach((v, c) => { h.color[i * 3 + c] *= 1 - (1 - v) * b; }); }
  // the tongue: paler and wet in front, dark towards the throat, with a groove down the middle
  for (let i = 0; i < h.base; i++) if (h.part[i] === 3 && h.color[i * 3] > .24 * FULL) { const x = spotAt(h, i, 0), f = Math.max(0, Math.min(1, (spotAt(h, i, 2) + 10 * x * x - .0735) / .010)), g = 1 - .22 * Math.exp(-((x / .0016) ** 2)) - 9 * Math.abs(x), v = (.30 + .70 * f * f) * g; [.74, .37, .36].forEach((c, k) => { h.color[i * 3 + k] = c * v * FULL; }); }
  h.roots = new Map(); o.root.forEach((r, q) => { if (r >= 0) h.roots.set(n0 + q, r); });   // so loose hairs move with the hair they grow from
  h.count = n; return h;
}
