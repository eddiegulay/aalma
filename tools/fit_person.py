"""Shapes the head to the person in the picture:  python3 tools/fit_person.py sources/ict-facekit/FaceXModel portrait
Reads portrait/points.json and writes portrait/fit.json: how much of each FaceKit identity shape she is, and where the camera stood for each view. Needs numpy."""
import sys, json, glob, os, numpy as np
P = lambda f: np.array([l.split()[1:4] for l in open(f) if l.startswith('v ')], np.float64)
PRIOR = float(os.environ.get('PRIOR', 2))   # how strongly she is kept an ordinary head: too low, and the shapes grow wild between the marked points
FAR = 150.   # cm from the camera to her head: a long lens
def spin(r):
    (a, b, c), (d, e, f) = np.cos(r), np.sin(r); return np.array([[c, -f, 0], [f, c, 0], [0, 0, 1]]) @ np.array([[b, 0, e], [0, 1, 0], [-e, 0, b]]) @ np.array([[1, 0, 0], [0, a, -d], [0, d, a]])
def see(X, q):   # points on the head -> pixels, and how near each is. The last number is how much this view was drawn too narrow: the picture's views are not quite one head
    Y = X @ spin(q[:3]).T; z = np.exp(q[5]) * FAR / (FAR - Y[:, 2]); return np.stack([q[3] * 1000 + Y[:, 0] * z * np.exp(q[6]), q[4] * 1000 - Y[:, 1] * z], 1), Y[:, 2]
def ears(v, face):   # the ear points: FaceKit marks none. Depth and height on its plain head
    o = {}
    for n, z, y in (('Top', -.2, 3.55), ('Back', -1.6, 1.9), ('Lobe', 1.3, -1.95), ('Join', 2.1, -1.4), ('Notch', 1.5, -.1)):
        for s, side in (('ear', -1), ('earL', 1)): d = np.hypot(v[:, 2] - z, v[:, 1] - y) - .12 * np.clip(v[:, 0] * side, 0, 9) + 99 * (~face | (v[:, 0] * side < 5)); o[s + n] = int(np.argmin(d))
    return o
def mirror(base): return np.concatenate([np.argmin(((base[i:i + 400, None] * [-1, 1, 1] - base[None]) ** 2).sum(2), 1) for i in range(0, len(base), 400)])
if __name__ == '__main__':
    src, who = sys.argv[1:3]; base = P(src + '/generic_neutral_mesh.obj'); mir = mirror(base); N = 18460; M = json.load(open(who + '/points.json')); L = json.load(open(src + '/vertex_indices.json'))['idx_to_landmark_verts']
    first = [l for l in open(src + '/generic_neutral_mesh.obj') if l[:2] in ('us', 'f ')]; end = [i for i, l in enumerate(first) if l[0] == 'u'][1]; face = np.zeros(len(base), bool); face[[int(c.split('/')[0]) - 1 for l in first[1:end] for c in l.split()[1:]]] = True
    E = ears(base, face); idx = lambda k: L[int(k)] if k.isdigit() else E[k]
    names = [f'identity{i:03d}' for i in range(100)]; files = [f for f in sorted(glob.glob(src + '/identity*.obj'))]; Si = np.stack([P(f) - base for f in files]); Si = (Si + Si[:, mir] * [-1, 1, 1]) / 2; v0 = (base + base[mir] * [-1, 1, 1]) / 2
    views = ['front', 'half', 'side']; at = [np.array([idx(k) for k in M[n]]) for n in views]; to = [np.array(list(M[n].values()), float) for n in views]; w = [np.array([.35 if k.isdigit() and int(k) < 27 else .5 if k[0] == 'e' else 1 for k in M[n]]) for n in views]
    jaw = np.nonzero(face & (np.abs(v0[:, 0]) > 3.5) & (v0[:, 1] < -2.2) & (v0[:, 1] > -7) & (v0[:, 2] > 2.5))[0]; low = np.nonzero(face & (np.abs(v0[:, 0]) < 1) & (v0[:, 2] > 8) & (v0[:, 1] < -6))[0]; n = len(Si)
    mm = 6.2   # pixels in a millimetre, near enough
    def err(q):
        c = q[:n]; out = [c * PRIOR]; sh = lambda i: v0[i] + np.tensordot(c, Si[:, i], 1)
        for k in range(3): p, _ = see(sh(at[k]), q[n + 7 * k:n + 7 * k + 7]); out.append([q[n + 7 * k + 6] * (999, 60, 4)[k], (q[n + 7 * k + 1] - (0, .4, 1.02)[k]) * (0, 0, 25)[k]]); out.append(((p - to[k]) / mm * w[k][:, None]).ravel())
        p, _ = see(sh(jaw), q[n:n + 7])
        for y, a, b in M['sides']: near = np.exp(-((p[:, 1] - y) / 12) ** 2); left = p[:, 0] < M['chin'][0]; soft = lambda s, x: (lambda e: (x * e).sum() / e.sum())(near * (left == (s < 0)) * np.exp(np.clip(s * (x - M['chin'][0]) / 4, 0, 400) - 90)); out.append(np.array([soft(-1, p[:, 0]) - a, soft(1, p[:, 0]) - b]) / mm * .8)
        p, _ = see(sh(low), q[n:n + 7]); out.append([(p[:, 1].max() - M['chin'][1]) / mm]); return np.concatenate(out)
    q = np.zeros(n + 21); s = np.log(62.)
    for k, (turn, x) in enumerate(((0, 2.88), (.5, 1.95), (1.05, .8))): q[n + 7 * k:n + 7 * k + 7] = [0, turn, 0, x, .97, s, 0]
    lam = 1.; e = err(q); best = e @ e
    for it in range(60):
        J = np.stack([(err(q + d) - e) / 1e-4 for d in np.eye(len(q)) * 1e-4], 1); A = J.T @ J; g = J.T @ e; was = best
        for _ in range(8):
            t = q - np.linalg.solve(A + lam * np.diag(np.diag(A) + 1e-6), g); f = err(t)
            if f @ f < best: q, e, best, lam = t, f, f @ f, lam * .3; break
            lam *= 4
        if was - best < 1e-4 * best: break
    c = q[:n]; v = v0 + np.tensordot(c, Si, 1); cams = {}
    for k, name in enumerate(views): p, _ = see(v[at[k]], q[n + 7 * k:n + 7 * k + 7]); d = np.hypot(*(p - to[k]).T) / mm; cams[name] = q[n + 7 * k:n + 7 * k + 7].round(6).tolist(); print(name, 'turned', np.degrees(q[n + 7 * k:n + 7 * k + 3]).round(1), 'narrower', round(float(1 - np.exp(q[n + 7 * k + 6])), 2), 'off by mm: middle', np.median(d).round(1), 'worst', [(list(M[name])[i], round(float(d[i]), 1)) for i in np.argsort(-d)[:4]])
    print('strongest shapes', np.abs(c).max().round(2), 'rounds', it + 1, 'jaw, chin', err(q)[-7:].round(1)); json.dump(dict(identity=c.round(4).tolist(), views=cams, ears=E), open(who + '/fit.json', 'w'))
