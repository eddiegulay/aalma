# Geometric Skinning with Approximate Dual Quaternion Blending

Kavan L, Collins S, Zara J, O'Sullivan C (2008). Geometric Skinning with Approximate Dual Quaternion Blending. ACM Transactions on Graphics (citation line not on the part read).

- **Link:** https://users.cs.utah.edu/~ladislav/kavan08geometric/kavan08geometric.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Dual quaternion blending cost about 38 percent more CPU time than linear blending (5.07 against 3.67 ms) on a 5,002 point person.** LBS 3.67 ms, Log 11.78, SBS 10.83, DLB 5.07, QB 4.66. Who: one human mesh, 5002 vertices. How: CPU, 2008 hardware.
- **The fast dual quaternion blend stays within 8.15 degrees of the exact blend of two turns.** 8.15 degrees upper bound (0.143 rad). Who: none (proof, two transforms). How: not stated.
- **A dual quaternion needs 8 numbers per joint where a matrix needs 12.** 8 floats vs 12. Who: not stated. How: not stated.

## Keep in mind

- Pentium 4 at 3.4 GHz, human model with 5002 vertices.
- 8.15 degrees is 0.142 rad.

## Used in Aalma for

- `body-spec: rig_faults.cost_of_blending`
