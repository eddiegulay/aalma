# body mesh: keep hip to collar + hands, smooth once, fit to her neck
import bpy,sys,numpy as np,json; from PIL import Image
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath='bf1.fbx')
me=[o for o in bpy.data.objects if o.type=='MESH'][0]; arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; J=json.load(open('raw.json'))['J']
import bmesh; bm=bmesh.new(); bm.from_mesh(me.data); Mw=me.matrix_world.copy()
# lower cut: a little under the jacket's hem. Upper: everything that isn't the head
uvl=bm.loops.layers.uv.active
def uvc(f): u=[l[uvl].uv for l in f.loops]; return sum(q[0] for q in u)/len(u),1-sum(q[1] for q in u)/len(u)
def collar(f): u,v=uvc(f); return f.material_index==0 and (v>.79 and .30<u<.70 or (.505<v<.552 and (.235<u<.315 or .685<u<.757)))
chest=lambda f: f.material_index==1 and all((Mw@v.co).z<1.485 for v in f.verts)
kill=[f for f in bm.faces if collar(f) or (f.material_index!=0 and not chest(f)) or all((Mw@v.co).z<.80 and abs((Mw@v.co).x)<.30 for v in f.verts)]; print('faces',len(bm.faces),'cut',len(kill)); bmesh.ops.delete(bm,geom=kill,context='FACES'); bm.to_mesh(me.data); bm.free()
for md in list(me.modifiers): me.modifiers.remove(md)
sd=me.modifiers.new('s','SUBSURF'); sd.levels=1; sd.render_levels=1; sd.uv_smooth='PRESERVE_BOUNDARIES'; sd.boundary_smooth='PRESERVE_CORNERS'
dg=bpy.context.evaluated_depsgraph_get(); ev=me.evaluated_get(dg); m=ev.to_mesh(preserve_all_data_layers=True,depsgraph=dg); M=np.array(Mw)
conv=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1); co=np.array([v.co for v in m.vertices]); P=conv(co@M[:3,:3].T+M[:3,3]); gn={g.index:g.name for g in me.vertex_groups}; names=list(J)
bones=['Bip01 Pelvis','Bip01 Spine','Bip01 Spine1','Bip01 Spine2','Bip01 Neck']+[f'Bip01 {s} {b}' for s in 'LR' for b in ['Clavicle','UpperArm','Forearm','Hand']+[f'Finger{f}{j}' for f in range(5) for j in ('','1','2')]]; bi={b:i for i,b in enumerate(bones)}
WI=np.zeros((len(P),4),np.uint8); WW=np.zeros((len(P),4))
for v in m.vertices:
    l={}
    for g in v.groups:
        n=gn[g.group]; n=n if n in bi else ('Bip01 Neck' if ('Head' in n or 'Jaw' in n or 'Neck' in n) else 'Bip01 Pelvis'); l[bi[n]]=l.get(bi[n],0)+g.weight
    l=sorted(l.items(),key=lambda q:-q[1])[:4]; s=sum(w for _,w in l) or 1
    for k,(i,w) in enumerate(l): WI[v.index,k]=i; WW[v.index,k]=w/s
m.calc_loop_triangles(); uv=np.array([d.uv for d in m.uv_layers[0].data]); lv=np.array([l.vertex_index for l in m.loops]); T=np.array([list(t.loops) for t in m.loop_triangles]); TM=np.array([t.material_index for t in m.loop_triangles])
lm=np.zeros(len(lv),int); [lm.__setitem__(T[:,q],TM) for q in range(3)]; km=[]
key={}; idx=np.zeros(len(lv),int); src=[]; U=[]
for i,(v,u) in enumerate(zip(lv,uv)):
    k=(v,round(u[0],5),round(u[1],5),lm[i]); 
    if k not in key: key[k]=len(src); src.append(v); U.append(u); km.append(lm[i])
    idx[i]=key[k]
src=np.array(src); U=np.array(U); T=idx[T]; P0=P; fn=np.cross(P0[src[T[:,1]]]-P0[src[T[:,0]]],P0[src[T[:,2]]]-P0[src[T[:,0]]]); N=np.zeros_like(P0); [np.add.at(N,src[T[:,k]],fn) for k in range(3)]; N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-12)
km=np.array(km); uu,vv=U[:,0],1-U[:,1]; kind=np.zeros(len(src),np.uint8); kind[km==1]=1
shirt=(km==0)&(uu>.43)&(uu<.565)&(vv>.505)&(vv<.785); kind[shirt]=2; cuff=(km==0)&(vv>.265)&(vv<.505)&((uu<.057)|(uu>.943)); kind[cuff]=3; hand=(km==0)&(vv<.27)&((uu<.19)|(uu>.81)); kind[hand]=4; print('kinds',np.bincount(kind))
print('verts',len(src),'tris',len(T),P0.min(0),P0.max(0)); np.savez('body.npz',P=P0[src],N=N[src],U=U,T=T,kind=kind,WI=WI[src],WW=WW[src]); json.dump(dict(bones=bones,J=[J[b] for b in bones]),open('bones.json','w'))
