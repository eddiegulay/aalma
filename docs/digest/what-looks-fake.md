# What looks fake

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Amadou 2025: Effect of Appearance and Animation Realism on the Perception of Emotionally Expressive Virtual Humans

[Paper page](../research/papers/amadou-2025-effect-appearance-animation-realism.md)

- **Removing all upper face motion lowered overall and behaviour realism; eeriness rose only as a non-significant tendency.** Overall realism F(1.889, 113.34) = 4.417, p = 0.014, low vs full p = 0.004; behaviour realism F(1.977, 118.62) = 3.23, p = 0.04; low vs medium p = 0.04, low vs full p = 0.015; eeriness 3.919 (low) vs 3.823 (full), not significant.
  - Quote: "OVERALL REALISM: Animation Realism F(1.889, 113.34) = 4.417, p = 0.014" (Table 2, Sections 6.2 and 6.3)
  - Feeds: `viewer.upper_face_must_move`

### Hauser 2024: The Effect of Dynamic Facial Asymmetries on the Perceived Believability, Appeal, and Naturalness of Animated Agents

[Paper page](../research/papers/hauser-2024-effect-dynamic-facial-asymmetries.md)

- **Agents with mild left-right asymmetry looked more natural than perfectly symmetric ones, mainly when the mouth was combined with brow or eye.** Naturalness, male: symmetric 2.45 vs brow+mouth 3.05 (p = .013), all three 3.11 (p = .009), eye+mouth 2.91 (p = .040); female: 2.35 vs brow+mouth 2.94 (p = .041), mouth 2.82 (p = .047).
  - Quote: "between Default and EyeBrowMouth (M = 3.11, SD = .83) conditions at p = .009" (Sections 6.2 and 6.5, Table 1)
  - Feeds: `face.mild_unevenness`
- **Viewers preferred low to middle asymmetry levels.** Preferred of 33/66/100% of maximum: mouth 33% (both), eyelid 33% male, 66% female, brow 66% male, 33% female.
  - Quote: "For the male character, the asymmetry in the mouth with a displacement of 33% was preferred" (Section 4.4)
  - Feeds: `face.mild_unevenness`

### Jörg 2018: Perceptual Adjustment of Eyeball Rotation and Pupil Size Jitter for Virtual Characters

[Paper page](../research/papers/jorg-2018-perceptual-adjustment-eyeball-rotation.md)

- **A small amount of eye jitter was set as most natural, neither zero nor the full recorded amount.** Best scale 0.28 to 0.48 of recorded; about 0.07 to 0.14 degrees of eyeball rotation; pupil jitter scale 0.25 to 0.48.
  - Quote: "nine point motion 0.43 / 0.14 0.48 / 0.10 0.32 / 0.11" (Table 1, Table 2, Section 4)
  - Feeds: `eyes.tiny_jitter`

### Tinwell 2011: Facial expression of emotion and perception of the Uncanny Valley in virtual characters

[Paper page](../research/papers/tinwell-2011-facial-expression-emotion-perception.md)

- **A character with its upper face movement switched off was rated less familiar (stranger) than the same character with full movement, most of all for fear.** Familiarity, full vs lack: fear 4.30 (1.95) vs 3.60 (1.86); sadness 5.05 (1.90) vs 4.57 (1.83); surprise 4.66 (1.93) vs 4.29 (1.86); disgust 4.62 (1.87) vs 4.30 (1.76); anger 4.36 vs 4.18 and happiness 4.03 vs 3.93 not significant.
  - Quote: "Fear 6.03 2.22 4.30 1.95 3.60 1.86 7.43 1.84 4.51 1.90 3.68 1.81" (Table 3 (N = 129); Section 3.3)
  - Feeds: `viewer.upper_face_must_move`

### Wang 2017: Evaluating the Sensitivity to Virtual Characters Facial Asymmetry in Emotion Synthesis

[Paper page](../research/papers/wang-2017-evaluating-sensitivity-virtual-characters.md)

- **Symmetric faces were rated better for basic emotions, asymmetric ones for complex ones such as a smirk.** p<0.05 for sadness and peaceful (symmetric better) and for smirk, vicious, suspicious (asymmetric better); fear no difference.
  - Quote: "both male and female subject gave higher rating to asymmetric facial expression (p<0.05)." (results text and Table 4)
  - Feeds: `face.mild_unevenness`

### Wilczkowiak 2024: Ecological Validity and the Evaluation of Avatar Facial Animation Noise

[Paper page](../research/papers/wilczkowiak-2024-ecological-validity-evaluation-avatar.md)

