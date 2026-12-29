// Every number that decides how she stands, moves, hangs and is seen. One file for the whole of her: change her here.
// SOURCES, at the end, names the measurement behind a value. A value that isn't in that list is our own choice, set by eye and kept calm.
// docs/settings.md lists them all and is written by tools/settings.mjs.

// ---- one energy for all of her. A mood scales her head, brows, hands and weight together, so a calm line is calm everywhere
export const ENERGY = { calm: .70, concern: .75, warm: 1, happy: 1.2 };

// ---- how close you see her: a portrait, or down to the waist
export const VIEW = { close: { eye: [0, 1.664, 1.0], look: 1.664, fov: 18.5 }, waist: { eye: [0, 1.645, 2.62], look: 1.418, fov: 19.9 } };   // eye: the camera, level with her eyes. look: the height in the middle of the picture

// ---- time
// Every size and time that decides how the face moves, in one place. Seconds, degrees, and shares from 0 to 1.
// [a, b] means anywhere from a to b, chosen afresh each time.
export const TIMING = {
  // Values marked with a paper are in docs/research/motion-spec.json. Blinks and eye jumps run at real speed; head, brows and smile stay on the calm side
  // blink: 0.30 s in all. Gaps are uneven like a person's, many short and a few long: [middle of the log, spread]
  blink: { close: .042, hold: .073, open: .185, openCurve: 9.3, slow: { close: .06, hold: .12, open: .25 }, gapTalking: [1.95, .7], gapQuiet: [.865, .89], gapMost: 9, gapAtLeast: 1.2, depth: [.86, 1], slowShareQuiet: .12, slowShareAtEnd: .15, withLook: [[10, .875], [6, .55], [3, .2]], beforeSmileEnds: .7 },
  eyes: { jump: .0247, jumpPerDegree: .0028, rest: [.8, 2.2], spots: [[-1.3, .3], [1.3, .3], [0, -1.8]], drift: .25, awayFor: [.9, 1.6], awaySizeQuiet: [4, 8], awayShareQuiet: .16,
    startAwayShare: .73, startAwayIfLongerThan: 2.4, startAwaySize: [5, 11], startBack: [.8, 1.7], startWays: [.21, .30], talkAwayFirst: [2.8, 4.2], talkAwayEvery: [3.2, 5.2], talkAwayFor: [1.2, 2.2], talkAwaySize: [6, 13], talkWays: [.14, .29], backBeforeEnd: [1.9, 2.6],   // ways: share up, share down. The rest go sideways
     headFollows: [.25, .13], headFollowTime: .45, lidWithEye: .34, lidPlay: .20 },
  head: { weight: [8, 10.7, 6.2], settle: .8, glide: 2.6, glideTilt: .62, glideTiltLater: .32, wordsApart: 1.15, nod: { size: [2.6, 4.2], up: [.38, .48], hold: .06, down: [.56, .76], after: .1 }, rest: { over: [1.1, 1.6], turn: 2.8, nod: [-1.2, 1.1], tilt: 1.8 }, restEveryQuiet: [4, 8], fromVoice: .4, phraseEnd: { share: .26, size: [2.6, 3.8], up: [.36, .46], down: [.52, .7], again: .34, more: .08, next: .55, fade: .85 } },
  // Each stressed word is decided once for all of her. still: share where nothing moves. hand: share of the rest that a free hand takes. together: how often the face joins the hand.
  // faceAlone: how often the face answers a word without a hand. nod, brow: what the face does then; the rest gather the brow. bothOnBest: nod and brow together on the strongest word
  moments: { still: .34, hand: .92, together: .45, faceAlone: .55, nod: .06, brow: .54, headWithBrow: .35, bothOnBest: .20 },
  brow: { lift: [.42, .60], up: [.30, .38], hold: [.16, .28], down: [.5, .7], after: .06, inner: .8, otherSide: [.74, .92], lids: .30, gather: [.2, .26] },
  // A smile comes in bouts. base: what is left between them. size: of a bout. In talk one lasts about two seconds, and it can start before the words
  smile: { rest: { calm: .10, warm: .30, happy: .50, concern: 0 }, whileTalking: .45, swell: .3, otherSide: .92, bout: { calm: [.14, .22], warm: [.36, .54], happy: [.55, .8], concern: [0, 0] }, up: [.6, 1], hold: [.5, 1.3], down: [1.1, 1.8], beforeWords: .5, atPause: .4, apart: 3, quietEvery: [9, 18] },
  // A movement travels over the face. Each part eases in and out with its own time, so neighbours follow and never start together
  ease: { mouthSmile: .070, mouthDimple: .095, cheekSquint: .075, eyeSquint: .080, noseSneer: .10, mouthFrown: .09, browInnerUp: .070, browOuterUp: .105, browDown: .085, eyeWide: .08, cheekPuff: .08, shoulder: .14 },
  breath: { in: .58, before: .60, out: .30, quiet: 3.8, quietDepth: [.12, .62] },
  neck: { nod: .30, turn: .73, tilt: .30 },   // how much of each movement the top of the neck does; the base of the neck does the rest
  // Hands rest in front of her and move on a few of the stressed words. Times are from people talking (docs/research/body-spec.json); how often is kept low, because she is composed
  // apart: seconds before the next one. before: the hand arrives this far ahead of the stress. kinds: beat, small, open, offer
  hands: { apart: 2.7, before: [-.05, .14], up: [.74, .98], hold: [.15, 1.0], down: [.9, 1.15], size: .9, both: .26, right: .68, kinds: [.46, .26, .14, .14], weak: .45, drift: .0007, lag: [.06, .20], less: [.80, .97], vary: { at: .014, to: .14, curl: .10, spread: .03 } },   // lag and less: the second hand comes a little later and goes a little less far. vary: how much one gesture's shape differs from the next (our own choice). drift *: a raised hand floats at 1 to 3.5 cycles a second and never shakes; how far, in metres, is our own setting
  body: { chestFollows: [.10, .24, .20], later: .7, shoulderOnWord: .15, lean: 1.3, sway: 1.8 },
  // Standing. every *: seconds between changes, uneven. sway *: metres. The rest is our own choice, kept small. patience: how long a change waits for a pause. Angles in radians
  posture: { every: 20, least: 6, most: 48, first: [5, 11], patience: 8, takes: [1.9, 2.9], shift: .017, drop: .002, head: .55, tilt: .016, hipTilt: .030, turn: .020, nod: .008, sway: .0022, swayTalking: .7 },
  lipsByMood: { calm: 1, warm: 1.06, happy: 1.2, concern: .86 },   // how far the lips and jaw open
  steady: { lips: .8, corners: 1.5, brows: 2.4, lids: 2, head: 6, chest: 8 },   // smoothing of the speech model, in its own frames of 0.04 s
};

