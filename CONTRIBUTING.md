# Contributing

## Set up

Follow **Start** in the [README](README.md). To change the engine you also need [Rust](https://rustup.rs) with the `wasm32-unknown-unknown` target and `wasm-bindgen-cli` 0.2.131. Then `engine/build.sh` rebuilds `web/` in seconds.

## Make a change

1. Branch from `main`. One subject for each branch.
2. Make the smallest change that does the job.
3. Run the checks below, and look at her speaking in both languages.
4. If you changed the engine, commit the rebuilt `web/` with it.
5. Open a pull request. Say what changes for the person watching her, how you checked it, and show a picture or a clip if it can be seen.

## Checks

| Command | What it checks |
|---|---|
| `node tools/check_settings.mjs` | Every source named in `js/settings.js` exists. Rewrites `docs/settings.md` |
| `node tools/check_handover.mjs` | Rest stays out of her speech, and her head never jumps between them |
| `node tools/check_james.mjs models/james/network.onnx en` (or `sw`) | James's lips and timing. About 35 s |

Then on the page: 60 frames a second, no errors in the console, English and Swahili, each face-motion model you have. Look closely at the mouth, the lids and the eye corners.

## Code standards

- **Plain and small.** No framework and no build step for the page. Ask before adding a library.
- **Comments say why**, in short plain English. The first lines of a file say what it is for.
- **Names a newcomer understands.** `lips`, `rest`, `push`; not abbreviations from a paper.
- **Numbers that shape her movement live in `js/settings.js`.** If a number comes from a measurement, name it in `SOURCES`. If you set it by eye, leave it out: that marks it as our own.
- **Heavy work stays off the page**, in a worker. Drawing must never wait for a model.
- **Fix the cause, for every pose.** Lids slide round the eye and lips stay in front of the teeth as rules in the engine, not as patches for one expression.
- **Measure, then look.** A good score does not prove she looks right, and a good picture does not prove every pose works.
- **Python tools** use the standard library, plus `numpy` and `pillow` for building the head.

## Models, pictures and data

- Files over 50 MB do not go in git. Add them to `tools/get_models.py` with their size and SHA-256, and to [MODELS.md](MODELS.md) with their licence.
- Put the licence of anything new in `licences/`.
- Her picture must stay an invented person. Do not add a real person's face or voice without their written consent.
- Never commit keys, private recordings or anything in `sources/`.

## Commit messages

One line that says what changed for her or for the person using her, such as "Lips stay in front of the teeth". Add detail below it if the reason is not obvious.
