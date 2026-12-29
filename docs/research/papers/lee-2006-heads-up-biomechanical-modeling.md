# Heads Up! Biomechanical Modeling and Neuromuscular Control of the Neck

Sung-Hee Lee, Demetri Terzopoulos (2006). Heads Up! Biomechanical Modeling and Neuromuscular Control of the Neck. ACM Transactions on Graphics 25(3):1188-1198.

- **Link:** https://web.cs.ucla.edu/~dt/papers/siggraph06/siggraph06.pdf
- **DOI:** https://doi.org/10.1145/1141911.1142013
- **Licence:** Publisher copyright (ACM, per Crossref record). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Joint values printed for a simulated neck holding a 3.5 kg skull.** skull 3.5 kg; joint stiffness 50 N m/rad (x, z), 25 (y); C1 to C7 0.21 kg each, 50 to 70 and 25 to 35 N m/rad; damping 10% of stiffness; 72 muscles. Who: none. How: Table 1.
- **The voluntary neck command updates every 40 ms, the reflex about every 1 ms.** voluntary 40 ms; reflex about 1 ms; reflex gains kp 8, kd 0.05; muscle tone up to 0.4; 10 times slower than real time. Who: none. How: 3.2 GHz Pentium 4.

## Keep in mind

- N m/rad as printed in the caption. Values chosen for a computer model, not measured on people.
- The 0.4 tone is the maximum in one experiment, not a general limit. Gains have no units. 'About 10 times slower than real time' was on 2006 hardware.

## Used in Aalma for

- `physics-spec: methods.neck_joint`
