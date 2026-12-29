# Estimating Cloth Simulation Parameters from Video

Bhat KS, Twigg CD, Hodgins JK, Khosla PK, Popović Z, Seitz SM (2003). Estimating Cloth Simulation Parameters from Video. Eurographics/SIGGRAPH Symposium on Computer Animation (2003).

- **Link:** https://grail.cs.washington.edu/wp-content/uploads/2015/08/bhat-2003-ecs.pdf
- **Licence:** Publisher copyright (The Eurographics Association 2003). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Fitted to video, stretch damping came out between 0.064 and 14.42 and bend damping near 1e-7 to 1e-6 (no units printed).** linen bend 0.009 / 0.0045; fleece 0.0001 / 0.0001; satin 1.106e-5 / 6.94e-6; knit 1.52e-6 / 1.51e-6; bend damping 9.92e-7 to 1.01e-7. Who: 4 fabrics: linen, fleece, satin, knit. How: two experiments per fabric.

## Keep in mind

- columns linen, fleece, satin, knit; the two values are two trials, which differ a lot. No units printed.

## Used in Aalma for

- `body-spec: clothes.damping_and_air_drag`
