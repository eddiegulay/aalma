import bpy,sys,numpy as np,json; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath='bf1.fbx')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; me=[o for o in bpy.data.objects if o.type=='MESH'][0]; m=me.data; Mw=np.array(me.matrix_world)
co=np.array([v.co for v in m.vertices]); W=(co@Mw[:3,:3].T)+Mw[:3,3]; conv=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1); W=conv(W); print('range',W.min(0),W.max(0))
bn={b.name:i for i,b in enumerate(arm.data.bones)}; Aw=np.array(arm.matrix_world); J={}; par={}
for b in arm.data.bones:
    h=Aw@np.append(np.array(b.head_local),1); t=Aw@np.append(np.array(b.tail_local),1); J[b.name]=conv(h[None,:3])[0]; par[b.name]=b.parent.name if b.parent else None
for k in ['Bip01 Pelvis','Bip01 Spine','Bip01 Spine1','Bip01 Spine2','Bip01 Neck','Bip01 Head','Bip01 L Clavicle','Bip01 L UpperArm','Bip01 L Forearm','Bip01 L Hand','Bip01 L Finger0','Bip01 L Finger1','Bip01 L Finger12','Bip01 REye','Bip01 MJaw']: print(k,J[k].round(3),par[k])
# is the mesh in its bind pose with the armature? compare
vg={g.index:g.name for g in me.vertex_groups}; wt=[[(vg[g.group],g.weight) for g in v.groups] for v in m.vertices]
for name in ('Bip01 L Hand','Bip01 L Forearm','Bip01 L UpperArm'): s=[i for i,w in enumerate(wt) if any(n==name and x>.6 for n,x in w)]; print(name,len(s),W[s].mean(0).round(3))
uv=np.array([d.uv for d in m.uv_layers[0].data]); tris=[];tm=[]
m.calc_loop_triangles(); 
for t in m.loop_triangles: tris.append(list(t.loops)); tm.append(t.material_index)
tris=np.array(tris); tm=np.array(tm); lv=np.array([l.vertex_index for l in m.loops]); nn=np.array([list(l.normal) for l in m.loops]) if hasattr(m.loops[0],'normal') else None; nn=conv(nn@np.linalg.inv(Mw[:3,:3]).T) ; nn/=np.linalg.norm(nn,axis=1,keepdims=True)
np.savez('raw.npz',W=W,uv=uv,tris=tris,tm=tm,lv=lv,nn=nn); json.dump(dict(J={k:v.tolist() for k,v in J.items()},par=par,wt=wt),open('raw.json','w'))
