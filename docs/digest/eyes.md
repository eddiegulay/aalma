# Eyes

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Acarturk 2021: Gaze aversion in conversational settings: An investigation based on mock job interview

[Paper page](../research/papers/acarturk-2021-gaze-aversion-conversational-settings.md)

- **Interviewers (mostly listening) held the face and looked away briefly.** contact 3890 ms (SD 4935); aversion 286 ms (SD 300); 96% contact fixations.
  - Quote: "the interviewers conducted sustained face contacts (M = 3890 ms, SD = 4935 ms)" (Experiment 1 text; Table 3)
  - Feeds: `eyes.away_time_listening`
- **People answering interview questions looked away longer and mostly to the side.** contact 1820 ms (SD 1878); aversion 830 ms (SD 1230); 73% contact, 27% aversion fixations; 39% right, 18 to 20% down/diagonal/left, 3% up.
  - Quote: "we can see a 39% chance of right aversion after a contact" (Table 3 and Experiment 2 text)
  - Feeds: `eyes.away_time_talking`, `eyes.away_direction`

### Andrist 2013: Conversational Gaze Aversion for Virtual Agents

[Paper page](../research/papers/andrist-2013-conversational-gaze-aversion-virtual.md)

- **While speaking, people looked away for about 2 s at intervals of about 4.8 s.** length 1.96 s (SD 0.32); between 4.75 s (SD 1.39).
  - Quote: "Length (sec) 1.96 (SD = 0.32); Between (sec) 4.75 (SD = 1.39)" (Table 1, Intimacy, Speaking)
  - Feeds: `eyes.away_time_talking`, `eyes.away_every_talking`
- **While listening, look-aways were shorter and rarer.** length 1.14 s (SD 0.27); between 7.21 s (SD 1.88).
  - Quote: "Length (sec) 1.14 (SD = 0.27); Between (sec) 7.21 (SD = 1.88)" (Table 1, Intimacy, Listening)
  - Feeds: `eyes.away_time_listening`, `eyes.away_every_listening`
- **Look-aways tied to thinking were longest and began before the thinking event.** length 3.54 s (SD 1.26); start 1.32 s before (0.47); end 2.23 s after (0.63).
  - Quote: "Length 3.54 (SD = 1.26); Start 1.32 before (SD = 0.47); End 2.23 after (SD = 0.63)" (Table 1, Cognitive)
  - Feeds: `eyes.away_time_thinking`
- **Most turns opened with a look-away starting about a second before speech.** 73.1% of utterance starts; length 2.30 s (1.10); start 1.03 s before (0.39); end 1.27 s after (0.51).
  - Quote: "Frequency 73.1; Length 2.30 (SD = 1.10); Start 1.03 before (SD = 0.39); End 1.27 after (SD = 0.51)" (Table 1, Turn-taking, Utterance Start)
  - Feeds: `eyes.away_at_turn_start`, `eyes.back_before_turn_end`
- **Thinking look-aways go up most; ordinary ones go sideways most.** up/down/side: thinking 39.3/29.4/31.3%; ordinary 13.7/28.8/57.5%; turn-taking 21.3/29.5/49.2%.
  - Quote: "Cognitive 39.3 29.4 31.3; Intimacy-modulating 13.7 28.8 57.5; Turn-taking 21.3 29.5 49.2" (Table 2)
  - Feeds: `eyes.away_direction`

### Binetti 2016: Pupil dilation as an index of preferred mutual gaze duration

[Paper page](../research/papers/binetti-2016-pupil-dilation-as-index.md)

- **People felt most at ease with a direct look lasting about 3.3 s.** 3295 ± 706 ms.
  - Quote: "The mean duration of PGD was 3295 ± 706 ms" (Results)
  - Feeds: `eyes.longest_comfortable_look`

### Collewijn 1988: Binocular co-ordination of human horizontal saccadic eye movements

[Paper page](../research/papers/collewijn-1988-binocular-co-ordination-human.md)

- **Small saccades speed up and slow down almost evenly; large ones speed up fast and slow down for longer.** acceleration share of duration about 0.45 up to 10 deg, falling to about 0.20 at 50 deg and larger. (Abstract only.)
  - Quote: "decreased from about 0.45 for saccades up to 10 deg to about 0.20 for saccades of 50 deg and larger" (Abstract)
  - Feeds: `eyes.jump_curve`

### Collewijn 2000: Early components of the human vestibulo-ocular response to head rotation: latency and gain

[Paper page](../research/papers/collewijn-2000-early-components-human-vestibulo.md)

