"""Spread each expression over the skin around it:  python3 tools/spread.py models/head
In the head as it came, a brow raise moved a small patch and stopped sharply at its edge. Here the strongest part of
each movement stays as it was, the far edge stays still, and the skin between is solved as an even stretch."""
import json, sys, numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix, diags
from scipy.sparse.linalg import splu
D = sys.argv[1]; meta = json.load(open(D + '/head.json')); raw = open(D + '/head.bin', 'rb').read(); T = dict(float32=np.float32, int16=np.int16, uint16=np.uint16)
get = lambda n: np.frombuffer(raw, T[meta['blocks'][n]['type']], meta['blocks'][n]['length'], meta['blocks'][n]['offset'])
P = get('surface').reshape(-1, 3); part = get('part'); n = len(P); field = {}
for s in meta['shapes']:
    b = meta['blocks']['d:' + s]; f = np.zeros((n, 3)); f[get('i:' + s)] = get('d:' + s).reshape(-1, 3) * b['scale'] / 32767; field[s] = f
skin = np.nonzero((part == 0) & (P[:, 1] > 1.56))[0]; S = P[skin]; tree = cKDTree(S); d, j = tree.query(S, 9); ok = (d > 0) & (d < .013); i = np.repeat(np.arange(len(S)), 9)[ok.ravel()]; q = j.ravel()[ok.ravel()]; w = 1 / np.maximum(d.ravel()[ok.ravel()], 4e-4)
W = coo_matrix((w, (i, q)), (len(S), len(S))).tocsr(); W = W.maximum(W.T); L = diags(np.asarray(W.sum(1)).ravel()) - W
lid = np.maximum(np.linalg.norm(field['eyeBlinkLeft'], axis=1), np.linalg.norm(field['eyeBlinkRight'], axis=1))[skin] > .0022
lips = (np.abs(S[:, 0]) < .027) & (S[:, 1] > 1.613) & (S[:, 1] < 1.637)
RULE = [('browInnerUp', .042, .75), ('browOuterUp', .042, .75), ('browDown', .032, .7), ('cheekSquint', .024, .62), ('mouthSmile', .024, .66), ('mouthDimple', .022, .66), ('mouthFrown', .020, .66), ('mouthStretch', .020, .66), ('noseSneer', .018, .62), ('cheekPuff', .022, .7), ('eyeSquint', .014, .6)]   # shape, how far it reaches, the share of the peak that counts as its core
for s in meta['shapes']:
    r = next((r for r in RULE if s.startswith(r[0])), None)
    if not r: continue
    f = field[s][skin]; m = np.linalg.norm(f, axis=1); core = m > r[2] * m.max(); away, _ = cKDTree(S[core]).query(S); keep = lips | (lid & (not s.startswith('eye')))
    fixed = core | (away > r[1]) | keep; free = ~fixed; val = np.where((core | keep)[:, None], f, 0); A = L[free][:, free].tocsc(); b = -L[free][:, fixed] @ val[fixed]; g = val.copy(); g[free] = splu(A).solve(np.asarray(b))
    mg = np.linalg.norm(g, axis=1); more = free & (mg > m); k = np.clip((mg - m) / (.0004 + .0 * mg), 0, 1)[:, None]; g2 = np.where(more[:, None], f + (g - f) * k, f)
    # soften the seam: a few rounds of averaging outside the core
    deg = np.asarray(W.sum(1)).ravel()[:, None]
    for _ in range(6): g2 = np.where(free[:, None], .5 * g2 + .5 * (W @ g2) / deg, g2)
    st = lambda a: np.percentile(np.linalg.norm(a[i] - a[q], axis=1) / np.maximum(d.ravel()[ok.ravel()], .001), 99.8); field[s][skin] = g2
    print(f'{s:16s} skin moved over 0.5 mm: {int((m > .0005).sum()):5d} -> {int((np.linalg.norm(g2, axis=1) > .0005).sum()):5d} points   sharpest stretch {st(f):.2f} -> {st(g2):.2f}')
blocks, parts, off = {}, [], 0
def add(name, a, scale=None):
    global off
    x = a.tobytes(); x += b'\0' * (-len(x) % 4); blocks[name] = dict(type=str(a.dtype), offset=off, length=int(a.size), **({'scale': scale} if scale is not None else {})); parts.append(x); off += len(x)
for k, b in meta['blocks'].items():
    if k[:2] not in ('i:', 'd:'): add(k, get(k), b.get('scale'))
for s in meta['shapes']:
    f = field[s]; ix = np.nonzero(np.abs(f).max(1) > 6e-5)[0]; sc = float(np.abs(f).max()); add('i:' + s, ix.astype(np.uint16)); add('d:' + s, np.round(f[ix] / sc * 32767).astype(np.int16), sc)
meta['blocks'] = blocks; out = sys.argv[2] if len(sys.argv) > 2 else D; open(out + '/head.bin', 'wb').write(b''.join(parts)); json.dump(meta, open(out + '/head.json', 'w')); print('file', off)
