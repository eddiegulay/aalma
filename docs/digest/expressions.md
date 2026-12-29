# Expressions

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Ambadar 2009: All Smiles are Not Created Equal: Morphology and Timing of Smiles Perceived as Amused, Polite, and Embarrassed/Nervous

[Paper page](../research/papers/ambadar-2009-all-smiles-not-created.md)

- **Smiles seen as polite are half as large and half as long as amused ones: about 2 s against 4 s.** duration s amused 4.07(2.43), embarrassed 2.89(1.7), polite 2.02(.80); max amplitude .61(.22), .56(.37), .30(.12); max onset velocity .07(.04), .06(.06), .04(.02); offset .06, .03, .03.
  - Quote: "Duration (in seconds) / 4.07(2.43) a / 2.89(1.7) ab / 2.02(.80) b / 6.28***" (Table 2)
  - Feeds: `smile.whole_time_in_talk`

### Ambrazaitis 2015: Head beats and eyebrow movements as a function of phonological prominence levels and word accents in Stockholm Swedish news broadcasts

[Paper page](../research/papers/ambrazaitis-2015-head-beats-eyebrow-movements.md)

- **When the brow moves on a word, the head almost always moves too.** 73% same word; 89.6% same or adjacent word.
  - Quote: "60 of 67 eyebrow movements (89.6%) were associated with a word that also carried a head beat." (Results)
  - Feeds: `brow.head_moves_too`

### Ambrazaitis 2015: Multimodal levels of prominence: a preliminary analysis of head and eyebrow movements in Swedish news broadcasts

[Paper page](../research/papers/ambrazaitis-2015-multimodal-levels-prominence-preliminary.md)

- **Only about 14% of strongly accented words carry an eyebrow movement, against about half that carry a head movement.** brow: 14.6% and 13.7% of focal words, 3.6% of non-focal; head: 51.0% and 52.1% of focal words; overall 6.8% of words brow, 23.2% head.
  - Quote: "Present 16 (3.1%) 9 (5.1%) 22 (14.6%) 20 (13.7%) 67" (Table 1 and Abstract)
  - Feeds: `head.on_strong_words`, `brow.share_of_strong_words`

### Cavé 1996: About the relationship between eyebrow movements and F0 variations

[Paper page](../research/papers/cave-1996-about-relationship-between-eyebrow.md)

- **Rapid rising-falling eyebrow movements with speech last 376 ms on average.** 376 ms mean; SD not given.
  - Quote: "mean movement duration, which was 376 ms. for the three subjects pooled" (Results)
  - Feeds: `brow.talk_raise_time`, `brow.size_counted`
- **Left eyebrow size varies about twice as much as the right.** coefficient of variation 72.2 left, 36.9 right.
  - Quote: "Large magnitude variations were found for the left eyebrow on the rising-falling patterns (coefficient of variation: 72.2)." (Results)
  - Feeds: `brow.two_sides`

### Cohn 2004: The timing of facial motion in posed and spontaneous smiles

[Paper page](../research/papers/cohn-2004-timing-facial-motion-posed.md)

- **In spontaneous smiles size explains 69% of the variance in onset length; in posed smiles only 9%.** R2 .69 spontaneous, .09 deliberate; onset .521(.315) s vs .538(.153) s; amplitude .051(.067) vs .142(.041).
  - Quote: "R2 = .69 for spontaneous smiles and .09 for deliberate smiles." (Table 1; Figure 4)
  - Feeds: `smile.rise_time`

### Gast 2023: The Temporal Alignment of Speech-Accompanying Eyebrow Movement and Voice Pitch: A Study Based on Late Night Show Interviews

[Paper page](../research/papers/gast-2023-temporal-alignment-speech-accompanying.md)

- **A brow raise in speech starts about 270 ms before its peak, and the voice pitch pattern before it links to its height.** 270 ms rise; 10 to 20 frames around the peak (300 to 600 ms).
  - Quote: "which (typically) starts approx. 270 ms before the peak" (Sections 2.2, 3.2 and 4)
  - Feeds: `brow.rise_time`
