# Optimal control of natural eye-head movements minimizes the impact of noise

Murat Saglam, Nadine Lehnen, Stefan Glasauer (2011). Optimal control of natural eye-head movements minimizes the impact of noise. Journal of Neuroscience 31(45):16185-16193.

- **Link:** https://pmc.ncbi.nlm.nih.gov/articles/PMC6633248
- **DOI:** https://doi.org/10.1523/JNEUROSCI.3721-11.2011
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **For real voluntary head turns, a neck three times more damped than the older model fits the speed curve better.** I = 0.0148 kg m2; b = 0.3 N m s/rad (not 0.1); K = 2.077 N m/rad. Who: 10 healthy adults (1 woman, 9 men; 39.7 +/- 6.3 years). How: Model fitted to natural gaze shifts of 75 to 80 deg.
- **In natural large gaze shifts the head part is about 28 degrees, takes about 460 ms and peaks near 200 deg/s; a heavier head is slower and longer.** natural: 27.71 +/- 1.50 deg, 460.47 +/- 20.12 ms, 203.38 +/- 14.30 deg/s; 3.3 times inertia: 21.47 deg, 586.40 +/- 22.38 ms, 142.83 +/- 10.44 deg/s. Who: 10 healthy adults, mean +/- SE. How: Gaze shifts of 75 to 80 deg to flashed targets in the dark.

## Keep in mind

- Model values: I and K taken from Peng et al. 1996, b chosen as in Tangorra et al. 2003 because it 'fits the observed head velocity profile better'. Not measured in this paper.
- The +/- is SE, not SD (n = 10 living adults, targets 75 and 80 deg). 27.71 and 21.47 deg are 'head contribution', not the whole head turn; the heavier-head value is 21.47 +/- 2.23. 460 ms is time to the head's farthest point.

## Used in Aalma for

- `physics-spec: neck.turn_damping_ratio`
- `physics-spec: neck.turn_settle_time`
- `physics-spec: turn.daily_life`
- `physics-spec: skin.lag_behind_head`
