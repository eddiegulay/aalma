"""Pick an invented identity, work out soft shadow per point, and write the head for the page.  python3 build_mesh.py <ict.pkl> <folder> <name> '<json: identity numbers, reshaping>'"""
import sys, json, pickle, numpy as np
pkl, d, name, opt = sys.argv[1:5]; opt = json.loads(opt); D = pickle.load(open(pkl, 'rb')); m = np.load(d + '/mesh.npz'); pv, uv, tri, mat, names = m['pv'], m['uv'], m['tri'], m['mat'], [str(n) for n in m['names']]
v = D['v'].astype(np.float64).copy(); rng = np.random.default_rng(opt.get('seed', 1)); k = opt.get('strength', .8)
for i in range(100): v += D['d'][f'identity{i:03d}'] * float(np.clip(rng.normal(), -1.8, 1.8)) * k * (.6 if i > 40 else 1)
for i, a in opt.get('id', {}).items(): v += D['d'][f'identity{int(i):03d}'] * a
for e, a in opt.get('shape', {}).items(): v += D['d'][e] * a
L = json.load(open('sources/ict-facekit/FaceXModel/vertex_indices.json'))['idx_to_landmark_verts']; L = np.array(L)
if opt.get('even', .6):                                                                                      # nearly, not fully, even on both sides
    b = D['v']; from scipy.spatial import cKDTree; t = cKDTree(b); _, mir = t.query(b * [-1, 1, 1]); dl = v - b; v = b + dl * (1 - .5 * opt.get('even', .6)) + dl[mir] * [-1, 1, 1] * .5 * opt.get('even', .6)
g = lambda c, r: np.exp(-(((v - np.array(c)) / np.array(r)) ** 2).sum(1))[:, None]
def grow(c, r, s): v[:] = v + g(c, r) * (v - np.array(c)) * (np.array(s) - 1)                              # reshape softly about a place
lm = lambda i: v[L[i]].copy(); eyes = [lm([36, 39]).mean(0), lm([42, 45]).mean(0)]; mouth = lm([48, 54]).mean(0); chin = lm(8); nose = lm(30)
for what, a in opt.get('reshape', {}).items():
    if what == 'jaw':  w = np.exp(-((v[:, 1] - chin[1] - 1.2) / 3.4) ** 2) * (v[:, 2] > 0) * (v[:, 1] > chin[1] - 4); v[:, 0] *= 1 - w * (1 - a)
    if what == 'chin': grow(chin + [0, .6, -.6], (2.2, 1.8, 2.6), a)
    if what == 'nose': grow(nose + [0, -.4, -1.2], (1.7, 1.7, 2.2), a)
    if what == 'lips': grow(mouth + [0, 0, .2], (2.7, 1.25, 1.8), a)
    if what == 'eyes':
        for e in eyes: grow(e, (2.0, 1.25, 2.2), a)
    if what == 'cheek':
        for s in (-1, 1): v += g((s * 5.2, .2, 6.2), (1.7, 1.6, 2.4)) * np.array([s * .5, .25, .5]) * a
    if what == 'neck': w = 1 / (1 + np.exp((v[:, 1] + 9.2) * 1.6)) * np.exp(-np.clip(-15 - v[:, 1], 0, 9) ** 2 / 3); v[:, 0] *= 1 - w * (1 - a); v[:, 2] = -1.5 + (v[:, 2] + 1.5) * (1 - w * (1 - a))
    if what == 'brow': v += (g((-3.6, 5.3, 8.6), (2.6, 1.0, 2)) + g((3.6, 5.3, 8.6), (2.6, 1.0, 2))) * np.array([0, .35, -.12]) * a
P = v[pv]; order = np.argsort(mat, kind='stable'); tri, mat = tri[order], mat[order]; groups = {n: [int(np.searchsorted(mat, i)) * 3, int((mat == i).sum()) * 3] for i, n in enumerate(names)}
def normals(v): t = pv[tri]; c = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); n = np.zeros_like(v); [np.add.at(n, t[:, q], c) for q in range(3)]; return n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
N = normals(v)[pv]; solid = tri[(mat <= 1)]
def spread(t):
    a, b, c = P[t[:, 0]], P[t[:, 1]], P[t[:, 2]]; q = np.array([(i, j) for i in range(4) for j in range(4 - i)]) / 3; return (a[:, None] * (1 - q.sum(1))[None, :, None] + b[:, None] * q[None, :, :1] + c[:, None] * q[None, :, 1:]).reshape(-1, 3)
