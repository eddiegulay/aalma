# Evaluating Study Design and Strategies for Mitigating the Impact of Hand Tracking Loss

Ylva Ferstl, Rachel McDonnell, Michael Neff (2021). Evaluating Study Design and Strategies for Mitigating the Impact of Hand Tracking Loss. ACM Symposium on Applied Perception 2021 (SAP '21).

- **Link:** https://www.cs.ucdavis.edu/~neff/papers/HandTrackingLossAndStudyDesign_SAP21.pdf
- **DOI:** https://doi.org/10.1145/3474451.3476235
- **Licence:** Publisher copyright. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A hand that freezes where tracking was lost is a fault viewers plainly see.** mean 5.16 (SD 1.98) on a 7-point scale; z = 29.33, p < 2e-16. Who: 40 participants per sub-experiment. How: virtual character, tracking loss faults.

## Keep in mind

- Agreement with: This motion contains errors. Same clips without the fault scored 3.05 (SD 1.73); z compares the two. Arm frozen at the last good frame, joint angle (FK) version; the IK version was 5.05 against 4.38.

## Used in Aalma for

- `body-spec: viewers.still_hands_are_worst`
