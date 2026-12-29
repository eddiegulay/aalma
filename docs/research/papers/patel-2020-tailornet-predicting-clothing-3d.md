# TailorNet: Predicting Clothing in 3D as a Function of Human Pose, Shape and Garment Style

Chaitanya Patel, Zhouyingcheng Liao, Gerard Pons-Moll (2020). TailorNet: Predicting Clothing in 3D as a Function of Human Pose, Shape and Garment Style. arXiv:2003.04583.

- **Link:** https://arxiv.org/pdf/2003.04583.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A learned shirt model was off by 10.2 to 11.4 mm per point on poses it had not seen, at 1 to 2 ms a frame.** 10.2 mm (new pose), 11.4 mm (new pose and shape); 1 to 2 ms per frame. Who: simulated garments, 55,800 frames. How: columns: split, style-shape, pose, single model, mixture.
- **Averaging many examples irons out the fine wrinkles.** no number. Who: not stated. How: not stated.

## Keep in mind

- Mean per vertex error in mm on a T-shirt, against simulated cloth, not real cloth. Speed on a GTX 1060 laptop.
- Stated by the authors as a hypothesis, not a measured result.

## Used in Aalma for

- `body-spec: clothes.learned_cloth`
- `body-spec: clothes.folds_need_more_than_joints`
