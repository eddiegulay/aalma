"""Work out her sides once: where each soft spot sits in depth, and the spots the front picture never saw.
   python3 build_sides.py <folder of the unzipped LAM head> <work folder>. Needs numpy, scipy, Pillow and bpy (for its ray casting)."""
import os, sys; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC, WORK = os.path.abspath(sys.argv[1]), sys.argv[2]; os.makedirs(WORK, exist_ok=True); os.chdir(WORK)
# step 1: read, front composite and how much each splat shows, compare silhouettes of mesh and picture
import sys,json,numpy as np,time
sys.path.insert(0,ROOT+'/tools'); from lamio import load
r=load(SRC); V=r['pos'].astype(float); F=r['idx']; print(V.shape,F.shape,V.min(0),V.max(0))
M=ROOT+'/models/head/'; m=json.load(open(M+'head.json')); b=open(M+'head.bin','rb').read(); T={'float32':np.float32,'uint16':np.uint16,'int16':np.int16}
g=lambda n:np.frombuffer(b,T[m['blocks'][n]['type']],m['blocks'][n]['length'],m['blocks'][n]['offset'])
S=g('surface').reshape(-1,3).astype(float); P=S+g('offset').reshape(-1,3); q=g('quat').reshape(-1,4)/32767.; sc=g('scale').reshape(-1,3).astype(float); C=g('color').reshape(-1,3)/65535.; O=g('opacity')/65535.; part=g('part')
print('scale log?',sc.min(),sc.max())
w,x,y,z=q.T; R=np.stack([1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)],1).reshape(-1,3,3)
A=R*sc[:,None,:]   # columns are axes
eye=np.array([0,1.664,1.0]); D=P-eye; dz=-D[:,2]
f=1/.0009  # px per unit tan; 0.9 mm at 1 m
W=460; H=520; cx=W/2; cy=H*.45
u=D[:,0]/dz*f+cx; v=-D[:,1]/dz*f+cy
U=np.stack([f/dz[:,None]*A[:,0]+f*D[:,0:1]/dz[:,None]**2*A[:,2], -(f/dz[:,None]*A[:,1]+f*D[:,1:2]/dz[:,None]**2*A[:,2])],1) # n,2,3
S2=U@U.transpose(0,2,1)+np.eye(2)*.25
I=np.linalg.inv(S2); order=np.argsort(-P[:,2]) # front first
Tm=np.ones((H,W)); img=np.zeros((H,W,3)); vis=np.zeros(len(P)); tot=np.zeros(len(P)); t=time.time()
hid=np.zeros((H,W))-1
for i in order:
    rx,ry=3*np.sqrt(S2[i,0,0]),3*np.sqrt(S2[i,1,1]); x0,x1=int(max(0,u[i]-rx)),int(min(W-1,u[i]+rx))+1; y0,y1=int(max(0,v[i]-ry)),int(min(H-1,v[i]+ry))+1
    if x1<=x0 or y1<=y0: continue
    X=np.arange(x0,x1)+.5-u[i]; Y=(np.arange(y0,y1)+.5-v[i])[:,None]; a=O[i]*np.exp(-.5*(I[i,0,0]*X*X+2*I[i,0,1]*X*Y+I[i,1,1]*Y*Y)); t0=Tm[y0:y1,x0:x1]; c=a*t0; vis[i]=c.sum(); tot[i]=a.sum(); img[y0:y1,x0:x1]+=c[...,None]*C[i]; Tm[y0:y1,x0:x1]=t0*(1-a)
