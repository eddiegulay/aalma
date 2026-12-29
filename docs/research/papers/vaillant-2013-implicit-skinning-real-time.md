# Implicit Skinning: Real-Time Skin Deformation with Contact Modeling

Vaillant R, Barthe L, Guennebaud G, Cani MP, Rohmer D, Wyvill B, Gourmel O, Paulin M (from the first reading) (2013). Implicit Skinning: Real-Time Skin Deformation with Contact Modeling. SIGGRAPH 2013 (from the file name; no citation line found).

- **Link:** https://imagine.inrialpes.fr/people/Damien.Rohmer/documents/publications/13_siggraph_implicit_skinning/pdf/VBGCRWGP_SIGGRAPH_2013.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Implicit skinning (volume kept, skin contact in the fold) ran at 37 frames a second on a 31,750 point hand where linear blending ran at 95.** 95 fps LBS; 37 fps contact; 35 fps contact plus bulge. Who: one hand mesh, 31,750 vertices, 21 bones. How: index finger animated, deformation time.
- **Implicit skinning can flicker over time in folds.** no number. Who: not stated. How: not stated.

## Keep in mind

- Frame rates are in the Figure 1 caption, the 31,750 vertex count in Table 1 (Hand row).

## Used in Aalma for

- `body-spec: rig_faults.live_correction`
