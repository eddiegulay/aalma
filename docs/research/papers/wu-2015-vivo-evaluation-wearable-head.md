# In vivo evaluation of wearable head impact sensors

Lyndia C. Wu, Vaibhav Nangia, Kevin Bui, Bradley Hammoor, Mehmet Kurt, Fidel Hernandez, Calvin Kuo, David B. Camarillo (2015). In vivo evaluation of wearable head impact sensors. arXiv:1503.03948; published in Annals of Biomedical Engineering 44:1234-1245 (2016).

- **Link:** https://arxiv.org/pdf/1503.03948
- **DOI:** https://doi.org/10.1007/s10439-015-1423-3
- **Licence:** Not stated on the preprint; journal version copyright 2015 Biomedical Engineering Society. Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **A small sensor stuck to the skin behind one man's ear rang on the skull at about 24 Hz after a header.** AP translation: f 23.8 (2.3) Hz, damping ratio 0.27 (0.09), K 189.4 (46) N/m, C 0.67 (0.16) N.s/m, moving mass 8.5 (1.6) g; sagittal rotation: f 41.6 (5) Hz, damping ratio 0.20 (0.08). Who: n=1 living man, 26 years, Stanford USA. How: free response after 6 to 13 g soccer headers at 7 m/s, mouthguard as skull reference, spring-damper-mass fit per impact, stereo video 1000 fps.
- **Skin over the mastoid slid 2 to 4 mm relative to the skull at impact.** 2-4 mm (skin patch); 2-13 mm (skull cap). Who: n=1 living man, 26 years, Stanford USA. How: 16 headers, 6 to 13 g, earplug as skull reference, 1000 fps.

## Keep in mind

- ONE living person (man, 26), mild headers at 7 m/s ball speed, clenched teeth. Frequency is in Hz and agrees with sqrt(K/m)/2pi. The 8.5 g is sensor plus soft tissue, so bare skin would ring at another frequency.
- One living person; sensor movement relative to the skull.

## Used in Aalma for

- `physics-spec: skin.wobble_frequency`
- `physics-spec: skin.wobble_damping_ratio`
- `physics-spec: skin.wobble_settle_time`
