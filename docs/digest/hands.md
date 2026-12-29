# Hands

Parts taken from each paper: the numbers, a short quote, and the value in `body-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the body spec

### Author not shown 2015: Table 3. Range of motion of finger flexion (paper title not shown on the table page)

[Paper page](../research/papers/authornotshown-2015-table-3-range-motion.md)

- **Maximum flexion averaged over older studies.** index PIP 104 (5); middle 107 (6), ring 107 (3), little 104 (6) deg. (As cited by this paper.)
  - Quote: "PIP / , / 104 / 101 / , / 110 / , / 100 / 104 (5)" (Table 3)
  - Feeds: `body-spec: hand.range`
- **Maximum flexion averaged over older studies.** index DIP 68 (11); middle 70 (12), ring 66 (9), little 69 (10) deg. (As cited by this paper.)
  - Quote: "DIP / , / 61 / 73 / , / 57 / , / 80 / 68 (11)" (Table 3)
  - Feeds: `body-spec: hand.range`
- **Maximum flexion averaged over older studies.** thumb IP 81 (1), thumb MCP 61 (14), thumb CMC 49 (6) deg. (As cited by this paper.)
  - Quote: "IP / , / , / , / , / , / 81 / 80 / 81 (1)" (Table 3)
  - Feeds: `body-spec: hand.thumb_range`

### Author not shown 2022: Metacarpal Arc Motion: Comparison of Different Measurement Methods

[Paper page](../research/papers/authornotshown-2022-metacarpal-arc-motion-comparison.md)

- **The palm arc folds by about 25 deg when the little-finger side is brought forward as far as it goes.** optical 24.9 (6.2), electrogoniometer 24.3 (3.6), ultrasound 25.1 (3.5) deg. (Abstract only.)
  - Quote: "The metacarpal arc motion measured with the optical technique was 24.9 degrees (standard deviation [SD]: 6.2 degrees)" (Abstract, Results)
  - Feeds: `body-spec: hand.palm_cup`

### Carignan 2010: Quantifying the importance of high frequency components on the amplitude of physiological tremor

[Paper page](../research/papers/carignan-2010-quantifying-importance-high-frequency.md)

- **Most of the visible size of finger tremor is slow drift at 1 to 3.5 Hz; the fast part hardly changes the size.** 7.5 to 12.5 Hz and 16.5 to 30 Hz bands hold 24 and 10 percent; removing them cuts size by under 3 percent. (Abstract only.)
  - Quote: "displacement amplitude of oscillations within the 7.5-12.5 and 16.5-30 Hz frequency bands represent 24 and 10%; their removal reduced PT amplitude by less than 3%" (Abstract)
  - Feeds: `body-spec: arm.hand_tremor`, `body-spec: how_parts_share.drift_not_shake`
- **The slow 1 to 3.5 Hz band is where the size of tremor sits.** 1 to 3.5 Hz. (Abstract only.)
  - Quote: "the removal of the oscillations within 1-3.5 Hz band from the PT signal reduced the amplitude of the original PT signal by 56% in displacement" (Abstract)
  - Feeds: `body-spec: arm.hand_tremor`

### Falzarano 2021: Evaluating viscoelastic properties of the wrist joint during external perturbations: Influence of velocity, grip, and handedness

[Paper page](../research/papers/falzarano-2021-evaluating-viscoelastic-properties-wrist.md)

- **With a natural light grip the wrist is soft and gets three to four times stiffer when gripping hard.** light grip 0.43 to 0.61 Nm/rad; 40 percent grip 1.30 to 1.48; 60 percent grip 1.68 to 1.89 Nm/rad, right hand.
  - Quote: "SS Grip / Extension / 0.49 ± 0.32 / 0.43 ± 0.24 / 0.59 ± 0.18" (Table 4 (right hand, living people, robot perturbation))
  - Feeds: `body-spec: arm.wrist_spring`
- **Wrist damping stays small and steady.** 0.02 to 0.06 Nms/rad; hand inertia 0.0019 kg m2.
  - Quote: "The wrist damping parameter (B) had values in the range of 0.02-0.06 Nms/rad." (Table 5 and text)
  - Feeds: `body-spec: arm.wrist_spring`

### Garrett 1970: Anthropometry of the Air Force Female Hand

[Paper page](../research/papers/garrett-1970-anthropometry-air-force-female.md)

- **Women's hand length, wrist crease to middle fingertip.** 179.3 (8.6) mm.
  - Quote: "MEAN: 7.06 in.; 17.93 cm; STANDARD DEVIATION: 0.34 in.; 0.86 cm" (Dim 1)
  - Feeds: `body-spec: proportions.hand_length`
- **Women's hand width across the knuckles.** 77.1 (3.8) mm; circumference 187.1 (8.3) mm.
  - Quote: "MEAN: 3.03 in.; 7.71 cm; STANDARD DEVIATION: 0.15 in.; 0.38 cm" (Dim 2, 3)
  - Feeds: `body-spec: proportions.hand_width`
- **Women's hand thickness at the middle knuckle.** 27.6 (1.8) mm.
  - Quote: "MEAN: 1.09 in.; 2.76 cm; STANDARD DEVIATION: 0.07 in.; 0.18 cm" (Dim 8)
  - Feeds: `body-spec: hand.thickness_and_wrist`
- **Women's wrist width.** breadth 58.3 (3.3) mm; circumference 149.8 (7.1) mm.
  - Quote: "MEAN: 2.29 in.; 5.83; STANDARD DEVIATION 0.13 in.; 0.33" (Dim 37, 7)
  - Feeds: `body-spec: hand.thickness_and_wrist`
- **Women's thumb length from fingertip to the web, with joint thickness.** length 53.7 (4.4) mm; joint width 19.0, depth 16.6 mm.
  - Quote: "MEAN: 2.12 in.; 5.37 cm; STANDARD DEVIATION: 0.17 in.; 0.44 cm" (Dim 47, 10, 11)
  - Feeds: `body-spec: hand.finger_length_to_web`, `body-spec: hand.finger_width`
- **Women's index length from fingertip to the web, with joint thickness.** length 69.0 (5.2) mm; PIP width 18.2, depth 16.2; DIP width about 15.4, depth about 12.8 mm (scan hard to read).
  - Quote: "MEAN: 0.51 inm, 1.23,crn" (Dim 48, 16, 17, 13, 14)
  - Feeds: `body-spec: hand.finger_length_to_web`, `body-spec: hand.finger_width`, `body-spec: hand.thickness_and_wrist`
- **Women's middle length from fingertip to the web, with joint thickness.** length 77.9 (5.1) mm; PIP width 18.3, depth 16.7; DIP width 15.3, depth 13.1 mm.
  - Quote: "MEAN: 3.07 in.; 7.79 cm; STANDARD DEVIATION: 0.20 in.; 0.51 cm" (Dim 49, 22, 23, 19, 20)
  - Feeds: `body-spec: hand.finger_length_to_web`, `body-spec: hand.finger_width`
- **Women's ring length from fingertip to the web, with joint thickness.** length 73.1 (5.2) mm; PIP width 16.9, depth 15.7; DIP width 14.3, depth about 12.5 (garbled scan) mm.
  - Quote: "MEAN: 2.88 in.; 7.31 cm; STANDARD DEVIATION: 0.20 in.; 0.52 cm" (Dim 50, 28, 29, 25, 26)
  - Feeds: `body-spec: hand.finger_length_to_web`, `body-spec: hand.finger_width`
- **Women's little length from fingertip to the web, with joint thickness.** length 54.6 (4.4) mm; PIP width 14.6, depth 13.9; DIP width 13.1, depth 11.3 mm.
  - Quote: "MEAN: 2.15 in.; 5.46 cm; STANDARD DEVIATION: 0.17 in.; 0.44 cm" (Dim 51, 34, 35, 31, 32)
  - Feeds: `body-spec: hand.finger_length_to_web`, `body-spec: hand.finger_width`
- **Distance from wrist crease to each fingertip in women sets the arc of the fingertips.** thumb 110.5, index 166.7, middle 176.5, ring 167.6, little 146.4 mm.
  - Quote: "MEAN: 6.95 in.; 17.65 cm" (Dim 52 to 56)
  - Feeds: `body-spec: hand.wrist_to_fingertip`

### Greiner 1991: Hand Anthropometry of U.S. Army Personnel

[Paper page](../research/papers/greiner-1991-hand-anthropometry-u-s.md)

- **Index finger width at the PIP joint is about 20 mm in women.** women 19.9 (1.3) mm; men 23.0 (1.6) mm.
  - Quote: "NUMBER OF SUBJECTS 1304 / 1003; mean 1.99 / 2.30 cm; SD 0.13 / 0.16 cm" (Dimension 13, Digit 2 PIP joint breadth)
  - Feeds: `body-spec: hand.thickness_and_wrist`
- **Index finger width at the DIP joint is about 17 mm in women.** women 17.3 (1.2) mm; men 20.1 (1.5) mm.
  - Quote: "NUMBER OF SUBJECTS 1304 / 1003; mean 1.73 / 2.01 cm; SD 0.12 / 0.15 cm" (Dimension 15, Digit 2 DIP joint breadth)
  - Feeds: `body-spec: hand.thickness_and_wrist`

### Häger-Ross 2000: Quantifying the independence of human finger movements: comparisons of digits, hands, and movement frequencies

[Paper page](../research/papers/hagerross-2000-quantifying-independence-human-finger.md)

- **When asked to move one finger, the thumb and index move most alone and the ring finger least.** individuation index right hand: thumb 0.983 (0.013), index 0.982 (0.012), middle 0.937 (0.034), ring 0.907 (0.046), little 0.943 (0.042).
  - Quote: "Ring / 0.907 ± 0.046 / 0.809-0.985" (Table 1)
  - Feeds: `body-spec: hand.neighbours_move_together`, `body-spec: hand.how_alone_each_finger_moves`
- **The ring finger also stays least still when other fingers move.** stationarity index right hand: thumb 0.994 (0.005), index 0.967 (0.021), middle 0.941 (0.031), ring 0.908 (0.054), little 0.943 (0.036).
  - Quote: "Ring / 0.908 ± 0.054 / 0.755-0.982" (Table 2)
  - Feeds: `body-spec: hand.how_alone_each_finger_moves`
- **People choose about 2 Hz when wiggling a single finger back and forth.** index 2.03 (0.65), middle 1.94 (0.64), ring 1.94 (0.56), little 2.17 (0.67), thumb 2.10 (0.61) Hz, right hand.
  - Quote: "our subjects chose frequencies of ∼2 Hz on average" (Table 3, self-paced, right hand)
  - Feeds: `body-spec: hand.wiggle_pace`

### Ingram 2008: The statistics of natural hand movements

[Paper page](../research/papers/ingram-2008-statistics-natural-hand-movements.md)

- **In daily life finger joints mostly move slowly and rarely pass 100 deg/s.** below 10 deg/s about 50 percent of the time; rarely above 100 deg/s.
  - Quote: "For approximately 50% of the time the angular velocity of all joints was less than 10 deg/s." (Results)
  - Feeds: `body-spec: hand.finger_speed_daily`
- **Finger joint speeds above 100 deg/s are rare in daily life.** 100 deg/s.
  - Quote: "it was rare to see angular velocity exceed 100 deg/s." (Results)
  - Feeds: `body-spec: hand.finger_speed_daily`
- **Digits move well under half of the time in daily life.** moving 40 percent of the time.
  - Quote: "one or more of the digits are moving 40% of the time." (Results)
  - Feeds: `body-spec: hand.finger_speed_daily`
- **In free daily movement two components explain about 60 percent and ten explain about 94 percent.** 2 PCs 60.2 (4.1) percent; 3rd adds 6.8 (1.0); 10 PCs 93.5 (1.1) percent.
  - Quote: "the first two PCs accounted for more than half of the variance (60.2 ± 4.1%)" (Results)
  - Feeds: `body-spec: hand.few_shapes_cover_most`
- **Neighbouring fingers move together most.** highest for immediate neighbours; values only in figures.
  - Quote: "Between-finger correlations were highest for immediately neighbouring fingers" (Results)
  - Feeds: `body-spec: hand.neighbours_move_together`
- **Daily-life angle of thumb cmc: mean 32 deg.** mean 32, SD 11, min -6, max 64, range 70 deg.
  - Quote: "T-CMC / 32 / 11 / -6 / 64 / 70" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.spread_daily`
