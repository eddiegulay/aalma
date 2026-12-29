# NePHIM: A Neural Physics-Based Head-Hand Interaction Model

Nicolas Wagner, Ulrich Schwanecke, Mario Botsch (2025). NePHIM: A Neural Physics-Based Head-Hand Interaction Model. Computer Graphics Forum 44(2); preprint arXiv:2410.13503 (2024).

- **Link:** https://www.arxiv.org/pdf/2410.13503
- **DOI:** https://doi.org/10.1111/cgf.70045
- **Licence:** CC BY-NC 4.0 (journal version, Eurographics library); not stated on the preprint. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Faces whose skin deforms by physics when a hand touches them were picked as most natural for every clip.** most votes for all videos; percentages only in a chart; projective dynamics step 50 ms, 10 iterations, damping factor 0.01; 876 ms per frame simulated, 5.1 ms neural on GPU. Who: 53 participants, two universities. How: 5 random videos each, three variants, same colour rendering.

## Keep in mind

- 53 people voted. 876 ms is on a CPU (Threadripper PRO 3995WX); 5.1 ms on an RTX 3090, read from the GPU column.

## Used in Aalma for

- `physics-spec: methods.viewers_on_too_much`
