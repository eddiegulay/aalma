# Interrelation between speech and facial gestures in emotional utterances: a single subject study

Busso C, Narayanan SS (2007). Interrelation between speech and facial gestures in emotional utterances: a single subject study. IEEE Transactions on Audio, Speech, and Language Processing 15(8):2331-2347.

- **Link:** https://msp.utdallas.edu/publications/Busso_2007_3.pdf
- **DOI:** https://doi.org/10.1109/TASL.2007.905145
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Happy and angry speech moves lips a third to a half more than neutral, brows over twice as much, and sad speech moves lips less.** neutral/sad/happy/angry: lips 4.69 3.68 6.24 6.94; eyebrow 0.05 0.07 0.12 0.12; upper 0.72 0.85 1.51 1.37; middle 0.92 0.90 1.43 1.52; lower 3.24 2.49 4.20 4.47; head deg 2.30 4.52 5.05 5.00. Who: 1 actress, 612 sentences, US English. How: motion capture markers, acted.
- **Sentence by sentence, face motion follows the speech sound closely, but the mapping changes from sentence to sentence.** sentence level MFCC r .76 to .90; one global mapping: head .12 to .16, brow .06 to .34, lips .46 to .55. Who: 1 actress, 612 sentences, US English. How: linear mapping from prosody and MFCC.

## Keep in mind

- Column order neutral, sad, happy, angry; all six rows match. One actress only. Only head has a stated unit (degrees); the other rows carry none.
- First four numbers are pitch and energy features, last four are MFCC.

## Used in Aalma for

- `brow.mood_multiplier`
- `lips.mood_multiplier`
- `with_the_lip_model.scale_not_add`
- `with_the_lip_model.one_owner`
