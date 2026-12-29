# Aalma body spec

`body-spec.json` holds measured sizes, joints, resting poses and gestures for a woman from the waist up. It sits beside `motion-spec.json` (timing of face and head) and `physics-spec.json` (how parts answer to force).

**Ready now:** proportions, shoulder, elbow, forearm, wrist, hand, gesture (80 values). Spine, posture, breathing, skin and clothing, rigs and what viewers notice follow in the same file.

## How to read it

- **use:** the value, with its unit. **variation:** the spread; draw from it, not only the middle.
- **status:** `measured`, `paper_suggestion` (a setting in the source) or `derived` (worked out here, working shown).
- **studies_disagree** and **limits:** the other findings, and who was measured.

## Asked for first

| Question | Value | Name in the file |
|---|---|---|
| Head against shoulders | shoulders 2.0 head heights wide over the muscles, 1.7 bone to bone | `proportions.shoulders_over_head_height` |
| Head size | 218 mm chin to crown, 147 wide, 190 deep; body 7.5 heads tall | `proportions.head_height` |
| Neck length | 80 mm from chin level to the breastbone notch, 0.37 of head height | `proportions.neck_front_length` |
| Neck width | about 0.74 of head width | `proportions.neck_width_over_head_width` |
| Hand against face | hand 0.83 of head height; 1.6 times chin to nose root; 0.58 of face width across the knuckles | `proportions.hand_over_head_height` |
| Gestures a minute | 22 telling a story, 23 to 25 for TV hosts; people run from none to three times the mean | `gesture.per_minute` |
| Getting ready | 0.45 s before the stroke | `gesture.get_ready_time` |
| Stroke | mean 0.58 s, middle value 0.42 s | `gesture.stroke_time` |
| Hold | mean 0.54 s (SD 0.58) | `gesture.hold_time` |
| Going back | 0.48 to 0.62 s after pointing, about 1 s from face or glass to rest | `gesture.return_time` |
| Lead before the word | hand 0.64 s, stroke 0.19 s, both SD about 0.6 s | `gesture.hand_starts_before_word` |
| Resting places | lap or furniture, clasped or folded in front, at the sides, on the own body. No shares found | `gesture.rest_places` |
| End joint for each degree of middle joint | index 0.32, middle 0.36, ring 0.16, little 0.25 | `hand.end_joint_follows_middle` |
| Resting finger bend, base / middle / end | index 27/26/10, middle 32/27/10, ring 24/32/8, little 29/34/12 | `hand.rest_pose` |
| Forearm roll along the skin, elbow to wrist | 0, 0.17, 0.30, 0.45, 0.56, 0.62, 0.77, 0.86, the rest at the wrist | `forearm.roll_share` |
| Shoulder to arm | under 30 degrees 3.7 to 1 (SD 2.2), whole raise 2.2 to 1 | `shoulder.arm_to_blade_ratio` |
| Collarbone in a full raise | lifts 6, swings back 16, rolls back 31 degrees | `shoulder.collarbone_in_full_raise` |

## Looked for and not found so far

- How long hands stay in each resting place, and the share of ordinary talk with hands at rest.
- Going back to rest after a spontaneous gesture, in seconds.
- A printed neck length for women, and any upper-body size for Tanzanian women.
- Collarbone movement under 30 degrees of arm raise, and the height of a shrug.
- Measured gestures of Swahili speakers.
