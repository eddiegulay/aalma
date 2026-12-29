# Enriching Facial Blendshape Rigs with Physical Simulation

Kozlov Y, Bradley D, Bächer M, Thomaszewski B, Beeler T, Gross M (2017). Enriching Facial Blendshape Rigs with Physical Simulation. Computer Graphics Forum (Eurographics 2017) 36(2):75-84.

- **Link:** https://la.disneyresearch.com/wp-content/uploads/Enriching-Facial-Blendshape-Rigs-with-Physical-Simulation-Paper2.pdf
- **DOI:** https://doi.org/10.1111/cgf.13108
- **Licence:** Publisher copyright (Eurographics Association and John Wiley & Sons). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A blendshape face with added flesh physics used these printed settings and added motion only when the head moves or outside force acts.** time step 1/300 s; about 10 iterations; density 1100 kg/m3; Lame lambda 2500 Pa; mu 3000 Pa up to 20000 Pa; up to 9k nodes. Who: simulated human faces. How: offline simulation, up to 4 s per iteration.
- **Plain dynamic simulation on top of a blendshape face made the lips overshoot and lag speech; the fix is to add motion only from head movement and outside forces.** no lag value printed. Who: none. How: Speech sequence on scanned face rigs.
- **Soft tissue settings for that face, stiffening when an expression is active.** time step 1/300 s; density 1100 kg/m3; Lamé µ 3000 Pa at rest up to 20000 Pa; λ 2500 Pa; about 5k to 9k nodes; about 10 iterations, up to 4 s each. Who: none. How: Implicit Euler, tetrahedra.

## Keep in mind

- Also: lambda 2500 Pa, 'vary µ between 3000 Pa and 20000 Pa', density 1100 kg/m3, 'up to 9k nodes', 'approximately 10 iterations until convergence'. Up to 4 s is per iteration, so a time step can take tens of seconds. Model settings, not tissue measurements.
- No lag value printed.
- Also: lambda 2500 Pa, 'vary µ between 3000 Pa and 20000 Pa', density 1100 kg/m3, 'up to 9k nodes', 'approximately 10 iterations until convergence'. Up to 4 s is per iteration, so a time step can take tens of seconds. Model settings, not tissue measurements. 5k is surface vertices after decimation; 9k is simulation nodes.

## Used in Aalma for

- `physics-spec: methods.physics_only_from_head_and_touch`
- `physics-spec: with_the_lip_model.physics_never_drives_the_mouth`
- `body-spec: how_parts_share.cloth_follows_never_leads`
- `physics-spec: skin.contraction_stiffens`
- `physics-spec: methods.flesh_settings`
- `physics-spec: with_the_lip_model.active_skin_wobbles_less`
