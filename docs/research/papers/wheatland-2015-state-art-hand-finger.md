# State of the Art in Hand and Finger Modeling and Animation

Nkenge Wheatland, Yingying Wang, Huaguang Song, Michael Neff, Victor Zordan, Sophie Jörg (2015). State of the Art in Hand and Finger Modeling and Animation. EUROGRAPHICS 2015 STAR, Computer Graphics Forum.

- **Link:** https://www.cs.ucdavis.edu/~neff/papers/Fingers_STAR_final.pdf
- **Licence:** Publisher copyright (2015 The Authors; Eurographics Association and John Wiley & Sons). Citation and link only.
- **Read:** Only the parts that cite the original study were used; the numbers belong to that study.

## What was measured, and on whom

- **Fingers rebuilt from 8 tracked points a hand look very similar to fingers tracked with 20.** 8 against 20 markers per hand. Who: not in the citing text. How: 8 markers: 5 fingertips, 2 palm, 1 thumb base, with inverse kinematics.
- **Of 50 finger joint curves recorded, 19 moved less than 5 degrees, so 15 controls can stand for both hands.** 19 of 50 curves under 5 degrees; 50 to 15 DoF for both hands. Who: not applicable (specification or model). How: not stated.

## Keep in mind

- Cited from Hoyet et al. [HRMO12b].
- Cited from [JO09]. The word so is loose: 15 comes from dropping the 19 small curves and also merging curves that move alike; 50 minus 19 is 31.

## Used in Aalma for

- `body-spec: rigs.few_hand_controls`
