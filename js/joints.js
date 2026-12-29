// Her skeleton below the head, in one table: how a bend is shared between joints and how far each one goes. Radians, metres, and shares from 0 to 1.
// Values marked * were measured on people: docs/research/body-spec.json
export const JOINTS = {
  spine: { Pelvis: [0, 0, 0], Spine: [.25, .05, .25], Spine1: [.6, .50, .6], Spine2: [1, 1, 1] },   // how much of the chest's bend, turn and tilt has happened by each joint, from the hips up. * The low back bends but hardly turns
  neck: .35,                                                 // how much of the head's turn the base of the neck does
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