print('composite',time.time()-t); from PIL import Image
Image.fromarray((np.clip(img+Tm[...,None]*np.array([.72,.8,.82]),0,1)*255).astype(np.uint8)).save('front.png')
np.savez('a.npz',V=V,F=F,S=S,P=P,A=A,C=C,O=O,part=part,vis=vis,tot=tot,img=img,alpha=1-Tm,f=f,cx=cx,cy=cy,hw=g('headWeight')/65535.,nw=g('neckWeight')/65535.)
sh=vis/np.maximum(tot,1e-9); print('shows >5%:',(sh>.05).sum(),'>20%',(sh>.2).sum(),'pixels>2',(vis>2).sum(),(vis>.5).sum())
# silhouettes: alpha edge vs mesh edge by rows
Dv=V-eye; vu=Dv[:,0]/-Dv[:,2]*f+cx; vv=-Dv[:,1]/-Dv[:,2]*f+cy
for row in range(20,H,40):
    al=np.where(1-Tm[row]>.5)[0]; k=np.abs(vv-row)<4
    print(row,'y@z0 %.3f'%(1.664-(row-cy)/f),'picture',(al.min(),al.max()) if len(al) else None,'mesh',(round(vu[k].min()),round(vu[k].max())) if k.any() else None)
print('top picture',np.where((1-Tm).max(1)>.5)[0].min(),'mesh',vv.min())

# step 2: the head with the thickness of her hair on it, then slide every visible spot onto it
import numpy as np, bpy; from mathutils.bvhtree import BVHTree; from mathutils import Vector; from scipy.spatial import cKDTree; import scipy.sparse as sp
Z=np.load('a.npz'); V,F,P,A,C,O,part,vis,tot,img,alpha=[Z[k] for k in ('V','F','P','A','C','O','part','vis','tot','img','alpha')]; f,cx,cy=[float(Z[k]) for k in('f','cx','cy')]; eye=np.array([0,1.664,1.0])
H,W=alpha.shape; proj=lambda X:((X[:,0]/(1-X[:,2]))*f+cx, -((X[:,1]-1.664)/(1-X[:,2]))*f+cy)
def norms(V):
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]); N=np.zeros_like(V); [np.add.at(N,F[:,k],n) for k in range(3)]; return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
N=norms(V); print('normals outward?',(N*(V-V.mean(0))).sum(1).mean())
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); E=np.concatenate([E,E[:,::-1]]); L=sp.csr_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(len(V),)*2); L.data[:]=1; deg=np.asarray(L.sum(1)).ravel(); Lm=sp.diags(1/np.maximum(deg,1))@L
bvh=BVHTree.FromPolygons(V.tolist(),F.tolist())
def seen(X,N,eps=.002):
    o=np.zeros(len(X),bool)
    for i in range(len(X)):
        d=X[i]-eye; l=np.linalg.norm(d); h=bvh.ray_cast(Vector(eye),Vector(d/l)); o[i]= h[0] is None or h[3]>l-eps
    return o&((N*(eye-X)).sum(1)>0)
vs=seen(V,N); u,v=proj(V); ui=np.clip(u.astype(int),0,W-1); vi=np.clip(v.astype(int),0,H-1); lum=img[vi,ui].mean(1); red=img[vi,ui,0]-img[vi,ui,2]
ax=np.abs(V[:,0]); y,z=V[:,1],V[:,2]
ear=(ax>.0705)&(y>1.625)&(y<1.695)&(z>-.045)&(z<.012)
skin=vs&(lum>.47)&(alpha[vi,ui]>.8)&(y<1.79)
nape=1.600+(.062)*np.clip((z+.10)/.085,0,1.0)     # the hair's lower edge, from the nape up to behind the ear
scalp=((y>nape)&(z<-.012)|(y>1.70))&~ear
hairv=scalp&~(skin&(z>-.0)) ; hairv&=~((z>.02)&(y<1.735)&(ax<.055))
nh=np.where(~hairv)[0]; d=cKDTree(V[nh]).query(V)[0]; t=np.where(hairv,.0125*np.clip(d/.028,0,1)**.7,0)
for _ in range(12): t=.4*t+.6*(Lm@t)
Ns=N.copy(); 
for _ in range(20): Ns=Lm@Ns; Ns/=np.maximum(np.linalg.norm(Ns,axis=1,keepdims=True),1e-9)
X=V+Ns*t[:,None]; print('thick mm',np.percentile(t[hairv]*1000,[10,50,90]),hairv.sum())
u2,v2=proj(X); al=lambda row:np.where(alpha[row]>.5)[0]
for row in (90,110,140,180,220): k=(np.abs(v2-row)<3); a=al(row); print(row,(a.min(),a.max()),(round(u2[k].min()),round(u2[k].max())))
print('top',v2.min())
np.savez('b.npz',X=X,Ns=norms(X),t=t,hairv=hairv,ear=ear,vs=vs)

