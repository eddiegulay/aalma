"""Pack a LAM head (skin.glb, offset.ply) into one small file the page can read.
   python3 pack_head.py <folder of the unzipped LAM head> <output folder>"""
import sys, os, json, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lamio import load
src, out = sys.argv[1:3]
r = load(src); g = r['g']; n = len(g); nodes = r['j']['nodes']
jn = [nodes[k]['name'] for k in r['joints']]
piv = {jn[i]: np.linalg.inv(r['ibm'][i].T.astype(float))[:3, 3].tolist() for i in range(len(jn))}
W = np.zeros((n, len(jn)), np.float32)
for k in range(4): np.add.at(W, (np.arange(n), r['J'][:, k]), r['W'][:, k])
W /= W.sum(1, keepdims=True)
head = W[:, jn.index('head')]; neck = head + W[:, jn.index('neckUpper')] + W[:, jn.index('neckLower')]
q = g[:, 13:17] / np.linalg.norm(g[:, 13:17], axis=1, keepdims=True)
parts, blocks, off = [], {}, 0
def add(name, a, scale=None):
    global off
    b = a.tobytes(); b += b'\0' * (-len(b) % 4); blocks[name] = dict(offset=off, length=int(a.size), type=a.dtype.name, **({'scale': scale} if scale else {})); parts.append(b); off += len(b)
# ---- the inside of the mouth: these heads come with teeth but only a see-through grey behind them.
# Add a dark back wall and a tongue. Each new point follows the jaw by the share in `low` (0 = skull, 1 = jaw).
ix = {k: i for i, k in enumerate(r['names'])}
p0 = r['pos'] + g[:, :3]; lum = g[:, 6:9].mean(1); sat = np.ptp(g[:, 6:9], 1)
box = (np.abs(p0[:, 0]) < .012) & (p0[:, 1] > 1.612) & (p0[:, 1] < 1.64) & (r['pos'][:, 2] > .08)
jaw_y = r['tg'][ix['jawOpen']][:, 1]
teeth = box & (sat < .2) & (lum > .8) & (jaw_y < -.02)
line = float(np.median(p0[teeth, 1])) + .001 if teeth.sum() > 5 else 1.625
red = (g[:, 6] - g[:, 7] > .25) & (np.abs(p0[:, 0]) < .012) & (r['pos'][:, 2] > .09)
upper = red & (np.abs(jaw_y) < .002) & (p0[:, 1] > line - .002) & (p0[:, 1] < line + .012)
lower = red & (jaw_y < -.02) & (p0[:, 1] > line - .012) & (p0[:, 1] < line + .003)
print('lip points', upper.sum(), lower.sum())
gap = (np.abs(p0[:, 0]) < .022) & (p0[:, 1] > line - .012) & (p0[:, 1] < line + .012) & (r['pos'][:, 2] > .07) & (g[:, 8] > g[:, 6] - .06) & (lum < .7)                 # bluish grey behind the teeth: make it warm and dark
g[gap, 6:9] = lum[gap, None] * np.array([.75, .30, .28])
new = []
def blob(x, y, z, sx, sy, sz, col, op, low): new.append((x, y, z, sx, sy, sz, *col, op, low))
for u in np.linspace(0, 1, 11):                      # back wall. Flat while the lips are shut, then opens with them like a lens
    for x in np.linspace(-.017, .017, 11):
        lens = 1 - (x / .021) ** 2
        blob(x, line + (.5 - u) * .003 * lens, .072 - 14 * x * x, .0022, .0014, .0015, (.15, .045, .042), .9, .5 + (u - .5) * lens)
for z in np.linspace(.0735, .0835, 5):               # tongue, riding a little above the floor of the mouth
    for x in np.linspace(-.0105, .0105, 9):
        edge = 1 - (x / .0125) ** 2; f = (z - .0735) / .010
        shade = (.5 + .5 * f) * (.75 + .25 * edge) * (.88 if abs(x) < .001 else 1)
        blob(x, line - .0015, z - 10 * x * x, .0021, .0016, .002, (.62 * shade, .27 * shade, .27 * shade), .9, .62 + .16 * f - .10 * edge)
