# Blinks

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Alsaeedi 2019: Real-Time Eyeblink Detector and Eye State Classifier for Virtual Reality (VR) Headsets (Head-Mounted Displays, HMDs)

[Paper page](../research/papers/alsaeedi-2019-real-time-eyeblink-detector.md)

- **Phase times of spontaneous blinks from Bologna and colleagues, as tabulated by a later paper.** closing 71.5 +/- 4.7 ms; pause 13.7 +/- 3.3 ms; reopening 171.5 +/- 13.8 ms; total about 256.7 ms (voluntary: 70.8, 44.2, 168.5 ms). (As cited by this paper.)
  - Quote: "Closing duration / 70.8 ± 4.3 / 71.5 ± 4.7" (Table 1 and Table 2)
  - Feeds: `blink.close_time`, `blink.closed_time`, `blink.open_time`, `blink.total_time`

### Bentivoglio 1997: Analysis of blink rate patterns in normal subjects

[Paper page](../research/papers/bentivoglio-1997-analysis-blink-rate-patterns.md)

- **Mean blink rate rises from reading to rest to conversation.** rest 17/min; conversation 26/min; reading 4.5/min. (Abstract only.)
  - Quote: "Mean BR at rest was 17 blinks/min, during conversation it increased to 26, and it was as low as 4.5 while reading." (abstract)
  - Feeds: `blink.rate_talking`, `blink.rate_quiet`, `blink.gap_talking`, `blink.gap_quiet`, `with_the_lip_model.one_blink_clock`

### Borges 2010: Distribution of spontaneous inter-blink interval in repeated measurements with and without topical ocular anesthesia

[Paper page](../research/papers/borges-2010-distribution-spontaneous-inter-blink.md)

- **Times between blinks follow a log-normal (skewed) distribution, stable across repeat sessions.** log-normal; 13.7 +/- 7.8 and 13.1 +/- 8.5 blinks/min.
  - Quote: "The Kolmogorov test showed that the 3 conditions followed a Log Normal distribution (J pattern)." (Abstract, Results)
  - Feeds: `blink.gap_talking`, `blink.gap_quiet`

### Brych 2021: How the motor aspect of speaking influences the blink rate

[Paper page](../research/papers/brych-2021-how-motor-aspect-speaking.md)

- **Moving the mouth to talk raises blink rate even with no sound.** silent talking 19.15 (SEM 2.03)/min; normal talking 23.05 (SEM 2.07)/min.
  - Quote: "blinking was significantly enhanced during “talking without sound” (mean: 19.15, SEM: 2.03) which was only slightly less than during “normal talking” (mean: 23.05, SEM: 2.07)." (Experiment 1 discussion)
  - Feeds: `blink.rate_talking`

### Cardona 2013: Blinking and Driving: the Influence of Saccades and Cognitive Workload

[Paper page](../research/papers/cardona-2013-blinking-driving-influence-saccades.md)

- **In real driving, most gaze shifts over 10 degrees had a blink, and over half had a head movement.** 87.5% with blink; 59.4% with head movement; 20.3 +/- 1.6 blinks/min.
  - Quote: "An average of 87.5% of large amplitude saccades were accompanied by a blink" (Results, p. 3; Table 2)
  - Feeds: `blink.with_gaze_shift`

### Chidi-Egboka 2023: Blink Rate Measured In Situ Decreases While Reading From Printed Text or Digital Devices, Regardless of Task Duration, Difficulty, or Viewing Distance

[Paper page](../research/papers/chidiegboka-2023-blink-rate-measured-situ.md)

- **Conversation blink rate and mean interval measured with a wearable tracker.** conversation 32.4 +/- 12.4/min, interval 1.5 +/- 0.6 s; walking 31.3 +/- 15.5/min, 1.9 +/- 1.3 s; reading 10.7 +/- 9.7/min, 9.6 +/- 8.7 s.
  - Quote: "conversation (mean 32.4 ± 12.4 blinks/min; 1.5 ± 0.6 seconds)" (Abstract)
  - Feeds: `blink.rate_talking`, `blink.gap_talking`

