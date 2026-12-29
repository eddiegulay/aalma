// Her skeleton below the head, in one table: how a bend is shared between joints and how far each one goes. Radians, metres, and shares from 0 to 1.
export const JOINTS = {
  spine: { Pelvis: 0, Spine: .25, Spine1: .6, Spine2: 1 },   // how much of the chest's turn has happened by each joint, from the hips up
  neck: .35,                                                 // how much of the head's turn the base of the neck does
  collarbone: { length: .11, raise: .020, drop: .5, breath: .0035 },   // length: what lifts the shoulder. The rest: how high a full lift, a full drop (share of a lift) and a breath go
  arm: { straight: .985 },                                   // an arm never locks: the most of its length it uses
  forearm: { roll: .5, most: 1.1 },                          // the forearm's two bones take this share of the hand's turn, up to this far
  finger: { bend: [1.15, 1.45, .95], fan: 1 },               // a full curl at the knuckle, the middle joint and the tip
  thumb: { bend: [.45, .55, .70], fan: .5 },
  curl: [-.1, 1], palm: 1.3,                                 // how far a finger opens past straight and closes. palm: how far the palm can be turned by hand
};
