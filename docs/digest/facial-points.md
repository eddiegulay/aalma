# Facial points

Parts taken from each paper: the numbers, a short quote, and the value in `motion-spec.json` that uses them. The papers themselves are linked, not copied.

## Used in the motion spec

### Alexander 2009: Creating a Photoreal Digital Actor: The Digital Emily Project

[Paper page](../research/papers/alexander-2009-creating-photoreal-digital-actor.md)

- **Digital Emily ran on about 75 shapes on a 4,000 polygon mesh, with 30 moving detail maps. The pores came only from the resting scan.** 37 scans of 33 expressions; roughly 75 blendshapes; 4,000 polygons; 30 displacement maps; scans 0.1 mm.
  - Quote: "the highest frequency, pore-level detail displacement map came only from the neutral scan." (Sec. 3, 3.3, 4.1, 4.5, 7; Figure 8 caption)
  - Feeds: `points.other_systems`

### Apple Inc. 2026: ARFaceAnchor.BlendShapeLocation

[Paper page](../research/papers/appleinc-2026-arfaceanchor-blendshapelocation.md)

- **ARKit describes a face with 52 coefficients, each 0 to 1.** 52 (counted from the listed constants: 7 left eye, 7 right eye, 27 mouth and jaw, 10 brow, cheek and nose, 1 tongue).
  - Quote: "ranging from 0.0 (neutral) to 1.0 (maximum movement)" (Overview and Topics)
  - Feeds: `points.other_systems`

### Bickel 2007: Multi-Scale Capture of Facial Geometry and Motion

[Paper page](../research/papers/bickel-2007-multi-scale-capture-facial.md)

- **Plain smooth falloff (radial basis functions) is wrong across the mouth and eyelids, since the skin there must be able to split.** qualitative.
  - Quote: "discontinuous around the mouth and eyes, whereas an RBF would always yield a C2 continuous deformation" (Large-scale deformation section)
  - Feeds: `points.spread`

### Cong 2019: Local Geometric Indexing of High Resolution Data for Facial Reconstruction from Sparse Markers

[Paper page](../research/papers/cong-2019-local-geometric-indexing-high.md)

- **A film studio method measures point influence along the skin surface, not through the air.** qualitative.
  - Quote: "using the geodesic distances to the surface position of each bundle in the rest pose." (Section 5)
  - Feeds: `points.spread`

### Epic Games 2026: Platform Support and LOD Specifications for MetaHumans

[Paper page](../research/papers/epicgames-2026-platform-support-lod-specifications.md)

- **MetaHuman face at top detail uses 24,000 vertices, 713 joints and 669 blend shapes.** LOD0 24000 vertices, 713 joints, 669 blendshapes; LOD1 12000, 529 joints, none; LOD2 6000, 397 joints; LOD3 2500, 283 joints.
  - Quote: "Vertices / 24000 / 12000 / 6000 / 2500; Blendshapes / 669 / - / - / -; Joints / 713 / 529 / 397 / 283" (Head section of the LOD table)
  - Feeds: `points.other_systems`

### Google 2026: Face Landmarker

[Paper page](../research/papers/google-2026-face-landmarker.md)

- **MediaPipe tracks 478 face points and 52 blend shapes.** 478 points; 52 blendshape scores.
  - Quote: "The model outputs an estimate of 478 3-dimensional face landmarks." (Models and Configuration options)
  - Feeds: `points.other_systems`

### Le 2013: Marker Optimization for Facial Motion Acquisition and Deformation

[Paper page](../research/papers/le-2013-marker-optimization-facial-motion.md)

- **Placing markers by optimisation gave lower skin error than random or standard layouts at every count tested, and error fell as markers rose from 40 to 100.** 40, 60, 80, 100 markers; five face data sets; errors in mm only in figures.
  - Quote: "our approach can substantially outperform the baseline approaches for all the data sets, regardless the number of markers" (Section 6.3, Fig. 12)
  - Feeds: `points.marker_count_flattens`

### Lewis 2014: Practice and Theory of Blendshape Facial Models

[Paper page](../research/papers/lewis-2014-practice-theory-blendshape-facial.md)

- **A realistic blend shape face needs about 100 sculpted shapes, and film rigs have used several hundred, most of them combination shapes.** order of 100; Gollum 675 targets; combination shapes several hundred or more.
  - Quote: "Creating a realistic blendshape model may require sculpting on the order of 100 blendshape targets" (Sections 1, 3.3 and 4.2)
  - Feeds: `points.other_systems`

### Reverdy 2015: Optimal Marker Set for Motion Capture of Dynamical Facial Expressions

[Paper page](../research/papers/reverdy-2015-optimal-marker-set-motion.md)

- **For driving an expressive face from markers, error drops fast and flattens at about 30 to 40 well placed markers.** minimum at about 30 (clustered); no significant gain beyond 35 or 40 (hand placed sets 62, 46, 30, 15).
  - Quote: "We thus formed four marker sets of sizes 62, 46, 30 and 15; reaches a minimum at about 30 markers" (Sections 5.2 and 6.2)
  - Feeds: `points.marker_count_flattens`

