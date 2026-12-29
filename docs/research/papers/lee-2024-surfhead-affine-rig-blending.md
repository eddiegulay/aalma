# SurFhead: Affine Rig Blending for Geometrically Accurate 2D Gaussian Surfel Head Avatars

Lee J, Kang T, Bühler MC, Kim MJ, Hwang S, Hyung J, Jang H, Choo J (2024). SurFhead: Affine Rig Blending for Geometrically Accurate 2D Gaussian Surfel Head Avatars. arXiv 2410.11682v2 (v2 April 2025).

- **Link:** https://arxiv.org/html/2410.11682v2
- **Licence:** ArXiv.org perpetual non-exclusive license. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Blobs that only turn and scale evenly deform wrongly in extreme poses; stretch and shear are added by splitting the local deformation into a turn part and a stretch part and blending each separately.** surface normal score 0.832 vs 0.716 (self reenactment). Who: head avatars, NeRSemble. How: not stated.

## Keep in mind

- 0.832 is SurFhead, 0.716 is GaussianAvatars; the block of columns is the second one of the table. Head avatars, not bodies.

## Used in Aalma for

- `body-spec: rig_faults.blobs_turn_wrongly`