- **Brow raises and the nearest pitch accent are close to simultaneous on average, but with a wide spread.** mean 63 ms, SD 458 ms. (As cited by this paper.)
  - Quote: "the distance between brow raises and the closest pitch accent is close to zero (μ = 63 ms, σ = 458 ms), providing evidence of alignment" (Section 1.2)
  - Feeds: `brow.before_stress`

### Guaïtella 2009: Are eyebrow movements linked to voice variations and turn-taking? An experimental investigation

[Paper page](../research/papers/guaitella-2009-eyebrow-movements-linked-voice.md)

- **Brow movements cluster close to the start of a speaking turn, about half a second before it.** 490 ms before start of vocalising; other intervals 1200 to 2100 ms.
  - Quote: "the mean movement/beginning-of-vocalization was 490 ms" (Section 5.1)
  - Feeds: `brow.before_turn`

### Guihard 2022: Three-Dimensional Quantification of Facial Morphology and Movements Using a Wearable Helmet

[Paper page](../research/papers/guihard-2022-three-dimensional-quantification-facial.md)

- **Healthy faces differ a little from side to side. The authors propose more than 10% as a warning sign.** 2.6 +/- 0.9% rest; 5.9 +/- 0.8% maximal; smile 5.12%.
  - Quote: "Asymmetry indices IdAsym at maximal contraction are twice greater than at rest (5.9 ± 0.8% versus 2.6 ± 0.9%)." (Discussion 4.2)
  - Feeds: `smile.two_sides`

### Guo 2018: The Dynamic Features of Lip Corners in Genuine and Posed Smiles

[Paper page](../research/papers/guo-2018-dynamic-features-lip-corners.md)

- **A genuine smile lasts about 5 s: about 1 s up, 3 s at the top, 1.1 s down. Posed smiles are shorter in every phase.** genuine/posed s M(SD): onset 0.93(0.55)/0.57(0.24); apex 2.97(1.55)/1.84(0.74); offset 1.10(0.89)/0.68(0.34); total 5.00(1.98)/3.09(0.82).
  - Quote: "Total Duration / 5.00 / 1.98 / 3.09 / 0.82 / 271.829 / <0.001 / 0.479" (Table 2 (3D))
  - Feeds: `smile.rise_time`, `smile.hold_time`, `smile.fall_time`, `smile.whole_time_in_talk`, `transition.next_starts_while_last_fades`
- **Genuine smiles rise at a little over half the speed of posed ones though they reach nearly the same size.** onset speed 13.63(7.43) vs 23.73(10.34); offset speed 9.94(6.35) vs 16.83(9.94); max displacement 12.19(3.43) vs 12.97(3.05).
  - Quote: "Onset Speed / 13.63 / 7.43 / 23.73 / 10.34 / 244.854 / <0.001 / 0.453" (Table 2 (3D))
  - Feeds: `smile.speed_limit`
- **Smiles wobble: lip corners show under one small peak per second, and genuine smiles vary more while held.** peaks per second genuine 0.78(0.43), posed 0.86(0.36); SD at apex genuine 0.89(0.48), posed 0.66(0.38).
  - Quote: "Irregularity-a / 0.78 / 0.43 / 0.86 / 0.36 / 8.343 / 0.004 / 0.027" (Table 2 (3D))
  - Feeds: `smile.wobble`
- **Left and right lip corners follow each other closely but slightly less so in genuine smiles.** left-right correlation genuine 0.92(0.11), posed 0.96(0.06).
  - Quote: "Symmetry-a / 0.92 / 0.11 / 0.96 / 0.06 / 32.834 / <0.001 / 0.100" (Table 2 (3D))
  - Feeds: `smile.two_sides`

### Li 2024: Could Micro-Expressions be Quantified? Electromyography Gives Affirmative Evidence

[Paper page](../research/papers/li-2024-could-micro-expressions-be.md)

- **Micro-expressions use about 8% of the strongest possible contraction and even ordinary reactions only about 23%.** 95% interval %MVC: micro 7.01 to 9.21, ordinary 19.63 to 26.56; duration s: micro 0.307 to 0.327, ordinary 1.027 to 1.295.
  - Quote: "ME / 7.01 / 9.21" (Table IV; Table III)
  - Feeds: `face.everyday_strength`

