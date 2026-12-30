"""Second step after fit_person.py: moves the head itself until its outline and features lie on the picture, in every view.
   python3 tools/fit_shape.py sources/ict-facekit/FaceXModel portrait
Writes portrait/shape.npy (how far each point moves, cm) and the cameras, with the one behind her, into fit.json. Prints how far off she is. Needs numpy and Pillow."""
import sys, json, glob, numpy as np
from PIL import Image
from fit_person import P, see, mirror, ears, FAR
MM = 6.2; STIFF = float(__import__('os').environ.get('STIFF', 8))   # how much the head resists being moved
def edges(img, box, top, low, side):   # the outermost point of her on each row, where she meets the background
    x0, _, x1, _ = box; a = img[top:low, x0:x1]; bg = (np.ptp(a, 2) < 22) & (a.mean(2) > 150); out = {}
    for y in range(top, low, 12):
        on = np.nonzero(~bg[y - top])[0]; run = on[np.convolve(~bg[y - top], np.ones(9), 'same')[on] >= 8]
        if len(run): out[y] = x0 + (run[-1] if side > 0 else run[0])
    return out
def load(src, who):
    base = P(src + '/generic_neutral_mesh.obj'); mir = mirror(base); F = json.load(open(who + '/fit.json')); Si = [P(f) - base for f in sorted(glob.glob(src + '/identity*.obj'))]; v = base + sum(s * c for s, c in zip(Si, F['identity'])); v = (v + v[mir] * [-1, 1, 1]) / 2
    M, kind = np.full(len(v), -1), -1
    for l in open(src + '/generic_neutral_mesh.obj'):
        if l[:2] == 'us': kind += 1
        elif l[:2] == 'f ': M[[int(c.split('/')[0]) - 1 for c in l.split()[1:]]] = kind
    return v, mir, M, F
