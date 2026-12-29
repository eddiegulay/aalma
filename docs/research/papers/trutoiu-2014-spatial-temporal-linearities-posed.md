# Spatial and temporal linearities in posed and spontaneous smiles

Trutoiu LC, Carter EJ, Pollard N, Cohn JF, Hodgins JK (2014). Spatial and temporal linearities in posed and spontaneous smiles. ACM Trans. Appl. Percept. 11(3), Article 12, 15 pages.

- **Link:** https://sites.pitt.edu/~jeffcohn/biblio/TAP2014_trutoiu.pdf
- **DOI:** https://doi.org/10.1145/2641569
- **Licence:** Publisher copyright (© 2014 ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Mean lip corner speed over a whole smile is only 3 to 9 mm/s, with the left corner about 0.5 to 2 mm/s faster than the right.** KB posed: right 7.08, left 8.49; KB spontaneous: 3.57, 5.27; SD posed 2.89, 3.34; SD spontaneous 3.41, 4.28 mm/s; durations spontaneous 4.83 and 5.14 s. Who: 2 people (1 male, 1 female), 12 smiles in the table. How: 120 fps, 250 face markers.
- **Real smiles played at constant speed look less genuine than with their real timing.** 44.60 against 47.95 of 100, F(1,840) = 14.43, p = 0.0002; straight paths with real timing 51.35 against 53.71, p = 0.146, real smiles only. Who: 57 US viewers (Exp 1), 61 (Exp 2). How: rating CG characters from motion capture.
- **The authors advise nonlinear, preferably recorded, interpolation; they did not test plain ease-in ease-out.** none. Who: n/a. How: n/a.
- **Spontaneous smiles have more velocity changes and peaks than posed ones.** no counts given. Who: 2 people (1 male, 1 female), 12 smiles in the table. How: 120 fps.
- **Smiles animated at constant speed look less genuine than smiles with their real speed curve.** TL = 44.60 rated lower, F(1,840) = 14.43, p = 0.0002; experiment 2 TL = 42.86, F(1,859.9) = 19.85, p < 0.0001 (scale 0 to 100). Who: 57 viewers (animations), 61 in a further study. How: 3D captured smiles of 2 people, 250 markers, 120 fps.
- **Real smiles are slow: average mouth corner speed is about 3 to 8 mm/s over 2 to 5 s, with small left and right differences.** average speed KB posed 7.78, KB spontaneous 4.42, SD posed 3.11, SD spontaneous 3.85 mm/s; durations 3.70, 4.83, 1.97, 5.14 s; left minus right 1.40, 1.70, 0.46, 0.87 mm/s. Who: 2 people, 3 posed and 3 spontaneous smiles each. How: 120 fps marker capture.
- **Skin points in a smile do not travel in straight lines, but the bow is only about half a millimetre.** average 0.59 mm (spontaneous), 0.47 mm (posed). Who: 2 people, 12 smiles. How: 120 fps.
- **Spontaneous smiles were rated more genuine than posed ones.** 53.87 against 38.63 on a 0 to 100 scale. Who: viewers of videos. How: not stated.
- **Smiles played at constant speed were rated less genuine than the same smiles with recorded timing.** 0 to 100 genuineness: constant speed 42.86 vs natural 47.65 without head motion, F(1,859.9) = 19.85, p < 0.0001; 44.60 vs 47.95 with head motion, F(1,840) = 14.43, p = 0.0002. Who: 57 raters with head motion, 61 without; US online. How: 2 CG characters, 12 smiles, capture at 120 fps.
- **Moving skin points in straight lines, as a plain blend between two shapes does, also lowered genuineness.** Straight path 43.38 vs natural path 47.13, F(1,859.9) = 32.44, p < 0.0001 (no head motion); 44.21 vs 48.34, F(1,840) = 21.96, p < 0.0001 (head motion). Who: 57 and 61 raters, US online. How: as above.
- **Spontaneous smiles lasted longer and were judged far more genuine than posed ones.** Duration 4.9 s spontaneous vs 2.9 s posed; genuineness of source videos 70 vs 27 of 100. Who: 2 people recorded (1 male, 1 female), over 100 smiles; 30 raters of videos. How: high speed capture; clips under 10 s kept.

## Keep in mind

- Two actors, three smiles each. One single smile (SD p1) had the right corner faster by 0.30 mm/s.
- Also: 'It may be the case that ease-in/ease-out interpolation functions are sufficient to create genuine smiles.' It was not tested.
- No counts given, and the text limits it to 'in our examples'.
- In experiment 1 the effect held for spontaneous (p < 0.0001) but not posed smiles.
- With head motion the effect held only for spontaneous smiles.
- Head motion: SL 44.21 vs SN 48.34, F(1,840) = 21.96. For spontaneous smiles with recorded timing kept, the straight path made no significant difference in experiment 2.
- Durations 4.9 s and 2.9 s are as printed in the text; Table I's own rows average to about 5.0 and 2.8 s.

## Used in Aalma for

- `easing.straight_line_cost`
