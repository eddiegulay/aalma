# Easing

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Birkholz 2011: Model-Based Reproduction of Articulatory Trajectories for Consonant-Vowel Sequences

[Paper page](../research/papers/birkholz-2011-model-based-reproduction-articulatory.md)

- **A chain of 10 equal first order low pass stages gives bell shaped speed; low order chains give lopsided speed.** H(s) = 1/(1 + s tau)^N, N = 10; start values of tau 0.01 to 0.02 s; reaction time roughly 50 to 100 ms; mean error 0.024 cm and 0.034 cm.
  - Quote: "The mean error after experiment 1 over all sequences is 0.024 cm and 0.034 cm after experiment 2." (Eq. (1); model section; Fig. 9 caption)
  - Feeds: `easing.chained_filter`

### Cosker 2015: Perceived Emotionality of Linear and Non-Linear AUs Synthesised using a 3D Dynamic Morphable Facial Model

[Paper page](../research/papers/cosker-2015-perceived-emotionality-linear-non.md)

- **Most single face actions looked better with natural motion, but only one was significant on its own. Straight blends were picked more often for three mouth actions.** Share choosing nonlinear: AU1 .63, AU4 .61, AU5 .58, AU10 .61, AU12 .55, AU14 .71, AU24 .55; share choosing linear: AU18 .63, AU20 .55, AU25 .61 (SE .07 to .08); F(10, 28) = 2.31, p < .05.
  - Quote: "AU18 (M = .63, SE = .08), AU20 (M = .55, SE = .08), AU25 (M = .61, SE = .08)" (Results text)
  - Feeds: `easing.straight_line_cost`

### Dobs 2014: Quantifying human sensitivity to spatio-temporal information in dynamic faces

[Paper page](../research/papers/dobs-2014-quantifying-human-sensitivity-spatio.md)

- **Viewers could tell original facial timing from approximations, and matched curves with natural acceleration beat linear ones.** Original chosen over any approximation: anger 89%, surprise 72%, happiness 71%, fear 69%; Hermite spline over one-segment linear 76%, over two-segment linear 66%; two-segment over one-segment linear 70%.
  - Quote: "hspl > lin2: 66%; lin2 > lin1: 70%; anger: 89%; surprise: 72%; happiness: 71%; fear: 69%" (Section 2.2.2 and Results)
  - Feeds: `easing.straight_line_cost`

### Flash 1985: The coordination of arm movements: an experimentally confirmed mathematical model

[Paper page](../research/papers/flash-1985-coordination-arm-movements-experimentally.md)

- **Unconstrained point to point hand movements follow a bell shaped speed curve, and the minimum jerk model reproduces it.** no numbers in the open text. (Abstract only.)
  - Quote: "unconstrained point-to-point motions are approximately straight with bell-shaped tangential velocity profiles" (Abstract)
  - Feeds: `easing.base_curve`

### Munhall 1985: Characteristics of Velocity Profiles of Speech Movements

[Paper page](../research/papers/munhall-1985-characteristics-velocity-profiles-speech.md)

- **Speech movements have nearly the same single peaked speed shape across stress and rate; the shape index (peak speed / amplitude x duration) is about 1.7 to 1.9.** mean C 1.74 (KM) and 1.72 (DO); tongue lowering 1.69 to 1.81; larynx 1.67 to 1.93; triangular profile = 2, half sinusoid = pi/2.
  - Quote: "the values of C vary around overall means of 1.74 and 1.72 for Subjects KM and DO, respectively." (Results; Table 3; Appendix)
  - Feeds: `easing.base_curve`

### Ostry 1989: Human jaw movement in mastication and speech

[Paper page](../research/papers/ostry-1989-human-jaw-movement-mastication.md)

- **Jaw movements speed up faster than they slow down.** speeding-up share 0.42 opening, 0.36 closing (Kelso 1985 figures as given here); about even in fast speech.
  - Quote: "In that study the average proportion of time in the acceleration phase of jaw opening was 0.42; in jaw closing, it was 0.36." (Results and discussion)
  - Feeds: `easing.speeding_up_share`

