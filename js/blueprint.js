// The face as a drawing: its net, the points that steer it, and the mouth from the side.
// Drag a point and the face follows. The point's own travel in the head decides how far a shape opens.
import { EYE, FOV } from './head-gl.js';
import { SPELL } from './tongue.js';
import { EXTRA_NAMES } from './skin.js';
import { PHYSICS } from './physics.js';
const NECK = PHYSICS.head.most;
const LR = ['Left', 'Right'], both = n => LR.map(s => n + s);
// what each point does when pulled up, down, away from the middle of the face, or towards it
const POINTS = {
  browIn: { up: 'browInnerUp', down: 'browDown*' }, brow: { up: 'browOuterUp*', down: 'browDown*' }, browOut: { up: 'browOuterUp*', down: 'browDown*' },
  lidUp: { down: 'eyeBlink*', up: 'eyeWide*' }, lidLow: { up: 'eyeSquint*' }, nose: { up: 'noseSneer*' }, cheek: { up: 'cheekSquint*', out: 'cheekPuff' },
  corner: { up: 'mouthSmile*', down: 'mouthFrown*', out: 'mouthStretch*', in: 'mouthPucker' }, lipUp: { up: 'mouthUpperUp*', down: 'mouthRollUpper' }, lipLow: { down: 'mouthLowerDown*', up: 'mouthRollLower' }, eye: {}, shoulder: { up: 'shoulderUp*', down: 'shoulderDown*' }, chest: { up: 'breathIn' },
};
export const POINT_NAMES = { browIn: 'Inner brow', brow: 'Brow', browOut: 'Outer brow', lidUp: 'Upper lid', lidLow: 'Lower lid', eye: 'Gaze', nose: 'Nose wing', cheek: 'Cheek', corner: 'Mouth corner', lipUp: 'Upper lip', lipLow: 'Lower lip', chin: 'Jaw', forehead: 'Head', shoulder: 'Shoulder', chest: 'Breath' };
export const CONTROLS = [   // [group, [[label, shapes for plus, shapes for minus]]]
  ['Brows', [['Inner up', ['browInnerUp']], ['Outer up', both('browOuterUp')], ['Down', both('browDown')]]],
  ['Eyes', [['Close', both('eyeBlink')], ['Widen', both('eyeWide')], ['Squint', both('eyeSquint')], ['Look sideways', ['eyeLookOutLeft', 'eyeLookInRight'], ['eyeLookInLeft', 'eyeLookOutRight']], ['Look up or down', both('eyeLookUp'), both('eyeLookDown')]]],
  ['Cheeks and nose', [['Cheeks up', both('cheekSquint')], ['Puff', ['cheekPuff']], ['Wrinkle nose', both('noseSneer')]]],
  ['Lips', [['Smile', both('mouthSmile')], ['Frown', both('mouthFrown')], ['Pucker', ['mouthPucker']], ['Round', ['mouthFunnel']], ['Stretch', both('mouthStretch')], ['Upper lip up', both('mouthUpperUp')], ['Lower lip down', both('mouthLowerDown')], ['Press', both('mouthPress')], ['Shift sideways', ['mouthLeft'], ['mouthRight']]]],
  ['Jaw and tongue', [['Open', ['jawOpen']], ['Forward', ['jawForward']], ['Jaw sideways', ['jawLeft'], ['jawRight']], ['Tongue tip up', ['tongueUp']], ['Tongue out', ['tongueOut']]]],
  ['Head', [['Turn', 1], ['Nod', 0], ['Tilt', 2]]],
  ['Body', [['Shoulders', both('shoulderUp'), both('shoulderDown')], ['Breath in', ['breathIn']]]],
];
const INK = '#dcebf5', DIM = 'rgba(150,196,226,.34)', FAR = 'rgba(150,196,226,.12)', HOT = '#ffb545';
export class Blueprint {
  constructor(canvas, poser, face) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.poser = poser; this.face = face; this.mirror = true; const h = poser.h;
    const used = [...new Set([...h.net, ...h.profileTop, ...h.profileLow, ...Object.values(h.marks), ...Object.values(h.pulls).map(q => q.v)])], where = new Map(used.map((v, i) => [v, i]));
    this.list = Uint16Array.from(used); this.net = Uint16Array.from(h.net, v => where.get(v)); this.top = [...h.profileTop].map(v => where.get(v)); this.low = [...h.profileLow].map(v => where.get(v));
    this.chin = { at: Math.max(0, [...h.profileLow].indexOf(h.marks.chin)), rest: h.surface[h.marks.chin * 3 + 1], back: h.surface[h.marks.chin * 3 + 2] }; this.points = []; for (const name in h.marks) { const m = name.match(/^(.*?)(Left|Right)?$/); if (POINT_NAMES[m[1]]) this.points.push({ name, kind: m[1], side: m[2] || '', v: h.marks[name], i: where.get(h.marks[name]) }); }
    // the extra points: small, and each pulls the skin around it with a soft edge
    for (const name in h.pulls) { const m = name.match(/^(.*?)(Left|Right)?$/), v = h.pulls[name].v; this.points.push({ name, kind: 'pull', base: m[1], side: m[2] || '', v, i: where.get(v) }); }
    const grid = poser.bodyGrid(); for (const name in grid.marks) { const m = name.match(/^(.*?)(Left|Right)?$/); this.points.push({ name, kind: m[1], side: m[2] || '', body: grid.marks[name] }); }
    canvas.addEventListener('pointerdown', e => this.grab(e)); canvas.addEventListener('pointermove', e => this.drag(e)); for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, () => { this.held = null; });
    canvas.addEventListener('pointerleave', () => { this.over = null; }); canvas.addEventListener('dblclick', e => { const p = this.find(e); if (p) this.clear(p); });
  }
  at(e) { const r = this.c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  find(e) { const [x, y] = this.at(e), far = e.pointerType === 'touch' ? 26 : 14; let best = null, d = far; for (const p of this.points) { const k = Math.hypot(p.x - x, p.y - y); if (k < d) { d = k; best = p; } } return best; }
  shapesOf(p) { const s = Object.values(POINTS[p.kind] || (p.kind === 'chin' ? { a: 'jawOpen', b: 'jawLeft', c: 'jawRight' } : {})); return s.flatMap(n => n.includes('*') ? (this.mirror ? both(n.slice(0, -1)) : [n.replace('*', p.side)]) : [n]); }
  pull(p, x, y) { const P = this.face.pulls, most = .012, c = v => Math.max(-most, Math.min(most, v)); P[p.name] = [c(x), c(y)]; if (this.mirror && p.side) P[p.base + (p.side === 'Left' ? 'Right' : 'Left')] = [c(-x), c(y)]; }
  clear(p) { if (p.kind === 'pull') this.pull(p, 0, 0); else if (p.kind === 'forehead') this.face.handNeck = [0, 0, 0]; else if (p.kind === 'eye') for (const n of ['Up', 'Down', 'In', 'Out']) for (const s of LR) this.face.hand[`eyeLook${n}${s}`] = 0; else for (const n of this.shapesOf(p)) this.face.hand[n] = 0; this.changed?.(); }
  grab(e) { const p = this.find(e); if (!p) return; e.preventDefault(); this.c.setPointerCapture(e.pointerId); const [x, y] = this.at(e); this.held = { p, x, y, hand: { ...this.face.hand }, pulled: this.face.pulls[p.name] || [0, 0], neck: [...this.face.handNeck] }; }
  drag(e) {
    this.over = this.find(e); this.c.style.cursor = this.held ? 'grabbing' : this.over ? 'grab' : ''; if (!this.held) return;
    const { p, x, y, hand, neck } = this.held, [X, Y] = this.at(e), m = this.metre, dx = (X - x) / m, up = (y - Y) / m, H = this.face.hand;
    if (p.kind === 'pull') { this.pull(p, this.held.pulled[0] + dx, this.held.pulled[1] + up); return this.changed?.(); }
    if (p.kind === 'forehead') { this.face.handNeck = [Math.max(-NECK[0], Math.min(NECK[0], neck[0] - up * 8)), Math.max(-NECK[1], Math.min(NECK[1], neck[1] + dx * 8)), neck[2]]; return this.changed?.(); }
    // one pull works a pair of opposite shapes as a single line from -1 to 1
    const pull = (plus, minus, move, axis, dir = 1) => { const val = n => n ? hand[n[0]] || 0 : 0, reach = n => p.body !== undefined ? .02 : n ? Math.max(.0025, Math.abs(this.poser.reach(p.v, n[0].replace(/(Left|Right)$/, s => p.side || s))[axis])) : .008, from = val(plus) - val(minus), to = Math.max(minus ? -1 : 0, Math.min(plus ? 1 : 0, from + dir * move / reach(from + dir * move >= 0 ? plus : minus))); for (const n of plus || []) H[n] = Math.max(0, to); for (const n of minus || []) H[n] = Math.max(0, -to); };
    if (p.kind === 'eye') { pull(['eyeLookOutLeft', 'eyeLookInRight'], ['eyeLookInLeft', 'eyeLookOutRight'], dx, 0); pull(both('eyeLookUp'), both('eyeLookDown'), up, 1); }
    else if (p.kind === 'chin') { pull(null, ['jawOpen'], up, 1); pull(['jawLeft'], ['jawRight'], dx, 0); }
    else { const d = POINTS[p.kind], real = n => !n ? null : n.includes('*') ? (this.mirror ? both(n.slice(0, -1)) : [n.replace('*', p.side)]) : [n]; if (d.up || d.down) pull(real(d.up), real(d.down), up, 1); if (d.out || d.in) pull(real(d.out), real(d.in), dx * (p.side === 'Left' ? 1 : -1), 0); }
    this.changed?.();
  }
  draw(state, tongue, speaking) {
    const { c, g } = this, r = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * r) || c.height !== Math.round(H * r)) { c.width = Math.round(W * r); c.height = Math.round(H * r); }
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    g.beginPath(); for (let x = W / 2 % 28; x < W; x += 28) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = H / 2 % 28; y < H; y += 28) { g.moveTo(0, y); g.lineTo(W, y); } g.strokeStyle = 'rgba(150,196,226,.07)'; g.lineWidth = 1; g.stroke();
    const flat = this.poser.skin(this.list), side = this.sideShape(flat); for (const q of this.points) if (q.kind === 'pull') { const r = this.poser.h.surface, a = q.i * 3, b = q.v * 3; q.moved = Math.min(1, Math.max(0, Math.hypot(flat[a] - r[b], flat[a + 1] - r[b + 1], flat[a + 2] - r[b + 2]) - .0008) / .005); }
    const p = this.poser.turnSkin(this.list, flat), f = H / 2 / Math.tan(FOV * Math.PI / 360), sx = i => mid + f * (p[i * 3] - EYE[0]) / (EYE[2] - p[i * 3 + 2]), sy = i => H / 2 - f * (p[i * 3 + 1] - EYE[1]) / (EYE[2] - p[i * 3 + 2]); this.metre = f / .91; const S = Math.max(150, Math.min(270, W * .36, H * .5)), mid = Math.max(W / 2, Math.min(W - .25 * H, S + 14 + .24 * H));   // keep the face clear of the side drawing
    const X = this.X ??= new Float32Array(this.list.length), Y = this.Y ??= new Float32Array(this.list.length); for (let i = 0; i < X.length; i++) { X[i] = sx(i); Y[i] = sy(i); }
    for (const near of [false, true]) { g.beginPath(); for (let k = 0; k < this.net.length; k += 2) { const a = this.net[k], b = this.net[k + 1]; if ((p[a * 3 + 2] > .055) === near) { g.moveTo(X[a], Y[a]); g.lineTo(X[b], Y[b]); } } g.strokeStyle = near ? DIM : FAR; g.lineWidth = .8; g.stroke(); }
    // neck, chest and shoulders: the grid moves with the same body
    const grid = this.poser.turnGrid(), o = grid.out, gx = i => mid + f * (o[i * 3] - EYE[0]) / (EYE[2] - o[i * 3 + 2]), gy = i => H / 2 - f * (o[i * 3 + 1] - EYE[1]) / (EYE[2] - o[i * 3 + 2]); g.beginPath(); for (let k = 0; k < grid.lines.length; k += 2) { const a = grid.lines[k], b = grid.lines[k + 1]; g.moveTo(gx(a), gy(a)); g.lineTo(gx(b), gy(b)); } g.strokeStyle = 'rgba(150,196,226,.32)'; g.lineWidth = .8; g.stroke();
    // each point grows and warms with how hard its shapes are working right now
    for (const q of this.points) {
      if (q.body !== undefined) { q.x = gx(q.body); q.y = Math.min(H - 8, gy(q.body)); } else { q.x = X[q.i]; q.y = Y[q.i]; } const work = q.kind === 'pull' ? q.moved : Math.min(1, q.kind === 'forehead' ? Math.hypot(...state.neck) * 3 : q.kind === 'eye' ? Math.max(...['Up', 'Down', 'In', 'Out'].map(n => state.weights[`eyeLook${n}${q.side}`] || 0)) * 2 : Math.max(0, ...this.shapesOf(q).filter(n => !q.side || !/(Left|Right)$/.test(n) || n.endsWith(q.side)).map(n => state.weights[n] || 0))), on = this.held?.p === q || this.over === q, small = q.kind === 'pull', R = (small ? 1.9 + work * 1.8 : 3.6 + work * 4) + (on ? 2.5 : 0);
      g.beginPath(); g.arc(q.x, q.y, R, 0, 7); g.fillStyle = work > .12 || on ? HOT : small ? '#9cc4de' : '#10354f'; g.globalAlpha = on ? 1 : small && work <= .12 ? .8 : .35 + .65 * Math.max(work, .35); g.fill(); g.globalAlpha = 1; g.strokeStyle = on ? '#fff' : work > .12 ? HOT : INK; g.lineWidth = 1.4; if (!small || on) g.stroke();
    }
    const q = this.held?.p || this.over; if (q) { g.font = '600 14px system-ui,sans-serif'; const t = (this.mirror || !q.side ? '' : q.side + ' ') + (n => this.mirror || !q.side ? n : n.toLowerCase())(q.kind === 'pull' ? EXTRA_NAMES[q.base] : POINT_NAMES[q.kind]), w = g.measureText(t).width + 16, x = Math.min(W - w - 6, q.x + 14), y = Math.max(8, q.y - 34); g.fillStyle = HOT; g.beginPath(); g.roundRect(x, y, w, 25, 5); g.fill(); g.fillStyle = '#0c2a40'; g.fillText(t, x + 8, y + 17); }
    this.drawSide(side, tongue, speaking, S, H);
  }
  // The profile comes from the same moving face. y and z of the points down the middle, before the head turns.
  sideShape(flat) { const get = l => l.map(i => [flat[i * 3 + 2], flat[i * 3 + 1]]); return { top: get(this.top), low: get(this.low) }; }
  drawSide({ top, low }, tongue, speaking, S, H) {
    const { g } = this, x0 = 14, y0 = H - S - 14, scale = S / .125, PX = z => x0 + S * .86 - (.121 - z) * scale, PY = y => y0 + S * .5 - (y - 1.625) * scale;
    const line = (pts, close) => { g.beginPath(); pts.forEach(([z, y], i) => i ? g.lineTo(PX(z), PY(y)) : g.moveTo(PX(z), PY(y))); if (close) g.closePath(); }, curve = pts => { g.beginPath(); g.moveTo(PX(pts[0][0]), PY(pts[0][1])); for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(PX(pts[i][0]), PY(pts[i][1]), PX((pts[i][0] + pts[i + 1][0]) / 2), PY((pts[i][1] + pts[i + 1][1]) / 2)); const e = pts.at(-1); g.lineTo(PX(e[0]), PY(e[1])); };
    g.save(); g.beginPath(); g.roundRect(x0, y0, S, S, 8); g.fillStyle = '#0b2b43'; g.fill(); g.clip();
    g.lineWidth = 1.8; g.strokeStyle = INK; line(top); g.stroke(); line(low); g.stroke();
    // fixed upper parts: palate, throat, upper teeth
    const pal = [[.0885, 1.6315], [.083, 1.6365], [.074, 1.6425], [.062, 1.6455], [.050, 1.6445], [.040, 1.6400], [.034, 1.632], [.031, 1.622]]; g.strokeStyle = DIM; g.lineWidth = 1.5; curve(pal); g.stroke(); curve([[.022, 1.655], [.021, 1.63], [.020, 1.60], [.022, 1.57]]); g.stroke();
    g.fillStyle = '#dcebf5'; line([[.0885, 1.6315], [.0905, 1.6315], [.0895, 1.6235], [.0880, 1.6235]], true); g.fill();
    const d = Math.max(-.002, this.chin.rest - low[this.chin.at][1]), k = (this.chin.back - low[this.chin.at][0]) * .75;   // how far the jaw of this face has dropped
    line([[.0865 - k, 1.6135 - d], [.0885 - k, 1.6135 - d], [.0878 - k, 1.6215 - d], [.0866 - k, 1.6215 - d]], true); g.fill();
    // the tongue: rides on the jaw, shaped by the sound being said
    const [fr, ht] = tongue.body, [tu, tf] = tongue.tip, floor = 1.6085 - d, hx = .043 + .026 * fr, roof = z => { for (let i = 1; i < pal.length; i++) if (z >= pal[i][0]) { const [a, b] = [pal[i - 1], pal[i]]; return b[1] + (a[1] - b[1]) * (z - b[0]) / (a[0] - b[0]); } return 1.632; }, hy = Math.min(roof(hx) - .0008, floor + .012 + (roof(hx) - .003 - floor - .012) * ht), tx = .070 + .024 * tf - .003 * tu - k * (1 - tu) * .8, ty = Math.min(roof(Math.min(.087, tx)) - .0005, floor + .007 + (roof(Math.min(.087, tx)) - floor - .008) * tu * (tf > .9 ? .62 : 1));
    const T = [[.036, 1.588 - d * .5], [.033, 1.603 - d * .4], [hx - .013, hy - .0055], [hx, hy], [hx + .010, (hy * .6 + ty * .4) - .0005], [tx - .004, ty + .0002], [tx, ty - .0012], [tx - .002, ty - .0042], [.069, floor], [.058, floor - .006], [.036, 1.588 - d * .5]];
    curve(T); g.fillStyle = 'rgba(232,108,108,.55)'; g.fill(); g.strokeStyle = '#ff9d94'; g.lineWidth = 1.8; g.setLineDash([5, 3]); g.stroke(); g.setLineDash([]);
    g.restore(); g.strokeStyle = 'rgba(150,196,226,.4)'; g.lineWidth = 1; g.beginPath(); g.roundRect(x0, y0, S, S, 8); g.stroke();
    g.fillStyle = INK; g.font = '500 13px system-ui,sans-serif'; g.fillText('From the side', x0 + 10, y0 + 19); g.fillStyle = '#0b2b43'; g.fillRect(x0 + 6, y0 + S - 26, g.measureText('Tongue: estimated').width + 10, 20); g.fillStyle = '#ffb3ab'; g.fillText('Tongue: estimated', x0 + 10, y0 + S - 11);
    if (speaking && tongue.sound) { const t = SPELL[tongue.sound] || tongue.sound; g.fillStyle = HOT; g.font = '600 30px system-ui,sans-serif'; g.fillText(t, x0 + 10, y0 + 52); }
  }
}
