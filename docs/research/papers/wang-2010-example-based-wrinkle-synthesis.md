# Example-Based Wrinkle Synthesis for Clothing Animation

Huamin Wang, Florian Hecht, Ravi Ramamoorthi, James O'Brien (2010). Example-Based Wrinkle Synthesis for Clothing Animation. ACM SIGGRAPH 2010 conference proceedings.

- **Link:** https://escholarship.org/content/qt6rz0j7q2/qt6rz0j7q2.pdf
- **Licence:** Publisher copyright (Copyright ACM 2010). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Wrinkles at a sleeve depend mainly on the nearest joint, and at the elbow they form mostly on the inner side.** no number. Who: simulated long shirt, 25k vertices. How: elbow and shoulder sampled every 15 or 30 degrees.
- **Each joint can be handled on its own: moving one arm hardly changes the other sleeve.** no number. Who: not stated. How: not stated.
- **Looking up stored wrinkles by joint angle on top of a coarse 600 to 800 point cloth ran near 12 frames a second in 2010 and stood in for a 25,000 point simulation needing 2 to 3 minutes a frame.** 638 vertex coarse mesh; 25k vertex shirt; 0.084 s per frame (11.9 FPS); elbow 14 samples, shoulder 3x6x7. Who: simulated clothes. How: 2010 hardware; 4 or 5 simulation steps per frame.

## Keep in mind

- Also: This is expected because wrinkles are formed mostly in the inner elbow.
- Authors add that these assumptions are not universally true.
- Coarse simulation alone takes 0.072 s of the 0.084 s.

## Used in Aalma for

- `body-spec: clothes.folds_follow_nearest_joint`
- `body-spec: rig_faults.shoulder`