new = np.array(new, np.float32); m = len(new); base_n = n; T = r['tg']
mu, ml = T[:, upper].mean(1), T[:, lower].mean(1)    # how the upper and the lower lip move, for each face shape
r['tg'] = np.concatenate([T, mu[:, None] * (1 - new[:, 10])[None, :, None] + ml[:, None] * new[:, 10][None, :, None]], 1)
is_tongue = np.arange(m) >= 121; f = np.clip((new[:, 2] + 10 * new[:, 0] ** 2 - .0735) / .010, 0, 1) * is_tongue   # 0 at the back, 1 at the tip
for nm, dy, dz in [('tongueUp', .0075 * f ** 2, .001 * f), ('tongueOut', .0035 * f, .0125 * f), ('tongueBack', .006 * (1 - f) * is_tongue, -.002 * f)]:
    d = np.zeros((1, base_n + m, 3), np.float32); d[0, base_n:, 1] = dy; d[0, base_n:, 2] = dz; r['tg'] = np.concatenate([r['tg'], d]); r['names'].append(nm)
r['pos'] = np.vstack([r['pos'], new[:, :3]]); G = np.zeros((m, 17), np.float32)
G[:, 6:9] = new[:, 6:9]; G[:, 9] = np.log(new[:, 9] / (1 - new[:, 9])); G[:, 10:13] = np.log(new[:, 3:6]); G[:, 13] = 1
g = np.vstack([g, G]); q = np.vstack([q, G[:, 13:17]]); head = np.append(head, np.ones(m, np.float32)); neck = np.append(neck, np.ones(m, np.float32)); base = n; n += m
print('mouth line', line, 'added', m)
# ---- faint stray blobs floating beside the head show as smudges on a plain wall: drop them
far = np.linalg.norm(g[:, :3], axis=1) > .03; stray = far & (1 / (1 + np.exp(-g[:, 9])) < .25) & (np.exp(g[:, 10:13]).max(1) > .0085); g[stray, 9] = -20
print('stray blobs hidden', int(stray.sum()))
add('surface', r['pos'].astype(np.float32)); add('offset', g[:, :3].astype(np.float32))
add('quat', np.round(q * 32767).astype(np.int16)); add('scale', np.exp(g[:, 10:13]).astype(np.float32))
add('color', np.round(np.clip(g[:, 6:9], 0, 1) * 65535).astype(np.uint16)); add('opacity', np.round(65535 / (1 + np.exp(-g[:, 9]))).astype(np.uint16))
add('headWeight', np.round(head * 65535).astype(np.uint16)); add('neckWeight', np.round(np.clip(neck, 0, 1) * 65535).astype(np.uint16))
# which points belong to the eyeballs (separate pieces of the mesh): 1 = the person's left eye, 2 = right, 3 = inside of the mouth
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
f = r['idx']; e = np.vstack([f[:, :2], f[:, 1:]]); _, lab = connected_components(coo_matrix((np.ones(len(e)), e.T), (base, base)), False)
part = np.zeros(n, np.uint16)
part[base:] = 3
for c in np.unique(lab):
    sel = np.nonzero(lab == c)[0]
    if len(sel) < 5000: part[sel] = 1 if r['pos'][sel, 0].mean() > 0 else 2
add('part', part)
# ---- the blueprint: the coarse net of the face, the profile down the middle, and the points a person can hold
CO = 5023                                            # the head's own points; the rest were added halfway between them
S = r['pos'][:CO]; ends = {}
for tri in f:
    for q in range(3):
        a, b2 = int(tri[q]), int(tri[(q + 1) % 3])
        if (a < CO) != (b2 < CO): ends.setdefault(max(a, b2), set()).add(min(a, b2))
