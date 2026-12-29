# What we measured, and what we chose because of it

All figures come from the example English and Swahili lines, run through the real page code on a Linux machine. None were taken in a person's browser.

## The model that turns voice into lips (callable-lipsync, tiny)

`tiny-output-range.txt` lists how far each of its outputs goes. In short:

- Lips and jaw are good. Lips meet on every m, b and p.
- The smile averages .06 and never passes .36. The frown averages .14.
- Left and right brows and lips move almost as one.
- Brows down, cheek squint, puffed cheeks, nose wrinkle, pressed lips and the round "oo" funnel are hardly used.
- It shakes the head and brows: 65% of the head's speed sat above 5 shakes a second.

So the model drives the lips and jaw. Rules in `js/acting.js` and `js/expression.js` add the rest, and what the model says about brows and head is smoothed first.

## How fast the face moves

| | First version | Natural version | Calm version | Calm, with measured timings |
|---|---|---|---|---|
| Head, top speed in degrees a second | 123 | 56 | 12 | 13 |
| Head changes direction, per 10 seconds | 90.7 | 16.5 | 6.7 | 6.8 |
| Brow, fast end, in full raises a second | 1.20 | 2.68 | 0.93 | 1.00 |
| Blinks a minute | 25 | 39 | 22 | 27 |
| Gap between the lips on m, b, p | 0 | 0 | 0 | 0 |

## Timings taken from the research

`js/settings.js` now follows `motion-spec.json` where people were measured. Blinks and eye jumps run at real speed, because slow ones are what look artificial. The head, brows and smile stay on the slow side of what was measured, so she stays calm.

| | Before | Now | Measured in people |
|---|---|---|---|
| One blink | 0.41 s | 0.30 s | 0.30 s |
| Gap between blinks | even | many short, a few long | uneven |
| A 5 degree eye jump | 0.063 s | 0.039 s | 0.039 s |
| Breath in before talking | 0.34 s | 0.58 s | 0.58 s |
| Nod, start to lowest | 2 to 3.2 degrees | 2.6 to 4.2 | 4.05 |
| Brow up | 0.34 to 0.44 s | 0.30 to 0.38 s | 0.27 s |
| Opens a longer line with a look away | 40% | 55% | 73% |
| Top of the neck's share of a turn, nod, tilt | 65% each | 73%, 30%, 30% | 73%, 21%, 16% |

The neck shares for a nod and a tilt sit between the old value and the measured one, because people were only measured at their full range, not in small talking movements.

## Sound and picture

The voice model names each sound about 80 ms after it is heard. Its times are moved 80 ms earlier. Before that, lips closed late.

## Points on the skin

- Raising the outer brow moved 281 of the 20,000 surface points. After `tools/spread.py` it moves 380, and the sharpest stretch between neighbours falls from .35 to .33. A mild gain.
- Doubling the surface points on the face, from 20,184 to 26,635, showed no difference by eye. The head keeps its count.
- The 40 extra points that pull the skin give finer control in the blueprint. They do not move by themselves.

## Choices

- **Voice to lips:** callable-lipsync tiny. It runs in a browser with no graphics card, and by its makers' own test it leads on lip timing. It was trained on English.
- **Swahili voice:** Era, speaker Asha, where it can run. Its times for each sound are estimated, with a median error of about 50 ms.
- **Head:** "Jane", a LAM head. MIT, but nobody says whose portrait it was made from.
