# TaoAvatar: Real-Time Lifelike Full-Body Talking Avatars for Augmented Reality via 3D Gaussian Splatting

Jianchuan Chen, Jingchuan Hu, Gaige Wang, Zhonghua Jiang, Tiansong Zhou, Zhiwen Chen, Chengfei Lv (2025). TaoAvatar: Real-Time Lifelike Full-Body Talking Avatars for Augmented Reality via 3D Gaussian Splatting. arXiv:2503.17032v2.

- **Link:** https://arxiv.org/html/2503.17032v2
- **Licence:** CC BY 4.0. It allows copying with credit. The paper is not saved here, because this machine could not download it.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A full body talking avatar used about 220,000 blobs stuck to mesh triangles and ran at 90 frames a second on a headset.** ~220k Gaussians; 90 FPS Vision Pro at 2K; 150+ FPS RTX4090. Who: multi view captured people. How: not stated.
- **Cloth folds and hair were corrected with 28 small learned shapes, 8 for the head and 20 for the body.** n = 28; n_h = 8, n_b = 20. Who: not stated. How: not stated.
- **The authors state that plain bone blending cannot make clothing folds.** no number. Who: not stated. How: not stated.

## Keep in mind

- 28 for position and 28 for colour.
- The word is insufficient, not cannot.

## Used in Aalma for

- `body-spec: rig_faults.blob_count`
- `body-spec: clothes.folds_need_more_than_joints`
