# Body: bones, joints and sizes

Parts taken from each paper: the numbers, a short quote, and the value in `body-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the body spec

### Author not shown 2017: not shown on the table page (Table 2: Values for Wrist Motion as Measured by the Goniometer and the Gyroscope)

[Paper page](../research/papers/authornotshown-2017-not-shown-table-page.md)

- **Healthy wrist range by goniometer: 74 flexion, 67 extension, 29 towards the thumb, 39 towards the little finger.** 74.03 SD 13.0; 66.71 SD 14.1; 28.84 SD 10.8; 39.40 SD 11.8 deg.
  - Quote: "Flexion (±SD) 74.03 ± 13.0; Extension 66.71 ± 14.1; Radial deviation 28.84 ± 10.8; Ulnar deviation 39.40 ± 11.8" (Table 2)
  - Feeds: `body-spec: wrist.range`

### Bradtmiller 2004: A Head-and-Face Anthropometric Survey of U.S. Respirator Users (final report)

[Paper page](../research/papers/bradtmiller-2004-head-face-anthropometric-survey.md)

- **Face height, chin to nose root (menton to sellion) averages 113.4 mm in women.** mean 113.4 mm, SD 6.1, range 91 to 135, n 1453.
  - Feeds: `body-spec: proportions.face_height`, `body-spec: proportions.hand_over_face_height`
- **Face height, chin to nose root (menton to sellion) averages 116.54 mm in Black US women and 112.98 mm in White US women.** Black women mean 116.54 mm, SD 6.37; White women mean 112.98, SD 5.78.
  - Quote: "Menton-Sellion Lth: White 112.98 / 5.78; Black 116.54 / 6.37"
  - Feeds: `body-spec: proportions.face_height`
- **Face breadth across the cheekbones (bizygomatic) averages 135.1 mm in women.** mean 135.1 mm, SD 6.5, range 115 to 157, n 1453.
  - Feeds: `body-spec: proportions.face_width`, `body-spec: proportions.hand_width_over_face_width`
- **Face breadth across the cheekbones (bizygomatic) averages 137.54 mm in Black US women and 133.75 mm in White US women.** Black women mean 137.54 mm, SD 6.24; White women mean 133.75, SD 6.17.
  - Quote: "Bizygomatic Breadth: White 133.75 / 6.17; Black 137.54 / 6.24"
  - Feeds: `body-spec: proportions.face_width`
- **Head breadth averages 146.8 mm in women.** mean 146.8 mm, SD 5.6, range 129 to 165, n 1453.
  - Feeds: `body-spec: proportions.head_width`
- **Head breadth averages 146.69 mm in Black US women and 146.47 mm in White US women.** Black women mean 146.69 mm, SD 5.68; White women mean 146.47, SD 5.47.
  - Quote: "Head Breadth: White 146.47 / 5.47; Black 146.69 / 5.68"
  - Feeds: `body-spec: proportions.head_width`
- **Head length, front to back averages 187.5 mm in women.** mean 187.5 mm, SD 7.2, range 152 to 215, n 1453.
  - Feeds: `body-spec: proportions.head_depth`
- **Head length, front to back averages 189.97 mm in Black US women and 188.25 mm in White US women.** Black women mean 189.97 mm, SD 6.93; White women mean 188.25, SD 6.79.
  - Quote: "Head Length: White 188.25 / 6.79; Black 189.97 / 6.93"
  - Feeds: `body-spec: proportions.head_depth`
- **Neck circumference averages 339.5 mm in women.** mean 339.5 mm, SD 30.9, range 260 to 505, n 793.
  - Feeds: `body-spec: proportions.neck_girth`, `body-spec: proportions.neck_width_over_head_width`
- **Neck circumference averages 356.52 mm in Black US women and 334.30 mm in White US women.** Black women mean 356.52 mm, SD 30.43; White women mean 334.30, SD 30.09.
  - Quote: "Neck Circ: White 334.30 / 30.09; Black 356.52 / 30.43"
  - Feeds: `body-spec: proportions.neck_girth`

### Braman 2009: In Vivo Assessment of Scapulohumeral Rhythm During Unconstrained Overhead Reaching in Asymptomatic Subjects

[Paper page](../research/papers/braman-2009-vivo-assessment-scapulohumeral-rhythm.md)

- **The ratio is highest and most variable in the first 30 deg of raising, then settles near 2.4 to 2.7.** raising, mean SD: min-30 3.71 (2.15); 30-60 2.36 (0.75); 60-90 2.71 (0.85); 90-120 2.50 (0.90); whole 2.37 (0.44).
  - Quote: "Raising / 2.37 ± 0.44 / 2.31 ± 0.50 / 3.71 ± 2.15 / 2.36 ± 0.75 / 2.71 ± .85 / 2.50 ± 0.90" (Table I)
  - Feeds: `body-spec: shoulder.arm_to_blade_ratio`, `body-spec: shoulder.share_of_small_raise`, `body-spec: how_parts_share.one_raise_moves_three_parts`

### Cantalini 2020: The annotation of gesture and gesture / prosody synchronization in multimodal speech corpora

[Paper page](../research/papers/cantalini-2020-annotation-gesture-gesture-prosody.md)

- **In free talk, actors in interviews gestured for 88% of the time and stopped for a second or more during 12%.** gesturing 08:52.015, interrupted 01:13.787, total 10:05.802; 87.8% and 12.2%.
  - Quote: "Spontaneous: 08:52.015 gesticulating; 01:13.787 interrupted (total 10:05.802)"
  - Feeds: `body-spec: gesture.hands_at_rest_share`
- **In a recited monologue the hands gestured for 70% of the time and stopped for 30%.** gesturing 05:27.209, interrupted 02:22.136, total 07:49.345; 69.7% and 30.3%.
  - Quote: "Recited: 05:27.209 gesticulating; 02:22.136 interrupted (total 07:49.345)"
  - Feeds: `body-spec: gesture.hands_at_rest_share`

### Cepková 2023: Sedentary lifestyle of university students is detrimental to the thoracic spine in men and to the lumbar spine in women

[Paper page](../research/papers/cepkova-2023-sedentary-lifestyle-university-students.md)

- **Young women standing: upper back curve 32 deg, low back curve 35.** women kyphosis median 32 (IQR 28-37.5), lordosis -35 (-37.5 to -32); men 45 (36.5-50), -28.5 (-34.5 to -23.5) deg.
  - Quote: "Median / 32 / 45 / -35 / -28.5" (Table 2)
  - Feeds: `body-spec: spine.curves_standing`
- **Sitting flattens and reverses the low back curve and rounds the upper back to 38.5 deg in women.** women kyphosis 38.5 (IQR 27-44), lumbar 8 (-1.5 to 17); men 55 (44.5-60), 13 (3-19.5) deg.
  - Quote: "Median / 38.5 / 55 / 8 / 13" (Table 5)
  - Feeds: `body-spec: spine.curves_sitting`

### de Leva 1996: Adjustments to Zatsiorsky-Seluyanov's segment inertia parameters

[Paper page](../research/papers/deleva-1996-adjustments-zatsiorsky-seluyanov-s.md)

- **Upper arm (shoulder to elbow joint centre): women 275.1 mm and 2.55% of body mass, men 281.7 mm and 2.71%.** length mm women 275.1, men 281.7; mass % women 2.55, men 2.71; centre of mass % from upper end women 57.54, men 57.72; radii of gyration sagittal/transverse/longitudinal % length: women 27.8/26.0/14.8, men 28.5/26.9/15.8.
  - Quote: "Upper arm 275.1 281.7 2.55 2.71 57.54 57.72 27.8 28.5 26.0 26.9 14.8 15.8" (Table 4)
  - Feeds: `body-spec: proportions.upper_arm`
- **Forearm (elbow to wrist joint centre): women 264.3 mm and 1.38% of body mass, men 268.9 mm and 1.62%.** length mm women 264.3, men 268.9; mass % women 1.38, men 1.62; centre of mass % from upper end women 45.59, men 45.74; radii of gyration sagittal/transverse/longitudinal % length: women 26.1/25.7/9.4, men 27.6/26.5/12.1.
  - Quote: "Forearm 264.3 268.9 1.38 1.62 45.59 45.74 26.1 27.6 25.7 26.5 9.4 12.1" (Table 4)
  - Feeds: `body-spec: proportions.forearm`
- **Hand (wrist centre to third metacarpal head): women 78.0 mm and 0.56% of body mass, men 86.2 mm and 0.61%.** length mm women 78.0, men 86.2; mass % women 0.56, men 0.61; centre of mass % from upper end women 74.74, men 79.00; radii of gyration sagittal/transverse/longitudinal % length: women 53.1/45.4/33.5, men 62.8/51.3/40.1.
  - Quote: "Hand WJC MET3 78.0 86.2 0.56 0.61 74.74 79.00 53.1 62.8 45.4 51.3 33.5 40.1" (Table 4)
  - Feeds: `body-spec: arm.mass_share`
- **Hand (wrist centre to third fingertip): women 170.1 mm and 0.56% of body mass, men 187.9 mm and 0.61%.** length mm women 170.1, men 187.9; mass % women 0.56, men 0.61; centre of mass % from upper end women 34.27, men 36.24; sagittal radius % length: women 24.4, men 28.8.
  - Quote: "WJC DAC3 170.1 187.9 0.56 0.61 34.27 36.24 24.4 28.8" (Table 4, alternative endpoints)
  - Feeds: `body-spec: arm.centre_of_mass`
- **The shoulder joint centre lies about 34 mm below the acromion along the upper arm.** -33.7 mm women, -34.5 mm men (negative means distal).
  - Quote: "Shoulder / acromion: -33.7 (F), -34.5 (M)" (Table 2)
  - Feeds: `body-spec: arm.shoulder_centre_below_tip`

### Dranetz 2024: Impact of model geometry and joint center locations on inverse kinematic/dynamic predictions: A comparative study of sexually dimorphic models

[Paper page](../research/papers/dranetz-2024-impact-model-geometry-joint.md)

- **Head and torso, arm, forearm and hand masses of the women's model (Dumas scaling).** women: head+torso 36.82%, arm 2.18%, forearm 1.29%, hand 0.50% of mass; men 39.65, 2.38, 1.69, 0.59%.
  - Quote: "Arm Shoulder Joint Center 2.0325 1.4058 1.932 2.70 2.18 2.38" (segment mass table)
  - Feeds: `body-spec: arm.mass_share`
- **Centre of mass from the proximal joint (Dumas scaling).** down the segment, women: arm 10.4, forearm 10.2, hand 5.5 cm; men 11.8, 11.8, 6.8 cm; head+torso above lumbar joint women 29.84, men 33.34 cm.
  - Quote: "Head/Torso 32 29.84 33.34; Arm* -16.45 -10.4 -11.8; Forearm* -12.05 -10.2 -11.8; Hand* -6.81 -5.5 -6.8" (COM table)
  - Feeds: `body-spec: arm.centre_of_mass`
- **Moments of inertia of arm, forearm and hand (Dumas scaling).** kg m2 Ixx/Iyy/Izz women: arm 0.0090/0.0024/0.0090, forearm 0.0034/0.0010/0.0032, hand 0.0006/0.0003/0.0005, head+torso 0.6768/0.2759/0.6796; men: arm 0.0136/0.0028/0.0145, forearm 0.0086/0.0013/0.0080, hand 0.0012/0.0004/0.0010, head+torso 0.9854/0.4013/1.0231.
  - Quote: "Arm* 0.0119 0.0090 0.0136 0.0041 0.0024 0.0028 0.0134 0.0090 0.0145" (inertia table)
  - Feeds: `body-spec: arm.inertia`
- **Shoulder, elbow and wrist joint centres relative to the segment above (Dumas scaling).** women: shoulder 1.3 cm forward, 35.4 up, 18.1 sideways from the lumbar joint; elbow 22.95 cm below shoulder; wrist 24.7 below elbow. men: 2.1, 40.5, 20.9; 26.1; 28.4 cm.
  - Quote: "Shoulder Joint* 37.15 35.4 40.5 17 18.1 20.9; Elbow Joint* -28.63 -22.95 -26.1; Wrist Joint* -24.88 -24.7 -28.4" (joint location table)
  - Feeds: `body-spec: proportions.upper_arm`

### Eliakim-Ikechukwu 2012: The Carrying Angle of the Ibo and Yoruba Ethnic Groups of Nigeria and its Relationship with the Height of Individuals

[Paper page](../research/papers/eliakimikechukwu-2012-carrying-angle-ibo-yoruba.md)

- **Ibo women carry the right forearm 18.7 deg out, left 16.6.** women right 18.67 SEM 0.35, left 16.64 SEM 0.33 (n 129; SD 4.0, 3.7); men 17.63, 15.05 deg (n 170).
  - Quote: "18.67 ±0.35 and 16.64 ± 0.33 for right and left sides respectively in females of Ibo ethnicity." (Abstract and Table 1)
  - Feeds: `body-spec: elbow.at_rest`

### Esteban-González 2022: Analysis of the Active Measurement Systems of the Thoracic Range of Movements of the Spine: A Systematic Review and a Meta-Analysis

[Paper page](../research/papers/estebangonzalez-2022-analysis-active-measurement-systems.md)

- **In men, raising both arms fully straightens the upper back by about 13 degrees.** 12.8 deg, no SD. (As cited by this paper.)
  - Quote: "the mean range of thoracic extension in the end range was 12.8 degrees" (Table 2, Edmondston et al. 2012 [45])
  - Feeds: `body-spec: spine.arms_up_straightens_upper_back`

### FAA 2009: Human Factors Design Standard, chapter 14: Anthropometry and biomechanics

[Paper page](../research/papers/faa-2009-human-factors-design-standard.md)

- **A woman's head is about 218 mm from chin to crown.** women 5th/50th/95th 204/218/232 mm; men 218/232/247 mm.
  - Quote: "Women cm 19.8 20.4 21.8 23.2 23.8"
  - Feeds: `body-spec: proportions.head_height`, `body-spec: proportions.head_heights_in_body`, `body-spec: proportions.shoulders_over_head_height`, `body-spec: proportions.head_width_over_height`, `body-spec: proportions.neck_front_length`, `body-spec: proportions.neck_length_over_head_height`, `body-spec: proportions.hand_over_head_height`
- **Height of the notch at the top of the breastbone.** women 5th/50th/95th 1241/1329/1425 mm; men 1343/1437/1537 mm.
  - Quote: "Women cm 120.7 124.1 132.9 142.5 146.4"
  - Feeds: `body-spec: proportions.neck_front_length`, `body-spec: proportions.neck_length_over_head_height`
- **Body height in the same survey.** women 5th/50th/95th 1528/1627/1737 mm; men 1647/1755/1867 mm.
  - Quote: "Women cm 148.3 152.8 162.7 173.7 178.0"
  - Feeds: `body-spec: proportions.head_heights_in_body`, `body-spec: proportions.neck_front_length`, `body-spec: proportions.neck_length_over_head_height`
- **Shoulder breadth over the muscles in the same survey.** women 5th/50th/95th 397/431/472 mm.
  - Quote: "Women cm 38.0 39.7 43.1 47.2 49.2"
  - Feeds: `body-spec: proportions.shoulders_over_head_height`

### Fontana 2020: The variance of clavicular surface morphology is predictable: an analysis of dependent and independent metadata variables

[Paper page](../research/papers/fontana-2020-variance-clavicular-surface-morphology.md)

- **In a mixed CT set the collarbone averaged 136 mm in women, 148.4 in men.** women 136.0 SD 8.3, men 148.4 SD 9.1 mm.
  - Quote: "CL was shown to be significantly longer in male specimens (148.4 ± 9.1 mm) than in females (136.0 ± 8.3 mm)" (Discussion)
  - Feeds: `body-spec: proportions.collarbone`

### Fu 2009: Elbow Position Affects Distal Radioulnar Joint Kinematics

[Paper page](../research/papers/fu-2009-elbow-position-affects-distal.md)

- **The forearm turns less with a straight elbow than a bent one.** total 129.3 SD 22.2 at 0 deg, 143.4 SD 11.7 at 45, 152.8 SD 14.4 at 90 deg elbow flexion.
  - Quote: "Total Arc of Rotation / 129.3 ± 22.2 deg / 143.4 ± 11.7 deg / 152.8 ± 14.4 deg" (Table 1)
  - Feeds: `body-spec: rigs.elbow_and_forearm`
- **The radius circles the ulna about a centre in the ulnar head.** centre 0.5 SD 1.5 mm ulnar, 0.1 SD 0.6 mm volar at 90 deg elbow; arc diameter 55.0 SD 5.5 mm.
  - Quote: "90 deg / 0.5 ± 1.5mm / 0.1 ± 0.6mm / 55.0 ± 5.5 mm" (Table 2)
  - Feeds: `body-spec: rigs.elbow_and_forearm`

### Ghaleb 2023: Co-Speech Gesture Detection through Multi-Phase Sequence Labeling

[Paper page](../research/papers/ghaleb-2023-co-speech-gesture-detection.md)

- **Counted in short time windows, preparation and retraction take about equal shares, each a little over a third as many windows as the stroke.** windows: preparation 19,103 (2.3%), stroke 51,325 (6.0%), retraction 19,212 (2.3%), neutral 759,000 (89.4%); of the gesturing windows 21%, 57%, 21%.
  - Quote: "P: Preparation / 19103 / 2.3 %"
  - Feeds: `body-spec: gesture.time_shares`

### Ichikawa 2024: Assessing validity of thoracic spine rotation range of motion measurement methods: comparison of magnetic resonance imaging and clinical measurements

[Paper page](../research/papers/ichikawa-2024-assessing-validity-thoracic-spine.md)

- **Thoracic spine rotation to one side is 30 deg on MRI.** 29.91 SD 6.57 deg.
  - Quote: "MRI ( deg) / 29.91 ± 6.57" (Table 1)
  - Feeds: `body-spec: spine.chest_turn_one_way`
- **The seated rotation test reads 42 deg to one side, more than the spine itself turns.** seated 42.13 SD 12.05; half-kneeling 50.83 SD 11.85; lumbar locked 35.40 SD 7.81 deg.
  - Quote: "Seated rotation test ( deg) / 42.13 ± 12.05" (Table 1)
  - Feeds: `body-spec: spine.chest_turn_one_way`
- **An earlier CT study reported 24.9 deg to one side.** 24.9 SD 4.9 deg. (As cited by this paper.)
  - Quote: "reported a unidirectional thoracic spine rotation angle of 24.9 ± 4.9 deg using 3D computed tomography" (text, citing ref. 21 (Fujimori et al.))
  - Feeds: `body-spec: spine.chest_turn_one_way`

### Johnbull 2025: Determination of sex from clavicular and scapular parameters from normal posteroanterior chest radiographs of adults in Bayelsa State, Nigeria

[Paper page](../research/papers/johnbull-2025-determination-sex-clavicular-scapular.md)

- **Nigerian women's collarbones measure 145 mm right and 146 mm left on radiographs.** women right 145.32 SD 4.58, left 146.12 SD 4.49; men 161.28 SD 5.56, 162.31 SD 5.40 mm.
  - Feeds: `body-spec: proportions.collarbone`

### Ludewig 2009: Motion of the Shoulder Complex During Multiplanar Humeral Elevation

[Paper page](../research/papers/ludewig-2009-motion-shoulder-complex-during.md)

- **Arm relaxed at the side while standing: collarbone back 19 deg and up 6 deg, shoulder blade turned in 41, up 5, tipped forward 13.5.** mean, SE: SC retraction 19.2 (2), elevation 5.9 (1), posterior rotation 0.1; scapula on thorax internal rotation 41.1 (2), upward rotation 5.4 (1), anterior tilt 13.5 (2); GH elevation 0.8 (1), plane 3.1 (2), external rotation 14.1 (4).
  - Quote: "Retraction 19.2 ± 2; Elevation 5.9 ± 1; Posterior rotation 0.1 ± 0; Internal rotation 41.1 ± 2; Upward rotation 5.4 ± 1; Anterior tilting 13.5 ± 2" (Table I)
  - Feeds: `body-spec: shoulder.at_rest`
- **Raising the arm pulls the collarbone back by 16 deg.** 23 to 39 deg.
  - Quote: "increasing clavicular retraction (an increase of 16 deg, from an initial position of 23 deg to an end position of 39 deg)" (Results)
  - Feeds: `body-spec: shoulder.collarbone_in_full_raise`, `body-spec: shoulder.collarbone_per_arm_degree`
- **Raising the arm lifts the collarbone by only 6 deg.** 11 to 17 deg.
  - Quote: "elevation (an increase of 6 deg, from 11 deg to 17 deg)" (Results)
  - Feeds: `body-spec: shoulder.collarbone_in_full_raise`, `body-spec: shoulder.collarbone_per_arm_degree`
- **Raising the arm rolls the collarbone backwards 31 deg, its largest motion.** 0 to 31 deg.
  - Quote: "posterior axial rotation (an increase of 31 deg, from 0 deg)" (Results)
  - Feeds: `body-spec: shoulder.collarbone_in_full_raise`, `body-spec: shoulder.collarbone_per_arm_degree`
- **The shoulder blade turns upward 39 deg over the raise.** 11 to 50 deg.
  - Quote: "increased upward rotation (an average increase of 39 deg, from 11 deg to 50 deg)" (Results)
  - Feeds: `body-spec: shoulder.blade_in_full_raise`
- **The shoulder blade tips backwards 21 deg over the raise.** -13 to 8 deg.
  - Quote: "increased posterior tilting (an average increase of 21 deg, from -13 deg to 8 deg)" (Results)
  - Feeds: `body-spec: shoulder.blade_in_full_raise`
- **The arm-in-socket to shoulder-blade ratio averages 2.1 to 2.4 depending on plane.** 2.1:1 abduction, 2.4:1 flexion, 2.2:1 scapular plane.
  - Quote: "The average overall scapulohumeral rhythm was 2.1:1 for abduction, 2.4:1 for flexion ... and 2.2:1 for scapular plane abduction" (Results)
  - Feeds: `body-spec: shoulder.arm_to_blade_ratio`, `body-spec: how_parts_share.one_raise_moves_three_parts`

### McClure 2001: Direct 3-dimensional measurement of scapular kinematics during dynamic movements in vivo

[Paper page](../research/papers/mcclure-2001-direct-3-dimensional-measurement.md)

- **A second bone-pin study found a lower mean ratio, 1.7 to 1.** 1.7:1 scapular plane; 2.0 flexion.
  - Quote: "The GH/ST for the pooled data in our study was 2.0 for flexion and 1.7 for scapular plane elevation." (Discussion)
  - Feeds: `body-spec: shoulder.arm_to_blade_ratio`
- **Raising the arm from 11 to 147 deg turned the shoulder blade up 50, back-tipped 30, outward 24 deg.** 50 SD 4.8; 30 SD 13.0; 24 SD 12.8 deg.
  - Quote: "the scapula upwardly rotated (mean [SD] = 50 deg [4.8 deg])" (Abstract; range 11 to 147 deg in comparison table)
  - Feeds: `body-spec: shoulder.blade_in_full_raise`
- **The collarbone rises about 10 deg in all while the arm goes up.** about 10 deg (9 flexion, 10 scapular plane).
  - Quote: "The clavicle elevated a total of approximately 10 deg during humeral elevation, indicating superior movement of the scapula." (Discussion; table rows 9 deg flexion, 10 deg scapular plane)
  - Feeds: `body-spec: shoulder.collarbone_in_full_raise`
- **The collarbone moves back about 20 deg, mostly late.** about 20 deg, greatest at 130 to 150 deg of raise.
  - Quote: "This motion was greatest from 130 deg to 150 deg of humeral elevation," (Discussion)
  - Feeds: `body-spec: shoulder.collarbone_in_full_raise`

### McMullin 2023: Dynamic segmental kinematics of the lumbar spine during diagnostic movements

[Paper page](../research/papers/mcmullin-2023-dynamic-segmental-kinematics-lumbar.md)

- **Bending forward brings about 2.4 deg of twist and 2.5 of side bend.** 2.4 deg transverse, 2.5 deg coronal.
  - Quote: "flexion exhibits an average of 2.4 deg of motion in the transverse plane and 2.5 deg of motion in the coronal plane" (Coupling section)
  - Feeds: `body-spec: spine.side_effects_of_bending`
- **Side bending twists each low-back segment by only 0.6 deg.** 0.6 deg per segment.
  - Quote: "lateral bending left and right exhibit an average of .6 deg of motion per segment in the transverse plane" (Coupling section)
  - Feeds: `body-spec: spine.side_effects_of_bending`
- **In the coupling section each low-back segment shows 1.3 deg of coronal motion.** 1.3 deg per segment.
  - Quote: "while performing rotation left and right, subjects exhibit an average of 1.3 deg" (Coupling section)
  - Feeds: `body-spec: spine.side_effects_of_bending`
- **Most low-back segments twist less than 1.5 deg.** <1.5 deg; largest about 2.8 deg.
  - Quote: "most of the segments exhibit less than 1.5 deg of axial rotation" (Section 4.4.1)
  - Feeds: `body-spec: spine.low_back_turn_per_joint`

### NCSU Ergonomics Center 2014: Anthropometric Data for U.S. Adults (all dimensions in inches), from 2012 Anthropometric Survey of U.S. Army Personnel: Methods and Summary Statistics

[Paper page](../research/papers/ncsuergonomicscenter-2014-anthropometric-data-u-s.md)

- **Stature: US women median 1626 mm (SD 64.3), men 1755 mm (SD 68.6).** women 5th/50th/95th 60.04/64.02/68.5 in, SD 2.53 (converted 1525/1626/1740 mm, SD 64.3); men 64.88/69.09/73.62 in, SD 2.7 (converted 1648/1755/1870 mm, SD 68.6).
  - Quote: "1 Stature 64.88 69.09 73.62 2.70 60.04 64.02 68.50 2.53" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: spine.sitting_height_over_body`
