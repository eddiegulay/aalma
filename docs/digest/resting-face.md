# Resting face

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Adams 2016: What Facial Appearance Reveals Over Time: When Perceived Expressions in Neutral Faces Reveal Stable Emotion Dispositions

[Paper page](../research/papers/adams-2016-what-facial-appearance-reveals.md)

- **When people had to name an emotion in older adults' neutral faces, most names were negative.** over 60% negative: 15% sadness, 14% contempt, 11% anger, 8% fear, 7% disgust, 5% guilt, 4% shame/shyness. (As cited by this paper.)
  - Quote: "15% sadness, 14% contempt, 11% anger 8% fear, 7% disgust, 5% guilt, 4% shame/shyness." (Results, citing Malatesta, Fiore and Messina 1987a)
  - Feeds: `rest.neutral_reads_negative`

### Bhandari 2025: A Comparative Study of Freeway Space Measured in Dentulous Patient With and Without Head Stabilizing Device

[Paper page](../research/papers/bhandari-2025-comparative-study-freeway-space.md)

- **A second sample gives a slightly larger rest gap.** 2.52 ± 1.32 mm; 2.7 ± 1.25 mm with head held. (Abstract only.)
  - Quote: "The mean freeway space with head stabilization and without head stabilization was 2.7 + 1.25 mm" (Abstract, Results)
  - Feeds: `rest.teeth_gap`

### Choi 2016: The influence of age on lip-line cant in adults: a cross-sectional study

[Paper page](../research/papers/choi-2016-influence-age-lip-line.md)

- **The resting mouth line tilts about 1 to 2 degrees relative to the eyes.** 1.6 deg (SD 1.0); 18 to 19 y 2.1, 40 to 49 y 1.4.
  - Quote: "Our patients had an average of 1.6 deg of lip-line cant (SD, 1.0 deg) before orthodontic treatment." (Results text)
  - Feeds: `rest.mouth_line_tilt`

### Collewijn 2008: The significance of microsaccades for vision and oculomotor control

[Paper page](../research/papers/collewijn-2008-significance-microsaccades-vision-oculomotor.md)

- **A person trying to hold still still turns the head by a fraction of a degree.** SD of head angle on one axis: 11 arcmin sitting, 22 arcmin standing; eye position SD about 4 arcmin with the head held. (As cited by this paper.)
  - Quote: "head orientation had a standard deviation on a single meridian of about 11 min arc when sitting and about 22 min arc when standing" (section on free-head studies (Skavenski et al. 1979))
  - Feeds: `eyes.tiny_jitter`, `rest.head_wobble`

### Darby 2015: The effect of smiling on facial asymmetry in adults: a 3D evaluation

[Paper page](../research/papers/darby-2015-effect-smiling-facial-asymmetry.md)

- **Normal resting faces are slightly uneven, and more so when smiling.** rest 0.80 ± 0.17 mm; natural smile 0.88 ± 0.18; full smile 0.91 ± 0.16.
  - Quote: "Overall facial asymmetry was greater for maximal (0.91 ± 0.16mm) than for natural smile (0.88 ± 0.18mm)" (Results and Table III (N = 80))
  - Feeds: `rest.size_uneven`

### Gonzalez-Sanchez 2018: Correspondences Between Music and Involuntary Human Micromotion During Standstill

[Paper page](../research/papers/gonzalezsanchez-2018-correspondences-between-music-involuntary.md)

- **A person trying to stand still still moves the head all the time.** 8.57 mm/s in silence (SD 1.66); overall 8.76 (SD 2.20), 5.98 to 13.96.
  - Quote: "the average for the silent condition was QoMmean = 8.57 mm/s (QoMSD = 1.66 mm/s)" (sections 3.1 and 3.2)
  - Feeds: `rest.head_drift_speed`

### Jensenius 2014: How still is still? Exploring human standstill for artistic applications

[Paper page](../research/papers/jensenius-2014-how-still-still-exploring.md)

