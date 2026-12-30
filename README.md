# Aalma

Type a line and a near realistic face says it. Everything runs in the browser. No server, no graphics card, no paid service.

## Run it

1. Put `talking-face-voice.bin` (93 MB) in this folder, the folder above it, or your Downloads. It is too big for the repo, so it is left out. The page checks its size and SHA-256: `b55079baeaca8b5dc9645bbf757ddf973c00f0f509cfa430cd1f5bd13b2a9376`.
2. Run `python3 serve.py`.
3. Open http://localhost:8080.

If the voice file is not found, press **Load voice file** on the page and choose it. It is read on your computer and sent nowhere.

The two example lines are recorded, so they work without the voice file.

## Speak Swahili with Era

`serve.py` can run Era on your computer and the page then uses it for Swahili. English keeps the built-in voice. If Era is not there, Swahili falls back to the built-in voice too.

    python3 serve.py --era ~/era --release ~/era/release_sw --voice asha

- `--era` is the Era repo. `--release` is the folder with the three `neutts-*.gguf` files.
- Use the Python that has the patched `neutts` package. The Era README says how to build it.
- **Not yet run with the real Era model.** The page, `serve.py` and Era's own script were tested together with a stand-in for the model.
- Era does not say when each sound is spoken, so those times are estimated. They only move the tongue drawing. The lips follow the real sound.

## The blueprint

The Blueprint button opens a panel with a drawing of the same person and her controls. She stays where she is, at the same size. Both are drawn from one pose, so they always show the same moment. The drawing has its own Face and Body views.

In the blueprint, drag a point or use a slider. Your pose stays while the face speaks. Double click a point to let go of it, or press Reset. The drawing from the side shows lips, teeth, jaw and tongue. The lips and jaw come from the moving face. **The tongue is estimated** from where phonetics charts place it for each sound, at the times the voice says them. Nothing measures it.

The small points pull the skin near them, strongest at the point and fading out softly.

From code: `face.face.hand.jawOpen = 0.5` moves one shape, `face.face.handNeck = [nod, turn, tilt]` moves the head.

## How a line becomes a face

| Step | File | What does it |
|---|---|---|
| Text to speech sounds | `js/text.js` | eSpeak rules for English. Our own letter rules for Swahili |
| Sounds to a voice | `js/voice.js` | Kokoro 82M |
| Voice to face motion | `js/motion.js` | callable-lipsync "tiny": lips and jaw, with part of its cheeks, brows and head. Its blinks and gaze are replaced |
| What a person does while saying it | `js/acting.js` | Plans nods, brow raises, looks, blinks and smiles from the words, the stress and the tune of the voice |
| The living face | `js/expression.js` | Eyes that stay on the viewer while the head turns, blinks, breath, a smile that comes and goes, reactions while you type |
| Every time, size, limit, pose and camera | `js/settings.js` | One table for all of her. [docs/settings.md](docs/settings.md) lists each value and where it comes from |
| Sound times for Era | `js/guess-times.js` | Estimated |
| Sounds to tongue places | `js/tongue.js` | Estimated, see above |
| Muscles, soft skin, lips that touch, the weight of the head | `js/flesh.js`, `js/lips.js`, `js/expression.js` | 650 points on springs between skin and bone. Every number is in `js/settings.js`, and each layer has its own switch there |
| What one front picture could not give her | `js/details.js` | A whole row of teeth, loose hairs, clean lip corners when her mouth opens, an even jaw line and a slimmer neck. Her face from the front is left alone |
| Her sides | `js/sides.js`, `tools/build_sides.py` | Used only as she turns |
| Her body, arms and hands | `js/skeleton.js`, `js/body.js`, `js/hands.js`, `tools/body/` | One skeleton for head, neck, body and hands, and both views draw it. 43 joints in the body. The body is fetched after the face, so the face never waits |
| Her clothes as cloth | `js/cloth.js`, `CLOTH` in `js/settings.js` | About 2,100 points on springs over the body. They hang, swing, settle and fold. 1.4 ms a frame |
| The extra points | `js/skin.js`, `tools/spread.py` | 40 points with a soft edge, and expressions spread wider over the skin |
| The blueprint | `js/blueprint.js` | Net, bones, points and sliders for face, shoulders, elbows, hands and every finger, side drawing |
| Motion to a head, neck and shoulders | `js/head-pose.js`, `js/head-gl.js` | 20,000 soft points from a LAM head, drawn with WebGL 2 |

## Adding a language model or voice agent later

The text box only calls one function. Anything else can call it too:

    await face.say('Habari za leo.', { language: 'sw' });
    face.mood = 'happy';   // warm, happy, calm, concern
    face.stop();

A voice must give 24,000 samples a second. The lips need only the sound.

## Why it moves the way it does

