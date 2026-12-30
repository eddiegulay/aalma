"""Makes the small table that turns what James says into her expressions:  python3 tools/build_james.py sources/james models/james
James (NVIDIA Audio2Face-3D v2.3.1) gives 140 numbers for the skin and 10 for the tongue, made for his own head. His files also hold the ARKit shapes on that head,
so the best mix of ARKit shapes for any of his numbers is a small sum worked out here once. The 57 MB of meshes are then not needed when she speaks. Needs numpy."""
import sys, json, os, numpy as np
src, out = sys.argv[1:3]; load = lambda f: np.load(f'{src}/{f}', allow_pickle=False); D = load('model_data.npz'); conf = json.load(open(f'{src}/network_info.json')); table, info = [], {}
def solve(name, shapes, mean, S, skip, only=None):
    names = [n.decode() if isinstance(n, bytes) else str(n) for n in S['poseNames']]; names = [n for n in names if n != 'neutral' and n not in skip and np.abs(S[n]).max() > 1e-4]
    at = np.arange(len(mean)) if only is None else np.unique(only); B = np.stack([S[n][at].ravel() for n in names], 1).astype(np.float64); M = shapes[:, at].reshape(len(shapes), -1).T.astype(np.float64); rest = (mean - S['neutral'])[at].ravel().astype(np.float64)
    size = float(np.trace(B.T @ B) / len(names)); print(f'  {name}: {len(names)} shapes from {M.shape[1]} numbers, {len(at)} points, his mean face is {np.abs(rest).max():.2f} cm from rest at most')
    rng = np.random.default_rng(1); info[name] = dict(names=names, inputs=M.shape[1], size=size); table.extend([(B.T @ B / size).astype('<f4'), (B.T @ M / size).astype('<f4'), (B.T @ rest / size).astype('<f4')]); return B, M, rest
eyes = [n for n in load('bs_skin.npz').files if n.startswith('eyeLook')]
solve('skin', D['shapes_matrix_skin'], D['shapes_mean_skin'], load('bs_skin.npz'), eyes + ['tongueOut'], load('bs_skin.npz')['frontalMask']); solve('tongue', D['shapes_matrix_tongue'], D['shapes_mean_tongue'], load('bs_tongue.npz'), [])
info.update(emotions=conf['params']['explicit_emotions'], window=conf['audio_params']['buffer_len'], middle=conf['audio_params']['buffer_ofs'], rate=conf['audio_params']['samplerate'], emotion=load('implicit_emo_db.npz')['emo_db'][0].tolist())
spec = [n.decode() if isinstance(n, bytes) else str(n) for n in load('implicit_emo_db.npz')['emo_spec_names']]; E = load('implicit_emo_db.npz'); shot = json.load(open(f'{src}/model_config.json'))['config']; i = spec.index(shot['source_shot']); info['emotion'] = E['emo_db'][E['emo_spec_start'][i] + shot['source_frame']].round(6).tolist()
os.makedirs(out, exist_ok=True); open(f'{out}/james.bin', 'wb').write(b''.join(a.tobytes() for a in table)); json.dump(info, open(f'{out}/james.json', 'w')); print('  table', os.path.getsize(f'{out}/james.bin') // 1024, 'KB')
