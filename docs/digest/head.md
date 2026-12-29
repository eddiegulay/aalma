# Head

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Archer-Boyd 2023: Head movements in two- and four-person interactive conversational tasks in noisy and moderately reverberant conditions

[Paper page](../research/papers/archerboyd-2023-head-movements-two-four.md)

- **In seated two-person talk the head stays close to centre: turn varied over a middle-half span of about 6 degrees and the median nod angle was slightly down.** yaw median -1.05 deg, IQR 5.87 deg; pitch median -2.38 deg (IQR -5.54 to 0.31); roll 1.45 deg (IQR -2.85 to 6.68).
  - Quote: "In the two-person conversations, median pitch was -2.38 deg (IQR: -5.54 deg to 0.31 deg) and roll was 1.45 deg (IQR: -2.85 deg to 6.68 deg)." (Results, two-person)
  - Feeds: `head.pose_range`, `head.speed_limit_rule`, `with_the_lip_model.head_from_model_scaled`

### Boholm 2011: Head movements and prosody in multimodal feedback

[Paper page](../research/papers/boholm-2011-head-movements-prosody-multimodal.md)

- **Single feedback nods last about 0.3 to 0.5 s; repeated nods about 1 to 1.2 s; nods made with words last longer.** ms mean (SD, n) with words: single down 330 (105, 33), single up 511 (290, 99), repeated down 1201 (724, 153), repeated up 1229 (790, 108); without words: 273 (96, 6), 422 (196, 11), 940 (469, 84), 1028 (420, 40).
  - Quote: "Single down nod 330 33 105 273 6 96 21% longer" (Table 2)
  - Feeds: `head.nod_time`

### Busso 2007: Rigid Head Motion in Expressive Speech Animation: Analysis and Synthesis

[Paper page](../research/papers/busso-2007-rigid-head-motion-expressive.md)

- **In neutral acted speech head rotation varied with an SD of about 3.3 degrees on the largest axis and under 1 degree on the other two; emotion widened all three.** SD of sentence-mean-removed angle, degrees (Neutral, Sad, Happy, Angry): alpha 3.32, 4.76, 6.41, 5.56; beta 0.88, 3.23, 2.60, 3.67; gamma 0.81, 2.20, 2.32, 2.69.
  - Quote: "the standard deviation of the sentence-level mean-removed signal" (head motion statistics table)
  - Feeds: `head.range_in_a_sentence`
- **Average head rotation range per sentence in neutral speech was about 9.5 degrees on the largest axis and about 2.3 degrees on the others.** range, degrees (Neutral, Sad, Happy, Angry): alpha 9.54, 13.71, 17.74, 16.05; beta 2.31, 8.29, 6.14, 9.06; gamma 2.27, 6.52, 6.67, 8.21.
  - Quote: "Range alpha 9.54, 13.71, 17.74, 16.05 (Neu, Sad, Hap, Ang)" (head motion statistics table)
  - Feeds: `head.range_in_a_sentence`
- **Head speed was lowest in neutral speech and about twice as high in happy and angry speech.** velocity magnitude, degrees/sample, mean (Neutral, Sad, Happy, Angry): .08, 0.11, 0.15, 0.18; std .07, 0.10, 0.13, 0.15.
  - Quote: "Velocity magnitude mean .08 0.11 0.15 0.18; std .07 0.10 0.13 0.15 (Neu, Sad, Hap, Ang)" (head motion statistics table)
  - Feeds: `head.speed_typical`, `head.mood_multiplier`
- **Raters scored faces with speech-driven head motion as more natural than the same faces with a fixed head in all four emotions, most clearly in neutral speech.** naturalness 1 robot-like to 5 human-like, mean (SD): neutral original 3.76 (0.90), synthesized 4.00 (0.79), fixed head 3.00 (1.06); sad 3.76, 3.12, 2.76; happy 3.71, 3.82, 3.35; angry 3.00, 3.71, 3.29.
  - Quote: "Synthesized 4.00 (0.79) 3.12 (1.17) 3.82 (1.13) 3.71 (1.05); fixed head 3.00 (1.06) 2.76 (1.25) 3.35 (0.93) 3.29 (1.45)" (naturalness table)
  - Feeds: `head.size_viewers_prefer`