- **Eyes counter-rotate almost at once when the head turns.** 8.6 ms latency; early gain about 1.1.
  - Quote: "average VOR latency (for pooled eyes, directions, and subjects) was calculated as 8.6 ms." (Abstract)
  - Feeds: `eyes.hold_target_when_head_moves`

### Fang 2015: Eye-Head Coordination for Visual Cognitive Processing

[Paper page](../research/papers/fang-2015-eye-head-coordination-visual.md)

- **Head share is small for one-saccade shifts, larger with several saccades, and larger sideways than up and down.** slope 0.23 horizontal, 0.11 vertical (one saccade); 0.44 and 0.30 (three saccades).
  - Quote: "Slope magnitude was 0.23 in the horizontal component and 0.11 in vertical component for one saccade ... and 0.44 and 0.30 for three saccades." (Results)
  - Feeds: `eyes.head_share`
- **A head turn while looking around lasts 0.2 to 0.8 s, growing with the look.** 200 to 800 ms in this study; around 400 ms in earlier studies it cites.
  - Quote: "In the present study, head movement duration varied between 200-800 ms, depending on gaze amplitude and the number of saccades." (Discussion)
  - Feeds: `eyes.head_turn_time`

### Garau 2001: The Impact of Eye Gaze on Communication using Humanoid Avatars

[Paper page](../research/papers/garau-2001-impact-eye-gaze-communication.md)

- **Eyes tied to whose turn it was beat random eyes on every measure.** mean counts of high answers, turn-linked / random / voice only: 4.5, 4.0, 3.4 of 6; 1.1, 0.7, 1.2 of 2; 3.2, 2.7, 2.8 of 5.
  - Quote: "the mean and standard deviations of the counts of ‘high’ responses (7, 8 or 9)" (Table 1 and text)
  - Feeds: `viewer.eyes_random_equals_still`
- **Rule timings used for the winning gaze avatar.** Speaking: 1.8 s at partner, 2.1 s away, 14 glances/min; listening: 2.5 s at partner, 1.6 s away, 17 glances/min; away angle 0 to 15 degrees uniform. (As cited by this paper.)
  - Quote: "chosen randomly from a uniformly distributed range of 0 to 15 degrees" (Gaze model section)
  - Feeds: `eyes.away_every_talking`, `eyes.away_angle`

### Goossens 1997: Human eye-head coordination in two dimensions under different sensorimotor conditions

[Paper page](../research/papers/goossens-1997-human-eye-head-coordination.md)

- **The head started about 60 ms after the eye for seen targets, less for heard ones, varying widely.** visual: eye 212 ± 40 ms, head 275 ± 37, lag 63 ± 36; auditory lag 28 ± 39.
  - Quote: "mean 212±40 275±37 0.57±0.04 0.59 63±36 734 207±51 236±57 0.82±0.04 0.74 28±39 716" (Table 2 pooled row; Figure 6 caption)
  - Feeds: `eyes.head_starts_later`
- **Head moved in nearly every gaze shift, even small ones, by about 0.43 of the gaze size.** head gain 0.43 ± 0.20 (visual), 0.59 ± 0.18 (auditory).
  - Quote: "mean 0.89±0.05 0.69±0.13 0.43±0.20 0.59±0.18" (Table 1 mean row)
  - Feeds: `eyes.head_share`, `eyes.eyes_only_zone`

### Harwood 1999: The Spectral Main Sequence of Human Saccades

[Paper page](../research/papers/harwood-1999-spectral-main-sequence-human.md)

- **Saccade duration grows in a straight line with size.** mean 24.7 ms + 2.80 ms/deg (range across people 20.3 to 30.4 ms, 2.22 to 3.37 ms/deg), fit 4 to 20 deg.
  - Quote: "linear regression over the linear portion (4-20 deg) gave a slope (T-A slope) range of 2.22-3.37 msec/ deg" (Table 2, Mean row; Results)
  - Feeds: `eyes.jump_time`
- **Velocity curve is nearly symmetric for 5 to 10 degree saccades; peak is about 1.65 times the mean speed.** peak/mean velocity Q 1.54 to 1.80 (mean 1.65).
  - Quote: "showed the typical quasi-symmetrical profile for amplitudes of 5-10 deg" (Table 2; Results)
  - Feeds: `eyes.jump_curve`, `easing.base_curve`

### Ho 2015: Speaking and Listening with the Eyes: Gaze Signaling during Dyadic Interactions

