"""Lay a photographed skin on the scanned head using 468 matched face points, keeping the photograph's own brows, lids, lips and hairline.
   python3 build_photo_skin.py <folder> <skin.tga> <name> '<json>'"""
import sys, json; sys.path.insert(0, 'person/tools'); from face_points import run
import numpy as np; from PIL import Image, ImageDraw; from scipy.interpolate import RBFInterpolator, LinearNDInterpolator; from scipy.ndimage import gaussian_filter, map_coordinates, zoom
d, skin, name, opt = sys.argv[1:5]; opt = json.loads(opt); N = 2048
def find(a, b):
    for _ in range(4): P = run(a, b)[1](468, 0, 3); b = (P[:, 0].mean(), (P[:, 1].min() + P[:, 1].max()) / 2, 1.45 * np.ptp(P[:, 1]))
    q = [run(a, (b[0] + dx, b[1] + dy, b[2] * s))[1](468, 0, 3) for dx, dy, s in ((0, 0, 1), (6, 3, 1.03), (-6, -3, .97), (4, -5, 1.06), (-4, 5, .94))]; return np.mean(q, 0)[:, :2]
src = np.asarray(Image.open(skin).convert('RGB')).astype(np.float32) / 255; ref = np.asarray(Image.open('work/base.jpg')).astype(np.float32) / 255; Pp = find(src, (1025, 790, 1000)); Pr = find(ref, (500, 520, 700))
# where each point sits on the 3D head: through the test picture's own camera
J = json.load(open(d + '/base.json')); B = open(d + '/base.bin', 'rb').read(); g = lambda n: np.frombuffer(B, J['blocks'][n][2], J['blocks'][n][1], J['blocks'][n][0]); V = g('pos').reshape(-1, 3); uv = g('uv').reshape(-1, 2); f0, fn = J['groups']['M_Face']; T = g('tri').reshape(-1, 3)[f0 // 3:(f0 + fn) // 3].astype(int)
t = 1 / np.tan(np.radians(14) / 2); w = 120 - V[:, 2]; X = 500 + V[:, 0] * t / w * 500; Y = 500 - (V[:, 1] - .5) * t / w * 500; A, C_, D_ = [np.stack([X[T[:, k]], Y[T[:, k]]], 1) for k in range(3)]; ar = (C_[:, 0] - A[:, 0]) * (D_[:, 1] - A[:, 1]) - (C_[:, 1] - A[:, 1]) * (D_[:, 0] - A[:, 0]); Zt = V[T][:, :, 2].mean(1); U0 = []; keep = []
for i, (x, y) in enumerate(Pr):
    a = ((C_[:, 0] - x) * (D_[:, 1] - y) - (C_[:, 1] - y) * (D_[:, 0] - x)) / ar; b = ((D_[:, 0] - x) * (A[:, 1] - y) - (D_[:, 1] - y) * (A[:, 0] - x)) / ar; c = 1 - a - b; ok = (a >= -1e-3) & (b >= -1e-3) & (c >= -1e-3) & (ar < 0)
    if ok.any(): k = np.nonzero(ok)[0][np.argmax(Zt[ok])]; U0.append(uv[T[k]].T @ np.array([a[k], b[k], c[k]])); keep.append(i)
U0 = np.array(U0); P0 = Pp[keep]; good = (np.abs(U0[:, 0] - .5) < .33); U0, P0 = U0[good], P0[good]; keep = np.array(keep)[good]; print('matched', len(keep))
if '--dbg' in sys.argv: im = Image.open('work/base.jpg'); dr = ImageDraw.Draw(im); [dr.ellipse((x - 2, y - 2, x + 2, y + 2), fill=(0, 255, 0)) for x, y in Pr]; im.save('work/matched.jpg')
q = lambda y, x: 1 - x
ear = [((.105, .555), (178, 520)), ((.085, .475), (150, 625)), ((.045, .675), (110, 432)), ((.006, .58), (48, 540)), ((.14, .60), (215, 470))]; A2 = [[u, w_] for (u, w_), _ in ear] + [[1 - u, w_] for (u, w_), _ in ear] + [[.5, .10], [.2, .10], [.8, .10], [.02, .2], [.98, .2], [.5, .985], [.28, .97], [.72, .97]]; B2 = [[a + 380, b + 200] for _, (a, b) in ear] + [[1290 - a + 380, b + 200] for _, (a, b) in ear] + [[1025, 1160], [760, 1130], [1290, 1130], [520, 1000], [1530, 1000], [1025, 300], [840, 320], [1210, 320]]
Au = np.vstack([U0, A2]); Bp = np.vstack([P0, B2]); _, k = np.unique(Au.round(4), axis=0, return_index=True); f = RBFInterpolator(Au[k], Bp[k], kernel='thin_plate_spline', smoothing=2e-4, neighbors=None); gr = np.stack(np.meshgrid((np.arange(256) + .5) / 256, 1 - (np.arange(256) + .5) / 256), -1).reshape(-1, 2); W = f(gr).reshape(256, 256, 2); W = np.stack([zoom(W[..., c], 8, order=3, mode='nearest', grid_mode=True) for c in (0, 1)], -1)
col = np.stack([map_coordinates(src[..., c], [W[..., 1], W[..., 0]], order=3, mode='nearest') for c in range(3)], -1).clip(0, 1).astype(np.float32); U, Vv = np.meshgrid((np.arange(N) + .5) / N, 1 - (np.arange(N) + .5) / N); sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def G(a, s):
    k = 1
    while s / k > 6 and k < 32: k *= 2
    if k == 1: return gaussian_filter(a, s)
    b = a.reshape(N // k, k, N // k, k).mean((1, 3)); return zoom(gaussian_filter(b, s / k, mode='nearest'), k, order=1, mode='nearest', grid_mode=True)
LU = np.load(d + '/land.npz')['LU']
def poly(p, soft):
    im = Image.new('L', (N, N)); ImageDraw.Draw(im).polygon([(x * N, (1 - y) * N) for x, y in p], fill=255); return G(np.asarray(im).astype(np.float32) / 255, soft)
inner = poly(LU[[60, 61, 62, 63, 64, 65, 66, 67]] * [1, 1], 4); lips = poly(LU[48:60], 6); eyes = np.maximum(poly((LU[36:42] - LU[36:42].mean(0)) * .86 + LU[36:42].mean(0), 3), poly((LU[42:48] - LU[42:48].mean(0)) * .86 + LU[42:48].mean(0), 3))
n = np.median(col[(np.abs(U - .5) < .25) & (Vv > .3) & (Vv < .9) & (lips < .05) & (eyes < .05)], 0); lm_ = col.mean(2); near = np.maximum(poly((LU[36:42] - LU[36:42].mean(0)) * [1.12, 1.3] + LU[36:42].mean(0), 2), poly((LU[42:48] - LU[42:48].mean(0)) * [1.12, 1.3] + LU[42:48].mean(0), 2)); hole = (inner > .2) | (eyes > .35) | ((near > .4) & (lm_ < n.mean() * .52)) | ((poly((LU[48:60] - LU[48:60].mean(0)) * .93 + LU[48:60].mean(0), 2) > .4) & (lm_ < .74 * np.median(lm_[lips > .9]))); hole = G(hole.astype(np.float32), 2.5) > .2
def fill(c, ok):
    lv = [(c * ok[..., None], ok.astype(np.float32))]
    while lv[-1][1].shape[0] > 4: lv.append(tuple(z.reshape(z.shape[0] // 2, 2, z.shape[1] // 2, 2, *z.shape[2:]).mean((1, 3)) for z in lv[-1]))
    a, b = lv[-1]; cur = a / np.maximum(b, 1e-4)[..., None]
    for a, b in reversed(lv[:-1]): up = np.stack([zoom(cur[..., k], 2, order=1, grid_mode=True, mode='nearest') for k in range(3)], -1); w = np.clip(b * 2, 0, 1)[..., None]; cur = a / np.maximum(b, 1e-5)[..., None] * w + up * (1 - w)
    return cur
full = fill(col, ~hole); lowm = (~hole & (lips < .1) & (full.mean(2) > n.mean() * .62)).astype(np.float32); low = np.stack([G(full[..., c] * lowm, 75) / (G(lowm, 75) + 1e-3) for c in range(3)], -1); inside = sm(.02, .10, np.minimum(U, 1 - U)) * sm(.02, .12, Vv)
flat = full * (n / np.maximum(low, .08)) ** (opt.get('even', .55))
tone = np.array(opt.get('tone', (n * 255).tolist())) / 255; new = flat * (tone / n); lum = new.mean(2, keepdims=True); hairy = sm(.80, .62, G(new.mean(2), 3) / tone.mean())[..., None] * sm(.73, .80, Vv)[..., None]
rimw = np.maximum(sm(.07, .015, np.minimum(U, 1 - U)), np.maximum(sm(.17, .05, Vv), sm(.93, .985, Vv)))[..., None]; new = new * (1 - rimw) + tone * rimw
lidz = np.maximum(poly((LU[36:42] - LU[36:42].mean(0)) * [1.5, 3.4] + LU[36:42].mean(0) + [0, .012], 12), poly((LU[42:48] - LU[42:48].mean(0)) * [1.5, 3.4] + LU[42:48].mean(0) + [0, .012], 12))[..., None] * .75; ly = new.mean(2, keepdims=True); new = new * (1 - lidz) + (ly / tone.mean() * tone * [1.0, .985, .97]) * lidz; new = new * (1 + .10 * lidz)      # no eye shadow
mk = np.log(np.maximum(new, .02)) - np.log(np.maximum(np.stack([G(new[..., c], 12) for c in range(3)], -1), .02)); safe = (1 - np.clip(lips + eyes, 0, 1))[..., None]; new = new * np.exp(np.clip(mk, -.5, .5) * (opt.get('marks', 1.6) - 1) * safe)      # the marks the photograph has, a little clearer
g2 = lambda x, y, a, b: np.exp(-(((U - x) / a) ** 2 + ((Vv - y) / b) ** 2)); fl = g2(.33, .60, .085, .055) + g2(.67, .60, .085, .055) + .8 * g2(.5, .61, .05, .045) + .35 * g2(.5, .30, .06, .04) + .3 * (g2(.05, .55, .06, .12) + g2(.95, .55, .06, .12)); q0 = G(np.random.default_rng(8).normal(size=(N, N)).astype(np.float32), 26); q0 /= q0.std(); fl = fl * (1 + .22 * q0); new = new * np.exp(fl[..., None] * np.array([.02, -.13, -.11]) * opt.get('flush', 1))
rf = np.random.default_rng(9); fk = np.zeros((N, N), np.float32); m_ = g2(.36, .63, .10, .05) + g2(.64, .63, .10, .05) + 1.1 * g2(.5, .63, .06, .06) + .25 * g2(.5, .85, .2, .07)
for _ in range(int(2600 * opt.get('freckles', 1))):
    x, y = rf.random(), rf.random()
    if rf.random() > min(1, m_[int((1 - y) * (N - 1)), int(x * (N - 1))]): continue
    r_ = rf.uniform(1.1, 3.0); X0, Y0 = int(x * N), int((1 - y) * N); s_ = slice(max(0, Y0 - 9), Y0 + 10), slice(max(0, X0 - 9), X0 + 10); yy, xx = np.mgrid[s_]; fk[s_] = np.maximum(fk[s_], rf.uniform(.15, .75) * np.exp(-((xx - x * N) ** 2 + (yy - (1 - y) * N) ** 2) / (2 * r_ ** 2)))
new = new * np.exp(-fk[..., None] * np.array([.22, .36, .42]) * safe)
if opt.get('brow'):
    bo = opt['brow']; S = 2; im = Image.new('L', (N * S, N * S)); dr = ImageDraw.Draw(im); rb = np.random.default_rng(5); dark = G(((new.mean(2) < G(new.mean(2), 22) * .80)).astype(np.float32), 1.5); thick = bo.get('thick', .010)
    for side in (-1, 1):
        uu = np.linspace(.055, .215, 17) * side + .5; ys = []
        for u_ in uu: cx_ = int(u_ * N); sl = dark[int((1 - .86) * N):int((1 - .77) * N), max(0, cx_ - 12):cx_ + 12].sum(1); ys.append(1 - (int((1 - .86) * N) + (sl * np.arange(len(sl))).sum() / max(sl.sum(), 1e-3)) / N if sl.sum() > 8 else np.nan)
        ys = np.array(ys); okb = ~np.isnan(ys); py = np.poly1d(np.polyfit(np.linspace(0, 1, 17)[okb], ys[okb], 3))
        for _ in range(bo.get('hairs', 420)):
            t = rb.random(); h_ = np.clip(rb.normal() * .5, -1, 1); wd = thick * np.interp(t, [0, .15, .5, .8, 1], [.75, 1.05, 1, .6, .2]); x = .5 + side * (.055 + .16 * t); y = py(t) + h_ * wd
            if t < .1 and rb.random() < .5: continue
            sl_ = py.deriv()(t) / .16; a_ = np.arctan(sl_); lean = 1.2 * (1 - t) ** 2.4 + .12 - h_ * .45 * (t > .15) + rb.normal() * .10; L_ = (.013 + .009 * rb.random()) * (1 - .3 * t); pts = []
            for s1 in np.linspace(0, 1, 6): z_ = a_ + lean * (1 - .55 * s1); x += side * np.cos(z_) * L_ / 6; y += np.sin(z_) * L_ / 6; pts.append((x * N * S, (1 - y) * N * S))
            for j in range(5): dr.line([pts[j], pts[j + 1]], fill=int((215 - j * 32) * (.5 + .5 * rb.random())), width=3 if j < 2 else 2)
    br = np.asarray(im.resize((N, N), Image.LANCZOS)).astype(np.float32) / 255 * bo.get('strength', .6); bc = np.array(bo.get('colour', [86, 58, 40])) / 255; new = new * (1 - .22 * np.clip(G(br, 7) * 2, 0, 1)[..., None]); new = new * (1 - br[..., None]) + bc * br[..., None]
if opt.get('lip'): w = np.clip(lips, 0, 1)[..., None]; L_ = new.mean(2); L_ = L_ / np.median(L_[lips > .8]); new = new * (1 - .5 * w) + np.array(opt['lip']) / 255 * np.clip(L_, .5, 1.4)[..., None] * .5 * w
Image.fromarray((np.clip(new, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{d}/{name}_skin.jpg', quality=95, subsampling=0)
rng = np.random.default_rng(4); h = new.mean(2) / np.maximum(G(new.mean(2), 7), .02) - 1; h = np.clip(h * 5, -1, 1); no = rng.normal(size=(N, N)).astype(np.float32); po = G(no, 1.3) - G(no, 2.6); po /= po.std(); po = -np.clip(-po - .6, 0, 3); li = gaussian_filter(rng.normal(size=(N, N)), (1.2, 3.5)) + gaussian_filter(rng.normal(size=(N, N)), (3.5, 1.2)); li /= li.std(); cr = gaussian_filter(rng.normal(size=(N, N)), (14, 2.2)); cr /= cr.std(); Lx = np.clip(lips, 0, 1); H = (.42 * h + .15 * po + .10 * li) * (1 - .7 * Lx) + .24 * cr * Lx; H = np.clip(.5 + H * .30, 0, 1)
gs = lambda x, y, a, b: np.exp(-(((U - x) / a) ** 2 + ((Vv - y) / b) ** 2)); shine = np.clip(.42 + .28 * gs(.5, .60, .05, .06) + .20 * gs(.5, .87, .16, .05) + .12 * (gs(.34, .62, .06, .06) + gs(.66, .62, .06, .06)) + .12 * gs(.5, .31, .05, .04) + .30 * Lx, 0, 1)
Image.fromarray((np.stack([H, shine, Lx], -1) * 255 + .5).astype(np.uint8)).save(f'{d}/{name}_maps.png'); print(name, 'tone', (tone * 255).round(), 'median', (n * 255).round())
