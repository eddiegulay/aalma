# Velocity Skinning for Real-time Stylized Skeletal Animation

Damien Rohmer, Marco Tarini, Niranjan Kalyanasundaram, Faezeh Moshfeghifar, Marie-Paule Cani, Victor Zordan (2021). Velocity Skinning for Real-time Stylized Skeletal Animation. Computer Graphics Forum 40(2):549-561.

- **Link:** https://arxiv.org/pdf/2104.04934
- **DOI:** https://doi.org/10.1111/cgf.142654
- **Licence:** Publisher copyright (The Eurographics Association and John Wiley & Sons Ltd.). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Velocity skinning fakes drag and squash directly from bone speed, with no simulation state.** drag bend = -k_floppy x speed, with a limit the user sets (45 deg in one example); squash 1+s along straight motion, 1/sqrt(1+s) across; 750k vertices 34.8 ms against 18.7 ms plain skinning. Who: 4 animators, informal test. How: Quadro P3200.

## Used in Aalma for

- `physics-spec: methods.wobble_on_a_rig_live`
