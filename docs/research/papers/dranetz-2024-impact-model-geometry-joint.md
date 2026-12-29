# Impact of model geometry and joint center locations on inverse kinematic/dynamic predictions: A comparative study of sexually dimorphic models

Joseph Dranetz, Shuo Chen, Hwan Choi (2024). Impact of model geometry and joint center locations on inverse kinematic/dynamic predictions: A comparative study of sexually dimorphic models. Journal of Biomechanics 169, 112147.

- **Link:** https://par.nsf.gov/servlets/purl/10519008
- **DOI:** https://doi.org/10.1016/j.jbiomech.2024.112147
- **Licence:** Publisher copyright (Elsevier, all rights reserved). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Head and torso, arm, forearm and hand masses of the women's model (Dumas scaling).** women: head+torso 36.82%, arm 2.18%, forearm 1.29%, hand 0.50% of mass; men 39.65, 2.38, 1.69, 0.59%. Who: 4 adults (2 women, 2 men). How: Dumas scaling applied to participants, model values.
- **Centre of mass from the proximal joint (Dumas scaling).** down the segment, women: arm 10.4, forearm 10.2, hand 5.5 cm; men 11.8, 11.8, 6.8 cm; head+torso above lumbar joint women 29.84, men 33.34 cm. Who: 4 adults (2 women, 2 men). How: Dumas scaling applied to participants, model values.
- **Moments of inertia of arm, forearm and hand (Dumas scaling).** kg m2 Ixx/Iyy/Izz women: arm 0.0090/0.0024/0.0090, forearm 0.0034/0.0010/0.0032, hand 0.0006/0.0003/0.0005, head+torso 0.6768/0.2759/0.6796; men: arm 0.0136/0.0028/0.0145, forearm 0.0086/0.0013/0.0080, hand 0.0012/0.0004/0.0010, head+torso 0.9854/0.4013/1.0231. Who: 4 adults (2 women, 2 men). How: Dumas scaling applied to participants, model values.
- **Shoulder, elbow and wrist joint centres relative to the segment above (Dumas scaling).** women: shoulder 1.3 cm forward, 35.4 up, 18.1 sideways from the lumbar joint; elbow 22.95 cm below shoulder; wrist 24.7 below elbow. men: 2.1, 40.5, 20.9; 26.1; 28.4 cm. Who: 4 adults (2 women, 2 men). How: Dumas scaling applied to participants, model values.

## Keep in mind

- Column order is Rajagopal, Dumas female, Dumas male; percent mass values. Model values from regression, not measured here. Model totals 64.39 kg female, 81.21 kg male.
- Limb values are negative in the table (below the proximal joint).

## Used in Aalma for

- `body-spec: arm.mass_share`
- `body-spec: arm.centre_of_mass`
- `body-spec: arm.inertia`
- `body-spec: proportions.upper_arm`
