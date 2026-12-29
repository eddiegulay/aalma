# On the Skinning of Gaussian Avatars

Nikolaos Zioulis, Nikolaos Kotarelas, Georgios Albanis, Spyridon Thermos, Anargyros Chatzitofis (2025). On the Skinning of Gaussian Avatars. arXiv:2509.11411.

- **Link:** https://arxiv.org/html/2509.11411v1
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Blending bone matrices linearly gives blobs turns that are not true rotations; the fault is worse for blob direction than for blob position.** no number. Who: not stated. How: fix: weighted quaternion averaging, then turn the colour harmonics too.
- **Replacing the blended matrix with a weighted quaternion average raised PSNR slightly and needed fewer blobs.** male-4: 77,504 to 63,057 splats, PSNR 28.26 to 28.36; female-4: 57,092 to 45,704, 29.26 to 29.46. Who: PeopleSnapshot casual subset, 4 people. How: SplattingAvatar base.
- **Six skinned blob avatars at once ran above 200 frames a second on a laptop graphics card.** over 200 FPS, 6 avatars, 3080 Ti mobile. Who: not stated. How: not stated.

## Keep in mind

- female-4: 29.26 and 57092 to 29.46 and 45704. The baseline is SplattingAvatar, which takes blob turns from mesh faces, not a plain blended bone matrix.

## Used in Aalma for

- `body-spec: rig_faults.blobs_turn_wrongly`
