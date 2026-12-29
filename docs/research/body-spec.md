# Aalma body spec

`body-spec.json` holds measured sizes, joints, resting poses, movement, skin, clothing and rig facts for a woman from the waist up. It sits beside `motion-spec.json` (timing of face and head) and `physics-spec.json` (how parts answer to force).

**All parts are in:** 173 values and 6 sharing rules, from 209 sources.

## How to read it

- **use:** the value, with its unit. **variation:** the spread; draw from it, not only the middle.
- **status:** `measured`, `paper_suggestion` (a setting or rule in the source) or `derived` (worked out here, working shown).
- **studies_disagree** and **limits:** the other findings, and who was measured.
- **keep_in_mind** on a source: what its second reading showed.

## Sizes and joints

| Question | Value | Name in the file |
|---|---|---|
| Head against shoulders | shoulders 2.0 head heights wide over the muscles, 1.7 bone to bone | `proportions.shoulders_over_head_height` |
| Head size | 218 mm chin to crown, 147 wide, 190 deep; body 7.5 heads tall | `proportions.head_height` |
| Neck length | 80 mm from chin level to the breastbone notch, 0.37 of head height | `proportions.neck_front_length` |
| Neck width | about 0.74 of head width | `proportions.neck_width_over_head_width` |
| Hand against face | hand 0.83 of head height; 1.6 times chin to nose root; 0.58 of face width across the knuckles | `proportions.hand_over_head_height` |
| End joint for each degree of middle joint | index 0.32, middle 0.36, ring 0.16, little 0.25 | `hand.end_joint_follows_middle` |
| Resting finger bend, base / middle / end | index 27/26/10, middle 32/27/10, ring 24/32/8, little 29/34/12 | `hand.rest_pose` |
| Forearm roll along the skin, elbow to wrist | 0, 0.17, 0.30, 0.45, 0.56, 0.62, 0.77, 0.86, the rest at the wrist | `forearm.roll_share` |
| Shoulder to arm | under 30 degrees 3.7 to 1 (SD 2.2), whole raise 2.2 to 1 | `shoulder.arm_to_blade_ratio` |
| Collarbone in a full raise | lifts 6, swings back 16, rolls back 31 degrees | `shoulder.collarbone_in_full_raise` |
| Back curves | standing 32 upper, 35 low; relaxed sitting 38.5 upper, low back flat or reversed | `spine.curves_standing` |
| Chest turn from the spine | 30 degrees one way; almost none from the low back | `spine.chest_turn_one_way` |

## Gestures and life

| Question | Value | Name in the file |
|---|---|---|
| Gestures a minute | 22 telling a story, 23 to 25 for TV hosts; people run from none to three times the mean | `gesture.per_minute` |
| Getting ready, stroke, hold, back | 0.45 s; middle value 0.42 s; mean 0.54 s; 0.48 to 0.62 s after pointing | `gesture.get_ready_time` and next |
| Lead before the word | hand 0.64 s, stroke 0.19 s, both SD about 0.6 s | `gesture.hand_starts_before_word` |
| Resting places | lap or furniture, clasped or folded in front, at the sides, on the own body. No shares found | `gesture.rest_places` |
| Standing changes | a small one about every 20 s; at a desk 21 fidgets and 3 weight shifts an hour | `posture.shift_every_standing` |
| Sitting changes | about 10 an hour, doubling over the hour | `posture.sitting_shifts` |
| Quiet breath | 15 to 17 a minute, using 11 to 18% of the chest's reach | `breath.quiet_share_of_deep` |
| Laugh | shoulders shake 3.5 to 6 times a second, body rocks about once a second | `breath.laugh` |
| Hand held in the air | slow drift at 1 to 3.5 Hz carries most of the size; the shake is 7 to 8 Hz | `arm.hand_tremor` |
| Arm springs | shoulder 3.1 to 3.6 Hz, elbow under 3, wrist 2.4 to 2.9 | `arm.shoulder_spring` and next |

## Skin, clothes and rig

| Question | Value | Name in the file |
|---|---|---|
| Room a jacket back needs | arms forward: 16% wider at the blades, 34% at the armpits | `skin_over_joints.upper_back_widens` |
| Elbow at 90 degrees | front skin 41% shorter, back 44% longer | `skin_over_joints.elbow_stretch` |
| Skin on the shoulder blade | the blade slides 30 to 70 mm under it, arms down to up | `skin_over_joints.shoulder_blade_slides_under` |
| Biceps | gets longer or shorter with the bend, no thicker without effort | `skin_over_joints.biceps_length` |
| Suiting | 166 to 250 g/m2, 0.41 mm thick in one sample | `clothes.suiting_example` |
| Cloth on cloth | sliding friction 0.5 to 0.7, from bandages | `clothes.friction_cloth_on_cloth` |
| Cloth solver | 30 small steps of one pass beat one step of 30 passes at the same cost | `clothes.solver_steps` |
| Sleeve folds | follow the nearest joint, mostly on the inner elbow | `clothes.folds_follow_nearest_joint` |
| Forearm and elbow collapse | spread the turn over extra joints; turn first, then bend | `rig_faults.twist`, `rig_faults.bend` |
| Point turns on a rig | averaging turns as quaternions beat the older way | `rig_faults.blobs_turn_wrongly` |
| Open body models for commercial use | MHR and Anny, both Apache 2.0 | `rigs.models` |

## What viewers notice

- **Frozen hands** were liked least of eight kinds; smoothed hands did as well as true ones.
- **Shaking hands:** the smallest shake tested already looked less natural.
- **Late gestures:** 0.2 s late lost to 0.2 s early in all 8 sentences. Studies disagree on 0.5 s.
- **Hands opened wider than recorded** was the worst edit; smaller gestures hurt more than bigger ones.
- **Real motion** scored only 63 to 72 of 100 for looking human on a plain figure.

## Sharing rules

They sit under `how_parts_share`: talk owns the hands, one raise moves three parts, roll starts at the elbow, one breath for voice and body, drift not shake, cloth follows and never leads.

## Looked for and not found

- How long hands stay in each resting place, and the share of ordinary talk with hands at rest.
- Going back to rest after a spontaneous gesture, in seconds.
- A printed neck length for women, and any upper-body size for Tanzanian women.
- Measured gestures of Swahili speakers.
- Collarbone movement under 30 degrees of arm raise, and the height and time of a shrug.
- How far the shoulders and collarbones travel with each breath in women, in millimetres, and the lag between chest and belly.
- Sway of the head or shoulders in millimetres while standing in talk.
- Hand tremor and drift in millimetres.
- How a standing woman's arms swing when her body shifts, and how an arm drops when let go.
- How the neck muscles show under the skin as the head turns.
- Biceps shape by elbow angle in effort, and forearm skin roll in degrees on living people.
- Friction and damping of suiting, and of suiting on a shirt.
- The share each twist joint takes in any published rig.
- Spine and low back ranges for women alone, waist breadth, and neck joint places.
- The licences of BEAT2, Embody 3D and ZeroEGGS were not opened.
