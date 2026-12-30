"""Builds her head from ICT FaceKit:  python3 tools/build_face.py sources/ict-facekit/FaceXModel face
her.bin: blocks listed in her.json. Centimetres, y up, she looks along +z, her left is +x. Needs numpy."""
import sys, json, glob, os, numpy as np
src, out = sys.argv[1:3]; WHO = dict(seed=25, strength=.5)   # which invented person: the mix of FaceKit's identity shapes
P = lambda f: np.array([l.split()[1:4] for l in open(f) if l.startswith('v ')], np.float64)
faces, mats, names = [], [], []
for l in open(src + '/generic_neutral_mesh.obj'):
    if l.startswith('usemtl'): names.append(l.split()[1][2:])
    elif l.startswith('f '): faces.append([int(c.split('/')[0]) - 1 for c in l.split()[1:]]); mats.append(len(names) - 1)
mats = np.array(mats); base = P(src + '/generic_neutral_mesh.obj'); v = base.copy(); rng = np.random.default_rng(WHO['seed']); D = {}
for f in sorted(glob.glob(src + '/*.obj')):
    n = os.path.basename(f)[:-4]
    if n.startswith('identity'):
        i = int(n[8:]); a = np.random.default_rng([WHO['seed'], i]).normal(); v += (P(f) - base) * np.clip(a, -1.8, 1.8) * WHO['strength'] * (.6 if i > 40 else 1)
    elif n != 'generic_neutral_mesh': D[n.replace('_L', 'Left').replace('_R', 'Right')] = P(f) - base
