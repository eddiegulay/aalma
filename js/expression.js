// The living face: takes the speech motion and the acting plan, and adds eyes that hold on the listener, blinks,
// breath, a smile that comes and goes, and small reactions while the person types.
import { ENERGY, LAYERS, MOODS, PHYSICS as P, TIMING as T } from './settings.js';
import { Posture } from './posture.js';
import { jerk, strokesAt, feeling } from './acting.js';
const EASE = {}; for (const part in T.ease) for (const end of ['', 'Left', 'Right', ...(part === 'shoulder' ? ['UpLeft', 'UpRight', 'DownLeft', 'DownRight'] : [])]) EASE[part + end] = T.ease[part];
const DEG = Math.PI / 180, ease = t => t * t * (3 - 2 * t), wave = (t, s) => Math.sin(t * .43 + s) * .5 + Math.sin(t * .71 + s * 2.3) * .3 + Math.sin(t * .19 + s * 4.1) * .4;   // slow only: nothing here may tremble
// The head has weight: it starts late, gathers speed, drifts a hair past where it is going and settles back.
class Weight {
  constructor() { this.v = 0; this.d = 0; }   // the neck can only push so hard, so a larger move takes longer
  to(goal, dt, rate, settle = .8, limit = true) { const n = Math.max(1, Math.ceil(dt / .01)), h = dt / n; for (let i = 0; i < n; i++) { const f = P.head.force * DEG, a = rate * rate * (goal - this.v) - 2 * settle * rate * this.d; this.d += (limit ? f * Math.tanh(a / f) : a) * h; this.v += this.d * h; } return this.v; }
}
class Spring {   // follows a goal the way something with weight does
  constructor(v = 0) { this.v = v; this.d = 0; }
  to(goal, dt, time) { const w = 3.2 / time, n = Math.max(1, Math.ceil(dt / .02)), h = dt / n; for (let i = 0; i < n; i++) { this.d += (w * w * (goal - this.v) - 2 * w * this.d) * h; this.v += this.d * h; } return this.v; }
}
class Muscle {   // pulls at one speed, lets go at a slower one, and can start late
  constructor() { this.a = 0; this.v = 0; this.past = []; }
  to(goal, now, dt, up, down) { const n = Math.max(1, Math.ceil(dt / .01)), h = dt / n; for (let i = 0; i < n; i++) { const w = 4.7 / (goal > this.v ? up : down); this.a += (goal - this.a) * (1 - Math.exp(-w * h)); this.v += (this.a - this.v) * (1 - Math.exp(-w * h)); } this.past.push([now, this.v]); while (this.past.length > 2 && this.past[1][0] < now - .8) this.past.shift(); return this.v; }
  ago(t) { const q = this.past; let i = q.length - 1; while (i > 0 && q[i][0] > t) i--; const a = q[i], b = q[i + 1]; return !b || t <= a[0] ? a?.[1] ?? 0 : a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); }
}
export class Face {
  constructor(names, random = Math.random) {
    Object.assign(this, { names, random, mood: 'warm', talk: 0, last: null, hand: {}, pulls: {}, handNeck: [0, 0, 0], mode: 'idle', feel: {}, glow: 0, glowUntil: 0, own: null, heard: '', layers: { ...LAYERS }, nextSmile: 7 });
    this.smile = new Muscle(); this.lean = new Spring(); this.neck = [new Spring(), new Spring(), new Spring()]; this.follow = [new Spring(), new Spring()]; this.interest = new Spring(); this.sway = new Spring(); this.head = [new Weight(), new Weight(), new Weight()]; this.calmed = {}; this.tip = new Spring(); this.sag = new Spring(); this.air = .3; this.breath = { at: -9, from: .3 }; this.nextSwallow = 14; this.stand = new Posture(random);
    this.pose = { from: [0, 0, 0], neck: [0, 0, 0], at: -9, over: 1, lean: 0 }; this.gaze = { from: [0, 0], to: [0, 0], at: -9, over: .04, rest: 2, away: false }; this.blinks = []; this.nextBlink = 1.2; this.lastBlink = -9; this.nextPose = 1.5; this.done = {};
  }
  span(a, b) { return a + this.random() * (b - a); }
  of(r) { return this.span(...r); }
  blink(now, slow = false) { if (now - this.lastBlink < T.blink.gapAtLeast) return; this.lastBlink = now; this.blinks.push({ at: now, slow, size: this.of(T.blink.depth) }); const [mid, wide] = this.talk > .3 ? T.blink.gapTalking : T.blink.gapQuiet, z = Math.sqrt(-2 * Math.log(1 - this.random())) * Math.cos(6.2832 * this.random()); this.nextBlink = now + Math.min(T.blink.gapMost, Math.max(T.blink.gapAtLeast + .3, Math.exp(mid + wide * z))); }
  // to: degrees away from the listener's eyes, right and up. null means look at them
  look(now, to) {
    const away = !!to, g = this.gaze, now2 = this.gazeAt(now), d = T.eyes.drift, spot = T.eyes.spots[this.spot = (this.spot + 1 + (this.random() < .35 ? 1 : 0)) % 3 || 0], goal = to || [spot[0] + this.span(-d, d), spot[1] + this.span(-d, d)], far = Math.hypot(goal[0] - now2[0], goal[1] - now2[1]); if (far < .25) return;
    Object.assign(g, { from: now2, to: goal, at: now, over: T.eyes.jump + T.eyes.jumpPerDegree * far, rest: now + this.of(away ? T.eyes.awayFor : T.eyes.rest), away }); const link = T.blink.withLook.find(q => far > q[0]); if (link && this.random() < link[1]) this.blink(now);
  }
  gazeAt(now) { const g = this.gaze, k = jerk((now - g.at) / g.over); return [0, 1].map(i => g.from[i] + (g.to[i] - g.from[i]) * k); }
  rest(now, neck, over, lean = 0, sway = this.span(-.004, .004), tip = this.span(-1, 1)) { this.pose = { from: this.poseAt(now), neck, at: now, over, lean, sway, tip }; }
  poseAt(now) { const p = this.pose, k = jerk((now - p.at) / p.over); return p.neck.map((v, i) => p.from[i] + (v - p.from[i]) * k); }
  // ---- reactions of its own, outside a spoken line
  act(now, strokes) { this.own = { at: now, strokes: [...(this.own ? this.own.strokes.map(s => ({ ...s, from: s.from - (now - this.own.at) })).filter(s => s.from + s.up + s.hold + s.down > 0) : []), ...strokes] }; }
  nod(now, size = 3, twice = false) { const one = (from, v) => ({ from, up: .38, hold: .05, down: .62, shapes: {}, neck: [v * DEG, 0, 0] }); this.act(now, twice ? [one(0, size), one(.9, size * .6)] : [one(0, size)]); }
  // Called as the person types: it attends, nods at the end of a thought, and lets the words show on its face
  hear(text, now = this.last ?? 0) {
    const was = this.heard; this.heard = text; if (this.talk > .1 || this.mode === 'think') return; const start = this.mode !== 'listen'; this.mode = 'listen'; this.listenUntil = now + 2.6; if (text.length <= was.length) return;
    if (start) { this.rest(now, [this.span(0, 1.5) * DEG, this.span(-3, 3) * DEG, (this.random() < .5 ? -1 : 1) * this.span(2, 3.6) * DEG], 1.2, .008); this.look(now, [this.span(-3, 3), -11]); this.gaze.rest = now + .7; }
    const added = text.slice(was.length), f = feeling(text.slice(-40)); if (/[.,!;:]/.test(added)) this.nod(now + .12, this.span(2.4, 3.8), this.random() < .35); else if (/\s/.test(added) && ++this.wordsHeard % 6 === 0) { this.random() < .6 ? this.nod(now, this.span(1.6, 2.6)) : this.look(now, [this.span(-3, 3), -11]); }
    if (/\?/.test(added)) this.act(now, [{ from: .05, up: .45, hold: .6, down: 1, shapes: { browInnerUp: .3, browOuterUpLeft: .4, browOuterUpRight: .32, eyeWideLeft: .1, eyeWideRight: .1 }, neck: [-1.2 * DEG, 0, 2 * DEG] }]);
    if (f && /\s|[.!?]/.test(added)) { this.glow = f; this.glowUntil = now + 2.2; }
  }
  wordsHeard = 0; spot = 0;
  // While the voice is being prepared it looks away to think, then comes back just before it speaks
  think(on, plan = null, now = this.last ?? 0) {
    if (on) { this.mode = 'think'; const s = this.random() < .5 ? -1 : 1; this.look(now, this.random() < .4 ? [s * this.span(3, 8), this.span(7, 11)] : this.random() < .5 ? [s * this.span(9, 14), this.span(0, 4)] : [s * this.span(4, 9), -this.span(6, 10)]); this.rest(now, [-1.5 * DEG, s * 3 * DEG, -s * 2 * DEG], 1.3); this.act(now, [{ from: .15, up: .5, hold: .7, down: .9, shapes: { mouthPressLeft: .22, mouthPressRight: .16, browOuterUpLeft: .16, eyeSquintLeft: .14, eyeSquintRight: .16 } }]); }
    else if (this.mode === 'think') { this.mode = 'idle'; if (plan?.looks[0]?.to && plan.looks[0].at < 0) this.gaze.rest = now + 2.5; else this.look(now, null); }   // when the line itself begins with a look away, the eyes stay there
  }
  // now: seconds on any steady clock. speech: the motion at this moment of the voice, or null when quiet. tongue: from tongue.js.
  // act: { plan, t } for the line being said, or just said. hand: what a person has added with the points or sliders, on top of everything.
  at(now, speech, tongue, act) {
    const dt = this.last === null ? 0 : Math.min(.1, now - this.last); this.last = now; const plan = act?.plan, t = act?.t ?? 0;
    if (speech) { this.speech = speech; if (this.mode !== 'talk') this.mode = 'talk'; } else if (this.mode === 'talk') this.mode = 'idle'; if (this.mode === 'listen' && now > this.listenUntil) { this.mode = 'idle'; this.rest(now, [0, 0, this.span(-1, 1) * DEG], 1); }
    this.talk += Math.max(-dt / .35, Math.min(dt / .2, (speech ? 1 : 0) - this.talk)); const k = ease(Math.max(0, Math.min(1, this.talk))), s = this.speech, w = {}, add = (n, v) => { w[n] = (w[n] || 0) + v; };
    // the speech model: lips and jaw as heard, brows and cheeks at part strength. Its own blinks and gaze are replaced below
    if (s) this.names.forEach((n, i) => { const v = s.weights[i] * k; if (/^eye(Blink|Look)/.test(n)) return; w[n] = v * (/Frown/.test(n) ? .32 : /^brow/.test(n) ? .7 : /^eye/.test(n) ? .8 : /Dimple/.test(n) ? .7 : 1); });
    // the speech model opens her lips more than her jaw. Part of that goes to the jaw, so her chin drops with her mouth
    if (s) { const J = P.jaw, x = ((w.mouthLowerDownLeft || 0) + (w.mouthLowerDownRight || 0)) / 2; w.jawOpen = (w.jawOpen || 0) * J.more + x * J.fromLip; w.mouthLowerDownLeft = (w.mouthLowerDownLeft || 0) * J.lipLeft; w.mouthLowerDownRight = (w.mouthLowerDownRight || 0) * J.lipLeft; }
    // the plan: fire what has come due, once each
    if (plan) {
      if (this.done.plan !== plan) this.done = { plan, look: 0, pose: 0, blink: 0, breath: 0 };
      for (; plan.looks[this.done.look]?.at <= t; this.done.look++) { if (!(this.done.look === 0 && plan.looks[0].at < 0 && this.gaze.away)) this.look(now, plan.looks[this.done.look].to); this.gaze.rest = now + (this.gaze.away ? 3 : this.span(.7, 1.8)); }
      for (; plan.poses[this.done.pose]?.at <= t; this.done.pose++) { const p = plan.poses[this.done.pose]; this.rest(now, p.neck, p.over, p.lean, p.sway, p.tip); this.nextPose = now + 3; }
      for (; plan.blinks[this.done.blink]?.at <= t; this.done.blink++) this.blink(now, plan.blinks[this.done.blink].slow);
      for (; plan.breaths[this.done.breath] <= t; this.done.breath++) this.breath = { at: now, from: this.air };
    }
    const acted = [plan && strokesAt(plan, t), this.own && strokesAt(this.own, now - this.own.at)].filter(Boolean), turn = [0, 0, 0]; for (const a of acted) { for (const n in a.w) add(n, a.w[n]); a.neck.forEach((v, i) => { turn[i] += v; }); }
    // left alone: it shifts its head now and then, glances off and comes back. When her weight moves, her head finds a new rest with it, and often a blink
    if (this.stand.moved && !speech && this.mode === 'idle') { this.nextPose = now; if (this.random() < .5) this.nextBlink = Math.min(this.nextBlink, now + this.span(.1, .5)); }
    if (this.mode === 'idle' && !speech && now > this.nextPose) { this.nextPose = now + this.of(T.head.restEveryQuiet); this.rest(now, [this.span(-.8, 1.2) * DEG, this.span(-2.6, 2.6) * DEG, this.span(-1.8, 1.8) * DEG], this.span(1.4, 2.2)); }
    if (now > this.gaze.rest && this.mode !== 'think') { if (this.gaze.away) this.look(now, null); else if (this.mode === 'idle' && !speech && this.random() < T.eyes.awayShareQuiet) this.look(now, [this.of(T.eyes.awaySizeQuiet) * (this.random() < .5 ? -1 : 1), this.span(-7, 4)]); else this.look(now, null); if (now > this.gaze.rest) this.gaze.rest = now + this.of(T.eyes.rest); }
    if (now > this.nextBlink) this.blink(now, this.random() < T.blink.slowShareQuiet);
    // the smile is never still: it swells and fades, starts a little on one side, and gives way when the lips push forward (oo, w)
    const m = MOODS[this.mood] || MOODS.calm, glow = Math.max(-1, Math.min(1, (speech && plan ? plan.feel * .6 : 0) + (now < this.glowUntil ? this.glow : 0))), round = Math.min(1, (w.mouthPucker || 0) * 1.3 + (w.mouthFunnel || 0));
    const M = P.smile, L = this.layers, lips = T.lipsByMood[this.mood] ?? 1; if (s) for (const n of ['jawOpen', 'mouthLowerDownLeft', 'mouthLowerDownRight', 'mouthUpperUpLeft', 'mouthUpperUpRight', 'mouthClose']) if (w[n]) w[n] *= 1 + (lips - 1) * k;
    if (this.mode === 'idle' && !speech && now > this.nextSmile) { this.nextSmile = now + this.of(T.smile.quietEvery); const v = this.of(T.smile.bout[this.mood] ?? [0, 0]) * .8; if (v) this.act(now, [{ from: .1, up: this.of(T.smile.up), hold: this.of(T.smile.hold) * 1.4, down: this.of(T.smile.down), shapes: { smile: v } }]); }
    const asked = w.smile || 0, base = m.smile * (1 + T.smile.swell * wave(now, 5)) * (speech ? T.smile.whileTalking : 1); delete w.smile;
    const want = Math.min(M.most, Math.max(0, Math.max(base, asked + base * .4) + .34 * Math.max(0, glow) - .5 * Math.max(0, -glow))), smile = this.smile.to(want, now, dt, M.up, M.down), hold = 1 + M.wobble * Math.sin(6.2832 * M.wobbles * now + Math.sin(now * .9)), order = L.muscle ? 1 : 0, late = this.smile.ago(now - M.otherSideLater * order) * T.smile.otherSide, cheekL = this.smile.ago(now - M.cheekLater * order), cheekR = this.smile.ago(now - (M.cheekLater + M.otherSideLater) * order) * T.smile.otherSide, lidL = this.smile.ago(now - M.lidLater * order), lidR = this.smile.ago(now - (M.lidLater + M.otherSideLater) * order) * T.smile.otherSide, room = 1 - .75 * round;
    // the lip corners have one budget: what the speech already pulls is not pulled twice
    for (const [e, v] of [['Left', smile * hold], ['Right', late * hold]]) { add('mouthSmile' + e, Math.max(0, v * M.corner * room - (w['mouthSmile' + e] || 0))); add('mouthDimple' + e, Math.max(0, v * M.dimple * room - .5 * (w['mouthDimple' + e] || 0))); add('mouthStretch' + e, Math.max(0, v * M.wide * room - (w['mouthStretch' + e] || 0))); if (L.muscle && w['mouthFrown' + e]) w['mouthFrown' + e] *= Math.max(0, 1 - P.against.frown * v); }
    add('cheekSquintLeft', cheekL * M.cheek * hold); add('cheekSquintRight', cheekR * M.cheek * hold); add('eyeSquintLeft', lidL * M.lid); add('eyeSquintRight', lidR * M.lid * 1.05);
    const goal = { ...m.shapes }; if (glow < 0) for (const [n, v] of [['browInnerUp', .5], ['browDownLeft', .15], ['browDownRight', .15], ['mouthFrownLeft', .15], ['mouthFrownRight', .15]]) goal[n] = (goal[n] || 0) - glow * v; for (const n of new Set([...Object.keys(this.feel), ...Object.keys(goal)])) { this.feel[n] = (this.feel[n] || 0) + ((goal[n] || 0) - (this.feel[n] || 0)) * (dt ? 1 - Math.exp(-dt / .8) : 1); add(n, this.feel[n]); }
    const keen = this.interest.to(this.mode === 'listen' ? 1 : 0, dt, .6); add('browInnerUp', .10 * keen); add('browOuterUpLeft', .16 * keen); add('browOuterUpRight', .12 * keen); add('eyeWideLeft', .06 * keen); add('eyeWideRight', .06 * keen); add('browOuterUpLeft', Math.max(0, .05 * wave(now, 9))); add('browInnerUp', Math.max(0, .06 * wave(now, 11)));
    // her lids are never fixed: they open and narrow a little with her thoughts, one eye a touch more than the other
    { const v = T.eyes.lidPlay * wave(now * 1.7, 13) + T.eyes.lidPlay * .5 * wave(now * .8, 17); add('eyeWideLeft', Math.max(0, v)); add('eyeWideRight', Math.max(0, v * .86)); add('eyeSquintLeft', Math.max(0, -v * .8)); add('eyeSquintRight', Math.max(0, -v)); }
    // ---- blinks: down fast, up slower. The brow, the lower lid and the head give a little too
    let shut = 0; this.blinks = this.blinks.filter(b => now - b.at < .9); for (const b of this.blinks) { const x = now - b.at, { close: d, hold: h, open: u } = b.slow ? T.blink.slow : T.blink; shut = Math.max(shut, b.size * (x < d ? jerk(x / d) : x < d + h ? 1 : x < d + h + u * 1.6 ? Math.exp(-T.blink.openCurve * .5 * (x - d - h) / u) : 0)); }
    add('browDownLeft', .06 * shut); add('browDownRight', .06 * shut); add('cheekSquintLeft', .06 * shut); add('cheekSquintRight', .06 * shut);
    // ---- the head: where it rests, the strokes on top, a little of the speech model, and slow drift
    const look = this.gazeAt(now), fx = this.follow[0].to(look[0] * T.eyes.headFollows[0] * DEG, dt, T.eyes.headFollowTime), fy = this.follow[1].to(-look[1] * T.eyes.headFollows[1] * DEG, dt, T.eyes.headFollowTime), pose = this.poseAt(now), mix = (a, i) => (s ? s[a][i] * k : 0), drift = [wave(now, 1) * .006, wave(now, 2) * .010, wave(now, 3) * .006];
    const neck = [0, 1, 2].map(i => this.head[i].to(pose[i] + turn[i] + mix('neck', i) * T.head.fromVoice + drift[i] + [fy + .004 * shut, fx, 0][i], dt, T.head.weight[i], T.head.settle, L.weight) + this.handNeck[i]);   // turn, nod and tilt each have their own weight, so they overlap
    for (let i = 0; i < 3; i++) { const m = P.head.most[i], a = Math.abs(neck[i]); if (a > m * .8) neck[i] = Math.sign(neck[i]) * m * (.8 + .2 * Math.tanh((a - m * .8) / (m * .2))); }   // she slows and stops before the side of the head runs out
    // ---- breath: a quick one in before speaking, let out slowly through the words; slow and even when quiet
    const since = now - this.breath.at; if (speech || since < 1) { this.air = since < T.breath.in ? this.breath.from + (1 - this.breath.from) * jerk(since / T.breath.in) : Math.max(0, this.air - dt * T.breath.out); this.calm = now; }
    else { const n = T.breath.quiet, [lo, hi] = T.breath.quietDepth, c = ((now - (this.calm ?? now)) % n) / n, goal = c < .15 ? lo : c < .52 ? lo + (hi - lo) * ease((c - .15) / .37) : hi - (hi - lo) * ease((c - .52) / .48); this.air += (goal - this.air) * (1 - Math.exp(-dt / .35)); }
    // ---- the body under the head: it leans and turns a little with it, later and less. Shoulders settle unevenly, rise with a laugh and sink when sad
    const stand = this.stand.at(now, !!speech && !plan?.pauses.some(([a, b]) => t >= a && t < b), ENERGY[this.mood] ?? 1), lean = this.lean.to(this.pose.lean || 0, dt, T.body.lean), sway = this.sway.to(this.pose.sway || 0, dt, T.body.sway), tip = this.tip.to(this.pose.tip || 0, dt, 1.2), sag = this.sag.to(this.mood === 'concern' || glow < -.3 ? 1 : 0, dt, .9);
    w.breathIn = this.air; add('shoulderUpLeft', Math.max(0, .10 * tip) + .10 * smile * (.5 + .5 * wave(now, 7)) + .05 * keen); add('shoulderUpRight', Math.max(0, -.10 * tip) + .10 * smile * (.5 + .5 * wave(now, 7)) + .05 * keen); add('shoulderDownLeft', .4 * sag); add('shoulderDownRight', .4 * sag);
    if (this.mode === 'idle' && !speech && now > this.nextSwallow) { this.nextSwallow = now + this.span(16, 34); this.act(now, [{ from: .05, up: .25, hold: .08, down: .4, shapes: { swallow: 1, mouthPressLeft: .16, mouthPressRight: .16 } }]); }
    if (this.bodyYaw === undefined) this.bodyYaw = [new Spring(), new Spring(), new Spring()]; const [cx, cy, cz] = this.bodyYaw.map((q, i) => q.to(neck[i] * T.body.chestFollows[i], dt, T.body.later)), chest = [mix('chest', 0) * .7 + cx - .006 * (this.air - .3), mix('chest', 1) * .7 + cy, mix('chest', 2) * .7 + cz - sway * 1.2].map((v, i) => v + stand.chest[i]);
    // ---- the eyes stay on the listener while the head moves: turn them back by as much as the head has turned
    const yaw = look[0] - (neck[1] + chest[1] - this.handNeck[1] * .35) / DEG - (sway + stand.travel[0]) * 57, up = look[1] + (neck[0] + chest[0] - this.handNeck[0] * .35) / DEG, side = (n, v) => add(n, Math.max(0, Math.min(1, v)));
    side('eyeLookOutLeft', yaw / 25.8); side('eyeLookInRight', yaw / 12.9); side('eyeLookInLeft', -yaw / 12.9); side('eyeLookOutRight', -yaw / 25.8); for (const e of ['Left', 'Right']) { side('eyeLookUp' + e, up / 12.9); side('eyeLookDown' + e, -up / 14.7); }
    for (const e of ['Left', 'Right']) { const down = w['eyeLookDown' + e] || 0; add('eyeWide' + e, .25 * (w['eyeLookUp' + e] || 0)); w['eyeWide' + e] *= 1 - shut; const lid = T.eyes.lidWithEye * down; w['eyeBlink' + e] = lid + (1 - lid) * shut; }   // the lids travel with the eyes
    if (tongue) {
      // m, b and p always bring the lips together, whatever the speech model or the mood says
      const c = tongue.shut * k; if (c > 0) { w.mouthClose = (w.mouthClose || 0) + ((w.jawOpen || 0) - (w.mouthClose || 0)) * c; for (const n of ['mouthLowerDownLeft', 'mouthLowerDownRight', 'mouthUpperUpLeft', 'mouthUpperUpRight', 'mouthFunnel']) if (w[n]) w[n] *= 1 - .9 * c; const press = .14 * c * (tongue.press ?? 1); add('mouthPressLeft', press); add('mouthPressRight', press); }
      w.tongueUp = tongue.tip[0] * k; w.tongueOut = Math.max(0, tongue.tip[1] - .55) * 2 * k; w.tongueBack = Math.max(0, tongue.body[1] - .3) * k;
    }
    // Nothing on the face but the lips, the jaw and the lids may move abruptly. Each part is eased twice, in its own time, so it starts and
    // stops softly and a movement travels: lip corner, cheek, lower lid; inner brow, outer brow
    for (const n in w) { const time = EASE[n]; if (!time) continue; const q = this.calmed[n] ??= [w[n], w[n]], g = 1 - Math.exp(-dt / time); q[0] += (w[n] - q[0]) * g; q[1] += (q[0] - q[1]) * g; w[n] = q[1]; }
    if (L.muscle) for (const e of ['Left', 'Right']) { const up = w['browOuterUp' + e] || 0, low = w['browDown' + e] || 0, both = Math.min(up, low) * P.against.brow; if (both > 0) { w['browOuterUp' + e] = up - both; w['browDown' + e] = low - both; } }
    for (const n in this.hand) if (this.hand[n]) w[n] = (w[n] || 0) + this.hand[n];
    for (const n in w) w[n] = Math.max(0, Math.min(1, w[n]));
    return { time: now, shut: tongue ? tongue.shut * k : 0, press: tongue?.press, weights: w, pulls: this.pulls, neck, chest, hips: stand.hips, hipTilt: stand.tilt, travel: [mix('travel', 0) * .6 + sway, mix('travel', 1) * .6 + .0008 * this.air, mix('travel', 2) * .6 + lean].map((v, i) => v + stand.travel[i]) };
  }
}
// The motion between two of the 25 frames a second, read at the voice's own time, on a smooth curve through four of them
export function between(frames, fps, t) {
  const n = frames.length; if (!n) return null; const x = Math.max(0, Math.min(n - 1, t * fps - .5)), i = Math.floor(x), f = x - i, at = j => frames[Math.max(0, Math.min(n - 1, j))], [A, B, C, D] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const g = k => { const a = A[k], b = B[k], c = C[k], d = D[k]; return Array.from(b, (v, q) => v + .5 * f * (c[q] - a[q] + f * (2 * a[q] - 5 * v + 4 * c[q] - d[q] + f * (3 * (v - c[q]) + d[q] - a[q])))); };
  return { weights: g('weights').map(v => Math.max(0, v)), neck: g('neck'), chest: g('chest'), travel: g('travel') };
}