### Doughty 2001: Consideration of Three Types of Spontaneous Eyeblink Activity in Normal Humans: during Reading and Video Display Terminal Use, in Primary Gaze, and while in Conversation

[Paper page](../research/papers/doughty-2001-consideration-three-types-spontaneous.md)

- **Normal 95% ranges by situation from pooled published studies.** reading 1.4-14.4/min; primary gaze 8.0-21.0/min; conversation 10.5-32.5/min. (Abstract only.)
  - Quote: "reading-SEBR should be between 1.4 and 14.4 eyeblinks/min, primary gaze-SEBR between 8.0 and 21.0 eyeblinks/min and conversational-SEBR between 10.5 and 32.5" (Abstract)
  - Feeds: `blink.rate_talking`, `blink.rate_quiet`

### Dziemianko 2009: HMM-based Automatic Eye-blink Synthesis from Speech

[Paper page](../research/papers/dziemianko-2009-hmm-based-automatic-eye.md)

- **Median blink length in videos of people talking.** median about 198 ms (6 frames); about 800 blinks in 45 min.
  - Quote: "The median length of blinks in data set is around 6 video frames (198ms)." (Sections 2.3 and 3)
  - Feeds: `blink.total_time`

### Evinger 1994: Not looking while leaping: the linkage of blinking and saccadic gaze shifts

[Paper page](../research/papers/evinger-1994-not-looking-while-leaping.md)

- **Large gaze shifts nearly always come with a lid-closing signal.** 97% of gaze shifts larger than 33 deg; all head turns greater than 17 deg with eyes closed. (Abstract only.)
  - Quote: "EMG occurred with 97% of saccadic gaze shifts larger than 33 deg" (Abstract)
  - Feeds: `blink.with_gaze_shift`
- **The blink starts together with the head or eye movement.** EMG 39.3 ms before head movement (eyes closed). (Abstract only.)
  - Quote: "the EMG activity began an average of 39.3 ms before the start of the head movement" (Abstract)
  - Feeds: `blink.with_gaze_shift`

### Ford 2013: Modelling the human blink: a computational model for use within human-robot interaction

[Paper page](../research/papers/ford-2013-modelling-human-blink-computational.md)

- **Most blinks in conversation fall close in time to another act, such as a nod, a look away or speech.** 71% of 2007 blinks within +/-375 ms; chance 23%; 48-71% directly related. (Abstract only.)
  - Quote: "Seventy-one percent of the total 2007 analysed blinks co-occurred with these behaviours within a time window of +/ 375 ms" (Abstract)
  - Feeds: `blink.near_other_acts`

### Hömke 2017: Eye Blinking as Addressee Feedback in Face-To-Face Conversation

[Paper page](../research/papers/homke-2017-eye-blinking-as-addressee.md)

- **Listener blinks cluster right at the end of the speaker's phrase or turn unit.** mode 52 ms, median 20 ms, mean -20 ms from unit end; 411 blinks.
  - Quote: "estimated mode = 52 ms, median = 20 ms, mean = -20 ms" (Results, p. 58; Figure 1)
  - Feeds: `blink.listener_after_phrase_end`
- **About one listener blink in seven is a long one.** 61 of 411 blinks lasted 410 ms or more, 14.8%. The paper also calls 410 ms the cut for the longest 25%, which does not fit its counts.
  - Quote: "This resulted in 350 short blinks (<410 ms) and 61 long blinks (≥410 ms)." (Methods, p. 57)
  - Feeds: `blink.listener_long`
- **Listeners in conversation blinked about 30 times a minute, with a wide spread.** 30.53/min, SD 20.43.
  - Quote: "mean blinks per minute = 30.53; SD = 20.43" (Results, p. 58)
  - Feeds: `blink.rate_talking`

### Hömke 2018: Eye blinks are perceived as communicative signals in human face-to-face interaction

[Paper page](../research/papers/homke-2018-eye-blinks-perceived-as.md)