# step 3: slide and tilt what shows, drop what never shows, and grow the parts the picture could not see
import numpy as np, json, os; import bpy; from mathutils.bvhtree import BVHTree; from mathutils import Vector; from scipy.spatial import cKDTree; import scipy.sparse as sp
LAY,LMAX=.30,.0045
rng=np.random.default_rng(4)
Z=np.load('a.npz'); V,F,S,P,A,C,O,part,vis,tot,img,alpha=[Z[k] for k in ('V','F','S','P','A','C','O','part','vis','tot','img','alpha')]; f,cx,cy=[float(Z[k]) for k in('f','cx','cy')]; B=np.load('b.npz'); X,Nx,hairv,ear=[B[k] for k in('X','Ns','hairv','ear')]; eye=np.array([0,1.664,1.0]); H,W=alpha.shape
bvh=BVHTree.FromPolygons(X.tolist(),F.tolist()); fn=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]); area=np.linalg.norm(fn,axis=1)/2
if (fn*(X[F].mean(1)-[0,1.65,-.01])).sum()<0: Nx=-Nx
xt=cKDTree(X); n=len(P); sh=vis/np.maximum(tot,1e-9); lum=C.mean(1)
slide=np.zeros(n); ck=np.zeros((n,3)); keep=np.ones(n); far=0; done=np.zeros(n,bool)
D=P-eye; dist=np.linalg.norm(D,axis=1); ray=D/dist[:,None]
jacket=(P[:,1]<1.56)&((lum<.35)|(P[:,1]<1.505))
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
px_,py_,pz_=np.abs(P[:,0]),P[:,1],P[:,2]
mid=ss(1.585,1.600,py_)*(1-ss(1.738,1.752,py_))        # the middle of the face: right as it is
earz=ss(.0655,.0685,px_)*ss(1.612,1.620,py_)*(1-ss(1.694,1.700,py_))*(lum>.30)   # her ears too
for i in range(n):
    if part[i]!=0 or jacket[i]: continue
    r=ray[i]; h=bvh.ray_cast(Vector(eye),Vector(r))
    if h[0] is not None: t=h[3]; k=xt.query(np.array(h[0]))[1]; nn=Nx[k]
    else:
        s=dist[i]+np.linspace(-.12,.12,61); q,k=xt.query(eye+r*s[:,None]); j=q.argmin(); t=s[j]; far+=1; nn=Nx[k[j]]
    fc=max(float(ss(.34,.56,-float(r@nn))),float(1-ss(.040,.050,px_[i])))
    if mid[i]*fc>.02 and not (hairv[k if np.isscalar(k) or np.ndim(k)==0 else k[j]] and lum[i]<.45): mid[i]*=fc; hr=False
    else: hr=hairv[k if np.ndim(k)==0 else k[j]]; mid[i]=0
    calm=max(mid[i],earz[i]); dev=dist[i]-t; hid=sh[i]<.05 or (vis[i]<.25 and sh[i]<.3)
    if dev>.030 or (hr and lum[i]>.5 and calm<.5) or (.056<px_[i]<.078 and 1.648<py_[i]<1.692 and lum[i]<.46 and pz_[i]>-.03) or (px_[i]>.062 and 1.688<py_[i]<1.715 and lum[i]>.45): keep[i]=0; continue
    if hid and dev>.0035 and (px_[i]/.031)**2+((py_[i]-1.6245)/.0125)**2>1 and ((px_[i]-.0065)/.0085)**2+((py_[i]-1.6485)/.0065)**2>1 and ((px_[i]-.032)/.020)**2+((py_[i]-1.690)/.012)**2>1 and earz[i]<.5: keep[i]=0; continue
    if calm>.98 and dev>-.003 and abs((A[i]*nn[:,None]).sum(0)).max()<.0025: done[i]=True; continue      # nothing to correct
    if hid and calm<.5: keep[i]=0; continue
    rn=float(r@nn)
    if rn>-.12: nn=nn-r*(rn+.12); nn/=np.linalg.norm(nn); rn=float(r@nn)
    room=.004 if mid[i]>=earz[i] else .014
    hf=float(ss(.4,.7,-rn)) if hr else 0.; l1,l2=LAY+(1-LAY)*hf,LMAX+.0012*hf
    new=calm*max(dev,-.003 if mid[i]>=earz[i] else -.012)+(1-calm)*np.clip(l1*dev,-l2,l2); slide[i]=new-dev; a=A[i]*(dist[i]+slide[i])/dist[i]
    e=(a*nn[:,None]).sum(0); most=calm*(.0025 if mid[i]>=earz[i] else .006)+(1-calm)*(.0007+.0010*hf); w=np.clip(e,-most,most); c=(w-e)/rn; ck[i]=np.clip(c,-.011,.011); done[i]=True; keep[i]=max(calm,float(ss(.22,.42,-rn))) if hr else float(ss(.15,.75,calm))