### Carignan 2024: Co-speech head nods are used to enhance prosodic prominence at different levels of narrow focus in French

[Paper page](../research/papers/carignan-2024-co-speech-head-nods.md)

- **In focused words a nod started at about the word's start, moved down fastest a third of the way in, and reached its lowest point about 60 percent through the word.** percent of word interval: onset 0.7 (median 2.1), stroke 32.6 (median 30.5), apex 62.6 (median 59.0), F0 peak 28.1 (median 37.2).
  - Quote: "the onset of the gesture occurs on average at 0.7% (median, 2.1%) of the word interval" (Sec. II B 4, p. 1725)
  - Feeds: `head.nod_place_in_word`
- **The fastest downward moment of the nod sat closest to the pitch peak; the bottom of the nod came after it.** lag to F0 peak in % of word: onset -28.8 (SD 66.1), peak downward speed +4.5 (SD 60.3), apex +34.5 (SD 66.1).
  - Quote: "Overall -28.8 (66.1) 4.5 (60.3) 34.5 (66.1)" (Table III and p. 1725)
  - Feeds: `head.nod_place_in_word`

### Danner 2021: Co-Speech Movement in Conversational Turn-Taking

[Paper page](../research/papers/danner-2021-co-speech-movement-conversational.md)

- **Around turn exchanges, listeners made more head movement peaks per second than speakers.** mean velocity peaks per second near a non-overlapping exchange: speaker 1.18, listener 2.48; far from an exchange: speaker 1.40, listener 2.60.
  - Quote: "NOE / Listener / 893 / 2.48 / 2.33 / 8.25" (Table 4, Turn Approach Head peaks per second)
  - Feeds: `head.speed_peaks`

### Goossens 1997: Human eye-head coordination in two dimensions under different sensorimotor conditions

[Paper page](../research/papers/goossens-1997-human-eye-head-coordination.md)

- **Head turn length and peak speed rise in a straight line with size.** D = 13.0 R + 228 (ms); V = 3.9 R + 16 (deg/s), R in deg.
  - Quote: "Head: Dv=13.0Rh+228 Vv=3.9Rh+16" (Figure 8 caption)
  - Feeds: `head.speed_when_turning_to_look`

### Graf 2002: Visual Prosody: Facial Movements Accompanying Speech

[Paper page](../research/papers/graf-2002-visual-prosody-facial-movements.md)

- **Speech-linked head movement was split into a slow band and a faster band.** 0 to 2 Hz slow head movements; 2 to 15 Hz faster movements associated with speech.
  - Quote: "2Hz - 15Hz: Faster head movements associated with speech" (section on head movement)
  - Feeds: `head.main_rhythm`
- **Nods were the most common major head movement on pitch accents, on 42 percent of them, followed by one-way swings and nods with an overshoot.** nod (swing and back) 42% of pitch accents; nod with overshoot 18%; swing with no return 20%.
  - Quote: "Percent of pitch accents accompanied by a major head movement. Text corpus: 100 short sentences and greetings." (table of head movements on pitch accents)
  - Feeds: `head.on_strong_words`

### Hale 2020: Are You on My Wavelength? Interpersonal Coordination in Dyadic Conversations

[Paper page](../research/papers/hale-2020-you-my-wavelength-interpersonal.md)

- **A listener's slow head movements follow the speaker's with about a 0.6 s delay.** about 600 ms; 0.2 to 1.1 Hz band.
  - Quote: "Our data reveal low-frequency coherence between 0.2 and 1.1 Hz with a time lag around 600 ms" (Discussion)
  - Feeds: `head.follow_partner`

### Ishi 2007: Analysis of head motions and speech in spoken dialogue

[Paper page](../research/papers/ishi-2007-analysis-head-motions-speech.md)

