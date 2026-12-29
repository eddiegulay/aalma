# A Muscle Model for Animating Three-Dimensional Facial Expression

Keith Waters (1987). A Muscle Model for Animating Three-Dimensional Facial Expression. Computer Graphics (SIGGRAPH '87) 21(4):17-24.

- **Link:** https://scispace.com/pdf/a-muscle-model-for-animation-three-dimensional-facial-iosljkswwp.pdf
- **DOI:** https://doi.org/10.1145/37402.37405
- **Licence:** Publisher copyright (1987 ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Classic animation muscle: cone of influence with cosine fall-off.** zone half angle 35.0, fall start 7.0, fall end 14.0, muscle spring constant 0.75, elasticity 1.0; angle 15 to 160 deg possible; node movement rarely over 25 mm. Who: animation model. How: Linear muscle; angular factor cosine, radial factor cosine from fall start to fall end.

## Keep in mind

- An example figure in the model's own units, not measured tissue. 'Half angle in degrees' comes from the parameter list in Section 7.

## Used in Aalma for

- `physics-spec: muscles.reach_model`