- **Viewers respond to blink length: a listener avatar's long blink with a nod makes speakers answer more briefly.** short 208 ms, long 607 ms; long vs short -2.86 s answer length (SE 1.42), p = .044.
  - Quote: "(β = -2.86, SE = 1.42, t = -2.016, p = .044)" (Abstract, Materials, Results)
  - Feeds: `blink.listener_long`

### Johnston 2013: The interblink interval in normal and dry eye subjects

[Paper page](../research/papers/johnston-2013-interblink-interval-normal-dry.md)

- **Interval between blinks for healthy eyes, log-normal shape, with autocorrelation between neighbours.** mean 5.97 s normal (2.56 s dry eye); example histogram of 1 s bins 0%, 42%, 33%, 16%, 8%.
  - Quote: "Mean IBI was 5.97 seconds for normal versus 2.56 seconds for dry eye subjects (ratio: 2.33, P = 0.004)." (abstract; figure 1 and 2 legends)
  - Feeds: `blink.gap_talking`, `blink.gap_quiet`

### Kassem 2006: Asymmetry of Blinking

[Paper page](../research/papers/kassem-2006-asymmetry-blinking.md)

- **One lid starts closing a few ms before the other in people with lid asymmetry; in others the gap is under 1 ms.** 5.7 ms (left-first people), 5.3 ms (right-first), 0.63 ms (others).
  - Quote: "was not significantly different (0.63 ms)" (Results, Characteristics of Eyelid Asymmetry)
  - Feeds: `blink.left_right_gap`

### Kwon 2013: High-speed camera characterization of voluntary eye blinking kinematics

[Paper page](../research/papers/kwon-2013-high-speed-camera-characterization.md)

- **Voluntary blinks are longer; the last half millimetre of opening takes as long as the rest.** total 572 +/- 25 ms; 299 +/- 8 ms to 97% reopened; closed 58 +/- 4 ms; late opening 273 +/- 23 ms; peak 243 +/- 9 mm/s closing, 157 +/- 5 mm/s opening.
  - Quote: "The peak speed reached 243 ± 9 mm s-1 and 157 ± 5 mm s-1 during the closing and opening phase, respectively" (Results; Table 1)
  - Feeds: `blink.curve`, `blink.open_curve`

### Mastropietro 2009: Upper and lower eyelid position in different degrees of downgaze and upgaze

[Paper page](../research/papers/mastropietro-2009-upper-lower-eyelid-position.md)

- **Eye opening height changes with gaze up or down; the lower lid moves too.** opening 10.8 mm ahead, 8.7 mm at 20 deg down, 7.8 mm at 30 deg down; lower lid to pupil centre 6.6 mm ahead, 9.0 mm at 30 deg up, 4.8 mm at 30 deg down; upper lid to pupil centre 4.1 mm ahead, 2.55 mm at 30 up, 3.1 mm at 30 down.
  - Quote: "o valor da PPO (10,8 mm) só foi significativamente diferente dos obtidos em infraducção em -20 (8,7 mm)" (Results, p. 773)
  - Feeds: `eyes.lid_follows`

### Nakano 2010: Eyeblink entrainment at breakpoints of speech

[Paper page](../research/papers/nakano-2010-eyeblink-entrainment-at-breakpoints.md)

- **Listeners blink shortly after the speaker blinks, only at the ends of and pauses in speech, and only with sound.** 0.25-0.5 s delay. (Abstract only.)
  - Quote: "listeners blinked with a delay of 0.25-0.5 s after the speaker blinked" (Abstract)
  - Feeds: `blink.listener_after_phrase_end`

### Nomura 2018: Threshold-varying integrate-and-fire model reproduces distributions of spontaneous blink intervals

[Paper page](../research/papers/nomura-2018-threshold-varying-integrate-fire.md)

- **People differ in the shape of their interval distribution.** positively skewed 62.0% (31/50); no peak 22.0% (11/50); bimodal 12.0% (6/50); normal 4.0% (2/50). (As cited by this paper.)
  - Quote: "most common distribution was positively skewed (62.0%, 31/50 people)" (text citing ref 19)
  - Feeds: `blink.gap_talking`