- **Nods in Japanese talk gathered on listener responses and strong phrase ends; phrase breaks in mid utterance with no pause mostly had no head movement.** nod share: backchannels 58 of 71; phrase end with pause, keeping the turn 35 of 61; giving the turn 29 of 79; questions 9 of 25; mid-utterance break without pause 2 of 137 (106 of 137 no movement); only 4 shakes in 535 phrases.
  - Quote: "bc: 71 58 1 1 1 0 0 2 7; k: 61 35 5 1 0 3 0 0 17; k2: 137 2 2 6 6 11 0 0 106" (Table 1)
  - Feeds: `head.phrase_end_nods`

### Kato 2026: Real-time Generation of Listener Nodding via Prediction of Kinematic Parameters for Avatar Dialogue Systems

[Paper page](../research/papers/kato-2026-real-time-generation-listener.md)

- **Listener nods were small and slow on average.** mean range 0.0706 rad, mean speed 0.1081 rad/s; one cycle 51.0%, two 32.8%, three or more 16.2%; swing-up first 23.9%.
  - Quote: "mean range 0.0706 rad, mean speed 0.1081 rad/s, single-cycle nods 51.0%, two-cycle nods 32.8%, nods with three or more cycles 16.2%" (Section 2.2, Figure 1 (left))
  - Feeds: `head.speed_limit_rule`, `head.nod_size`, `head.nod_cycles`

### Ma 2011: Perceptual Analysis of Talking Avatar Head Movements: A Quantitative Perspective

[Paper page](../research/papers/ma-2011-perceptual-analysis-talking-avatar.md)

- **Clips rated natural had head motion almost all under 10 Hz; clips rated poor had a clear share above 12 Hz.** Rated 3.5 to 4.2: 91.93% of head motion under 10 Hz; rated 2.1 to 2.8: 19.39% above 12 Hz.
  - Quote: "91.93% of their head motions are less than 10 Hz in the frequency domain" (Frequency analysis)
  - Feeds: `head.shake_ceiling`

### Mariooryad 2012: Generating Human-Like Behaviors Using Joint, Speech-Driven Models for Conversational Agents

[Paper page](../research/papers/mariooryad-2012-generating-human-like-behaviors.md)

- **Removing head motion cut naturalness sharply.** 3.4 with recorded motion to 2.32 with no head motion.
  - Quote: "the naturalness perception is significantly affected when head motion is not synthesized (from 3.4 to 2.32)" (Perceptual evaluation)
  - Feeds: `head.size_viewers_prefer`
- **Brows and head driven together were preferred over the same parts driven separately, by a small margin.** joint chosen 57.6% (95% CI 54% to 61.2%); joint vs separate naturalness p < 0.0185; joint vs original not different (p > 0.2).
  - Quote: "the raters selected the joint models 57.6% of the times." (Perceptual evaluation, Figure 9)
  - Feeds: `viewer.brow_and_head_together`
- **Generated head and brow motion followed speech more tightly than real motion did.** Correlation with speech, head: separate models 0.93 (0.059), joint 0.93 (0.093), real 0.78 (0.130); brow: 0.91, 0.89, real 0.71 (0.164).
  - Quote: "Separate DBNs 1042 - 6 12 0.84(0.120) 0.78(0.148) 0.79(0.131) 0.93(0.059) 0.91(0.074)" (Table I)
  - Feeds: `head.link_to_voice`, `with_the_lip_model.head_from_model_scaled`

### Mori 2025: Structure of nods in conversation

[Paper page](../research/papers/mori-2025-structure-nods-conversation.md)

- **Single nods are the most common, and nearly all nods have five cycles or fewer.** single nods 42%; 1 to 5 cycles >95%; maximum 19.
  - Quote: "Nods with a length of 1-5 account for 8,857 instances, making up more than 95% of all nods." (Results)
  - Feeds: `head.nod_cycles`
- **In repeated nods the first cycle is the biggest, each next one is a little smaller, and the last one drops most; the more nods to come, the bigger the first.** log-link model terms: position trend b = -0.098, last-cycle effect c = -0.509, length effect 0.093.
  - Quote: "it was negative and significant, -0.098, indicating a significant decreasing trend with position." (Results; Table 2, Model5)
  - Feeds: `head.nod_fade`
