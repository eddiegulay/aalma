# DGH: Dynamic Gaussian Hair

Wang J, Xu Y, Tretschk E, Wang Z, Ianina A, Bozic A, Neumann U, Tung T (2025). DGH: Dynamic Gaussian Hair. arXiv:2512.17094 (preprint).

- **Link:** https://arxiv.org/html/2512.17094v1
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Dense simulated hair is still far from real time; reducing strands is what makes it real time.** about 150K strands: 2.0 FPS learned model; XPBD simulation about 0.33 FPS; real time with 10K strands. Who: none. How: GPU.

## Keep in mind

- Real time at 10K strands is stated without an FPS figure and marked 'unoptimized upper bound'. Runtime on an RTX 4090, far above a phone or laptop.

## Used in Aalma for

- `physics-spec: methods.hair_live`