- **Same finding in a longer small study.** 4 to 9 mm/s; session means 5.2, 7.3, 6.4.
  - Quote: "Mean 5.2 7.3 6.4; our heads were moving at approximately 4-9 mm/s on average" (Table 1 and section 4.1)
  - Feeds: `rest.head_drift_speed`
- **Slow repeats in head position were many seconds long.** median period 8 s, 21 s, 22 s.
  - Quote: "to be ARJ = 8 s, KAVB = 21 s, and VJ = 22 s" (text on periodicity)
  - Feeds: `rest.drift_period`

### Mathis 2018: Upper Lip Asymmetry During Smiling: An Analysis Using Three-Dimensional Images

[Paper page](../research/papers/mathis-2018-upper-lip-asymmetry-during.md)

- **Left and right mouth corners sit about 1 mm differently at rest.** from chin 1.02 mm (0.03 to 4.11); from nasion 0.98 (0.05 to 2.67); from nose base 1.30 (0.04 to 6.21).
  - Quote: "Subnasale / 1.30 / 0.04 / 6.21" (Table 3)
  - Feeds: `rest.size_uneven`

### Schutte 2024: The Ability to Sustain Facial Expressions

[Paper page](../research/papers/schutte-2024-ability-sustain-facial-expressions.md)

- **A held smile is never frozen: the mouth area keeps shifting, most in the first minute.** smile 0.36 ± 0.24 mm between minute photos; 0.76 ± 0.39 mm from start; pout 0.26 ± 0.14 mm.
  - Quote: "The results showed that most movements occurred in the first minute, with a decrease of the intensity of the expression." (Results, Analysis 1 (against t=0) and Analysis 2 (against previous image))
  - Feeds: `rest.held_smile_drift`

### Vinnakota 2016: Freeway space determination using lateral profile photographs: A pilot study

[Paper page](../research/papers/vinnakota-2016-freeway-space-determination-using.md)

- **At rest the teeth are about 2 mm apart.** 2.09 ± 0.64 mm; 1.24 to 3.67.
  - Quote: "(mean ± SD: 2.09 ± 0.64)" (Results)
  - Feeds: `rest.teeth_gap`

## Background

### Jensenius 2014: How still is still? Exploring human standstill for artistic applications

[Paper page](../research/papers/jensenius-2014-how-still-still-exploring.md)

- **Front to back sway is larger than side to side. Height hardly changes.** SD (mm) X/Y/Z: 6.0/11.4/1.4, 6.4/13.6/1.4, 7.6/10.8/2.0.
  - Quote: "Std.dev. 6.0 11.4 1.4 6.4 13.6 1.4 7.6 10.8 2.0" (Table 2)

### Seo 2021: Interlabial gap and freeway space at rest position: a cephalometric study

[Paper page](../research/papers/seo-2021-interlabial-gap-freeway-space.md)

- **Lip gap at rest is larger in teenagers than adults; no difference by sex.** direction and P only, no mm in open text. (Abstract only.)
  - Quote: "ILG (P < 0.05) and FWS (P > 0.05) were greater in adolescents than in adults." (Abstract, Results)

### Sinnott 2023: Natural statistics of human head orientation constrain models of vestibular processing

[Paper page](../research/papers/sinnott-2023-natural-statistics-human-head.md)

- **Over daily life heads hold roll close to upright and vary far more in pitch, slightly down.** roll 0.58 deg (SD 6.21); pitch -1.77 deg (SD 16.82).
  - Quote: "(M = -1.7701 deg, SD = 16.8167 deg)" (Results)

### White 2020: Sources of variation in the 3dMDface and Vectra H1 3D facial imaging systems

[Paper page](../research/papers/white-2020-sources-variation-3dmdface-vectra.md)

- **Two captures of the same person's neutral face differ very little, most at the eyes and mouth.** 0.44 mm (3dMD), 0.40 mm (Vectra); max 0.82 and 0.92 mm around the eyes; after removing device error about 0.09 and 0.06 mm.
  - Quote: "The participant error, averaged across all landmarks and individuals was 0.44 mm" (Results and Discussion)
