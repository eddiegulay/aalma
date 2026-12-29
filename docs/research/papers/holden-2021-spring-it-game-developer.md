# Spring-It-On: The Game Developer's Spring-Roll-Call

Daniel Holden (2021). Spring-It-On: The Game Developer's Spring-Roll-Call. theorangeduck.com (blog).

- **Link:** https://theorangeduck.com/page/spring-roll-call
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Exact critically damped follower set by one number, the half-life, and stable at any time step.** damping = 4*0.69314718056/halflife; y = damping/2; j0 = x-goal; j1 = v+j0*y; e = exp(-y*dt); x = e*(j0+j1*dt)+goal; v = e*(v-j1*y*dt). Who: none. How: Code.
- **For a spring that may bounce, stiffness comes from the wanted frequency.** stiffness = (2*pi*frequency)^2; fast exp(-x) = 1/(1+x+0.48x^2+0.235x^3). Who: none. How: Code.

## Keep in mind

- Code adds eps 1e-5 and uses the fast_negexp approximation for e. The author says the half-life is approximate: the position will not be exactly half way after one half-life.
- Frequency is in cycles per second by the formula; author calls it a pseudo-frequency because damping also changes the real rate.

## Used in Aalma for

- `physics-spec: methods.follow_a_goal`
