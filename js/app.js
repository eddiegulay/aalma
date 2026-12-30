// The page: draws her from one pose, as a person and as a blueprint, and lets points, sliders and speech all move the same expressions.
import init, { Viewer } from '../web/aalma_view.js';
import { PARTS } from './parts.js';
import { Speaker } from './speaker.js';
const $ = id => document.getElementById(id), state = t => { $('state').textContent = t; }, canvas = $('face'), MOST = [.45, .7, .35], BOTH = ['browInnerUp', 'cheekPuff'];   // the lip model has one value for these, she has one a side
const she = window.she = new Speaker(), hand = she.face.hand; let view, her, number = {}, names = [], part = 'Whole face', rows = [], dots = [], ready = false, talking = false, go = 0;
const every = Object.entries(PARTS).filter(([, p]) => p.sliders), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), sides = s => $('mirror').checked ? ['Left', 'Right'] : [s];
const parts = () => part === 'Whole face' ? every.map(([, p]) => p) : [PARTS[part]];

function choose(name) {
  part = name; const P = PARTS[name]; for (const b of $('parts').children) b.setAttribute('aria-pressed', b.textContent === name); $('title').textContent = name;
  const at = P.at || [0, 1, 2].map(k => P.from.reduce((s, m) => s + her.places[m][k], 0) / P.from.length); view.focus(...at, P.size, P.turn || 0, 0);
  view.show(Uint8Array.from(Object.keys(her.groups), g => /EyeBlend|EyeOcclusion/.test(g) ? 0 : P.glass && /Iris|Sclera|Lash|Lacrimal/.test(g) ? 0 : /Lash/.test(g) ? 3 : /Lacrimal/.test(g) || P.glass && /Face|BackHead/.test(g) ? 2 : 1), !P.glass); view.heat(new Uint32Array());
  rows = []; $('controls').replaceChildren(...parts().flatMap((p, i) => [...(name === 'Whole face' ? [Object.assign(document.createElement('h2'), { textContent: every[i][0], style: 'font-size:14px;margin:12px 0 2px' })] : []), ...p.sliders.map(slider)]));
  dots = []; $('dots').replaceChildren(...parts().flatMap(p => Object.entries(p.points)).flatMap(([kind, does]) => ['Left', 'Right', ''].filter(s => her.marks[kind + s] !== undefined).map(s => dot(kind, does, s)))); place();
}
const hot = list => view.heat(Uint32Array.from(list.map(n => number[n]).filter(n => n !== undefined)));
function slider([label, plus, minus]) {
  const turn = typeof plus === 'number', e = document.createElement('label'), box = document.createElement('div'), input = document.createElement('input'), live = document.createElement('b'), r = { plus, minus, turn, input, live, e }; e.className = 'c';
  Object.assign(input, { type: 'range', min: turn || minus ? -100 : 0, max: 100, value: 0 }); box.append(input, live); e.append(label, box); rows.push(r);
  input.addEventListener('input', () => { const v = input.value / 100; if (turn) she.face.handNeck[plus] = v * MOST[plus]; else { for (const n of plus) hand[n] = Math.max(0, v); for (const n of minus || []) hand[n] = Math.max(0, -v); } });
  if (!turn) for (const t of ['pointerenter', 'focusin']) e.addEventListener(t, () => hot([...plus, ...minus || []])); return e;
}
const top = (list, w) => Math.max(0, ...(list || []).map(n => w[n] || 0));
function place() { for (const r of rows) r.input.value = 100 * (r.turn ? she.face.handNeck[r.plus] / MOST[r.plus] : top(r.plus, hand) - top(r.minus, hand)); }

