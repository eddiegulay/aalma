How `models/body` was made. The body is `Business_Female_01` from Microsoft Rocketbox (MIT, see `licences/rocketbox-MIT.txt`).

Work in an empty folder with these files from the Rocketbox repository: the character's `.fbx` as `bf1.fbx`, its body colour picture as `body_color.tga` and its body normal picture as `body_normal.tga`. Needs Python with `bpy`, `numpy`, `scipy` and `Pillow`.

Run `node path/to/aalma/tools/body/neck.mjs`, then the six scripts there in order. The last one takes the output folder: `python3 6_pack.py path/to/aalma/models/body/`. Then run `python3 tools/sizes.py` in the repository.

What they do: read the character, keep the hips to the collar and the hands, smooth the mesh once, sort cloth from skin and make the pictures smaller. Step 5 then sizes the body to her head and dresses her in layers: skin, a shirt with an open collar, buttons and cuffs, and the lapels and collar of the blazer, each with a turned edge. Step 6 packs it with the net the blueprint draws.
