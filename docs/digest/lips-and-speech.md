# Lips and speech

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Aldeneh 2022: On the role of Lip Articulation in Visual Speech Perception

[Paper page](../research/papers/aldeneh-2022-role-lip-articulation-visual.md)

- **Too little lip movement is disliked more than too much.** scales 0.1 to 1.9 of original; articulation effect t = -53.53, p < 0.0001.
  - Quote: "Across all scaling steps, annotators preferred over-articulated lip motion." (Table 1 and Sec. 3.1)
  - Feeds: `lips.model_is_flat_already`

### Busso 2006: Interplay between linguistic and affective goals in facial expression during emotional utterances

[Paper page](../research/papers/busso-2006-interplay-between-linguistic-affective.md)

- **The lower face is tied up by articulation; feeling shows most in the upper face.** lower face 4 times more active than upper in neutral; happy and angry +30% whole, +120% upper; sad lower face -20%.
  - Quote: "the activeness in the lower face region for sadness decreases 20% compared with the activeness in neutral state." (Table 1 and text)
  - Feeds: `with_the_lip_model.one_owner`

### Busso 2007: Interrelation between speech and facial gestures in emotional utterances: a single subject study

[Paper page](../research/papers/busso-2007-interrelation-between-speech-facial.md)

- **Happy and angry speech moves lips a third to a half more than neutral, brows over twice as much, and sad speech moves lips less.** neutral/sad/happy/angry: lips 4.69 3.68 6.24 6.94; eyebrow 0.05 0.07 0.12 0.12; upper 0.72 0.85 1.51 1.37; middle 0.92 0.90 1.43 1.52; lower 3.24 2.49 4.20 4.47; head deg 2.30 4.52 5.05 5.00.
  - Quote: "Lips 4.69 3.68 6.24 6.94" (Table I)
  - Feeds: `brow.mood_multiplier`, `lips.mood_multiplier`, `with_the_lip_model.scale_not_add`
- **Sentence by sentence, face motion follows the speech sound closely, but the mapping changes from sentence to sentence.** sentence level MFCC r .76 to .90; one global mapping: head .12 to .16, brow .06 to .34, lips .46 to .55.
  - Quote: "Eyebrow 0.18 0.05 0.01 -0.02 0.34 0.21 0.25 0.06" (Table III and Table V)
  - Feeds: `with_the_lip_model.one_owner`

### Chandrasekaran 2009: The Natural Statistics of Audiovisual Speech

[Paper page](../research/papers/chandrasekaran-2009-natural-statistics-audiovisual-speech.md)

- **Mouth opening area in running speech pulses mostly 2 to 7 times a second, in step with loudness.** 2 to 7 Hz; mean correlation of mouth area and envelope 0.45 (SD = 0.1).
  - Quote: "The average correlation across subjects between mouth area function and wideband envelope was 0.45(SD = 0.1)" (Abstract; Results)
  - Feeds: `lips.smoothing_loss`
- **When a word starts with a lip consonant, the mouth begins closing well before the voice.** half open to sound: /p/ 195 +/- 60 ms, /m/ 137 +/- 64 ms, /b/ 205 +/- 69 ms, /f/ 240 +/- 38 ms.
  - Quote: "mean±sd: /p/, 195±60 ms (n = 32 subjects)" (Results)
  - Feeds: `lips.ease_time`
- **Between vowels the lead is shorter and very steady.** /p/ 127 +/- 21 ms, /m/ 129 +/- 19 ms, /b/ 128 +/- 20 ms, /f/ 188 +/- 29 ms.
  - Quote: "/p/, 127±21 ms (n = 20 subjects); /m/, 129±19 ms (n = 22 subjects);" (Results)
  - Feeds: `lips.ease_time`, `lips.sync`

### Edwards 2016: JALI: An Animator-Centric Viseme Model for Expressive Lip Synchronization

[Paper page](../research/papers/edwards-2016-jali-animator-centric-viseme.md)

- **JALI eases each mouth shape in over 120 ms to the start of the sound, holds to 75 percent of the sound, and lets go over 120 ms.** onset 120 ms before apex; hold to 75 percent of phoneme; decay 120 ms; lip protrusion 150 ms each way; after a pause 137 to 240 ms, after a vowel 127 to 188 ms.
  - Quote: "The apex is sustained in an arc to the point where 75% of the phoneme is complete" (Animation curves section)
  - Feeds: `lips.ease_time`
