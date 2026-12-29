import numpy as np,json,os; from scipy.interpolate import RBFInterpolator; from scipy.spatial import cKDTree
B=dict(np.load('b2.npz')); P,N,T,U,WI,WW,kind,c=[B[k].copy() for k in('P','N','T','U','WI','WW','kind','comp')]
shirt=np.isin(c,(11,12)); ch=c==20; kind[shirt]=2; kind[np.isin(c,(10,))]=3
# chest: one smooth skin from the neck down behind the blouse
sel=(shirt&(P[:,1]<1.44)&(P[:,1]>1.27)&(N[:,2]>.2))|(ch&(N[:,2]>.15)&(P[:,1]<1.55)); D=P[sel].copy(); D[shirt[sel]]-=N[sel][shirt[sel]]*.010; D=np.concatenate([D,D*[-1,1,1]]); q,k=np.unique(D[:,:2].round(4),axis=0,return_index=True); f=RBFInterpolator(D[k][:,:2],D[k][:,2],kernel='thin_plate_spline',smoothing=3e-5,neighbors=60)
edge=[]; jk=np.isin(c,(0,1,7,9)); 
for yy in np.linspace(1.24,1.60,37):
    m=jk&(np.abs(P[:,1]-yy)<.012)&(P[:,2]>f(np.array([[0,min(yy,1.545)]]))[0]-.05); edge.append(np.percentile(np.abs(P[m,0]),4) if m.sum()>2 else np.nan)
edge=np.array(edge); print('edge',edge.round(3)); from scipy.ndimage import minimum_filter1d; ey=np.linspace(1.24,1.60,37); ok=~np.isnan(edge); E_=lambda y:np.interp(y,ey[ok],edge[ok])
gy=np.linspace(1.30,1.560,44); wy=E_(gy)+np.interp(gy,[1.30,1.44,1.50,1.56],[.005,.004,.000,-.006]); X=np.linspace(-1,1,33)[None]*wy[:,None]; Y=np.repeat(gy[:,None],33,1); y2=np.minimum(Y,1.545); Z=f(np.stack([X.ravel(),y2.ravel()],1)).reshape(X.shape)
from scipy.ndimage import gaussian_filter as G; Z=G(Z,1.6); ax=np.abs(X); ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); half=E_(Y); over=np.clip(ax-half*.80,0,None); Z=Z-.003*ss(1.50,1.42,Y)-.018*ss(1.495,1.558,Y)-np.minimum(over*over*45,.03); dZu=np.gradient(Z,axis=1)/np.gradient(X,axis=1); dZv=np.gradient(Z,axis=0)/np.gradient(Y,axis=0)-dZu*np.gradient(X,axis=0)/np.gradient(Y,axis=0); px,pz=dZu,dZv; CN=np.stack([-px,-pz,np.ones_like(Z)],-1).reshape(-1,3); CN/=np.linalg.norm(CN,axis=1,keepdims=True); CP=np.stack([X,Y,Z],-1).reshape(-1,3)
h,w=X.shape; I=np.arange(h*w).reshape(h,w); a,b,d,e=I[:-1,:-1].ravel(),I[:-1,1:].ravel(),I[1:,:-1].ravel(),I[1:,1:].ravel(); CT=np.concatenate([np.stack([a,b,e],1),np.stack([a,e,d],1)]); CT=CT[CP[CT][:,:,1].min(1)>1.325]
nb=np.where(shirt|ch)[0]; t=cKDTree(P[nb]); dd,ii=t.query(CP,k=6); nbone=WI.max()+1; dense=np.zeros((len(CP),nbone))
for j in range(6): g=1/(dd[:,j]+.004); [np.add.at(dense,(np.arange(len(CP)),WI[nb[ii[:,j]],m]),WW[nb[ii[:,j]],m]*g) for m in range(4)]
o=np.argsort(-dense,1)[:,:4]; CW=np.take_along_axis(dense,o,1); CW/=CW.sum(1,keepdims=True)
P[shirt]-=N[shirt]*(.004+.008*np.clip((1.24-P[shirt][:,1:2])/.1,0,1))
drop=ch|(shirt&(P[:,1]>1.43)); keep=~drop[T].any(1); T=T[keep]; base=len(P)
P=np.concatenate([P,CP]);N=np.concatenate([N,CN]);U=np.concatenate([U,np.zeros((len(CP),2))]);WI=np.concatenate([WI,o.astype(np.uint8)]);WW=np.concatenate([WW,CW]);kind=np.concatenate([kind,np.full(len(CP),1,np.uint8)]);T=np.concatenate([T,CT+base])
used=np.unique(T); re=np.full(len(P),-1); re[used]=np.arange(len(used)); T=re[T]; np.savez('body.npz.tmp.npz',P=P[used],N=N[used],U=U[used],WI=WI[used],WW=WW[used],kind=kind[used],T=T); print(len(used),len(T))
