# Modulation transfer functions for audiovisual speech

Nicolai F. Pedersen, Torsten Dau, Lars Kai Hansen, Jens Hjortkjær (2022). Modulation transfer functions for audiovisual speech. PLOS Computational Biology (from the DOI).

- **Link:** https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9295967/
- **DOI:** https://doi.org/10.1371/journal.pcbi.1010273
- **Licence:** Not stated in the page text seen. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Mouth opening follows speech around 3 to 4 Hz while whole face and head motion follows it more slowly at 1 to 2 Hz.** 3 to 4 Hz mouth; 1 to 2 Hz face and head; nothing useful above 8 Hz at 25 fps. Who: about 4,000 speakers (LRS3) and 34 (GRID). How: 25 fps, 3D landmarks low passed at 8 Hz.
- **The authors low passed 25 fps face landmarks at 8 Hz, treating faster change as noise.** 8 Hz at 25 fps. Who: as above. How: processing choice.

## Used in Aalma for

- `head.main_rhythm`
- `lips.smoothing_loss`
- `lips.smoothing_limit`