### Sharkawy 2021: Minimum Jerk Trajectory Generation for Straight and Curved Movements: Mathematical Analysis

[Paper page](../research/papers/sharkawy-2021-minimum-jerk-trajectory-generation.md)

- **The minimum jerk position curve is a fifth order polynomial of normalised time.** x(t) = x0 + (xf - x0)(6 tau^5 - 15 tau^4 + 10 tau^3), tau = t/tf.
  - Quote: "where, 𝜏 is the normalized time and equal to 𝑡/𝑡௙, 0൑𝜏൑1." (Section 5.2, Eq. 5.2)
  - Feeds: `easing.base_curve`

### Stern 2024: Nonlinear second-order dynamics describe labial constriction trajectories across languages and contexts

[Paper page](../research/papers/stern-2024-nonlinear-second-order-dynamics.md)

- **Lip closing for b and m lasts about 94 ms and its average speed curve peaks a little past the middle.** mean duration 94.39 ms; mean time to peak velocity 52.25 ms; average curve peak at 0.55 of duration.
  - Quote: "The peak in the average velocity curve is at 0.55 of total movement duration." (Section 3.1)
  - Feeds: `easing.speeding_up_share`, `lips.no_slowing_into_closure`
- **A plain critically damped spring starting from a step target reaches top speed too early compared with real lips.** qualitative.
  - Quote: "Even in the second-order model in Eq. 3, however, peak velocity occurs unrealistically early (Perrier et al., 1988)." (Section 1.1)
  - Feeds: `easing.chained_filter`

### Tiseo 2021: Theoretical Evidence Supporting Harmonic Reaching Trajectories

[Paper page](../research/papers/tiseo-2021-theoretical-evidence-supporting-harmonic.md)

- **Peak to mean speed ratio is 1.875 for a minimum jerk curve and 1.805 in the human arm movements of Flash and Hogan.** r_hd = 1.805 +/- 0.153 (human); r_mj = 1.875 (minimum jerk). (As cited by this paper.)
  - Quote: "which is close to the human movement value of r_hd = 1.805 ± 0.153 reported in [1]" (Results; Fig. 3 caption)
  - Feeds: `head.speed_limit_rule`, `smile.main_rise`, `easing.base_curve`

### Trutoiu 2014: Spatial and temporal linearities in posed and spontaneous smiles

[Paper page](../research/papers/trutoiu-2014-spatial-temporal-linearities-posed.md)

- **Real smiles played at constant speed look less genuine than with their real timing.** 44.60 against 47.95 of 100, F(1,840) = 14.43, p = 0.0002; straight paths with real timing 51.35 against 53.71, p = 0.146, real smiles only.
  - Quote: "constant (TL = 44.60) are rated lower than animations in which the vertices follow the temporal profile of the original data (TN = 47.95)" (Experiment 1 and 2 results)
  - Feeds: `easing.straight_line_cost`
- **Smiles played at constant speed were rated less genuine than the same smiles with recorded timing.** 0 to 100 genuineness: constant speed 42.86 vs natural 47.65 without head motion, F(1,859.9) = 19.85, p < 0.0001; 44.60 vs 47.95 with head motion, F(1,840) = 14.43, p = 0.0002.
  - Quote: "(TL = 42.86) ... (TN = 47.65), F(1,859.9) = 19.85; (TL = 44.60) ... (TN = 47.95), F(1,840) = 14.43" (Experiment 1 and 2 results)
  - Feeds: `easing.straight_line_cost`

## Background

### Chen 2012: Submovement Composition of Head Movement

[Paper page](../research/papers/chen-2012-submovement-composition-head-movement.md)

