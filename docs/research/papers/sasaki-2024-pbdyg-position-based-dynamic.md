# PBDyG: Position Based Dynamic Gaussians for Motion-Aware Clothed Human Avatars

Shota Sasaki, Jane Wu, Ko Nishino (2024). PBDyG: Position Based Dynamic Gaussians for Motion-Aware Clothed Human Avatars. arXiv:2412.04433v2.

- **Link:** https://arxiv.org/html/2412.04433v2
- **Licence:** ArXiv.org perpetual non-exclusive license. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A 3D Gaussian avatar with position based dynamics splits every frame into 10 small steps, so clothes do not sag.** 10 substeps per frame. Who: 3 subjects (clothing). How: DNA-Rendering dataset.
- **Moving clothing blobs by position based physics used 10 small steps per video frame.** 10 substeps per frame. Who: not stated. How: not stated.

## Used in Aalma for

- `physics-spec: methods.small_steps`
- `body-spec: clothes.solver_steps`