### Nystrom 2024: What is a blink? Classifying and characterizing blinks in eye openness signals

[Paper page](../research/papers/nystrom-2024-what-blink-classifying-characterizing.md)

- **Alert people's closing time is about half the opening time.** closing 63 ms; opening 138 ms; blink duration about 200 ms. (As cited by this paper.)
  - Quote: "the closing time (63 ms) was much shorter than the opening time (138 ms)." (Text citing Caffier et al. (2003))
  - Feeds: `blink.close_time`, `blink.open_time`

### Pitigoi 2024: Attentional Modulation of Eye Blinking Is Altered by Sex, Age, and Task Structure

[Paper page](../research/papers/pitigoi-2024-attentional-modulation-eye-blinking.md)

- **Large sample shows very wide individual spread in blink rate.** median 10.0 (+/-7.2)/min task; 8.2 (+/-6.0)/min free viewing; individuals 0.2 to 59/min.
  - Quote: "Median blink rate across all participants was 10.0 (±7.2) bpm in the IPAST and 8.2 (±6.0) bpm in FV" (Results)
  - Feeds: `blink.rate_quiet`
- **Median blink duration in the largest sample found.** 192 (+/-34) ms task; 170 (+/-30) ms free viewing; individual medians 78 to 392 ms.
  - Quote: "was 192 (±34) ms in the IPAST and 170 (±30) ms in FV" (Results)
  - Feeds: `blink.total_time`

### Schuhmann 2024: Automated analysis of spontaneous eye blinking in patients with acute facial palsy or facial synkinesis

[Paper page](../research/papers/schuhmann-2024-automated-analysis-spontaneous-eye.md)

- **Natural blink duration in healthy adults watching a film.** 199.7 +/- 42.8 ms (left), 199.9 +/- 48.9 ms (right); 12.7 +/- 10.6 blinks/min.
  - Quote: "Duration, ms / 199.7 ± 42.8 / 199.9 ± 48.9 / 0.787" (Table 3, healthy probands)
  - Feeds: `blink.total_time`
- **About half of natural blinks closed fully.** 7.4 +/- 8 complete of 12.7 +/- 10.6 per min.
  - Quote: "About 7 blinks per minute, i.e. about half of all blinks produced a complete eye closure in healthy probands." (Table 3, complete eye closure, healthy probands)
  - Feeds: `blink.share_not_fully_closed`

### Sforza 2008: Spontaneous blinking in healthy persons: an optoelectronic study of eyelid motion

[Paper page](../research/papers/sforza-2008-spontaneous-blinking-healthy-persons.md)

- **Full closure is a minority of blinks even in young men; women most often close half to three quarters.** young men full or nearly full 44%; women most often 51-75% of maximum excursion. (Abstract only.)
  - Quote: "On average, young men closed the eyes completely (or almost completely) 44% of times" (Abstract)
  - Feeds: `blink.share_not_fully_closed`

### Talens-Estarelles 2021: Blinking kinematics characterization during digital displays use

[Paper page](../research/papers/talensestarelles-2021-blinking-kinematics-characterization-during.md)

- **Closing time of natural blinks while looking ahead.** 41.6 ms, 95% CI 37.0-46.2.
  - Quote: "Closing duration (ms) 41.6 [37.0 46.2]" (Results table, Control column)
  - Feeds: `blink.close_time`
- **Lid contact time of natural blinks while looking ahead.** 73.0 ms, 95% CI 59.3-86.6 (computer 44.7 ms).
  - Quote: "Contact duration (ms) 73.0 [59.3 86.6] 44.7 [39.3 50.2]" (Results table, Control column)
  - Feeds: `blink.closed_time`
- **Opening time of natural blinks is about four times the closing time.** 185.0 ms, 95% CI 156.7-213.3.
  - Quote: "Opening duration (ms) 185.0 [156.7 213.3]" (Results table, Control column)
  - Feeds: `blink.open_time`
