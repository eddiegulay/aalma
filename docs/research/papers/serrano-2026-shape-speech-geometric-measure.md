# The Shape of Speech: A Geometric Measure of Coarticulation for Speech-Driven 3D Facial Animation

Danzel Serrano, Przemyslaw Musialski (2026). The Shape of Speech: A Geometric Measure of Coarticulation for Speech-Driven 3D Facial Animation. arXiv 2610.03436 (year from the arXiv number).

- **Link:** https://arxiv.org/pdf/2610.03436
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Smoothing away the quick part of real lip motion is noticed: viewers preferred the real motion 74 percent of the time, but not when only half was removed.** fast part fully removed 74.1 percent prefer real; half removed 45.3 percent; exaggerated 1.5x 32.5 percent, 2x 35.9 percent (ties in denominator). Who: 97 viewers, 3,523 judgements. How: VOCASET 60 fps, Gaussian smoothing sigma = 3 frames at 60 fps (50 ms) splits slow and fast parts.
- **Speech driven face models draw flatter lip paths than real speech, like losing 15 to 60 percent of the quick part.** 15 to 60 percent; median lip motion per token 0.9 to 1.8 mm for methods, 1.21 mm real. Who: 4 published methods, 183 tokens in 38 utterances. How: VOCASET, FLAME mesh.

## Keep in mind

- Covers three of four methods (CodeTalker was marginal). The deficit is in path shape, not size: 0.9 to 1.8 mm for methods spans the real 1.21 mm (Table 2, all 421 real tokens). Equivalence only, per the authors.

## Used in Aalma for

- `lips.smoothing_limit`
- `lips.model_is_flat_already`
