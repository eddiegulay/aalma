# Detecting Pulse from Head Motions in Video

Balakrishnan G, Durand F, Guttag J (2013). Detecting Pulse from Head Motions in Video. IEEE Conference on Computer Vision and Pattern Recognition (CVPR) 2013.

- **Link:** https://people.csail.mit.edu/balakg/cvpr2013_pulsepaper.pdf
- **DOI:** https://doi.org/10.1109/CVPR.2013.440
- **Licence:** Not stated. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **In ordinary front facing video of still people, other head movement is more than twice the size of the pulse movement, and both are well below one pixel.** RMS 0.27 (SD 0.07) pixels unfiltered; 0.11 (0.05) pixels at pulse frequency; ratio about 40%. Who: 18 people (7 female, 11 male). How: Sitting still, 1280 x 720 video at 30 fps, 70-90 s, band 0.75 to 5 Hz.

## Keep in mind

- Filtered row: 'was 0.11 (0.05) pixels'. The text says roughly 40% of other head motions within 0.75 to 5 Hz, so the 0.27 excludes slow sway below that band; larger slow head movement is not covered. Pixel values depend on that camera setup.

## Used in Aalma for

- `physics-spec: head.heartbeat`
