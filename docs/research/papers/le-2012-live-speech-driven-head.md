# Live Speech Driven Head-and-Eye Motion Generators

Le BH, Ma X, Deng Z (2012). Live Speech Driven Head-and-Eye Motion Generators. IEEE Transactions on Visualization and Computer Graphics (preprint, accepted 8 Feb 2012, volume and pages not shown).

- **Link:** https://graphics.cs.uh.edu/wp-content/uploads/papers/2012/2012-TVCG-headEyeMotionGenerator-preprint.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A learned head generator was not reliably told apart from recorded head motion.** 11 fewer votes than recorded motion, p-value is 0.347. Who: 20 student volunteers. How: side by side pairs, 24 fps, 5 to 10 s clips.
- **Speech-linked learned eyes got far more votes than the older statistical saccade model and a linear head-eye rule.** 6 fewer votes than recorded eyes; vs Eyes Alive model, table rows add to about 130 to 35 (added up here from ten pairs). Who: 20 student volunteers. How: 30 side by side pairs.

## Keep in mind

- As printed in the text. Table 1's own Motion Capture column adds to 74 vs 89, which is 15 fewer.
- Table 2 rows add to 64 vs 74 against recorded eyes (10 fewer, not 6). Eyes Alive (Lee 2002) 130 to 35 is right; the linear rule (Ma and Deng 2009) adds to 137 to 40.

## Used in Aalma for

- Background only. No value in `motion-spec.json` or `physics-spec.json` rests on it.