### Mavadati 2016: Extended DISFA Dataset: Investigating Posed and Spontaneous Facial Expressions

[Paper page](../research/papers/mavadati-2016-extended-disfa-dataset-investigating.md)

- **Unposed face movements rise over about 0.5 to 1.1 s and fall over about 1.0 to 2.3 s. Posed ones rise in 0.3 to 0.4 s and fall in 0.4 to 0.7 s.** frames spontaneous/posed: AU1 rise 9.33/7.04 fall 19.92/10.39; AU2 12.74/6.09, 20.05/11.20; AU4 12.50/7.71, 46.19/11.60; AU6 17.43/7.24, 24.34/7.17; AU12 16.64/7.54, 28.97/7.69; AU25 22.43/8.06, 39.03/13.70.
  - Quote: "AU4 12.50 7.71 46.19 11.60; AU25 22.43 8.06 39.03 13.70" (table of rising and decaying durations)
  - Feeds: `smile.rise_time`, `smile.fall_time`, `brow.rise_time`, `brow.fall_time`, `face.rise_and_fall`, `face.fall_over_rise`, `transition.next_starts_while_last_fades`
- **Fall is about 1.4 to 3.7 times as long as rise in spontaneous action units; whole events last 3 to 8 s.** event frames spontaneous: AU2 64.19, AU4 104.9, AU6 103.98, AU12 124.70, AU25 157.1; posed about 48 to 51.
  - Quote: "AU2 64.19 47.72; AU4 104.9 47.69; AU6 103.98 51.10; AU12 124.70 49.84; AU25 157.1 47.85" (table of event durations)
  - Feeds: `face.rise_and_fall`
- **A spontaneous smile event has on average 1.29 peaks, a posed one 1.06.** AU12 1.29 vs 1.06; AU25 1.37 vs 1.04; AU6 1.10 vs 1.07.
  - Quote: "AU12 1.29 1.06; AU25 1.37 1.04; AU6 1.10 1.07" (table, peaks per event)
  - Feeds: `smile.wobble`

### Nota 2021: Facial Signals and Social Actions in Multimodal Face-to-Face Interaction

[Paper page](../research/papers/nota-2021-facial-signals-social-actions.md)

- **In real conversation facial signals are short and very skewed: median brow raise 0.64 s, frown 0.96 s, smile 1.8 s.** median ms (IQR): brow raises 640 (990); frowns 960 (1320); frown raises 1080 (1520); eye widenings 680 (760); squints 920 (1120); smiles 1800 (2040); pressed lips 620 (560); mouth corners down 620 (600); nose wrinkles 520 (580).
  - Quote: "Smiles / 3188 / 1800 / 40 / 160,000 / 2040" (Table 2 (n, median, min, max, IQR in ms))
  - Feeds: `smile.whole_time_in_talk`, `brow.talk_raise_time`, `face.signal_time_in_talk`
- **Frowns go with 13% of questions and 8% of responses.** 13% (n = 856); 8% (n = 358).
  - Quote: "13% (n = 856) were accompanied with eyebrow frowns" (Results)
  - Feeds: `with_the_lip_model.brows_from_rules`

### Park 2020: Differences in Facial Expressions between Spontaneous and Posed Smiles: Automated Method by Action Units and Three-Dimensional Facial Landmarks

[Paper page](../research/papers/park-2020-differences-facial-expressions-between.md)

- **During spontaneous smiles the left eyebrow moves about 30% more than the right.** brow intensity spontaneous left 123.23 +/- 100.15, right 94.45 +/- 69.06; posed 76.93 +/- 76.23, 57.78 +/- 50.43 (no unit).
  - Quote: "Spontaneous / 123.23 ± 100.15 / 94.45 ± 69.06" (Table 4, Eyebrow row)
  - Feeds: `brow.two_sides`

### Schmidt 2001: Dynamics of facial expression: normative characteristics and individual differences

