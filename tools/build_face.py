"""Builds her head from ICT FaceKit:  python3 tools/build_face.py sources/ict-facekit/FaceXModel face portrait
her.bin: blocks listed in her.json. Centimetres, y up, she looks along +z, her left is +x. Needs numpy and Pillow.
her-skin.jpg: her skin, from the picture in portrait/. Run tools/fit_person.py first."""
import sys, json, glob, os, numpy as np
from PIL import Image
from skin import lay
from hair import grow, brows
src, out, who = sys.argv[1:4]; WHO = json.load(open(who + '/fit.json'))['identity']   # how much of each of FaceKit's identity shapes she is
P = lambda f: np.array([l.split()[1:4] for l in open(f) if l.startswith('v ')], np.float64)
faces, corners, mats, names, vt = [], [], [], [], []
for l in open(src + '/generic_neutral_mesh.obj'):
    if l.startswith('usemtl'): names.append(l.split()[1][2:])
    elif l.startswith('vt '): vt.append([float(c) for c in l.split()[1:3]])
    elif l.startswith('f '): corners.append([int(c.split('/')[1]) - 1 for c in l.split()[1:]]); faces.append([int(c.split('/')[0]) - 1 for c in l.split()[1:]]); mats.append(len(names) - 1)
mats = np.array(mats); base = P(src + '/generic_neutral_mesh.obj'); v = base.copy(); D = {}
for f in sorted(glob.glob(src + '/*.obj')):
    n = os.path.basename(f)[:-4]
    if n.startswith('identity'):
        v += (P(f) - base) * WHO[int(n[8:])]
    elif n != 'generic_neutral_mesh': D[n.replace('_L', 'Left').replace('_R', 'Right')] = P(f) - base
# the same on both sides: the picture shows only one
mir = np.concatenate([np.argmin(((base[i:i + 400, None] * [-1, 1, 1] - base[None]) ** 2).sum(2), 1) for i in range(0, len(base), 400)]); dl = v - base; v = (base + dl + (base + dl)[mir] * [-1, 1, 1]) / 2
L = np.array(json.load(open(src + '/vertex_indices.json'))['idx_to_landmark_verts']); m_ = np.load(who + '/shape.npy'); of = np.full(len(v), -1)   # and moved onto her outline, by tools/fit_shape.py; each eye moves as one
for f, k in zip(faces, mats): of[f] = k
for e in ('Left', 'Right'): q = np.isin(of, [names.index('Sclera' + e), names.index('Iris' + e)]); m_[q] = m_[q].mean(0)
v = v + m_; lm = lambda *i: v[L[list(i)]].mean(0)
rest = .11   # her lids at rest sit a little lower than FaceKit's, as in the picture; a blink then has that much less to go
nv = np.zeros_like(v); t3 = np.array([(f[0], f[k], f[k + 1]) for f, m in zip(faces, mats) if names[m] == 'Face' for k in range(1, len(f) - 1)]); cr = np.cross(v[t3[:, 1]] - v[t3[:, 0]], v[t3[:, 2]] - v[t3[:, 0]]); [np.add.at(nv, t3[:, k], cr) for k in range(3)]; nv /= np.linalg.norm(nv, axis=1)[:, None] + 1e-12
kind_ = lambda *n: np.isin(of, [names.index(x) for x in n]); slack = {}
for e in ('Left', 'Right'):   # lids slide round the ball and never go into it. Lashes ride on the lid point they grow from
    q = np.nonzero(kind_('Sclera' + e))[0]; p = v[q]; o = p[:, 2] < p[:, 2].max() - .35; s_ = np.linalg.lstsq(np.c_[2 * p[o], np.ones(o.sum())], (p[o] ** 2).sum(1), rcond=None)[0]; c = s_[:3]; r = float(np.sqrt(s_[3] + c @ c)); bulge = np.linalg.norm(p - c, axis=1).max() - r; iris = v[kind_('Iris' + e)].mean(0); fr = p[p[:, 2] > iris[2]]; ahead = fr[np.argmin(np.hypot(*(fr[:, :2] - iris[:2]).T))] - c; ahead /= np.linalg.norm(ahead)
    d = D['eyeBlink' + e]; near = (np.linalg.norm(v - c, axis=1) < r + 1.0) & (v[:, 2] > c[2]); skin_ = np.zeros(len(v), bool); skin_[[i for f, k in zip(faces, mats) if names[k] == 'Face' for i in f]] = True; F_ = np.nonzero(skin_ & near)[0]; ride = np.nonzero(kind_('EyeLashes', 'LacrimalFluid', 'EyeBlend', 'EyeOcclusion') & near & ~skin_)[0]
    far = np.linalg.norm(v[F_] - c, axis=1); to = v[F_] + d[F_] * rest - c; w_ = to / np.linalg.norm(to, axis=1)[:, None]; need = r + .036 + bulge * np.exp(-(np.arccos(np.clip(w_ @ ahead, -1, 1)) / .5) ** 2); out_ = (nv[F_] * w_).sum(1) > .15; new = c + w_ * np.where(out_, np.where(far < need, need + .04 * np.exp((far - need) / .1), np.maximum(far, need + .04)), far)[:, None];   # only the outer skin: the lining behind it stays behind, and the lid keeps its thickness
    push = new - v[F_]
    at_ = np.concatenate([np.argmin(((v[ride[i:i + 300], None] - v[F_][None]) ** 2).sum(2), 1) for i in range(0, len(ride), 300)]); slack[e] = (float((far - need).min().round(3)), float(np.linalg.norm(push, axis=1).max().round(3))); v = v.copy(); v[ride] += push[at_]; v[F_] = new; far_ = ~near; v[far_] += d[far_] * rest * skin_[far_, None]; 
    D['eyeBlink' + e] = d * (1 - rest)