- **Daily-life angle of index mcp: mean 32 deg.** mean 32, SD 16, min -25, max 78, range 103 deg.
  - Quote: "I-MCP / 32 / 16 / -25 / 78 / 103" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of index pip: mean 34 deg.** mean 34, SD 13, min -1, max 84, range 84 deg.
  - Quote: "I-PIP / 34 / 13 / -1 / 84 / 84" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of index dip: mean 15 deg.** mean 15, SD 10, min -23, max 59, range 82 deg.
  - Quote: "I-DIP / 15 / 10 / -23 / 59 / 82" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of middle mcp: mean 34 deg.** mean 34, SD 17, min -20, max 79, range 99 deg.
  - Quote: "M-MCP / 34 / 17 / -20 / 79 / 99" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of middle pip: mean 38 deg.** mean 38, SD 14, min 2, max 87, range 85 deg.
  - Quote: "M-PIP / 38 / 14 / 2 / 87 / 85" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of middle dip: mean 16 deg.** mean 16, SD 12, min -8, max 70, range 77 deg.
  - Quote: "M-DIP / 16 / 12 / -8 / 70 / 77" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of ring mcp: mean 21 deg.** mean 21, SD 15, min -18, max 66, range 84 deg.
  - Quote: "R-MCP / 21 / 15 / -18 / 66 / 84" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of ring pip: mean 40 deg.** mean 40, SD 16, min 3, max 96, range 93 deg.
  - Quote: "R-PIP / 40 / 16 / 3 / 96 / 93" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of ring dip: mean 12 deg.** mean 12, SD 10, min -10, max 55, range 65 deg.
  - Quote: "R-DIP / 12 / 10 / -10 / 55 / 65" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of little mcp: mean 19 deg.** mean 19, SD 20, min -25, max 80, range 105 deg.
  - Quote: "L-MCP / 19 / 20 / -25 / 80 / 105" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of little pip: mean 38 deg.** mean 38, SD 16, min -3, max 92, range 95 deg.
  - Quote: "L-PIP / 38 / 16 / -3 / 92 / 95" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of little dip: mean 20 deg.** mean 20, SD 12, min -6, max 68, range 74 deg.
  - Quote: "L-DIP / 20 / 12 / -6 / 68 / 74" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.daily_pose`
- **Daily-life angle of thumb abd: mean 32 deg.** mean 32, SD 10, min -4, max 57, range 61 deg.
  - Quote: "T-ABD / 32 / 10 / -4 / 57 / 61" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.spread_daily`