[Paper page](../research/papers/schmidt-2001-dynamics-facial-expression-normative.md)

- **Mean spontaneous smile onset is 15.7 frames, just over half a second.** 15.7 frames (SD 8.4) ; n=50 smiles tracked.
  - Quote: "Average duration of increasing lip corner height and width was 15.7 frames (SD 8.4) measured using automated facial analysis for 50 of the 195 manually coded smiles." (Results)
  - Feeds: `smile.rise_time`

### Schmidt 2003: Signal characteristics of spontaneous facial expressions: automatic movement in solitary and social smiles

[Paper page](../research/papers/schmidt-2003-signal-characteristics-spontaneous-facial.md)

- **Spontaneous smile onset averages 0.52 s alone and 0.67 s in company, and social smiles are about three times larger.** onset 0.52 s (SD 0.31) solitary; 0.67 s (SD 0.24) social; amplitude 0.050 (0.07) vs 0.150 (0.09).
  - Quote: "Smile onset duration averaged less than 1 s in both social (X¯ = 0.67 s, S.D. = 0.24)" (Results)
  - Feeds: `smile.rise_time`
- **Smiles with eye involvement or a dampening movement fade more slowly.** offset 0.67 s (SD 0.38) with orbicularis oculi; 0.39 s (SD 0.19) without.
  - Quote: "X¯ = 0.39 s, S.D. = 0.19 s for smiles without Orbicularis oculi activity; t(61) = 3.30, P = 0.003" (Results)
  - Feeds: `smile.fall_time`

### Schmidt 2006: Movement differences between deliberate and spontaneous facial expressions: Zygomaticus major action in smiling

[Paper page](../research/papers/schmidt-2006-movement-differences-between-deliberate.md)

- **Spontaneous smile onset and offset each take a little over half a second; posed onset is just as long but moves about twice as far.** onset s M(SD): deliberate .555(.169), spontaneous .591(.259); offset s: deliberate .643(.173), spontaneous .555(.251); amplitude onset: .187(.050) vs .094(.054).
  - Quote: "Duration .555 .169 .591 .259 .643* .173 .555 .251 (onset deliberate, spontaneous; offset deliberate, spontaneous)" (results table)
  - Feeds: `smile.rise_time`, `smile.fall_time`
- **Left-right difference in size, speed and duration was near zero on average and the same for posed and spontaneous smiles.** asymmetry of duration onset s: deliberate .022(.125), spontaneous -.017(.225).
  - Quote: "Neither onsets nor offsets of deliberate and spontaneous smiles differed in asymmetry of movement" (results table and text)
  - Feeds: `smile.two_sides`

### Schmidt 2006: The role of structural facial asymmetry in asymmetry of peak facial expressions

[Paper page](../research/papers/schmidt-2006-role-structural-facial-asymmetry.md)

- **At the peak of a posed expression the left side moved about 2% more, and 4% more for joy, the only one that was significant.** left/right ratio 1.04 joy, 1.01 anger, 1.02 disgust.
  - Quote: "Posed emotion expressions had overall mean sidedness values of 1.04, 1.01, and 1.02" (Results, p. 555)
  - Feeds: `smile.two_sides`

### Schmidt 2009: Comparison of Deliberate and Spontaneous Facial Movement in Smiles and Eyebrow Raises

[Paper page](../research/papers/schmidt-2009-comparison-deliberate-spontaneous-facial.md)

- **Spontaneous brow raise takes about 0.74 s to rise, posed about 0.49 s; posed is bigger and faster.** onset s: deliberate .489(.178), spontaneous .738(.543); amplitude .437(.145) vs .314(.129); max speed .094(.035) vs .077(.044).
  - Quote: "Duration .489 (.178) .738 (.543); Amplitude .437 (.145) .314 (.129); Maximum speed .094 (.035) .077 (.044)" (Eyebrow raise onset table)
  - Feeds: `brow.rise_time`
