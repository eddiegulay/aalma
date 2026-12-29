# Neck, shoulders and breathing

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Beaupoil-Hourdel 2017: Developing communicative postures: The emergence of shrugging in child communication

[Paper page](../research/papers/beaupoilhourdel-2017-developing-communicative-postures-emergence.md)

- **Shrugs are occasional: 102 were counted in 2 h 40 min of talk between 16 adults.** 102 shrugs, 16 speakers, 2 hours 40 minutes.
  - Quote: "The coding yielded 102 shrugs. ... university students (16 speakers, total length: 2 hours and 40 minutes)" (text on the adult corpus)
  - Feeds: `body.shrug`

### Betz 2025: On stance-taking with one-sided vs. two-sided shoulder lifts in German talk-in-interaction

[Paper page](../research/papers/betz-2025-stance-taking-one-sided.md)

- **One-sided shoulder lifts are as common as two-sided ones in German talk.** 259 cases: 108 two-sided, 118 one-sided, 33 unclear.
  - Quote: "The initial collection we assembled consisted of 259 cases, of which 108 were identifiable as two-sided shoulder lifts" (Data section)
  - Feeds: `body.shrug`

### Cassell 2001: Non-Verbal Cues for Discourse Structure

[Paper page](../research/papers/cassell-2001-non-verbal-cues-discourse.md)

- **Whole-posture shifts are rare: about one every 14 to 17 seconds while talking.** 0.06 posture shifts/s in monologue (SD .07); .07/s in dialogue (SD .08).
  - Quote: "This gave us a mean average of .06 posture shifts/second (ps/s) in the monologues (SD=.07)" (Section 4.1)
  - Feeds: `body.shift_rate`
- **Posture shifts cluster at topic changes: about ten times more often than inside a topic, at just over half of all topic boundaries.** between topics 0.340/s, within 0.039/s (monologue); 0.332 vs 0.053/s (dialogue); at 53% of topic boundaries.
  - Quote: "inter-dseg 0.340 0.837 0.832 0.332 0.533 0.844; intra-dseg 0.039 0.701 0.053 0.723" (Table 4.1.1 and conclusion)
  - Feeds: `body.shift_rate`
- **A posture shift takes about two and a half seconds, longer when closing a topic.** about 2.5 s; 7.0 s when finishing a topic vs 2.7 s when the other continues it.
  - Quote: "speakers move significantly longer (7.0 seconds) when finishing a topic than when the topic is continued by the other interlocutor (2.7 seconds)" (Section 4.1)
  - Feeds: `body.shift_rate`

### Harley 2006: Disruption of sitting balance after stroke: influence of spoken output

[Paper page](../research/papers/harley-2006-disruption-sitting-balance-after.md)

- **Seated bodies sway more when people think of words to say, but not when they repeat a syllable.** sway path cm per 1 min: still 86.3 (19.3), generating words 104.0 (25.5), repeating 'ba' 86.2 (23.2); RMS shift cm: 0.37 (0.12), 0.79 (0.39), 0.40 (0.17).
  - Quote: "Control 86.3 (19.3) 104.0 (25.5) 86.2 (23.2) 0.37 (0.12) 0.79 (0.39) 0.40 (0.17)" (Results table, control group)
  - Feeds: `body.sway_when_finding_words`

### Meisingset 2015: Evidence for a general stiffening motor control pattern in neck pain: a cross sectional study

[Paper page](../research/papers/meisingset-2015-evidence-general-stiffening-motor.md)

- **Healthy adults moving their head as far as they can at a speed they choose peak at about 85 to 160 degrees per second.** peak velocity deg/s (95% CI): nod 115.6 (108.4 to 122.8), turn 158.9 (149.6 to 168.3), tilt 85.7 (80.6 to 90.7); range deg: 126.2, 140.7, 72.6.
  - Quote: "Peak velocity ( deg/s) 115.6 (108.4-122.8)" (Table 3, healthy controls (n = 91), flexion/extension)
  - Feeds: `neck.side_effect_of_turn`, `neck.fastest`
- **Even for the whole head, a full turn comes with some movement in the other planes, and a full tilt comes with a great deal.** conjunct motion deg: during nod 16.5 (15.6 to 17.4), turn 25.1 (23.5 to 26.7), tilt 62.5 (57.5 to 67.5).
  - Quote: "CM ( deg) 62.5 (57.5-67.5)" (Table 3, healthy controls, lateral flexion)
  - Feeds: `neck.side_effect_of_turn`

