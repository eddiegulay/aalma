// The face as a drawing: its net, the points that steer it, and the mouth from the side.
// Drag a point and the face follows. The point's own travel in the head decides how far a shape opens.
import { camera } from './head-gl.js';
import { SPELL } from './tongue.js';
import { EXTRA_NAMES } from './skin.js';
import { HANDS, JOINTS, PHYSICS } from './settings.js';
const NECK = PHYSICS.head.most;
const LR = ['Left', 'Right'], both = n => LR.map(s => n + s);
// what each point does when pulled up, down, away from the middle of the face, or towards it
const POINTS = {
  browIn: { up: 'browInnerUp', down: 'browDown*' }, brow: { up: 'browOuterUp*', down: 'browDown*' }, browOut: { up: 'browOuterUp*', down: 'browDown*' },
  lidUp: { down: 'eyeBlink*', up: 'eyeWide*' }, lidLow: { up: 'eyeSquint*' }, nose: { up: 'noseSneer*' }, cheek: { up: 'cheekSquint*', out: 'cheekPuff' },
  corner: { up: 'mouthSmile*', down: 'mouthFrown*', out: 'mouthStretch*', in: 'mouthPucker' }, lipUp: { up: 'mouthUpperUp*', down: 'mouthRollUpper' }, lipLow: { down: 'mouthLowerDown*', up: 'mouthRollLower' }, eye: {}, shoulder: { up: 'shoulderUp*', down: 'shoulderDown*' }, chest: { up: 'breathIn' },
  elbow: {}, wrist: {}, tip: {},
};
export const POINT_NAMES = { browIn: 'Inner brow', brow: 'Brow', browOut: 'Outer brow', lidUp: 'Upper lid', lidLow: 'Lower lid', eye: 'Gaze', nose: 'Nose wing', cheek: 'Cheek', corner: 'Mouth corner', lipUp: 'Upper lip', lipLow: 'Lower lip', chin: 'Jaw', forehead: 'Head', shoulder: 'Shoulder', chest: 'Breath', elbow: 'Elbow', wrist: 'Hand', tip: ['Thumb', 'First finger', 'Middle finger', 'Ring finger', 'Little finger'] };
export const CONTROLS = [   // [group, [[label, shapes for plus, shapes for minus]]]
  ['Brows', [['Inner up', ['browInnerUp']], ['Outer up', both('browOuterUp')], ['Down', both('browDown')]]],
  ['Eyes', [['Close', both('eyeBlink')], ['Widen', both('eyeWide')], ['Squint', both('eyeSquint')], ['Look sideways', ['eyeLookOutLeft', 'eyeLookInRight'], ['eyeLookInLeft', 'eyeLookOutRight']], ['Look up or down', both('eyeLookUp'), both('eyeLookDown')]]],
  ['Cheeks and nose', [['Cheeks up', both('cheekSquint')], ['Puff', ['cheekPuff']], ['Wrinkle nose', both('noseSneer')]]],
  ['Lips', [['Smile', both('mouthSmile')], ['Frown', both('mouthFrown')], ['Pucker', ['mouthPucker']], ['Round', ['mouthFunnel']], ['Stretch', both('mouthStretch')], ['Upper lip up', both('mouthUpperUp')], ['Lower lip down', both('mouthLowerDown')], ['Press', both('mouthPress')], ['Shift sideways', ['mouthLeft'], ['mouthRight']]]],
  ['Jaw and tongue', [['Open', ['jawOpen']], ['Forward', ['jawForward']], ['Jaw sideways', ['jawLeft'], ['jawRight']], ['Tongue tip up', ['tongueUp']], ['Tongue out', ['tongueOut']]]],
  ['Head', [['Turn', 1], ['Nod', 0], ['Tilt', 2]]],
  ['Arms and hands', [['Hands up', { hand: 'at', i: 1, most: .22 }], ['Hands apart', { hand: 'at', i: 0, most: .16 }], ['Hands forward', { hand: 'at', i: 2, most: .16 }], ['Elbows out', { hand: 'elbow', i: 0, most: 1 }], ['Turn palms', { hand: 'palm', i: null, most: 1.3 }], ['Close fingers', { hand: 'curl', i: 'all', most: .8 }], ['Spread fingers', { hand: 'spread', i: null, most: .25 }]]],
  ['Shoulders and breath', [['Shoulders', both('shoulderUp'), both('shoulderDown')], ['Breath in', ['breathIn']]]],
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
  wear(body, hands) {   // her arms and hands join the drawing: the old shoulder grid goes, her own net and joints come
    this.body = body; this.hands = hands; this.points = this.points.filter(p => p.body === undefined); const add = (name, kind, s, more) => this.points.push({ name, kind, side: s === 'L' ? 'Left' : s ? 'Right' : '', s, limb: name, body: -1, ...more });
    add('chest', 'chest', ''); for (const s of ['L', 'R']) { for (const n of ['shoulder', 'elbow', 'wrist']) add(n, n, s); for (let f = 0; f < 5; f++) add('tip' + f, 'tip', s, { f }); }
  }
  // a joint stops where a person's does
  atLimit(q) { if (!q.s || !this.body) return false; const a = this.body.side[q.s], now = this.hands.now[q.s]; if (q.kind === 'wrist') return !!a.stop; if (q.kind === 'tip') { const v = (now.curl[q.f] || 0) + (this.hands.get(q.s, 'curl', q.f) || 0); return v >= JOINTS.curl[1] || v <= JOINTS.curl[0]; } return false; }
  // move one thing on her arm, and the same on the other side when both sides move
  limb(p, key, i, v) { for (const s of this.mirror ? ['L', 'R'] : [p.s]) this.hands.set(s, key, i, v); }
  at(e) { const r = this.c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  find(e) { const [x, y] = this.at(e), far = e.pointerType === 'touch' ? 26 : 14; let best = null, d = far; for (const p of this.points) { if (p.hidden) continue; const k = Math.hypot(p.x - x, p.y - y); if (k < d) { d = k; best = p; } } return best; }
  shapesOf(p) { const s = Object.values(POINTS[p.kind] || (p.kind === 'chin' ? { a: 'jawOpen', b: 'jawLeft', c: 'jawRight' } : {})); return s.flatMap(n => n.includes('*') ? (this.mirror ? both(n.slice(0, -1)) : [n.replace('*', p.side)]) : [n]); }
  pull(p, x, y) { const P = this.face.pulls, most = .012, c = v => Math.max(-most, Math.min(most, v)); P[p.name] = [c(x), c(y)]; if (this.mirror && p.side) P[p.base + (p.side === 'Left' ? 'Right' : 'Left')] = [c(-x), c(y)]; }
  clear(p) { if (p.kind === 'wrist') { for (const i of [0, 1, 2]) this.limb(p, 'at', i, 0); this.limb(p, 'palm', null, 0); } else if (p.kind === 'elbow') for (const i of [0, 1, 2]) this.limb(p, 'elbow', i, 0); else if (p.kind === 'tip') this.limb(p, 'curl', p.f, 0); else if (p.kind === 'pull') this.pull(p, 0, 0); else if (p.kind === 'forehead') this.face.handNeck = [0, 0, 0]; else if (p.kind === 'eye') for (const n of ['Up', 'Down', 'In', 'Out']) for (const s of LR) this.face.hand[`eyeLook${n}${s}`] = 0; else for (const n of this.shapesOf(p)) this.face.hand[n] = 0; this.changed?.(); }
  grab(e) { const p = this.find(e); if (!p) return; e.preventDefault(); this.c.setPointerCapture(e.pointerId); const [x, y] = this.at(e); this.held = { p, x, y, near: {}, hand: { ...this.face.hand }, pulled: this.face.pulls[p.name] || [0, 0], neck: [...this.face.handNeck] }; if (p.s) { const h = this.hands, base = this.flat(this.body.at[this.body.side[p.s].fingers[p.f ?? 1].j[0]]); this.held.was = { at: [0, 1].map(i => h.get(p.s, 'at', i)), elbow: [0, 1].map(i => h.get(p.s, 'elbow', i)), curl: p.f === undefined ? 0 : h.get(p.s, 'curl', p.f) }; this.held.along = [p.x - base[0], p.y - base[1]]; } }
  drag(e) {
    this.over = this.find(e); this.c.style.cursor = this.held ? 'grabbing' : this.over ? 'grab' : ''; if (!this.held) return;
    const { p, x, y, hand, neck } = this.held, [X, Y] = this.at(e), m = this.metre, dx = (X - x) / m, up = (y - Y) / m, H = this.face.hand;
    const c = (v, k) => Math.max(-k, Math.min(k, v)), was = this.held.was, out = p.side === 'Left' ? 1 : -1;
    if (p.kind === 'wrist') { this.limb(p, 'at', 0, c(was.at[0] + dx * out, .30)); this.limb(p, 'at', 1, c(was.at[1] + up, .34)); return this.changed?.(); }
    if (p.kind === 'elbow') { this.limb(p, 'elbow', 0, c(was.elbow[0] + dx * out * 6, 1.2)); this.limb(p, 'elbow', 1, c(was.elbow[1] + up * 6, 1.2)); return this.changed?.(); }
    if (p.kind === 'tip') { const [a, b] = this.held.along, l = Math.hypot(a, b), k = l > 8 ? ((X - x) * a + (Y - y) * b) / l / m : up; const to = c(was.curl - k / .075, 1.1), moved = to - was.curl; this.limb(p, 'curl', p.f, to); for (const n of [p.f - 1, p.f + 1]) if (p.f && n > 0 && n < 5) this.limb(p, 'curl', n, c((this.held.near[n] ||= this.hands.get(p.s, 'curl', n) || 1e-6) + moved * (1 - JOINTS.alone[p.f]), 1.1)); return this.changed?.(); }   // pull a finger out to straighten it, push it in to curl it
    if (p.kind === 'pull') { this.pull(p, this.held.pulled[0] + dx, this.held.pulled[1] + up); return this.changed?.(); }
    if (p.kind === 'forehead') { this.face.handNeck = [Math.max(-NECK[0], Math.min(NECK[0], neck[0] - up * 8)), Math.max(-NECK[1], Math.min(NECK[1], neck[1] + dx * 8)), neck[2]]; return this.changed?.(); }
    // one pull works a pair of opposite shapes as a single line from -1 to 1
    const pull = (plus, minus, move, axis, dir = 1) => { const val = n => n ? hand[n[0]] || 0 : 0, reach = n => p.body !== undefined ? .02 : n ? Math.max(.0025, Math.abs(this.poser.reach(p.v, n[0].replace(/(Left|Right)$/, s => p.side || s))[axis])) : .008, from = val(plus) - val(minus), to = Math.max(minus ? -1 : 0, Math.min(plus ? 1 : 0, from + dir * move / reach(from + dir * move >= 0 ? plus : minus))); for (const n of plus || []) H[n] = Math.max(0, to); for (const n of minus || []) H[n] = Math.max(0, -to); };
    if (p.kind === 'eye') { pull(['eyeLookOutLeft', 'eyeLookInRight'], ['eyeLookInLeft', 'eyeLookOutRight'], dx, 0); pull(both('eyeLookUp'), both('eyeLookDown'), up, 1); }
    else if (p.kind === 'chin') { pull(null, ['jawOpen'], up, 1); pull(['jawLeft'], ['jawRight'], dx, 0); }
    else { const d = POINTS[p.kind], real = n => !n ? null : n.includes('*') ? (this.mirror ? both(n.slice(0, -1)) : [n.replace('*', p.side)]) : [n]; if (d.up || d.down) pull(real(d.up), real(d.down), up, 1); if (d.out || d.in) pull(real(d.out), real(d.in), dx * (p.side === 'Left' ? 1 : -1), 0); }
    this.changed?.();
  }
  flat(p) { const { eye, f, mid, low } = this.lens, z = eye[2] - p[2]; return [mid + f * (p[0] - eye[0]) / z, low - f * (p[1] - eye[1]) / z]; }   // a place in the room, on the drawing
  far = 1; zoom = 0;   // its own camera: 0 the face, 1 to the waist. It never moves the one that shows her
  draw(state, tongue, speaking, dt = 0) {
    const goal = this.body ? this.far : 0; this.zoom += (goal - this.zoom) * (1 - Math.exp(-dt / .3)); if (Math.abs(goal - this.zoom) < .002) this.zoom = goal; const { eye, fov, look } = camera(this.zoom);
    const { c, g } = this, r = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * r) || c.height !== Math.round(H * r)) { c.width = Math.round(W * r); c.height = Math.round(H * r); }
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    g.beginPath(); for (let x = W / 2 % 28; x < W; x += 28) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = H / 2 % 28; y < H; y += 28) { g.moveTo(0, y); g.lineTo(W, y); } g.strokeStyle = 'rgba(150,196,226,.07)'; g.lineWidth = 1; g.stroke();
    const flat = this.poser.skin(this.list), side = this.sideShape(flat); for (const q of this.points) if (q.kind === 'pull') { const r = this.poser.h.surface, a = q.i * 3, b = q.v * 3; q.moved = Math.min(1, Math.max(0, Math.hypot(flat[a] - r[b], flat[a + 1] - r[b + 1], flat[a + 2] - r[b + 2]) - .0008) / .005); }
    const p = this.poser.turnSkin(this.list, flat), f = Math.min(H, W * (1.02 + .1 * this.zoom)) / 2 / Math.tan(fov * Math.PI / 360), low = H / 2 - f * (eye[1] - look) / eye[2], sx = i => mid + f * (p[i * 3] - eye[0]) / (eye[2] - p[i * 3 + 2]), sy = i => low - f * (p[i * 3 + 1] - eye[1]) / (eye[2] - p[i * 3 + 2]), away = Math.max(0, Math.min(1, (eye[2] - 1) / 1.62)); this.metre = f / (eye[2] - .09 - .12 * away); const S = Math.max(150, Math.min(270, W * .36, H * .5)) * (1 - .3 * away), room = .24 + .09 * away, mid = W / 2 + (Math.max(W / 2, Math.min(W - (room + .01) * H, S + 14 + room * H)) - W / 2) * (1 - away);   // keep the face clear of the side drawing
    this.lens = { eye, f, mid, H, low }; const X = this.X ??= new Float32Array(this.list.length), Y = this.Y ??= new Float32Array(this.list.length); for (let i = 0; i < X.length; i++) { X[i] = sx(i); Y[i] = sy(i); }
    for (const near of [false, true]) { g.beginPath(); for (let k = 0; k < this.net.length; k += 2) { const a = this.net[k], b = this.net[k + 1]; if ((p[a * 3 + 2] > .055) === near) { g.moveTo(X[a], Y[a]); g.lineTo(X[b], Y[b]); } } g.strokeStyle = near ? DIM : FAR; g.lineWidth = .8; g.stroke(); }
    // neck, chest and shoulders: the grid moves with the same body
    if (this.body) this.drawBody(H); const grid = this.poser.turnGrid(), o = grid.out, gx = i => mid + f * (o[i * 3] - eye[0]) / (eye[2] - o[i * 3 + 2]), gy = i => low - f * (o[i * 3 + 1] - eye[1]) / (eye[2] - o[i * 3 + 2]); g.beginPath(); for (let k = 0; k < grid.lines.length; k += 2) { const a = grid.lines[k], b = grid.lines[k + 1]; if (this.body && [a, b].some(i => o[i * 3 + 1] < 1.475 || Math.abs(o[i * 3]) > .066)) continue; g.moveTo(gx(a), gy(a)); g.lineTo(gx(b), gy(b)); } g.strokeStyle = 'rgba(150,196,226,.32)'; g.lineWidth = .8; g.stroke();
    // each point grows and warms with how hard its shapes are working right now
    for (const q of this.points) {
      // from far, the points of the face are too close together to hold, so only the head and body keep theirs
      q.hidden = away > .5 ? q.body === undefined && q.kind !== 'forehead' : q.kind === 'tip' || q.kind === 'wrist' || q.kind === 'elbow'; if (q.hidden) { q.x = q.y = -99; continue; }
      if (q.limb) [q.x, q.y] = this.flat(this.body.mark(q.limb, q.s || 'L')); else if (q.body !== undefined) { q.x = gx(q.body); q.y = Math.min(H - 8, gy(q.body)); } else { q.x = X[q.i]; q.y = Y[q.i]; } const work = q.kind === 'pull' ? q.moved : q.kind === 'wrist' ? Math.min(1, Math.hypot(...this.hands.now[q.s].at.map((v, i) => v - HANDS.rest.at[i])) / .12) : q.kind === 'elbow' ? 0 : q.kind === 'tip' ? Math.min(1, Math.abs(this.hands.now[q.s].curl[q.f] - HANDS.rest.curl[q.f]) * 2) : Math.min(1, q.kind === 'forehead' ? Math.hypot(...state.neck) * 3 : q.kind === 'eye' ? Math.max(...['Up', 'Down', 'In', 'Out'].map(n => state.weights[`eyeLook${n}${q.side}`] || 0)) * 2 : Math.max(0, ...this.shapesOf(q).filter(n => !q.side || !/(Left|Right)$/.test(n) || n.endsWith(q.side)).map(n => state.weights[n] || 0))), on = this.held?.p === q || this.over === q, small = q.kind === 'pull' || q.kind === 'tip', R = (small ? 1.9 + work * 1.8 : 3.6 + work * 4) + (on ? 2.5 : 0);
      g.beginPath(); g.arc(q.x, q.y, R, 0, 7); g.fillStyle = work > .12 || on ? HOT : small ? '#9cc4de' : '#10354f'; g.globalAlpha = on ? 1 : small && work <= .12 ? .8 : .35 + .65 * Math.max(work, .35); g.fill(); g.globalAlpha = 1; g.strokeStyle = on ? '#fff' : work > .12 ? HOT : INK; g.lineWidth = 1.4; if (!small || on) g.stroke();
    }
    const q = this.held?.p || this.over; if (q) { g.font = '600 14px system-ui,sans-serif'; const t = (this.mirror || !q.side ? '' : q.side + ' ') + (n => this.mirror || !q.side ? n : n.toLowerCase())(q.kind === 'pull' ? EXTRA_NAMES[q.base] : q.kind === 'tip' ? POINT_NAMES.tip[q.f] : POINT_NAMES[q.kind]) + (this.atLimit(q) ? ', as far as it goes' : ''), w = g.measureText(t).width + 16, x = Math.min(W - w - 6, q.x + 14), y = Math.max(8, q.y - 34); g.fillStyle = HOT; g.beginPath(); g.roundRect(x, y, w, 25, 5); g.fill(); g.fillStyle = '#0c2a40'; g.fillText(t, x + 8, y + 17); }
    if (away < .5) this.drawSide(side, tongue, speaking, S, H);
  }
  // Her jacket and hands as a net, then the bones that carry them
  drawBody(H) {
    const { g, body } = this, o = body.points(), n = body.net, X = this.bx ??= new Float32Array(o.length / 3), Y = this.by ??= new Float32Array(o.length / 3), { eye, f, mid, low } = this.lens; for (let i = 0; i < X.length; i++) { const z = eye[2] - o[i * 3 + 2]; X[i] = mid + f * (o[i * 3] - eye[0]) / z; Y[i] = low - f * (o[i * 3 + 1] - eye[1]) / z; }
    for (const near of [false, true]) { g.beginPath(); for (let k = 0; k < n.length; k += 2) { const a = n[k], b = n[k + 1]; if ((o[a * 3 + 2] > .02) === near) { g.moveTo(X[a], Y[a]); g.lineTo(X[b], Y[b]); } } g.strokeStyle = near ? 'rgba(150,196,226,.24)' : 'rgba(150,196,226,.09)'; g.lineWidth = .7; g.stroke(); }
    const bone = (...l) => { g.beginPath(); l.forEach((p, i) => { const [x, y] = this.flat(p); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); }; g.strokeStyle = 'rgba(220,235,245,.75)'; g.lineJoin = 'round'; const A = body.at, id = body.id;
    g.lineWidth = 2; bone(...['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck'].map(k => A[id[k]]), ...this.poser.neckLine()); for (const s of ['L', 'R']) { const { i, fingers } = body.side[s]; g.lineWidth = 2; const B = body.bones(s); g.strokeStyle = 'rgba(150,196,226,.55)'; g.lineWidth = 1.2; bone(...B.blade); bone(...B.ridge); g.strokeStyle = 'rgba(220,235,245,.75)'; g.lineWidth = 2; bone(...B.collar); bone(B.collar[1], A[i.S], A[i.E]); g.lineWidth = 1.5; bone(...B.ulna); bone(...B.radius); bone(B.ulna[1], A[i.H], B.radius[1]); g.lineWidth = 1.2; fingers.forEach((q, f) => bone(A[i.H], ...q.j.map(j => A[j]), body.mark('tip' + f, s))); g.fillStyle = 'rgba(220,235,245,.95)'; for (const q of fingers) for (const j of q.j) { const [x, y] = this.flat(A[j]); g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill(); } }
    for (const k of ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck']) { const [x, y] = this.flat(A[id[k]]); g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill(); }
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