- **Smile onset in an interview: about 0.54 s posed and 0.60 s spontaneous.** deliberate .544(.174) s; spontaneous .600(.245) s; amplitude .143(.065) vs .116(.064); max speed .023(.013) vs .016(.009).
  - Quote: "Duration .544 (.174) .600 (.245); Amplitude .143 (.065) .116 (.064); Maximum speed .023 (.013) .016 (.009)" (Smile onset table)
  - Feeds: `smile.rise_time`
- **Absolute left-right difference in smile onset length is about 0.12 to 0.17 s; in brow raises about 0.07 to 0.13 s.** smile asym duration s .121(.132) deliberate, .169(.163) spontaneous; brow .134(.173), .074(.142); smile asym amplitude .161(.142), .211(.164); brow .048(.049), .049(.042).
  - Quote: "Asymmetry duration: smile .121 (.132) .169 (.163); brow .134 (.173) .074 (.142)" (Smile and eyebrow tables, asymmetry rows)
  - Feeds: `smile.two_sides`, `brow.two_sides`, `with_the_lip_model.brows_from_rules`

### Straulino 2023: The Spatiotemporal Dynamics of Facial Movements Reveals the Left Side of a Posed Smile

[Paper page](../research/papers/straulino-2023-spatiotemporal-dynamics-facial-movements.md)

- **The left lip corner reached top speed before the right, over both kinds of smile together.** F(1,35) = 6.551, p = .015; no difference between posed and real, p = .657; no times printed.
  - Quote: "In particular, the left cheilion reached its peak Velocity earlier than the right cheilion" (Table 1, Table 3, Section 3.3)
  - Feeds: `smile.two_sides`

### Straulino 2025: The portrait of Dorian Gray: spontaneous expression of happiness is an invariant kinematic marker

[Paper page](../research/papers/straulino-2025-portrait-dorian-gray-spontaneous.md)

- **Mouth widens about 5 to 5.5 mm in a spontaneous smile and 8 to 10 mm in a posed one.** Exp 1: posed 8.159 mm, spontaneous 5.532 mm; Exp 2: 9.719 vs 4.988 mm.
  - Quote: "(8.159 mm vs. 5.532 mm, respectively; p = 0.006)" (Results, mouth corners (Cheilion), Delta Distance)
  - Feeds: `smile.widening`, `smile.main_rise`
- **Peak widening speed is about 19 mm/s spontaneous and 34 to 48 mm/s posed; the spontaneous value is stable across two ways of eliciting it.** 19.311 and 19.278 mm/s spontaneous; 33.975 and 48.121 posed; max acceleration 265.036 vs 643.438 mm/s2; max deceleration 219 vs 429 mm/s2.
  - Quote: "(33.975 mm/s vs. 19.311 mm/s, respectively; p < 0.001)" (Results, mouth corners)
  - Feeds: `smile.speed_limit`, `smile.main_rise`
- **Acceleration peaks about a third of the way through the rise and deceleration just past halfway; both come later in spontaneous smiles.** max acceleration at 28.8% posed, 36.7% spontaneous; max deceleration at 51.3%, 55.4%.
  - Quote: "(28.8 and 36.7%, respectively)" (Results, mouth corners, pooled over experiments)
  - Feeds: `smile.rise_curve`

## Background

### Ambadar 2009: All Smiles are Not Created Equal: Morphology and Timing of Smiles Perceived as Amused, Polite, and Embarrassed/Nervous

[Paper page](../research/papers/ambadar-2009-all-smiles-not-created.md)

- **Polite smiles rarely open the mouth and have cheek raise about half the time.** mouth opening .89 amused, .82 embarrassed, .13 polite; AU6 .95, .64, .48.
  - Quote: "Mouth opening (AU 25/26/27) / .89 a / .82 a / .13 b / 28.65****" (Table 2)
- **Embarrassed smiles come with the head pitched down about 5 degrees; polite and amused ones about 3 degrees the other way.** max pitch 5.42(14.31), amused -2.81(9.91), polite -3.54(4.07); yaw and roll did not differ.
  - Quote: "Maximum Pitch / -2.81 (9.91) a / 5.42 (14.31) b / -3.54 (4.07) a / 3.74*" (Table 2)

### Beskow 2006: Visual correlates to prominence in several expressive modes