- **Daily-life angle of spread index middle: mean 8 deg.** mean 8, SD 5, min -3, max 32, range 35 deg.
  - Quote: "I/M-ABD / 8 / 5 / -3 / 32 / 35" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.spread_daily`
- **Daily-life angle of spread middle ring: mean 5 deg.** mean 5, SD 4, min -5, max 24, range 29 deg.
  - Quote: "M/R-ABD / 5 / 4 / -5 / 24 / 29" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.spread_daily`
- **Daily-life angle of spread ring little: mean 9 deg.** mean 9, SD 6, min -5, max 37, range 42 deg.
  - Quote: "R/L-ABD / 9 / 6 / -5 / 37 / 42" (Table 1 (Joint, Mean, SD, Min, Max, Range))
  - Feeds: `body-spec: hand.spread_daily`

### Kamper 2003: Stereotypical fingertip trajectories during grasp

[Paper page](../research/papers/kamper-2003-stereotypical-fingertip-trajectories-during.md)

- **In natural reach and grasp the index finger's DIP follows its PIP by far less than two thirds.** PIP per MCP 0.26 (R2 0.31); DIP per PIP 0.32 (R2 0.65).
  - Quote: "Index 0.26 0.31 0.32 0.65" (Table 2)
  - Feeds: `body-spec: hand.end_joint_follows_middle`, `body-spec: hand.middle_joint_follows_base`
- **In natural reach and grasp the middle finger's DIP follows its PIP by far less than two thirds.** 0.37 (0.36); 0.36 (0.71).
  - Quote: "Middle 0.37 0.36 0.36 0.71" (Table 2)
  - Feeds: `body-spec: hand.end_joint_follows_middle`, `body-spec: hand.middle_joint_follows_base`
