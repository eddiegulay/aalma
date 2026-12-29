# Posture, breathing and arm physics

Parts taken from each paper: the numbers, a short quote, and the value in `body-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the body spec

### Akkarakittichoke 2017: Seat Pressure Distribution Characteristics During 1 Hour Sitting in Office Workers With and Without Chronic Low Back Pain

[Paper page](../research/papers/akkarakittichoke-2017-seat-pressure-distribution-characteristics.md)

- **Healthy office workers typing for an hour shifted posture about ten times, with a wide spread.** 9.6 (SD 8.30) times/h healthy; 5.5 (3.80) with back pain.
  - Quote: "Frequency of postural shift (times/h) / 5.5 (3.80) / 9.6 (8.30)" (Table 2)
  - Feeds: `body-spec: posture.sitting_shifts`
- **Sitting shifts nearly double from the start to the 41st to 50th minute.** 0.7 (95% CI 0.4-1.0) per 10 min at start; 1.3 (1.0-1.7) at 41-50 min.
  - Quote: "baseline mean (95% confidence interval, CI), 0.7 (0.4-1.0) times; 41th-50th minute: 1.3 (1.0-1.7) times" (Results)
  - Feeds: `body-spec: posture.sitting_shifts`
- **An earlier study cited by the authors gave a similar seated rate.** 7.8 +/- 5.2 times/h. (As cited by this paper.)
  - Quote: "was in line with a previous study (7.8 ± 5.2 times/h)" (Discussion)
  - Feeds: `body-spec: posture.sitting_shifts`

### Anastasopoulos 2015: Fast gaze reorientations by combined movements of the eye, head, trunk and lower extremities

[Paper page](../research/papers/anastasopoulos-2015-fast-gaze-reorientations-combined-2.md)

- **A whole-body look toward a target 90 degrees away lasts about 0.3 s when done in one step and 0.5 s when done in several.** 315 (75) ms in one step; 506 (78) ms in several steps; no start delay printed.
  - Quote: "Single-step transfers were approximately 100-300 ms faster than multiple-step gaze displacements (315 ± 75, 449 ± 107, 599 ± 135 vs. 506 ± 78" (Results, inbound trials)
  - Feeds: `body-spec: posture.turn_to_look_90`
- **Head speed in a fast 90 degree body turn peaks near 280 degrees a second.** 279 +/- 80 deg/s single step; 172 +/- 52 multiple step.
  - Quote: "peak velocity was significantly lower during multiple-step than during single-step gaze shifts (172 ± 52 vs. 279 ± 80" (Results, head movement)
  - Feeds: `body-spec: posture.turn_to_look_90`

### Bai 2023: Respiratory Movements at Different Ages

[Paper page](../research/papers/bai-2023-respiratory-movements-at-different.md)

- **Women in their twenties breathe about 17 times a minute standing.** median 17.3 (IQR 3.29) breaths/min.
  - Quote: "Respiration rate (rep/min) 17.3 (3.29) 17.2 (4.54) 17.2 (5.28) 17.0 (4.77)" (Table 3 (women))
  - Feeds: `body-spec: breath.rate`
- **In standing young women the chest belt pull was more than twice the belly belt pull.** belly 0.84 (0.71) N, chest 2.31 (0.92) N, women 30-39.
  - Quote: "TM (N) 2.20 (1.09) 2.31 (0.92) 2.49 (1.66) 2.20 (1.40)" (Table 3 (women))
  - Feeds: `body-spec: breath.chest_over_belly_women`
- **In standing young men the chest pull was also larger but the belly had a bigger share than in women.** belly 1.57 (1.70) N, chest 2.85 (1.55) N, men 20-29.
  - Quote: "AM (N) 1.57 (1.70) 1.28 (1.21) 2.02 (1.80) 2.37 (1.83)" (Table 1 (men))
  - Feeds: `body-spec: breath.chest_over_belly_women`

### Błaszczyk 2023: Posturographic Standards for Optimal Control of Human Standing Posture

[Paper page](../research/papers/baszczyk-2023-posturographic-standards-optimal-control.md)

- **The point of balance under a standing woman travels about 9 mm each second.** women 9.2 +/- 1.6 mm/s, men 9.2 +/- 2.0 mm/s, eyes open; women eyes closed 11.2 +/- 2.4.
  - Quote: "SVamp(mm/s) / 9.2 ± 1.6 / 11.2 ± 2.4 / 9.2 ± 2.0 / 12.4 ± 3.5" (Table 1)
  - Feeds: `body-spec: posture.standing_sway`

### Bennett 1992: Time-varying stiffness of human elbow joint during cyclic voluntary movement

[Paper page](../research/papers/bennett-1992-time-varying-stiffness-human.md)

- **A moving elbow behaves like a soft underdamped spring with a natural frequency under 3 Hz.** < 3 Hz. (Abstract only.)
  - Quote: "and a natural frequency of less than 3 Hz" (Abstract)
  - Feeds: `body-spec: arm.elbow_spring`
- **The moving elbow is always underdamped.** damping ratio below 1; value not in the abstract. (Abstract only.)
  - Quote: "The arm was always underdamped, with the damping ratio changing during movement." (Abstract)
  - Feeds: `body-spec: arm.elbow_spring`

### Cunningham 2020: Shoulder Motion Analysis During Codman Pendulum Exercises

[Paper page](../research/papers/cunningham-2020-shoulder-motion-analysis-during.md)

- **When a hanging arm is swung by the trunk, most of the swing against the room comes from the trunk; the shoulder joint moves about 14 degrees and the blade about 5.** front-back swing: humerus 46.50, shoulder joint 13.81, blade 4.33 to 5.12 deg.
  - Quote: "Mean 46.50 13.81 35.17 4.33 5.12 4.67" (Table 2, front-back pendulum)
  - Feeds: `body-spec: arm.hanging_swing`

### Duarte 2010: Control of Equilibrium in Humans: Sway over Sway

[Paper page](../research/papers/duarte-2010-control-equilibrium-humans-sway.md)

- **Young adults standing freely change posture about once every 20 seconds.** one postural change every 20 s. (As cited by this paper.)
  - Quote: "On average, one postural change was produced every 20 s, either at the anteroposterior or at the mediolateral direction." (chapter text on natural standing)
  - Feeds: `body-spec: posture.shift_every_standing`
- **A shift is a step to a new place at least 2 SD away, done within 5 seconds.** amplitude >= 2 SD, width <= 5 s, base window 15 s. (As cited by this paper.)
  - Quote: "a minimum shift amplitude of 2 SD, a maximum shift width of 5 s, and a base window of 15 s" (same section)
  - Feeds: `body-spec: posture.kinds`
- **A fidget is a quick move out and back of at least 3 SD within 4 seconds.** amplitude >= 3 SD, width <= 4 s, base window 60 s. (As cited by this paper.)
  - Quote: "a minimum fidget amplitude of 3 SD, a maximum fidget width of 4 s, and a base window of 60 s" (same section)
  - Feeds: `body-spec: posture.kinds`
- **A drift is a slow wander of at least 1 SD lasting a minute or more.** amplitude >= 1 SD, width >= 60 s. (As cited by this paper.)
  - Quote: "a minimum drift amplitude of 1 SD, with a minimum drift width of 60s" (same section)
  - Feeds: `body-spec: posture.kinds`

### Eriksson Crommert 2015: Trunk Muscle Activation at the Initiation and Braking of Bilateral Shoulder Flexion Movements of Different Amplitudes

[Paper page](../research/papers/erikssoncrommert-2015-trunk-muscle-activation-at.md)

- **Back muscles start 12 to 15 ms before the shoulder muscle in a fast arm raise.** -12 (22), -15 (23), -14 (17) ms for 45, 90, 180 deg.
  - Quote: "with onset latencies of -12 ms (22), -15 ms (23) and -14 ms (17)" (Results, acceleration phase)
  - Feeds: `body-spec: posture.back_before_shoulder`
- **Belly muscles start at the same time as the shoulder muscle or up to 58 ms later.** OI 58 (31), 35 (36), 15 (30) ms; RA 36 (33), 16 (21), 12 (23); TrA 14 (37), -1 (19), 2 (23).
  - Quote: "Onset latencies for TrA, OI and RA being 14 (37), 58 (31) and 36 (33) ms in the small" (Results, acceleration phase)
  - Feeds: `body-spec: posture.back_before_shoulder`

### Hagio 2018: Effects of breathing movement on the reduction of postural sway during postural-cognitive dual tasking

[Paper page](../research/papers/hagio-2018-effects-breathing-movement-reduction.md)

- **Quiet standing sway front to back is about 3.5 mm RMS and gets smaller during mental work.** 3.47 (SE 0.66) mm quiet; 2.49 (SE 0.43) mm mental arithmetic.
  - Quote: "RMS AP (mm) 3.47 0.66 2.49 0.43 4.14 < 0.01 1.02" (COP table)
  - Feeds: `body-spec: posture.standing_sway`
- **Breathing speeds up while standing and doing mental work.** 16.04 to 19.76 breaths/min.
  - Quote: "Breathing rate (times/min) 16.04 1.77 19.76 1.93 -5.55 < 0.01 1.16" (breathing table)
  - Feeds: `body-spec: breath.rate`

### Hayes 1977: Passive visco-elastic properties of the structures spanning the human elbow joint

[Paper page](../research/papers/hayes-1977-passive-visco-elastic-properties.md)

- **The passive elastic and viscous torques of the relaxed elbow change nonlinearly with angle.** no number in the abstract. (Abstract only.)
  - Quote: "Both of these torque functions were shown to be nonlinear functions of the angular displacement of the joint." (Abstract)
  - Feeds: `body-spec: arm.elbow_spring`

### Heller Murray 2017: The Impact of Glottal Configuration on Speech Breathing

[Paper page](../research/papers/hellermurray-2017-impact-glottal-configuration-speech.md)

- **Reading aloud takes about one breath every four seconds.** 25.5 breaths per 100 s.
  - Quote: "baseline phase (M = 25.5 breaths)" (Results)
  - Feeds: `body-spec: breath.reading_aloud`, `body-spec: how_parts_share.breath_moves_the_body_with_the_voice`
- **Speech breaths move about half a litre, an eighth of what the lungs can move.** 0.54 L; 12.5 % vital capacity.
  - Quote: "On average, participants used 12.5 %VC during their speech breaths (range: 7.6 to 20.5 %VC)." (Results)
  - Feeds: `body-spec: breath.reading_aloud`
- **When reading in a reclined chair the belly moved more than the rib cage.** no number given.
  - Quote: "Abdominal values were numerically larger than rib cage values in all phases" (Results)
  - Feeds: `body-spec: breath.reading_aloud`
- **In normal reading the chest and belly almost never move in opposite directions.** 0.76 % of the time.
  - Quote: "The breathing of participants was classified as paradoxical an average of 0.76% of the time during the baseline phase" (Results)
  - Feeds: `body-spec: breath.reading_aloud`, `body-spec: how_parts_share.breath_moves_the_body_with_the_voice`

### Hwang no year: Quantification of Shoulder Joint Impedance during Dynamic Motion: A Pilot Study Using a Parallel-Actuated Shoulder Exoskeleton Robot

[Paper page](../research/papers/hwang-undated-quantification-shoulder-joint-impedance.md)

- **Raising the arm, one man had shoulder stiffness near 70 and damping 0.4.** I 0.14 kg m2, B 0.4 (0.2) N m s/rad, K 69.8 (0.5) N m/rad.
  - Quote: "Subject 1 0.14 (0.0003) 0.4 (0.2) 69.8 (0.5) 97.3 (0.9)" (flexion table)
  - Feeds: `body-spec: arm.shoulder_spring`
- **The second man had softer, better damped shoulders.** I 0.11, B 0.9 (0.2), K 41.8 (4.4).
  - Quote: "Subject 2 0.11 (4.3E-9) 0.9 (0.2) 41.8 (4.4) 98.8 (0.5)" (flexion table)
  - Feeds: `body-spec: arm.shoulder_spring`
- **Lowering the arm is more damped than raising it.** B 0.8 (0.3) and 1.8 (0.6) lowering, against 0.4 (0.2) and 0.9 (0.2) raising.
  - Quote: "Subject 1 0.14 (0.0003) 0.8 (0.3) 55.9 (5.4); Subject 2 0.11 (0.001) 1.8 (0.6) 45.3 (7.9)" (extension table)
  - Feeds: `body-spec: arm.shoulder_spring`

### Ishi 2019: Analysis and generation of laughter motions, and evaluation in an android robot

[Paper page](../research/papers/ishi-2019-analysis-generation-laughter-motions.md)

- **In conversational laughter the upper body tips forward and back at about 10 degrees a second.** 10 +/- 5 deg/s forward; -10 +/- 4 deg/s backward.
  - Quote: "10±5 deg/s for forward, and -10±4 deg/s for backward directions" (Upper body motion analysis)
  - Feeds: `body-spec: breath.laugh`
- **The robot built from that data leaned up to 10 degrees and reached it in 1.5 seconds.** 10 deg; 1.5 s.
  - Quote: "the time interval T_max to reach the maximum angle was adjusted to 1.5 s" (Motion generation)
  - Feeds: `body-spec: breath.laugh`

### Kaneko 2012: Breathing Movements of the Chest and Abdominal Wall in Healthy Subjects

[Paper page](../research/papers/kaneko-2012-breathing-movements-chest-abdominal.md)

- **Adults sitting breathe about 15 times a minute.** 15.4 +/- 3.6 breaths/min sitting; 14.6 +/- 3.7 lying.
  - Quote: "(15.4 ± 3.6 breaths/min and 14.6 ± 3.7 breaths/min, respectively)" (Results)
  - Feeds: `body-spec: breath.rate`
- **Quiet breathing sitting uses about a tenth to a fifth of the chest movement of a deep breath and about a fifth of the belly movement.** sitting: chest 10.9 to 18.1%, belly 20.6 to 23.1%; lying: chest 9.3 to 15.5%, belly 24.1 to 27.8%.
  - Quote: "ranged from 10.9% to 18.1% for the thorax and from 20.6% to 23.1% for the abdomen" (Results)
  - Feeds: `body-spec: breath.quiet_share_of_deep`

### Lakie 1984: Resonance at the wrist demonstrated by the use of a torque motor: an instrumental analysis of muscle tone in man

[Paper page](../research/papers/lakie-1984-resonance-at-wrist-demonstrated.md)

- **A relaxed wrist swings at about 2 Hz.** about 2 Hz. (Abstract only.)
  - Quote: "In the normal subject the resonant frequency of the wrist is ca. 2 Hz" (abstract)
  - Feeds: `body-spec: arm.wrist_spring`

### Lakie 1986: Passive mechanical properties of the wrist and physiological tremor

[Paper page](../research/papers/lakie-1986-passive-mechanical-properties-wrist.md)

- **A small tap makes the hand ring at about 9 Hz and die away.** about 9 Hz. (Abstract only.)
  - Quote: "A small tap to the hand gave rise to a decrementing series of oscillations at about 9 Hz" (Abstract)
  - Feeds: `body-spec: arm.wrist_after_a_tap`

### Lakie 2012: The resonant component of human physiological hand tremor is altered by slow voluntary movements

[Paper page](../research/papers/lakie-2012-resonant-component-human-physiological.md)

- **A hand held out trembles at about 8 Hz.** ~8 Hz.
  - Quote: "the frequency where the tremor is largest (∼8 Hz)" (Abstract)
  - Feeds: `body-spec: arm.hand_tremor`
- **During slow movement the tremor drops to about 6 Hz.** 2 Hz lower than held still.
  - Quote: "the peak frequency of hand tremor is reduced 2 Hz by movement" (Discussion)
  - Feeds: `body-spec: arm.hand_tremor`

### Matsuo 2021: Detection of poststroke oropharyngeal dysphagia with swallowing screening by ultrasonography

[Paper page](../research/papers/matsuo-2021-detection-poststroke-oropharyngeal-dysphagia.md)

- **In older men the larynx tip rises about 21 mm by ultrasound.** 20.9 +/- 4.1 mm.
  - Quote: "Laryngeal displacement, Elevation phase (mm) 20.9 ± 4.1" (Table 1, healthy group, n = 18)
  - Feeds: `body-spec: breath.swallow`
- **The larynx takes half a second to rise.** 0.50 +/- 0.12 s.
  - Quote: "Laryngeal duration, Elevation phase (sec) 0.50 ± 0.12" (Table 1, healthy group)
  - Feeds: `body-spec: breath.swallow`
- **The larynx stays up for about 0.2 seconds.** 0.19 +/- 0.06 s.
  - Quote: "Laryngeal duration, Static phase (sec) 0.19 ± 0.06" (Table 1, healthy group)
  - Feeds: `body-spec: breath.swallow`
- **The larynx takes about 0.64 seconds to come down.** 0.64 +/- 0.34 s.
  - Quote: "Laryngeal duration, Descending phase (sec) 0.64 ± 0.34" (Table 1, healthy group)
  - Feeds: `body-spec: breath.swallow`

### Niewiadomski 2014: Rhythmic Body Movements of Laughter

[Paper page](../research/papers/niewiadomski-2014-rhythmic-body-movements-laughter.md)

- **Laughing shoulders shake 3.5 to 6 times a second.** 3.5 to 6 Hz.
  - Quote: "frequencies around 3.5 - 6Hz, correspond to shoulder vibration." (Section 3.1)
  - Feeds: `body-spec: breath.laugh`
- **Under the shaking the torso rocks forward and back about once a second.** 0.5 to 1.5 Hz.
  - Quote: "frequencies around 0.5 - 1.5Hz, correspond to torso forward/backward leaning" (Section 3.1)
  - Feeds: `body-spec: breath.laugh`
- **A laugh episode lasts about 3 seconds but can run past 13.** mean 2.87 s, SD 2.22, 1.4 to 13.43 s.
  - Quote: "The mean duration of an episode is 2.87s (σ = 2.22, min = 1.4s, max = 13.43s)." (Section 3.1)
  - Feeds: `body-spec: breath.laugh`

### Peeters 2018: Trunk, head and pelvis interactions in healthy children when performing seated daily arm tasks

[Paper page](../research/papers/peeters-2018-trunk-head-pelvis-interactions.md)

- **In quiet sitting, no participant tilted the head sideways by more than about 1.1 degrees (one SD) against the chest.** twice the largest SD = 2.24 deg.
  - Quote: "Two times the maximum standard deviation of quiet sitting was equal to 2.24 deg (frontal plane), 2.80 deg (sagittal plane), 2.02 deg (transverse plane)" (Methods)
  - Feeds: `body-spec: posture.seated_head_still_band`
- **In seated reaching, trunk and head often begin to move before the arm, though not in everyone.** no number in the abstract.
  - Quote: "Movement onset of the head and the trunk generally seemed to be earlier than the movement onset of the arm when reaching." (Results)
  - Feeds: `body-spec: posture.trunk_before_reach`
- **A full head movement carries the upper chest along by about 12 degrees.** median 11.6 deg.
  - Quote: "Notable is that also upper thoracic movement (median of 11.6 deg) was seen when performing the head movements." (Results, Fig. 4)
  - Feeds: `body-spec: posture.head_turn_pulls_chest`
- **While reaching, the head often moves opposite to the trunk, so the face stays steadier.** more than 50 % of subjects, sagittal plane.
  - Quote: "In the sagittal plane, more than 50% of the participants moved their head in opposite direction to the trunk." (Results)
  - Feeds: `body-spec: posture.trunk_before_reach`

### Ragnarsdóttir 2006: Breathing Movements and Breathing Patterns among Healthy Men and Women 20-69 Years of Age: Reference Values

[Paper page](../research/papers/ragnarsdottir-2006-breathing-movements-breathing-patterns.md)

- **In deep breaths women move the belly less than men.** p < 0.05. (Abstract only.)
  - Quote: "During deep breathing the abdominal movements were significantly less amongst the women than the men (p < 0.05)." (Abstract)
  - Feeds: `body-spec: breath.chest_over_belly_women`

### Reynard 2019: Postural control in healthy adults: Determinants of trunk sway assessed with a chest-worn accelerometer in 12 quiet standing tasks

[Paper page](../research/papers/reynard-2019-postural-control-healthy-adults.md)

- **Chest sway forward and back while standing still is about a hundredth of gravity.** median RMS 12.4 mg front-back, feet apart, eyes open.
  - Quote: "AP / 12.4 / 13.2 / 13.8 / 15.6" (Table 4)
  - Feeds: `body-spec: posture.chest_sway`
- **Chest sway side to side is about half the front-back sway.** median RMS 6.2 mg side to side, feet apart, eyes open.
  - Quote: "ML / 6.2 / 6.3 / 7.1 / 9.4" (Table 4)
  - Feeds: `body-spec: posture.chest_sway`

### Wang 2016: Soft tissue artifact evaluation of the cervical spine in motion patterns of flexion and lateral bending: a preliminary study

[Paper page](../research/papers/wang-2016-soft-tissue-artifact-evaluation.md)

- **Bending the head forward 42 degrees slides the skin at the nape up to 13.5 mm over the bone.** C6, up-down: 4.5 to 13.5 mm.
  - Quote: "C6 / -5 / 0.5 / -0.5 / 3.6 / 1.5 / -3 / 4.5 / 9 / -13.5 / 0.5-5 / 1.5-3.6 / 4.5-13.5" (Table 1, second flexion)
  - Feeds: `body-spec: skin_over_joints.nape_slide`

### Wiltman 2018: A novel method for identifying weight distribution changes during prolonged standing

[Paper page](../research/papers/wiltman-2018-novel-method-identifying-weight.md)

- **In desk standing, a fidget was counted as an out-and-back move of 0.75 to 7.49 seconds.** 0.75 to 7.49 s.
  - Quote: "A fidget is a fast movement out and back into the same state, lasting between 0.75 and 7.49 seconds." (Methods)
  - Feeds: `body-spec: posture.kinds`
- **In the first hour of desk standing, fidgets far outnumbered weight shifts, with very large differences between people.** hour 1 fidgets per person: 7, 28, 21, 21, 36, 45, 13, 9; hour 1 shifts: 7, 6, 4, 2, 0, 35, 0, 2.
  - Quote: "04 38 3 7 7 7 178 25 12 45 8" (Table, hours 1 and 6 (C:S W:S D:S P:S P:F twice))
  - Feeds: `body-spec: posture.standing_at_a_desk`
- **Over six hours of desk standing, fidgets grew in all eight people, by about two and a half times in the middle case.** hour 6 fidgets: 8, 67, 46, 53, 120, 78, 66, 49, which is 1.1 to 5.4 times hour 1.
  - Quote: "12 201 0 3 0 36 558 0 41 4 120" (Table, hour 6, column P:F)
  - Feeds: `body-spec: posture.standing_at_a_desk`

### Wong 2017: Evidence that an internal schema adapts swallowing to upper airway requirements

[Paper page](../research/papers/wong-2017-evidence-that-internal-schema.md)

- **In a swallow the larynx rises about 26 mm.** 25.7 mm, SD 7.4.
  - Quote: "Raw laryngeal elevation (mm) / 25.7 / 7.4 / 0.29" (Table 3, Study 1)
  - Feeds: `body-spec: breath.swallow`
- **In a swallow the larynx moves forward about 7 mm.** 6.7 mm, SD 3.5.
  - Quote: "Raw anterior laryngeal excursion (mm) / 6.7 / 3.5 / 0.53" (Table 3, Study 1)
  - Feeds: `body-spec: breath.swallow`
- **The hyoid bone rises about 14 mm in a swallow.** 14.0 mm, SD 4.8.
  - Quote: "Raw hyoid elevation (mm) / 14.0 / 4.8 / 0.34" (Table 3, Study 1)
  - Feeds: `body-spec: breath.swallow`

## Background

### Author not shown no year: Age- and sex-related differences in upper-body joint and endpoint kinematics during a drinking task in healthy adults

[Paper page](../research/papers/authornotshown-2023-age-sex-related-differences.md)

- **An unhurried reach for a glass takes about 1 second.** women 1.03 +/- 0.21 s; men 1.15 +/- 0.24 s.
  - Quote: "Female 811 ± 105 / 1.03 ± 0.21 / 27.3 ± 5.9" (Table 2, reaching phase (peak velocity, duration, time to peak))

### Braman 2009: In Vivo Assessment of Scapulohumeral Rhythm During Unconstrained Overhead Reaching in Asymptomatic Subjects

[Paper page](../research/papers/braman-2009-vivo-assessment-scapulohumeral-rhythm.md)

- **In a natural overhead reach the shoulder blade turns 0.43 degree for each degree the arm rises and 0.37 on the way down.** 0.43 deg/deg raising; 0.37 deg/deg lowering.
  - Quote: "scapular upward rotation of 0.43 deg (raising) compared to downward rotation of 0.37 deg (lowering)" (Abstract, Results)

### Kuster 2020: Is active sitting on a dynamic office chair controlled by the trunk muscles?

[Paper page](../research/papers/kuster-2020-active-sitting-dynamic-office.md)

- **Even in deliberate rhythmic sitting motion the upper trunk moves only about 8 mm and tilts under 1 degree, while the pelvis tilts about 6 degrees.** thorax translation 7.8 [4.8] mm; thorax tilt 0.8 [1.0] deg; pelvis tilt 6.4 [1.9] deg.
  - Quote: "Thorax (Translation) [mm] / 7.8 [4.8]; Thorax (Inclination) [ deg] / 0.8 [1.0]; Pelvis (Inclination) [ deg] / 6.4 [1.9]" (Table 4, ACTSIT column)

### Lakie 2012: The resonant component of human physiological hand tremor is altered by slow voluntary movements

[Paper page](../research/papers/lakie-2012-resonant-component-human-physiological.md)

- **A wrist model used a stiffness of 7.5 newton metres per radian.** 7.5 N m/rad; inertia 0.0025 kg m2.
  - Quote: "We used 7.5 N m rad-1." (Modelling)

### Ludewig 2009: Motion of the Shoulder Complex During Multiplanar Humeral Elevation

[Paper page](../research/papers/ludewig-2009-motion-shoulder-complex-during.md)

- **At rest the collarbone points up by about 6 degrees.** 5.9 +/- 1 deg (mean +/- SE).
  - Quote: "Elevation / 5.9 ± 1" (Table I)
- **At rest the collarbone points back by about 19 degrees.** 19.2 +/- 2 deg (mean +/- SE).
  - Quote: "Retraction / 19.2 ± 2" (Table I)
- **At rest the shoulder blade is turned 41 degrees inward and tipped 13.5 degrees forward.** internal rotation 41.1 +/- 2, upward rotation 5.4 +/- 1, anterior tilt 13.5 +/- 2 deg (SE).
  - Quote: "Internal rotation / 41.1 ± 2; Upward rotation / 5.4 ± 1; Anterior tilting / 13.5 ± 2" (Table I)

### Moore 2001: Relative Kinematics of the Rib Cage and Abdomen during Speech and Nonspeech Behaviors of 15-Month-Old Children

[Paper page](../research/papers/moore-2001-relative-kinematics-rib-cage.md)

- **In toddlers chest and belly move together at rest but loosely in speech.** moving correlation 0.94 (0.05) rest; 0.62 (0.42) speech.
  - Quote: "Rest breathing was typified by strong coupling (average rmoving = .94)" (Table 4 and Results)

### Mussa-Ivaldi 1985: Neural, mechanical, and geometric factors subserving arm posture in humans

[Paper page](../research/papers/mussaivaldi-1985-neural-mechanical-geometric-factors.md)

- **A held arm pushed off its place reacts mostly like a spring.** no number in the abstract. (Abstract only.)
  - Quote: "the behavior of the neuromuscular system of the multiarticular arm is predominantly spring-like" (Abstract)
