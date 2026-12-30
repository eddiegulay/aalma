import sys,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
a=np.asarray(Image.open(sys.argv[1]).convert('RGBA')).astype(float)/255; h,w=a.shape[:2]; r=Image.open(sys.argv[3] if len(sys.argv)>3 else 'work/room.jpg').convert('RGB'); k=int(1024*.80*1); s=int(1024*.8); x0=int(1024*.53-s*w/h/2); y0=int(1024*.45-s/2); b=np.asarray(r.crop((x0,y0,x0+int(s*w/h),y0+s)).resize((w,h),Image.LANCZOS)).astype(float)/255*1.0
o=a[...,:3]*a[...,3:]+b*(1-a[...,3:]); n=np.random.default_rng(1).normal(size=(h,w)); n=G(n,.7); n/=n.std(); o=np.clip(o+n[...,None]*.009,0,1); Image.fromarray((o*255).astype(np.uint8)).save(sys.argv[2],quality=94)