- **In natural reach and grasp the ring finger's DIP follows its PIP by far less than two thirds.** 0.72 (0.46); 0.16 (0.51).
  - Quote: "Ring 0.72 0.46 0.16 0.51" (Table 2)
  - Feeds: `body-spec: hand.end_joint_follows_middle`, `body-spec: hand.middle_joint_follows_base`
- **In natural reach and grasp the little finger's DIP follows its PIP by far less than two thirds.** 0.70 (0.47); 0.25 (0.59).
  - Quote: "Little 0.70 0.47 0.25 0.59" (Table 2)
  - Feeds: `body-spec: hand.end_joint_follows_middle`, `body-spec: hand.middle_joint_follows_base`
- **Living hands show a DIP to PIP slope near 0.3, under half the usual two thirds.** 0.3.
  - Quote: "the slope value of 0.3 that we obtained for the PIP-DIP relationship was actually less than one-half of that described by others" (Discussion)
  - Feeds: `body-spec: hand.end_joint_follows_middle`
- **Neighbouring MCP joints move almost as one, and the link fades with distance.** MCP correlation: index-middle 0.92, middle-ring 0.93, index-ring 0.82, ring-little 0.61, middle-little 0.53, index-little 0.44; PIP: 0.82, 0.83, 0.72, 0.85, 0.76, 0.64.
  - Quote: "I 1 0.92 0.82 0.44 1 0.82 0.72 0.64" (Table 3)
  - Feeds: `body-spec: hand.neighbours_move_together`
- **Hand held ready before a reach is nearly straight.** index MCP 5.2 (6.5), PIP 10.5 (4.8), DIP 1.1 (2.5) deg; middle -1.4, 8.4, 1.9; ring 0.6, 6.5, 1.6; little 3.8, 3.1, 1.4.
  - Quote: "Index 5.2 ± 6.5 deg 10.5 ± 4.8 deg 1.1 ± 2.5 deg" (Table 1)
  - Feeds: `body-spec: hand.ready_before_reach`

### Kwan 2021: Impact of postural variation on hand measurements: Three-dimensional anatomical analysis

[Paper page](../research/papers/kwan-2021-impact-postural-variation-hand.md)

- **As the hand closes the skin on the back gets longer and the palm side gets shorter.** strain ratio -12.2 to 22.5 percent in length; surface area 3.0 to 11.0 percent; circumference -2.5 to 3.3 percent.
  - Quote: "The length dimensions also considerably changed with postures, with skin strain ratio ranged from -12.2% to 22.5%." (Results and Discussion)
  - Feeds: `body-spec: hand.skin_when_closing`
- **Skin length change between open and gripping hand.** -12.2 to 22.5 percent.
  - Quote: "skin strain ratio ranged from -12.2% to 22.5%" (Results)
  - Feeds: `body-spec: hand.skin_when_closing`
- **Palm-side middle finger length changes about 11 percent between splayed and grip in women, 4 percent between relaxed and grip.** women 3.89 and 10.90 percent; men 4.16 and 12.18 percent.
  - Quote: "Finger length of D3 / -3.89 / -10.90 / -4.16 / -12.18" (Table 4, row L3)
  - Feeds: `body-spec: hand.skin_when_closing`
- **Back-of-finger length changes about 7 percent between splayed and grip in women.** women 0.43 and 6.98 percent; men -0.59 and 7.83 percent; index 1.03 and 8.86 women.
  - Quote: "Finger length of D3 / 0.43 / 6.98 / -0.59 / 7.83" (Table 4, rows L15 and L14)
  - Feeds: `body-spec: hand.skin_when_closing`
- **The largest skin change is over the little finger knuckle.** women 10.93 (relaxed) and 22.52 (splayed) percent; men 9.29 and 19.43 percent.
  - Quote: "Finger root of D5 to MCP joint / 10.93 / 22.52 / 9.29 / 19.43" (Table 4, row L26)
  - Feeds: `body-spec: hand.skin_when_closing`
- **Hand width changes about 5 to 7 percent between open and grip in women.** women 4.57 and 6.50 percent; men 3.37 and 4.60 percent.
  - Quote: "Hand breadth / 4.57 / 6.50 / 3.37 / 4.60" (Table 4, row L12)
  - Feeds: `body-spec: hand.skin_when_closing`

### Lakie 2012: The resonant component of human physiological hand tremor is altered by slow voluntary movements

[Paper page](../research/papers/lakie-2012-resonant-component-human-physiological.md)

- **Held-hand tremor is largest near 8 Hz and is a mechanical resonance of hand and muscle.** about 8 Hz; literature 7 to 11 Hz.
  - Quote: "the gain between EMG and acceleration is maximal at the frequency where the tremor is largest (∼8 Hz)" (Abstract, Introduction)
  - Feeds: `body-spec: arm.hand_tremor`
- **During slow wrist movement the tremor drops to about 6 Hz and the wrist answers muscle signals more strongly.** about 6 Hz moving; answer to muscle signal 2 to 5 times larger.
  - Quote: "the mean gain has increased by a factor that ranges from approximately two to five" (Abstract, Results)
  - Feeds: `body-spec: arm.hand_tremor`

### Latz 2019: Influence of Wrist Position on the Metacarpophalangeal Joint Motion of the Index Through Small Finger

[Paper page](../research/papers/latz-2019-influence-wrist-position-metacarpophalangeal.md)

- **Active MCP range of the index finger with a straight wrist.** flexion 83.5 (8.7), extension 23.4 (10.4), ulnar 20.7 (11.7), radial 31.2 (9.8) deg.
  - Quote: "83.5 (±8.7) ... 23.4 (±10.4) ... 20.7 (±11.7) ... 31.2 (±9.8)" (Table 1)
  - Feeds: `body-spec: hand.range`, `body-spec: hand.spread`