- **Example nods show repeated cycles are quick: five cycles fitted in about a second and a half.** 1 cycle 0.94 s; 5 cycles 1.53 s (two examples).
  - Quote: "while the nod in the lower panel has a length of 5 and a duration of 1.53 seconds." (Example figure text)
  - Feeds: `head.speed_limit_rule`, `head.nod_time`

### Munhall 2004: Visual Prosody and Speech Intelligibility: Head Movement Improves Auditory Speech Perception

[Paper page](../research/papers/munhall-2004-visual-prosody-speech-intelligibility.md)

- **The six components of a talker's head motion together accounted for most of the voice pitch variance and about a third of the loudness variance.** >63% of F0 variance; amplitude mean R2 = .324.
  - Quote: "with on average more than 63% of the variance in the talker’s voice pitch" (Methods)
  - Feeds: `head.link_to_voice`
- **Natural head motion helped listeners catch more syllables than either no head motion or doubled head motion, and those last two did not differ.** natural vs double p < .001; natural vs zero p < .05; zero vs double p > .2; condition F(3,33) = 15.65.
  - Quote: "There was a main effect of condition, F(3, 33) 5 15.65, p < .001." (Results)
  - Feeds: `head.size_viewers_prefer`

### Paggio 2015: Coordination of head movements and speech in first encounter dialogues

[Paper page](../research/papers/paggio-2015-coordination-head-movements-speech.md)

- **Conversational head movements last about one second on average with a wide spread.** mean = 0.93 s, sd = 0.58 s, up to 7 s.
  - Quote: "around 1s, although there are occurrences of up to 7s (mean = 0.93s, sd = 0.58s)" (text)
  - Feeds: `head.speed_limit_rule`, `head.movement_time`
- **Head movements began just before the words they go with and ended after them.** start 0.05 s before speech onset (sd 0.40 s); end 0.28 s after speech offset (sd 0.64 s).
  - Quote: "head movements tend to start 0.05s before the onset of the corresponding speech sequence (sd = 0.40s) and to end 0.28s after its offset (sd = 0.64s)" (text)
  - Feeds: `head.start_against_word`

### Paggio no year: Feedback and gestural behaviour in a conversational corpus of Danish

[Paper page](../research/papers/paggio-undated-feedback-gestural-behaviour-conversational.md)

- **In Danish first meetings nods were the most common head movement and tilts and side turns were nearly as common; most movements were single.** one nod every 5.6 s; counts nod 520, tilt 388, side turn 328, forward 264, shake 257, backward 200, up-nod (jerk) 122, waggle 66, total 2293; 1714 single, 579 repeated.
  - Quote: "The figure for Danes is one nod every 5.6 seconds, which is very similar." (Section 4.1; Table 4)
  - Feeds: `head.how_often`

### Pedersen 2022: Modulation transfer functions for audiovisual speech

[Paper page](../research/papers/pedersen-2022-modulation-transfer-functions-audiovisual.md)

- **Mouth opening follows speech around 3 to 4 Hz while whole face and head motion follows it more slowly at 1 to 2 Hz.** 3 to 4 Hz mouth; 1 to 2 Hz face and head; nothing useful above 8 Hz at 25 fps.
  - Quote: "Envelope fluctuations peaking around 3-4 Hz are specifically associated with mouth openings (CCs 1 and 4)" (Results and Discussion)
  - Feeds: `head.main_rhythm`, `lips.smoothing_loss`

### Sidenmark 2019: Eye, Head and Torso Coordination During Gaze Shifts in Virtual Reality

[Paper page](../research/papers/sidenmark-2019-eye-head-torso-coordination.md)

- **The eyes lead the head by about 150 ms, and for small gaze shifts the head hardly helps.** head starts 150 ms after the eyes (30 ms for out-of-view targets); head share < 10% at small amplitudes, up to 60% at 100 deg.
  - Quote: "The head provided a minimal contribution for small amplitudes in both postures and all directions (< 10%)." (Sections 4.1.2 and 4.2.2)
  - Feeds: `eyes.head_starts_later`

### Smith 2014: Infant-Directed Visual Prosody: Mothers' Head Movements and Speech Acoustics

[Paper page](../research/papers/smith-2014-infant-directed-visual-prosody.md)

