"""Run the talking face on your own computer:  python3 serve.py   then open http://localhost:8080
It looks for talking-face-voice.bin in this folder, the folder above it, and your Downloads.
Running it here lets the voice use several processor cores, so it answers faster than on the private page."""
import http.server, os, pathlib, sys
here = pathlib.Path(__file__).resolve().parent; os.chdir(here)
VOICE, SIZE = 'talking-face-voice.bin', 92883406
def voice():
    for folder in (here, here.parent, pathlib.Path.home() / 'Downloads'):
        try:
            for f in sorted(folder.glob('talking-face-voice*.bin')):   # a browser may add (1) to the name
                if f.stat().st_size == SIZE: return f
        except OSError: pass   # a folder this program may not read
class Page(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'}
    def translate_path(self, path):
        if path.split('?')[0] == '/' + VOICE: return str(voice() or here / VOICE)
        return super().translate_path(path)
    def end_headers(self):
        self.send_header('Cross-Origin-Opener-Policy', 'same-origin'); self.send_header('Cross-Origin-Embedder-Policy', 'credentialless'); super().end_headers()
    def log_message(self, *a): pass
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
print('Voice file: ' + (str(voice()) if voice() else 'not found. Put talking-face-voice.bin in Downloads, or choose it on the page.'))
print(f'Open http://localhost:{port}', flush=True); http.server.ThreadingHTTPServer(('127.0.0.1', port), Page).serve_forever()
