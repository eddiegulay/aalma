// Checks that every source in js/settings.js exists, then writes docs/settings.md: node tools/settings.mjs
import fs from 'fs';
import * as S from '../js/settings.js';
const root = new URL('../../', import.meta.url), spec = Object.fromEntries(['motion', 'physics', 'body'].map(n => [n, JSON.parse(fs.readFileSync(new URL(`docs/research/${n}-spec.json`, root)))]));
const walk = (o, path) => path.split('.').reduce((v, k) => v?.[k], o), show = v => JSON.stringify(v, (k, x) => typeof x === 'number' ? +x.toFixed(4) : x).replace(/"/g, '').replace(/,/g, ', ').replace(/\|/g, '/');
const bad = [], source = {};
for (const [path, from] of Object.entries(S.SOURCES)) {
  const [, file, entry, star] = from.match(/^(\w+):([\w.]+)( [*~])?$/) || [], found = file && walk(spec[file], entry);
  if (walk(S, path) === undefined) bad.push('no setting ' + path); if (!found) bad.push('no entry ' + from);
  source[path] = found && { file, entry, mark: (star || '').trim(), use: found.use !== undefined ? show(found.use).slice(0, 110) + (found.unit ? ' ' + found.unit : '') : '' };
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
const plain = v => typeof v !== 'object' || (Array.isArray(v) && v.every(x => typeof x !== 'object' || Array.isArray(x))); let ours = 0; const kinds = { '': 0, '~': 0, '*': 0 };
const out = ['# Every setting', '', 'Written by `tools/settings.mjs` from [js/settings.js](../js/settings.js). Do not edit by hand.', '', 'Times are seconds, places metres, face shapes shares from 0 to 1. `[a, b]` means anywhere from a to b. "Our own" means nobody measured it for us: we set it by eye and kept it calm.', ''];
const lines = (v, path) => { const s = source[path]; if (plain(v) || s) { s ? kinds[s.mark]++ : ours++; out.push(`| \`${path.split('.').slice(1).join('.') || path}\` | ${show(v)} | ${s ? `[${s.file}](research/${s.file}-spec.md) ${s.entry.replace(/_/g, ' ').replace('.', ', ')}${s.use ? ': ' + s.use : ''}${{ '*': '. **Ours is calmer on purpose**', '~': '. Ours is guided by it, not equal' }[s.mark] || ''}` : 'our own'} |`); } if (!plain(v)) for (const k in v) lines(v[k], path + '.' + k); };
for (const t of ['ENERGY', 'VIEW', 'TIMING', 'MOODS', 'PHYSICS', 'CLOTH', 'JOINTS', 'HANDS']) { out.push(`## ${t}`, '', '| setting | value | from |', '| --- | --- | --- |'); lines(S[t], t); out.push(''); }
out.splice(5, 0, '', `${kinds['']} settings are the measured value, ${kinds['~']} are guided by one, ${kinds['*']} are calmer than one on purpose, and ${ours} are our own.`); fs.writeFileSync(new URL('docs/settings.md', root), out.join('\n')); console.log(kinds, ours, 'our own');
