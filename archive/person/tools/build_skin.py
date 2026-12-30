"""Warp photographed skin (Rocketbox, MIT) onto the scanned head's own layout, take its lighting out, comb new brows, and make the maps the page needs.
   python3 build_skin.py <folder> <skin.tga> <name> '<json: tone, brow, lip, even, warm>'"""
import sys, json, numpy as np, pickle
from PIL import Image, ImageDraw
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates, zoom
d, skin, name, opt = sys.argv[1:5]; opt = json.loads(opt); tone = np.array(opt.get('tone', [120, 76, 53])) / 255; N = 2048
def G(a, s):                                                                    # wide blurs on a smaller copy, which looks the same and is far quicker
    k = 1
    while s / k > 6 and k < 32: k *= 2
    if k == 1: return gaussian_filter(a, s)
    b = a.reshape(N // k, k, N // k, k).mean((1, 3)); b = gaussian_filter(b, s / k, mode='nearest'); return zoom(b, k, order=1, mode='nearest', grid_mode=True)
G3 = lambda a, s: np.stack([G(a[..., c], s) for c in range(3)], -1)
m = np.load(d + '/mesh.npz'); l = np.load(d + '/land.npz'); A, B, LU = l['A'], l['B'], l['LU']; src = np.asarray(Image.open(skin).convert('RGB')).astype(np.float32) / 255
v = pickle.load(open('work/ict.pkl', 'rb'))['v']; uv, pv = m['uv'], m['pv']; face = uv[:, 0] <= 1; P = v[pv]
def at(x, y): q = np.hypot(P[:, 0] - x, P[:, 1] - y) - P[:, 2] * .05; q[~face] = 99; return uv[np.argmin(q)]
extra = [((0, 9.6), (645, 105)), ((-3.5, 9.0), (520, 120)), ((3.5, 9.0), (770, 120)), ((-6.2, 5.8), (345, 300)), ((6.2, 5.8), (945, 300)), ((0, 7.4), (645, 200)), ((-4, -7.0), (500, 765)), ((4, -7.0), (790, 765)), ((-6.4, -2.5), (330, 640)), ((6.4, -2.5), (960, 640)), ((-5.6, .6), (395, 500)), ((5.6, .6), (895, 500)), ((-3.4, -.6), (520, 560)), ((3.4, -.6), (770, 560))]
A2 = [at(*p) for p, _ in extra] + [[.5, .10], [.2, .10], [.8, .10], [.02, .2], [.98, .2]]; B2 = [q for _, q in extra] + [[645, 960], [380, 930], [910, 930], [140, 800], [1150, 800]]
keep = np.array([k for k in range(len(A)) if np.abs(LU[17:27] - A[k]).sum(1).min() > 1e-6]); A = np.vstack([A[keep], np.array(A2)]); B = np.vstack([B[keep], np.array(B2, float) + [380, 200]]); _, k = np.unique(A.round(4), axis=0, return_index=True)
f = RBFInterpolator(A[k], B[k], kernel='thin_plate_spline', smoothing=1e-3); g = np.stack(np.meshgrid((np.arange(256) + .5) / 256, 1 - (np.arange(256) + .5) / 256), -1).reshape(-1, 2); W = f(g).reshape(256, 256, 2); W = np.stack([zoom(W[..., c], 8, order=3, mode='nearest') for c in (0, 1)], -1)
col = np.stack([map_coordinates(src[..., c], [W[..., 1], W[..., 0]], order=3, mode='nearest') for c in range(3)], -1).clip(0, 1).astype(np.float32); lum = col.mean(2)
U, V = np.meshgrid((np.arange(N) + .5) / N, 1 - (np.arange(N) + .5) / N); sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1)); wx, wy = W[..., 0] - 380, W[..., 1] - 200
def poly(ids, grow=1., soft=4):
    p = LU[ids]; c = p.mean(0); q = (c + (p - c) * grow) * [N, -N] + [0, N]; im = Image.new('L', (N, N)); ImageDraw.Draw(im).polygon([tuple(x) for x in q], fill=255); return G(np.asarray(im).astype(np.float32) / 255, soft)
