# Transitions between expressions

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Fiorentini 2012: The identification of unfolding facial expressions

[Paper page](../research/papers/fiorentini-2012-identification-unfolding-facial-expressions.md)

- **In acted expressions the face parts overlap heavily and there is no fixed order across people.** mean synchronisation .71; happiness from first to last change 780, 1380, 360, 960, 680 ms, mean 832.
  - Quote: "The mean synchronization over expressions and actors was .71, with a minimum of .48" (Results, Synchronization; Table 2)
  - Feeds: `smile.cheek_later`

### Livingstone 2014: Common cues to emotion in the dynamic facial expressions of speech and song

[Paper page](../research/papers/livingstone-2014-common-cues-emotion-dynamic.md)

- **Expression starts up to 0.5 s before the voice and lingers up to 2.4 s after it.** up to 500 ms before; up to 2400 ms after; brow raise in happy 240 ms before vocal onset.
  - Quote: "Happy emotions elicited large vertical rising of the eyebrows, beginning 240 ms prior to vocal onset" (General Discussion; Experiment 1 eyebrow results)
  - Feeds: `smile.start_before_words`, `face.words_start_after`, `lips.mood_multiplier`, `with_the_lip_model.start_before_end_after`

### Nota 2021: Facial Signals and Social Actions in Multimodal Face-to-Face Interaction

[Paper page](../research/papers/nota-2021-facial-signals-social-actions.md)

- **Smiles and brow signals often start before the words do.** median onset when starting before the utterance (question/response): smiles -897/-881 ms; frowns -267/-329; brow raises -200/-200; when starting after: smiles 588/672, brow raises 439/680, frowns 230/601.
  - Quote: "Mdn / -897 / -881 / 588 / 672" (Onset table, smiles row)
  - Feeds: `smile.start_before_words`, `face.words_start_after`, `with_the_lip_model.start_before_end_after`
- **Three groups of signals travel together: blinks with gaze shifts; frowns with squints and nose wrinkles; brow raises with eye widening.** three clusters.
  - Quote: "(1) blinks and gaze shifts; (2) eyebrow frowns, squints, and nose wrinkles; and (3) eyebrow raises and eye widenings." (Text on clusters)
  - Feeds: `face.travel_together`

### Scherer 2019: Dynamic Facial Expression of Emotion and Observer Inference

[Paper page](../research/papers/scherer-2019-dynamic-facial-expression-emotion.md)

- **Overlaps of two action units are short, rarely over 2 s, even in acted bursts.** rarely exceeding 2 s; brow raises rarely over 2 s; amusement 6 to 8 s.
  - Quote: "In most cases, the simultaneous occurrence of the paired AUs is rather short, rarely exceeding 2 s." (Results)
  - Feeds: `face.two_feelings_overlap`, `transition.next_starts_while_last_fades`

### Schmidt 2001: Dynamics of facial expression: normative characteristics and individual differences

[Paper page](../research/papers/schmidt-2001-dynamics-facial-expression-normative.md)

- **When the cheek was the next part to move, it followed the lip corners by 11 frames, about 0.37 s.** 62 of 133 smiles with several face movements.
  - Quote: "AU 6 was the first action unit to follow AU 12 in 62/133 or 47% of all smiles with multiple action units." (Results)
  - Feeds: `smile.cheek_later`

### Schmidt 2009: Comparison of Deliberate and Spontaneous Facial Movement in Smiles and Eyebrow Raises

[Paper page](../research/papers/schmidt-2009-comparison-deliberate-spontaneous-facial.md)

- **Nearly all spontaneous smiles carry cheek raise; over half of spontaneous brow raises happen while speaking and more than a quarter come with a lip corner pull.** AU6 in smiles .56 deliberate, .97 spontaneous; dampening .26, .19; AU12 in brow raises .09, .29; speech with brow raises 0, .58.
  - Quote: "AU6 .56 (32) .97 (55); dampening .26 (15) .19 (11); AU12 .09 (5) .29 (14); Speech 0 (0) .58 (28)" (Accompanying movement table)
  - Feeds: `smile.cheek_later`

## Background

### Delis 2016: Space-by-time manifold representation of dynamic facial expressions for emotion categorization

[Paper page](../research/papers/delis-2016-space-time-manifold-representation.md)

- **Viewers' ideas of expressions split into two overlapping waves: one peaking near 415 ms and one near 750 ms.** early 0 ms start, peak about 415 ms; late start about 375 ms, peak 750 ms.
  - Quote: "the late component (gray line) begins at approximately 375 ms and peaks at 750 ms" (Results, figure text)

### Jack 2014: Dynamic facial expressions of emotion transmit an evolving hierarchy of signals over time

[Paper page](../research/papers/jack-2014-dynamic-facial-expressions-emotion.md)

- **Upper lid raise, jaw drop and nose wrinkle come early; brow raise and upper lip raise come later.** time bins t1 to t10; lids and jaw t2, nose wrinkle t2 to t5, brow raise t6, upper lip t7.
  - Quote: "the common transmission of Upper Lid Raiser and Jaw Drop, (t2)" (results text)

### Sato 2022: An Android for Emotional Interaction: Spatiotemporal Validation of Its Facial Expressions

[Paper page](../research/papers/sato-2022-android-emotional-interaction-spatiotemporal.md)

- **On a robot face, most expressions looked less natural the slower they came. Sadness looked better slow, and happiness best in between.** neutral to full expression in 250, 500, 1,000, 2,000 ms.
  - Quote: "Only the negative quadratic trend was significant for happiness" (Study 3 Results and Discussion)

### Schmidt 2001: Dynamics of facial expression: normative characteristics and individual differences

[Paper page](../research/papers/schmidt-2001-dynamics-facial-expression-normative.md)

- **A third of spontaneous smiles are lip corners only, a third add cheek raise, and 16% are dampened.** 32% AU12 only; 32% AU12 then AU6; 16% dampened.
  - Quote: "the non-Duchenne smile, with AU 12 only (32%) and the Duchenne smile, with AU 12 followed shortly by AU 6 (32%)" (Results)

### Sowden 2021: The Role of Movement Kinematics in Facial Emotion Expression Production and Recognition

[Paper page](../research/papers/sowden-2021-role-movement-kinematics-facial.md)

- **Speeding a face up helps happy and angry recognition; slowing it helps sad.** 50%, 100%, 150% of recorded speed.
  - Quote: "speeding up facial expressions promotes anger and happiness judgments, and slowing down expressions encourages sad judgments." (Abstract; Experiments 3 and 4)

### With 2011: Sequential Patterning of Facial Actions in the Production and Perception of Emotional Expressions

[Paper page](../research/papers/with-2011-sequential-patterning-facial-actions.md)

- **In real emotional talk each feeling has its own sequence of face movements, often with eye or gaze actions.** 200 video recordings; five factors. (Abstract only.)
  - Quote: "recordings rated high on one emotional factor were characterized by unique sequences of facial actions coordinated with eye and/or gaze actions" (Abstract)
