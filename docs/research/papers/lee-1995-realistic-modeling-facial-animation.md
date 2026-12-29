# Realistic Modeling for Facial Animation

Lee Y, Terzopoulos D, Waters K (1995). Realistic Modeling for Facial Animation. Proceedings of SIGGRAPH 95, pp. 55-62.

- **Link:** https://web.cs.ucla.edu/~dt/papers/siggraph95b/siggraph95b.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **The classic layered spring face prints its default constants.** mass 0.5; time step 0.01; damping 30; stiffness epidermis 60, dermal-fatty 30 then 70 (two phase), fascia 80, muscle 10; 28 muscles; explicit Euler. Who: none. How: Interactive on SGI multiprocessor.

## Keep in mind

- Mass 0.5, time step 0.01, damping 30 in the same section; no units printed. 'We model 28 of the primary facial muscles'.

## Used in Aalma for

- `physics-spec: methods.flesh_settings`