# nearly even on both sides, as faces are
mir = np.concatenate([np.argmin(((base[i:i + 400, None] * [-1, 1, 1] - base[None]) ** 2).sum(2), 1) for i in range(0, len(base), 400)]); dl = v - base; v = base + .75 * dl + .25 * dl[mir] * [-1, 1, 1]
L = np.array(json.load(open(src + '/vertex_indices.json'))['idx_to_landmark_verts']); lm = lambda *i: v[L[list(i)]].mean(0)
near = lambda c, r: np.exp(-(((v - np.array(c)) / np.array(r)) ** 2).sum(1))[:, None]
def grow(c, r, s): v[:] = v + near(c, r) * (v - np.array(c)) * (np.array(s) - 1)
# softer jaw and chin, slimmer neck and nose, fuller lips, slightly larger eyes, a flatter brow ridge: what tells a woman's head from a man's
chin, nose, mouth = lm(8), lm(30), lm(48, 54)
v[:, 0] *= 1 - .07 * np.exp(-((v[:, 1] - chin[1] - 1.2) / 3.4) ** 2) * (v[:, 2] > 0); grow(chin + [0, .6, -.6], (2.2, 1.8, 2.6), .93); grow(nose + [0, -.4, -1.2], (1.7, 1.7, 2.2), .90); grow(mouth + [0, 0, .2], (2.7, 1.25, 1.8), (1.0, 1.10, 1.04))
low = 1 / (1 + np.exp((v[:, 1] - chin[1] + 2.4) * 1.6)); v[:, 0] *= 1 - .13 * low; v[:, 2] = -1.5 + (v[:, 2] + 1.5) * (1 - .10 * low)
for s in (lm(36, 39), lm(42, 45)): v -= near(s + [0, 2.2, .3], (2.4, 1.0, 1.6)) * [0, 0, .16]
M = np.full(len(v), -1)
for f, m in zip(faces, mats): M[f] = m
is_ = lambda *n: np.isin(M, [names.index(x) for x in n])
# the tongue is one mesh with the gums. It is what swings with the jaw, inside the row of lower teeth, and it takes a shape more fully the further it is from them
s = lambda a, b, x: (lambda q: q * q * (3 - 2 * q))(np.clip((x - a) / (b - a), 0, 1))
swing = np.linalg.norm(D['jawOpen'], axis=1); T_ = np.nonzero(is_('Teeth'))[0]; low_ = T_[swing[T_] > .5 * swing[T_].max()]; G = np.nonzero(is_('GumsTongue'))[0]
gap = np.sqrt(((v[G, None][:, :, [0, 2]] - v[low_][None][:, :, [0, 2]]) ** 2).sum(2)).min(1); front = v[low_, 2].max()
free = s(.12, .55, gap) * (swing[G] > .35 * swing[T_].max()) * (v[G, 2] < front - .3); tongue = G[free > .02]; free = free[free > .02]; z = v[tongue, 2]; t = (z - z.min()) / np.ptp(z)
print('  tongue', len(tongue), v[tongue].min(0).round(1), v[tongue].max(0).round(1), 'front teeth', front.round(1)); lift = lambda w, d: (lambda o: (o.__setitem__(tongue, (w * free)[:, None] * np.array(d)), o)[1])(np.zeros_like(v))
D['tongueUp'] = lift(s(.45, 1, t), [0, .95, -.12]); D['tongueOut'] = lift(s(.05, .9, t), [0, .22, 1.7]); D['tongueBack'] = lift(np.exp(-((t - .38) / .24) ** 2), [0, .75, -.1])
# colour for each point, until she has real skin
C = np.zeros((len(v), 3)); skin = np.array([.80, .60, .50]); C[:] = skin
for n, c in dict(GumsTongue=(.72, .36, .36), Teeth=(.93, .90, .84), ScleraLeft=(.93, .92, .90), ScleraRight=(.93, .92, .90), LacrimalFluid=(.95, .95, .95), EyeBlend=(.78, .55, .48), EyeOcclusion=(.25, .12, .10), EyeLashes=(.07, .05, .045)).items(): C[is_(n)] = c
eyes = {}; A = np.ones(len(v))   # for the eyes: how far from the middle of the iris, in 1.5 cm. The shader draws iris and pupil from it, so their edges are sharp
for e in ('Left', 'Right'):
    c = v[is_('Iris' + e)].mean(0); q = np.nonzero(is_('Iris' + e, 'Sclera' + e))[0]; far = np.hypot(*(v[q, :2] - c[:2]).T); C[q] = [.93, .92, .90]   # the white has a clear window in front of the iris, so both carry the drawing
    A[q] = np.where(v[q, 2] > c[2] - .6, np.clip(far / 1.5, 0, .99), .99); o = q[is_('Sclera' + e)[q]]; o = o[v[o, 2] > c[2]]; eyes[e] = o[np.argmin(np.hypot(*(v[o, :2] - c[:2]).T))]; print('  eye', e, v[eyes[e]].round(2), 'shell front', v[o, 2].max().round(2), 'iris front', v[is_('Iris' + e), 2].max().round(2))
f_ = is_('Face'); 
def inside(poly, p):   # is each point inside this outline, seen from the front
    a, b = poly, np.roll(poly, -1, 0); return (((a[None, :, 1] > p[:, None, 1]) != (b[None, :, 1] > p[:, None, 1])) & (p[:, None, 0] < (b - a)[None, :, 0] * (p[:, None, 1] - a[None, :, 1]) / ((b - a)[None, :, 1] + 1e-12) + a[None, :, 0])).sum(1) % 2 == 1
lip = f_ & inside(v[L[48:60], :2], v[:, :2]) & (v[:, 2] > mouth[2] - 1.5); w = lip.astype(float); ab = np.array([(a, b) for f, m in zip(faces, mats) if names[m] == 'Face' for a, b in zip(f, f[1:] + f[:1])]); many = np.maximum(np.bincount(ab.ravel(), minlength=len(v)), 1)
for _ in range(3): w = .5 * w + .5 * (np.bincount(ab[:, 0], w[ab[:, 1]], len(v)) + np.bincount(ab[:, 1], w[ab[:, 0]], len(v))) / many   # a soft edge
C = C * (1 - w[:, None]) + np.array([.70, .39, .36]) * w[:, None]
for ids in (range(17, 22), range(22, 27)):
    w = np.min([np.hypot((v[:, 0] - x) / .42, (v[:, 1] - y) / .24) for x, y in np.array([v[L[a], :2] * (1 - q) + v[L[a + 1], :2] * q for a in list(ids)[:-1] for q in np.linspace(0, 1, 8)])], 0); w = np.exp(-w ** 2.4) * f_ * (v[:, 2] > 0) * .85; C = C * (1 - w[:, None]) + np.array([.16, .10, .07]) * w[:, None]
