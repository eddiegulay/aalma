# Building Accurate Physics-based Face Models from Data

Petr Kadlecek, Ladislav Kavan (2019). Building Accurate Physics-based Face Models from Data. Proc. ACM Comput. Graph. Interact. Tech. 2(2), Article 15, 15 pages.

- **Link:** https://users.cs.utah.edu/~ladislav/kadlecek19building/kadlecek19building.pdf
- **DOI:** https://doi.org/10.1145/3340256
- **Licence:** Publisher copyright (owner/author(s), publication rights licensed to ACM). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A face model fitted to one person's scans in several head tilts gave stiffness lowest in the cheeks.** Young's modulus 14.5 to 89.3 kPa, average 68.2 kPa; with one stiffness everywhere the face-down simulation was up to 13 mm away from the real scan. Who: scan based face model. How: quasi-static, 21k tetrahedra, 25 iterations, 20 minutes.

## Used in Aalma for

- `physics-spec: skin.stiffness_by_region`
