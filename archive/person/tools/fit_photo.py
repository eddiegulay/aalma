"""Shape the 3D head to one front picture of an invented person, then lay the picture on it.
   python3 fit_photo.py <folder> <picture> <name> '<json: dist, prior>'"""
import sys, os, json, pickle, numpy as np; sys.path.insert(0, 'person/tools'); from face_points import run
from PIL import Image; from scipy.optimize import least_squares; from scipy.interpolate import RBFInterpolator
W, pic, name = sys.argv[1:4]; opt = json.loads(sys.argv[4]) if len(sys.argv) > 4 else {}
def find(a, b):
    for _ in range(4): P = run(a, b)[1](468, 0, 3); b = (P[:, 0].mean(), (P[:, 1].min() + P[:, 1].max()) / 2, 1.45 * np.ptp(P[:, 1]))
    return np.mean([run(a, (b[0] + dx, b[1] + dy, b[2] * s))[1](468, 0, 3) for dx, dy, s in ((0, 0, 1), (b[2] * .01, b[2] * .006, 1.03), (-b[2] * .01, -b[2] * .006, .97), (b[2] * .006, -b[2] * .01, 1.06), (-b[2] * .006, b[2] * .01, .94))], 0)[:, :2]
def anchors():   # where each of the 468 points sits on the head's own surface, once
    f = W + '/anchors.npz'
    if os.path.exists(f): z = np.load(f); return z['i'], z['tri'], z['bary']
    ref = np.asarray(Image.open('work/base.jpg').convert('RGB')) / 255.; Pr = find(ref, (500, 520, 700)); J = json.load(open(W + '/base.json')); B = open(W + '/base.bin', 'rb').read(); g = lambda n: np.frombuffer(B, J['blocks'][n][2], J['blocks'][n][1], J['blocks'][n][0]); V = g('pos').reshape(-1, 3); pv = g('pv').astype(int); f0, fn = J['groups']['M_Face']; T = g('tri').reshape(-1, 3)[f0 // 3:(f0 + fn) // 3].astype(int)
    t = 1 / np.tan(np.radians(14) / 2); w = 120 - V[:, 2]; Q = np.stack([500 + V[:, 0] * t / w * 500, 500 - (V[:, 1] - .5) * t / w * 500], 1); A, C, D = Q[T[:, 0]], Q[T[:, 1]], Q[T[:, 2]]; cr = lambda a, b: a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]; ar = cr(C - A, D - A); Z = V[T][:, :, 2].mean(1); I, Tr, Ba = [], [], []
    for i, p in enumerate(Pr):
        a = cr(C - p, D - p) / ar; b = cr(D - p, A - p) / ar; c = 1 - a - b; ok = (a > -1e-3) & (b > -1e-3) & (c > -1e-3) & (ar < 0)
        if ok.any(): k = np.nonzero(ok)[0][np.argmax(Z[ok])]; I.append(i); Tr.append(pv[T[k]]); Ba.append([a[k], b[k], c[k]])
    np.savez(f, i=I, tri=Tr, bary=Ba); return map(np.array, (I, Tr, Ba))
I, Tr, Ba = anchors(); D = pickle.load(open('work/ict.pkl', 'rb')); v = D['v'].astype(np.float64); img = np.asarray(Image.open(pic).convert('RGB')) / 255.; Hh, Ww = img.shape[:2]; P = find(img, tuple(opt.get('box', (Ww / 2, Hh * .5, Hh * .7))))[I]
ids = [k for k in sorted(D['d']) if k.startswith('identity')]; expr = ['browInnerUp_L', 'browInnerUp_R', 'browDown_L', 'browDown_R', 'eyeBlink_L', 'eyeBlink_R', 'eyeWide_L', 'eyeWide_R', 'mouthSmile_L', 'mouthSmile_R', 'jawOpen', 'mouthClose', 'mouthPucker', 'mouthFrown_L', 'mouthFrown_R']; expr = [e for e in expr if e in D['d']]; pick = lambda a: (a[Tr] * Ba[..., None]).sum(1)
S0 = pick(v); Si = np.stack([pick(D['d'][k].astype(np.float64)) for k in ids], -1); Se = np.stack([pick(D['d'][k].astype(np.float64)) for k in expr], -1); n1, n2 = len(ids), len(expr); dist = opt.get('dist', 165.); side = np.clip(np.abs(S0[:, 0]) / 7.4, 0, 1); wt = 1 - .75 * side ** 4   # points on the edge of the face slide as it turns, so they count less
def rot(r): cx, sx, cy, sy, cz, sz = np.cos(r[0]), np.sin(r[0]), np.cos(r[1]), np.sin(r[1]), np.cos(r[2]), np.sin(r[2]); return np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
def see(S, q): X = S @ rot(q[:3]).T; f = np.exp(q[5]); z = dist / (dist - X[:, 2]); return np.stack([q[3] * 100 + X[:, 0] * z * f, q[4] * 100 - X[:, 1] * z * f], 1)
f0 = np.ptp(P[:, 1]) / np.ptp(S0[:, 1]); q0 = np.r_[0, 0, 0, P[:, 0].mean() / 100, (P[:, 1].mean() + S0[:, 1].mean() * f0) / 100, np.log(f0), np.zeros(n1 + n2)]; lam = opt.get('prior', .35); px = f0 * .1                                     # one unit: a millimetre on the face
def err(q): S = S0 + Si @ q[6:6 + n1] + Se @ q[6 + n1:]; return np.r_[((see(S, q) - P) / px * wt[:, None]).ravel(), q[6:6 + n1] * lam * 3, q[6 + n1:] * 12, np.minimum(q[6 + n1:], 0) * 60]
r = least_squares(err, q0, x_scale='jac', max_nfev=60); q = r.x; ci, ce = q[6:6 + n1], q[6 + n1:]; S = S0 + Si @ ci + Se @ ce; e = np.linalg.norm(see(S, q) - P, axis=1) / px; print('off by', round(float(np.average(e, weights=wt)), 2), 'mm on average; turned', np.degrees(q[:3]).round(1), 'expression', {k: round(float(c), 2) for k, c in zip(expr, ce) if abs(c) > .08})
nv = v + sum(D['d'][k] * c for k, c in zip(ids, ci))
# what the shapes could not reach, moved softly, on the front of the face only
gap = (P - see(S, q)) / np.exp(q[5]) * np.array([1, -1]); gap = np.c_[gap, np.zeros(len(gap))] @ rot(q[:3]); _, k = np.unique(S0.round(3), axis=0, return_index=True); f = RBFInterpolator(S0[k], gap[k] * wt[k, None], kernel='thin_plate_spline', smoothing=opt.get('soft', 6.)); front = v[:, 2] > 1.5; w = np.clip((v[:, 2] - 1.5) / 4, 0, 1) * np.clip((9.2 - np.abs(v[:, 0])) / 1.6, 0, 1) * np.clip((v[:, 1] + 10.5) / 2.5, 0, 1) * np.clip((12.5 - v[:, 1]) / 3, 0, 1); mv = np.zeros_like(nv); mv[front] = f(v[front]); nv = nv + np.clip(mv, -.8, .8) * w[:, None]
np.savez(f'{W}/{name}_fit.npz', v=nv, q=q, ci=ci, ce=ce, expr=np.array(expr), P=P, I=I, dist=dist, size=[Ww, Hh]); print('kept', name)
