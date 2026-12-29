# NIMBLE: A Non-rigid Hand Model with Bones and Muscles

Yuwei Li, Longwen Zhang, Zesong Qiu, Yingwenqi Jiang, Nianyi Li, Yuexin Ma, Yuyao Zhang, Lan Xu, Jingyi Yu (2022). NIMBLE: A Non-rigid Hand Model with Bones and Muscles. ACM Trans. Graph. 41(4), Article 120.

- **Link:** https://arxiv.org/pdf/2202.04533
- **DOI:** https://doi.org/10.1145/3528223.3530079
- **Licence:** Publisher copyright. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **NIMBLE builds the hand from 20 bones, 7 muscle groups and 19 rotating joints.** 20 bones; 7 muscle groups; 19 joints; 14,970 vertices; 27,106 faces. Who: not applicable (specification or model). How: not stated.
- **The hand is usually counted as having 27 degrees of freedom.** 27 DoF. Who: not applicable (specification or model). How: not stated.
- **In MRI of hand postures, 15, 25 and 30 combined movements cover 83, 92 and 95 percent of the poses.** 15: 83%; 25: 92%; 30: 95%. Who: 35 living subjects (19 male, 16 female); country not in the text read. How: MRI, 50 postures; principal component analysis.

## Keep in mind

- The points cover bone, muscle and skin; the skin alone is 5990. The paper also counts 25 anatomical joints.
- Cited from another paper.
- Variance in training data, which the paper builds from MRI and MANO data together, not MRI alone.

## Used in Aalma for

- `body-spec: rigs.models`
- `body-spec: rigs.few_hand_controls`
