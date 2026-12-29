# The Natural Statistics of Audiovisual Speech

Chandramouli Chandrasekaran, Andrea Trubanova, Sebastien Stillittano, Alice Caplier, Asif A. Ghazanfar (2009). The Natural Statistics of Audiovisual Speech. PLoS Computational Biology 5(7):e1000436.

- **Link:** https://pmc.ncbi.nlm.nih.gov/articles/PMC2700967
- **DOI:** https://doi.org/10.1371/journal.pcbi.1000436
- **Licence:** CC BY. It allows copying with credit. The paper is not saved here, because this machine could not download it.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Mouth opening area in running speech pulses mostly 2 to 7 times a second, in step with loudness.** 2 to 7 Hz; mean correlation of mouth area and envelope 0.45 (SD = 0.1). Who: 20 speakers GRID (British English), Wisconsin X-ray microbeam speakers (American), 2 French speakers. How: 25 fps video; lip markers 146 Hz.
- **When a word starts with a lip consonant, the mouth begins closing well before the voice.** half open to sound: /p/ 195 +/- 60 ms, /m/ 137 +/- 64 ms, /b/ 205 +/- 69 ms, /f/ 240 +/- 38 ms. Who: 27 to 33 speakers per sound. How: X-ray microbeam, words after a pause.
- **Between vowels the lead is shorter and very steady.** /p/ 127 +/- 21 ms, /m/ 129 +/- 19 ms, /b/ 128 +/- 20 ms, /f/ 188 +/- 29 ms. Who: 18 to 22 speakers. How: vowel consonant vowel.

## Keep in mind

- 2-7 Hz seen in the Abstract. 0.45 is the GRID corpus (n = 20); a second corpus (x-ray) gave 0.278 (SD 0.05).
- /b/ 128±20 and /f/ 188±29 match. SD not labelled again at this line.

## Used in Aalma for

- `lips.smoothing_loss`
- `lips.ease_time`
- `lips.sync`