print('  lids: deepest into the eyeball before, and furthest moved (cm)', slack)
chin, mouth = lm(8), lm(48, 54)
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
# inside the mouth it gets dark quickly: little light passes the lips
rng = np.random.default_rng(9); T_, G = np.nonzero(is_('Teeth'))[0], np.nonzero(is_('GumsTongue'))[0]; back = lambda i: s(v[T_, 2].max() - 5.6, v[T_, 2].max() - .2, v[i, 2] - .45 * np.abs(v[i, 0]))
C[T_] = np.array([.80, .755, .67]) * back(T_)[:, None] + np.array([.15, .055, .045]) * (1 - back(T_))[:, None]; C[G] = np.array([.56, .25, .23]) * back(G)[:, None] + np.array([.12, .04, .035]) * (1 - back(G))[:, None]
C[tongue] = np.array([.62, .31, .285]) * (.20 + .80 * back(tongue))[:, None] * (1 - .20 * np.exp(-(v[tongue, 0] / .16) ** 2) + rng.normal(size=len(tongue)) * .035)[:, None]
eyes = {}; A = np.ones(len(v))   # for the eyes: how far from the middle of the iris, in 1.5 cm. The shader draws iris and pupil from it, so their edges are sharp
for e in ('Left', 'Right'):
    c = v[is_('Iris' + e)].mean(0); q = np.nonzero(is_('Iris' + e, 'Sclera' + e))[0]; far = np.hypot(*(v[q, :2] - c[:2]).T); C[q] = [.82, .785, .76]   # the white has a clear window in front of the iris, so both carry the drawing
    A[q] = np.where(v[q, 2] > c[2] - .6, np.clip(far / 1.5, 0, .99), .99); o = q[is_('Sclera' + e)[q]]; o = o[v[o, 2] > c[2]]; eyes[e] = o[np.argmin(np.hypot(*(v[o, :2] - c[:2]).T))]; print('  eye', e, v[eyes[e]].round(2), 'shell front', v[o, 2].max().round(2), 'iris front', v[is_('Iris' + e), 2].max().round(2))
