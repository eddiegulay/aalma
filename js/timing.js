// Every size and time that decides how the face moves, in one place. Seconds, degrees, and shares from 0 to 1.
// [a, b] means anywhere from a to b, chosen afresh each time.
export const TIMING = {
  // Values marked with a paper are in docs/research/motion-spec.json. Blinks and eye jumps run at real speed; head, brows and smile stay on the calm side
  // blink: 0.30 s in all. Gaps are uneven like a person's, many short and a few long: [middle of the log, spread]
  blink: { close: .042, hold: .073, open: .185, openCurve: 9.3, slow: { close: .06, hold: .12, open: .25 }, gapTalking: [1.95, .7], gapQuiet: [.865, .89], gapMost: 9, gapAtLeast: 1.2, depth: [.86, 1], slowShareQuiet: .12, slowShareAtEnd: .15, withLook: [[10, .875], [6, .55], [3, .2]], beforeSmileEnds: .7 },
  eyes: { jump: .0247, jumpPerDegree: .0028, rest: [.8, 2.2], spots: [[-1.3, .3], [1.3, .3], [0, -1.8]], drift: .25, awayFor: [.9, 1.6], awaySizeQuiet: [4, 8], awayShareQuiet: .16,
    startAwayShare: .73, startAwayIfLongerThan: 2.4, startAwaySize: [5, 11], startBack: [.8, 1.7], startWays: [.21, .30], talkAwayFirst: [2.8, 4.2], talkAwayEvery: [3.8, 5.8], talkAwayFor: [1.2, 2.2], talkAwaySize: [4, 10], talkWays: [.14, .29], backBeforeEnd: [1.9, 2.6],   // ways: share up, share down. The rest go sideways
     headFollows: [.25, .13], headFollowTime: .45, lidWithEye: .34 },
  head: { weight: [8, 10.7, 6.2], settle: .8, glide: 2.6, glideTilt: .62, glideTiltLater: .32, wordsApart: 1.15, nod: { size: [2.6, 4.2], up: [.38, .48], hold: .06, down: [.56, .76], after: .1 }, rest: { over: [1.1, 1.6], turn: 2.8, nod: [-1.2, 1.1], tilt: 1.8 }, restEveryQuiet: [4, 8], fromVoice: .4, phraseEnd: { share: .26, size: [2.6, 3.8], up: [.36, .46], down: [.52, .7], again: .34, more: .08, next: .55, fade: .85 } },
  gestures: { none: .50, nod: .06, brow: .44, headWithBrow: .35, both: .20 },   // of the stressed words that may carry one: share with none, then nod, then brow. The rest gather the brow
  brow: { lift: [.40, .55], up: [.30, .38], hold: [.16, .28], down: [.5, .7], after: .06, inner: .8, otherSide: [.74, .92], lids: .18, gather: [.2, .26] },
  // A smile comes in bouts. base: what is left between them. size: of a bout. In talk one lasts about two seconds, and it can start before the words
  smile: { rest: { calm: .10, warm: .30, happy: .50, concern: 0 }, whileTalking: .45, swell: .3, otherSide: .92, bout: { calm: [.14, .22], warm: [.36, .54], happy: [.55, .8], concern: [0, 0] }, up: [.6, 1], hold: [.5, 1.3], down: [1.1, 1.8], beforeWords: .5, atPause: .4, apart: 3, quietEvery: [9, 18] },
  // A movement travels over the face. Each part eases in and out with its own time, so neighbours follow and never start together
  ease: { mouthSmile: .070, mouthDimple: .095, cheekSquint: .075, eyeSquint: .080, noseSneer: .10, mouthFrown: .09, browInnerUp: .070, browOuterUp: .105, browDown: .085, eyeWide: .08, cheekPuff: .08, shoulder: .14 },
  breath: { in: .58, before: .60, out: .30, quiet: 3.8, quietDepth: [.12, .62] },
  neck: { nod: .30, turn: .73, tilt: .30 },   // how much of each movement the top of the neck does; the base of the neck does the rest
  // Hands rest in front of her and move on a few of the stressed words. Times are from people talking (docs/research/body-spec.json); how often is kept low, because she is composed
  // none: share of those words left alone. apart: seconds before the next one. before: the hand arrives this far ahead of the stress. kinds: beat, small, open, offer
  hands: { none: .38, apart: 2.7, before: [-.05, .14], up: [.74, .98], hold: [.15, 1.0], down: [.9, 1.15], size: { calm: .7, concern: .7, warm: .9, happy: 1 }, both: .26, right: .68, kinds: [.46, .26, .14, .14], weak: .45, drift: .0007, lag: [.06, .20], less: [.80, .97], vary: { at: .014, to: .14, curl: .10, spread: .03 } },   // lag and less: the second hand comes a little later and goes a little less far. vary: how much one gesture's shape differs from the next (our own choice). drift *: a raised hand floats at 1 to 3.5 cycles a second and never shakes; how far, in metres, is our own setting
  body: { chestFollows: [.10, .24, .20], later: .7, shoulderOnWord: .15, lean: 1.3, sway: 1.8, shiftShare: .34, shift: [.007, .012] },
  // Standing. every *: seconds between changes, uneven. sway *: metres. The rest is our own choice, kept small. patience: how long a change waits for a pause. Angles in radians
  posture: { every: 20, least: 6, most: 48, first: [5, 11], patience: 5, takes: [1.9, 2.9], shift: .017, drop: .002, head: .55, tilt: .016, hipTilt: .030, turn: .020, nod: .008, sway: .0022, swayTalking: .7 },
  lipsByMood: { calm: 1, warm: 1.06, happy: 1.2, concern: .86 },   // how far the lips and jaw open
  steady: { lips: .8, corners: 1.5, brows: 2.4, lids: 2, head: 6, chest: 8 },   // smoothing of the speech model, in its own frames of 0.04 s
};
