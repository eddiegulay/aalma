# Super-Helices for Predicting the Dynamics of Natural Hair

Bertails F, Audoly B, Cani MP, Querleux B, Leroy F, Lévêque JL (2006). Super-Helices for Predicting the Dynamics of Natural Hair. ACM Transactions on Graphics 25(3):1180-1187.

- **Link:** https://core.ac.uk/download/50171753.pdf
- **DOI:** https://doi.org/10.1145/1141911.1142012
- **Licence:** Publisher copyright (ACM), author copy on HAL. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Table of fibre values used to copy real hair wisps: smooth, wavy, curly and African tightly curled.** order Asian smooth, Caucasian wavy, Caucasian curly, African fuzzy: radius 50, 35, 50, 50 µm; ellipticity 1, 1.1, 1.1, 1.2; helix radius 0, 1, 0.6, 0.1 cm; helix step 0, 0.5, 0.5, 1 cm; Young's modulus 1, 2, 1.5, 0.5 GPa; density 1.3 g/cm3. Who: simulated wisps compared with real wisps filmed in L'Oreal lab. How: Appendix B table.
- **Best looking match to real wisps came from a narrow band of internal friction and a tenfold range of air drag.** internal friction γ 5e-10 to 5e-11 kg m3 s-1; air friction ν 5e-6 (disciplined) to 5e-5 (fuzzy) kg (m s)-1; time step about 1/30 s; 5 to 10 helical elements per guide strand; 100 guide strands wavy/curly, 200 smooth. Who: as above. How: Matched by eye against video of real wisps.

## Keep in mind

- Simulation inputs; Young's modulus was taken from tables (Robbins 2002), not measured here.
- Friction values were tuned by matching the simulated motion to filmed wisps, not measured directly.

## Used in Aalma for

- `physics-spec: hair.curl_inputs`
