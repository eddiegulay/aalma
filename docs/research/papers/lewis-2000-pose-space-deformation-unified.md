# Pose Space Deformation: A Unified Approach to Shape Interpolation and Skeleton-Driven Deformation

Lewis JP, Cordner M, Fong N (2000). Pose Space Deformation: A Unified Approach to Shape Interpolation and Skeleton-Driven Deformation. SIGGRAPH 2000 (venue and year not printed in the text read).

- **Link:** https://www.scribblethink.org/Work/PSD/PSD.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Plain linear blending shrinks a twisted forearm and the arm closes to nothing as twist nears 180 degrees.** 180 degrees. Who: none (geometry). How: Figure 3, forearm in door handle pose.
- **Plain linear blending is especially troublesome at the shoulder, because of how far it turns.** no number. Who: none. How: not stated.
- **Pose space deformation needs only a few sculpted shapes per surface point, blended by a Gaussian falloff the artist sets.** n between 1 and 10 poses. Who: none. How: radial basis functions phi(x)=exp(-x^2/(2 sigma^2)); the shoulder figure uses only two sculpted poses.

## Keep in mind

- Says especially problematic, not hardest; two or more degrees of freedom is a separate sentence.
- n is number of poses.

## Used in Aalma for

- `body-spec: rig_faults.twist`
- `body-spec: how_parts_share.roll_starts_at_the_elbow`
- `body-spec: rig_faults.shoulder`
