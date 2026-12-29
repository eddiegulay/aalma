// The layer on top of speech: mood, blinks and small movements while quiet, and the blend between the two.
// Only the speech model moves the jaw and lips open and shut. Mood adds shapes that still let the lips meet.
export const MOODS = {
  calm:    { mouthSmileLeft: .10, mouthSmileRight: .10 },
  warm:    { mouthSmileLeft: .34, mouthSmileRight: .32, cheekSquintLeft: .22, cheekSquintRight: .22, eyeSquintLeft: .10, eyeSquintRight: .10, browInnerUp: .10, mouthDimpleLeft: .08, mouthDimpleRight: .08 },
  happy:   { mouthSmileLeft: .62, mouthSmileRight: .58, cheekSquintLeft: .45, cheekSquintRight: .45, eyeSquintLeft: .22, eyeSquintRight: .22, browOuterUpLeft: .15, browOuterUpRight: .15, mouthDimpleLeft: .12, mouthDimpleRight: .12 },
  concern: { browInnerUp: .50, browDownLeft: .12, browDownRight: .12, mouthFrownLeft: .18, mouthFrownRight: .18, eyeSquintLeft: .10, eyeSquintRight: .10 },
};
const ease = t => t * t * (3 - 2 * t), noise = (t, s) => Math.sin(t * 0.61 + s) * 0.5 + Math.sin(t * 1.13 + s * 2.3) * 0.3 + Math.sin(t * 0.27 + s * 4.1) * 0.4;
export class Face {
  constructor(names, random = Math.random) { this.names = names; this.random = random; this.mood = 'warm'; this.feel = {}; this.talk = 0; this.nextBlink = 1.5; this.blinkAt = -9; this.look = [0, 0]; this.lookTo = [0, 0]; this.nextLook = 1; this.last = null; this.hand = {}; this.handNeck = [0, 0, 0]; }
  // now: seconds on any steady clock. speech: the motion at this moment of the voice, or null when quiet. tongue: from tongue.js
  // hand: what a person has added with the points or sliders. It sits on top of everything else.
  at(now, speech, tongue) {
    const dt = this.last === null ? 0 : Math.min(0.1, now - this.last); this.last = now;
    if (speech) this.speech = speech;
    this.talk += Math.max(-dt / 0.35, Math.min(dt / 0.2, (speech ? 1 : 0) - this.talk));
    const k = ease(Math.max(0, Math.min(1, this.talk))), s = this.speech, w = {};
    if (s) this.names.forEach((n, i) => { w[n] = s.weights[i] * k; });
    // quiet: blink every few seconds, look around a little, breathe
    if (now > this.nextBlink) { this.blinkAt = now; this.nextBlink = now + 2.2 + this.random() * 3.6; }
    const b = now - this.blinkAt, blink = b < 0.07 ? b / 0.07 : b < 0.11 ? 1 : b < 0.27 ? 1 - ease((b - 0.11) / 0.16) : 0;
    for (const n of ['eyeBlinkLeft', 'eyeBlinkRight']) w[n] = Math.min(1, (w[n] || 0) * 1.12 + blink * (1 - k));
    if (now > this.nextLook) { this.lookTo = [(this.random() - .5) * .16, (this.random() - .5) * .10]; this.nextLook = now + 0.8 + this.random() * 2.4; }
    for (const a of [0, 1]) this.look[a] += (this.lookTo[a] - this.look[a]) * Math.min(1, dt * 22);
    const [lx, ly] = this.look.map(v => v * (1 - k)); const add = (n, v) => { w[n] = (w[n] || 0) + v; };
    add(lx > 0 ? 'eyeLookOutLeft' : 'eyeLookInLeft', Math.abs(lx)); add(lx > 0 ? 'eyeLookInRight' : 'eyeLookOutRight', Math.abs(lx));
    add(ly > 0 ? 'eyeLookUpLeft' : 'eyeLookDownLeft', Math.abs(ly)); add(ly > 0 ? 'eyeLookUpRight' : 'eyeLookDownRight', Math.abs(ly));
    // The lids follow the eyes: looking down lowers them a little
    for (const s of ['Left', 'Right']) add('eyeBlink' + s, 0.32 * (w['eyeLookDown' + s] || 0) * (1 - (w['eyeBlink' + s] || 0)));
    // mood, eased in; the smile gives way a little when the lips are pushed forward (oo, w)
    const goal = MOODS[this.mood] || {}, round = Math.min(1, (w.mouthPucker || 0) + (w.mouthFunnel || 0));
    for (const n of new Set([...Object.keys(this.feel), ...Object.keys(goal)])) {
      this.feel[n] = (this.feel[n] || 0) + ((goal[n] || 0) - (this.feel[n] || 0)) * (dt ? 1 - Math.exp(-dt / 0.35) : 1);
      add(n, this.feel[n] * (/^mouth/.test(n) ? 1 - 0.75 * round : 1));
    }
    if (this.mood === 'happy' || this.mood === 'warm') for (const n of ['mouthFrownLeft', 'mouthFrownRight']) w[n] = (w[n] || 0) * 0.45;
    if (tongue) {
      // m, b and p always bring the lips together, whatever the speech model or the mood says
      const c = tongue.shut * k; if (c > 0) { w.mouthClose = (w.mouthClose || 0) + ((w.jawOpen || 0) - (w.mouthClose || 0)) * c; for (const n of ['mouthLowerDownLeft', 'mouthLowerDownRight', 'mouthUpperUpLeft', 'mouthUpperUpRight', 'mouthFunnel']) if (w[n]) w[n] *= 1 - 0.9 * c; add('mouthPressLeft', .12 * c); add('mouthPressRight', .12 * c); }
      w.tongueUp = tongue.tip[0] * k; w.tongueOut = Math.max(0, tongue.tip[1] - .55) * 2 * k; w.tongueBack = Math.max(0, tongue.body[1] - .3) * k;
    }
    for (const n in this.hand) if (this.hand[n]) w[n] = (w[n] || 0) + this.hand[n];
    for (const n in w) w[n] = Math.max(0, Math.min(1, w[n]));
    const q = 1 - k * 0.6, mix = (a, i) => (s ? s[a][i] * k : 0);
    return { weights: w,
      neck: [this.handNeck[0] + mix('neck', 0) + noise(now, 1) * .012 * q, this.handNeck[1] + mix('neck', 1) + noise(now, 2) * .022 * q, this.handNeck[2] + mix('neck', 2) + noise(now, 3) * .010 * q],
      chest: [mix('chest', 0) * .8 + Math.sin(now * 1.5) * .0025, mix('chest', 1) * .8, mix('chest', 2) * .8], travel: s ? s.travel.map(v => v * k * .6) : [0, 0, 0] };
  }
}
// The motion between two of the 25 frames a second, read at the voice's own time
export function between(frames, fps, t) {
  const x = Math.max(0, t * fps - 0.5), i = Math.min(frames.length - 1, Math.floor(x)), j = Math.min(frames.length - 1, i + 1), f = Math.min(1, x - i), A = frames[i], B = frames[j]; if (!A) return null;
  const m = (a, b) => a.map((v, n) => v + (b[n] - v) * f); return { weights: m(A.weights, B.weights), neck: m(A.neck, B.neck), chest: m(A.chest, B.chest), travel: m(A.travel, B.travel) };
}
