// When each sound is said, for a voice that does not tell us (Era). An estimate: usual lengths of sounds,
// stretched to fit the stretches of speech between the pauses that can be heard in the recording.
const VOWEL = /[AIOQWYaeiouæɑɒɐɔəɜɛɪʊʌᵻᵊ]/, usual = (c, hit, end) => VOWEL.test(c) ? (hit ? 105 : 78) * (end ? 1.35 : 1) : 'ptkbdɡʧʤ'.includes(c) ? 68 : 'szʃʒfvθðxɣh'.includes(c) ? 82 : 'jwɹɾl'.includes(c) ? 52 : 62;
export function guessTimes(audio, marked, rate = 24000) {   // marked: the sounds as text, with stress marks, spaces and punctuation
  const hop = rate / 100 | 0, n = audio.length / hop | 0, loud = new Float32Array(n); for (let i = 0; i < n; i++) { let e = 0; for (let k = i * hop; k < (i + 1) * hop; k++) e += audio[k] * audio[k]; loud[i] = 10 * Math.log10(e / hop + 1e-9); }
  const top = [...loud].sort((a, b) => b - a)[n * .05 | 0], on = i => loud[i] > top - 32; let a = 0, b = n - 1; while (a < b && !on(a)) a++; while (b > a && !on(b)) b--;
  const gaps = []; for (let i = a, s = -1; i <= b; i++) { if (!on(i)) { if (s < 0) s = i; } else if (s >= 0) { if (i - s >= 9) gaps.push([s, i]); s = -1; } }
  // phrases between punctuation marks; as many of the longest pauses as there are breaks, each used in order
  const phrases = [[]]; let w = 0, hit = false, any = false; for (const c of marked) { if (c === 'ˈ') hit = true; else if (c === 'ˌ') continue; else if (c === ' ') { if (any) w++; any = false; } else if (/[;:,.!?—…]/.test(c)) { if (phrases.at(-1).length) { phrases.at(-1).at(-1).end = true; phrases.push([]); } } else if (!/["()]/.test(c)) { phrases.at(-1).push({ s: c, w, hit: hit && VOWEL.test(c) }); if (VOWEL.test(c)) hit = false; any = true; } }
  while (phrases.length && !phrases.at(-1).length) phrases.pop(); if (!phrases.length) return [];
  const len = p => p.reduce((s, q) => s + usual(q.s, q.hit, q.end), 0), all = phrases.reduce((s, p) => s + len(p), 0), cuts = []; let done = 0;
  for (const p of phrases.slice(0, -1)) { done += len(p); const want = a + (b - a) * done / all; let best = null, d = 1e9; for (const g of gaps) { if (cuts.length && g[0] <= cuts.at(-1)[1]) continue; const k = Math.abs((g[0] + g[1]) / 2 - want) - (g[1] - g[0]) * 1.5; if (k < d) { d = k; best = g; } } cuts.push(best && d < 70 ? best : [want | 0, want | 0]); }
  const out = []; phrases.forEach((p, i) => { let t = (i ? cuts[i - 1][1] : a) / 100; const k = ((i < cuts.length ? cuts[i][0] : b + 1) / 100 - t) / len(p); for (const q of p) { const d = usual(q.s, q.hit, q.end) * k; out.push({ s: q.s, w: q.w, hit: q.hit, from: t, to: t += d }); } });
  // lips that close (m, b, p) and stops make a dip in the sound: move each to the nearest dip
  for (let i = 1; i < out.length - 1; i++) if ('mbptkdɡʧʤ'.includes(out[i].s)) { const mid = (out[i].from + out[i].to) / 2, lo = Math.max(out[i - 1].from + .02, mid - .055), hi = Math.min(out[i + 1].to - .02, mid + .055); let best = mid, v = 1e9; for (let t = lo; t < hi; t += .01) { const x = loud[Math.min(n - 1, t * 100 | 0)] + Math.abs(t - mid) * 60; if (x < v) { v = x; best = t; } } const s = best - mid; out[i].from += s; out[i].to += s; out[i - 1].to = Math.max(out[i - 1].from + .01, out[i].from); out[i + 1].from = Math.min(out[i + 1].to - .01, out[i].to); }
  return out;
}