# points to drag
most = lambda n, side=0: int(np.argmax(np.linalg.norm(D[n], axis=1) * f_ * (v[:, 0] * side >= 0)))
marks = dict(browInRight=L[21], browInLeft=L[22], browRight=L[19], browLeft=L[24], browOutRight=L[17], browOutLeft=L[26], lidUpRight=L[37], lidUpLeft=L[44], lidLowRight=L[41], lidLowLeft=L[46], eyeRight=eyes['Right'], eyeLeft=eyes['Left'], noseRight=most('noseSneerRight'), noseLeft=most('noseSneerLeft'), cheekRight=most('cheekSquintRight'), cheekLeft=most('cheekSquintLeft'), cornerRight=L[48], cornerLeft=L[54], lipUp=L[51], lipLow=L[57], chin=L[8], head=int(np.argmin(np.linalg.norm(v - (lm(27) + [0, 4.2, 0]), axis=1) + 99 * ~f_)), tongue=int(tongue[np.argmax(z)]))
marks = {k: int(i) for k, i in marks.items()}
assert (v[marks['eyeLeft'], 0] > 0) and v[L[22], 0] > 0, 'her left is not +x'
blob, B, off = [], {}, 0
def add(n, a):
    global off
    q = a.tobytes(); q += b'\0' * (-len(q) % 4); B[n] = [off, int(a.size)]; blob.append(q); off += len(q)
order = np.argsort(mats, kind='stable'); tri, edge, groups, k, ke = [], [], {}, 0, 0
for m, n in enumerate(names):
    fs = [faces[i] for i in order if mats[i] == m]; T = [(f[0], f[q], f[q + 1]) for f in fs for q in range(1, len(f) - 1)]; E = sorted({(min(a, b), max(a, b)) for f in fs for a, b in zip(f, f[1:] + f[:1])}); tri += T; edge += E; groups[n] = [k, len(T) * 3, ke, len(E) * 2]; k += len(T) * 3; ke += len(E) * 2
add('pos', v.astype('<f4')); add('color', np.concatenate([np.clip(C * 255, 0, 255), np.round(A * 255)[:, None]], 1).astype('u1')); add('tri', np.array(tri, '<u2')); add('edge', np.array(edge, '<u2')); shapes = {}
for n in sorted(D):
    x = D[n]; at = np.nonzero(np.abs(x).max(1) > .002)[0]; big = float(np.abs(x).max()); add('i:' + n, at.astype('<u2')); add('d:' + n, np.round(x[at] / big * 32767).astype('<i2')); shapes[n] = dict(scale=big, move={m: [round(float(c), 3) for c in x[i]] for m, i in marks.items() if np.abs(x[i]).max() > .02})
os.makedirs(out, exist_ok=True); open(out + '/her.bin', 'wb').write(b''.join(blob)); json.dump(dict(count=len(v), blocks=B, groups=groups, shapes=shapes, marks=marks, places={m: v[i].round(3).tolist() for m, i in marks.items()}, neck=[float(v[f_ | is_('BackHead'), 1].min()), float(chin[1])]), open(out + '/her.json', 'w')); print(len(v), 'points', len(tri), 'triangles', len(D), 'shapes', round(off / 1e6, 1), 'MB', {n: g[1] // 3 for n, g in groups.items()})