- **Sitting height: US women median 857 mm (SD 34.8), men 918 mm (SD 35.8).** women 5th/50th/95th 31.61/33.74/35.91 in, SD 1.37 (converted 803/857/912 mm, SD 34.8); men 33.86/36.14/38.46 in, SD 1.41 (converted 860/918/977 mm, SD 35.8).
  - Quote: "8 Sitting height 33.86 36.14 38.46 1.41 31.61 33.74 35.91 1.37" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.sitting_shoulder_height`, `body-spec: spine.sitting_height_over_body`
- **Sitting eye height: US women median 748 mm (SD 30.5), men 804 mm (SD 33.3).** women 5th/50th/95th 27.48/29.45/31.46 in, SD 1.2 (converted 698/748/799 mm, SD 30.5); men 29.53/31.65/33.86 in, SD 1.31 (converted 750/804/860 mm, SD 33.3).
  - Quote: "9 Sitting eye height 29.53 31.65 33.86 1.31 27.48 29.45 31.46 1.20" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.sitting_shoulder_height`
- **Sitting shoulder height: US women median 564 mm (SD 27.9), men 603 mm (SD 30.7).** women 5th/50th/95th 20.28/22.2/23.98 in, SD 1.1 (converted 515/564/609 mm, SD 27.9); men 21.73/23.74/25.71 in, SD 1.21 (converted 552/603/653 mm, SD 30.7).
  - Quote: "10 Sitting shoulder height 21.73 23.74 25.71 1.21 20.28 22.20 23.98 1.10" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.sitting_shoulder_height`
- **Shoulder breadth (bideltoid): US women median 450 mm (SD 28.7), men 509 mm (SD 32.5).** women 5th/50th/95th 15.98/17.72/19.65 in, SD 1.13 (converted 406/450/499 mm, SD 28.7); men 18.07/20.04/22.32 in, SD 1.28 (converted 459/509/567 mm, SD 32.5).
  - Quote: "17 Shoulder breadth (bideltoid) 18.07 20.04 22.32 1.28 15.98 17.72 19.65 1.13" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.shoulders_over_head_width`
