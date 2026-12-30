"""A made-up room far out of focus, drawn in real light values and blurred the way a lens does. python3 room.py <out.jpg>"""
import sys, numpy as np
from PIL import Image
from scipy.signal import fftconvolve
W, H = 1024, 1024; rng = np.random.default_rng(7); im = np.zeros((H, W, 3)); y, x = np.mgrid[0:H, 0:W]
im[:] = np.array([.30, .265, .225]) * (1.05 - .55 * x / W)[..., None] * (1.1 - .25 * y / H)[..., None]                     # plaster wall, lit from the window side
def box(x0, y0, x1, y1, c, a=1): im[int(y0):int(y1), int(x0):int(x1)] = im[int(y0):int(y1), int(x0):int(x1)] * (1 - a) + np.array(c) * a
box(0, 0, 215, 620, [2.6, 2.9, 3.1]); [box(k, 0, k + 14, 620, [.35, .32, .28]) for k in (0, 100, 205)]; [box(0, k, 215, k + 13, [.35, .32, .28]) for k in (190, 400, 610)]; box(225, 0, 330, 760, [.95, .90, .80], .75); [box(k, 0, k + 7, 760, [.55, .52, .46], .6) for k in range(230, 330, 19)]   # window, curtain
box(640, 250, 1000, 266, [.16, .10, .06]); box(640, 470, 1000, 486, [.16, .10, .06]); X = 650
while X < 985: w = rng.integers(12, 34); h = rng.integers(90, 165); c = np.array([[.30, .10, .07], [.10, .16, .20], [.42, .36, .26], [.12, .17, .11], [.35, .22, .09]][rng.integers(5)]) * rng.uniform(.6, 1.2); box(X, 250 - h, X + w, 250, c); X += w + rng.integers(1, 6)
X = 650
while X < 900: w = rng.integers(14, 38); h = rng.integers(90, 165); c = np.array([[.24, .09, .06], [.10, .13, .17], [.38, .33, .25], [.33, .21, .10]][rng.integers(4)]) * rng.uniform(.6, 1.1); box(X, 470 - h, X + w, 470, c); X += w + rng.integers(1, 6)
g = np.exp(-(((x - 945) / 34) ** 2 + ((y - 415) / 40) ** 2) ** 2); im += g[..., None] * np.array([3.2, 1.9, .8]); g = np.exp(-(((x - 945) / 150) ** 2 + ((y - 400) / 150) ** 2)); im += g[..., None] * np.array([.30, .17, .07])   # lamp
for _ in range(150): a = rng.normal(-1.57, .75); r = rng.uniform(40, 230); cx, cy = 430 + np.cos(a) * r, 700 + np.sin(a) * r; e = ((x - cx) / rng.uniform(10, 26)) ** 2 + ((y - cy) / rng.uniform(10, 26)) ** 2 < 1; im[e] = np.array([.07, .13, .05]) * rng.uniform(.5, 2.6)   # plant
box(0, 790, W, H, [.17, .12, .085]); box(360, 700, 500, 800, [.32, .19, .12])
r = 46; yy, xx = np.mgrid[-r:r + 1, -r:r + 1]; k = (xx * xx + yy * yy <= r * r).astype(float) * (1 + .35 * ((xx * xx + yy * yy) / r / r) ** 3); k /= k.sum(); pad = np.pad(im, ((r, r), (r, r), (0, 0)), mode='edge'); out = np.stack([fftconvolve(pad[..., c], k, 'valid') for c in range(3)], -1)
Image.fromarray((np.clip(out / 4, 0, 1) ** (1 / 2.2) * 255 + .5).astype(np.uint8)).save(sys.argv[1], quality=92)
