# THEval. Evaluation Framework for Talking Head Video Generation

Nabyl Quignon, Baptiste Chopin, Yaohui Wang, Antitza Dantcheva (2025). THEval. Evaluation Framework for Talking Head Video Generation. arXiv 2511.04520 (year from the arXiv number).

- **Link:** https://arxiv.org/pdf/2511.04520v2
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Across 17 video systems, head motion and mouth image quality tracked human realism votes; lip sync scores did not reliably.** rank correlation with human votes: mouth visual quality 0.765, head motion dynamics 0.763 (both p < 0.001); lip dynamics 0.414 (p 0.088); lip-sync 0.404 (p 0.097); LSE-C -0.164; LSE-D -0.269. Who: 3,519 ratings, 17 models; number of raters not reported. How: paired choice, which looks more realistic.

## Keep in mind

- Spearman; all six values match. LSE-C p 0.530, LSE-D p 0.297. Votes were which of two videos looks more realistic, 17 models.

## Used in Aalma for

- Background only. No value in `motion-spec.json` or `physics-spec.json` rests on it.