front = (S[:, 2] > .012) & (S[:, 1] > 1.575) & (part[:CO] == 0) | (part[:CO] > 0) & (S[:, 2] > .0665)
inner = (np.abs(S[:, 0]) < .03) & (S[:, 1] > 1.60) & (S[:, 1] < 1.64) & (S[:, 2] < .078)
net = sorted({tuple(sorted(e)) for e in ends.values() if len(e) == 2 and all(front[list(e)]) and not any(inner[list(e)])})
JW = r['tg'][ix['jawOpen'], :CO, 1]; mid = np.nonzero((np.abs(S[:, 0]) < .0012) & (S[:, 2] > .02) & (part[:CO] == 0))[0]
top = [i for i in mid if JW[i] > -.005 and S[i, 1] > 1.6262 and (S[i, 1] > 1.641 or S[i, 2] > .0935)]
low = [i for i in mid if S[i, 1] < 1.6285 and (JW[i] < -.005 or S[i, 1] < 1.575) and (S[i, 1] < 1.612 or S[i, 2] > .092)]
top.sort(key=lambda i: -S[i, 1]); low.sort(key=lambda i: -S[i, 1])
low += [i for i in low[:0]]
def close(x, y, away=.006, by=None):                 # the front point nearest a spot, or the one a shape moves most near it
    d = np.hypot(S[:, 0] - x, S[:, 1] - y); ok = (d < away) & (S[:, 2] > .02) & (part[:CO] == 0) & ~inner
    if by: return int(np.argmax(np.where(ok, np.linalg.norm(r['tg'][ix[by], :CO], axis=1), -1)))
    return int(np.argmin(np.where(ok, d - S[:, 2] * .15, 9)))
marks = {}
for side, k in (('Left', 1), ('Right', -1)):         # the person's own left is on the right of the picture
    for nm, x, y, by in [('browIn', .016, 1.711, None), ('brow', .036, 1.7157, None), ('browOut', .054, 1.709, None), ('lidUp', .0326, 1.699, 'eyeBlink' + side), ('lidLow', .0326, 1.6864, 'eyeSquint' + side),
                         ('nose', .0119, 1.6564, None), ('cheek', .040, 1.649, None), ('corner', .0229, 1.6262, None), ('lipUp', .0106, 1.6305, None), ('lipLow', .0106, 1.6205, None), ('jaw', .0487, 1.6047, None)]:
        marks[nm + side] = close(k * x, y, .008, by)
    e = np.nonzero(part[:CO] == (1 if k > 0 else 2))[0]; marks['eye' + side] = int(e[np.argmax(S[e, 2])])
for nm, x, y in [('lipTop', 0, 1.631), ('lipBottom', 0, 1.6195), ('chin', 0, 1.5915), ('noseTip', 0, 1.663), ('forehead', 0, 1.742)]: marks[nm] = close(x, y)
print('net', len(net), 'profile', len(top), len(low), {k: S[v].round(4).tolist() for k, v in marks.items() if 'Left' in k or v in top + low})
add('net', np.array(net, np.uint16).ravel()); add('profileTop', np.array(top, np.uint16)); add('profileLow', np.array(low, np.uint16))
shapes = []
for name, t in zip(r['names'], r['tg']):
    ix = np.nonzero(np.abs(t).max(1) > 2e-5)[0]; s = float(np.abs(t).max())
    add('i:' + name, ix.astype(np.uint16)); add('d:' + name, np.round(t[ix] / s * 32767).astype(np.int16), s); shapes.append(name)
os.makedirs(out, exist_ok=True); open(out + '/head.bin', 'wb').write(b''.join(parts))
json.dump(dict(count=n, shapes=shapes, marks=marks, pivots={k: piv[k] for k in ('head', 'neckLower', 'neckUpper', 'chestUpper')}, blocks=blocks), open(out + '/head.json', 'w'))
print(n, off, {k: np.round(v, 3).tolist() for k, v in piv.items() if k in ('head', 'neckLower', 'neckUpper', 'chestUpper')}, 'head w', head.mean(), 'neck w', neck.mean())