[Paper page](../research/papers/ho-2015-speaking-listening-eyes-gaze.md)

- **Speakers began turns looking away and looked at the partner about 0.7 to 0.8 s after starting.** 780 ms (SD 923) and 736 ms (SD 724).
  - Quote: "The mean lag indicates that a person's direct gaze lags behind their own talking by 780ms (SD = 923ms)." (Results, 20 Questions)
  - Feeds: `eyes.away_at_turn_start`
- **Speakers ended turns looking at the partner, who began about 0.4 s later.** 423 ms (SD 388) and 432 ms (SD 557).
  - Quote: "partner talking tends to lag behind participant gazing by 423ms (SD = 388ms)." (Results, 20 Questions)
  - Feeds: `eyes.back_before_turn_end`

### Hu 2019: SGaze: A Data-Driven Eye-Head Coordination Model for Realtime Gaze Prediction

[Paper page](../research/papers/hu-2019-sgaze-data-driven-eye.md)

- **In free viewing the head lagged gaze by 140 ms sideways and 70 ms up and down.** 140 ms horizontal (r 0.62), 70 ms vertical (r 0.51).
  - Quote: "Peak: (140, 0.62)" (Fig. 4)
  - Feeds: `eyes.head_starts_later`

### Lee 2002: Eyes Alive

[Paper page](../research/papers/lee-2002-eyes-alive.md)

- **Most saccades in one conversation were under 15 degrees, with small ones far more common (exponential fall-off).** P = 15.7 e^(-A/6.9) (percent, A in deg); 90% < 15 deg.
  - Quote: "Note that 90% of the time the saccade angles are less than 15 degrees" (Eq. 3 and text)
  - Feeds: `eyes.jump_size`
- **Saccades were slightly larger and more spread while talking than listening.** talking 15.64 ± 11.86 deg; listening 13.83 ± 8.88 deg; caps used in synthesis 27.5 and 22.7 deg.
  - Quote: "The average magnitude is 15.64± 11.86 degrees (mean± stdev)" (Saccade statistics section)
  - Feeds: `eyes.jump_size`
- **Up, down, left and right saccades were more than twice as common as diagonal ones.** 0deg 15.54%, 45 6.46, 90 17.69, 135 7.44, 180 16.80, 225 7.89, 270 20.38, 315 7.79.
  - Quote: "0 deg 45 deg 90 deg 135 deg / Percent(%) 15.54 6.46 17.69 7.44" (Table 1)
  - Feeds: `eyes.jump_direction`
- **While talking, eyes stayed on the listener about 3.1 s then away about 0.9 s, very variable.** mutual gaze 93.9 ± 94.9 frames; gaze away 27.8 ± 24.0 frames at 30 fps (3.13 ± 3.16 s; 0.93 ± 0.80 s).
  - Quote: "the average mutual gaze and gaze away durations are 93.9±94.9 frames and 27.8±24.0 frames" (Talking mode text)
  - Feeds: `eyes.away_time_talking`
- **While listening, eyes stayed on the speaker about 7.9 s then away about 0.4 s.** 237.5 ± 47.1 frames on; 13.0 ± 7.1 frames away at 30 fps (7.92 ± 1.57 s; 0.43 ± 0.24 s).
  - Quote: "the average durations are 237.5±47.1 frames for mutual gaze and 13.0± 7.1 frames for gaze away" (Listening mode text)
  - Feeds: `eyes.away_time_listening`, `eyes.away_every_listening`
- **Synthesis rule used for saccade length.** D = 25 ms + 2.4 ms/deg x A; velocity curve normalised to 6 frames.
  - Quote: "The duration of each eye movement is normalized to 6 frames." (Equation 1 and synthesis text)
  - Feeds: `eyes.jump_time`
- **Eyes driven by a measured statistical model scored above both static and random eyes, which scored the same as each other.** Overall: static vs model p = 0.0000, random vs model p = 0.0000; static vs random p = 0.7178. Static vs model on 'lively' p = 0.0000; random vs model on 'engaged' p = 0.0006.
  - Quote: "type I and II characters scored the same (not shown in table; p = 0.7178)" (Table 2 and text)
  - Feeds: `viewer.eyes_random_equals_still`

### Mossman 2015: Age dependent normal horizontal VOR gain of head impulse test as measured with video-oculography

[Paper page](../research/papers/mossman-2015-age-dependent-normal-horizontal.md)