function dot(kind, does, side) {
  const b = document.createElement('button'), tag = document.createElement('span'), mark = kind + side, d = { b, does, mark, side }; b.type = 'button'; tag.textContent = does.name; b.append(tag); b.setAttribute('aria-label', `${side} ${does.name}: drag to move`.trim()); dots.push(d);
  const shapes = way => [does[way] || []].flat().flatMap(n => n.includes('*') ? sides(side).map(s => n.replace('*', s)) : [n]), all = () => does.gaze ? ['Up', 'Down', 'In', 'Out'].flatMap(w => ['Left', 'Right'].map(s => `eyeLook${w}${s}`)) : ['up', 'down', 'in', 'out', 'left', 'right'].flatMap(shapes);
  b.addEventListener('pointerenter', () => hot(all())); let from = null;
  b.addEventListener('pointerdown', e => { b.setPointerCapture(e.pointerId); b.classList.add('held'); from = { x: e.clientX, y: e.clientY, was: { ...hand }, neck: [...she.face.handNeck] }; hot(all()); });
  b.addEventListener('pointermove', e => {
    if (!from) return; const cm = view.tall() / canvas.clientHeight, x = (e.clientX - from.x) * cm, y = (from.y - e.clientY) * cm, out = side === 'Right' ? -x : x, set = (n, v) => { hand[n] = clamp(v); };
    if (does.head) { she.face.handNeck[1] = clamp(from.neck[1] + x / 11, -MOST[1], MOST[1]); she.face.handNeck[0] = clamp(from.neck[0] - y / 11, -MOST[0], MOST[0]); return place(); }
    if (does.gaze) { const w = from.was, h = (w.eyeLookOutLeft || 0) - (w.eyeLookInLeft || 0) + x / .7, v = (w.eyeLookUpLeft || 0) - (w.eyeLookDownLeft || 0) + y / .6; for (const [n, q] of [['OutLeft', h], ['InRight', h], ['InLeft', -h], ['OutRight', -h], ['UpLeft', v], ['UpRight', v], ['DownLeft', -v], ['DownRight', -v]]) set('eyeLook' + n, q); return place(); }
    // as far as the pointer went, by what this expression moves the point at full strength. One way undoes the other
    for (const [a, b_, go, axis] of [['up', 'down', y, 1], ['out', 'in', out, 0], ['left', 'right', x, 0]]) {
      const A = shapes(a), B = shapes(b_); if (!A.length && !B.length) continue; const reach = n => { const k = Object.keys(her.shapes[n].move), m = her.shapes[n].move[mark] || her.shapes[n].move[k.find(q => q.startsWith(kind))]; return Math.max(.25, Math.abs(m?.[axis] ?? 0)); };
      const v = top(A, from.was) * (A[0] ? reach(A[0]) : 0) - top(B, from.was) * (B[0] ? reach(B[0]) : 0) + go; for (const n of A) set(n, v / reach(n)); for (const n of B) set(n, -v / reach(n));
    } place();
  });
  for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { from = null; b.classList.remove('held'); });
  b.addEventListener('dblclick', () => { if (does.head) she.face.handNeck = [0, 0, 0]; for (const n of all()) hand[n] = 0; place(); }); return b;
}

// ---- turning her
let drag = null; canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY]; }); for (const t of ['pointerup', 'pointercancel']) canvas.addEventListener(t, () => { drag = null; });
canvas.addEventListener('pointermove', e => { if (!drag) return; view.orbit((drag[0] - e.clientX) * .008, (drag[1] - e.clientY) * .008); drag = [e.clientX, e.clientY]; });
canvas.addEventListener('wheel', e => { e.preventDefault(); view?.zoom(Math.exp(e.deltaY * (e.ctrlKey ? .01 : .0015))); }, { passive: false });
canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-.15, 0], ArrowRight: [.15, 0], ArrowUp: [0, -.15], ArrowDown: [0, .15] }[e.key]; if (k) { view.orbit(...k); e.preventDefault(); } });
let side = 2; for (const r of document.querySelectorAll('[name=view]')) r.addEventListener('change', () => { side = +r.value; view.look(side); choose(part); });
$('reset').addEventListener('click', () => { for (const n in hand) delete hand[n]; she.face.handNeck = [0, 0, 0]; place(); });

// ---- speech
const buttons = () => { $('go').disabled = !view; $('go').textContent = talking ? 'Stop' : 'Speak'; };
async function speak() {
  if (talking) { go++; she.stop(); talking = false; state(''); return buttons(); } const text = $('text').value.trim(), language = $('language').value; if (!text) return $('text').focus();
  if (!she.can(text, language)) return state(ready === null ? 'The voice file is not here. Put talking-face-voice.bin in the project folder and reload. The two example lines work without it.' : 'The voice is still getting ready');
  const mine = ++go; talking = true; buttons(); try { await she.say(text, { language }); } catch (e) { console.error(e); if (mine === go) state('That line did not work: ' + e.message); } if (mine === go) { talking = false; buttons(); }
}
$('form').addEventListener('submit', e => { e.preventDefault(); speak(); }); $('mood').addEventListener('change', e => { she.mood = e.target.value; }); she.addEventListener('thinking', () => state('Preparing the voice')); she.addEventListener('speaking', () => state(''));
for (const b of document.querySelectorAll('[data-say]')) b.addEventListener('click', () => { $('text').value = b.dataset.say; if (talking) { go++; she.stop(); talking = false; } speak(); });

