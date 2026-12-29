# Fast Simulation of Inextensible Hair and Fur

Matthias Mueller, Tae-Yong Kim, Nuttapong Chentanez (2012). Fast Simulation of Inextensible Hair and Fur. Workshop on Virtual Reality Interaction and Physical Simulation (VRIPHYS 2012), pages 39-44.

- **Link:** https://matthias-research.github.io/pages/publications/FTLHairFur.pdf
- **DOI:** https://doi.org/10.2312/PE/vriphys/vriphys12/039-044
- **Licence:** Publisher copyright (The Eurographics Association 2012). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Follow the leader solves an unstretchable strand in one pass; a velocity correction with a scale just below 1 is shown.** s_damping in [0,1], examples 1 and 0.9; time step 0.01 s; particle mass 0.01 kg; segment 0.02 m; gravity 10 m/s2; 30 particle rope. Who: none. How: Rope and hair demos, GTX 480 GPU.
- **Same method against position based dynamics and springs for an unstretchable rope.** 25 PBD iterations needed; explicit springs stable only to k = 100 N/m, or 3000 N/m with 20 substeps; 47k hairs, 776k particles at 25 fps. Who: none. How: as above.

## Keep in mind

- Test of a 30 particle rope at 0.01 s steps. Springs used symplectic Euler. 25 PBD iterations were what it took to match the FTL rope, not a general rule.

## Used in Aalma for

- `physics-spec: methods.hair_live`