### Rochet-Capellan 2013: Changes in breathing while listening to read speech: the effect of reader and speech mode

[Paper page](../research/papers/rochetcapellan-2013-changes-breathing-while-listening.md)

- **While listening to speech, a full breath takes about 3 to 3.4 s.** 3.3 s and 3.44 s (experiment 1, by reader), 3.15 s (experiment 2), 2.94 s (experiment 3).
  - Quote: "3.3 s for subjects listening to the female and 3.44 s for subjects listening to the male reader." (Results, experiments 1 to 3)
  - Feeds: `breath.listening_cycle`

### Rochet-Capellan 2014: Take a breath and take the turn: how breathing meets turns in spontaneous dialogue

[Paper page](../research/papers/rochetcapellan-2014-take-breath-take-turn.md)

- **Breaths while listening are shorter and more even than breaths while speaking, and people usually start to talk early in the out-breath.** speech starts in the first 25% of the breathing out phase in more than 50% of cases; about 80% of turns take fewer than four breaths.
  - Quote: "Approximately 80% of all smooth and interruption turns included less than four breathing cycles." (Results and Table 1)
  - Feeds: `breath.speech_starts_in_out_breath`

### Röijezon 2010: Kinematics of fast cervical rotations in persons with chronic neck pain: a cross-sectional and reliability study

[Paper page](../research/papers/roijezon-2010-kinematics-fast-cervical-rotations.md)

- **When told to turn the head as fast as possible healthy women reach about 350 degrees per second.** 348 ± 92 deg/s (n = 49); retest group 365 ± 96 and 345 ± 82 (n = 16).
  - Quote: "Peak Speed (degrees/s) / CON / 348 ± 92** / 74.6% / 73.5%" (Table 4 and Table 3)
  - Feeds: `neck.fastest`

### Sidenmark 2019: Eye, Head and Torso Coordination During Gaze Shifts in Virtual Reality

[Paper page](../research/papers/sidenmark-2019-eye-head-torso-coordination.md)

- **The torso generally stays out of gaze shifts under 45 degrees, and when it joins it starts about half a second after the head.** not used under 45 deg; onset on average 550 ms after the head movement; standing with targets of 45 deg or more: used in 85% of horizontal and diagonal shifts, 300 ms lag.
  - Quote: "Torso movement was generally not used in conjunction with the gaze shift for amplitudes under 45 deg." (Section 4.1.2)
  - Feeds: `body.joins_turn`

### Takashima 2017: Effects of posture on chest-wall configuration and motion during tidal breathing in normal men

[Paper page](../research/papers/takashima-2017-effects-posture-chest-wall.md)

- **At rest, seated, the upper chest rises and moves forward by only about 2 mm per breath; the belly moves more.** mm, sitting: upper chest up 1.94 ± 1.07, forward 1.91 ± 1.37; lower front ribs up 2.58 ± 1.26, forward 2.81 ± 1.14; belly forward 4.79 ± 2.60.
  - Quote: "A-RCp / cranio-caudal / 1.14 ± 0.68 / 0.68 ± 0.34 / 1.94 ± 1.07*++" (Table 3, Sitting column)
  - Feeds: `breath.chest_travel`

### Tamiya 2021: Measurement of chest wall motion using a motion capture system with the one-pitch phase analysis method

[Paper page](../research/papers/tamiya-2021-measurement-chest-wall-motion.md)

- **At rest seated, people breathe about 16 times a minute, with the out-breath a bit longer than the in-breath.** median (IQR): rate 16.0 (11.9 to 18.6)/min; in 1.60 s (1.35 to 2.15); out 2.20 s (1.85 to 2.68); whole 3.75 s (3.23 to 5.03).
  - Quote: "RR (breath/min) / 16.0 (11.9-18.6)" (Table 2 (n = 48))
  - Feeds: `breath.quiet_rate`, `breath.quiet_in_out`

### Wang 2010: Breath Group Analysis for Reading and Spontaneous Speech in Healthy Adults

[Paper page](../research/papers/wang-2010-breath-group-analysis-reading.md)

- **In spontaneous talk people speak for about 4 to 5 seconds on one breath and take a breath of about 0.6 s.** breath group 4.35 ± 0.72 s spontaneous, 3.50 ± 0.62 s reading (by person); 4.88 (SD 1.93) and 4.05 (SD 1.5) s over all groups; inhale 0.58 ± 0.08 s and 0.55 ± 0.12 s; over all, 0.57 and 0.54 (SD 0.18).
  - Quote: "BGD, s / 3.50 ± 0.62 / 4.35 ± 0.72 / -3.85 / 0.002 (reading, then spontaneous)" (Table 1 and results text)
  - Feeds: `breath.talk_in`, `breath.talk_out`

