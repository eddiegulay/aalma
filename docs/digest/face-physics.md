# Face physics

Parts taken from each paper: the numbers, a short quote, and the value in `physics-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the physics spec

### Ambroziak 2018: Elastography reference values of facial skin elasticity

[Paper page](../research/papers/ambroziak-2018-elastography-reference-values-facial.md)

- **By sound-wave test, facial skin softens by about a third to a half from the 40s to over 60, and fat beside the nose fold is the softest layer.** dermis 40-49 / 50-59 / >=60 kPa: forehead 17.7/14.3/11.5; under eye 17.9/12.7/11.7; cheek 16.6/13.2/11.4; nose fold 18.9/15.3/11.7; chin 19.3/15.3/8.9. Fat layer: forehead 15.5/12.7/10.7; under eye 16.4/11.7/10.6; cheek 13.9/11.5/10.0; nose fold 9.3/6.2/5.3; chin 15.4/12.6/8.5.
  - Quote: "Cheek, dermis: 40-49 / 16.6 / 2.5; 50-59 / 13.2 / 2.4; ≥ 60 / 11.4 / 2.0" (Table 5, mean column)
  - Feeds: `physics-spec: skin.stiffness_forehead_and_under_eye`, `physics-spec: skin.softens_with_age`

### Anastasopoulos 2015: Fast gaze reorientations by combined movements of the eye, head, trunk and lower extremities

[Paper page](../research/papers/anastasopoulos-2015-fast-gaze-reorientations-combined.md)

- **When healthy people turn quickly and freely, the head hardly rebounds: the backward speed after the turn is only about 6 percent of the peak forward speed.** 0.06 +/- 0.03 (first negative peak / peak head velocity).
  - Quote: "the absolute ratio of the first negative peak to peak head velocity, on average 0.06 ± 0.03" (Results)
  - Feeds: `physics-spec: turn.rebound`, `physics-spec: turn.equivalent_damping_ratio`

### Anastasopoulos 2022: Voluntary suppression of neck reflexes during passive head-on-trunk rotations: reflex gain control versus proprioceptive feedback

[Paper page](../research/papers/anastasopoulos-2022-voluntary-suppression-neck-reflexes.md)

- **A model fitted to relaxed people's turning heads gives the whole head and neck, reflexes included, a damping ratio of about 0.5: slightly bouncy.** damping ratio 0.51 (model estimate); inertia 0.048 kg m2 (0.018 from the literature plus 0.030 fitted); passive stiffness 0.008 Nm/deg; passive damping 0.002 Nm s/deg; reflex controller 0.09 Nm/deg and 0.007 Nm s/deg, 50 ms delay.
  - Quote: "An additional acceleration-dependent factor, amounting to 0.030 kg·m2 was introduced" (Results, Simulations; Figure 5 caption)
  - Feeds: `physics-spec: neck.turn_stiffness`, `physics-spec: neck.turn_damping_ratio`
- **A separate direct measurement by Tangorra and colleagues gave higher overall neck stiffness and damping for a turn.** stiffness 0.12 Nm/deg; damping 0.006 Nm s/deg; inertia 0.018 kg m2. (As cited by this paper.)
  - Quote: "we took a mean overall stiffness factor of 0.12 Nm/ deg and a mean damping factor of 0.006 Nm*s/ deg" (Figure 5 caption; Discussion)
  - Feeds: `physics-spec: neck.turn_natural_frequency`, `physics-spec: neck.turn_stiffness`, `physics-spec: neck.turn_damping_ratio`

### Author not shown 1963: Frictional Effects in Human Hair

[Paper page](../research/papers/authornotshown-1963-frictional-effects-human-hair.md)

- **Wet hair has higher friction than dry hair on every surface tested.** kinetic friction dry 0.12 to 0.22; wet 0.18 to 0.45 for ordinary surfaces; clean wet glass 1.4.
  - Quote: "It is evident that the wet friction is, without exception, higher than the dry friction." (Table I and text, page 459)
  - Feeds: `physics-spec: hair.friction`

### Balakrishnan 2013: Detecting Pulse from Head Motions in Video

[Paper page](../research/papers/balakrishnan-2013-detecting-pulse-head-motions.md)

- **In ordinary front facing video of still people, other head movement is more than twice the size of the pulse movement, and both are well below one pixel.** RMS 0.27 (SD 0.07) pixels unfiltered; 0.11 (0.05) pixels at pulse frequency; ratio about 40%.
  - Quote: "The mean RMS amplitude of the trajectories without filtering was 0.27 (std. dev of 0.07) pixels across the subjects." (section not shown by the page reader)
  - Feeds: `physics-spec: head.heartbeat`

### Beatty 2023: Viscoelastic Properties of Human Facial Skin and Comparisons with Facial Prosthetic Elastomers

[Paper page](../research/papers/beatty-2023-viscoelastic-properties-human-facial.md)

- **Under suction, cheek skin stretches furthest of the four regions listed; nose and chin stretch least. Cheek and nose creep equally.** cheek 22.4 +/- 0.71 kPa/mm, elastic 1.75 +/- 0.031 mm, creep 0.18 +/- 0.005 mm, elasticity 48.0%; forehead 26.2, 1.39 mm, 0.14 mm, 38.2%; chin 23.7, 1.29 mm, 0.15 mm, 50.6%; nose 27.3, 0.87 mm, 0.18 mm, 31.7% (SE).
  - Quote: "Cheek / 64.1 ± 1.49 / 22.4 ± 0.71 / 1.75 ± 0.031 / 11.2 ± 0.21 / 0.18 ± 0.005 / 48.0 ± 0.94" (Table 6)
  - Feeds: `physics-spec: skin.stiffness_by_region`
- **No skin property differed by race or ethnicity on any part of the face.** 0.13 <= p <= 0.96; age affected laxity and creep only (0.003 <= p <= 0.04); women lower laxity, energy and elastic stretch.
  - Quote: "race did not significantly contribute to any biomechanical property (0.13 ≤ p ≤ 0.96)" (Results; Table 2)
  - Feeds: `physics-spec: skin.no_difference_by_ancestry`

### Bechthold 2018: Morphological Changes of Human Hair Related to "Graying"

[Paper page](../research/papers/bechthold-2018-morphological-changes-human-hair.md)

- **A released ponytail swings at its own rate and dies away; ponytails with grey hair swing less and are damped more.** relative amplitude lower p<0.001 (n=39); logarithmic decrement higher p<0.001 (n=41); release angle 90 degrees; no numeric decrement printed in text.
  - Quote: "Box & whisker plot of the logarithmic decrement - pigmented and "gray" ponytails (n = 41)." (p. 344-345, Figures 8 and 9 (Figure 9 is on the next page, /v069n05/43))
  - Feeds: `physics-spec: hair.damping_settings`

### Bechthold 2018: Morphological Changes of Human Hair Related to "Graying"

[Paper page](../research/papers/bechthold-2018-morphological-changes-human-hair-2.md)

- **The lab copy of walking hair motion was a 1.40 Hz, 60 degree drive of an 18 cm, 4 g strand.** driven at 1.40 Hz, 60 deg, ten cycles; strand 18.0 ± 0.1 cm, 4.00 ± 0.02 g.
  - Quote: "Ten driven oscillations with an angle of 60 deg and a frequency of 1.40 Hz are imposed." (pp 337 to 339)
  - Feeds: `physics-spec: hair.swing_frequency`

### Behling 2021: Soft-tissue vibration and damping response to footwear changes across a wide range of anthropometrics in running

[Paper page](../research/papers/behling-2021-soft-tissue-vibration-damping.md)

- **NOT FACE: calf flesh rings at about 10 Hz after each foot strike and dies out fast.** f 10.5 +/- 2.7 Hz (hard shoe), 10.4 +/- 3.0 Hz (soft); damping coefficient c 60.7 +/- 21.7 /s and 57.5 +/- 23.1 /s.
  - Quote: "f [Hz] 10.5 ± 2.7 / 10.4 ± 3.0; c [s-1] 60.7 ± 21.7 / 57.5 ± 23.1" (Table 1)
  - Feeds: `physics-spec: skin.wobble_frequency`, `physics-spec: skin.wobble_damping_ratio`

### Beier 1980: Center of gravity and moments of inertia of human heads

[Paper page](../research/papers/beier-1980-center-gravity-moments-inertia.md)

- **Cadaver heads show a wide spread of inertia, about 2 to 1 between largest and smallest.** 136 to 274 (X', tilt), 167 to 298 (Y', nod), 110 to 198 (Z', turn) kgm. sq. cm.; mean radii of gyration 6.89, 7.18, 5.85 cm. (Abstract only.)
  - Quote: "The principal moments of inertia vary from 136 to 274 kgm. sq. cm. about the X' axis," (abstract)
  - Feeds: `physics-spec: head.inertia_about_own_centre`

### Benchekroun 2023: Fast Complementary Dynamics via Skinning Eigenmodes

[Paper page](../research/papers/benchekroun-2023-fast-complementary-dynamics-via.md)

- **Wobble can be added on top of a rig without fighting the rig, fast enough for live face tracking.** reduced method 31.4 FPS against 0.29 (108x); another scene with 330,563 vertices over 60 fps; 3 to 14 skinning modes in the examples; momentum leak 0 to 1 per vertex.
  - Quote: "The full scene of 330,563 mesh vertices and 1,293,625 tetrahedra runs at over 60 fps." (Fig. 1, 2, 15, 18, 19 captions and sections 8.1, 9.1, 10.3)
  - Feeds: `physics-spec: methods.wobble_on_a_rig_live`

### Bertails 2006: Super-Helices for Predicting the Dynamics of Natural Hair

[Paper page](../research/papers/bertails-2006-super-helices-predicting-dynamics.md)

- **Table of fibre values used to copy real hair wisps: smooth, wavy, curly and African tightly curled.** order Asian smooth, Caucasian wavy, Caucasian curly, African fuzzy: radius 50, 35, 50, 50 µm; ellipticity 1, 1.1, 1.1, 1.2; helix radius 0, 1, 0.6, 0.1 cm; helix step 0, 0.5, 0.5, 1 cm; Young's modulus 1, 2, 1.5, 0.5 GPa; density 1.3 g/cm3.
  - Quote: "Young's mod. (GPa) 1 2 1.5 0.5" (Appendix table)
  - Feeds: `physics-spec: hair.curl_inputs`
- **Best looking match to real wisps came from a narrow band of internal friction and a tenfold range of air drag.** internal friction γ 5e-10 to 5e-11 kg m3 s-1; air friction ν 5e-6 (disciplined) to 5e-5 (fuzzy) kg (m s)-1; time step about 1/30 s; 5 to 10 helical elements per guide strand; 100 guide strands wavy/curly, 200 smooth.
  - Quote: "allows time steps of ≈ 1/30 s, even during high speed motion." (Section on choosing friction parameters, and results)
  - Feeds: `physics-spec: hair.curl_inputs`

### Boulanger 2026: A higher-derivative model predicts the smoothness-duration relationship in head-pointing movements

[Paper page](../research/papers/boulanger-2026-higher-derivative-model-predicts.md)

- **When pointing the head carefully at a target 30 degrees away, people take about 1.3 s and pass the target by only about half a degree.** T 1.364 s [1.253; 1.542] turn, 1.261 s [1.223; 1.525] nod; overshoot 0.531 deg [0.175; 0.730] turn, 0.358 deg [0.175; 0.730] nod; peak speed 72.3 deg/s [58.1; 88.4] turn, 65.9 [54.5; 82.1] nod.
  - Quote: "T (s) / 1.364 [1.253; 1.542] / 1.261 [1.223; 1.525] / 0.850" (Table 2)
  - Feeds: `physics-spec: turn.equivalent_damping_ratio`, `physics-spec: turn.careful`, `physics-spec: skin.lag_behind_head`

### Bowman 1994: Development of Anthropometric Analogous Headforms

[Paper page](../research/papers/bowman-1994-development-anthropometric-analogous-headforms.md)

- **In 31 living men a head weighs about 4.4 kg; turning (yaw) inertia is the smallest of the three axes and nodding (pitch) inertia the largest.** mass 4.369 kg; Ixx (tilt) 204.1, Iyy (nod) 232.9, Izz (turn) 150.8 kg-cm2. (As cited by this paper.)
  - Quote: "Ixx = 204.1 kg-cm2 ... Iyy = 232.9 kg-cm2 ... Izz = 150.8 kg-cm2" (Table 3, page 3 of 7 (citing McConville et al. 1980))
  - Feeds: `physics-spec: head.mass`, `physics-spec: head.inertia_about_own_centre`
- **Living women's heads are lighter and have lower inertia about every axis.** mass 3.894 kg; Ixx 160.2, Iyy 189.9, Izz 140.4 kg-cm2. (As cited by this paper.)
  - Quote: "46 living female subjects ... mass = 3.894 kg (8.585 lb) [specific gravity of 1.0 was assumed]" (Table 3, page 5 of 7 (citing Young et al. 1983))
  - Feeds: `physics-spec: head.mass`, `physics-spec: head.inertia_about_own_centre`, `physics-spec: head.inertia_about_skull_joint`
- **The head's centre of mass sits forward of and above the joint it nods on (the occipital condyles).** 1.94 cm forward and 5.7 cm upward from the occipital condyles. (As cited by this paper.)
  - Quote: "CG is 1.94 cm (0.76 in forward from occipital condyles and 5.7 cm (2.24 in) upward" (Table 4, page 4 of 5 (citing Robbins 1983a))
  - Feeds: `physics-spec: head.centre_of_mass`, `physics-spec: head.inertia_about_skull_joint`

### Bulut 2017: Comparison of three-dimensional facial morphology between upright and supine positions employing three-dimensional scanner from live subjects

[Paper page](../research/papers/bulut-2017-comparison-three-dimensional-facial.md)

- **Most of the face changes under 2 mm lying down, but the cheek and jaw muscle area changes 3 to 10 mm.** 82.4%-86.7% of surface within +/-2 mm; buccal +3 to +7 mm; behind it +8 to +10 mm; nose fold to jowl -3 to -5 mm.
  - Quote: "showed between 82.4%-86.7% of the facial surface area were within the error range of ±2 mm" (section not shown by the page reader)
  - Feeds: `physics-spec: skin.sag_with_tilt`

### Burrows 2014: Human Faces Are Slower than Chimpanzee Faces

[Paper page](../research/papers/burrows-2014-human-faces-slower-than.md)

- **Human facial muscles are mostly fast fibre; the mouth ring more than the smile muscle.** fast 60% zygomaticus major, 91% orbicularis oris; slow about 15% and 20%.
  - Quote: "Humans had the lowest percentage of fast-twitch fibers in both muscles (60% in ZM and 91% in OOM)." (section not shown by the page reader)
  - Feeds: `physics-spec: muscles.fast_fibres`

### Cho 2025: Continuous Monitoring of Head Turns: Compliance, Kinematics, and Reliability of Wearable Sensing

[Paper page](../research/papers/cho-2025-continuous-monitoring-head-turns.md)

- **In daily life bigger head turns are faster: small turns of about 28 deg peak near 68 deg/s, large ones of about 94 deg near 147 deg/s.** small 28.30 +/- 0.36 deg at 68.19 +/- 5.91 deg/s; large 93.61 +/- 4.52 deg at 147.05 +/- 15.63 deg/s; all 58.18 deg at 104.49 deg/s.
  - Quote: "Small Turn Peak Velocity 68.19 / 5.91; Large Turn Peak Velocity 147.05 / 15.63" (Table I)
  - Feeds: `physics-spec: turn.daily_life`
- **In daily life about seven head turns in ten happen with the trunk staying still.** 72% independent of trunk; head peak 104.49 deg/s against 74.21 deg/s for the lower back.
  - Quote: "with 72% occurring independently of trunk motion" (Abstract, Results, Table I)
  - Feeds: `physics-spec: turn.trunk_stays_still`

### Chopra 2015: A Comprehensive Examination of Topographic Thickness of Skin in the Human Face

[Paper page](../research/papers/chopra-2015-comprehensive-examination-topographic-thickness.md)

- **CADAVER: dermis is thickest on the lower side of the nose and thinnest on the inner upper eyelid.** dermis 1969.2 um lower nasal sidewall, 758.9 um upper medial eyelid; epidermis 62.6 um upper lip, 29.6 um behind ear. (Abstract only.)
  - Quote: "the thickest dermis was the lower nasal sidewall (1969.2 µm, dRT: 2.59) and the thinnest was the upper medial eyelid (758.9 µm, dRT: 1.00)" (abstract)
  - Feeds: `physics-spec: skin.thickness`

### Chu 2010: OroSTIFF: Face-referenced measurement of perioral stiffness in health and disease

[Paper page](../research/papers/chu-2010-orostiff-face-referenced-measurement.md)

- **Passive lips get stiffer the wider the mouth corners are pulled.** mean 0.073 N/mm (SE 0.002); male Y = 0.04682 - 0.00442 Span + 0.00059 Span^2; female Y = 0.04583 - 0.00396 Span + 0.00054 Span^2; stretch about 20 mm; resting span 47.32 mm (men), 46.46 mm (women).
  - Quote: "The estimated mean stiffness score across all trials and all participants was .073 N/mm (SE = .002, t [19] = 40.90, p<.01)." (Results; Table 1; Table 2; Figure 4)
  - Feeds: `physics-spec: lips.corner_stretch`
- **Pulling the relaxed mouth corners apart meets a stiffness that rises with the square of the stretch.** mean 0.073 N/mm; female Y = .04583 - .00396 x span + .00054 x span^2; male Y = .04682 - .00442 x span + .00059 x span^2 (N/mm, span in mm).
  - Quote: "The estimated mean stiffness score across all trials and all participants was .073 N/mm (SE = .002, t [19] = 40.90, p<.01)." (Results; Table 2; Figure 4)
  - Feeds: `physics-spec: lips.corner_stretch`

### Connor 2023: Inertial properties of a living population for the development of biofidelic headforms

[Paper page](../research/papers/connor-2023-inertial-properties-living-population.md)

- **A newer study of living adults gives straight line formulas for head mass and inertia from head circumference.** Head Mass = 0.18 x circumference - 6.08 (kg, cm); Ixx = 79.88 x mass - 132.88; Iyy = 81.70 x mass - 128.38; Izz = 53.88 x mass - 86.66. (Abstract only.)
  - Quote: "Head Mass = 0.18 × Head Circumference - 6.08, where mass is in kg and circumference is in cm" (abstract)
  - Feeds: `physics-spec: head.mass`

### Elble 2016: Assessment of Head Tremor with Accelerometers Versus Gyroscopic Transducers

[Paper page](../research/papers/elble-2016-assessment-head-tremor-accelerometers.md)

- **A healthy person's head tremor is too small for the motion sensors used in clinics to record.** below sensor sensitivity; patients: 2.3 to 6.4 Hz, 0.058 cm and 0.256 deg (essential tremor), 0.125 cm and 0.803 deg (dystonia).
  - Quote: "our transducers lacked sufficient sensitivity to record normal head tremor" (Methods; Results)
  - Feeds: `physics-spec: head.tremor_means_illness`

### Eriksson 1998: Concomitant mandibular and head-neck movements during jaw opening-closing in man

[Paper page](../research/papers/eriksson-1998-concomitant-mandibular-head-neck.md)

- **The head always tips back a little as the jaw opens and comes forward as it closes; the head moves about half as far as the jaw on opening and less on closing.** 50% of the mandibular movement on opening; 30-40% on closing. (Abstract only.)
  - Quote: "The head movement was 50% of the mandibular movement during jaw opening" (Abstract)
  - Feeds: `physics-spec: head_with_jaw.share`

### Ezawa 2019: Stiffness of Human Hair Correlates with the Fractions of Cortical Cell Types

[Paper page](../research/papers/ezawa-2019-stiffness-human-hair-correlates.md)

- **Bending modulus varies more than twofold between people and does not depend on age.** examples 4.7, 5.7 and 6.5 GPa; max more than double min; ellipticity 1.23 ± 0.08.
  - Quote: "The difference between the maximum and the minimum values is more than double." (Sections 2.2, 3.1, 3.2, 4.4)
  - Feeds: `physics-spec: hair.stiffness`

### Fard 2003: Transmission of the Translational Trunk Vibration to the Head-Neck Complex

[Paper page](../research/papers/fard-2003-transmission-translational-trunk-vibration.md)

- **A sister study in six seated people found the same slow nodding resonance.** dominant resonance frequency between 0.8Hz and 1.6Hz. (Abstract only.)
  - Quote: "with a dominant resonance frequency between 0.8Hz and 1.6Hz" (abstract)
  - Feeds: `physics-spec: neck.nod_natural_frequency`

### Fard 2004: Identification of the head-neck complex in response to trunk horizontal vibration

[Paper page](../research/papers/fard-2004-identification-head-neck-complex.md)

- **For nodding, when the chest is shaken forward and back, the head resonates at about 1 to 1.4 Hz.** resonance frequency between 1 and 1.4 Hz. (Abstract only.)
  - Quote: "The results show that the HNC behavior is quasilinear with a resonance frequency between 1 and 1.4 Hz." (Abstract)
  - Feeds: `physics-spec: neck.nod_natural_frequency`

### Flynn 2013: Simulating the three-dimensional deformation of in vivo facial skin

[Paper page](../research/papers/flynn-2013-simulating-three-dimensional-deformation.md)

- **Resting facial skin is already under strong tension.** pre-stress 15.9 kPa to 89.4 kPa; model error 11% to 23%. (Abstract only.)
  - Quote: "Pre-stresses ranged from 15.9kPa to 89.4kPa." (Abstract)
  - Feeds: `physics-spec: skin.resting_tension`

### Franbourg 2003: Current research on ethnic hair

[Paper page](../research/papers/franbourg-2003-current-research-ethnic-hair.md)

- **Asian, Caucasian and African hair share the same inner structure but differ in shape, mechanics and swelling in water.** no numbers in the open abstract. (Abstract only.)
  - Quote: "No differences in the intimate structures of fibers were observed among these 3 types of hairs" (Abstract)
  - Feeds: `physics-spec: hair.per_cm2`

### Freytag 2021: The Difference in Facial Movement Between the Medial and the Lateral Midface: A 3-Dimensional Skin Surface Vector Analysis

[Paper page](../research/papers/freytag-2021-difference-facial-movement-between.md)

- **In a full smile, skin in front of the ligament line rises more than skin behind it, and the change sits on the ligament line.** up 6.68 (2.4) mm medial midface, 5.20 (2.07) mm lateral, p=0.003; sideways 0.08 (2.0) and -0.08 (1.96) mm. (Abstract only.)
  - Quote: "whereas it was 5.20 (2.07) mm in the lateral midface (P=0.003)." (Abstract)
  - Feeds: `physics-spec: skin.slides_over_bone_in_smile`

### Galczynska-Rusin 2025: Evaluating the reliability of myotonometry for assessing masseter muscle hypertrophy in healthy subjects

[Paper page](../research/papers/galczynskarusin-2025-evaluating-reliability-myotonometry-assessing.md)

- **A tap on the relaxed jaw muscle makes the tissue ring at about 16 Hz; clenching raises it to 18 to 21 Hz and lowers the loss per cycle.** Right side, normal volume: relaxed 15.7 +/- 4.1 Hz, 330.2 +/- 93.5 N/m, decrement 1.95 +/- 0.36, relaxation time 18.4 +/- 4.5 ms; clenched 18.2 +/- 3.2 Hz, 413.0 +/- 125.1 N/m, decrement 1.51 +/- 0.41, relaxation 13.7 +/- 4.4 ms. Hypertrophy group clenched 20.8 +/- 3.1 Hz, 555.6 +/- 161.4 N/m.
  - Quote: "Right contracted / 18.2 +/- 3.2 / 413.0 +/- 125.1 / 1.51 +/- 0.41 / 13.7 +/- 4.4" (Table 3, right side)
  - Feeds: `physics-spec: skin.wobble_frequency`, `physics-spec: skin.wobble_damping_ratio`, `physics-spec: skin.wobble_settle_time`, `physics-spec: skin.lag_behind_head`, `physics-spec: skin.contraction_stiffens`, `physics-spec: skin.shown_at_25_fps`, `physics-spec: with_the_lip_model.active_skin_wobbles_less`

### Garcia 2008: Perceptual Evaluation of Cartoon Physics: Accuracy, Attention, Appeal

[Paper page](../research/papers/garcia-2008-perceptual-evaluation-cartoon-physics.md)

- **In a simple game viewers liked cartoon stretch more than plain physics.** 63% chose stretched motion; n = 24; stretch up to 60%.
  - Quote: "The participants chose the stylised animation 63% of the time." (Experiment 3, Appeal)
  - Feeds: `physics-spec: methods.viewers_on_too_much`

### Goldberg 2011: Vestibular control of the head: possible functions of the vestibulocollic reflex

[Paper page](../research/papers/goldberg-2011-vestibular-control-head-possible.md)

- **The usual numbers for a passive head turning on the neck give a natural frequency of 1.89 Hz and too little damping to stop ringing.** I = 0.0148 kg m2; B = 0.1 N m s/rad; K = 2.077 N m/rad; natural frequency 1.89 Hz; peak gain 1.83 slightly above 2 Hz; viscosity <0.3 of critical.
  - Quote: "The natural frequency is 1.89 Hz." (Appendix and text on passive head plant (Fig. 8a))
  - Feeds: `physics-spec: neck.turn_natural_frequency`, `physics-spec: neck.turn_stiffness`, `physics-spec: neck.turn_damping_ratio`, `physics-spec: neck.turn_settle_time`

### Goldstein 2012: The Shape of a Ponytail and the Statistical Physics of Hair Fiber Bundles

[Paper page](../research/papers/goldstein-2012-shape-ponytail-statistical-physics.md)

- **Head hair weighs about 65 micrograms per centimetre of fibre and has density about 1.3 g/cm3.** linear mass density about 65 µg/cm; density about 1.3 g/cm3; diameter 79 ± 16 µm; about 10^5 head hairs.
  - Quote: "Hair has an average density of ≈ 1.3 g/cm3, and a linear mass density λ ≈ 65 µg/cm" (page 1)
  - Feeds: `physics-spec: hair.strand`
- **A single hair has bending modulus near 8e-9 N m2, which gives a length of about 5 cm at which bending and weight balance.** A about 8 × 10^-9 N m^2; l = (A/λg)^(1/3) about 5 cm; switch of N about 9500 fibres, 25 cm long; Rapunzel number about 5.
  - Quote: "combine to form the length ℓ = (A/λg)^1/3 ≈ 5 cm on which gravity bends a hair" (page 1 to 2)
  - Feeds: `physics-spec: hair.stands_or_hangs`

### Gomi 2002: Compensatory articulation during bilabial fricative production by regulating muscle stiffness

[Paper page](../research/papers/gomi-2002-compensatory-articulation-during-bilabial.md)

- **When the jaw is pulled down, a loose upper lip barely follows, but an upper lip tensed for a two-lip f (as in Japanese "fu") follows two to three times more.** 40 ms after load: subject A jaw 2.21 mm, upper lip 0.87 mm in /F/ versus jaw 2.74 mm, lip 0.34 mm in /a/; subject B 2.17 and 1.41 mm versus 1.42 and 0.40 mm; stiffness ratio /F/:/a/ 4.65 +/- 0.20 and 4.78 +/- 0.27.
  - Quote: "Upper lip (xu) 0.87 (0.10) 0.34 (0.03) 1.41 (0.14) 0.40 (0.08)" (Table I; stiffness ratio in Results)
  - Feeds: `physics-spec: skin.jaw_pulls_upper_lip`

### Green 2007: Estimating Mandibular Motion Based on Chin Surface Targets During Speech

[Paper page](../research/papers/green-2007-estimating-mandibular-motion-based.md)

- **During speech, chin skin drifts about 0.8 mm from the jaw bone on average and moves almost at the same moment.** mean error 0.81 mm (7.30%); by marker 0.58 (0.33) to 1.27 (0.53) mm; vertical 1.89 (0.45) mm; lag less than 8 ms.
  - Quote: "the lag from MI was short for all chin pellets, less than 8 ms" (Abstract, Tables 1 and 3, Temporal Error)
  - Feeds: `physics-spec: skin.chin_follows_jaw`, `physics-spec: with_the_lip_model.no_delay_from_jaw_to_chin`

### Hammer 2020: Audience Perception of Exaggerated Motions on Realistic Animated Animal Characters

[Paper page](../research/papers/hammer-2020-audience-perception-exaggerated-motions.md)

- **On a photorealistic talking cat, exaggerated clips scored lower on believability than the unexaggerated one, but not in steady steps: the mild one scored lowest.** believability p = 0.037 (two-way), 0.098 (one-way); appeal p = 0.319 not significant; low exaggeration +50 to 200%, high +200 to 400% amplitude.
  - Quote: "the data results did show statistical significance (p = 0.037) for believability" (Section 4 Results; Section 5)
  - Feeds: `physics-spec: methods.viewers_on_too_much`

### Han 2012: Real-time Hair Simulation with Efficient Hair Style Preservation

[Paper page](../research/papers/han-2012-real-time-hair-simulation.md)

- **The TressFX paper keeps a hairstyle with a global pull to the rest shape and a local shape pull, each from 0 to 1, with few iterations.** S_G 0 to 1 (1 = rigid); example S_G = S_L = 0.5; 3 or 4 iterations; 20,000 strands, 0.22 million vertices in under 1 ms; first two vertices fixed to the head.
  - Quote: "If SG is 0, there is no effect; if it is 1, the hair becomes completely rigid, frozen to the initial shape." (abstract; equations 2 and 3; Table 2)
  - Feeds: `physics-spec: methods.hair_live`

### Hanna 2016: Frequencies, bandwidths and magnitudes of vocal tract and surrounding tissue resonances, measured through the lips during phonation

[Paper page](../research/papers/hanna-2016-frequencies-bandwidths-magnitudes-vocal.md)

- **The soft walls around the mouth and throat bounce on their own stiffness at about 20 to 25 Hz, with heavy damping.** Closed glottis: men 25 +/- 5 Hz, women 20 +/- 5 Hz; bandwidth 40 +/- 20 Hz men, 30 +/- 15 Hz women; Q 0.8 men, 1.0 women; effective mass 0.17 kg men, 0.15 kg women; spring constant 4.3 kN/m men, 2.1 kN/m women.
  - Quote: "kt (kN m-1) 4.3 2.1; m (kg) 0.17 0.15; QR0 0.8 1.0" (Tables II and III, Conclusions)
  - Feeds: `physics-spec: skin.wobble_frequency`, `physics-spec: skin.wobble_damping_ratio`
- **Direct shaking of the outside of the face gave higher resonances than the acoustic method.** relaxed cheek 32 Hz (bandwidth 62 Hz), tense cheek 60 Hz (115 Hz), neck 72 Hz (153 Hz); which column is which site is inferred from the text. (As cited by this paper.)
  - Quote: "In all three excitation cases (relaxed cheek, tense cheek, and neck) fR0 is higher and BR0 is larger" (Table III; Discussion)
  - Feeds: `physics-spec: skin.wobble_frequency`

### Happee 2017: Dynamic head-neck stabilization and modulation with perturbation bandwidth investigated using a multisegment neuromuscular model

[Paper page](../research/papers/happee-2017-dynamic-head-neck-stabilization.md)

- **For fast modelling, total neck mass is about a third of head mass.** head 4.69 kg; neck 1.63 kg.
  - Quote: "The head mass is 4.69 kg and the total neck mass is 1.63 kg (van der Horst, 2002)." (Section 2.1)
  - Feeds: `physics-spec: head.neck_mass_share`

### Hernandez 2022: Quantitative Mobility Analysis of the Face and its Relevance for Surgical and Non-surgical Aesthetic Facial Procedures

[Paper page](../research/papers/hernandez-2022-quantitative-mobility-analysis-face.md)

- **Averaged over regions, lying down moves facial skin about 1 mm up and 1 mm outward, with volume moving to the side of the face.** medial face 0.88 mm up, 0.76 mm lateral; lower face 1.17 mm up, 1.37 mm lateral; volume medial -3.00 cc, lateral +5.86 cc, middle +2.95 cc, lower -0.98 cc. (Abstract only.)
  - Quote: "the medial face lost, on average, 3.00cc whereas the lateral face increased by 5.86cc in volume" (abstract)
  - Feeds: `physics-spec: skin.sag_with_tilt`

### Hinton 1992: Validation of a Modern Miniature Transducer for Measurement of Interlabial Contact Pressure During Speech

[Paper page](../research/papers/hinton-1992-validation-modern-miniature-transducer.md)

- **Lip-to-lip pressure in ordinary speech is 1 to 3 kPa for p, and the pressure pulse lasts exactly as long as the lips touch.** 1.0-3.0 kPa. (Abstract only.)
  - Quote: "The subjects in this study typically generated interlabial pressures of 1.0-3.0 kPa during production of [p] in a carrier phrase." (abstract)
  - Feeds: `physics-spec: lips.contact_pressure`, `physics-spec: lips.contact_lasts`, `physics-spec: with_the_lip_model.closures_stay_shut`

### Holden 2021: Spring-It-On: The Game Developer's Spring-Roll-Call

[Paper page](../research/papers/holden-2021-spring-it-game-developer.md)

- **Exact critically damped follower set by one number, the half-life, and stable at any time step.** damping = 4*0.69314718056/halflife; y = damping/2; j0 = x-goal; j1 = v+j0*y; e = exp(-y*dt); x = e*(j0+j1*dt)+goal; v = e*(v-j1*y*dt).
  - Quote: "return (4.0f * 0.69314718056f) / (halflife + eps);" (halflife_to_damping, simple_spring_damper_exact)
  - Feeds: `physics-spec: methods.follow_a_goal`
- **For a spring that may bounce, stiffness comes from the wanted frequency.** stiffness = (2*pi*frequency)^2; fast exp(-x) = 1/(1+x+0.48x^2+0.235x^3).
  - Quote: "return squaref(2.0f * M_PI * frequency);" (frequency_to_stiffness, fast_negexp)
  - Feeds: `physics-spec: methods.follow_a_goal`

### Hona 2024: Global facial soft tissue thicknesses for craniofacial identification (2023): a review of 140 years of data since Welcker's first study

[Paper page](../research/papers/hona-2024-global-facial-soft-tissue.md)

- **Pooled world depths from skin to bone run from 3 mm on the nose bridge to 26 mm in the cheek.** mm: brow centre 5.5; nose bridge end 3.0; under nose 13.5; mid philtrum 11.5; upper lip 12.0; lower lip 13.5; chin-lip fold 11.0; chin 11.0; under chin 7.0; above eye 7.0; below eye 6.5; cheekbone arch 7.5; jaw corner 12.5; cheek at upper second molar 26.0, lower second molar 22.0; mid ramus 19.5; mid jaw body 11.0.
  - Quote: "g-g' 5.5 ... rhi-rhi' 3.0 ... ecm2-sM2' 26.0 ... mmb-mmb' 11.0" (Table 3 (Adult 2023 T-Table))
  - Feeds: `physics-spec: skin.depth_to_bone`

### Hsu 2014: Quantified Facial Soft-tissue Strain in Animation Measured by Real-time Dynamic 3-Dimensional Imaging

[Paper page](../research/papers/hsu-2014-quantified-facial-soft-tissue.md)

- **In lip pursing, skin around the mouth and nose fold of people over 40 stretches nearly twice as much, and less evenly left to right.** around mouth 58.4% over 40 vs 33.8% under 40 (P=0.015); nose fold 61.6% vs 32.9% (P=0.007); left-right difference 18.4% vs 5.4% (P=0.03).
  - Quote: "greater stretch in the perioral region during lip pursing compared with subjects under the age of 40 (58.4% vs 33.8%, P = 0.015)" (abstract / Results)
  - Feeds: `physics-spec: skin.stretch_when_pursing`

### Ichim 2017: Phace: Physics-based Face Modeling and Animation

[Paper page](../research/papers/ichim-2017-phace-physics-based-face.md)

- **Physics face driven by muscles, with inertia as a small addition; offline speed.** µ = 1, λ = 3 (relative); density 1 g/cm3; 33 muscles; 48 blendshapes; 8098 vertices, 35626 tetrahedra; 8 iterations, about 22 s per frame.
  - Quote: "µ and λ are material parameters that we set by default to µ = 1 and λ = 3" (Sections on simulation and results)
  - Feeds: `physics-spec: methods.flesh_settings`

### Ito 2004: Dynamical simulation of speech cooperative articulation by muscle linkages

[Paper page](../research/papers/ito-2004-dynamical-simulation-speech-cooperative.md)

- **The lip muscle answered a nerve pulse like a near critically damped spring at 5 to 6 Hz after about 14 ms delay.** natural frequency 5.70 Hz (SD 0.50); damping ratio 0.755 (SD 0.08); delay 14.2 ms (SD 1.72); upper lip stiffness k1 120 +/- 31.1 N/m, linkage stiffness k2 up to 108 N/m; lip mass set to 0.05 kg; viscosity = 0.02 x stiffness.
  - Quote: "Natural frequency (Hz) 6.26 5.54 5.29 5.70 (0.50); Damping ratio 0.682 0.740 0.842 0.755 (0.08)" (Table 1; model section)
  - Feeds: `physics-spec: lips.model_constants`
- **A second fit on three people gave a similar lip muscle filter, used to simulate speech lip motion.** natural frequency 6.26, 5.54, 5.29 Hz, mean 5.70 (0.50); damping ratio mean 0.755 (0.08); time delay mean 14.2 (1.72) ms.
  - Quote: "Time delay (ms) 14.5 15.7 12.3 14.2 (1.72)" (Table 1)
  - Feeds: `physics-spec: lips.muscle_filter`
- **Published working constants for a one-mass upper lip model with muscle-linked spring and damper.** mass 0.05 kg (rough estimate); passive-side stiffness k1 120 +/- 31.1 N/m; muscle stiffness k2 up to 108 N/m; viscosity = 0.02 x stiffness.
  - Quote: "Mean and standard deviations of k1 were 120 ± 31.1 N/m." (model section)
  - Feeds: `physics-spec: lips.model_constants`
- **Fastest change from unrounded to rounded lips, and lip repetition rate in speech.** 50-100 ms (5-10 Hz); repetitive speech about 6 Hz. (As cited by this paper.)
  - Quote: "the motion frequency for the lips during repetitive speech production has been measured as being around 6 Hz" (Discussion)
  - Feeds: `physics-spec: lips.fastest_shape_change`

### Ito 2004: Fast force-generation dynamics of human articulatory muscles

[Paper page](../research/papers/ito-2004-fast-force-generation-dynamics.md)

- **Upper lip ring muscle force behaves like a slightly underdamped second-order system near 6 Hz with a pure delay of about 15 ms.** natural frequency 6.10 (0.49) Hz; damping ratio 0.714 (0.036); time delay 14.52 (1.25) ms; cutoff frequency 6.04 (0.61) Hz.
  - Quote: "OOS 6.10 (0.49) 0.714 (0.036) 14.52 (1.25) 6.04 (0.61) 8" (Table 1)
  - Feeds: `physics-spec: lips.muscle_filter`, `physics-spec: lips.muscle_settle_time`, `physics-spec: with_the_lip_model.lip_model_is_slower_than_lip_muscle`
- **Lower lip ring muscle has nearly the same dynamics as the upper.** natural frequency 6.05 (0.46) Hz; damping ratio 0.682 (0.090); time delay 15.55 (1.52) ms; cutoff 6.26 (0.93) Hz.
  - Quote: "OOI 6.05 (0.46) 0.682 (0.090) 15.55 (1.52) 6.26 (0.93) 8" (Table 1)
  - Feeds: `physics-spec: lips.muscle_filter`, `physics-spec: lips.muscle_settle_time`
- **Lip muscle twitch force starts about 10 ms after the pulse and peaks at 50 ms.** rise at 10 ms, peak at 50 ms after stimulation.
  - Quote: "The force signal rose rapidly 10 ms after stimulation, peaked at 50 ms" (Results, p. 2320)
  - Feeds: `physics-spec: lips.twitch`
- **When fitted on voluntary contractions the lip system looks much slower and the fit is unstable between people.** upper lip natural frequency 10.94 (9.04) Hz, damping ratio 2.63 (2.34), delay 22.61 (6.58) ms, cutoff 2.91 (2.11) Hz; lower lip cutoff 1.59 (0.76) Hz, damping 8.71 (8.17).
  - Quote: "OOS 10.94 (9.04) 2.63 (2.34) 22.61 (6.58) 2.91 (2.11) 9" (Table 1)
  - Feeds: `physics-spec: lips.muscle_filter`

### Itoh 2026: Accelerometer-based characteristics of evoked mechanomyograms in the orbicularis oculi muscle

[Paper page](../research/papers/itoh-2026-accelerometer-based-characteristics-evoked.md)

- **Delay between orbicularis oculi electrical peak and the first skin acceleration peak is about 5.5 ms.** 5.52 +/- 2.10 ms.
  - Quote: "The first positive MMG peak consistently appeared at a fixed interval (5.52 +/- 2.10 ms)" (Abstract, Results)
  - Feeds: `physics-spec: muscles.pull_to_skin_delay`

### Jacono 2020: Optimal Facelift Vector and its Relation to Zygomaticus Major Orientation

[Paper page](../research/papers/jacono-2020-optimal-facelift-vector-its.md)

- **Zygomatic major pull is about 59 degrees above the horizontal plane.** 59 deg (SD 6; range 41-72) to the Frankfort horizontal plane. (Abstract only.)
  - Quote: "The average ZMM angle was 59 deg (standard deviation, 6 deg; range, 41-72 deg) relative to the Frankfort horizontal plane" (Abstract, Results)
  - Feeds: `physics-spec: muscles.smile_direction`

### J. Alejandro Amador 2025: Augmented Mass-Spring Model for Real-Time Dense Hair Simulation

[Paper page](../research/papers/jalejandroamador-2025-augmented-mass-spring-model.md)

- **A 2025 mass spring hair method prints its default spring constants.** edge 1e6 N/m, integrity 1e2 N/m, angular 1e2 N/rad (two test scenes use others); 7,528 strands at 156 FPS, 14,718 at 67 FPS on an RTX 3080 Ti.
  - Quote: "Unless otherwise mentioned, identical parameter values of ... are used in all simulations." (Table 1 caption; Fig. 4 and 5; section 4.1.2)
  - Feeds: `physics-spec: methods.hair_live`

### Kabadayi 2026: PhysHead: Simulation-Ready Gaussian Head Avatars

[Paper page](../research/papers/kabadayi-2026-physhead-simulation-ready-gaussian.md)

- **Viewers judged a Gaussian head with simulated hair far more physically believable than Gaussian heads whose hair moves rigidly with the head.** physical plausibility: 98.5% vs 1.5% (GHA) and 0% (GA); structural coherence 88.5% vs 3.1% and 8.5%.
  - Quote: "User Study - Physical Plausibility ↑ / 0 / 1.5 % / 98.5 %" (Table 2 (columns GA, GHA, Ours))
  - Feeds: `physics-spec: hair.viewers_noticed_movement`
- **Settings printed for the hair of that Gaussian head (Maya).** 700 guide strands x 16 points; 60,000 strands, each follows 10 guides; stretch resistance 600, bend resistance 10, twist 1.718, mass 2, drag 0.65, tangential drag 0.096, damp 0.25, friction 0.51087, stickiness 0.51087, start curve attract 2.0; about 1 s per frame.
  - Quote: "Simulating 700 guide strands (16 points each) in Maya takes approximately 1s per frame" (Section 8.4, Table 4)
  - Feeds: `physics-spec: hair.damping_settings`

### Kadlecek 2019: Building Accurate Physics-based Face Models from Data

[Paper page](../research/papers/kadlecek-2019-building-accurate-physics-based.md)

- **A face model fitted to one person's scans in several head tilts gave stiffness lowest in the cheeks.** Young's modulus 14.5 to 89.3 kPa, average 68.2 kPa; with one stiffness everywhere the face-down simulation was up to 13 mm away from the real scan.
  - Quote: "The largest difference of 13mm is observed with prone head orientation (facing downwards)" (Results, Figure 5)
  - Feeds: `physics-spec: skin.stiffness_by_region`

### Klepetko 2026: Facial Muscle Fiber Composition: Novel Morphological Muscle Cartography for Clinical and Neuromechanical Implications

[Paper page](../research/papers/klepetko-2026-facial-muscle-fiber-composition.md)

- **Across the facial muscles sampled, fast but lasting type IIA fibres dominate, unlike the jaw muscle.** type IIA 66 +/- 16%; type I 20 +/- 14%; IIX 2 +/- 6%; masseter type I 73 +/- 18%.
  - Quote: "Type IIA can clearly be identified as the most abundant muscle fiber type in all facial muscles (mean: 66%±16)" (Results; Table 2)
  - Feeds: `physics-spec: muscles.fast_fibres`

### Koolstra 2006: Prediction of volumetric strain in the human temporomandibular joint cartilage during jaw movement

[Paper page](../research/papers/koolstra-2006-prediction-volumetric-strain-human.md)

- **One jaw model gives the lower jaw a mass of 0.44 kg.** 0.44 kg; Ixx 0.00086, Iyy 0.00029, Izz 0.00061 kg m2.
  - Quote: "Lower jaw / 0.44 / 0.00086 / 0.00029 / 0.00061" (Table 1, Model parameters)
  - Feeds: `physics-spec: jaw.mass`

### Korzekwa 2025: Quantitative Analysis of the Human Face Skin Thickness: A High-Frequency Ultrasound Study

[Paper page](../research/papers/korzekwa-2025-quantitative-analysis-human-face.md)

- **Living face skin is thinnest on the eyelids and thickest at the nose tip and upper nose fold.** median (IQR) um: upper eyelid 574 (129); lower eyelid 808 (261); temple 1127 (252); jaw corner 1196 (220); cheek 1368 (374); forehead 1457 (440); chin 1606 (560); upper nose fold 1637 (579); nose tip 1907 (456).
  - Quote: "upper eyelid 430 573.5 128.75; nasal tip 430 1907 455.75" (Table 1)
  - Feeds: `physics-spec: skin.thickness`

### Kozlov 2017: Enriching Facial Blendshape Rigs with Physical Simulation

[Paper page](../research/papers/kozlov-2017-enriching-facial-blendshape-rigs.md)

- **Plain dynamic simulation on top of a blendshape face made the lips overshoot and lag speech; the fix is to add motion only from head movement and outside forces.** no lag value printed.
  - Quote: "traditional dynamic simulation overshoots the animated lip motion and lags behind the speech sequence" (section not shown by the page reader)
  - Feeds: `physics-spec: methods.physics_only_from_head_and_touch`, `physics-spec: with_the_lip_model.physics_never_drives_the_mouth`, `body-spec: how_parts_share.cloth_follows_never_leads`
- **Soft tissue settings for that face, stiffening when an expression is active.** time step 1/300 s; density 1100 kg/m3; Lamé µ 3000 Pa at rest up to 20000 Pa; λ 2500 Pa; about 5k to 9k nodes; about 10 iterations, up to 4 s each.
  - Quote: "For all human faces λ is set to 2500 Pa, and for the Fantasy Creature it varies from 1000 Pa to 2500 Pa." (section not shown by the page reader)
  - Feeds: `physics-spec: skin.contraction_stiffens`, `physics-spec: methods.physics_only_from_head_and_touch`, `physics-spec: methods.flesh_settings`, `physics-spec: with_the_lip_model.active_skin_wobbles_less`

### Kwon 2023: Dynamic Evaluation of Skin Displacement by the Frontalis Muscle Contraction Using Three-Dimensional Skin Displacement Vector Analysis

[Paper page](../research/papers/kwon-2023-dynamic-evaluation-skin-displacement.md)

- **Brow moves 5.6 mm on average in a brow raise and the skin pull reaches well above and to the temple.** 5.6 mm (range 1-11.2); vertical in 63.4%, slanted outward in 33.3%; 40.0% have forehead skin moving down above a line 59.4 mm above the pupil; temple skin moves in all; 86.7% asymmetric.
  - Quote: "The average width of eyebrow displacement was 5.6 mm (range, 1-11.2 mm)." (Results)
  - Feeds: `physics-spec: muscles.brow_raise`

### Laboissière 2009: Impedance Control and Its Relation to Precision in Orofacial Movement

[Paper page](../research/papers/laboissiere-2009-impedance-control-its-relation-2.md)

- **While talking, the moving jaw is stiffer than when it is held still, by about two times (against an earlier study), and slightly softer in mid-movement.** about two times posture; mid movement lower by about 80 N/m.
  - Quote: "stiffness is high in the early and late phases of movement and lower in the middle (by about 80 N/m on average)" (section not shown by the page reader)
  - Feeds: `physics-spec: jaw.stiffness`, `physics-spec: jaw.natural_frequency`
- **The jaw stays most repeatable in the directions where it is stiffest.** r = -0.29 (P < 0.001); speech -0.32; nonspeech -0.24.
  - Quote: "The overall correlation between stiffness and variability (r = -0.29) was significant (P < 0.001)." (section not shown by the page reader)
  - Feeds: `physics-spec: jaw.stiffness`
- **Values used by the same laboratory to simulate the jaw as a mass on a spring at the teeth.** effective mass 0.05 kg on both axes; stiffness 2,440 N/m (major) and 608 N/m (minor); damping factors 0.5, 1.0 and 2.0 of critical; 1 kHz.
  - Quote: "The inertia matrix was diagonal with values of 0.05 kg for the diagonal terms." (Appendix)
  - Feeds: `physics-spec: jaw.mass`, `physics-spec: jaw.damping_model`
- **Repeating 'sass' the jaw travels about 18 mm at the teeth in about 0.37 s.** 18.0 +/- 0.77 mm; 366 +/- 8.6 ms.
  - Quote: "mean jaw movement amplitude for the sass portion of the utterance (±SE) was 18.0 ± 0.77 mm" (section not shown by the page reader)
  - Feeds: `physics-spec: jaw.syllable`

### Leach 2018: Physically-based Sticky Lips

[Paper page](../research/papers/leach-2018-physically-based-sticky-lips.md)

- **Printed settings for a sticky-lip simulation.** saliva shear modulus 7700, bulk 191000; soft tissue shear 800, bulk 7000; density 1050 kg/m3; max glue strength 0.05; damping coefficient 80; time step 0.00001 s; 3414 hexahedral elements.
  - Quote: "Saliva Shear Modulus 7700; Saliva Bulk Modulus 191000; Soft Tissue Shear Modulus 800; Soft Tissue Bulk Modulus 7000" (Table 1 and section 4)
  - Feeds: `physics-spec: lips.parting`

### Leach 2019: An Evaluation Approach for a Physically-Based Sticky Lip Model

[Paper page](../research/papers/leach-2019-evaluation-approach-physically-based.md)

- **Moist lips part in the centre first and unzip toward the corners. A model with stickiness came about three times closer to the real mouth.** distance to the real mouth: opening area 30.4 without stickiness, 11.1 with; opening width 1.3 without, 0.5 with (no units).
  - Quote: "For area, this gives a distance of 30.4 between the no stickiness mouth and the real mouth" (Section 5.2; Figures 2 and 24)
  - Feeds: `physics-spec: lips.parting`, `physics-spec: lips.sticky_model`

### Leach 2019: An Evaluation Approach for a Physically-Based Sticky Lip Model

[Paper page](../research/papers/leach-2019-evaluation-approach-physically-based-2.md)

- **A lip model with a drying saliva layer opens like real filmed lips, unzipping rather than parting at once.** distance to the real mouth: area 30.4 without stickiness, 11.1 with; width 1.3 and 0.5; tissue shear modulus 800, bulk 7000 (no units); density 1050 kg/m3; damping 80; time step 0.00001 s; glue strength 0.08 (even), 0.18 (centre).
  - Quote: "For area, this gives a distance of 30.4 between the no stickiness mouth and the real mouth" (Section 5.2; Table 1)
  - Feeds: `physics-spec: lips.parting`, `physics-spec: lips.sticky_model`

### Lee 1995: Realistic Modeling for Facial Animation

[Paper page](../research/papers/lee-1995-realistic-modeling-facial-animation.md)

- **The classic layered spring face prints its default constants.** mass 0.5; time step 0.01; damping 30; stiffness epidermis 60, dermal-fatty 30 then 70 (two phase), fascia 80, muscle 10; 28 muscles; explicit Euler.
  - Quote: "c 60 30 70 80 10" (Section 3.10 table (Epid, Derm-fat 1, Derm-fat 2, Fascia, Muscle))
  - Feeds: `physics-spec: methods.flesh_settings`

### Lee 2006: Heads Up! Biomechanical Modeling and Neuromuscular Control of the Neck

[Paper page](../research/papers/lee-2006-heads-up-biomechanical-modeling.md)

- **Joint values printed for a simulated neck holding a 3.5 kg skull.** skull 3.5 kg; joint stiffness 50 N m/rad (x, z), 25 (y); C1 to C7 0.21 kg each, 50 to 70 and 25 to 35 N m/rad; damping 10% of stiffness; 72 muscles.
  - Quote: "Skull 3.5 50 25; C1-C7 0.21 50-70 25-35; The kd are set to 10% of the corresponding ks." (Table 1 and caption)
  - Feeds: `physics-spec: methods.neck_joint`
- **The voluntary neck command updates every 40 ms, the reflex about every 1 ms.** voluntary 40 ms; reflex about 1 ms; reflex gains kp 8, kd 0.05; muscle tone up to 0.4; 10 times slower than real time.
  - Quote: "the voluntary controller updates every 40 milliseconds" (controller sections)
  - Feeds: `physics-spec: methods.neck_joint`

### Leerunyakul 2020: Asian Hair: A Review of Structures, Properties, and Distinctive Disorders

[Paper page](../research/papers/leerunyakul-2020-asian-hair-review-structures.md)

- **Scalp hair is less dense in African than in Caucasian heads; fibre cross-sections are close.** density: Asian 175 ± 54, Caucasian 226 ± 73, African 161 ± 50 hairs/cm2; area: 4804 ± 159, 3857 ± 132, 4274 ± 215 µm2; growth 411 ± 53, 367 ± 56, 280 ± 50 µm/day. (As cited by this paper.)
  - Quote: "175 ± 54 hairs/cm2 / 161 ± 50 hairs/cm2 / 226 ± 73 hairs/cm2" (Table 1)
  - Feeds: `physics-spec: hair.per_cm2`

### Liu 2024: Evaluation of Apparatus and Protocols to Measure Human Passive Neck Stiffness and Range of Motion

[Paper page](../research/papers/liu-2024-evaluation-apparatus-protocols-measure.md)

- **The relaxed neck is about twice as stiff near the end of a turn as in the middle.** middle zone 43 +/- 43 left, 39 +/- 33 right; end zone 78 +/- 22 left (from 58 deg), 80 +/- 23 right (from 57 deg) Nmm/deg; range 75 +/- 17 deg left, 74 +/- 15 deg right.
  - Quote: "Zone 3; Left: 78 ± 22 Nmm/deg, from 58 deg; Right: 80 ± 23 Nmm/deg, from 57 deg" (Table 5, Table 2, Discussion)
  - Feeds: `physics-spec: neck.turn_stiffness`

### Lofqvist 1996: Labial kinematics in stop consonant production

[Paper page](../research/papers/lofqvist-1996-labial-kinematics-stop-consonant.md)

- **Lips meet while still moving near top speed; the lower lip then keeps rising, contact pressure grows, and the upper lip is often pushed up.** no numbers in the abstract. (Abstract only.)
  - Quote: "the velocity of both lips was close to peak velocity" (abstract)
  - Feeds: `physics-spec: lips.contact`, `physics-spec: with_the_lip_model.closures_stay_shut`

### Löfqvist 2002: Control of oral closure in lingual stop consonant production

[Paper page](../research/papers/lofqvist-2002-control-oral-closure-lingual.md)

- **The authors describe the lip target as past contact, so the tissue squashes.** no compression in mm given. (As cited by this paper.)
  - Quote: "a virtual target for the lips in making the stop closure is a region of negative lip aperture" (Introduction)
  - Feeds: `physics-spec: lips.contact`

### Lowney 2018: Quantitative dynamic analysis of the nasolabial complex using 3D motion capture: A normative data set

[Paper page](../research/papers/lowney-2018-quantitative-dynamic-analysis-nasolabial.md)

- **In a maximal smile movement falls off with distance from the mouth corner: corner 16 to 17 mm, philtrum 7 to 8, nostril base 5 to 6.** max displacement mm: corner men 16.9 +/- 3.0 R, 17.5 +/- 3.4 L, women 15.8 +/- 2.8 R, 16.0 +/- 2.7 L; philtrum 7.7 +/- 1.9 men R, 7.2 +/- 1.8 women R; alar base 5.6 +/- 1.7 men R, 5.1 +/- 1.4 women R. Speed to maximum mm/s: corner 42.5 +/- 13.0 men R, 40.1 +/- 10.7 women R; philtrum 19.5 +/- 7.0; alar 14.2 +/- 6.2.
  - Quote: "Male right 8.6 1.9 ... 9.4 2.7 ... 10.7 2.8 ... 16.9 3.0 16.1 17.8; speed: Male right ... 42.5 13.0 38.9 46.0" (Tables 1, 4, 7)
  - Feeds: `physics-spec: skin.smile_spread`, `physics-spec: skin.smile_speed`
- **In a maximal smile the mouth corner travels about 16 to 17 mm, almost equally sideways, up and back, and nearby points move 5 to 8 mm.** cheilion total 16.9 (3.0) male right, 15.8 (2.8) female right; x 8.6, y 9.4, z 10.7 mm male right; philtrum 7.2 to 8.3; alar base 4.8 to 6.2; upper lip centre 6.9 to 7.7; lower lip centre 6.4 to 7.2 mm.
  - Quote: "Male right 8.6 1.9 ... 9.4 2.7 ... 10.7 2.8 ... 16.9 3.0 16.1 17.8" (Tables 1, 4, 7, 10)
  - Feeds: `physics-spec: skin.smile_spread`, `physics-spec: muscles.smile_direction`

### Lynch 2022: A mechanistic view on the aging human skin through ex vivo layer-by-layer analysis of mechanics and microstructure of facial and mammary dermis

[Paper page](../research/papers/lynch-2022-mechanistic-view-aging-human.md)

- **Cut cheek dermis softens and springs back less with age.** storage modulus median 3.3 to 2.4 kPa from middle aged to oldest group; net elasticity (Ur/Ue) 0.4 to 0.2 from 40-60 to 60-80.
  - Quote: "from a median G' value of 3.3 kPa to 2.4 kPa respectively; Ur/Ue fell from 0.4 to 0.2" (Results)
  - Feeds: `physics-spec: skin.softens_with_age`

### Macklin 2016: XPBD: Position-Based Simulation of Compliant Constrained Dynamics

[Paper page](../research/papers/macklin-2016-xpbd-position-based-simulation.md)

- **XPBD makes stiffness independent of iteration count; compliance is the inverse of stiffness.** examples: compliance α 0.001 (oscillator, mass 1), 1e-8 (chain of 20); soft beam E = 10^5, Poisson 0.3, time step 0.008, 20 iterations enough; force error 6%, 2%, 0.5% at 50, 100, 1000 iterations; overhead under 2%.
  - Quote: "is 6%, 2%, and 0.5% for 50, 100, and 1000 iterations respectively" (examples and results sections)
  - Feeds: `physics-spec: methods.small_steps`

### Macklin 2019: Small Steps in Physics Simulation

[Paper page](../research/papers/macklin-2019-small-steps-physics-simulation.md)

- **Many small time steps with one solver pass each beat one large step with many passes.** hanging chain error 322.1 m with 100 iterations, 3.2 m with 100 substeps; on another scene 4 ms and 6 ms per frame.
  - Quote: "the maximum error with 100 iterations is e = 322.1m, the equivalent error with 100 substeps is e = 3.2m." (sections 3, 6.1, 6.3)
  - Feeds: `physics-spec: methods.small_steps`

### Maclaren 2012: Measurement and Correction of Microscopic Head Motion during Magnetic Resonance Imaging of the Brain

[Paper page](../research/papers/maclaren-2012-measurement-correction-microscopic-head.md)

- **Each heartbeat moves a resting head by only about 0.14 mm, within about 150 ms.** peak-to-peak 140 micrometres, in only 150 ms.
  - Quote: "Given that the peak-to-peak displacement of 140 µm shown for cardiac-related head motion (Fig. 5B) occurs in only 150 ms" (abstract, Discussion, Fig. 5)
  - Feeds: `physics-spec: head.heartbeat`

### Malbouisson 2010: Modeling upper eyelid kinematics during spontaneous and reflex blinks

[Paper page](../research/papers/malbouisson-2010-modeling-upper-eyelid-kinematics.md)

- **A blink is a push (muscle burst) followed by a damped oscillator return; the return is underdamped or critically damped, never overdamped.** median R2 0.990; R2 0.977 +/- 0.005 critically damped, 0.984 +/- 0.002 underdamped.
  - Quote: "were well fitted by the model with a median coefficient of determination of 0.990" (Abstract, Results)
  - Feeds: `physics-spec: lids.blink_as_physics`
- **Lid falls in about 110 ms and rises in about 225 ms in spontaneous blinks (coil), with peak opening speed about 40% of peak closing speed.** spontaneous, critically damped fit: down 105.7 +/- 11.4 ms, 614.9 +/- 70.0 deg/s; up 227.3 +/- 8.3 ms, 223.3 +/- 7.5 deg/s.
  - Quote: "Vmax (deg/s) 1108.0 ± 157.0 1202.1 ± 182.4 578.5 ± 66.0 614.9 ± 70.0" (Tables 1 and 2)
  - Feeds: `physics-spec: lids.blink_times`

### Manta 2023: Effect of external eyelid weighting on eyelid and eyebrow position in normal and ptosis patients

[Paper page](../research/papers/manta-2023-effect-external-eyelid-weighting.md)

- **Extra weight lowers the lid, and the brow on that side rises to compensate.** lid height slope -0.625 (-0.828, -0.423), brow distance slope +0.827 (0.262, 1.392) per unit weight; >1 mm lid drop at 1.14 +/- 0.66 g.
  - Quote: "mean (SD) eyelid weight at which a change in MRD1 > 1 mm was noted as 1.14 (0.66) g and 0.77 (0.39) g for normal and ptosis respectively" (Tables 2 and 4)
  - Feeds: `physics-spec: lids.brow_helps_lift`, `physics-spec: lids.weight_lowers`

### Martelly 2024: Development of a Novel Soft Tissue Measurement Device for Individualized Finite Element Modeling in Custom-Fit CPAP Mask Evaluation

[Paper page](../research/papers/martelly-2024-development-novel-soft-tissue.md)

- **Pressed from outside, the cheek is about a third as stiff as the chin and a quarter as stiff as skin over the cheekbone.** E: chin 53.04 +/- 20.97 kPa; cheek near lip 16.33 +/- 8.37; below cheekbone 27.09 +/- 11.38; cheekbone 64.79 +/- 17.12; cheek 16.20 +/- 5.09 kPa.
  - Quote: "E_c = 53.04 ± 20.97 kPa for the chin ... E_cb = 64.79 ± 17.12 kPa for the cheekbone ... E_ch = 16.20 ± 5.09 kPa for the cheek" (Results)
  - Feeds: `physics-spec: skin.stiffness_by_region`
- **Soft tissue is thinnest over the cheekbone and more than three times thicker in the mid cheek.** chin 11.97 +/- 2.08 mm; cheek near lip 17.63 +/- 3.07; below cheekbone 16.17 +/- 4.22; cheekbone 7.76 +/- 2.02; cheek 26.67 +/- 5.51 mm.
  - Quote: "T_cb = 7.76 ± 2.02 mm for the cheekbone ... T_ch = 26.67 ± 5.51 mm for the cheek" (Results)
  - Feeds: `physics-spec: skin.depth_to_bone`

### Mehl 2025: Location of centers of rotation and existence of terminal hinge axes during jaw movements: a preliminary in vivo clarification

[Paper page](../research/papers/mehl-2025-location-centers-rotation-existence.md)

- **As the mouth opens, the jaw joint slides forward about 5.5 mm for each 10 degrees of opening, starting from the first opening; it is not a pure hinge.** 5.51 (+/- 1.05) mm/10 deg; range of whole movement fits 3.26 to 6.81 mm/10 deg; 10 mm of opening = 7 deg (+/- 0.5).
  - Quote: "For the full mouth opening movement, the linear factor (inclination) averages to 5.51 (+/- 1.05) mm/10 degree." (Results, Table 2)
  - Feeds: `physics-spec: jaw.slides_as_it_opens`

### Meiring 2019: Facial Soft Tissue Thickness and Facial Recognition in Black South African Adults

[Paper page](../research/papers/meiring-2019-facial-soft-tissue-thickness.md)

- **Tissue depth over the brow centre and nose root in Black South African adults.** brow centre women 4.3 mm (SD 1.1), men 4.6 (SD 1.3); nose root 4.4 (SD 1.3), 5.1 (SD 1.6).
  - Quote: "The FSTT mean was 4.4 mm (SD = 1.3) and 5.1 mm (SD = 1.6) in females and males respectively." (Results section 4.3 text)
  - Feeds: `physics-spec: skin.depth_to_bone`

### Miles 2004: Control of human mandibular posture during locomotion

[Paper page](../research/papers/miles-2004-control-human-mandibular-posture.md)

- **Even running, the jaw drops less than 1 mm against the skull per step, because a fast reflex catches it.** about 0.4 mm on level running; usually less than 1 mm; about 0.3 mm in hopping; reflex 7.3 +/- 0.4 ms (running), 7.7 +/- 0.8 ms (heel landing); mandible rises 32 +/- 7 ms after EMG.
  - Quote: "the maximal downward movement of the mandible was usually less than 1 mm during running" (Results; Discussion)
  - Feeds: `physics-spec: jaw.drop_per_step_running`

### Mueller 2012: Fast Simulation of Inextensible Hair and Fur

[Paper page](../research/papers/mueller-2012-fast-simulation-inextensible-hair.md)

- **Follow the leader solves an unstretchable strand in one pass; a velocity correction with a scale just below 1 is shown.** s_damping in [0,1], examples 1 and 0.9; time step 0.01 s; particle mass 0.01 kg; segment 0.02 m; gravity 10 m/s2; 30 particle rope.
  - Quote: "The time step size, particle masses, segment lengths and gravitational acceleration are 0.01s, 0.01kg, 0.02m and -10m/s2" (Eq. 9, Figure 4 caption, rope experiment)
  - Feeds: `physics-spec: methods.hair_live`
- **Same method against position based dynamics and springs for an unstretchable rope.** 25 PBD iterations needed; explicit springs stable only to k = 100 N/m, or 3000 N/m with 20 substeps; 47k hairs, 776k particles at 25 fps.
  - Quote: "The maximum stiffness allowed to keep the latter stable was k = 100N/m." (Rope experiments, Figure 1 caption)
  - Feeds: `physics-spec: methods.hair_live`

### Nagashima 1997: Impact velocities of the teeth after a sudden unloading at various initial bite forces, degrees of mouth opening and distances of travel

[Paper page](../research/papers/nagashima-1997-impact-velocities-teeth-after.md)

- **When a hard bite suddenly breaks, the jaw's closing speed is limited by the muscles themselves within milliseconds, long before a reflex could act.** max 0.43 m/s at 100 N; about 4 mm in 12 ms. (Abstract only.)
  - Quote: "The maximal velocity of the lower teeth was 0.43 m/s (at an initial bite force of 100 N)." (Abstract)
  - Feeds: `physics-spec: jaw.settles_after_release`

### Nazari 2010: Simulation of dynamic orofacial movements using a constitutive law varying with muscle activation

[Paper page](../research/papers/nazari-2010-simulation-dynamic-orofacial-movements.md)

- **A lip rounding model with these damping values moves slower than the measured lip.** measured 200 ms, peak 3.9 cm/s, 4.5 mm; model 270 ms, 2.4 cm/s, 4 mm; natural frequencies 0.5 to 15 Hz; Rayleigh alpha 19 per s, beta 0.055 s.
  - Quote: "maximum velocity 3.9cm/s versus 2.4cm/s), durations (200ms versus 270ms at 20% of the peak velocity)" (Results, comparison with Figure 17)
  - Feeds: `physics-spec: lips.stiffens_when_active`

### Nazari 2011: Shaping by stiffening: a modeling study for lips

[Paper page](../research/papers/nazari-2011-shaping-stiffening-modeling-study.md)

- **Lip finite element model: contracted muscle is made up to 10 times stiffer, which reduces lip opening and changes shape.** E=15 kPa, Poisson 0.499; stiffening factor 1 to 10; at full activation upper lip protrusion 7.38 falls to 5.12 and lip area 20.39 falls to 10.23 when stiffness goes from 1 to 10.
  - Quote: "c10 and c20 are multiplied by a factor ranging from 1 (no change in stiffness) to 10 (strong increase in stiffness)." (Methods; Table 3b)
  - Feeds: `physics-spec: lips.stiffens_when_active`

### Ofir 2018: A Novel Technique for Measuring Eyelid Force

[Paper page](../research/papers/ofir-2018-novel-technique-measuring-eyelid.md)

- **Force the upper lid can generate when opening.** 53.3 g right, 53.9 g left; 38.4 g and 41.1 g with the brow held; levator to frontalis 3:1. (Abstract only.)
  - Quote: "Upper eyelid force generated was 53.3 g OD and 53.9 g OS" (abstract)
  - Feeds: `physics-spec: lids.brow_helps_lift`

### Okazaki 2025: The influence of repeated frowning and smiling on corrugator muscle activity and wrinkles between eyebrows

[Paper page](../research/papers/okazaki-2025-influence-repeated-frowning-smiling.md)

- **Making a smile shape switches the frown muscle down at almost the same moment, and the effect outlasts the smile.** lowest cross correlation at 22 ms lag, second at -58 ms; median 12.5 ms, range -666 to 616 ms; corrugator drop 0.83 microvolt during and 0.94 after; lasts at least 2 s.
  - Quote: "the time lags around 0 and ranged from - 666 ms to 616 ms, while the median was 12.5 ms." (section not shown by the page reader)
  - Feeds: `physics-spec: muscles.smile_quiets_frown`

### Ostry 1989: Human jaw movement in mastication and speech

[Paper page](../research/papers/ostry-1989-human-jaw-movement-mastication.md)

- **In normal rate syllables the jaw opens only 2 to 3 mm, in 0.2 to 0.3 s, at about 3 cm/s peak; chewing is larger and about twice as fast.** speech opening, normal: 0.26, 0.30, 0.22 cm; 3.15, 2.87, 2.78 cm/s; 202, 303, 197 ms. Chewing opening, normal: 0.63, 0.73, 0.53 cm; 7.05, 6.48, 6.92 cm/s; 275, 419, 260 ms.
  - Quote: "KG: Vmax 3.96 (0.11) 3.15 (0.10); Duration 104 (1.43) 202 (4.89)" (Table 1, opening, normal (preferred) rate)
  - Feeds: `physics-spec: head_with_jaw.in_speech`, `physics-spec: jaw.syllable`

### Ostry 1994: Control of Jaw Orientation and Position in Mastication and Speech

[Paper page](../research/papers/ostry-1994-control-jaw-orientation-position.md)

- **The path linking jaw rotation and slide is a straight line in speech. Its slope changes with the sound and its offset with loudness.** linear functions typically explain >0.95 of variance.
  - Quote: "is accounted for by linear functions (typically >0.95)." (Results and Discussion)
  - Feeds: `physics-spec: jaw.slides_as_it_opens`

### Ostry 1997: Phasic and tonic stretch reflexes in muscles with few muscle spindles: human jaw-opener muscles

[Paper page](../research/papers/ostry-1997-phasic-tonic-stretch-reflexes.md)

- **When a load on the jaw openers is suddenly removed, the jaw swings 3 to 4 degrees and settles in 100 to 200 ms.** stabilized within 100-200 ms; maximum displacement 3-4 deg; reflex 13 ms (closers), 20 ms (openers).
  - Quote: "the jaw moved downward to a new orientation, which stabilized within 100-200 ms. The maximum displacement of the jaw was in the range of 3-4 deg." (Results)
  - Feeds: `physics-spec: jaw.settles_after_release`

### Ou 2007: Effect of age and gender on the viscoelastic properties of skin

[Paper page](../research/papers/ou-2007-effect-age-gender-viscoelastic.md)

- **After suction is released, the springy part of cheek skin's return is over in about 70 ms; a slower part remains.** inflection time 0.068 s, deviation 0.012; overall elasticity 0.562, elastic recovery fraction 0.398, viscous recovery fraction 0.148.
  - Quote: "The results from the 430 subjects showed an average of 0.068 second with a deviation of 0.012." (section not shown by the page reader)
  - Feeds: `physics-spec: skin.springs_back`

### Ozsoy 2015: Effect of sitting, standing, and supine body positions on facial soft tissue: detailed 3D analysis

[Paper page](../research/papers/ozsoy-2015-effect-sitting-standing-supine.md)

- **Lying down moves the jaw corner skin most (over 4 mm on one axis), the cheekbone 2 mm, the mouth corner 1 to 2 mm, and the midline almost nothing.** sit to supine, mm by axis x, y, z: jaw corner 4.16, 3.45, 1.42 and -4.28, 3.72, 1.16; cheekbone 2.39, 2.20, 1.04; mouth corner 1.68, 1.09, 1.07; nose tip 0.11, -0.48, -0.35; sit to stand all near 0.
  - Quote: "G1 ... 4.16* 6.98 ... 3.45* 4.38 ... 1.42* 2.55" (Table 1)
  - Feeds: `physics-spec: skin.lag_behind_head`, `physics-spec: skin.sag_with_tilt`, `physics-spec: skin.sit_to_lying_shift`

### Peng 1996: A dynamical model for reflex activated head movements in the horizontal plane

[Paper page](../research/papers/peng-1996-dynamical-model-reflex-activated.md)

- **With no reflexes, the head turning on the neck behaves as a bouncy spring: 2.1 Hz with a 5.2 dB peak. With neck and balance reflexes the peak nearly disappears.** mechanics only: 5.2 dB peak at 2.1 Hz; with VCR and CCR: 1.1 dB at 2.9 Hz; CCR damps about 7%, VCR 75%. (Abstract only.)
  - Quote: "a 5.2 dB resonant peak at 2.1 Hz ... reduced the amplitude of the resonant peak to 1.1 dB and increased the resonant frequency to 2.9 Hz" (abstract)
  - Feeds: `physics-spec: neck.turn_natural_frequency`, `physics-spec: neck.reflex_effect`

### Pensalfini 2018: Location-specific mechanical response and morphology of facial soft tissues

[Paper page](../research/papers/pensalfini-2018-location-specific-mechanical-response.md)

- **Under suction the forehead is the stiffest region. The jaw and the cheek near the ear are both softer, with no clear order between them.** 8 mm probe: Ue 43% larger at the jaw than the forehead; jaw 52% more elastic (R3/R0); creep measure R6 137% higher at the forehead; fat layer thickness differs 67 to 71%, skin 12 to 13%.
  - Quote: "the forehead is consistently the stiffest and most dissipative of all considered regions" (Results, Discussion, Table 3)
  - Feeds: `physics-spec: skin.stiffness_by_region`

### Perusquia-Hernandez 2020: Facial movement synergies and Action Unit detection from distal wearable Electromyography and Computer Vision

[Paper page](../research/papers/perusquiahernandez-2020-facial-movement-synergies-action.md)

- **Muscle signal leads what video software can detect by hundreds of milliseconds.** 374 ms mean, median 450 ms, SD 366 ms; 230 ms from proximal electrodes in an earlier study.
  - Quote: "The delay between raw EMG and CV-based labels was 374 ms in average (median = 450 ms, SD = 366 ms, Fig. 2)." (sections 6.1 and 7)
  - Feeds: `physics-spec: muscles.pull_to_skin_delay`
- **Cheek raiser and lip corners start almost together in a smile. By eye, the cheek raiser came first more often; video software found the reverse.** together about 90% of the time (human coded); cheek raiser first above 80% in spontaneous and above 60% in posed smiles where both occurred.
  - Quote: "The human-coded co-occurring blocks of AU6 and AU12 showed that the Duchenne marker appeared simultaneously to the lip movements about 90% of the time" (sections 6.3.1 and 7)
  - Feeds: `physics-spec: muscles.smile_and_eye_ring_together`

### Porter 2009: The behavior of hair from different countries

[Paper page](../research/papers/porter-2009-behavior-hair-different-countries.md)

- **Across curled hair types IV to VIII the fibre size, flattening and stiffness span fairly narrow ranges.** cross-section 3296 to 5176 µm2; ellipticity 1.58 to 1.73; Young's modulus 2670 to 3147 MPa; break stress 173 to 206 MPa.
  - Quote: "The values range from 2670 to 3147 MPa and 173 to 206 MPa, respectively" (p. 102)
  - Feeds: `physics-spec: hair.stiffness`

### Portero 2015: Influence of Cervical Muscle Fatigue on Musculo-Tendinous Stiffness of the Head-Neck Segment during Cervical Flexion

[Paper page](../research/papers/portero-2015-influence-cervical-muscle-fatigue.md)

- **With the neck muscles working hard the head is very stiff, and stiffness rises with effort.** S from 46 to 199 Nm.rad-1, average 111.15 +/- 40.68.
  - Quote: "Values for S ranged from 46 Nm.rad-1 to 199 Nm.rad-1 (average = 111.15 +/- 40.68 Nm.rad-1) before the fatigue procedure." (Abstract and Results)
  - Feeds: `physics-spec: neck.effort_stiffens`

### Prodoehl 2022: Effect of Starting Posture on Three-Dimensional Jaw and Head Movement

[Paper page](../research/papers/prodoehl-2022-effect-starting-posture-three.md)

- **Opening the mouth a comfortable amount tips the head back about 3 degrees; opening fully, about 8.** comfortable 3.2 deg (SD 0.59), range 2.7 to 3.6; maximal 7.9 deg (SD 1.2), range 1.1 to 22.2; r = 0.74.
  - Quote: "The average amount of head extension during maximal opening was 7.9 deg (SD 1.2 deg)" (Results and abstract)
  - Feeds: `physics-spec: head_with_jaw.tip_back`

### Rams 2024: Investigating the Contraction Pattern of the Zygomaticus Major Muscle and its Clinical Relevance: A Functional MRI Study

[Paper page](../research/papers/rams-2024-investigating-contraction-pattern-zygomaticus.md)

- **The zygomatic major shortens by about 14% (about 6 mm) in a smile and lengthens 4% in surprise.** 44.77 mm (5.1) at rest; joy 85.6% (11.3), 38.5 mm; surprise 104.3% (10.7), 46.6 mm; thickness 108.4% (19.2) in joy.
  - Quote: "Upon smiling, the length of the ZMa reduced to 85.6% (11.3) from its original length (in repose 100%)" (Results; Table 1)
  - Feeds: `physics-spec: muscles.smile_shortening`

### Rohmer 2021: Velocity Skinning for Real-time Stylized Skeletal Animation

[Paper page](../research/papers/rohmer-2021-velocity-skinning-real-time.md)

- **Velocity skinning fakes drag and squash directly from bone speed, with no simulation state.** drag bend = -k_floppy x speed, with a limit the user sets (45 deg in one example); squash 1+s along straight motion, 1/sqrt(1+s) across; 750k vertices 34.8 ms against 18.7 ms plain skinning.
  - Quote: "A maximal bending angle (in this case 45 deg) is set to bound the deformation." (Sections 4.1, 4.2, 5, Figure 9 caption, Table 1)
  - Feeds: `physics-spec: methods.wobble_on_a_rig_live`

### Root 2003: Organization of the central control of muscles of facial expression in man

[Paper page](../research/papers/root-2003-organization-central-control-muscles.md)

- **In a smile the eye ring and the zygomatic muscle share one drive, synchronised within a few ms in every person.** 8 of 8 people; synchrony index 3.55 +/- 0.75; peak duration 14.25 +/- 1.22 ms; half-width 4.50 +/- 0.53 ms.
  - Quote: "Smile / Orbicularis oculi and zygomaticus major / 8/8 / 3.55 ± 0.75 / 14.25 ± 1.22 / 4.50 ± 0.53" (Table 1)
  - Feeds: `physics-spec: muscles.smile_and_eye_ring_together`
- **Sad face pairs brow-knit with mouth-corner-down muscles, weakly; brow raise shares no drive with the smile or the eye ring.** corrugator with depressor anguli oris 5/8, index 0.54 +/- 0.21; frontalis with zygomaticus 0/8; frontalis with orbicularis oculi 0/8; frontalis with mentalis 1/8; frontalis with depressor anguli oris 3/8.
  - Quote: "Sad expression / Corrugator and depressor anguli oris / 5/8 / 0.54 ± 0.21 / 19.20 ± 1.46 / 8.00 ± 1.05" (Table 1)
  - Feeds: `physics-spec: muscles.brow_raise_is_separate`, `physics-spec: muscles.frown_with_mouth_down`

### Rupani 2025: Local postural changes elicit extensive and diverse skin stretch around joints, on the trunk and the face

[Paper page](../research/papers/rupani-2025-local-postural-changes-elicit.md)

- **In one person's puffed cheek, skin stretch was highest by the mouth and fell toward the ear.** upwards of 25% close to the mouth in a roughly 8 x 8 cm cheek patch.
  - Quote: "Darker shading indicates larger stretch which reaches upwards of 25% close to the mouth." (Fig. 1 caption, section 2.2, section 2.3, Fig. 5 caption)
  - Feeds: `physics-spec: skin.stretch_when_pursing`

### Sagl 2019: A Dynamic Jaw Model With a Finite-Element Temporomandibular Joint

[Paper page](../research/papers/sagl-2019-dynamic-jaw-model-finite.md)

- **A newer open jaw model assumes a lighter jaw and places the resting teeth 5 mm apart.** 200 g; rest gap 5 mm; maximum opening 30 mm; 1 s = 1000 timesteps.
  - Quote: "an assumed mandibular mass of 200 g (Langenbach and Hannam, 1999)" (Methods, Results)
  - Feeds: `physics-spec: jaw.mass`, `physics-spec: jaw.natural_frequency`

### Saglam 2011: Optimal control of natural eye-head movements minimizes the impact of noise

[Paper page](../research/papers/saglam-2011-optimal-control-natural-eye.md)

- **For real voluntary head turns, a neck three times more damped than the older model fits the speed curve better.** I = 0.0148 kg m2; b = 0.3 N m s/rad (not 0.1); K = 2.077 N m/rad.
  - Quote: "I = 0.0148 kg m2, b = 0.3 N m s/rad, K = 2.077 N m/rad (Peng et al., 1996)" (Methods, plant parameters)
  - Feeds: `physics-spec: neck.turn_damping_ratio`, `physics-spec: neck.turn_settle_time`
- **In natural large gaze shifts the head part is about 28 degrees, takes about 460 ms and peaks near 200 deg/s; a heavier head is slower and longer.** natural: 27.71 +/- 1.50 deg, 460.47 +/- 20.12 ms, 203.38 +/- 14.30 deg/s; 3.3 times inertia: 21.47 deg, 586.40 +/- 22.38 ms, 142.83 +/- 10.44 deg/s.
  - Quote: "th (ms) / 460.47 +/- 20.12 / 586.40 +/- 22.38" (Results table, natural against weighted head)
  - Feeds: `physics-spec: turn.daily_life`, `physics-spec: skin.lag_behind_head`

### Saglam 2014: Vestibular and cerebellar contribution to gaze optimality

[Paper page](../research/papers/saglam-2014-vestibular-cerebellar-contribution-gaze.md)

- **In natural gaze shifts a healthy person's head speed runs smoothly to rest with no wobble; making the head heavier makes it ring, and people without a balance sense ring more.** healthy oscillation measure 2.01 +/- 0.35 natural, 8.91 +/- 1.26 heavier head early, 5.06 +/- 0.71 late; vestibular loss 6.52 +/- 1.31 natural, 22.07 +/- 4.73 heavier.
  - Quote: "Healthy 2.01 0.35 8.91 1.26 5.06 0.71; Vestibular loss 6.52 1.31 22.07 4.73 19.98 2.80" (Table 2; Data analysis)
  - Feeds: `physics-spec: turn.rebound`

### Sasaki 2024: PBDyG: Position Based Dynamic Gaussians for Motion-Aware Clothed Human Avatars

[Paper page](../research/papers/sasaki-2024-pbdyg-position-based-dynamic.md)

- **A 3D Gaussian avatar with position based dynamics splits every frame into 10 small steps, so clothes do not sag.** 10 substeps per frame.
  - Quote: "To achieve more accurate simulation, we divide each frame into 10 substeps and perform PBD at each substep." (Section 3.3 Substep Strategy, Section 4 Ablation)
  - Feeds: `physics-spec: methods.small_steps`

### Schelke 2021: The mobility of the superficial and deep midfacial fat compartments: An ultrasound-based investigation

[Paper page](../research/papers/schelke-2021-mobility-superficial-deep-midfacial.md)

- **In a smile the upper cheek fat rides up 3.7 mm while the deep fat on the bone stays still.** superficial 3.7 mm (p<0.001); deep 0.1 mm (p>0.05). (Abstract only.)
  - Quote: "The superficial midfacial fat compartment moved, on average, 3.7 mm (p < 0.001) cranially" (Abstract only)
  - Feeds: `physics-spec: skin.slides_over_bone_in_smile`

### Schulze zur Wiesche 2015: Natural swing frequency of human hair - a novel method to quantify natural hair collective movements

[Paper page](../research/papers/schulzezurwiesche-2015-natural-swing-frequency-human.md)

- **An 18 cm tress of European hair swings most strongly at about one and a half cycles a second.** resonance frequency 1.46 Hz at 18 cm length.
  - Quote: "18 cm virgin hair strand shows a resonance frequency of 1.46 Hz" (Conference slides)
  - Feeds: `physics-spec: hair.swing_frequency`, `physics-spec: hair.swing_frequency_by_length`
- **Bleaching the hair made it swing less far, damp faster and swing at a slightly higher natural frequency.** natural frequency up p<0.001; decay coefficient up p<0.05; damping up p<0.01; no readable damping value.
  - Quote: "Bleaching reduces swinging amplitudes and increases damping" (Conference slides)
  - Feeds: `physics-spec: hair.damping_settings`

### Schutte 2023: The Average Facial Expressions: A Range of Motion Analysis for Different Sex and Age Groups

[Paper page](../research/papers/schutte-2023-average-facial-expressions-range.md)

- **In a largest closed smile the mouth corner moves about 9 mm, the lip peak about 4 mm and the nostril wing about 3 mm; pouting moves the corner about 17 mm.** adults >16, closed smile: corner F 9.27 (8.54-9.99), M 9.42 (8.70-10.14) mm; lip peak 3.91, 3.93; nostril wing 2.91, 3.14 mm. Pout: corner F 16.63 (15.77-17.48), M 17.78 (16.65-18.92); lip peak 9.64, 11.40; nostril wing 2.20, 3.01 mm.
  - Quote: "Cheilion, MM, Mean (95% CI): 9.27 (8.54-9.99); 9.42 (8.70-10.14)" (Table 2 (smile), Table 5 (pout))
  - Feeds: `physics-spec: skin.smile_spread`, `physics-spec: muscles.closed_smile_and_pout`

### Scott 1978: Stiffness of human hair fibers

[Paper page](../research/papers/scott-1978-stiffness-human-hair-fibers.md)

- **Bending and stretching moduli of dry hair are nearly equal, just under 4 GPa.** bending 3.79 (SD 13.9%), stretching 3.89 (SD 6.7%), ratio 0.97 (page prints no unit in text; order is 10^10 dyn/cm2 = GPa).
  - Quote: "Aver. 63.4 3.79 3.89 0.97" (Table II, page 479)
  - Feeds: `physics-spec: hair.stiffness`

### Searl 2025: Changes in Bilabial Contact Pressure as a Function of Vocal Loudness in Individuals with Parkinson's Disease

[Paper page](../research/papers/searl-2025-changes-bilabial-contact-pressure.md)

- **In people with Parkinson disease, lips press harder for p and b than for m.** /p/ 2.387 (SD 0.663) kPa; /b/ 2.086 (SD 0.730); /m/ 1.558 (SD 0.615); p against b not significant.
  - Quote: "/p/ / 2.387 / 0.663 / 2.013-4.400" (Table 3)
  - Feeds: `physics-spec: lips.contact_pressure`, `physics-spec: lips.press_by_sound`, `physics-spec: with_the_lip_model.closures_stay_shut`
- **In people with Parkinson disease, louder speech presses the lips harder.** 1.714 kPa habitual to 2.307 kPa loud (+0.593 kPa); /p/ +47.7%, /b/ +35.7%, /m/ +27.4%.
  - Quote: "Loud having greater BCP than Habitual (mean difference of 0.593 kPa)" (Abstract, Results, Table 3, Table 4)
  - Feeds: `physics-spec: lips.press_when_loud`
- **Healthy adults are cited at a similar habitual level.** approximately 1.5 to 2.4 kPa. (As cited by this paper.)
  - Quote: "was similar to values reported for adults without a neurological or speech condition [28], i.e., approximately 1.5 to 2.4 kPa" (section not shown by the page reader)
  - Feeds: `physics-spec: lips.contact_pressure`

### Shaw 2010: Eyelid Pressure and Contact with the Ocular Surface

[Paper page](../research/papers/shaw-2010-eyelid-pressure-contact-ocular.md)

- **The still upper lid presses on the eye with about 8 mmHg over a strip about 0.6 mm wide.** 8.0 +/- 3.4 mmHg (range 4.4-14.4); contact width 0.60 +/- 0.16 mm.
  - Quote: "The mean width of the contact imprints was 0.60 0.16 mm (range, 0.33-0.84 mm)." (Results)
  - Feeds: `physics-spec: lids.press_on_eye`
- **Squeezing the eyes shut multiplies lid pressure by 18 compared with a light blink.** factor of 18; normal closure 1.7 mmHg (0.50 to 6.7) in one earlier study. (As cited by this paper.)
  - Quote: "eyelid pressure increased by a factor of 18 between light blinks and hard squeezes of the eyelids" (Discussion (citing Miller 1967 and Shikura et al. 1993))
  - Feeds: `physics-spec: lids.press_on_eye`

### Shiller 2005: Voluntary control of human jaw stiffness

[Paper page](../research/papers/shiller-2005-voluntary-control-human-jaw.md)

- **At a held posture the jaw is stiffest front to back and softer up and down and sideways.** horizontal 1.23 to 1.74 (mean 1.45) N/mm; vertical 0.71 to 1.07 (0.91) N/mm; lateral 0.61 to 0.99 (0.76) N/mm.
  - Quote: "ranged from 1.23 to 1.74 N/mm along the horizontal axis (mean = 1.45 N/mm)" (Results, null condition)
  - Feeds: `physics-spec: jaw.stiffness`, `physics-spec: jaw.natural_frequency`

### Simoneau 2008: Role of loading on head stability and effective neck stiffness and viscosity

[Paper page](../research/papers/simoneau-2008-role-loading-head-stability.md)

- **Loading the neck muscles makes the head harder to disturb: peak speed after a knock fell by about a fifth.** peak head angular velocity decreased by 18.2% (backward) and 19.9% (forward) across preloads 2.22 to 8.89 N. (Abstract only.)
  - Quote: "peak head angular velocity decreased by 18.2% for the backward and by 19.9% for forward perturbations" (Abstract)
  - Feeds: `physics-spec: neck.effort_stiffens`

### Sklyarova 2026: Head Avatars with Dynamic Explicit Hair

[Paper page](../research/papers/sklyarova-2026-head-avatars-dynamic-explicit.md)

- **Hair learned from real recordings was preferred over tuned hair physics, and both over near rigid hair.** hair motion natural: learned 57.64%, Maya physics 32.64%, near static GHA 9.72%; overall 65.28 / 23.61 / 11.11%.
  - Quote: "GHA 9.72% 9.72% 11.11%; Maya 22.22% 32.64% 23.61%; Ours 68.06% 57.64% 65.28%" (Table 3)
  - Feeds: `physics-spec: hair.viewers_noticed_movement`
- **Settings of the tuned hair physics that viewers compared with learned hair.** 200 strands x 16 points; bendResistance 60, damp 0.8, drag 0.65, mass 2, startCurveAttract 0.6, extraBendLinks 3.
  - Quote: "damp = 0.8, stretchDamp = 1 ... bendResistance = 60, twistResistance = 1.718" (Appendix C.1)
  - Feeds: `physics-spec: hair.damping_settings`

### Takemoto 2024: Fabrication of Apparatus Specialized for Measuring the Elasticity of Perioral Tissues

[Paper page](../research/papers/takemoto-2024-fabrication-apparatus-specialized-measuring.md)

- **In one man, the relaxed upper lip pressed far stiffer than the cheeks beside it.** upper lip 45 kPa; left cheek 4.0 kPa; right cheek 9.9 kPa.
  - Quote: "Young's moduli for upper lip, left cheek, and right cheek were evaluated to be 45, 4.0, and 9.9 kPa, respectively." (abstract; Results)
  - Feeds: `physics-spec: skin.stiffness_by_region`

### Tangorra 2003: Dynamics of the Human Head-Neck System in the Horizontal Plane: Joint Properties with Respect to a Static Torque

[Paper page](../research/papers/tangorra-2003-dynamics-human-head-neck.md)

- **The head turning on the neck acts as a simple bouncy spring from 0.5 to 10 Hz; when the neck pushes harder it gets stiffer and more damped together, so the bounciness stays about the same.** second-order, underdamped, passive between 0.5 and 10.0 Hz; damping ratio roughly constant with torque. (Abstract only.)
  - Quote: "the head-neck system behaved like a second-order, underdamped, passive system between 0.5 and 10.0 Hz." (abstract)
  - Feeds: `physics-spec: neck.turn_damping_ratio`

### Trigo 2003: A kinetic study of blinking responses in cats

[Paper page](../research/papers/trigo-2003-kinetic-study-blinking-responses.md)

- **Cat lid motion fits a second-order system with one fast and one slower time constant.** 4.6 +/- 1.5 ms and 23.6 +/- 1.3 ms; peak down speed reached in 10.6 +/- 0.45 ms.
  - Quote: "τa = 0.0046 ± 0.0015 s and τb = 0.0236 ± 0.0013 s" (Results)
  - Feeds: `physics-spec: lids.blink_as_physics`

### Trotman 2018: Facial Soft-tissue Mobility: Baseline Dynamics of Patients with Unilateral Facial Paralysis

[Paper page](../research/papers/trotman-2018-facial-soft-tissue-mobility.md)

- **A natural smile is as large as a posed largest smile but clearly slower.** whole face: largest smile 7.13 (1.12) mm at 37.95 (11.18) mm/s; natural smile 7.77 (1.10) mm at 23.78 (7.99) mm/s; right side: 7.44 at 38.60 and 8.05 at 23.51.
  - Quote: "nsm 5.40 1.66 8.05 1.28 / nsm 16.57 7.76 23.51 7.96" (Tables 3 and 5 (right side); Tables 2 and 4 (entire face))
  - Feeds: `physics-spec: skin.smile_speed`

### Tuijt 2017: Keys to an open lock: Subject specific biomechanical modelling of luxations of the human temporomandibular joint

[Paper page](../research/papers/tuijt-2017-keys-open-lock-subject.md)

- **Dynamic jaw models add an overall damping to the moving jaw, on top of the muscles.** 0.1 Ns/mm for translation; 1 Ns/degree for rotation (as printed).
  - Quote: "The system was damped with 0.1 Ns/mm for translations and 1 Ns/degree for rotations" (Chapter II (Tuijt et al. 2010))
  - Feeds: `physics-spec: jaw.damping_model`

### Uldall 1985: EMG investigation of labial articulations

[Paper page](../research/papers/uldall-1985-emg-investigation-labial-articulations.md)

- **In one speaker, lip closing muscles start 150 to 200 ms before the lips shut for p, b, m, peak at closure, then fall to zero in 80 to 90 ms.** start about 16-20 cs before (15 cs in another section); peak at implosion; zero 8-9 cs after the peak (1 cs = 10 ms).
  - Quote: "The fall is abrupt and the zero line is generally reached about 8-9 cs after the peak." (Bilabial closure sections)
  - Feeds: `physics-spec: lips.close_muscle_starts`

### Vatikiotis-Bateson 1995: An analysis of the dimensionality of jaw motion in speech

[Paper page](../research/papers/vatikiotisbateson-1995-analysis-dimensionality-jaw-motion.md)

- **In loud speech the jaw rotated about 15 degrees with about 10 mm of forward slide in one speaker; two Japanese speakers used far less.** 15 deg with about 10 mm forward and 3-4 mm down; Japanese 6 deg and less than 3 mm; sideways turn 3 deg or less, roll 2 deg or less.
  - Quote: "6 vs. 15 degrees of rotation and less than 3 vs. 10 mm of translation" (sections 3.3, 3.4.1, 3.5)
  - Feeds: `physics-spec: jaw.slides_as_it_opens`

### Verzé 2017: Facial Mobility after Maxilla-Mandibular Advancement in Patients with Severe Obstructive Sleep Apnea Syndrome: A Three-Dimensional Study

[Paper page](../research/papers/verze-2017-facial-mobility-after-maxilla.md)

- **Knitting the brows moves the eyebrow about 4 mm (people with sleep apnoea).** knitting brows 3.98 +/- 1.21 mm right; smile corner 11.89 +/- 3.93; lip purse corner 12.88 +/- 1.97.
  - Quote: "Knitting brows / sci / Right / 3.98 ± 1.21 / 5.57 ± 1.68" (Table 3)
  - Feeds: `physics-spec: muscles.brow_knit`

### Wagner 2024: SparseSoftDECA: Efficient High-Resolution Physics-Based Facial Animation from Sparse Landmarks

[Paper page](../research/papers/wagner-2024-sparsesoftdeca-efficient-high-resolution.md)

- **A learned stand-in for a physics face runs at under 10 ms a frame, moving parts included.** 7.45 ms static, 9.87 ms dynamic frames; dynamic effect weights sampled 0 to 2.
  - Quote: "with an average runtime of 7.45 ms for static frames and 9.87 ms for dynamic frames" (section 4.2.2; Appendix A)
  - Feeds: `physics-spec: methods.wobble_on_a_rig_live`

### Wagner 2025: NePHIM: A Neural Physics-Based Head-Hand Interaction Model

[Paper page](../research/papers/wagner-2025-nephim-neural-physics-based.md)

- **Faces whose skin deforms by physics when a hand touches them were picked as most natural for every clip.** most votes for all videos; percentages only in a chart; projective dynamics step 50 ms, 10 iterations, damping factor 0.01; 876 ms per frame simulated, 5.1 ms neural on GPU.
  - Quote: "Our approach achieved the most votes for all videos by a considerable margin." (Section 4.4, Figure 8, Tables 3 and 6)
  - Feeds: `physics-spec: methods.viewers_on_too_much`

### Wang 2023: Surface electromyographic (sEMG) activity of the suprahyoid and sternocleidomastoid muscles in pitch and loudness control

[Paper page](../research/papers/wang-2023-surface-electromyographic-semg-activity.md)

- **The big front neck muscle shows only low activity while voicing and does not change with pitch or loudness.** left SCM on /a/ 7.93 (7.38) %MVC, +10 dB 11.66 (13.84); right 9.55 (7.47), +10 dB 9.09 (6.93); no significant change.
  - Quote: "Left SCM / a / 7.93 (7.38) / 8.75 (11.78) / 11.66 (13.84) / 6.99 (11.33)" (Tables 2 and 4)
  - Feeds: `physics-spec: neck.speech_leaves_front_muscle_quiet`

### Wang 2025: DGH: Dynamic Gaussian Hair

[Paper page](../research/papers/wang-2025-dgh-dynamic-gaussian-hair.md)

- **Dense simulated hair is still far from real time; reducing strands is what makes it real time.** about 150K strands: 2.0 FPS learned model; XPBD simulation about 0.33 FPS; real time with 10K strands.
  - Quote: "the dynamic hair model achieves 2.0 FPS for approximately 150K hair strands" (Appendix B.3 and Fig. 16 caption)
  - Feeds: `physics-spec: methods.hair_live`

### Waters 1987: A Muscle Model for Animating Three-Dimensional Facial Expression

[Paper page](../research/papers/waters-1987-muscle-model-animating-three.md)

- **Classic animation muscle: cone of influence with cosine fall-off.** zone half angle 35.0, fall start 7.0, fall end 14.0, muscle spring constant 0.75, elasticity 1.0; angle 15 to 160 deg possible; node movement rarely over 25 mm.
  - Quote: "Zone of influence 35.0, fallstart 7.0, fallfin 14.0, muscle spring constant 0.75, elastisity 1.0." (Figure 6 caption, Sections 6 and 7)
  - Feeds: `physics-spec: muscles.reach_model`

### Weickenmeier 2015: Suction based mechanical characterization of superficial facial soft tissues

[Paper page](../research/papers/weickenmeier-2015-suction-based-mechanical-characterization.md)

- **A model fitted to suction tests on one man made facial skin about 46 times stiffer at small strain than the layer below it.** initial shear modulus 2.32 kPa skin, 0.05 kPa SMAS; thickness 1.7 mm skin, 3.0 mm SMAS, 5 mm muscle; literature skin 0.5 to 19 kPa, SMAS 0.04 to 8.7 kPa.
  - Quote: "yielding an initial shear modulus of 2.32 kPa for skin and 0.05 kPa for SMAS, respectively." (abstract; sections on models)
  - Feeds: `physics-spec: skin.layers`

### Wiesinger 2019: Multimodal Sensory Stimulation of the Masseter Muscle Reduced Precision but Not Accuracy of Jaw-Opening Movements

[Paper page](../research/papers/wiesinger-2019-multimodal-sensory-stimulation-masseter.md)

- **In repeated wide opening the head moved about 4 mm for 45 mm of jaw movement, and about 8 mm on the first opening.** jaw 46.6 (IQR 12.2) mm first cycle, 45.4 (12.3) after; head 8.1 (8.2) mm first, 3.7 (3.4) after.
  - Quote: "Jaw Ctr 46.6 (12.2) 45.4 (12.3); Head Ctr 8.1 (8.2) 3.7 (3.4)" (Table 1, control rows)
  - Feeds: `physics-spec: head_with_jaw.share`, `physics-spec: head_with_jaw.in_speech`

### Wochner 2022: 'Falling heads': investigating reflexive responses to head-neck perturbations

[Paper page](../research/papers/wochner-2022-falling-heads-investigating-reflexive.md)

- **After an unexpected head drop, neck muscles begin to react after about 30 to 50 ms.** SCM 33.4 +/- 17.6 ms (supine), 31.5 +/- 12.1 ms (prone); trapezius 49.0 +/- 19.7 ms, 43.8 +/- 13.5 ms.
  - Quote: "SCM 33.4±17.6 ms (supine), 31.5±12.1 ms (prone); Trapezius 49.0±19.7 ms (supine), 43.8±13.5 ms (prone)" (Table 2)
  - Feeds: `physics-spec: neck.reflex_delay`

### Wortmann 2018: Morphological Changes of Human Hair Related to "Graying"

[Paper page](../research/papers/wortmann-2018-morphological-changes-human-hair.md)

- **Pigmented and unpigmented hair have nearly the same stretching stiffness.** 2.51 ± 0.31 GPa pigmented; 2.44 ± 0.28 GPa nonpigmented (p = 0.088).
  - Quote: "The modulus for nonpigmented hair (2.44 ± 0.28 GPa) is not significantly (p = 0.088) different" (page 340-341 (short conference abstract))
  - Feeds: `physics-spec: hair.stiffness`

### Wouters 1995: Conjugacy of eyelid movements in vertical eye saccades

[Paper page](../research/papers/wouters-1995-conjugacy-eyelid-movements-vertical.md)

- **After a look down the lid often overshoots briefly, more often on big shifts; no size in degrees is given.** qualitative; mostly in downward shifts; seen at all four target sizes.
  - Quote: "The transient overshoots were observed mostly in downward saccades" (Chapter 2, Results)
  - Feeds: `physics-spec: lids.overshoot_after_look_down`

### Wu 2015: In vivo evaluation of wearable head impact sensors

[Paper page](../research/papers/wu-2015-vivo-evaluation-wearable-head.md)

- **A small sensor stuck to the skin behind one man's ear rang on the skull at about 24 Hz after a header.** AP translation: f 23.8 (2.3) Hz, damping ratio 0.27 (0.09), K 189.4 (46) N/m, C 0.67 (0.16) N.s/m, moving mass 8.5 (1.6) g; sagittal rotation: f 41.6 (5) Hz, damping ratio 0.20 (0.08).
  - Quote: "Skin Patch / 189.4 (46) / 0.67 (0.16) / 8.5 (1.6) / 23.8 (2.3) / 0.27 (0.09)" (Table 4)
  - Feeds: `physics-spec: skin.wobble_frequency`, `physics-spec: skin.wobble_damping_ratio`, `physics-spec: skin.wobble_settle_time`

### Xu 2017: Vibrations transmitted from human hands to upper arm, shoulder, back, neck, and head

[Paper page](../research/papers/xu-2017-vibrations-transmitted-human-hands.md)

- **Vibration fed in through the hands makes the shoulder resonate at about 7 to 9 Hz and the back and neck at 6 to 7 Hz, weakly.** shoulder peak about 0.5 at 7-9 Hz; back and neck about 0.3 at 6-7 Hz; upper arm 1.5 and above at 7-12 Hz.
  - Quote: "The shoulder (P4) transmissibility peak is approximately 0.5 at around 7-9 Hz." (section 3.1)
  - Feeds: `physics-spec: turn.shoulder_resonance`

## Background

### Byun 2018: Forces Required to Pull the Superficial Fascia in Facelifts

[Paper page](../research/papers/byun-2018-forces-required-pull-superficial.md)

- **Pulling the upper fat layer moves cheek skin 2 mm with under half the force of pulling the membrane layer below it.** for 2 mm of skin: cheek 3.94 +/- 1.91 N (fat layer), 8.97 +/- 3.43 N (membrane layer); overall 4.73 +/- 2.15 against 10.27 +/- 3.64 N.
  - Quote: "Cheek / Subtotal / 3.94 ± 1.91 / 8.97 ± 3.43 / <.001" (Table 1 and Results text)

### Cooker 1980: Evidence that the human jaw stretch reflex increases the resistance of the mandible to small displacements

[Paper page](../research/papers/cooker-1980-evidence-that-human-jaw.md)

- **When biting gently, the jaw muscles can follow changes only up to about 3 Hz, and reflexes make the jaw stiffer.** about 15 N/mm (+/-200 micrometres), 10 N/mm (+/-1500 micrometres), at 10 N bite; reflex 8 msec; corner frequency about 3 Hz. (Abstract only.)
  - Quote: "having a typical magnitude of about 15 N/mm (+/- 200 micrometers stretch) or 10 N/mm (+/- 1500 micrometers stretch)" (abstract, points 2, 3, 5)

### Hausamann 2019: Ecological Momentary Assessment of Head Motion: Toward Normative Data of Head Stabilization

[Paper page](../research/papers/hausamann-2019-ecological-momentary-assessment-head.md)

- **During everyday walking and running the head bounces mainly near 2 Hz.** 1.86 Hz, SD 0.23 Hz; vertical RMS peak at 0.3 g for head and trunk.
  - Quote: "approximately normally distributed around 1.86 Hz with a standard deviation of 0.23 Hz" (Results, section 3)

### Houlton 2020: Lip height estimation in a southern African sample

[Paper page](../research/papers/houlton-2020-lip-height-estimation-southern.md)

- **Black southern African adults have lips about 1.8 times taller than white southern Africans.** total lip height 24.86 (4.07) mm Black, 13.67 (3.32) mm White; Black women under 40: upper 13.34 (1.96), lower 12.90 (1.59) mm.
  - Quote: "Total 100 35 (12) 24.86 (4.07)" (Table 3)

### Kozlov 2017: Enriching Facial Blendshape Rigs with Physical Simulation

[Paper page](../research/papers/kozlov-2017-enriching-facial-blendshape-rigs.md)

- **A blendshape face with added flesh physics used these printed settings and added motion only when the head moves or outside force acts.** time step 1/300 s; about 10 iterations; density 1100 kg/m3; Lame lambda 2500 Pa; mu 3000 Pa up to 20000 Pa; up to 9k nodes.
  - Quote: "We use a time step size of 1/300 seconds and each iteration of Alg. 1, including collision detection, takes up to 4 seconds" (section not shown by the page reader)

### Minelli 2023: Lifting the Anterior Midcheek and Nasolabial Fold: Introduction to the Melo Fat Pad Anatomy and Its Role in Longevity and Recurrence

[Paper page](../research/papers/minelli-2023-lifting-anterior-midcheek-nasolabial.md)

- **Skin passes a cheek pull to the nose fold one to one; without skin the fat needs three times the pull.** skin attached 10 mm pull gives about 10 mm at the fold; skin removed about 30 mm for the same 10 mm.
  - Quote: "the suture needs to be lifted by approximately 30 mm to gain the same 10-mm lift at the nasolabial fold" (Figure 5 caption)

### Schmitt 2011: Human leg impact: energy dissipation of wobbling masses

[Paper page](../research/papers/schmitt-2011-human-leg-impact-energy.md)

- **NOT FACE: thigh and shank flesh swings 3 mm to 4 cm on the bone at 3 to 55 Hz.** 3 mm to 4 cm; 3 Hz to 55 Hz. (Abstract only.)
  - Quote: "maximum wobbling mass excursions relative to the bone ranging from 3 mm to 4 cm for the centres of mass" (Abstract)

### Schutte 2023: The Average Facial Expressions: A Range of Motion Analysis for Different Sex and Age Groups

[Paper page](../research/papers/schutte-2023-average-facial-expressions-range.md)

- **A largest closed-mouth smile moves the mouth corner about 9 mm; a pout moves it about 17 mm.** adults over 16: smile 9.27 (female), 9.42 (male) mm; pout 16.63 (female), 17.78 (male) mm.
  - Quote: "Cheilion, MM, Mean (95% CI): 16.63 (15.77-17.48); 17.78 (16.65-18.92)" (Table 2 (smile), Table 5 (pout))

### Scicurious 2010: IgNobel Prize Winner in Physics: the Amazing Ponytail (title from the address; date not shown)

[Paper page](../research/papers/scicurious-2010-ignobel-prize-winner-physics.md)

- **Up and down running motion makes a ponytail unstable so it swings side to side, mainly when its own frequency is about half the stride frequency.** ponytail frequency = half the jogging frequency. (As cited by this paper.)
  - Quote: "This is particularly true when the ponytail frequency is HALF of the jogging frequency, which it generally is." (Body text)

### Shahidi 2013: Differential effects of mental concentration and acute psychosocial stress on cervical muscle activity and posture

[Paper page](../research/papers/shahidi-2013-differential-effects-mental-concentration.md)

- **The upper shoulder muscle rises further with social stress than with concentration alone. Concentrating pushes the head forward.** stress above concentration p = 0.007 and 0.020; all neck muscles had already risen 1.2 to 4 times with concentration (not tested); forward head p < 0.001. (Abstract only.)
  - Quote: "mental concentration caused a 1.2- to 4-fold increase in EMG activity for all cervical muscles" (Abstract; Results and Discussion in the full text at PMC4968934)

### Trotman 2018: Facial Soft-tissue Mobility: Baseline Dynamics of Patients with Unilateral Facial Paralysis

[Paper page](../research/papers/trotman-2018-facial-soft-tissue-mobility.md)

- **Average movement and speed over all face markers for each maximal action.** displacement mm / speed mm/s: brow raise 3.07 (0.70) / 13.59 (3.51); gentle eye closure 0.76 (0.27) / 2.744 (1.22); tight closure 6.49 (2.20) / 28.90 (10.25); maximum smile 7.13 (1.12) / 37.95 (11.18); lip purse 5.36 (1.13) / 30.16 (8.52); natural smile 7.77 (1.10) / 23.78 (7.99).
  - Quote: "br 10.21 2.95 13.59 3.51; msm 28.37 8.39 37.95 11.18; mlp 23.41 5.29 30.16 8.52" (Tables 2 and 4, control participants, entire face)

### Wu 2015: In vivo evaluation of wearable head impact sensors

[Paper page](../research/papers/wu-2015-vivo-evaluation-wearable-head.md)

- **Skin over the mastoid slid 2 to 4 mm relative to the skull at impact.** 2-4 mm (skin patch); 2-13 mm (skull cap).
  - Quote: "the skin patch sensor displaced by 2-4mm" (Results)

### Zoss 2020: Data-driven Extraction and Composition of Secondary Dynamics in Facial Performance Capture

[Paper page](../research/papers/zoss-2020-data-driven-extraction-composition.md)

- **Face wobble was captured by shaking people up and down at 6 to 11 Hz.** platform 6 to 11 Hz, 6 frequencies; capture 96 to 128 fps; the colour scale for movement runs to 5 mm; the method looks at about 150 ms of head motion each way.
  - Quote: "half-size of the temporal window, which we set to 10 frames in our implementation (corresponding to approximately 150ms in a 128fps capture sequence)" (Method; Fig. 3 caption)
