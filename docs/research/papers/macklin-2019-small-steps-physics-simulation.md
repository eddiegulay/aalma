# Small Steps in Physics Simulation

Miles Macklin, Kier Storey, Michelle Lu, Pierre Terdiman, Nuttapong Chentanez, Stefan Jeschke, Matthias Müller (2019). Small Steps in Physics Simulation. SCA '19: ACM SIGGRAPH / Eurographics Symposium on Computer Animation, Article 39, 7 pages.

- **Link:** https://diglib.eg.org/bitstreams/5ccd0aa4-edd9-48a1-8ed5-1c50d227a37a/download
- **DOI:** https://doi.org/10.1145/3309486.3340247
- **Licence:** Publisher copyright (2019 owner/authors, publication rights licensed to ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Many small time steps with one solver pass each beat one large step with many passes.** hanging chain error 322.1 m with 100 iterations, 3.2 m with 100 substeps; on another scene 4 ms and 6 ms per frame. Who: none. How: Hanging chain.

## Keep in mind

- Errors: hanging 20 particle chain with a 1:100000 mass ratio, bottom particle position. Timings: a different scene (cantilever beam), 4 ms for 100 iterations and 6 ms for 100 substeps, so substeps cost 50% more there.

## Used in Aalma for

- `physics-spec: methods.small_steps`