- **Viewers accepted very little facial jitter when looking closely, and several times more during a real conversation.** Level accepted by 90%, isolated / combined / social: brow jitter 0.1 / 0.03 / 0.6 mm; mouth jitter 0.05 / 0.01 / 0.25 mm; left-right asymmetry 0.8 / 0.1 / 3.2 mm; eye closing error 2.7 / 0.01 / 12.5 mm; mouth closing error 1.7 / 0.01 / 3.4 mm.
  - Quote: "Brow Jitter 0.1mm 0.03mm 0.6mm" (Table 3)
  - Feeds: `viewer.jitter_accepted`

## Background

### Aldeneh 2022: On the role of Lip Articulation in Visual Speech Perception

[Paper page](../research/papers/aldeneh-2022-role-lip-articulation-visual.md)

- **Too little lip movement was disliked more than too much. In the dot test, lips moved more than the original did as well or better at all but the largest sizes.** articulation effect: landmarks -0.472 (t = -53.53, p < 0.0001); photo-realistic -0.73 (t = -16.41, p < 0.0001).
  - Quote: "over-articulation was rated as high as the ground truth, or even better, at all but the highest scaling steps" (Sec. 3.1, Tables 1 and 2)

### Atxa Landa 2025: Evaluating Idle Animation Believability: a User Perspective

[Paper page](../research/papers/atxalanda-2025-evaluating-idle-animation-believability.md)

- **People could not tell real idle motion from acted idle motion, and told hand-made idle motion from recorded about 62% of the time.** genuine vs acted: p = 0.8949; recorded vs hand-made: p = 1.7825e-44.
  - Quote: "The Chi Square Independence test confirms the results (p-value 0.8949)." (studies 1 and 2)
- **People could often, not always, tell handmade idle motion from recorded; they could not tell acted from genuine.** recorded identified 62.7%, handmade 61.8%; genuine called real 53.7%, acted called real 53.9% (p 0.8949).
  - Quote: "Among real animations, the proportions of the answers were 0.537 and 0.463 for real and acted, respectively." (studies 1 and 2)

### Boker 2009: Effects of damping head movement and facial expression in dyadic conversation using real-time facial expression tracking and synthesized avatars

[Paper page](../research/papers/boker-2009-effects-damping-head-movement.md)

- **When an avatar's head motion was damped, partners nodded and turned their own heads more; damped faces also raised nodding.** no numbers in the abstract. (Abstract only.)
  - Quote: "Attenuated head movements led to increased head nods and lateral head turns" (Abstract)
- **An avatar face driven by real tracked motion was not spotted as synthetic in conversation.** none guessed. (Abstract only.)
  - Quote: "No naive participant guessed that the computer generated face was not video." (Abstract)

### Carter 2013: Unpleasantness of animated characters corresponds to increased viewer attention to faces

[Paper page](../research/papers/carter-2013-unpleasantness-animated-characters-corresponds.md)