- **Four hard limits: m b p must close the lips; f v must bring lower lip to upper teeth; s z sh ch j bring teeth close; other non nasal sounds must open the lips at some point.** rules.
  - Quote: "Bilabials ( m b p ) must close the lips" (Constraints list)
  - Feeds: `lips.must_close`, `with_the_lip_model.closure_wins`

### Fagel 2009: Observing Lip and Vertical Larynx Movements During Smiled Speech (and Laughter)

[Paper page](../research/papers/fagel-2009-observing-lip-vertical-larynx.md)

- **Rounded vowels lose protrusion when smiled.** by eye, no numbers.
  - Quote: "For the phonologically rounded vowels [y: u:] we could observe considerably less protrusion and more mouth corner retraction during mechanical smiles than for neutral articulation" (Results text)
  - Feeds: `lips.smile_on_vowels`, `with_the_lip_model.smile_gives_way_to_rounding`

### Huber 2006: Effects of Increasing Sound Pressure Level on Lip and Jaw Movement Parameters and Consistency in Young Adults

[Paper page](../research/papers/huber-2006-effects-increasing-sound-pressure.md)

- **In sentences read aloud the lower lip moves about 7 to 8 mm at about 100 to 120 mm/s, the upper lip about a third as much.** lower lip opening 7.84 (2.81) mm, -101.45 (37.35) mm/s, closing 6.91 (2.65) mm, 118.89 (43.08) mm/s; jaw opening 7.32 (3.97) mm, -100.95 (55.66) mm/s, closing 7.95 (3.76) mm, 110.54 (58.21) mm/s; upper lip opening 2.49 (1.23) mm, -39.74 (21.13) mm/s, closing 2.22 (1.23) mm, 34.72 (15.37) mm/s.
  - Quote: "Lower lip 7.84 (2.81) -101.45 (37.35) 6.91 (2.65) 118.89 (43.08); Upper lip 2.49 (1.23) -39.74 (21.13) 2.22 (1.23) 34.72 (15.37)" (Table 2 (by articulator))
  - Feeds: `lips.stroke`
- **At normal loudness lip and jaw strokes average under 5 mm at about 70 mm/s, and a closed to closed cycle lasts 0.22 s.** COMF: opening 4.86 (3.20) mm, closing 4.73 (3.14) mm, opening -67.92 (43.16) mm/s, closing 74.09 (48.71) mm/s, Bob duration 0.22 (0.04) s.
  - Quote: "4.86 (3.20); 4.73 (3.14); -67.92 (43.16); 74.09 (48.71); 0.22 (0.04)" (Table 1, COMF)
  - Feeds: `lips.stroke`

### ITU-R 1998: Relative timing of sound and vision for broadcasting

[Paper page](../research/papers/itur-1998-relative-timing-sound-vision.md)

- **Viewers notice sound about 45 ms early or 125 ms late, and reject about 90 ms early or 185 ms late.** detect +45 ms to -125 ms; accept +90 ms to -185 ms.
  - Quote: "detectability thresholds are about +45 ms to -125 ms and acceptability thresholds are about +90 ms to -185 ms on the average" (Considering g) and Appendix 1 section 3)
  - Feeds: `lips.sync`

### Keough no year: Acoustic and articulatory qualities of smiled speech

[Paper page](../research/papers/keough-undated-acoustic-articulatory-qualities-smiled.md)

- **Smiling while speaking spreads lips and lifts corners on all vowels, spread least on the rounded vowel; lips stick out less except on that vowel.** spread t = 12.64 (a), 4.75 (u), 18.08 (i); corner height t = -9.79, -7.22, -8.13; protrusion t = -2.88 (a), -5.21 (i), not significant for u.
  - Quote: "Lips were significantly more spread in smiled than in neutral speech (t = 12.64, 4.75, 18.08 for caw, coo, key)." (results text)
  - Feeds: `lips.smile_on_vowels`, `with_the_lip_model.smile_gives_way_to_rounding`

### Lee 2005: An Articulatory Study of Emotional Speech Production

[Paper page](../research/papers/lee-2005-articulatory-study-emotional-speech.md)

