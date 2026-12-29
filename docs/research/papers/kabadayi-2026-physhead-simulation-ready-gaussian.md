# PhysHead: Simulation-Ready Gaussian Head Avatars

Kabadayi B, Sklyarova V, Zielonka W, Thies J, Pons-Moll G (2026). PhysHead: Simulation-Ready Gaussian Head Avatars. CVPR 2026; arXiv:2604.06467.

- **Link:** https://arxiv.org/pdf/2604.06467
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Viewers judged a Gaussian head with simulated hair far more physically believable than Gaussian heads whose hair moves rigidly with the head.** physical plausibility: 98.5% vs 1.5% (GHA) and 0% (GA); structural coherence 88.5% vs 3.1% and 8.5%. Who: 26 participants. How: Preliminary preference study, three methods.
- **Settings printed for the hair of that Gaussian head (Maya).** 700 guide strands x 16 points; 60,000 strands, each follows 10 guides; stretch resistance 600, bend resistance 10, twist 1.718, mass 2, drag 0.65, tangential drag 0.096, damp 0.25, friction 0.51087, stickiness 0.51087, start curve attract 2.0; about 1 s per frame. Who: none. How: Offline Maya.

## Keep in mind

- No column swap.
- The paper names Maya but the word nHair was not found in the text, so nHair is an inference from the setting names. The 60,000 strands blend the 10 nearest guides by inverse distance. Start curve attract varies by hairstyle.

## Used in Aalma for

- `physics-spec: hair.viewers_noticed_movement`
- `physics-spec: hair.damping_settings`