- **Active MCP range of the ring finger with a straight wrist.** flexion 83.4 (10.6), extension 22.4 (8.2), ulnar 28.0 (10.7), radial 8.1 (5.8) deg.
  - Quote: "83.4 (±10.6) ... 22.4 (±8.2) ... 28.0 (±10.7) ... 8.1 (±5.8)" (Table 1, fourth finger)
  - Feeds: `body-spec: hand.range`, `body-spec: hand.spread`
- **Active MCP range of the little finger with a straight wrist.** flexion 84.0 (8.6), extension 31.3 (15.3), ulnar 48.5 (17.0), radial 14.8 (12.8) deg.
  - Quote: "84.0 (±8.6) ... 31.3 (±15.3) ... 48.5 (±17.0) ... 14.8 (±12.8)" (Table 1, fifth finger)
  - Feeds: `body-spec: hand.range`, `body-spec: hand.spread`
- **Active MCP range of the middle finger with the wrist 40 deg flexed.** flexion 82.6 (10.4), extension 23.7 (13.6), ulnar 19.5 (9.9), radial 12.6 (7.0) deg.
  - Quote: "82.6 (±10.4) ... 23.7 (±13.6) ... 19.5 (±9.9) ... 12.6 (±7.0)" (Table 1, third finger, wrist -40)
  - Feeds: `body-spec: hand.range`, `body-spec: hand.spread`

### Lee 2014: Flexion and Extension Angles of Resting Fingers and Wrist

[Paper page](../research/papers/lee-2014-flexion-extension-angles-resting.md)

- **Resting index finger with the arm hanging is flexed at every joint, least at the DIP.** forearm neutral MCP 27 (4), PIP 26 (8), DIP 10 (5); pronated 26 (7), 25 (8), 10 (5); overall 28 (9), 30 (12), 11 (6) deg, mean (SD).
  - Quote: "M (SD) 28 (9) 30 (12) 11 (6)" (Table 4)
  - Feeds: `body-spec: hand.rest_pose`
- **Resting middle finger with the arm hanging is flexed at every joint, least at the DIP.** neutral MCP 32 (4), PIP 27 (11), DIP 10 (5); pronated 32 (5), 28 (9), 10 (5); overall 33 (9), 32 (14), 12 (7) deg, mean (SD).
  - Quote: "M (SD) 33 (9) 32 (14) 12 (7)" (Table 5)
  - Feeds: `body-spec: hand.rest_pose`
- **Resting ring finger with the arm hanging is flexed at every joint, least at the DIP.** neutral MCP 24 (5), PIP 32 (9), DIP 8 (4); pronated 23 (5), 30 (11), 8 (4); overall 25 (7), 36 (14), 10 (6) deg, mean (SD).
  - Quote: "M (SD) 25 (7) 36 (14) 10 (6)" (Table 6)
  - Feeds: `body-spec: hand.rest_pose`
- **Resting little finger with the arm hanging is flexed at every joint, least at the DIP.** neutral MCP 29 (7), PIP 34 (11), DIP 12 (7); pronated 29 (7), 36 (8), 10 (6); overall 31 (8), 39 (10), 13 (8) deg, mean (SD).
  - Quote: "M (SD) 31 (8) 39 (10) 13 (8)" (Table 7)
  - Feeds: `body-spec: hand.rest_pose`
- **Turning the palm up with the arm raised curls the resting fingers more, mostly at the PIP.** supinated, shoulder 45 deg: index 26 (10), 42 (9), 14 (5); middle 35 (11), 45 (10), 16 (7); ring 29 (9), 44 (17), 12 (7); little 27 (11), 49 (7), 19 (11) deg (MCP, PIP, DIP).
  - Quote: "supinated, shoulder 45, little: 27 (11), 49 (7), 19 (11)" (Tables 4 to 7)
  - Feeds: `body-spec: hand.rest_pose_palm_up`
- **With the palm down and the arm at 45 to 90 deg the resting fingers stay lightly curled.** pronated, shoulder 45 deg: index 27 (4), 24 (8), 9 (5); middle 29 (7), 27 (9), 10 (5); ring 21 (6), 31 (8), 8 (3); little 30 (7), 36 (5), 10 (5) deg (MCP, PIP, DIP).
  - Quote: "pronated, shoulder 45, index: 27 (4), 24 (8), 9 (5)" (Tables 4 to 7)
  - Feeds: `body-spec: hand.rest_pose_palm_down`
- **The resting thumb is flexed about 47 deg at the CMC, about 40 at the MCP and about 10 at the IP.** neutral, shoulder 0: CMC 47 (10), MCP 43 (10), IP 9 (6); overall 47 (12), 39 (13), 11 (8) deg.
  - Quote: "M (SD) 47 (12) 39 (13) 11 (8)" (Table 3)
  - Feeds: `body-spec: hand.rest_pose`
- **With the arm hanging the resting wrist sits about 16 deg extended whatever the forearm rotation; with the arm raised it falls into flexion when the palm is down or sideways and into extension when the palm is up.** shoulder 0: neutral -16 (6), pronated -15 (8), supinated -17 (6); shoulder 45: +16 (8), +8 (5), -26 (7); shoulder 90: +17 (7), +16 (8), -33 (12) deg; negative = extension.
  - Quote: "The resting posture of the wrist extended of ~16 in any forearm postures when the shoulder was at 0." (Table 8)
  - Feeds: `body-spec: wrist.at_rest`

### Li 2023: Finger Kinematics during Human Hand Grip and Release

[Paper page](../research/papers/li-2023-finger-kinematics-during-human.md)