- **Total time of a natural blink from first movement to reopening.** 299.7 ms, 95% CI 261.2-338.1 (tasks on screens 242.1 to 278.8 ms).
  - Quote: "Total duration (ms) 299.7 [261.2 338.1] 242.1 [214.7 269.5]" (Results table, Control column)
  - Feeds: `blink.total_time`
- **Lid travel and speed of natural blinks, closing 3.5 times faster than opening; smaller travel goes with lower speed across tasks.** amplitude 5.4 mm; closing 139.2 mm/s; opening 39.8 mm/s; smartphone 3.1 mm, 76.4 and 21.5 mm/s.
  - Quote: "Closing speed (mm/s) 139.2 [125.2 153.2] 118.6 [106.0 131.1]" (Results table, Control column)
  - Feeds: `blink.curve`
- **Over a third of natural blinks did not fully close.** 37.9%, 95% CI 27.7-48.1 (computer 56.0%, smartphone 10.1%).
  - Quote: "Percentage of incomplete blinks (%) 37.9 [27.7 48.1] 56.0 [45.3 66.7]" (Results table, Control column)
  - Feeds: `blink.share_not_fully_closed`

### Trutoiu 2011: Modeling and Animating Eye Blinks

[Paper page](../research/papers/trutoiu-2011-modeling-animating-eye-blinks.md)

- **Viewers rate blinks with a data-based fast-close slow-open curve as more natural than eased or linear ones; symmetric linear is worst.** model 4.57; asymmetric ease 4.28; symmetric ease 4.04; asymmetric linear 3.92; symmetric linear 3.73 (7-point scale).
  - Quote: "Our Model 4.57 (0.12); AL Ease 4.28 (0.11); SL Ease 4.04 (0.12); AL 3.92 (0.12); SL 3.73 (0.13)" (Table II, Experiment 2)
  - Feeds: `blink.curve`
- **Blinks of 7 to 9 frames at 30 fps look most natural; longer ones drop.** 7 frames 4.46; 9 frames 4.47; 11 frames 3.94; 13 frames 3.57.
  - Quote: "7 frames 4.46(0.14); 9 frames 4.47 (0.11); 11 frames 3.94 (0.12); 13 frames 3.57 (0.13)" (Table II, Experiment 2)
  - Feeds: `blink.longest_that_looks_natural`
- **Viewers prefer fully closed blinks, though half the actor's real blinks did not close.** as many as 50% not fully closed.
  - Quote: "with as many as 50% of the observed eye blinks not reaching the fully closed position" (Experiment 1 results)
  - Feeds: `blink.share_not_fully_closed`, `with_the_lip_model.one_blink_clock`
- **Adding lower-lid motion did not change how natural the blink looked.** both 4.45; vertical 4.41; horizontal 4.51; none 4.46; p = 0.31.
  - Quote: "There was no significant effect of the various types of lower eyelid motion on perceived naturalness, F(3, 17) = 1.28, p = 0.31." (Table III, Experiment 3)
  - Feeds: `blink.lower_lid_needed`

### Trutoiu 2013: The Temporal Connection Between Smiles and Blinks

[Paper page](../research/papers/trutoiu-2013-temporal-connection-between-smiles.md)

- **Blinks fall close before the end of a smile, sooner than chance.** 21 frames (0.7 s) before smile offset, chance 38 frames; p = 0.016, d = 0.768.
  - Quote: "Eye blinks occurred in close proximity to the smile offset, specifically at an average frame distance of -21 frames." (Results)
  - Feeds: `blink.before_smile_ends`
- **Blinks tend to be held back before a smile starts.** 51 frames (1.7 s) before onset, chance 38; p = 0.098 (marginal).
  - Quote: "Blinks occurred before smile onsets at a distance of -51 frames, which suggests a suppression effect." (Results)
  - Feeds: `blink.before_smile_ends`

### Willett 2023: The perceptual consequences and neurophysiology of eye blinks

[Paper page](../research/papers/willett-2023-perceptual-consequences-neurophysiology-eye.md)