[Paper page](../research/papers/beskow-2006-visual-correlates-prominence-several.md)

- **A stressed word shows about 1.6 times the facial movement of the same word unstressed, 1.9 times when happy.** ratio of SD 1.6 mean; happy 1.9, confirming 1.7, questioning 1.3; up to 4 for one parameter.
  - Quote: "The mean FMQ taken over all expressive modes is 1.6." (Sections 3.2 and 4)

### Cavé 1996: About the relationship between eyebrow movements and F0 variations

[Paper page](../research/papers/cave-1996-about-relationship-between-eyebrow.md)

- **Most brow moves made while speaking go with a rise in pitch, and over a third of all brow moves happen in pauses.** 34 of 48 (71%); 30 of 78 (38%).
  - Quote: "Patterns containing a rise (RF, FR, and R) made up 71% of the instances of eyebrow movement during speaking." (Results, Tables 1 and 2)

### Cohn 2004: Multimodal coordination of facial action, head rotation, and eye motion during spontaneous smiles

[Paper page](../research/papers/cohn-2004-multimodal-coordination-facial-action.md)

- **In real smiles, lip corners, head and eyes move in step to a moderate degree.** correlations of 0.36 to 0.50, either sign. (Abstract only.)
  - Quote: "Lip-corner displacement and head pitch were negatively correlated, as predicted for smiles of embarrassment." (Abstract)

### Cvejic 2010: Prosody for the Eyes: Quantifying Visual Prosody using Guided Principal Component Analysis

[Paper page](../research/papers/cvejic-2010-prosody-eyes-quantifying-visual.md)

- **Focused words have clearly more jaw, lip, brow and head motion; plain statements often have almost no brow motion.** no movement sizes in the text.
  - Quote: "Broad focused renditions were often devoid of substantial brow motion or head rotation." (Results and discussion)

### Fiorentini 2012: The identification of unfolding facial expressions

[Paper page](../research/papers/fiorentini-2012-identification-unfolding-facial-expressions.md)

- **Acted basic expressions take about 0.65 to 0.9 s from first movement to final pose, with wide spread between people.** mean ms: disgust 832, fear 876, sadness 732, happiness 832, surprise 656, anger 800; range 220 to 1540.
  - Quote: "Duration of the sequence from the first noticeable action to the last intensity change in any AU." (Table 2)

### Flecha-Garcia 2004: Eyebrow raising in dialogue: discourse structure, utterance function, and pitch accents

[Paper page](../research/papers/flechagarcia-2004-eyebrow-raising-dialogue-discourse.md)

- **Brow raises tend to start just before a pitch accent, and are more frequent and longer at the start of a new topic stretch.** example raises .20 to 3.8 sec.
  - Quote: "when brow raises occurred they tended to immediately precede a pitch accent on the speech signal" (Abstract, p. ii; Figures 3.5 and 3.18)
- **Greeting-type brow raises across three cultures rise in about 80 ms and fall in about 120 ms.** onset 80 msec, offset 120 msec; short type up to about 800 msec, long type over 1200 msec. (As cited by this paper.)
  - Quote: "a fast onset (80 msec), followed by a variable apex time (the maximum contraction) and a slow offset (120 msec)" (Section 2.2.1, citing Grammer et al. (1988))

### Guaïtella 2009: Are eyebrow movements linked to voice variations and turn-taking? An experimental investigation

[Paper page](../research/papers/guaitella-2009-eyebrow-movements-linked-voice.md)

- **Nearly all brow movements made during speech sit on an accenting pitch contour.** 93.75%.
  - Quote: "Contours RF, FR, RFR, FRF, and R, all of which are accentuating, accompanied 93.75% of the movements" (Section 5.2)

### Hyde 2013: Perceptual Effects of Damped and Exaggerated Facial Motion in Animated Characters

[Paper page](../research/papers/hyde-2013-perceptual-effects-damped-exaggerated.md)

- **Realistic looking characters gained from slightly larger facial motion, cartoon ones from smaller; changes of 20 percent were enough to alter impressions.** 10 percent steps up to 40 percent; effect at +/-20 percent. (Abstract only.)
  - Quote: "The motion was exaggerated and damped in 10% increments up to a 40% difference from the original motion." (Abstract)