- The speech model shook the head several times a second. Everything slower than the lips is now smoothed, looking both ways in time so nothing is late.
- The head glides in slow arcs and arrives on the stressed words. Turn, nod and tilt each have their own weight, so they overlap and settle instead of stopping dead.
- Only some stressed words get a gesture, and never two in a row. Everything but the lips, jaw and lids is eased at both ends.
- Shoulders and chest follow the head later and less. She breathes in before a line and lets it out through the words.
- Brow raises are timed to the stressed word, as in people: https://pmc.ncbi.nlm.nih.gov/articles/PMC9854528/
- The eyes jump, rest and hold on the viewer. They turn back by as much as the head turns.
- The eyes often look away about when a line starts, come back once the thought is formed, and are back on the viewer about two seconds before the end.
- Smiles come in bouts, before the words and at pauses. Lip corners, cheeks and lower lids are driven together, as measured in people, and a smile fades slower than it comes.
- Skin has weight. Cheeks lag, settle and swell where they are squeezed, and the light on them follows. On m, b and p the lips really meet, p hardest and m softest, and they part from the middle outwards. Skin at the jaw swings about 16 times a second and is still again in an eighth of a second, so what you see is firmness, not wobble. The jaw slides forward as it opens, and soft skin hangs by a fraction of a millimetre when the head tips.
- She turns up to about 40 degrees each way. The front picture gave poor depth, so `tools/build_sides.py` slides each spot along the line of sight onto the true surface, and adds what the picture never saw. Facing you, nothing of it shows.
- Each sentence gets one plan (`js/acting.js`). Every stressed word is decided once for all of her: nothing moves, or a hand, the head and the brows answer it, together or one alone. The strongest word gets all of her. One energy for each mood scales them all, and her weight only shifts in a pause.
- Her hands rest in front of her. On a few stressed words one or both open, arrive just before the word, wait, and go home slowly. The wrist leads, the hand follows, the fingers come last. How long a hand gets ready, waits and goes home, and how each finger shares its bend over three joints, follow measured values from `docs/research/body-spec.json`. How often she gestures is our own choice, about 13 times a minute, so she stays composed. `js/posture.js` shifts her weight about every 20 seconds, unevenly, as people do when they stand. Her spine turns from the upper back and hardly at all from the low back, and her chest and belly breathe together. One raise of an arm moves the collarbone, the shoulder blade and the arm together, and a turning palm rolls the whole forearm. Joints stop where a person's do. `docs/research/body-in-use.md` lists every measured value and whether she uses it. Times are in `js/settings.js`.
- Her blazer and shirt are cloth over the body: firm at the shoulders, loose at the elbows and hem. A sleeve falls away from a raised arm, and folds rise only where the cloth is squeezed.
- The voice model names each sound about 80 ms after it is heard, so its times are moved earlier. Without that, lips closed late on m, b and p.
- This head was made with weak expressions, so smiles and brows are strengthened in `js/head-pose.js`.

- One lamp, high and in front, lights all of her. Her head, arms and hands cast shadows on her neck, her jacket and each other.

## What was swapped, and why

- **Voice to motion:** callable-lipsync in place of LAM_Audio2Expression and Audio2Face-3D. Those want a graphics card or weights this machine could not reach. By its makers' own test it is ahead of both on lip timing.
- **Swahili voice:** Kokoro reads Swahili sounds in an English voice, so the accent is foreign. Era replaces it where it can run.
- **Inside of the mouth:** the LAM head has teeth but no tongue or dark throat. `tools/pack_head.py` adds them.

## Reading behind it

`docs/research/` holds the sources, our measurements and why each part was chosen. `docs/digest/` holds what was taken from each source.

## Progress so far

- `docs/assessment/`: eight rounds of scoring and refining her against a real person, with the frames, and what would lift her further.
- `docs/clips/`: her clips from the first version on. Face and voice are AI-made in all of them.
- `docs/pictures/`: early looks that were not used on the page.
- `tests/`: the checks we run on her.

## Where the parts come from

- Head "Jane": github.com/NavodPeiris/gsplat-talkinghead, MIT. **The origin of the portrait is unknown.** The author does not say who it shows or how it was made, so settle that before using it in a product.
- LAM head format: github.com/aigc3d/LAM, Apache 2.0. Built on the FLAME head model, which has its own licence for commercial use.
- Body, jacket and hands: `Business_Female_01` from Microsoft Rocketbox, MIT. See `tools/body/README.md`.
- Kokoro: Apache 2.0. callable-lipsync: Apache 2.0. ONNX Runtime: MIT. phonemizer: Apache 2.0. **It contains eSpeak NG, which is GPL 3**, and that affects how a product built on this can be shared.

- The new person in `person/`, not on the page yet: ICT FaceKit (MIT) and Microsoft Rocketbox (MIT). See `person/README.md`.

The licence texts are in `licences/`. Aalma itself has no licence yet.

Label the output as AI-made wherever it is shown.
