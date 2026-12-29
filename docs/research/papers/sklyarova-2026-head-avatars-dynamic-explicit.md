# Head Avatars with Dynamic Explicit Hair

Sklyarova V, Chen H, Kabadayi B, Kirschstein T, Fan Z, Wang X, Pons-Moll G, Nießner M, Pollefeys M, Black MJ, Thies J (2026). Head Avatars with Dynamic Explicit Hair. arXiv:2607.23861.

- **Link:** https://arxiv.org/html/2607.23861v1
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Hair learned from real recordings was preferred over tuned hair physics, and both over near rigid hair.** hair motion natural: learned 57.64%, Maya physics 32.64%, near static GHA 9.72%; overall 65.28 / 23.61 / 11.11%. Who: 16 participants, 9 test sequences. How: Three way choice; captures at 72 fps.
- **Settings of the tuned hair physics that viewers compared with learned hair.** 200 strands x 16 points; bendResistance 60, damp 0.8, drag 0.65, mass 2, startCurveAttract 0.6, extraBendLinks 3. Who: none. How: Maya nHair.

## Keep in mind

- 16 participants, 9 sequences; the authors' own method. Middle column is hair motion, last is overall.
- The settings are here, but this paper does not compare them with PhysHead. Maya slider units, not SI.

## Used in Aalma for

- `physics-spec: hair.viewers_noticed_movement`
- `physics-spec: hair.damping_settings`