### Krumhuber 2005: Moving Smiles: The Role of Dynamic Components for the Perception of the Genuineness of Smiles

[Paper page](../research/papers/krumhuber-2005-moving-smiles-role-dynamic.md)

- **Rated genuineness changes steadily with the length of each phase.** three experiments; no figures in abstract. (Abstract only.)
  - Quote: "Perceived genuineness varied monotonically with the duration of each manipulated dynamic component." (abstract)

### Krumhuber 2007: Temporal aspects of facial displays

[Paper page](../research/papers/krumhuber-2007-temporal-aspects-facial-displays.md)

- **The smile timing used as "authentic" was a long rise, a shorter hold and a longest fall; "fake" was abrupt in and out with a long hold.** 30 fps: authentic onset 16, apex 40, offset 64 frames; fake onset 4, apex 111, offset 5 frames; later study 25 fps: authentic onset 20 frames (0.8 s), offset 53 (2.12 s), apex 47 (1.88 s); fake onset 9 frames (0.36 s).
  - Quote: "Smiles with long onset (16 frames) and offset (64 frames) durations and a relatively short apex (40 frames)" (Chapter 2 Experiment 2.1 (30 fps) and a later chapter (25 fps))
- **Longer rise and fall look more genuine; a longer hold looks less genuine.** monotonic, no figures in the passage. (As cited by this paper.)
  - Quote: "smiles with longer onset and offset durations were rated as more genuine than their shorter counterparts" (Chapter 1, citing Krumhuber and Kappas 2005)

### Schmidt 2001: Dynamics of facial expression: normative characteristics and individual differences

[Paper page](../research/papers/schmidt-2001-dynamics-facial-expression-normative.md)

- **Most people repeat their own smile pattern.** 64% of the 45 people with 3 smiles.
  - Quote: "Of the individuals with 3 smiles (n=45), 64% consistently displayed a specific combination of action units across all three smiles." (Results)

### Schmidt 2003: Signal characteristics of spontaneous facial expressions: automatic movement in solitary and social smiles

[Paper page](../research/papers/schmidt-2003-signal-characteristics-spontaneous-facial.md)

- **Peak speed of a spontaneous smile onset rises with its size by a tight power law, so bigger smiles move faster rather than much longer.** onset y = 50.5x^1.4 (R2 = 0.87); offset y = 11.8x^1.1 (R2 = 0.82).
  - Quote: "For smile onsets, this relation was best fit by the power curve y = 50.5x1.4 (R2 = 0.87)." (Results)

### Schmidt 2006: Movement differences between deliberate and spontaneous facial expressions: Zygomaticus major action in smiling

[Paper page](../research/papers/schmidt-2006-movement-differences-between-deliberate.md)

- **Peak lip corner speed of posed smiles is over twice that of spontaneous smiles.** max speed onset: deliberate .030(.011), spontaneous .012(.007); offset: .024(.013) vs .012(.009).
  - Quote: "Maximum Speed .030** .011 .012 .007 .024** .013 .012 .009" (results table)

### Shen 2012: Effects of the duration of expressions on the recognition of microexpressions

[Paper page](../research/papers/shen-2012-effects-duration-expressions-recognition.md)

- **Viewers read an expression about as well at 200 ms as at longer exposures.** turning point 200 ms, 160 ms in a second test.
  - Quote: "The results indicated that there was a turning point at 200 ms in Experiment 1 and at 160 ms in Experiment 2." (Results, both experiments, and Discussion)

### Sowden 2021: The Role of Movement Kinematics in Facial Emotion Expression Production and Recognition

[Paper page](../research/papers/sowden-2021-role-movement-kinematics-facial.md)

- **Happy and angry faces move faster than sad ones; talking faces move about four times faster than posed silent ones.** px/frame: happy 0.37, angry 0.36, sad 0.34 silent; 1.05, 1.05, 0.86 with speech task pooled; spoken 1.58(.05), posed 0.40(.01).
  - Quote: "facial movement speed was higher during spoken compared to posed emotion expressions." (Tables 2 and 3)
