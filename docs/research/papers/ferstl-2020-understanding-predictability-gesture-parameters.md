# Understanding the Predictability of Gesture Parameters from Speech and their Perceptual Importance

Ferstl Y, Neff M, McDonnell R (2020). Understanding the Predictability of Gesture Parameters from Speech and their Perceptual Importance. IVA '20, ACM, 8 pages.

- **Link:** https://arxiv.org/pdf/2010.00995
- **DOI:** https://doi.org/10.1145/3383652.3423882
- **Licence:** Publisher copyright (ACM, personal or classroom use without fee). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Peak wrist speed of a stroke averages about 0.6 to 0.7 m/s with a large spread.** left 0.59 m/s (SD 0.46, MAD 0.34); right 0.70 m/s (SD 0.49, MAD 0.37). Who: 2 right-handed male English speakers; 6 h and 4 h of motion capture; almost 23,700 strokes. How: conversational monologue, motion capture.
- **A stroke travels about 25 to 32 cm of path.** left 0.25 m (SD 0.30); right 0.32 m (SD 0.34). Who: 2 right-handed male English speakers; 6 h and 4 h of motion capture; almost 23,700 strokes. How: conversational monologue, motion capture.
- **The longest extent of a stroke is about 15 to 19 cm, so the path is about 1.7 times its extent (curved or back and forth).** left 0.15 m (SD 0.14); right 0.19 m (SD 0.15). Who: 2 right-handed male English speakers; 6 h and 4 h of motion capture; almost 23,700 strokes. How: conversational monologue, motion capture.
- **The hand stays half open and changes little.** left 16.56 cm (SD 4.37); right 17.05 cm (SD 4.10). Who: 2 right-handed male English speakers; 6 h and 4 h of motion capture; almost 23,700 strokes. How: conversational monologue, motion capture.
- **Elbows stand slightly out from the body.** left 14.43 deg (SD 16.28); right -21.58 deg (SD 13.61). Who: 2 right-handed male English speakers; 6 h and 4 h of motion capture; almost 23,700 strokes. How: conversational monologue, motion capture.
- **Strokes start softly.** left 0.16 m/s2 (SD 0.58); right 0.22 m/s2 (SD 0.61). Who: 2 right-handed male English speakers; 6 h and 4 h of motion capture; almost 23,700 strokes. How: conversational monologue, motion capture.
- **Any change to a real gesture, bigger, smaller, faster, slower, wider or more open, made it fit the speech less well.** p < 0.001 for all changes. Who: 60 participants (23 female, 36 male, 1 other; age 18 to 59, mean 26.4, SD 9.1); 55 in the analysis. How: virtual character, 60 trials, 7-point match scale; velocity, first acceleration, size, arm swing-out, hand opening raised or lowered.
- **Opening the hand more than the speaker did was the change viewers disliked most.** lowest of all, all p < 0.05; closed more beat opened more, p < 0.001. Who: 60 participants (23 female, 36 male, 1 other; age 18 to 59, mean 26.4, SD 9.1); 55 in the analysis. How: not stated.
- **Making gestures smaller hurt more than making them bigger; faster and slower hurt about equally.** smaller worse than bigger, p < 0.05. Who: 60 participants (23 female, 36 male, 1 other; age 18 to 59, mean 26.4, SD 9.1); 55 in the analysis. How: not stated.

## Keep in mind

- It is the maximum in the stroke. The paper says 'hand'; the wrist is named only for path length.
- Right: 0.32 m (std=0.34 m). Summed wrist movement.
- Right: 0.19 m (std=0.15 m).
- It is the mean distance from fingertips (no thumb) to the wrist base. 'Half open and changes little' is a reading, not the paper's words.
- Right -21.58 (13.61). Swivel about the shoulder to wrist axis; outward is positive on the left and negative on the right, so both elbows are out.
- Right 0.22 (0.61). Mean acceleration up to the first major speed peak.
- Also 'Decreasing hand opening was preferred over increasing (p<.001).'.
- Speed: 'the slowing-down modification yielding similar ratings as the sped-up modification'.

## Used in Aalma for

- `body-spec: gesture.peak_speed`
- `body-spec: gesture.size`
- `body-spec: gesture.elbows_out`
- `body-spec: viewers.edited_gestures`
