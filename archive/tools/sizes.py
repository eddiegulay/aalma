"""Write the size of each head file into js/talking-face.js, so the page can show progress and notice a cut-off download. Run after changing models/head."""
import os, re, json
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); d = root + '/models/head'; page = root + '/js/talking-face.js'
sizes = {f'models/head/{n}': os.path.getsize(f'{d}/{n}') for n in ('head.json', 'head.bin', 'sides.json', 'sides.bin', 'full.json', 'full.bin', 'skin.jpg', 'body.jpg', 'hair.jpg') if os.path.exists(f'{d}/{n}')}
body = {f'models/body/{n}': os.path.getsize(f'{root}/models/body/{n}') for n in ('body.json', 'body.bin', 'color.jpg', 'normal.jpg')}
s = re.sub(r'const BODY = \{.*?\};', 'const BODY = ' + json.dumps(body) + ';', open(page).read()); open(page, 'w').write(re.sub(r'const HEAD = \{.*?\};', 'const HEAD = ' + json.dumps(sizes) + ';', s)); print(sum(sizes.values()), 'bytes in', len(sizes))
