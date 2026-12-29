# Fast force-generation dynamics of human articulatory muscles

Takayuki Ito, Emi Z. Murano, Hiroaki Gomi (2004). Fast force-generation dynamics of human articulatory muscles. Journal of Applied Physiology 96:2318-2324.

- **Link:** https://www.psych.mcgill.ca/labs/mcl/pdf/Ito2004_JAP.pdf
- **DOI:** https://doi.org/10.1152/japplphysiol.01048.2003
- **Licence:** Publisher copyright (2004 American Physiological Society). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Upper lip ring muscle force behaves like a slightly underdamped second-order system near 6 Hz with a pure delay of about 15 ms.** natural frequency 6.10 (0.49) Hz; damping ratio 0.714 (0.036); time delay 14.52 (1.25) ms; cutoff frequency 6.04 (0.61) Hz. Who: n=8 per lip muscle, healthy adults, Japan (ages not stated). How: Living muscle; 300 microsecond electrical pulses at 3 to 4 times sensory threshold; force measured; table columns NF, DR, TD, CF, n.
- **Lower lip ring muscle has nearly the same dynamics as the upper.** natural frequency 6.05 (0.46) Hz; damping ratio 0.682 (0.090); time delay 15.55 (1.52) ms; cutoff 6.26 (0.93) Hz. Who: n=8 per lip muscle, healthy adults, Japan (ages not stated). How: Same as above, orbicularis oris inferior.
- **Lip muscle twitch force starts about 10 ms after the pulse and peaks at 50 ms.** rise at 10 ms, peak at 50 ms after stimulation. Who: n=8 study; description of the lip twitch response. How: Electrical pulse, force transducer on lip.
- **When fitted on voluntary contractions the lip system looks much slower and the fit is unstable between people.** upper lip natural frequency 10.94 (9.04) Hz, damping ratio 2.63 (2.34), delay 22.61 (6.58) ms, cutoff 2.91 (2.11) Hz; lower lip cutoff 1.59 (0.76) Hz, damping 8.71 (8.17). Who: n=9. How: Voluntary force contraction, EMG in, force out.

## Keep in mind

- Hz, SD among 8 living subjects, electrical stimulation.
- Hz, SD among 8 subjects.
- Electrical stimulation, not a natural movement.
- 9 subjects. Lower lip row: 20.94 (15.62) Hz, 8.71 (8.17), 17.33 (8.53) ms, 1.59 (0.76) Hz. 'Slower' refers to the cutoff; the fitted natural frequency is higher, with a much larger damping ratio.

## Used in Aalma for

- `physics-spec: lips.muscle_filter`
- `physics-spec: lips.muscle_settle_time`
- `physics-spec: with_the_lip_model.lip_model_is_slower_than_lip_muscle`
- `physics-spec: lips.twitch`
