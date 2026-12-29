# The new person

A full head with real strand hair, lit two ways. Not on the page yet: `index.html` still shows the first face.

## What it is made of

| Part | Source | Licence |
|---|---|---|
| Head, teeth, eyes, lashes, 53 face shapes, 100 identity shapes | ICT FaceKit, USC Institute for Creative Technologies | MIT |
| Photographed skin | Microsoft Rocketbox | MIT |
| Iris picture | MakeHuman | CC0 |
| 468 face points, used only while building | MediaPipe Face Mesh, Google | Apache 2.0 |
| Hair, brows, freckles, top, background, light | made here | |

The people are invented: a mix of identity shapes, then reshaped. Any picture of her is AI-made and should say so.

## Build one

Put these in `sources/` next to this folder: `ict-facekit` (its GitHub repository), `face_mesh` (the npm package `@mediapipe/face_mesh`, its `package` folder), `eye.png` (MakeHuman's brown eye) and the Rocketbox head colour pictures. Run from the repository root:

```
python3 person/tools/read_ict.py sources/ict-facekit/FaceXModel work/ict.pkl
python3 person/tools/build_person.py work/ict.pkl sources/skin.tga work
python3 person/tools/build_mesh.py work/ict.pkl work her '{"seed": 25, "strength": 0.5}'
python3 person/tools/build_photo_skin.py work sources/skin.tga her '{}'
```

`build_photo_skin.py` needs `work/base.jpg`, a front picture of the plain head (`build_mesh.py` with `"strength": 0`, drawn by `light/still.mjs`). It finds the same 468 points on the photograph and on the head, so brows, lids and lips land where they belong.

## Start from a picture instead

```
python3 person/tools/fit_photo.py work picture.png her
python3 person/tools/lay_photo.py work picture.png her baseskin her
```

`fit_photo.py` finds the 468 points in one front picture and bends the 3D head until they match. `lay_photo.py` lays the picture on it, and photographed skin in the same tone takes over at the sides, ears and neck. Tested on a picture of a head whose true shape is known: the front of the face came back within 1.0 mm on average, 2.1 mm at the 95th percentile. Use only pictures of invented adults that you know are AI-made.

## Draw one

- `js/studio.js` draws her live in WebGL 2: soft window light, light spread inside the skin, wet eyes, strands with real shadows, a camera's grain and curve.
- `js/groom.js` grows the hair and moves it: gravity, stiffness, rubbing on the scalp, and contact with the head, neck and shoulders. `Sway.step` takes how fast the head turns, so a turn swings the hair. A step takes about 5 ms for 600 locks of 16 points on our build machine, with nothing passing through the head.
- `light/scene.py` draws the same person with a full light simulation (Blender's Cycles, `pip install bpy`). It takes minutes, and it is the measure for how real she can look. `light/bake.py` saves that light into pictures for the live version.
