# Dynamical simulation of speech cooperative articulation by muscle linkages

Takayuki Ito, Hiroaki Gomi, Masaaki Honda (2004). Dynamical simulation of speech cooperative articulation by muscle linkages. Biological Cybernetics 91:275-282.

- **Link:** https://www.psych.mcgill.ca/labs/mcl/pdf/Ito2004_BioCyb.pdf
- **DOI:** https://doi.org/10.1007/s00422-004-0510-6
- **Licence:** Publisher copyright (Springer-Verlag 2004). Citation and link only.
- **Read:** Full text open; read for the numbers below. Some numbers are the paper citing an earlier study, marked below.

## What was measured, and on whom

- **The lip muscle answered a nerve pulse like a near critically damped spring at 5 to 6 Hz after about 14 ms delay.** (Full text) natural frequency 5.70 Hz (SD 0.50); damping ratio 0.755 (SD 0.08); delay 14.2 ms (SD 1.72); upper lip stiffness k1 120 +/- 31.1 N/m, linkage stiffness k2 up to 108 N/m; lip mass set to 0.05 kg; viscosity = 0.02 x stiffness. Who: 3 subjects for stimulation, 4 for jaw push, living, Japan. How: electrical stimulation of lip muscle; jaw perturbation; second order fit.
- **A second fit on three people gave a similar lip muscle filter, used to simulate speech lip motion.** (Full text) natural frequency 6.26, 5.54, 5.29 Hz, mean 5.70 (0.50); damping ratio mean 0.755 (0.08); time delay mean 14.2 (1.72) ms. Who: n=3 (2 male, 1 female). How: 300 microsecond pulses, average of 100 trials, upper lip.
- **Published working constants for a one-mass upper lip model with muscle-linked spring and damper.** (Full text) mass 0.05 kg (rough estimate); passive-side stiffness k1 120 +/- 31.1 N/m; muscle stiffness k2 up to 108 N/m; viscosity = 0.02 x stiffness. Who: 4 male Japanese speakers for the stiffness fit. How: Speech with a 4.0 N downward jaw perturbation; optical position sensor 250 Hz.
- **Fastest change from unrounded to rounded lips, and lip repetition rate in speech.** (Only as cited here) 50-100 ms (5-10 Hz); repetitive speech about 6 Hz. Who: not given. How: Attributed by Ito et al. to Stevens 1998.

## Keep in mind

- Unit is Hz, not rad/s. Three living people, electrical stimulation. Stiffnesses are model fits; k1 stands for the muscles that raise the upper lip, k2 for those between lip and jaw.
- Same table as K:ito2004_1; two men, one woman.
- Mass is 'a rough estimation' in the paper. 108 N/m is the largest k2 among all subjects. Viscosity ratio 0.02 (seconds) was fixed, not measured.
- Cited in the paper (Stevens 1998 for 50-100 ms). The paper says unrounded to rounded, not spread to rounded, and calls it the minimum time.

## Used in Aalma for

- `physics-spec: lips.model_constants`
- `physics-spec: lips.muscle_filter`
- `physics-spec: lips.fastest_shape_change`
