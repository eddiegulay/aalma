# Real-time Hair Simulation with Efficient Hair Style Preservation

Dongsoo Han, Takahiro Harada (2012). Real-time Hair Simulation with Efficient Hair Style Preservation. Workshop on Virtual Reality Interaction and Physical Simulation, VRIPHYS 2012 (pages not shown).

- **Link:** https://giordi91.github.io/papers/Real-timeHairSimulationwithEf%ef%ac%81cientHairStylePreservation.pdf
- **Licence:** Publisher copyright (The Eurographics Association 2012). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **The TressFX paper keeps a hairstyle with a global pull to the rest shape and a local shape pull, each from 0 to 1, with few iterations.** S_G 0 to 1 (1 = rigid); example S_G = S_L = 0.5; 3 or 4 iterations; 20,000 strands, 0.22 million vertices in under 1 ms; first two vertices fixed to the head. Who: none. How: AMD Radeon HD 7970 class GPU.

## Keep in mind

- The 0 to 1 range is stated only for the global pull; for the local one the paper only mentions the value 1 as its full effect. Under 1 ms is the fastest of three methods (0.78 ms on a Radeon HD 7970; the others 1.22 and 4.59 ms). First two vertices follow the head.

## Used in Aalma for

- `physics-spec: methods.hair_live`
