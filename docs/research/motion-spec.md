# Aalma motion spec

`motion-spec.json` holds 142 measured timings, sizes, limits and curves for a face that moves by rule, and 8 rules for sharing the face with the speech-to-lips model.

## How to read it

- **use:** the value. **variation:** how it spreads. Draw from the spread, not only the middle.
- **status:** `measured`, `paper_suggestion` (a model setting or advice in the source) or `derived` (worked out here, with the working shown).
- **studies_disagree:** the other findings, kept beside the one in use.
- **limits:** who was measured, and what the number does not cover.
- **sources:** keys to the list at the end of the file, with the people, the method, the printed numbers and the link.
- **with_the_lip_model:** who moves what, so two movers never fight over the mouth.

Angles are degrees. The code uses radians: multiply by 0.0174533. Value names stay as they are from now on.

## Present timings against the papers

Read from `current-timings.md`. The build's own measurements: head typically 4 degrees a second, 95th percentile 8, peak 12, 25 blinks a minute.

### Outside what was measured

| Timing now | What papers measured | Source |
|---|---|---|
| **Head peak 12 degrees a second** | A turn of ordinary size needs about 12, so turns fit. An average nod needs about 16, and a quick one about 46, so a flat cap of 12 cuts nods short. Worked out from sizes and times; no paper gave a peak speed for talking | Archer-Boyd 2023, Paggio 2015, Kato 2026, Mori 2025, Boholm |
| **Head typical 4 degrees a second** | Mean 9.6 (SD 8.4) in neutral lines, if the paper's sample is its 120 fps frame. One actress | Busso 2007 |
| **Head turns back 6.5 times in 10 s** | 12 to 14 speed peaks in 10 s for people speaking. A turn back makes one such peak | Danner 2021 |
| `head.nod.size` 2 to 3.2 degrees | Mean 4.05, listener nods | Kato 2026 |
| `blink` 0.105 + 0.035 + 0.27 = 0.41 s | 0.30 s in all (0.26 to 0.34): 0.042 closing, 0.073 closed, 0.185 opening. Viewers scored 0.23 to 0.30 s best and 0.37 s lower | Talens-Estarelles 2021, Trutoiu 2011 |
| `blink.gapAtLeast` 1.9, `every` even from 2.6 to 6.2 | Gaps are skewed, with many short and a few long. At a talking rate, about 59% of gaps are under 1.9 s (worked out) | Bentivoglio 1997, Johnston 2013 |
| `blink.slowShareAtEnd` 0.6 | 15% of listener blinks last 0.41 s or more. Nothing found for speakers | Homke 2017 |
| `eyes.startAwayShare` 0.4 | 73% of turns open with a look away, starting 1.0 s before the voice | Andrist 2013 |
| `eyes.jump` 0.045 + 0.0035 a degree | 0.0247 + 0.0028 a degree. A 5 degree look: 0.039 s against 0.063 s now | Harwood 1999 |
| `breath.in` 0.34 s | 0.58 s (SD 0.08) while talking | Wang 2010 |
| `brow.up` 0.34 to 0.44, whole move 1.1 to 1.6 s | 0.27 s up. Whole move 0.376 s for quick speech raises, median 0.64 s for all raises in talk | Gast 2023, Cave 1996, Nota 2021 |
| `brow.lift` 0.34 to 0.48 | Moves the middle of the brow about 1.8 to 2.5 mm on this head. Studies count brow moves from 3 mm | Cave 1996; millimetres from `head.bin` |
| `gestures.brow` 0.25 | 14% of strong words, 19 to 20% counting the word beside | Ambrazaitis 2015 |
| Neck shares every direction 0.65 top, 0.35 low | Turn 0.73 and 0.27. Nod 0.21 and 0.79. Tilt 0.16 and 0.84. Full-range movements; small ones were not measured | Zhou 2019 |

### On the edge

| Timing now | What papers measured | Source |
|---|---|---|
| `steady.lips` 0.8 frames, 0.032 s | Below the 0.050 s that viewers noticed. It still takes 22% off lip movement at 3.5 a second and 40% at 5 a second | Serrano 2026, Pedersen 2022 |
| `eyes.talkAwayFor` 0.7 to 1.1 | Sits on the median of 0.92 s in one study, under the 1.96 s of another. Real spread is far wider: 0.04 to 16 s | Nota 2021, Andrist 2013 |
| `smile.rest` stays on at every moment | Smiles in talk last 1.8 s at the median. A held smile keeps shifting | Nota 2021, Schutte 2024 |
| Smile shapes on this head | Both at full widen the mouth 3.7 mm. A real smile widens it 5.0 to 5.5 mm, so the shape itself falls short | Straulino 2025; millimetres from `head.bin` |

### Inside what was measured

- **Blink rate:** 25 a minute, against 10.5 to 32.5 (Doughty 2001).
- **Look-away gap while talking:** 3.6 to 5.4 s, against 4.75 s (SD 1.39) (Andrist 2013).
- **Head share of a look:** 0.30 and 0.25, between the 0.23 and 0.43 of two studies (Fang 2015, Goossens 1997).
- **Head turn to a look:** 0.45 s, against 0.2 to 0.8 s (Fang 2015).
- **Nods on strong words:** 0.55, against 0.42 to 0.52 (Graf 2002, Ambrazaitis 2015).
- **Head drift between poses:** 2.8 degrees either side, against a middle half 5.9 degrees wide (Archer-Boyd 2023).
- **Smile on a word:** up 0.7 s, down 1.5 s, against 0.5 to 0.9 s up and 1.1 to 1.45 s down (Guo 2018, DISFA 2016).
- **Quiet breath:** 4.3 s, against 3.75 s with a middle half of 3.2 to 5.0 s (Tamiya 2021).

The millimetres come from the head file of December 29, 16:42 UTC. They need working out again when the full head replaces it.

## Not found

See `not_found` in the JSON. The largest gap: no measured face, lip, head or blink movement for Swahili speakers.
