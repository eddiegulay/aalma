# Skin over joints and clothing

Parts taken from each paper: the numbers, a short quote, and the value in `body-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the body spec

### Ateş 2023: Detecting age-related changes in skeletal muscle mechanics using ultrasound shear wave elastography

[Paper page](../research/papers/ates-2023-detecting-age-related-changes.md)

- **The biceps is 1.59 times longer with a straight elbow than with the elbow bent to 60 degrees.** length ratio to 60 degrees: 90 deg 1.21, 120 deg 1.39, 150 deg 1.48, 180 deg 1.59.
  - Quote: "the average length ratio (normalized to the BB length at 60 deg) was 1.21, 1.39, 1.48, and 1.59" (Results, Anthropometrics)
  - Feeds: `body-spec: skin_over_joints.biceps_length`
- **Elbow angle changed biceps length but not its measured cross-section, so passive bending alone did not show a thicker biceps.** CSA effect of angle p = 0.963; length p < 0.001.
  - Quote: "The elbow angle had a significant effect on the BB length (p < 0.001) but not on CSA (p = 0.963)" (Results, Anthropometrics)
  - Feeds: `body-spec: skin_over_joints.biceps_length`

### Bhat 2003: Estimating Cloth Simulation Parameters from Video

[Paper page](../research/papers/bhat-2003-estimating-cloth-simulation-parameters.md)

- **Fitted to video, stretch damping came out between 0.064 and 14.42 and bend damping near 1e-7 to 1e-6 (no units printed).** linen bend 0.009 / 0.0045; fleece 0.0001 / 0.0001; satin 1.106e-5 / 6.94e-6; knit 1.52e-6 / 1.51e-6; bend damping 9.92e-7 to 1.01e-7.
  - Quote: "Bend stiffness / 0.009 / 0.0045 / 0.0001 / 0.0001 / 1.106e-5 / 6.94e-6 / 1.52e-6 / 1.51e-6" (Table 1, static test)
  - Feeds: `body-spec: clothes.damping_and_air_drag`

### Bhat 2003: Estimating Cloth Simulation Parameters from Video

[Paper page](../research/papers/bhat-2003-estimating-cloth-simulation-parameters-2.md)

- **Air drag fitted to waving cloth differed up to nearly sixfold between two tries on the same fabric.** linear drag: linen 8.73 / 2.18, fleece 2.40 / 1.62, satin 4.85 / 0.85, knit 1.54 / 0.99 (start 2).
  - Quote: "7 2 8.73 2.18 2 2.40 1.62 2 4.85 0.85 2 1.54 0.99" (Table 3, row 7 = linear drag)
  - Feeds: `body-spec: clothes.damping_and_air_drag`

### Carnevale 2021: Skin Strain Analysis of the Scapular Region and Wearables Design

[Paper page](../research/papers/carnevale-2021-skin-strain-analysis-scapular.md)

- **Skin over the back of the shoulder stretched up to 28 percent and shortened up to 21 percent with the arm raised sideways to 90 degrees.** Fro90 mean -0.46, SD 6.43, min -20.54, max 28.26 %; FroMax min -30.72, max 52.95 %.
  - Quote: "Fro90 / -0.46 / 6.43 / -0.80 / -20.54 / 28.26" (Table 2 (Mean, SD, Median, Min, Max))
  - Feeds: `body-spec: skin_over_joints.back_of_shoulder_stretch`
- **With the arm raised forwards to 90 degrees the largest stretch was 60 percent.** Sag90 max 60.12 %; SagMax max 60.87 %; Scap90 max 40.89 %.
  - Quote: "Sag90 / 5.37 / 11.59 / 2.55 / -16.16 / 60.12" (Table 2 (Mean, SD, Median, Min, Max))
  - Feeds: `body-spec: skin_over_joints.back_of_shoulder_stretch`

### Chassagne 2019: Characterization of fabric-to-fabric friction: application to medical compression bandages

[Paper page](../research/papers/chassagne-2019-characterization-fabric-fabric-friction.md)

- **Cloth sliding on the same cloth had a moving friction coefficient of 0.5 to 0.7.** 0.51 +/- 0.01 to 0.65 +/- 0.03 (dynamic) at 2.85 kPa.
  - Quote: "The range of variation of the measured friction coefficient was between 0.5 and 0.7." (Section 3.1)
  - Feeds: `body-spec: clothes.friction_cloth_on_cloth`

### Chen 2025: TaoAvatar: Real-Time Lifelike Full-Body Talking Avatars for Augmented Reality via 3D Gaussian Splatting

[Paper page](../research/papers/chen-2025-taoavatar-real-time-lifelike.md)

- **A full body talking avatar used about 220,000 blobs stuck to mesh triangles and ran at 90 frames a second on a headset.** ~220k Gaussians; 90 FPS Vision Pro at 2K; 150+ FPS RTX4090.
  - Quote: "We randomly initialize about 220k Gaussians in total to bind with the template as texture" (Abstract and Implementation)
  - Feeds: `body-spec: rig_faults.blob_count`
- **Cloth folds and hair were corrected with 28 small learned shapes, 8 for the head and 20 for the body.** n = 28; n_h = 8, n_b = 20.
  - Quote: "The size of two blend shapes for position and color is n=28, in which n_h=8 for the head and n_b=20 for the body." (Implementation)
  - Feeds: `body-spec: clothes.folds_need_more_than_joints`
- **The authors state that plain bone blending cannot make clothing folds.** no number.
  - Quote: "linear blend skinning is insufficient for performing dynamic non-rigid deformation such as clothing folds" (Method)
  - Feeds: `body-spec: clothes.folds_need_more_than_joints`

### Choi 2023: A study on skin mobility according to joint movement: Variations in mobility according to joint motion range and correlation and influence with hydrica composition

[Paper page](../research/papers/choi-2023-study-skin-mobility-according.md)

- **Skin marks around the elbow moved 19, 34, 51 and 79 mm by a quarter, half, three quarters and all of the bend.** 18.95 +/- 5.91; 34.09 +/- 7.87; 51.14 +/- 8.73; 78.76 +/- 12.24 mm.
  - Quote: "18.95 ± 5.91 mm in the outer range, 34.09 ± 7.87 mm in the middle range, 51.14 ± 8.73 mm in the inner range, 78.76 ± 12.24 mm in the full flexion" (Results and Table 3)
  - Feeds: `body-spec: skin_over_joints.elbow_marks_travel`

### Eryuruk 2014: Analysing the Effect of Decatising on the Frictional Properties of Wool Fabrics

[Paper page](../research/papers/eryuruk-2014-analysing-effect-decatising-frictional.md)

- **Wool and wool blend suit weight cloth weighed 166 to 198 g/m2.** 165.74 to 198.12 g/m2.
  - Quote: "1 100% Wool 165.74 Semi-Decatising; 4 198.12 High Pressure Decatising (H.P.D)" (Table 1)
  - Feeds: `body-spec: clothes.suiting_weight`

### Hamming 2012: The accuracy of measuring glenohumeral motion with a surface humeral cuff

[Paper page](../research/papers/hamming-2012-accuracy-measuring-glenohumeral-motion.md)

- **Skin near the elbow shows most but not all of the upper arm twist: average error 9.2 to 15.3 percent of the arc, over 30 percent beyond 90 degrees.** 9.2% to 15.3% of arc; about 10% at 15 degrees; > 30% past 90 degrees.
  - Quote: "all average errors for the axial rotation were between 9.2% and 15.3% of the total arc" (Results)
  - Feeds: `body-spec: forearm.upper_arm_roll_share`, `body-spec: skin_over_joints.upper_arm_skin_lag`
- **Turning the arm with the elbow at the side, skin and bone differed by 14.3 degrees on average, up to 32.5.** 14.3 +/- 10.3 degrees (0.8 to 32.5) over an arc of 95.8 degrees.
  - Quote: "The mean error for rotation with the elbow at the side was 14.3 deg ± 10.3 (range: 0.8 to 32.5)." (Results, Table 4)
  - Feeds: `body-spec: skin_over_joints.upper_arm_skin_lag`
- **When the arm is raised the skin follows the bone direction to within 1 to 4 degrees.** 1 to 2 degrees typical; none above 4.0.
  - Quote: "no average error measured for the humeral elevation rotation exceeded 4.0 deg at any point throughout the range of motion" (Results)
  - Feeds: `body-spec: skin_over_joints.upper_arm_skin_lag`

### Hermawati no year: Realistic Elbow Flesh Deformation Based on Anthropometrical Data for Ergonomics Modeling

[Paper page](../research/papers/hermawati-undated-realistic-elbow-flesh-deformation.md)

- **A rigid skeleton with a flesh fold at the elbow, fitted to scans, missed the real arm by 1.96 mm on average and 5.46 mm at worst.** average 1.96 mm, max 5.46 mm.
  - Quote: "The maximum absolute deviation was ± 5.46 mm and the average of the deviation was ± 1.96 mm." (Validation section)
  - Feeds: `body-spec: skin_over_joints.elbow_shape_model_error`

### Hu 2023: GauHuman: Articulated Gaussian Splatting from Monocular Human Videos

[Paper page](../research/papers/hu-2023-gauhuman-articulated-gaussian-splatting.md)

- **A whole clothed person was held in about 13,000 blobs, drawn at up to 189 frames a second.** ~13k Gaussians, 3.5 MB; up to 189 FPS.
  - Quote: "we can fast model 3D human performers with ~13k 3D Gaussians (3.5MB memory storage) within one or two minutes" (Abstract, Introduction, Table 1)
  - Feeds: `body-spec: rig_faults.blob_count`
- **Each blob takes the bone weights of the nearest body mesh point plus a small learned offset.** no number.
  - Quote: "we add the LBS weight of nearest SMPL vertex with the predicted offsets" (Method)
  - Feeds: `body-spec: rig_faults.weights_for_blobs`
- **Without pose correction and weight correction the errors show first in the hands and in lost cloth wrinkles.** no number.
  - Quote: "we observe obvious artifacts in hands and fewer cloth wrinkles without using either one of these two modules" (Ablation)
  - Feeds: `body-spec: rig_faults.weights_for_blobs`, `body-spec: clothes.folds_need_more_than_joints`

### Karduna 2001: Dynamic Measurements of Three-Dimensional Scapular Kinematics: A Validation Study

[Paper page](../research/papers/karduna-2001-dynamic-measurements-three-dimensional.md)

- **A sensor stuck on the shoulder tip misread blade tilt by 6.6 degrees and outward turn by 9.4 degrees RMS; errors stay small below 120 degrees of arm raising.** acromial: tilt 6.6, upward 6.3 (2.0 corrected), external 9.4 degrees RMS; tracker 4.7, 8.0 (4.2), 3.2.
  - Quote: "Posterior tilt 4.7 6.2 3.8 4.6 6.6 8.6 7.3 3.7; External rotation 3.2 3.8 5.0 4.4 9.4 11.4 10.0 6.2" (RMS error table, scapular plane elevation columns)
  - Feeds: `body-spec: skin_over_joints.shoulder_blade_slides_under`

### Kavan 2008: Geometric Skinning with Approximate Dual Quaternion Blending

[Paper page](../research/papers/kavan-2008-geometric-skinning-approximate-dual.md)

- **Dual quaternion blending cost about 38 percent more CPU time than linear blending (5.07 against 3.67 ms) on a 5,002 point person.** LBS 3.67 ms, Log 11.78, SBS 10.83, DLB 5.07, QB 4.66.
  - Quote: "LBS 3.67 Log 11.78 SBS 10.83 DLB 5.07 QB 4.66 [ms]" (CPU performance figure)
  - Feeds: `body-spec: rig_faults.cost_of_blending`
- **The fast dual quaternion blend stays within 8.15 degrees of the exact blend of two turns.** 8.15 degrees upper bound (0.143 rad).
  - Quote: "the angles of rotation in DLB and ScLERP always differ by less than 8.15 degrees" (accuracy section)
  - Feeds: `body-spec: rig_faults.cost_of_blending`
- **A dual quaternion needs 8 numbers per joint where a matrix needs 12.** 8 floats vs 12.
  - Quote: "requiring only 8 floats per transformation (essentially, two regular quaternions), instead of the 12 required by matrices" (text)
  - Feeds: `body-spec: rig_faults.cost_of_blending`

### Kavan 2012: Elasticity-Inspired Deformers for Character Articulation

[Paper page](../research/papers/kavan-2012-elasticity-inspired-deformers-character.md)

- **Dual quaternions fix the twist but make a bent joint swell; splitting the turn into swing and twist removes both faults.** twist: 2 samples at +/-90 degrees; 90 degree bend and 90 degree twist shown.
  - Quote: "Our swing/twist deformer successfully removes both the candy-wrapper and the bend-bulging artifacts." (Text and Fig. 3)
  - Feeds: `body-spec: rig_faults.bend`
- **The swing and twist method turns the twist part along a sphere first, then blends the bend linearly.** no number.
  - Quote: "This equation first applies spherical interpolation of the twist, followed by linear interpolation of the swing." (Method)
  - Feeds: `body-spec: rig_faults.bend`

### Kocabas 2023: HUGS: Human Gaussian Splats

[Paper page](../research/papers/kocabas-2023-hugs-human-gaussian-splats.md)

- **HUGS used about 200,000 blobs for one person at 60 frames a second in HD.** 200K Gaussians average; 60 FPS; init 110,210.
  - Quote: "At the end of the optimization, the human is represented by 200K Gaussians on average." (Abstract, section 6.3)
  - Feeds: `body-spec: rig_faults.blob_count`
- **Learned bone weights must be held near the body model or unseen poses break.** softmax temperature T=0.1.
  - Quote: "not regularizing LBS weights yields artifacts with unseen poses." (Section 6.2)
  - Feeds: `body-spec: rig_faults.weights_for_blobs`
- **Body model weights do not describe loose clothes such as dresses.** no number.
  - Quote: "may not capture the general deformable structure of loose clothing such as dresses." (Limitations)
  - Feeds: `body-spec: rig_faults.weights_for_blobs`

### Kulesh 2015: Avoidance of external fixation pin induced rotational stiffness in the forearm

[Paper page](../research/papers/kulesh-2015-avoidance-external-fixation-pin.md)

- **On the front of the forearm the skin lags the turning radius by about 7 cm near the elbow and by about 1 cm near the wrist, falling steadily between.** 70 degrees pronation, levels I to VIII: 72, 52, 43, 32, 25, 20, 17, 10 mm; supination: 63, 60, 45, 39, 33, 30, 19, 15 mm.
  - Quote: "Skin displacement [mm] relative to the radius at 10 deg/30 deg/70 deg of pronation and 10 deg/30 deg/70 deg of supination." (Table 4, position 3)
  - Feeds: `body-spec: forearm.roll_share`, `body-spec: how_parts_share.roll_starts_at_the_elbow`
- **On the back of the forearm the lag is 81 mm near the elbow and 12 mm near the wrist at 70 degrees of pronation.** 70 degrees pronation, levels I to VIII: 81, 76, 65, 53, 46, 35, 21, 12 mm; supination: 40, 40, 34, 30, 27, 16, 15, 7 mm.
  - Quote: "Position 9, 70 deg pronation read as 81, 76, 65, 53, 46, 35, 21, 12; supination 40, 40, 34, 30, 27, 16, 15, 7" (Table 4, position 9)
  - Feeds: `body-spec: forearm.roll_share`
- **On the thumb side the lag is 80 mm near the elbow, 45 mm at mid forearm and 10 mm near the wrist at 70 degrees of pronation.** 70 degrees pronation, levels I to VIII: 80, 67, 56, 45, 32, 35, 15, 10 mm.
  - Quote: "Position 12, 70 deg pronation read as 80, 67, 56, 45, 32, 35, 15, 10" (Table 4, position 12)
  - Feeds: `body-spec: forearm.roll_share`

### Lavaill 2022: Statistical Quantification of the Effects of Marker Misplacement and Soft-Tissue Artifact on Shoulder Kinematics and Kinetics

[Paper page](../research/papers/lavaill-2022-statistical-quantification-effects-marker.md)

- **Skin over the shoulder tip slides about 6 to 16 mm per axis in the middle third of an arm raise, in figures reused here from another study.** flexion phase 3: 16.0 +/- 5.0, 7.9 +/- 3.6, 11.9 +/- 7.8 mm; abduction phase 3: 8.4 +/- 4.5, 6.0 +/- 2.9, -0.8 +/- 6.3 mm. (As cited by this paper.)
  - Quote: "AAc (TS, AI, PC followed the same NDs) / FE / Phase 3 / 16.0 ± 5.0 / 7.9 ± 3.6 / 11.9 ± 7.8" (Table 2 and Methods)
  - Feeds: `body-spec: skin_over_joints.shoulder_blade_slides_under`

### Le 2016: Real-time Skeletal Skinning with Optimized Centers of Rotation

[Paper page](../research/papers/le-2016-real-time-skeletal-skinning.md)

- **Optimised centres of rotation: each point gets its own precomputed centre from rest pose and weights, and the turn is applied about that centre, reducing elbow collapse, candy wrapper and swelling.** no number in abstract. (Abstract only.)
  - Quote: "Our key idea is to pre-compute the optimized center of rotation for each vertex from the rest pose and skinning weights." (abstract)
  - Feeds: `body-spec: rig_faults.bend`

### Le 2021: Direct Delta Mush Skinning Compression with Continuous Examples

[Paper page](../research/papers/le-2021-direct-delta-mush-skinning.md)

- **Compressed direct delta mush costs about the same as plain linear blending on a graphics card, and 2.4 times as much on a processor.** Ninja200: ours 0.79/283 ns, sparse LBS 0.81/116, dense LBS 0.83/189 (GPU/CPU ns per vertex).
  - Quote: "Ninja200 0.79/283 1.8x/3.4x 0.81/116 0.83/189" (Table 3)
  - Feeds: `body-spec: rig_faults.live_correction`
- **With 200 to 1,000 virtual bones the compressed delta mush stays within 0.073 to 0.250 cm RMS of the full method.** Generic200 0.250 cm; Generic500 0.130 cm; Generic1K 0.073 cm.
  - Quote: "Generic200 200 0.250 cm; Generic500 500 0.130 cm; Generic1K 1000 0.073 cm" (Table 1)
  - Feeds: `body-spec: rig_faults.live_correction`
- **Direct delta mush lessens collapse and swelling at joints but keeps volume on a twist only up to a point.** no number.
  - Quote: "DDM can produce the same deformations as the original DM, in which collapsing and bulging issues are diminished." (section 7.7 and introduction)
  - Feeds: `body-spec: rig_faults.live_correction`

### Lee 2024: SurFhead: Affine Rig Blending for Geometrically Accurate 2D Gaussian Surfel Head Avatars

[Paper page](../research/papers/lee-2024-surfhead-affine-rig-blending.md)

- **Blobs that only turn and scale evenly deform wrongly in extreme poses; stretch and shear are added by splitting the local deformation into a turn part and a stretch part and blending each separately.** surface normal score 0.832 vs 0.716 (self reenactment).
  - Quote: "JBS improves on LBS by using Polar Decomposition to separately blend rotation and stretch/shear transformations." (Abstract, section 2.3, Table 2)
  - Feeds: `body-spec: rig_faults.blobs_turn_wrongly`

### Lewis 2000: Pose Space Deformation: A Unified Approach to Shape Interpolation and Skeleton-Driven Deformation

[Paper page](../research/papers/lewis-2000-pose-space-deformation-unified.md)

- **Plain linear blending shrinks a twisted forearm and the arm closes to nothing as twist nears 180 degrees.** 180 degrees.
  - Quote: "With a rotation of 180 degrees this line crosses the axis of the arm" (SSD section)
  - Feeds: `body-spec: rig_faults.twist`, `body-spec: how_parts_share.roll_starts_at_the_elbow`
- **Plain linear blending is especially troublesome at the shoulder, because of how far it turns.** no number.
  - Quote: "The shoulder area is especially problematic for SSD due to the large range of rotational movement." (shoulder discussion)
  - Feeds: `body-spec: rig_faults.shoulder`
- **Pose space deformation needs only a few sculpted shapes per surface point, blended by a Gaussian falloff the artist sets.** n between 1 and 10 poses.
  - Quote: "Typically n will be between 1 and 10, say" (PSD section)
  - Feeds: `body-spec: rig_faults.shoulder`

### Li 2024: Animatable Gaussians: Learning Pose-dependent Gaussian Maps for High-fidelity Human Avatar Modeling

[Paper page](../research/papers/li-2024-animatable-gaussians-learning-pose.md)

- **For loose garments the bone weights are spread from the body surface outward through the whole volume, then read at the garment surface.** no number.
  - Quote: "diffusing the weights from the SMPL surface throughout the whole 3D volume along the surface normal" (section 3.3)
  - Feeds: `body-spec: rig_faults.weights_for_blobs`
- **Anything not driven by a joint, such as hair, is not moved by this kind of rig.** no number.
  - Quote: "Our method cannot model the physical motion of components that are not driven by the body joints, e.g., the hairs" (Appendix E)
  - Feeds: `body-spec: rig_faults.weights_for_blobs`

### Liu 2024: From Skin Movement to Wearable Robotics: The Case of Robotic Gloves

[Paper page](../research/papers/liu-2024-skin-movement-wearable-robotics.md)

- **Skin over the back of the fingers' middle joints stretches 45 percent on average in full bend.** 45.0% average.
  - Quote: "Notably, the skin covering the IP/PIP joint is stretched by an average of 45.0% during finger flexion." (Results)
  - Feeds: `body-spec: skin_over_joints.finger_back_stretch`

### Macklin 2019: Small Steps in Physics Simulation

[Paper page](../research/papers/macklin-2019-small-steps-physics-simulation.md)

- **For the same cost, 30 small steps with one solver pass each kept a 150,000 point cloth from stretching where 1 step with 30 passes did not.** 30 substeps x 1 iteration 13.5 ms/frame vs 1 x 30 12.4 ms/frame; 150k particles, 896k springs.
  - Quote: "With 30 substeps, each performing only 1 XPBD iteration the simulation takes 13.5ms/frame but shows significantly less stretching" (Figure 1 caption)
  - Feeds: `body-spec: clothes.solver_steps`
- **A small hanging cloth with stiffness 10^7 N/m took 2.4 ms a frame with 40 small steps.** k = 10^7 N/m; 40 substeps 2.4 ms; 40 iterations 1.8 ms.
  - Quote: "For the cloth example per-frame simulation time is 1.8ms for XPBD with 40 iterations, 2.4ms for XPBD with 40 substeps" (Section 6.2 and Figure 5 caption)
  - Feeds: `body-spec: clothes.solver_steps`

### Mahnić Naglić 2025: Application of the Aramis Optical 3D Deformations Measuring System in Dynamic Anthropometry

[Paper page](../research/papers/mahnicnaglic-2025-application-aramis-optical-3d.md)

- **In three women, reaching both straight arms forward widened the back at armpit level by 31 to 37 percent, about 11 to 12 cm.** +33.71, +36.93, +30.99 %; +11.88, +11.42, +10.51 cm.
  - Quote: "Šl2 47.12 11.88 33.71 42.34 11.42 36.93 44.42 10.51 30.99" (Results table, Aramis, P2)
  - Feeds: `body-spec: skin_over_joints.upper_back_widens`
- **Across the shoulder blades the same reach widened the back by 15 to 16 percent, 5.1 to 5.4 cm.** +15.32, +16.23, +15.41 %; +5.41, +5.12, +5.42 cm.
  - Quote: "Šl1 40.73 5.41 15.32 36.65 5.12 16.23 40.58 5.42 15.41" (Results table, Aramis, P2)
  - Feeds: `body-spec: skin_over_joints.upper_back_widens`
- **With arms out to the sides the back narrowed 4 to 7 percent across the blades but widened 13 to 17 percent at the armpits.** Sl1 -3.79, -5.49, -7.34 %; Sl2 +16.54, +14.59, +12.71 %.
  - Quote: "Šl1 33.98 -1.34 -3.79 29.80 -1.73 -5.49 32.58 -2.58 -7.34" (Results table, Aramis, P1)
  - Feeds: `body-spec: skin_over_joints.upper_back_widens`

### Maiti 2016: In vivo measurement of skin surface strain and sub-surface layer deformation induced by natural tissue stretching

[Paper page](../research/papers/maiti-2016-vivo-measurement-skin-surface.md)

- **Straightening the elbow from 90 to 180 degrees stretched the inner forearm skin by about 25 percent along the arm and 6 percent across.** Exx 5.6 +/- 1.0, Eyy 23.3 +/- 2.2, Exy 7.6 +/- 1.7, E1 26.1 +/- 2.3 %.
  - Quote: "Mean 5.6 23.3 7.6 26.1 8.4 5.9" (Table 3)
  - Feeds: `body-spec: skin_over_joints.elbow_stretch`
- **From straight to 90 degrees of bend the skin shortened 41 percent on the front of the elbow and stretched 44 percent on the back.** -41% anterior, +44% posterior; principal strain 36 to 60%. (As cited by this paper.)
  - Quote: "varied between 41% in anterior (compressive strain) and 44% in posterior sides (tensile strain)" (Discussion, citing Obropta and Newman 2015)
  - Feeds: `body-spec: skin_over_joints.elbow_stretch`

### Metcalf 2020: Quantifying Soft Tissue Artefacts and Imaging Variability in Motion Capture of the Fingers

[Paper page](../research/papers/metcalf-2020-quantifying-soft-tissue-artefacts.md)

- **Skin over the middle and end finger joints slides about 0.55 mm for every 10 degrees of bend.** PIP 0.053 mm/degree (RMSE 0.894 mm); DIP 0.055 mm/degree (RMSE 0.590 mm).
  - Quote: "both PIP and DIP joint markers typically moved approximately 0.55 mm for each 10 deg of flexion" (Results, Table 1)
  - Feeds: `body-spec: skin_over_joints.finger_slide`

### Neumann 2013: Capture and Statistical Modeling of Arm-Muscle Deformations

[Paper page](../research/papers/neumann-2013-capture-statistical-modeling-arm.md)

- **A model driven by joint angles and load predicted the arm surface to 5.6 to 5.9 mm in curls but 14.7 mm in shoulder spins.** curl low weight 5.57, curl high 5.94, arm rotate 9.33, shoulder spin 14.66 mm.
  - Quote: "curl low weight 5.57 9.29 24.23" (Table 1)
  - Feeds: `body-spec: skin_over_joints.elbow_shape_model_error`

### Pashkevich 2016: Research of some physical and mechanical characteristics of suiting fabrics for designing the clothes

[Paper page](../research/papers/pashkevich-2016-research-some-physical-mechanical.md)

- **Tested suiting fabrics mostly had a bending stiffness of 2,000 to 3,000 micronewton cm2.** 2000 to 3000 µN·cm2 typical; samples 1055 to 9553.
  - Quote: "Rigidity of the tested samples of fabrics ranging from 2000 to 3000 µN.cm2" (Text and Table 3)
  - Feeds: `body-spec: clothes.suiting_example`
- **A light 75 percent wool suiting of 199 g/m2 was 2,004 by 2,002 micronewton cm2 with a drape coefficient of 53 percent.** 199 g/m2, 0.41 mm, 2004 / 2002 µN·cm2, drape 53%.
  - Quote: "Sample 23 75% wool, 25% PA sateen weave 199 0.41 2004 2002 1.0 53" (Table 3)
  - Feeds: `body-spec: clothes.suiting_weight`, `body-spec: clothes.suiting_example`
- **Most suiting samples had a drapeability coefficient of 35 to 50 percent; the same source calls suiting good above 65 and bad below 50.** 35 to 50%; weight 170 to 250 g/m2.
  - Quote: "Drapeability coefficient of the other samples varies on average within 35-50%, indicating the bad drapeability according to the Table 2." (Text and Table 2)
  - Feeds: `body-spec: clothes.suiting_weight`, `body-spec: clothes.suiting_example`

### Patel 2020: TailorNet: Predicting Clothing in 3D as a Function of Human Pose, Shape and Garment Style

[Paper page](../research/papers/patel-2020-tailornet-predicting-clothing-3d.md)

- **A learned shirt model was off by 10.2 to 11.4 mm per point on poses it had not seen, at 1 to 2 ms a frame.** 10.2 mm (new pose), 11.4 mm (new pose and shape); 1 to 2 ms per frame.
  - Quote: "2 / train / test / 10.6 / 10.2; 4 / test / test / 11.6 / 11.4" (Table 3 and Section 6.4)
  - Feeds: `body-spec: clothes.learned_cloth`
- **Averaging many examples irons out the fine wrinkles.** no number.
  - Quote: "Our hypothesis is that (even non-linear) combinations of examples smooth out high frequency components" (Abstract and Section 4.4)
  - Feeds: `body-spec: clothes.folds_need_more_than_joints`

### Santesteban 2022: SNUG: Self-Supervised Neural Dynamic Garments

[Paper page](../research/papers/santesteban-2022-snug-self-supervised-neural.md)

- **A learned shirt used cotton values: 0.47 mm thick, 426 kg/m3, bending 3.96e-5, and a 2 mm collision gap, at 2.2 ms a frame.** thickness 0.47 mm; density 426 kg/m3; Lame 20.9 and 11.1; k_bending 3.96e-5; k_collision 250; margin 2 mm; 2.2 ms.
  - Quote: "real measurements of the thickness and density of 100% cotton fabric (0.47 mm and 426 kg/m3 respectively)" (Implementation details)
  - Feeds: `body-spec: clothes.cotton_shirt_settings`
- **On the same test SNUG took 2.2 ms a frame and TailorNet 10.1 ms.** 2.2 ms, 19 MB; TailorNet 10.1 ms, 2114 MB; Santesteban 2.5 ms, 109 MB.
  - Quote: "SNUG (Ours) 0 h 2 h 2.2 ms 19 MB; TailorNet 29 h 6.5 h 10.1 ms 2114 MB; Santesteban 180 h 17 h 2.5 ms 109 MB" (Table 3)
  - Feeds: `body-spec: clothes.learned_cloth`

### Sasaki 2024: PBDyG: Position Based Dynamic Gaussians for Motion-Aware Clothed Human Avatars

[Paper page](../research/papers/sasaki-2024-pbdyg-position-based-dynamic.md)

- **Moving clothing blobs by position based physics used 10 small steps per video frame.** 10 substeps per frame.
  - Quote: "we divide each frame into 10 substeps and perform PBD at each substep" (Section 4, also 3.3)
  - Feeds: `body-spec: clothes.solver_steps`

### Toothman 2019: Spring Rigs for Skinning

[Paper page](../research/papers/toothman-2019-spring-rigs-skinning.md)

- **Linear blending narrows a bent joint (macaroni elbow) while dual quaternions swell it.** no number.
  - Quote: "LBS will create a narrowing of the mesh, known colloquially as “macaroni elbow", while DQS creates a bulge." (Introduction or background)
  - Feeds: `body-spec: rig_faults.bend`
- **Candy wrapper collapse is worst at a 180 degree twist, where a point lands on the opposite side of the bone.** 180 degrees.
  - Quote: "It peaks at 180 degrees when rotating a vertex in the child frame transforms it to be on the opposite side" (Background)
  - Feeds: `body-spec: rig_faults.twist`
- **A spring correction pass on an 85 bone, 10,774 point person cost 0.42 ms at 25 rounds and 0.84 ms at 50; plain linear blending under 0.01 ms.** I=25: 0.42 ms; I=50: 0.84 ms; I=100: 1.50 ms; LBS < 0.01 ms.
  - Quote: "Human 85 10774 21204 0.42 0.84 1.50" (Timing table)
  - Feeds: `body-spec: rig_faults.live_correction`
- **Settings printed for the spring correction: fixed time step 1/30 s, at most 50 rounds, 6 rounds of projection and smoothing, spring constant 1.** dt 1/30 s; max 50 iterations; 6 iterations; k = 1.
  - Quote: "In practice, we use 6 iterations of projection and smoothing." (Implementation)
  - Feeds: `body-spec: rig_faults.live_correction`

### Vaillant 2013: Implicit Skinning: Real-Time Skin Deformation with Contact Modeling

[Paper page](../research/papers/vaillant-2013-implicit-skinning-real-time.md)

- **Implicit skinning (volume kept, skin contact in the fold) ran at 37 frames a second on a 31,750 point hand where linear blending ran at 95.** 95 fps LBS; 37 fps contact; 35 fps contact plus bulge.
  - Quote: "linear blending at 95 fps; contact in the fold at 37 fps; with an additional bulge at 35 fps" (Figure 1 caption; Table 1)
  - Feeds: `body-spec: rig_faults.live_correction`
- **Implicit skinning can flicker over time in folds.** no number.
  - Quote: "the solution might be subject to flickering" (Time independence section)
  - Feeds: `body-spec: rig_faults.live_correction`

### Wang 2010: Example-Based Wrinkle Synthesis for Clothing Animation

[Paper page](../research/papers/wang-2010-example-based-wrinkle-synthesis.md)

- **Wrinkles at a sleeve depend mainly on the nearest joint, and at the elbow they form mostly on the inner side.** no number.
  - Quote: "clothing wrinkles are primarily affected by the nearest joints" (Abstract; Section 3.3.1)
  - Feeds: `body-spec: clothes.folds_follow_nearest_joint`
- **Each joint can be handled on its own: moving one arm hardly changes the other sleeve.** no number.
  - Quote: "movement of the left arm typically has negligible effect on the right sleeve." (Introduction)
  - Feeds: `body-spec: clothes.folds_follow_nearest_joint`
- **Looking up stored wrinkles by joint angle on top of a coarse 600 to 800 point cloth ran near 12 frames a second in 2010 and stood in for a 25,000 point simulation needing 2 to 3 minutes a frame.** 638 vertex coarse mesh; 25k vertex shirt; 0.084 s per frame (11.9 FPS); elbow 14 samples, shoulder 3x6x7.
  - Quote: "runs at 0.084 seconds per frame (11.9 FPS)" (Figures 2 and 4, Section 3.2)
  - Feeds: `body-spec: rig_faults.shoulder`, `body-spec: clothes.folds_follow_nearest_joint`

### Wang 2011: Data-Driven Elastic Models for Cloth: Modeling and Measurement

[Paper page](../research/papers/wang-2011-data-driven-elastic-models.md)

- **Everyday jacket like cloths weigh 0.22 to 0.32 kg/m2: ponte 0.284, denim 0.324.** 0.113 to 0.324 kg/m2.
  - Quote: "Density (kg/m2) 0.187 0.324 0.204 0.113 0.220" (Table 1)
  - Feeds: `body-spec: clothes.suiting_weight`
- **A leading cloth measurement paper set damping and friction by hand because they had not been measured.** no number.
  - Quote: "we manually select damping and friction parameters to produce desired dynamic effects" (Simulation section)
  - Feeds: `body-spec: clothes.damping_and_air_drag`

### Wang 2016: Monitoring elbow isometric contraction by novel wearable fabric sensing device

[Paper page](../research/papers/wang-2016-monitoring-elbow-isometric-contraction.md)

- **Upper arm girth grew by at least 1.5 percent in seven of eight men pushing hard with the elbow straight.** max limb girth strain at 0 degrees: 0.4% in one man, > 1.5% in the others.
  - Quote: "For 0 deg position in isometric contraction, the max LCS measured is 0.4% for subject 3, while for other subjects it is higher than 1.5%." (Sections 5.2 and 2.3)
  - Feeds: `body-spec: skin_over_joints.upper_arm_girth_in_effort`

### Warner 2025: The effect of elastic deformation and rigid displacement soft tissue artefact on glenohumeral axial rotation

[Paper page](../research/papers/warner-2025-effect-elastic-deformation-rigid.md)

- **A cluster of markers over the whole upper arm read 76.0 degrees of twist where the forearm reference read 124.7.** 76.0 +/- 14.7 vs 124.7 +/- 18.3 degrees.
  - Quote: "underestimated when utilising H1 (76.0◦ ± 14.7) compared to H2 (124.7◦ ± 18.3)" (Results)
  - Feeds: `body-spec: forearm.upper_arm_roll_share`
- **Markers only near the elbow read 98.5 of 124.4 degrees, so twist reaching the skin grows toward the elbow.** 98.5 +/- 16.1 vs 124.4 +/- 18.6 degrees.
  - Quote: "underestimated the range of axial rotation (98.5◦ ± 16.1) compared to H2 (124.4◦ ± 18.6)" (Results)
  - Feeds: `body-spec: forearm.upper_arm_roll_share`
- **Skin at the top of the upper arm slid 17.0 to 19.5 mm one way and at the bottom 16.9 to 22.9 mm the other way.** proximal 17.0 +/- 3.2 and 19.5 +/- 4.3 mm; distal 22.9 +/- 4.7 and 16.9 +/- 3.4 mm.
  - Quote: "the most proximal anterior marker moved 17.0 mm ± 3.2 laterally" (Results)
  - Feeds: `body-spec: skin_over_joints.upper_arm_skin_lag`

### Yoshida 2022: Three-Dimensional Quantitative Evaluation of the Scapular Skin Marker Movements in the Upright Posture

[Paper page](../research/papers/yoshida-2022-three-dimensional-quantitative-evaluation.md)

- **Between arms down and arms raised the skin slid 30.4 mm over the shoulder tip corner, 53.1 mm over the inner end of the spine of the blade and 70.0 mm over its lower tip.** AA 30.4 (IQR 25.9 to 33.2), TS 53.1 (46.1 to 56.8), AI 70.0 (57.8 to 73.9) mm.
  - Quote: "30.4 (IQR 25.9-33.2) mm for AA, 53.1 (IQR 46.1-56.8) mm for TS, and 70.0 (IQR 57.8-73.9) mm for AI" (Results)
  - Feeds: `body-spec: skin_over_joints.shoulder_blade_slides_under`

### Zioulis 2025: On the Skinning of Gaussian Avatars

[Paper page](../research/papers/zioulis-2025-skinning-gaussian-avatars.md)

- **Blending bone matrices linearly gives blobs turns that are not true rotations; the fault is worse for blob direction than for blob position.** no number.
  - Quote: "linearly blended transforms do not produce valid rotations" (text)
  - Feeds: `body-spec: rig_faults.blobs_turn_wrongly`
- **Replacing the blended matrix with a weighted quaternion average raised PSNR slightly and needed fewer blobs.** male-4: 77,504 to 63,057 splats, PSNR 28.26 to 28.36; female-4: 57,092 to 45,704, 29.26 to 29.46.
  - Quote: "male-4 / Original / 28.26 / 0.8712 / 0.0900 / 77504; Skinned / 28.36 / 0.9724 / 0.0896 / 63057" (Table 3 (Casual set))
  - Feeds: `body-spec: rig_faults.blobs_turn_wrongly`
- **Six skinned blob avatars at once ran above 200 frames a second on a laptop graphics card.** over 200 FPS, 6 avatars, 3080 Ti mobile.
  - Quote: "which achieves over 200 FPS rendering rates for 6 simultaneous avatars on a laptop GPU (3080 Ti mobile)." (text)
  - Feeds: `body-spec: rig_faults.blobs_turn_wrongly`

## Background

### Jacobson 2011: Stretchable and Twistable Bones for Skeletal Subspace Deformation

[Paper page](../research/papers/jacobson-2011-stretchable-twistable-bones-skeletal.md)

- **Adding one extra number per bone and point lets a bone twist and stretch along its length without changing the rig.** one extra scalar weight per bone. (Abstract only.)
  - Quote: "Our method needs only an extra scalar weight function per bone, which can be painted manually or computed automatically." (Abstract on the page)

### Kavan 2012: Elasticity-Inspired Deformers for Character Articulation

[Paper page](../research/papers/kavan-2012-elasticity-inspired-deformers-character.md)

- **Preparing the elasticity inspired weights for a 45,659 point female took 6 minutes, once.** Female 45,659 verts: total 6 min; Male 16,093: 20 min.
  - Quote: "Female 45,659 91,208 20,425 11s 12s 6min" (Table 1)

### Kulesh 2015: Avoidance of external fixation pin induced rotational stiffness in the forearm

[Paper page](../research/papers/kulesh-2015-avoidance-external-fixation-pin.md)

- **Skin moves further over the bone than fascia or muscle does.** no number.
  - Quote: "It was found that in rotation the skin moved a greater amount than fascia and muscles." (Results)

### Li 2024: Animatable Gaussians: Learning Pose-dependent Gaussian Maps for High-fidelity Human Avatar Modeling

[Paper page](../research/papers/li-2024-animatable-gaussians-learning-pose.md)

- **Pose dependent corrections were stored as front and back pictures of blobs, 1024 by 1024, one blob per pixel.** position map 512x512; Gaussian maps 1024x1024; 10 FPS on RTX 3090.
  - Quote: "we define every pixel within the template mask as a 3D Gaussian; the resolution of the output Gaussian maps is 1024×1024" (section 3.3, Appendix A, Table 3)
