// Her skeleton below the head, in one table: how a bend is shared between joints and how far each one goes. Radians, metres, and shares from 0 to 1.
// Values marked * were measured on people: docs/research/body-spec.json
export const JOINTS = {
  spine: { Pelvis: [0, 0, 0], Spine: [.25, .05, .25], Spine1: [.6, .50, .6], Spine2: [1, 1, 1] },   // how much of the chest's bend, turn and tilt has happened by each joint, from the hips up. * The low back bends but hardly turns
  neck: .35,                                                 // how much of the head's turn the base of the neck does
  collarbone: { length: .11, raise: .020, drop: .5, breath: .0035 },   // length: what lifts the shoulder. The rest: how high a full lift, a full drop (share of a lift) and a breath go
  arm: { straight: .985 },                                   // an arm never locks: the most of its length it uses
  forearm: { roll: .5, most: 1.1 },                          // the forearm's two bones take this share of the hand's turn, up to this far
  // * for a curl of 1: how far the knuckle and the middle joint bend, and how much of the middle joint's bend the end joint adds. Every finger has its own mix
  finger: { knuckle: [1.42, 1.60, 1.15, 1.30], middle: 1.60, end: [.32, .36, .16, .25], most: [1.45, 1.80], fan: 1, close: [-.075, 0, .02, .13] },   // index, middle, ring, little. close: the body file holds its fingers apart, so this turns them back beside each other
  shoulder: { lift: .10 },                                   // * the shoulder rises with the arm: degrees of lift for each degree the arm is raised
  thumb: { bend: [.45, .55, .70], fan: .5 },
  curl: [-.1, 1], palm: 1.3,                                 // how far a finger opens past straight and closes. palm: how far the palm can be turned by hand
};
