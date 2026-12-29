import numpy as np; from PIL import Image; from scipy.ndimage import gaussian_filter as G
t=np.asarray(Image.open('body_color.tga').convert('RGB')).astype(float)/255; n=np.asarray(Image.open('body_normal.tga').convert('RGB')).astype(float)/255; H,W,_=t.shape; y,x=np.mgrid[0:H,0:W]/H
hand=(y<.27)&((x<.187)|(x>.813))&(t.sum(2)>.25); m=t[hand].mean(0); tgt=np.array([.88,.715,.625]); L=t.mean(2)/m.mean(); hue=(t/np.maximum(t.mean(2,keepdims=True),.05))/(m/m.mean()); print('hand mean',m)
o=t.copy(); sk=tgt*np.clip(L,.35,1.7)[...,None]**.46*np.clip(hue,.7,1.4)**.32; h3=G(((y<.272)&((x<.189)|(x>.811))).astype(float),2)[...,None]; o=o*(1-h3)+sk*h3
drop=((y>.555)&((x<.30)|(x>.70)))|((y>.80))|((y<.275)&(x>.187)&(x<.30))|((y<.275)&(x>.70)&(x<.813)); o[drop]=[.06,.06,.065]; n[drop]=[.5,.5,1]
lt=(o.mean(2)>.30)&(h3[...,0]<.5)&~((x>.42)&(x<.58)&(y>.50)&(y<.79)); o[lt]=[.09,.088,.093]; dark=(h3[...,0]<.5)&(o.mean(2)<.3); o[dark]=.055+o[dark]*.80; o=np.clip(o,0,1); im=lambda a,s,p,q:Image.fromarray((a*255).astype(np.uint8)).resize((s,s),Image.LANCZOS).save(p,quality=q)
im(o,2048,'color.jpg',84); im(n,1024,'normal.jpg',86); im(o[:560,:400],400,'h.png',90)