- **Viewers looked longer at the faces of characters and clips they found unpleasant.** no numbers in the abstract. (Abstract only.)
  - Quote: "Increased facial looking time correlated with unpleasantness ratings for individual characters and clips" (Abstract, seen at https://unpaywall.org/10.1145%2F2492494.2502059)

### Hodgins 2010: The saliency of anomalies in animated human characters

[Paper page](../research/papers/hodgins-2010-saliency-anomalies-animated-human.md)

- **Faults in the face stood out strongly even when the body motion had large faults.** no numbers in the abstract. (Abstract only.)
  - Quote: "We found that the facial anomalies are particularly salient" (Abstract (Crossref record))

### Hyde 2013: Perceptual Effects of Damped and Exaggerated Facial Motion in Animated Characters

[Paper page](../research/papers/hyde-2013-perceptual-effects-damped-exaggerated.md)

- **Realistic-looking characters gained from slightly larger facial motion, cartoon ones from smaller.** steps of 10% up to 40%; changes of +/-20% shifted likeability and intelligence. (Abstract only.)
  - Quote: "The realistic-looking characters benefited from increased motion ... the cartoon characters benefitted from damped motion" (Abstract)

### Kätsyri 2015: A review of empirical evidence on different uncanny valley hypotheses: support for perceptual mismatch as one road to the valley of eeriness

[Paper page](../research/papers/katsyri-2015-review-empirical-evidence-different.md)

- **A review found support for mismatched realism as a cause of eeriness. No study that met its bar showed motion makes the effect stronger.** mismatched realism 4 of 4 studies; odd features 3 of 4; motion 0 studies counted.
  - Quote: "No studies addressing the modulatory effect of movement (H2c) survived the initial selection and further evaluation." (Tables 4 and 5; Results)

### Kullmann 2025: Coverage of Facial Expressions and Its Effects on Avatar Embodiment, Self-Identification, and Uncanniness

[Paper page](../research/papers/kullmann-2025-coverage-facial-expressions-its.md)

- **Faces with only half the face moving were rated less human and less attractive, but also less eerie.** Inconsistent vs consistent: eeriness t(79) = -3.93, p<.001; humanness t(79) = -2.67, p<.01; attractiveness t(79) = -4.56, p<.001.
  - Quote: "Notably, inconsistent animation levels were perceived as less eerie." (Results 4.3 and Discussion)

### Mitchell 2011: A mismatch in the human realism of face and voice produces an uncanny valley

[Paper page](../research/papers/mitchell-2011-mismatch-human-realism-face.md)

- **A human face with a synthetic voice was rated eeriest; matched face and voice were least eerie.** Eeriness (-3 to +3), mean (SE): human face + synthetic voice 0.19 (0.16); robot + human voice -0.10 (0.15); robot + synthetic voice -0.60 (0.13); human + human -1.10 (0.14); interaction F(1,47) = 36.51, p < 0.001.
  - Quote: "robot figure-synthetic voice [M = -0.60, SE = 0.13]" (results text)

### Piwek 2014: Empirical evaluation of the uncanny valley hypothesis fails to confirm the predicted effect of motion

[Paper page](../research/papers/piwek-2014-empirical-evaluation-uncanny-valley.md)

- **Better motion raised acceptability, and motion did not deepen the uncanny valley.** no numbers in the abstract. (Abstract only.)
  - Quote: "We found that improving the motion quality systematically improved the acceptability of the characters." (Abstract)

### Tinwell 2011: Facial expression of emotion and perception of the Uncanny Valley in virtual characters

[Paper page](../research/papers/tinwell-2011-facial-expression-emotion-perception.md)

- **Even the full motion character stayed far below the filmed human on human-likeness.** Human-likeness human vs full: anger 7.85 vs 4.62; fear 7.43 vs 4.51; happiness 7.70 vs 4.50; sadness 7.61 vs 5.17.
  - Quote: "Anger 6.92 1.90 4.36 1.94 4.18 1.84 7.85 1.48 4.62 2.01 4.31 1.88" (Table 3; Section 3.3)

### Tinwell 2015: The effect of onset asynchrony in audio-visual speech and the Uncanny Valley in virtual characters

[Paper page](../research/papers/tinwell-2015-effect-onset-asynchrony-audio.md)

- **Offsets of 200 ms in either direction lowered familiarity and human-likeness; sound ahead of the lips was worse than sound behind at 200 ms.** Virtual character familiarity at -400/-200/0/+200/+400 ms: 3.97/4.18/4.59/4.47/4.06; human-likeness 3.90/4.13/4.55/4.35/3.96 (negative = sound first).
  - Quote: "0 ms versus -200 ms, F(1, 224) = 26.827, p < .001" (Table 1 and Results)

### Treal 2021: Natural human postural oscillations enhance the empathic response to a facial pain expression in a virtual character

[Paper page](../research/papers/treal-2021-natural-human-postural-oscillations.md)

- **A pain face on a gently swaying body was rated more intense than on a frozen body.** two experiments, n = 32 and 34; no effect sizes in the abstract. (Abstract only.)
  - Quote: "The participants in Experiment 1 rated the facial pain expression of the virtual human as more intense" (Abstract)

### Trutoiu 2014: Spatial and temporal linearities in posed and spontaneous smiles

[Paper page](../research/papers/trutoiu-2014-spatial-temporal-linearities-posed.md)

- **Spontaneous smiles lasted longer and were judged far more genuine than posed ones.** Duration 4.9 s spontaneous vs 2.9 s posed; genuineness of source videos 70 vs 27 of 100.
  - Quote: "posed smiles (average rating =27) were rated as less genuine than spontaneous smiles (average rating =70)" (stimuli section)

### Wilczkowiak 2024: Ecological Validity and the Evaluation of Avatar Facial Animation Noise

[Paper page](../research/papers/wilczkowiak-2024-ecological-validity-evaluation-avatar.md)

- **15 frames per second was accepted by about nine in ten viewers.** 15 fps accepted by 87.5% isolated, 90% social.
  - Quote: "representing 87.5% of participants' responses in the isolation mode, and 90% in the social context experiment." (Results text; Table 3)
