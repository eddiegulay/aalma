import json,struct,numpy as np,os
def glb(p):
    b=open(p,'rb').read(); l=struct.unpack('<I',b[12:16])[0]; return json.loads(b[20:20+l]), b[20+l+8:]
T={5126:np.float32,5121:np.uint8,5123:np.uint16,5125:np.uint32}; N={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j,b,i):
    a=j['accessors'][i]; t=np.dtype(T[a['componentType']]); n=N[a['type']]; out=np.zeros((a['count'],n),t)
    if 'bufferView' in a:
        v=j['bufferViews'][a['bufferView']]; o=v.get('byteOffset',0)+a.get('byteOffset',0); st=v.get('byteStride',t.itemsize*n)
        assert st==t.itemsize*n; out=np.frombuffer(b,t,a['count']*n,o).reshape(-1,n).copy()
    s=a.get('sparse')
    if s:
        vi=j['bufferViews'][s['indices']['bufferView']]; ix=np.frombuffer(b,T[s['indices']['componentType']],s['count'],vi.get('byteOffset',0)+s['indices'].get('byteOffset',0))
        vv=j['bufferViews'][s['values']['bufferView']]; va=np.frombuffer(b,t,s['count']*n,vv.get('byteOffset',0)+s['values'].get('byteOffset',0)).reshape(-1,n); out[ix]=va
    return out
def load(d):
    j,b=glb(d+'/skin.glb'); m=j['meshes'][0]; pr=m['primitives'][0]
    r=dict(j=j,names=m['extras']['targetNames'],pos=acc(j,b,pr['attributes']['POSITION']),J=acc(j,b,pr['attributes']['JOINTS_0']),W=acc(j,b,pr['attributes']['WEIGHTS_0']),idx=acc(j,b,pr['indices']).reshape(-1,3),
      tg=np.stack([acc(j,b,t['POSITION']) for t in pr['targets']]),ibm=acc(j,b,j['skins'][0]['inverseBindMatrices']).reshape(-1,4,4),joints=j['skins'][0]['joints'])
    raw=open(d+'/offset.ply','rb').read(); k=raw.index(b'end_header\n')+11
    r['g']=np.frombuffer(raw,np.float32,20018*17,k).reshape(-1,17).copy(); r['vo']=np.array(json.load(open(d+'/vertex_order.json')))
    return r