let last = performance.now(), beat = 0;
function tick(t) {
  requestAnimationFrame(tick); const s = she.moment(), w = s.weights; for (const n of BOTH) if (w[n]) for (const e of ['Left', 'Right']) w[n + e] = clamp((w[n + e] || 0) + w[n]);
  view.pose(Float32Array.from(names, n => window.frozen ? 0 : w[n] || 0), ...(window.frozen ? [0, 0, 0] : s.neck)); view.frame((t - last) / 1000); last = t;
  const at = view.find(Uint16Array.from(dots, d => her.marks[d.mark])); dots.forEach((d, i) => { const seen = side > 0 && (at[i * 3 + 2] > .12 || d.does.through); d.b.hidden = !seen; if (seen) d.b.style.transform = `translate(${at[i * 3] * canvas.clientWidth}px,${at[i * 3 + 1] * canvas.clientHeight}px)`; });
  if (++beat % 3 === 0) for (const r of rows) { const v = clamp(r.turn ? s.neck[r.plus] / MOST[r.plus] : top(r.plus, w) - top(r.minus, w), -1, 1), both = r.turn || r.minus, a = Math.abs(v) * (both ? 50 : 100); r.live.style.left = (both ? (v < 0 ? 50 - a : 50) : 0) + '%'; r.live.style.width = a + '%'; }
}
try {
  if (!navigator.gpu) throw new Error('This browser has no WebGPU. Use a current Chrome, Edge or Safari');
  const size = () => { const k = Math.min(devicePixelRatio, 2); return [Math.round(canvas.clientWidth * k), Math.round(canvas.clientHeight * k)]; }, get = async f => { const r = await fetch(f); if (!r.ok) throw new Error(f + ' is missing'); return r; }; [canvas.width, canvas.height] = size();
  let bin, skin; [her, bin, skin] = await Promise.all([get('./face/her.json').then(r => r.json()), get('./face/her.bin').then(r => r.arrayBuffer()), get('./face/her-skin.jpg').then(r => r.blob()).then(b => createImageBitmap(b, { colorSpaceConversion: 'none' })), init()]); const paper = new OffscreenCanvas(skin.width, skin.height).getContext('2d', { willReadFrequently: true }); paper.drawImage(skin, 0, 0); const wide = skin.width, pixels = new Uint8Array(paper.getImageData(0, 0, wide, skin.height).data.buffer); const block = (n, T) => new T(bin, ...her.blocks[n]);
  view = window.view = await Viewer.open(canvas, block('pos', Float32Array), block('color', Uint8Array), block('tri', Uint16Array), block('edge', Uint16Array), Float32Array.from(her.neck), block('uv', Float32Array), block('same', Uint16Array), pixels, wide, block('hair', Uint8Array)); her.eyes.forEach((e, i) => view.eye(Float32Array.from(e.middle), e.size, e.bulge, e.front, block('ball' + i, Uint16Array), block('lids' + i, Uint16Array))); view.brows(block('brow', Uint8Array), block('browAt', Uint16Array), block('browHold', Float32Array));
  for (const n in her.shapes) { number[n] = view.shape(block('i:' + n, Uint16Array), block('d:' + n, Int16Array), her.shapes[n].scale); names.push(n); } for (const g of Object.values(her.groups)) view.group(...g); view.look(side);
  for (const n in PARTS) { const b = document.createElement('button'); b.textContent = n; b.addEventListener('click', () => choose(n)); $('parts').append(b); } choose(part); she.mood = $('mood').value; buttons(); state('');
  new ResizeObserver(() => { const [w, h] = size(); canvas.width = w; canvas.height = h; view.resize(w, h); }).observe(canvas); requestAnimationFrame(tick);
  // the ghost: her picture over the model, seen from where that picture was taken
  const ghost = await get('./portrait/fit.json').then(r => r.json()), spots = await get('./portrait/points.json').then(r => r.json()), veil = $('ghost'), pick = $('compare'), much = $('much');
  const place = () => {
    const n = pick.value; veil.hidden = much.parentElement.hidden = !n; view.still(new Float32Array(), 0, 0, 0, 0); window.frozen = !!n; if (!n) return; if (side !== 0) document.querySelector('[name=view][value="0"]').click();
    const [x0, y0, x1, y1] = spots.boxes[n], W = canvas.clientWidth, H = canvas.clientHeight, k = Math.min(W / (x1 - x0), H / (y1 - y0)), w = (x1 - x0) * k, h = (y1 - y0) * k, left = (W - w) / 2, top_ = (H - h) / 2; veil.src = `./portrait/views/${n}-red.webp`; Object.assign(veil.style, { left: canvas.offsetLeft + left + 'px', top: canvas.offsetTop + top_ + 'px', width: w + 'px', height: h + 'px', opacity: much.value });
    view.still(Float32Array.from(ghost.views[n]), x0 - left / k, y0 - top_ / k, W / k, H / k);
  };
  pick.addEventListener('change', place); much.addEventListener('input', () => { veil.style.opacity = much.value; }); new ResizeObserver(place).observe(canvas);
  she.findEra().then(e => { if (e) $('era').textContent = `Swahili voice: Era, ${e.voice}`; else if (she.eraNote) console.info('Era: ' + she.eraNote); }, e => console.error(e));
  const file = await she.findVoice(); if (file) { state('Getting the voice ready'); await she.loadVoice(file); ready = true; state(''); } else ready = null;
} catch (e) { console.error(e); state((view ? 'The voice could not start. ' : 'Her face could not load. ') + (e.message || e)); }