f_ = is_('Face')
# each eye as a ball: its middle, its size, how far the cornea stands out, and the lid points that ride over it
balls = []
for e in ('Left', 'Right'):
    q = np.nonzero(is_('Sclera' + e))[0]; p = v[q]; back = p[:, 2] < p[:, 2].max() - .35; s_ = np.linalg.lstsq(np.c_[2 * p[back], np.ones(back.sum())], (p[back] ** 2).sum(1), rcond=None)[0]; c = s_[:3]; r = float(np.sqrt(s_[3] + c @ c)); all_ = np.nonzero(is_('Sclera' + e, 'Iris' + e))[0]; far = np.linalg.norm(v - c, axis=1); lids = np.nonzero(is_('Face', 'EyeLashes', 'LacrimalFluid') & (far < r + .55) & (v[:, 2] > c[2] - .2))[0]
    balls.append(dict(middle=c.round(4).tolist(), size=round(r, 4), bulge=round(float(far[q].max() - r), 4), front=int(eyes[e]), ball=all_, lids=lids)); print('  eyeball', e, c.round(2), round(r, 2), 'cornea', balls[-1]['bulge'], 'lids', len(lids))
vt = np.array(vt); own = [i for i, m in enumerate(mats) if names[m] in ('Face', 'BackHead')]; cut = lambda q: np.array([(q[i][0], q[i][k], q[i][k + 1]) for i in own for k in range(1, len(q[i]) - 1)])
skin, hair, tone, light, brow = lay(v, cut(faces), vt, cut(corners), who, L, [(np.array(b['middle']), b['size']) for b in balls]); Image.fromarray((skin * 255 + .5).astype('u1')).save(out + '/her-skin.jpg', quality=92, subsampling=0); at = is_('Face', 'BackHead'); C[at] = light[at, None]; C[is_('EyeBlend')] = tone * [.95, .85, .82]
# points to drag
most = lambda n, side=0: int(np.argmax(np.linalg.norm(D[n], axis=1) * f_ * (v[:, 0] * side >= 0)))
marks = dict(browInRight=L[21], browInLeft=L[22], browRight=L[19], browLeft=L[24], browOutRight=L[17], browOutLeft=L[26], lidUpRight=L[37], lidUpLeft=L[44], lidLowRight=L[41], lidLowLeft=L[46], eyeRight=eyes['Right'], eyeLeft=eyes['Left'], noseRight=most('noseSneerRight'), noseLeft=most('noseSneerLeft'), cheekRight=most('cheekSquintRight'), cheekLeft=most('cheekSquintLeft'), cornerRight=L[48], cornerLeft=L[54], lipUp=L[51], lipLow=L[57], chin=L[8], head=int(np.argmin(np.linalg.norm(v - (lm(27) + [0, 4.2, 0]), axis=1) + 99 * ~f_)), tongue=int(tongue[np.argmax(z)]))
marks = {k: int(i) for k, i in marks.items()}
assert (v[marks['eyeLeft'], 0] > 0) and v[L[22], 0] > 0, 'her left is not +x'
blob, B, off = [], {}, 0
def add(n, a):
    global off
    q = a.tobytes(); q += b'\0' * (-len(q) % 4); B[n] = [off, int(a.size)]; blob.append(q); off += len(q)
# lashes: how far along the lid (below -2), and 0 at the root to 1 at the tip. The shader draws single hairs from it
lash = {}; parent = {}
def top_(a):
    while parent.setdefault(a, a) != a: a = parent[a]
    return a
for i, m in enumerate(mats):
    if names[m] == 'EyeLashes':
        for p, c in zip(faces[i], corners[i]): lash[p] = vt[c]; parent[top_(p)] = top_(faces[i][0])
sets = {}
for p in lash: sets.setdefault(top_(p), []).append(p)
for number, ps in enumerate(sets.values()):
    u = np.array([lash[p] for p in ps]); t = (u[:, 1] - u[:, 1].min()) / np.ptp(u[:, 1]); q = v[ps]; z_ = q[:, 2] - np.polyval(np.polyfit(q[:, 0], q[:, 2], 2), q[:, 0]); t = t if (z_ * (t - .5)).sum() > 0 else 1 - t
    t = t * (1.0 if u[:, 1].mean() % 1 > .5 else 2.0)   # the lower lashes are shorter
    for p, a, b in zip(ps, u[:, 0] % 1, t): lash[p] = (-(2 + a + number), b)