### Zhou 2019: Intervertebral Range of Motion Characteristics of Normal Cervical Spinal Segments (C0-T1) during In Vivo Neck Motions

[Paper page](../research/papers/zhou-2019-intervertebral-range-motion-characteristics.md)

- **In a full head turn nearly three quarters of the rotation happens at one joint at the top of the neck (C1-C2).** C1-2 73.2±17.3% of rotation; each lower joint under 10%.
  - Quote: "73.2±17.3% of the cervical rotation; each of other segments contributed less than 10% of the cervical rotation" (Results text)
  - Feeds: `neck.turn_split`
- **Forward and backward nodding is spread down the whole neck, largest at C4-C5 and C5-C6, with about a fifth at the top two joints.** degrees: C0-1 6.3±1.6, C1-2 13.7±4.2, C2-3 9.5±2.4, C3-4 14.9±4.0, C4-5 19.4±2.9, C5-6 17.1±4.2, C6-7 12.3±4.2, C7-T1 4.1±2.7; total 94.5±13.8; shares C0-1 6.6±1.4%, C1-2 14.5±4.4%, C7-T1 4.5±2.9%.
  - Quote: "they contributed 6.6±1.4%, 14.5±4.4%, and 4.5±2.9% of the overall FE ROM" (Table 2, FE column, and text)
  - Feeds: `neck.nod_split`
- **Sideways tilt is shared fairly evenly by the joints below C2.** degrees: C0-1 1.9±1.5, C1-2 7.6±2.7, C2-3 11.3±4.5, C3-4 12.4±3.1, C4-5 9.8±2.4, C5-6 10.0±2.3, C6-7 10.6±3.3, C7-T1 5.0±2.8; total 60.5±14.4; shares C0-1 2.9%, C1-2 13.2%, C7-T1 8.1%.
  - Quote: "which contributed 2.9±1.8%, 13.2±6.3%, and 8.1±3.8% of the overall LB ROM" (Table 2, LB column, and text)
  - Feeds: `neck.tilt_split`

## Background

### Bernardet 2019: Speech Breathing in Virtual Humans: An Interactive Model and Empirical Study

[Paper page](../research/papers/bernardet-2019-speech-breathing-virtual-humans.md)

- **Showing breathing motion on a talking virtual human changed ratings only slightly and not always for the better.** 7-point: dynamism in casual talk 4.23 with motion, 4.07 without; formal 4.42 with, 4.55 without (p = .045); trust with human voice 4.83 with, 4.98 without; TTS voice 3.82 with, 3.75 without (p = .049).
  - Quote: "there was an interaction between dialog type and breathing motion [F(1, 59) = 4.18, p = .045" (Results)
- **Audible breath sounds raised human-likeness for casual human speech but lowered it for casual TTS speech.** behaves like a human: human voice casual 5.26 audible, 5.01 silent; TTS casual 3.07 audible, 3.29 silent; TTS formal 3.63 audible, 3.48 silent; interaction F(1,59) = 7.00, p = .010.
  - Quote: "there was an interaction between speech type, dialog type, and breathing sound [F(1, 59) = 7.00, p = .010" (Results)

### Cassell 2001: Non-Verbal Cues for Discourse Structure

[Paper page](../research/papers/cassell-2001-non-verbal-cues-discourse.md)

- **Posture shifts also gather at turn changes, most of all when a new turn opens a new topic.** between turns 0.140/s, within 0.022/s; new topic at turn start 0.562/s (54% of cases).
  - Quote: "inter-dseg/start-turn 0.562 0.542" (Tables 4.1.2 and 4.1.3)

### Zhou 2019: Intervertebral Range of Motion Characteristics of Normal Cervical Spinal Segments (C0-T1) during In Vivo Neck Motions

[Paper page](../research/papers/zhou-2019-intervertebral-range-motion-characteristics.md)

- **At the top neck joint, turning brings tilt with it and tilting brings turn with it.** C1-2: turn task gave 21.3±10.1 deg of coupled tilt; tilt task gave 20.0±14.7 deg of coupled turn (against 7.6±2.7 deg tilt).
  - Quote: "the AT neck task caused a large coupled LB ROM (21.3±10.1 deg); the coupled AT ROM (20.0±14.7 deg, p=0.037)" (Results text)
