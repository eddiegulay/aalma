# 3D Face Reconstruction with Dense Landmarks

Wood E, Baltrušaitis T, Hewitt C, Johnson M, Shen J, Milosavljević N, Wilde D, Garbin S, Raman C, Shotton J, Sharp T, Stojiljković I, Cashman T, Valentin J (2022). 3D Face Reconstruction with Dense Landmarks. arXiv:2204.02776 (year from the arXiv number).

- **Link:** https://ar5iv.labs.arxiv.org/html/2204.02776
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **More tracked points lower 3D face error, but the gain is small: 68 to 703 points cuts median error by 0.15 mm.** median/mean/std mm: 68 = 1.10/1.38/1.16; 320 = 1.00/1.24/1.02; 703 = 0.95/1.17/0.97. Who: NoW validation set. How: fitting a face model to landmarks in images.

## Keep in mind

- This is an ablation on the validation set. The headline single-view test figure is a different one (1.02 / 1.28 / 1.08).

## Used in Aalma for

- `points.landmark_error`
