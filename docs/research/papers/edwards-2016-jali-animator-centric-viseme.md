# JALI: An Animator-Centric Viseme Model for Expressive Lip Synchronization

Pif Edwards, Chris Landreth, Eugene Fiume, Karan Singh (2016). JALI: An Animator-Centric Viseme Model for Expressive Lip Synchronization. SIGGRAPH '16 Technical Paper, Anaheim, CA (volume and article not seen).

- **Link:** https://dgp.toronto.edu/~elf/JALISIG16.pdf
- **DOI:** https://doi.org/10.1145/2897824.2925984
- **Licence:** Publisher copyright (© 2016 owner/author(s), publication rights licensed to ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **JALI eases each mouth shape in over 120 ms to the start of the sound, holds to 75 percent of the sound, and lets go over 120 ms.** onset 120 ms before apex; hold to 75 percent of phoneme; decay 120 ms; lip protrusion 150 ms each way; after a pause 137 to 240 ms, after a vowel 127 to 188 ms. Who: rig rule set; onset ranges taken from Chandrasekaran 2009, decay from Ito et al. 2004. How: animation system.
- **Four hard limits: m b p must close the lips; f v must bring lower lip to upper teeth; s z sh ch j bring teeth close; other non nasal sounds must open the lips at some point.** rules. Who: not stated. How: animation system.
- **Lip-heavy sounds (oo, w, sh, zh, j, ch) start early, end late and take over their neighbours' lip shape, except m b p f v. Tongue-only sounds do not move the lips.** nine rules in all. Who: not stated. How: animation system.
- **Four animators preferred editing JALI curves 77% of the time. Hand-made animation was largely seen as equal.** 77 percent; 648 points against 20 for one word. Who: 3 professional animators and 1 student. How: editing task.

## Used in Aalma for

- `lips.ease_time`
- `lips.must_close`
- `with_the_lip_model.closure_wins`
