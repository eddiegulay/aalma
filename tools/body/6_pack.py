import numpy as np,json,os
B=np.load('body.npz.tmp.npz'); b=json.load(open('bones.json')); s,off=1.05,np.array([0,-.006,.045]); P=B['P']; N=B['N']; J=B['J']
import sys; out=sys.argv[1]; os.makedirs(out,exist_ok=True); blocks={};parts=[];o=0
def add(n,x,dt,sc=None):
    global o
    x=(np.round(x/sc) if sc else x).astype(dt); d=x.tobytes(); d+=b'\0'*(-len(d)%4); blocks[n]=dict(offset=o,length=int(x.size),type=np.dtype(dt).name,**({'scale':sc} if sc else {})); parts.append(d); o+=len(d)
W=np.round(B['WW']*255); W[:,0]+=255-W.sum(1)
add('pos',P,'int16',5e-5); add('normal',np.pad(N,((0,0),(0,1))),'int8',1/127); add('uv',np.clip(np.stack([B['U'][:,0],1-B['U'][:,1]],1),0,1)*65535,'uint16'); add('bone',B['WI'],'uint8'); add('weight',W,'uint8'); add('kind',B['kind'],'uint8'); add('tri',B['T'].ravel(),'uint16')
# a light net over her for the blueprint: points gathered into small cells, finer on the hands, joined where the surface joins them
T=B['T'].reshape(-1,3); K=B['kind']; hand=np.isin(B['WI'][:,0],[i for i,n in enumerate(b['bones']) if 'Hand' in n or 'Finger' in n]); cell=np.where(hand[:,None],.0095,.027); use=(K!=2)|(P[:,2]>.05); key=np.round(P/cell).astype(int)+np.where(hand[:,None],5000,0); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel()
n=inv.max()+1; cen=np.zeros((n,3)); np.add.at(cen,inv,P); cen/=np.bincount(inv)[:,None]; dist=np.linalg.norm(P-cen[inv],axis=1); order=np.lexsort((dist,inv)); rep=order[np.unique(inv[order],return_index=True)[1]]
E=np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]); E=E[use[E].all(1)]; E=np.sort(inv[E],1); E=np.unique(E[E[:,0]!=E[:,1]],axis=0); used,small=np.unique(E,return_inverse=True); print('net',len(used),len(E)); add('netAt',rep[used],'uint16'); add('net',small.ravel(),'uint16')
open(out+'body.bin','wb').write(b''.join(parts)); par={}
bones=b['bones']; pn={'Bip01 Pelvis':-1,'Bip01 Spine':0,'Bip01 Spine1':1,'Bip01 Spine2':2,'Bip01 Neck':3}
def parent(n):
    if n in pn: return pn[n]
    a=n.split(' '); side,k=a[1],a[2]; g=lambda q:bones.index(f'Bip01 {side} {q}')
    if k=='Clavicle': return 3
    if k in('UpperArm','Forearm','Hand'): return g({'UpperArm':'Clavicle','Forearm':'UpperArm','Hand':'Forearm'}[k])
    f=k[6]; j=k[7:]; return g('Hand') if j=='' else g('Finger'+f+('' if j=='1' else '1'))
json.dump(dict(verts=len(P),fit=dict(size=.945,at=[0,1.506-1.462*.945,-.002]),bones=[x.replace('Bip01 ','') for x in bones],parents=[parent(x) for x in bones],joints=J.round(5).tolist(),blocks=blocks),open(out+'body.json','w')); os.system(f'cp color.jpg {out}color.jpg; cp normal.jpg {out}normal.jpg; ls -la {out}'); print(P.min(0),P.max(0),max(abs(P).max()/5e-5,0))