- **Angry speech has the widest and fastest articulator movement, sad the smallest and slowest, happy close to neutral.** ranges only in figures.
  - Quote: "angry speech shows the largest movement range and velocity of the tongue tip vertical movement" (Section 4.3; abstract)
  - Feeds: `lips.mood_multiplier`

### Livingstone 2014: Common cues to emotion in the dynamic facial expressions of speech and song

[Paper page](../research/papers/livingstone-2014-common-cues-emotion-dynamic.md)

- **The words being said change how far the lip corners rise, and emotion changes that effect.** statement effect during 70.2% of vocal sound.
  - Quote: "A main effect of statement was indicated during the majority of vocal sound (1684 ms of 2400 ms = 70.2%)" (Experiment 1, lip corner results)
  - Feeds: `with_the_lip_model.smile_fills_the_gap_only`

### Löfqvist 2005: Lip kinematics in long and short stop and fricative consonants

[Paper page](../research/papers/lofqvist-2005-lip-kinematics-long-short.md)

- **Lower lip lifts 4 to 14 mm to close for p and m, with the lips approaching at 130 to 255 mm/s.** lower lip raising p: 4.5 (0.78), 9.7 (1.53), 9.6 (0.99), 13.9 (0.5) mm; m: 4.2, 7.6, 6.8, 9.4 mm; peak lip aperture closing p: -139.2, -189.8, -183.4, -255.6; m: -131.6, -157.8, -157.0, -191.0.
  - Quote: "SS / 13.9 (0.5) / 16.5 (1.46) / 9.4 (1.02) / 13.1 (1.03)" (Table, lower lip raising displacement (mm); four Japanese speakers)
  - Feeds: `lips.no_slowing_into_closure`
- **When a consonant shuts the lips, they meet at close to their top speed.** no numbers in the citing text. (As cited by this paper.)
  - Quote: "the lips were moving at close to their peak velocities at the instant of labial closure" (Introduction, paragraph 2, citing Löfqvist and Gracco (1997))
  - Feeds: `lips.no_slowing_into_closure`, `with_the_lip_model.closure_wins`

### Noiray 2011: Test of the movement expansion model: Anticipatory vowel lip protrusion and constriction in French and English speakers

[Paper page](../research/papers/noiray-2011-test-movement-expansion-model.md)

- **Lip rounding for "oo" has no fixed start. It stretches with the consonants before it.** lip narrowing slopes 0.85 to 1.05 French, 0.75 to 1.12 English, 1 to 5 consonants.
  - Quote: "FA001: 1.12 (0.72) / 1.08 (0.78)" (Table 1)
  - Feeds: `lips.ease_time`

### Nordstrand 2003: Measurements of Articulatory Variation and Communicative Signals in Expressive Speech

[Paper page](../research/papers/nordstrand-2003-measurements-articulatory-variation-communicative.md)

- **Happy speech made one vowel, long "ee", wider and less open.** vowel [i:]: lateral F(10,44)=23.6, vertical F(10,44)=36.1; no mm in text.
  - Quote: "In this direction, worried and questioning caused the largest distance, and happy and encouraging the smallest." (Results)
  - Feeds: `lips.mood_multiplier`

### Pedersen 2022: Modulation transfer functions for audiovisual speech

[Paper page](../research/papers/pedersen-2022-modulation-transfer-functions-audiovisual.md)

- **The authors low passed 25 fps face landmarks at 8 Hz, treating faster change as noise.** 8 Hz at 25 fps.
  - Quote: "The landmark time series were first low-pass filtered at 8 Hz to remove jitter in the frame-to-frame estimation" (Methods)
  - Feeds: `lips.smoothing_limit`

### Schwartz 2014: No, There Is No 150 ms Lead of Visual Speech on Auditory Speech, but a Range of Audiovisual Asynchronies Varying from Small Audio Lead to Large Audio Lag

[Paper page](../research/papers/schwartz-2014-no-there-no-150.md)

- **In connected syllables there is no constant 150 ms lead: lips and sound are nearly together, from 20 ms sound first to 70 ms sound late.** 20 ms audio lead to 70 ms audio lag; mean video lead 35 ms closing, 0 ms opening; wider range with anticipation 40 ms audio lead to 200 ms audio lag; isolated syllables 200 to 400 ms visual lead.
  - Quote: "Mean video lead amounts to 35 ms in the closing phase and 0 ms in the opening phase for intensity" (abstract and discussion)
  - Feeds: `lips.sync`

