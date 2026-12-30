"""Grows her hair: curls swept up from the hairline into a bun, as in the picture. Used by build_face.py. Needs numpy.
Each lock is a line of points: x, y, z, width, shade. A width of 0 ends a lock."""
import numpy as np
import json, os
BUN, BALL = np.array(json.load(open('portrait/hair.json'))['bun']), 3.5   # where the bun sits and how big it is, cm
def pack(h):
    o = np.zeros(len(h) + 4, dtype=[('p', '<i2', 3), ('w', 'u1'), ('s', 'u1')]); q = o[2:-2]; q['p'] = np.round(h[:, :3] * 1000); q['w'] = np.clip(np.round(h[:, 3] * 2000), 0, 255); q['s'] = np.round(h[:, 4] * 255); o['p'][:2] = q['p'][0]; o['p'][-2:] = q['p'][-1]; return o
def brows(root, v, face, tri, seed=4):
    """Single hairs where the picture has them: upright by the nose, lying down toward the temple. Each point is tied to the three nearest points of the face, so it moves with her."""
    rng = np.random.default_rng(seed); n = np.zeros_like(v); c = np.cross(v[tri[:, 1]] - v[tri[:, 0]], v[tri[:, 2]] - v[tri[:, 0]]); [np.add.at(n, tri[:, k], c) for k in range(3)]; n /= np.linalg.norm(n, axis=1)[:, None] + 1e-9; k = len(root); side = np.sign(root[:, 0]); M = 6
    d = ((root[:, None] - v[face][None]) ** 2).sum(2); at = np.argpartition(d, 3, 1)[:, :3]; w = 1 / (np.take_along_axis(d, at, 1) + .01); w /= w.sum(1)[:, None]; at = face[at]; up = (n[at] * w[..., None]).sum(1); up /= np.linalg.norm(up, axis=1)[:, None]
    t = np.zeros(k); high = np.zeros(k)
    for s in (-1, 1): m = side == s; x = np.abs(root[m, 0]); a, b = np.percentile(x, [2, 98]); t[m] = np.clip((x - a) / (b - a), 0, 1); high[m] = root[m, 1] - np.polyval(np.polyfit(x, root[m, 1], 3), x)
    lean = np.interp(t, [0, .15, .4, .7, 1], [1.35, 1.0, .5, .05, -.45]) - np.clip(high * 1.5, -.5, .7) + rng.normal(size=k) * .13; long = np.interp(t, [0, .3, .7, 1], [.55, .75, .65, .42]) * rng.uniform(.7, 1.15, k); s = np.linspace(0, 1, M)[None]; g = lean[:, None] - s * .35
    step = np.stack([np.cos(g) * side[:, None], np.sin(g), np.zeros_like(g)], 2); step -= up[:, None] * (step * up[:, None]).sum(2)[..., None]; p = root[:, None] + np.cumsum(step, 1) * (long / M)[:, None, None] + up[:, None] * (.012 + .07 * np.sin(s * 2.4))[..., None]
    wd = np.broadcast_to((.0125 * rng.uniform(.7, 1.2, k))[:, None], (k, M)) * np.array([.8, 1, .9, .7, .4, 0]); h = np.concatenate([p, wd[..., None], np.broadcast_to(rng.uniform(.7, 1.0, k)[:, None, None], (k, M, 1))], 2).reshape(-1, 5); return pack(h), at.astype('<u2'), w.astype('<f4')