- **While mothers answered an adult's open question, head rotation varied by about 4.7 degrees RMS around its average and the head shifted by about 0.9 cm RMS.** adult-directed: rotation M = 4.72 deg, translation M = 0.93 cm; infant-directed: 5.42 deg, 1.32 cm; both styles pooled by axis: X 5.78, Y 5.39, Z 4.04 deg.
  - Quote: "greater overall head rotation in the ID speech (M = 5.42 deg) compared to the AD speech condition (M = 4.72 deg)" (Results)
  - Feeds: `head.pose_range`
- **Head movement explained part of pitch variance, more in short windows than long ones.** 42.4% of pitch variance (adult-directed), 55.9% (infant-directed); stronger for windows < 5 s.
  - Quote: "with head movement accounting for 55.9% of the variance in pitch in the ID condition, and 42.4% in the AD speech condition." (Results; abstract for windows under 5 s)
  - Feeds: `head.link_to_voice`

### Tiede 2019: Noggin Nodding: Head Movement Correlates With Increased Effort in Accelerating Speech Production Tasks

[Paper page](../research/papers/tiede-2019-noggin-nodding-head-movement.md)

- **While people held the speaking turn the head was almost never fully still, with far less movement in pauses and while listening.** 89.9% of recorded frames non-zero velocity when speaking; 12.8% in pauses and listening turns. (As cited by this paper.)
  - Quote: "This contrasted with relatively little movement during pauses and listening turns (12.8%)." (Introduction, citing Hadar et al. (1983b))
  - Feeds: `head.speed_peaks`
- **Pitch can be predicted from head motion much better than head motion can be predicted from pitch.** head to F0: 88% and 73% of variance (two speakers); F0 to head: 50% and 25%. (As cited by this paper.)
  - Quote: "Their results showed 88 and 73% of F0 variance accounted for by head motion for the two speakers, respectively," (Introduction, citing Yehia et al. (2002))
  - Feeds: `head.link_to_voice`

### Włodarczak no year: Listener head gestures and verbal feedback expressions in a distraction task

[Paper page](../research/papers/wodarczak-undated-listener-head-gestures-verbal.md)

- **German listeners used repeated nods more than single ones, each extra cycle adding about a third of a second.** 320 ms added per cycle; repeated nods 74.5% to 86% by feedback type; 17.5% of time spent gesturing.
  - Quote: "from more than one nod cycle the duration of the HGU increases by 320 ms with each consecutive nod (adjusted R2 = 0.6)" (results)
  - Feeds: `head.nod_cycles`

## Background

### Archer-Boyd 2023: Head movements in two- and four-person interactive conversational tasks in noisy and moderately reverberant conditions

[Paper page](../research/papers/archerboyd-2023-head-movements-two-four.md)

- **Head turn position was about the same when speaking and listening in pairs; speed spread was larger when speaking.** yaw talking median -1.5 deg (IQR -5.8 to 2.9); listening median -1.0 deg (IQR -5.0 to 3.0).
  - Quote: "median yaw position was similar whether talking (median = -1.5 deg; IQR: -5.8 deg to 2.9 deg) or listening (median = -1.0 deg; IQR: -5.0 deg to 3.0 deg)" (Results, two-person)

### Boholm 2011: Head movements and prosody in multimodal feedback

[Paper page](../research/papers/boholm-2011-head-movements-prosody-multimodal.md)

- **Feedback nods often do not start exactly with the word: a third start clearly earlier and a fifth clearly later.** start >120 ms before word 29%; within 120 ms 37%; >120 ms after 22%; unknown 12% (n = 393).
  - Quote: "b) Nod and word(s) start within 120 ms span (146 instances; 37% of the cases)" (Timing list after Table 2)

### Busso 2007: Rigid Head Motion in Expressive Speech Animation: Analysis and Synthesis

[Paper page](../research/papers/busso-2007-rigid-head-motion-expressive.md)

- **Head motion and speech prosody (pitch and energy) are strongly linked.** first canonical correlation: neutral 0.74, sad 0.74, happy 0.71, angry 0.69.
  - Quote: "Canonical correlation 0.74 0.74 0.71 0.69 (Neu, Sad, Hap, Ang)" (head motion statistics table)