- **Shoulder breadth (biacromial): US women median 365 mm (SD 18.3), men 415 mm (SD 19.0).** women 5th/50th/95th 13.19/14.37/15.59 in, SD 0.72 (converted 335/365/396 mm, SD 18.3); men 15.12/16.34/17.6 in, SD 0.75 (converted 384/415/447 mm, SD 19.0).
  - Quote: "18 Shoulder breadth (biacromial) 15.12 16.34 17.60 0.75 13.19 14.37 15.59 0.72" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.shoulders_over_head_height`, `body-spec: proportions.shoulders_over_head_width`
- **Hip breadth: US women median 353 mm (SD 26.7), men 344 mm (SD 24.1).** women 5th/50th/95th 12.24/13.9/15.75 in, SD 1.05 (converted 311/353/400 mm, SD 26.7); men 12.13/13.54/15.24 in, SD 0.95 (converted 308/344/387 mm, SD 24.1).
  - Quote: "19 Hip breadth 12.13 13.54 15.24 0.95 12.24 13.90 15.75 1.05" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.hip_width`
- **Chest (bust) depth: US women median 245 mm (SD 27.4), men 253 mm (SD 26.2).** women 5th/50th/95th 8.07/9.65/11.65 in, SD 1.08 (converted 205/245/296 mm, SD 27.4); men 8.31/9.96/11.73 in, SD 1.03 (converted 211/253/298 mm, SD 26.2).
  - Quote: "20 Chest (bust) depth 8.31 9.96 11.73 1.03 8.07 9.65 11.65 1.08" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.chest_and_waist_depth`
- **Abdominal depth: US women median 227 mm (SD 31.5), men 251 mm (SD 37.3).** women 5th/50th/95th 7.24/8.94/11.22 in, SD 1.24 (converted 184/227/285 mm, SD 31.5); men 7.87/9.88/12.6 in, SD 1.47 (converted 200/251/320 mm, SD 37.3).
  - Quote: "21 Abdominal depth 7.87 9.88 12.60 1.47 7.24 8.94 11.22 1.24" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.chest_and_waist_depth`
