# Animatable Gaussians: Learning Pose-dependent Gaussian Maps for High-fidelity Human Avatar Modeling

Li Z, Zheng Z, Wang L, Liu Y (2024). Animatable Gaussians: Learning Pose-dependent Gaussian Maps for High-fidelity Human Avatar Modeling. arXiv 2311.16096v2, 15 Mar 2024.

- **Link:** https://arxiv.org/html/2311.16096v2
- **Licence:** ArXiv.org perpetual non-exclusive license. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **For loose garments the bone weights are spread from the body surface outward through the whole volume, then read at the garment surface.** no number. Who: not stated. How: not stated.
- **Pose dependent corrections were stored as front and back pictures of blobs, 1024 by 1024, one blob per pixel.** position map 512x512; Gaussian maps 1024x1024; 10 FPS on RTX 3090. Who: not stated. How: RTX 3090 for speed.
- **Anything not driven by a joint, such as hair, is not moved by this kind of rig.** no number. Who: not stated. How: not stated.

## Keep in mind

- used for the learned template in general; the paper does not limit this step to loose garments.
- said of this method, not of every rig of its kind.

## Used in Aalma for

- `body-spec: rig_faults.weights_for_blobs`
