# Aalma

A person who talks, in the browser. You type a line, she says it in English or Swahili, and her face moves with the voice. Each part of her face also has a blueprint: sliders and points you can drag.

The engine is Rust and draws with WebGPU. The page is plain JavaScript with no build step. She is invented: her picture was made by AI and shows no real person. **Label the output as AI-made wherever it is shown.**

## Start

You need Python 3.9 or later, `curl`, and a browser with WebGPU (tested in Chrome on an Apple Silicon Mac).

    python3 tools/get_models.py voice james     # 252 MB, once
    python3 serve.py                            # then open http://localhost:8080

The two example lines work without any download. [MODELS.md](MODELS.md) lists every model, its size, licence and source, and how to add Era, the better Swahili voice.

## How a line is spoken

    text -> sounds -> voice -> face motion -> acting and rest -> drawing
            text.js   voice.js  motion.js      expression.js     engine/
                      or Era    or James, LAM

1. `js/speaker.js` runs the chain. `she.say('any text')` is the one call another program needs.
2. `js/worker.js` makes the voice and Callable's face motion, away from the page. `js/motion-worker.js` does the same for James and LAM.
3. `js/acting.js` plans nods, looks, blinks and smiles from the words and the tune of the voice.
4. `js/expression.js` mixes it all. Her head has one owner at a time: rest while she is quiet, speech while a line plays.
5. `engine/view` blends the expressions, slides the lids round the eyes, keeps the lips in front of the teeth, and draws.

The **Face motion** menu on the page chooses the model. James and LAM appear once their files are on the computer.

## What is where

| Folder | What it is |
|---|---|
| `js/` | The page, her voice, motion and behaviour. `settings.js` holds every number that decides how she moves |
| `engine/` | The Rust engine. `engine/build.sh` builds it into `web/` |
| `web/` | The built engine, kept in git so the page runs without Rust |
| `face/` | Her finished head: shape, expressions, skin, hair |
| `portrait/` | Her picture, and the head shape and cameras worked out from it |
| `tools/` | Fetch the models, rebuild her, and the checks |
| `models/`, `vendor/` | Small models and libraries, kept in git. Large models are fetched |
| `samples/` | The example lines, recorded |
| `docs/` | Research on how people move, and `settings.md`: where each number came from |
| `docs/assessment/`, `docs/clips/`, `docs/pictures/` | How the first face grew: eight rounds of scoring, clips and early looks. Face and voice are AI-made in all of them |

## Rebuild her head

Only needed to change her face. It needs `numpy` and `pillow`, and [ICT-FaceKit](https://github.com/USC-ICT/ICT-FaceKit) in `sources/ict-facekit`.

    python3 tools/fit_person.py sources/ict-facekit/FaceXModel portrait     # the head, from her picture
    python3 tools/fit_shape.py sources/ict-facekit/FaceXModel portrait      # its outline; scores 40 parts in portrait/score.json
    python3 tools/build_face.py sources/ict-facekit/FaceXModel face portrait

## Known limits

- James's mouth opens wider than Callable's and is not tuned to her yet. His tongue is worked out but not shown.
- Swahili sound timings are guessed from the voice, so lips can miss an m, b or p. The page then closes them itself.
- Each sentence is prepared whole before she says it. `js/james.js` can take live sound piece by piece, but the page does not use that yet.
- She ends at the shoulders, and her hair does not move. Skin tone, hairline and curls differ a little from her picture.
- Resting motion still adds about 0.7° to her head at the first word, and fades within 0.3 s.

## Contributing and licences

See [CONTRIBUTING.md](CONTRIBUTING.md). The licences of what we use are in `licences/`. One matters if you ship this: `vendor/phonemizer.js` contains eSpeak NG, which is GPL 3.0. **Aalma itself has no licence yet**, so nobody else may reuse it until its owner adds one. The first version of the talking face, with a body, is in the git history before `archive/` was removed.