- **At full effort long-finger joints reach 1100 to 1400 deg/s, an upper limit for real hands.** flexion DIP 1110 (256), PIP 1394 (297), MCP 1260 (333); thumb IP 738 (196), MCP 375 (154) deg/s.
  - Quote: "Peak flexion velocity ( deg/s) 737.72 ± 196.48 374.51 ± 153.94 1110.37 ± 255.91 1393.99 ± 296.77 1260.49 ± 332.57" (Table 3)
  - Feeds: `body-spec: hand.finger_speed_daily`
- **In closing the PIP starts first; in opening the DIP or MCP starts first and the PIP follows.** order only.
  - Quote: "the PIP joint moved prior to the DIP or MCP joints during flexion" (Abstract and Results)
  - Feeds: `body-spec: hand.closing_order`
- **In opening, the DIP or MCP starts and the PIP follows.** order only.
  - Quote: "extension started in DIP or MCP joints, followed by the PIP joint" (Abstract)
  - Feeds: `body-spec: hand.closing_order`
- **The thumb starts before the fingers and stops after them in both closing and opening.** order only.
  - Quote: "the thumb started to move before the four fingers, and stopped moving after the fingers during both grip and release" (Abstract)
  - Feeds: `body-spec: hand.closing_order`
- **Other studies, cited here, found the end and middle finger joints move in an almost straight-line relation.** nearly linear, no ratio given.
  - Quote: "a nearly linear linkage between the DIP and PIP joints was observed during finger flexion and extension [40,41]" (Discussion)
  - Feeds: `body-spec: hand.closing_order`

### Lichtig 2023: Predicting Metacarpal Anatomic Lengths via Adjacent Metacarpals

[Paper page](../research/papers/lichtig-2023-predicting-metacarpal-anatomic-lengths.md)

- **Women's metacarpal bone lengths shorten from index to little.** index 67.7 (3.6), middle 65.4 (3.6), ring 58.2 (3.4), little 52.7 (3.1) mm; men 72.7 (5.6), 70.4 (5.6), 62.8 (5.0), 57.5 (4.0) mm.
  - Quote: "Women / Mean (cm) / 6.77 / 6.54 / 5.82 / 5.27" (Table 2, header Metacarpal 2, 3, 4, 5)
  - Feeds: `body-spec: hand.palm_bones`

### López 2021: Dynamic Thumb Circumduction Measured With a Wearable Motion Sensor: A Prospective Comparison of Patients With Basal Joint Arthritis to Controls

[Paper page](../research/papers/lopez-2021-dynamic-thumb-circumduction-measured.md)

- **Thumb sweep in people without arthritis.** abduction 70.8 (10.1), extension 58.4 (9.1), flexion 39.9 (8.7) deg.
  - Quote: "Controls / 70.8 (10.1) / - / 58.4 (9.1) / - / 39.9 (8.7) / -" (Table 2)
  - Feeds: `body-spec: hand.thumb_range`

### Nimbarte 2008: Finger joint motion generated by individual extrinsic muscles: A cadaveric study

[Paper page](../research/papers/nimbarte-2008-finger-joint-motion-generated.md)

- **Pulling the deep flexor bends the DIP about 0.7 deg for every PIP degree.** slope 0.692 (0.358), correlation 0.979 (0.028).
  - Quote: "The slope of the linear regression of DIP joint angle as a function of PIP joint angle was 0.692 (± 0.358)" (Results)
  - Feeds: `body-spec: hand.end_joint_follows_middle`

### Salmond 2017: Proximal-distal differences in movement smoothness reflect differences in biomechanics

[Paper page](../research/papers/salmond-2017-proximal-distal-differences-movement.md)

- **Relaxed wrist near neutral: stiffness, damping and inertia used together in a wrist model.** stiffness 1.28 (bend) and 1.74 (sideways) Nm/rad; damping 0.028 and 0.038 Nms/rad; inertia 0.0023 and 0.0026 kg m2; damping ratio 0.26 assumed. (As cited by this paper.)
  - Quote: "Kw=[1.28 -0.178 -0.178 1.74] Nm/rad; Dw=[0.028 -0.0039 -0.0039 0.038] Nms/rad; Iw=[0.0023 0 0 0.0026] kgm2" (Methods, wrist model matrices)
  - Feeds: `body-spec: arm.wrist_spring`

### Santello 1998: Postural hand synergies for tool use

[Paper page](../research/papers/santello-1998-postural-hand-synergies-tool.md)

- **Two posture components explain most of the variation in hand shape across 57 objects.** first two PCs about 84 percent, first three about 90 percent of variance; 15 angles measured.
  - Quote: "On average, the first three PCs accounted for ∼90% of the variance, with the first two PCs accounting for ∼84%" (Results, Table 2)
  - Feeds: `body-spec: hand.few_shapes_cover_most`
- **Smaller components still carry information, so the hand is not only two sliders.** at least five to six effective degrees of freedom.
  - Quote: "suggesting that there are at least five to six effective degrees of freedom" (Information analysis)
  - Feeds: `body-spec: hand.few_shapes_cover_most`

### Santos 2022: The hand tremor spectrum is modified by the inertial sensor mass during lightweight wearable and smartphone-based assessment in healthy young subjects

[Paper page](../research/papers/santos-2022-hand-tremor-spectrum-modified.md)

- **A hand held out shows a tremor peak near 7 Hz.** 7.06 (1.92) Hz dominant, 7.44 (2.1) Hz other hand (wearable).
  - Quote: "Peak frequency / 7.06 ± 1.92 / 8.31 ± 1.96 / 0.007*" (Table 3, 5 to 12 Hz, wearable)
  - Feeds: `body-spec: arm.hand_tremor`
