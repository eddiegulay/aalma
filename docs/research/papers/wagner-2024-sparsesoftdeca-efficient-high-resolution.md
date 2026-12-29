# SparseSoftDECA: Efficient High-Resolution Physics-Based Facial Animation from Sparse Landmarks

Nicolas Wagner, Ulrich Schwanecke, Mario Botsch (2024). SparseSoftDECA: Efficient High-Resolution Physics-Based Facial Animation from Sparse Landmarks. Computers & Graphics 119 (pages not shown).

- **Link:** https://ls7-gv.cs.tu-dortmund.de/publications/2024-softdeca.pdf
- **Licence:** Publisher copyright (2024 Elsevier B.V., all rights reserved). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A learned stand-in for a physics face runs at under 10 ms a frame, moving parts included.** 7.45 ms static, 9.87 ms dynamic frames; dynamic effect weights sampled 0 to 2. Who: none. How: Consumer hardware.

## Keep in mind

- Average of ten runs on an Intel i5 12600K processor. The paper says 'dynamic second order effects', not inertia. The paper is SparseSoftDECA, not the first SoftDECA.

## Used in Aalma for

- `physics-spec: methods.wobble_on_a_rig_live`
