"""Put the picture itself on the fitted head: its skin where the camera saw it, matching photographed skin everywhere else.
   python3 lay_photo.py <folder> <picture> <fit name> <base skin name> <out name>"""
import sys, json, numpy as np; from PIL import Image, ImageDraw; from scipy.ndimage import gaussian_filter, map_coordinates, zoom, minimum_filter
W, pic, fit, base, out = sys.argv[1:6]; N = 2048; z = np.load(f'{W}/{fit}_fit.npz'); m = np.load(W + '/mesh.npz'); v = z['v'].copy(); import pickle; D = pickle.load(open('work/ict.pkl', 'rb')); q = z['q']; dist = float(z['dist'])
for k, c in zip(z['expr'], z['ce']): v += D['d'][str(k)] * c
img = np.asarray(Image.open(pic).convert('RGB')).astype(np.float32) / 255; pv, uv, tri, mat = m['pv'], m['uv'], m['tri'], m['mat']; T = tri[mat == 0]; P = v[pv]
cx, sx, cy, sy, cz, sz = np.cos(q[0]), np.sin(q[0]), np.cos(q[1]), np.sin(q[1]), np.cos(q[2]), np.sin(q[2]); R = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]]) @ np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]])
X = P @ R.T; zz = dist / (dist - X[:, 2]); f = np.exp(q[5]); S = np.stack([q[3] * 100 + X[:, 0] * zz * f, q[4] * 100 - X[:, 1] * zz * f], 1)
n = np.zeros((len(v), 3)); t = pv[tri[mat <= 1]]; c = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]]); [np.add.at(n, t[:, k], c) for k in range(3)]; n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9; nz = (n[pv] @ R.T)
view = np.array([0, 0, dist]) - X; face = (nz * view).sum(1) / np.linalg.norm(view, axis=1)
def raster(A, tr, vals, h, w, depth=None):                                                                     # draw values over triangles
    o = np.zeros((h, w, vals.shape[1]), np.float32); zb = np.full((h, w), -1e9, np.float32)
    for a, b, c_ in tr:
        p = A[[a, b, c_]]; x0, y0 = np.floor(p.min(0)).astype(int); x1, y1 = np.ceil(p.max(0)).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, w - 1), min(y1, h - 1)
        if x1 < x0 or y1 < y0: continue
        yy, xx = np.mgrid[y0:y1 + 1, x0:x1 + 1]; d = (p[1, 1] - p[2, 1]) * (p[0, 0] - p[2, 0]) + (p[2, 0] - p[1, 0]) * (p[0, 1] - p[2, 1])
        if abs(d) < 1e-9: continue
        l0 = ((p[1, 1] - p[2, 1]) * (xx - p[2, 0]) + (p[2, 0] - p[1, 0]) * (yy - p[2, 1])) / d; l1 = ((p[2, 1] - p[0, 1]) * (xx - p[2, 0]) + (p[0, 0] - p[2, 0]) * (yy - p[2, 1])) / d; l2 = 1 - l0 - l1; ok = (l0 >= -.001) & (l1 >= -.001) & (l2 >= -.001)
        if depth is not None: dz = l0 * depth[a] + l1 * depth[b] + l2 * depth[c_]; ok &= dz > zb[y0:y1 + 1, x0:x1 + 1]; zb[y0:y1 + 1, x0:x1 + 1][ok] = dz[ok]
        o[y0:y1 + 1, x0:x1 + 1][ok] = (l0[ok][:, None] * vals[a] + l1[ok][:, None] * vals[b] + l2[ok][:, None] * vals[c_])
    return o, zb
K = 512; _, zb = raster(S / img.shape[0] * K, T, np.ones((len(P), 1), np.float32), K, int(K * img.shape[1] / img.shape[0]), X[:, 2])                 # what hides what
g, _ = raster(np.stack([uv[:, 0], 1 - uv[:, 1]], 1) * K * 2, T, np.c_[S, face, X[:, 2], np.ones(len(P))].astype(np.float32), K * 2, K * 2); g = np.stack([zoom(g[..., k], 2, order=1, grid_mode=True, mode='nearest') for k in range(5)], -1)
seen = map_coordinates(zb, [g[..., 1] / img.shape[0] * K - .5, g[..., 0] / img.shape[0] * K - .5], order=0, mode='nearest') < g[..., 3] + .45; sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
col = np.stack([map_coordinates(img[..., k], [g[..., 1], g[..., 0]], order=3, mode='nearest') for k in range(3)], -1).clip(0, 1); B = np.asarray(Image.open(f'{W}/{base}_skin.jpg')).astype(np.float32) / 255; U, V = np.meshgrid((np.arange(N) + .5) / N, 1 - (np.arange(N) + .5) / N)
def G(a, s): k = 8; b = a.reshape(N // k, k, N // k, k).mean((1, 3)); return zoom(gaussian_filter(b, s / k, mode='nearest'), k, order=1, mode='nearest', grid_mode=True)
w = sm(.30, .62, g[..., 2]) * seen * (g[..., 4] > .5) * sm(.93, .84, V) * sm(.16, .24, V); LU = np.load(W + '/land.npz')['LU']
def poly(p, soft): im = Image.new('L', (N, N)); ImageDraw.Draw(im).polygon([(x * N, (1 - y) * N) for x, y in p], fill=255); return gaussian_filter(np.asarray(im).astype(np.float32) / 255, soft)
gap = np.maximum.reduce([poly(LU[36:42], 4), poly(LU[42:48], 4), poly(LU[60:68], 4)]); w = w * (1 - np.clip(gap * 1.4, 0, 1))      # the eyeballs and the inside of the mouth are their own parts
med = np.median(col[(w > .9) & (V > .35) & (V < .8)], 0); hair = sm(.45, .62, col.mean(2) / med.mean()); top = sm(.76, .82, V); side = sm(.24, .30, np.abs(U - .5)); w = w * (1 - (1 - hair) * np.clip(top + side, 0, 1)); w = G(np.minimum(w, minimum_filter(w[::4, ::4], 5).repeat(4, 0).repeat(4, 1)), 14)
bm = np.median(B[(np.abs(U - .5) < .25) & (V > .35) & (V < .8)], 0); B = B * (med / bm); lo = lambda a: np.stack([G(a[..., k] * w, 90) / (G(w, 90) + 1e-3) for k in range(3)], -1); tie = np.clip(lo(col) / np.maximum(lo(B), .02), .6, 1.6); near = sm(0, .25, G(w, 90))[..., None]; B = B * (1 + (tie - 1) * near); new = B * (1 - w[..., None]) + col * w[..., None]
Image.fromarray((np.clip(new, 0, 1) * 255 + .5).astype(np.uint8)).save(f'{W}/{out}_skin.jpg', quality=95, subsampling=0); Image.open(f'{W}/{base}_maps.png').save(f'{W}/{out}_maps.png'); print('from the picture', round(float((w > .5).mean()), 2), 'tone', (med * 255).round())