- **Review ranges for blink phases.** down 75-100 ms (Evinger 1991) or 50-130 ms (Stern 1984); full closure 10-50 ms; whole blink 250-450 ms. (As cited by this paper.)
  - Quote: "The down phase lasts between 50 and 130 ms" (Review text)
  - Feeds: `blink.close_time`, `blink.closed_time`

### Wouters 1995: Conjugacy of eyelid movements in vertical eye saccades

[Paper page](../research/papers/wouters-1995-conjugacy-eyelid-movements-vertical.md)

- **The upper lid moves with the eye in vertical gaze shifts, a little less far.** 10 deg target: lid 7.3 deg, eye 9.2 deg; 40 deg target: lid 32.0 deg (SD 4.8), eye 36.2 deg (SD 2.1).
  - Quote: "for 40 deg lid saccades, it was 4.8 deg (mean amplitude, 32.0 deg)" (chapter 2 results)
  - Feeds: `eyes.lid_follows`
- **The lid starts almost with the eye, slightly later.** 6 ms later on average (SD 4.1, range 0-20 ms).
  - Quote: "(SD = 4.1 msec; range, 0 msec to 20 msec) later than their associated eye saccades" (chapter 2 results)
  - Feeds: `eyes.lid_follows`

### Xie 2026: Conscious monitoring brings spontaneous blinking into voluntary motor control

[Paper page](../research/papers/xie-2026-conscious-monitoring-brings-spontaneous.md)

- **Rate over a 10 minute session of unprompted blinking.** 14.5/min, SD 7.7.
  - Quote: "an average spontaneous blinking rate of 14.5 blinks/min (SD = 7.7 blinks/min)" (Results)
  - Feeds: `blink.rate_quiet`

### Zhuang 2025: TalkingEyes: Pluralistic Speech-Driven 3D Eye Gaze Animation

[Paper page](../research/papers/zhuang-2025-talkingeyes-pluralistic-speech-driven.md)

- **Talking-head videos gave a high blink rate.** blinks/min mean 40.10, deviation 15.42.
  - Quote: "the blinks per minute follow a Gaussian distribution with a mean of 40.10 and a deviation of 15.42" (Eye blink section)
  - Feeds: `blink.rate_talking`

## Background

### Bentivoglio 1997: Analysis of blink rate patterns in normal subjects

[Paper page](../research/papers/bentivoglio-1997-analysis-blink-rate-patterns.md)

- **The order conversation > rest > reading holds for about two thirds of people, not all.** 67.3% conversation>rest>reading; 22.7% rest>conversation>reading; 8.0% conversation>reading>rest. (Abstract only.)
  - Quote: "The most common BR pattern was conversation > rest > reading, which occurred in 101 subjects (67.3%)" (abstract)

### Espinosa 2018: Blinking characterization from high speed video records. Application to biometric authentication

[Paper page](../research/papers/espinosa-2018-blinking-characterization-high-speed.md)

- **Average natural blink curve: closing nearly twice as fast as opening.** closed at around 0.15 s, opening around 0.25 s.
  - Quote: "The eyelid is closed at around 0.15 s and expends around 0.25 s in the opening phase." (text on Table 1)

### Espinosa 2020: Comparative analysis of spontaneous blinking and the corneal reflex

[Paper page](../research/papers/espinosa-2020-comparative-analysis-spontaneous-blinking.md)

- **Fitted shape parameters of natural blinks, with no significant left/right difference.** closing sigma 0.024 +/- 0.007 s (right), 0.025 +/- 0.008 s (left); opening tau 0.06 +/- 0.02 s (right), 0.07 +/- 0.02 s (left).
  - Quote: "σ(s) R-S 0.024 ± 0.007, L-S 0.025 ± 0.008; τ(s) R-S 0.06 ± 0.02, L-S 0.07 ± 0.02" (Table 4, columns R-S and L-S)

### Evinger 1991: Eyelid movements: Mechanisms and normal data

[Paper page](../research/papers/evinger-1991-eyelid-movements-mechanisms-normal.md)

- **Each kind of lid movement has a reliable relation between size and top speed.** no slope given in the abstract. (Abstract only.)
  - Quote: "can be uniquely and reliably characterized by their amplitude-maximum velocity relationships" (Abstract)

