"""Run Aalma on your own computer:  python3 serve.py   then open http://localhost:8080
It looks for talking-face-voice.bin in this folder, the folder above it, and your Downloads.

To speak Swahili with Era, start it with the Python that has the patched neutts package, and say where Era is:
    python3 serve.py --era ~/era --release ~/era/release_sw --voice asha
--era is the Era repo. --release is the folder with the three neutts-*.gguf files."""
import argparse, http.server, io, json, os, pathlib, sys, threading, wave
here = pathlib.Path(__file__).resolve().parent; os.chdir(here)
VOICE, SIZE = 'talking-face-voice.bin', 92883406
def voice():
    for folder in (here, here.parent, pathlib.Path.home() / 'Downloads'):
        try:
            for f in sorted(folder.glob('talking-face-voice*.bin')):   # a browser may add (1) to the name
                if f.stat().st_size == SIZE: return f
        except OSError: pass   # a folder this program may not read

class Era:
    """Keeps one Era model loaded. It uses Era's own script for the voice, the pace and the gap cleaning."""
    def __init__(self, repo, release, name):
        import contextlib
        self.name, self.lock, self.stack = name, threading.Lock(), contextlib.ExitStack(); repo = pathlib.Path(repo).expanduser().resolve(); sys.path.insert(0, str(repo / 'scripts'))
        import era_tts; self.kit = era_tts; self.entry = era_tts.resolve_voice(repo / 'voices', name); NeuTTSMini = era_tts.import_neutts()
        model = era_tts.find_release(str(pathlib.Path(release).expanduser()) if release else None)
        self.tts = NeuTTSMini(str(model), language='sw', seed=int(self.entry.get('recommended_seed', 42)), n_threads=4, neural_engine='off', watermark=False)
        ref = self.entry['_voice_file'] if self.entry['_voice_file'].is_file() else self.entry['_ref_wav']
        self.tts.add_voice(name, str(ref), self.entry['_ref_txt'].read_text(encoding='utf-8').strip(), language='sw')
    def say(self, text):
        import numpy as np
        with self.lock: x = np.asarray(self.tts.infer(text, speaker=self.name, language='sw'), dtype='float32').reshape(-1)
        x, _ = self.kit.time_stretch(x, self.kit.SAMPLE_RATE, float(self.entry.get('default_speed', 1.0))); x = self.kit.dehiss(x, self.kit.SAMPLE_RATE)
        quiet = np.zeros(int(.3 * self.kit.SAMPLE_RATE), 'float32'); x = np.concatenate([quiet, x, quiet[: len(quiet) // 2]])   # room for a breath
        x = x * min(1, .95 / (np.abs(x).max() + 1e-9)); out = io.BytesIO()
        with wave.open(out, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(self.kit.SAMPLE_RATE); w.writeframes((x * 32767).astype('<i2').tobytes())
        return out.getvalue()
era, why = None, ''
ERA = '/era', '/archive/era'

class Page(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'}
    def translate_path(self, path):
        if path.split('?')[0] in ('/' + VOICE, '/archive/' + VOICE):   # the first person, in archive/, asks beside its own page
            return str(voice() or here / VOICE)
        return super().translate_path(path)
    def send(self, code, kind, body):
        self.send_response(code); self.send_header('Content-Type', kind); self.send_header('Content-Length', str(len(body))); self.end_headers(); self.wfile.write(body)
    def do_GET(self):
        if self.path not in ERA: return super().do_GET()
        self.send(200, 'application/json', json.dumps({'ready': bool(era), 'voice': era.name.title() if era else None, 'why': why}).encode())
    def do_POST(self):
        # only this page may ask: another site open in the same browser sends its own address here
        if self.path not in ERA or self.headers.get('Origin') not in (f'http://localhost:{port}', f'http://127.0.0.1:{port}'): return self.send(403, 'text/plain', b'Not allowed')
        if not era: return self.send(503, 'text/plain', (why or 'Era is not running').encode())
        try: text = str(json.loads(self.rfile.read(min(int(self.headers.get('Content-Length', 0)), 20000)))['text']).strip()[:600]; self.send(200, 'audio/wav', era.say(text))
        except BrokenPipeError: pass
        except Exception as e: self.send(500, 'text/plain', f'{type(e).__name__}: {e}'.encode())
    def end_headers(self):
        self.send_header('Cross-Origin-Opener-Policy', 'same-origin'); self.send_header('Cross-Origin-Embedder-Policy', 'credentialless'); self.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def log_message(self, *a): pass

if __name__ == '__main__':
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); a.add_argument('port', nargs='?', type=int, default=8080)
    a.add_argument('--era', help='the Era repo folder'); a.add_argument('--release', help='the folder with the Era model files'); a.add_argument('--voice', default='asha', help='asha, neema, baraka or juma'); a = a.parse_args(); port = a.port
    print('Voice file: ' + (str(voice()) if voice() else 'not found. Put talking-face-voice.bin in Downloads, or choose it on the page.'))
    if a.era:
        try: era = Era(a.era, a.release, a.voice); print(f'Era: ready, {a.voice}')
        except Exception as e: why = f'{type(e).__name__}: {e}'; print('Era: did not start. ' + why)
    print(f'Open http://localhost:{port}', flush=True); http.server.ThreadingHTTPServer(('127.0.0.1', port), Page).serve_forever()