# each lash point hangs on the lid point under the foot of its hair, so lashes go wherever the lid goes
hang = {}; F_ = np.nonzero(skin_)[0]
for ps in sets.values():
    ps = np.array(ps); u, t = np.array([lash[p] for p in ps]).T; foot = ps[t < .08]; uf = u[t < .08]; near = F_[np.argmin(((v[foot, None] - v[F_][None]) ** 2).sum(2), 1)]
    for p, a in zip(ps, u): hang[int(p)] = int(near[np.argmin(np.abs(uf - a))])
print('  lashes', len(hang), 'points; foot of a hair to the lid, at most', round(float(max(np.linalg.norm(v[p] - v[r]) for p, r in hang.items() if lash[p][1] < .08)), 3), 'cm')
order = np.argsort(mats, kind='stable'); tri, edge, groups, k, ke = [], [], {}, 0, 0
# a point on a seam of the picture is drawn once for each side of the seam: extra points after the real ones, each knowing whose copy it is
same, UV, copy = list(range(len(v))), [(-1., -1.)] * len(v), {}
for p, c in lash.items(): UV[p] = (c[0] * 2, 1 - c[1])
for i in own:
    for q, (p, c) in enumerate(zip(faces[i], corners[i])):
        if (p, c) not in copy:
            if UV[p][0] < 0: copy[p, c] = p; UV[p] = tuple(vt[c])
            else: copy[p, c] = len(same); same.append(p); UV.append(tuple(vt[c]))
draw = list(faces)
for i in own: draw[i] = [copy[p, c] for p, c in zip(faces[i], corners[i])]
for m, n in enumerate(names):
    fs = [faces[i] for i in order if mats[i] == m]; T = [(f[0], f[q], f[q + 1]) for f in (draw[i] for i in order if mats[i] == m) for q in range(1, len(f) - 1)]; E = sorted({(min(a, b), max(a, b)) for f in fs for a, b in zip(f, f[1:] + f[:1])}); tri += T; edge += E; groups[n] = [k, len(T) * 3, ke, len(E) * 2]; k += len(T) * 3; ke += len(E) * 2
add('pos', v.astype('<f4')); add('color', np.concatenate([np.clip(C * 255, 0, 255), np.round(A * 255)[:, None]], 1).astype('u1')); add('tri', np.array(tri, '<u2')); add('same', np.array(same, '<u2')); add('hair', np.frombuffer(grow(v, cut(faces), hair).tobytes(), 'u1')); add('uv', (np.array(UV) * [.5, -1] + [0, 1]).astype('<f4')); assert len(same) < 65536; add('edge', np.array(edge, '<u2')); shapes = {}
for i, b in enumerate(balls): add(f'ball{i}', b.pop('ball').astype('<u2')); add(f'lids{i}', b.pop('lids').astype('<u2'))
add('lashAt', np.array(list(hang.keys()), '<u2')); add('lashRoot', np.array(list(hang.values()), '<u2'))
h_, at_, w_ = brows(brow, v, np.nonzero(f_)[0], cut(faces)); add('brow', np.frombuffer(h_.tobytes(), 'u1')); add('browAt', at_); add('browHold', w_)
for n in sorted(D):
    x = D[n]; at = np.nonzero(np.abs(x).max(1) > .002)[0]; big = float(np.abs(x).max()); add('i:' + n, at.astype('<u2')); add('d:' + n, np.round(x[at] / big * 32767).astype('<i2')); shapes[n] = dict(scale=big, move={m: [round(float(c), 3) for c in x[i]] for m, i in marks.items() if np.abs(x[i]).max() > .02})
os.makedirs(out, exist_ok=True); open(out + '/her.bin', 'wb').write(b''.join(blob)); json.dump(dict(count=len(v), blocks=B, groups=groups, eyes=balls, shapes=shapes, marks=marks, places={m: v[i].round(3).tolist() for m, i in marks.items()}, neck=[float(v[f_ | is_('BackHead'), 1].min()), float(chin[1])]), open(out + '/her.json', 'w')); print(len(v), 'points', len(tri), 'triangles', len(D), 'shapes', round(off / 1e6, 1), 'MB', {n: g[1] // 3 for n, g in groups.items()})