S = spread(solid); occ = np.zeros(len(P)); tot = np.zeros(len(P)); r2 = np.random.default_rng(1); dirs = r2.normal(size=(140, 3)); dirs /= np.linalg.norm(dirs, axis=1)[:, None]; bent = np.zeros((len(P), 3))
for d0 in dirs:
    u = np.cross(d0, [0, 1, .1]); u /= np.linalg.norm(u); R = np.stack([u, np.cross(d0, u), d0]); q = S @ R.T; res = 260; f = lambda z: np.clip(((z + 24) / 48 * res).astype(int), 0, res - 1); dm = np.full((res, res), -99.); np.maximum.at(dm, (f(q[:, 1]), f(q[:, 0])), q[:, 2]); p = (P + N * .12) @ R.T; w = np.clip(N @ d0, 0, 1); ok = p[:, 2] > dm[f(p[:, 1]), f(p[:, 0])] - .22; occ += w * ok; tot += w
ao = np.clip(occ / np.maximum(tot, 1e-6), 0, 1)
from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter
bust = P[np.unique(solid)]; bn = N[np.unique(solid)]; prof = opt.get('top', [[-14.3, 8.0, 4.7, -2.1], [-14.0, 8.3, 4.9, -2.1], [-14.5, 9.7, 5.5, -2.0], [-15.2, 12.4, 6.6, -1.8], [-16.2, 15.4, 7.6, -1.5], [-17.8, 17.9, 8.6, -1.2], [-20.2, 19.4, 9.6, -.8], [-23.5, 19.9, 10.6, -.3], [-28.0, 19.4, 11.4, 0], [-36.0, 18.6, 11.8, 0]])
prof = np.array(prof, float); tt = np.linspace(0, 1, len(prof)); from scipy.interpolate import PchipInterpolator; f = PchipInterpolator(tt, prof); nv, nu = 90, 160; vv = np.linspace(0, 1, nv); rows = f(vv); th = np.linspace(0, 2 * np.pi, nu + 1); ex = np.interp(vv, [0, .3, .6, 1], [2, 2, 2.35, 2.5]); C = np.zeros((nv, nu + 1, 3))
for i in range(nv): y, a, c_, z = rows[i]; ct, sn = np.cos(th), np.sin(th); k = 2 / ex[i]; C[i, :, 0] = a * np.sign(sn) * np.abs(sn) ** k; C[i, :, 2] = z + c_ * np.sign(ct) * np.abs(ct) ** k * (1 - .10 * (ct < 0)); C[i, :, 1] = y - np.clip(ct, 0, 1) * np.interp(vv[i], [0, .12, .3, .55, 1], [2.7, 2.7, 1.9, .5, 0]) + np.clip(-ct, 0, 1) * np.interp(vv[i], [0, .3, .5], [1.0, .5, 0])
Q = C.reshape(-1, 3); kt = cKDTree(bust)
for _ in range(8):
    di, ii = kt.query(Q, k=3); sg = ((Q[:, None] - bust[ii]) * bn[ii]).sum(2).mean(1); push = np.clip(np.interp(np.arange(len(Q)) // (nu + 1), [0, 5, 14], [.12, .16, .38]) - sg, 0, .7) * (di[:, 0] < 4); Q = Q + bn[ii].mean(1) * push[:, None]; near = np.interp(np.arange(len(Q)) // (nu + 1), [0, 4, 9], [1, .8, 0]) * (di[:, 0] < 2.2) * np.clip(sg - .14, 0, 1.5) * .6; Q = Q - bn[ii].mean(1) * near[:, None]
mv = (Q - C.reshape(-1, 3)).reshape(nv, nu + 1, 3)[:, :-1]; mv = np.stack([gaussian_filter(mv[..., q], (2.2, 3.0), mode=('nearest', 'wrap')) for q in range(3)], -1); C[:, :-1] += mv; C[:, -1] = C[:, 0]; rr = np.random.default_rng(3); fold = gaussian_filter(rr.normal(size=(nv, nu)), (11, 5), mode=('nearest', 'wrap')); fold /= fold.std(); fold = np.concatenate([fold, fold[:, :1]], 1) * np.interp(vv, [0, .12, .4, 1], [0, .02, .20, .34])[:, None]; rd = C - np.array([0, 0, 0]) ; rd[..., 1] = 0; rd /= np.linalg.norm(rd, axis=2, keepdims=True) + 1e-6; C = C + rd * fold[..., None]; C[:, -1] = C[:, 0]
gu = np.gradient(C, axis=1); gu[:, 0] = gu[:, -1] = (C[:, 1] - C[:, -2]) / 2; gv = np.gradient(C, axis=0); cn = np.cross(gv, gu); cn /= np.linalg.norm(cn, axis=2, keepdims=True) + 1e-9; cn *= np.sign((cn * rd).sum(2).mean()); ci = np.arange(nv * (nu + 1)).reshape(nv, nu + 1); ct_ = np.stack([np.stack([ci[:-1, :-1], ci[1:, :-1], ci[1:, 1:]], -1), np.stack([ci[:-1, :-1], ci[1:, 1:], ci[:-1, 1:]], -1)], 2).reshape(-1, 3)
cuv = np.stack(np.meshgrid(np.arange(nu + 1) / nu, vv), -1); cao = np.interp(vv, [0, .06, .2, 1], [.55, .8, 1, .9])[:, None].repeat(nu + 1, 1)
# how far any place near the head is from the skin, for the hair to rest on: a small grid, in hundredths of a centimetre
ng, lo, st = 56, np.array([-20., -24., -20.]), .72; gx = np.stack(np.meshgrid(*[lo[q] + st * np.arange(ng) for q in range(3)], indexing='ij'), -1).reshape(-1, 3); SP = np.vstack([bust, C[2:].reshape(-1, 3)]); SN = np.vstack([bn, cn[2:].reshape(-1, 3)]); di, ii = cKDTree(SP).query(gx, k=4)
sg = ((gx[:, None] - SP[ii]) * SN[ii]).sum(2).mean(1); sdf = np.where(np.abs(sg) < di[:, 0], np.sign(sg) * di[:, 0], sg); sdf = gaussian_filter(sdf.reshape(ng, ng, ng), .6)
CL = dict(topPos=C.astype(np.float32).ravel(), topNor=cn.astype(np.float32).ravel(), topUv=cuv.astype(np.float32).ravel(), topAo=cao.astype(np.float32).ravel(), topTri=ct_.astype(np.uint16).ravel())
ev = {n: x for n, x in D['d'].items() if not n.startswith('identity')}; blob, B, off = [], {}, 0
def add(n, a):
    global off
    q = a.tobytes(); q += b'\0' * (-len(q) % 4); B[n] = [off, int(a.size), a.dtype.name]; blob.append(q); off += len(q)
add('pos', P.astype(np.float32).ravel()); add('uv', uv.astype(np.float32).ravel()); add('tri', tri.astype(np.uint16).ravel()); add('ao', ao.astype(np.float32)); add('pv', pv.astype(np.uint16))
for n, x in ev.items(): y = x[pv]; at = np.nonzero(np.abs(y).max(1) > .002)[0]; add('i:' + n, at.astype(np.uint16)); add('d:' + n, y[at].astype(np.float32).ravel())
[add(n, a) for n, a in CL.items()]; add('field', np.clip(sdf * 100, -3e4, 3e4).astype(np.int16).ravel()); first = {}; [first.setdefault(int(a), i) for i, a in enumerate(pv)]
open(f'{d}/{name}.bin', 'wb').write(b''.join(blob)); json.dump(dict(blocks=B, groups=groups, shapes=list(ev), marks=[first[i] for i in L], count=len(P), field=[ng, *lo.tolist(), st]), open(f'{d}/{name}.json', 'w')); print(name, off, groups)
