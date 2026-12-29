# A Model of the Upper Extremity for Simulating Musculoskeletal Surgery and Analyzing Neuromuscular Control

Holzbaur KRS, Murray WM, Delp SL (2005). A Model of the Upper Extremity for Simulating Musculoskeletal Surgery and Analyzing Neuromuscular Control. Annals of Biomedical Engineering, 33(6), 829-840.

- **Link:** https://scispace.com/pdf/a-model-of-the-upper-extremity-for-simulating-tezm7lpe49.pdf
- **DOI:** https://doi.org/10.1007/s10439-005-3320-7
- **Licence:** Publisher copyright (© 2005 Biomedical Engineering Society). Citation and link only.
- **Read:** Full text open; read for the numbers below.

## What was measured, and on whom

- **The classic OpenSim arm model uses 15 degrees of freedom for shoulder, elbow, wrist, index finger and thumb.** 15 DoF; 3 shoulder; 4 thumb. Who: scaled to a 50th percentile male, 170 cm; no women. How: not stated.
- **The model elbow bends from straight to 130 degrees.** 0 to 130 degrees. Who: 50th percentile male model. How: not stated.
- **The model forearm turns 90 degrees each way.** 90 pronation to -90 supination. Who: 50th percentile male model. How: not stated.
- **The model wrist bends 70 degrees each way.** -70 extension to 70 flexion. Who: 50th percentile male model. How: not stated.
- **The model wrist tilts 10 degrees to the thumb side and 25 to the little finger side.** -10 radial to 25 ulnar. Who: 50th percentile male model. How: not stated.
- **In the model the collarbone and shoulder blade follow the height of the raised arm and nothing else.** coupled to humeral elevation only. Who: regression of de Groot and Brand; 50th percentile male. How: not stated.
- **The forearm turns about a line from the head of the radius at the elbow to the end of the ulna at the wrist.** axis definition. Who: not applicable (specification or model). How: not stated.

## Keep in mind

- model limit, not a measured human range.

## Used in Aalma for

- `body-spec: rigs.elbow_and_forearm`
- `body-spec: rigs.spine_and_shoulder`
- `body-spec: how_parts_share.one_raise_moves_three_parts`
