# A Large, Crowdsourced Evaluation of Gesture Generation Systems on Common Data: The GENEA Challenge 2020

Kucherenko T, Jonell P, Yoon Y, Wolfert P, Henter GE (2021). A Large, Crowdsourced Evaluation of Gesture Generation Systems on Common Data: The GENEA Challenge 2020. 26th International Conference on Intelligent User Interfaces (IUI '21).

- **Link:** https://arxiv.org/pdf/2102.11617
- **DOI:** https://doi.org/10.1145/3397481.3450692
- **Licence:** Publisher copyright (2021 owner/authors, ACM; personal or classroom use). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **In 2020 real motion scored 72 for looking human and the best machine 60, with fingers held still for all.** N 72 (70 to 75), mean 67.6; best SD 60 (57 to 61); text baseline BT 55; worst SA 38. Who: 125 participants, Prolific, English-speaking countries. How: 15 upper-body joints, hands static and "lightly cupped", 0 to 100 scale.
- **No machine beat real motion taken from the wrong sentence for fitting the speech.** real 81; mismatched real 56; best machine 50. Who: 125 other participants. How: not stated.

## Keep in mind

- Medians with 99% intervals; SD 60, BT 55, SA 38. SD is a system label. Finger motion removed, hands held lightly cupped.
- Median appropriateness; best machine is SC at 50, not SD (49).

## Used in Aalma for

- `body-spec: viewers.real_motion_score`
- `body-spec: viewers.gesture_fits_speech`
