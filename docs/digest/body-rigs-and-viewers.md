# Body rigs and what viewers notice

Parts taken from each paper: the numbers, a short quote, and the value in `body-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the body spec

### Adkins 2022: How Important are Detailed Hand Motions for Communication for a Virtual Character Through the Lens of Charades?

[Paper page](../research/papers/adkins-2022-how-important-detailed-hand.md)

- **When hands had no true motion (frozen, passive or random), viewers understood the character much less.** mean comprehension over all conditions 0.55 on 0 to 1.
  - Quote: "the No Motion Data conditions performed significantly worse than the Partial and Full Motion Data conditions" (Alteration experiment)
  - Feeds: `body-spec: viewers.still_hands_are_worst`
- **Hands with reduced, smoothed, popping or jittery motion still carried the meaning.** no significant loss.
  - Quote: "The hand motion data in our Partial Data conditions was sufficient to understand the meaning of our clips" (Alteration experiment)
  - Feeds: `body-spec: viewers.still_hands_are_worst`
- **Even slight shaking of the hands made the motion look less natural.** lowest tested shake, printed as variance: 0.667 degrees; medium 1.32; high 2.67.
  - Quote: "JitterLow was only rated significantly worse than Original for Naturalness." (Intensity experiment)
  - Feeds: `body-spec: viewers.hand_jitter`, `body-spec: how_parts_share.drift_not_shake`
- **In a headset, viewers ranked true hands most comfortable and frozen and shaking hands least.** order of 8 conditions.
  - Quote: "Original (most comfortable), Popping, Smooth, Reduced, Random, Passive, Static, Jitter (least comfortable)." (VR rank)
  - Feeds: `body-spec: viewers.still_hands_are_worst`

### Adkins 2023: How Important are Detailed Hand Motions for Communication for a Virtual Character Through the Lens of Charades?

[Paper page](../research/papers/adkins-2023-how-important-detailed-hand.md)

- **Characters with frozen hands were liked least of all; smoothed hands were judged as well as the true ones.** wins minus losses: Original 12, Reduced 7, Jitter 3, Popping 5, Smooth 13, Passive -5, Random -9, Static -26.
  - Quote: "Original 12, Reduced 7, Jitter 3, Popping 5, Smooth 13, Passive -5, Random -9, Static -26" (section 4.3, Experiment 1, perception of the character)
  - Feeds: `body-spec: viewers.still_hands_are_worst`, `body-spec: how_parts_share.drift_not_shake`
- **Errors from fewer tracking points were seen in only one of nine actions in the 2012 study.** 1 of 9 actions. (As cited by this paper.)
  - Quote: "only detected at a significant rate for one out of nine different actions" (related work, citing Hoyet et al. 2012)
  - Feeds: `body-spec: viewers.finger_delay`

### Adobe 2021: Mixamo FAQ / Creative Cloud

[Paper page](../research/papers/adobe-2021-mixamo-faq-creative-cloud.md)

- **Adobe says Mixamo characters and movements may be used royalty free, also commercially.** royalty free, commercial allowed.
  - Quote: "You can use both characters and animations royalty free for personal, commercial, and non-profit projects including:" (FAQ)
  - Feeds: `body-spec: rigs.recorded_motion`

### Alcon 2013: Influence of Dynamic Wrinkles on the Perceived Realism of Real-Time Character Animation

[Paper page](../research/papers/alcon-2013-influence-dynamic-wrinkles-perceived.md)

- **Clothes with folds that move look more real than the same clothes without them.** F(1,59) = 5.617, p < 0.05; second experiment F(1,59) = 18.43, p < 0.001.
  - Quote: "animations with dynamic wrinkles are much more realistic than animations without those wrinkles" (Results and conclusion)
  - Feeds: `body-spec: clothes.viewers_see_moving_folds`
- **Moving folds helped more on white tops than on black, and slow belly motion looked most real.** texture F(5,295) = 11.02, p < 0.001; movement F(2,118) = 7.17, p < 0.001.
  - Quote: "on the white top, the presence or absence of dynamic wrinkles makes a huge difference" (Results, texture and movement effects)
  - Feeds: `body-spec: clothes.viewers_see_moving_folds`

### Atxa Landa 2025: Evaluating Idle Animation Believability: a User Perspective

[Paper page](../research/papers/atxalanda-2025-evaluating-idle-animation-believability.md)

- **People cannot tell natural standing-still movement from acted standing-still movement.** real called real 53.7%; acted called acted 46.1%; p = 0.8949.
  - Quote: "Among real animations, the proportions of the answers were 0.537 and 0.463 for real and acted, respectively." (user study 1, 123 participants)
  - Feeds: `body-spec: viewers.idle`
- **People can tell hand-animated idle movement from recorded movement, though not by much.** recorded right 62.7%; handmade right 61.8%; p = 1.7825e-44.
  - Quote: "Among handmade videos, the proportions were 0.382 and 0.618 for recorded and handmade animations, respectively." (user study 2, 114 participants)
  - Feeds: `body-spec: viewers.idle`

### Author not shown no year: bevy_vrm1 0.6.2, humanoid_bone.rs

[Paper page](../research/papers/authornotshown-undated-bevy-vrm1-0-6.md)

- **VRM lists 55 human bones, 30 of them in the fingers, 15 a hand.** 55 bones; 30 finger; thumb: metacarpal, proximal, distal; other fingers: proximal, intermediate, distal.
  - Quote: "LeftThumbMetacarpal, LeftThumbProximal, LeftThumbDistal" (insert_bone! list)
  - Feeds: `body-spec: rigs.standard_skeleton`

### Brégier 2025: Human Mesh Modeling for Anny Body

[Paper page](../research/papers/bregier-2025-human-mesh-modeling-anny.md)

- **The Anny body has a 163-bone rig and 13,718 points including tongue and eyes.** 163 bones; 13,718 vertices; 13,710 quads.
  - Quote: "The base mesh of Anny is composed of 13,718 vertices and 13,710 quadrilateral faces (including tongue and eyes)" (Model section)
  - Feeds: `body-spec: rigs.models`
- **Anny is shaped with plain sliders from 0 to 1, such as age, height, weight, muscle and proportions.** range 0 to 1; 267 phenotype parameters, 6 main ones.
  - Quote: "Each parameter (e.g., age, height, weight, muscle, proportions) is defined in the continuous range [0,1]" (Model and experiments)
  - Feeds: `body-spec: rigs.models`
- **Anny matches body scans to within 2.4 mm on average.** 2.4 mm point to mesh.
  - Quote: "Anny approximates 3D points of the scans with an average point to mesh error of 2.4mm" (Scan fitting)
  - Feeds: `body-spec: rigs.models`
- **Anny, model and code, is under Apache 2.0, which allows commercial use.** Apache 2.0.
  - Quote: "The Anny body model and its code are released under the Apache 2.0 license" (Text)
  - Feeds: `body-spec: rigs.models`

### Ennis 2010: Seeing is believing: body motion dominates in multisensory conversations

[Paper page](../research/papers/ennis-2010-seeing-believing-body-motion.md)

- **In conversations, viewers notice bodies out of step with each other more than a gesture paired with the wrong voice.** no number in the abstract. (Abstract only.)
  - Quote: "participants are more sensitive to visual desynchronization of body motions, than to mismatches between the characters' gestures and their voices" (Abstract)
  - Feeds: `body-spec: viewers.body_must_belong`

### Epic Games 2025: MetaHuman Licence

[Paper page](../research/papers/epicgames-2025-metahuman-licence.md)

- **Epic says MetaHumans can be used in any engine, free below 1 million US dollars revenue.** under $1 million USD revenue.
  - Quote: "meaning it's free to use for anyone making under $1 million USD in revenue" (Licence page)
  - Feeds: `body-spec: rigs.recorded_motion`

### Ferguson 2025: MHR: Momentum Human Rig

[Paper page](../research/papers/ferguson-2025-mhr-momentum-human-rig.md)

- **Meta's MHR body has 127 joints driven by 204 numbers.** 127 joints; 204 parameters.
  - Quote: "It contains nj = 127 joints, parametrized with 204 pose parameters" (Skeleton section)
  - Feeds: `body-spec: rigs.models`
- **Of the MHR controls, 136 move the body and 68 set bone lengths and the skeleton.** 136 pose + 68 skeleton.
  - Quote: "We split the 204 parameters into npose = 136 pose parameters and nskel = 68 skeleton transformation parameters" (Skeleton section)
  - Feeds: `body-spec: rigs.models`
- **MHR comes in several point densities; 18,439 is the one nearest to 20,000 points.** 73639, 18439, 10661, 4899, 2461, 971, 595 vertices.
  - Quote: "with 73639, 18439, 10661, 4899, 2461, 971 and 595 vertices." (text)
  - Feeds: `body-spec: rigs.models`
- **MHR shape is split by body part, with few numbers for the hands.** 20 body, 20 head, 5 hand components.
  - Quote: "(20 body, 20 head and 5 hand components)" (Identity section)
  - Feeds: `body-spec: rigs.models`
- **MHR has 72 face shapes made by an artist.** 72 expressions.
  - Quote: "These 72 expressions were sculpted by an artist." (Expression section)
  - Feeds: `body-spec: rigs.models`
- **MHR adds extra twist joints along the limbs, each taking a fraction of the main joint turn, to stop the arm pinching like a sweet wrapper.** no fraction given.
  - Quote: "by activating supplemental twist joints in the limbs by fractions" (text)
  - Feeds: `body-spec: rig_faults.twist`, `body-spec: how_parts_share.roll_starts_at_the_elbow`
- **MHR bends the spine with two overlapping controls, one lower and one upper.** 2 overlapping parameters.
  - Quote: "MHR parameterizes spine bending with two overlapping parameters for the upper and lower spine." (text)
  - Feeds: `body-spec: rigs.spine_and_shoulder`
- **In MHR the elbow turns about one axis only.** 1 axis.
  - Quote: "such as the elbow, should only allow rotation around a single axis." (text)
  - Feeds: `body-spec: rigs.elbow_and_forearm`
- **Each MHR point follows 4 joints, or 8 at the densest level.** 4 influences (LOD 1 to 4), 8 (LOD 0).
  - Quote: "MHR uses 4 joint influences per vertex for LoDs 1 to 4 , and 8 joint influences per vertex for LoD 0." (Skinning section)
  - Feeds: `body-spec: rig_faults.joints_per_point`
- **MHR learned its shape fixes for bent joints from 26,000 scans, half of them hands.** 13000 full body + 13000 hand scans.
  - Quote: "We train pose correctives on 26000 scans (13000 full body, 13000 hand scans) at LOD1" (Training)
  - Feeds: `body-spec: rig_faults.shoulder`

### Ferguson 2025: MHR: Momentum Human Rig

[Paper page](../research/papers/ferguson-2025-mhr-momentum-human-rig-2.md)

- **MHR is under Apache 2.0, a licence that allows commercial use.** Apache 2.0.
  - Quote: "MHR is licensed under the Apache Software License 2.0, as found in the LICENSE file." (README)
  - Feeds: `body-spec: rigs.models`

### Ferstl 2018: Trinity Speech Gesture Dataset (paper: Investigating the use of recurrent motion modelling for speech gesture generation)

[Paper page](../research/papers/ferstl-2018-trinity-speech-gesture-dataset.md)

- **The Trinity speech and gesture data may be used only for non-commercial research.** non-commercial.
  - Quote: "to use the Licensed Rights solely for non-commercial research into speech gesture during the Term." (Licence terms)
  - Feeds: `body-spec: rigs.recorded_motion`

### Ferstl 2020: Understanding the Predictability of Gesture Parameters from Speech and their Perceptual Importance

[Paper page](../research/papers/ferstl-2020-understanding-predictability-gesture-parameters.md)

- **Any change to a real gesture, bigger, smaller, faster, slower, wider or more open, made it fit the speech less well.** p < 0.001 for all changes.
  - Quote: "All modification conditions were rated significantly lower than the no modification condition (all p<0.001, Bonferroni corrected with n=55)." (perception results)
  - Feeds: `body-spec: viewers.edited_gestures`
- **Opening the hand more than the speaker did was the change viewers disliked most.** lowest of all, all p < 0.05; closed more beat opened more, p < 0.001.
  - Quote: "Increasing hand opening received the lowest rating compared to all other conditions (all p<.05)." (perception results)
  - Feeds: `body-spec: viewers.edited_gestures`
- **Making gestures smaller hurt more than making them bigger; faster and slower hurt about equally.** smaller worse than bigger, p < 0.05.
  - Quote: "Decreasing gesture size was rated significantly worse than increasing (p<.05)." (perception results)
  - Feeds: `body-spec: viewers.edited_gestures`

### Ferstl 2021: Evaluating Study Design and Strategies for Mitigating the Impact of Hand Tracking Loss

[Paper page](../research/papers/ferstl-2021-evaluating-study-design-strategies.md)

- **A hand that freezes where tracking was lost is a fault viewers plainly see.** mean 5.16 (SD 1.98) on a 7-point scale; z = 29.33, p < 2e-16.
  - Quote: "and for full error, the mean was 5.16 (SD 1.98)" (Section 4.1)
  - Feeds: `body-spec: viewers.still_hands_are_worst`

### Ghorbani 2022: ZeroEGGS: Zero-shot Example-based Gesture Generation from Speech

[Paper page](../research/papers/ghorbani-2022-zeroeggs-zero-shot-example.md)

- **The ZeroEGGS actress was captured at 60 frames a second on a 75-joint skeleton with hands and fingers.** 75 joints; 60 fps; 135 min; 19 styles.
  - Quote: "represented animation data via a skeleton of j = 75 joints, including hands and fingers." (Dataset section)
  - Feeds: `body-spec: rigs.standard_skeleton`
- **Even a good learned system was still clearly less natural than the recorded actress.** p < .001 for all comparisons with real motion.
  - Quote: "GT performed best across each measure, as expected (p < .001 for all pairwise comparisons with GT)." (User study results)
  - Feeds: `body-spec: viewers.real_motion_score`

### Ghorbani 2023: ZeroEGGS: Zero-shot Example-based Gesture Generation from Speech

[Paper page](../research/papers/ghorbani-2023-zeroeggs-zero-shot-example.md)

- **ZeroEGGS holds 134.65 minutes of one English-speaking actress in 19 styles, one of them called Still.** 134.65 min; 67 sequences; 19 styles; Neutral 11.13 min; Still 5.33 min.
  - Quote: "ZEGGS dataset contains 67 sequences of monologues performed by a female actor speaking in English and covers 19 different motion styles." (README, dataset section and style table)
  - Feeds: `body-spec: rigs.recorded_motion`

### Giorgolo 2008: Perception of 'Speech-and-Gesture' Integration

[Paper page](../research/papers/giorgolo-2008-perception-speech-gesture-integration.md)

- **Viewers accepted real gestures shifted by a quarter second and noticed shifts of half a second.** 250 ms not significant; 500 ms or more highly significant.
  - Quote: "a difference between of 250 milliseconds is not significant for the response recorded" (Results)
  - Feeds: `body-spec: viewers.gesture_timing`
- **The accepted range around true timing is about half a second wide in all.** 500 ms total, centred near 0.
  - Quote: "the delays that present a preference above the chance level are concentrated around the 0ms delay and span in total 500ms" (Results)
  - Feeds: `body-spec: viewers.gesture_timing`

### Google no year: MediaPipe Hands documentation (paper listed: MediaPipe Hands: On-device Real-time Hand Tracking)

[Paper page](../research/papers/google-undated-mediapipe-hands-documentation-paper.md)

- **MediaPipe finds 21 points on a hand.** 21 points; about 30K annotated real images.
  - Quote: "we have manually annotated ~30K real-world images with 21 3D coordinates" (Hand landmark model)
  - Feeds: `body-spec: rigs.hand_joints`

### Goregaokar 2026: WebXR Hand Input Module - Level 1

[Paper page](../research/papers/goregaokar-2026-webxr-hand-input-module.md)

- **The web standard hand has 25 joints: the wrist, 4 on the thumb and 5 on each finger, tips included.** 25 = 1 wrist + 4 thumb + 4 x 5 fingers.
  - Quote: "The size attribute MUST return the number 25." (XRHand interface and joint table)
  - Feeds: `body-spec: rigs.hand_joints`

### Hirose 2020: Integrated jerk as an indicator of affinity for artificial agent kinematics: laptop and virtual reality experiments involving index finger motion during two-digit grasping

[Paper page](../research/papers/hirose-2020-integrated-jerk-as-indicator.md)

- **Finger motion as rough as a real finger ranked first, but not reliably above perfectly smooth motion.** human jerk 0.50e5 deg/s3; minimum-jerk path 0.20e5 deg/s3; human roughness = SD 0.5.
  - Quote: "subjects did not necessarily prefer the maximally smooth, minimum jerk trajectory to slightly rougher kinematics" (Results, Experiments 1 and 2)
  - Feeds: `body-spec: viewers.hand_jitter`
- **In a headset, viewers preferred anything from perfectly smooth up to four times human roughness over still rougher motion.** SD 0.5 to 2.0 natural; no preference from SD 2.5.
  - Quote: "subjects overwhelmingly find the minimum jerk trajectory and SD = 0.5 to 2.0 more natural than the kinematic smoothness of SD = 2.5 to 4.0" (Experiment 3 (VR))
  - Feeds: `body-spec: viewers.hand_jitter`

### Hodgins 2010: The saliency of anomalies in animated human characters

[Paper page](../research/papers/hodgins-2010-saliency-anomalies-animated-human.md)

- **Faults in the face stand out more than faults in the body, even large ones.** no numbers in the abstract. (Abstract only.)
  - Quote: "We found that the facial anomalies are particularly salient, even when very significant body animation anomalies are present." (Abstract)
  - Feeds: `body-spec: viewers.face_faults_matter_more`

### Holzbaur 2005: A Model of the Upper Extremity for Simulating Musculoskeletal Surgery and Analyzing Neuromuscular Control

[Paper page](../research/papers/holzbaur-2005-model-upper-extremity-simulating.md)

- **The classic OpenSim arm model uses 15 degrees of freedom for shoulder, elbow, wrist, index finger and thumb.** 15 DoF; 3 shoulder; 4 thumb.
  - Quote: "The model includes 15 degrees of freedom that define the kinematics of the shoulder, elbow, wrist, index finger, and thumb." (text)
  - Feeds: `body-spec: rigs.elbow_and_forearm`
- **In the model the collarbone and shoulder blade follow the height of the raised arm and nothing else.** coupled to humeral elevation only.
  - Quote: "The motions of the clavicle and the scapula in our model vary only with humeral elevation." (text)
  - Feeds: `body-spec: rigs.spine_and_shoulder`, `body-spec: how_parts_share.one_raise_moves_three_parts`
- **The forearm turns about a line from the head of the radius at the elbow to the end of the ulna at the wrist.** axis definition.
  - Quote: "The forearm rotates about an axis that passes through the center of the radial head and the center of the distal ulna." (text)
  - Feeds: `body-spec: rigs.elbow_and_forearm`

### Immersive Web no year: WebXR Input Profiles - Assets

[Paper page](../research/papers/immersiveweb-undated-webxr-input-profiles-assets.md)

- **The WebXR input profiles package of 3D models is under the MIT licence, which allows commercial use.** MIT.
  - Quote: "Assets are available under MIT license in .glTF, or .glb formats." (overview)
  - Feeds: `body-spec: rigs.hand_joints`

### ISO/IEC 2019: Humanoid animation (HAnim) architecture, 4 Concepts

[Paper page](../research/papers/isoiec-2019-humanoid-animation-hanim-architecture.md)

- **The ISO human skeleton standard has 18, 71, 94 or 148 joints depending on the level of detail.** LOA-1 18; LOA-2 71; LOA-3 94; LOA-4 148.
  - Quote: "There are 18 joints and 18 segments; 71 joints and 71 segments; 94 joints and 94 segments; 148 joints and 148 segments" (section 4, levels of articulation)
  - Feeds: `body-spec: rigs.standard_skeleton`

### Itaguchi 2021: Size Perception Bias and Reach-to-Grasp Kinematics: An Exploratory Study on the Virtual Hand With a Consumer Immersive Virtual-Reality Device

[Paper page](../research/papers/itaguchi-2021-size-perception-bias-reach.md)

- **In a headset, people can tell a hand size change of about 3 percent and see true size at 94 to 95 percent.** JND about 0.030; PSE 0.94; sizes 0.75 to 1.17 in 0.02 steps.
  - Quote: "The grand mean of the PSE and that of the JND for the hand size judgment were 0.94 (SD 0.04) and 0.030 (SD 0.002)" (Methods and Results)
  - Feeds: `body-spec: viewers.hand_size`

### Jörg 2010: The perception of finger motions

[Paper page](../research/papers/jorg-2010-perception-finger-motions.md)

- **Finger motion a tenth of a second out of step can be seen.** 0.1 s. (Abstract only.)
  - Quote: "We found that synchronization errors of as little as 0.1s can be detected" (Abstract)
  - Feeds: `body-spec: viewers.finger_delay`
- **Wrong finger motion can change what viewers think is happening even when they do not rate it as worse.** no number. (Abstract only.)
  - Quote: "Errors in finger animations can change the interpretation of a scene even without altering its perceived quality." (Abstract)
  - Feeds: `body-spec: viewers.finger_delay`

### Keller 2025: From Skin to Skeleton: Towards Biomechanically Accurate 3D Digital Humans

[Paper page](../research/papers/keller-2025-skin-skeleton-towards-biomechanically.md)

- **SKEL drives a whole body with 46 biologically plausible degrees of freedom.** 46 DoF; 24 rigid groups of bones.
  - Quote: "the 46 degrees of freedom of the articulated model" (Section 4.2)
  - Feeds: `body-spec: rigs.models`
- **SKEL bends the spine at three places: lower back, chest and neck.** 3 joints.
  - Quote: "Our BSM model's spine is made of 3 such joints, enabling lumbar, thoracic, and cervical bending" (Section 4.2)
  - Feeds: `body-spec: rigs.models`, `body-spec: rigs.spine_and_shoulder`
- **SKEL gives the shoulder blade three movements of its own.** 3 DoF: abduction, elevation, upward rotation.
  - Quote: "The three degrees of freedom are linked to scapula abduction, elevation, and upward rotation" (Section 4.2)
  - Feeds: `body-spec: rigs.models`, `body-spec: rigs.spine_and_shoulder`
- **SKEL turns the forearm with one degree of freedom, separate from the elbow hinge and the wrist.** 1 DoF.
  - Quote: "modeled by a single degree of freedom; which is distinct from the elbow flexion, wrist flexion, and wrist deviation" (Section 4.2)
  - Feeds: `body-spec: rig_faults.twist`, `body-spec: rigs.models`, `body-spec: rigs.elbow_and_forearm`
- **The paper says the SKEL model is available for research purposes.** research purposes.
  - Quote: "The model, code, and data are available for research at" (Abstract)
  - Feeds: `body-spec: rigs.models`

### Kucherenko 2021: A Large, Crowdsourced Evaluation of Gesture Generation Systems on Common Data: The GENEA Challenge 2020

[Paper page](../research/papers/kucherenko-2021-large-crowdsourced-evaluation-gesture.md)

- **In 2020 real motion scored 72 for looking human and the best machine 60, with fingers held still for all.** N 72 (70 to 75), mean 67.6; best SD 60 (57 to 61); text baseline BT 55; worst SA 38.
  - Quote: "N / 72 ∈ [70, 75] / 67.6 ± 1.8 / 81 ∈ [79, 83] / 73.8 ± 1.8" (Table 2)
  - Feeds: `body-spec: viewers.real_motion_score`
- **No machine beat real motion taken from the wrong sentence for fitting the speech.** real 81; mismatched real 56; best machine 50.
  - Quote: "M / 56 ∈ [53, 59] / 53.3 ± 2.0" (Table 2)
  - Feeds: `body-spec: viewers.gesture_fits_speech`

### Kucherenko 2023: GENEA Challenge 2023 Dataset Files

[Paper page](../research/papers/kucherenko-2023-genea-challenge-2023-dataset.md)

- **The GENEA 2023 release of Talking With Hands is under CC BY-NC 4.0, non-commercial.** CC BY NC 4.0.
  - Quote: "The material is available under a CC BY NC 4.0 Attribution-NonCommercial 4.0 International license" (Description)
  - Feeds: `body-spec: rigs.recorded_motion`

### Kucherenko 2023: The GENEA Challenge 2023: A large-scale evaluation of gesture generation models in monadic and dyadic settings

[Paper page](../research/papers/kucherenko-2023-genea-challenge-2023-large.md)

- **Real recorded motion scored a middle value of only 71 out of 100 for looking human; the best machine 69, the worst 9.** NA median 71, mean 68.4; SG 69 / 65.6; SF 65 / 63.6; baselines BD 46, BM 43; SC 9.
  - Quote: "NA 71 ∈ [70, 71] 68.4±1.0" (Table 4 (Median, Mean))
  - Feeds: `body-spec: viewers.real_motion_score`
- **Real gestures were matched to the right speech 73.6 percent of the time, the best machine 61.8; chance is 50.** NA MAS 0.81, 73.6%; SG 0.39, 61.8%; SC -0.02, 49.1%.
  - Quote: "NA 0.81±0.06 73.6% 755 452 185 217 157 1766" (Table 5a (MAS, Pref. matched))
  - Feeds: `body-spec: viewers.gesture_fits_speech`

### Kucherenko 2024: Evaluating gesture generation in a large-scale open challenge: The GENEA Challenge 2022

[Paper page](../research/papers/kucherenko-2024-evaluating-gesture-generation-large.md)

- **A system that stitched recorded clips (motion graph) scored as high as or higher than real motion for looking human.** full body: FSA 71, real 70, baseline 27.5; upper body: USQ 69, real 63, worst 22.
  - Quote: "FSA 71 ∈ [70, 73]; FNA 70 ∈ [69, 71]; FBT 27.5 ∈ [25, 30]; USQ 69 ∈ [68, 70]; UNA 63 ∈ [61, 65]; USL 22 ∈ [20, 25]" (Table 3(a) and 3(b))
  - Feeds: `body-spec: viewers.real_motion_score`
- **For fitting the speech, real motion beat every machine: 74.0 and 75.4 percent against 60.5 and 59.7 at best.** full body: real 74.0%, best 60.5%; upper body: real 75.4%, best 59.7%.
  - Quote: "FNA 74.0 ∈ [70.9, 76.9]; FSH 60.5 ∈ [57.1, 63.8]; UNA 75.4 ∈ [72.5, 78.1]; USQ 59.7 ∈ [56.6, 62.9]" (Table 3(a) and 3(b), percent matched)
  - Feeds: `body-spec: viewers.gesture_fits_speech`

### Lee 2019: Talking With Hands 16.2M: A Large-Scale Dataset of Synchronized Body-Finger Motion and Audio for Conversational Motion Analysis and Synthesis

[Paper page](../research/papers/lee-2019-talking-hands-16-2m.md)

- **Talking With Hands holds 50 hours of two people talking face to face, with fingers, at 90 frames a second.** 50 h; 16.2 million frames; 90 fps; 50 sessions.
  - Quote: "We present a 16.2-million-frame (50-hour) multimodal dataset of two-person face-to-face spontaneous conversations." (Abstract and dataset section)
  - Feeds: `body-spec: rigs.recorded_motion`

### Li 2022: NIMBLE: A Non-rigid Hand Model with Bones and Muscles

[Paper page](../research/papers/li-2022-nimble-non-rigid-hand.md)

- **NIMBLE builds the hand from 20 bones, 7 muscle groups and 19 rotating joints.** 20 bones; 7 muscle groups; 19 joints; 14,970 vertices; 27,106 faces.
  - Quote: "NIMBLE consists of 20 bones as triangular meshes, 7 muscle groups as tetrahedral meshes, and a skin mesh." (Model section)
  - Feeds: `body-spec: rigs.models`
- **In MRI of hand postures, 15, 25 and 30 combined movements cover 83, 92 and 95 percent of the poses.** 15: 83%; 25: 92%; 30: 95%.
  - Quote: "The pose space plot shows that 15, 25, 30 components can express 83%, 92%, 95% of the full space." (Evaluation, compactness)
  - Feeds: `body-spec: rigs.few_hand_controls`

### Li 2022: NIMBLE: A Non-Rigid Hand Model with Bones and Muscles

[Paper page](../research/papers/li-2022-nimble-non-rigid-hand-2.md)

- **The NIMBLE repository names the MIT licence.** MIT.
  - Quote: "MIT license" (repository sidebar and README tabs)
  - Feeds: `body-spec: rigs.models`

### Luo 2012: A Perceptual Study of the Relationship Between Posture and Gesture for Virtual Characters

[Paper page](../research/papers/luo-2012-perceptual-study-relationship-between.md)

- **In mismatched clips, a body motion that carried its own posture-and-gesture moves from another clip looked more made-up than one without them.** F(1,22) = 11.87, p = 0.002.
  - Quote: "ANOVA test shows that this factor makes a significant impact to people's sensitivity to realistic motions (F(1,22)=11.87, p=0.002)" (Experiment 1)
  - Feeds: `body-spec: viewers.body_must_belong`
- **Realism varied with which body motion went under the same gesture and voice.** F(1,15) = 8.68, p = 0.0004; 5-point scale.
  - Quote: "we found the relationship is significant(F(1,15)=8.68, p = 0.0004)" (Experiment 2)
  - Feeds: `body-spec: viewers.body_must_belong`

### Max-Planck-Gesellschaft 2020: MANO licence

[Paper page](../research/papers/maxplanckgesellschaft-2020-mano-licence.md)

- **MANO may be used only for non-commercial research, teaching or art; commercial use is prohibited.** prohibited.
  - Quote: "Any other use, in particular any use for commercial, pornographic, military, or surveillance, purposes is prohibited." (Licence text)
  - Feeds: `body-spec: rigs.models`

### McLean 2025: Embody 3D: A Large-scale Multimodal Motion and Behavior Dataset

[Paper page](../research/papers/mclean-2025-embody-3d-large-scale.md)

- **Embody 3D holds 500 hours of tracked movement from 439 people, with hands and body shape.** 500 h; 439 people; over 54 million frames.
  - Quote: "a multimodal dataset of 500 individual hours of 3D motion data from 439 participants" (Abstract)
  - Feeds: `body-spec: rigs.recorded_motion`

### Meta 2025: Momentum Human Rig (MHR), repository documentation

[Paper page](../research/papers/meta-2025-momentum-human-rig-mhr.md)

- **MHR takes 45 shape numbers, 204 pose numbers and 72 expression numbers.** 45 + 204 + 72.
  - Quote: "identity_coeffs = 0.8 * torch.randn(batch_size, 45) # Identity" (Example code)
  - Feeds: `body-spec: rigs.models`

### Neff 2010: Evaluating the Effect of Gesture and Language on Personality Perception in Conversational Agents

[Paper page](../research/papers/neff-2010-evaluating-effect-gesture-language.md)

- **Doubling the number of gestures made the character look more outgoing.** rate F = 17.1, df = 1, p < .001; gesture style F = 3.5, df = 3, p = .015.
  - Quote: "A one-way ANOVA of gesture rate on TIPI-extraversion is significant (p < .001, F = 17.1, df =1) confirming Hypothesis 2." (Results)
  - Feeds: `body-spec: viewers.hand_shape_and_manner`

### Nirme 2020: Motion capture-based animated characters for the study of speech-gesture integration

[Paper page](../research/papers/nirme-2020-motion-capture-based-animated.md)

- **Moving strokes half a second early or late did not make an animated speaker look less natural.** 0.5 s either way had no effect, as long as the stroke still fell on some speech.
  - Quote: "shifting target strokes 500 ms in either direction has no impact on how natural (humanlike)" (Results and discussion)
  - Feeds: `body-spec: viewers.gesture_timing`
- **What did hurt was a gesture stroke landing on a pause in the speech.** significant negative effect.
  - Quote: "we did find a significant negative effect of strokes overlapping with pauses" (Results)
  - Feeds: `body-spec: viewers.gesture_timing`, `body-spec: how_parts_share.talk_owns_the_hands`
- **Asked directly, viewers accepted 600 ms shifts in 60 percent of trials.** 600 ms; 60%. (As cited by this paper.)
  - Quote: "shifts of 600 ms being tolerated in 60% of the trials" (Introduction, citing Kirchhof 2014)
  - Feeds: `body-spec: viewers.gesture_timing`
- **Late beat gestures are easy to spot from 200 ms.** 200 ms. (As cited by this paper.)
  - Quote: "delayed beat gestures were easy to spot (even with delays as brief as 200 ms)" (Introduction, citing Leonard and Cummins 2011)
  - Feeds: `body-spec: viewers.gesture_timing`

### Osman 2022: SUPR: A Sparse Unified Part-Based Human Representation

[Paper page](../research/papers/osman-2022-supr-sparse-unified-part.md)

- **SUPR keeps the SMPL-X surface but has 75 joints, more of them in the feet.** 10,475 vertices; 75 joints.
  - Quote: "The template mesh contains N=10,475 vertices and K=75 joints." (model section)
  - Feeds: `body-spec: rigs.models`

### Osman 2022: SUPR: A Sparse Unified Part-Based Human Body Model

[Paper page](../research/papers/osman-2022-supr-sparse-unified-part-2.md)

- **SUPR may be used for non-commercial research only.** non-commercial.
  - Quote: "Software Copyright License for non-commercial scientific research purposes." (README, License)
  - Feeds: `body-spec: rigs.models`

### PantoMatrix 2024: PantoMatrix (repository README)

[Paper page](../research/papers/pantomatrix-2024-pantomatrix-repository-readme.md)

- **BEAT and BEAT2 hold 76 hours of speech with body, hand and face movement from 30 speakers.** 76 h; 30 speakers; SMPL-X 55 joints.
  - Quote: "76h co‑speech 3D body, hand & face dataset (30 speakers, SMPL‑X + FLAME)" (README, Data and Tools table)
  - Feeds: `body-spec: rigs.recorded_motion`

### Park 2025: ATLAS: Decoupling Skeletal and Shape Parameters for Expressive Parametric Human Modeling

[Paper page](../research/papers/park-2025-atlas-decoupling-skeletal-shape.md)

- **ATLAS was learned from 600,000 scans and is now part of MHR.** 600k scans; 240 cameras.
  - Quote: "a high-fidelity body model learned from 600k high-resolution scans captured using 240 synchronized cameras" (Abstract and page top)
  - Feeds: `body-spec: rigs.models`

### Pavlakos 2019: Expressive Body Capture: 3D Hands, Face, and Body from a Single Image

[Paper page](../research/papers/pavlakos-2019-expressive-body-capture-3d.md)

- **SMPL-X has 10,475 points and 54 joints including neck, jaw, eyes and fingers.** 10,475 vertices; 54 joints plus a global rotation.
  - Quote: "has N = 10, 475 vertices and K = 54 joints, which includes joints for the neck, jaw, eyeballs and fingers" (model section)
  - Feeds: `body-spec: rigs.models`
- **SMPL-X uses 30 finger joints for two hands, 15 a hand, each free to turn about 3 axes.** 30 joints; 90 parameters; 3 DoF each.
  - Quote: "The fingers have 30 joints, which correspond to 90 pose parameters (3 DoF per joint as axis-angle rotations)." (model section)
  - Feeds: `body-spec: rigs.models`
- **SMPL-X squeezes both hands into 24 numbers in total.** 24 hand, 10 shape, 10 expression; 119 in total.
  - Quote: "24 parameters for the lower dimensional hand pose PCA space, 10 for subject shape and 10 for the facial expressions" (model section)
  - Feeds: `body-spec: rigs.models`

### Pavlakos 2019: Expressive Body Capture: 3D Hands, Face, and Body from a Single Image (code repository fork: SMPL-X, an FK only variant)

[Paper page](../research/papers/pavlakos-2019-expressive-body-capture-3d-2.md)

- **SMPL-X may be used for non-commercial scientific research only.** non-commercial.
  - Quote: "Software Copyright License for non-commercial scientific research purposes." (README, License)
  - Feeds: `body-spec: rigs.models`

### Romero 2017: Embodied Hands: Modeling and Capturing Hands and Bodies Together

[Paper page](../research/papers/romero-2017-embodied-hands-modeling-capturing.md)

- **MANO moves a hand with 15 joints plus the wrist rotation.** 15 joints + global orientation per hand.
  - Quote: "MANO contains 15 joints plus the global orientation." (MANO section)
  - Feeds: `body-spec: rigs.models`, `body-spec: rigs.hand_joints`
- **A few combined movements cover most hand shapes: 6 cover about 81 percent, 10 cover 90 and 15 cover 95.** 6: ~81%; 10: 90%; 15: 95% of variance.
  - Quote: "6, 10 and 15 components explain 81%, 90% and 95% correspondingly of the full space" (Pose space plot text)
  - Feeds: `body-spec: rigs.few_hand_controls`
- **MANO trained one right-hand model and mirrored it to get the left hand.** 1 model, mirrored.
  - Quote: "We later mirror back the learned right hand model to create a left hand model." (Training)
  - Feeds: `body-spec: rigs.few_hand_controls`
- **SMPL without hands has 66 movement numbers and SMPL+H has 78, because each hand uses 6.** 66 and 78 DoF; 6 per hand.
  - Quote: "the kinematic structure of SMPL has 66 degrees of freedom without the hands and SMPL+H then has 78" (SMPL+H section)
  - Feeds: `body-spec: rigs.few_hand_controls`

### Saul 2014: Benchmarking of dynamic simulation predictions in two software platforms using an upper limb musculoskeletal model

[Paper page](../research/papers/saul-2014-benchmarking-dynamic-simulation-predictions.md)

- **The later arm model runs with 7 degrees of freedom: 3 at the shoulder, elbow bend, forearm turn and 2 at the wrist.** 7 DoF.
  - Quote: "we reduced the degrees of freedom to 7 in both platforms" (Section 2.1.1, Fig. 1, Table 2)
  - Feeds: `body-spec: rigs.elbow_and_forearm`

### Treal 2021: Natural human postural oscillations enhance the empathic response to a facial pain expression in a virtual character

[Paper page](../research/papers/treal-2021-natural-human-postural-oscillations-2.md)

- **A body with recorded sway and breathing made viewers see the same facial pain sooner than a frozen body.** threshold 56.19% (95% CI 52.59 to 59.78) against 58.14% (54.31 to 61.97); t(29) = -2.22, p = 0.035, d = -0.41.
  - Quote: "(PSE mean = 56.19%, 95% CI [52.59, 59.78]) compared with the still condition (PSE mean = 58.14%, 95% CI [54.31, 61.97])." (Results, PSE)
  - Feeds: `body-spec: viewers.body_must_belong`
- **With the swaying body viewers also judged facial pain more finely.** just noticeable difference 2.78% against 4.08%; t(29) = -2.24, p = 0.033, d = -0.42.
  - Quote: "(mean JND = 2.78%, 95% CI [1.57, 3.98]) than in the still condition (mean JND = 4.08%, 95% CI [2.46, 5.69])" (Results, JND)
  - Feeds: `body-spec: viewers.body_must_belong`

### Unity 2026: HumanBodyBones

[Paper page](../research/papers/unity-2026-humanbodybones.md)

- **Unity's human skeleton has 55 bones; 47 of them are waist up, 30 of those in the fingers.** 55 bones; waist up 47: hips, spine, chest, upper chest, neck, head, jaw, 2 eyes, 2 shoulders, 2 upper arms, 2 lower arms, 2 hands, 30 finger bones.
  - Quote: "LastBone: This is the Last bone index delimiter." (Fields table)
  - Feeds: `body-spec: rigs.standard_skeleton`

### Wang 2013: The Influence of Prosody on the Requirements for Gesture-Text Alignment

[Paper page](../research/papers/wang-2013-influence-prosody-requirements-gesture.md)

- **Judged one clip at a time, shifting gestures up to 0.6 s either way did not change ratings.** offsets -0.6, -0.4, -0.2, 0, +0.2, +0.4, +0.6 s; 7-point scale.
  - Quote: "No significant rating differences were found over the alignment timing factor for all the 8 utterances." (Experiment with single clips)
  - Feeds: `body-spec: viewers.gesture_timing`
- **Compared side by side, gestures 0.2 s or more late lost clearly to gestures 0.2 s early; gestures as early as 0.6 s often did not.** late +0.2 s worse in all 8 utterances, p < 0.0001; example: -0.2 s scored 0.639 against 0.449 for 0 s, T = 4.61, p < 0.0001.
  - Quote: "D-S: -0.2s (0.973) against +0.2s (0.151), T=8.01, P<0.0001" (Tables 1 to 8, +0.2 s column; Table 2)
  - Feeds: `body-spec: viewers.gesture_timing`, `body-spec: how_parts_share.talk_owns_the_hands`

### Wang 2014: Assessing the Impact of Hand Motion on Virtual Character Personality

[Paper page](../research/papers/wang-2014-assessing-impact-hand-motion.md)

- **Slow hand motion reads as emotionally steadier than fast.** F(1,232) = 27.58, p < 0.001.
  - Quote: "slow motions are more emotionally stable than fast motions" (Section 4.2.1 and Table V)
  - Feeds: `body-spec: viewers.hand_shape_and_manner`
- **Small hand motion reads as emotionally steadier than large.** F(1,232) = 5.91, p = 0.016.
  - Quote: "small motions are more emotionally stable than large motions" (Section 4.2.1 and Table V)
  - Feeds: `body-spec: viewers.hand_shape_and_manner`
- **Of five still hand shapes, spread looked most outgoing, fist least agreeable and the natural resting hand most relaxed.** F(4,145) = 19.42, p < 0.001 (extraversion).
  - Quote: "the most extraverted hand pose is Spread; the least agreeable pose is Fist; Rest is the most relaxed hand pose among the 5 poses" (Hand pose results and Table V)
  - Feeds: `body-spec: viewers.hand_shape_and_manner`
- **Hands fiddling with each other look less emotionally steady than plain hand motion.** F(1,58) = 25.73, p < 0.001.
  - Quote: "hand manipulation is emotionally less stable and more neurotic than the open-loop general motion" (Section 4.3.1 and Table V)
  - Feeds: `body-spec: viewers.hand_shape_and_manner`

### Wheatland 2015: State of the Art in Hand and Finger Modeling and Animation

[Paper page](../research/papers/wheatland-2015-state-art-hand-finger.md)

- **Fingers rebuilt from 8 tracked points a hand look very similar to fingers tracked with 20.** 8 against 20 markers per hand. (As cited by this paper.)
  - Quote: "is sufficient to be perceived as very similar to movements captured with a set of twenty markers." (Review of Hoyet et al. 2012)
  - Feeds: `body-spec: rigs.few_hand_controls`
- **Of 50 finger joint curves recorded, 19 moved less than 5 degrees, so 15 controls can stand for both hands.** 19 of 50 curves under 5 degrees; 50 to 15 DoF for both hands. (As cited by this paper.)
  - Quote: "out of 50 possible joint rotation curves in two hands, the ranges of 19 are below a threshold of 5 deg" (Review of Jörg and O'Sullivan 2009)
  - Feeds: `body-spec: rigs.few_hand_controls`

### Yi 2023: Generating Holistic 3D Human Motion from Speech (TalkSHOW repository)

[Paper page](../research/papers/yi-2023-generating-holistic-3d-human.md)

- **TalkSHOW commercial use needs a separate licence from Max Planck.** contact required.
  - Quote: "For commercial licensing, please contact  (README, contact)
  - Feeds: `body-spec: rigs.models`

### Yoon 2021: SGToolkit: An Interactive Gesture Authoring Toolkit for Embodied Conversational Agents

[Paper page](../research/papers/yoon-2021-sgtoolkit-interactive-gesture-authoring.md)

- **Gestures from an edited automatic system fitted the speech about as well as real ones; fully automatic ones were lowest.** medians: real 56, edited 54, fully manual 50, automatic 46.
  - Quote: "the best to worst rating order was REF (median rating of 56), SGT (54), MANUAL (50), and AUTO (46)." (Results)
  - Feeds: `body-spec: viewers.gesture_fits_speech`

## Background

### Holzbaur 2005: A Model of the Upper Extremity for Simulating Musculoskeletal Surgery and Analyzing Neuromuscular Control

[Paper page](../research/papers/holzbaur-2005-model-upper-extremity-simulating.md)

- **The model elbow bends from straight to 130 degrees.** 0 to 130 degrees.
  - Quote: "Elbow flexion is defined from 0◦ (full extension) to 130◦ (flexion)" (text)
- **The model forearm turns 90 degrees each way.** 90 pronation to -90 supination.
  - Quote: "forearm rotation is defined from 90◦ (pronation) to -90◦ (supination)" (text)
- **The model wrist bends 70 degrees each way.** -70 extension to 70 flexion.
  - Quote: "Wrist flexion ranges from -70◦ (extension) to 70◦ (flexion)" (text)
- **The model wrist tilts 10 degrees to the thumb side and 25 to the little finger side.** -10 radial to 25 ulnar.
  - Quote: "deviation ranges from -10◦ (radial) and 25◦ (ulnar)" (text)

### Justice 2022: Do We Measure What We Perceive? Comparison of Perceptual and Computed Differences between Hand Animations

[Paper page](../research/papers/justice-2022-do-we-measure-what.md)

- **Simple distance between hand poses barely predicts how different viewers find them; joint turning speed predicts more, but still little.** R2: position 0.0644; rotation 0.0298; angular velocity 0.1515.
  - Quote: "R2 = 0.1515, an approximate 15.2% correlation." (Results)

### Li 2022: NIMBLE: A Non-rigid Hand Model with Bones and Muscles

[Paper page](../research/papers/li-2022-nimble-non-rigid-hand.md)

- **The hand is usually counted as having 27 degrees of freedom.** 27 DoF.
  - Quote: "which is generally considered to have 27 degrees of freedom [Panchal-Kildare and Malone 2013]" (text)