### Goettker 2026: Blinks are strategically coupled with head movements in unconstrained natural gaze behavior

[Paper page](../research/papers/goettker-2026-blinks-strategically-coupled-head.md)

- **Blinks dip just before a head movement and peak during it, more so with faster heads.** no ms given in abstract; more than 38,000 blinks per the university news page. (Abstract only.)
  - Quote: "Blink probability was reduced before head movement initiation and then peaked during the head movement." (Abstract)

### Khazali 2016: A new motor synergy that serves the needs of oculomotor and eye lid systems while keeping the downtime of vision minimal

[Paper page](../research/papers/khazali-2016-new-motor-synergy-that.md)

- **The eyeball also moves a little during a blink (down, nasal and a small roll).** roll 1.14 +/- 0.47 deg; blink-linked eye movement 316 to 372 ms.
  - Quote: "(Ha: 1.6 ± 0.12 deg, all subjects: 1.14 ± 0.47 deg)" (Results)

### Kim 2025: Human eyelid behavior is driven by segmental neural control of the orbicularis oculi

[Paper page](../research/papers/kim-2025-human-eyelid-behavior-driven.md)

- **Spontaneous blinks pull the upper lid toward the nose at the start and do not reach full closure on average.** medial pull at onset P < 0.002; closure below 100% P = 0.016.
  - Quote: "spontaneous blink produced significantly less than 100% closure (P = 0.016, Cohen's d = 1.67)" (Results)

### Lehmann 2016: Physiologically Inspired Blinking Behavior for a Humanoid Robot

[Paper page](../research/papers/lehmann-2016-physiologically-inspired-blinking-behavior.md)

- **A robot used these blink settings, adapted from human data. They are not human timings.** 85% single, 15% double; closing 111 +/- 31 ms, closed 20 +/- 5 ms, opening 300 +/- 123 ms; 23.3/min, interval 2.3 +/- 2.0 s.
  - Quote: "The blinks of the robot are in 85% of the cases single blinks and in 15% of the cases double blinks." (Robot blink controller settings)

### Nystrom 2024: What is a blink? Classifying and characterizing blinks in eye openness signals

[Paper page](../research/papers/nystrom-2024-what-blink-classifying-characterizing.md)

- **Lid travel and peak speeds by eye tracker, prompted blinks.** closing amplitude 8.09 mm (SD 2.01), opening 7.50 mm (SD 2.12); peak closing 285.4 deg/s (SD 104.5), peak opening 151.4 deg/s (SD 59.1).
  - Quote: "Amplitudes (M=8.09 mm, SD=2.01 mm) and peak velocities (M=285.4 deg/s, SD=104.5 deg/s) are higher during the closing phase compared to the opening phase" (Results)

### Paparella 2022: Validating a Portable Device for Blinking Analyses through Laboratory Neurophysiological Techniques

[Paper page](../research/papers/paparella-2022-validating-portable-device-blinking.md)

- **Spontaneous blink travel and peak speed, right and left lids; closing about twice as fast as opening.** amplitude 7.64 +/- 2.78 mm right, 5.13 +/- 2.54 mm left; closing 96.1 +/- 39.27 and 94.96 +/- 41.05 mm/s; opening 48.29 +/- 15.81 and 48.59 +/- 18.78 mm/s; rate 16.06 +/- 7.63/min.
  - Quote: "Clos Vel 170.38 ± 46.57 166.44 ± 46.23 96.1 ± 39.27 94.96 ± 41.05 187.46 ± 41.65" (Table 3, SMART rows, spontaneous columns (right, left); Section 3.3)

### Sforza 2008: Spontaneous blinking in healthy persons: an optoelectronic study of eyelid motion

[Paper page](../research/papers/sforza-2008-spontaneous-blinking-healthy-persons.md)

- **Closing is faster than opening in every group.** closing 40-47% faster; women 19 vs men 11 blinks/min. (Abstract only.)
  - Quote: "In all subjects, closing was performed 40-47% faster than opening; women moved faster than men." (Abstract)

