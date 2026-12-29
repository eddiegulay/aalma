# Embodied Hands: Modeling and Capturing Hands and Bodies Together

Javier Romero, Dimitrios Tzionas, Michael J. Black (2017). Embodied Hands: Modeling and Capturing Hands and Bodies Together. ACM Trans. Graph. 36(6), Article 245.

- **Link:** https://al.is.mpg.de/uploads_file/attachment/attachment/392/Embodied_Hands_SiggraphAsia2017.pdf
- **DOI:** https://doi.org/10.1145/3130800.3130883
- **Licence:** Publisher copyright. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **MANO moves a hand with 15 joints plus the wrist rotation.** 15 joints + global orientation per hand. Who: not applicable (specification or model). How: not stated.
- **A few combined movements cover most hand shapes: 6 cover about 81 percent, 10 cover 90 and 15 cover 95.** 6: ~81%; 10: 90%; 15: 95% of variance. Who: 31 subjects, about 1000 to 2018 hand scans, 1554 good registrations; sex and country not given in the text read. How: 3D hand scanner; principal component analysis of joint rotations.
- **MANO trained one right-hand model and mirrored it to get the left hand.** 1 model, mirrored. Who: 31 subjects. How: not stated.
- **SMPL without hands has 66 movement numbers and SMPL+H has 78, because each hand uses 6.** 66 and 78 DoF; 6 per hand. Who: not applicable (specification or model). How: not stated.

## Keep in mind

- Variance in the training poses.
- Left hand scans were mirrored in for training too.

## Used in Aalma for

- `body-spec: rigs.models`
- `body-spec: rigs.hand_joints`
- `body-spec: rigs.few_hand_controls`
