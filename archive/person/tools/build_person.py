"""Build a person: ICT FaceKit head (MIT) in one invented identity, with skin warped from a Rocketbox texture (MIT).
   python3 build_person.py <ict.pkl> <skin.tga> <out folder>"""
import sys, pickle, json, numpy as np
from PIL import Image
from scipy.interpolate import RBFInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates, distance_transform_edt
pkl, skin, out = sys.argv[1:4]; D = pickle.load(open(pkl, 'rb')); v, vt, F, M = D['v'], D['vt'], D['F'], D['m']
J = json.load(open('sources/ict-facekit/FaceXModel/vertex_indices.json')); L = J['idx_to_landmark_verts']
# split points where the picture has a seam, so each has one place in the picture
key, pv, pt, tri, mat = {}, [], [], [], []; names = sorted(set(M), key=M.index)
for f, m in zip(F, M):
    ids = []
    for a, b in f:
        k = (a, b)
        if k not in key: key[k] = len(pv); pv.append(a - 1); pt.append(b - 1)
        ids.append(key[k])
    for q in range(1, len(ids) - 1): tri.append((ids[0], ids[q], ids[q + 1])); mat.append(names.index(m))
pv = np.array(pv); pt = np.array(pt); tri = np.array(tri); mat = np.array(mat); uv = vt[pt]
first = {}; [first.setdefault(int(a), i) for i, a in enumerate(pv)]
print('points', len(pv), 'triangles', len(tri), {n: int((mat == i).sum()) for i, n in enumerate(names)}, 'uv', uv.min(0), uv.max(0))
np.savez(out + '/mesh.npz', pv=pv, uv=uv, tri=tri, mat=mat, names=np.array(names)); LU = np.array([uv[first[i]] for i in L]); print('landmarks', np.round(LU[[8, 17, 21, 27, 30, 33, 36, 39, 45, 48, 54, 51, 57]], 3).tolist(), np.round(v[[L[36], L[45], L[8]]], 1).tolist())
# where the same places are in the photographed skin, in pixels
px = {36: (447, 386), 39: (560, 385), 37: (478, 356), 38: (528, 353), 41: (478, 405), 40: (528, 408), 42: (727, 385), 45: (843, 386), 43: (760, 353), 44: (810, 356), 47: (760, 408), 46: (812, 405), 17: (410, 330), 18: (450, 306), 19: (505, 293), 20: (560, 298), 21: (607, 316), 22: (685, 316), 23: (730, 298), 24: (785, 293), 25: (838, 306), 26: (880, 330),
      27: (645, 385), 28: (645, 425), 29: (645, 462), 30: (645, 492), 31: (590, 538), 32: (617, 545), 33: (645, 550), 34: (672, 545), 35: (699, 538), 48: (540, 634), 54: (750, 634), 49: (585, 606), 50: (622, 589), 51: (645, 592), 52: (669, 589), 53: (705, 606), 59: (590, 655), 58: (620, 666), 57: (645, 669), 56: (672, 666), 55: (702, 655), 61: (622, 627), 62: (645, 627), 63: (669, 627), 65: (669, 631), 66: (645, 631), 67: (622, 631), 60: (552, 634), 64: (738, 634), 8: (645, 775)}
A = np.array([LU[k] for k in px]); B = np.array([px[k] for k in px], float) + [380, 200]; np.savez(out + '/land.npz', A=A, B=B, LU=LU)
