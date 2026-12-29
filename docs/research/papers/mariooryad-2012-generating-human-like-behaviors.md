# Generating Human-Like Behaviors Using Joint, Speech-Driven Models for Conversational Agents

Mariooryad S, Busso C (2012). Generating Human-Like Behaviors Using Joint, Speech-Driven Models for Conversational Agents. IEEE Transactions on Audio, Speech, and Language Processing 20(8):2329-2340.

- **Link:** https://msp.utdallas.edu/publications/Mariooryad_2012_2.pdf
- **DOI:** https://doi.org/10.1109/TASL.2012.2201476
- **Licence:** Publisher copyright (IEEE). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Removing head motion cut naturalness sharply.** 3.4 with recorded motion to 2.32 with no head motion. Who: 20 evaluators; five female speakers. How: animated face, 1 to 5 scale.
- **Brows and head driven together were preferred over the same parts driven separately, by a small margin.** joint chosen 57.6% (95% CI 54% to 61.2%); joint vs separate naturalness p < 0.0185; joint vs original not different (p > 0.2). Who: 20 evaluators. How: paired preference.
- **Generated head and brow motion followed speech more tightly than real motion did.** Correlation with speech, head: separate models 0.93 (0.059), joint 0.93 (0.093), real 0.78 (0.130); brow: 0.91, 0.89, real 0.71 (0.164). Who: five female speakers. How: canonical correlation, speaker dependent.

## Keep in mind

- Rating scale 0 to 5.
- Last two columns are speech with head, speech with brow. jDBN-3 row ends 0.93(0.093) 0.89(0.082); Original ends 0.78(0.130) 0.71(0.164).

## Used in Aalma for

- `head.size_viewers_prefer`
- `viewer.brow_and_head_together`
- `head.link_to_voice`
- `with_the_lip_model.head_from_model_scaled`
