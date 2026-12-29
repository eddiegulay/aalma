# Aalma physics spec

`physics-spec.json` holds measured masses, stiffness, damping and sizes for a face that answers to force. It sits beside `motion-spec.json`, which holds the timings of chosen movement.

108 values: head, neck, turning, head with jaw, skin, lips, jaw, lids, muscles, hair and animation methods, plus 5 rules for sharing the face with the speech-to-lips model.

## How to read it

- **use:** the value, with its unit. **status:** `measured`, `paper_suggestion` (a model setting or advice in the source) or `derived` (worked out here, working shown).
- **studies_disagree:** the other findings, kept beside the one in use. **limits:** who was measured.
- **From frequency and damping to a spring:** w = 2 pi f. Acceleration = w^2 (goal - value) - 2 z w speed, with z the damping ratio (1 = no overshoot).

## The numbers that matter most

| Part | Value | Status | Name in the file |
|---|---|---|---|
| Nod, natural frequency | 1.0 to 1.4 Hz | measured | `neck.nod_natural_frequency` |
| Turn, natural frequency | 1.9 Hz; studies run from 1.7 to 3.1 | derived | `neck.turn_natural_frequency` |
| Overshoot, careful turn | 0.53 of 30 degrees | measured | `turn.careful` |
| Damping that gives that overshoot | 0.79 turn, 0.82 nod, 0.67 fast turn | derived | `turn.equivalent_damping_ratio` |
| Skin at the side of the jaw | 15.7 Hz, ratio 0.30, still in 0.13 s | measured, derived | `skin.wobble_frequency` |
| Skin lag behind the head | 0.03 mm in a careful turn, 0.09 mm in a quick look; upper end 0.1 and 0.4 mm | derived | `skin.lag_behind_head` |
| Skin sag as the head tips | 0.07 mm a degree at the jaw corner, 0.008 on the midline | derived | `skin.sag_with_tilt` |
| Smile, how far the pull spreads | mouth corner 1, philtrum 0.46, nostril base 0.33 | derived | `skin.smile_spread` |
| Chin skin after the jaw | under 0.008 s | measured | `skin.chin_follows_jaw` |
| Lip muscle | 6.1 Hz, ratio 0.7, starts 0.015 s after the signal | measured | `lips.muscle_filter` |
| Lip press | p 1, b 0.87, m 0.65; loud voice 1.35 times | derived | `lips.press_by_sound` |
| Lips parting | centre first, then the corners | measured | `lips.parting` |
| Jaw path | slides 0.55 mm forward for each degree it opens | measured | `jaw.slides_as_it_opens` |
| Jaw after a push | still in 0.1 to 0.2 s | measured | `jaw.settles_after_release` |
| Smile and eye ring | one shared drive, within 0.005 s, in 8 of 8 people | measured | `muscles.smile_and_eye_ring_together` |
| Hanging hair | 1.46 Hz at 18 cm; 1.2 at 25 cm worked out | measured, derived | `hair.swing_frequency` |
| Added physics and the mouth | movement from the head and outside forces only | paper_suggestion | `methods.physics_only_from_head_and_touch` |

Skin at the jaw swings faster than 25 pictures a second can show, and in ordinary talk the swing is hundredths of a millimetre, a tenth at the upper end.

## Present settings against the measurements

Read from `current-timings.md` (19:08 UTC) and `js/expression.js`.

| Setting now | What it amounts to | Measured |
|---|---|---|
| `head.weight` nod 8 | 1.27 Hz | 1.0 to 1.4 Hz. Inside |
| `head.weight` turn 7 | 1.11 Hz | 1.7 to 3.1 Hz for a relaxed neck. Below |
| `head.weight` tilt 5.5 | 0.88 Hz | Nothing found for tilt |
| `head.settle` 0.8 | damping ratio 0.8, overshoot 1.5% | 0.79 to 0.82 careful, 0.67 fast. Inside |
| `body.chestFollows` always on | chest joins every turn | In daily life 72% of head turns left the trunk still |
| Head as the jaw opens | no setting in the file read | Head moves 0.08 to 0.17 of the jaw's travel in wide openings, tipping back; another study says 0.5 |
| Skin under its own weight | no setting in the file read | See the sag and lag values above |
| `ease.mouthSmile` 0.070, `cheekSquint` 0.115 | cheek eases in later than the mouth | One shared drive within 0.005 s (8 people). By eye the cheek raiser came first in most smiles; by software the lip corners did |
| Jaw forward as it opens | no setting in the file read | 0.55 mm for each degree of opening |

## Looked for and not found

- Free wobble of a cheek or under-chin on a living face.
- Damping of a nod, and stiffness or damping of a head tilt.
- Shoulder and trunk movement in degrees against a head turn, and a free shoulder drop.
- Time for skin to sag, and relaxation time by region.
- How far a pull spreads in millimetres on a living face.
- Lip squash in millimetres, lip pressure at rest, and the force of sticking lips.
- Measured mass and damping ratio of the jaw.
- Mass and spring constants of a human lid, and how far the lid rides over the bulge of the eye.
- Muscle order and delay in a frown, a brow raise and a squint.
- How long face muscles take to relax.
- Damping of swinging hair as a number, and friction of oily hair.
- A viewer study on skin wobble, or on too much of it, on a talking human face.
- Any of these measured on Tanzanian or other East African adults.
