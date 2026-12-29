// What a person does with their face and head while saying a line. Planned once per sentence from the words,
// the stress and tune of the voice, and the mood. Times are seconds into that sentence's sound.
// Sizes and timing follow published measurements: a brow raise starts about 0.27 s before its stressed word
// and lasts 0.3 to 0.6 s; the eyes jump, rest, and hold on the listener while the head moves.
export const jerk = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (10 - 15 * x + 6 * x * x);   // how a hand or head starts and stops
export const random = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const DEG = Math.PI / 180, list = s => new Set(s.split(' '));
const WORDS = {
  glad: list('good great wonderful happy love lovely beautiful nice welcome thanks thank glad excellent amazing best enjoy fun laugh smile congratulations perfect hello hi friend nzuri vizuri furaha karibu karibuni asante asanteni penda napenda upendo hongera safi poa jambo habari hujambo rafiki cheka tabasamu bora shangwe'),
  sad: list('sorry sad bad lost died death pain hurt problem unfortunately afraid worry worried difficult hard fail failed sick alone cry angry pole samahani huzuni mbaya tatizo shida ugumu gumu kufa kifo alikufa maumivu ogopa hofu wasiwasi lia hasira mgonjwa'),
  no: list("no not never none nothing cannot can't don't won't isn't doesn't didn't hapana si sio siyo hakuna kamwe hata bila"),
  unsure: list('maybe perhaps possibly think guess wonder probably might labda huenda pengine nadhani sijui'),
  strong: list('very really so must always every all only most huge important never today now sana kweli kabisa lazima kila yote wote tu muhimu leo sasa mno'),
  you: list('you your yours yourself wewe yako wako lako zako ninyi yenu wenu'),
};
export function feeling(text) {   // -1 sad to 1 glad, from the words alone
  let n = 0; for (const w of text.toLowerCase().match(/[\p{L}']+/gu) || []) n += WORDS.glad.has(w) ? 1 : WORDS.sad.has(w) ? -1.3 : 0; return Math.max(-1, Math.min(1, n * .6));
}
// loudness and tune, 50 times a second
function hear(audio, rate) {
  const hop = rate / 50 | 0, n = audio.length / hop | 0, loud = new Float32Array(n), tune = new Float32Array(n), d = 4, len = 0.03 * rate / d | 0;
  for (let i = 0; i < n; i++) {
    let e = 0; for (let k = i * hop; k < (i + 1) * hop; k++) e += audio[k] * audio[k]; loud[i] = 10 * Math.log10(e / hop + 1e-7); if (loud[i] < -42) continue;
    const at = k => { let v = 0; for (let q = 0; q < d; q++) v += audio[i * hop + k * d + q] || 0; return v; }; let best = 0, lag = 0, zero = 1e-6; for (let k = 0; k < len; k++) zero += at(k) ** 2;
    for (let L = rate / d / 420 | 0; L <= rate / d / 85; L++) { let c = 0, z = 1e-6; for (let k = 0; k < len; k++) { const v = at(k + L); c += at(k) * v; z += v * v; } c /= Math.sqrt(zero * z); if (c > best + .02) { best = c; lag = L; } } if (best > .55) tune[i] = Math.log2(rate / d / lag);
  }
  return { loud, tune };
}
// sounds: [{ s, from, to, hit (stressed), w (word number) }]. Returns strokes (short moves), poses (where the head rests), looks and blinks.
export function plan({ audio, rate = 24000, sounds, text, mood = 'warm', last = true, seed = 1 }) {
  const R = random(seed), span = (a, b) => a + R() * (b - a), end = audio.length / rate, first = sounds[0]?.from ?? .3, stop = sounds.at(-1)?.to ?? end - .2, { loud, tune } = hear(audio, rate);
  const words = text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [], count = (sounds.at(-1)?.w ?? 0) + 1, strokes = [], poses = [], looks = [], blinks = [], ask = /\?["')”\s]*$/.test(text), shout = /!["')”\s]*$/.test(text), life = { calm: .7, concern: .8, warm: 1, happy: 1.25 }[mood] || 1;
  const stroke = (at, up, hold, down, shapes, neck, lead = 0) => strokes.push({ from: at - up - lead, up, hold, down, shapes, neck: neck?.map(v => v * DEG * life) });
  // ---- how much each stressed vowel stands out from the rest
  const mean = (a, f, t, ok) => { let s = 0, n = 0; for (let i = Math.max(0, f * 50 | 0); i <= Math.min(a.length - 1, t * 50); i++) if (ok(a[i])) { s += a[i]; n++; } return n ? s / n : null; }, base = mean(loud, first, stop, v => v > -45) ?? -25, line = mean(tune, 0, end, v => v > 0) ?? 7.6;
  const beats = sounds.filter(q => q.hit).map(q => ({ at: q.from + Math.min(.05, (q.to - q.from) / 2), w: q.w, p: ((mean(loud, q.from, q.to, v => v > -50) ?? base) - base) / 6 + ((mean(tune, q.from, q.to, v => v > 0) ?? line) - line) * 2.2 + (q.to - q.from - .1) * 3 + (WORDS.strong.has(words[Math.round(q.w * words.length / count)]) ? .7 : 0) }));
  const strong = []; for (const b of [...beats].sort((a, b) => b.p - a.p)) if (strong.every(q => Math.abs(q.at - b.at) > .62) && strong.length < (stop - first) / .85 + 1) strong.push(b); strong.sort((a, b) => a.at - b.at); const top = Math.max(...strong.map(b => b.p), .01), low = Math.min(...strong.map(b => b.p), 0);
  // ---- a nod, a brow raise, or both, on the words that stand out. Never the same twice, and not on every one
  let lastKind = '';
  strong.forEach((b, i) => {
    const s = .45 + .55 * (b.p - low) / (top - low + 1e-3), r = R(); let kind = b.p === top ? 'both' : r < .34 ? 'nod' : r < .56 ? 'both' : r < .80 ? 'brow' : 'rest'; if (kind === lastKind && kind !== 'nod') kind = 'nod'; lastKind = kind;
    if (kind === 'nod' || kind === 'both') { const side = span(-1, 1); stroke(b.at + .03, span(.16, .22), .02, span(.32, .46), {}, [s * span(2.6, 4.6), side * 1.4, -side * .9]); stroke(b.at - .2, .16, .02, .16, {}, [-s * span(.5, 1.2), 0, 0]); }   // a small lift, then the nod
    if (kind === 'brow' || kind === 'both') { const lean = span(.72, 1), one = R() < .5, v = s * span(.42, .68), up = span(.18, .26); stroke(b.at, up, span(.06, .16), span(.28, .44), { browInnerUp: v * .75, browOuterUpLeft: v * (one ? 1 : lean), browOuterUpRight: v * (one ? lean : 1), eyeWideLeft: v * .28, eyeWideRight: v * .28 }, null, .04); }
    if (s > .85 && R() < .5) blinks.push({ at: b.at + span(.2, .34), slow: R() < .35 });
    if (kind === 'rest' && R() < .6) stroke(b.at + .1, .2, .15, .35, { cheekSquintLeft: .25, cheekSquintRight: .22, eyeSquintLeft: .22, eyeSquintRight: .22 }, null);
  });
  // ---- what the words mean
  const when = i => sounds.find(q => q.w >= Math.round(i * count / Math.max(1, words.length)))?.from ?? first; let mark = 0;
  words.forEach((w, i) => {
    const at = when(i); if (WORDS.glad.has(w)) { stroke(at + .25, .34, .3, .9, { mouthSmileLeft: .3, mouthSmileRight: .26, cheekSquintLeft: .32, cheekSquintRight: .28, eyeSquintLeft: .16, eyeSquintRight: .15, mouthDimpleLeft: .1 }, [-1.2, 0, 1.2]); }
    if (WORDS.sad.has(w)) stroke(at + .2, .3, .5, .9, { browInnerUp: .5, browDownLeft: .2, browDownRight: .2, mouthFrownLeft: .16, mouthFrownRight: .16 }, [2.2, 0, 2]);
    if (WORDS.no.has(w) && at > mark) { mark = at + 1.4; for (const [k, v] of [[0, 3.4], [.21, -3.6], [.42, 2]]) stroke(at + .1 + k, .17, 0, .19, {}, [0, v, 0]); stroke(at + .15, .2, .2, .4, { browDownLeft: .28, browDownRight: .24 }, null); }
    if (WORDS.unsure.has(w)) { stroke(at + .2, .28, .35, .5, { browOuterUpLeft: .4, browDownRight: .22, mouthPressLeft: .1, eyeSquintLeft: .15, eyeSquintRight: .2 }, [0, 0, 3]); looks.push({ at: at - .05, to: [span(8, 12) * (R() < .5 ? -1 : 1), span(4, 8)] }, { at: at + span(.55, .8), to: null }); }
    if (WORDS.you.has(w) && R() < .6) { looks.push({ at: at - .1, to: null }); stroke(at + .1, .2, .1, .4, {}, [-1.6, 0, 0]); }
  });
  // ---- breath in through parted lips before the first sound, then the lips settle after the last one
  strokes.push({ from: Math.max(0, first - .34), up: .2, hold: 0, down: .16, shapes: { jawOpen: .035, mouthLowerDownLeft: .08, mouthLowerDownRight: .08, mouthUpperUpLeft: .06, mouthUpperUpRight: .06, noseSneerLeft: .05, noseSneerRight: .05 }, breath: 1 });
  strokes.push({ from: stop + .06, up: .2, hold: .12, down: .5, shapes: { mouthPressLeft: .22, mouthPressRight: .2, mouthDimpleLeft: .12, mouthRollLower: .08 } });
  // ---- where the head rests: a new place at the start, and at pauses inside the line
  const rest = t => { const y = span(-1, 1); poses.push({ at: t, over: span(.5, .85), neck: [span(-1.6, 1.4), y * 4.6, -y * 1.6 + span(-2.4, 2.4)].map(v => v * DEG * life), lean: span(-.002, .006) }); };
  rest(first - .2); for (let i = 1; i < sounds.length; i++) if (sounds[i].from - sounds[i - 1].to > .13 && sounds[i].from - (poses.at(-1)?.at ?? 0) > .8) { rest(sounds[i].from - .1); blinks.push({ at: sounds[i - 1].to + span(0, .08) }); }
  while (stop - poses.at(-1).at > 3.2) rest(poses.at(-1).at + span(1.7, 2.6));
  if (ask) { poses.push({ at: stop - .55, over: .6, neck: [-1.2 * DEG, 0, (R() < .5 ? -5 : 5) * DEG], lean: .011 }); stroke(stop - .1, .4, .9, .7, { browInnerUp: .42, browOuterUpLeft: .5, browOuterUpRight: .42, eyeWideLeft: .16, eyeWideRight: .16 }, null); }
  else poses.push({ at: stop - .35, over: .7, neck: [(shout ? -1.5 : 1.2) * DEG, span(-1.5, 1.5) * DEG, span(-2, 2) * DEG], lean: shout ? .008 : 0 });
  // ---- the eyes: often away while a thought starts, back on the listener for the words that matter and at the end
  if (stop - first > 1.6 && R() < .6) { looks.push({ at: Math.max(0, first - .22), to: [span(6, 13) * (R() < .5 ? -1 : 1), span(-6, 5)] }, { at: Math.max(first + .35, (strong[0]?.at ?? first + .6) - .12), to: null }); }
  for (let t = first + span(2, 3); t < stop - 1.3; t += span(2, 3.6)) looks.push({ at: t, to: [span(4, 9) * (R() < .5 ? -1 : 1), span(-6, 3)] }, { at: t + span(.35, .75), to: null });
  looks.push({ at: stop - span(.5, .8), to: null }); blinks.push({ at: stop + span(.02, .14), slow: R() < .4 });
  if (last && !ask) { const g = { calm: .12, concern: 0, warm: .3, happy: .42 }[mood] ?? .2; if (g) stroke(stop + .75, .45, .7, 1.5, { mouthSmileLeft: g, mouthSmileRight: g * .86, cheekSquintLeft: g * .8, cheekSquintRight: g * .7, browOuterUpLeft: g * .4, browOuterUpRight: g * .34 }, [2, 0, 0]); }
  return { strokes, looks: looks.sort((a, b) => a.at - b.at), poses: poses.sort((a, b) => a.at - b.at), blinks: blinks.sort((a, b) => a.at - b.at), feel: feeling(text), beats: strong.map(b => b.at), first, stop, end };
}
// The sum of every stroke at time t
export function strokesAt(p, t) {
  const w = {}, neck = [0, 0, 0]; let breath = 0;
  for (const s of p.strokes) { const x = t - s.from; if (x <= 0 || x >= s.up + s.hold + s.down) continue; const k = x < s.up ? jerk(x / s.up) : x < s.up + s.hold ? 1 : 1 - jerk((x - s.up - s.hold) / s.down); for (const n in s.shapes) w[n] = (w[n] || 0) + s.shapes[n] * k; if (s.neck) for (let i = 0; i < 3; i++) neck[i] += s.neck[i] * k; if (s.breath) breath += k; }
  return { w, neck, breath };
}
// The speech model hears the voice well, but its head, brows and eyes tremble many times a second. People do not.
// Its lips are kept nearly as they are. Everything slower is steadied, looking both ways in time so nothing arrives late.
export function steady(frames, names) {
  const blur = (get, set, r) => { const v = frames.map(get), n = Math.ceil(r * 3), g = Array.from({ length: 2 * n + 1 }, (_, i) => Math.exp(-(((i - n) / r) ** 2) / 2)); frames.forEach((f, i) => { let s = 0, k = 0; for (let j = -n; j <= n; j++) { const x = v[Math.max(0, Math.min(v.length - 1, i + j))]; s += x * g[j + n]; k += g[j + n]; } set(f, s / k); }); };
  names.forEach((name, i) => { const slow = /^(brow|cheek|nose)/.test(name) ? 2.4 : /^eye/.test(name) ? 2 : /Smile|Frown|Dimple|Stretch|Left$|Right$/.test(name) && !/LowerDown|UpperUp/.test(name) ? 1.2 : .62; blur(f => f.weights[i], (f, v) => { f.weights[i] = v; }, slow); });
  for (const a of ['neck', 'chest', 'travel']) for (const c of [0, 1, 2]) blur(f => f[a][c], (f, v) => { f[a][c] = v; }, a === 'neck' ? 3.2 : 5);
  return frames;
}