// ---- moods. smile: how much, at rest. The rest are shapes under everything else
export const MOODS = {
  calm:    { smile: TIMING.smile.rest.calm, shapes: {} },
  warm:    { smile: TIMING.smile.rest.warm, shapes: { browInnerUp: .06 } },
  happy:   { smile: TIMING.smile.rest.happy, shapes: { browOuterUpLeft: .12, browOuterUpRight: .10 } },
  concern: { smile: TIMING.smile.rest.concern, shapes: { browInnerUp: .42, browDownLeft: .14, browDownRight: .12, mouthFrownLeft: .14, mouthFrownRight: .14, eyeSquintLeft: .08, eyeSquintRight: .08 } },
};

// ---- physics
// The numbers behind the physical face, in one place. Metres, seconds, cycles a second.
// Every layer can be switched off alone: face.layers.skin = false, and so on.
export const LAYERS = { muscle: true, skin: true, light: true, contact: true, weight: true, sides: true };
// Values marked * were measured on people: docs/research/physics-spec.json
export const PHYSICS = {
  step: 1 / 120, most: .1,          // fixed steps, so the same line always moves the same way. After a long pause the skin simply catches up
  // How firmly skin sits on what is under it: [cycles a second, damping (1 = no swing back), how much it bulges, how much it slides]
  region: { forehead: [22, .9, .15, .3], nose: [26, 1, 0, 0], brow: [22, .9, .3, .2], cheek: [13, .36, 1, 1], underEye: [15, .5, .7, .4], lips: [45, 1, 0, 0], round: [20, .6, .6, .5], chin: [30, .8, .5, .3], underChin: [15.7, .30, .8, .8], neck: [14, .6, .2, .4] },
  sag: .004,                        // * how far soft skin hangs at the corner of the jaw when the head lies on its side: .07 mm for each degree. An eighth of that down the middle
  link: .35,                        // share of the firmness that comes from the skin next to it
  thick: .013, bulgeMost: .0022,    // soft tissue under the cheek, and the furthest it may swell
  slide: 2,                         // rounds of evening out a stretch
  light: { from: [.10, .62, .78], turn: 1.5, crease: 55, darkest: .80, brightest: 1.13 },
  lids: { radius: .0125 },          // the lid travels over a ball, not along a straight line
  lips: { stick: .0009, let: .045, spread: .0055, press: .35, reach: .0045, upper: .32, bySound: { p: 1, b: .87, m: .65 } },   // the upper lip does a third of the closing
  // Muscles. * Lip corners, cheeks and lower lids are driven together. It lets go slower than it pulls
  smile: { up: .55, down: 1.25, cheekLater: .005, lidLater: .005, otherSideLater: .06, wobble: .05, wobbles: .78, corner: .80, dimple: .50, wide: .55, cheek: 1, lid: .40, most: .9 },
  against: { frown: 1.2, brow: .5 },     // opposite muscles give way to each other
  jaw: { cheek: [.010, .008], forward: .24, more: 1.08, fromLip: .11, lipLeft: .74 },             // * the jaw slides forward as it opens. The head's own shape has part of that; this is the rest, as a share of how far each point drops
  head: { force: 95, most: [.30, .70, .26] },   // most: how far she nods, turns and tilts, in radians. force: degrees a second each second: the most the neck can push, so a larger move takes longer
};
// Her clothes. loose: 0 sits firmly on her, 1 hangs free
export const CLOTH = {
  step: 1 / 90, gap: .026,                                    // seconds between steps, and metres between the points that carry the cloth
  sleeve: 1, chest: .22, lapel: .12, hem: .85, shirt: .30,     // how loose each part is at its loosest
  firm: 15, free: 2.3, dampFirm: .9, dampFree: .34,           // cycles a second and damping, from firm to free. Wool swings about twice, then rests
  link: .55, air: .18,                                        // how much neighbours move together, and how much the air holds loose cloth back
  hang: .022, most: .028, inside: .0025,                      // metres: how far a loose underside falls, the furthest cloth may stand off her, and how far it may press in
  fold: 3.4, always: .13,                                     // how quickly squeezing raises folds, and the folds loose cloth always has
};

