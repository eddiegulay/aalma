// The numbers behind the physical face, in one place. Metres, seconds, cycles a second.
// Every layer can be switched off alone: face.layers.skin = false, and so on.
export const LAYERS = { muscle: true, skin: true, light: true, contact: true, weight: true, intent: true };
export const PHYSICS = {
  step: 1 / 120, most: .1,          // fixed steps, so the same line always moves the same way. After a long pause the skin simply catches up
  // How firmly skin sits on what is under it: [cycles a second, damping (1 = no swing back), how much it bulges, how much it slides]
  region: { forehead: [16, .9, .15, .3], nose: [24, 1, 0, 0], brow: [16, .9, .3, .2], cheek: [6.5, .5, 1, 1], underEye: [9, .6, .7, .4], lips: [45, 1, 0, 0], round: [11, .7, .6, .5], chin: [12, .7, .5, .3], underChin: [5.5, .45, .8, .8], neck: [8, .7, .2, .4] },
  link: .35,                        // share of the firmness that comes from the skin next to it
  thick: .013, bulgeMost: .0022,    // soft tissue under the cheek, and the furthest it may swell
  slide: 2,                         // rounds of evening out a stretch
  light: { from: [.10, .62, .78], turn: 1.5, crease: 55, darkest: .80, brightest: 1.13 },
  lids: { radius: .0125 },          // the lid travels over a ball, not along a straight line
  lips: { stick: .0009, let: .045, spread: .0055, press: .35, reach: .0045, upper: .32 },   // the upper lip does a third of the closing
  // Muscles. A smile starts at the lip corners; the cheeks and then the lower lids follow. It lets go slower than it pulls
  smile: { up: .55, down: 1.25, cheekLater: .30, lidLater: .42, otherSideLater: .12, wobble: .05, wobbles: .78, corner: .80, dimple: .50, wide: .55, cheek: 1, lid: .40, most: .9 },
  against: { frown: 1.2, brow: .5 },     // opposite muscles give way to each other
  head: { force: 95, most: [.24, .30, .24] },   // most: how far she nods, turns and tilts, in radians. force: degrees a second each second: the most the neck can push, so a larger move takes longer
};