### Sanyal 2019: Learning to Regress 3D Face Shape and Expression from an Image without 3D Supervision

[Paper page](../research/papers/sanyal-2019-learning-regress-3d-face.md)

- **The FLAME head mesh has 5,023 vertices, four joints and in this use 50 expression parameters.** N = 5023; K = 4; 50 expression parameters. (As cited by this paper.)
  - Quote: "FLAME returns N=5023 vertices." (FLAME model section)
  - Feeds: `points.other_systems`

### Tekalp 2000: Face and 2-D mesh animation in MPEG-4

[Paper page](../research/papers/tekalp-2000-face-2-d-mesh.md)

- **MPEG-4 defines 84 points, 68 motion parameters, 14 mouth shapes and 6 expressions.** 84; 68; 14; 6.
  - Quote: "MPEG-4 specifies 84 feature points on the neutral face (see Figure 2)." (FAP and feature point sections)
  - Feeds: `points.other_systems`

### Wood 2022: 3D Face Reconstruction with Dense Landmarks

[Paper page](../research/papers/wood-2022-3d-face-reconstruction-dense.md)

- **More tracked points lower 3D face error, but the gain is small: 68 to 703 points cuts median error by 0.15 mm.** median/mean/std mm: 68 = 1.10/1.38/1.16; 320 = 1.00/1.24/1.02; 703 = 0.95/1.17/0.97.
  - Quote: "703 / 0.95 / 1.17 / 0.97" (Figure 11 table (NoW validation set))
  - Feeds: `points.landmark_error`

## Background

### Bickel 2007: Multi-Scale Capture of Facial Geometry and Motion

[Paper page](../research/papers/bickel-2007-multi-scale-capture-facial.md)

- **80 to 90 markers with a stretch and bend resisting skin model carry the large motion; wrinkles need a separate layer.** 80 to 90 markers; 500k to 700k vertices; 50 fps motion, 12.5 fps wrinkles.
  - Quote: "produces a face mesh F with approximately 500k-700k vertices, depending on the face size." (Sections on capture and mesh)

### Cheng 2024: Application of Stereo Digital Image Correlation on Facial Expressions Sensing

[Paper page](../research/papers/cheng-2024-application-stereo-digital-image.md)

- **In one person skin strain in expressions ran from about -10 to +18 percent, and a surprise face spread and settled between 0.3 and 0.5 s.** -0.1 to 0.18; 0.3 s to 0.5 s.
  - Quote: "the strain values of expressions range from -0.1 to 0.18" (Section 4.4 and 4.3.6)

### Hsu 2014: Quantified Facial Soft-tissue Strain in Animation Measured by Real-time Dynamic 3-Dimensional Imaging

[Paper page](../research/papers/hsu-2014-quantified-facial-soft-tissue.md)

- **Skin around the mouth stretches by a third or more when lips purse, most in the mid and lower face.** perioral stretch 58.4 percent over 40 y, 33.8 percent under 40 y, P = 0.015; nasolabial 61.6 against 32.9 percent, P = 0.007.
  - Quote: "(58.4% vs 33.8%, P = 0.015)" (Results)

### Kartynnik 2019: Real-time Facial Surface Geometry from Monocular Video on Mobile GPUs

[Paper page](../research/papers/kartynnik-2019-real-time-facial-surface.md)

- **The 468 point mesh puts more points where viewers look and where the face varies.** 468 vertices; model error 3.96 percent of eye distance against 2.56 percent between human annotators.
  - Quote: "Full (256×256) 3.96% 2.5 7.4" (Table 1; Section 6)

### Le 2013: Marker Optimization for Facial Motion Acquisition and Deformation

[Paper page](../research/papers/le-2013-marker-optimization-facial-motion.md)

- **Marker layouts in use range from about 50 to 176 points.** about 50 (Avatar); 68 (MPEG-4 layout); 88; 176.
  - Quote: "about 50 markers were used for facial capture in the Avatar movie" (Text; Fig. 1 caption)

### Lewis 2014: Practice and Theory of Blendshape Facial Models

[Paper page](../research/papers/lewis-2014-practice-theory-blendshape-facial.md)

- **Shapes do not simply add; pros add extra fix up shapes for combinations, and these make up most of a large rig.** majority of targets.
  - Quote: "The majority of the blendshape targets in modern professional models with hundreds of targets are these combination shapes." (Section 3.3)

### Li 2020: Dynamic Facial Asset and Rig Generation from a Single Scan

[Paper page](../research/papers/li-2020-dynamic-facial-asset-rig.md)

- **Shapes fitted to the person beat a generic set of 55.** testing error 1.638 generic, 1.372 personalised (unit not stated).
  - Quote: "Template blendshapes 1.661 1.638; Ours 1.341 1.372" (Table 2)
