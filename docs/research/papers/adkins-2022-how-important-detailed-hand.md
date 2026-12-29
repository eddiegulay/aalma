# How Important are Detailed Hand Motions for Communication for a Virtual Character Through the Lens of Charades?

Adkins A, Normoyle A, Lin L, Sun Y, Ye Y, Di Luca M, Jörg S (2022). How Important are Detailed Hand Motions for Communication for a Virtual Character Through the Lens of Charades?. ACM Transactions on Graphics.

- **Link:** https://par.nsf.gov/servlets/purl/10394435
- **Licence:** Publisher copyright (2022 ACM; personal or classroom use). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **When hands had no true motion (frozen, passive or random), viewers understood the character much less.** mean comprehension over all conditions 0.55 on 0 to 1. Who: Amazon Mechanical Turk, 1940 recruited; 871 analysed (alteration), 1198 (intensity); 31 in person (VR). How: charades clips; body motion kept, hand motion altered.
- **Hands with reduced, smoothed, popping or jittery motion still carried the meaning.** no significant loss. Who: Amazon Mechanical Turk, 1940 recruited; 871 analysed (alteration), 1198 (intensity); 31 in person (VR). How: not stated.
- **Even slight shaking of the hands made the motion look less natural.** lowest tested shake, printed as variance: 0.667 degrees; medium 1.32; high 2.67. Who: Amazon Mechanical Turk, 1940 recruited; 871 analysed (alteration), 1198 (intensity); 31 in person (VR). How: not stated.
- **In a headset, viewers ranked true hands most comfortable and frozen and shaking hands least.** order of 8 conditions. Who: 31 in-person participants. How: virtual reality.

## Keep in mind

- 0.55 is pooled over both experiments, not the score of frozen hands.
- Paper prints variance 0.667, 1.32, 2.67 degrees, but its N(0, sigma) and 99.7% within 2 degrees fit a standard deviation, so use as SD.
- Original, popping and smooth do not differ significantly; passive hands are also among the significantly worse.

## Used in Aalma for

- `body-spec: viewers.still_hands_are_worst`
- `body-spec: viewers.hand_jitter`
- `body-spec: how_parts_share.drift_not_shake`