- **The stronger part of held-hand movement lies near 2 Hz.** 2.12 (0.5) Hz dominant; spectral amplitude 97.33 (43.1) in 0 to 5 Hz against 47.82 (11.2) in 5 to 12 Hz.
  - Quote: "Peak amplitude / 97.33 ± 43.1 / 94.39 ± 34.2 / 0.71" (Table 3, 0 to 5 Hz, wearable)
  - Feeds: `body-spec: arm.hand_tremor`
- **A hanging hand trembles less than a held one in the 5 to 12 Hz band.** 27.97 (25) hanging against 47.82 (11.2) held (spectral amplitude, dominant, wearable).
  - Quote: "Peak amplitude / 27.97 ± 25 / 56.85 ± 54.2 / 0.008*" (Table 2, 5 to 12 Hz, dominant, wearable)
  - Feeds: `body-spec: arm.hand_tremor`

### Shi 2020: Verification of Finger Joint Stiffness Estimation Method With Soft Robotic Actuator

[Paper page](../research/papers/shi-2020-verification-finger-joint-stiffness.md)

- **A relaxed healthy index MCP is very soft.** 0.03 to 0.05 Nm/rad.
  - Quote: "their MCP stiffness ranged from 0.03 Nm/rad to 0.05 Nm/rad" (Results text and Table 2)
  - Feeds: `body-spec: hand.base_joint_stiffness`
- **The MCP angle where the relaxed finger settles is about 40 to 58 deg flexed in this rig.** 45, 46, 40, 58 deg (four healthy).
  - Quote: "H1 45 deg, H2 46 deg, H3 40 deg, H4 58 deg" (Table 2)
  - Feeds: `body-spec: hand.base_joint_stiffness`

### S-W 2005: Development and evaluation of an optimization-based model for power-grip posture prediction

[Paper page](../research/papers/sw-2005-development-evaluation-optimization-based.md)

- **Proximal phalanx length as a share of hand length, between joint centres.** index 0.2822, middle 0.3299, ring 0.2978, little 0.2502.
  - Quote: "Proximal phalange 0.2822 0.3299 0.2978 0.2502" (Table 5, header Digit 2 3 4 5)
  - Feeds: `body-spec: hand.bones_over_hand_length`
- **Middle phalanx length as a share of hand length.** index 0.1713, middle 0.1928, ring 0.1963, little 0.1404.
  - Quote: "Middle phalange 0.1713 0.1928 0.1963 0.1404" (Table 5, header Digit 2 3 4 5)
  - Feeds: `body-spec: hand.bones_over_hand_length`
- **Distal phalanx length as a share of hand length.** index 0.1709, middle 0.1740, ring 0.1722, little 0.1553.
  - Quote: "Distal phalange 0.1709 0.1740 0.1722 0.1553" (Table 5, header Digit 2 3 4 5)
  - Feeds: `body-spec: hand.bones_over_hand_length`

### Tiruneh 2024: Prediction of Body Height Using Hand Length and Hand Breadth in Pharmacy and Nursing Students at Misrake Ghion College, Northeast Ethiopia: An Anthropometry Study

[Paper page](../research/papers/tiruneh-2024-prediction-body-height-using.md)

- **Young Ethiopian women's hand length.** women right 167 (8.3), left 167.4 (9.0) mm, range 150 to 188; men right 184.9 (9.3) mm.
  - Quote: "Rt hand length / 15.0 / 18.8 / 16.7 / 0.83" (Table 3 (women), Table 2 (men))
  - Feeds: `body-spec: proportions.hand_length`
- **Young Ethiopian women's hand width.** women right 77.5 (5.2), left 75.7 (4.4) mm; men right 87.0 (5.9) mm.
  - Quote: "Rt hand breadth / 6.8 / 10.0 / 7.75 / 0.52" (Table 3 (women), Table 2 (men))
  - Feeds: `body-spec: proportions.hand_width`

### Vernooij 2013: Physiological finger tremor size mirrors speed of finger movement due to muscle thixotropy

[Paper page](../research/papers/vernooij-2013-physiological-finger-tremor-size.md)

- **A held finger shows two tremor peaks.** one at 8 to 12 Hz, one above 15 Hz. (Abstract only.)
  - Quote: "consisting of two main frequency components; one 8-12 Hz and one over 15 Hz" (Abstract)
  - Feeds: `body-spec: arm.hand_tremor`
- **Finger tremor grows with finger speed more than with muscle activity.** r2 0.72 with speed, 0.19 with muscle signal. (Abstract only.)
  - Quote: "acceleration size seemed to correlate best with the speed of the finger (r^2 = 0.72)" (Abstract)
  - Feeds: `body-spec: arm.hand_tremor`

## Background

### Aranceta-Garza 2021: A Comparative Study of Efficacy and Functionality of Ten Commercially Available Wrist-Hand Orthoses in Healthy Females: Wrist Range of Motion and Grip Strength Analysis

[Paper page](../research/papers/arancetagarza-2021-comparative-study-efficacy-functionality.md)

- **Women hold the wrist 27 to 34 deg back when gripping hard.** 26.8 (12.4) to 33.9 (7.6) deg extension.
  - Quote: "maximum power grip was achieved with the wrist in a position of extension ranging from (26.8 ± 12.4 deg) to (33.9 ± 7.6 deg)" (Results, Discussion, Table 5)

### Author not shown 2015: Table 3. Range of motion of finger flexion (paper title not shown on the table page)

[Paper page](../research/papers/authornotshown-2015-table-3-range-motion.md)

- **Maximum flexion averaged over older studies.** index MCP 80 (13); middle 85 (15), ring 87 (16), little 86 (17) deg. (As cited by this paper.)
  - Quote: "Index / MCP / 62 / 71 / 83 / , / 97 / , / 85 / 80 (13)" (Table 3)

