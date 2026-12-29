# Every setting

Written by `tools/settings.mjs` from [js/settings.js](../js/settings.js). Do not edit by hand.

Times are seconds, places metres, face shapes shares from 0 to 1. `[a, b]` means anywhere from a to b. "Our own" means nobody measured it for us: we set it by eye and kept it calm.

33 settings are the measured value, 33 are guided by one, 5 are calmer than one on purpose, and 273 are our own.

## ENERGY

| setting | value | from |
| --- | --- | --- |
| `calm` | 0.7 | our own |
| `concern` | 0.75 | our own |
| `warm` | 1 | our own |
| `happy` | 1.2 | our own |

## VIEW

| setting | value | from |
| --- | --- | --- |
| `close.eye` | [0, 1.664, 1] | our own |
| `close.look` | 1.664 | our own |
| `close.fov` | 18.5 | our own |
| `waist.eye` | [0, 1.645, 2.62] | our own |
| `waist.look` | 1.418 | our own |
| `waist.fov` | 19.9 | our own |

## TIMING

| setting | value | from |
| --- | --- | --- |
| `blink.close` | 0.042 | [motion](research/motion-spec.md) blink, close time: 0.0416 seconds |
| `blink.hold` | 0.073 | [motion](research/motion-spec.md) blink, closed time: 0.073 seconds |
| `blink.open` | 0.185 | [motion](research/motion-spec.md) blink, open time: 0.185 seconds |
| `blink.openCurve` | 9.3 | [motion](research/motion-spec.md) blink, open curve: {function:1 - exp(-k x),  x = share of opening time, k:9.3} shape |
| `blink.slow.close` | 0.06 | our own |
| `blink.slow.hold` | 0.12 | our own |
| `blink.slow.open` | 0.25 | our own |
| `blink.gapTalking` | [1.95, 0.7] | [motion](research/motion-spec.md) blink, gap talking: {distribution:lognormal, mu:0.44, sigma:0.89, median_s:1.55, mean_s:2.31} seconds. **Ours is calmer on purpose** |
| `blink.gapQuiet` | [0.865, 0.89] | [motion](research/motion-spec.md) blink, gap quiet: {distribution:lognormal, mu:0.865, sigma:0.89, median_s:2.38, mean_s:3.53} seconds |
| `blink.gapMost` | 9 | our own |
| `blink.gapAtLeast` | 1.2 | our own |
| `blink.depth` | [0.86, 1] | our own |
| `blink.slowShareQuiet` | 0.12 | our own |
| `blink.slowShareAtEnd` | 0.15 | our own |
| `blink.withLook` | [[10, 0.875], [6, 0.55], [3, 0.2]] | [motion](research/motion-spec.md) blink, with gaze shift: {share_over_10_deg:0.875, share_over_33_deg:0.97} share. Ours is guided by it, not equal |
| `blink.beforeSmileEnds` | 0.7 | our own |
| `eyes.jump` | 0.0247 | [motion](research/motion-spec.md) eyes, jump time: {base_s:0.0247, per_degree_s:0.0028} seconds |
| `eyes.jumpPerDegree` | 0.0028 | [motion](research/motion-spec.md) eyes, jump time: {base_s:0.0247, per_degree_s:0.0028} seconds |
| `eyes.rest` | [0.8, 2.2] | [motion](research/motion-spec.md) eyes, stay on one part: {most_parts_s:1, nose_forehead_s:0.5} seconds, at most. Ours is guided by it, not equal |
| `eyes.spots` | [[-1.3, 0.3], [1.3, 0.3], [0, -1.8]] | our own |
| `eyes.drift` | 0.25 | our own |
| `eyes.awayFor` | [0.9, 1.6] | [motion](research/motion-spec.md) eyes, away time listening: 1.14 seconds. Ours is guided by it, not equal |
| `eyes.awaySizeQuiet` | [4, 8] | our own |
| `eyes.awayShareQuiet` | 0.16 | our own |
| `eyes.startAwayShare` | 0.73 | [motion](research/motion-spec.md) eyes, away at turn start: {share_of_turns:0.731, starts_before_speech_s:1.03, starts_sd:0.39, back_after_speech_starts_s:1.27, back_sd:0 seconds, share |
| `eyes.startAwayIfLongerThan` | 2.4 | our own |
| `eyes.startAwaySize` | [5, 11] | our own |
| `eyes.startBack` | [0.8, 1.7] | our own |
| `eyes.startWays` | [0.21, 0.3] | our own |
| `eyes.talkAwayFirst` | [2.8, 4.2] | our own |
| `eyes.talkAwayEvery` | [3.2, 5.2] | [motion](research/motion-spec.md) eyes, away every talking: 4.75 seconds between look-aways. Ours is guided by it, not equal |
| `eyes.talkAwayFor` | [1.2, 2.2] | [motion](research/motion-spec.md) eyes, away time talking: 1.96 seconds. Ours is guided by it, not equal |
| `eyes.talkAwaySize` | [6, 13] | [motion](research/motion-spec.md) eyes, away angle: [0, 15] degrees, evenly spread. Ours is guided by it, not equal |
| `eyes.talkWays` | [0.14, 0.29] | our own |
| `eyes.backBeforeEnd` | [1.9, 2.6] | [motion](research/motion-spec.md) eyes, back before turn end: 2.41 seconds before the last word ends. Ours is guided by it, not equal |
| `eyes.headFollows` | [0.25, 0.13] | [motion](research/motion-spec.md) eyes, head share: {sideways:0.23, up_down:0.11} share of the look. Ours is guided by it, not equal |
| `eyes.headFollowTime` | 0.45 | our own |
| `eyes.lidWithEye` | 0.34 | our own |
| `eyes.lidPlay` | 0.2 | our own |
| `head.weight` | [8, 10.7, 6.2] | our own |
| `head.settle` | 0.8 | our own |
| `head.glide` | 2.6 | our own |
| `head.glideTilt` | 0.62 | our own |
| `head.glideTiltLater` | 0.32 | our own |
| `head.wordsApart` | 1.15 | our own |
| `head.nod.size` | [2.6, 4.2] | [motion](research/motion-spec.md) head, nod size: 4.05 degrees, start to lowest. Ours is guided by it, not equal |
| `head.nod.up` | [0.38, 0.48] | [motion](research/motion-spec.md) head, nod time: {single_down_s:0.33, single_down_sd:0.105, single_up_s:0.511, single_up_sd:0.29, repeated_s:[1.2, 1.23]} seconds. **Ours is calmer on purpose** |
| `head.nod.hold` | 0.06 | our own |
| `head.nod.down` | [0.56, 0.76] | our own |
| `head.nod.after` | 0.1 | [motion](research/motion-spec.md) head, nod place in word: {start:0.007, fastest_down:0.326, lowest:0.626, sd:0.66} share of the word. Ours is guided by it, not equal |
| `head.rest.over` | [1.1, 1.6] | our own |
| `head.rest.turn` | 2.8 | our own |
| `head.rest.nod` | [-1.2, 1.1] | our own |
| `head.rest.tilt` | 1.8 | our own |
| `head.restEveryQuiet` | [4, 8] | our own |
| `head.fromVoice` | 0.4 | our own |
| `head.phraseEnd.share` | 0.26 | our own |
| `head.phraseEnd.size` | [2.6, 3.8] | our own |
| `head.phraseEnd.up` | [0.36, 0.46] | our own |
| `head.phraseEnd.down` | [0.52, 0.7] | our own |
| `head.phraseEnd.again` | 0.34 | our own |
| `head.phraseEnd.more` | 0.08 | our own |
| `head.phraseEnd.next` | 0.55 | our own |
| `head.phraseEnd.fade` | 0.85 | our own |
| `moments.still` | 0.34 | [body](research/body-spec.md) gesture, per minute: {telling_a_story:22, tv_host:[22.5, 25.3]} gestures a minute. **Ours is calmer on purpose** |
| `moments.hand` | 0.92 | our own |
| `moments.together` | 0.45 | our own |
| `moments.faceAlone` | 0.55 | our own |
| `moments.nod` | 0.06 | our own |
| `moments.brow` | 0.54 | our own |
| `moments.headWithBrow` | 0.35 | our own |
| `moments.bothOnBest` | 0.2 | our own |
| `brow.lift` | [0.42, 0.6] | our own |
| `brow.up` | [0.3, 0.38] | [motion](research/motion-spec.md) brow, rise time: 0.27 seconds. **Ours is calmer on purpose** |
| `brow.hold` | [0.16, 0.28] | our own |
| `brow.down` | [0.5, 0.7] | [motion](research/motion-spec.md) brow, fall time: {watching_clips_s:[1, 1]} seconds. Ours is guided by it, not equal |
| `brow.after` | 0.06 | our own |
| `brow.inner` | 0.8 | our own |
| `brow.otherSide` | [0.74, 0.92] | [motion](research/motion-spec.md) brow, two sides: {left_over_right:1.3} ratio. Ours is guided by it, not equal |
| `brow.lids` | 0.3 | our own |
| `brow.gather` | [0.2, 0.26] | our own |
| `smile.rest.calm` | 0.1 | our own |
| `smile.rest.warm` | 0.3 | our own |
| `smile.rest.happy` | 0.5 | our own |
| `smile.rest.concern` | 0 | our own |
| `smile.whileTalking` | 0.45 | our own |
| `smile.swell` | 0.3 | our own |
| `smile.otherSide` | 0.92 | [motion](research/motion-spec.md) smile, two sides: {size_ratio_left_right:1.04, time_gap_s:0.169, time_gap_sd:0.163} ratio, seconds without sign. Ours is guided by it, not equal |
| `smile.bout.calm` | [0.14, 0.22] | our own |
| `smile.bout.warm` | [0.36, 0.54] | our own |
| `smile.bout.happy` | [0.55, 0.8] | our own |
| `smile.bout.concern` | [0, 0] | our own |
| `smile.up` | [0.6, 1] | [motion](research/motion-spec.md) smile, rise time: {whole_s:0.93, sd:0.55, main_part_s:[0.52, 0.67]} seconds. Ours is guided by it, not equal |
| `smile.hold` | [0.5, 1.3] | [motion](research/motion-spec.md) smile, hold time: 2.97 seconds. Ours is guided by it, not equal |
| `smile.down` | [1.1, 1.8] | [motion](research/motion-spec.md) smile, fall time: 1.1 seconds. Ours is guided by it, not equal |
| `smile.beforeWords` | 0.5 | [motion](research/motion-spec.md) smile, start before words: 0.9 seconds before the words, when it starts first. Ours is guided by it, not equal |
| `smile.atPause` | 0.4 | our own |
| `smile.apart` | 3 | our own |
| `smile.quietEvery` | [9, 18] | our own |
| `ease.mouthSmile` | 0.07 | our own |
| `ease.mouthDimple` | 0.095 | our own |
| `ease.cheekSquint` | 0.075 | our own |
| `ease.eyeSquint` | 0.08 | our own |
| `ease.noseSneer` | 0.1 | our own |
| `ease.mouthFrown` | 0.09 | our own |
| `ease.browInnerUp` | 0.07 | our own |
| `ease.browOuterUp` | 0.105 | our own |
| `ease.browDown` | 0.085 | our own |
| `ease.eyeWide` | 0.08 | our own |
| `ease.cheekPuff` | 0.08 | our own |
| `ease.shoulder` | 0.14 | our own |
| `breath.in` | 0.58 | [motion](research/motion-spec.md) breath, talk in: 0.58 seconds |
| `breath.before` | 0.6 | our own |
| `breath.out` | 0.3 | our own |
| `breath.quiet` | 3.8 | [motion](research/motion-spec.md) breath, quiet in out: {in_s:1.6, out_s:2.2} seconds, medians |
| `breath.quietDepth` | [0.12, 0.62] | our own |
| `neck.nod` | 0.3 | [motion](research/motion-spec.md) neck, nod split: {top_joints:0.21, lower_neck:0.79} share of the nod. Ours is guided by it, not equal |
| `neck.turn` | 0.73 | [motion](research/motion-spec.md) neck, turn split: {top_joints:0.73, lower_neck:0.27} share of the turn |
| `neck.tilt` | 0.3 | [motion](research/motion-spec.md) neck, tilt split: {top_joints:0.16, lower_neck:0.84} share of the tilt. Ours is guided by it, not equal |
| `hands.apart` | 2.7 | our own |
| `hands.before` | [-0.05, 0.14] | [body](research/body-spec.md) gesture, stroke starts before word: {mean:0.19} seconds. Ours is guided by it, not equal |
| `hands.up` | [0.74, 0.98] | [body](research/body-spec.md) gesture, get ready time: {measured_gap_before_stroke:0.45, inside_a_run:0.4, from_rest:0.8} seconds. Ours is guided by it, not equal |
| `hands.hold` | [0.15, 1] | [body](research/body-spec.md) gesture, hold time: {mean:0.54} seconds. Ours is guided by it, not equal |
| `hands.down` | [0.9, 1.15] | [body](research/body-spec.md) gesture, return time: {from:0.48, to:0.62} seconds, hand back after pointing. Ours is guided by it, not equal |
| `hands.size` | 0.9 | our own |
| `hands.both` | 0.26 | [body](research/body-spec.md) gesture, hands used: {two_hands:[0.24, 0.34], left_of_one_handed:[0.25, 0.39]} share |
| `hands.right` | 0.68 | [body](research/body-spec.md) gesture, hands used: {two_hands:[0.24, 0.34], left_of_one_handed:[0.25, 0.39]} share |
| `hands.kinds` | [0.46, 0.26, 0.14, 0.14] | [body](research/body-spec.md) gesture, kinds in chat: {beat:0.53, picture_like:0.23, pointing_in_space:0.11, pointing:0.11, metaphor:0.02} share. Ours is guided by it, not equal |
| `hands.weak` | 0.45 | our own |
| `hands.drift` | 0.0007 | our own |
| `hands.lag` | [0.06, 0.2] | our own |
| `hands.less` | [0.8, 0.97] | our own |
| `hands.vary.at` | 0.014 | our own |
| `hands.vary.to` | 0.14 | our own |
| `hands.vary.curl` | 0.1 | our own |
| `hands.vary.spread` | 0.03 | our own |
| `body.chestFollows` | [0.1, 0.24, 0.2] | [motion](research/motion-spec.md) body, joins turn: {from_deg:45, later_s:0.55} degrees, seconds. Ours is guided by it, not equal |
| `body.later` | 0.7 | our own |
| `body.shoulderOnWord` | 0.15 | our own |
| `body.lean` | 1.3 | our own |
| `body.sway` | 1.8 | our own |
| `posture.every` | 20 | [body](research/body-spec.md) posture, shift every standing: 20 seconds between posture changes |
| `posture.least` | 6 | our own |
| `posture.most` | 48 | our own |
| `posture.first` | [5, 11] | our own |
| `posture.patience` | 8 | our own |
| `posture.takes` | [1.9, 2.9] | our own |
| `posture.shift` | 0.017 | our own |
| `posture.drop` | 0.002 | our own |
| `posture.head` | 0.55 | our own |
| `posture.tilt` | 0.016 | our own |
| `posture.hipTilt` | 0.03 | our own |
| `posture.turn` | 0.02 | our own |
| `posture.nod` | 0.008 | our own |
| `posture.sway` | 0.0022 | [body](research/body-spec.md) posture, standing sway: {balance_point_rms:3.5, balance_point_speed:9.2} millimetres; millimetres a second. Ours is guided by it, not equal |
| `posture.swayTalking` | 0.7 | our own |
| `lipsByMood` | {calm:1, warm:1.06, happy:1.2, concern:0.86} | [motion](research/motion-spec.md) lips, mood multiplier: {neutral:1, sad:0.78, happy:1.33, angry:1.48} times neutral. **Ours is calmer on purpose** |
| `lipsByMood.calm` | 1 | our own |
| `lipsByMood.warm` | 1.06 | our own |
| `lipsByMood.happy` | 1.2 | our own |
| `lipsByMood.concern` | 0.86 | our own |
| `steady.lips` | 0.8 | our own |
| `steady.corners` | 1.5 | our own |
| `steady.brows` | 2.4 | our own |
| `steady.lids` | 2 | our own |
| `steady.head` | 6 | our own |
| `steady.chest` | 8 | our own |

## MOODS

| setting | value | from |
| --- | --- | --- |
| `calm.smile` | 0.1 | our own |
| `warm.smile` | 0.3 | our own |
| `warm.shapes.browInnerUp` | 0.06 | our own |
| `happy.smile` | 0.5 | our own |
| `happy.shapes.browOuterUpLeft` | 0.12 | our own |
| `happy.shapes.browOuterUpRight` | 0.1 | our own |
| `concern.smile` | 0 | our own |
| `concern.shapes.browInnerUp` | 0.42 | our own |
| `concern.shapes.browDownLeft` | 0.14 | our own |
| `concern.shapes.browDownRight` | 0.12 | our own |
| `concern.shapes.mouthFrownLeft` | 0.14 | our own |
| `concern.shapes.mouthFrownRight` | 0.14 | our own |
| `concern.shapes.eyeSquintLeft` | 0.08 | our own |
| `concern.shapes.eyeSquintRight` | 0.08 | our own |

## PHYSICS

| setting | value | from |
| --- | --- | --- |
| `step` | 0.0083 | our own |
| `most` | 0.1 | our own |
| `region` | {forehead:[22, 0.9, 0.15, 0.3], nose:[26, 1, 0, 0], brow:[22, 0.9, 0.3, 0.2], cheek:[13, 0.36, 1, 1], underEye:[15, 0.5, 0.7, 0.4], lips:[45, 1, 0, 0], round:[20, 0.6, 0.6, 0.5], chin:[30, 0.8, 0.5, 0.3], underChin:[15.7, 0.3, 0.8, 0.8], neck:[14, 0.6, 0.2, 0.4]} | [physics](research/physics-spec.md) skin, stiffness by region: {cheek:16.2, cheek_near_lip:16.3, below_cheekbone:27.1, chin:53, cheekbone:64.8} kPa, whole depth, pressed slowly. Ours is guided by it, not equal |
| `region.forehead` | [22, 0.9, 0.15, 0.3] | our own |
| `region.nose` | [26, 1, 0, 0] | our own |
| `region.brow` | [22, 0.9, 0.3, 0.2] | our own |
| `region.cheek` | [13, 0.36, 1, 1] | [physics](research/physics-spec.md) skin, wobble frequency: {jaw_side_relaxed:15.7, jaw_side_clenched:18.2, skin_over_bone:23.8} Hz. Ours is guided by it, not equal |
| `region.underEye` | [15, 0.5, 0.7, 0.4] | our own |
| `region.lips` | [45, 1, 0, 0] | our own |
| `region.round` | [20, 0.6, 0.6, 0.5] | our own |
| `region.chin` | [30, 0.8, 0.5, 0.3] | our own |
| `region.underChin` | [15.7, 0.3, 0.8, 0.8] | [physics](research/physics-spec.md) skin, wobble damping ratio: {jaw_side_relaxed:0.3, jaw_side_clenched:0.23, skin_over_bone:0.27} share of critical |
| `region.neck` | [14, 0.6, 0.2, 0.4] | our own |
| `sag` | 0.004 | [physics](research/physics-spec.md) skin, sag with tilt: {jaw_corner:0.07, cheekbone:0.042, mouth_corner:0.028, midline:0.008} millimetres for each degree the head tips, near upright |
| `link` | 0.35 | our own |
| `thick` | 0.013 | [physics](research/physics-spec.md) skin, thickness: {upper_eyelid:0.57, lower_eyelid:0.81, temple:1.13, jaw_corner:1.2, cheek:1.37, forehead:1.46, chin:1.61, nose millimetres. Ours is guided by it, not equal |
| `bulgeMost` | 0.0022 | our own |
| `slide` | 2 | our own |
| `light.from` | [0.1, 0.62, 0.78] | our own |
| `light.turn` | 1.5 | our own |
| `light.crease` | 55 | our own |
| `light.darkest` | 0.8 | our own |
| `light.brightest` | 1.13 | our own |
| `lids.radius` | 0.0125 | our own |
| `lips.stick` | 0.0009 | our own |
| `lips.let` | 0.045 | our own |
| `lips.spread` | 0.0055 | our own |
| `lips.press` | 0.35 | our own |
| `lips.reach` | 0.0045 | our own |
| `lips.upper` | 0.32 | our own |
| `lips.bySound` | {p:1, b:0.87, m:0.65} | [physics](research/physics-spec.md) lips, press by sound: {p:1, b:0.87, m:0.65} share of p |
| `lips.bySound.p` | 1 | our own |
| `lips.bySound.b` | 0.87 | our own |
| `lips.bySound.m` | 0.65 | our own |
| `smile.up` | 0.55 | our own |
| `smile.down` | 1.25 | our own |
| `smile.cheekLater` | 0.005 | [physics](research/physics-spec.md) muscles, smile and eye ring together: {share_of_people:1, within:0.005} share; seconds |
| `smile.lidLater` | 0.005 | [physics](research/physics-spec.md) muscles, smile and eye ring together: {share_of_people:1, within:0.005} share; seconds |
| `smile.otherSideLater` | 0.06 | our own |
| `smile.wobble` | 0.05 | our own |
| `smile.wobbles` | 0.78 | our own |
| `smile.corner` | 0.8 | our own |
| `smile.dimple` | 0.5 | our own |
| `smile.wide` | 0.55 | our own |
| `smile.cheek` | 1 | our own |
| `smile.lid` | 0.4 | our own |
| `smile.most` | 0.9 | our own |
| `against` | {frown:1.2, brow:0.5} | [physics](research/physics-spec.md) muscles, smile quiets frown: {lag:0.022, lasts:2} seconds. Ours is guided by it, not equal |
| `against.frown` | 1.2 | our own |
| `against.brow` | 0.5 | our own |
| `jaw.cheek` | [0.01, 0.008] | our own |
| `jaw.forward` | 0.24 | [physics](research/physics-spec.md) jaw, slides as it opens: 0.55 millimetres forward for each degree of opening. Ours is guided by it, not equal |
| `jaw.more` | 1.08 | our own |
| `jaw.fromLip` | 0.11 | our own |
| `jaw.lipLeft` | 0.74 | our own |
| `head.force` | 95 | our own |
| `head.most` | [0.3, 0.7, 0.26] | our own |

## CLOTH

| setting | value | from |
| --- | --- | --- |
| `step` | 0.0111 | our own |
| `gap` | 0.026 | our own |
| `sleeve` | 1 | our own |
| `chest` | 0.22 | our own |
| `lapel` | 0.12 | our own |
| `hem` | 0.85 | our own |
| `shirt` | 0.3 | our own |
| `firm` | 15 | our own |
| `free` | 2.3 | our own |
| `dampFirm` | 0.9 | our own |
| `dampFree` | 0.34 | our own |
| `link` | 0.55 | our own |
| `air` | 0.18 | our own |
| `hang` | 0.022 | our own |
| `most` | 0.028 | our own |
| `inside` | 0.0025 | our own |
| `fold` | 3.4 | our own |
| `always` | 0.13 | our own |

## JOINTS

| setting | value | from |
| --- | --- | --- |
| `spine.Pelvis` | [0, 0, 0] | our own |
| `spine.Spine` | [0.25, 0.05, 0.25] | our own |
| `spine.Spine1` | [0.6, 0.5, 0.6] | our own |
| `spine.Spine2` | [1, 1, 1] | our own |
| `pivots.chest` | [0, 1.3608, -0.0248] | our own |
| `pivots.neck` | [0, 1.5433, -0.0398] | our own |
| `pivots.head` | [0, 1.6255, -0.0184] | our own |
| `girdle.lift` | 0.05 | [body](research/body-spec.md) shoulder, collarbone per arm degree: {lifts:0.05, swings_back:0.13, rolls_back:0.26} degrees for each degree of raise |
| `girdle.back` | 0.13 | [body](research/body-spec.md) shoulder, collarbone per arm degree: {lifts:0.05, swings_back:0.13, rolls_back:0.26} degrees for each degree of raise |
| `girdle.blade` | [0.21, 0.286] | [body](research/body-spec.md) shoulder, arm to blade ratio: {whole_raise:2.2, under_30_deg:3.7, over_30_deg:2.5} degrees of arm-in-socket for each degree the shoulder blade turns up |
| `girdle.turnsAt` | 0.5236 | our own |
| `girdle.below` | 0.0337 | [body](research/body-spec.md) arm, shoulder centre below tip: 33.7 millimetres down the upper arm from the bony shoulder tip |
| `girdle.from` | [0.025, 1.502, 0.028] | our own |
| `girdle.hangs` | 0.15 | our own |
| `bladeShape.tall` | 0.136 | [body](research/body-spec.md) proportions, shoulder blade: {height:136, width:95} millimetres |
| `bladeShape.wide` | 0.095 | our own |
| `bladeShape.turnedIn` | 0.501 | [body](research/body-spec.md) shoulder, at rest: {blade_turned_up:9.4, blade_turned_in:28.7, blade_tipped_forward:7} degrees |
| `bladeShape.tipped` | 0.122 | our own |
| `bladeShape.turnedUp` | 0.164 | our own |
| `collarbone.length` | 0.11 | our own |
| `collarbone.raise` | 0.02 | our own |
| `collarbone.drop` | 0.5 | our own |
| `collarbone.breath` | 0.0035 | our own |
| `arm.straight` | 0.985 | our own |
| `arm.bent` | 2.618 | [body](research/body-spec.md) elbow, range: {bend:150, past_straight:4.7} degrees |
| `forearm.at` | [0, 0.14, 0.43, 0.71, 1] | our own |
| `forearm.share` | [0, 0.17, 0.45, 0.62, 0.86] | [body](research/body-spec.md) forearm, roll share: {place_from_elbow_to_wrist:[0, 0.14, 0.29, 0.43, 0.57, 0.71, 0.86, 1], skin_share_of_turn:[0, 0.17, 0.3, 0.45, share of the wrist's turn that the skin shows |
| `forearm.down` | 1.431 | [body](research/body-spec.md) forearm, range: {palm_down:82, palm_up:91} degrees from thumb up |
| `forearm.up` | 1.588 | [body](research/body-spec.md) forearm, range: {palm_down:82, palm_up:91} degrees from thumb up |
| `wrist.forward` | 1.292 | [body](research/body-spec.md) wrist, range: {forward:74, back:67} degrees |
| `wrist.back` | 1.169 | [body](research/body-spec.md) wrist, range: {forward:74, back:67} degrees |
| `finger.knuckle` | [1.42, 1.6, 1.15, 1.3] | our own |
| `finger.middle` | 1.6 | our own |
| `finger.end` | [0.32, 0.36, 0.16, 0.25] | [body](research/body-spec.md) hand, end joint follows middle: {index:0.32, middle:0.36, ring:0.16, little:0.25} degrees of end joint for each degree of middle joint |
| `finger.most` | [1.45, 1.8] | [body](research/body-spec.md) hand, range: {base:{index:84, middle:83, ring:84, little:83}, middle_joint:{index:104, middle:107, ring:107, little:104}, e degrees. Ours is guided by it, not equal |
| `finger.fan` | 1 | our own |
| `finger.close` | [-0.075, 0, 0.02, 0.13] | our own |
| `thumb.bend` | [0.45, 0.55, 0.7] | our own |
| `thumb.fan` | 0.5 | our own |
| `alone` | [0.98, 0.98, 0.94, 0.91, 0.94] | [body](research/body-spec.md) hand, how alone each finger moves: {thumb:0.98, index:0.98, middle:0.94, ring:0.91, little:0.94} 1 = moves with no other finger moving |
| `curl` | [-0.1, 1] | our own |
| `palm` | 1.3 | our own |

## HANDS

| setting | value | from |
| --- | --- | --- |
| `rest.at` | [0.082, 1.047, 0.205] | our own |
| `rest.to` | [-0.86, -0.4, 0.3] | our own |
| `rest.palm` | [-0.3, -0.35, -0.88] | our own |
| `rest.elbow` | [0.42, -0.62, -0.66] | our own |
| `rest.curl` | [0.25, 0.29, 0.3, 0.34, 0.37] | [body](research/body-spec.md) hand, rest pose: {index:[27, 26, 10], middle:[32, 27, 10], ring:[24, 32, 8], little:[29, 34, 12], thumb:[47, 43, 9]} degrees of bend: base, middle, end joint (thumb: root, base, end). Ours is guided by it, not equal |
| `rest.spread` | 0.05 | our own |
| `open.at` | [0.15, 1.15, 0.27] | our own |
| `open.to` | [-0.25, 0.22, 0.94] | our own |
| `open.palm` | [-0.62, 0.76, 0.1] | our own |
| `open.elbow` | [0.38, -0.8, -0.46] | our own |
| `open.curl` | [0.2, 0.23, 0.25, 0.28, 0.32] | our own |
| `open.spread` | 0.004 | our own |
| `offer.at` | [0.12, 1.115, 0.285] | our own |
| `offer.to` | [-0.15, 0.05, 0.98] | our own |
| `offer.palm` | [-0.35, 0.92, 0.1] | our own |
| `offer.elbow` | [0.4, -0.8, -0.45] | our own |
| `offer.curl` | [0.18, 0.19, 0.21, 0.24, 0.28] | our own |
| `offer.spread` | 0.004 | our own |
| `beat.at` | [0.105, 1.17, 0.255] | our own |
| `beat.to` | [-0.55, 0.35, 0.75] | our own |
| `beat.palm` | [-0.8, -0.1, -0.55] | our own |
| `beat.elbow` | [0.46, -0.76, -0.46] | our own |
| `beat.curl` | [0.26, 0.33, 0.36, 0.39, 0.43] | our own |
| `beat.spread` | 0 | our own |
| `self.at` | [0.115, 1.244, 0.2] | our own |
| `self.to` | [-0.82, 0.46, -0.1] | our own |
| `self.palm` | [-0.1, -0.1, -0.99] | our own |
| `self.elbow` | [0.62, -0.74, -0.25] | our own |
| `self.curl` | [0.2, 0.14, 0.16, 0.2, 0.26] | our own |
| `self.spread` | 0.08 | our own |
| `small.at` | [0.1, 1.1, 0.24] | our own |
| `small.to` | [-0.62, 0.1, 0.78] | our own |
| `small.palm` | [-0.62, 0.45, -0.6] | our own |
| `small.elbow` | [0.44, -0.74, -0.5] | our own |
| `small.curl` | [0.22, 0.27, 0.3, 0.33, 0.37] | our own |
| `small.spread` | 0.002 | our own |
