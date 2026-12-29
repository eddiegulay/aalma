# Extended DISFA Dataset: Investigating Posed and Spontaneous Facial Expressions

Mavadati M, Sanger P, Mahoor MH (2016). Extended DISFA Dataset: Investigating Posed and Spontaneous Facial Expressions. CVPR 2016 Workshops (from the address; the PDF shows no citation line).

- **Link:** https://openaccess.thecvf.com/content_cvpr_2016_workshops/w28/papers/Mavadati_Extended_DISFA_Dataset_CVPR_2016_paper.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Unposed face movements rise over about 0.5 to 1.1 s and fall over about 1.0 to 2.3 s. Posed ones rise in 0.3 to 0.4 s and fall in 0.4 to 0.7 s.** frames spontaneous/posed: AU1 rise 9.33/7.04 fall 19.92/10.39; AU2 12.74/6.09, 20.05/11.20; AU4 12.50/7.71, 46.19/11.60; AU6 17.43/7.24, 24.34/7.17; AU12 16.64/7.54, 28.97/7.69; AU25 22.43/8.06, 39.03/13.70. Who: spontaneous: 27 young adults watching clips (DISFA); posed: 9 of the same people (DISFA+), USA. How: 20 fps; Table 3, durations in frames.
- **Fall is about 1.4 to 3.7 times as long as rise in spontaneous action units; whole events last 3 to 8 s.** event frames spontaneous: AU2 64.19, AU4 104.9, AU6 103.98, AU12 124.70, AU25 157.1; posed about 48 to 51. Who: spontaneous: 27 young adults watching clips (DISFA); posed: 9 of the same people (DISFA+), USA. How: 20 fps; Table 3, durations in frames.
- **A spontaneous smile event has on average 1.29 peaks, a posed one 1.06.** AU12 1.29 vs 1.06; AU25 1.37 vs 1.04; AU6 1.10 vs 1.07. Who: spontaneous: 27 young adults watching clips (DISFA); posed: 9 of the same people (DISFA+), USA. How: 20 fps; Table 3, durations in frames.

## Keep in mind

- AU1 was left out: 56.52 frames spontaneous (2.8 s), 44.09 posed. Across all AUs posed runs from 44.09 to 52.62. Seconds assume 20 fps.

## Used in Aalma for

- `smile.rise_time`
- `smile.fall_time`
- `brow.rise_time`
- `brow.fall_time`
- `face.rise_and_fall`
- `face.fall_over_rise`
- `transition.next_starts_while_last_fades`
- `smile.wobble`
