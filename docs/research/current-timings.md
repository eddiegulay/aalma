> A snapshot from the evening of 29 December 2026, kept for the record. [The settings](../settings.md) lists the values in use now.

# Aalma: the timings in use now

Copied from `js/timing.js` in the repo eddiegulay/aalma. That file is the one place they live. Seconds, degrees, shares 0 to 1. `[a, b]` is a range chosen from evenly.

Measured result on 16 runs of the English and Swahili samples while speaking: head typical 4 deg/s, 95th percentile 8.9, peak 13; turns back 6.8 times per 10 s; 27 blinks a minute.

```js
// Every size and time that decides how the face moves, in one place. Seconds, degrees, and shares from 0 to 1.
// [a, b] means anywhere from a to b, chosen afresh each time.
export const TIMING = {
  // Values marked with a paper are in docs/research/motion-spec.json. Blinks and eye jumps run at real speed; head, brows and smile stay on the calm side
  // blink: 0.30 s in all. Gaps are uneven like a person's, many short and a few long: [middle of the log, spread]
  blink: { close: .042, hold: .073, open: .185, openCurve: 9.3, slow: { close: .06, hold: .12, open: .25 }, gapTalking: [1.7, .7], gapQuiet: [.865, .89], gapMost: 9, gapAtLeast: 1.2, depth: [.86, 1], slowShareQuiet: .12, slowShareAtEnd: .15, withLookOver: 7, withLookShare: .55 },
  eyes: { jump: .0247, jumpPerDegree: .0028, rest: [1.4, 3.6], drift: .7, awayFor: [.9, 1.6], awaySizeQuiet: [4, 8], awayShareQuiet: .16,
    startAwayShare: .55, startAwayIfLongerThan: 2.6, startAwaySize: [5, 9], talkAwayFirst: [3, 4.4], talkAwayEvery: [3.6, 5.4], talkAwayFor: [.7, 1.1], talkAwaySize: [4, 7], headFollows: [.25, .13], headFollowTime: .45, lidWithEye: .34 },
  head: { weight: [8, 7, 5.5], settle: .8, glide: 2.6, glideTilt: .62, glideTiltLater: .32, wordsApart: 1.15, nod: { size: [2.6, 4.2], up: [.38, .48], hold: .06, down: [.56, .76], after: .1 }, rest: { over: [1.1, 1.6], turn: 2.8, nod: [-1.2, 1.1], tilt: 1.8 }, restEveryQuiet: [4, 8], fromVoice: .5 },
  gestures: { none: .3, nod: .52, brow: .18 },   // of the stressed words that may carry one: share with none, then nod, then brow. The rest gather the brow
  brow: { lift: [.40, .55], up: [.30, .38], hold: [.16, .28], down: [.5, .7], after: .06, inner: .8, otherSide: [.74, .92], lids: .18, gather: [.2, .26] },
  smile: { rest: { calm: .14, warm: .44, happy: .78, concern: 0 }, whileTalking: .72, swell: .38, time: 1.5, otherSide: .88, otherSideLater: .35, word: { size: .26, up: .7, hold: .6, down: 1.5, apart: 2.4 }, after: { up: .9, hold: .9, down: 2, wait: 1.1 } },
  // A movement travels over the face. Each part eases in and out with its own time, so neighbours follow and never start together
  ease: { mouthSmile: .070, mouthDimple: .095, cheekSquint: .115, eyeSquint: .150, noseSneer: .10, mouthFrown: .09, browInnerUp: .070, browOuterUp: .105, browDown: .085, eyeWide: .08, cheekPuff: .08, shoulder: .14 },
  breath: { in: .58, before: .60, out: .30, quiet: 4.3, quietDepth: [.12, .62] },
  neck: { nod: .30, turn: .73, tilt: .30 },   // how much of each movement the top of the neck does; the base of the neck does the rest
  body: { chestFollows: [.10, .24, .20], later: .7, shoulderOnWord: .15, lean: .8, sway: 1.1 },
  steady: { lips: .8, corners: 1.5, brows: 2.4, lids: 2, head: 6, chest: 8 },   // smoothing of the speech model, in its own frames of 0.04 s
};
```
