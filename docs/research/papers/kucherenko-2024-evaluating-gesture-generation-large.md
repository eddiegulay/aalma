# Evaluating gesture generation in a large-scale open challenge: The GENEA Challenge 2022

Taras Kucherenko, Pieter Wolfert, Youngwoo Yoon, Carla Viegas, Teodor Nikolov, Mihail Tsakov, Gustav Eje Henter (2024). Evaluating gesture generation in a large-scale open challenge: The GENEA Challenge 2022. ACM Trans. Graph. (arXiv:2303.08737).

- **Link:** https://arxiv.org/pdf/2303.08737
- **Licence:** Publisher copyright. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A system that stitched recorded clips (motion graph) scored as high as or higher than real motion for looking human.** full body: FSA 71, real 70, baseline 27.5; upper body: USQ 69, real 63, worst 22. Who: 121 raters full body, 150 upper body, English speaking, six countries. How: 0 to 100 scale, silent clips.
- **For fitting the speech, real motion beat every machine: 74.0 and 75.4 percent against 60.5 and 59.7 at best.** full body: real 74.0%, best 60.5%; upper body: real 75.4%, best 59.7%. Who: 247 raters full body, 304 upper body. How: not stated.

## Keep in mind

- These are MEDIANS, not means. FSA and USQ are both GestureMaster, a motion graph system.
- 50 is chance.

## Used in Aalma for

- `body-spec: viewers.real_motion_score`
- `body-spec: viewers.gesture_fits_speech`
