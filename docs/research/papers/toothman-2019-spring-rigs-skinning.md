# Spring Rigs for Skinning

Toothman N, Neff M (2019). Spring Rigs for Skinning. Motion, Interaction and Games (MIG '19), 10 pages.

- **Link:** https://www.cs.ucdavis.edu/~neff/papers/mig19-springs.pdf
- **DOI:** https://doi.org/10.1145/3359566.3360074
- **Licence:** Publisher copyright (2019 ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Linear blending narrows a bent joint (macaroni elbow) while dual quaternions swell it.** no number. Who: not stated. How: not stated.
- **Candy wrapper collapse is worst at a 180 degree twist, where a point lands on the opposite side of the bone.** 180 degrees. Who: not stated. How: not stated.
- **A spring correction pass on an 85 bone, 10,774 point person cost 0.42 ms at 25 rounds and 0.84 ms at 50; plain linear blending under 0.01 ms.** I=25: 0.42 ms; I=50: 0.84 ms; I=100: 1.50 ms; LBS < 0.01 ms. Who: one human mesh. How: GPU compute; columns Mesh, Bones, Vertices, Tris, I=25, I=50, I=100.
- **Settings printed for the spring correction: fixed time step 1/30 s, at most 50 rounds, 6 rounds of projection and smoothing, spring constant 1.** dt 1/30 s; max 50 iterations; 6 iterations; k = 1. Who: not stated. How: not stated.

## Keep in mind

- Paper says opposite side of the joint, not of the bone.
- Columns bones, vertices, tris, I=25, I=50, I=100 (ms); LBS < 0.01 ms.
- k = 1 is printed for the linear force F_l only, not for every spring force.

## Used in Aalma for

- `body-spec: rig_faults.bend`
- `body-spec: rig_faults.twist`
- `body-spec: rig_faults.live_correction`
