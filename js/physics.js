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
  jaw: { forward: .24 },             // * the jaw slides forward as it opens. The head's own shape has part of that; this is the rest, as a share of how far each point drops
  head: { force: 95, most: [.30, .70, .26] },   // most: how far she nods, turns and tilts, in radians. force: degrees a second each second: the most the neck can push, so a larger move takes longer
};
// Her clothes. loose: 0 sits firmly on her, 1 hangs free
export const CLOTH = {
  step: 1 / 90, gap: .026,                                    // seconds between steps, and metres between the points that carry the cloth
  sleeve: 1, chest: .22, lapel: .12, hem: .85, shirt: .30,     // how loose each part is at its loosest
  firm: 15, free: 2.3, dampFirm: .9, dampFree: .34,           // cycles a second and damping, from firm to free. Wool swings about twice, then rests
  link: .55, air: .18,                                        // how much neighbours move together, and how much the air holds loose cloth back
  hang: .022, most: .028, inside: .0025,                      // metres: how far a loose underside falls, the furthest cloth may stand off her, and how far it may press in
  fold: 3.4, always: .24,                                     // how quickly squeezing raises folds, and the folds loose cloth always has
};
