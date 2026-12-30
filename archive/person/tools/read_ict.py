"""Read the ICT FaceKit head into one file.  python3 read_ict.py sources/ict-facekit/FaceXModel work/ict.pkl"""
import sys, glob, os, pickle, numpy as np
src, out = sys.argv[1:3]; P = lambda f: np.array([l.split()[1:4] for l in open(f) if l.startswith('v ')], np.float32)
v, vt, F, m, now = [], [], [], [], ''
for l in open(src + '/generic_neutral_mesh.obj'):
    p = l.split()
    if not p: continue
    if p[0] == 'v': v.append([float(q) for q in p[1:4]])
    elif p[0] == 'vt': vt.append([float(q) for q in p[1:3]])
    elif p[0] == 'usemtl': now = p[1]
    elif p[0] == 'f': F.append([tuple(int(q) for q in c.split('/')[:2]) for c in p[1:]]); m.append(now)
v = np.array(v, np.float32); vt = np.array(vt, np.float32); d = {}
for f in sorted(glob.glob(src + '/*.obj')):
    n = os.path.basename(f)[:-4]
    if n != 'generic_neutral_mesh': d[n] = P(f) - v
pickle.dump(dict(v=v, vt=vt, F=F, m=m, d=d), open(out, 'wb')); print(len(v), 'points', len(F), 'faces', len(d), 'shapes')
