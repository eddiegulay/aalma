# MultiTalk: Enhancing 3D Talking Head Generation Across Languages with Multilingual Video Dataset

Sung-Bin K, Chae-Yeon L, Son G, Hyun-Bin O, Ju J, Nam S, Oh TH (2024). MultiTalk: Enhancing 3D Talking Head Generation Across Languages with Multilingual Video Dataset. arXiv:2406.14272v1 [cs.CV].

- **Link:** https://arxiv.org/html/2406.14272v1
- **Licence:** ArXiv.org perpetual non-exclusive license. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **An English-only speech encoder gave larger lip error than a multilingual one in all four languages tested. Swahili is not named in the paper text.** lip vertex error, English-only vs multilingual encoder: English 1.56 vs 1.16; Italian 1.34 vs 1.06; French 1.91 vs 1.39; Greek 1.37 vs 1.26 (table units x10^-4 mm); set has 20 languages, 423.2 h. Who: 20 languages, 294k clips. How: ablation of the speech encoder, rows (b) and (c) of Table 5.

## Keep in mind

- Column order in the paper is En, It, Fr, El. The unit x10^-4 mm is in the Table 3 caption, not Table 5. 20 languages and 423.2 h in Table 1.

## Used in Aalma for

- Background only. No value in `motion-spec.json` or `physics-spec.json` rests on it.