### Serrano 2026: The Shape of Speech: A Geometric Measure of Coarticulation for Speech-Driven 3D Facial Animation

[Paper page](../research/papers/serrano-2026-shape-speech-geometric-measure.md)

- **Smoothing away the quick part of real lip motion is noticed: viewers preferred the real motion 74 percent of the time, but not when only half was removed.** fast part fully removed 74.1 percent prefer real; half removed 45.3 percent; exaggerated 1.5x 32.5 percent, 2x 35.9 percent (ties in denominator).
  - Quote: "Response cells give counts (percentages of all trials, including ties)" (Table 3)
  - Feeds: `lips.smoothing_limit`
- **Speech driven face models draw flatter lip paths than real speech, like losing 15 to 60 percent of the quick part.** 15 to 60 percent; median lip motion per token 0.9 to 1.8 mm for methods, 1.21 mm real.
  - Quote: "equivalent on this measure to removing 15-60% of real speech's fast articulatory component" (Abstract; text; Table 2)
  - Feeds: `lips.model_is_flat_already`

## Background

### Cohen 1993: Modeling Coarticulation in Synthetic Visual Speech

[Paper page](../research/papers/cohen-1993-modeling-coarticulation-synthetic-visual.md)

- **Each sound pulls the mouth with a strength that falls off exponentially with time from its centre, and sounds are blended by those strengths.** D = alpha e^(-theta /tau/^c), c = 1; example theta = .035 per ms, 100 ms segments; rounded u theta .07; s and t lip protrusion alpha = .06.
  - Quote: "the /s/ and /t/ segments have very low dominance (α=.06) with respect to lip protrusion compared to /u/ (α=1)." (Eq. 2 and 3, Figure 4, Figure 8 text)

### Edwards 2016: JALI: An Animator-Centric Viseme Model for Expressive Lip Synchronization

[Paper page](../research/papers/edwards-2016-jali-animator-centric-viseme.md)

- **Lip-heavy sounds (oo, w, sh, zh, j, ch) start early, end late and take over their neighbours' lip shape, except m b p f v. Tongue-only sounds do not move the lips.** nine rules in all.
  - Quote: "Lip-heavy visemes ( UW OW OY w S Z J C ) start early (anticipation) and end late (hysteresis)" (Habits list, items 1 to 9)
- **Four animators preferred editing JALI curves 77% of the time. Hand-made animation was largely seen as equal.** 77 percent; 648 points against 20 for one word.
  - Quote: "editing with JALI was preferred 77% of the time, but handcrafted animation was largely seen as equivalent" (Evaluation)

### Laboissière 2009: Impedance control and its relation to precision in orofacial movement

[Paper page](../research/papers/laboissiere-2009-impedance-control-its-relation.md)

- **A full open vowel cycle (sass) with large excursion lasts about a third of a second.** jaw amplitude 18.0 mm (SE 0.77); duration 366 ms (SE 8.6).
  - Quote: "mean jaw movement amplitude for the sass portion of the utterance (SE) was 18.0" (results text)

### Löfqvist 2005: Lip kinematics in long and short stop and fricative consonants

[Paper page](../research/papers/lofqvist-2005-lip-kinematics-long-short.md)

- **Lip travel for labial consonants is usually 1 cm or less.** 1 cm or less.
  - Quote: "the lip movements in labial consonants are usually 1 cm or less, depending on the vowel context" (Text, citing Löfqvist and Gracco (1997))

### Mantokoudis 2013: Internet Video Telephony Allows Speech Reading by Deaf Individuals and Improves Speech Perception by Cochlear Implant Users

[Paper page](../research/papers/mantokoudis-2013-internet-video-telephony-allows.md)

- **Lip reading kept over 80% of its full score down to 10 pictures a second, half at 7, and almost nothing at 5.** 10 fps: above 80 percent; 7 fps: 50 percent reduction; 5 fps: almost impossible.
  - Quote: "the maximum achieved speech perception at 30 fps is set to 100% (relative data)" (Figure 2 legend)

### Ostry 1983: Similarities in the Control of the Speech Articulators and the Limbs: Kinematics of Tongue Dorsum Movement in Speech

