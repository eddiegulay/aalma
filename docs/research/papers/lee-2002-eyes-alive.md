# Eyes Alive

Sooha Park Lee, Jeremy B. Badler, Norman I. Badler (2002). Eyes Alive. not on the page (year from the key, not seen).

- **Link:** https://www.cis.upenn.edu/~badler/papers/EyesAlive.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Most saccades in one conversation were under 15 degrees, with small ones far more common (exponential fall-off).** P = 15.7 e^(-A/6.9) (percent, A in deg); 90% < 15 deg. Who: 1 speaker filmed (woman) in one 9 minute informal two-person talk; US lab. How: ISCAN eye tracking visor, eye video 30 fps, head free, coded by hand.
- **Saccades were slightly larger and more spread while talking than listening.** talking 15.64 ± 11.86 deg; listening 13.83 ± 8.88 deg; caps used in synthesis 27.5 and 22.7 deg. Who: 1 speaker filmed (woman) in one 9 minute informal two-person talk; US lab. How: ISCAN eye tracking visor, eye video 30 fps, head free, coded by hand.
- **Up, down, left and right saccades were more than twice as common as diagonal ones.** 0deg 15.54%, 45 6.46, 90 17.69, 135 7.44, 180 16.80, 225 7.89, 270 20.38, 315 7.79. Who: 1 speaker filmed (woman) in one 9 minute informal two-person talk; US lab. How: ISCAN eye tracking visor, eye video 30 fps, head free, coded by hand.
- **While talking, eyes stayed on the listener about 3.1 s then away about 0.9 s, very variable.** mutual gaze 93.9 ± 94.9 frames; gaze away 27.8 ± 24.0 frames at 30 fps (3.13 ± 3.16 s; 0.93 ± 0.80 s). Who: 1 speaker filmed (woman) in one 9 minute informal two-person talk; US lab. How: ISCAN eye tracking visor, eye video 30 fps, head free, coded by hand.
- **While listening, eyes stayed on the speaker about 7.9 s then away about 0.4 s.** 237.5 ± 47.1 frames on; 13.0 ± 7.1 frames away at 30 fps (7.92 ± 1.57 s; 0.43 ± 0.24 s). Who: 1 speaker filmed (woman) in one 9 minute informal two-person talk; US lab. How: ISCAN eye tracking visor, eye video 30 fps, head free, coded by hand.
- **Synthesis rule used for saccade length.** D = 25 ms + 2.4 ms/deg x A; velocity curve normalised to 6 frames. Who: not applicable. How: Synthesis values chosen inside literature range d 2 to 2.7 ms/deg, D0 20 to 30 ms.
- **Eyes driven by a measured statistical model scored above both static and random eyes, which scored the same as each other.** Overall: static vs model p = 0.0000, random vs model p = 0.0000; static vs random p = 0.7178. Static vs model on 'lively' p = 0.0000; random vs model on 'engaged' p = 0.0006. Who: 12 subjects. How: talking character, 3 eye types, 1 to 5 scales.
- **Viewers called random eyes jittery and distracted.** comments, no number. Who: 12 subjects. How: random eye condition.

## Keep in mind

- Equation seen: P = 15.7e^(-A/6.9). Data from one 9 minute, two person recording.
- "30 frames per second" seen; second conversions are right.
- Second conversions are right.
- Table 2 Overall 0.0000 0.0000; Q4 lively 0.0000 (static vs model); Q2 engaged 0.0006 (random vs model). 12 subjects. Q4 random vs model 0.1310 and Q2 static vs model 0.1127, both not significant.
- Same comment also calls random eyes more lively and friendly.

## Used in Aalma for

- `eyes.jump_size`
- `eyes.jump_direction`
- `eyes.away_time_talking`
- `eyes.away_time_listening`
- `eyes.away_every_listening`
- `eyes.jump_time`
- `viewer.eyes_random_equals_still`
