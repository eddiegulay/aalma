# Aalma

Type a line and a near realistic face says it. Everything runs in the browser. No server, no graphics card, no paid service.

## Run it

1. Put `talking-face-voice.bin` (93 MB) in this folder, the folder above it, or your Downloads. It is too big for the repo, so it is left out. The page checks its size and SHA-256: `b55079baeaca8b5dc9645bbf757ddf973c00f0f509cfa430cd1f5bd13b2a9376`.
2. Run `python3 serve.py`.
3. Open http://localhost:8080.

If the voice file is not found, press **Load voice file** on the page and choose it. It is read on your computer and sent nowhere.

The two example lines are recorded, so they work without the voice file.

## Face, Blueprint, Both

The switch at the top shows the face, the same face as a blueprint, or both side by side. Both are drawn from one pose, so they always show the same moment.

In the blueprint, drag a point or use a slider. Your pose stays while the face speaks. Double click a point to let go of it, or press Reset. The drawing from the side shows lips, teeth, jaw and tongue. The lips and jaw come from the moving face. **The tongue is estimated** from where phonetics charts place it for each sound, at the times the voice says them. Nothing measures it.

From code: `face.face.hand.jawOpen = 0.5` moves one shape, `face.face.handNeck = [nod, turn, tilt]` moves the head.

## How a line becomes a face

| Step | File | What does it |
|---|---|---|
| Text to speech sounds | `js/text.js` | eSpeak rules for English. Our own letter rules for Swahili |
| Sounds to a voice | `js/voice.js` | Kokoro 82M |
| Voice to face motion | `js/motion.js` | callable-lipsync "tiny": lips, jaw, cheeks, brows, blinks, gaze, head |
| Mood and idle life | `js/expression.js` | Smile, concern, blinking and breathing while quiet |
| Sounds to tongue places | `js/tongue.js` | Estimated, see above |
| The blueprint | `js/blueprint.js` | Net, points, sliders and side drawing |
| Motion to a head | `js/head-pose.js`, `js/head-gl.js` | 20,000 soft points from a LAM head, drawn with WebGL 2 |

## Adding a language model or voice agent later

The text box only calls one function. Anything else can call it too:

    await face.say('Habari za leo.', { language: 'sw' });
    face.mood = 'happy';   // warm, happy, calm, concern
    face.stop();

To use another voice, such as Era, replace `say` in `js/voice.js`. It must return `{ audio, sounds }`, with 24,000 samples a second. `sounds` may be empty. The lips need only the sound. Without sound timings the tongue drawing stays at rest.

## What was swapped, and why

- **Voice to motion:** callable-lipsync in place of LAM_Audio2Expression and Audio2Face-3D. Those want a graphics card or weights this machine could not reach. By its makers' own test it is ahead of both on lip timing.
- **Swahili voice:** Kokoro reads Swahili sounds in an English voice, so the accent is foreign. Era comes next.
- **Inside of the mouth:** the LAM head has teeth but no tongue or dark throat. `tools/pack_head.py` adds them.

## Where the parts come from

- Head "Jane": github.com/NavodPeiris/gsplat-talkinghead, MIT. **The origin of the portrait is unknown.** The author does not say who it shows or how it was made, so settle that before using it in a product.
- LAM head format: github.com/aigc3d/LAM, Apache 2.0. Built on the FLAME head model, which has its own licence for commercial use.
- Kokoro: Apache 2.0. callable-lipsync: Apache 2.0. ONNX Runtime: MIT. phonemizer: Apache 2.0. **It contains eSpeak NG, which is GPL 3**, and that affects how a product built on this can be shared.

The licence texts are in `licences/`. Aalma itself has no licence yet.

Label the output as AI-made wherever it is shown.