// ---- joints
// Her skeleton below the head, in one table: how a bend is shared between joints and how far each one goes. Radians, metres, and shares from 0 to 1.
// Values marked * were measured on people: docs/research/body-spec.json
export const JOINTS = {
  spine: { Pelvis: [0, 0, 0], Spine: [.25, .05, .25], Spine1: [.6, .50, .6], Spine2: [1, 1, 1] },   // how much of the chest's bend, turn and tilt has happened by each joint, from the hips up. * The low back bends but hardly turns
  pivots: { chest: [0, 1.3608, -.0248], neck: [0, 1.5433, -.0398], head: [0, 1.6255, -.0184] },   // where her chest, the foot of her neck and her head turn
  // * one raise of the arm moves three parts. lift, back: turn of the collarbone for each degree of the arm. blade: turn of the shoulder blade below and above 30 degrees. below: the shoulder joint sits this far under the bony tip
  // from: where the collarbone meets the breastbone, on her left. Its roll is left out: it turns under the skin and the jacket doesn't show it
  girdle: { lift: .05, back: .13, blade: [.21, .286], turnsAt: .5236, below: .0337, from: [.025, 1.502, .028], hangs: .15 },
  // * her left shoulder blade in the blueprint: height and width in metres, then how it sits: turned in, tipped forward, turned up. It slides on her back
  bladeShape: { tall: .136, wide: .095, turnedIn: .501, tipped: .122, turnedUp: .164 },
  collarbone: { length: .11, raise: .020, drop: .5, breath: .0035 },   // length: what lifts the shoulder. The rest: how high a full lift, a full drop (share of a lift) and a breath go
  arm: { straight: .985, bent: 2.618 },                                   // an arm never locks: the most of its length it uses. bent *: the furthest an elbow closes
  // * the skin of the forearm turns with the hand, a little at the elbow and most of it at the wrist. at: place from elbow to wrist. share: of the hand's turn. down, up: how far a palm turns from thumb-up
  forearm: { at: [0, .14, .43, .71, 1], share: [0, .17, .45, .62, .86], down: 1.431, up: 1.588 },
  wrist: { forward: 1.292, back: 1.169 },                    // * how far the hand bends towards the palm and away from it
  // * for a curl of 1: how far the knuckle and the middle joint bend, and how much of the middle joint's bend the end joint adds. Every finger has its own mix
  finger: { knuckle: [1.42, 1.60, 1.15, 1.30], middle: 1.60, end: [.32, .36, .16, .25], most: [1.45, 1.80], fan: 1, close: [-.075, 0, .02, .13] },   // index, middle, ring, little. close: the body file holds its fingers apart, so this turns them back beside each other
  thumb: { bend: [.45, .55, .70], fan: .5 },
  alone: [.98, .98, .94, .91, .94],                          // * how much a finger moves alone when one is pulled, thumb to little. Its neighbours take the rest
  curl: [-.1, 1], palm: 1.3,                                 // how far a finger opens past straight and closes. palm: how far the palm can be turned by hand
};

