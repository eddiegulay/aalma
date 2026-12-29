# Rule-based and learned systems

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Ding 2026: SubtleTalk: Generating Controllable Weakly-correlated Facial Dynamics for 3D Talking Heads via Residual Flow Matching

[Paper page](../research/papers/ding-2026-subtletalk-generating-controllable-weakly.md)

- **Restoring brow and eye detail won on face naturalness even where lip sync was tied.** preferred over ARTalk: face 86.30%, head 78.89%, lip sync 51.48%; over DiffPoseTalk: 94.81%, 74.44%, 69.63%.
  - Quote: "/ vs ARTalk [4] / 86.30% / 78.89% / 51.48% /" (Table 4 (Face Nat., Head Nat., Lip Sync))
  - Feeds: `viewer.upper_face_must_move`

## Background

### Ding 2026: SubtleTalk: Generating Controllable Weakly-correlated Facial Dynamics for 3D Talking Heads via Residual Flow Matching

[Paper page](../research/papers/ding-2026-subtletalk-generating-controllable-weakly.md)

- **Recent learned talking faces still lose brows and blinks to averaging.** counts of cited systems only.
  - Quote: "models tend to regress toward averaged patterns, yielding over-smoothed predictions and weakened subtle facial cues." (Introduction)

### Le 2012: Live Speech Driven Head-and-Eye Motion Generators

[Paper page](../research/papers/le-2012-live-speech-driven-head.md)

- **A learned head generator was not reliably told apart from recorded head motion.** 11 fewer votes than recorded motion, p-value is 0.347.
  - Quote: "our approach had fewer preferred ratings (11 fewer votes) than the original captured head motion ... statistically insignificant (p-value is 0.347)" (head motion user study text)
- **Speech-linked learned eyes got far more votes than the older statistical saccade model and a linear head-eye rule.** 6 fewer votes than recorded eyes; vs Eyes Alive model, table rows add to about 130 to 35 (added up here from ten pairs).
  - Quote: "our approach gained slightly fewer votes (6 fewer votes) than the original captured eye motion" (eye motion user study text and Table 2)

### Lee 2012: Modeling Speaker Behavior: A Comparison of Two Approaches

[Paper page](../research/papers/lee-2012-modeling-speaker-behavior-comparison.md)

- **Head nods and brows from literature-based rules were rated as good as, and on power better than, a learned model.** rules vs learned (minus baseline): competence .027 vs -.104 and likeability .465 vs .434, not significant; power -.125 vs -.353, t(675.406) = -3.442, p<.01.
  - Quote: "the Literature-based model was rated significantly higher (t(675.406) = -3.442, p<.01)." (Figure 2 and results text)

### Marsella 2013: Virtual Character Performance From Speech

[Paper page](../research/papers/marsella-2013-virtual-character-performance-speech.md)

- **A rule system using sentence meaning beat prosody-only and random gestures.** appropriateness (normalised): meaning rules about 0.89, prosody beats about 0.36, random about 0.28; first choice 71%; rated worst under 2% vs 48% prosody and 51% random.
  - Quote: "the mean score for proposed method (µ = 0.89, σ = 0.24)" (Evaluation results text)

### Pan 2024: S3: Speech, Script and Scene driven Head and Eye Animation

[Paper page](../research/papers/pan-2024-s3-speech-script-scene.md)

- **A hybrid of rules and learned parts compared favourably with two fully learned head and eye systems.** 36 users, 31 kept (6 facial animators, 6 other animators, 19 lay viewers); significance shown only in a figure.
  - Quote: "Our final user demographics consist of 6 facial animators, 6 non-facial animators, and 19 lay viewers." (Section 6.2)
- **Viewer comments name what looked fake in learned head and eye motion.** comments, no number.
  - Quote: "Casual users found the gaze “aimless” and “does not look connected with speech”." (Section 6.3)

### Quignon 2025: THEval. Evaluation Framework for Talking Head Video Generation

[Paper page](../research/papers/quignon-2025-theval-evaluation-framework-talking.md)

- **Across 17 video systems, head motion and mouth image quality tracked human realism votes; lip sync scores did not reliably.** rank correlation with human votes: mouth visual quality 0.765, head motion dynamics 0.763 (both p < 0.001); lip dynamics 0.414 (p 0.088); lip-sync 0.404 (p 0.097); LSE-C -0.164; LSE-D -0.269.
  - Quote: "(5) Head Motion Dynamics / 0.763 / < 0.001 / [0.418, 0.942]" (Table 2)