- **Head length: US women median 190 mm (SD 7.4), men 200 mm (SD 7.1).** women 5th/50th/95th 7.01/7.48/7.95 in, SD 0.29 (converted 178/190/202 mm, SD 7.4); men 7.4/7.87/8.31 in, SD 0.28 (converted 188/200/211 mm, SD 7.1).
  - Quote: "26 Head length 7.40 7.87 8.31 0.28 7.01 7.48 7.95 0.29" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.head_depth`
- **Head breadth: US women median 147 mm (SD 5.1), men 154 mm (SD 5.6).** women 5th/50th/95th 5.51/5.79/6.14 in, SD 0.2 (converted 140/147/156 mm, SD 5.1); men 5.75/6.06/6.42 in, SD 0.22 (converted 146/154/163 mm, SD 5.6).
  - Quote: "27 Head breadth 5.75 6.06 6.42 0.22 5.51 5.79 6.14 0.20" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.shoulders_over_head_width`, `body-spec: proportions.head_width`, `body-spec: proportions.head_width_over_height`, `body-spec: proportions.neck_width_over_head_width`
- **Hand length: US women median 180 mm (SD 10.2), men 193 mm (SD 9.9).** women 5th/50th/95th 6.5/7.09/7.83 in, SD 0.4 (converted 165/180/199 mm, SD 10.2); men 6.97/7.6/8.27 in, SD 0.39 (converted 177/193/210 mm, SD 9.9).
  - Quote: "28 Hand length 6.97 7.60 8.27 0.39 6.50 7.09 7.83 0.40" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.hand_length`, `body-spec: proportions.hand_over_head_height`, `body-spec: proportions.hand_over_face_height`
- **Hand breadth: US women median 78 mm (SD 3.8), men 88 mm (SD 4.3).** women 5th/50th/95th 2.83/3.07/3.35 in, SD 0.15 (converted 72/78/85 mm, SD 3.8); men 3.19/3.46/3.78 in, SD 0.17 (converted 81/88/96 mm, SD 4.3).
  - Quote: "29 Hand breadth 3.19 3.46 3.78 0.17 2.83 3.07 3.35 0.15" (Anthropometric Data for U.S. Adults, summary table)
  - Feeds: `body-spec: proportions.hand_width`, `body-spec: proportions.hand_width_over_face_width`

### Samuel 2016: Anthropometric studies for designing to fit gari-frying workers

[Paper page](../research/papers/samuel-2016-anthropometric-studies-designing-fit.md)

- **Their sitting height averaged 756 mm, 49 percent of stature.** 75.57 cm SD 4.28; 49.4% of stature; US women's median 52.7%.
  - Quote: "Sitting height (cm) 75.57 77.80 4.28 5.66 69.20 87.40" (Table 1, Ogun state)
  - Feeds: `body-spec: spine.sitting_height_over_body`

### Schwartz no year: Gender effect on the scapular 3D posture and kinematic in healthy subjects

[Paper page](../research/papers/schwartz-undated-gender-effect-scapular-3d.md)

- **At rest women's shoulder blades were turned up 4.5 and in 34 deg; difference from men not significant.** women upward 4.5 SD 5.5, internal 34 SD 12; men 0.5 SD 6.5, 29 SD 7 deg; anterior tilt 8 SD 4.5 and 9 SD 3.5 (order women, men not certain).
  - Quote: "However women present larger upward rotation (4.5±5.5 deg vs. 0.5± 6.5 deg) and internal rotation (34±12 deg vs. 29±7 deg) than men." (Results)
  - Feeds: `body-spec: shoulder.at_rest`
- **Women raise the arm sideways to 165 deg, men 152.** women 165 SD 10, men 152 SD 12 deg.
  - Quote: "Mean maximal abduction for men is equal to 152±12 deg against 165±10 deg for women." (Results)
  - Feeds: `body-spec: shoulder.range`
- **Women raise the arm forward to 157 deg, men 150, relative to the thorax.** women 157 SD 6, men 150 SD 10 deg.
  - Quote: "Mean men maximal sagittal flexion is equal to 150±10 deg while mean women maximal flexion is higher and equal to 157±6 deg." (Results)
  - Feeds: `body-spec: shoulder.range`

### Smal 2020: Assessing the sexual dimorphism of the upper limb in a Free State skeletal population using univariate measurements

[Paper page](../research/papers/smal-2020-assessing-sexual-dimorphism-upper.md)

- **South African women's collarbones average 140 mm.** women 140 SD 8.21, men 156 SD 9.44 mm.
  - Quote: "C1 140 8.21 116-159 156 9.44 136-179 9.93 148 11.73 116-179" (Table 4.5)
  - Feeds: `body-spec: proportions.collarbone`
- **Shoulder blade height is 136 mm in women, 154 in men.** women 136 SD 8.10, men 154 SD 9.62 mm.
  - Quote: "S1 136 8.10 119-157 154 9.62 132-182 11.35 145 12.45 119-182" (Table 4.5)
  - Feeds: `body-spec: proportions.shoulder_blade`
- **Shoulder blade breadth is 95 mm in women, 103 in men.** women 95.27 SD 5.30, men 103.37 SD 5.89 mm.
  - Quote: "S2 95.27 5.30 86.76-106.65 103.37 5.89 94.33-118.87 7.84 99.32 6.91 86.76-118.87" (Table 4.5)
  - Feeds: `body-spec: proportions.shoulder_blade`

### Soucie 2010: Range of motion measurements: reference values and a database for comparison studies

[Paper page](../research/papers/soucie-2010-range-motion-measurements-reference.md)

- **Ages 20 to 44, shoulder flexion: women 172.0 (170.9-173.1), men 168.8 (167.3-170.3) deg.** women 172.0 (170.9-173.1), men 168.8 (167.3-170.3) deg.
  - Quote: "Shoulder flexion / 172.0 (170.9 - 173.1) / 168.8 (167.3 - 170.3)" (Table, ages 20-44, columns females then males)
  - Feeds: `body-spec: shoulder.range`
- **Ages 20 to 44, elbow flexion: women 150.0 (149.1-150.9), men 144.6 (143.6-145.6) deg.** women 150.0 (149.1-150.9), men 144.6 (143.6-145.6) deg.
  - Quote: "Elbow flexion / 150.0 (149.1 - 150.9) / 144.6 (143.6 - 145.6)" (Table, ages 20-44, columns females then males)
  - Feeds: `body-spec: elbow.range`
- **Ages 20 to 44, elbow extension: women 4.7 (3.9-5.5) beyond straight, men 0.8 (0.1-1.5) deg.** women 4.7 (3.9-5.5) beyond straight, men 0.8 (0.1-1.5) deg.
  - Quote: "Elbow extension / 4.7 (3.9 - 5.5) / 0.8 (0.1 - 1.5)" (Table, ages 20-44, columns females then males)
  - Feeds: `body-spec: elbow.range`
- **Ages 20 to 44, forearm pronation: women 82.0 (81.0-83.0), men 76.9 (75.6-78.2) deg.** women 82.0 (81.0-83.0), men 76.9 (75.6-78.2) deg.
  - Quote: "Elbow pronation / 82.0 (81.0 - 83.0) / 76.9 (75.6 - 78.2)" (Table, ages 20-44, columns females then males)
  - Feeds: `body-spec: forearm.range`
- **Ages 20 to 44, forearm supination: women 90.6 (89.2-92.0), men 85.0 (83.8-86.2) deg.** women 90.6 (89.2-92.0), men 85.0 (83.8-86.2) deg.
  - Quote: "Elbow supination / 90.6 (89.2 - 92.0) / 85.0 (83.8 - 86.2)" (Table, ages 20-44, columns females then males)
  - Feeds: `body-spec: forearm.range`

### Sun 2020: Variations of Sagittal Alignment in Standing Versus Sitting Positions Under the Roussouly Classification in Asymptomatic Subjects

[Paper page](../research/papers/sun-2020-variations-sagittal-alignment-standing.md)

- **On radiographs lumbar lordosis halves from standing to sitting.** 50.3 SD 10.0 to 25.6 SD 11.6 deg.
  - Quote: "LLa (deg) 50.3 ± 10.0 23.5 to 72.9; LLb (deg) 25.6 ± 11.6 1.0 to 54.7" (Table 1)
  - Feeds: `body-spec: spine.curves_standing`, `body-spec: spine.curves_sitting`
- **On radiographs thoracic kyphosis falls from standing to sitting.** 26.0 SD 10.3 to 20.0 SD 8.9 deg.
  - Quote: "TKa (deg) 26.0 ± 10.3 2.4 to 72.0; TKb (deg) 20.0 ± 8.9 0.7 to 49.6" (Table 1)
  - Feeds: `body-spec: spine.curves_standing`, `body-spec: spine.curves_sitting`

### Thakur 2025: Elbow Joint Anthropometry in Central Indian Population: A Cross-Sectional Study

[Paper page](../research/papers/thakur-2025-elbow-joint-anthropometry-central.md)

- **In central Indian adults the dominant-side carrying angle was 13.4 deg in women and 10.2 in men.** women 13.44 SD 0.610, men 10.19 SD 1.175; other side 13.38 SD 0.634, 9.72 SD 1.063 deg.
  - Quote: "The mean carrying angle on the dominant side was 10.19 ± 1.175 deg for males and 13.44 ± 0.610 deg for females" (Abstract)
  - Feeds: `body-spec: elbow.at_rest`

### US Army Aeromedical Laboratory 1988: Anthropometry and Mass Distribution for Human Analogues, Volume I: Military Male Aviators

[Paper page](../research/papers/usarmyaeromedicallaboratory-1988-anthropometry-mass-distribution-human.md)

- **The front of a mid-sized man's neck is about 84 mm long.** front neck length 83 (small), 84 (mid), 85 (large) mm; chin to crown 223, 228, 233 mm.
  - Quote: "ANTERIOR NECK LENGTH 8.3 8.4 8.5"
  - Feeds: `body-spec: proportions.neck_front_length`

### Wu 2005: ISB recommendation on definitions of joint coordinate systems of various joints for the reporting of human joint motion, Part II: shoulder, elbow, wrist and hand

[Paper page](../research/papers/wu-2005-isb-recommendation-definitions-joint.md)

- **Thorax frame starts at the top of the breastbone; long axis joins the xiphoid/T8 midpoint to the breastbone/C7 midpoint.** origin IJ; Y up; Z right; X forward.
  - Quote: "Ot: The origin coincident with IJ." (Thorax coordinate system)
  - Feeds: `body-spec: rigs.joint_axes`
- **Clavicle axis runs from sternoclavicular to acromioclavicular joint.** origin SC; Z towards AC.
  - Quote: "Zc: The line connecting SC and AC, pointing to AC." (Clavicle coordinate system)
  - Feeds: `body-spec: rigs.joint_axes`
- **Scapula axis runs along its spine to the acromial angle.** origin AA; Z from TS to AA.
  - Quote: "Zs: The line connecting TS and AA, pointing to AA." (Scapula coordinate system)
  - Feeds: `body-spec: rigs.joint_axes`
- **Humerus axis runs from the midpoint of the epicondyles to the glenohumeral centre.** origin GH; Y towards GH.
  - Quote: "Yh1: The line connecting GH and the midpoint of EL and EM, pointing to GH." (Humerus coordinate system)
  - Feeds: `body-spec: rigs.joint_axes`
- **Clavicle signs: retraction negative, protraction positive; elevation negative; top turning backwards positive.** order Y-X-Z.
  - Quote: "rotation of the top backwards is positive, forwards is negative." (SC joint)
  - Feeds: `body-spec: rigs.joint_axes`
- **Arm raising is given as plane of elevation, elevation, then axial rotation; 0 deg plane is sideways, 90 deg is forward.** order Y-X-Y; elevation negative.
  - Quote: "Rotation (gh): Plane of elevation, 0 is abduction, 90 is forward flexion." (GH and thoracohumeral joint)
  - Feeds: `body-spec: rigs.joint_axes`
- **Elbow flexion positive, hyperextension negative, pronation positive, supination negative.** order Z-X-Y.
  - Quote: "Rotation (aHF): flexion (positive) and hyperextension (negative)." (Elbow joint)
  - Feeds: `body-spec: rigs.joint_axes`
- **Forearm axis runs from the ulnar styloid to the midpoint of the epicondyles.** origin US; Y towards elbow.
  - Quote: "Of: The origin coincident with US." (Forearm coordinate system)
  - Feeds: `body-spec: rigs.joint_axes`

### Yang 2017: Morphometric Analysis of the Clavicles in Chinese Population

[Paper page](../research/papers/yang-2017-morphometric-analysis-clavicles-chinese.md)

- **Chinese women's collarbones averaged 143 mm long, 12 mm thick mid-shaft.** women length 14.3 cm SD 1.3 (143 mm), midshaft 12 SD 1 mm, sternal end 23 SD 3, acromial end 22 SD 3; men 156 SD 9, 14, 25, 26 mm.
  - Quote: "Length (S1) / 14.9 ± 1.3 / 15.6 ± 0.9 / 14.3 ± 1.3 / <0.001" (Table 2)
  - Feeds: `body-spec: proportions.collarbone`

### Yoshida 2022: Three-dimensional alignment of the upper extremity in the standing neutral position in healthy subjects

[Paper page](../research/papers/yoshida-2022-three-dimensional-alignment-upper.md)

- **A relaxed standing arm keeps the elbow bent about 15 deg.** women median 15.2 (IQR 12.8-17.3), men 16.1 (13.6-18.7) deg.
  - Quote: "Flexion ( deg) 15.5 (13.2-18.1) 16.1 (13.6-18.7) 15.2 (12.8-17.3) 0.123" (results table (Total, Male, Female, P))
  - Feeds: `body-spec: elbow.at_rest`
- **The carrying angle in relaxed standing is 10.4 deg in women.** women 10.4 (7.8-13.1), men 8.1 (5.3-10.5) deg, p<0.001.
  - Quote: "Valgus ( deg) 9.8 (6.9-12.4) 8.1 (5.3-10.5) 10.4 (7.8-13.1) < 0.001*" (results table (Total, Male, Female, P))
  - Feeds: `body-spec: elbow.at_rest`
- **The resting shoulder blade is turned up about 9 deg.** women 9.4 (5.3-12.9), men 8.6 (5.0-11.8) deg.
  - Quote: "Upward rotation ( deg) 9.2 (5.2-12.5) 8.6 (5.0-11.8) 9.4 (5.3-12.9) 0.547" (results table (Total, Male, Female, P))
  - Feeds: `body-spec: shoulder.at_rest`
- **The resting shoulder blade is turned in about 29 deg.** women 28.7 (24.8-33.6), men 29.3 (24.8-32.6) deg.
  - Quote: "Internal rotation ( deg) 29.0 (24.9-33.3) 29.3 (24.8-32.6) 28.7 (24.8-33.6) 0.820" (results table (Total, Male, Female, P))
  - Feeds: `body-spec: shoulder.at_rest`
- **The resting shoulder blade tips forward 7 deg in women, 10.7 in men.** women 7.0 (3.3-10.2), men 10.7 (5.6-14.1) deg, p<0.001.
  - Quote: "Anterior tilt ( deg) 7.9 (4.3-11.8) 10.7 (5.6-14.1) 7.0 (3.3-10.2) < 0.001*" (results table (Total, Male, Female, P))
  - Feeds: `body-spec: shoulder.at_rest`

### Zwerus 2017: Normative values and affecting factors for the elbow range of motion

[Paper page](../research/papers/zwerus-2017-normative-values-affecting-factors.md)

- **Women 18 to 29 bend the elbow to 149 deg, straighten 8 deg past straight, pronate 83, supinate 92.** flexion 149 (148-151), extension -8 (-10 to -6), pronation 83 (82-85), supination 92 (90-93) deg.
  - Quote: "Flexion 149 (148 to 151); Extension -8 (-10 to -6); Pronation 83 (82 to 85); Supination 92 (90 to 93)" (table of ROM by age, women, active, dominant side)
  - Feeds: `body-spec: elbow.range`, `body-spec: forearm.range`

## Background

### Akhbari 2021: Biomechanics of the Distal Radioulnar Joint During In Vivo Forearm Pronosupination

[Paper page](../research/papers/akhbari-2021-biomechanics-distal-radioulnar-joint.md)

- **Bone to bone, the forearm turned 132 deg in total: 60 in, 72 out.** pronation 59.7 SD 11.8, supination 72.2 SD 11.1, total 131.9 SD 4.7 deg.
  - Quote: "for a total forearm pronosupination ROM of 131.9 ± 4.7 degrees (124.5-140.6 degrees)" (Results)

### Bons no year: Compensating for soft-tissue artifact using the orientation of distal limb segments during electromagnetic motion capture of the upper limb

[Paper page](../research/papers/bons-undated-compensating-soft-tissue-artifact.md)

- **Turned fully palm down, a sensor on the back of the forearm 7 cm above the wrist reads 3.6 to 6.8 degrees less turn than the hand's orientation implies.** 3.6 deg (method A3), 6.8 deg (method A4).
- **Turned fully palm up, the same sensor reads 18 to 24 degrees less turn than the hand implies.** 18.3 deg (A3), 23.6 deg (A4).

### Bradtmiller 2004: A Head-and-Face Anthropometric Survey of U.S. Respirator Users (final report)

[Paper page](../research/papers/bradtmiller-2004-head-face-anthropometric-survey.md)

- **Jaw breadth at the angles (bigonial) averages 110.1 mm in women.** mean 110.1 mm, SD 8.9, range 88 to 150, n 1453.
- **Jaw breadth at the angles (bigonial) averages 113.76 mm in Black US women and 108.46 mm in White US women.** Black women mean 113.76 mm, SD 9.35; White women mean 108.46, SD 8.23.
  - Quote: "Bigonial Breadth: White 108.46 / 8.23; Black 113.76 / 9.35"
- **The same women averaged 1625.4 mm tall, so face height is 7.0% and head breadth 9.0% of body height.** mean 1625.4 mm, SD 67.5, range 1310 to 1862, n 1453; ratios 113.4/1625.4 = 0.070, 146.8/1625.4 = 0.090.
- **Nose height, nose root to nose base, averages 48.2 mm in women, 43% of face height.** mean 48.2 mm, SD 3.8, range 32 to 59, n 1453; ratio 48.2/113.4 = 0.425.

### Braman 2009: In Vivo Assessment of Scapulohumeral Rhythm During Unconstrained Overhead Reaching in Asymptomatic Subjects

[Paper page](../research/papers/braman-2009-vivo-assessment-scapulohumeral-rhythm.md)

- **Lowering uses a slightly higher ratio than raising.** lowering: whole 2.60 (0.67); min-30 2.67 (2.31); 30-60 2.76 (1.14); 60-90 2.76 (1.40); 90-120 3.43 (1.54).
  - Quote: "Lowering / 2.60 ± 0.67 / 2.73 ± 1.02 / 2.67 ± 2.31 / 2.76 ± 1.14 / 2.76 ± 1.40 / 3.43 ± 1.54" (Table I)
- **In a free reach overhead the shoulder blade turns up from 11.4 to 48.6 deg.** 11.4 SD 5.8 to 48.6 SD 4.0 deg; peak arm raise 132.9 SD 9.9.
  - Quote: "from 11.4 deg ± 5.8 deg to a maximum of 48.6 deg ± 4.0 deg" (Results)
- **In a free reach the upper arm turns outward in the socket from 20 to 70 deg.** 20.1 SD 11.4 to 69.7 SD 6.4 deg.
  - Quote: "the minimum (20.1 deg ± 11.4 deg) and maximum external rotation of the humerus during arm elevation (69.7 deg ± 6.4 deg)" (Results)

### de Leva 1996: Adjustments to Zatsiorsky-Seluyanov's segment inertia parameters

[Paper page](../research/papers/deleva-1996-adjustments-zatsiorsky-seluyanov-s.md)

- **Head (vertex to mid-gonion): women 200.2 mm and 6.68% of body mass, men 203.3 mm and 6.94%.** length mm women 200.2, men 203.3; mass % women 6.68, men 6.94; centre of mass % from upper end women 58.94, men 59.76; radii of gyration sagittal/transverse/longitudinal % length: women 33.0/35.9/31.8, men 36.2/37.6/31.2.
  - Quote: "Head VERT MIDG 200.2 203.3 6.68 6.94 58.94 59.76 33.0 36.2 35.9 37.6 31.8 31.2" (Table 4)
- **Trunk (suprasternale to mid-hip): women 529.3 mm and 42.57% of body mass, men 531.9 mm and 43.46%.** length mm women 529.3, men 531.9; mass % women 42.57, men 43.46; centre of mass % from upper end women 41.51, men 44.86; radii of gyration sagittal/transverse/longitudinal % length: women 35.7/33.9/17.1, men 37.2/34.7/19.1.
  - Quote: "Trunk SUPR MIDH 529.3 531.9 42.57 43.46 41.51 44.86 35.7 37.2 33.9 34.7 17.1 19.1" (Table 4)
- **Trunk (C7 to mid-hip): women 614.8 mm and 42.57% of body mass, men 603.3 mm and 43.46%.** length mm women 614.8, men 603.3; mass % women 42.57, men 43.46; centre of mass % from upper end women 49.64, men 51.38; sagittal radius % length: women 30.7, men 32.8.
  - Quote: "CERV MIDH 614.8 603.3 42.57 43.46 49.64 51.38 30.7 32.8" (Table 4, alternative endpoints)

### Eliakim-Ikechukwu 2012: The Carrying Angle of the Ibo and Yoruba Ethnic Groups of Nigeria and its Relationship with the Height of Individuals

[Paper page](../research/papers/eliakimikechukwu-2012-carrying-angle-ibo-yoruba.md)

- **Yoruba women carry the right forearm 17.6 deg out, left 15.6.** women right 17.57 SEM 0.39, left 15.55 SEM 0.37 (n 100; SD 3.9, 3.7); men 15.35, 13.25 deg (n 105).
  - Quote: "17.57 ±0.39 and 15.55 ±0.37 for right and left sides respectively for the females." (Abstract and Table 1)

### Gordon 2014: 2012 Anthropometric Survey of U.S. Army Personnel: Methods and Summary Statistics

[Paper page](../research/papers/gordon-2014-2012-anthropometric-survey-u.md)

- **Standing acromion height averages 1335.1 mm in US women and 1440.7 mm in men.** women 133.51 cm SD 5.81; men 144.07 cm SD 6.33.
  - Quote: "133.51 MEAN 52.56 144.07 MEAN 56.72; 5.81 STANDARD DEVIATION 2.29 6.33 STANDARD DEVIATION 2.49" (Table (2) Acromial height, summary statistics)

### Lang 2024: Comparing and characterizing scapular muscle activation ratios in males and females during execution of common functional movements

[Paper page](../research/papers/lang-2024-comparing-characterizing-scapular-muscle.md)

- **Combing hair: women's shoulder blade upward turn goes 3, 13, 21, 24 to 34 deg as the arm rises.** women at 30/60/90/120/max: 3 (1), 13 (1), 21 (2), 24 (3), 34 (3); men 11 (2), 21 (1), 30 (2), 32 (3), 41 (2) deg.
  - Quote: "Comb hair F 3 (1) 13 (1) 21 (2) 24 (3) 34 (3); M 11 (2) 21 (1) 30 (2) 32 (3) 41 (2)" (Table 3)
- **Moving an object forward: women's shoulder blade turns up only 2, 8 to 15 deg.** women at 30/60/max: 2 (1), 8 (1), 15 (2); men 4 (2), 16 (2), 24 (2) deg.
  - Quote: "Forward transfer F 2 (1) 8 (1) 15 (2); M 4 (2) 16 (2) 24 (2)" (Table 3)

### Lee 2020: Residual rotation of forearm amputation: cadaveric study

[Paper page](../research/papers/lee-2020-residual-rotation-forearm-amputation.md)

- **The turn left in a cut forearm falls towards the elbow: 148 deg at 25 cm, 117.5 at 18 cm, 63 at 10 cm from the olecranon.** 148 SD 23.1; 117.5 SD 26.6; 63 SD 31.5 deg.
  - Quote: "Average rotation of 25 cm forearm stump was 148 deg (SD: 23.1)." (Results)
- **Inward turn vanishes near the elbow while outward turn mostly stays.** pronation 73.4, 53.8, 8.8 deg and supination 74, 64.8, 61.8 deg at 25, 18, 10 cm.
  - Quote: "The average pronation was 73.4 deg (SD: 13.5) at 25 cm stump, 53.8 deg (SD: 20.5) at 18 cm stump," (Results)

### Ludewig 2009: Motion of the Shoulder Complex During Multiplanar Humeral Elevation

[Paper page](../research/papers/ludewig-2009-motion-shoulder-complex-during.md)

- **The shoulder blade hardly turns about the vertical axis over the raise.** 37 to 35 deg.
  - Quote: "decreased internal rotation (an average decrease of 2 deg, from an initial position of 37 deg to an end position of 35 deg)" (Results)

### Nagamatsu 2015: Effects of sex differences on scapular motion during arm elevation

[Paper page](../research/papers/nagamatsu-2015-effects-sex-differences-scapular.md)

- **In a Japanese group women's shoulder blades turned up less than men's while raising the arm.** significant at 20 to 110 deg of raise; degrees only in figures.
  - Quote: "the scapular upward rotation angle was significantly greater in the male group than in the female group" (Results, Scapular upward rotation)
- **Women's shoulder blades stayed more turned in at every height.** 20 to 120 deg of raise; degrees only in figures.
  - Quote: "the scapular internal rotation angle was significantly greater in the female group than in the male group" (Results, Scapular internal rotation)

### NCSU Ergonomics Center 2014: Anthropometric Data for U.S. Adults (all dimensions in inches), from 2012 Anthropometric Survey of U.S. Army Personnel: Methods and Summary Statistics

[Paper page](../research/papers/ncsuergonomicscenter-2014-anthropometric-data-u-s.md)

- **Shoulder height: US women median 1332 mm (SD 58.2), men 1439 mm (SD 63.2).** women 5th/50th/95th 48.9/52.44/56.46 in, SD 2.29 (converted 1242/1332/1434 mm, SD 58.2); men 52.72/56.65/60.87 in, SD 2.49 (converted 1339/1439/1546 mm, SD 63.2).
  - Quote: "3 Shoulder height 52.72 56.65 60.87 2.49 48.90 52.44 56.46 2.29" (Anthropometric Data for U.S. Adults, summary table)
- **Elbow height: US women median 1002 mm (SD 45.5), men 1083 mm (SD 50.0).** women 5th/50th/95th 36.69/39.45/42.68 in, SD 1.79 (converted 932/1002/1084 mm, SD 45.5); men 39.53/42.64/45.94 in, SD 1.97 (converted 1004/1083/1167 mm, SD 50.0).
  - Quote: "4 Elbow height 39.53 42.64 45.94 1.97 36.69 39.45 42.68 1.79" (Anthropometric Data for U.S. Adults, summary table)
- **Sitting elbow height: US women median 233 mm (SD 26.2), men 246 mm (SD 28.7).** women 5th/50th/95th 7.44/9.17/10.87 in, SD 1.03 (converted 189/233/276 mm, SD 26.2); men 7.76/9.69/11.46 in, SD 1.13 (converted 197/246/291 mm, SD 28.7).
  - Quote: "11 Sitting elbow height 7.76 9.69 11.46 1.13 7.44 9.17 10.87 1.03" (Anthropometric Data for U.S. Adults, summary table)
- **Shoulder-elbow length: US women median 334 mm (SD 17.3), men 363 mm (SD 18.3).** women 5th/50th/95th 12.09/13.15/14.29 in, SD 0.68 (converted 307/334/363 mm, SD 17.3); men 13.15/14.29/15.51 in, SD 0.72 (converted 334/363/394 mm, SD 18.3).
  - Quote: "22 Shoulder-elbow length 13.15 14.29 15.51 0.72 12.09 13.15 14.29 0.68" (Anthropometric Data for U.S. Adults, summary table)
- **Elbow-fingertip length: US women median 438 mm (SD 23.4), men 480 mm (SD 23.4).** women 5th/50th/95th 15.91/17.24/18.9 in, SD 0.92 (converted 404/438/480 mm, SD 23.4); men 17.48/18.9/20.47 in, SD 0.92 (converted 444/480/520 mm, SD 23.4).
  - Quote: "23 Elbow-fingertip length 17.48 18.90 20.47 0.92 15.91 17.24 18.90 0.92" (Anthropometric Data for U.S. Adults, summary table)
- **Upper limb length: US women median 720 mm (SD 37.3), men 786 mm (SD 38.9).** women 5th/50th/95th 26.1/28.35/30.91 in, SD 1.47 (converted 663/720/785 mm, SD 37.3); men 28.5/30.94/33.58 in, SD 1.53 (converted 724/786/853 mm, SD 38.9).
  - Quote: "24 Upper limb length 28.50 30.94 33.58 1.53 26.10 28.35 30.91 1.47" (Anthropometric Data for U.S. Adults, summary table)
- **Women's shoulders are about 3.1 head breadths wide over the muscles and 2.5 between the shoulder points.** 50th percentile, inches: bideltoid 17.72 (SD 1.13), biacromial 14.37 (SD 0.72), head breadth 5.79 (SD 0.20); converted 450, 365, 147 mm; ratios 3.06 and 2.48.
- **A woman's hand is about 1.6 times her chin to nose root face height.** hand length 50th percentile 7.09 in, SD 0.40 (180 mm); face height 113.4 mm; ratio 1.59.

### Protheroe 2006: Quantifying axial rotation of upper extremity segments

[Paper page](../research/papers/protheroe-2006-quantifying-axial-rotation-upper.md)

- **In one person, markers on the forearm showed 73 of a 90 degree turn.** 73.23 SD 7.58 deg against 90 (81%).
  - Quote: "A mean rotation of 73.23 deg (± 7.58) was recorded." (Results)

### Samuel 2016: Anthropometric studies for designing to fit gari-frying workers

[Paper page](../research/papers/samuel-2016-anthropometric-studies-designing-fit.md)

- **Ogun women workers averaged 1530 mm tall.** 153.05 cm SD 6.84, range 141 to 164.
  - Quote: "Height (cm) 153.05 144.00a 6.84 4.47 141.00 164.00" (Table 1, Ogun state)
- **Their sitting shoulder height averaged 536 mm, 35 percent of stature.** 53.57 cm SD 2.39; 35.0% of stature.
  - Quote: "Shoulder Height (sitting) (cm) 53.57 50.40a 2.39 4.46 49.35 57.40" (Table 1, Ogun state)
- **Their seated hip breadth averaged 302 mm.** 30.20 cm SD 3.31; 19.7% of stature.
  - Quote: "Hip breadth (sitting) (cm) 30.20 26.10a 3.31 10.96 26.10 39.71" (Table 1, Ogun state)

### Schwartz no year: Gender effect on the scapular 3D posture and kinematic in healthy subjects

[Paper page](../research/papers/schwartz-undated-gender-effect-scapular-3d.md)

- **Women turn the arm in 81 deg, men 69.** women 81 SD 10, men 69 SD 11 deg.
  - Quote: "Concerning internal rotation, men achieve a mean value of 69±11 deg against 81±10 deg for women." (Results)
- **Men turn the arm out 84 deg, women 89.** men 84 SD 12, women 89 SD 8 deg.
  - Quote: "the mean maximal external rotation of men, equal to 84±12 deg, is again lower than women who achieve 89±8 deg of rotation" (Results)

### Yoshida 2022: Three-dimensional alignment of the upper extremity in the standing neutral position in healthy subjects

[Paper page](../research/papers/yoshida-2022-three-dimensional-alignment-upper.md)

- **A relaxed hanging forearm is turned in about 91 deg by this CT convention.** women 90.8 (81.4-99.4), men 86.7 (78.0-98.3) deg.
  - Quote: "Pronation ( deg) 90.2 (79.6-99.4) 86.7 (78.0-98.3) 90.8 (81.4-99.4) 0.259" (results table (Total, Male, Female, P))
- **The hanging upper arm sits 5 deg out from the shoulder blade in women.** women 4.9 (1.9-8.5), men 3.1 (0.0-6.9) deg.
  - Quote: "Abduction ( deg) 4.5 (0.9-7.8) 3.1 (0.0-6.9) 4.9 (1.9-8.5) 0.068" (results table (Total, Male, Female, P))
- **The hanging upper arm is turned in 8.5 deg in the socket in women.** women 8.5 (1.0-19.2), men 9.8 (2.4-16.3) deg.
  - Quote: "Internal rotation ( deg) 9.0 (2.2-19.0) 9.8 (2.4-16.3) 8.5 (1.0-19.2) 0.761" (results table (Total, Male, Female, P))

### Zhuang 2010: Facial Anthropometric Differences among Gender, Ethnicity, and Age Groups

[Paper page](../research/papers/zhuang-2010-facial-anthropometric-differences-among.md)

- **In an adjusted model women's faces are 6.0 mm narrower and 5.3 mm shorter than men's, and necks 50 mm smaller around.** change for women against men, mm (SE): face width 6.0 (0.3), face length 5.3 (0.3), head breadth 4.7 (0.3), head length 4.6 (0.3), jaw breadth 7.6 (0.4), neck 50.1 (1.3); male baseline 141.5, 118.2, 151.2, 195.0, 119.2, 397.6.

### Zwerus 2017: Normative values and affecting factors for the elbow range of motion

[Paper page](../research/papers/zwerus-2017-normative-values-affecting-factors.md)

- **Women 30 to 39: flexion 153, extension -6, pronation 87, supination 93 deg.** 153 (152-155), -6 (-8 to -4), 87 (85-89), 93 (91-95) deg.
  - Quote: "153 (152 to 155); -6 (-8 to -4); 87 (85 to 89); 93 (91 to 95)" (same table, column 30 to 39)
- **Men 18 to 29: flexion 146, extension -1, pronation 81, supination 89 deg.** 146 (144-148), -1 (-3 to 0), 81 (79-83), 89 (88-91) deg.
  - Quote: "146 (144 to 148); -1 (-3 to 0); 81 (79 to 83); 89 (88 to 91)" (same table, men, column 18 to 29)