if __name__ == '__main__':
    src, who = sys.argv[1:3]; v0, mir, kind, F = load(src, who); M = json.load(open(who + '/points.json')); L = json.load(open(src + '/vertex_indices.json'))['idx_to_landmark_verts']; img = np.asarray(Image.open(who + '/her-all-sides.jpg').convert('RGB')).astype(int); B = M['boxes']
    face = kind == 0; skin = kind <= 1; views = ['front', 'half', 'side', 'back']; idx = lambda k: L[int(k)] if k.isdigit() else F['ears'][k]; keys = {n: [k for k in M[n] if not (k.isdigit() and int(k) < 27 and int(k) != 8)] for n in views}; at = {n: np.array([idx(k) for k in keys[n]]) for n in views}; to = {n: np.array([M[n][k] for k in keys[n]], float) for n in views}
    line = {'half': edges(img, B['half'], 470, 1325, 1), 'side': edges(img, B['side'], 470, 1325, 1), 'back': edges(img, B['back'], 520, 1290, 1)}
    for n in ('half', 'side'): line[n].update(edges(img, B[n], 1350, 1470, 1))   # the throat
    a, b = edges(img, B['front'], 1356, 1450, -1), edges(img, B['front'], 1356, 1450, 1); M['neck'] = [[y, int(a[y]), int(b[y])] for y in a if y in b]
    back = {'side': edges(img, B['side'], 1230, 1530, -1), 'half': edges(img, B['half'], 1350, 1530, -1)}   # the back of the neck
    x0, _, x1, _ = B['front']; bg = (np.ptp(img[:1700, x0:x1], 2) < 22) & (img[:1700, x0:x1].mean(2) > 150); tops = {x0 + c: int(1400 + np.argmax(~bg[1400:, c])) for c in range(20, x1 - x0 - 20, 20) if bg[1400, c] and (~bg[1400:, c]).any()}   # the top of her shoulders, column by column
    q = {n: np.array(F['views'][n]) for n in views[:3]}; q['back'] = np.array([0, 1.95, 0, 5.62, q['side'][4], q['side'][5], 0])
    def outline(n_, v):   # for each row of the picture, the point of the head that makes the outline there
        p, z = see(v, q[n_]); r = []; ok = np.nonzero(face)[0]; px = p[ok]
        for y, x in line[n_].items():
            near = np.abs(px[:, 1] - y) < 9
            if near.any(): i = ok[near][np.argmax(px[near, 0])]; r.append((i, p[i, 0], x, y))
        return r
    def nape(n_, v):
        p, _ = see(v, q[n_]); r = []; ok = np.nonzero(skin & (v0[:, 1] < -3))[0]
        for y, x in back[n_].items():
            near = ok[np.abs(p[ok, 1] - y) < 9]
            if len(near): i = near[np.argmin(p[near, 0])]; r.append((i, p[i, 0], x, y))
        return r
    def shoulders(v):
        p, _ = see(v, q['front']); r = []; ok = np.nonzero(skin & (v0[:, 1] < -9))[0]
        for x, y in tops.items():
            near = ok[np.abs(p[ok, 0] - x) < 12]
            if len(near): i = near[np.argmin(p[near, 1])]; r.append((i, p[i, 1], x, y))
        return r
    def camera(n, v):   # where the camera stood, from the marked points and the outline
        for _ in range(12):
            r = outline(n, v) if n != 'front' else []; oi = np.array([a[0] for a in r], int); ox = np.array([a[2] for a in r]); c = q[n].copy(); hold = np.array([0, 0, 0, 0, 0, 0, 999 if n == 'front' else 40 if n == 'half' else 3])
            f = lambda c: np.concatenate([((see(v[at[n]], c)[0] - to[n]) / MM * np.where([k[0] == 'e' for k in keys[n]], .6, 1)[:, None]).ravel(), (see(v[oi], c)[0][:, 0] - ox) / MM * .4 if len(oi) else [], c * hold])
            e = f(c); J = np.stack([(f(c + d) - e) / 1e-4 for d in np.eye(7) * 1e-4], 1); q[n] = c - .7 * np.linalg.solve(J.T @ J + 1e-2 * np.diag(np.diag(J.T @ J)), J.T @ e)
    for _ in range(3): camera('back', v0)
    camera('half', v0); camera('side', v0)
    pool = np.nonzero(skin & (v0[:, 0] >= -.01))[0]; mid = [pool[0]]; d = np.full(len(pool), 99.)   # evenly spread handles over one half of her; the other half mirrors them
    for _ in range(259): d = np.minimum(d, np.linalg.norm(v0[pool] - v0[mid[-1]], axis=1) * np.where(v0[pool, 2] > 3, 1.6, 1)); mid.append(pool[np.argmax(d)])
    H = v0[mid]; R = 3.0; phi = lambda x: np.exp(-((x[:, None] - H[None]) ** 2).sum(2) / (2 * R * R / 2)); A1 = phi(v0); A2 = phi(v0 * [-1, 1, 1]); n = len(mid); w = np.zeros((n, 3)); move = lambda w: A1 @ w + (A2 @ w) * [-1, 1, 1]
    def sides(v):
        p, _ = see(v, q['front']); r = []
        for rows, keep in ((M['sides'], face & (v0[:, 2] > 1.5) & (np.abs(v0[:, 0]) > 3)), (M['cheeks'], face & (v0[:, 2] > 3.2) & (np.abs(v0[:, 0]) > 3)), (M['neck'], skin & (v0[:, 1] < -5))):
            ok = np.nonzero(keep)[0]
            for y, a, b in rows:
                near = ok[np.abs(p[ok, 1] - y) < 9]
                if len(near): i, j = near[np.argmin(p[near, 0])], near[np.argmax(p[near, 0])]; r += [(i, p[i, 0], a, y), (j, p[j, 0], b, y)]
        return r
    def report(v, name):   # small parts, each on its own: outline parts are across, features are in any direction
        o = {}; put = lambda k, d: o.setdefault(k, []).append(d)
        for i, (_, a, b, y) in enumerate(sides(v)): put(('neck' if y > 1300 else 'jaw' if y > 1010 else 'cheek') + (' right' if i % 2 == 0 else ' left'), abs(a - b))
        rows = ((470, 'forehead top'), (550, 'forehead middle'), (630, 'brow ridge'), (735, 'nose root'), (830, 'nose bridge'), (920, 'nose tip'), (1010, 'under nose'), (1070, 'upper lip'), (1132, 'lower lip'), (1205, 'lip-chin fold'), (1255, 'chin'), (1335, 'throat'), (1500, ''))
        for n_ in ('half', 'side', 'back'):
            for _, a, b, y in outline(n_, v):
                for (lo, k), (hi, _) in zip(rows, rows[1:]):
                    if lo <= y < hi: put(k + ' outline', abs(a - b))
        for n_ in back:
            for _, a, b, y in nape(n_, v): put('back of the neck', abs(a - b))
        for _, a, x, y in shoulders(v): put('shoulders', abs(a - y))
        names = {'36': 'eye corner outer', '45': 'eye corner outer', '39': 'eye corner inner', '42': 'eye corner inner', '37': 'upper lid', '38': 'upper lid', '43': 'upper lid', '44': 'upper lid', '40': 'lower lid', '41': 'lower lid', '46': 'lower lid', '47': 'lower lid', '28': 'nose bridge', '29': 'nose bridge', '30': 'nose tip', '31': 'nose wing', '35': 'nose wing', '32': 'nostril', '34': 'nostril', '33': 'nose base', '48': 'mouth corner', '54': 'mouth corner', '50': "cupid's bow", '51': "cupid's bow", '52': "cupid's bow", '49': 'upper lip edge', '53': 'upper lip edge', '57': 'lower lip edge', '56': 'lower lip edge', '58': 'lower lip edge', '55': 'lower lip side', '59': 'lower lip side', 'earTop': 'ear top', 'earLTop': 'ear top', 'earBack': 'ear back', 'earLBack': 'ear back', 'earLobe': 'ear lobe', 'earLLobe': 'ear lobe', 'earJoin': 'ear lobe join', 'earNotch': 'ear notch'}
        for n_ in views[:3]:
            for k, d in zip(keys[n_], np.hypot(*(see(v[at[n_]], q[n_])[0] - to[n_]).T)): put(names.get(k, 'lip line'), d)
        o = {k: round(float(np.mean(d)) / MM, 1) for k, d in o.items()}; print(f'{name}: {len(o)} parts, middle {np.median(list(o.values())):.1f} mm, over 1.5 mm: {sum(d > 1.5 for d in o.values())}'); print('  ', ', '.join(f'{k} {d}' for k, d in sorted(o.items(), key=lambda a: -a[1]))); return o
    first = report(v0, 'before')
    for it in range(14):
        v = v0 + move(w); JT = np.zeros((3 * n, 3 * n)); g = np.zeros(3 * n)
        def add(i, n_, want, axes, weight):
            global JT, g
            i = np.asarray(i); p, _ = see(v[i], q[n_]); D = np.stack([(see(v[i] + e, q[n_])[0] - p) / 1e-3 for e in np.eye(3) * 1e-3], 2) / MM
            for ax in axes: J = np.concatenate([(A1[i] + s * A2[i]) * D[:, ax, k][:, None] for k, s in ((0, -1), (1, 1), (2, 1))], 1) * weight; e = (p[:, ax] - want[:, ax]) / MM * weight; JT += J.T @ J; g += J.T @ e
        for n_, k in (('front', 1.3), ('half', 1.), ('side', .7)): add(at[n_], n_, to[n_], (0, 1), k)
        for n_, k in (('half', .5), ('side', .5), ('back', .15)): r = outline(n_, v); r = [a for a in r if abs(a[1] - a[2]) < 90]; add([a[0] for a in r], n_, np.array([[a[2], a[3]] for a in r], float), (0,), k)
        r = sides(v); add([a[0] for a in r], 'front', np.array([[a[2], a[3]] for a in r], float), (0,), 1.)
        for n_ in back:
            r = [a for a in nape(n_, v) if abs(a[1] - a[2]) < 120]
            if r: add([a[0] for a in r], n_, np.array([[a[2], a[3]] for a in r], float), (0,), .4)
        r = [a for a in shoulders(v) if abs(a[1] - a[3]) < 150 and abs(v0[a[0], 0]) < np.abs(v0[skin, 0]).max() - 2.5]; add([a[0] for a in r], 'front', np.array([[a[2], a[3]] for a in r], float), (1,), .4)
        S_ = phi(H); G = np.kron(np.eye(3), S_ * 1.2 * STIFF + np.eye(n) * 1.5 * STIFF); wv = w.T.ravel(); w = (wv - .7 * np.linalg.solve(JT + G, g + G @ wv)).reshape(3, n).T
        if it in (2, 5, 8, 11): [camera(n_, v0 + move(w)) for n_ in views]
    m = move(w)
    # her lips rest closed: the two inner edges meet in the middle of the gap, and the push fades away over half a centimetre
    v = v0 + m; up, lo = [L[i] for i in (60, 61, 62, 63, 64)], [L[i] for i in (60, 67, 66, 65, 64)]; o = np.argsort(v[up, 0]); up, lo = np.array(up)[o], np.array(lo)[o]; gap = np.maximum(v[up, 1] - v[lo, 1] - .02, 0); line_ = (v[up] + v[lo]) / 2
    swing = np.linalg.norm(P(src + '/jawOpen.obj') - P(src + '/generic_neutral_mesh.obj'), axis=1); low_ = swing > (swing[L[62]] + swing[L[66]]) / 2; x = v[:, 0]; far = np.hypot(v[:, 1] - np.interp(x, line_[:, 0], line_[:, 1]), (v[:, 2] - np.interp(x, line_[:, 0], line_[:, 2])) * .6)
    print('  lips were apart by', gap.max().round(3), 'cm'); m[:, 1] += np.where(low_, .5, -.5) * np.interp(x, line_[:, 0], gap, 0, 0) * np.exp(-(far / .5) ** 2) * face
    v = v0 + m; last = report(v, 'after'); json.dump({k: [first.get(k), d] for k, d in last.items()}, open(who + '/score.json', 'w'), indent=0); print('  moved at most', np.linalg.norm(m[skin], axis=1).max().round(2), 'cm'); np.save(who + '/shape.npy', m.astype(np.float32)); F['views'] = {k: c.round(6).tolist() for k, c in q.items()}; json.dump(F, open(who + '/fit.json', 'w'))
    # where the bun sits: the middle of it, marked in four views
    x = np.array([0, 13, -4.]); f = lambda x: np.concatenate([(see(x[None], q[n_])[0][0] - c) / 62 * (.5 if n_ == 'back' else 1) for n_, c in dict(front=(2875, 195), half=(1615, 215), side=(325, 275), back=(5110, 255)).items()])
    for _ in range(9): e = f(x); x = x - np.linalg.lstsq(np.stack([(f(x + d) - e) / 1e-4 for d in np.eye(3) * 1e-4], 1), e, rcond=None)[0]
    x[0] = 0; json.dump(dict(bun=x.round(2).tolist()), open(who + '/hair.json', 'w')); print('  bun', x.round(2))
