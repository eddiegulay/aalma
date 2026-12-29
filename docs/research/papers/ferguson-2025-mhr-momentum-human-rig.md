# MHR: Momentum Human Rig

Aaron Ferguson, Ahmed A. A. Osman, et al. (Meta) (2025). MHR: Momentum Human Rig. arXiv:2511.15586v3.

- **Link:** https://arxiv.org/pdf/2511.15586v3
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Meta's MHR body has 127 joints driven by 204 numbers.** 127 joints; 204 parameters. Who: not applicable (specification or model). How: not stated.
- **Of the MHR controls, 136 move the body and 68 set bone lengths and the skeleton.** 136 pose + 68 skeleton. Who: not applicable (specification or model). How: not stated.
- **MHR comes in several point densities; 18,439 is the one nearest to 20,000 points.** 73639, 18439, 10661, 4899, 2461, 971, 595 vertices. Who: not applicable (specification or model). How: not stated.
- **MHR shape is split by body part, with few numbers for the hands.** 20 body, 20 head, 5 hand components. Who: not applicable (specification or model). How: not stated.
- **MHR has 72 face shapes made by an artist.** 72 expressions. Who: not applicable (specification or model). How: not stated.
- **MHR adds extra twist joints along the limbs, each taking a fraction of the main joint turn, to stop the arm pinching like a sweet wrapper.** no fraction given. Who: not applicable (specification or model). How: not stated.
- **MHR bends the spine with two overlapping controls, one lower and one upper.** 2 overlapping parameters. Who: not applicable (specification or model). How: not stated.
- **In MHR the elbow turns about one axis only.** 1 axis. Who: not applicable (specification or model). How: not stated.
- **Each MHR point follows 4 joints, or 8 at the densest level.** 4 influences (LOD 1 to 4), 8 (LOD 0). Who: not applicable (specification or model). How: not stated.
- **MHR learned its shape fixes for bent joints from 26,000 scans, half of them hands.** 13000 full body + 13000 hand scans. Who: not applicable (specification or model). How: not stated.

## Keep in mind

- The paper says six resolutions in the same sentence but lists seven.
- No fraction is given in the paper.
- Stated as a design rule for some joints, with the elbow as the example.

## Used in Aalma for

- `body-spec: rigs.models`
- `body-spec: rig_faults.twist`
- `body-spec: how_parts_share.roll_starts_at_the_elbow`
- `body-spec: rigs.spine_and_shoulder`
- `body-spec: rigs.elbow_and_forearm`
- `body-spec: rig_faults.joints_per_point`
- `body-spec: rig_faults.shoulder`
