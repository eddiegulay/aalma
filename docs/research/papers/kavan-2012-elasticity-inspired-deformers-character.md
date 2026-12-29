# Elasticity-Inspired Deformers for Character Articulation

Kavan L, Sorkine O (2012). Elasticity-Inspired Deformers for Character Articulation. ACM Transactions on Graphics 31(6).

- **Link:** https://www-old.cs.utah.edu/~ladislav/kavan12elasticity/kavan12elasticity.pdf
- **Licence:** Publisher copyright (ACM, author's version, not for redistribution). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Dual quaternions fix the twist but make a bent joint swell; splitting the turn into swing and twist removes both faults.** twist: 2 samples at +/-90 degrees; 90 degree bend and 90 degree twist shown. Who: 4 character meshes, 16,093 to 45,659 vertices. How: spherical blend for twist, linear blend for swing.
- **The swing and twist method turns the twist part along a sphere first, then blends the bend linearly.** no number. Who: not stated. How: not stated.
- **Preparing the elasticity inspired weights for a 45,659 point female took 6 minutes, once.** Female 45,659 verts: total 6 min; Male 16,093: 20 min. Who: 4 meshes. How: columns: Verts, Tris, n, d, (s,t), Total.

## Keep in mind

- Also: we use only 2 rotation samples representing ±90 degrees rotation about the z-axis.
- Male 16,093 32,182 44,820 37s 24s 20min. Per joint and per sample times are the 11 s and 12 s columns.

## Used in Aalma for

- `body-spec: rig_faults.bend`
