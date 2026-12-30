// The blueprints: for each part of the face its sliders, its points, and where it is seen from.
const two = n => [n + 'Left', n + 'Right'];
// a slider: [name, expressions for plus, expressions for minus], or [name, which turn of the head]
// a point: what each direction does. * is the side the point is on; out is away from the middle of the face
export const PARTS = {
  'Whole face': { all: true, at: [0, 0, 0], size: 13.5, turn: .25 },
  'Eyes': { from: ['eyeRight', 'eyeLeft'], size: 6, sliders: [['Blink', two('eyeBlink')], ['Widen', two('eyeWide')], ['Squint', two('eyeSquint')], ['Look sideways', ['eyeLookOutLeft', 'eyeLookInRight'], ['eyeLookInLeft', 'eyeLookOutRight']], ['Look up, down', two('eyeLookUp'), two('eyeLookDown')], ['Pupil size', two('PupilDilate')]],
    points: { eye: { gaze: true, name: 'Gaze' }, lidUp: { down: 'eyeBlink*', up: 'eyeWide*', name: 'Upper lid' }, lidLow: { up: 'eyeSquint*', name: 'Lower lid' } } },
  'Brows': { from: ['browRight', 'browLeft'], size: 6.5, sliders: [['Inner up', two('browInnerUp')], ['Outer up', two('browOuterUp')], ['Down', two('browDown')]],
    points: { browIn: { up: 'browInnerUp*', down: 'browDown*', name: 'Inner brow' }, brow: { up: 'browOuterUp*', down: 'browDown*', name: 'Brow' }, browOut: { up: 'browOuterUp*', down: 'browDown*', name: 'Outer brow' } } },
  'Mouth and lips': { from: ['lipUp', 'lipLow'], size: 5, turn: .25, sliders: [['Smile', two('mouthSmile')], ['Frown', two('mouthFrown')], ['Pucker', ['mouthPucker']], ['Round', ['mouthFunnel']], ['Stretch', two('mouthStretch')], ['Press', two('mouthPress')], ['Dimple', two('mouthDimple')], ['Upper lip up', two('mouthUpperUp')], ['Lower lip down', two('mouthLowerDown')], ['Roll upper in', ['mouthRollUpper']], ['Roll lower in', ['mouthRollLower']], ['Shift sideways', ['mouthLeft'], ['mouthRight']], ['Lips closed', ['mouthClose']]],
    points: { corner: { up: 'mouthSmile*', down: 'mouthFrown*', out: 'mouthStretch*', in: 'mouthPucker', name: 'Mouth corner' }, lipUp: { up: two('mouthUpperUp'), down: 'mouthRollUpper', name: 'Upper lip' }, lipLow: { down: two('mouthLowerDown'), up: 'mouthRollLower', name: 'Lower lip' } } },
  'Jaw, teeth, tongue': { from: ['lipLow', 'chin'], size: 6.5, turn: .75, glass: true, sliders: [['Jaw open', ['jawOpen']], ['Jaw forward', ['jawForward']], ['Jaw sideways', ['jawLeft'], ['jawRight']], ['Tongue tip up', ['tongueUp']], ['Tongue out', ['tongueOut']], ['Tongue back up', ['tongueBack']]],
    points: { chin: { down: 'jawOpen', left: 'jawLeft', right: 'jawRight', name: 'Jaw' }, tongue: { up: 'tongueUp', left: 'tongueOut', through: true, name: 'Tongue' } } },
  'Cheeks and nose': { from: ['cheekRight', 'cheekLeft', 'noseLeft'], size: 6.5, turn: .3, sliders: [['Cheeks up', two('cheekSquint')], ['Raise', two('cheekRaiser')], ['Puff', two('cheekPuff')], ['Wrinkle nose', two('noseSneer')]],
    points: { cheek: { up: 'cheekSquint*', out: 'cheekPuff*', name: 'Cheek' }, nose: { up: 'noseSneer*', name: 'Nose wing' } } },
  'Head and neck': { at: [0, -2, 0], size: 17, turn: .5, sliders: [['Turn', 1], ['Nod', 0], ['Tilt', 2]], points: { head: { head: true, name: 'Head' } } },
};
