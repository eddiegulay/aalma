# XPBD: Position-Based Simulation of Compliant Constrained Dynamics

Miles Macklin, Matthias Müller, Nuttapong Chentanez (2016). XPBD: Position-Based Simulation of Compliant Constrained Dynamics. Proceedings of MIG '16, October 10-12, 2016, Burlingame, CA, USA, ACM.

- **Link:** https://matthias-research.github.io/pages/publications/XPBD.pdf
- **DOI:** https://doi.org/10.1145/2994258.2994272
- **Licence:** Author copyright, publication rights licensed to ACM. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **XPBD makes stiffness independent of iteration count; compliance is the inverse of stiffness.** examples: compliance α 0.001 (oscillator, mass 1), 1e-8 (chain of 20); soft beam E = 10^5, Poisson 0.3, time step 0.008, 20 iterations enough; force error 6%, 2%, 0.5% at 50, 100, 1000 iterations; overhead under 2%. Who: none. How: Demos.

## Keep in mind

- The 20 iterations are for looking the same by eye. The beam is a computer example, not tissue. Overhead is 'typically' under 2%.

## Used in Aalma for

- `physics-spec: methods.small_steps`