print('slid',done.sum(),'past the edge',far,'dropped',(keep==0).sum(),'slide mm 5/50/95',np.percentile(slide[done]*1000,[5,50,95]).round(1))
# ---- what the front never saw
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); E=np.concatenate([E,E[:,::-1]]); L=sp.csr_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(len(X),)*2); L.data[:]=1; Lm=sp.diags(1/np.maximum(np.asarray(L.sum(1)).ravel(),1))@L
facing=-((X-eye)/np.linalg.norm(X-eye,axis=1,keepdims=True)*Nx).sum(1); front=np.zeros(len(X),bool)
for i in range(len(X)):
    if facing[i]>.22: d=X[i]-eye; l=np.linalg.norm(d); h=bvh.ray_cast(Vector(eye),Vector(d/l)); front[i]=h[0] is None or h[3]>l-.003
u=X[:,0]/(1-X[:,2])*f+cx; v=-(X[:,1]-1.664)/(1-X[:,2])*f+cy; px=img[np.clip(v.astype(int),0,H-1),np.clip(u.astype(int),0,W-1)]; okp=front&(alpha[np.clip(v.astype(int),0,H-1),np.clip(u.astype(int),0,W-1)]>.97)
sk=okp&(facing>.42)&~hairv&(px.mean(1)>.45)&(X[:,1]<1.70); col=np.where(sk[:,None],px,0.); wt=sk.astype(float)
base=px[sk&(X[:,1]<1.60)].mean(0); print('neck colour',base.round(2))
cc=np.where(sk[:,None],px,base)
sk&=(np.abs(px-base).max(1)<.13)|(X[:,1]>1.615)
for _ in range(400): cc=np.where(sk[:,None],px,Lm@cc)
for _ in range(25): cc=Lm@cc
hair=okp&hairv&(px.mean(1)<.52); ht=cKDTree(X[hair]*[1,1.4,.35]); hc=px[hair]; print('hair seen',hair.sum())
mv=X[F].mean(1); hole=(((np.abs(mv[:,0])-.0065)/.0075)**2+((mv[:,1]-1.6485)/.0055)**2<1)&(mv[:,2]>.075)|(((mv[:,0]/.031)**2+((mv[:,1]-1.6245)/.0125)**2<1)&(mv[:,2]>.05))|(((np.abs(mv[:,0])-.032)/.021)**2+((mv[:,1]-1.690)/.012)**2<1)&(mv[:,2]>.03)
inside=(mv[:,2]>.0)&(np.abs(mv[:,0])<.04)&(fn/np.maximum(area[:,None]*2,1e-12)*np.sign((fn*(mv-[0,1.65,-.01])).sum())).__getitem__((slice(None),2)).__lt__(-.05)
want=np.ones(len(X),bool); fw=want[F].any(1)&(mv[:,1]>1.505)&~hole&~inside; fh=(hairv[F].mean(1)>.5)&~ear[F].any(1); bun=np.array([0,1.668,-.125])
def scatter(mask,per): 
    cnt=rng.poisson(area[mask]*per); fi=np.repeat(np.where(mask)[0],cnt); a=rng.random((len(fi),2)); fl=a.sum(1)>1; a[fl]=1-a[fl]; w=np.stack([1-a.sum(1),a[:,0],a[:,1]],1); return fi,(X[F[fi]]*w[...,None]).sum(1),(Nx[F[fi]]*w[...,None]).sum(1),F[fi][np.arange(len(fi)),w.argmax(1)]
