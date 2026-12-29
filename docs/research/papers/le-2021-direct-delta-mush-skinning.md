# Direct Delta Mush Skinning Compression with Continuous Examples

Le BH, Villeneuve K, Gonzalez-Ochoa C (2021). Direct Delta Mush Skinning Compression with Continuous Examples. ACM Transactions on Graphics, 40(4), 13 pages.

- **Link:** https://media.contentapi.ea.com/content/dam/ea/seed/presentations/ddm-compression-with-continuous-examples.pdf
- **DOI:** https://doi.org/10.1145/3450626.3459779
- **Licence:** Publisher copyright (© 2021 Association for Computing Machinery). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **Compressed direct delta mush costs about the same as plain linear blending on a graphics card, and 2.4 times as much on a processor.** Ninja200: ours 0.79/283 ns, sparse LBS 0.81/116, dense LBS 0.83/189 (GPU/CPU ns per vertex). Who: 12,465 vertex character. How: GPU/CPU nanoseconds per vertex.
- **With 200 to 1,000 virtual bones the compressed delta mush stays within 0.073 to 0.250 cm RMS of the full method.** Generic200 0.250 cm; Generic500 0.130 cm; Generic1K 0.073 cm. Who: 13,694 vertex character, 8 bones per vertex. How: not stated.
- **Direct delta mush lessens collapse and swelling at joints but keeps volume on a twist only up to a point.** no number. Who: not stated. How: not stated.

## Keep in mind

- GPU/CPU nanoseconds per vertex, RTX 3090.
- RMS fitting error against the full method; suffix equals the number of virtual bones.

## Used in Aalma for

- `body-spec: rig_faults.live_correction`
