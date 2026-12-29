How `models/body` was made. The body is `Business_Female_01` from Microsoft Rocketbox (MIT, see `licences/rocketbox-MIT.txt`).

Work in an empty folder with these files from the Rocketbox repository: the character's `.fbx` as `bf1.fbx`, its body colour picture as `body_color.tga` and its body normal picture as `body_normal.tga`. Needs Python with `bpy`, `numpy`, `scipy` and `Pillow`.

Run the six scripts there in order. The last one takes the output folder: `python3 6_pack.py path/to/aalma/models/body/`. Then run `python3 tools/sizes.py` in the repository.

What they do: read the character, keep the hips to the collar and the hands, smooth the mesh once, sort cloth from skin, make the pictures smaller, lay new skin from the neck into the blouse, and write the net the blueprint draws.
