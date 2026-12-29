# Model-Based Reproduction of Articulatory Trajectories for Consonant-Vowel Sequences

Peter Birkholz, Bernd J. Kroger, Christiane Neuschaefer-Rube (2011). Model-Based Reproduction of Articulatory Trajectories for Consonant-Vowel Sequences. IEEE Transactions on Audio, Speech, and Language Processing (accepted manuscript, copyright line 2010).

- **Link:** https://www.vocaltractlab.de/publications/birkholz-2011-ieee.pdf
- **Licence:** Publisher copyright. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A chain of 10 equal first order low pass stages gives bell shaped speed; low order chains give lopsided speed.** H(s) = 1/(1 + s tau)^N, N = 10; start values of tau 0.01 to 0.02 s; reaction time roughly 50 to 100 ms; mean error 0.024 cm and 0.034 cm. Who: 1 female German speaker. How: EMA 200 Hz, consonant vowel sequences.

## Used in Aalma for

- `easing.chained_filter`
