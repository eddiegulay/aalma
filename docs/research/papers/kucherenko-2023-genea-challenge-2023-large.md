# The GENEA Challenge 2023: A large-scale evaluation of gesture generation models in monadic and dyadic settings

Kucherenko T, Nagy R, Yoon Y, Woo J, Nikolov T, Tsakov M, Henter GE (2023). The GENEA Challenge 2023: A large-scale evaluation of gesture generation models in monadic and dyadic settings. ICMI '23.

- **Link:** https://arxiv.org/pdf/2308.12646
- **DOI:** https://doi.org/10.1145/3577190.3616120
- **Licence:** © 2023 held by the owner/author(s); no open licence stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Real recorded motion scored a middle value of only 71 out of 100 for looking human; the best machine 69, the worst 9.** NA median 71, mean 68.4; SG 69 / 65.6; SF 65 / 63.6; baselines BD 46, BM 43; SC 9. Who: 200 raters, online. How: full body avatar with fingers, 0 to 100 scale, no speech sound.
- **Real gestures were matched to the right speech 73.6 percent of the time, the best machine 61.8; chance is 50.** NA MAS 0.81, 73.6%; SG 0.39, 61.8%; SC -0.02, 49.1%. Who: 600 raters, online. How: same motion with matched or mismatched speech.

## Keep in mind

- SG 0.39, 61.8%; SC -0.02, 49.1%.

## Used in Aalma for

- `body-spec: viewers.real_motion_score`
- `body-spec: viewers.gesture_fits_speech`