[Paper page](../research/papers/ostry-1983-similarities-control-speech-articulators.md)

- **Stressed tongue strokes are three times larger and take over twice as long, but top speed rises less than twofold.** stressed 0.87 cm, 230 ms, 8.58 cm/s; unstressed 0.28 cm, 96 ms, 4.84 cm/s.
  - Quote: "The average displacement for stressed vowels was .87 cm and for unstressed vowels .28 cm" (Results, p. 627)

### Ostry 1989: Human jaw movement in mastication and speech

[Paper page](../research/papers/ostry-1989-human-jaw-movement-mastication.md)

- **At a comfortable pace small speech jaw openings of 2 to 3 mm take 0.2 to 0.3 s and peak near 30 mm/s.** opening amplitude 0.26, 0.30, 0.22 cm; Vmax 3.15, 2.87, 2.78 cm/s; duration 202, 303, 197 ms; acceleration 79, 73, 61 ms; deceleration 124, 230, 136 ms.
  - Quote: "Amplitude 0.26 / 0.30 / 0.22; Vmax 3.15 / 2.87 / 2.78; Duration 202 / 303 / 197" (Table 1, speech, preferred rate, opening)
- **Closing jaw movements at comfortable pace are of similar size and time to opening ones.** closing amplitude 0.26, 0.29, 0.22 cm; Vmax 2.28, 2.86, 3.32 cm/s; duration 246, 216, 218 ms; acceleration 120, 84, 78 ms; deceleration 126, 132, 140 ms.
  - Quote: "Amplitude 0.26 / 0.29 / 0.22; Vmax 2.28 / 2.86 / 3.32; Duration 246 / 216 / 218" (Table 1, speech, preferred rate, closing)
- **At the fastest pace speech jaw strokes shorten to about 80 to 150 ms.** opening duration 104, 148, 79 ms; amplitude 0.20, 0.39, 0.13 cm; Vmax 3.96, 5.14, 3.09 cm/s; closing duration 114, 138, 90 ms.
  - Quote: "Duration (ms) opening, fast 104 / 148 / 79; closing, fast 114 / 138 / 90" (Table 1, speech, fast rate)
- **Comfortable repeated speech cycles the jaw about twice a second, fast speech 3.5 to 5.9 times.** preferred 2.41, 2.23, 1.93 Hz; fast 5.92, 4.59, 3.50 Hz.
  - Quote: "preferred rates of 2.41, 2.23 and 1.93 Hz, and fast rates of 5.92, 4.59 and 3.50 Hz" (text on speech rates)

### Schwartz 2014: No, There Is No 150 ms Lead of Visual Speech on Auditory Speech, but a Range of Audiovisual Asynchronies Varying from Small Audio Lead to Large Audio Lag

[Paper page](../research/papers/schwartz-2014-no-there-no-150.md)

- **Lips can prepare for the coming vowel 100 to 300 ms ahead.** 100 to 300 ms.
  - Quote: "anticipate the vowel by 100 to 300 ms" (text on anticipation)

### van Wassenhove 2007: Temporal window of integration in auditory-visual speech perception

[Paper page](../research/papers/vanwassenhove-2007-temporal-window-integration-auditory.md)

- **Face and voice fuse into one percept from sound 30 ms early to 170 ms late.** -30 ms to +170 ms, 200 ms window. (Abstract only.)
  - Quote: "Fusion responses were prevalent over temporal asynchronies from -30 ms to +170 ms and more robust for audio lags." (Abstract)

### Vatakis 2006: Evaluating the influence of frame rate on the temporal aspects of audiovisual speech perception

[Paper page](../research/papers/vatakis-2006-evaluating-influence-frame-rate.md)

- **At lower frame rates the picture had to lead more to look in sync.** 6 to 30 fps tested. (Abstract only.)
  - Quote: "lower frame rate speech video clips required larger visual-speech leads" (Abstract)

### Zhou 2018: VisemeNet: Audio-Driven Animator-Centric Speech Animation

[Paper page](../research/papers/zhou-2018-visemenet-audio-driven-animator.md)

- **A learned mouth shape model needed 240 ms of sound and a 120 ms lag.** 240 ms window; 120 ms lag; 20 visemes and 9 co-articulation rules.
  - Quote: "covering audio signal information in a window of 240ms." (Method; Figure 1 caption)