- **Eyes cancel nearly all of a head turn, so the gaze stays put.** gain 0.97 (SD 0.09, 0.76 to 1.18) at 80 ms; 0.94 (SD 0.10, 0.65 to 1.17) at 60 ms.
  - Quote: "lowest and highest values of the normal HVOR velocity gain were 0.76 and 1.18 at 80 ms and 0.65 and 1.17 at 60 ms" (Results)
  - Feeds: `eyes.hold_target_when_head_moves`

### Nota 2021: Facial Signals and Social Actions in Multimodal Face-to-Face Interaction

[Paper page](../research/papers/nota-2021-facial-signals-social-actions.md)

- **Speakers looked away in a third of questions and half of answers, for about 0.9 s.** 35% of questions, 49% of responses; median 920 ms, IQR 1240, 40 to 16120.
  - Quote: "Gaze shifts / 6749 / 920 / 40 / 16,120 / 1240" (Table 2)
  - Feeds: `eyes.away_time_talking`

### Rogers 2018: Using dual eye tracking to uncover personal gaze patterns during social interaction

[Paper page](../research/papers/rogers-2018-using-dual-eye-tracking.md)

- **Gaze left the partner's face about 29% of the time when speaking and 10% when listening.** away 29% speaking, 10% listening; eyes 48% / mouth 29% speaking; eyes 43% / mouth 34% listening.
  - Quote: "gazing away from the face of one's partner occurred for about 29% of the conversation when speaking, and 10% when listening" (Results)
  - Feeds: `eyes.away_share`, `eyes.stay_on_one_part`
- **Both looking at each other's face came in runs of about 2.2 s.** 63% of time (SD 16, 27 to 88); runs 2.2 s (SD 1, 0.7 to 4.7).
  - Quote: "Mutual face gaze averaged 63% (SD = 16, min = 27, max = 88) of conversation for episodes averaging 2.2 seconds in length" (Results)
  - Feeds: `eyes.face_to_face_run`
- **True eye to eye contact was brief.** 12% of time (SD 12, 0 to 46); runs 0.36 s (SD 0.2, 0.1 to 0.9).
  - Quote: "Mutual eye contact averaged only 12% (SD = 12, min = 0, max = 46) of conversation" (Results)
  - Feeds: `eyes.face_to_face_run`
- **In talk, eyes rested on one part of the face for under a second, then moved to another part.** just under 1 s for most regions; 0.5 s or less for nose, forehead, other face.
  - Quote: "The average time per fixation on any location was just under a second for most regions" (Results)
  - Feeds: `eyes.stay_on_one_part`

### Stahl 1999: Amplitude of human head movements associated with horizontal saccades

[Paper page](../research/papers/stahl-1999-amplitude-human-head-movements.md)

- **Below a certain eccentricity people move only the eyes; beyond it the head joins. It varies hugely by person.** eye-only range 35.8 ± 31.9 deg (whole width, so about ±18 deg). (Abstract only.)
  - Quote: "The measures ranged widely in these normal subjects: 35.8±31.9 deg for the eye-only range (mean±SD)" (Abstract)
  - Feeds: `eyes.eyes_only_zone`
- **Past the eye-only zone the head covers most of extra eccentricity.** slope 0.77 ± 0.16. (Abstract only.)
  - Quote: "0.77±0.16 for the slope of the eye-head range" (Abstract)
  - Feeds: `eyes.head_share`

## Background

### Collewijn 1988: Binocular co-ordination of human horizontal saccadic eye movements

[Paper page](../research/papers/collewijn-1988-binocular-co-ordination-human.md)

- **Peak velocity levels off for very large saccades.** 502 ± 32 (SD) deg/s for saccades of 40 deg and larger. (Abstract only.)
  - Quote: "Saccadic peak velocities saturated at a mean asymptotic level of 502 +/- 32 (S.D.) deg/s for saccades of 40 deg and larger." (Abstract)
- **Saccades usually land slightly short.** about 0.5 deg undershoot, 10 to 70 deg range. (Abstract only.)
  - Quote: "undershooting of the target by about 0.5 deg (independent of amplitude in the range 10-70 deg) was typical" (Abstract)

### Collewijn 2008: The significance of microsaccades for vision and oculomotor control

[Paper page](../research/papers/collewijn-2008-significance-microsaccades-vision-oculomotor.md)

- **Classic bite-bar work found tiny fixation saccades; later video tracker studies report bigger ones.** median about 4.5 arcmin, max about 10 to 12 arcmin; recent studies up to about 1 deg. (As cited by this paper.)
  - Quote: "In the classical work, microsaccades had a median size of about 4.5 min arc, reaching a maximum of about 10-12 min arc" (review text)
