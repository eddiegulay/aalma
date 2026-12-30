"""Lays the picture on the head: each part of her skin comes from the view that saw it best. Used by build_face.py. Needs numpy and Pillow."""
import json, numpy as np
from PIL import Image
from fit_person import see, FAR, spin
N = 2048   # one square for the face, one beside it for the back of the head
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def blur(a, r):   # three box blurs, close to a soft round one
    a = np.asarray(a, np.float32); a = a[..., None] if a.ndim == 2 else a; k = max(1, int(r))
    for _ in range(3):
        for ax in (0, 1): p = np.pad(a, [(k + 1, k) if i == ax else (0, 0) for i in range(3)], 'edge').cumsum(ax, dtype=np.float64); n = p.shape[ax]; a = ((np.take(p, range(2 * k + 1, n), ax) - np.take(p, range(0, n - 2 * k - 1), ax)) / (2 * k + 1)).astype(np.float32)
    return a.squeeze()
def wide(a, r, k=8):   # the same for large r, on a small copy
    h, w = a.shape[:2]; b = blur(a.reshape(h // k, k, w // k, k, -1).mean((1, 3)), max(1, r // k)); b = b if b.ndim == 3 else b[..., None]; return np.stack([np.asarray(Image.fromarray(b[..., c]).resize((w, h), Image.BILINEAR)) for c in range(b.shape[2])], -1).squeeze()
def raster(p, tri, w, h, depth=None):   # which triangle covers each pixel, and where in it
    t_, a_, b_, z_ = np.full((h, w), -1, np.int32), np.zeros((h, w), np.float32), np.zeros((h, w), np.float32), np.full((h, w), -1e9, np.float32)
    for i, t in enumerate(tri):
        a, b, c = p[t]; x0, y0 = int(max(min(a[0], b[0], c[0]), 0)), int(max(min(a[1], b[1], c[1]), 0)); x1, y1 = int(min(max(a[0], b[0], c[0]) + 1, w - 1)), int(min(max(a[1], b[1], c[1]) + 1, h - 1)); d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if x1 < x0 or y1 < y0 or abs(d) < 1e-9: continue
        x = np.arange(x0, x1 + 1) - c[0]; y = (np.arange(y0, y1 + 1) - c[1])[:, None]; l = ((b[1] - c[1]) * x + (c[0] - b[0]) * y) / d; m = ((c[1] - a[1]) * x + (a[0] - c[0]) * y) / d; ok = (l > -.002) & (m > -.002) & (l + m < 1.002); s = np.s_[y0:y1 + 1, x0:x1 + 1]
        if depth is not None: z = l * depth[t[0]] + m * depth[t[1]] + (1 - l - m) * depth[t[2]]; ok &= z > z_[s]; z_[s][ok] = z[ok]
        t_[s][ok] = i; a_[s][ok] = l[ok]; b_[s][ok] = m[ok]
    return t_, a_, b_, z_
def bend(at, to, x, soft=2.):   # a smooth push that carries `at` to `to`, and dies away far from them
    k = lambda a, b: np.exp(-((a[:, None] - b[None]) ** 2).sum(2) / (2 * 110. ** 2)); return k(x, at) @ np.linalg.solve(k(at, at) + np.eye(len(at)) * .02 * soft, to - at)
def take(img, x, y):
    h, w = img.shape[:2]; x = np.clip(x, 0, w - 1.01); y = np.clip(y, 0, h - 1.01); i, j = x.astype(int), y.astype(int); f, g = (x - i)[..., None], (y - j)[..., None]; return (img[j, i] * (1 - f) + img[j, i + 1] * f) * (1 - g) + (img[j + 1, i] * (1 - f) + img[j + 1, i + 1] * f) * g
def fill(c, ok):   # where nothing is known, the colour of what is nearest
    lv = [(c * ok[..., None], ok.astype(np.float32))]
    while min(lv[-1][1].shape) > 4: lv.append(tuple(z.reshape(z.shape[0] // 2, 2, z.shape[1] // 2, 2, *z.shape[2:]).mean((1, 3)) for z in lv[-1]))
    a, b = lv[-1]; cur = a / np.maximum(b, 1e-4)[..., None]
    for a, b in reversed(lv[:-1]): up = np.stack([np.asarray(Image.fromarray(cur[..., k].astype(np.float32)).resize(b.shape[::-1], Image.BILINEAR)) for k in range(3)], -1); w = np.clip(b * 1.5, 0, 1)[..., None]; cur = a / np.maximum(b, 1e-5)[..., None] * w + up * (1 - w)
    return cur
def lay(v, tri, uv, tuv, who, L, eyes):
    """v: points, tri and tuv: the corners of face and back of the head, uv already on the wide sheet (0 to 2 across). Gives the picture without its hair, how much hair grows at each point, her skin tone, and how open to the light each point is."""
    M = json.load(open(who + '/points.json')); F = json.load(open(who + '/fit.json')); img = np.asarray(Image.open(who + '/her-all-sides.jpg').convert('RGB')).astype(np.float32) / 255; W = 2 * N
    # only what is surely her: not the background, the grey top, or the soft line around them
    out = ((np.ptp(img, axis=2) < .075) & (img.mean(2) > .38)).astype(np.float32); out = blur((blur(out, 2) > .8).astype(np.float32), 5); sure = step(.25, .02, out)
    n = np.zeros_like(v); c = np.cross(v[tri[:, 1]] - v[tri[:, 0]], v[tri[:, 2]] - v[tri[:, 0]]); [np.add.at(n, tri[:, k], c) for k in range(3)]; n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9
    t, a, b, _ = raster(np.stack([uv[:, 0] * N - .5, (1 - uv[:, 1]) * N - .5], 1), tuv, W, N); on = t >= 0; T = tri[t[on]]; A = np.stack([a[on], b[on], 1 - a[on] - b[on]], 1).astype(np.float32); pick = lambda q: (q[T] * A[..., None]).sum(1); X = pick(v); x, y, z = X.T
    full = lambda q, e=0.: (lambda o: (o.__setitem__(on, q), o)[1])(np.full((N, W) + np.shape(q)[1:], e, np.float32)); sharp = soft = got = low = 0; report = {}; ahead = 0
    for name in ('front', 'half', 'side'):
        q = np.array(F['views'][name]); keys = [k for k in M[name] if not (k.isdigit() and int(k) < 27)]; at = v[[L[int(k)] if k.isdigit() else F['ears'][k] for k in keys]]; pa, _ = see(at, q); to = np.array([M[name][k] for k in keys], float)
        for flip in ((1,) if name == 'front' else (1, -1)):
            s = np.array([flip, 1, 1.]); p, zz = see(v * s, q); p = p + bend(pa, to, p); m = (n * s) @ spin(q[:3]).T; e = np.array([0, 0, FAR]) - v * s @ spin(q[:3]).T; face = (m * e).sum(1) / np.linalg.norm(e, axis=1); o = p.min(0) - 8; k = 3.; size = ((np.ptp(p, 0) + 16) / k).astype(int) + 1
            _, _, _, near = raster((p - o) / k, tri, size[0], size[1], zz); P = pick(p); fc = pick(face[:, None])[:, 0]; d = pick(zz[:, None])[:, 0]; i = np.clip(((P - o) / k + .5).astype(int), 1, size - 2); clear = np.min([near[i[:, 1] + g, i[:, 0] + h] < d + .6 for g in (-1, 0, 1) for h in (-1, 0, 1)], 0)
            if name == 'front': ahead = fc; behind = near[i[:, 1], i[:, 0]] - d
            C = take(img, P[:, 0], P[:, 1]).astype(np.float32); inner = step(3.4, 2.6, np.abs(x)) * step(6, 8, z) * (y > -6)   # nose, eyes and mouth come from the front alone, or their edges double
            w = step(.18, .7, fc) * clear * take(sure[..., None], P[:, 0], P[:, 1])[:, 0]; w = w * (step(7.6, 5.2, np.abs(x)) if name == 'front' else 1 - inner * .999); w = np.minimum(w, blur(full(w), 5)[on] * 1.6)
            lw = wide(full(w), 48); lo = wide(full(C * w[:, None]), 48)[on] / np.maximum(lw[on], 1e-3)[:, None]; h = (w * (3 if name == 'front' else 1.2 if name == 'half' else 1)) ** 6; u = lw[on] * (w > 0) * (3 if name == 'front' else 1) + 1e-9
            sharp = sharp + h; got = got + (C - lo) * h[:, None]; soft = soft + u; low = low + lo * u[:, None]; good = (w > .5) & (C.mean(1) > .42) & (y < 5) & (y > -6); report[name + '+-'[flip < 0]] = np.median(C[good], 0).round(2).tolist()
    C = (low / soft[:, None] + got / np.maximum(sharp, 1e-12)[:, None]).clip(0, 1); ok = sharp > 1e-4; print('  her skin in each view', report, 'seen', round(float(ok.mean()), 2)); tone = np.median(C[ok & (y < 4) & (y > -4) & (z > 7) & (C.mean(1) > .42)], 0); lum = C.mean(1) / tone.mean()
    face_ = np.zeros((N, W), bool); face_[:, :N] = True; face_ = face_[on]; ear = face_ & (np.abs(x) > 6.2) & (y < 3.7) & (y > -2.6) & (z < 2.2)
    grows = np.maximum(step(5.6, 7.2, y), step(4.5, 2.6, z)) * np.where(face_, step(-.5, 1.5, y), step(-5., -3.8, y + .2 * z)) * ~ear; hair = np.where(ok, step(.70, .45, lum), step(7., 9., y + .5 * (6 - z)) + (~face_ & (z < 3))).clip(0, 1) * grows; H = np.clip(blur(full(hair), 6), 0, 1)[on]
    # where hair grows, as one smooth field over the points: the same on both sides, clear of ears and neck
    pv = np.zeros(len(v)); pn = np.zeros(len(v)); np.add.at(pv, T.ravel(), (H[:, None] * A).ravel()); np.add.at(pn, T.ravel(), A.ravel()); field = pv / np.maximum(pn, 1e-6); vx, vy, vz = v.T
    field *= ~((np.abs(vx) > 5.8) & (vy < 3.4) & (vy > -2.9) & (vz > -1.6) & (vz < 3)) * step(-4.6, -3.2, vy + .25 * vz) * np.where(vz > 1, step(.6, 2.2, vy), 1); E = np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]); E = np.concatenate([E, E[:, ::-1]]); many = np.maximum(np.bincount(E[:, 0], minlength=len(v)), 1); used = np.unique(tri)
    for i in range(0, len(used), 400): u = used[i:i + 400]; field[u] = np.maximum(field[u], field[used[np.argmin(((v[u, None] * [-1, 1, 1] - v[used][None]) ** 2).sum(2), 1)]])
    for _ in range(9): field = .4 * field + .6 * np.bincount(E[:, 0], field[E[:, 1]], len(v)) / many
    field *= ~((np.abs(vx) > 5.8) & (vy < 3.4) & (vy > -2.9) & (vz > -1.4) & (vz < 3)); f = pick(field[:, None])[:, 0]; near_hair = np.maximum(step(6.7, 7.8, y), step(7.6, 6.6, z - .5 * (6 - np.abs(x))) * step(5.2, 5.9, np.abs(x)) * step(-1.2, -.2, y)) * face_ * ~ear
    # her skin alone. Every hair of the picture goes, except brows and lashes: the hair itself is grown in 3D
    pf, zf = see(v, np.array(F['views']['front'])); used_ = np.unique(tri); used_ = used_[(v[used_, 2] > 4) & (n[used_, 2] > .1)]; tail = max(abs(v[used_[np.argmin(((pf[used_] - M['front'][k]) ** 2).sum(1))], 0]) for k in ('17', '26')); print('  brow ends', round(float(tail), 2)) 
    brow = (np.abs(x) > .7) & (np.abs(x) < tail + .15) & (y > 4.3) & (y < 7) & (z > 5.5) & face_; w = step(np.where(np.abs(x) < 2.2, .92, .74), .40, lum) * brow * (x < 0); k = np.random.default_rng(5).choice(len(x), 2600, p=w / w.sum()); brows = X[k]; m = np.polyfit(brows[:, 0], brows[:, 1], 3); d = brows[:, 1] - np.polyval(m, brows[:, 0]); brows = brows[np.abs(d - np.median(d)) < 2.1 * d.std()]; m = np.polyfit(brows[:, 0], brows[:, 1], 2); off = np.abs(y - np.polyval(m, -np.abs(x))); end = brows[:, 0].min(); near_hair = np.maximum(near_hair, brow * ((off > .75) | (np.abs(x) > tail + .3)) * (y > 4.9)); brows = brows[np.abs(brows[:, 1] - np.polyval(m, brows[:, 0])) < .52]; brow = brow & (off < .7) & (np.abs(x) < tail); brows[::2, 0] *= -1   # the fuller brow, for both sides
    printed = blur(full((lum < .80) * (near_hair > .1)), 5)[on] + blur(full((lum < .84) * brow), 7)[on]; K = ok & (printed < .06) & (f < .85) & (y > -12.2) & ~(~face_ & ((z > 5) | (y > -4.5))) & ~((np.abs(x) < 3) & (np.abs(y) < 2) & (z > 9) & (ahead < .42) & (lum < .72))
    lid = np.min([np.linalg.norm(X - c, axis=1) - e for c, e in eyes], 0); K &= ~((lid < .62) & (z > 6)); mouth = v[[L[i] for i in range(48, 60)]].mean(0); lips = (np.abs(x) < 3.1) & (np.abs(y - mouth[1]) < 1.35) & (z > 7); C1 = fill(full(C), full(K.astype(np.float32)) > .5)   # the lids too: their printed lashes and creases go
    shell = (np.abs(x) > 5.7) & (y < 4.6) & (y > -2.9) & (z < 3.1) & (z > -3.2); K &= ~shell; C1 = fill(full(C), full(K.astype(np.float32)) > .5)   # the ears: their folds are in the 3D shape, and printed ones never quite meet them
    # one tone for all of her: whatever changes slowly across the skin is the picture's light, and goes. Lips keep their colour, measured against the skin around them. No area is treated on its own, so there are no edges
    calm = K & ~lips & (lum > .3); before = C1[on]; slow = wide(fill(C1, full(calm.astype(np.float32)) > .5), 30); C1 = C1 / np.maximum(slow, .05) * tone; out_ = blur(full(1 - K.astype(np.float32), 1.), 14)[..., None]
    down = pick(n[:, 1:2])[:, 0]; neck = np.maximum.reduce([step(-7.6, -8.6, y), step(-.15, -.5, down) * step(-5, -6.4, y), step(3.4, 1.6, z) * step(-2.6, -4., y)]); neck = np.clip(blur(full(np.maximum(neck, shell)), 24) / np.maximum(blur(full(np.float32(1)), 24), .02), 0, 1)[..., None]   # measured on her skin only, so the edge of the sheet leaves no line
    C1 = C1 * (1 - neck) + tone * np.clip(C1 / np.maximum(blur(C1, 8), .02), .97, 1.03) * neck   # under the jaw and on the neck: one tone, and only her finest marks
    # smoother: patches a few millimetres wide go, freckles stay. Glints printed in the picture go too. Lips take the colour they have in the picture
    keep = np.clip(blur(full((lips | ((np.abs(x) < 2.2) & (np.abs(y) < 1.6) & (z > 8))).astype(np.float32)), 10), 0, 1)[..., None]; b5 = blur(C1, 7); b40 = wide(C1, 40); C1 = C1 * (1 - (1 - keep) * (1 - (b40 / np.maximum(b5, .02)).clip(.7, 1.3) ** .92)); C1 = np.minimum(C1, blur(C1, 10) * 1.06 + .01)
    shot = img[int(M['front']['50'][1]):int(M['front']['57'][1]), int(M['front']['49'][0]):int(M['front']['53'][0])].reshape(-1, 3); shot = shot[shot[:, 0] / shot[:, 1] > np.median(shot[:, 0] / shot[:, 1]) * .95]; red = lambda c: c[:, 0] / np.maximum(c[:, 1], .02); ring = v[[L[i] for i in range(48, 60)]]; inside = np.zeros(len(x), bool)
    for (ax, ay, _), (bx, by, _) in zip(ring, np.roll(ring, -1, 0)): inside ^= ((ay > y) != (by > y)) & (x < (bx - ax) * (y - ay) / (by - ay + 1e-12) + ax)
    lipc = inside & (z > ring[:, 2].min() - 1.5); LM = np.clip(blur(full(lipc.astype(np.float32)), 5), 0, 1)[..., None]; seam = np.interp(x, *(lambda o: (v[o, 0], v[o, 2]))(np.array(sorted([L[i] for i in range(60, 68)], key=lambda i: v[i, 0])))); wet = np.clip(blur(full(((lipc & (z < seam - .12)) | ((behind > .35) & (np.abs(x) < 3.6) & (np.abs(y - mouth[1]) < 1.7) & (z > 4))).astype(np.float32)), 6), 0, 1)[..., None]   # what turns in behind the line where the lips meet
    want = np.median(shot, 0); now_ = blur(C1 * LM, 40) / np.maximum(blur(LM, 40)[..., None] if blur(LM, 40).ndim == 2 else blur(LM, 40), .02); C1 = C1 * (1 - LM) + LM * np.clip(C1 / np.maximum(now_, .05), .95, 1.05) * want; C1 = C1 * (1 - wet) + np.array([.52, .25, .225]) * wet; print('  lips', (want * 255).round())
    under = (np.abs(x) < 2.3) & (y < v[L[30], 1] + .1) & (y > v[L[33], 1] - .75) & (z > 8) & ((down < -.12) | (y < v[L[33], 1] + .1) | (C1[on].mean(1) < tone.mean() * .9)); under = np.clip(blur(full(under.astype(np.float32)), 12) * 1.6, 0, 1)[..., None]; C1 = C1 * (1 - under) + tone * np.clip(C1 / np.maximum(blur(C1, 6), .02), .98, 1.02) * under   # its shade comes from the shape, not the picture
    # round the eyes, wide enough to take in the tips of the picture's lashes, most at the outer corners
    corner = np.min([np.hypot(np.abs(x) - 5.1, (y - v[L[36], 1]) * .8)], 0); eye_ = (((lid < .80) | (corner < 1.0)) & (z > 5)).astype(np.float32); eye_ = np.clip(blur(full(eye_), 16) * 1.5, 0, 1)[..., None]; C1 = C1 * (1 - eye_) + tone * np.clip(C1 / np.maximum(blur(C1, 6), .02), .985, 1.015) * eye_
    rng = np.random.default_rng(3); fine = blur(rng.normal(size=(N, W)), 1); fine /= fine.std(); blotch = wide(rng.normal(size=(N, W)), 40); blotch /= blotch.std(); C1 = C1 * (1 + (.009 * fine)[..., None] + (.006 * blotch)[..., None] * np.array([.5, 1, 1.1]) )
    warm = lambda c, q: np.exp(-(((np.abs(x) - c[0]) / q[0]) ** 2 + ((y - c[1]) / q[1]) ** 2 + ((z - c[2]) / q[2]) ** 2)); flush = .22 * warm((4.2, .2, 8.5), (1.9, 1.7, 3)) + .4 * warm((0, .3, 12), (1.3, 1.2, 2)) + .2 * warm((0, -7.2, 10), (1.6, 1, 2)) + .3 * blur(full(ear.astype(np.float32)), 40)[on] + .55 * step(.5, .05, lid) * (z > 6) + 1.6 * step(.10, .02, lid) * (z > 6); C1 = C1 * np.exp(full(flush)[..., None] * np.array([.0, -.085, -.095]))   # her own warmth, the same on both sides
    C1 = C1 * (1 - np.array([.24, .30, .32]) * np.clip(blur(full(((lum < .70) & brow & (off < .42)).astype(np.float32)), 6), 0, 1)[..., None])   # skin is a little darker between brow hairs
    parts = dict(forehead=(np.abs(x) < 4) & (y > 6) & (y < 8.5) & (z > 7), cheek=(np.abs(x) > 3) & (np.abs(x) < 5) & (np.abs(y) < 1.5) & (z > 6), temple=(np.abs(x) > 5.5) & (y > 3.8) & (y < 5.5) & (z > 4), byEar=(np.abs(x) > 6) & (np.abs(y) < 2) & (z > 2.6) & (z < 5), jaw=(np.abs(x) > 4.5) & (y < -3) & (y > -5.5) & (z > 3), chin=(np.abs(x) < 2) & (y < -5.6) & (y > -7) & (z > 8), underChin=(np.abs(x) < 3) & (down < -.6) & (y < -6.5) & (z > 4), neck=(y < -10) & (y > -12) & (z > 1), nape=(y < -8) & (y > -11) & (z < -1)); after = C1[on]
    for name, q in (('picture', before), ('now', after)): m = {k_: np.median(q[p], 0).mean() / tone.mean() for k_, p in parts.items() if p.any()}; print('  brightness of each part,', name, {k_: round(float(e), 2) for k_, e in m.items()}, 'spread', round(float(max(m.values()) / min(m.values()) - 1) * 100), '%')
    scalp = full(step(.22, .95, f) * np.where(np.abs(x) > 4, np.maximum(step(3.3, 4.4, y), step(-1.2, -2.1, z)), 1))[..., None] * .93; C1 = C1 * (1 - scalp) + np.array([.10, .072, .058]) * (1 + .15 * fine[..., None]) * scalp
    # how much of the sky each point sees: soft shade under the chin, in the ears, beside the nose
    seen = np.zeros(len(v)); full_ = np.zeros(len(v)); cloud = np.concatenate([v[tri].mean(1), v[used], (v[tri[:, 0]] + v[tri[:, 1]]) / 2]); golden = np.pi * (3 - 5 ** .5)
    for i in range(140):
        h = 1 - 2 * (i + .5) / 140; d = np.array([np.sqrt(1 - h * h) * np.cos(i * golden), h, np.sqrt(1 - h * h) * np.sin(i * golden)]); a1 = np.cross(d, [0, 1, 0] if abs(d[1]) < .9 else [1, 0, 0]); a1 /= np.linalg.norm(a1); a2 = np.cross(d, a1); cell = lambda q: (((q @ a1 + 24) / .42).astype(int), ((q @ a2 + 24) / .42).astype(int))
        top = np.full((116, 116), -99.); np.maximum.at(top, cell(cloud), cloud @ d); q = v + n * .25; c_ = np.clip(n @ d, 0, 1) * (1 + .5 * d[1]); seen += c_ * (top[cell(q)] < q @ d + .45); full_ += c_
    open_ = seen / np.maximum(full_, 1e-6)
    # the ears again, much finer: their folds are only millimetres deep
    e_ = used[(np.abs(v[used, 0]) > 5.9) & (v[used, 1] < 4.2) & (v[used, 1] > -2.8) & (np.abs(v[used, 2]) < 2.9) | (np.abs(v[used, 0]) < 2.2) & (v[used, 1] < v[L[30], 1] + .8) & (v[used, 1] > v[L[33], 1] - .8) & (v[used, 2] > 7.5)]; T3 = tri[np.isin(tri, e_).any(1)]; w3 = np.array([(i, j, 5 - i - j) for i in range(6) for j in range(6 - i)]) / 5; dense = np.einsum('kc,tcd->ktd', w3, v[T3]).reshape(-1, 3); fine_ = np.zeros(len(e_)); all3 = 0
    for i in range(90):
        h = 1 - 2 * (i + .5) / 90; d = np.array([np.sqrt(1 - h * h) * np.cos(i * golden), h, np.sqrt(1 - h * h) * np.sin(i * golden)]); a1 = np.cross(d, [0, 1, 0] if abs(d[1]) < .9 else [1, 0, 0]); a1 /= np.linalg.norm(a1); a2 = np.cross(d, a1); cell = lambda q: (((q @ a1 + 14) / .11).astype(int).clip(0, 255), ((q @ a2 + 14) / .11).astype(int).clip(0, 255)); top = np.full((256, 256), -99.); s1 = dense[:, 0] > 0; q = v[e_] + n[e_] * .05; c_ = np.clip(n[e_] @ d, 0, 1); hit = np.zeros(len(e_), bool)
        for sd in (True, False): top[:] = -99; np.maximum.at(top, cell(dense[s1 == sd]), dense[s1 == sd] @ d); m = (v[e_, 0] > 0) == sd; hit[m] = top[cell(q[m])] > q[m] @ d + .13
        fine_ += c_ * ~hit; all3 = all3 + c_
    rim = step(5.9, 6.9, np.abs(v[e_, 0])) * step(4.2, 3.6, v[e_, 1]) * step(-2.8, -2.2, v[e_, 1]); rim = np.maximum(rim, step(2.2, 1.7, np.abs(v[e_, 0])) * step(v[L[30], 1] + .8, v[L[30], 1] + .3, v[e_, 1]) * step(v[L[33], 1] - .8, v[L[33], 1] - .4, v[e_, 1]) * (v[e_, 2] > 7.5)); open_[e_] = open_[e_] * (1 - rim) + (lambda q, f: q + (1 - q) * f)(np.where(np.abs(v[e_, 0]) < 3, .06, .25), fine_ / np.maximum(all3, 1e-6)) * rim
    for _ in range(2): open_ = .5 * open_ + .5 * np.bincount(E[:, 0], open_[E[:, 1]], len(v)) / many
    print('  tone', (tone * 255).round(), 'hair', round(float(field[used].mean()), 2), 'open to light', np.percentile(open_[used], [5, 50, 95]).round(2)); near_eye = np.min([np.linalg.norm(v - c, axis=1) - e for c, e in eyes], 0) < .22; open_ = np.where(near_eye & (vz > 5), np.maximum(open_, .6), open_); nose_ = (np.abs(vx) < 1.8) & (vz > 7.5) & (vy < v[L[30], 1]) & (vy > v[L[33], 1] - .5); return np.clip(C1, 0, 1), field, tone, np.maximum(open_, np.where(nose_, .06, .25)), brows