lips = poly(list(range(48, 60)), 1.04, 7); inner = poly([60, 61, 62, 63, 64, 65, 66, 67], 1.12, 6) > .15; eyeR, eyeL = poly(list(range(36, 42)), 1.0, 3), poly(list(range(42, 48)), 1.0, 3)
# where the photograph's own brows sit, wherever the warp left them
px = lambda x, y, rx, ry: np.hypot((wx - x) / rx, (wy - y) / ry) < 1
band = (wy > 268) & (wy < 352) & (wx > 385) & (wx < 905); browN = G(((lum < G(lum, 40) * .86) & band).astype(np.float32), 9) > .05
# places where the picture is not usable skin: hair, brows, open eyes, the mouth opening, ears and earrings
inface = np.hypot((wx - 645) / 268, (wy - 460) / 345) < 1; below = (wy > 700) & (np.abs(wx - 645) < 235) & (wy < 930); ok0 = (inface & (wy > 142)) | below; hair = G(((lum < .30) & (wy < 330) & ~browN & ((wy < 215) | (np.abs(wx - 645) > 235))).astype(np.float32), 9) > .03
nos = np.minimum(np.hypot((U - .5 + .022) / .018, (V - .562) / .014), np.hypot((U - .5 - .022) / .018, (V - .562) / .014)) < 1
corner = np.minimum(*[np.hypot(U - LU[i][0], (V - LU[i][1])) for i in (48, 54)]) < .016
hole = ~ok0 | hair | browN | (eyeR + eyeL > .3) | inner | corner; hole = G(hole.astype(np.float32), 6) > .12
n = np.median(col[~hole & (V > .3) & (V < .9) & (lips < .05)], 0)
def fill(c, ok):
    lv = [(c * ok[..., None], ok.astype(np.float32))]
    while lv[-1][1].shape[0] > 4: lv.append(tuple(q.reshape(q.shape[0] // 2, 2, q.shape[1] // 2, 2, *q.shape[2:]).mean((1, 3)) for q in lv[-1]))
    a, b = lv[-1]; cur = (a + n * .05) / (b + .05)[..., None]
    for a, b in reversed(lv[:-1]): up = np.stack([zoom(cur[..., k], 2, order=1) for k in range(3)], -1); w = np.clip(b * 2, 0, 1)[..., None]; cur = a / np.maximum(b, 1e-5)[..., None] * w + up * (1 - w)
    return cur
full = fill(col, ~hole); ev = opt.get('even', .85)
low = G3(full, 90); flat = full * (n / low) ** ev; md = G3(flat, 26); k = (1 - np.clip(lips * 1.3, 0, 1))[..., None]; flat = flat * (n / np.maximum(md, .02)) ** (.60 * ev * k)                      # take the lighting out, keep the marks
fine = flat - G3(flat, 9)
# real detail for the places the photograph did not cover, taken from the cheek and neck around it
x0, x1, y0, y1 = [int(q * N) for q in (.27, .40, .44, .57)]; tile = fine[y0:y1, x0:x1]; tile = np.concatenate([tile, tile[:, ::-1]], 1); tile = np.concatenate([tile, tile[::-1]], 0); th, tw = tile.shape[:2]; ti = tile[np.arange(N)[:, None] % th, np.arange(N)[None] % tw]
soft = G(hole.astype(np.float32), 8)[..., None] * (1 - inner[..., None]); flat = flat + ti * soft * .8; fine = fine + ti * soft * .8
rng = np.random.default_rng(4); flat = np.clip(flat, .02, 1); r = flat / n
# marks and warmth stay; the tone itself is the one asked for. Darker skin shows less redness, so its marks shift the tone less in colour and more in light
lr = np.log(r); lm = lr.mean(2, keepdims=True); lr = lm * opt.get('marks', .85) + (lr - lm) * opt.get('colour', .7); new = tone * np.exp(np.clip(lr, -1.4, .5))
lipc = np.array(opt.get('lip', [138, 72, 64])) / 255; lt = lum_l = fill(col, ~(inner | corner | ~ok0)).mean(2); lt = lt / np.median(lt[lips > .8]); w = np.clip(lips, 0, 1)[..., None]; upper = sm(.44, .47, V)[..., None]; new = new * (1 - w) + (lipc * (1 - .22 * upper) * (np.clip(lt, .5, 1.5)[..., None] ** .8)) * w
q = lambda s: (lambda a: a / a.std())(G(rng.normal(size=(N, N)).astype(np.float32), s)); b1, b2 = q(20), q(64); new *= (1 + .012 * b1 + .018 * b2)[..., None] * (1 + np.array([.010, -.003, -.008]) * b2[..., None])
warm = sum(np.exp(-(((U - .5 - s * .17) / .075) ** 2 + ((V - .60) / .055) ** 2)) for s in (-1, 1)) + .8 * np.exp(-(((U - .5) / .045) ** 2 + ((V - .60) / .04) ** 2)); new *= 1 + warm[..., None] * np.array([.05, -.035, -.03]) * opt.get('warm', 1)
# brows, one hair at a time
S = 2; im = Image.new('L', (N * S, N * S)); dr = ImageDraw.Draw(im); bo = opt.get('brow', {}); full_, lift, thick = bo.get('hairs', 520), bo.get('lift', 0), bo.get('thick', .0155)
for side, ids in ((-1, [21, 20, 19, 18, 17]), (1, [22, 23, 24, 25, 26])):
    c = LU[ids].copy(); t0 = np.linspace(0, 1, 5); cx = np.poly1d(np.polyfit(t0, c[:, 0], 2)); cy = np.poly1d(np.polyfit(t0, c[:, 1], 3))
    for _ in range(full_):
        t = rng.random() ** 1.05; h = rng.normal() * .42; h = np.clip(h, -1, 1); wd = thick * (np.sin(np.pi * min(1, (t + .16) / .55) * .5) * (1 - .82 * t ** 2.2)); x, y = cx(t * .98 + .03), cy(t * .98 + .03) + lift * np.sin(np.pi * t) + h * wd
        if t < .16 and rng.random() < .55: continue
        dx, dy = np.polyder(cx)(t), np.polyder(cy)(t); a = np.arctan2(dy, abs(dx)); lean = (1.15 * (1 - t) ** 2.2 + .10) + (-h * .55 if t > .2 else 0) + rng.normal() * .10; L_ = (.018 + .010 * rng.random()) * (1 - .35 * t); pts = []
        for s in np.linspace(0, 1, 6): z = a + lean * (1 - .55 * s); x += side * np.cos(z) * L_ / 6; y += np.sin(z) * L_ / 6 * 1.15; pts.append((x * N * S, (1 - y) * N * S))
        for j in range(5): dr.line([pts[j], pts[j + 1]], fill=int((235 - j * 28) * (.65 + .35 * rng.random()) * (1 - .75 * max(0, t - .72) / .28)), width=3 if j < 3 else 2)
br = np.asarray(im.resize((N, N), Image.LANCZOS)).astype(np.float32) / 255; und = G(br, 9); bc = np.array(bo.get('colour', [30, 19, 14])) / 255; new = new * (1 - .42 * np.clip(und * 1.5, 0, 1)[..., None]) ; new = new * (1 - br[..., None] * .92) + bc * br[..., None] * .92
# a trace of darker lash line where the lids meet
lid = np.clip(poly(list(range(36, 42)), 1.10, 5) + poly(list(range(42, 48)), 1.10, 5), 0, 1) * sm(.700, .716, V); new *= 1 - .45 * opt.get('liner', 1) * lid[..., None]
rimw = np.maximum(sm(.07, .015, np.minimum(U, 1 - U)), np.maximum(sm(.17, .05, V), sm(.93, .985, V)))[..., None]; new = new * (1 - rimw) + tone * rimw   # meets the plain skin of the back and shoulders with no line
Image.fromarray((np.clip(new, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{d}/{name}_skin.jpg', quality=94, subsampling=0)
h = fine.mean(2); h = np.clip(h / (h[~hole].std() * 4), -1, 1) * (1 - np.clip(lips, 0, 1) * .3); no = rng.normal(size=(N, N)).astype(np.float32); po = G(no, 1.3) - G(no, 2.6); po /= po.std(); po = -np.clip(-po - .6, 0, 3); li = gaussian_filter(rng.normal(size=(N, N)), (1.2, 3.5)) + gaussian_filter(rng.normal(size=(N, N)), (3.5, 1.2)); li /= li.std()
Lx = np.clip(lips, 0, 1); cre = G(rng.normal(size=(N, N)).astype(np.float32), 1) * 0; cr = gaussian_filter(rng.normal(size=(N, N)), (14, 2.2)); cr /= cr.std(); H = (.46 * h + .15 * po + .09 * li) * (1 - .75 * Lx) + .26 * cr * Lx + br * .35; H = np.clip(.5 + H * .30, 0, 1)
gs = lambda x, y, a, b: np.exp(-(((U - x) / a) ** 2 + ((V - y) / b) ** 2)); shine = np.clip(.40 + .30 * gs(.5, .60, .05, .06) + .20 * gs(.5, .87, .16, .05) + .10 * (gs(.34, .62, .06, .06) + gs(.66, .62, .06, .06)) + .12 * gs(.5, .31, .05, .04) + .34 * Lx + .05 * b1 - .25 * br, 0, 1)
Image.fromarray((np.stack([H, shine, Lx], -1) * 255 + .5).astype(np.uint8)).save(f'{d}/{name}_maps.png'); print(name, 'tone', new[~hole].mean(0).round(3), 'covered', round(float(1 - hole.mean()), 2))