- **Fixation saccades come at around one to two a second and drop with intent to hold still.** 1 to 2 per s; reducible from 2 to 3 per s to about one every 2 s. (As cited by this paper.)
  - Quote: "the occurrence of microsaccades could be reduced from 2 to 3 per second to approximately one every 2 seconds" (review text)
- **Even while holding a point, the eye is never still.** overall eye speed 13 to 15 arcmin/s on a bite board, 21 to 26 sitting, 22 to 38 standing; drift alone about 4 arcmin/s with the head held. (As cited by this paper.)
  - Quote: "were 13-15 min arc/s on the bite-board, increasing to 21-26 min arc/s when sitting and 22-38 min arc/s when standing" (section on free-head studies (Skavenski et al. 1979))

### Freedman 2008: Coordination of the Eyes and Head during Visual Orienting

[Paper page](../research/papers/freedman-2008-coordination-eyes-head-during.md)

- **Studies do not agree on how far the stabilising reflex is turned down during a gaze shift.** by up to 50% in one human study; nearly 80%, 35 to 40%, fully off, or unchanged in others. (As cited by this paper.)
  - Quote: "VOR gain was modulated - reduced sometimes by as much as 50% - but never fully suppressed" (review text on VOR gain)

### Gibaldi 2020: The saccade main sequence revised: A fast and repeatable tool for oculomotor analysis

[Paper page](../research/papers/gibaldi-2020-saccade-main-sequence-revised.md)

- **People differ a lot in saccade speed at the same size.** V 1 deg saccade about 40 deg/s; subject 1: 8.80 ± 6.19 deg, 408.83 ± 162.35 deg/s, 31.52 ± 14.53 ms; subject means about 160 to 414 deg/s.
  - Quote: "SBJ1 / 8.80 ± 6.19 / 408.83 ± 162.35 / 31.52 ± 14.53" (Table 5)

### Guitton 1987: Gaze control in humans: eye-head coordination during orienting movements to targets within and beyond the oculomotor range

[Paper page](../research/papers/guitton-1987-gaze-control-humans-eye.md)

- **Eyes can turn about 55 degrees at most in the socket.** about ±55 deg. (Abstract only.)
  - Quote: "Humans have an oculomotor range (OMR) of about +/- 55 degrees." (abstract)

### Kendrick 2017: Gaze Direction Signals Response Preference in Conversation

[Paper page](../research/papers/kendrick-2017-gaze-direction-signals-response.md)

- **Looking away most often began 0.1 s after the question could first be heard as complete, and marked unwelcome answers.** 53.8% of answers (n = 99); 39.8% of preferred against 82.0% of dispreferred; most often 100 ms after the first possible completion.
  - Quote: "respondents most frequently begin to avert their gaze 100 ms after the first possible completion of the question" (Results)

### Lee 2002: Eyes Alive

[Paper page](../research/papers/lee-2002-eyes-alive.md)

- **Viewers called random eyes jittery and distracted.** comments, no number.
  - Quote: "Type II's eye movement was unnatural, jittery and distracted, but more lively and friendly." (Evaluation, subject comments)

### Mayrand 2023: A dual mobile eye tracking study on natural eye contact during live interactions

[Paper page](../research/papers/mayrand-2023-dual-mobile-eye-tracking.md)

- **Eye to eye contact was rare in a live task.** mutual looks 12% (SD 6.54); eye to eye about 3.5% of time.
  - Quote: "with Eye-to-Eye contact occurring in only about 3.5% of the interaction time." (Results)

### Pan 2024: S3: Speech, Script and Scene driven Head and Eye Animation

[Paper page](../research/papers/pan-2024-s3-speech-script-scene.md)

- **Always staring matched the real gaze state most of the time, but timing from chance rates did worse than staring.** Accuracy: stare 0.63, statistical 0.47, S3 0.79; overlap (IOU): 0.00, 0.23, 0.36.
  - Quote: "Stare 0.63 0.00 0.00 0.00 0.00" (Table 2)

### Zhuang 2025: TalkingEyes: Pluralistic Speech-Driven 3D Eye Gaze Animation

[Paper page](../research/papers/zhuang-2025-talkingeyes-pluralistic-speech-driven.md)

- **Speech-driven eyes were preferred over still eyes and over eyes borrowed from other clips.** preferred over still average gaze 85%, over random real clip 86%, over clip with similar audio 93%.
  - Quote: "Ours vs. Similar Sample / 93 (5.7e-22)" (Table IV)
