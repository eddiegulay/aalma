# SGaze: A Data-Driven Eye-Head Coordination Model for Realtime Gaze Prediction

Zhiming Hu, Congyi Zhang, Sheng Li, Guoping Wang, Dinesh Manocha (2019). SGaze: A Data-Driven Eye-Head Coordination Model for Realtime Gaze Prediction. IEEE TVCG (from DOI; volume and pages not on page).

- **Link:** https://www.graphics.pku.edu.cn/docs/20220703145209073821.pdf
- **DOI:** https://doi.org/10.1109/TVCG.2019.2899187
- **Licence:** Publisher copyright (Copyright (c) 2019 IEEE. Personal use is permitted.). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **In free viewing the head lagged gaze by 140 ms sideways and 70 ms up and down.** 140 ms horizontal (r 0.62), 70 ms vertical (r 0.51). Who: 60 people, 18 to 36 y. How: VR headset, free exploration, eye 100 Hz, head 200 Hz.

## Keep in mind

- Vertical "Peak: (70, 0.51)". The r is between on-screen gaze position and delayed head turning speed, in the paper's "Intentional Move" region only, in static VR scenes with no task. It is not a direct eye to head onset delay.

## Used in Aalma for

- `eyes.head_starts_later`