def grow(v, tri, hair, seed=11):
    rng = np.random.default_rng(seed); mid = np.array([0, 4.5, 1.5]); unit = lambda a: a / (np.linalg.norm(a, axis=-1, keepdims=True) + 1e-9)
    n = np.zeros_like(v); c = np.cross(v[tri[:, 1]] - v[tri[:, 0]], v[tri[:, 2]] - v[tri[:, 0]]); [np.add.at(n, tri[:, k], c) for k in range(3)]
    ear = (np.abs(v[:, 0]) > 6.6) & (v[:, 1] < 3.9) & (v[:, 1] > -2.6) & (np.abs(v[:, 2]) < 2.4); on = np.unique(tri); on = on[(v[on, 1] > -6) & ~ear[on] & ((n[on] * (v[on] - mid)).sum(1) > 0)]; far = np.linalg.norm(v[on] - mid, axis=1); way = unit(v[on] - mid)
    def skull(d):   # how far out the head reaches in each direction
        o = np.empty(len(d)); 
        for i in range(0, len(d), 4000): s = d[i:i + 4000] @ way.T; k = np.argpartition(-s, 4, 1)[:, :4]; w = np.exp((np.take_along_axis(s, k, 1) - 1) * 3000) + 1e-9; o[i:i + 4000] = (far[k] * w).sum(1) / w.sum(1)
        return o
    out = []
    def lay(p, width, shade, root=.35):   # p: hairs x points x 3
        t = np.linspace(0, 1, p.shape[1]); w = width[:, None] * np.clip(np.minimum(t * (9 if root > .2 else 3) + root, (1 - t) * 4), 0, 1); w[:, -1] = 0; out.append(np.concatenate([p, w[..., None], np.clip(shade, 0, 1)[..., None]], 2).reshape(-1, 5))
    def curls(p, wide, turns, hairs, thick, shade, floor=None, flat=1., flow=0., root=.35):   # each line becomes a curl: several hairs that wind together, a little apart
        k = len(p); t = unit(np.gradient(p, axis=1)); a = unit(np.cross(t, unit(p - mid) + 1e-3)); b = np.cross(t, a); s = np.linspace(0, 1, p.shape[1])[None]; start = rng.uniform(0, 6.3, k)[:, None]; hand = rng.choice([-1, 1], k, p=[.5 - flow * .35, .5 + flow * .35])[:, None]; start = start * (1 - flow) + flow * (p[:, 0] @ np.array([1.1, 1.7, 1.3]))[:, None]   # flow: neighbours wave together
        for _ in range(hairs):
            g = start + hand * turns[:, None] * s * 2 * np.pi + rng.normal(size=(k, 1)) * .13; r = wide[:, None] * np.clip(s * 4, 0, 1) * rng.uniform(.88, 1.1, (k, 1)); o = rng.normal(size=(k, 1, 3)) * .026 * (1 + s[..., None]); q = p + a * (np.cos(g) * r)[..., None] + b * (np.sin(g) * r * flat)[..., None] + o
            if floor is not None: e = q - mid; f = np.linalg.norm(e, axis=2); low = skull(unit(e.reshape(-1, 3))).reshape(f.shape) + floor; q = mid + e * (np.maximum(f, low) / f)[..., None]
            lay(q, thick * rng.uniform(.7, 1.3, k), (shade + rng.normal(size=k) * .06)[:, None] - np.sin(g) * np.clip(wide * 1.6, 0, .55)[:, None], root)   # the outer side of a curl catches the light, the inner side is dark
    m3 = v[tri].mean(1); ok = ~ear[tri].any(1) & ~((np.abs(m3[:, 0]) > 5) & (m3[:, 1] < 3.7) & (m3[:, 1] > -3) & (m3[:, 2] > -1.75) & (m3[:, 2] < 3.4)) & ~((m3[:, 1] < 2) & (m3[:, 2] > -1.5)); goal = unit(BUN - mid); f3 = hair[tri].mean(1)
    def roots(count, lo, hi):   # places on the scalp where the hair field is between lo and hi
        T = tri[ok & (f3 > lo) & (f3 < hi)]; area = np.linalg.norm(np.cross(v[T[:, 1]] - v[T[:, 0]], v[T[:, 2]] - v[T[:, 0]]), axis=1); k = rng.choice(len(T), count, p=area / area.sum() if hi > 1 else area * f3[ok & (f3 > lo) & (f3 < hi)] ** 1.5 / (area * f3[ok & (f3 > lo) & (f3 < hi)] ** 1.5).sum()); a, b = np.sort(rng.random((2, count)), 0); w = np.stack([a, b - a, 1 - b], 1); return (v[T[k]] * w[..., None]).sum(1)
    RISE = lambda d: np.clip(1.05 - .75 * np.clip(d[:, 2] * 1.25, 0, 1), .25, 1) + 3.6 * np.clip(-d[:, 2] * 1.5, 0, 1) * np.clip(d[:, 1] * 1.6 + .85, 0, 1)   # flat over the forehead, fuller behind
    def sweep(root, long, lift, M, bow=.10):   # lines over the skull toward the bun
        count = len(root); d0 = unit(root - mid); ang = np.arccos(np.clip(d0 @ goal, -1, 1)); ln = np.clip(long / 9.5, 0, np.maximum(ang - .10, .08)); s = np.linspace(0, 1, M); side = unit(np.cross(d0, goal)); fwd = unit(np.cross(side, d0)); th = s[None] * ln[:, None]
        d = unit(d0[:, None] * np.cos(th)[..., None] + fwd[:, None] * np.sin(th)[..., None] + side[:, None] * ((rng.normal(size=count) * bow)[:, None] * np.sin(s * np.pi * .8)[None])[..., None]); return mid + d * (skull(d.reshape(-1, 3)).reshape(count, M) + lift[:, None] * RISE(d0)[:, None] * np.clip(s * 1.6, 0, 1) + .02)[..., None], ln * 9.5
    # close to the scalp: straight-ish hair pulled back, so no skin shows between the curls
    p, ln = sweep(roots(3600, .42, 9), rng.uniform(4, 8, 3600), rng.uniform(.02, .16, 3600), 16); curls(p, rng.uniform(.03, .07, 3600), ln / 1.9, 1, .055, np.full(3600, .12), .015)
    # the curls themselves
    for count, lift, hairs in ((1150, .30, 13), (620, .66, 13)): p, ln = sweep(roots(count, .58, 9), rng.uniform(4.5, 8.5, count), lift * rng.uniform(.6, 1.35, count), 30); curls(p, rng.uniform(.24, .46, count), ln / rng.uniform(1.9, 3.0, count), hairs, .017, .34 + lift * .35 + rng.normal(size=count) * .12, .02, .6, .75, .12)
    # the hairline: fine short hairs, sparse at the front edge, some curling onto the skin
    p, ln = sweep(roots(7000, .10, .80), rng.uniform(1.8, 4.6, 7000), rng.uniform(.01, .12, 7000), 16, .16); curls(p, rng.uniform(.05, .19, 7000), ln / rng.uniform(1.4, 2.6, 7000), 1, .0075, np.full(7000, .95), .01, .5, .7, .05)
    p, ln = sweep(roots(420, .30, .70), rng.uniform(1.6, 3.4, 420), rng.uniform(.03, .2, 420), 22, .12); curls(p, rng.uniform(.10, .26, 420), ln / 1.7, 3, .0075, np.full(420, .9), .012, .5, 0., .05)
    # stray hairs that stand off the outline and soften it
    p, ln = sweep(roots(520, .7, 9), rng.uniform(3, 7, 520), rng.uniform(.5, 1.1, 520), 24, .3); curls(p, rng.uniform(.25, .6, 520), ln / rng.uniform(2, 3.5, 520), 1, .010, np.full(520, .75), .02)
    # the bun: loose rings, on a ball and through it
    for count, inside, hairs in ((420, .74, 9), (520, .95, 14), (130, 1.06, 9), (160, 1.12, 1)):
        d = unit(rng.normal(size=(count, 3))); d = d[(d @ unit(mid - BUN)) < .75]; count = len(d); M = 32; s = np.linspace(-1, 1, M); a = unit(np.cross(d, rng.normal(size=(count, 3)))); ln = rng.uniform(.4, .85, count); q = unit(d[:, None] * np.cos(s * ln[:, None])[..., None] + a[:, None] * np.sin(s * ln[:, None])[..., None]); size = BALL * inside * np.array([1.16, .86, 1.08]) * (1 + rng.normal(size=count) * .05)[:, None]
        curls(BUN + q * size[:, None], rng.uniform(.42, .78, count), rng.uniform(1.0, 1.9, count), hairs, .019 if hairs > 1 else .010, np.clip(inside * 1.1 - .66 + rng.normal(size=count) * .12, 0, 1))
    k = 150; d = unit(rng.normal(size=(k * 3, 3))); d = d[(d @ unit(mid - BUN)) < .35][:k]; k = len(d); a = unit(np.cross(d, rng.normal(size=(k, 3)))); s = np.linspace(-.25, 1.15, 34) * 2 * np.pi; r = rng.uniform(.45, .85, k); base = BUN + d * BALL * np.array([1.16, .86, 1.08]) * .93 + d * (r * .15)[:, None]
    ring = base[:, None] + (d[:, None] * np.sin(s)[None, :, None] + a[:, None] * np.cos(s)[None, :, None]) * r[:, None, None] + np.cross(d, a)[:, None] * (np.linspace(-.35, .35, 34)[None] * rng.choice([-1, 1], k)[:, None])[..., None]; curls(ring, np.full(k, .035), np.full(k, 2.), 16, .017, rng.uniform(.4, .8, k))
    p, _ = sweep(roots(210, .75, 9), rng.uniform(1.6, 2.6, 210), rng.uniform(.22, .38, 210), 24, .2); curls(p, rng.uniform(.28, .46, 210), rng.uniform(1.0, 1.7, 210), 13, .016, rng.uniform(.4, .75, 210), .02)
    h = np.concatenate(out); print('  hair', sum(len(o) for o in out), 'points', h[:, :3].min(0).round(1), h[:, :3].max(0).round(1)); return pack(h)
