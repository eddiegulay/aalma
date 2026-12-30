"""Fetches the models that are too large for git, and checks every file:
    python3 tools/get_models.py voice james        what she needs to speak, and the better face motion
    python3 tools/get_models.py lam                a third face-motion model, only for comparing
    python3 tools/get_models.py james-parts        James's meshes, only for tools/build_james.py
Run it again after a broken download: it goes on from where it stopped. Needs curl and Python 3.9 or later."""
import hashlib, pathlib, struct, subprocess, sys, time
home = pathlib.Path(__file__).resolve().parent.parent
PLACE = {'voice': 'sources/voice', 'james': 'models/james', 'lam': 'models/lam', 'james-parts': 'sources/james'}
FILES = {   # repository on huggingface.co, file, bytes, SHA-256
    'voice': [
        ('onnx-community/Kokoro-82M-v1.0-ONNX', 'onnx/model_quantized.onnx', 92361116,
         'fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478'),
        ('onnx-community/Kokoro-82M-v1.0-ONNX', 'voices/af_heart.bin', 522240,
         'd583ccff3cdca2f7fae535cb998ac07e9fcb90f09737b9a41fa2734ec44a8f0b'),
    ],
    'james': [
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'network.onnx', 159044768,
         'acc43e2aade1f573c462b9930d031cc9f7db32ee69ac5aafe47be777f9b543ac'),
    ],
    'lam': [
        ('myned-ai/wav2arkit_cpu', 'config.json', 1985,
         '281cdabf83258d3bbb4954452e55e9c68abe579e130de107d2b16b10a6320151'),
        ('myned-ai/wav2arkit_cpu', 'wav2arkit_cpu.onnx', 1862753,
         'cdecbfad3915dd20b2f0718942d0b8894b2ee11edcc5a9a9da45d29a46af2ed9'),
        ('myned-ai/wav2arkit_cpu', 'wav2arkit_cpu.onnx.data', 402063360,
         'c0f0364673c6e50be126b193e2b56809c16ac6bee4805aea9b8251ce53429bf8'),
    ],
    'james-parts': [
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'network_info.json', 1016,
         'f762f3efe2f713e7ba061e3acd1f04bb944e833c6b46e318c2b35ce7194972d7'),
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'model_config.json', 979,
         'f139208bffd36422338606018e7972db5f4ba4149112d08930ba1ccd2212bef4'),
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'bs_skin.npz', 15297551,
         'c5f32fd7a8bdf71d870bf8728d61e3e5b6cba137d926d3b80435f017665d17e0'),
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'bs_tongue.npz', 1147669,
         '34fc3d8119b72f8a2a06b9cf32b9fd7dfc13a3a59f63ac5a13ce13a13566a203'),
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'implicit_emo_db.npz', 3066024,
         'ec65a8f8a2e282f01363887bfd900d97d3c83f3bf30e8c36318e8c1d91f036bb'),
        ('nvidia/Audio2Face-3D-v2.3.1-James', 'model_data.npz', 41969114,
         'c06e7578ce632aab1615650204abee740d8bbea3f076408b48666a5b3ee4b2e8'),
    ],
}
VOICE, VOICE_HASH = home / 'talking-face-voice.bin', 'b55079baeaca8b5dc9645bbf757ddf973c00f0f509cfa430cd1f5bd13b2a9376'
# One more output for Kokoro's graph: how long each sound lasts. Added at the end of the file, where ONNX joins it to the rest
TIMES = b': b\x1e\n\x16/encoder/Clip_output_0\x12\x04\n\x02\x08\x01'


def digest(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        while part := f.read(1 << 20): h.update(part)
    return h.hexdigest()


def fetch(repo, name, size, want, folder):
    to = folder / pathlib.Path(name).name; to.parent.mkdir(parents=True, exist_ok=True); part = to.with_name(to.name + '.part')
    if to.exists() and to.stat().st_size == size and digest(to) == want: return print(f'  {to.relative_to(home)}: already here')
    print(f'  {to.relative_to(home)}: {size / 1e6:.1f} MB')
    for turn in range(30):
        if part.exists() and part.stat().st_size >= size: break
        if subprocess.run(['curl', '-fL', '-#', '-C', '-', '-o', str(part), f'https://huggingface.co/{repo}/resolve/main/{name}']).returncode: time.sleep(3)
    if not part.exists() or digest(part) != want: part.unlink(missing_ok=True); sys.exit(f'  {name} did not arrive whole, or it has changed at {repo}. Nothing was kept: run this again.')
    part.replace(to)


def pack_voice():   # one file: "TFVOICE1", the length of the model, the length of the voice style, then both
    folder = home / PLACE['voice']; model, style = (folder / 'model_quantized.onnx').read_bytes() + TIMES, (folder / 'af_heart.bin').read_bytes()
    VOICE.write_bytes(b'TFVOICE1' + struct.pack('<2I', len(model), len(style)) + model + style)
    if digest(VOICE) != VOICE_HASH: sys.exit('  The voice file came out wrong.')
    print(f'  {VOICE.name}: ready')


if __name__ == '__main__':
    asked = sys.argv[1:]
    if not asked or set(asked) - set(FILES): sys.exit(__doc__)
    for what in asked:
        print(what)
        if what == 'voice' and VOICE.exists() and digest(VOICE) == VOICE_HASH: print(f'  {VOICE.name}: already here'); continue
        for row in FILES[what]: fetch(*row, home / PLACE[what])
        if what == 'voice': pack_voice()