- **Happy and angry faces move faster than sad ones, and speech moves the face about four times faster than a silent posed expression.** happy 1.05, angry 1.05, sad 0.86 px/frame; spoken 1.58 against posed 0.40 px/frame.
  - Quote: "Spoken / 1.58 / 0.05" (Table 3, Experiment 2)
- **Speeding an expression up makes happy and angry easier to read.** 50, 100 and 150 percent speed; F(4,112) = 31.47, p < .001; replication F(4,160) = 18.41, p < .001.
  - Quote: "we found an Emotion × Kinematic interaction [F(4, 112) = 31.47, p < .001, ηp2 = .53]." (Results, Experiments 3 and 4)

### Straulino 2023: The Spatiotemporal Dynamics of Facial Movements Reveals the Left Side of a Posed Smile

[Paper page](../research/papers/straulino-2023-spatiotemporal-dynamics-facial-movements.md)

- **In requested smiles one mouth corner reaches top speed slightly before the other. The effect is weak in real smiles.** onset threshold 0.2 mm/s; posed vs spontaneous peak speed F(1,35) = 36.95, p < .001.
  - Quote: "Movement onset was calculated as the first time point at which the mouth widening speed crossed a 0.2 mm/s threshold" (Section 3.3, Section 2.5.2, Table 3)

### Trutoiu 2013: The Temporal Connection Between Smiles and Blinks

[Paper page](../research/papers/trutoiu-2013-temporal-connection-between-smiles.md)

- **Blinks are held back around smile start and cluster near the smile end.** -21 frames from smile offset; -51 frames before onset.
  - Quote: "Blinks occurred before smile onsets at a distance of -51 frames, which suggests a suppression effect." (Results)

### Trutoiu 2014: Spatial and temporal linearities in posed and spontaneous smiles

[Paper page](../research/papers/trutoiu-2014-spatial-temporal-linearities-posed.md)

- **Mean lip corner speed over a whole smile is only 3 to 9 mm/s, with the left corner about 0.5 to 2 mm/s faster than the right.** KB posed: right 7.08, left 8.49; KB spontaneous: 3.57, 5.27; SD posed 2.89, 3.34; SD spontaneous 3.41, 4.28 mm/s; durations spontaneous 4.83 and 5.14 s.
  - Quote: "KB posed 7.08 8.49; KB spont 3.57 5.27; SD posed 2.89 3.34; SD spont 3.41 4.28" (Table I, group averages)
- **Spontaneous smiles have more velocity changes and peaks than posed ones.** no counts given.
  - Quote: "Spontaneous smiles have more peaks compared to posed smiles." (text and Figure 11 caption)
- **Real smiles are slow: average mouth corner speed is about 3 to 8 mm/s over 2 to 5 s, with small left and right differences.** average speed KB posed 7.78, KB spontaneous 4.42, SD posed 3.11, SD spontaneous 3.85 mm/s; durations 3.70, 4.83, 1.97, 5.14 s; left minus right 1.40, 1.70, 0.46, 0.87 mm/s.
  - Quote: "KB posed 3.70 s 7.78 1.40; KB spont 4.83 s 4.42 1.70; SD posed 1.97 s 3.11 0.46; SD spont 5.14 s 3.85 0.87" (Table I, group averages)
- **Spontaneous smiles were rated more genuine than posed ones.** 53.87 against 38.63 on a 0 to 100 scale.
  - Quote: "averages of 53.87 and 38.63, respectively, F(1,840) = 297.58, p < 0.0001" (Experiment 1 results)

### Yan 2013: How Fast are the Leaked Facial Expressions: The Duration of Micro-Expressions

[Paper page](../research/papers/yan-2013-how-fast-leaked-facial.md)

- **Leaked fast expressions last under half a second with a rise under 0.26 s.** 109 of over 1,000 expressions; total < 500 ms; onset < 260 ms. (Abstract only.)
  - Quote: "Among the more than 1,000 elicited facial expressions, 109 leaked fast expressions (less than 500 ms)" (Abstract)
