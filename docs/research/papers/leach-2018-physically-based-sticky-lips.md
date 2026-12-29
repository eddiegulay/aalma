# Physically-based Sticky Lips

Leach M, Maddock S (2018). Physically-based Sticky Lips. EG UK Computer Graphics & Visual Computing 2018, pp. 51-59.

- **Link:** https://diglib.eg.org:443/bitstream/handle/10.2312/cgvc20181207/051-059.pdf
- **DOI:** https://doi.org/10.2312/cgvc.20181207
- **Licence:** Not stated (copyright The Author(s) 2018, Eurographics Association). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Printed settings for a sticky-lip simulation.** saliva shear modulus 7700, bulk 191000; soft tissue shear 800, bulk 7000; density 1050 kg/m3; max glue strength 0.05; damping coefficient 80; time step 0.00001 s; 3414 hexahedral elements. Who: simulation. How: Finite element lips with saliva elements that break.

## Keep in mind

- The table gives no units for moduli, glue strength or damping. 3414 elements cover the simulated lower front half of the face. Model settings, not measurements.

## Used in Aalma for

- `physics-spec: lips.parting`