# spots at the rim that took the wall's colour: give them the colour of skin or hair next to them
xk=xt.query(P+ray*slide[:,None])[1]; hs=hairv[xk]&(P[:,1]>1.60); clean=C.copy(); rim=np.zeros(n,bool); sat=(C[:,0]-C[:,2])/np.maximum(C.max(1),.05)
edge=done&(part==0)&(np.maximum(mid,earz)<.95)
want_s=cc[xk]; bad=edge&~hs&(P[:,1]>1.50)&((np.abs(C-want_s).max(1)>np.where(mid<.9,.055,.11))|(sat<.15))&((px_>.045)|(py_<1.60))&(C.mean(1)>.40); clean[bad]=want_s[bad]*(1+rng.normal(0,.012,(bad.sum(),1)))
hq=ht.query(P*[1,1.4,.35],k=16)[1]; hm=hc[hq].mean(1); bh=edge&hs&((lum>hm.mean(1)+.13)|(sat<.22)); clean[bh]=hc[hq[bh,rng.integers(0,16,bh.sum())]]; er=(earz>.5)&(sat<.20)&(lum>.42)&~((py_>1.622)&(py_<1.640)); clean[er]=C[(earz>.5)&(sat>.25)&(lum>.5)].mean(0)*(1+rng.normal(0,.03,(er.sum(),1))); chk=(part==0)&~hs&(px_>.030)&(py_>1.56)&(py_<1.68)&(earz<.5)&~((px_<.036)&(py_<1.64)&(py_>1.61))&(np.abs(C-want_s).max(1)>.10)&(pz_<.085); clean[chk]=want_s[chk]; rim=bad|bh|er|chk; print('recoloured skin',bad.sum(),'hair',bh.sum())
EX=[]
fi,p,nn,ho=scatter(fw&~fh,1/.0030**2); nn/=np.linalg.norm(nn,axis=1,keepdims=True); t1=np.cross(nn,[0,1,.01]); t1/=np.linalg.norm(t1,axis=1,keepdims=True); t2=np.cross(nn,t1); under=np.clip(-nn[:,1],0,1)*(p[:,1]>1.55); fz=-((p-eye)/np.linalg.norm(p-eye,axis=1,keepdims=True)*nn).sum(1); pu=np.clip((p[:,0]/(1-p[:,2])*f+cx).astype(int),0,W-1); pv=np.clip((-(p[:,1]-1.664)/(1-p[:,2])*f+cy).astype(int),0,H-1); see=ss(.30,.50,fz)*front[ho]*(alpha[pv,pu]>.98)*~ear[ho]; from scipy.ndimage import gaussian_filter as G; L_=img.mean(2); gd=((L_>G(L_,14)*.95)&(L_>.5)&(img[...,0]-img[...,1]<.235)&(L_<.86)&(alpha>.985)).astype(float); w7=G(gd,7); im2=np.stack([(G(img[...,k]*gd,7)+.05*G(img[...,k]*gd,24)/np.maximum(G(gd,24),1e-4))/(w7+.05) for k in range(3)],2)
p=p-nn*(.0008+.0022*see+.0035*ear[ho])[:,None]; c=(cc[ho]*(1-see[:,None])+im2[pv,pu]*see[:,None])*(1-.13*under[:,None]*(1-see[:,None]))*(1+rng.normal(0,.012,(len(p),1))); EX.append((p,np.stack([t1*.0030,t2*.0030,nn*.0004],2),c,np.full(len(p),.9),ho)); ns=len(p)
hd=cKDTree(X[F[fh]].reshape(-1,3)).query(p)[0]; sf=(.62*np.exp(-(hd/.0045)**2)*(p[:,2]<.055))[:,None]; hq0=ht.query(p*[1,1.4,.35],k=16)[1]; EX[-1]=(EX[-1][0],EX[-1][1],c*(1-sf)+hc[hq0].mean(1)*sf*.8,EX[-1][3],ho)
hdv=cKDTree(X[F[fh]].reshape(-1,3)).query(X[F].mean(1))[0]; fringe=fw&~fh&(hdv<.0065)&(mv[:,2]<.06)&~ear[F].any(1)
for layer,(per,ln,wd,op) in enumerate([(1/.0042**2,.0055,.0030,.96),(1/.0030**2,.0075,.0007,.7),(1/.0032**2,.0060,.0005,.45)]):
    fi,p,nn,ho=scatter(fw&fh if layer<2 else fringe,per); nn/=np.linalg.norm(nn,axis=1,keepdims=True); d=bun-p; d-=nn*(d*nn).sum(1,keepdims=True); l=np.linalg.norm(d,axis=1,keepdims=True); d/=np.maximum(l,1e-6); d+=rng.normal(0,.10,d.shape)*(layer>0); d-=nn*(d*nn).sum(1,keepdims=True); d/=np.maximum(np.linalg.norm(d,axis=1,keepdims=True),1e-6); s=np.cross(nn,d)
    q=ht.query(p*[1,1.4,.35],k=24)[1]; c=hc[q].mean(1) if layer==0 else hc[q[np.arange(len(p)),rng.integers(0,24,len(p))]]; shade=np.clip(.80+.20*nn[:,1]+.12*nn[:,2]*0,.62,1.02)[:,None]; fz=-((p-eye)/np.linalg.norm(p-eye,axis=1,keepdims=True)*nn).sum(1); pu=np.clip((p[:,0]/(1-p[:,2])*f+cx).astype(int),0,W-1); pv=np.clip((-(p[:,1]-1.664)/(1-p[:,2])*f+cy).astype(int),0,H-1); see=(ss(.30,.55,fz)*front[ho]*(alpha[pv,pu]>.98))[:,None]; p=p-nn*(.0022*see); c=(c*shade*(1-see)+img[pv,pu]*see)*(1+(1-.8*see)*rng.normal(0,.03 if layer==0 else .13,(len(p),1)))
    EX.append((p+nn*(.0006*layer),np.stack([d*ln,s*wd,nn*.0004],2),c,np.full(len(p),op),ho))
