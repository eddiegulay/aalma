# Aalma

A person who talks, in the browser, with a blueprint for each part of her face. The head comes from ICT FaceKit (USC Institute for Creative Technologies, MIT). The engine is Rust and draws with WebGPU.

Run `python3 serve.py` and open http://localhost:8080. For your own words, `talking-face-voice.bin` must be in this folder, the folder above it, or your Downloads. The first talking face is at http://localhost:8080/archive/.

**Swahili with Era** (v4, from huggingface.co/eddiegulay/era-swahili-tts). Without it, Swahili uses the built-in voice.

    sources/era-env/bin/python serve.py --era sources/era --release sources/era-model/v4 --voice asha

Voices: asha, neema, baraka, juma. `sources/era` is github.com/eddiegulay/era. `sources/era-env` is a Python 3.12 environment with `scipy` and the runtime built from the model's own `source/neutts-2.1.0.tar.gz`. `ffmpeg` sets the pace. Era's licence limits business use: see `sources/era-model/LICENSE`.

| Folder | What it is |
|---|---|
| `js/parts.js` | The blueprints: sliders, points and view for each part |
| `js/app.js`, `js/speaker.js` | The page, and her voice and behaviour. **Speech still runs on code and models in `archive/`** |
| `engine/view` | The engine: blends expressions, turns the head, draws. `engine/build.sh` builds it into `web/` |
| `tools/build_face.py` | Makes `face/` from FaceKit: who she is, tongue shapes, colours, drag points. Needs `sources/ict-facekit` (github.com/USC-ICT/ICT-FaceKit), not in git |
| `docs/` | Research on how people move and look |

Not there yet: real skin, hair, body. The tongue shapes are ours and their timing is estimated. Label the output as AI-made wherever it is shown.
