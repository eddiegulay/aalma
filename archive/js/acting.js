// What a person does with their face and head while saying a line. Planned once per sentence from the words,
// the stress and tune of the voice, and the mood. Times are seconds into that sentence's sound.
// Sizes and timing follow published measurements: a brow raise starts about 0.27 s before its stressed word
// and lasts 0.3 to 0.6 s; the eyes jump, rest, and hold on the listener while the head moves.
import { ENERGY, TIMING as T } from './settings.js';
export const jerk = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * x * (10 - 15 * x + 6 * x * x);   // how a hand or head starts and stops
export const random = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const DEG = Math.PI / 180, list = s => new Set(s.split(' '));
const WORDS = {
  glad: list('good great wonderful happy love lovely beautiful nice welcome thanks thank glad excellent amazing best enjoy fun laugh smile congratulations perfect hello hi friend nzuri vizuri furaha karibu karibuni asante asanteni penda napenda upendo hongera safi poa jambo habari hujambo rafiki cheka tabasamu bora shangwe'),
  sad: list('sorry sad bad lost died death pain hurt problem unfortunately afraid worry worried difficult hard fail failed sick alone cry angry pole samahani huzuni mbaya tatizo shida ugumu gumu kufa kifo alikufa maumivu ogopa hofu wasiwasi lia hasira mgonjwa'),
  no: list("no not never none nothing cannot can't don't won't isn't doesn't didn't hapana si sio siyo hakuna kamwe hata bila"),
  unsure: list('maybe perhaps possibly think guess wonder probably might labda huenda pengine nadhani sijui'),
  strong: list('very really so must always every all only most huge important never today now sana kweli kabisa lazima kila yote wote tu muhimu leo sasa mno'),
  me: list('i i\'m i\'ll i\'ve me my mine myself mimi yangu wangu langu zangu changu'),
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
  const R = random(seed), span = (a, b) => a + R() * (b - a), of = r => span(...r), end = audio.length / rate, first = sounds[0]?.from ?? .3, stop = sounds.at(-1)?.to ?? end - .2, { loud, tune } = hear(audio, rate);
  const words = text.toLowerCase().match(/[\p{L}\p{N}']+/gu) || [], count = (sounds.at(-1)?.w ?? 0) + 1, strokes = [], poses = [], looks = [], blinks = [], ask = /\?["')”\s]*$/.test(text), shout = /!["')”\s]*$/.test(text), life = ENERGY[mood] ?? 1;   // life: one energy for head, brows, hands and shoulders
  const breaths = [], stroke = (at, up, hold, down, shapes, neck, lead = 0) => strokes.push({ from: at - up - lead, up, hold, down, shapes, neck: neck?.map(v => v * DEG * life) }), shrug = (a, b = a) => ({ shoulderUpLeft: a * life, shoulderUpRight: b * life });
  // ---- how much each stressed vowel stands out from the rest
  const mean = (a, f, t, ok) => { let s = 0, n = 0; for (let i = Math.max(0, f * 50 | 0); i <= Math.min(a.length - 1, t * 50); i++) if (ok(a[i])) { s += a[i]; n++; } return n ? s / n : null; }, base = mean(loud, first, stop, v => v > -45) ?? -25, line = mean(tune, 0, end, v => v > 0) ?? 7.6;
  const beats = sounds.filter(q => q.hit).map(q => ({ at: q.from + Math.min(.05, (q.to - q.from) / 2), w: q.w, p: ((mean(loud, q.from, q.to, v => v > -50) ?? base) - base) / 6 + ((mean(tune, q.from, q.to, v => v > 0) ?? line) - line) * 2.2 + (q.to - q.from - .1) * 3 + (WORDS.strong.has(words[Math.round(q.w * words.length / count)]) ? .7 : 0) }));
  const strong = []; for (const b of [...beats].sort((a, b) => b.p - a.p)) if (strong.every(q => Math.abs(q.at - b.at) > T.head.wordsApart)) strong.push(b); strong.sort((a, b) => a.at - b.at); const top = Math.max(...strong.map(b => b.p), .01), low = Math.min(...strong.map(b => b.p), 0);
  // ---- the glide: the head travels slowly from side to side and arrives on the stressed words, never faster than the talk
  const turn0 = R() < .5 ? -1 : 1, glide = [{ at: Math.max(0, first - .5), v: 0 }]; strong.forEach((b, i) => glide.push({ at: b.at + .08, v: turn0 * (i % 2 ? -1 : 1) * span(.65, 1) * (.6 + .4 * (b.p - low) / (top - low + 1e-3)) })); glide.push({ at: Math.max(stop + .7, (glide.at(-1).at) + .9), v: 0 });
  // ---- the moments: each stressed word is decided once, for all of her. Most stay still. On the rest a hand, the head and the brow
  // answer the same word together or one alone. The strongest word of the line gets all of her. Each comes in its own order: hand, brow, nod
  const G = T.moments, D = T.hands, V = D.vary, hands = [], own = () => { const all = span(-1, 1), tilt = span(-1, 1); return { at: [span(-1, 1), span(-1, 1), span(-1, 1)].map(v => v * V.at), to: [span(-1, 1), tilt, 0].map(v => v * V.to), curl: [0, 1, 2, 3, 4].map(f => V.curl * (.6 * all + .4 * span(-1, 1)) * (f === 1 ? 1.3 : 1)), spread: span(-.4, 1) * V.spread }; };
  const face = (b, s, best) => {
    const g = R(), one = R() < .5, kind = best ? (g < G.bothOnBest ? 'both' : 'brow') : g < G.nod ? 'nod' : g < G.nod + G.brow ? 'brow' : 'gather';
    if (kind === 'nod' || kind === 'both') { const n = T.head.nod, h = T.body.shoulderOnWord * s; stroke(b.at + n.after, of(n.up), n.hold, of(n.down), {}, [s * of(n.size), 0, 0]); stroke(b.at + .18, .45, .1, .9, one ? shrug(h, h * .5) : shrug(h * .5, h), null); }
    if (kind === 'brow' || kind === 'both') { const q = T.brow, lean = of(q.otherSide), v = s * of(q.lift); stroke(b.at + q.after, of(q.up), of(q.hold), of(q.down), { browInnerUp: v * q.inner, browOuterUpLeft: v * (one ? 1 : lean), browOuterUpRight: v * (one ? lean : 1), eyeWideLeft: v * q.lids, eyeWideRight: v * q.lids }, kind === 'brow' && R() < G.headWithBrow ? [-1.6 * s, 0, one ? .8 : -.8] : null); }
    if (kind === 'gather') stroke(b.at + .1, .42, .25, .75, { browDownLeft: s * T.brow.gather[one ? 1 : 0], browDownRight: s * T.brow.gather[one ? 0 : 1], eyeSquintLeft: .14, eyeSquintRight: .14, cheekSquintLeft: .10 }, null);
    if (best && R() < .5) blinks.push({ at: b.at + span(.35, .55), slow: true });
  };
  const hand = (b, s, best) => {   // arrives just ahead of the word, waits, and goes home slowly. The word can choose the shape
    const n = Math.round(b.w * words.length / count), near = k => [n - 1, n, n + 1].some(i => words[i] && WORDS[k].has(words[i])), up = of(D.up), hold = of(D.hold), r = R();
    let kind = best ? (r < .45 ? 'beat' : r < .8 ? 'open' : 'offer') : r < D.kinds[0] ? 'beat' : r < D.kinds[0] + D.kinds[1] ? 'small' : r < 1 - D.kinds[3] ? 'open' : 'offer', side = R() < D.both ? 'both' : R() < D.right ? 'R' : 'L'; if (near('glad')) { kind = 'open'; side = 'both'; } else if (near('me') && !hands.some(h => h.kind === 'self')) { kind = 'self'; side = 'R'; } else if (near('you')) kind = 'offer'; else if (near('no')) { kind = 'small'; side = 'both'; }
    hands.push({ from: b.at - up - of(D.before), up, hold, down: of(D.down), kind, side, late: R() < D.right ? 'L' : 'R', lag: of(D.lag), less: of(D.less), shape: { L: own(), R: own() }, size: Math.min(1, D.size * life ** .8 * (best ? 1 : R() < D.weak ? span(.5, .7) : span(.75, .95))) }); return b.at + hold + D.apart;
  };
  let free = -9, rested = true; for (const b of strong) {
    const s = .5 + .5 * (b.p - low) / (top - low + 1e-3), best = b.p === top, r = R(); if (!best && r < G.still) { rested = true; continue; }
    const handFree = b.at >= free, useHand = handFree && (best || R() < G.hand), useFace = best || (rested && (useHand ? R() < G.together : R() < G.faceAlone)); if (useHand) free = hand(b, s, best); if (useFace) face(b, s, best); rested = !useFace;
  }
  // ---- what the words mean
  const when = i => sounds.find(q => q.w >= Math.round(i * count / Math.max(1, words.length)))?.from ?? first; let mark = 0;
  // smiles come and go in bouts: before the first word, on glad words, at some pauses, and after the last word. at: when it is at its fullest
  const Q = T.smile, bouts = [], bout = (at, more = 1, hold = of(Q.hold)) => { const size = of(Q.bout[mood] ?? Q.bout.warm) * more, near = bouts.find(b => Math.abs(b - at) < Q.apart), tone = feeling(text); if (!size || near !== undefined || tone < 0) return; bouts.push(at); const up = of(Q.up), down = of(Q.down); strokes.push({ from: at - up, up, hold, down, shapes: { smile: size } }); if (R() < .6) blinks.push({ at: at + hold + Math.max(0, down - T.blink.beforeSmileEnds) }); };
  words.forEach((w, i) => {
    const at = when(i); if (WORDS.glad.has(w)) bout(at + .45, 1.15);
    if (WORDS.sad.has(w)) stroke(at + .4, .65, .7, 1.4, { browInnerUp: .42, browDownLeft: .16, browDownRight: .16, mouthFrownLeft: .16, mouthFrownRight: .16, shoulderDownLeft: .45, shoulderDownRight: .45 }, [2.2, 0, 2]);
    if (WORDS.no.has(w) && at > mark) { mark = at + 2.4; for (const [k, v] of [[0, 2.8], [.46, -2.6]]) stroke(at + .2 + k, .36, 0, .44, {}, [0, v, 0]); stroke(at + .3, .4, .3, .7, { browDownLeft: .2, browDownRight: .17 }, null); }
    if (WORDS.unsure.has(w)) { stroke(at + .35, .5, .45, .9, { browOuterUpLeft: .34, browDownRight: .22, mouthPressLeft: .1, eyeSquintLeft: .15, eyeSquintRight: .2, ...shrug(.5, .4) }, [0, 0, 3]); looks.push({ at: at - .05, to: [span(8, 12) * (R() < .5 ? -1 : 1), span(4, 8)] }, { at: at + span(.55, .8), to: null }); }
    if (WORDS.you.has(w) && R() < .6) { looks.push({ at: at - .1, to: null }); stroke(at + .25, .45, .15, .7, {}, [-1.1, 0, 0]); }
  });
  // ---- breath in through parted lips before the first sound, then the lips settle after the last one
  strokes.push({ from: first - .34, up: .2, hold: 0, down: .16, shapes: { jawOpen: .035, mouthLowerDownLeft: .08, mouthLowerDownRight: .08, mouthUpperUpLeft: .06, mouthUpperUpRight: .06, noseSneerLeft: .05, noseSneerRight: .05 } }); breaths.push(first - T.breath.before);
  strokes.push({ from: stop + .06, up: .38, hold: .15, down: .8, shapes: { mouthPressLeft: .16, mouthPressRight: .14, mouthDimpleLeft: .1, mouthRollLower: .08 } });
  // ---- where the head rests: a new place at the start, and at pauses inside the line
  const rest = t => { const y = span(-1, 1); poses.push({ at: t, over: of(T.head.rest.over), neck: [of(T.head.rest.nod), y * T.head.rest.turn, -y * 1.2 + span(-1, 1) * T.head.rest.tilt].map(v => v * DEG * life), lean: span(-.002, .006), sway: y * span(.002, .006), tip: span(-1, 1) }); };
  if (R() < .7) bout(first + .1); const nodAtEnd = at => { const E = T.head.phraseEnd; if (R() > E.share) return; const r = R(), times = ask ? 1 : r < E.more ? 3 : r < E.more + E.again * .67 ? 2 : 1; let v = of(E.size), t = at; for (let k = 0; k < times; k++) { const up = of(E.up), down = k < times - 1 ? E.next * .5 : of(E.down); stroke(t, up, .03, down, {}, [v, 0, 0]); t += E.next + .22; v *= E.fade * (k === times - 2 ? .7 : 1); } };
  rest(first - .2); const pauses = [[-9, first - .1], [stop, 1e9]]; for (let i = 1; i < sounds.length; i++) if (sounds[i].from - sounds[i - 1].to > .13) pauses.push([sounds[i - 1].to - .1, sounds[i].from]); for (let i = 1; i < sounds.length; i++) if (sounds[i].from - sounds[i - 1].to > .13 && sounds[i].from - (poses.at(-1)?.at ?? 0) > 1.6) { rest(sounds[i].from - .3); if (sounds[i].from - sounds[i - 1].to > .2) { breaths.push(sounds[i - 1].to + .02); if (R() < Q.atPause) bout(sounds[i - 1].to + .25); } nodAtEnd(sounds[i - 1].to - .02); blinks.push({ at: sounds[i - 1].to + span(0, .08) }); }
  if (!ask) nodAtEnd(stop - .05); while (stop - poses.at(-1).at > 4.4) rest(poses.at(-1).at + span(2.6, 3.4));
  if (ask) { poses.push({ at: stop - .9, over: 1.2, neck: [-1 * DEG, 0, (R() < .5 ? -4 : 4) * DEG], lean: .010 }); stroke(stop, .6, .9, 1.1, { browInnerUp: .36, browOuterUpLeft: .42, browOuterUpRight: .35, eyeWideLeft: .1, eyeWideRight: .1, ...shrug(.22, .17) }, null); }
  else poses.push({ at: stop - .6, over: 1.3, neck: [(shout ? -1.5 : 1.2) * DEG, span(-1.5, 1.5) * DEG, span(-2, 2) * DEG], lean: shout ? .008 : 0 });
  // ---- the eyes: mostly on the listener. Now and then away while a thought forms, and back for the words that matter
  const e = T.eyes, away = (size, [up, down]) => { const g = R(), a = of(size), side = R() < .5 ? -1 : 1; return g < up ? [side * span(1, 4), a * .8] : g < up + down ? [side * span(1, 5), -a] : [side * a, span(-3, 2)]; }; let from = first;
  if (stop - first > e.startAwayIfLongerThan && R() < e.startAwayShare) { from = first + of(e.startBack); looks.push({ at: -2, to: away(e.startAwaySize, e.startWays) }, { at: Math.min(from, stop - 1), to: null }); }
  for (let t = from + of(e.talkAwayFirst); t < stop - e.backBeforeEnd[1] - 1; t += of(e.talkAwayEvery)) looks.push({ at: t, to: away(e.talkAwaySize, e.talkWays) }, { at: Math.min(t + of(e.talkAwayFor), stop - of(e.backBeforeEnd)), to: null });
  looks.push({ at: Math.max(first, stop - of(e.backBeforeEnd)), to: null }); blinks.push({ at: stop + span(.05, .2), slow: R() < T.blink.slowShareAtEnd });
  if (last && !ask) { bout(stop + 1.3, 1, 1.4); stroke(stop + 1.2, .9, .9, 2, { browOuterUpLeft: .10 * life, browOuterUpRight: .085 * life }, null); }
  return { hands, pauses, life, glide, sway: T.head.glide * life, breaths, strokes, looks: looks.sort((a, b) => a.at - b.at), poses: poses.sort((a, b) => a.at - b.at), blinks: blinks.sort((a, b) => a.at - b.at), feel: feeling(text), beats: strong.map(b => b.at), first, stop, end };
}
// The sum of every stroke at time t
export function strokesAt(p, t) {
  const w = {}, neck = [0, 0, 0];
  for (const s of p.strokes) { const x = t - s.from; if (x <= 0 || x >= s.up + s.hold + s.down) continue; const k = x < s.up ? jerk(x / s.up) : x < s.up + s.hold ? 1 : 1 - jerk((x - s.up - s.hold) / s.down); for (const n in s.shapes) w[n] = (w[n] || 0) + s.shapes[n] * k; if (s.neck) for (let i = 0; i < 3; i++) neck[i] += s.neck[i] * k; }
  // the glide: turn first, tilt a little behind it, a slight dip in the middle, so the head draws an arc and not a line
  if (!p.glide) return { w, neck }; const at = x => { const g = p.glide; if (x <= g[0].at || x >= g.at(-1).at) return 0; let i = 1; while (g[i].at < x) i++; const a = g[i - 1], b = g[i]; return a.v + (b.v - a.v) * (.5 - .5 * Math.cos(Math.PI * (x - a.at) / (b.at - a.at))); }, y = at(t), late = at(t - T.head.glideTiltLater); neck[1] += y * p.sway * DEG; neck[2] -= late * p.sway * T.head.glideTilt * DEG; neck[0] += Math.abs(y - late) * p.sway * .3 * DEG;
  return { w, neck, glide: late };
}
// The speech model hears the voice well, but its head, brows and eyes tremble many times a second. People do not.
// Its lips are kept nearly as they are. Everything slower is steadied, looking both ways in time so nothing arrives late.
export function steady(frames, names) {
  const blur = (get, set, r) => { const v = frames.map(get), n = Math.ceil(r * 3), g = Array.from({ length: 2 * n + 1 }, (_, i) => Math.exp(-(((i - n) / r) ** 2) / 2)); frames.forEach((f, i) => { let s = 0, k = 0; for (let j = -n; j <= n; j++) { const x = v[Math.max(0, Math.min(v.length - 1, i + j))]; s += x * g[j + n]; k += g[j + n]; } set(f, s / k); }); };
  names.forEach((name, i) => { const q = T.steady, slow = /^(brow|cheek|nose)/.test(name) ? q.brows : /^eye/.test(name) ? q.lids : /Smile|Frown|Dimple|Stretch/.test(name) ? q.corners : q.lips; blur(f => f.weights[i], (f, v) => { f.weights[i] = v; }, slow); });
  for (const a of ['neck', 'chest', 'travel']) for (const c of [0, 1, 2]) blur(f => f[a][c], (f, v) => { f[a][c] = v; }, a === 'neck' ? T.steady.head : T.steady.chest);
  return frames;
}
