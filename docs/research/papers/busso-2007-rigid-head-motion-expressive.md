# Rigid Head Motion in Expressive Speech Animation: Analysis and Synthesis

Busso C, Deng Z, Grimm M, Neumann U, Narayanan S (2007). Rigid Head Motion in Expressive Speech Animation: Analysis and Synthesis. IEEE Transactions on Audio, Speech and Language Processing (preprint; year from the file name).

- **Link:** https://msp.utdallas.edu/publications/Busso_2007.pdf
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **In neutral acted speech head rotation varied with an SD of about 3.3 degrees on the largest axis and under 1 degree on the other two; emotion widened all three.** SD of sentence-mean-removed angle, degrees (Neutral, Sad, Happy, Angry): alpha 3.32, 4.76, 6.41, 5.56; beta 0.88, 3.23, 2.60, 3.67; gamma 0.81, 2.20, 2.32, 2.69. Who: 1 actress, 640 sentences in total. How: scripted sentences acted in four emotions, marker motion capture, 120 fps.
- **Average head rotation range per sentence in neutral speech was about 9.5 degrees on the largest axis and about 2.3 degrees on the others.** range, degrees (Neutral, Sad, Happy, Angry): alpha 9.54, 13.71, 17.74, 16.05; beta 2.31, 8.29, 6.14, 9.06; gamma 2.27, 6.52, 6.67, 8.21. Who: 1 actress, 640 sentences in total. How: scripted sentences acted in four emotions, marker motion capture, 120 fps.
- **Head speed was lowest in neutral speech and about twice as high in happy and angry speech.** velocity magnitude, degrees/sample, mean (Neutral, Sad, Happy, Angry): .08, 0.11, 0.15, 0.18; std .07, 0.10, 0.13, 0.15. Who: 1 actress, 640 sentences in total. How: scripted sentences acted in four emotions, marker motion capture, 120 fps.
- **Head motion and speech prosody (pitch and energy) are strongly linked.** first canonical correlation: neutral 0.74, sad 0.74, happy 0.71, angry 0.69. Who: 1 actress, 640 sentences in total. How: scripted sentences acted in four emotions, marker motion capture, 120 fps.
- **Raters scored faces with speech-driven head motion as more natural than the same faces with a fixed head in all four emotions, most clearly in neutral speech.** naturalness 1 robot-like to 5 human-like, mean (SD): neutral original 3.76 (0.90), synthesized 4.00 (0.79), fixed head 3.00 (1.06); sad 3.76, 3.12, 2.76; happy 3.71, 3.82, 3.35; angry 3.00, 3.71, 3.29. Who: 17 raters. How: 16 facial animations.
- **A fixed head looked less natural for neutral, sad and happy lines. Voice-driven head motion matched or beat the recording except in sad lines.** 1 robot-like to 5 human-like, original / synthesised / fixed: neutral 3.76 (0.90) / 4.00 (0.79) / 3.00 (1.06); sadness 3.76 / 3.12 / 2.76; happiness 3.71 / 3.82 / 3.35; anger 3.00 (1.00) / 3.71 / 3.29 (1.45). Who: 17 raters; one actress, 640 sentences. How: animated talking face.
- **Neutral speech used small head rotation; emotional speech used more on every axis.** Range in degrees (alpha, beta, gamma): neutral 9.54, 2.31, 2.27; sadness 13.71, 8.29, 6.52; happiness 17.74, 6.14, 6.67; anger 16.05, 9.06, 8.21. Speed in degrees/sample, mean (std): neutral 0.08 (0.07), sadness 0.11 (0.10), happiness 0.15 (0.13), anger 0.18 (0.15). Who: one actress, 640 sentences. How: motion capture.

## Keep in mind

- The paper does not say which of alpha, beta, gamma is pitch, yaw or roll in the text read.
- Unit is degrees per sample, so the frame rate is needed to convert to degrees per second.
- No test reported for each emotion. For anger the fixed head (3.29) scored above the original recording (3.00).

## Used in Aalma for

- `head.range_in_a_sentence`
- `head.speed_typical`
- `head.mood_multiplier`
- `head.size_viewers_prefer`