// ---- the places a hand goes
// Where a hand can be, for the left side; the right is its mirror. at: the wrist, in metres. to: where the fingers point. palm: which way the palm faces.
// elbow: which way the elbow points. curl: thumb to little finger, 0 straight to 1 closed
export const HANDS = {
  rest: { at: [.082, 1.047, .205], to: [-.86, -.40, .30], palm: [-.30, -.35, -.88], elbow: [.42, -.62, -.66], curl: [.25, .29, .30, .34, .37], spread: .05 },
  open: { at: [.150, 1.150, .270], to: [-.25, .22, .94], palm: [-.62, .76, .10], elbow: [.38, -.80, -.46], curl: [.20, .23, .25, .28, .32], spread: .004 },
  offer: { at: [.120, 1.115, .285], to: [-.15, .05, .98], palm: [-.35, .92, .10], elbow: [.40, -.80, -.45], curl: [.18, .19, .21, .24, .28], spread: .004 },
  beat: { at: [.105, 1.170, .255], to: [-.55, .35, .75], palm: [-.80, -.10, -.55], elbow: [.46, -.76, -.46], curl: [.26, .33, .36, .39, .43], spread: 0 },
  self: { at: [.115, 1.244, .200], to: [-.82, .46, -.10], palm: [-.10, -.10, -.99], elbow: [.62, -.74, -.25], curl: [.20, .14, .16, .20, .26], spread: .08 },
  small: { at: [.100, 1.100, .240], to: [-.62, .10, .78], palm: [-.62, .45, -.60], elbow: [.44, -.74, -.50], curl: [.22, .27, .30, .33, .37], spread: .002 },
};

