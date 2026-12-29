# Gesture Modeling and Animation Based on a Probabilistic Recreation of Speaker Style

Michael Neff, Michael Kipp, Irene Albrecht, Hans-Peter Seidel (2008). Gesture Modeling and Animation Based on a Probabilistic Recreation of Speaker Style. ACM Transactions on Graphics (author copy, volume not printed).

- **Link:** https://www.cs.ucdavis.edu/~neff/papers/gestureTOG.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **About one third of hand outings hold a single gesture; the rest chain several before going back to rest.** share with 1,2,3,4,5,6,>6 gestures: speaker JL 35.7, 15.7, 17.1, 5.7, 11.4, 5.7, 8.6%; MR 33.3, 16.7, 11.1, 14.8, 9.3, 3.7, 11.1%. Who: 2 male US talk show hosts, 9:04 and 8:31 min. How: seated TV talk, video annotation, 229 and 192 gestures.
- **About 2.5 phases per gesture, so preparation or retraction is often skipped inside a chain.** JL 574 phases, 229 gestures, 70 units in 9:04; MR 496, 192, 54 in 8:31. Who: 2 male US talk show hosts, 9:04 and 8:31 min. How: seated TV talk, video annotation, 229 and 192 gestures.
- **Values used in a well rated gesture animation system.** strokes moved 0.3 s earlier (after-strokes 0.12 s); preparation 0.4 s inside a chain, 0.8 s from rest; gestures under 1.5 s apart are chained. Who: 2 male US talk show hosts, 9:04 and 8:31 min. How: seated TV talk, video annotation, 229 and 192 gestures.

## Keep in mind

- Two speakers only.
- The 1.5 s threshold merges gesture units closer than that, 'We found θunit = 1.5 seconds to be a good value'. These are system settings, not measurements.

## Used in Aalma for

- `body-spec: gesture.runs`
- `body-spec: gesture.per_minute`
- `body-spec: gesture.get_ready_time`
