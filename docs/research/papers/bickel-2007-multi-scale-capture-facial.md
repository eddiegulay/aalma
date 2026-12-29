# Multi-Scale Capture of Facial Geometry and Motion

Bickel B, Botsch M, Angst R, Matusik W, Otaduy M, Pfister H, Gross M (2007). Multi-Scale Capture of Facial Geometry and Motion. ACM Transactions on Graphics 26(3), Article 33, 10 pages.

- **Link:** https://cdfg.mit.edu/pdf/journal/2007-bickel-multi-scale-capture-of-facial-geometry-and-motion.pdf
- **DOI:** https://doi.org/10.1145/1239451.1239484
- **Licence:** Publisher copyright (ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **80 to 90 markers with a stretch and bend resisting skin model carry the large motion; wrinkles need a separate layer.** 80 to 90 markers; 500k to 700k vertices; 50 fps motion, 12.5 fps wrinkles. Who: actors. How: marker plus wrinkle video capture.
- **Plain smooth falloff (radial basis functions) is wrong across the mouth and eyelids, since the skin there must be able to split.** qualitative. Who: not stated. How: not stated.

## Keep in mind

- Paper says "eyes", not eyelids, and "discontinuous", not split. It still uses radial basis functions elsewhere, for matching the mesh.

## Used in Aalma for

- `points.spread`