// ---- where the measured ones come from
// setting: file:entry in docs/research. No mark: the value is the measured one. ~: guided by it, not equal. *: calmer than what was measured, on purpose
export const SOURCES = {
  'TIMING.blink.close': 'motion:blink.close_time', 'TIMING.blink.hold': 'motion:blink.closed_time', 'TIMING.blink.open': 'motion:blink.open_time', 'TIMING.blink.openCurve': 'motion:blink.open_curve',
  'TIMING.blink.gapTalking': 'motion:blink.gap_talking *', 'TIMING.blink.gapQuiet': 'motion:blink.gap_quiet', 'TIMING.blink.withLook': 'motion:blink.with_gaze_shift ~',
  'TIMING.eyes.jump': 'motion:eyes.jump_time', 'TIMING.eyes.jumpPerDegree': 'motion:eyes.jump_time', 'TIMING.eyes.talkAwayFor': 'motion:eyes.away_time_talking ~', 'TIMING.eyes.talkAwayEvery': 'motion:eyes.away_every_talking ~',
  'TIMING.eyes.awayFor': 'motion:eyes.away_time_listening ~', 'TIMING.eyes.startAwayShare': 'motion:eyes.away_at_turn_start', 'TIMING.eyes.backBeforeEnd': 'motion:eyes.back_before_turn_end ~', 'TIMING.eyes.talkAwaySize': 'motion:eyes.away_angle ~',
  'TIMING.eyes.rest': 'motion:eyes.stay_on_one_part ~', 'TIMING.eyes.headFollows': 'motion:eyes.head_share ~', 
  'TIMING.head.nod.size': 'motion:head.nod_size ~', 'TIMING.head.nod.up': 'motion:head.nod_time *', 'TIMING.head.nod.after': 'motion:head.nod_place_in_word ~',
  'TIMING.moments.still': 'body:gesture.per_minute *', 
  'TIMING.brow.up': 'motion:brow.rise_time *', 'TIMING.brow.down': 'motion:brow.fall_time ~', 'TIMING.brow.otherSide': 'motion:brow.two_sides ~',
  'TIMING.smile.up': 'motion:smile.rise_time ~', 'TIMING.smile.hold': 'motion:smile.hold_time ~', 'TIMING.smile.down': 'motion:smile.fall_time ~', 'TIMING.smile.beforeWords': 'motion:smile.start_before_words ~', 'TIMING.smile.otherSide': 'motion:smile.two_sides ~',
  'TIMING.breath.in': 'motion:breath.talk_in', 'TIMING.breath.quiet': 'motion:breath.quiet_in_out', 'TIMING.neck.nod': 'motion:neck.nod_split ~', 'TIMING.neck.turn': 'motion:neck.turn_split', 'TIMING.neck.tilt': 'motion:neck.tilt_split ~',
  'TIMING.hands.before': 'body:gesture.stroke_starts_before_word ~', 'TIMING.hands.up': 'body:gesture.get_ready_time ~', 'TIMING.hands.hold': 'body:gesture.hold_time ~', 'TIMING.hands.down': 'body:gesture.return_time ~', 'TIMING.hands.kinds': 'body:gesture.kinds_in_chat ~', 'TIMING.hands.both': 'body:gesture.hands_used', 'TIMING.hands.right': 'body:gesture.hands_used',
  'TIMING.body.chestFollows': 'motion:body.joins_turn ~', 'TIMING.posture.every': 'body:posture.shift_every_standing', 'TIMING.posture.sway': 'body:posture.standing_sway ~', 'TIMING.lipsByMood': 'motion:lips.mood_multiplier *', 
  'PHYSICS.region': 'physics:skin.stiffness_by_region ~', 'PHYSICS.region.cheek': 'physics:skin.wobble_frequency ~', 'PHYSICS.region.underChin': 'physics:skin.wobble_damping_ratio', 'PHYSICS.sag': 'physics:skin.sag_with_tilt', 'PHYSICS.thick': 'physics:skin.thickness ~',
  'PHYSICS.lips.bySound': 'physics:lips.press_by_sound', 'PHYSICS.smile.cheekLater': 'physics:muscles.smile_and_eye_ring_together', 'PHYSICS.smile.lidLater': 'physics:muscles.smile_and_eye_ring_together',
  'PHYSICS.against': 'physics:muscles.smile_quiets_frown ~', 'PHYSICS.jaw.forward': 'physics:jaw.slides_as_it_opens ~',
  'JOINTS.girdle.lift': 'body:shoulder.collarbone_per_arm_degree', 'JOINTS.girdle.back': 'body:shoulder.collarbone_per_arm_degree', 'JOINTS.girdle.blade': 'body:shoulder.arm_to_blade_ratio', 'JOINTS.girdle.below': 'body:arm.shoulder_centre_below_tip',
  'JOINTS.bladeShape.tall': 'body:proportions.shoulder_blade', 'JOINTS.bladeShape.turnedIn': 'body:shoulder.at_rest', 'JOINTS.arm.bent': 'body:elbow.range', 'JOINTS.forearm.share': 'body:forearm.roll_share', 'JOINTS.forearm.down': 'body:forearm.range', 'JOINTS.forearm.up': 'body:forearm.range',
  'JOINTS.wrist.forward': 'body:wrist.range', 'JOINTS.wrist.back': 'body:wrist.range', 'JOINTS.finger.end': 'body:hand.end_joint_follows_middle', 'JOINTS.finger.most': 'body:hand.range ~', 'JOINTS.alone': 'body:hand.how_alone_each_finger_moves', 'HANDS.rest.curl': 'body:hand.rest_pose ~',
  
};
