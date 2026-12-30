// Does her resting motion stay out of her speech, and does the head pass between them without a jump?
//   node tools/check_handover.mjs          the first face's acting (old) beside the new one, on the two recorded lines
// "rest adds": the same line is played after many different quiet spells. All that differs in the head while she speaks came from rest.
import fs from 'node:fs';
import { plan, random, steady } from '../archive/js/acting.js';
import { tongueTrack } from '../archive/js/tongue.js';
import * as was from '../archive/js/expression.js';
import * as is from '../js/expression.js';
const DEG = 180 / Math.PI, STEP = 1 / 60, FPS = 25, LEAD = .45, SPELLS = 12, codes = { old: was, new: is }, f = (v, n = 2) => v.toFixed(n).padStart(6);
function wav(file) { const b = fs.readFileSync(file); let at = 12; while (b.toString('latin1', at, at + 4) !== 'data') at += 8 + b.readUInt32LE(at + 4); const n = b.readUInt32LE(at + 4) >> 1; return Float32Array.from({ length: Math.min(n, (b.length - at - 8) >> 1) }, (_, i) => b.readInt16LE(at + 8 + 2 * i) / 32768); }
function line(name, seed) {
  const url = new URL(`../archive/samples/${name}`, import.meta.url).pathname, j = JSON.parse(fs.readFileSync(url + '.json')), audio = wav(url + '.wav'), frames = steady(j.frames, j.names);
  return { names: j.names, frames, tongue: tongueTrack(j.sounds), long: audio.length / 24000, plan: plan({ audio, sounds: j.sounds, text: j.text || '', mood: 'warm', seed }) };
}
// Plays lines as Speaker.moment does. quiet: seconds before the first; cut: stop this far into the last line; gap: from one line's end to the next one's start
function play(code, lines, { seed = 1, quiet = 6, cut = 0, gap = .06, think = false, tail = 6 } = {}) {
  const { Face, level } = codes[code], { between } = was, face = new Face(lines[0].names, random(seed)), out = [], from = []; let at = quiet; for (const l of lines) { from.push(at); at += l.long + gap; }
  const end = cut ? from.at(-1) + cut : at - gap, middle = lines.map(l => level ? level(l.frames) : m => m); let act = null, told = false, thinking = false;
  for (let i = 0; i * STEP < end + tail; i++) {
    const t = i * STEP, stopped = cut && t >= end; let m = null, tongue = null; if (think && !thinking && t >= quiet - 2.5) { thinking = true; face.think(true, null, 100 + t); }
    if (stopped) { if (act !== null) face.think(false, null, 100 + t); act = null; }
    else {
      if (!told && t >= from[0] - LEAD) { told = true; act = 0; face.think(false, lines[0].plan, 100 + t); }
      const q = lines.findIndex((l, n) => t >= from[n] && t < from[n] + l.long); if (q >= 0) { act = q; m = middle[q](between(lines[q].frames, FPS, t - from[q])); tongue = lines[q].tongue(t - from[q]); }
    }
    if (act !== null && t - from[act] > lines[act].plan.end + 4) act = null;
    const s = face.at(100 + t, m, tongue, act === null ? null : { plan: lines[act].plan, t: t - from[act], more: act < lines.length - 1 }); out.push({ t, neck: [...s.neck], head: s.neck.map((v, i) => v + s.chest[i]), weights: { ...s.weights } });
  }
  return { out, from, end };
}
const speeds = r => r.out.slice(1).map((o, i) => ({ t: o.t, v: Math.hypot(...o.neck.map((v, a) => v - r.out[i].neck[a])) / STEP * DEG })), top = (v, a, b) => Math.max(...v.filter(o => o.t >= a && o.t < b).map(o => o.v));
// the most the spells differ from their own average, at each moment, in degrees
const spread = (runs, what, a, b) => runs[0].out.map((o, i) => [o.t, Math.max(...[0, 1, 2].map(x => { const v = runs.map(r => r.out[i][what][x]), m = v.reduce((p, q) => p + q) / v.length; return Math.max(...v.map(q => Math.abs(q - m))) * DEG; }))]).filter(([t]) => t >= a && t < b);
let bad = 0; const want = (ok, what) => { if (!ok) bad++; console.log(`  ${ok ? 'ok ' : 'NOT'} ${what}`); };
for (const name of ['en', 'sw']) {
  const acts = [5, 8, 2, 11, 14].map(seed => line(name, seed)), l = acts[0], pairs = acts.map((a, i) => [a, acts[(i + 1) % acts.length]]); console.log(`\n${name}: ${l.long.toFixed(1)} s`); const seen = {};
  for (const code of ['old', 'new']) {
    const seeds = Array.from({ length: SPELLS }, (_, i) => i + 1), r = seen[code] = {}, runs = seeds.map(seed => play(code, [l], { seed, quiet: 12 })), from = runs[0].from[0], end = runs[0].end, d = spread(runs, 'neck', from, end), late = d.filter(o => o[1] >= .1).at(-1);
    r.first = d[0][1]; r.rest = Math.max(...d.filter(o => o[0] >= from + 1).map(o => o[1])); r.under = late ? late[0] + STEP - from : 0; r.never = late && late[0] > end - 2 * STEP;
    // through the chest too, where her stance shows: how she stood stays, so only what moves after the first second counts
    const one = runs[0].out.findIndex(o => o.t >= from + 1); r.body = Math.max(...spread(runs.map(q => ({ out: q.out.map(o => ({ t: o.t, head: o.head.map((v, i) => v - q.out[one].head[i]) })) })), 'head', from + 1, end).map(o => o[1]));
    // the same five ways of acting the line, each after three quiet spells, for her gestures and for every hand-over
    const all = (o, f, sets = acts.map(a => [a])) => Math.max(...sets.flatMap(lines => [1, 2, 3].map(seed => { const q = play(code, lines, { ...o, seed }); return f(speeds(q), q); })));
    r.mid = all({}, (v, q) => top(v, q.from[0] + .6, q.end - .3)); r.start = all({}, (v, q) => top(v, q.from[0] - LEAD, q.from[0] + .6)); r.thought = all({ think: true }, (v, q) => top(v, q.from[0] - LEAD, q.from[0] + .6)); r.end = all({}, (v, q) => top(v, q.end - .3, q.end + 3));
    r.stop = Math.max(...[1.1, 2.3, 3.4].map(cut => all({ cut }, (v, q) => top(v, q.end, q.end + 1.5)))); r.two = all({}, (v, q) => top(v, q.from[1] - .3, q.from[1] + .9), pairs); r.again = Math.max(...[.5, 1].map(gap => all({ gap }, (v, q) => top(v, q.from[1] - gap, q.from[1] + .9), pairs)));
    console.log(` ${code}  rest adds ${f(r.first)}° at the first word, at most ${f(r.rest)}° after 1 s, ${r.never ? 'never under' : `under .1° from ${f(r.under)} s`}; with the chest it moves her ${f(r.body)}°\n      fastest, °/s: in a line ${f(r.mid, 1)}, start ${f(r.start, 1)}, start after thinking ${f(r.thought, 1)}, end ${f(r.end, 1)}, stop ${f(r.stop, 1)}, next sentence ${f(r.two, 1)}, after a pause ${f(r.again, 1)}`);
  }
  let most = [0, '']; for (const seed of [1, 2, 3]) { const [a, b] = ['old', 'new'].map(c => play(c, [l], { seed, quiet: 6 })); a.out.forEach((o, i) => { if (o.t < a.from[0] || o.t >= a.end) return; for (const n of new Set([...Object.keys(o.weights), ...Object.keys(b.out[i].weights)])) if (/^(jaw|mouth|tongue)/.test(n)) { const x = Math.abs((o.weights[n] || 0) - (b.out[i].weights[n] || 0)); if (x > most[0]) most = [x, n]; } }); }
  const n = seen.new, normal = n.mid; want(n.rest < .1, `rest adds under .1° (${n.rest.toFixed(3)})`); want(n.body < .1, `nor through the chest (${n.body.toFixed(3)})`); for (const k of ['start', 'thought', 'end', 'stop', 'two', 'again']) want(n[k] <= normal, `${k}: ${n[k].toFixed(1)}°/s, no faster than her gestures (${normal.toFixed(1)})`); want(most[0] < 1e-6, `lips, jaw and tongue as before (most ${most[0].toExponential(1)} ${most[1]})`);
}
process.exitCode = bad ? 1 : 0;