- **A fixed head looked less natural for neutral, sad and happy lines. Voice-driven head motion matched or beat the recording except in sad lines.** 1 robot-like to 5 human-like, original / synthesised / fixed: neutral 3.76 (0.90) / 4.00 (0.79) / 3.00 (1.06); sadness 3.76 / 3.12 / 2.76; happiness 3.71 / 3.82 / 3.35; anger 3.00 (1.00) / 3.71 / 3.29 (1.45).
  - Quote: "with the exception of sadness, the synthesized sequences were perceived even more natural than the real head motion sequences" (naturalness table and text)
- **Neutral speech used small head rotation; emotional speech used more on every axis.** Range in degrees (alpha, beta, gamma): neutral 9.54, 2.31, 2.27; sadness 13.71, 8.29, 6.52; happiness 17.74, 6.14, 6.67; anger 16.05, 9.06, 8.21. Speed in degrees/sample, mean (std): neutral 0.08 (0.07), sadness 0.11 (0.10), happiness 0.15 (0.13), anger 0.18 (0.15).
  - Quote: "Range 9.54 2.31 2.27 (Neu); 13.71 8.29 6.52 (Sad); 17.74 6.14 6.67 (Hap); 16.05 9.06 8.21 (Ang)" (head motion statistics table)

### Esteve-Gibert 2017: The timing of head movements: The role of prosodic heads and edges

[Paper page](../research/papers/estevegibert-2017-timing-head-movements-role.md)

- **Nod timing depends on both the accented syllable and how close the phrase end is.** no number in abstract. (Abstract only.)
  - Quote: "the speech-anchoring site for the gesture peak (orapex) depends both on the location of the accented syllable" (Abstract)

### Garvin 2023: Gestural alignment and accommodation in speaker-listener head gestures

[Paper page](../research/papers/garvin-2023-gestural-alignment-accommodation-speaker.md)

- **Head gesture peaks line up with stressed vowels but come earlier near the end of a phrase.** final vs initial b = 15.082 (p < 0.05); final vs medial b = 25.626 (p < 0.001).
  - Quote: "Medial vs Final: b= 25.626, t=5.446, p < 0.001" (Results)

### Graf 2002: Visual Prosody: Facial Movements Accompanying Speech

[Paper page](../research/papers/graf-2002-visual-prosody-facial-movements.md)

- **One speaker used the same opening head pattern in most repeated greetings.** over 70% of 50 sentences.
  - Quote: "The speaker whose record is shown in Figure 4 executed the same initial motion pattern in over 70% of these sentences." (text on Figure 4)

### Hale 2020: Are You on My Wavelength? Interpersonal Coordination in Dyadic Conversations

[Paper page](../research/papers/hale-2020-you-my-wavelength-interpersonal.md)

- **Listeners make small fast nods that speakers mostly do not.** fast nod band 2.6 to 6.5 Hz; listeners (followers) 22% of the trial, leaders 10%; fast nods 17% while partner speaks, 11% while not.
  - Quote: "followers spend 22% of the trial engaged in fast-nod behavior ... leaders spend only 10% of the trial engaged in this behavior" (Abstract and Results)

### Ma 2011: Perceptual Analysis of Talking Avatar Head Movements: A Quantitative Perspective

[Paper page](../research/papers/ma-2011-perceptual-analysis-talking-avatar.md)

- **Head motion that follows voice pitch was rated more natural; the same was not found for loudness.** Pearson r = 0.731 between user rating and pitch to head motion correlation; no linear correlation for RMS energy.
  - Quote: "The computed Pearson coefficient (in Figure 2), r = 0.731" (Pitch analysis; Figure 2)

### Tiede 2019: Noggin Nodding: Head Movement Correlates With Increased Effort in Accelerating Speech Production Tasks

[Paper page](../research/papers/tiede-2019-noggin-nodding-head-movement.md)

- **Head movement size went up with speech loudness, mostly because of fast strong movements on loud sounds.** no number. (As cited by this paper.)
  - Quote: "but observed that this was driven mostly by fast, high-intensity movements and loud sounds." (Introduction, citing Hadar et al. (1983a))