### Crisco 2011: The Mechanical Axes of the Wrist Are Oriented Obliquely to the Anatomical Axes

[Paper page](../research/papers/crisco-2011-mechanical-axes-wrist-oriented.md)

- **The passive wrist is stiffest toward radial flexion and softest toward ulnar flexion.** 0.4 Nm/deg stiffest, 0.15 Nm/deg softest.
  - Quote: "The largest stiffness (mean, 0.4 Nm/deg) was in the direction of radial flexion, while the smallest stiffness (mean, 0.15 Nm/deg) was in the direction of ulnar flexion." (Abstract and Results)

### Kamper 2003: Stereotypical fingertip trajectories during grasp

[Paper page](../research/papers/kamper-2003-stereotypical-fingertip-trajectories-during.md)

- **The same joint on different fingers is tied together more than different joints on one finger.** PIP-DIP R2 0.61, MCP-PIP R2 0.40 across fingers.
  - Quote: "Especially for the MCP and PIP joints, correlations between fingers are much greater than those within a finger." (Results p. 3705, Discussion p. 3708)
- **The fingertip follows a logarithmic spiral when closing.** mean error 0.22 to 0.23 (0.25) cm; variance accounted for above 98 percent; pitch angle 1.66 (0.05) rad.
  - Quote: "mean error across all trials of 0.23 ± 0.25 cm and accounted for over 98% of the variance in finger position" (Abstract and Results)

### Lakie 2012: The resonant component of human physiological hand tremor is altered by slow voluntary movements

[Paper page](../research/papers/lakie-2012-resonant-component-human-physiological.md)

- **Hand inertia used in their wrist model.** 0.0025 kg m2.
  - Quote: "We used 0.0025 kg m2." (Modelling, moment of inertia)
- **Muscle stiffness used in their wrist model.** 7.5 Nm/rad.
  - Quote: "We used 7.5 N m rad-1." (Modelling, angular stiffness of the wrist)

### Latz 2019: Influence of Wrist Position on the Metacarpophalangeal Joint Motion of the Index Through Small Finger

[Paper page](../research/papers/latz-2019-influence-wrist-position-metacarpophalangeal.md)

- **Bending the wrist back cuts how far the fingers can be straightened back at the MCP, while MCP flexion hardly changes.** middle finger MCP extension 7.7 (12.2) at 80 deg wrist extension against 23.7 (13.6) at 40 deg wrist flexion; ring 9.2 (9.5) against 22.8 (11.6) at 80 deg wrist flexion.
  - Quote: "7.7 (±12.2) ... 23.7 (±13.6); 9.2 (±9.5) ... 22.8 (±11.6)" (Table 1)

### Lee 2014: Flexion and Extension Angles of Resting Fingers and Wrist

[Paper page](../research/papers/lee-2014-flexion-extension-angles-resting.md)

- **All four fingers rest at a similar average bend.** whole-finger mean: index 23 (13), middle 25 (14), ring 24 (15), little 27 (14) deg.
  - Quote: "23 ± 13 for the index finger, 25 ± 14 for the middle finger, 24 ± 15 for the ring finger and 27 ± 14 for the little finger" (Discussion)

### Nimbarte 2008: Finger joint motion generated by individual extrinsic muscles: A cadaveric study

[Paper page](../research/papers/nimbarte-2008-finger-joint-motion-generated.md)

- **With the deep flexor alone the joints share the bend as 1 : 2.1 : 1.5.** MCP:PIP:DIP 1:2.1:1.5; ranges 19.7 (12.4), 41.8 (15.0), 29.4 (17.0) deg.
  - Quote: "corresponding to respective ranges of motions of 19.7 (± 12.4), 41.8 (± 15.0), and 29.4 (± 17.0) degrees" (Results)
- **With the finger extensor the joints share the motion as 1 : 0.8 : 0.2.** MCP:PIP:DIP 1:0.8:0.2.
  - Quote: "The range of motion ratios (MCP:PIP:DIP) were 1:0.8:0.2 for both the EDC and EIP." (Results)

### Santello 1998: Postural hand synergies for tool use

[Paper page](../research/papers/santello-1998-postural-hand-synergies-tool.md)

- **In shaping the hand to imagined objects, finger base joints moved most and the thumb least.** one of 5 people: MCP about 100 deg; thumb MCP about 15, thumb IP about 5 deg.
  - Quote: "motion at the thumb mcp and ip varied to a much lesser extent (∼15 and 5 deg, respectively)" (Results, Patterns of covariation, Fig. 3)

### Shimawaki 2019: Influence of the Diameter of Grasped Spheres on the Rotation Angle and Axis of the Second to Fifth Carpometacarpal Joints

[Paper page](../research/papers/shimawaki-2019-influence-diameter-grasped-spheres.md)

- **When grasping balls the third metacarpal turns least and the fifth most.** order only; no degrees on the open page. (Abstract only.)
  - Quote: "For all grasped spheres, the rotation angle was smallest for the third CMC joint and largest for the fifth CMC joint." (Abstract)

### Tanaka 2005: Flexor Digitorum Profundus Tendon Tension during Finger Manipulation: A Study in Human Cadaver Hands

[Paper page](../research/papers/tanaka-2005-flexor-digitorum-profundus-tendon.md)

- **Bending the wrist back pulls the finger flexor tendon tight, the cause of the passive curl.** up to 17.64 (3.29) N with wrist and finger joints extended; 0 N with all flexed.
  - Quote: "The highest passive forces were achieved with the wrist, DIP, and PIP joints in maximum extension (17.64 ± 3.29 N)" (Results and Table 1)