p=np.concatenate([e[0] for e in EX]);a=np.concatenate([e[1] for e in EX]);c=np.clip(np.concatenate([e[2] for e in EX]),0,1);o=np.concatenate([e[3] for e in EX]);ho=np.concatenate([e[4] for e in EX]); print('added skin',ns,'hair',len(p)-ns)
host=cKDTree(S[part==0]).query(V[ho])[1]; host=np.where(part==0)[0][host]; hidden=np.zeros(len(p))
blocks={};parts=[];off=0
def add(name,x,dt,scale=None):
    global off
    x=(np.round(x/scale).clip(-32767,32767) if scale else x).astype(dt); b=x.tobytes(); b+=b'\0'*(-len(b)%4); blocks[name]=dict(offset=off,length=int(x.size),type=np.dtype(dt).name,**({'scale':scale} if scale else {})); parts.append(b); off+=len(b)
keep[(part>0)&(P[:,2]<.02)]=0; keep[jacket&(P[:,1]>1.532)&(np.abs(P[:,0])<.062)&(P[:,2]<.035)]=0
add('slide',slide,'int16',1e-5); add('tilt',ck,'int16',1e-6); add('keep',np.clip(keep,0,1)*255,'uint8'); ri=np.where(rim)[0]; add('rim',ri,'uint16'); add('rimColor',np.clip(clean[ri],0,1)*255,'uint8'); add('host',host,'uint16'); add('at',p-[0,1.6,0],'int16',1e-5); add('axes',a.transpose(0,2,1),'int16',1e-6); add('color',c*255,'uint8'); add('opacity',o*255,'uint8')
out=ROOT+'/models/head/'; open(out+'sides.bin','wb').write(b''.join(parts)); json.dump(dict(count=n,added=len(p),blocks=blocks),open(out+'sides.json','w')); print('bytes',off)