- **In monkeys, head turns are built from overlapping bell-shaped pieces. No open study with the same analysis was found for people.** fit R2 0.988 +/- 0.009; at least two pieces in 99 percent (159/160) of gaze shifts; second to first peak speed ratio 0.47 +/- 0.15; piece duration 320 +/- 73 ms (tracking), 202 +/- 40 ms (gaze shift).
  - Quote: "Five juvenile rhesus monkeys (2 Macaca fuscata and 3 Macaca mulatta, 4-7 kg) served as subjects." (Methods, subjects; Results)

### Cosker 2010: Perception of linear and nonlinear motion properties using a FACS validated 3D facial model

[Paper page](../research/papers/cosker-2010-perception-linear-nonlinear-motion.md)

- **Captured nonlinear skin motion looked better overall than straight blends between shapes, but not for every action.** no numbers in abstract. (Abstract only.)
  - Quote: "They reveal a significant overall benefit to using captured nonlinear geometric vertex motion over linear blend shape motion." (Abstract)
- **Captured nonlinear skin motion had an overall perceptual benefit, depending on the facial action.** no numbers in the abstract. (Abstract only.)
  - Quote: "The advantage may depend on the type of facial action being produced and the phase of the movement." (Abstract)

### Dobs 2014: Quantifying human sensitivity to spatio-temporal information in dynamic faces

[Paper page](../research/papers/dobs-2014-quantifying-human-sensitivity-spatio.md)

- **Viewers can tell how closely an animation keeps the true time curve of each facial action; a Hermite spline looked closer to the original than straight line interpolation.** hspl chosen over lin1 about 76 percent; lin1 against spl1 about 56 percent, not significant; ranking hspl > lin2 > lin1 = spl1.
  - Quote: "hspl > lin1: 76%, t(13) = 9.96, p < 0.0001; lin1 > spl1: 56%, t(13) = 1.08, p > 0.1" (Results)

### Löfqvist 2005: Lip kinematics in long and short stop and fricative consonants

[Paper page](../research/papers/lofqvist-2005-lip-kinematics-long-short.md)

- **A short lip closing has one bell shaped speed peak; a long closure does not.** qualitative.
  - Quote: "the lower lip raising velocity signals for the short consonant show the bell-shaped characteristic of simple movements" (Results)

### Trutoiu 2014: Spatial and temporal linearities in posed and spontaneous smiles

[Paper page](../research/papers/trutoiu-2014-spatial-temporal-linearities-posed.md)

- **The authors advise nonlinear, preferably recorded, interpolation; they did not test plain ease-in ease-out.** none.
  - Quote: "if animators want to create genuine smiles, they should use nonlinear, preferably data-driven, interpolation functions" (Discussion)
- **Smiles animated at constant speed look less genuine than smiles with their real speed curve.** TL = 44.60 rated lower, F(1,840) = 14.43, p = 0.0002; experiment 2 TL = 42.86, F(1,859.9) = 19.85, p < 0.0001 (scale 0 to 100).
  - Quote: "Animations with a linear interpolation function (TL = 42.86) were rated lower than animations with nonlinear interpolation functions (TN = 47.65), F(1,859.9) = 19.85, and p < 0.0001." (Experiment 1 and 2 results)
- **Skin points in a smile do not travel in straight lines, but the bow is only about half a millimetre.** average 0.59 mm (spontaneous), 0.47 mm (posed).
  - Quote: "the Euclidean distance is larger for spontaneous (average of 0.59mm) than for posed (average of 0.47mm) smiles" (text by Table I)
- **Moving skin points in straight lines, as a plain blend between two shapes does, also lowered genuineness.** Straight path 43.38 vs natural path 47.13, F(1,859.9) = 32.44, p < 0.0001 (no head motion); 44.21 vs 48.34, F(1,840) = 21.96, p < 0.0001 (head motion).
  - Quote: "(SL = 43.38) were rated lower than animations with nonlinear geometric path (SN = 47.13), F(1,859.9) = 32.44, and p < 0.0001" (Experiment 1 and 2 results)
