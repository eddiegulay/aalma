# Checks we run on her

They run the real page and body code outside a browser. None of them has been run in a real browser.

```
cd tests
npm install
```

Drawing her needs a screen. On a server without one, start a virtual display first and set `DISPLAY`.

| Run | What it checks |
|---|---|
| `S=240 node page-test.mjs` | 21 checks: the page starts, buttons, blueprint, sliders, both example lines |
| `S=240 VOICE=/path/talking-face-voice.bin node typed-lines-test.mjs` | 12 checks: the voice file loads, typed English and Swahili is spoken |
| `node poses.mjs` | 20,000 random arm poses, none may break |
| `node cost.mjs` | Processor time a frame: face, body, cloth |
| `node neck-joint.mjs` | Head and body agree where her neck starts |
| `S=1000 node frames.mjs 1 out/look 1000 12,48,60` | Chosen frames of example line 1, the Swahili one |
| `S=720 node clip.mjs 1 out/clip 8 face ""` | Every frame of a clip; join them with the sound in ffmpeg |
| `python3 sheets.py out/look` | The five score sheets from 12 frames, as in `docs/assessment` |

The voice file is not in this repository. `SM=1` turns off edge smoothing, which some software graphics need.
