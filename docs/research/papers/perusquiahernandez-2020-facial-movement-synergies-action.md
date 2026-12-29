# Facial movement synergies and Action Unit detection from distal wearable Electromyography and Computer Vision

Monica Perusquia-Hernandez, Felix Dollack, Chun Kwang Tan, Shushi Namba, Saho Ayabe-Kanamura, Kenji Suzuki (2020). Facial movement synergies and Action Unit detection from distal wearable Electromyography and Computer Vision. arXiv:2008.08791 (preprint).

- **Link:** https://arxiv.org/pdf/2008.08791
- **Licence:** Not stated on the text read. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Muscle signal leads what video software can detect by hundreds of milliseconds.** 374 ms mean, median 450 ms, SD 366 ms; 230 ms from proximal electrodes in an earlier study. Who: n=41 (19 female), 25.03 years (SD 3.83). How: Electrodes at the side of the face, smiles, computer vision labels.
- **Cheek raiser and lip corners start almost together in a smile. By eye, the cheek raiser came first more often; video software found the reverse.** together about 90% of the time (human coded); cheek raiser first above 80% in spontaneous and above 60% in posed smiles where both occurred. Who: n=41. How: EMG with source separation vs computer vision.

## Keep in mind

- The 230 ms is cited from an earlier study. The reason the paper gives is only that EMG comes before skin displacement; 'mostly because small motion is not yet detectable' was not found in the text.

## Used in Aalma for

- `physics-spec: muscles.pull_to_skin_delay`
- `physics-spec: muscles.smile_and_eye_ring_together`