### Takashima 2008: Effects of Character's Blinking Rate on Person's Impressions

[Paper page](../research/papers/takashima-2008-effects-character-s-blinking.md)

- **A human-style character at 18 blinks a minute looked friendliest; 36 looked inactive; 9 looked intelligent.** rates tested 9, 12, 18, 24, 36 blinks/min; friendliest 18. (Abstract only.)
  - Quote: "The blink animation of 18 blinks/min with a humanstyle character can produce the friendliest impression." (Abstract)

### Trutoiu 2011: Modeling and Animating Eye Blinks

[Paper page](../research/papers/trutoiu-2011-modeling-animating-eye-blinks.md)

- **Blinks with a fast close and slow open taken from real data looked most natural; symmetric linear blinks looked worst.** Naturalness, mean (SE): data model 4.57 (0.12); asymmetric ease 4.28 (0.11); symmetric ease 4.04 (0.12); asymmetric linear 3.92 (0.12); symmetric linear 3.73 (0.13); F(4, 39) = 11.52, p < 0.001.
  - Quote: "We found a significant main effect of profile, F(4, 39) = 11.52, p < 0.001" (Table II, Experiment 2)
- **Blinks of 7 to 9 frames at 30 fps looked more natural than 11 or 13 frames.** 7 frames 4.46 (0.14); 9 frames 4.47 (0.11); 11 frames 3.94 (0.12); 13 frames 3.57 (0.13); F(3, 40) = 23.40, p < 0.001.
  - Quote: "a significant main effect for blink duration, F(3, 40) = 23.40, p < 0.001" (Table II, Experiment 2)
- **Adding lower eyelid motion to blinks did not change perceived naturalness.** Both 4.45 (0.83); vertical 4.41 (0.92); horizontal 4.51 (0.86); none 4.46 (0.89); F(3, 17) = 1.28, p = 0.31.
  - Quote: "Both 4.45 (0.83); Vertical 4.41 (0.92); Horizontal 4.51 (0.86); None 4.46 (0.89)" (Table III, Experiment 3)

### Willett 2023: The perceptual consequences and neurophysiology of eye blinks

[Paper page](../research/papers/willett-2023-perceptual-consequences-neurophysiology-eye.md)

- **During a blink the lower lid slides toward the nose.** 3-5 mm nasal. (As cited by this paper.)
  - Quote: "the lower eyelid begins to move 3-5 millimeters in a nasal horizontal direction" (Review text citing Doane (1980))

### Wouters 1995: Conjugacy of eyelid movements in vertical eye saccades

[Paper page](../research/papers/wouters-1995-conjugacy-eyelid-movements-vertical.md)

- **Example speeds for a very large 30 degree blink, down against up.** 30 deg down phase 840 deg/s; same size up phase 400 deg/s. (As cited by this paper.)
  - Quote: "the same amplitude up-phase attains a maximum speed of 400 deg/sec (Evinger et al., 1991)" (chapter 1.4 and 2.5)
- **The two lids differ slightly in how far they move when gaze shifts vertically.** about 8% of target size for lids, about 1% for eyes.
  - Quote: "Nonconjugacy of lid saccades averaged approximately 8% of the target amplitude, irrespective of saccadic direction." (chapter 2 results)

### Wouters 2001: Upper Eyelid Motility in Blepharoptosis and in the Aging Eyelid

[Paper page](../research/papers/wouters-2001-upper-eyelid-motility-blepharoptosis.md)

- **Second data set for 40 degree vertical gaze shifts.** down: lid 32.3 +/- 5.4, eye 36.9 +/- 2.4 deg; up: lid 30.0 +/- 4.7, eye 35.4 +/- 1.7 deg; lid peak 419.7 +/- 143.7 (down) and 401.7 (up) deg/s.
  - Quote: "YC 32.3 ± 5.4 36.9 ± 2.4 30.0 ± 4.7 35.4 ± 1.7 419.7 ± 143.7 395.7 ± 94.7 401.7 ± 11.4 431.8 ± 83.3" (Table 4, row YC)
