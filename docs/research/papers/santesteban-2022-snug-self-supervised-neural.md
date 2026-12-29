# SNUG: Self-Supervised Neural Dynamic Garments

Igor Santesteban, Miguel A. Otaduy, Dan Casas (2022). SNUG: Self-Supervised Neural Dynamic Garments. arXiv:2204.02219.

- **Link:** https://arxiv.org/pdf/2204.02219v1.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A learned shirt used cotton values: 0.47 mm thick, 426 kg/m3, bending 3.96e-5, and a 2 mm collision gap, at 2.2 ms a frame.** thickness 0.47 mm; density 426 kg/m3; Lame 20.9 and 11.1; k_bending 3.96e-5; k_collision 250; margin 2 mm; 2.2 ms. Who: simulated cotton garment. How: not stated.
- **On the same test SNUG took 2.2 ms a frame and TailorNet 10.1 ms.** 2.2 ms, 19 MB; TailorNet 10.1 ms, 2114 MB; Santesteban 2.5 ms, 109 MB. Who: not stated. How: not stated.

## Keep in mind

- The table says Runtime, not per frame in words.

## Used in Aalma for

- `body-spec: clothes.cotton_shirt_settings`
- `body-spec: clothes.learned_cloth`
