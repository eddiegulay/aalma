# HUGS: Human Gaussian Splats

Kocabas M, Chang JHR, Gabriel J, Tuzel O, Ranjan A (2023). HUGS: Human Gaussian Splats. arXiv 2311.17910.

- **Link:** https://arxiv.org/pdf/2311.17910
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **HUGS used about 200,000 blobs for one person at 60 frames a second in HD.** 200K Gaussians average; 60 FPS; init 110,210. Who: NeuMan and ZJU subjects. How: GeForce 3090Ti.
- **Learned bone weights must be held near the body model or unseen poses break.** softmax temperature T=0.1. Who: not stated. How: not stated.
- **Body model weights do not describe loose clothes such as dresses.** no number. Who: not stated. How: not stated.

## Keep in mind

- 200K is the human alone, not the scene.
- T=0.1 belongs to a separate softmax step, not to the regularisation; that uses an L2 loss to SMPL weights.

## Used in Aalma for

- `body-spec: rig_faults.blob_count`
- `body-spec: rig_faults.weights_for_blobs`
