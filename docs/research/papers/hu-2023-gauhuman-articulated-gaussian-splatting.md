# GauHuman: Articulated Gaussian Splatting from Monocular Human Videos

Shoukang Hu, Ziwei Liu (2023). GauHuman: Articulated Gaussian Splatting from Monocular Human Videos. arXiv:2312.02973.

- **Link:** https://arxiv.org/html/2312.02973v1
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A whole clothed person was held in about 13,000 blobs, drawn at up to 189 frames a second.** ~13k Gaussians, 3.5 MB; up to 189 FPS. Who: ZJU-MoCap and MonoCap subjects. How: monocular video.
- **Each blob takes the bone weights of the nearest body mesh point plus a small learned offset.** no number. Who: not stated. How: not stated.
- **Without pose correction and weight correction the errors show first in the hands and in lost cloth wrinkles.** no number. Who: not stated. How: not stated.

## Keep in mind

- 189 FPS is in the abstract and Table 1; the conclusion says 166 FPS.

## Used in Aalma for

- `body-spec: rig_faults.blob_count`
- `body-spec: rig_faults.weights_for_blobs`
- `body-spec: clothes.folds_need_more_than_joints`
