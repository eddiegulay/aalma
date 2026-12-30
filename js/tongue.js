// Where the tongue goes for each sound. Nobody measured this tongue: the places come from the standard
// phonetics chart (where in the mouth each sound is made), timed by the voice model's own sound lengths.
// body: [front 0..1, height 0..1]; tip: [raised 0..1, forward 0..1]. A sound that leaves the tongue free lists nothing.
const V = (f, h) => ({ body: [f, h], tip: [0, .45] }), P = {
  i: V(.9, 1), 'ɪ': V(.8, .84), e: V(.86, .72), 'ɛ': V(.76, .5), 'æ': V(.72, .22), a: V(.45, .06), 'ɑ': V(.2, .06), 'ɒ': V(.12, .14), 'ʌ': V(.36, .34), 'ɐ': V(.42, .25), 'ə': V(.5, .5), 'ᵊ': V(.5, .5), 'ɜ': V(.5, .48), 'ɔ': V(.12, .42), o: V(.1, .68), 'ʊ': V(.2, .8), u: V(.08, .98), 'ᵻ': V(.6, .82),
  A: V(.83, .74), O: V(.16, .64), I: V(.55, .3), Y: V(.4, .6), W: V(.35, .35),
  t: { tip: [1, .62] }, d: { tip: [1, .62] }, n: { tip: [1, .62] }, l: { tip: [1, .7], body: [.4, .35] }, 'ɾ': { tip: [.96, .58] }, s: { tip: [.84, .72] }, z: { tip: [.84, .72] }, 'θ': { tip: [.55, 1] }, 'ð': { tip: [.55, 1] },
  'ʃ': { tip: [.72, .42], body: [.7, .85] }, 'ʒ': { tip: [.72, .42], body: [.7, .85] }, 'ʧ': { tip: [.98, .46], body: [.7, .85] }, 'ʤ': { tip: [.98, .46], body: [.7, .85] },
  k: { body: [.22, 1.12], tip: [0, .3] }, 'ɡ': { body: [.22, 1.12], tip: [0, .3] }, 'ŋ': { body: [.2, 1.12], tip: [0, .3] }, x: { body: [.18, 1.02], tip: [0, .3] }, 'ɣ': { body: [.18, 1.02], tip: [0, .3] },
  j: { body: [.92, 1.05], tip: [.1, .45] }, 'ɲ': { body: [.82, 1.12], tip: [.3, .5] }, 'ɹ': { tip: [.62, .3], body: [.42, .52] }, w: { body: [.1, .98], tip: [0, .3] },
};
import { PHYSICS } from './settings.js';
const L = PHYSICS.lips.bySound;
export const REST = { body: [.5, .55], tip: [.35, .5] };
export const SPELL = { 'ʧ': 'ch', 'ʤ': 'j', 'ʃ': 'sh', 'ʒ': 'zh', 'θ': 'th', 'ð': 'dh', 'ŋ': 'ng', 'ɲ': 'ny', 'ɡ': 'g', 'ɣ': 'gh', x: 'kh', 'ɹ': 'r', 'ɾ': 'r', j: 'y', A: 'ay', O: 'oh', I: 'eye', Y: 'oy', W: 'ow', i: 'ee', 'ɪ': 'ih', 'ɛ': 'eh', 'æ': 'ae', a: 'ah', 'ɑ': 'ah', 'ʌ': 'uh', 'ɐ': 'uh', 'ə': 'uh', 'ɜ': 'er', 'ɔ': 'aw', 'ʊ': 'oo', u: 'oo', 'ᵻ': 'ih' };
const ease = t => t * t * (3 - 2 * t);
// sounds: [{ s, from, to }] in seconds. Returns a function of time.
export function tongueTrack(sounds, lipsToo = true) {   // lipsToo: false when the times are a guess. A lip closed at the wrong moment looks worse than none
  const keys = { body: [], tip: [] }, lips = [];
  for (const { s, from, to } of sounds) { const p = P[s], mid = (from + to) / 2; if (lipsToo && 'mbp'.includes(s)) lips.push([from, to, L[s]]); for (const k of ['body', 'tip']) if (p?.[k]) keys[k].push([Math.max(from, mid - .03), p[k]], [Math.min(to, mid + .03), p[k]]); }
  const end = sounds.at(-1)?.to || 0; for (const k of ['body', 'tip']) { keys[k].unshift([-.15, REST[k]]); keys[k].push([end + .25, REST[k]]); }
  const read = (list, t) => { let j = list.findIndex(q => q[0] > t); if (j < 0) return list.at(-1)[1]; if (!j) return list[0][1]; const [a, A] = list[j - 1], [b, B] = list[j], f = ease(Math.max(0, Math.min(1, (t - Math.max(a, b - .12)) / Math.max(1e-3, b - Math.max(a, b - .12))))); return A.map((v, i) => v + (B[i] - v) * f); };
  return t => {
    // shut: how firmly m, b and p press the lips together at this moment
    return { body: read(keys.body, t), tip: read(keys.tip, t), shut: lips.reduce((m, [a, b]) => Math.max(m, t < a - .045 || t > b + .05 ? 0 : t < a ? 1 + (t - a) / .045 : t > b ? 1 - (t - b) / .05 : 1), 0), press: lips.reduce((m, [a, b, p]) => t > a - .045 && t < b + .05 ? Math.max(m, p) : m, 0), sound: sounds.find(q => t >= q.from && t < q.to)?.s || '' };
  };
}
